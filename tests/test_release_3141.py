"""3.14.1: the database address of PHP, whose files may be handed over, certificate limits,
update notes without a release page."""
import io
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import unittest
import urllib.error
from unittest import mock

ROOT = os.path.join(os.path.dirname(__file__), '..')
sys.path.insert(0, ROOT)
from flask import Flask, g  # noqa: E402
from panel import phpsock, updater, users  # noqa: E402
from panel.routes import acme, files as F, wp_toolkit as W  # noqa: E402
from panel.utils import fsuser  # noqa: E402

IS_ROOT = hasattr(os, 'geteuid') and os.geteuid() == 0


class PhpSocket(unittest.TestCase):
    def setUp(self):
        self.d = tempfile.mkdtemp()
        self.addCleanup(shutil.rmtree, self.d, True)
        self.sock = self.d + '/my.sock'
        s = socket.socket(socket.AF_UNIX)
        s.bind(self.sock)
        self.addCleanup(s.close)
        for x in ('cli', 'fpm'):
            os.makedirs(f'{self.d}/{x}/conf.d')
            open(f'{self.d}/{x}/php.ini', 'w').write('mysqli.default_socket =\n;pdo_mysql.default_socket=/x\n')
            open(f'{self.d}/{x}/php', 'w').close()
        self.lay = {'ver': '8.3', 'flavor': 'vortex', 'fpm_bin': self.d + '/fpm/php', 'bin': self.d + '/cli/php'}
        self.reloads = []
        from panel.routes import php
        for p in (mock.patch.object(phpsock, 'SOCKETS', (self.d + '/none', self.sock)),
                  mock.patch.object(phpsock, '_scan_dir', lambda b, k: os.path.dirname(b) + '/conf.d'),
                  mock.patch.object(phpsock, '_ini_files', lambda b: [os.path.dirname(b) + '/php.ini']),
                  mock.patch.object(phpsock, '_run', lambda *a: (0, '')),
                  mock.patch.object(php, 'installed_php_layouts', lambda: [self.lay]),
                  mock.patch.object(php, 'php_fpm_test', lambda lay: (True, '')),
                  mock.patch.object(php, 'php_reload', lambda lay: (self.reloads.append(1), (True, ''))[1])):
            p.start()
            self.addCleanup(p.stop)

    def ini(self, x):
        p = f'{self.d}/{x}/conf.d/{phpsock.DROPIN}'
        return open(p).read() if os.path.exists(p) else None

    def test_written_once(self):
        self.assertEqual(len(phpsock.apply(lambda m: None)), 2)
        for x in ('cli', 'fpm'):
            for k in phpsock.KEYS:
                self.assertIn(f'{k} = {self.sock}\n', self.ini(x))
        self.assertEqual(phpsock.apply(lambda m: None), [])
        self.assertEqual(len(self.reloads), 1)

    def test_the_administrators_value_wins(self):
        phpsock.apply(lambda m: None)
        for x in ('cli', 'fpm'):
            open(f'{self.d}/{x}/php.ini', 'a').write('mysqli.default_socket = /my/own.sock\n')
        self.assertEqual(len(phpsock.apply(lambda m: None)), 2)
        self.assertNotIn('mysqli.default_socket = ', self.ini('fpm'))
        self.assertIn('pdo_mysql.default_socket = ', self.ini('fpm'))
        open(f'{self.d}/fpm/conf.d/90-own.ini', 'w').write('pdo_mysql.default_socket="/my/own.sock"\n')
        phpsock.apply(lambda m: None)
        self.assertIsNone(self.ini('fpm'))

    def test_other_php_and_no_database(self):
        self.lay['flavor'] = 'debian'
        self.assertEqual(phpsock.apply(lambda m: None), [])
        self.lay['flavor'] = 'vortex'
        with mock.patch.object(phpsock, 'SOCKETS', (self.d + '/none', self.d + '/cli/php')):
            self.assertEqual(phpsock.apply(lambda m: None), [])
        self.assertIsNone(self.ini('cli'))


