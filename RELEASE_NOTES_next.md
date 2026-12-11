# VortexPanel: next release (not released yet)

Changes waiting for the next planned release. They are on the main branch; no release has
been published with them yet.

## Let's Encrypt on the VortexPanel Nginx build: "module ... version ... instead of ..."

Enabling Let's Encrypt for a website could fail with

    nginx: [emerg] module "/usr/local/vortex/nginx/current/modules/ngx_http_modsecurity_module.so"
    version 1031010 instead of 1028003 in /etc/nginx/nginx.conf:1
    The nginx plugin is not working; there may be problems with your existing configuration.

Cause: on Debian and Ubuntu the certbot nginx plugin (python3-certbot-nginx) depends on the
package "nginx". When the panel installed the plugin for the first Let's Encrypt request on a
server whose Nginx is the VortexPanel build, apt installed the operating system's nginx
package as well (1.28.3 in the reported case, a version the nginx.org repository ships), and
dpkg replaced the /usr/sbin/nginx link with that package's binary. The web server kept running
the VortexPanel binary (1.31.10 in that case, started by its systemd unit), but certbot's configuration test
ran /usr/sbin/nginx, which refuses the ModSecurity module built for the VortexPanel Nginx. The
VortexPanel Nginx itself, its ModSecurity module and its updates were not at fault: the binary
and the module are built together and an update tests the configuration with the new binary
before it is used.

Fixed:

- New `panel/nginx_guard.py`. On Debian and Ubuntu it installs an empty marker package,
  `vortexpanel-nginx`, that provides "nginx" and conflicts with the packages that ship an
  nginx binary. apt then counts the VortexPanel build as the installed nginx: the certbot
  nginx plugin installs without a second nginx, and nothing replaces /usr/sbin/nginx.
- Repair, run automatically before every Let's Encrypt request (Websites and Go projects) and
  before an Nginx update, and from the shell with `vortexpanel nginx repair`: the operating
  system nginx packages are removed in the same apt transaction that installs the marker, so
  the certbot plugin stays installed and existing certificates keep renewing; a copy of
  /etc/nginx is kept first (`/etc/nginx.vortex-before-repair-<time>.tar.gz`) and any file the
  removal deleted is put back; /usr/sbin/nginx links to the VortexPanel binary again; a
  `load_module` that points at a module of another Nginx version is moved to the module of the
  same name built with the VortexPanel binary, when there is one; the configuration is tested
  with the VortexPanel binary and Nginx is restarted. On a healthy server it changes nothing.
  apt is never allowed to remove any other package in this step.
- `vortexpanel nginx` (or `vortexpanel nginx status`) shows the state: the /usr/sbin/nginx link,
  operating system nginx packages, the marker and the configuration test.
- The Nginx update no longer stops with "installed from the operating system packages" when
  an operating system nginx package came back next to an installed VortexPanel build; it
  repairs first. After every Nginx install the marker is installed. Removing the VortexPanel
  Nginx removes the marker too, unless the certbot nginx plugin still depends on it, in which
  case it is kept.
- RHEL family: the certbot nginx plugin is installed with dnf excluding the operating system
  nginx packages. Where the plugin cannot be installed without them, Websites > SSL requests
  the certificate with the webroot method (the file check of the website folder) and adds the
  HTTPS block itself, with a deploy hook that reloads Nginx after each renewal.
- Tests: `tests/test_nginx_guard.py`, `tests/test_ssl_nginx_flow.py` and the end-to-end test
  `tests/integration/nginx_guard_deb.sh` (disposable machine only).

## Upgrade

After the release: **Settings > Update**. Servers that already show the error are repaired at
the next Let's Encrypt request, or right away with `vortexpanel nginx repair`.
