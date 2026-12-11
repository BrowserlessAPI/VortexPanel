"""Keep the operating system's nginx package off servers that run the VortexPanel Nginx build.

The VortexPanel build lives in /usr/local/vortex/nginx/<version>. /usr/sbin/nginx is a link
to /usr/local/vortex/nginx/current/sbin/nginx, the systemd unit starts that binary, and
nginx.conf loads the ModSecurity module built together with it (current/modules).

Debian and Ubuntu's certbot nginx plugin (python3-certbot-nginx) depends on the package
"nginx". Installing the plugin on such a server (the Let's Encrypt button does when certbot
has no nginx plugin yet) put the distribution's or nginx.org's nginx package back, and
dpkg replaced the /usr/sbin/nginx link with that package's binary. The web server kept
running the VortexPanel binary, but every "nginx" command ran the other one -- certbot's
config test included, which then failed on the module:

    module ".../current/modules/ngx_http_modsecurity_module.so" version 1031010
    instead of 1028003 in /etc/nginx/nginx.conf:1

so no certificate could be issued (and the next Nginx update refused to run, because an
operating system nginx package was installed again).

The guard:
  * an empty marker package "vortexpanel-nginx" (Debian/Ubuntu) that provides "nginx" and
    conflicts with the packages that ship an nginx binary. apt then counts the VortexPanel
    build as the installed nginx: the certbot plugin installs without pulling a second
    nginx, and nothing replaces /usr/sbin/nginx any more. Installing the marker on a server
    that already has the operating system package back removes that package in the same
    apt transaction, while the certbot plugin stays installed (renewals keep working).
  * repair(): the operating system nginx out (as above), /usr/sbin/nginx linked to the
    VortexPanel binary again, a load_module that points at a module built for another
    nginx moved to the module built with this binary, the configuration tested with the
    VortexPanel binary and nginx restarted. Idempotent: on a healthy server it changes
    nothing. Used before every Let's Encrypt request, by the Nginx update, and from the
    shell as `vortexpanel nginx repair`.
"""
import glob
import os
import re
import shutil
import subprocess
import tempfile
import time

BASE = '/usr/local/vortex/nginx'
CURRENT = BASE + '/current'
VX_BIN = CURRENT + '/sbin/nginx'
MODULES = CURRENT + '/modules'
SBIN = '/usr/sbin/nginx'
CONF = '/etc/nginx/nginx.conf'
MARKER = 'vortexpanel-nginx'
# packages that ship an nginx binary (/usr/sbin/nginx)
DEB_BINARY_PKGS = ('nginx', 'nginx-core', 'nginx-full', 'nginx-light', 'nginx-extras')
# brought along by those; the VortexPanel build replaces them too (recipe "replaces")
DEB_LEFTOVER_PKGS = ('nginx-common',)
RPM_BINARY_PKGS = ('nginx', 'nginx-core')
# never installed next to the VortexPanel build: dnf --exclude for the certbot plugin
RPM_EXCLUDES = ('nginx', 'nginx-core', 'nginx-mod-*', 'nginx-all-modules')

_MISMATCH_RE = re.compile(r'module "([^"]+)" version (\d+) instead of (\d+)')
_LOAD_RE = re.compile(r'^([ \t]*load_module[ \t]+)([^;\s]+)([ \t]*;)', re.M)


def _run(args, t=600, env=None):
    try:
        r = subprocess.run(args, capture_output=True, text=True, timeout=t, env=env)
        return r.returncode, (r.stdout or '') + (r.stderr or '')
    except Exception as e:  # noqa: BLE001 - a missing tool or a timeout is just a failed step
        return 1, str(e)


def _say(log, msg):
    if log:
        log(msg)


def family():
    if shutil.which('dpkg-query') and shutil.which('apt-get'):
        return 'deb'
    if shutil.which('rpm') and (shutil.which('dnf') or shutil.which('yum')):
        return 'rpm'
    return ''


def vortex_build():
    """True when Nginx is the VortexPanel build."""
    return os.path.isfile(VX_BIN) and os.access(VX_BIN, os.X_OK)


def nginx_version(binary=VX_BIN):
    rc, out = _run([binary, '-v'], t=20)
    m = re.search(r'nginx/([0-9][0-9A-Za-z.+~-]*)', out)
    return m.group(1) if m else ''


def os_packages():
    """Operating system packages that ship an nginx binary and are installed now."""
    fam = family()
    if fam == 'deb':
        rc, out = _run(['dpkg-query', '-W', '-f=${Package} ${Status}\n'] + list(DEB_BINARY_PKGS), t=60)
        return [l.split()[0] for l in out.splitlines() if l.endswith('install ok installed')]
    if fam == 'rpm':
        return [p for p in RPM_BINARY_PKGS if _run(['rpm', '-q', p], t=60)[0] == 0]
    return []


