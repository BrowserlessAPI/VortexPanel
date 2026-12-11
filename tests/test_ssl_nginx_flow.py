"""The Let's Encrypt flow for nginx sites with the VortexPanel Nginx build (needs Flask: run
with the panel's virtualenv, /opt/vortexpanel/venv/bin/python3 -m unittest discover -s tests)."""
import os
import sys
import unittest
from unittest import mock

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
try:
    import flask  # noqa: F401
    HAVE_FLASK = True
except ImportError:
    HAVE_FLASK = False


@unittest.skipUnless(HAVE_FLASK, 'Flask is not installed (use the panel virtualenv)')
class SslNginxFlow(unittest.TestCase):
    def setUp(self):
        from panel.routes import websites_ssl
        self.ws = websites_ssl

    def _common(self):
        return [mock.patch.object(self.ws, 'is_valid_domain', return_value=True),
                mock.patch.object(self.ws, '_find_site_config', return_value=('/etc/nginx/conf.d/example.com.conf', 'nginx')),
                mock.patch.object(self.ws, 'cf_check_proxied', return_value=(None, False))]

    def test_guard_failure_stops_before_certbot(self):
        ps = self._common() + [
            mock.patch.object(self.ws._ng, 'vortex_build', return_value=True),
            mock.patch.object(self.ws._ng, 'repair', return_value={'ok': False, 'changed': [], 'error': 'nginx -t fails'}),
            mock.patch.object(self.ws, '_ensure_certbot'), mock.patch.object(self.ws, '_run_out')]
        for p in ps:
            p.start()
        try:
            ok, out, method = self.ws._issue_cert('example.com', 'admin@example.com')
            self.assertFalse(ok)
            self.assertIn('vortexpanel nginx repair', out)
            self.ws._ensure_certbot.assert_not_called()
            self.ws._run_out.assert_not_called()
        finally:
            mock.patch.stopall()

    def test_plugin_route_after_a_clean_guard(self):
        ps = self._common() + [
            mock.patch.object(self.ws._ng, 'vortex_build', return_value=True),
            mock.patch.object(self.ws._ng, 'repair', return_value={'ok': True, 'changed': [], 'error': ''}),
            mock.patch.object(self.ws, '_ensure_certbot'),
            mock.patch.object(self.ws, '_has_certbot_plugin', return_value=True),
            mock.patch.object(self.ws, '_run_out', return_value='Congratulations! You have successfully enabled HTTPS')]
        for p in ps:
            p.start()
        try:
            ok, out, method = self.ws._issue_cert('example.com', 'admin@example.com')
            self.assertTrue(ok)
            self.assertEqual(method, 'http')
            cmd = self.ws._run_out.call_args[0][0]
            self.assertTrue(cmd.startswith('certbot --nginx -d example.com -d www.example.com'))
        finally:
            mock.patch.stopall()

    def test_webroot_route_without_the_plugin(self):
        ps = self._common() + [
            mock.patch.object(self.ws._ng, 'vortex_build', return_value=True),
            mock.patch.object(self.ws._ng, 'repair', return_value={'ok': True, 'changed': [], 'error': ''}),
            mock.patch.object(self.ws, '_ensure_certbot'),
            mock.patch.object(self.ws, '_has_certbot_plugin', return_value=False),
            mock.patch('panel.routes.acme.http_preflight', return_value=('/www/wwwroot/example.com', ['example.com'], '')),
            mock.patch.object(self.ws, '_inject_ssl_block', return_value=True),
            mock.patch.object(self.ws, '_run_out', return_value='Successfully received certificate.')]
        for p in ps:
            p.start()
        try:
            ok, out, method = self.ws._issue_cert('example.com', 'admin@example.com')
            self.assertTrue(ok)
            self.assertEqual(method, 'http-webroot')
            cmd = self.ws._run_out.call_args[0][0]
            self.assertIn('certbot certonly --webroot -w /www/wwwroot/example.com -d example.com', cmd)
            self.assertIn("--deploy-hook 'systemctl reload nginx'", cmd)
            self.ws._inject_ssl_block.assert_called_once()
        finally:
            mock.patch.stopall()

    def test_no_plugin_on_debian_without_the_marker(self):
        ps = [mock.patch.object(self.ws._ng, 'vortex_build', return_value=True),
              mock.patch.object(self.ws._ng, 'marker_version', return_value=''),
              mock.patch.object(self.ws._ng, 'repair', return_value={'ok': True, 'changed': [], 'error': ''}),
              mock.patch.object(self.ws, 'get_os', return_value={'family': 'debian'}),
              mock.patch.object(self.ws, 'sh', return_value=''),
              mock.patch.object(self.ws, '_enable_renewal')]
        for p in ps:
            p.start()
        try:
            self.ws._ensure_certbot('nginx')
            installs = [c[0][0] for c in self.ws.sh.call_args_list if 'install' in c[0][0]]
            self.assertEqual(len(installs), 1)
            self.assertNotIn('python3-certbot-nginx', installs[0])
            self.assertIn('certbot', installs[0])
        finally:
            mock.patch.stopall()


if __name__ == '__main__':
    unittest.main()
