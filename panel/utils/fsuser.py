"""File work for people who are not administrators.

The panel runs as root. What a site manager does with files must never happen with root's
rights, so it runs with the file rights of the account that owns the website: the kernel then
refuses everything that account may not do, whatever a path or a link in the website says.

run_as()  the calling thread's file access (setfsuid, setfsgid, no extra groups)
sub()     arguments that make subprocess.run start a program as that account
as_root() back to root for the panel's own files (recycle bin, edit history)
adopt()   gives files in a website that belong to root to the website's account. Every folder
          is opened without following links, so nothing outside the website can be reached."""
import ctypes
import errno
import grp
import os
import platform
import pwd
import stat
import sys
import threading
from collections import namedtuple
from contextlib import contextmanager

Account = namedtuple('Account', 'uid gid name group home')
_state = threading.local()
_libc = ctypes.CDLL(None, use_errno=True)
_SETGROUPS = {'x86_64': 116, 'aarch64': 159}.get(platform.machine())
_DIR = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW | os.O_CLOEXEC


def account(uid):
    """The Account for a uid. Root is never an account a website may run as."""
    if uid == 0:
        raise PermissionError('The website has no account of its own')
    try:
        p = pwd.getpwuid(uid)
        gid, name, home = p.pw_gid, p.pw_name, p.pw_dir or '/'
    except KeyError:
        gid, name, home = uid, str(uid), '/'
    if gid == 0:
        raise PermissionError(f'The account {name} is in the root group')
    try:
        group = grp.getgrgid(gid).gr_name
    except KeyError:
        group = str(gid)
    return Account(uid, gid, name, group, home)


def current():
    """The Account this thread's file access runs as, or None (root)."""
    return getattr(_state, 'acct', None)


def _setgroups(groups):
    # the raw system call changes this thread only; os.setgroups() changes the whole process
    if _SETGROUPS is None:
        raise PermissionError(f'Not supported on {platform.machine()}')
    arr = (ctypes.c_uint32 * len(groups))(*groups)
    if _libc.syscall(ctypes.c_long(_SETGROUPS), ctypes.c_size_t(len(groups)), arr) != 0:
        e = ctypes.get_errno()
        raise OSError(e, os.strerror(e))


def _set(fn, value):
    # returns the previous id and reports no error: a second call tells whether it worked
    fn(ctypes.c_uint32(value))
    if fn(ctypes.c_uint32(value)) != value:
        raise PermissionError('Could not switch the file access of this request')


def _switch(acct, groups):
    if acct is None:
        _set(_libc.setfsuid, 0)
        _set(_libc.setfsgid, 0)
        _setgroups(groups)
    else:
        _setgroups([])
        _set(_libc.setfsgid, acct.gid)
        _set(_libc.setfsuid, acct.uid)
    _state.acct = acct


@contextmanager
def _use(acct):
    before = current()
    if not hasattr(_state, 'groups'):
        _state.groups = os.getgroups()      # root's own, to put back
    try:
        _switch(acct, _state.groups)
        yield acct
    finally:
        try:
            _switch(before, _state.groups)
        except BaseException:
            os._exit(1)     # never serve another request with the wrong rights


def run_as(acct):
    if acct is None or acct.uid == 0:
        raise PermissionError('The website has no account of its own')
    return _use(acct)


def as_root():
    return _use(None)


def sub(public=False, **kw):
    """subprocess.run() arguments: as the current account when there is one. public: as root
    too, new files get the usual permissions (the panel's own are readable by root only)."""
    a = current()
    if a is None:
        if public and sys.version_info >= (3, 9):
            kw['umask'] = 0o022
        elif public:
            kw['preexec_fn'] = lambda: os.umask(0o022)
        return kw
    kw.setdefault('cwd', '/')
    env = {k: v for k, v in os.environ.items() if k in ('PATH', 'LANG', 'LC_ALL', 'TZ')}
    env.setdefault('PATH', '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin')
    env.update(HOME=a.home, USER=a.name)
    kw.setdefault('env', env)
    if sys.version_info >= (3, 9):
        kw.update(user=a.uid, group=a.gid, extra_groups=[], umask=0o022)
    else:
        def drop():
            os.setgroups([])
            os.setgid(a.gid)
            os.setuid(a.uid)
            os.umask(0o022)
        kw['preexec_fn'] = drop
    return kw