def marker_version():
    """Version of the installed marker package ('' when it is not installed)."""
    if family() != 'deb':
        return ''
    rc, out = _run(['dpkg-query', '-W', '-f=${Status}|${Version}', MARKER], t=60)
    if rc != 0 or not out.startswith('install ok installed|'):
        return ''
    return out.split('|', 1)[1].strip()


def sbin_ok():
    """/usr/sbin/nginx is the link to the VortexPanel binary."""
    return os.path.islink(SBIN) and os.path.realpath(SBIN) == os.path.realpath(VX_BIN)


def deb_version(ver):
    """A Debian version string for the marker made from the nginx version."""
    v = re.sub(r'[^0-9A-Za-z.+~-]', '', ver or '')
    return v if re.match(r'^[0-9]', v) else '0'


def control_text(ver):
    """debian/control of the marker package."""
    v = deb_version(ver)
    return (f'Package: {MARKER}\n'
            f'Version: {v}\n'
            'Architecture: all\n'
            'Maintainer: VortexPanel <root@localhost>\n'
            'Section: httpd\n'
            'Priority: optional\n'
            f'Provides: nginx (= {v}), nginx-core (= {v})\n'
            f'Conflicts: {", ".join(DEB_BINARY_PKGS)}\n'
            'Description: Nginx built by VortexPanel (marker package)\n'
            ' Nginx on this server is the VortexPanel build in /usr/local/vortex/nginx.\n'
            ' This empty package tells apt that nginx is installed, so packages that\n'
            ' depend on nginx (such as the certbot nginx plugin) do not install a second\n'
            ' nginx that would replace /usr/sbin/nginx. Removed with the VortexPanel build.\n')


def build_marker(workdir, ver):
    """Write the marker .deb into workdir and return its path."""
    root = os.path.join(workdir, 'pkg')
    os.makedirs(os.path.join(root, 'DEBIAN'), mode=0o755, exist_ok=True)
    with open(os.path.join(root, 'DEBIAN', 'control'), 'w') as f:
        f.write(control_text(ver))
    os.chmod(os.path.join(root, 'DEBIAN', 'control'), 0o644)
    out = os.path.join(workdir, f'{MARKER}_{deb_version(ver)}_all.deb')
    rc, txt = _run(['dpkg-deb', '--root-owner-group', '--build', root, out], t=120)
    if rc != 0:
        # dpkg-deb older than 1.19 has no --root-owner-group; the package holds no files
        rc, txt = _run(['dpkg-deb', '--build', root, out], t=120)
    if rc != 0 or not os.path.isfile(out):
        raise RuntimeError('could not build the marker package: ' + txt.strip()[-300:])
    return out


def leftover_packages():
    """Other operating system nginx packages the reinstall brought along (Debian/Ubuntu)."""
    rc, out = _run(['dpkg-query', '-W', '-f=${Package} ${Status}\n'], t=60)
    return sorted(l.split()[0] for l in out.splitlines() if l.endswith('install ok installed')
                  and (l.split()[0] in DEB_LEFTOVER_PKGS or l.split()[0].startswith('libnginx-mod-')))


def _apt_removals(args, env):
    """Packages an apt-get install with these arguments would remove (simulated)."""
    rc, out = _run(['apt-get', '-s', 'install', '-y', '--no-install-recommends'] + args, t=300, env=env)
    if rc != 0:
        return None, out
    return {l.split()[1] for l in out.splitlines() if l.startswith('Remv ')}, out


def _install_marker(ver, log, remove=()):
    """apt-get install the marker. The OS nginx packages it conflicts with (and `remove`, when
    apt can take them out without anything else) go in the same transaction. Nothing happens
    when apt would remove any other package."""
    work = tempfile.mkdtemp(prefix='vp-nginx-marker-')
    os.chmod(work, 0o755)          # apt's sandbox user reads the local .deb
    try:
        deb = build_marker(work, ver)
        os.chmod(deb, 0o644)
        env = dict(os.environ, DEBIAN_FRONTEND='noninteractive')
        allowed = set(DEB_BINARY_PKGS) | set(remove)
        args = [deb] + [p + '-' for p in remove]
        gone, out = _apt_removals(args, env)
        if remove and (gone is None or not gone <= allowed):
            args, allowed = [deb], set(DEB_BINARY_PKGS)     # leftovers needed by something: leave them
            gone, out = _apt_removals(args, env)
        if gone is None:
            _say(log, out.strip()[-800:])
            return False
        if not gone <= allowed:
            _say(log, 'apt would also remove: ' + ', '.join(sorted(gone - allowed)) + '. Nothing was changed.')
            return False
        rc, out = _run(['apt-get', 'install', '-y', '--no-install-recommends', '-o', 'DPkg::Lock::Timeout=300',
                        '-o', 'Dpkg::Options::=--force-confold'] + args, t=900, env=env)
        if rc != 0:
            _say(log, out.strip()[-800:])
        return rc == 0
    finally:
        shutil.rmtree(work, ignore_errors=True)


