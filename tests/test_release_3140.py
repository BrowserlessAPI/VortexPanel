"""3.14.0: Install from GitHub (panel/github_detect.py, panel/routes/github_install.py), nginx.conf
include with the WAF on, the one-click installer's Composer, PHP takeover of Composer packages."""
import copy
import os
import re
import sys
import tempfile
import unittest
from unittest import mock

ROOT = os.path.join(os.path.dirname(__file__), '..')
sys.path.insert(0, ROOT)
from panel import github_detect as D  # noqa: E402
from panel import softs, users  # noqa: E402
from panel.routes import github_install as G  # noqa: E402
from panel.routes import websites_core as C  # noqa: E402


def tree(files):
    d = os.path.realpath(tempfile.mkdtemp())
    for f, t in files.items():
        os.makedirs(os.path.dirname(os.path.join(d, f)), exist_ok=True)
        with open(os.path.join(d, f), 'w') as fh:
            fh.write(t)
    return d


class DetectTest(unittest.TestCase):
    def plan(self, files):
        return D.detect(tree(files))['plan']

    def test_kinds(self):
        for files, kind, fw in (
            ({'composer.json': '{"require":{"flarum/core":"^2.0","php":"^8.3"}}', 'public/index.php': '<?php'}, 'php', 'Flarum'),
            ({'composer.json': '{"require":{"laravel/framework":"^12"}}', 'public/index.php': '', 'package.json': '{"scripts":{"build":"vite build"}}'}, 'php', 'Laravel'),
            ({'wp-settings.php': '', 'wp-load.php': '', 'index.php': ''}, 'php', 'WordPress'),
            ({'package.json': '{"dependencies":{"next":"15"},"scripts":{"build":"next build"}}'}, 'node', 'Next.js'),
            ({'package.json': '{"dependencies":{"express":"5"},"scripts":{"start":"node a.js"}}'}, 'node', 'Express'),
            ({'package.json': '{"devDependencies":{"vite":"7"},"scripts":{"build":"vite build"}}', 'index.html': ''}, 'static', 'Vite'),
            ({'requirements.txt': 'flask', 'app.py': 'import flask\napp = flask.Flask(__name__)\n'}, 'python', 'Flask'),
            ({'requirements.txt': 'fastapi', 'main.py': 'app = FastAPI()\n'}, 'python', 'FastAPI'),
            ({'requirements.txt': 'django', 'manage.py': "os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'site1.settings')", 'site1/wsgi.py': ''}, 'python', 'Django'),
            ({'go.mod': 'module x\ngo 1.23\n', 'main.go': 'package main\nfunc main() {}\n'}, 'go', 'Go'),
            ({'docker-compose.yml': 'services: {}'}, 'docker', 'Docker Compose'),
            ({'Dockerfile': 'FROM x\nEXPOSE 3000\n'}, 'docker', 'Dockerfile'),
            ({'index.html': ''}, 'static', 'HTML')):
            p = self.plan(files)
            self.assertEqual((p['type'], p['framework']), (kind, fw))

    def test_nothing_and_subfolders(self):
        d = tree({'README.md': 'x', 'blog/index.html': ''})
        self.assertIsNone(D.detect(d)['plan'])
        self.assertEqual(D.subprojects(d), [{'dir': 'blog', 'framework': 'HTML'}])

    def test_links_are_never_followed(self):
        secret = tree({'secret': 'TOP', 'composer.json': '{"require":{"laravel/framework":"1"}}'})
        d = tree({'a.txt': 'x'})
        os.symlink(secret + '/secret', d + '/.env.example')
        os.symlink(secret, d + '/sub')
        self.assertEqual(D.read(d, '.env.example'), '')
        self.assertEqual(D.read(d, 'sub/secret'), '')
        self.assertEqual(D.read(d, '../' + os.path.basename(secret) + '/secret'), '')
        self.assertFalse(D.is_dir(d, 'sub'))


