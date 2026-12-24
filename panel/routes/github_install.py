"""Websites > Add Site > From GitHub: paste a repository address, get a running website.

  check     the repository is fetched into a private draft folder, panel/github_detect.py reads
            what it is, and the admin sees the plan: kind of project, versions, database,
            commands, settings. Nothing from the repository has run at this point.
  install   website (nginx: an ordinary panel site, so SSL, WAF, logs and statistics apply),
            SSL when the domain points here, database, dependencies, build, start, domain.
            Everything that was created is removed again when a step fails.
  update    by hand or after each push (webhook). The database is saved first; when the new
            version does not build, start or answer, the previous commit and the saved
            database come back.

What runs as whom: the repository's own commands never run as root. PHP projects run as the
website's PHP user; Node.js, Python, Go and built front ends each get their own system user
(vpa-...), which also runs the service vortex-app-<id>. Docker projects run from a
configuration the panel wrote after github_detect.compose_check() accepted the project's.

State: /opt/vortexpanel/data/github_apps/<id>/ (app.json, repo.git, deploy key, backups),
/etc/vortex-apps/<id>/ (start script and environment of the service).
"""
import hashlib
import hmac
import http.client
import json
import os
import pwd
import re
import secrets
import shlex
import shutil
import signal
import socket
import ssl
import subprocess
import tempfile
import threading
import time

from flask import jsonify, request

from panel import github_detect as D
from panel.routes import websites_deploy as W
from panel.routes import websites_git as G
from panel.routes.job_state import load_job, save_job
from panel.routes.websites_core import (websites_bp, req, get_webroot, create_site_core, delete_site_core, ensure_web_ownership,
                                        _find_site_config, is_valid_domain, web_owner, nginx_edit_site, nginx_insert_in_servers,
                                        selinux_allow_proxy, selinux_web_context)

DATA = '/opt/vortexpanel/data/github_apps'
ETC = '/etc/vortex-apps'
HOMES = '/var/lib/vortex-apps'
_ID_RE = re.compile(r'^[a-z0-9][a-z0-9-]{0,60}$')
_DRAFT_RE = re.compile(r'^d[0-9a-f]{16}$')
_REL_RE = re.compile(r'^[A-Za-z0-9._][A-Za-z0-9._/ -]{0,200}$')
_WEB_RE = re.compile(r'^https://([A-Za-z0-9.-]+)/([A-Za-z0-9._-]+(?:/[A-Za-z0-9._-]+)+?)(?:\.git)?/?$')
_LOCK = threading.Lock()


# ------------------------------------------------------------------ small helpers
def _app_dir(aid):
    return os.path.join(DATA, aid)


def load_app(aid):
    if not _ID_RE.match(aid or ''):
        return None
    try:
        with open(os.path.join(_app_dir(aid), 'app.json')) as f:
            return json.load(f)
    except (OSError, ValueError):
        return None


def save_app(a):
    os.makedirs(_app_dir(a['id']), mode=0o700, exist_ok=True)
    tmp = os.path.join(_app_dir(a['id']), 'app.json.tmp')
    with open(os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), 'w') as f:
        json.dump(a, f, indent=1)
    os.replace(tmp, os.path.join(_app_dir(a['id']), 'app.json'))


def apps():
    try:
        ids = sorted(os.listdir(DATA))
    except OSError:
        return []
    return [a for a in (load_app(i) for i in ids if _ID_RE.match(i)) if a]


def _mask022():
    os.umask(0o022)              # the panel itself may run with 0077: websites must stay readable


def _mkdir(path, mode):
    os.makedirs(path, exist_ok=True)
    os.chmod(path, mode)         # makedirs() takes the process umask off the mode


def _run(args, cwd=None, t=900, env=None):
    """argv, never a shell string; the whole process group ends at the timeout."""
    try:
        p = subprocess.Popen(args, cwd=cwd, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, env=env,
                             start_new_session=True, preexec_fn=_mask022)
    except OSError as e:
        return 127, str(e)
    try:
        out, _ = p.communicate(timeout=t)
        return p.returncode, out.decode('utf-8', 'replace').strip()
    except subprocess.TimeoutExpired:
        os.killpg(p.pid, signal.SIGKILL)
        out, _ = p.communicate()
        return 124, out.decode('utf-8', 'replace').strip()[-3000:] + f'\nstopped after {t} seconds'


def _as(user, cmd, cwd, env=None, t=1800):
    """A command line of the project, as its own user, with a clean environment."""
    e = {'HOME': cwd, 'LANG': 'C.UTF-8', 'PATH': '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin', 'CI': '1',
         'COMPOSER_NO_INTERACTION': '1', 'GIT_TERMINAL_PROMPT': '0'}
    e.update(env or {})
    return _run([shutil.which('runuser') or '/usr/sbin/runuser', '-u', user, '--', 'bash', '-c', cmd], cwd=cwd, t=t,
                env={k: str(v) for k, v in e.items()})


def _write_as(user, path, content, mode='640'):
    """Write a file inside the project as the project's user: root never follows a link the project planted."""
    cmd = 'umask 027; [ ! -L "$F" ] || rm -f "$F"; cat > "$F" && chmod "$M" "$F"'
    p = subprocess.run([shutil.which('runuser') or '/usr/sbin/runuser', '-u', user, '--', 'env', '-i', 'PATH=/usr/bin:/bin', f'F={path}', f'M={mode}',
                        'bash', '-c', cmd], input=content.encode(), capture_output=True, timeout=30)
    if p.returncode != 0:
        raise RuntimeError(f'writing {os.path.basename(path)} failed: ' + p.stderr.decode('utf-8', 'replace')[-200:])


def _tail(out, n=1800):
    out = re.sub(r'\x1b\[[0-9;?]*[A-Za-z]', '', out or '')
    return '\n'.join(l[:400] for l in out[-n * 12:].splitlines())[-n:]


def _fail_text(out):
    lines = [l.strip()[:260] for l in re.sub(r'\x1b\[[0-9;?]*[A-Za-z]', '', out or '')[-60000:].splitlines() if l.strip() and not re.search(
        r'exited with code|Main process exited|Failed with result|restart counter|repeated too quickly|^(Started|Stopped|Failed to start) |A complete log of this run', l)] \
        or [(out or '').strip()[-300:]]
    hard = [l for l in lines if re.match(r'(ERROR|Error|error|FATAL|fatal)\b|npm error (?!code|errno|A )', l) and 'from versions' not in l]
    hits = hard or [l for l in lines if re.search(r'\berr(or|!)|failed|exception|not found|could not|cannot|denied|requires|missing|no such', l, re.I)]
    text = ' '.join((hits or lines)[-3:])[-500:]
    if 'No matching distribution found' in text:
        text += ' (the Python version may be too old or too new for this project; choose another one)'
    return text


def parse_url(raw):
    """(clone address, branch or '', folder or '') of what the admin pasted."""
    u = str(raw or '').strip()
    if re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9-]*/[A-Za-z0-9._-]+', u):
        u = 'https://github.com/' + u
    u = re.sub(r'^(http://|git://|www\.)?(?=(www\.)?github\.com/)', 'https://', u).replace('https://www.github.com', 'https://github.com')
    u = u.split('#')[0].split('?')[0]
    branch = folder = ''
    m = re.match(r'^(https://github\.com/[^/]+/[^/]+)/(?:tree|blob)/([^/]+)(?:/(.*))?$', u)
    if m:
        u, branch, folder = m.group(1), m.group(2), (m.group(3) or '').strip('/')
    elif re.match(r'^https://github\.com/[^/]+/[^/]+/.+', u):
        u = '/'.join(u.split('/')[:5])
    if not G._URL_RE.match(u) or '..' in u:
        raise ValueError('Paste a repository address such as https://github.com/owner/project')
    return u.rstrip('/'), branch, folder


def _ssh_url(u):
    m = _WEB_RE.match(re.sub(r'\.git/?$', '', u))
    return f'git@{m.group(1)}:{m.group(2)}.git' if m else u


def _git_env(d):
    env = {'PATH': os.environ.get('PATH', '/usr/bin:/bin'), 'HOME': d, 'GIT_TERMINAL_PROMPT': '0', 'GIT_CONFIG_NOSYSTEM': '1', 'LANG': 'C.UTF-8',
           'GIT_DIR': os.path.join(d, 'repo.git')}
    for k in ('HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy', 'NO_PROXY', 'no_proxy', 'SSL_CERT_FILE', 'GIT_SSL_CAINFO'):
        if os.environ.get(k):
            env[k] = os.environ[k]
    ssh = f'ssh -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile={d}/known_hosts -o BatchMode=yes'
    if os.path.exists(f'{d}/id_ed25519'):
        ssh += f' -i {d}/id_ed25519'
    env['GIT_SSH_COMMAND'] = ssh
    return env


def _git(d, *a, t=900, tree=None):
    args = G._GIT_SAFE + ['-c', 'core.symlinks=true', '-c', 'filter.lfs.required=false']
    if tree:
        args += [f'--work-tree={tree}']
    return _run(args + list(a), cwd=tree or d, t=t, env=_git_env(d))


def _fetch(d, url, branch):
    """Fetch one branch (or the default one) into d/repo.git. Returns (commit, branch)."""
    if not os.path.isdir(f'{d}/repo.git'):
        rc, out = _git(d, 'init', '-q', '--bare', f'{d}/repo.git')
        if rc:
            raise RuntimeError('git: ' + out[-200:])
        _git(d, 'config', 'core.bare', 'false')
    if not branch:
        rc, out = _git(d, 'ls-remote', '--symref', '--', url, 'HEAD', t=120)
        if rc:
            raise RuntimeError(_git_error(out))
        m = re.search(r'ref: refs/heads/(\S+)\s+HEAD', out)
        branch = m.group(1) if m else 'main'
    rc, out = _git(d, 'fetch', '-q', '--force', '--depth', '1', '--no-tags', '--', url, f'+refs/heads/{branch}:refs/vp/new')
    if rc and 'refs/heads/' in out:                 # not a branch: a tag such as v2.0
        rc, out = _git(d, 'fetch', '-q', '--force', '--depth', '1', '--no-tags', '--', url, f'+refs/tags/{branch}:refs/vp/new')
    if rc:
        raise RuntimeError(_git_error(out))
    rc, commit = _git(d, 'rev-parse', 'refs/vp/new^{commit}')
    return commit.split()[-1], branch


def _git_error(out):
    if re.search(r'could not read Username|Authentication failed|Repository not found|publickey|Permission denied|403', out, re.I):
        return 'AUTH'
    if re.search(r"couldn't find remote ref|Remote branch .* not found", out, re.I):
        return 'This branch or tag does not exist in the repository.'
    return 'Could not fetch the repository: ' + (out or '')[-300:]


def _subject(d, commit):
    rc, out = _git(d, 'log', '-1', '--format=%h %s', commit)
    return out[:160] if rc == 0 else commit[:7]


def _purge_drafts():
    base = os.path.join(DATA, '_drafts')
    try:
        for n in os.listdir(base):
            p = os.path.join(base, n)
            if _DRAFT_RE.match(n) and time.time() - os.lstat(p).st_mtime > 86400:
                shutil.rmtree(p, ignore_errors=True)
    except OSError:
        pass


def _draft_dir(did):
    return os.path.join(DATA, '_drafts', did) if _DRAFT_RE.match(str(did or '')) else None


# ------------------------------------------------------------------ what this server has
def _pythons():
    from panel.routes.python_projects import runtimes
    return runtimes()


def _node_versions():
    from panel.routes import nodejs_projects as N
    d = N._nvm_run_dir()
    out = [v.lstrip('v') for v in (N._nvm_versions(d) if d else [])]
    return sorted(out, key=lambda v: tuple(int(x) for x in v.split('.')), reverse=True)


