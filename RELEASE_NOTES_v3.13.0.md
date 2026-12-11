# VortexPanel 3.13.0

## Let's Encrypt for websites: "module ... version ... instead of ..." fixed

On servers with the VortexPanel Nginx and the WAF (ModSecurity) on, requesting a Let's Encrypt
certificate for a website failed with

    module ".../current/modules/ngx_http_modsecurity_module.so" version 1031010 instead of 1028003

certbot's nginx plugin depends on the operating system's "nginx" package. Installing the plugin
for the first certificate brought that package in, and it took over `/usr/sbin/nginx`. The web
server kept running the VortexPanel Nginx, but every plain `nginx` command, certbot's config
test included, ran the other binary, which cannot load modules built for the VortexPanel Nginx.

No package is installed, removed or renamed by the fix:

- The panel runs the VortexPanel Nginx for every `nginx` command it gives, even when another
  nginx took `/usr/sbin/nginx`.
- certbot's nginx plugin is told to use the VortexPanel Nginx (`--nginx-ctl`). certbot keeps
  that for renewals, and certificates issued before get the same setting.
- Where the plugin is not installed, website and Go project certificates are issued without it
  (through the website folder, or with Nginx stopped for a few seconds when the site is a
  reverse proxy), so the operating system's nginx is never pulled in.
- Before each request `/usr/sbin/nginx` is linked to the VortexPanel Nginx again when another
  nginx took it.

## Removing the VortexPanel Nginx build no longer leaves nginx.conf loading its modules

When the last VortexPanel Nginx build is removed, the panel takes the `load_module` lines that
point into its folder out of nginx.conf; with the ModSecurity module, the WAF directives that
need it go too (the same lines the WAF page removes). The previous nginx.conf is kept as
`/etc/nginx/nginx.conf.vortex-before-uninstall`. Packages are not touched.

## Panel SSL: why the browser says "Not secure", and the fix

A self-signed certificate encrypts the connection, but browsers always mark it "Not secure"
because no certificate authority issued it. The Panel SSL card showed it as green "Active" with
3649 days left, so it looked like HTTPS was broken.

- The card says **Self-signed** and explains the browser warning, or **Trusted** for a
  certificate browsers accept.
- **Get trusted certificate (Let's Encrypt)** is offered while a self-signed certificate is
  active too, filled in with the panel domain or the server's IP. A certificate for a domain
  reconnects the browser at that domain.
- When the panel is opened at a name the certificate does not cover, the card says so and links
  to the right address.

## Roundcube works straight after installing

- **Fixed: installing Roundcube failed** with `end of file on stdin at conffile prompt` when the
  install upgraded PHP-FPM and the server had changed `php-fpm.conf`. App Store installs now keep
  the server's version of changed configuration files and never wait for an answer (for every
  app, not only Roundcube). A server where an install stopped half way finishes on the next one.
- **Fixed: Roundcube 1.7 showed "Please, configure your HTTP server to point to the /public_html
  directory"** instead of the sign-in page. The site now serves `public_html`.
- **Ready to sign in:** the install gives Roundcube its own SQLite database, a unique encryption
  key and this server's mail server (IMAP 143, SMTP 587). Sign in with a mailbox address and its
  password. Before, the database setting pointed at a MySQL database that was never created.
- Attachments up to 25 MB (PHP's default 2 MB was the real limit).
- Roundcube installed with an earlier version is repaired when the panel starts: the
  `public_html` site, the attachment size and, when PHP has SQLite, the database and mail server.
- Roundcube Settings show the real webmail address and the SMTP server without a doubled port;
  saving an SMTP port puts it into the SMTP host (Roundcube 1.6 and newer have no separate port
  setting).

## Websites

- **Reverse proxy on "/"** can be added to every site again. Sites the panel creates have their
  own `location /`, so nginx rejected the proxy as a duplicate. The site's block is switched off
  while the proxy is there and comes back when the proxy is deleted; Let's Encrypt still finds its
  check file in the website folder. Example: webmail at `https://webmail.example.com` (see the
  Mail docs).
- A change nginx rejects now shows nginx's reason instead of an empty message.

## Panel name

The name set in **Settings > Panel name** is now shown in the sidebar, on the sign-in page and in
the browser tab, right after saving.

## Software builds

- OpenLiteSpeed 1.9.6 builds again: its installer already has the slow IP lookup switched off
  and downloads over HTTPS, which the build recipe now accepts.

## Upgrade

**Settings > Update**. Roundcube installed before is repaired automatically after the update.