class ComposeTest(unittest.TestCase):
    def setUp(self):
        self.base = tree({'data/x': '', 'Dockerfile': ''})
        self.ok = {'services': {'web': {'image': 'nginx', 'ports': [{'target': 80, 'published': '8080', 'protocol': 'tcp'}],
                                        'volumes': [{'type': 'bind', 'source': self.base + '/data', 'target': '/d'}, {'type': 'volume', 'source': 'v', 'target': '/v'}]},
                                'db': {'image': 'postgres:17', 'ports': [{'target': 5432, 'published': '5432', 'protocol': 'tcp'}]}},
                   'volumes': {'v': {'name': 'x_v'}}, 'networks': {'default': {'name': 'x_default'}}}

    def bad(self, **svc):
        c = copy.deepcopy(self.ok)
        c['services']['web'].update(svc)
        return D.compose_check(c, self.base)

    def test_ordinary_project_is_accepted(self):
        self.assertEqual(D.compose_check(self.ok, self.base), [])

    def test_hold_on_the_server_is_refused(self):
        os.symlink('/etc', self.base + '/link')
        vol = lambda s: [{'type': 'bind', 'source': s, 'target': '/x'}]
        for svc in ({'privileged': True}, {'network_mode': 'host'}, {'pid': 'host'}, {'ipc': 'host'}, {'cap_add': ['SYS_ADMIN']}, {'cap_add': ['CAP_NET_ADMIN']},
                    {'devices': ['/dev/sda']}, {'security_opt': ['seccomp:unconfined']}, {'userns_mode': 'host'}, {'cgroup_parent': '/x'}, {'volumes_from': ['container:a']},
                    {'provider': {'type': 'x'}}, {'use_api_socket': True}, {'post_start': [{'command': 'x', 'privileged': True}]}, {'network_mode': 'container:other'},
                    {'volumes': vol('/var/run/docker.sock')}, {'volumes': vol('/')}, {'volumes': vol(self.base + '/../x')}, {'volumes': vol(self.base + '/link')},
                    {'volumes': vol(self.base) + vol(self.base + '/data')},
                    {'build': {'context': '/etc'}}, {'build': {'context': self.base, 'dockerfile': '/etc/passwd'}}, {'build': {'context': self.base, 'privileged': True}},
                    {'build': {'context': self.base, 'network': 'host'}}, {'sysctls': {'kernel.core_pattern': '|x'}}, {'something_new': 'x'}):
            self.assertTrue(self.bad(**svc), svc)

    def test_top_level(self):
        for extra in ({'volumes': {'v': {'driver_opts': {'type': 'none', 'o': 'bind', 'device': '/etc'}}}}, {'volumes': {'v': {'external': True}}},
                      {'secrets': {'s': {'file': '/etc/shadow'}}}, {'configs': {'s': {'file': '/etc/shadow'}}}, {'networks': {'n': {'driver': 'host'}}}, {'include': ['x']}):
            self.assertTrue(D.compose_check(dict(self.ok, **extra), self.base), extra)

    def test_only_the_website_port_is_opened(self):
        self.assertEqual(D.compose_web(self.ok)[0], {'service': 'web', 'port': 80})
        f = D.compose_final(self.ok, 'vpgh-x', 'web', 80, 21000)
        self.assertEqual([(p['host_ip'], p['published']) for p in f['services']['web']['ports']], [('127.0.0.1', '21000')])
        self.assertNotIn('ports', f['services']['db'])
        self.assertNotIn('name', f['volumes']['v'])