def _go_bin():
    return next((p for p in ('/usr/local/go/bin/go', shutil.which('go') or '') if p and os.path.exists(p)), '')


def _docker_ok():
    if not shutil.which('docker'):
        return 'Docker is not installed. Install it from the App Store first.'
    rc, _ = _run(['docker', 'info'], t=30)
    if rc:
        return 'Docker is not running. Start it under App Store > Docker.'
    rc, _ = _run(['docker', 'compose', 'version'], t=30)
    return 'Docker Compose is missing. Reinstall Docker from the App Store.' if rc else ''


def _pg_ok():
    from panel.routes.databases import _unit_active
    return bool(shutil.which('psql')) and (_unit_active('postgresql') or bool(_run(['bash', '-c', "systemctl list-units --type=service --state=active --no-legend --plain 'postgresql*' | grep -q ."])[0] == 0))


def _needs(p):
    """What the plan needs that this server does not have (sentences for the admin)."""
    out = []
    if p['type'] == 'php':
        ok = _php_choices(p)
        if not ok:
            lo, hi = p.get('php_min') or '', p.get('php_max') or ''
            out.append(f'{p["framework"]} needs PHP {lo or "7.4"}' + (f' to {hi}' if hi else ' or newer') + '. Install it from the App Store first.')
    elif p['type'] == 'docker':
        e = _docker_ok()
        if e:
            out.append(e)
    elif p['type'] == 'go' and not _go_bin():
        out.append('Go is not installed. Install it under Go Projects > Go versions first.')
    elif p['type'] == 'python' and not _py_choices(p):
        out.append(f'Python {p.get("python_min") or "3.8"} or newer is needed. Install it under Python Projects > Python versions.')
    if p.get('database') == 'mysql' and not W._db_engine():
        out.append('The project needs MySQL or MariaDB. Install one from the App Store first.')
    if p.get('database') == 'postgresql' and not _pg_ok():
        out.append('The project needs PostgreSQL. Install it from the App Store first, or choose "No database" and enter your own connection.')
    return out


def _php_choices(p):
    lo, hi = W._vt(p.get('php_min') or '7.0'), p.get('php_max')
    return [v for v in W._php_versions() if W._vt(v) >= lo and (not hi or W._vt(v) <= W._vt(hi))]


def _py_choices(p):
    lo = W._vt(p.get('python_min') or '3.8')
    return [r['version'] for r in _pythons() if W._vt(r['version']) >= lo]


def _php_best(choices):
    return next((v for v in ('8.4', '8.3', '8.5', '8.2') if v in choices), choices[0] if choices else '')


# ------------------------------------------------------------------ API: check
@websites_bp.route('/api/github/check', methods=['POST'])
def gh_check():
    if not req(): return jsonify({'ok': False}), 401
    d = request.get_json() or {}
    try:
        url, branch, folder = parse_url(d.get('url'))
    except ValueError as e:
        return jsonify({'ok': False, 'error': str(e)}), 400
    branch = str(d.get('branch') or '').strip() or branch
    folder = str(d.get('folder') or '').strip().strip('/') or folder
    if branch and (not G._BRANCH_RE.match(branch) or '..' in branch or branch.startswith('-')):
        return jsonify({'ok': False, 'error': 'Invalid branch name'}), 400
    if folder and (not _REL_RE.match(folder) or '..' in folder):
        return jsonify({'ok': False, 'error': 'Invalid folder name'}), 400
    if not shutil.which('git'):
        rc, out = _run(['bash', '-c', 'apt-get install -y git || dnf install -y git || yum install -y git'], t=600, env=dict(os.environ, DEBIAN_FRONTEND='noninteractive'))
        if not shutil.which('git'):
            return jsonify({'ok': False, 'error': 'Git could not be installed: ' + out[-200:]}), 500
    _purge_drafts()
    did = str(d.get('draft') or '')
    if not (_draft_dir(did) and os.path.isdir(_draft_dir(did))):
        did = 'd' + secrets.token_hex(8)
    os.makedirs(_draft_dir(did), mode=0o700, exist_ok=True)
    os.chmod(DATA, 0o700)
    save_job(f'gh_check_{did}', {'running': True, 'started': time.time()})
    threading.Thread(target=_check, args=(did, url, branch, folder), daemon=True).start()
    return jsonify({'ok': True, 'draft': did})


@websites_bp.route('/api/github/check/<did>')
def gh_check_status(did):
    if not req(): return jsonify({'ok': False}), 401
    if not _draft_dir(did):
        return jsonify({'ok': False, 'error': 'Not found'}), 404
    return jsonify(dict(load_job(f'gh_check_{did}', {'running': False, 'error': 'Check again'}), ok=True))


def _check(did, url, branch, folder):
    d = _draft_dir(did)
    job = f'gh_check_{did}'
    try:
        key = f'{d}/id_ed25519'
        use = _ssh_url(url) if os.path.exists(key) else url
        try:
            commit, branch = _fetch(d, use, branch)
        except RuntimeError as e:
            if str(e) != 'AUTH':
                raise
            # private (or misspelled) repository: offer a read-only deploy key
            if not os.path.exists(key):
                rc, out = _run(['ssh-keygen', '-t', 'ed25519', '-N', '', '-C', 'vortexpanel-' + did, '-f', key], t=30)
                if rc:
                    raise RuntimeError('creating a deploy key failed: ' + out[-200:])
            save_job(job, {'running': False, 'done': True, 'need_key': True, 'public_key': open(key + '.pub').read().strip(),
                           'key_url': (url[:-4] if url.endswith('.git') else url) + '/settings/keys/new' if url.startswith('https://github.com/') else '',
                           'error': 'The repository does not exist or is private.'})
            return
        src = f'{d}/src'
        shutil.rmtree(src, ignore_errors=True)
        os.makedirs(src, 0o700)
        rc, out = _git(d, 'checkout', '-q', '-f', commit, '--', '.', tree=src)
        if rc:
            raise RuntimeError('Reading the repository failed: ' + out[-300:])
        root = os.path.join(src, folder) if folder else src
        if folder and (not os.path.isdir(root) or os.path.realpath(root) != os.path.normpath(os.path.join(os.path.realpath(src), folder))):
            raise RuntimeError(f'The folder {folder} does not exist in the repository.')
        res = D.detect(root)
        for p in res['options']:
            _dress(p, root)
        warn = []
        if D.has(src, '.gitmodules'):
            warn.append('The repository uses Git submodules. They are not downloaded, so parts of the project may be missing.')
        if re.search(r'filter=lfs', D.read(src, '.gitattributes')):
            warn.append('The repository keeps large files in Git LFS. They are not downloaded.')
        out = {'running': False, 'done': True, 'success': True, 'draft': did, 'url': use, 'branch': branch, 'folder': folder,
               'commit': _subject(d, commit), 'options': res['options'], 'env': res['env'], 'env_file': res['env_file'], 'warnings': warn,
               'folders': [] if res['options'] else D.subprojects(root)}
        with open(f'{d}/draft.json', 'w') as f:
            json.dump(dict(out, commit_id=commit), f)
        save_job(job, out)
    except Exception as e:  # noqa: BLE001
        save_job(job, {'running': False, 'done': True, 'success': False, 'error': str(e)[:600]})


def _dress(p, root):
    """Add this server's choices to a plan."""
    if p['type'] == 'php':
        p['php_versions'] = _php_choices(p)
        p['php'] = _php_best(p['php_versions'])
    elif p['type'] == 'python':
        p['python_versions'] = _py_choices(p)
        p['python'] = p['python_want'] if p.get('python_want') in p['python_versions'] else (p['python_versions'] or [''])[0]
    elif p['type'] == 'docker' and not _docker_ok():
        try:
            cfg = _compose_config(p, root, {r['key']: r['value'] for r in D.env_example(root)[0]})
            p['blocked'] = D.compose_check(cfg, root)
            p['web'] = D.compose_web(cfg)
            p['services'] = [{'name': n, 'image': s.get('image') or 'built from the repository'} for n, s in cfg['services'].items()]
            if p['web']:
                p['service'], p['port'] = p['web'][0]['service'], p['web'][0]['port']
        except RuntimeError as e:
            p['notes'].append(str(e))
    p['needs'] = _needs(p)


# ------------------------------------------------------------------ users and services
def _mk_user(aid):
    u = 'vpa-' + hashlib.sha256(aid.encode()).hexdigest()[:10]
    home = os.path.join(HOMES, u)
    try:
        pwd.getpwnam(u)
    except KeyError:
        shell = next((s for s in ('/usr/sbin/nologin', '/sbin/nologin') if os.path.exists(s)), '/bin/false')
        rc, out = _run(['useradd', '-r', '-U', '-M', '-d', home, '-s', shell, u], t=30)
        if rc:
            raise RuntimeError('creating the project user failed: ' + out[-200:])
    _mkdir(HOMES, 0o711)
    _mkdir(home, 0o700)
    pw = pwd.getpwnam(u)
    os.lchown(home, pw.pw_uid, pw.pw_gid)
    return u, home


def _rm_user(u):
    if re.fullmatch(r'vpa-[0-9a-f]{10}', u or ''):
        _run(['pkill', '-KILL', '-u', u], t=10)
        _run(['userdel', u], t=30)
        shutil.rmtree(os.path.join(HOMES, u), ignore_errors=True)


def _svc(aid):
    return f'vortex-app-{aid}'


def _free_port():
    used = {int(a.get('port') or 0) for a in apps()}
    for _ in range(400):
        p = 21000 + secrets.randbelow(8000)
        if p in used:
            continue
        with socket.socket() as s:
            try:
                s.bind(('127.0.0.1', p))
                return p
            except OSError:
                continue
    raise RuntimeError('no free port found')


def _envq(v):
    return '"' + str(v).replace('\\', '\\\\').replace('"', '\\"').replace('$', '\\$').replace('`', '\\`') + '"'


def _write_service(a):
    d = os.path.join(ETC, a['id'])
    _mkdir(ETC, 0o755)
    _mkdir(d, 0o750)
    gid = pwd.getpwnam(a['user']).pw_gid
    os.chown(d, 0, gid)
    start = a['start']
    simple = not re.search(r'[;&|<>\n]', start) and not re.match(r'^[A-Za-z_]\w*=', start)
    files = {'start.sh': (0o750, '#!/bin/bash\n# written by VortexPanel (Websites > From GitHub)\ncd ' + shlex.quote(a['work']) + ' || exit 1\n'
                          + ('exec ' if simple else '') + start + '\n'),
             'env': (0o640, ''.join(f'{k}={_envq(v)}\n' for k, v in _env_of(a).items()))}
    for n, (mode, text) in files.items():
        with open(os.path.join(d, n), 'w') as f:
            f.write(text)
        os.chown(os.path.join(d, n), 0, gid)
        os.chmod(os.path.join(d, n), mode)
    unit = f"""[Unit]
Description=VortexPanel app {a['domain']}
After=network-online.target mysql.service mariadb.service postgresql.service redis-server.service
StartLimitIntervalSec=120
StartLimitBurst=6

[Service]
Type=simple
User={a['user']}
Group={a['user']}
EnvironmentFile={d}/env
ExecStart=/bin/bash {d}/start.sh
Restart=always
RestartSec=4
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=full
ProtectHome=true
ProtectKernelTunables=true
ProtectControlGroups=true
RestrictSUIDSGID=true
CapabilityBoundingSet=
{'MemoryMax=' + a['mem_limit'] if a.get('mem_limit') else ''}

[Install]
WantedBy=multi-user.target
"""
    with open(f'/etc/systemd/system/{_svc(a["id"])}.service', 'w') as f:
        f.write(unit)
    if shutil.which('restorecon'):
        _run(['restorecon', '-R', d, f'/etc/systemd/system/{_svc(a["id"])}.service'], t=30)
    _run(['systemctl', 'daemon-reload'], t=60)