# --- Folders opened without following links ------------------------------------------
def open_dir(path):
    """fd of a folder; fails when any part of the path is a link."""
    fd = os.open('/', _DIR)
    try:
        for part in [p for p in path.split('/') if p]:
            if part in ('.', '..'):
                raise OSError(errno.EINVAL, 'Invalid path')
            nxt = os.open(part, _DIR, dir_fd=fd)
            os.close(fd)
            fd = nxt
        return fd
    except BaseException:
        os.close(fd)
        raise


def _adopt_at(dfd, name, acct, dev, recursive, any_owner):
    try:
        st = os.stat(name, dir_fd=dfd, follow_symlinks=False)
    except OSError:
        return 0
    if not (stat.S_ISREG(st.st_mode) or stat.S_ISDIR(st.st_mode)):
        return 0
    foreign = st.st_uid != acct.uid and (any_owner or st.st_uid == 0)
    if not foreign and not (recursive and stat.S_ISDIR(st.st_mode)):
        return 0
    try:
        fd = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK | os.O_NOCTTY | os.O_CLOEXEC, dir_fd=dfd)
    except OSError:
        return 0
    n = 0
    try:
        st = os.fstat(fd)
        isdir = stat.S_ISDIR(st.st_mode)
        if st.st_dev != dev or not (isdir or stat.S_ISREG(st.st_mode)):
            return 0
        if st.st_uid != acct.uid and (any_owner or st.st_uid == 0) and (isdir or st.st_nlink == 1):
            os.fchown(fd, acct.uid, acct.gid)
            n += 1
        if recursive and isdir:
            for x in os.listdir(fd):
                n += _adopt_at(fd, x, acct, dev, True, any_owner)
    finally:
        os.close(fd)
    return n


PANEL_DIR = os.environ.get('VP_INSTALL_DIR', '/opt/vortexpanel')
_SYSTEM = ('/etc', '/usr', '/bin', '/sbin', '/lib', '/lib64', '/boot', '/dev', '/proc', '/sys', '/run', '/root',
           '/opt/vortexpanel', '/var/lib', '/var/log', '/var/spool', '/var/cache', '/var/backups', '/var/run', PANEL_DIR)
_SHARED = ('/www', '/www/wwwroot', '/var', '/var/www', '/home', '/opt', '/srv', '/mnt', '/media', '/tmp')


def is_website_folder(path):
    """May files in this folder be given to a website's account? Never a system folder, the
    panel, a folder many websites share, or one that contains any of these."""
    if not path or not path.startswith('/') or '..' in path.split('/'):
        return False
    real = os.path.realpath(path)
    if real == '/' or real in _SHARED:
        return False
    return not any(real == d or real.startswith(d + '/') for d in _SYSTEM) \
        and not any(d.startswith(real + '/') for d in _SYSTEM + _SHARED)


def repair_panel():
    """3.14.0 could give the panel's own folder to the web user when a WordPress request named
    no folder. Everything that account got goes back to root. Returns how many."""
    try:
        uid = os.lstat(PANEL_DIR).st_uid
    except OSError:
        return 0
    if uid == 0:
        return 0
    n = 0
    for base, dirs, files in os.walk(PANEL_DIR):
        for x in [base] + [os.path.join(base, f) for f in files + dirs]:
            try:
                if os.lstat(x).st_uid == uid:
                    os.lchown(x, 0, 0)
                    n += 1
            except OSError:
                pass
    os.chmod(PANEL_DIR, 0o700)
    return n


def adopt(path, acct, recursive=False, any_owner=False):
    """Give `path` (a real path, no links) to the website's account when it belongs to root
    (any_owner: to anybody). Hard-linked files, links and other file systems are left alone.
    Returns how many were changed. Call it as root."""
    path = path.rstrip('/')
    if not is_website_folder(path):
        return 0
    try:
        dfd = open_dir(os.path.dirname(path))
    except OSError:
        return 0
    try:
        dev = os.stat(os.path.basename(path), dir_fd=dfd, follow_symlinks=False).st_dev
        return _adopt_at(dfd, os.path.basename(path), acct, dev, recursive, any_owner)
    except (OSError, RecursionError):
        return 0
    finally:
        os.close(dfd)


def rename(src, dst):
    """Rename as root between two folders opened without following links."""
    a = open_dir(os.path.dirname(src))
    try:
        b = open_dir(os.path.dirname(dst))
        try:
            os.rename(os.path.basename(src), os.path.basename(dst), src_dir_fd=a, dst_dir_fd=b)
        finally:
            os.close(b)
    finally:
        os.close(a)
