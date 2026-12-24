# VortexPanel 3.13.1

## PHP updates work again where the operating system's PHP packages were installed on top

On some servers the App Store's PHP update stopped right away with

    PHP is installed from the operating system packages (php8.5-cli, php8.5-common, php8.5-curl,
    php8.5-fpm). Use Update in the App Store to move it over.

even though the update had been started from the App Store. The server runs the VortexPanel PHP
build, but an earlier app install (Roundcube or Adminer, see below) had installed the operating
system's `php8.5-*` packages for the same PHP version on top of it. Those packages replaced the
build's `php8.5` and `php-fpm8.5` commands (so `php8.5 -v` printed a list of "Unable to load
dynamic library" warnings) and added their own extension settings. The websites kept running on
the VortexPanel PHP.

- **Update** in the App Store now takes those packages over, the same way the switch from the
  operating system PHP does: they are removed (their configuration files are kept), the new
  version is installed with its own `phpX.Y` and `php-fpmX.Y` commands, and if the new version
  does not start, the previous setup comes back.
- Extensions that were on before and that the package removal switched off (for example
  imagick, ffi, shmop, sysvmsg, sysvsem and sysvshm) are switched on again when the build has
  them. Extensions that are built into the VortexPanel PHP need no setting and stay as they are.
- Automatic updates never remove packages. On such a server they stop as before and the alert
  says to run Update in the App Store.

## Roundcube and Adminer no longer install the operating system's PHP on top of a VortexPanel PHP

When the PHP on the server is a VortexPanel build, Roundcube and Adminer now switch on the
extensions they need from that build (database drivers, mbstring, intl, XML, zip, GD, cURL,
imagick) instead of installing `phpX.Y-*` packages with apt. The Roundcube site uses that PHP's
PHP-FPM. Servers with the operating system's PHP are installed as before. The VortexPanel PHP
build has no MongoDB extension; Adminer says so and works with MySQL, MariaDB, PostgreSQL and
SQLite.

## PHP 8.5.14

PHP 8.5.14 (security release of 17 December 2026) is available for every supported system.
Its build failed until now: PHP 8.5 no longer has the header file `php_smart_string.h` that the
igbinary 3.2.16 release uses. igbinary is now built from the same pinned upstream commit as for
PHP 8.6; apcu, redis, imagick and memcached keep their releases.

## Release notes of new software versions

The software pipeline now reads each version's own entry of the upstream changelog. On
php.net's changelog page the first mention of 8.5.14 is the announcement line at the top, so
the notes for PHP 8.5.14 were written from the 8.6.1 entry.

## Files

- `panel/softs.py`: `update(..., migrate=True)` for the App Store's Update; `_php_conf_links()`
  and `_php_conf_restore()` around the removal of the operating system PHP packages
- `panel/routes/modules.py`: the App Store's Update passes `migrate=True`; shell helpers
  `VX_PHP` / `VX_PHP_ON` used by the Roundcube and Adminer installers
- `softs/pipeline/ai_review.py`: `version_section()` for changelog pages with several versions
- `softs/recipes/php/build.sh`: igbinary from the pinned commit from PHP 8.5 on (already on main)
- `tests/test_release_3131.py`