def _env_of(a):
    env = {'HOME': os.path.join(HOMES, a['user']), 'PORT': str(a['port']), 'HOST': '127.0.0.1', 'NODE_ENV': 'production', 'PYTHONUNBUFFERED': '1',
           'PATH': _path_of(a)}
    env.update({r['key']: r['value'] for r in a.get('env') or [] if r['key'] not in ('PORT', 'PATH', 'HOME')})
    return env


def _path_of(a):
    base = '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin'
    if a['type'] == 'python':
        return os.path.join(a['work'], '.venv/bin') + ':' + base
    if a.get('node_dir'):
        return os.path.join(a['work'], 'node_modules/.bin') + ':' + a['node_dir'] + ':' + os.path.join(HOMES, a['user'], 'bin') + ':' + base
    if a['type'] == 'go':
        return os.path.dirname(_go_bin() or '/usr/local/go/bin/go') + ':' + base
    return base


def _listening(aid):
    """Local TCP ports the service's processes listen on."""
    _, cg = _run(['systemctl', 'show', '-p', 'ControlGroup', '--value', _svc(aid)], t=15)
    pids = set()
    for root in (f'/sys/fs/cgroup{cg}', f'/sys/fs/cgroup/systemd{cg}'):
        if cg and os.path.isdir(root):
            for d, _x, _y in os.walk(root):
                try:
                    pids |= set(open(os.path.join(d, 'cgroup.procs')).read().split())
                except OSError:
                    pass
            break
    _, out = _run(['ss', '-ltnpH'], t=15)
    ports = []
    for l in out.splitlines():
        if set(re.findall(r'pid=(\d+)', l)) & pids:
            m = re.search(r':(\d+)$', l.split()[3])
            if m:
                ports.append(int(m.group(1)))
    return ports


def _http(port, host, path='/', t=25):
    """HTTP status of the app itself (0 = no answer)."""
    try:
        c = http.client.HTTPConnection('127.0.0.1', port, timeout=t)
        c.request('GET', path, headers={'Host': host, 'User-Agent': 'VortexPanel', 'Accept': '*/*', 'X-Forwarded-Proto': 'https', 'X-Forwarded-For': '127.0.0.1'})
        return c.getresponse().status
    except Exception:  # noqa: BLE001
        return 0


def _start_service(a, log, wait=150):
    """Start it and wait until it listens. Sets a['port'] to the port it really uses. Returns the HTTP status."""
    _write_service(a)
    _run(['systemctl', 'reset-failed', _svc(a['id'])], t=15)
    _run(['systemctl', 'enable', _svc(a['id'])], t=30)
    _run(['systemctl', 'restart', _svc(a['id'])], t=90)
    end = time.time() + wait
    stable = 0
    while time.time() < end:
        time.sleep(2)
        ports = _listening(a['id'])
        if ports:
            if a['port'] not in ports:
                stable += 1
                if stable < 4:
                    continue
                log(f'The program listens on port {ports[0]} instead of the one it was given; using that')
                a['port'] = ports[0]
            for _ in range(12):
                st = _http(a['port'], a['domain'], t=8 if _ else 30)
                if st:
                    log(f'The program is running and answers (HTTP {st})')
                    return st
                time.sleep(2)
            break
        _, state = _run(['systemctl', 'is-failed', _svc(a['id'])], t=15)
        if state == 'failed':
            break
    _, out = _run(['journalctl', '-u', _svc(a['id']), '-n', '40', '--no-pager', '-o', 'cat'], t=20)
    log(_tail(out, 2500))
    raise RuntimeError('the program did not start or did not answer: ' + _fail_text(out))


# ------------------------------------------------------------------ databases
def _pg(q, db='postgres'):
    from panel.routes.databases import pg_cmd
    out, err = pg_cmd(q, db)
    if err:
        raise RuntimeError(err)
    return out


def _mk_db(a, log):
    kind = a['database']
    if kind == 'mysql':
        n, u, p = W._create_database(a['domain'], W._db_engine(), log)
        a['db'] = {'kind': 'mysql', 'name': n, 'user': u, 'pass': p, 'host': '127.0.0.1' if _tcp_ok(u, p, n) else 'localhost', 'port': 3306}
    elif kind == 'postgresql':
        n = re.sub(r'[^a-z0-9_]', '_', a['domain'])[:40] + '_' + W._rand(4).lower()
        n = n if n[0].isalpha() else 'app_' + n
        p = W._rand(24)
        _pg(f"CREATE ROLE \"{n}\" LOGIN PASSWORD '{p}';")
        a['db'] = {'kind': 'postgresql', 'name': n, 'user': n, 'pass': p, 'host': '127.0.0.1', 'port': 5432}
        _pg(f'CREATE DATABASE "{n}" OWNER "{n}";')
        log(f'PostgreSQL database {n} created')


def _cnf(db):
    fd, p = tempfile.mkstemp(prefix='vp-db-')
    with os.fdopen(fd, 'w') as f:
        f.write(f'[client]\nuser={db["user"]}\npassword="{db["pass"]}"\nhost={db.get("host", "localhost")}\n')
    return p


def _mysql_bin(n):
    return shutil.which({'mysql': 'mysql', 'mysqldump': 'mysqldump'}[n]) or shutil.which({'mysql': 'mariadb', 'mysqldump': 'mariadb-dump'}[n]) or n


def _tcp_ok(u, p, n):
    """MySQL accounts are 'user'@'localhost'; with skip-name-resolve a TCP connection does not match them."""
    c = _cnf({'user': u, 'pass': p, 'host': '127.0.0.1'})
    try:
        return _run([_mysql_bin('mysql'), f'--defaults-extra-file={c}', '-e', 'SELECT 1', n], t=20)[0] == 0
    finally:
        os.unlink(c)


def _drop_db(db):
    if not db:
        return
    if db['kind'] == 'mysql':
        W._drop_database(db['name'], db['user'], W._db_engine())
    else:
        for q in (f'DROP DATABASE IF EXISTS "{db["name"]}" WITH (FORCE);', f'DROP ROLE IF EXISTS "{db["user"]}";'):
            try:
                _pg(q)
            except RuntimeError:
                pass


def _import_sql(db, path, log):
    """The repository's .sql file, loaded with the new database's own account (never as root)."""
    c = _cnf(db)
    try:
        with open(os.open(path, os.O_RDONLY | os.O_NOFOLLOW), 'rb') as f:
            r = subprocess.run([_mysql_bin('mysql'), f'--defaults-extra-file={c}', '--local-infile=0', '--default-character-set=utf8mb4', db['name']],
                               stdin=f, capture_output=True, timeout=1800)
        if r.returncode:
            raise RuntimeError(f'loading {os.path.basename(path)} failed: ' + r.stderr.decode('utf-8', 'replace')[-300:])
    finally:
        os.unlink(c)
    log(f'{os.path.basename(path)} loaded into the database')


def _dump_db(a):
    db = a.get('db')
    if not db:
        return ''
    d = os.path.join(_app_dir(a['id']), 'backup')
    _mkdir(d, 0o700)
    dest = os.path.join(d, time.strftime('db-%Y%m%d-%H%M%S.sql'))
    with open(os.open(dest, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), 'wb') as f:
        if db['kind'] == 'mysql':
            c = _cnf(db)
            try:
                r = subprocess.run([_mysql_bin('mysqldump'), f'--defaults-extra-file={c}', '--single-transaction', '--no-tablespaces', '--routines', '--triggers',
                                    '--default-character-set=utf8mb4', db['name']], stdout=f, stderr=subprocess.PIPE, timeout=3600)
            finally:
                os.unlink(c)
        else:
            r = subprocess.run([shutil.which('runuser') or '/usr/sbin/runuser', '-u', 'postgres', '--', 'pg_dump', db['name']], stdout=f, stderr=subprocess.PIPE,
                               timeout=3600, cwd='/')
    if r.returncode:
        os.unlink(dest)
        raise RuntimeError('saving the database before the update failed, nothing was changed: ' + r.stderr.decode('utf-8', 'replace')[-200:])
    for old in sorted(os.listdir(d))[:-3]:
        os.unlink(os.path.join(d, old))
    return dest


def _restore_db(a, dump):
    db = a['db']
    if db['kind'] == 'mysql':
        e = W._db_engine()
        ok, err = W._sql(f"DROP DATABASE IF EXISTS `{db['name']}`; CREATE DATABASE `{db['name']}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;", e)
        if not ok:
            raise RuntimeError(err[-200:])
        c = _cnf(db)
        try:
            with open(dump, 'rb') as f:
                r = subprocess.run([_mysql_bin('mysql'), f'--defaults-extra-file={c}', '--default-character-set=utf8mb4', db['name']], stdin=f, capture_output=True, timeout=3600)
        finally:
            os.unlink(c)
    else:
        _pg(f'DROP DATABASE IF EXISTS "{db["name"]}" WITH (FORCE);')
        _pg(f'CREATE DATABASE "{db["name"]}" OWNER "{db["user"]}";')
        with open(dump, 'rb') as f:
            r = subprocess.run([shutil.which('runuser') or '/usr/sbin/runuser', '-u', 'postgres', '--', 'psql', '-X', '-q', '-v', 'ON_ERROR_STOP=1', db['name']],
                               stdin=f, capture_output=True, timeout=3600, cwd='/')
    if r.returncode:
        raise RuntimeError(r.stderr.decode('utf-8', 'replace')[-200:])


# ------------------------------------------------------------------ settings
_PLACEHOLDER = re.compile(r'^$|change|your|xxx|secret|example|replace|todo|password|<.*>|^null$|^""$', re.I)


def fill_env(rows, example, a, url):
    """Settings the admin left at the example's value get this server's: address, database, secrets."""
    ex = {r['key']: r['value'] for r in example}
    db = a.get('db') or {}
    scheme = 'mysql' if db.get('kind') == 'mysql' else 'postgresql'
    vals = {}
    if db:
        vals.update({k: v for ks, v in (
            (('DB_CONNECTION', 'DB_DRIVER', 'DB_TYPE', 'DATABASE_TYPE'), 'mysql' if scheme == 'mysql' else 'pgsql' if a['type'] == 'php' else 'postgres'),
            (('DB_HOST', 'DB_HOSTNAME', 'DB_SERVER', 'DATABASE_HOST', 'MYSQL_HOST', 'POSTGRES_HOST', 'PGHOST', 'POSTGRES_SERVER'), db['host']),
            (('DB_PORT', 'DATABASE_PORT', 'MYSQL_PORT', 'POSTGRES_PORT', 'PGPORT'), str(db['port'])),
            (('DB_DATABASE', 'DB_NAME', 'DATABASE_NAME', 'MYSQL_DATABASE', 'MYSQL_DB', 'POSTGRES_DB', 'PGDATABASE'), db['name']),
            (('DB_USERNAME', 'DB_USER', 'DATABASE_USER', 'DATABASE_USERNAME', 'MYSQL_USER', 'POSTGRES_USER', 'PGUSER'), db['user']),
            (('DB_PASSWORD', 'DB_PASS', 'DATABASE_PASSWORD', 'MYSQL_PASSWORD', 'POSTGRES_PASSWORD', 'PGPASSWORD'), db['pass']),
            (('DATABASE_URL', 'DB_URL', 'DATABASE_URI', 'SQLALCHEMY_DATABASE_URI'), f'{scheme}://{db["user"]}:{db["pass"]}@{db["host"]}:{db["port"]}/{db["name"]}'),
        ) for k in ks})
    vals.update({k: url for k in ('APP_URL', 'BASE_URL', 'SITE_URL', 'PUBLIC_URL', 'NEXTAUTH_URL', 'AUTH_URL', 'NEXT_PUBLIC_APP_URL', 'NEXT_PUBLIC_SITE_URL', 'APP_BASE_URL', 'FRONTEND_URL')})
    vals.update({'APP_ENV': 'prod' if a.get('setup') == 'symfony' else 'production', 'APP_DEBUG': 'false', 'NODE_ENV': 'production', 'DEBUG': 'False' if a['type'] == 'python' else 'false'})
    out, made = [], 0
    for r in rows:
        r = dict(r)
        same = r['value'] == ex.get(r['key'], '')
        if same and r['key'] in vals:
            r['value'] = vals[r['key']]
        elif same and r['key'] == 'APP_KEY' and a.get('setup') == 'laravel':
            pass                                                  # php artisan key:generate
        elif same and re.search(r'(SECRET|SALT|PASSWORD|PASSWD|_PASS$|APP_KEY)', r['key'], re.I) and _PLACEHOLDER.search(r['value']) \
                and not re.search(r'MAIL|SMTP|AWS|GITHUB|GOOGLE|FACEBOOK|TWITTER|STRIPE|REDIS|OAUTH|CLIENT|PUSHER|S3|DISCORD|SLACK', r['key'], re.I):
            r['value'] = secrets.token_hex(24)
            made += 1
        out.append(r)
    keys = {r['key'] for r in out}
    if db and not (keys & {'DATABASE_URL', 'DB_HOST', 'DB_DATABASE', 'DB_NAME'}) and a['type'] in ('node', 'python', 'go'):
        out.append({'key': 'DATABASE_URL', 'value': vals['DATABASE_URL'], 'secret': True})
    if a.get('setup') == 'laravel':
        for k in ('DB_CONNECTION', 'DB_HOST', 'DB_PORT', 'DB_DATABASE', 'DB_USERNAME', 'DB_PASSWORD', 'APP_URL'):
            if k not in keys and k in vals:
                out.append({'key': k, 'value': vals[k], 'secret': k == 'DB_PASSWORD'})
    return out, made


