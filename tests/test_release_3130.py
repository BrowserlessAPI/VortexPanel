"""3.13.0: Let's Encrypt with the VortexPanel Nginx (panel/vortex_nginx.py), reverse proxy on "/"
(websites_proxy), App Store apt calls keep changed config files (modules._APT_WRAPPER), the
panel name check (settings) and Roundcube's SMTP port (modules)."""
import os
import re
import sys
import tempfile
import unittest
from unittest import mock

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from panel import vortex_nginx as V  # noqa: E402


class VortexNginxTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.bin = os.path.join(self.tmp, 'vx', 'sbin', 'nginx')
        os.makedirs(os.path.dirname(self.bin))
        with open(self.bin, 'w') as f:
            f.write('#!/bin/sh\n')
        os.chmod(self.bin, 0o755)
        self.os_bin = os.path.join(self.tmp, 'os-nginx')
        with open(self.os_bin, 'w') as f:
            f.write('#!/bin/sh\n')
        self.sbin = os.path.join(self.tmp, 'usr-sbin-nginx')
        os.symlink(self.os_bin, self.sbin)          # the OS package took /usr/sbin/nginx
        self.ren = os.path.join(self.tmp, 'renewal')
        os.makedirs(self.ren)
        self.p = [mock.patch.object(V, 'VX_BIN', self.bin), mock.patch.object(V, 'VX_SBIN', os.path.dirname(self.bin)),
                  mock.patch.object(V, 'SBIN', self.sbin), mock.patch.object(V, 'RENEWAL_DIR', self.ren)]
        for x in self.p:
            x.start()

    def tearDown(self):
        for x in self.p:
            x.stop()

    def _ren(self, name, body):
        with open(os.path.join(self.ren, name + '.conf'), 'w') as f:
            f.write(body)

    def test_path_puts_vortex_first_once(self):
        d = os.path.dirname(self.bin)
        self.assertEqual(V.path_with_vx('/usr/sbin:/usr/bin'), d + ':/usr/sbin:/usr/bin')
        self.assertEqual(V.path_with_vx(d + ':/usr/bin'), d + ':/usr/bin')

    def test_no_build_changes_nothing(self):
        with mock.patch.object(V, 'VX_BIN', '/nonexistent/nginx'):
            self.assertEqual(V.path_with_vx('/usr/bin'), '/usr/bin')
            self.assertEqual(V.ctl_args(), '')
            self.assertEqual(V.repair(), [])

    def test_repair_relinks_and_fixes_nginx_renewals_only(self):
        self._ren('old.example', '[renewalparams]\nauthenticator = nginx\ninstaller = nginx\n')
        self._ren('web.example', '[renewalparams]\nauthenticator = webroot\n')
        self._ren('ctl.example', '[renewalparams]\ninstaller = nginx\nnginx_ctl = /usr/sbin/nginx\n')
        notes = V.repair()
        self.assertEqual(os.path.realpath(self.sbin), os.path.realpath(self.bin))
        self.assertEqual(len(notes), 3)
        self.assertIn(f'nginx_ctl = {self.bin}', open(os.path.join(self.ren, 'old.example.conf')).read())
        self.assertIn(f'nginx_ctl = {self.bin}', open(os.path.join(self.ren, 'ctl.example.conf')).read())
        self.assertNotIn('nginx_ctl', open(os.path.join(self.ren, 'web.example.conf')).read())
        self.assertEqual(V.repair(), [])          # idempotent

    def test_ctl_args(self):
        self.assertEqual(V.ctl_args(), f'--nginx-ctl {self.bin} --nginx-server-root /etc/nginx')


SITE = """server {
    listen 80;
    server_name webmail.example.com;
    root /www/wwwroot/webmail.example.com;

    # WordPress permalinks
    location / {
        try_files $uri $uri/ /index.php?$args;
    }

    location ~ \\.php$ {
        include fastcgi_params;
    }
}
"""


class ProxyRootTest(unittest.TestCase):
    def test_switch_off_and_restore(self):
        from panel.routes import websites_proxy as W
        off = W._switch_off_root(SITE, 'webmail')
        self.assertNotRegex(off, r'(?m)^\s*location / \{')
        self.assertIn('#VP_ROOT_ACME:webmail\n    location ^~ /.well-known/acme-challenge/', off)
        # what del_proxy does
        back = re.sub(r'\n#VP_ROOT_ACME:webmail\n[^\n]*', '', off)
        back = re.sub(r'^#VP_ROOT_OFF:webmail (.*)$', lambda m: m.group(1), back, flags=re.M)
        self.assertEqual(back, SITE)

    def test_other_proxy_block_is_left_alone(self):
        from panel.routes import websites_proxy as W
        c = SITE.replace('    # WordPress permalinks\n    location / {\n        try_files $uri $uri/ /index.php?$args;\n    }\n',
                         '    #VP_PROXY:app\n    location / {\n        proxy_pass http://127.0.0.1:3000;\n    }\n')
        self.assertEqual(W._switch_off_root(c, 'webmail'), c)


class AptWrapperTest(unittest.TestCase):
    def test_install_keeps_changed_config_files(self):
        from panel.routes import modules as M
        w = M._APT_WRAPPER
        self.assertIn('Dpkg::Options::=--force-confold', w)
        self.assertRegex(w, r'install\|upgrade\|dist-upgrade\|full-upgrade\|reinstall')
        env = M._job_env('')
        self.assertEqual(env['DPKG_FORCE'], 'confdef,confold')
        self.assertEqual(env['DEBIAN_FRONTEND'], 'noninteractive')


class PanelNameTest(unittest.TestCase):
    def test_validation(self):
        from flask import Flask
        from panel.routes import settings as S
        app = Flask(__name__)
        app.register_blueprint(S.settings_bp)
        saved = {}
        with mock.patch.object(S, 'req', return_value=True), \
             mock.patch.object(S, 'load_config', return_value={}), \
             mock.patch.object(S, 'save_config', side_effect=saved.update):
            c = app.test_client()
            r = c.put('/api/settings', json={'panel_name': '  Acme   Hosting '})
            self.assertEqual(r.get_json()['panel_name'], 'Acme Hosting')
            self.assertEqual(c.put('/api/settings', json={'panel_name': 'x' * 41}).status_code, 400)
            self.assertEqual(c.put('/api/settings', json={'panel_name': 'a\x07b'}).status_code, 400)
            self.assertEqual(c.put('/api/settings', json={'panel_name': ''}).get_json()['panel_name'], 'VortexPanel')


class RoundcubeTemplateTest(unittest.TestCase):
    def test_install_script(self):
        from panel.routes import modules as M
        t = M._get_mod('roundcube')['install_tpl']
        self.assertIn('root /var/www/roundcube/public_html;', t)          # Roundcube 1.7
        self.assertIn('fastcgi_param PATH_INFO', t)                         # static.php/<path>
        self.assertIn("sqlite:///%s/db/roundcube.db", t)                     # own database
        self.assertIn('php$PV-sqlite3', t)
        self.assertIn('upload_max_filesize=25M', t)
        self.assertNotIn('__VP_', t)


if __name__ == '__main__':
    unittest.main()
