# tool/install_founder.sh, the owner's install of the Cohort 0 app (D213),
# run from a copy in a folder of its own against stand-ins for `fvm`,
# `security` and `xcrun` that record what they are asked. No app is built,
# no phone and no real profile is reached. What it proves: the install is
# devicectl's, in place; a wrong bundle id, a failed build or an ended
# profile stops it before the phone; nothing ever uninstalls.
import datetime
import os
import plistlib
import shutil
import stat
import subprocess
import tempfile
import unittest

from helpers import CHECKS

SCRIPT = os.path.join(os.path.dirname(os.path.dirname(CHECKS)), 'tool', 'install_founder.sh')
FOUNDER = 'app.souldreams.founder'
APP = 'app/build/ios/iphoneos/Runner.app'

FAKES = {
    'fvm': ('printf \'fvm %s\\n\' "$*" >> "$CALLS"', 'exit "${BUILD_EXIT:-0}"'),
    'security': ('cat "$PROFILE"',),
    'xcrun': ('printf \'xcrun %s\\n\' "$*" >> "$CALLS"', 'exit "${INSTALL_EXIT:-0}"'),
}


class InstallFounder(unittest.TestCase):
    def run_script(self, args=('phone-1',), bundle=FOUNDER, days=6.5, defines=True, **env):
        root = os.path.realpath(tempfile.mkdtemp(prefix='install-founder-'))
        self.addCleanup(shutil.rmtree, root)
        for folder in ('bin', 'tool', APP, '.soul-dreams'):
            os.makedirs(os.path.join(root, folder))
        script = os.path.join(root, 'tool', 'install_founder.sh')
        shutil.copy(SCRIPT, script)
        for name, lines in FAKES.items():
            fake = os.path.join(root, 'bin', name)
            with open(fake, 'w', encoding='utf-8') as f:
                f.write('\n'.join(('#!/bin/bash',) + lines + ('',)))
            os.chmod(fake, stat.S_IRWXU)
        if defines:
            with open(os.path.join(root, '.soul-dreams', 'founder.json'), 'w', encoding='utf-8') as f:
                f.write('{}')
        with open(os.path.join(root, APP, 'Info.plist'), 'wb') as f:
            plistlib.dump({'CFBundleIdentifier': bundle}, f)
        ends = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=days)
        profile = os.path.join(root, 'profile.plist')
        with open(profile, 'wb') as f:
            plistlib.dump({'ExpirationDate': ends.replace(tzinfo=None, microsecond=0), 'UUID': 'ID-1'}, f)
        calls = os.path.join(root, 'calls')
        full = {'PATH': os.path.join(root, 'bin') + os.pathsep + '/usr/bin:/bin', 'HOME': root,
                'CALLS': calls, 'PROFILE': profile}
        full.update(env)
        out = subprocess.run(['/bin/bash', script, *args], env=full, capture_output=True, text=True)
        lines = []
        if os.path.exists(calls):
            with open(calls, encoding='utf-8') as f:
                lines = f.read().splitlines()
        self.assertFalse([c for c in lines if 'uninstall' in c or 'flutter install' in c or 'flutter run' in c])
        return out, lines, root

    def installs(self, calls):
        return [c for c in calls if c.startswith('xcrun')]

    def test_builds_the_founder_app_then_installs_it_in_place(self):
        out, calls, root = self.run_script()
        self.assertEqual(out.returncode, 0, out.stderr)
        self.assertEqual(calls, [
            'fvm flutter build ios --release --flavor founder -t lib/main_founder.dart '
            '--dart-define-from-file=' + root + '/.soul-dreams/founder.json',
            'xcrun devicectl device install app --device phone-1 ' + os.path.join(root, APP),
        ])
        self.assertIn('signing profile ends', out.stdout)
        self.assertIn('6 full days left', out.stdout)
        self.assertNotIn('OLD', out.stdout)

    def test_another_bundle_id_is_never_installed(self):
        out, calls, _ = self.run_script(bundle='app.souldreams.dev')
        self.assertEqual(out.returncode, 1)
        self.assertIn('app.souldreams.dev', out.stderr)
        self.assertEqual(self.installs(calls), [])

    def test_a_failed_build_installs_nothing(self):
        out, calls, _ = self.run_script(BUILD_EXIT='1')
        self.assertEqual(out.returncode, 1)
        self.assertEqual(self.installs(calls), [])

    def test_an_old_profile_says_so_and_how_to_renew(self):
        out, calls, _ = self.run_script(days=1.5)
        self.assertEqual(out.returncode, 0, out.stderr)
        self.assertIn('OLD', out.stdout)
        self.assertIn('Provisioning Profiles/ID-1.mobileprovision', out.stdout)
        self.assertEqual(len(self.installs(calls)), 1)

    def test_an_ended_profile_installs_nothing(self):
        out, calls, _ = self.run_script(days=-0.5)
        self.assertEqual(out.returncode, 1)
        self.assertIn('ID-1.mobileprovision', out.stdout)
        self.assertEqual(self.installs(calls), [])

    def test_a_failed_install_says_never_delete(self):
        out, _, _ = self.run_script(INSTALL_EXIT='1')
        self.assertEqual(out.returncode, 1)
        self.assertIn('Never delete the app', out.stderr)
        self.assertNotIn('installed in place', out.stdout)

    def test_no_device_or_no_defines_does_nothing(self):
        for kw in ({'args': ()}, {'defines': False}):
            out, calls, _ = self.run_script(**kw)
            self.assertNotEqual(out.returncode, 0)
            self.assertEqual(calls, [])


if __name__ == '__main__':
    unittest.main()