def _dotenv(rows):
    out = []
    for r in rows:
        v = str(r['value'])
        if v and not re.fullmatch(r'[A-Za-z0-9_./:@%+,=-]+', v):
            v = "'" + v + "'" if "'" not in v else '"' + v.replace('\\', '\\\\').replace('"', '\\"').replace('$', '\\$') + '"'
        out.append(f'{r["key"]}={v}')
    return '\n'.join(out) + '\n'


def _clean_env(rows):
    out, seen = [], set()
    for r in rows if isinstance(rows, list) else []:
        k, v = str((r or {}).get('key') or '').strip(), str((r or {}).get('value') if (r or {}).get('value') is not None else '')
        if not k:
            continue
        if not re.fullmatch(r'[A-Za-z_][A-Za-z0-9_]{0,120}', k):
            raise ValueError(f'Invalid setting name: {k[:40]}')
        if re.search(r'[\x00\r\n]', v) or len(v) > 8000:
            raise ValueError(f'The value of {k} must be one line')
        if k in ('LD_PRELOAD', 'LD_LIBRARY_PATH', 'BASH_ENV') or k in seen:
            continue
        seen.add(k)
        out.append({'key': k, 'value': v, 'secret': bool(r.get('secret'))})
    return out[:300]


# ------------------------------------------------------------------ API: install
@websites_bp.route('/api/github/install', methods=['POST'])
def gh_install():
    if not req(): return jsonify({'ok': False}), 401
    d = request.get_json() or {}
    dd = _draft_dir(d.get('draft'))
    try:
        with open(f'{dd}/draft.json') as f:
            draft = json.load(f)
    except (OSError, ValueError, TypeError):
        return jsonify({'ok': False, 'error': 'Check the repository again first'}), 400
    try:
        i = int(d.get('option') or 0)
        plan = dict(draft['options'][i])
    except (ValueError, IndexError):
        return jsonify({'ok': False, 'error': 'Choose how to install the project'}), 400
    domain = str(d.get('domain') or '').strip().lower()
    try:
        a = _make_app(domain, draft, plan, d)
    except ValueError as e:
        return jsonify({'ok': False, 'error': str(e)}), 400
    job = f'gh_app_{a["id"]}'
    with _LOCK:
        if load_job(job, {}).get('running'):
            return jsonify({'ok': False, 'error': f'An install for {domain} is already running'}), 409
        save_job(job, {'running': True, 'done': False, 'lines': ['Starting...'], 'started': time.time()})
    threading.Thread(target=_install_job, args=(a, dd, draft, d), daemon=True).start()
    return jsonify({'ok': True, 'id': a['id']})


def _cmd(v, name):
    v = str(v or '').strip()
    if len(v) > 1000 or re.search(r'[\x00\r\n]', v):
        raise ValueError(f'{name} must be one line')
    return v


def _make_app(domain, draft, plan, d):
    if not is_valid_domain(domain) or '*' in domain:
        raise ValueError('Enter a valid domain')
    if _find_site_config(domain)[0]:
        raise ValueError(f'{domain} already exists. Use a new domain, or delete the website first.')
    aid = re.sub(r'[^a-z0-9]+', '-', domain).strip('-')[:60]
    if load_app(aid):
        raise ValueError(f'{domain} is already installed from GitHub')
    base = os.path.join(get_webroot().rstrip('/'), domain)
    if os.path.lexists(base) and (not os.path.isdir(base) or os.path.islink(base) or os.listdir(base)):
        raise ValueError(f'The folder {base} is not empty. Move or delete it first.')
    if plan.get('blocked'):
        raise ValueError('This project cannot be installed safely: ' + ' '.join(plan['blocked'][:3]))
    a = {'id': aid, 'domain': domain, 'url': draft['url'], 'branch': draft['branch'], 'folder': draft.get('folder') or '', 'type': plan['type'],
         'framework': plan['framework'], 'setup': plan.get('setup') or '', 'base': base, 'created': time.time(), 'exts': plan.get('exts') or [],
         'commit_id': draft['commit_id'], 'commit': draft['commit'], 'compose_file': plan.get('compose_file') or '', 'frontend': bool(plan.get('frontend')),
         'package_manager': plan.get('package_manager') or 'npm', 'extra': plan.get('extra') or ''}
    a['work'] = os.path.join(base, a['folder']) if a['folder'] else base
    for k in ('install', 'build', 'start', 'migrate'):
        a[k] = _cmd(d.get(k, plan.get(k)), k.capitalize() + ' command')
    a['docroot'] = str(d.get('docroot', plan.get('docroot')) or '').strip().strip('/')
    if a['docroot'] and (not _REL_RE.match(a['docroot']) or '..' in a['docroot'] or ' ' in a['docroot']):
        raise ValueError('The website folder must be a folder inside the project')
    a['database'] = str(d.get('database', plan.get('database')) or 'none')
    if a['database'] not in ('none', 'mysql', 'postgresql'):
        raise ValueError('Unknown database')
    if a['type'] in ('docker', 'static'):
        a['database'] = 'none'
    a['env'] = _clean_env(d.get('env'))
    a['env_file'] = draft.get('env_file') or ''
    mem = str(d.get('mem_limit') or '').strip().upper()
    if mem and not re.fullmatch(r'\d{2,6}M|\d{1,3}G', mem):
        raise ValueError('The memory limit must look like 512M or 1G')
    a['mem_limit'] = mem
    if a['type'] == 'php':
        a['php'] = str(d.get('php') or plan.get('php') or '')
        if a['php'] not in W._php_versions():
            raise ValueError('Choose an installed PHP version')
        a['sql_file'] = str(d.get('sql_file', plan.get('sql_file')) or '')
        if a['sql_file'] and a['sql_file'] not in (plan.get('sql_files') or []):
            raise ValueError('Choose the .sql file from the list')
    if a['type'] == 'python':
        a['python'] = str(d.get('python') or plan.get('python') or '')
        if a['python'] not in [r['version'] for r in _pythons()]:
            raise ValueError('Choose an installed Python version')
    if a['type'] in ('node', 'static'):
        a['node'] = str(d.get('node', plan.get('node')) or '').strip()
        if a['node'] and not re.fullmatch(r'\d{1,2}(\.\d+){0,2}', a['node']):
            raise ValueError('The Node.js version must look like 22')
    if a['type'] == 'docker':
        a['service'] = str(d.get('service') or plan.get('service') or 'app')
        try:
            a['cport'] = int(d.get('port') or plan.get('port') or 0)
        except ValueError:
            a['cport'] = 0
        if not 1 <= a['cport'] <= 65535:
            raise ValueError('Enter the port the program listens on inside the container')
    if a['type'] in ('node', 'python', 'go') and not a['start']:
        raise ValueError('Enter the start command')
    need = _needs(dict(plan, database=a['database']))
    if need:
        raise ValueError(' '.join(need))
    if a['type'] != 'docker' and shutil.disk_usage(get_webroot()).free < 1024 ** 3 or shutil.disk_usage('/').free < 700 * 1024 ** 2:
        raise ValueError('Less than 1 GB of disk space is free')
    a['admin_user'] = str(d.get('admin_user') or '').strip() or 'admin'
    a['admin_email'] = str(d.get('admin_email') or '').strip() or f'admin@{domain}'
    a['title'] = str(d.get('title') or '').strip()[:100] or domain
    if not re.fullmatch(r'[A-Za-z0-9_-]{3,30}', a['admin_user']):
        raise ValueError('The admin user name may contain letters, digits, _ and - (3 to 30)')
    if not re.fullmatch(r'[^@\s\'"\\]+@[^@\s\'"\\]+\.[A-Za-z]{2,}', a['admin_email']):
        raise ValueError('Enter a valid admin email')
    if re.search(r'[\'"\\\r\n<>]', a['title']):
        raise ValueError('The site title may not contain quotes or backslashes')
    return a


class _Log:
    def __init__(self, aid, action):
        self.key = f'gh_app_{aid}'
        self.state = {'running': True, 'done': False, 'lines': [], 'started': time.time(), 'action': action}

    def __call__(self, msg):
        for l in str(msg).splitlines() or ['']:
            self.state['lines'].append(l[:600])
        self.state['lines'] = self.state['lines'][-600:]
        save_job(self.key, self.state)

    def end(self, **kw):
        self.state.update({'running': False, 'done': True}, **kw)
        save_job(self.key, self.state)