def remove_marker(log=None):
    """When the VortexPanel build is removed. Kept while a package depends on it (the certbot
    plugin): apt-get install nginx replaces it then, and the plugin stays installed."""
    if family() != 'deb' or not marker_version():
        return True
    env = dict(os.environ, DEBIAN_FRONTEND='noninteractive')
    rc, out = _run(['apt-get', '-s', 'remove', MARKER], t=120, env=env)
    others = [l.split()[1] for l in out.splitlines() if l.startswith('Remv ') and l.split()[1] != MARKER]
    if others:
        _say(log, f'{MARKER} is kept because {", ".join(others)} depends on nginx; '
                  'installing the operating system nginx package replaces it.')
        return True
    rc, out = _run(['apt-get', 'remove', '-y', '-o', 'DPkg::Lock::Timeout=300', MARKER], t=600, env=env)
    if rc != 0:
        _say(log, out.strip()[-600:])
    return rc == 0


def config_test(binary=VX_BIN):
    rc, out = _run([binary, '-t', '-c', CONF], t=60)
    return rc == 0, out


def module_mismatches(test_output):
    """[(module path, module's nginx version number, binary's version number)] from `nginx -t`."""
    return [(m.group(1), int(m.group(2)), int(m.group(3))) for m in _MISMATCH_RE.finditer(test_output or '')]


def repoint_modules(conf_text, modules_dir=MODULES, current=CURRENT):
    """Point load_module lines at the module of the same name built with the VortexPanel binary
    when one exists there. Returns (new text, [(old path, new path)])."""
    changes = []

    def fix(m):
        path = m.group(2).strip('"\'')
        if path.startswith(current + '/modules/'):
            return m.group(0)
        name = os.path.basename(path)
        if not os.path.isfile(os.path.join(modules_dir, name)):
            return m.group(0)
        new = f'{current}/modules/{name}'
        changes.append((path, new))
        return f'{m.group(1)}{new}{m.group(3)}'
    return _LOAD_RE.sub(fix, conf_text), changes


def status():
    """What `vortexpanel nginx status` and the Settings checks show."""
    st = {'vortex_build': vortex_build(), 'family': family()}
    if not st['vortex_build']:
        return st
    ok, out = config_test()
    st.update(version=nginx_version(), os_packages=os_packages(), sbin_ok=sbin_ok(),
              leftover_packages=leftover_packages() if st['family'] == 'deb' else [],
              sbin_target=os.path.realpath(SBIN) if os.path.lexists(SBIN) else '',
              marker=marker_version(), config_ok=ok, module_mismatches=module_mismatches(out),
              config_output=out.strip()[-600:])
    st['healthy'] = bool(ok and st['sbin_ok'] and not st['os_packages'] and not st['leftover_packages']
                         and (st['family'] != 'deb' or st['marker']))
    return st


def _backup_etc(log):
    """Copy of /etc/nginx before an operating system package is removed (its removal keeps
    configuration files, this is the safety net). Returns the archive path."""
    path = f'/etc/nginx.vortex-before-repair-{time.strftime("%Y%m%d%H%M%S")}.tar.gz'
    rc, out = _run(['tar', '-czpf', path, '-C', '/', 'etc/nginx'], t=600)
    if rc != 0:
        raise RuntimeError('could not back up /etc/nginx: ' + out.strip()[-300:])
    os.chmod(path, 0o600)
    _say(log, f'/etc/nginx backed up to {path}')
    return path


def _restore_missing(archive, log):
    """Put back any file of /etc/nginx the package removal deleted; existing files are kept."""
    rc, out = _run(['tar', '-xzpf', archive, '-C', '/', '--skip-old-files'], t=600)
    if rc != 0:
        _say(log, 'restoring missing files from the backup failed: ' + out.strip()[-300:])


def _restart(log):
    if os.path.isdir('/run/systemd/system'):
        rc, out = _run(['systemctl', 'restart', 'nginx'], t=180)
    else:
        if os.path.isfile('/run/nginx.pid'):
            _run(['/bin/sh', '-c', 'kill -QUIT "$(cat /run/nginx.pid)" 2>/dev/null; sleep 1'], t=30)
        # nginx detaches; its children keep no pipe of ours open, or the call would wait on them
        try:
            rc = subprocess.run([VX_BIN, '-c', CONF], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
                                stderr=subprocess.DEVNULL, timeout=60).returncode
            out = ''
        except Exception as e:  # noqa: BLE001
            rc, out = 1, str(e)
    _say(log, 'nginx restarted with the VortexPanel binary' if rc == 0 else 'nginx did not restart: ' + out.strip()[-300:])
    return rc == 0


