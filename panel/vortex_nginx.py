"""Let's Encrypt and the VortexPanel Nginx build.

The VortexPanel build lives in /usr/local/vortex/nginx/<version>; /usr/sbin/nginx is a link to
current/sbin/nginx, the systemd unit starts that binary by its full path, and with the WAF on
nginx.conf loads the ModSecurity module built together with it (current/modules).

On Debian/Ubuntu (and Fedora/EPEL) certbot's nginx plugin depends on the package "nginx".
Installing the plugin for the first Let's Encrypt request pulled the operating system's nginx
package in, and dpkg replaced the /usr/sbin/nginx link with that package's binary. The web
server kept running the VortexPanel binary, but every plain `nginx` command ran the other one:
certbot's config test (and the panel's own `nginx -t`) failed with

    module ".../current/modules/ngx_http_modsecurity_module.so" version 1031010
    instead of 1028003 in /etc/nginx/nginx.conf:1

No package is installed, removed or renamed here. Instead:
  * the panel puts the VortexPanel nginx first on its PATH (panel process and App Store jobs),
  * certbot's nginx plugin is told which binary to use (--nginx-ctl; certbot stores it in the
    renewal configuration, so renewals use it too), and certificates issued before get that
    setting added,
  * where the plugin is not installed, website certificates are issued without it (webroot,
    or standalone for a few seconds), so the operating system's nginx is never pulled in,
  * repair() links /usr/sbin/nginx to the VortexPanel binary again when another one took it.
"""
import glob
import os
import re

CURRENT = '/usr/local/vortex/nginx/current'
VX_SBIN = CURRENT + '/sbin'
VX_BIN = VX_SBIN + '/nginx'
SBIN = '/usr/sbin/nginx'
RENEWAL_DIR = '/etc/letsencrypt/renewal'


def vx_bin():
    """The VortexPanel nginx binary, or '' when the build is not installed."""
    return VX_BIN if os.path.isfile(VX_BIN) and os.access(VX_BIN, os.X_OK) else ''


def path_with_vx(path):
    """PATH with the VortexPanel nginx in front (unchanged when it is not installed)."""
    path = path or '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin'
    if not vx_bin():
        return path
    parts = [p for p in path.split(':') if p and p != VX_SBIN]
    return ':'.join([VX_SBIN] + parts)


def use_vx_path(env=None):
    """Put the VortexPanel nginx first on PATH in env (default: this process)."""
    env = os.environ if env is None else env
    env['PATH'] = path_with_vx(env.get('PATH', ''))
    return env


def ctl_args():
    """Extra certbot arguments for the nginx plugin."""
    b = vx_bin()
    return f'--nginx-ctl {b} --nginx-server-root /etc/nginx' if b else ''


def _sbin_target():
    try:
        return os.path.realpath(SBIN)
    except OSError:
        return ''


def repair(log=None):
    """Make every `nginx` the VortexPanel binary again. Idempotent; returns the notes of what
    it changed (empty on a healthy server). Touches no package."""
    notes = []
    b = vx_bin()
    if not b:
        return notes
    if _sbin_target() != os.path.realpath(b):
        try:
            tmp = SBIN + '.vortex-tmp'
            if os.path.lexists(tmp):
                os.remove(tmp)
            os.symlink(b, tmp)
            os.replace(tmp, SBIN)
            notes.append(f'{SBIN} pointed to another nginx (an operating system nginx package that came '
                         f'with certbot\'s nginx plugin) -- linked to the VortexPanel Nginx again')
        except OSError as e:
            notes.append(f'could not link {SBIN} to the VortexPanel Nginx: {e}')
    # certificates issued with the nginx plugin before: renewals must use this binary too
    for conf in sorted(glob.glob(os.path.join(RENEWAL_DIR, '*.conf'))):
        try:
            txt = open(conf).read()
        except OSError:
            continue
        if not re.search(r'^\s*(authenticator|installer)\s*=\s*nginx\s*$', txt, re.M):
            continue
        if re.search(r'^\s*nginx_ctl\s*=', txt, re.M):
            new = re.sub(r'^(\s*nginx_ctl\s*=\s*).*$', lambda m: m.group(1) + b, txt, count=1, flags=re.M)
        elif re.search(r'^\[renewalparams\]\s*$', txt, re.M):
            new = re.sub(r'^\[renewalparams\]\s*$', lambda m: m.group(0) + f'\nnginx_ctl = {b}', txt, count=1, flags=re.M)
        else:
            continue
        if new != txt:
            try:
                tmp = conf + '.vortex-tmp'
                with open(tmp, 'w') as f:
                    f.write(new)
                os.chmod(tmp, os.stat(conf).st_mode & 0o777)
                os.replace(tmp, conf)
                notes.append(f'renewal of {os.path.basename(conf)[:-5]} now uses the VortexPanel Nginx')
            except OSError:
                pass
    if log:
        for n in notes:
            log('[VortexPanel] ' + n)
    return notes