def _install_job(a, dd, draft, d):
    log = _Log(a['id'], 'install')
    made = {}
    try:
        log(f'Installing {a["framework"]} from {G._mask(a["url"])} ({a["commit"]}) on {a["domain"]}')
        a['proxied'] = a['type'] in ('node', 'python', 'go', 'docker')
        ad = _app_dir(a['id'])
        shutil.rmtree(ad, ignore_errors=True)
        os.makedirs(ad, mode=0o700)
        made['data'] = True
        for n in ('repo.git', 'id_ed25519', 'id_ed25519.pub', 'known_hosts'):
            if os.path.exists(f'{dd}/{n}'):
                shutil.move(f'{dd}/{n}', f'{ad}/{n}')
        # 1. website
        site = os.path.join(a['base'], '.vp-site') if a['proxied'] else os.path.join(a['work'], a['docroot']) if a['docroot'] else a['work']
        a['site'] = site.rstrip('/')
        made['files'] = True
        _mkdir(a['base'], 0o755)
        up = os.path.dirname(a['base'])             # /www/wwwroot, /www: the project's user must get through
        while up != '/':
            m = os.stat(up).st_mode & 0o7777
            if not m & 0o001:
                os.chmod(up, m | 0o011)
            up = os.path.dirname(up)
        if a['work'] != a['base']:
            _mkdir(a['work'], 0o755)
        from panel.routes.wp_toolkit import _detect_webserver
        a['webserver'] = _detect_webserver()
        if a['proxied'] and a['webserver'] != 'nginx':
            pass                    # the domain is added as a reverse proxy at the end
        else:
            ok, res = create_site_core(a['domain'], a['site'], a.get('php') or 'static')
            if not ok:
                raise RuntimeError(res.get('error') or 'creating the website failed')
            made['site'] = True
            _mkdir(a['site'], 0o755)
            log(f'Website {a["domain"]} created')
        # 2. certificate first, so the project is set up with its final address
        a['address'] = 'http://' + a['domain']
        ssl_note = ''
        if d.get('ssl', True):
            try:
                from panel.routes.websites_ssl import _issue_cert
                log('Requesting the SSL certificate...')
                ok, out, _m = _issue_cert(a['domain'], a['admin_email']) if made.get('site') else (False, '', '')
                if ok:
                    a['address'] = 'https://' + a['domain']
                    log('SSL certificate issued')
            except Exception as e:  # noqa: BLE001
                log(f'SSL: {str(e)[:200]}')
            if a['address'].startswith('http:'):
                ssl_note = 'No SSL certificate yet: point the domain to this server, then issue it under Websites > SSL.'
                log(ssl_note)
        # 3. files
        if not a['proxied']:
            for f in ('index.html', '404.html', '.htaccess'):
                try:
                    os.unlink(os.path.join(a['site'], f))
                except OSError:
                    pass
        if a['type'] == 'php':
            a['user'], a['home'] = web_owner(a['php'], a['webserver']), ''
            if a['user'] == 'root':
                raise RuntimeError('the PHP user of this server could not be found')
        else:
            a['user'], a['home'] = _mk_user(a['id'])
            made['user'] = a['user']
        if a['type'] == 'static' and a['webserver'] == 'nginx':
            # a link in the project must not publish files of other accounts
            nginx_edit_site(a['domain'], lambda c: nginx_insert_in_servers(c, '    disable_symlinks if_not_owner;\n', at='start'))
        _checkout(a, a['commit_id'])
        log('Files copied to ' + a['base'])
        # 4. database and settings
        if a['database'] != 'none':
            _mk_db(a, log)
            made['db'] = a['db']
            if a.get('sql_file'):
                p = os.path.join(a['work'], a['sql_file'])
                if os.path.realpath(p) != os.path.normpath(p):
                    raise RuntimeError('the .sql file is a link')
                _import_sql(a['db'], p, log)
        a['env'], n = fill_env(a['env'], draft.get('env') or [], a, a['address'])
        if n:
            log(f'{n} secret setting(s) generated')
        if a['proxied']:
            a['port'] = _free_port()
        # 5. dependencies, build, set-up, start
        a['admin_pass'] = W._rand(18)
        shown = _setup_first(a, log)
        status = _go_live(a, log, first=True)
        if a['proxied']:
            made['proxy'] = True
            _proxy(a, log)
            if not _served(a):
                raise RuntimeError(f'the web server does not serve {a["domain"]} (check its configuration under Websites)')
            st, _b = _site_get(a['domain'])
            if st in (0, 502, 504):
                raise RuntimeError(f'the web server cannot reach the program (HTTP {st})')
            status = max(status, st)
        a.pop('admin_pass')
        a['updated'] = time.time()
        a['token'] = secrets.token_urlsafe(24)
        a['auto'] = False
        save_app(a)
        warn = ''
        if status >= 500:
            warn = f'The website answers with an error (HTTP {status}). The project probably still needs its settings; see the log.'
        log(f'{a["framework"]} is ready on {a["address"]}')
        db = a.get('db') or {}
        log.end(success=True, url=a['address'], path=a['work'], ssl_note=ssl_note, warning=warn, notes=draft['options'][int(d.get('option') or 0)].get('notes') or [],
                app_name=a['framework'], db_name=db.get('name', ''), db_user=db.get('user', ''), db_pass=db.get('pass', ''), db_host=db.get('host', ''), **shown)
        shutil.rmtree(dd, ignore_errors=True)
    except Exception as e:  # noqa: BLE001
        log(f'FAILED: {e}')
        try:
            if os.path.isdir(os.path.join(_app_dir(a['id']), 'repo.git')) and os.path.isdir(dd):     # keep the check result usable
                for n in ('repo.git', 'id_ed25519', 'id_ed25519.pub', 'known_hosts'):
                    if os.path.exists(f'{_app_dir(a["id"])}/{n}') and not os.path.exists(f'{dd}/{n}'):
                        shutil.move(f'{_app_dir(a["id"])}/{n}', f'{dd}/{n}')
            _undo(a, made)
            log('Everything this install created was removed again')
        except Exception as e2:  # noqa: BLE001
            log(f'Cleaning up was not complete: {e2}')
        log.end(success=False, error=str(e)[:600])


def _undo(a, made):
    if a.get('user') or a['type'] == 'docker':
        _stop_all(a, volumes=True)
    if made.get('proxy') and a.get('webserver') != 'nginx':
        from panel.routes import go_projects as _go
        _go.remove_proxy(a['id'], prefix='vortex-app')
    if made.get('site'):
        delete_site_core(a['domain'])
    _drop_db(made.get('db'))
    if made.get('user'):
        _rm_user(made['user'])
    if made.get('files') and a['base'].startswith(get_webroot().rstrip('/') + '/'):
        shutil.rmtree(a['base'], ignore_errors=True)
    if made.get('data'):
        shutil.rmtree(_app_dir(a['id']), ignore_errors=True)


def _checkout(a, commit):
    """Put this commit's files in place. Files that are not in the repository stay."""
    d = _app_dir(a['id'])
    os.makedirs(a['base'], exist_ok=True)
    rc, out = _git(d, 'checkout', '-q', '-f', '--detach', commit, tree=a['base'], t=600)
    if rc:
        raise RuntimeError('copying the files failed: ' + out[-300:])
    if os.path.realpath(a['work']) != os.path.normpath(a['work']):
        raise RuntimeError('the project folder is a link')
    if a['docroot'] and a['type'] == 'php':
        p = os.path.join(a['work'], a['docroot'])
        if not os.path.isdir(p) or os.path.realpath(p) != os.path.normpath(p):
            raise RuntimeError(f'the website folder {a["docroot"]} does not exist in the project')
    _own(a)


def _own(a):
    # settings files that came with the repository: not for other accounts of this server
    _run(['find', a['work'], '-maxdepth', '2', '-type', 'f', '(', '-name', '.env', '-o', '-name', '.env.*', ')', '-exec', 'chmod', 'o-rwx', '{}', '+'], t=60)
    if a['type'] == 'php':
        ensure_web_ownership(a['base'], a['php'], a['webserver'])
        _run(['chown', '-Rh', a['user'], a['base']], t=900)
        return
    pw = pwd.getpwnam(a['user'])
    _run(['chown', '-Rh', f'{pw.pw_uid}:{pw.pw_gid}', a['base']], t=900)
    # programs keep their files to themselves; the web server only reads built and static sites
    os.chmod(a['base'], 0o755 if a['type'] == 'static' else 0o711)
    if a['proxied']:
        s = os.path.join(a['base'], '.vp-site')
        if os.path.isdir(s) and not os.path.islink(s):
            _run(['chown', '-Rh', 'root:root', s], t=30)
        if os.path.isdir(a['work']) and a['work'] != a['base']:
            os.chmod(a['work'], 0o750)
    else:
        selinux_web_context(a['base'])


# ------------------------------------------------------------------ per kind of project
def _node_dir(a, log):
    """bin folder of a Node.js version that fits (installed with nvm when needed)."""
    from panel.routes import nodejs_projects as N
    want = a.get('node') or ''
    have = [v for v in _node_versions() if (v == want or v.startswith(want + '.')) if want] if want else [v for v in _node_versions() if int(v.split('.')[0]) >= 20]
    ok, err = N._ensure_nvm()
    if not ok:
        raise RuntimeError(err)
    if not have:
        log(f'Installing Node.js {want or "LTS"}...')
        out, err, rc = N.sh(f'nvm install {shlex.quote(want) if want else "--lts"} 2>&1', timeout=900, nvm=True)
        if rc:
            raise RuntimeError(f'Node.js {want or "LTS"} could not be installed: ' + _fail_text(out + err))
        have = [v for v in _node_versions() if not want or v == want or v.startswith(want + '.')]
    if not have:
        raise RuntimeError(f'Node.js {want} is not available')
    N._nvm_fix_perms()
    d = N._nvm_run_dir()
    node = N._node_for_user(os.path.join(d, 'versions', 'node', 'v' + have[0], 'bin', 'node'), a['user'])
    if not N.node_libs(node):
        raise RuntimeError(f'Node.js {have[0]} does not run on this system. Enter an older version, such as 22.')
    log(f'Using Node.js {have[0]}')
    return os.path.dirname(node)


def _step(a, title, cmd, log, env=None, t=1800):
    log(f'{title}: {cmd}')
    rc, out = _as(a['user'], cmd, a['work'], env, t)
    if rc:
        log(_tail(out, 2500))
        raise RuntimeError(f'"{cmd[:120]}" failed: ' + _fail_text(out))
    return out


def _js_env(a, log):
    a['node_dir'] = _node_dir(a, log)
    env = {k: v for k, v in _env_of(dict(a, port=a.get('port') or 3000)).items()} if a.get('home') else {'PATH': a['node_dir'] + ':/usr/local/bin:/usr/bin:/bin'}
    if not a.get('port'):
        env.pop('PORT', None)
    env['COREPACK_ENABLE_DOWNLOAD_PROMPT'] = '0'
    env.pop('NODE_ENV', None)                # development packages are needed to build
    return env


def _js_tools(a, env, log):
    """yarn or pnpm for this project only, in its user's home."""
    pm = a['package_manager']
    if pm in ('yarn', 'pnpm') and _as(a['user'], f'command -v {pm}', a['work'], env, 20)[0]:
        ver = ''
        m = re.match(r'(?:yarn|pnpm)@(\d+(?:\.\d+)*)', str(D._json(a['work'], 'package.json').get('packageManager') or ''))
        if m:
            ver = '@' + m.group(1)
        if pm == 'yarn' and m and int(m.group(1).split('.')[0]) > 1:
            ver = ''                         # yarn 1 starts the release kept in the project
        _step(a, 'Getting ' + pm, f'npm install -g --prefix "$HOME" {pm}{ver}', log, env, 300)


