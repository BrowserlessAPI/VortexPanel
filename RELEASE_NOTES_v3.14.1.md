# VortexPanel 3.14.1

**This is a security release. Update every panel now, 3.14.0 included.** It contains everything
from 3.14.0, listed further down.

## Security

- **Panel files (3.14.0 only):** a WordPress request without a website folder could give the
  panel's own files to the web server's user, and a site manager could cause it on purpose. The
  panel now changes ownership only inside website folders. The first start of 3.14.1 checks this
  and gives the files back to root. To check yourself: `stat -c %U /opt/vortexpanel` must print
  `root`. If it did not before this update, also change the panel passwords and API keys.
- **Certificates:** a site manager can no longer order certificates that are paid from the panel's
  provider accounts, or replace the DNS and ZeroSSL accounts saved for the whole server. The check
  file of a certificate is not written when `.well-known` in the website is a link.
- **Staging:** pushing a staging website to live runs as the website's account.

## Fixed

- **PHP and databases:** with a VortexPanel PHP version, websites with the database host
  `localhost` failed with "No such file or directory", and WordPress could not be installed. The
  panel now sets the right address for every VortexPanel PHP version, existing ones included. A
  value of your own in php.ini is kept.
- **New files and folders** made by an administrator in a website could not be read by the web
  server. They now belong to the website and have the usual permissions, also after extracting an
  archive. Files with passwords (`.env`, `wp-config.php`, `.ssh`) stay private.
- **WordPress login button:** websites outside the usual web folder are found.
- **WordPress backups:** the list no longer shows backups of another domain with the same beginning.
- **Update notes** are shown in the panel also when a version has no release page on GitHub.
- Site managers can see the progress of a certificate they requested.

# Included from 3.14.0

## Security

- **Critical: site managers could leave their websites (3.7.0 to 3.13.1).** The permission check
  for the file manager could be bypassed by a signed-in site manager, who could then read and
  change any file on the server as root. The check and the file manager now read exactly the same
  path, every file manager request has its own rule, and requests without a rule are refused.
  Reported privately by a security researcher. Thank you.
- **Site managers' file actions no longer run as root.** They run with the rights of the account
  that owns the website, so the operating system itself refuses anything outside it. This covers
  opening, saving, uploading, copying, moving, deleting, compressing and extracting, search, syntax
  check and virus scan. Site managers cannot set setuid or setgid, can give files only to the
  website's own account, and see only their own websites' items in the recycle bin.
- **WordPress tools never run a website's code as root.** WP-CLI loads the website's plugins and
  themes, so on every panel, administrators' actions included, it now runs as the website's own
  account. Restoring a backup and changes to `wp-config.php` do too.
- **URL rewrite rules** saved by a site manager may contain only rewrite and access directives.
  Templates and environment variables of Node.js apps are for administrators.
- **Website backups:** only an administrator can add another database to a website's backup.

What changes for site managers: files in their websites that belonged to root are given to the
website's account when they are used, and moving files between two websites that belong to
different accounts is refused.

After updating, if someone you do not fully trust had a Site manager account: change the panel
passwords and API keys, and look for unknown files in `/etc/cron.d`, unknown services and unknown
keys in `/root/.ssh/authorized_keys`.

## Install from GitHub

Websites > Add Site > From GitHub: paste a repository address, press Check, and VortexPanel shows
what the project is and how it will be installed. Nothing from the repository runs before you
press Install.

- **Projects:** PHP (Flarum, Laravel, Symfony, WordPress, CodeIgniter, Drupal and plain PHP),
  Node.js (Next.js, Nuxt, Express, NestJS and others), built front ends (Vite, React, Astro,
  Angular and others), Python (Django, Flask, FastAPI), Go, Docker Compose, a Dockerfile, and
  plain HTML. The type, versions, database, commands and settings can be changed before the
  install. A folder of a repository can be installed on its own.
- **Complete install:** website and domain, SSL certificate when the domain points to the server,
  a new MySQL/MariaDB or PostgreSQL database, packages, build, start. Flarum and WordPress are set
  up with their admin account. Values such as the address, database and secret keys are filled in.
  When a step fails, everything the install created is removed again.
- **Private repositories:** the panel creates a read-only deploy key for the repository.
- **Updates:** Websites > Projects from GitHub, by hand or after every push (webhook). The
  project's database is saved first. When the new version does not build, start or answer, the
  previous version and the saved database come back. Data written between the start of a failed
  update and the return is lost. Data in Docker volumes is not saved.
- **Safety:** the project's commands never run as root. Node.js, Python, Go and front-end projects
  each get their own system user and a restricted service. PHP projects run as the website's PHP
  user, like every other PHP site. Docker projects that ask for the server's folders, network,
  devices, extra rights or the Docker socket are refused, and only the website's port is opened,
  on 127.0.0.1. Install only projects you trust. Administrators only.

Not every repository can be installed: the project must be a website or web application. Git
submodules and Git LFS files are not downloaded. On Apache, OpenLiteSpeed and Caddy, Node.js,
Python, Go and Docker projects are connected as a reverse proxy without the Websites page.

## Fixes

- **New websites were not served when the WAF was installed first.** On a server with the
  VortexPanel Nginx and the WAF, where no website existed yet, nginx.conf never included the
  folder with the websites, and nginx showed its default page.
- **One-click Deploy installed the operating system's PHP.** On Debian and Ubuntu, Laravel
  brought in the operating system's `composer` package, and with it `phpX.Y-cli` on top of
  the VortexPanel PHP. The official Composer is used now, checked against its signature.
- **PHP Update on servers where that had happened** was refused, because removing those packages
  also removes `composer`. An Update started in the App Store now takes `composer` and its PHP
  helper packages (`php-*`, `jsonlint`) over too and installs the official Composer. Automatic
  updates still never remove packages. The version in use can also be installed again to repair
  such a server.
- **Node.js 25 and newer** need `libatomic`, which minimal servers do not have; it is installed.
- Node.js versions and the website folder are readable for project users on new servers.

- **WordPress system cron:** domains with the same number of letters shared one cron file, so
  setting it up for one website could switch it off for another. Each website has its own file now.
  The switch in the settings of a WordPress website also had no effect; it works now.

## Files

- 3.14.1, new: `panel/phpsock.py`, `tests/test_release_3141.py`
- 3.14.1, changed: `README.md`, `app.py`, `panel/softs.py`, `panel/updater.py`, `panel/users.py`,
  `panel/utils/fsuser.py`, `panel/routes/` (`acme.py`, `files.py`, `wp_toolkit.py`),
  `tests/test_nginx_uninstall_conf.py`
