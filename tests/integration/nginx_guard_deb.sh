#!/bin/bash
# End-to-end test of panel/nginx_guard.py on Debian/Ubuntu. DESTRUCTIVE: it installs and
# removes nginx packages and writes /etc/nginx and /usr/local/vortex/nginx, so it runs only
# on a disposable machine or container, as root, with VP_GUARD_TEST=1:
#
#   VP_GUARD_TEST=1 bash tests/integration/nginx_guard_deb.sh
#
# A VortexPanel-style Nginx (binary and a dynamic module under /usr/local/vortex/nginx/<v>,
# /usr/sbin/nginx a link to current/sbin/nginx, nginx.conf loading current/modules) is made
# from the distribution's own nginx files. Then:
#   1. installing python3-certbot-nginx brings the OS nginx back and replaces /usr/sbin/nginx
#      (the reported bug)
#   2. repair: OS nginx out, certbot plugin kept, marker in, link back, nginx serving
#   3. the certbot nginx plugin installs again without any OS nginx
#   4. certbot's nginx plugin passes its configuration test (nginx -t) with our binary
#   5. an explicit `apt-get install nginx` is repaired the same way, and repair is idempotent
#   6. the Nginx update's clash check (recipe "replaces") finds no OS package afterwards
set -euo pipefail
[ "${VP_GUARD_TEST:-}" = 1 ] || { echo "refusing: set VP_GUARD_TEST=1 (disposable machine only)"; exit 2; }
[ "$(id -u)" = 0 ] || { echo "run as root"; exit 2; }
REPO="$(cd "$(dirname "$0")/../.." && pwd)"
PY="${PY:-python3}"
export DEBIAN_FRONTEND=noninteractive
pass() { echo "PASS: $*"; }
die()  { echo "FAIL: $*"; exit 1; }
guard() { (cd "$REPO" && "$PY" -c "import json,sys; from panel import nginx_guard as g; $1"); }

# --- clean start ------------------------------------------------------------------
pkill -x nginx 2>/dev/null || true; sleep 1
apt-get remove -y -qq python3-certbot-nginx vortexpanel-nginx nginx nginx-core nginx-common >/dev/null 2>&1 || true
rm -rf /usr/local/vortex/nginx /etc/nginx /root/vp-guard-test
rm -f /usr/sbin/nginx
apt-get update -qq

