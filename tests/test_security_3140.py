"""3.14.0 security: what a site manager can reach. The permission check and the file manager
read the same path from the same place, everything not listed is refused, and the work is done
with the rights of the website's account."""
import os
import shutil
import stat
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

ROOT = os.path.join(os.path.dirname(__file__), '..')
sys.path.insert(0, ROOT)
from flask import Flask, g, request  # noqa: E402
from panel import users  # noqa: E402
from panel.routes import files as F  # noqa: E402
from panel.routes import websites_proxy as X  # noqa: E402
from panel.routes import wp_toolkit as W  # noqa: E402
from panel.utils import fsuser  # noqa: E402

UID = 54321
IS_ROOT = hasattr(os, 'geteuid') and os.geteuid() == 0


class Gate(unittest.TestCase):
    def setUp(self):
        self.d = os.path.realpath(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.d, True)
        self.site, self.other = self.d + '/w/a.com', self.d + '/w/b.com'
        for p in (self.site, self.other):
            os.makedirs(p)
            with open(p + '/f.txt', 'w') as f:
                f.write(p)
        m = mock.patch.object(users, 'site_roots', return_value=[self.site])
        m.start()
        self.addCleanup(m.stop)

    def ok(self, method, name, args=None, body=None):
        return users.is_allowed('site', ['a.com'], method, '/api/files/' + name, args or {}, body)[0]

    def test_every_route_checks_its_own_path(self):
        good, bad = self.site + '/f.txt', self.other + '/f.txt'
        for name, (method, where, keys) in users.FILE_RULES.items():
            full = {k: [good] if v == 'list' else good for k, v in keys.items()}

            def go(vals, extra=None):
                src = dict(vals, **(extra or {}))
                return self.ok(method, name, *((src, None) if where == 'args' else ({}, src)))
            self.assertTrue(go(full), name)
            for k, v in keys.items():
                def put(x):
                    return dict(full, **{k: [x] if v == 'list' else x})
                for x in (bad, bad[1:], good + '/../../b.com/f.txt', '../..' + bad, 7, None, ['x'], {'a': good}, '\0' + good):
                    if v.endswith('?') and x is None:
                        continue
                    # a second, harmless path never makes up for the real one
                    self.assertFalse(go(put(x), {'x': good, 'dir': good}), (name, k, x))
                if not v.endswith('?'):
                    self.assertFalse(go({q: w for q, w in full.items() if q != k}, {'x': good}), (name, k, 'missing'))
            # the right path in the wrong place
            self.assertFalse(self.ok(method, name, *(({}, full) if where == 'args' else (full, {}))), name)
            for b in ([good], good, None, 5):
                if where == 'body':
                    self.assertFalse(self.ok(method, name, full, b))

    def test_relative_path_inside_is_the_same_file(self):
        self.assertTrue(self.ok('GET', 'read', {'path': self.site[1:] + '/f.txt'}))

    def test_links(self):
        os.symlink(self.other, self.site + '/out')
        self.assertFalse(self.ok('GET', 'list', {'path': self.site + '/out'}))
        self.assertFalse(self.ok('GET', 'read', {'path': self.site + '/out/f.txt'}))
        self.assertFalse(self.ok('POST', 'delete', {}, {'path': self.site + '/out/f.txt'}))
        self.assertTrue(self.ok('POST', 'delete', {}, {'path': self.site + '/out'}))     # the link itself

    def test_the_rest_is_refused(self):
        p = {'path': self.site, 'dest': self.site}
        for m, n in (('POST', 'remote-download'), ('GET', 'remote-download/dl_0'), ('DELETE', 'recycle/all'),
                     ('PUT', 'recycle/settings'), ('POST', 'read'), ('GET', 'write'), ('POST', 'new'), ('POST', '')):
            self.assertFalse(self.ok(m, n, p, p), (m, n))
        for n in ('delete', 'rename', 'move'):
            self.assertFalse(self.ok('POST', n, {}, {'path': self.site, 'src': self.site, 'dst': self.site + '/x'}), n)
        self.assertFalse(users.is_allowed('site', ['a.com'], 'PUT', '/api/websites/a.com/env', {}, None)[0])

    def test_every_file_route_is_decided(self):
        """A new route in files.py is refused until it is in the table."""
        app = Flask('t')
        app.register_blueprint(F.files_bp)
        names = {r.rule[len('/api/files/'):] for r in app.url_map.iter_rules() if r.rule.startswith('/api/files/')}
        self.assertEqual(names - set(users.FILE_RULES), {
            'remote-download', 'remote-download/<jid>', 'recycle', 'recycle/settings', 'recycle/restore', 'recycle/<rid>', 'owners'})