def _build_js(a, log, env):
    _js_tools(a, env, log)
    if a['install']:
        _step(a, 'Installing packages', a['install'], log, env)
    if a['build']:
        _step(a, 'Building', a['build'], log, dict(env, NODE_ENV='production', NODE_OPTIONS='--max-old-space-size=' + str(max(512, min(4096, _ram_mb() * 3 // 4)))))


def _ram_mb():
    try:
        return int(re.search(r'MemAvailable:\s+(\d+)', open('/proc/meminfo').read()).group(1)) // 1024
    except (OSError, AttributeError):
        return 1024


def _php_env(a):
    home = os.path.join(_tmp_home(a))
    env = {'HOME': home, 'COMPOSER_HOME': home + '/.composer', 'PATH': home + '/bin:/usr/local/bin:/usr/bin:/bin'}
    return env


def _tmp_home(a):
    """A home folder for commands run as the PHP user, with "php" being the website's version."""
    d = os.path.join(HOMES, 'php-' + a['id'][:50])
    _mkdir(HOMES, 0o711)
    _mkdir(d, 0o700)
    pw = pwd.getpwnam(a['user'])
    _mkdir(d + '/bin', 0o755)
    link = d + '/bin/php'
    if not os.path.lexists(link):
        os.symlink(W._php_bin(a['php']), link)
    for p in (d, d + '/bin'):
        os.lchown(p, pw.pw_uid, pw.pw_gid)
    return d


def _setup_first(a, log):
    """First install only: settings file and what the framework needs before its first start."""
    shown = {}
    if a['env'] and a['type'] != 'static':
        _write_as(a['user'], os.path.join(a['work'], '.env'), _dotenv(a['env']))
        log('Settings written to .env')
    if a['type'] == 'static' and a['env']:
        _write_as(a['user'], os.path.join(a['work'], '.env'), _dotenv(a['env']))
    if a['type'] != 'php':
        return shown
    W._ensure_exts(a['php'], a['exts'], log)
    a['php_bin'] = W._php_bin(a['php'])
    _php_deps(a, log)
    env = _php_env(a)
    db = a.get('db') or {}
    if a['setup'] == 'flarum':
        log('Setting up Flarum (database, admin account)...')
        cfg = os.path.join(a['work'], 'vp-install.json')
        drv = 'mysql'
        if re.search(r'mariadb', _run([_mysql_bin('mysql'), '--version'], t=15)[1], re.I) and D.has(a['work'], 'vendor/flarum/core/src/Install/DatabaseConfig.php') \
                and 'mariadb' in D.read(a['work'], 'vendor/flarum/core/src/Install/DatabaseConfig.php'):
            drv = 'mariadb'
        _write_as(a['user'], cfg, json.dumps({
            'debug': False, 'baseUrl': a['address'],
            'databaseConfiguration': {'driver': drv, 'host': db['host'], 'port': db['port'], 'database': db['name'], 'username': db['user'],
                                      'password': db['pass'], 'prefix': ''},
            'adminUser': {'username': a['admin_user'], 'password': a['admin_pass'], 'email': a['admin_email']},
            'settings': {'forum_title': a['title']}}), '600')
        try:
            rc, out = _as(a['user'], 'php flarum install --file=vp-install.json', a['work'], env, 900)
        finally:
            _as(a['user'], 'rm -f vp-install.json', a['work'], env, 20)
        if rc or not os.path.exists(os.path.join(a['work'], 'config.php')):
            log(_tail(out))
            raise RuntimeError('the Flarum installer failed: ' + _fail_text(out))
        shown = {'admin_url': a['address'] + '/admin', 'admin_user': a['admin_user'], 'admin_pass': a['admin_pass']}
    elif a['setup'] == 'laravel':
        if D.has(a['work'], '.env') and not re.search(r'^APP_KEY=.+', D.read(a['work'], '.env'), re.M):
            _step(a, 'Creating the application key', 'php artisan key:generate --force', log, env, 120)
        a['migrate'] = 'php artisan migrate --force'
    elif a['setup'] == 'wordpress':
        sample = D.read(a['work'], 'wp-config-sample.php')
        for k, v in (('database_name_here', db['name']), ('username_here', db['user']), ('password_here', db['pass']), ("'localhost'", "'" + db['host'] + "'")):
            sample = sample.replace(k, v, 1)
        sample = re.sub(r'put your unique phrase here', lambda m: secrets.token_urlsafe(48), sample)
        _write_as(a['user'], os.path.join(a['work'], 'wp-config.php'), sample)
        php = ('define("WP_INSTALLING",true); $_SERVER["HTTP_HOST"]=getenv("VP_HOST"); $_SERVER["REQUEST_URI"]="/"; $_SERVER["SERVER_PROTOCOL"]="HTTP/1.1";'
               'if(getenv("VP_HTTPS"))$_SERVER["HTTPS"]="on"; require "wp-load.php"; require ABSPATH."wp-admin/includes/upgrade.php";'
               'add_filter("pre_wp_mail","__return_true"); $r=wp_install(getenv("VP_TITLE"),getenv("VP_USER"),getenv("VP_MAIL"),true,"",getenv("VP_PASS")); echo empty($r["user_id"])?"no":"installed-ok";')
        rc, out = _as(a['user'], 'php -r "$VP_CODE"', a['work'], dict(env, VP_CODE=php, VP_HOST=a['domain'], VP_HTTPS='1' if a['address'].startswith('https') else '',
                      VP_TITLE=a['title'], VP_USER=a['admin_user'], VP_MAIL=a['admin_email'], VP_PASS=a['admin_pass']), 300)
        if 'installed-ok' not in out:
            log(_tail(out))
            raise RuntimeError('the WordPress installer failed: ' + _fail_text(out))
        log('WordPress database and admin account created')
        shown = {'admin_url': a['address'] + '/wp-admin/', 'admin_user': a['admin_user'], 'admin_pass': a['admin_pass']}
    return shown


def _php_deps(a, log):
    a['php_bin'] = W._php_bin(a['php'])
    env = _php_env(a)
    if a['install']:
        if a['install'].startswith('composer'):
            W._composer(a['php_bin'], log)
            comp = shutil.which('composer') or '/usr/local/bin/composer'
            _step(a, 'Installing packages', re.sub(r'^composer\b', 'php ' + shlex.quote(comp), a['install']) + ' --no-interaction --no-progress', log, env)
        else:
            _step(a, 'Installing packages', a['install'], log, env)
    if a.get('frontend') and D.has(a['work'], 'package.json'):
        nd = _node_dir(a, log)
        pm = 'pnpm' if D.has(a['work'], 'pnpm-lock.yaml') else 'yarn' if D.has(a['work'], 'yarn.lock') else 'npm'
        e = dict(env, PATH=nd + ':' + env['PATH'], npm_config_cache=env['HOME'] + '/.npm')
        if pm != 'npm':
            _step(a, 'Getting ' + pm, f'npm install -g --prefix "$HOME" {pm}', log, e, 300)
        _step(a, 'Building the front end', ('npm ci' if D.has(a['work'], 'package-lock.json') else f'{pm} install') + f' && {pm} run build', log, e)
        _as(a['user'], 'rm -rf node_modules', a['work'], e, 120)


def _django_settings(a):
    """vp_settings.py next to manage.py: the project's own settings plus this website's address.
    Without it Django answers "Bad Request (400)" for a domain it was not told about."""
    m = re.search(r'DJANGO_SETTINGS_MODULE["\']\s*,\s*["\']([\w.]+)["\']', D.read(a['work'], 'manage.py'))
    if not m:
        return
    own = next((r['value'] for r in a['env'] if r['key'] == 'DJANGO_SETTINGS_MODULE' and r['value'] != 'vp_settings'), '') or m.group(1)
    if not re.fullmatch(r'[A-Za-z_][\w.]*', own):
        return
    origins = [f'https://{a["domain"]}', f'http://{a["domain"]}']
    _write_as(a['user'], os.path.join(a['work'], 'vp_settings.py'), f'''# Written by VortexPanel (From GitHub). Your own settings are in {own}.
from {own} import *  # noqa
from {own} import __dict__ as _own
ALLOWED_HOSTS = list(_own.get("ALLOWED_HOSTS") or []) + ["{a['domain']}", "www.{a['domain']}", "127.0.0.1", "localhost"]
CSRF_TRUSTED_ORIGINS = list(_own.get("CSRF_TRUSTED_ORIGINS") or []) + {origins!r}
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
if not _own.get("STATIC_ROOT"):
    STATIC_ROOT = {os.path.join(a['work'], 'vp-static')!r}
''', '644')
    a['env'] = [r for r in a['env'] if r['key'] != 'DJANGO_SETTINGS_MODULE'] + [{'key': 'DJANGO_SETTINGS_MODULE', 'value': 'vp_settings', 'secret': False}]


def _go_live(a, log, first=False):
    """Dependencies, build, database changes, (re)start, check. Same steps for install and update. Returns the HTTP status."""
    t = a['type']
    if t == 'docker':
        return _docker_up(a, log)
    if t == 'php':
        if not first:
            _php_deps(a, log)
        env = _php_env(a)
        if a['migrate']:
            _step(a, 'Updating the database', a['migrate'], log, env, 900)
        if a['setup'] == 'laravel':
            _as(a['user'], 'php artisan storage:link; php artisan optimize:clear', a['work'], env, 120)
        elif a['setup'] == 'flarum' and not first:
            _step(a, 'Updating Flarum', 'php flarum migrate && php flarum cache:clear', log, env, 900)
        elif a['setup'] == 'symfony':
            _as(a['user'], 'APP_ENV=prod php bin/console cache:clear', a['work'], env, 300)
        _own(a)
        from panel.routes.php import php_layout, php_reload
        php_reload(php_layout(a['php']))              # OPcache may still hold the old files
        return _site_status(a, log)
    if t == 'static':
        if a['install'] or a['build']:
            _build_js(a, log, _js_env(a, log))
        site = a['site']
        if not os.path.exists(os.path.join(site, 'index.html')) and a['build']:
            inner = [d for d in D.walk(a['work'], 5, ('index.html',)) if '/browser/' in '/' + d]
            hint = f' It may be {os.path.dirname(inner[0])}.' if inner else ''
            raise RuntimeError(f'the build did not create {a["docroot"] or "the website folder"}/index.html.{hint} Set the right website folder and try again.')
        if os.path.realpath(site) != os.path.normpath(site):
            raise RuntimeError('the website folder is a link')
        _run(['chmod', '-R', 'o+rX', a['base']], t=600)
        _run(['bash', '-c', 'rm -f -- "$0/.env"; :', a['work']]) if not a['env'] else os.chmod(os.path.join(a['work'], '.env'), 0o600)
        _own(a)
        return _site_status(a, log)
    env = _env_of(a)
    if t == 'node':
        env = _js_env(a, log)
        _build_js(a, log, env)
    elif t == 'python':
        if not os.path.exists(os.path.join(a['work'], '.venv/bin/python')):
            rt = next(r for r in _pythons() if r['version'] == a['python'])
            if not rt['venv'] and shutil.which('apt-get'):
                log(f'Installing python{a["python"]}-venv...')
                _run(['apt-get', 'install', '-y', '-o', 'DPkg::Lock::Timeout=300', f'python{a["python"]}-venv'], t=600, env=dict(os.environ, DEBIAN_FRONTEND='noninteractive'))
            _step(a, 'Creating the Python environment', f'{rt["path"]} -m venv .venv', log, env, 300)
        env['PIP_DISABLE_PIP_VERSION_CHECK'] = '1'
        if a['framework'] == 'Django':
            _django_settings(a)
            env = dict(_env_of(a), PIP_DISABLE_PIP_VERSION_CHECK='1')
        if a['install']:
            _step(a, 'Installing packages', a['install'], log, env)
        if a['extra'] and not os.path.exists(os.path.join(a['work'], '.venv/bin', a['extra'].split('[')[0])):
            _step(a, 'Installing the web server', f"pip install '{a['extra']}'", log, env, 600)
        if a.get('db', {}).get('kind') == 'mysql' and a['framework'] == 'Django':
            _as(a['user'], 'python -c "import MySQLdb" 2>/dev/null || python -c "import pymysql" 2>/dev/null || pip install pymysql', a['work'], env, 300)
    elif t == 'go':
        env.update({'GOTOOLCHAIN': 'auto', 'GOFLAGS': '-buildvcs=false'})
        _step(a, 'Building', a['build'], log, env, 3000)
    if t in ('python',) and a['build']:
        _step(a, 'Building', a['build'], log, env)
    if a['migrate']:
        _step(a, 'Updating the database', a['migrate'], log, env, 900)
    if t == 'python' and a['framework'] == 'Django':
        rc, out = _as(a['user'], 'python manage.py collectstatic --noinput', a['work'], env, 300)
        log('Static files collected' if rc == 0 else 'Static files were not collected: ' + _fail_text(out)[:200])
        rc, out = _as(a['user'], 'python -c "import django;django.setup();from django.conf import settings as s;print(\'VP|%s|%s\'%(s.STATIC_URL,s.STATIC_ROOT))"', a['work'], env, 60)
        m = re.search(r'^VP\|(/[A-Za-z0-9_./-]*/)\|(/[A-Za-z0-9_./-]+)$', out, re.M)
        a['static'] = [m.group(1), os.path.normpath(m.group(2))] if m and m.group(1) != '/' and '..' not in m.group(0) \
            and os.path.realpath(m.group(2)).startswith(os.path.realpath(a['work']) + '/') else None
        if a['static']:
            _as(a['user'], f'chmod -R o+rX {shlex.quote(a["static"][1])}; d={shlex.quote(a["static"][1])}; while [ "$d" != {shlex.quote(a["base"])} ] && [ "$d" != / ]; do chmod o+x "$d"; d=$(dirname "$d"); done', a['work'], t=60)
    return _start_service(a, log)


def _site_get(host, path='/', t=40):
    """(status, body) of the website through this server's web server, HTTPS when it redirects there."""
    for https in (False, True):
        try:
            if https:
                raw = socket.create_connection(('127.0.0.1', 443), timeout=t)
                ctx = ssl.create_default_context()
                ctx.check_hostname, ctx.verify_mode = False, ssl.CERT_NONE       # only this server is asked
                c = http.client.HTTPConnection('127.0.0.1', 443, timeout=t)
                c.sock = ctx.wrap_socket(raw, server_hostname=host)
            else:
                c = http.client.HTTPConnection('127.0.0.1', 80, timeout=t)
            c.request('GET', path, headers={'Host': host, 'User-Agent': 'Mozilla/5.0 (VortexPanel check)', 'Accept': '*/*'})
            r = c.getresponse()
            body = r.read(300000)
            if https or not (r.status in (301, 302, 307, 308) and (r.getheader('Location') or '').startswith(f'https://{host}/')):
                return r.status, body
        except Exception:  # noqa: BLE001
            if https:
                return 0, b''
    return 0, b''


def _served(a):
    """True when the web server really serves this website: a one-time file comes back unchanged.
    (Its default page also answers 200 for a domain it does not know.)"""
    if a.get('proxied') and a['webserver'] != 'nginx':
        return True
    word, name = secrets.token_hex(16), 'vp-' + secrets.token_hex(8)
    path = os.path.join(a['site'], '.well-known/acme-challenge')
    user = a['user'] if not a.get('proxied') else ''
    cmd = f'mkdir -p {shlex.quote(path)} && printf %s {word} > {shlex.quote(path + "/" + name)}'
    rc, _o = _as(user, cmd, a['site'], t=20) if user else _run(['bash', '-c', cmd], t=20)
    try:
        for _ in range(6):
            st, body = _site_get(a['domain'], '/.well-known/acme-challenge/' + name)
            if st == 200 and body.decode('ascii', 'replace') == word:
                return True
            time.sleep(1.5)
        return False
    finally:
        c = f'rm -f {shlex.quote(path + "/" + name)}'
        _as(user, c, a['site'], t=20) if user else _run(['bash', '-c', c], t=20)


def _site_status(a, log):
    """Ask this server's web server for the site."""
    if not _served(a):
        raise RuntimeError(f'the web server does not serve {a["domain"]} (check its configuration under Websites)')
    st, body = _site_get(a['domain'])
    log(f'The website answers (HTTP {st})' if st else 'The website did not answer')
    return st or 599


# ------------------------------------------------------------------ Docker
def _compose_config(p, root, env, user='nobody'):
    """What `docker compose config` makes of the project's file. Run without root rights: it
    reads files the project names (env_file, extends, include), which must not be root's."""
    if not p.get('compose_file'):
        return {'services': {'app': {'build': {'context': root, 'dockerfile': 'Dockerfile'}, 'environment': dict(env),
                                     'expose': [str(p['port'])] if p.get('port') else []}}}
    tmp = tempfile.mkdtemp(prefix='vp-compose-', dir='/var/tmp')
    try:
        os.chmod(tmp, 0o711)
        cp = os.path.join(tmp, 'p')
        rc, out = _run(['cp', '-a', '--no-preserve=ownership', root + '/.', cp + '/'] if os.path.isdir(cp) else ['cp', '-a', '--no-preserve=ownership', root, cp], t=300)
        if rc:
            raise RuntimeError('reading the project failed: ' + out[-200:])
        pw = pwd.getpwnam(user)
        _run(['chown', '-Rh', f'{pw.pw_uid}:{pw.pw_gid}', cp], t=300)
        e = {k: str(v) for k, v in env.items()}
        _write_as(user, os.path.join(cp, '.env'), _dotenv([{'key': k, 'value': v} for k, v in e.items()]))
        cmd = f'docker compose -f {shlex.quote(p["compose_file"])} -p vpcheck --project-directory . config --format json 2>"$ERRF"'
        rc, out = _as(user, cmd, cp, {'HOME': cp, 'DOCKER_CONFIG': cp + '/.none', 'ERRF': cp + '/.vp-err'}, 90)
        err = D.read(cp, '.vp-err', 4000)
        if rc:
            raise RuntimeError('The Compose file cannot be read: ' + _fail_text(err or out))
        text = out.replace(cp, root)
        cfg = json.loads(text)
        return cfg
    except ValueError:
        raise RuntimeError('The Compose file cannot be read.')
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def _docker_file(a):
    return os.path.join(_app_dir(a['id']), 'compose.json')


def _project(a):
    return 'vpgh-' + a['id']


def _docker_up(a, log):
    env = {r['key']: r['value'] for r in a['env']}
    cfg = _compose_config({'compose_file': a['compose_file'], 'port': a['cport']}, a['work'], env)
    bad = D.compose_check(cfg, a['work'])
    if bad:
        raise RuntimeError('this version of the project cannot run safely: ' + ' '.join(bad[:4]))
    if a['service'] not in cfg['services']:
        raise RuntimeError(f'the service {a["service"]} is not in the Compose file')
    fin = D.compose_final(cfg, _project(a), a['service'], a['cport'], a['port'])
    if a.get('mem_limit'):
        fin['services'][a['service']]['mem_limit'] = a['mem_limit'].lower()
    f = _docker_file(a)
    if os.path.exists(f):
        os.replace(f, f + '.old')
    with open(os.open(f, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), 'w') as fh:
        json.dump(fin, fh)
    # folders the project mounts belong to its user, not root
    for s in fin['services'].values():
        for v in s.get('volumes') or []:
            if v.get('type') == 'bind' and not os.path.lexists(v['source']):
                _as(a['user'], f'mkdir -p {shlex.quote(v["source"])}', a['work'], t=20)
    log('Starting the containers: ' + ', '.join(fin['services']) + ' (downloading and building can take several minutes)')
    rc, out = _run(['docker', 'compose', '-f', f, '--project-directory', a['work'], '-p', _project(a), 'up', '-d', '--build', '--remove-orphans', '--quiet-pull'], t=3600)
    if rc:
        log(_tail(out, 2500))
        raise RuntimeError('the containers did not start: ' + _fail_text(out))
    begin, st = time.time(), 0
    while time.time() - begin < 240:
        st = _http(a['port'], a['domain'], t=15)
        # an error in the first minute is usually the project's database still starting
        if st and (st < 500 or time.time() - begin > 75):
            log(f'The project is running and answers (HTTP {st})')
            return st
        time.sleep(4)
    if st:
        return st
    _, out = _run(['docker', 'compose', '-f', f, '-p', _project(a), 'logs', '--no-color', '--tail', '25'], t=60)
    log(_tail(out, 3000))
    raise RuntimeError(f'no answer from {a["service"]} on container port {a["cport"]}. Check the port and the settings.')


def _stop_all(a, volumes=False):
    if a['type'] == 'docker':
        if os.path.exists(_docker_file(a)):
            _run(['docker', 'compose', '-f', _docker_file(a), '-p', _project(a), 'down', '--remove-orphans', '--rmi', 'local'] + (['-v'] if volumes else []), t=300)
    elif a.get('proxied'):
        _run(['systemctl', 'disable', '--now', _svc(a['id'])], t=90)
        try:
            os.unlink(f'/etc/systemd/system/{_svc(a["id"])}.service')
        except OSError:
            pass
        _run(['systemctl', 'daemon-reload'], t=60)
        shutil.rmtree(os.path.join(ETC, a['id']), ignore_errors=True)
    if a['type'] == 'php':
        shutil.rmtree(os.path.join(HOMES, 'php-' + a['id'][:50]), ignore_errors=True)


# ------------------------------------------------------------------ domain
def _proxy(a, log):
    if a['webserver'] != 'nginx':
        from panel.routes import go_projects as _go
        ok, res = _go.write_proxy({'id': a['id'], 'domain': a['domain'], 'port': a['port'], 'name': a['domain']}, prefix='vortex-app')
        if not ok:
            raise RuntimeError('connecting the domain failed: ' + str(res)[:300])
        log(f'Domain connected ({res})')
        return
    from panel.routes.websites_proxy import _switch_off_root
    stat = ''
    if a.get('static'):
        stat = f"""    #VP_STATIC:github-app
    location ^~ {a['static'][0]} {{
        alias {a['static'][1]}/;
        disable_symlinks if_not_owner;
        expires 7d;
    }}
"""
    block = stat + f"""    #VP_PROXY:github-app
    location / {{
        proxy_pass http://127.0.0.1:{int(a['port'])};
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_read_timeout 300s;
        proxy_buffering off;
        client_max_body_size 128m;
    }}
"""

    def fn(c):
        c = re.sub(r'\n[ \t]*#VP_PROXY:github-app[ \t]*\n[ \t]*location[^{]+\{[^}]+\}[ \t]*(?=\n)', '', c)
        c = re.sub(r'\n[ \t]*#VP_STATIC:github-app[ \t]*\n[ \t]*location[^{]+\{[^}]+\}[ \t]*(?=\n)', '', c)
        if '#VP_ROOT_OFF:github-app' not in c:
            c = _switch_off_root(c, 'github-app')
        return nginx_insert_in_servers(c, block, at='end')
    ok, err, _c = nginx_edit_site(a['domain'], fn)
    if not ok:
        raise RuntimeError('connecting the domain failed: ' + str(err)[:300])
    selinux_allow_proxy()
    time.sleep(1.5)              # nginx's previous workers finish without the new rule
    log('Domain connected to the program')


# ------------------------------------------------------------------ API: installed projects
def _public(a):
    host = request.host_url.rstrip('/')
    out = {k: a.get(k) for k in ('id', 'domain', 'branch', 'folder', 'type', 'framework', 'commit', 'address', 'work', 'auto', 'updated', 'last',
                                 'port', 'install', 'build', 'start', 'migrate', 'mem_limit', 'php', 'python', 'service')}
    out['url'] = G._mask(a['url'])
    out['webhook_url'] = f'{host}/api/hooks/github/{a["id"]}/{a["token"]}'
    out['db_name'] = (a.get('db') or {}).get('name', '')
    if a['type'] == 'docker':
        _, n = _run(['docker', 'compose', '-p', _project(a), 'ps', '-q', '--status', 'running'], t=20)
        out['status'] = 'running' if n.strip() else 'stopped'
    elif a.get('proxied'):
        out['status'] = 'running' if _run(['systemctl', 'is-active', _svc(a['id'])], t=10)[1] == 'active' else 'stopped'
    else:
        out['status'] = 'website'
    out['job'] = {k: v for k, v in load_job(f'gh_app_{a["id"]}', {}).items() if k in ('running', 'done', 'success', 'error', 'action')}
    return out


@websites_bp.route('/api/github/apps')
def gh_apps():
    if not req(): return jsonify({'ok': False}), 401
    return jsonify({'ok': True, 'apps': [_public(a) for a in apps()]})


@websites_bp.route('/api/github/apps/<aid>/job')
def gh_job(aid):
    if not req(): return jsonify({'ok': False}), 401
    if not _ID_RE.match(aid):
        return jsonify({'ok': False}), 404
    j = load_job(f'gh_app_{aid}', {})
    if j.get('done') and (j.get('admin_pass') or j.get('db_pass')):       # passwords are shown once
        save_job(f'gh_app_{aid}', dict(j, admin_pass='', db_pass=''))
    return jsonify(dict(j, ok=True))


@websites_bp.route('/api/github/apps/<aid>/logs')
def gh_logs(aid):
    if not req(): return jsonify({'ok': False}), 401
    a = load_app(aid)
    if not a:
        return jsonify({'ok': False, 'error': 'Not found'}), 404
    if a['type'] == 'docker':
        _, out = _run(['docker', 'compose', '-f', _docker_file(a), '-p', _project(a), 'logs', '--no-color', '--tail', '200'], t=60)
    elif a.get('proxied'):
        _, out = _run(['journalctl', '-u', _svc(aid), '-n', '300', '--no-pager', '-o', 'short-iso'], t=30)
    else:
        out = 'This project is served by the web server. Its logs are under Websites > Logs.'
    return jsonify({'ok': True, 'logs': _tail(out, 60000)})


@websites_bp.route('/api/github/apps/<aid>/env', methods=['GET', 'PUT'])
def gh_env(aid):
    if not req(): return jsonify({'ok': False}), 401
    a = load_app(aid)
    if not a:
        return jsonify({'ok': False, 'error': 'Not found'}), 404
    if request.method == 'GET':
        return jsonify({'ok': True, 'env': a.get('env') or []})
    try:
        rows = _clean_env((request.get_json() or {}).get('env'))
    except ValueError as e:
        return jsonify({'ok': False, 'error': str(e)}), 400
    if load_job(f'gh_app_{aid}', {}).get('running'):
        return jsonify({'ok': False, 'error': 'Another action is running'}), 409
    a['env'] = rows
    save_app(a)
    return _start_job(a, 'settings')


@websites_bp.route('/api/github/apps/<aid>/<action>', methods=['POST'])
def gh_action(aid, action):
    if not req(): return jsonify({'ok': False}), 401
    a = load_app(aid)
    if not a:
        return jsonify({'ok': False, 'error': 'Not found'}), 404
    if action == 'auto':
        a['auto'] = bool((request.get_json() or {}).get('on'))
        save_app(a)
        return jsonify({'ok': True, 'auto': a['auto']})
    if action == 'token':
        a['token'] = secrets.token_urlsafe(24)
        save_app(a)
        return jsonify({'ok': True, 'app': _public(a)})
    if action in ('restart', 'stop', 'start'):
        if not a.get('proxied'):
            return jsonify({'ok': False, 'error': 'This project is served by the web server'}), 400
        if a['type'] == 'docker':
            rc, out = _run(['docker', 'compose', '-f', _docker_file(a), '-p', _project(a), action], t=180)
        else:
            rc, out = _run(['systemctl', action, _svc(aid)], t=90)
        return jsonify({'ok': rc == 0, 'error': '' if rc == 0 else out[-300:]})
    if action == 'update':
        return _start_job(a, 'update', overwrite=bool((request.get_json(silent=True) or {}).get('overwrite')))
    return jsonify({'ok': False, 'error': 'Unknown action'}), 400


def _start_job(a, what, overwrite=False):
    job = f'gh_app_{a["id"]}'
    with _LOCK:
        if load_job(job, {}).get('running'):
            return jsonify({'ok': False, 'error': 'Another action is running'}), 409
        save_job(job, {'running': True, 'done': False, 'lines': ['Starting...'], 'started': time.time(), 'action': what})
    threading.Thread(target=_update_job if what == 'update' else _settings_job, args=(a['id'], overwrite) if what == 'update' else (a['id'],), daemon=True).start()
    return jsonify({'ok': True, 'id': a['id']})


def _settings_job(aid):
    a = load_app(aid)
    log = _Log(aid, 'settings')
    try:
        _write_as(a['user'], os.path.join(a['work'], '.env'), _dotenv(a['env']))
        log('Settings written to .env')
        if a['type'] == 'docker':
            st = _docker_up(a, log)
        elif a.get('proxied'):
            st = _start_service(a, log) if a['framework'] != 'Django' else _go_live(a, log)
            _proxy(a, log)
        else:
            st = _go_live(a, log)
        save_app(a)
        log.end(success=True, warning=f'The website answers with an error (HTTP {st}).' if st >= 500 else '')
    except Exception as e:  # noqa: BLE001
        log(f'FAILED: {e}')
        log.end(success=False, error=str(e)[:600])


def _local_changes(a):
    """Files of the repository that were changed on this server."""
    rc, out = _git(_app_dir(a['id']), '-c', 'core.quotepath=false', 'diff', '--name-only', 'HEAD', tree=a['base'], t=120)
    skip = ('composer.lock', 'package-lock.json', 'yarn.lock', 'pnpm-lock.yaml', 'go.sum', 'go.mod', 'next-env.d.ts')
    return [l for l in out.splitlines() if l and os.path.basename(l) not in skip and not l.startswith('.vp-site/')] if rc == 0 else []


def _update_job(aid, overwrite=False):
    a = load_app(aid)
    log = _Log(aid, 'update')
    prev = dict(a)
    dump, moved = '', False
    d = _app_dir(aid)
    try:
        log(f'Checking {G._mask(a["url"])} ({a["branch"]})')
        try:
            commit, _b = _fetch(d, a['url'], a['branch'])
        except RuntimeError as e:
            raise RuntimeError('the repository refused access (is the deploy key still there?)' if str(e) == 'AUTH' else str(e))
        if commit == a['commit_id'] and not overwrite:
            log('Already up to date')
            return log.end(success=True, unchanged=True)
        ch = _local_changes(a)
        if ch and not overwrite:
            log('Changed on this server: ' + ', '.join(ch[:20]))
            return log.end(success=False, changed=ch[:50], error=f'{len(ch)} file(s) of the project were changed on this server. Update anyway to replace them (copies are kept).')
        if ch:
            keep = os.path.join(d, 'backup', time.strftime('files-%Y%m%d-%H%M%S'))
            for f in ch[:500]:
                t = D.read(a['base'], f, 20 * 1024 * 1024)
                if t:
                    os.makedirs(os.path.dirname(os.path.join(keep, f)), exist_ok=True)
                    with open(os.path.join(keep, f), 'w') as fh:
                        fh.write(t)
            log(f'Copies of the changed files are in {keep}')
        before = _site_get(a['domain'])[0]
        if a.get('db'):
            dump = _dump_db(a)
            log('Database saved')
        moved = True
        a['commit_id'], a['commit'] = commit, _subject(d, commit)
        log('New version: ' + a['commit'])
        _checkout(a, commit)
        st = _go_live(a, log)
        if st >= 500 and before and before < 500:
            raise RuntimeError(f'the new version answers with an error (HTTP {st})')
        if a.get('proxied') and (a['port'] != prev['port'] or a.get('static') != prev.get('static')):
            _proxy(a, log)
        a['updated'] = time.time()
        a['last'] = {'time': time.time(), 'success': True, 'commit': a['commit']}
        a['prev_commit'] = prev['commit_id']
        save_app(a)
        _git(d, 'update-ref', 'refs/vp/live', commit)
        log('Updated')
        log.end(success=True)
    except Exception as e:  # noqa: BLE001
        log(f'FAILED: {e}')
        back = 'Nothing was changed.'
        if moved:
            log('Going back to the previous version...')
            try:
                # the failed version restarts itself until it is stopped: it must not touch the
                # database (or its files) while they are put back
                if a.get('proxied'):
                    if a['type'] == 'docker':
                        _run(['docker', 'compose', '-p', _project(a), 'stop', '-t', '20'], t=180)
                    else:
                        _run(['systemctl', 'stop', _svc(aid)], t=120)
                _checkout(prev, prev['commit_id'])
                if dump:
                    _restore_db(prev, dump)
                    log('Database restored')
                live = dict(prev)
                if not (live['type'] == 'php' and live['setup'] == 'flarum'):
                    live['migrate'] = ''             # the saved database already fits this version
                st = _go_live(live, log)
                if live.get('proxied') and live['port'] != prev['port']:
                    prev['port'] = live['port']
                    _proxy(prev, log)
                back = 'The previous version is running again.' if st < 500 else f'The previous version is back but answers with HTTP {st}.'
            except Exception as e2:  # noqa: BLE001
                back = f'Going back also failed: {str(e2)[:200]}' + (f' The saved database is {dump}.' if dump else '')
            log(back)
        prev['last'] = {'time': time.time(), 'success': False, 'error': str(e)[:300], 'commit': a['commit']}
        save_app(prev)
        log.end(success=False, error=f'{str(e)[:400]} {back}')
        try:
            from panel.alerts import notify_event
            notify_event('deploy', f'Update of {a["domain"]} from GitHub failed', f'{str(e)[:300]} {back}', {'domain': a['domain']})
        except Exception:  # noqa: BLE001
            pass


@websites_bp.route('/api/github/apps/<aid>', methods=['DELETE'])
def gh_delete(aid):
    """Stop and remove the project. Files, database and Docker volumes only when asked."""
    if not req(): return jsonify({'ok': False}), 401
    a = load_app(aid)
    if not a:
        return jsonify({'ok': False, 'error': 'Not found'}), 404
    if load_job(f'gh_app_{aid}', {}).get('running'):
        return jsonify({'ok': False, 'error': 'Another action is running'}), 409
    everything = bool((request.get_json(silent=True) or {}).get('delete_data'))
    kept = remove_app(a, everything)
    if _find_site_config(a['domain'])[0]:
        delete_site_core(a['domain'])
    return jsonify({'ok': True, 'kept': kept})


def remove_app(a, everything=False):
    _stop_all(a, volumes=everything)
    if a.get('proxied') and a.get('webserver') != 'nginx':
        from panel.routes import go_projects as _go
        _go.remove_proxy(a['id'], prefix='vortex-app')
    kept = []
    if everything:
        _drop_db(a.get('db'))
        if a['base'].startswith(get_webroot().rstrip('/') + '/') and not os.path.islink(a['base']):
            shutil.rmtree(a['base'], ignore_errors=True)
        shutil.rmtree(_app_dir(a['id']), ignore_errors=True)
    else:
        kept.append(a['base'])
        if a.get('db'):
            kept.append('database ' + a['db']['name'])
        if a.get('home'):
            _run(['chown', '-Rh', 'root:root', a['base']], t=600)     # its user goes; a later user must not inherit the files
        for n in ('app.json', 'repo.git', 'id_ed25519', 'id_ed25519.pub', 'known_hosts', 'compose.json', 'compose.json.old'):
            p = os.path.join(_app_dir(a['id']), n)
            shutil.rmtree(p, ignore_errors=True) if os.path.isdir(p) else os.path.exists(p) and os.unlink(p)
    _rm_user(a.get('user') if a.get('home') else '')
    return kept


def on_site_deleted(domain):
    """The website was deleted under Websites: its program must not keep running."""
    a = next((x for x in apps() if x['domain'] == domain), None)
    if a:
        remove_app(a)
        return True
    return False


@websites_bp.route('/api/hooks/github/<aid>/<token>', methods=['POST'])
def gh_hook(aid, token):
    """Called by GitHub after a push. The long random token in the address is the sign-in."""
    a = load_app(aid)
    if not a or not a.get('token') or not hmac.compare_digest(str(token), str(a['token'])):
        return jsonify({'ok': False}), 404
    if not a.get('auto'):
        return jsonify({'ok': True, 'updated': False, 'reason': 'Automatic updates are off'})
    ref = str((request.get_json(silent=True) or {}).get('ref') or '')
    if ref and ref != 'refs/heads/' + a['branch']:
        return jsonify({'ok': True, 'updated': False, 'reason': 'Another branch'})
    return _start_job(a, 'update')
