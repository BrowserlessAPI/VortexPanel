"""Install from GitHub: work out what a repository is and how it is installed.

detect(src) looks at a checked-out repository and returns a plan (a plain dict the admin sees
and can change before anything runs). Nothing from the repository is executed here, and a
symlink in the repository is never followed: the panel reads these files as root.

compose_check(cfg, base) decides whether a Docker Compose project may run: `cfg` is what
`docker compose config` made of the file. Keys that give a container a hold on the server
(privileged, host namespaces, devices, the Docker socket, folders outside the project...) are
refused; keys this module does not know are refused too.
"""
import json
import os
import re
import stat

TYPES = ('docker', 'php', 'node', 'python', 'go', 'static')
COMPOSE_FILES = ('compose.yaml', 'compose.yml', 'docker-compose.yml', 'docker-compose.yaml')
MAX_READ = 1024 * 1024
SKIP_DIRS = {'node_modules', 'vendor', '.git', 'tests', 'test', 'docs', 'examples', 'example', 'dist', 'build', '.github',
             '__pycache__', '.venv', 'venv'}


def read(base, rel, limit=MAX_READ):
    """Text of a regular file inside base, or ''. Symlinks (also in the folders above) are not followed."""
    p = os.path.join(base, rel)
    root = os.path.realpath(base)
    want = os.path.normpath(os.path.join(root, rel))
    if not want.startswith(root + '/') or os.path.realpath(p) != want:
        return ''
    try:
        fd = os.open(p, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    except OSError:
        return ''
    with os.fdopen(fd, 'rb') as f:
        if not stat.S_ISREG(os.fstat(f.fileno()).st_mode):
            return ''
        return f.read(limit).decode('utf-8', 'replace')


def has(base, rel):
    try:
        return stat.S_ISREG(os.lstat(os.path.join(base, rel)).st_mode)
    except OSError:
        return False


def is_dir(base, rel):
    try:
        return stat.S_ISDIR(os.lstat(os.path.join(base, rel)).st_mode)
    except OSError:
        return False


def _json(base, rel):
    try:
        d = json.loads(read(base, rel) or '{}')
        return d if isinstance(d, dict) else {}
    except ValueError:
        return {}


def _d(v):
    return v if isinstance(v, dict) else {}


def walk(base, depth=3, exts=None):
    out = []
    for d, dirs, files in os.walk(base):
        rel = os.path.relpath(d, base)
        level = 0 if rel == '.' else rel.count('/') + 1
        dirs[:] = [] if level >= depth else sorted(x for x in dirs if x not in SKIP_DIRS and not os.path.islink(os.path.join(d, x)))
        for n in sorted(files):
            if not exts or n.endswith(exts):
                out.append(n if rel == '.' else f'{rel}/{n}')
        if len(out) > 3000:
            break
    return out


# ------------------------------------------------------------------ settings (.env)
_SECRET_RE = re.compile(r'(SECRET|PASSWORD|PASSWD|_PASS$|TOKEN|API_?KEY|PRIVATE|SALT|APP_KEY)', re.I)


def env_example(base):
    """[{'key','value','secret'}] of the project's example settings file, and its name."""
    for n in ('.env.example', '.env.sample', '.env.dist', 'env.example', '.env.template', 'example.env', '.env.production.example'):
        if not has(base, n):
            continue
        out, seen = [], set()
        for line in read(base, n).splitlines():
            m = re.match(r'^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$', line)
            if not m or m.group(1) in seen:
                continue
            seen.add(m.group(1))
            v = m.group(2).strip()
            q = re.match(r'^(["\'])(.*?)\1', v)
            v = q.group(2) if q else re.sub(r'\s+#.*$', '', v)
            out.append({'key': m.group(1), 'value': v[:2000], 'secret': bool(_SECRET_RE.search(m.group(1)))})
        return out[:200], n
    return [], ''


# ------------------------------------------------------------------ PHP
def _php_need(constraint):
    """(lowest, highest or '') PHP X.Y a composer constraint accepts."""
    c = str(constraint or '')
    vers = [tuple(int(x) for x in v.split('.')[:2]) for v in re.findall(r'\d+\.\d+', c)]
    if not vers:
        m = re.search(r'(\d+)', c)
        return (f'{m.group(1)}.0' if m else ''), ''
    lo = min(vers)
    hi = ''
    m = re.search(r'<\s*(\d+)\.(\d+)', c)
    if m:
        x = (int(m.group(1)), int(m.group(2)))
        hi = f'{x[0]}.{x[1] - 1}' if x[1] else ''
        lo = min([v for v in vers if v != x] or [lo])
    return f'{lo[0]}.{lo[1]}', hi


def _php(base):
    cj = _json(base, 'composer.json')
    lock = _json(base, 'composer.lock')
    reqs = _d(cj.get('require'))
    names = set(reqs) | {p.get('name') for p in lock.get('packages') or [] if isinstance(p, dict)}
    entry = [d for d in ('public', 'web', 'public_html', 'webroot', 'htdocs', 'www', 'pub') if is_dir(base, d) and has(base, d + '/index.php')]
    root_index = has(base, 'index.php')
    if not (entry or root_index or (cj and 'laravel/framework' in names)):
        return None
    p = {'type': 'php', 'framework': 'PHP', 'docroot': entry[0] if entry and not root_index else '', 'database': 'none',
         'exts': [], 'install': '', 'notes': []}
    p['php_min'], p['php_max'] = _php_need(reqs.get('php'))
    exts = {k[4:].lower() for k in reqs if k.startswith('ext-')}
    for pk in lock.get('packages') or []:
        if isinstance(pk, dict):
            exts |= {k[4:].lower() for k in _d(pk.get('require')) if k.startswith('ext-')}
    if cj:
        p['install'] = 'composer install --no-dev --optimize-autoloader'
    if 'flarum/core' in names:
        p.update(framework='Flarum', docroot='public', database='mysql', setup='flarum')
        exts |= {'curl', 'dom', 'fileinfo', 'gd', 'intl', 'json', 'mbstring', 'openssl', 'pdo_mysql', 'tokenizer', 'zip'}
        p['notes'].append('Flarum is set up completely: database, admin account and forum address.')
        if not p['php_min']:
            v = str(reqs.get('flarum/core'))
            p['php_min'] = '8.3' if re.search(r'(^|[^\d.])2\.', v) else '8.1'
    elif 'laravel/framework' in names:
        p.update(framework='Laravel', docroot='public', database='mysql', setup='laravel')
        exts |= {'pdo_mysql', 'mbstring', 'xml', 'curl', 'zip', 'bcmath', 'intl', 'fileinfo'}
        if has(base, 'package.json'):
            p['frontend'] = 'build' in _d(_json(base, 'package.json').get('scripts'))
    elif 'symfony/framework-bundle' in names:
        p.update(framework='Symfony', docroot='public', setup='symfony',
                 database='mysql' if any('doctrine/' in str(n) for n in names) else 'none')
        exts |= {'intl', 'mbstring', 'xml', 'ctype', 'iconv'}
    elif 'codeigniter4/framework' in names:
        p.update(framework='CodeIgniter 4', docroot='public', database='mysql')
        exts |= {'intl', 'mbstring', 'mysqli'}
    elif has(base, 'wp-settings.php') and has(base, 'wp-load.php'):
        p.update(framework='WordPress', docroot='', database='mysql', setup='wordpress')
        exts |= {'mysqli', 'curl', 'gd', 'mbstring', 'xml', 'zip', 'intl'}
        p['notes'].append('Open the website right after the install and create the admin account.')
    elif cj.get('name') == 'drupal/recommended-project' or 'drupal/core-recommended' in names:
        p.update(framework='Drupal', docroot='web', database='mysql')
        exts |= {'pdo_mysql', 'gd', 'mbstring', 'xml'}
    else:
        blob = '\n'.join(read(base, f, 60000) for f in walk(base, 2, ('.php',))[:60])
        if re.search(r'mysqli|PDO\(|mysql:host|DB_HOST|DB_NAME', blob, re.I):
            p['database'] = 'mysql'
            exts |= {'mysqli', 'pdo_mysql'}
    sql = [f for f in walk(base, 3, ('.sql',)) if not re.search(r'(^|/)(migrat|upgrade|update|uninstall|test)', f, re.I)]
    p['sql_files'] = sql[:20]
    if p['database'] == 'mysql' and not p.get('setup') and sql:
        p['sql_file'] = sql[0] if len(sql) == 1 else ''
        p['notes'].append('Choose the .sql file to load into the new database.' if len(sql) > 1 else f'{sql[0]} is loaded into the new database.')
    conf = [f for f in walk(base, 3, ('.php',)) if re.search(r'(^|/)(config|configuration|settings|db|database|conn|connection|connect)[\w.-]*\.php$', f, re.I)]
    if p['database'] == 'mysql' and not p.get('setup'):
        p['config_files'] = conf[:8]
        p['notes'].append('Enter the new database details in the project\'s configuration file'
                          + (f' (probably {conf[0]})' if conf else '') + ', or in its web installer.')
    if is_dir(base, 'install') or has(base, 'install.php') or has(base, 'installer.php'):
        p['notes'].append('The project has its own web installer: open the website right after the install and finish it.')
    p['exts'] = sorted(exts - {'json', 'pcre', 'spl', 'reflection', 'core', 'standard', 'hash', 'date', 'filter', 'openssl', 'ctype', 'tokenizer', 'iconv', 'session', 'libxml'})
    return p


# ------------------------------------------------------------------ Node.js / built front ends
def _node(base):
    if not has(base, 'package.json'):
        return None
    pj = _json(base, 'package.json')
    scripts = _d(pj.get('scripts'))
    deps = {**_d(pj.get('devDependencies')), **_d(pj.get('dependencies'))}
    pm = 'pnpm' if has(base, 'pnpm-lock.yaml') else 'yarn' if has(base, 'yarn.lock') else 'npm'
    if isinstance(pj.get('packageManager'), str):
        pm = next((x for x in ('pnpm', 'yarn', 'npm') if pj['packageManager'].startswith(x + '@')), pm)
    install = {'pnpm': 'pnpm install --frozen-lockfile' if has(base, 'pnpm-lock.yaml') else 'pnpm install',
               'yarn': 'yarn install', 'npm': 'npm ci' if has(base, 'package-lock.json') else 'npm install'}[pm]
    m = re.search(r'\d+', read(base, '.nvmrc', 50) or read(base, '.node-version', 50) or '')
    want = m.group(0) if m else ''
    if not want:
        eng = str(_d(pj.get('engines')).get('node') or '')
        nums = [int(x) for x in re.findall(r'(\d+)(?:\.\d+)*', eng)]
        if nums and max(nums) >= 16:
            want = '' if '>=' in eng and '<' not in eng and max(nums) <= 22 else str(max(n for n in nums if n < 100))
    p = {'type': 'node', 'framework': 'Node.js', 'package_manager': pm, 'node': want, 'install': install,
         'build': f'{pm} run build' if 'build' in scripts else '', 'start': '', 'docroot': '', 'database': 'none', 'notes': []}
    static_out = None
    if 'next' in deps:
        cfg = ''.join(read(base, f) for f in ('next.config.js', 'next.config.mjs', 'next.config.ts'))
        if re.search(r'output\s*:\s*["\']export["\']', cfg):
            p['framework'], static_out = 'Next.js (static)', 'out'
        else:
            p.update(framework='Next.js', start='npx next start -H 127.0.0.1 -p $PORT')
    elif 'nuxt' in deps:
        p.update(framework='Nuxt', start='node .output/server/index.mjs')
    elif '@sveltejs/adapter-node' in deps:
        p.update(framework='SvelteKit', start='node build/index.js')
    elif 'astro' in deps and '@astrojs/node' not in deps:
        p['framework'], static_out = 'Astro', 'dist'
    elif '@nestjs/core' in deps:
        p.update(framework='NestJS', start='node dist/main.js')
    elif 'gatsby' in deps:
        p['framework'], static_out = 'Gatsby', 'public'
    elif '@docusaurus/core' in deps:
        p['framework'], static_out = 'Docusaurus', 'build'
    elif 'react-scripts' in deps:
        p['framework'], static_out = 'React (Create React App)', 'build'
    elif '@angular/core' in deps:
        p['framework'], static_out = 'Angular', 'dist'
    elif 'vite' in deps and not ({'express', 'fastify', 'koa', '@hapi/hapi'} & set(deps)):
        p['framework'], static_out = 'Vite', 'dist'
    if static_out:
        p.update(type='static', docroot=static_out, start='')
        return p
    if not p['start']:
        for k, n in (('express', 'Express'), ('fastify', 'Fastify'), ('koa', 'Koa')):
            if k in deps:
                p['framework'] = n
        main = str(pj.get('main') or '')
        if 'start' in scripts:
            p['start'] = f'{pm} run start'
        else:
            f = next((x for x in (main, 'server.js', 'app.js', 'index.js', 'src/index.js', 'src/server.js') if x and has(base, x)), '')
            p['start'] = f'node {f}' if f and re.fullmatch(r'[\w./-]+', f) else ''
        if not p['start']:
            return None
    names = set(deps)
    if names & {'mysql', 'mysql2', 'mariadb'}:
        p['database'] = 'mysql'
    elif names & {'pg', 'postgres'}:
        p['database'] = 'postgresql'
    if has(base, 'prisma/schema.prisma'):
        m = re.search(r'provider\s*=\s*"(mysql|postgresql|sqlite|mongodb)"', re.sub(r'generator\s+\w+\s*\{[^}]*\}', '', read(base, 'prisma/schema.prisma')))
        if m and m.group(1) in ('mysql', 'postgresql'):
            p['database'] = m.group(1)
        p['migrate'] = 'npx prisma migrate deploy' if is_dir(base, 'prisma/migrations') else 'npx prisma db push'
    if names & {'mongoose', 'mongodb'}:
        p['notes'].append('The project uses MongoDB: enter its connection address in the settings.')
    if names & {'redis', 'ioredis', 'bullmq'}:
        p['notes'].append('The project may need Redis (App Store > Redis).')
    return p


# ------------------------------------------------------------------ Python
def _python(base):
    if not any(has(base, f) for f in ('requirements.txt', 'pyproject.toml', 'manage.py', 'Pipfile')):
        return None
    reqs = (read(base, 'requirements.txt') + '\n' + read(base, 'pyproject.toml')).lower()
    p = {'type': 'python', 'framework': 'Python', 'database': 'none', 'notes': [], 'install': '', 'build': '', 'start': '', 'python': ''}
    if has(base, 'requirements.txt'):
        p['install'] = 'pip install -r requirements.txt'
    elif has(base, 'pyproject.toml'):
        p['install'] = 'pip install .'
    m = re.search(r'requires-python\s*=\s*["\'][^"\']*?(3\.\d+)', read(base, 'pyproject.toml'))
    p['python_min'] = m.group(1) if m else ''
    m = re.search(r'(3\.\d+)', read(base, '.python-version', 50) + ' ' + read(base, 'runtime.txt', 50))
    p['python_want'] = m.group(1) if m else ''
    if has(base, 'manage.py'):
        m = re.search(r'DJANGO_SETTINGS_MODULE["\']\s*,\s*["\']([\w.]+)["\']', read(base, 'manage.py'))
        mod = (m.group(1) if m else '').split('.settings')[0]
        if not mod or not has(base, mod.replace('.', '/') + '/wsgi.py'):
            w = [f for f in walk(base, 3, ('wsgi.py',))]
            mod = w[0][:-8].replace('/', '.') if w else ''
        if mod:
            p.update(framework='Django', start=f'gunicorn --workers 2 --bind 127.0.0.1:$PORT {mod}.wsgi:application',
                     migrate='python manage.py migrate --noinput', extra='gunicorn')
    if not p['start']:
        cands = sorted(walk(base, 3, ('.py',)), key=lambda f: (os.path.basename(f) not in ('main.py', 'app.py', 'wsgi.py', 'asgi.py', 'server.py', 'run.py', '__init__.py'), f.count('/'), f))
        for f in cands[:300]:
            t = read(base, f, 200000)
            m = re.search(r'^(\w+)(?:\s*:\s*\w+)?\s*=\s*(?:\w+\.)?(FastAPI|Flask|Starlette|Quart|Litestar|Sanic)\(', t, re.M)
            fac = None if m else re.search(r'^def (create_app|make_app)\(', t, re.M)
            if not (m or fac):
                continue
            mod = re.sub(r'(^|\.)__init__$', '', f[:-3].replace('/', '.'))
            if not re.fullmatch(r'[A-Za-z_][\w.]*', mod or ''):
                continue
            kind = m.group(2) if m else 'Flask'
            if kind == 'Sanic':
                continue
            obj = m.group(1) if m else fac.group(1) + '()'
            p['framework'] = kind
            if kind == 'Flask':
                p.update(start=f"gunicorn --workers 2 --bind 127.0.0.1:$PORT '{mod}:{obj}'", extra='gunicorn')
            else:
                p.update(start=f'uvicorn {mod}:{obj} --host 127.0.0.1 --port $PORT --proxy-headers', extra='uvicorn[standard]')
            break
    if not p['start'] and re.search(r'^\s*streamlit', reqs, re.M):
        f = next((x for x in ('app.py', 'streamlit_app.py', 'main.py') if has(base, x)), '')
        if f:
            p.update(framework='Streamlit', start=f'streamlit run {f} --server.port $PORT --server.address 127.0.0.1 --server.headless true')
    if not p['start']:
        m = re.search(r'^web:\s*(.+)$', read(base, 'Procfile'), re.M)
        if m:
            p['start'] = m.group(1).strip()
    if not p['start']:
        return None
    if re.search(r'mysqlclient|pymysql|aiomysql|mysql-connector', reqs):
        p['database'] = 'mysql'
    elif re.search(r'psycopg|asyncpg', reqs):
        p['database'] = 'postgresql'
    return p


def _go(base):
    if not has(base, 'go.mod'):
        return None
    m = re.search(r'^go\s+(\d+\.\d+)', read(base, 'go.mod'), re.M)
    mains = [f for f in walk(base, 3, ('.go',)) if not f.endswith('_test.go') and re.search(r'^package main\b', read(base, f, 100000), re.M)
             and re.search(r'^func main\(', read(base, f, 300000), re.M)]
    if not mains:
        return None
    mains.sort(key=lambda f: f.count('/'))
    d = os.path.dirname(mains[0])
    return {'type': 'go', 'framework': 'Go', 'go_min': m.group(1) if m else '', 'install': '',
            'build': f'go build -o vp-app ./{d}' if d else 'go build -o vp-app .', 'start': './vp-app', 'database': 'none', 'notes': []}


def _static(base):
    for d in ('', 'public', 'dist', 'docs', 'site', 'www', 'html', 'src'):
        if has(base, os.path.join(d, 'index.html')):
            return {'type': 'static', 'framework': 'HTML', 'docroot': d, 'install': '', 'build': '', 'start': '', 'database': 'none', 'notes': []}
    return None


def _docker(base):
    f = next((x for x in COMPOSE_FILES if has(base, x)), '')
    if f:
        return {'type': 'docker', 'framework': 'Docker Compose', 'compose_file': f, 'database': 'none',
                'notes': ['If the project opens with a setup page, finish it right after the install.']}
    if has(base, 'Dockerfile'):
        ports = re.findall(r'^\s*EXPOSE\s+(\d+)', read(base, 'Dockerfile'), re.M | re.I)
        return {'type': 'docker', 'framework': 'Dockerfile', 'compose_file': '', 'port': int(ports[-1]) if ports else 0, 'database': 'none',
                'notes': [] if ports else ['The Dockerfile names no port: enter the port the program listens on inside the container.']}
    return None


def _at_root(src, p):
    """False when the program sits two or more folders deep: a repository of several parts."""
    m = re.search(r"([\w.]+):", p['start']) if p['type'] == 'python' else None
    return not (m and m.group(1).count('.') >= 2)


def subprojects(src):
    """Folders of a repository that can be installed on their own (nothing was found at the top)."""
    out = []
    for d in sorted(os.listdir(src))[:200]:
        if d.startswith('.') or d in SKIP_DIRS or not is_dir(src, d):
            continue
        p = detect(os.path.join(src, d))['plan']
        if p:
            out.append({'dir': d, 'framework': p['framework']})
    return out[:60]


def detect(src):
    """Plan for the repository in src. {'plan': first choice or None, 'options': [every plan that fits],
    'env': [...], 'env_file': name}."""
    opts = []
    php, node, py, go, dock, st = _php(src), _node(src), _python(src), _go(src), _docker(src), _static(src)
    # a PHP project with a package.json only uses Node.js to build its assets
    for p in (php, py, go, node, dock, st):
        if p and not (p is st and node and node['type'] == 'static'):
            opts.append(p)
    # Compose files of PHP, Python... projects are often for development; a project whose own
    # runtime is not recognised, or that has several parts, is best run as its containers
    if dock and dock['compose_file'] and opts[0] is node and not (node['type'] == 'static') and node['database'] != 'none':
        opts.remove(dock)
        opts.insert(0, dock)
    elif dock and dock['compose_file'] and opts[0] in (py, go, node) and opts[0]['type'] != 'static' and not _at_root(src, opts[0]):
        opts.remove(dock)
        opts.insert(0, dock)
    env, name = env_example(src)
    for p in opts:
        for k in ('install', 'build', 'start', 'docroot', 'migrate', 'database'):
            p.setdefault(k, '' if k != 'database' else 'none')
    return {'plan': opts[0] if opts else None, 'options': opts, 'env': env, 'env_file': name,
            'readme': next((n for n in ('README.md', 'readme.md', 'README.rst', 'README') if has(src, n)), '')}


# ------------------------------------------------------------------ Docker Compose safety
_SVC_OK = {'annotations', 'attach', 'build', 'cap_drop', 'command', 'container_name', 'cpu_count', 'cpu_percent', 'cpu_shares', 'cpus',
           'cpuset', 'mem_limit', 'mem_reservation', 'memswap_limit', 'depends_on', 'deploy', 'dns', 'dns_opt', 'dns_search', 'domainname',
           'entrypoint', 'env_file', 'environment', 'expose', 'extra_hosts', 'group_add', 'healthcheck', 'hostname', 'image', 'init',
           'labels', 'logging', 'mac_address', 'networks', 'platform', 'ports', 'profiles', 'pull_policy', 'read_only', 'restart',
           'scale', 'shm_size', 'stdin_open', 'stop_grace_period', 'stop_signal', 'tmpfs', 'tty', 'ulimits', 'user', 'volumes', 'working_dir',
           'configs', 'secrets', 'pids_limit', 'oom_score_adj', 'cap_add', 'security_opt', 'privileged', 'network_mode', 'pid', 'ipc', 'develop', 'sysctls'}
_CAPS_OK = {'CHOWN', 'DAC_OVERRIDE', 'FOWNER', 'FSETID', 'KILL', 'NET_BIND_SERVICE', 'SETFCAP', 'SETGID', 'SETPCAP', 'SETUID', 'SYS_CHROOT', 'AUDIT_WRITE'}
_BUILD_OK = {'context', 'dockerfile', 'dockerfile_inline', 'args', 'target', 'labels', 'cache_from', 'no_cache', 'pull', 'platforms', 'shm_size', 'tags'}
WEB_PORTS = (80, 8080, 3000, 8000, 5000, 8888, 4000, 9000, 8081, 3001, 443)
DB_IMG = re.compile(r'(^|/)(mysql|mariadb|postgres|postgis|redis|valkey|mongo|memcached|rabbitmq|elasticsearch|opensearch|minio|influxdb|clickhouse)\b')


def _inside(path, base):
    rp, b = os.path.realpath(path), os.path.realpath(base)
    return rp == b or rp.startswith(b + '/')


def compose_check(cfg, base):
    """Problems (list of plain sentences; empty = may run) of a resolved Compose configuration."""
    bad = []
    services = _d(cfg.get('services'))
    if not services:
        return ['The Compose file has no services.']
    for k in set(cfg) - {'name', 'services', 'networks', 'volumes', 'configs', 'secrets', 'version'}:
        if not k.startswith('x-'):
            bad.append(f'"{k}" is not supported.')
    binds = []
    for name, s in services.items():
        s = _d(s)
        w = f'Service {name}'
        for k in sorted(set(s) - _SVC_OK):
            if not k.startswith('x-') and s[k] not in (None, False, [], {}, ''):
                bad.append(f'{w}: "{k}" is not allowed.')
        if s.get('privileged'):
            bad.append(f'{w} asks for full access to the server (privileged).')
        nm = str(s.get('network_mode') or '')
        if nm and nm not in ('bridge', 'none', 'default') and not nm.startswith('service:'):
            bad.append(f'{w} asks for the server\'s network (network_mode {nm}).')
        for k in ('pid', 'ipc'):
            v = str(s.get(k) or '')
            if v and not v.startswith('service:') and v not in ('private', 'shareable', 'none'):
                bad.append(f'{w} asks for the server\'s processes or memory ({k}: {v}).')
        caps = {str(c).upper().replace('CAP_', '', 1) for c in s.get('cap_add') or []} - _CAPS_OK
        if caps:
            bad.append(f'{w} asks for extra system rights: {", ".join(sorted(caps))}.')
        for o in s.get('security_opt') or []:
            if not re.fullmatch(r'no-new-privileges([:=]true)?', str(o)):
                bad.append(f'{w} changes container security ({o}).')
        for k in _d(s.get('sysctls')):
            if not str(k).startswith('net.'):
                bad.append(f'{w} changes a kernel setting ({k}).')
        if _d(_d(_d(s.get('deploy')).get('resources')).get('reservations')).get('devices'):
            bad.append(f'{w} asks for a device of the server (GPU).')
        b = s.get('build')
        if b:
            b = {'context': b} if isinstance(b, str) else _d(b)
            for k in sorted(set(b) - _BUILD_OK):
                if b[k] not in (None, False, [], {}, ''):
                    bad.append(f'{w}: build option "{k}" is not allowed.')
            ctx = str(b.get('context') or '.')
            if re.match(r'^[a-z+]+://|^git@|^github\.com/', ctx) or not _inside(os.path.join(base, ctx), base):
                bad.append(f'{w} builds from a place outside the project ({ctx}).')
            elif b.get('dockerfile') and not _inside(os.path.join(base, ctx, str(b['dockerfile'])), base):
                bad.append(f'{w} uses a Dockerfile outside the project.')
        for v in s.get('volumes') or []:
            v = _d(v)
            t = v.get('type')
            if t == 'bind':
                src = str(v.get('source') or '')
                if not _inside(src, base) or os.path.realpath(src) != os.path.normpath(src):
                    bad.append(f'{w} asks for a folder of the server: {src}.')
                else:
                    binds.append(os.path.normpath(src))
                if _d(v.get('bind')).get('propagation') not in (None, '', 'rprivate', 'private'):
                    bad.append(f'{w}: mount propagation is not allowed.')
            elif t not in ('volume', 'tmpfs'):
                bad.append(f'{w}: volume type {t} is not allowed.')
    # a container could swap a folder inside one of its mounts for a link before the next start
    for a in set(binds):
        for c in set(binds):
            if c.startswith(a + '/') and os.path.isdir(a):
                bad.append(f'Folder {os.path.relpath(c, base)} is mounted inside another mounted folder ({os.path.relpath(a, base)}), which is not supported.')
    for kind in ('volumes', 'networks'):
        for n, v in _d(cfg.get(kind)).items():
            v = _d(v)
            if v.get('external'):
                bad.append(f'{kind[:-1].capitalize()} {n} must already exist on the server (external), which is not supported.')
            if v.get('driver') not in (None, '', 'local' if kind == 'volumes' else 'bridge'):
                bad.append(f'{kind[:-1].capitalize()} {n} uses the driver {v["driver"]}, which is not supported.')
            if v.get('driver_opts'):
                bad.append(f'{kind[:-1].capitalize()} {n} has driver options, which are not supported.')
    for kind in ('configs', 'secrets'):
        for n, v in _d(cfg.get(kind)).items():
            v = _d(v)
            if v.get('external') or (v.get('file') and not _inside(str(v['file']), base)):
                bad.append(f'{kind[:-1].capitalize()} {n} is outside the project.')
    return bad


def compose_web(cfg):
    """[{'service','port'}] candidates for the website, the most likely first."""
    out = []
    for name, s in _d(cfg.get('services')).items():
        s = _d(s)
        db = bool(DB_IMG.search(str(s.get('image') or '')))
        ports = [(int(p['target']), True) for p in s.get('ports') or [] if isinstance(p, dict) and str(p.get('target', '')).isdigit() and p.get('protocol', 'tcp') == 'tcp']
        ports += [(int(str(e).split('/')[0]), False) for e in s.get('expose') or [] if str(e).split('/')[0].isdigit()]
        for port, pub in ports:
            web = WEB_PORTS.index(port) if port in WEB_PORTS else 50
            out.append(((db, not pub, not re.search(r'web|app|nginx|front|proxy|site|server|caddy|traefik', name), web), {'service': name, 'port': port}))
    out.sort(key=lambda x: x[0])
    return [x[1] for x in out]


def compose_final(cfg, project, service, port, host_port):
    """The configuration that is really run: only the website's port is opened, on 127.0.0.1;
    database ports stay inside the project's own network."""
    c = json.loads(json.dumps(cfg))
    c['name'] = project
    for n, s in c['services'].items():
        s.pop('container_name', None)
        s.pop('ports', None)
        s.pop('profiles', None) if n == service else None
        s.pop('develop', None)
        s.pop('env_file', None)
        s.setdefault('restart', 'unless-stopped')
        s['security_opt'] = ['no-new-privileges:true'] if s.get('security_opt') else []
        if not s['security_opt']:
            s.pop('security_opt')
        s.setdefault('logging', {'driver': 'json-file', 'options': {'max-size': '10m', 'max-file': '3'}})
    c['services'][service]['ports'] = [{'mode': 'ingress', 'host_ip': '127.0.0.1', 'target': int(port), 'published': str(host_port), 'protocol': 'tcp'}]
    for kind in ('volumes', 'networks'):
        for v in (c.get(kind) or {}).values():
            if isinstance(v, dict):
                v.pop('name', None)          # named after this project, never shared with another one
    return c