class Rules(unittest.TestCase):
    def test_usual_rules_are_fine(self):
        for name, text in X._REWRITE_TEMPLATES.items():
            self.assertEqual(X.rewrite_error(text), '', name)
        for text in ('', '# note\nrewrite ^/a/(\\d{2})$ /b?x=$1 last;' .replace('{2}', '+'),
                     'rewrite "^/a/(\\d{2})$" /b?x=$1 last;', 'location ~* "\\.(png|jpg)$" { expires 30d; add_header Cache-Control "public; x"; }',
                     'if ($host = a.com) { return 301 https://www.a.com$request_uri; }',
                     'location /x { location /x/y { try_files $uri =404; } }', 'set $a "${host}x";'):
            self.assertEqual(X.rewrite_error(text), '', text)

    def test_everything_else_is_not(self):
        for text in ('access_log /x;', 'include /x;', 'root /;', 'location / { alias /; }', 'proxy_pass http://127.0.0.1;',
                     '} server { listen 1;', 'location / {', 'rewrite a b', 'return 200 "x;', "return 200 'a'include x;",
                     '"include" x;', 'try_files /../../x =404;', '#VP_REWRITE_END\n', 'location / { } }', '{ }', ';',
                     'fastcgi_pass unix:/x;', 'location /\\${ include x; }', 'return 200 a\\'):
            self.assertNotEqual(X.rewrite_error(text), '', text)


