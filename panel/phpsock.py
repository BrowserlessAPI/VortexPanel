"""Where PHP finds the local database server.

PHP builds that do not come from the operating system look for the socket of MySQL and MariaDB
in /tmp/mysql.sock, and no server puts it there: every website with the database host
"localhost" then fails with "No such file or directory". apply() writes the real address into
an .ini file of each VortexPanel PHP version, for mysqli and PDO. An address that an
administrator set in php.ini is never changed."""
import os
import re
import stat

from panel.php2shell import _run, _scan_dir

DROPIN = '05-vortexpanel-mysql.ini'
SOCKETS = ('/run/mysqld/mysqld.sock', '/var/lib/mysql/mysql.sock', '/run/mysql/mysql.sock', '/tmp/mysql.sock')
KEYS = ('mysqli.default_socket', 'pdo_mysql.default_socket')


def find_socket():
    """The database server's socket on this server, or ''."""
    for p in SOCKETS:
        try:
            if stat.S_ISSOCK(os.stat(p).st_mode):
                return p
        except OSError:
            continue
    return ''


def _set_by_admin(files):
    """Settings that already have a value in one of these .ini files."""
    found = set()
    for p in files:
        try:
            with open(p, errors='replace') as f:
                text = f.read()
        except OSError:
            continue
        for k in KEYS:
            if re.search(r'^[ \t]*' + re.escape(k) + r'[ \t]*=[ \t]*"?[^\s";]', text, re.M):
                found.add(k)
    return found


def _ini_files(b):
    rc, out = _run([b, '-i'], 30)
    m = re.search(r'^Loaded Configuration File => (\S+)', out, re.M)
    return [m.group(1)] if m and m.group(1).startswith('/') else []


def apply(log=print):
    """Bring every VortexPanel PHP version up to date. Returns the files changed; PHP-FPM is
    reloaded when there are any. Nothing is done while no database server is running."""
    sock = find_socket()
    if not sock:
        return []
    from panel.routes.php import installed_php_layouts, php_fpm_test, php_reload
    changed = []
    for lay in installed_php_layouts():
        if lay.get('flavor') != 'vortex':
            continue
        hit = False
        for kind, key in (('fpm', 'fpm_bin'), ('cli', 'bin')):
            b = lay.get(key)
            d = _scan_dir(b, kind) if b and os.path.exists(b) else ''
            if not d:
                continue
            p = os.path.join(d, DROPIN)
            others = [os.path.join(d, x) for x in sorted(os.listdir(d)) if x.endswith('.ini') and x != DROPIN]
            keys = [k for k in KEYS if k not in _set_by_admin(_ini_files(b) + others)]
            text = ('; VortexPanel: the database server on this server. To use another one, set the same\n'
                    '; names in php.ini; this file then leaves them out.\n'
                    + ''.join(f'{k} = {sock}\n' for k in keys)) if keys else ''
            try:
                with open(p) as f:
                    cur = f.read()
            except OSError:
                cur = ''
            if cur == text:
                continue
            if text:
                with open(p, 'w') as f:
                    f.write(text)
                os.chmod(p, 0o644)
            else:
                os.unlink(p)
            changed.append(p)
            hit = True
        if not hit:
            continue
        ok, out = php_fpm_test(lay)
        if ok:
            ok, out = php_reload(lay)
        log(f'PHP {lay["ver"]}: databases on this server are reached through {sock}'
            + ('' if ok else f' (PHP-FPM was not reloaded: {str(out).strip()[-300:]})'))
    if changed:
        # accounts of the Hosting Module run their own PHP-FPM services
        rc, out = _run(['systemctl', 'list-units', '--plain', '--no-legend', '--state=active', 'vph-php*.service'], 30)
        for unit in re.findall(r'^\s*(vph-php\S+\.service)', out, re.M):
            _run(['systemctl', 'reload-or-restart', unit], 60)
    return changed
