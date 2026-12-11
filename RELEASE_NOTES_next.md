# VortexPanel: next release (not released yet)

Changes waiting for the next planned release. They are on the main branch; no release has
been published with them yet.

## Removing the VortexPanel Nginx build no longer leaves nginx.conf loading its modules

With the WAF (ModSecurity) on, nginx.conf loads the ModSecurity module from the VortexPanel
Nginx build's folder (`load_module /usr/local/vortex/nginx/current/modules/ngx_http_modsecurity_module.so;`).
Removing that build kept the line, so any other nginx on the server failed `nginx -t`: with
"module ... version ... instead of ..." while another nginx binary was in use, or "cannot
open shared object file" once the build's folder was gone. Let's Encrypt requests fail the
same way, because certbot's nginx plugin runs `nginx -t` first.

Fixed: when the last VortexPanel Nginx build is removed, the panel takes the `load_module`
lines that point into its folder out of nginx.conf. When one of them was the ModSecurity
module, the WAF directives that need it go too (`modsecurity on|off;` and the
`modsecurity_rules_file /etc/nginx/modsec/...` line in nginx.conf, `modsecurity` and
`modsecurity_rules` lines in the site files: the same lines the WAF page removes when the WAF
is uninstalled), and the log says the WAF is off and can be installed again from the WAF page
for the nginx now in use. The previous nginx.conf is kept as
`/etc/nginx/nginx.conf.vortex-before-uninstall`. Packages are not touched.

Tests: `tests/test_nginx_uninstall_conf.py`, including an `nginx -t` run on the result.
