"""Unit tests for panel/nginx_guard.py (no root needed).

    python3 -m unittest discover -s tests -v
"""
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from panel import nginx_guard as ng  # noqa: E402

# what certbot printed on the affected server (issue reported 2026-12-07)
CERTBOT_TEST_OUTPUT = (
    '2026/12/07 10:14:54 [emerg] 2946821#2946821: module '
    '"/usr/local/vortex/nginx/current/modules/ngx_http_modsecurity_module.so" version 1031010 '
    'instead of 1028003 in /etc/nginx/nginx.conf:1\n'
    'nginx: configuration file /etc/nginx/nginx.conf test failed\n')


class MarkerPackage(unittest.TestCase):
    def test_control_provides_and_conflicts(self):
        c = ng.control_text('1.31.10')
        self.assertIn('Package: vortexpanel-nginx\n', c)
        self.assertIn('Version: 1.31.10\n', c)
        self.assertIn('Provides: nginx (= 1.31.10), nginx-core (= 1.31.10)\n', c)
        self.assertIn('Conflicts: nginx, nginx-core, nginx-full, nginx-light, nginx-extras\n', c)
        self.assertIn('Architecture: all\n', c)
        # every description continuation line starts with a space (dpkg rejects it otherwise)
        desc = c.split('Description:', 1)[1].splitlines()[1:]
        self.assertTrue(desc and all(l.startswith(' ') for l in desc))
        self.assertNotIn('—', c)

    def test_deb_version(self):
        self.assertEqual(ng.deb_version('1.28.3'), '1.28.3')
        self.assertEqual(ng.deb_version('1.28.3.1'), '1.28.3.1')
        self.assertEqual(ng.deb_version('1.29.0 (custom)'), '1.29.0custom')
        self.assertEqual(ng.deb_version(''), '0')
        self.assertEqual(ng.deb_version('abc'), '0')

    @unittest.skipUnless(shutil.which('dpkg-deb'), 'dpkg-deb not installed')
    def test_build_marker_is_a_valid_deb(self):
        work = tempfile.mkdtemp()
        try:
            deb = ng.build_marker(work, '1.31.10')
            self.assertTrue(deb.endswith('vortexpanel-nginx_1.31.10_all.deb'))
            out = subprocess.run(['dpkg-deb', '-f', deb, 'Package', 'Version', 'Provides', 'Conflicts'],
                                 capture_output=True, text=True, check=True).stdout
            self.assertIn('Package: vortexpanel-nginx', out)
            self.assertIn('Provides: nginx (= 1.31.10)', out)
            files = subprocess.run(['dpkg-deb', '-c', deb], capture_output=True, text=True, check=True).stdout
            self.assertEqual([l for l in files.splitlines() if not l.rstrip().endswith('./')], [])
        finally:
            shutil.rmtree(work, ignore_errors=True)


class ModuleChecks(unittest.TestCase):
    def test_mismatch_from_the_reported_error(self):
        self.assertEqual(ng.module_mismatches(CERTBOT_TEST_OUTPUT),
                         [('/usr/local/vortex/nginx/current/modules/ngx_http_modsecurity_module.so',
                           1031010, 1028003)])
        self.assertEqual(ng.module_mismatches('nginx: configuration file /etc/nginx/nginx.conf test is successful'), [])

    def test_repoint_modules(self):
        mods = tempfile.mkdtemp()
        try:
            open(os.path.join(mods, 'ngx_http_modsecurity_module.so'), 'w').close()
            conf = ('load_module /usr/lib/nginx/modules/ngx_http_modsecurity_module.so;\n'
                    'load_module /usr/local/vortex/nginx/current/modules/ngx_http_modsecurity_module.so;\n'
                    '  load_module "/usr/lib/nginx/modules/ngx_stream_geoip2_module.so" ;\n'
                    'user nginx;\n')
            new, moves = ng.repoint_modules(conf, modules_dir=mods)
            self.assertEqual(moves, [('/usr/lib/nginx/modules/ngx_http_modsecurity_module.so',
                                      '/usr/local/vortex/nginx/current/modules/ngx_http_modsecurity_module.so')])
            lines = new.splitlines()
            self.assertEqual(lines[0], 'load_module /usr/local/vortex/nginx/current/modules/ngx_http_modsecurity_module.so;')
            self.assertEqual(lines[1], conf.splitlines()[1])          # already the VortexPanel module
            self.assertEqual(lines[2], conf.splitlines()[2])          # no module of that name here: unchanged
            self.assertEqual(lines[3], 'user nginx;')
        finally:
            shutil.rmtree(mods, ignore_errors=True)


class Repair(unittest.TestCase):
    def test_not_a_vortex_build_changes_nothing(self):
        with mock.patch.object(ng, 'vortex_build', return_value=False), \
                mock.patch.object(ng, '_install_marker') as inst, mock.patch.object(ng, '_run') as run:
            r = ng.repair(log=None)
        self.assertTrue(r['ok'])
        self.assertEqual(r['changed'], [])
        inst.assert_not_called()
        run.assert_not_called()

    def test_marker_failure_removes_nothing(self):
        with mock.patch.object(ng, 'vortex_build', return_value=True), \
                mock.patch.object(ng, 'family', return_value='deb'), \
                mock.patch.object(ng, 'nginx_version', return_value='1.31.10'), \
                mock.patch.object(ng, 'os_packages', return_value=['nginx']), \
                mock.patch.object(ng, 'leftover_packages', return_value=[]), \
                mock.patch.object(ng, 'marker_version', return_value=''), \
                mock.patch.object(ng, '_backup_etc', return_value='/tmp/x.tar.gz'), \
                mock.patch.object(ng, '_install_marker', return_value=False), \
                mock.patch.object(ng, '_restart') as restart, \
                mock.patch('os.replace') as rep, mock.patch('os.symlink') as sym:
            r = ng.repair(log=None)
        self.assertFalse(r['ok'])
        self.assertIn('Nothing was removed', r['error'])
        restart.assert_not_called()
        rep.assert_not_called()
        sym.assert_not_called()

    def test_rpm_keeps_packages_other_software_needs(self):
        calls = []

        def run(args, t=600, env=None):
            calls.append(args)
            if args[:3] == ['rpm', '-e', '--test']:
                return 1, 'error: Failed dependencies: nginx is needed by python3-certbot-nginx'
            return 0, ''
        with mock.patch.object(ng, 'vortex_build', return_value=True), \
                mock.patch.object(ng, 'family', return_value='rpm'), \
                mock.patch.object(ng, 'nginx_version', return_value='1.31.10'), \
                mock.patch.object(ng, 'os_packages', return_value=['nginx']), \
                mock.patch.object(ng, '_backup_etc', return_value='/tmp/x.tar.gz'), \
                mock.patch.object(ng, '_run', side_effect=run):
            r = ng.repair(log=None)
        self.assertFalse(r['ok'])
        self.assertIn('python3-certbot-nginx', r['error'])
        self.assertFalse(any(a[:2] == ['rpm', '-e'] and '--test' not in a for a in calls))

    def test_rpm_excludes(self):
        self.assertEqual(ng.certbot_rpm_flags(),
                         "--exclude='nginx' --exclude='nginx-core' --exclude='nginx-mod-*' --exclude='nginx-all-modules'")


if __name__ == '__main__':
    unittest.main()