@unittest.skipUnless(IS_ROOT, 'needs root')
class Rights(unittest.TestCase):
    """The real handlers, as a site manager, on real files."""
    def setUp(self):
        self.d = os.path.realpath(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.d, True)
        os.chmod(self.d, 0o755)
        self.site, self.other = self.d + '/w/a.com', self.d + '/w/b.com'
        os.makedirs(self.site)
        os.makedirs(self.other, mode=0o700)
        os.chown(self.site, UID, UID)
        self.secret = self.other + '/s'
        self.put(self.secret, 'secret', 0, 0o600)
        self.roots = [self.site]
        data = self.d + '/data'
        for p in (mock.patch.object(F, 'site_roots', lambda s: self.roots), mock.patch.object(users, 'site_roots', lambda s: self.roots),
                  mock.patch.object(F, 'RECYCLE_DIR', data + '/recycle'), mock.patch.object(F, 'HISTORY_DIR', data + '/hist'),
                  mock.patch.object(F, '_SETTINGS', data + '/set.json'), mock.patch.object(F, '_recycle_dirs', lambda: [data + '/recycle'])):
            p.start()
            self.addCleanup(p.stop)
        os.makedirs(data + '/recycle', mode=0o700)
        app = Flask('t')
        app.secret_key = 'x'
        app.register_blueprint(F.files_bp)
        self.role = 'site'

        @app.before_request
        def who():
            g.vp_user = {'role': self.role, 'sites': ['a.com']}
        self.c = app.test_client()

    def put(self, p, text, uid=UID, mode=0o644):
        with open(p, 'w') as f:
            f.write(text)
        os.chown(p, uid, uid)
        os.chmod(p, mode)
        return p

    def post(self, name, **kw):
        r = self.c.post('/api/files/' + name, json=kw)
        self.assertEqual((os.geteuid(), fsuser.current()), (0, None))
        return r.get_json()

    def get(self, name, **kw):
        return self.c.get('/api/files/' + name, query_string=kw).get_json()

    def test_normal_work(self):
        f = self.site + '/a/x.txt'
        self.assertTrue(self.post('mkdir', path=self.site + '/a')['ok'])
        self.assertTrue(self.post('write', path=f, content='one')['ok'])
        self.assertTrue(self.post('write', path=f, content='two')['ok'])
        st = os.stat(f)
        self.assertEqual((st.st_uid, stat.S_IMODE(st.st_mode)), (UID, 0o644))
        self.assertEqual(self.get('read', path=f)['content'], 'two')
        v = self.get('history', path=f)['versions']
        self.assertEqual(self.get('history', path=f, version=v[0]['version'])['content'], 'one')
        self.assertTrue(self.post('history/restore', path=f, version=v[0]['version'])['ok'])
        self.assertEqual(open(f).read(), 'one')
        self.assertTrue(self.post('chmod', path=f, mode='600')['ok'])
        self.assertTrue(self.post('copy', src=self.site + '/a', dst=self.site + '/b')['ok'])
        self.assertTrue(self.post('rename', src=self.site + '/b', dst=self.site + '/c')['ok'])
        self.assertEqual(os.stat(self.site + '/c/x.txt').st_uid, UID)
        self.assertEqual(len(self.get('search', path=self.site, q='x.txt')['results']), 2)
        self.assertEqual(len(self.get('search', path=self.site, q='one', content='true')['results']), 2)
        self.assertTrue(self.get('size', path=self.site)['size'])
        self.assertEqual(self.get('properties', path=f)['props']['owner'], str(UID))
        for fmt, ext in (('zip', 'zip'), ('tar', 'tar.gz')):
            out = f'{self.site}/o.{ext}'
            self.assertTrue(self.post('compress', paths=[self.site + '/a'], output=out, format=fmt)['ok'])
            r = self.post('extract', path=out, dest=self.site + '/x' + fmt)
            self.assertTrue(r['ok'], r)
            self.assertEqual(os.stat(f'{self.site}/x{fmt}/a/x.txt').st_uid, UID)
        import io
        r = self.c.post('/api/files/upload', data={'path': self.site, 'file': (io.BytesIO(b'z' * 700000), 'up.bin')})
        self.assertTrue(r.get_json()['ok'])
        self.assertEqual(os.stat(self.site + '/up.bin').st_uid, UID)

    def test_recycle_bin(self):
        f = self.put(self.site + '/x', 'x')
        rid = self.post('delete', path=f)['recycled']
        self.assertFalse(os.path.exists(f))
        self.assertEqual([e['id'] for e in self.get('recycle')['items']], [rid])
        self.roots = [self.other]
        self.assertEqual(self.get('recycle')['items'], [])
        self.assertFalse(self.post('recycle/restore', id=rid)['ok'])
        self.assertFalse(self.c.delete('/api/files/recycle/' + rid).get_json()['ok'])
        self.assertFalse(self.c.delete('/api/files/recycle/all').get_json()['ok'])
        self.roots = [self.site]
        self.assertTrue(self.post('recycle/restore', id=rid)['ok'])
        self.assertEqual((open(f).read(), os.stat(f).st_uid), ('x', UID))
        os.symlink(self.other, self.site + '/l')
        self.assertTrue(self.post('delete', path=self.site + '/l')['ok'])       # the link, not its target
        self.assertTrue(os.path.exists(self.secret))

    def test_files_of_root_become_the_sites(self):
        os.makedirs(self.site + '/old/deep', mode=0o700)
        f = self.put(self.site + '/old/deep/f', 'x', 0, 0o600)
        self.assertTrue(self.post('write', path=f, content='y')['ok'])
        self.assertEqual(os.stat(f).st_uid, UID)
        link = self.site + '/hard'
        os.link(self.secret, link)
        self.assertFalse(self.get('read', path=link)['ok'])
        self.assertEqual(os.stat(self.secret).st_uid, 0)

    def test_rights(self):
        f = self.put(self.site + '/f', 'x')
        self.assertFalse(self.post('chmod', path=f, mode='4755')['ok'])
        self.assertFalse(self.post('chown', path=f, owner='root', group='root')['ok'])
        self.assertTrue(self.post('chown', path=f, owner=str(UID), group=str(UID))['ok'])
        self.role = 'admin'
        self.assertTrue(self.post('chmod', path=f, mode='4755')['ok'])
        self.assertTrue(self.post('chown', path=f, owner='root', group='root')['ok'])
        self.assertEqual(os.stat(f).st_uid, 0)

    def test_the_handler_refuses_without_the_gate(self):
        for r in (self.get('read', path=self.secret), self.get('read', path=self.secret[1:], x=self.site), self.get('list', x=self.site),
                  self.post('write', path=self.secret, content=''), self.post('delete', path=self.other)):
            self.assertFalse(r['ok'])
        self.assertEqual(open(self.secret).read(), 'secret')

    def test_the_kernel_refuses(self):
        """Even when a check is passed, the account's rights are the limit."""
        acct = fsuser.account(UID)
        with fsuser.run_as(acct):
            self.assertRaises(PermissionError, open, self.secret)
            r = subprocess.run(['id', '-u'], **fsuser.sub(capture_output=True, text=True))
            self.assertEqual(r.stdout.strip(), str(UID))
            r = subprocess.run(['cat', self.secret], **fsuser.sub(capture_output=True, text=True))
            self.assertNotEqual(r.returncode, 0)
            with fsuser.as_root():
                self.assertEqual(open(self.secret).read(), 'secret')
            self.assertRaises(PermissionError, open, self.secret)
        self.assertEqual(open(self.secret).read(), 'secret')
        self.assertRaises(PermissionError, fsuser.account, 0)

    def test_wordpress_tools(self):
        self.put(self.site + '/wp-config.php', "define( 'WP_DEBUG', true );")
        W._site_file(self.site, 'wp-config.php', lambda c: c.replace('true', 'false'))
        self.assertIn('false', open(self.site + '/wp-config.php').read())
        os.symlink(self.secret, self.site + '/.maintenance')
        self.assertRaises(PermissionError, W._site_file, self.site, '.maintenance', None, 'x')
        self.assertEqual(open(self.secret).read(), 'secret')
        self.assertNotIn('allow-root', W._wpx(self.site))
        self.assertIn('runuser -u', W._wpx(self.site))


class WordPressPaths(unittest.TestCase):
    def test_both_places_are_checked(self):
        app = Flask('t')
        with mock.patch.object(W, '_default_wp_path', return_value='/www/wwwroot/a.com'):
            for q, b, code in (('/www/wwwroot/b.com', None, 403), (None, '/www/wwwroot/b.com', 403), ('www/x', None, 403),
                               ('/www/wwwroot/b.com', '/www/wwwroot/a.com', 403), ('/www/wwwroot/b.com', '', 403), (None, None, None)):
                kw = {'json': {'path': b}} if b is not None else {}
                with app.test_request_context('/', query_string={'path': q} if q else {}, **kw):
                    g.vp_user = {'role': 'site', 'sites': ['a.com']}
                    request.view_args = {'domain': 'a.com'}
                    r = W._wp_guard()
                    self.assertEqual(r[1] if r else None, code, (q, b))


if __name__ == '__main__':
    unittest.main()