def certbot_rpm_flags():
    """dnf flags so installing certbot's nginx plugin never brings the OS nginx back."""
    return ' '.join(f"--exclude='{p}'" for p in RPM_EXCLUDES)


def repair(log=print, restart=True):
    """Make the VortexPanel build the only nginx again. Returns a dict:
    ok (configuration test passes with the VortexPanel binary), changed [..], error ''."""
    res = {'ok': True, 'changed': [], 'error': ''}
    if not vortex_build():
        res['error'] = 'Nginx is not the VortexPanel build on this server; nothing to repair.'
        return res
    fam = family()
    ver = nginx_version()
    pkgs = os_packages()
    archive = ''
    try:
        if pkgs:
            _say(log, 'Operating system nginx packages installed next to the VortexPanel build: ' + ', '.join(pkgs))
            archive = _backup_etc(log)
        extra = leftover_packages() if fam == 'deb' else []
        if extra and not archive:
            archive = _backup_etc(log)
        had = marker_version() if fam == 'deb' else ''
        if fam == 'deb' and (pkgs or extra or had != deb_version(ver)):
            if not _install_marker(ver, log, extra):
                res.update(ok=False, error='apt could not install the vortexpanel-nginx marker package (see above). Nothing was removed.')
                return res
            gone = [p for p in pkgs + extra if p not in os_packages() + leftover_packages()]
            if gone:
                res['changed'].append('removed ' + ', '.join(gone) + ' (the certbot plugin stays installed)')
            if had != deb_version(ver):
                res['changed'].append(f'{MARKER} {deb_version(ver)} installed')
        elif fam == 'rpm' and pkgs:
            rc, out = _run(['rpm', '-e', '--test'] + pkgs, t=120)
            if rc != 0:
                res.update(ok=False, error=('Other packages need ' + ', '.join(pkgs) + ', so they were not removed: '
                                            + out.strip()[-400:]))
                return res
            rc, out = _run(['rpm', '-e'] + pkgs, t=600)
            if rc != 0:
                res.update(ok=False, error='Removing ' + ', '.join(pkgs) + ' failed: ' + out.strip()[-400:])
                return res
            res['changed'].append('removed ' + ', '.join(pkgs))
        if archive:
            _restore_missing(archive, log)
        if not sbin_ok():
            if os.path.lexists(SBIN) and not os.path.islink(SBIN):
                os.replace(SBIN, SBIN + '.vortex-replaced')
            tmp = SBIN + '.vortex-new'
            if os.path.lexists(tmp):
                os.remove(tmp)
            os.symlink(VX_BIN, tmp)
            os.replace(tmp, SBIN)
            res['changed'].append(f'{SBIN} links to {VX_BIN} again')
        ok, out = config_test()
        if not ok and module_mismatches(out) and os.path.isfile(CONF):
            with open(CONF) as f:
                old = f.read()
            new, moves = repoint_modules(old)
            if moves:
                shutil.copy2(CONF, CONF + '.vortex-before-repair')
                with open(CONF, 'w') as f:
                    f.write(new)
                ok, out = config_test()
                if ok:
                    res['changed'] += [f'nginx.conf loads {b} (was {a})' for a, b in moves]
                else:
                    shutil.copy2(CONF + '.vortex-before-repair', CONF)
        if not ok:
            mm = module_mismatches(out)
            hint = ('' if not mm else ' A module nginx.conf loads was built for another Nginx version and no module '
                    'of the same name was built with this one: reinstall that module (for the WAF, the ModSecurity '
                    'WAF in the App Store) or remove its load_module line.')
            res.update(ok=False, error='nginx -t fails with the VortexPanel binary: ' + out.strip()[-400:] + hint)
            return res
        stopped = os.path.isdir('/run/systemd/system') and _run(['systemctl', 'is-active', '--quiet', 'nginx'], t=30)[0] != 0
        if restart and (pkgs or stopped or any('links to' in c or 'nginx.conf loads' in c for c in res['changed'])):
            if not _restart(log):
                res.update(ok=False, error='The configuration test passes, but nginx did not restart. Run: systemctl restart nginx')
        for c in res['changed']:
            _say(log, c)
        return res
    except Exception as e:  # noqa: BLE001
        res.update(ok=False, error=str(e) + (f' (the backup of /etc/nginx is {archive})' if archive else ''))
        return res