class WhoseFiles(unittest.TestCase):
    def test_website_folders(self):
        for p in ('/www/wwwroot/a.com', '/www/wwwroot/a.com/public', '/var/www/html', '/home/bob/public_html', '/srv/site', '/opt/site'):
            self.assertTrue(fsuser.is_website_folder(p), p)
        for p in ('', None, '.', 'www/x', '/', '/www', '/www/wwwroot', '/www/wwwroot/', '/var', '/var/www', '/home', '/opt', '/etc',
                  '/etc/nginx', '/usr/share/x', '/root/x', '/opt/vortexpanel', '/opt/vortexpanel/data', '/var/lib/mysql', '/var/log/x',
                  '/www/wwwroot/../../etc', '/tmp'):
            self.assertFalse(fsuser.is_website_folder(p), p)

    def test_no_folder_is_an_error(self):
        with mock.patch.object(fsuser, 'adopt') as adopt:
            for p in ('', '/opt/vortexpanel', '/etc/nginx', '/www/wwwroot'):
                self.assertRaises(PermissionError, W._wpx, p)
            adopt.assert_not_called()

    def test_login_without_a_wordpress(self):
        app = Flask('t')
        app.register_blueprint(W.wp_bp)
        with mock.patch.object(W, 'req', return_value=True), mock.patch.object(fsuser, 'adopt') as adopt, \
                mock.patch.object(W, '_wp_installed', return_value=True):
            @app.before_request
            def who():
                g.vp_user = {'role': 'admin'}
            r = app.test_client().get('/api/wp/no-such-site.example/login')
            self.assertEqual((r.status_code, r.get_json()['ok']), (404, False))
            r = app.test_client().get('/api/wp/x.example/plugins?path=/opt/vortexpanel')
            self.assertEqual((r.status_code, r.get_json()['ok']), (400, False))
            adopt.assert_not_called()

    @unittest.skipUnless(IS_ROOT, 'needs root')
    def test_the_panel_gets_its_files_back(self):
        d = tempfile.mkdtemp()
        self.addCleanup(shutil.rmtree, d, True)
        os.makedirs(d + '/data')
        for f in ('app.py', 'data/k', 'data/other'):
            open(f'{d}/{f}', 'w').close()
        with mock.patch.object(fsuser, 'PANEL_DIR', d):
            os.chown(d + '/data/other', 777, 777)
            self.assertEqual(fsuser.repair_panel(), 0)
            for f in ('', '/app.py', '/data', '/data/k'):
                os.chown(d + f, 54321, 54321)
            self.assertGreaterEqual(fsuser.repair_panel(), 4)
        self.assertEqual({os.stat(d + f).st_uid for f in ('', '/app.py', '/data', '/data/k')}, {0})
        self.assertEqual(os.stat(d + '/data/other').st_uid, 777)

    @unittest.skipUnless(IS_ROOT, 'needs root')
    def test_an_administrators_new_file_belongs_to_the_website(self):
        os.makedirs('/www/wwwroot', exist_ok=True)
        d = tempfile.mkdtemp(dir='/www/wwwroot')
        self.addCleanup(shutil.rmtree, d, True)
        os.chown(d, 54321, 54321)
        app = Flask('t')
        app.register_blueprint(F.files_bp)

        @app.before_request
        def who():
            g.vp_user = {'role': 'admin'}
        c, old = app.test_client(), os.umask(0o077)
        try:
            with mock.patch.object(F, 'req', return_value=True):
                self.assertTrue(c.post('/api/files/mkdir', json={'path': d + '/a/b'}).get_json()['ok'])
                self.assertTrue(c.post('/api/files/write', json={'path': d + '/a/b/f', 'content': 'x'}).get_json()['ok'])
                self.assertTrue(c.post('/api/files/write', json={'path': '/tmp/vp-t-own', 'content': 'x'}).get_json()['ok'])
        finally:
            os.umask(old)
        self.addCleanup(os.unlink, '/tmp/vp-t-own')
        for p, m in (('/a', 0o755), ('/a/b', 0o755), ('/a/b/f', 0o644)):
            st = os.stat(d + p)
            self.assertEqual((st.st_uid, st.st_mode & 0o777), (54321, m), p)
        st = os.stat('/tmp/vp-t-own')
        self.assertEqual((st.st_uid, st.st_mode & 0o777), (0, 0o600))
        r = subprocess.run('umask', shell=True, **fsuser.sub(public=True, capture_output=True, text=True))
        self.assertEqual(r.stdout.strip()[-3:], '022')


class Certificates(unittest.TestCase):
    def test_site_managers(self):
        def ok(m, p):
            return users.is_allowed('site', ['a.com'], m, p, {}, {})[0]
        self.assertFalse(ok('POST', '/api/websites/a.com/ssl/business/orders'))
        self.assertFalse(ok('POST', '/api/websites/a.com/ssl/business/import'))
        self.assertTrue(ok('GET', '/api/websites/a.com/ssl/business/orders'))
        self.assertTrue(ok('POST', '/api/websites/a.com/ssl/acme-http'))
        self.assertTrue(ok('GET', '/api/ssl/acme/job/acme-0123456789ab'))
        self.assertFalse(ok('POST', '/api/ssl/acme/providers/cloudflare'))

    def test_zerossl_account_is_kept_for_administrators_only(self):
        from panel import ssl_accounts as A
        app = Flask('t')
        for role, n in (('site', 0), ('admin', 1)):
            with app.test_request_context('/'), mock.patch.object(A, 'get', return_value={}), mock.patch.object(A, 'save') as save:
                g.vp_user = {'role': role, 'sites': ['a.com']}
                self.assertEqual(acme._ca_choice({'ca': 'zerossl', 'eab_kid': 'kid', 'eab_hmac': 'hmac'}, '')[2], '')
                self.assertEqual(save.call_count, n)


class UpdateNotes(unittest.TestCase):
    def test_from_the_version_when_there_is_no_release_page(self):
        def get(req, timeout=0):
            if 'api.github.com' in req.full_url:
                raise urllib.error.HTTPError(req.full_url, 404, 'x', {}, None)
            self.assertTrue(req.full_url.endswith('/v9.9.9/RELEASE_NOTES_v9.9.9.md'))
            return io.BytesIO(b'# Notes')
        with mock.patch('urllib.request.urlopen', get):
            self.assertEqual(updater.release_notes('v9.9.9')['body'], '# Notes')
        with mock.patch('urllib.request.urlopen', side_effect=OSError):
            self.assertEqual(updater.release_notes('v9.9.9')['body'], '')


if __name__ == '__main__':
    unittest.main()
