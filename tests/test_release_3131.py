"""3.13.1: App Store Update takes over operating system PHP packages installed on top of a
VortexPanel build (softs.update migrate, the admin's update only) and switches back on the
extensions their removal switched off (softs._php_conf_restore); Roundcube and Adminer use a
VortexPanel PHP build without installing phpX.Y-* packages (modules); the software pipeline
reads a version's own changelog entry (ai_review.version_section)."""
import os
import re
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

ROOT = os.path.join(os.path.dirname(__file__), '..')
sys.path.insert(0, ROOT)
sys.path.insert(0, os.path.join(ROOT, 'softs', 'pipeline'))
from panel import softs  # noqa: E402
import ai_review  # noqa: E402


class PhpConfRestoreTest(unittest.TestCase):
    def setUp(self):
        self.etc = tempfile.mkdtemp()
        self.prefix = tempfile.mkdtemp()
        self.ext = os.path.join(self.prefix, 'lib', 'php', 'extensions', 'no-debug-non-zts-20250925')
        os.makedirs(self.ext)
        for m in ('imagick', 'ffi', 'gd'):            # separate modules of the build
            open(os.path.join(self.ext, m + '.so'), 'w').close()
        self.avail = os.path.join(self.etc, '8.5', 'mods-available')
        os.makedirs(self.avail)
        for m in ('imagick', 'ffi', 'gd', 'mysqlnd'):
            with open(os.path.join(self.avail, m + '.ini'), 'w') as f:
                f.write(f'extension={m}.so\n')
        for sapi in ('fpm', 'cli'):
            d = os.path.join(self.etc, '8.5', sapi, 'conf.d')
            os.makedirs(d)
            for n in ('20-imagick.ini', '20-ffi.ini', '20-gd.ini', '10-mysqlnd.ini', '00-vortexpanel-php2shell.ini'):
                os.symlink(os.path.join(self.avail, n.split('-', 1)[1]), os.path.join(d, n))

    def _links(self, sapi):
        return sorted(os.listdir(os.path.join(self.etc, '8.5', sapi, 'conf.d')))

    def test_switched_off_extensions_come_back(self):
        before = softs._php_conf_links('8.5', etc=self.etc)
        self.assertEqual(before['fpm']['20-imagick.ini'], 'imagick')
        for sapi in ('fpm', 'cli'):                  # what apt-get remove (phpdismod) did on leo
            for n in ('20-imagick.ini', '20-ffi.ini', '10-mysqlnd.ini'):
                os.unlink(os.path.join(self.etc, '8.5', sapi, 'conf.d', n))
        log = []
        back = softs._php_conf_restore('8.5', before, self.prefix, log.append, etc=self.etc)
        self.assertEqual(back, ['ffi', 'imagick'])
        for sapi in ('fpm', 'cli'):
            # mysqlnd is built into the build: no link, PHP would warn about a missing mysqlnd.so
            self.assertEqual(self._links(sapi), ['00-vortexpanel-php2shell.ini', '20-ffi.ini', '20-gd.ini', '20-imagick.ini'])
        self.assertIn('ffi, imagick', log[0])
        # nothing to do the second time
        self.assertEqual(softs._php_conf_restore('8.5', before, self.prefix, log.append, etc=self.etc), [])

    def test_link_under_another_priority_is_kept(self):
        before = softs._php_conf_links('8.5', etc=self.etc)
        d = os.path.join(self.etc, '8.5', 'fpm', 'conf.d')
        os.unlink(os.path.join(d, '20-imagick.ini'))
        os.symlink(os.path.join(self.avail, 'imagick.ini'), os.path.join(d, '30-imagick.ini'))
        softs._php_conf_restore('8.5', before, self.prefix, None, etc=self.etc)
        self.assertNotIn('20-imagick.ini', os.listdir(d))


class UpdateTakeoverTest(unittest.TestCase):
    def _run(self, **kw):
        with mock.patch.object(softs, 'installed', return_value={'8.5': {'version': '8.5.13', 'track': '8.5'}}), \
             mock.patch.object(softs, 'refresh', return_value={}), \
             mock.patch.object(softs, 'tracks', return_value={'8.5': {'version': '8.5.14'}}), \
             mock.patch.object(softs, 'install') as inst:
            softs.update('php', '8.5', None, **kw)
        return inst.call_args

    def test_automatic_update_never_removes_packages(self):
        self.assertFalse(self._run().kwargs['migrate'])

    def test_app_store_update_takes_over(self):
        self.assertTrue(self._run(migrate=True).kwargs['migrate'])

    def test_app_store_route_passes_takeover_and_auto_does_not(self):
        src = open(os.path.join(ROOT, 'panel', 'routes', 'modules.py')).read()
        self.assertIn("sv.update(mod_id, u['slot'], log, migrate=True)", src)
        auto = open(os.path.join(ROOT, 'panel', 'softs.py')).read()
        self.assertIn("                update(u['app'], u['slot'], log)\n", auto)


class InstallerTemplateTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        from panel.routes import modules as M
        cls.M = M

    def _sh(self, mid, key):
        m = next(x for x in self.M.MODULES if x['id'] == mid)
        return re.sub(r'\{(ver|dl_[a-z_]+)\}', 'X', m[key])

    def test_scripts_parse(self):
        for mid, key in (('roundcube', 'install_tpl'), ('adminer', 'install')):
            with tempfile.NamedTemporaryFile('w', suffix='.sh', delete=False) as f:
                f.write(self._sh(mid, key))
            r = subprocess.run(['bash', '-n', f.name], capture_output=True, text=True)
            self.assertEqual(r.returncode, 0, mid + ': ' + r.stderr)

    def test_roundcube_vx_branch_installs_no_php_packages(self):
        sh = self._sh('roundcube', 'install_tpl')
        vx = sh[sh.index('if [ -n "$PV" ]; then'):sh.index('elif echo "$OS_FAMILY"')]
        self.assertIn('VX_PHP_ON $PV', vx)
        self.assertNotRegex(vx, r'apt-get install[^\n]*php|dnf install[^\n]*php')
        self.assertIn('PHP_PREF="${PV:-8.4 8.3 8.5 8.2 8.1}"', sh)

    def test_adminer_vx_drivers_switched_on(self):
        sh = self._sh('adminer', 'install')
        self.assertIn('VX_PHP_ON "$PHPV" mysqli pdo_mysql pgsql pdo_pgsql pdo_sqlite', sh)
        i = sh.index('if [ -n "$PHPV" ] && VX_PHP "$PHPV"; then\n  :')
        self.assertNotIn('apt-get', sh[i:sh.index('elif', i)])

    def test_vx_php_on_links_the_builds_modules(self):
        """VX_PHP_ON in a fake root: links fpm+cli once, reports a module the build lacks."""
        root = tempfile.mkdtemp()
        sh = self.M._VX_PHP_SH.replace('/usr/local/vortex', root + '/vx').replace('/etc/php', root + '/etc')
        ext = os.path.join(root, 'vx', 'php', '8.5', 'lib', 'php', 'extensions', 'x')
        os.makedirs(ext)
        os.makedirs(os.path.join(root, 'vx', 'php', '8.5', 'sbin'))
        open(os.path.join(root, 'vx', 'php', '8.5', 'sbin', 'php-fpm'), 'w').close()
        os.chmod(os.path.join(root, 'vx', 'php', '8.5', 'sbin', 'php-fpm'), 0o755)
        open(os.path.join(ext, 'intl.so'), 'w').close()
        os.makedirs(os.path.join(root, 'etc', '8.5', 'mods-available'))
        open(os.path.join(root, 'etc', '8.5', 'mods-available', 'intl.ini'), 'w').close()
        bindir = os.path.join(root, 'bin')
        os.makedirs(bindir)
        with open(os.path.join(bindir, 'php8.5'), 'w') as f:       # built-in modules
            f.write('#!/bin/sh\necho mbstring\n')
        with open(os.path.join(bindir, 'systemctl'), 'w') as f:
            f.write('#!/bin/sh\nexit 0\n')
        for n in ('php8.5', 'systemctl'):
            os.chmod(os.path.join(bindir, n), 0o755)
        script = sh + '\nVX_PHP 8.5 && echo is-vx\nVX_PHP 8.3 || echo not-vx\nVX_PHP_ON 8.5 intl mbstring mongodb\nVX_PHP_ON 8.5 intl\n'
        r = subprocess.run(['bash', '-c', script], capture_output=True, text=True,
                           env=dict(os.environ, PATH=bindir + ':' + os.environ['PATH']))
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn('is-vx', r.stdout)
        self.assertIn('not-vx', r.stdout)
        self.assertEqual(r.stdout.count('Switched on in PHP 8.5'), 1)     # second call: nothing to do
        self.assertIn('has no mongodb extension', r.stdout)
        self.assertNotIn('has no mbstring', r.stdout)
        for sapi in ('fpm', 'cli'):
            self.assertEqual(os.listdir(os.path.join(root, 'etc', '8.5', sapi, 'conf.d')), ['20-intl.ini'])


class ChangelogSectionTest(unittest.TestCase):
    PAGE = ("<div class='news'><a href='#'>PHP 8.2.37, PHP 8.5.14, and PHP 8.6.1 Released!</a></div>"
            '<section class="version" id="8.6.1"><h3>Version 8.6.1</h3><ul><li>CVE-2026-000001 only in 8.6</li></ul></section>'
            '<section class="version" id="8.5.14"><h3>Version 8.5.14</h3><ul><li>Fixed CVE-2026-000002</li></ul></section>'
            '<section class="version" id="8.5.13"><h3>Version 8.5.13</h3><ul><li>CVE-2026-000003</li></ul></section>')

    def test_own_entry_not_the_news_line(self):
        t = ai_review._plain(ai_review.version_section(self.PAGE, '8.5.14'))
        self.assertIn('CVE-2026-000002', t)
        self.assertNotIn('000001', t)
        self.assertNotIn('000003', t)

    def test_last_and_first_entries(self):
        self.assertIn('000003', ai_review.version_section(self.PAGE, '8.5.13'))
        t = ai_review.version_section(self.PAGE, '8.6.1')
        self.assertIn('000001', t)
        self.assertNotIn('000002', t)

    def test_no_entry_keeps_old_behaviour(self):
        self.assertIsNone(ai_review.version_section('<p>Changes with nginx 1.31.11</p>', '1.31.11'))
        self.assertIsNone(ai_review.version_section(self.PAGE, '8.4.29'))

    def test_changelog_for_uses_the_entry(self):
        with mock.patch.object(ai_review.C, 'http_get', return_value=self.PAGE):
            t = ai_review.changelog_for({'changelog': 'https://www.php.net/ChangeLog-{major}.php'},
                                        {'app': 'php', 'version': '8.5.14', 'track': '8.5'})
        self.assertIn('000002', t)
        self.assertNotIn('000001', t)


if __name__ == '__main__':
    unittest.main()
