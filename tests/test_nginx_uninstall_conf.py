"""panel/softs.py drop_removed_build_modules: after the VortexPanel Nginx build is removed,
nginx.conf must not load modules from its folder (the WAF's ModSecurity module)."""
import os
import shutil
import subprocess
import sys
import tempfile
import json
import unittest
from unittest import mock

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from panel import softs  # noqa: E402

BASE = '/usr/local/vortex/nginx'

WAF_CONF = f"""load_module {BASE}/current/modules/ngx_http_modsecurity_module.so;
load_module /usr/lib/nginx/modules/ngx_stream_module.so;
user  nginx;
worker_processes  auto;
error_log  /var/log/nginx/error.log notice;
events {{ worker_connections 64; }}
http {{
    modsecurity on;
    modsecurity_rules_file /etc/nginx/modsec/main.conf;
    include /etc/nginx/conf.d/*.conf;
}}
"""

SITE = """server {
    listen 8080;
    server_name example.test;
    modsecurity on;
    modsecurity_rules '
      SecRuleEngine On
    ';
    root /var/www/example;
}
"""


class DropRemovedBuildModules(unittest.TestCase):
    def setUp(self):
        self.etc = tempfile.mkdtemp()
        os.makedirs(os.path.join(self.etc, 'conf.d'))
        self.conf = os.path.join(self.etc, 'nginx.conf')

    def tearDown(self):
        shutil.rmtree(self.etc, ignore_errors=True)

    def write(self, name, text):
        with open(os.path.join(self.etc, name), 'w') as f:
            f.write(text)

    def read(self, name):
        with open(os.path.join(self.etc, name)) as f:
            return f.read()

    def test_waf_module_and_directives_removed(self):
        self.write('nginx.conf', WAF_CONF)
        self.write('conf.d/site.conf', SITE)
        msgs = []
        changed = softs.drop_removed_build_modules(self.etc, log=None, base=BASE)
        conf = self.read('nginx.conf')
        self.assertNotIn(BASE, conf)
        self.assertNotIn('modsecurity', conf)
        self.assertIn('load_module /usr/lib/nginx/modules/ngx_stream_module.so;', conf)  # other modules stay
        self.assertIn('include /etc/nginx/conf.d/*.conf;', conf)
        site = self.read('conf.d/site.conf')
        self.assertNotIn('modsecurity on', site)
        self.assertNotIn('modsecurity_rules ', site.split("'")[0])
        self.assertIn('root /var/www/example;', site)
        self.assertEqual(self.read('nginx.conf.vortex-before-uninstall'), WAF_CONF)
        self.assertEqual(len(changed), 2)
        del msgs

    def test_nothing_from_the_build_nothing_changes(self):
        plain = WAF_CONF.replace(f'{BASE}/current/modules', '/usr/lib/nginx/modules')
        self.write('nginx.conf', plain)
        self.write('conf.d/site.conf', SITE)
        self.assertEqual(softs.drop_removed_build_modules(self.etc, base=BASE), [])
        self.assertEqual(self.read('nginx.conf'), plain)
        self.assertEqual(self.read('conf.d/site.conf'), SITE)
        self.assertFalse(os.path.exists(self.conf + '.vortex-before-uninstall'))

    def test_other_module_from_the_build_keeps_waf_settings(self):
        text = f'load_module {BASE}/current/modules/ngx_http_brotli_filter_module.so;\n' + \
            WAF_CONF.split('\n', 1)[1].replace('/usr/lib/nginx/modules/ngx_stream_module.so',
                                               '/usr/lib/nginx/modules/ngx_http_modsecurity_module.so')
        self.write('nginx.conf', text)
        softs.drop_removed_build_modules(self.etc, base=BASE)
        conf = self.read('nginx.conf')
        self.assertNotIn(BASE, conf)
        self.assertIn('modsecurity on;', conf)   # the WAF module is the system's own: untouched

    def test_missing_conf(self):
        self.assertEqual(softs.drop_removed_build_modules(self.etc, base=BASE), [])

    @unittest.skipUnless(shutil.which('nginx'), 'needs an nginx binary')
    def test_result_passes_nginx_t(self):
        """With the module line in place nginx -t fails; after the cleanup it passes."""
        text = (f'load_module {BASE}/current/modules/ngx_http_modsecurity_module.so;\n'
                f'pid {self.etc}/nginx.pid;\nerror_log {self.etc}/error.log;\n'
                'events { worker_connections 64; }\n'
                f'http {{\n    access_log off;\n    client_body_temp_path {self.etc};\n'
                '    modsecurity on;\n    modsecurity_rules_file /etc/nginx/modsec/main.conf;\n'
                f'    include {self.etc}/conf.d/*.conf;\n}}\n')
        self.write('nginx.conf', text)
        self.write('conf.d/site.conf', SITE.replace("root /var/www/example;", f"root {self.etc};"))
        if os.path.exists(f'{BASE}/current/modules/ngx_http_modsecurity_module.so'):
            self.skipTest('the Nginx build with this module is installed here')
        t = lambda: subprocess.run(['nginx', '-t', '-c', self.conf, '-p', self.etc], capture_output=True, text=True)
        self.assertNotEqual(t().returncode, 0)
        softs.drop_removed_build_modules(self.etc, base=BASE)
        r = t()
        self.assertEqual(r.returncode, 0, r.stderr)


class UninstallCallsCleanup(unittest.TestCase):
    """softs.uninstall('nginx') runs the cleanup once the last Nginx build is gone."""

    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.base = os.path.join(self.tmp, 'vortex')
        self.data = os.path.join(self.tmp, 'data')
        os.makedirs(self.data)

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def _state(self, app):
        prefix = os.path.join(self.base, app, '1.31.10')
        os.makedirs(prefix)
        os.symlink(prefix, os.path.join(self.base, app, 'current'))
        with open(os.path.join(self.data, 'state.json'), 'w') as f:
            json.dump({app: {'current': {'version': '1.31.10', 'track': '1.31', 'prefix': prefix}}}, f)

    def _uninstall(self, app):
        with mock.patch.object(softs, 'BASE', self.base), mock.patch.object(softs, 'DATA', self.data), \
                mock.patch.object(softs, 'drop_removed_build_modules') as drop:
            softs.uninstall(app, log=None, init='none')
        return drop

    def test_nginx(self):
        self._state('nginx')
        self.assertEqual(self._uninstall('nginx').call_count, 1)
        self.assertFalse(os.path.exists(os.path.join(self.base, 'nginx')))

    def test_other_app(self):
        self._state('redis')
        self.assertEqual(self._uninstall('redis').call_count, 0)


if __name__ == '__main__':
    unittest.main()