class InstallTest(unittest.TestCase):
    def test_addresses(self):
        self.assertEqual(G.parse_url('https://github.com/flarum/flarum'), ('https://github.com/flarum/flarum', '', ''))
        self.assertEqual(G.parse_url('flarum/flarum')[0], 'https://github.com/flarum/flarum')
        self.assertEqual(G.parse_url('https://github.com/a/b/tree/main/x/y?tab=1#z'), ('https://github.com/a/b', 'main', 'x/y'))
        self.assertEqual(G.parse_url('github.com/a/b/issues/4')[0], 'https://github.com/a/b')
        self.assertEqual(G._ssh_url('https://github.com/a/b.git'), 'git@github.com:a/b.git')
        for u in ('', 'file:///etc', '--upload-pack=x', 'https://x/$(id)', 'ext::sh -c id', 'https://github.com/a/../b;id'):
            with self.assertRaises(ValueError, msg=u):
                G.parse_url(u)

    def test_settings(self):
        ex = [{'key': k, 'value': v} for k, v in (('DB_HOST', 'localhost'), ('DB_PASSWORD', ''), ('APP_URL', 'http://x'), ('JWT_SECRET', 'changeme'), ('MAIL_PASSWORD', ''), ('OWN', '1'))]
        rows = [dict(r) for r in ex]
        rows[5]['value'] = 'mine'
        a = {'type': 'node', 'setup': '', 'db': {'kind': 'mysql', 'name': 'n', 'user': 'u', 'pass': 'p', 'host': '127.0.0.1', 'port': 3306}}
        out, made = G.fill_env(rows, ex, a, 'https://s.example')
        v = {r['key']: r['value'] for r in out}
        self.assertEqual((v['DB_HOST'], v['DB_PASSWORD'], v['APP_URL'], v['MAIL_PASSWORD'], v['OWN'], made), ('127.0.0.1', 'p', 'https://s.example', '', 'mine', 1))
        self.assertGreater(len(v['JWT_SECRET']), 30)

    def test_setting_names_and_values(self):
        for r in ({'key': 'A B', 'value': ''}, {'key': 'A', 'value': 'x\ny'}, {'key': '$(id)', 'value': ''}):
            with self.assertRaises(ValueError):
                G._clean_env([r])
        self.assertEqual(G._clean_env([{'key': 'LD_PRELOAD', 'value': '/x'}]), [])
        self.assertEqual(G._envq('a"b\\c$d'), '"a\\"b\\\\c\\$d"')

    def test_only_administrators(self):
        for role in ('site', 'viewer', 'provisioning'):
            for m, p in (('POST', '/api/github/check'), ('POST', '/api/github/install'), ('GET', '/api/github/apps'), ('DELETE', '/api/github/apps/x')):
                self.assertFalse(users.is_allowed(role, ['x'], m, p)[0], (role, p))

    def test_private_ids_only(self):
        for bad in ('../x', 'a/b', '', '_drafts'):
            self.assertIsNone(G.load_app(bad))
            self.assertIsNone(G._draft_dir(bad))


class FixesTest(unittest.TestCase):
    def test_sites_included_with_the_waf_on(self):
        src = open(os.path.join(ROOT, 'panel', 'routes', 'websites_core.py')).read()
        pat = re.search(r"re\.search\(r'([^']+)', nc, re\.M\)", src).group(1)
        waf = 'load_module /usr/local/vortex/nginx/current/modules/ngx_http_modsecurity_module.so;\nhttp {\n    include /etc/nginx/conf.d/*.conf;\n}\n'
        self.assertIsNone(re.search(pat, waf, re.M))
        self.assertIsNotNone(re.search(pat, waf.replace('conf.d/*.conf;', 'conf.d/*.conf;\n    include /etc/nginx/vortex/*.conf;'), re.M))
        self.assertTrue(C.is_valid_domain('a.example.com'))

    def test_composer_never_from_the_operating_system(self):
        src = open(os.path.join(ROOT, 'panel', 'routes', 'websites_deploy.py')).read()
        self.assertNotIn("'install', '-y', 'composer'", src)
        self.assertIn('sha384', src)

    def test_php_takeover_helpers(self):
        for p in ('composer', 'jsonlint', 'php-cli', 'php-symfony-console'):
            self.assertTrue(softs._PHP_HELPER_RE.fullmatch(p))
        for p in ('phpmyadmin', 'nextcloud', 'icingaweb2', 'php8.4-cli', 'libapache2-mod-php8.5'):
            self.assertFalse(softs._PHP_HELPER_RE.fullmatch(p), p)

    def test_installer_does_not_shadow_app(self):
        self.assertNotIn('github_install import *', open(os.path.join(ROOT, 'app.py')).read())


if __name__ == '__main__':
    unittest.main()