# --- a VortexPanel-style Nginx from the distribution's files ------------------------
W=/root/vp-guard-test; mkdir -p "$W/debs" "$W/x"; chmod 755 "$W" "$W/debs"
(cd "$W/debs" && apt-get download -qq nginx nginx-common libnginx-mod-stream)
for d in "$W"/debs/*.deb; do dpkg-deb -x "$d" "$W/x"; done
VER="$("$W/x/usr/sbin/nginx" -v 2>&1 | sed -n 's|.*nginx/\([0-9.]*\).*|\1|p')"
P=/usr/local/vortex/nginx/$VER
install -d "$P/sbin" "$P/modules" /etc/nginx/conf.d /var/lib/nginx/body /var/log/nginx /www/wwwroot/guard.test
install -m 0755 "$W/x/usr/sbin/nginx" "$P/sbin/nginx"
install -m 0644 "$W/x/usr/lib/nginx/modules/ngx_stream_module.so" "$P/modules/"
ln -sfn "$P" /usr/local/vortex/nginx/current
ln -sfn /usr/local/vortex/nginx/current/sbin/nginx /usr/sbin/nginx
cp "$W/x/etc/nginx/mime.types" /etc/nginx/
cat > /etc/nginx/nginx.conf <<'CONF'
load_module /usr/local/vortex/nginx/current/modules/ngx_stream_module.so;
user www-data;
worker_processes 1;
pid /run/nginx.pid;
events { worker_connections 64; }
http { include /etc/nginx/mime.types; include /etc/nginx/conf.d/*.conf; }
stream { }
CONF
printf 'server {\n    listen 80;\n    server_name guard.test;\n    root /www/wwwroot/guard.test;\n}\n' > /etc/nginx/conf.d/guard.test.conf
echo guard-ok > /www/wwwroot/guard.test/index.html
nginx -t -q && nginx
sleep 1
[ "$(curl -s -H 'Host: guard.test' http://127.0.0.1/)" = guard-ok ] || die "test site does not answer"
pass "VortexPanel-style nginx $VER is serving"

# --- 1. the bug -------------------------------------------------------------------------
apt-get install -y -qq -o Dpkg::Options::=--force-confold certbot python3-certbot-nginx </dev/null >/dev/null 2>&1 \
  || dpkg --configure -a --force-confold </dev/null >/dev/null 2>&1 || true
dpkg-query -W -f='${Status}' nginx 2>/dev/null | grep -q 'install ok installed' || die "plugin did not pull nginx (cannot reproduce)"
[ -L /usr/sbin/nginx ] && die "/usr/sbin/nginx is still our link (cannot reproduce)"
guard 'sys.exit(0 if not g.status()["healthy"] else 1)' || die "status calls the broken state healthy"
pass "reproduced: the certbot plugin installed the OS nginx and replaced /usr/sbin/nginx; status reports it"

# --- 2. repair ------------------------------------------------------------------------
guard 'r=g.repair(); print(json.dumps(r)); sys.exit(0 if r["ok"] else 1)' || die "repair failed"
[ "$(readlink /usr/sbin/nginx)" = /usr/local/vortex/nginx/current/sbin/nginx ] || die "/usr/sbin/nginx not relinked"
dpkg-query -W -f='${Status}' nginx 2>/dev/null | grep -q 'install ok installed' && die "OS nginx still installed"
dpkg-query -W -f='${Status}' python3-certbot-nginx | grep -q 'install ok installed' || die "certbot plugin was removed"
dpkg-query -W -f='${Status}' vortexpanel-nginx | grep -q 'install ok installed' || die "marker not installed"
[ -f /etc/nginx/nginx.conf ] && grep -q 'current/modules/ngx_stream_module.so' /etc/nginx/nginx.conf || die "nginx.conf changed or lost"
sleep 1
[ "$(curl -s -H 'Host: guard.test' http://127.0.0.1/)" = guard-ok ] || die "site not served after repair"
pgrep -af 'nginx: master' | grep -q /usr/local/vortex/nginx/current/sbin/nginx || die "nginx not running the VortexPanel binary"
guard 'sys.exit(0 if g.status()["healthy"] else 1)' || die "not healthy after repair"
pass "repair: OS nginx removed, plugin kept, marker installed, link restored, site served"

# --- 3. the plugin installs without a second nginx ----------------------------------------
apt-get remove -y -qq python3-certbot-nginx >/dev/null
apt-get install -y -qq python3-certbot-nginx </dev/null >/dev/null
dpkg-query -W -f='${Status}' nginx 2>/dev/null | grep -q 'install ok installed' && die "plugin pulled the OS nginx again"
[ -L /usr/sbin/nginx ] || die "/usr/sbin/nginx replaced again"
pass "certbot nginx plugin installs without the OS nginx"

# --- 4. certbot's nginx plugin: its config test runs our binary --------------------------
CB=(certbot)
"${CB[@]}" --version >/dev/null 2>&1 || CB=(python3.12 /usr/bin/certbot)   # a container whose python3 is not the distro one
"${CB[@]}" plugins --init --prepare 2>&1 | awk '/^\* nginx/{f=1} f&&/^Prep:/{print; exit}' | grep -q 'Prep: True' \
  || die "certbot nginx plugin preparation (nginx -t) failed"
pass "certbot nginx plugin preparation passes (nginx -c /etc/nginx/nginx.conf -t)"

# --- 5. an explicit OS nginx install, then idempotence ---------------------------------
apt-get install -y -qq -o Dpkg::Options::=--force-confold nginx </dev/null >/dev/null 2>&1 || true
guard 'r=g.repair(); sys.exit(0 if r["ok"] and r["changed"] else 1)' || die "second repair failed"
guard 'r=g.repair(); print(r); sys.exit(0 if r["ok"] and not r["changed"] else 1)' || die "repair is not idempotent"
(cd "$REPO" && "$PY" -c "from panel import cli; cli.main(['nginx', 'status'])") || die "vortexpanel nginx status reports a problem"
pass "repair after an explicit OS nginx install; a second repair changes nothing"

# --- 6. the Nginx update's clash check ------------------------------------------------------
(cd "$REPO" && "$PY" -c "
import json, sys; sys.path.insert(0, 'panel'); import softs
man = json.load(open('softs/recipes/nginx/recipe.json')); man['track'] = ''
c = softs.replaced_packages(man); print('clash:', c); sys.exit(1 if c else 0)") || die "OS packages left that block the Nginx update"
pass "no OS nginx package left that would block the next Nginx update"
echo "ALL PASSED"
