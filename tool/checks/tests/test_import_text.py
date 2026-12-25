# tool/import_text.sh, the owner's intake of one of the model's texts (D213),
# run from a copy in a repository of its own with a stand-in for the guards.
# What it proves: only the four names; a wrong hash, a link, main or an
# unclean tree stops it with nothing changed; a good file is copied
# unchanged, listed once with its hash and committed.
import hashlib
import os
import shutil
import subprocess
import tempfile
import unittest

from helpers import CHECKS

SCRIPT = os.path.join(os.path.dirname(os.path.dirname(CHECKS)), 'tool', 'import_text.sh')
PRINTS = 'server/instructions/FINGERPRINTS.txt'
HEAD = '# head\n'
TEXT = b'an invented text\n'
HASH = hashlib.sha256(TEXT).hexdigest()


class ImportText(unittest.TestCase):
    def setUp(self):
        self.root = os.path.realpath(tempfile.mkdtemp(prefix='import-text-'))
        self.addCleanup(shutil.rmtree, self.root)
        for folder in ('tool/checks', 'server/instructions', 'given'):
            os.makedirs(os.path.join(self.root, folder))
        shutil.copy(SCRIPT, os.path.join(self.root, 'tool', 'import_text.sh'))
        self.write('tool/checks/guards.py', b'raise SystemExit(0)\n')
        self.write(PRINTS, (HEAD + '0' * 64 + '  practice.md\n').encode())
        self.write('server/instructions/practice.md', b'old\n')
        self.git('init', '-q', '-b', 'work')
        self.git('add', '-A')
        self.git('commit', '-qm', 'start')
        self.write('given/file.md', TEXT)

    def write(self, path, body):
        with open(os.path.join(self.root, path), 'wb') as f:
            f.write(body)

    def read(self, path):
        with open(os.path.join(self.root, path), 'rb') as f:
            return f.read()

    def env(self):
        return {'PATH': os.environ.get('PATH', '/usr/bin:/bin'), 'HOME': self.root,
                'GIT_CONFIG_GLOBAL': os.devnull, 'GIT_CONFIG_NOSYSTEM': '1',
                'GIT_AUTHOR_NAME': 'a', 'GIT_AUTHOR_EMAIL': 'a@example.invalid',
                'GIT_COMMITTER_NAME': 'a', 'GIT_COMMITTER_EMAIL': 'a@example.invalid'}

    def git(self, *args):
        return subprocess.run(['git', *args], cwd=self.root, env=self.env(), capture_output=True, text=True,
                              check=True).stdout

    def run_script(self, *args):
        script = os.path.join(self.root, 'tool', 'import_text.sh')
        return subprocess.run(['/bin/sh', script, *args], cwd=self.root, env=self.env(),
                              capture_output=True, text=True)

    def refused(self, why, *args):
        before = self.git('rev-parse', 'HEAD')
        out = self.run_script(*args)
        self.assertEqual((out.returncode, out.stdout.strip()), (1, 'import_text: refused ' + why))
        self.assertEqual(self.git('rev-parse', 'HEAD'), before)
        self.assertEqual(self.read('server/instructions/practice.md'), b'old\n')

    def test_copied_listed_and_committed(self):
        out = self.run_script('practice', 'given/file.md', HASH)
        self.assertEqual(out.returncode, 0, out.stdout + out.stderr)
        self.assertEqual(self.read('server/instructions/practice.md'), TEXT)
        self.assertEqual(self.read(PRINTS).decode(), HEAD + HASH + '  practice.md\n')
        self.assertIn('server/instructions/practice.md', self.git('show', '--stat', 'HEAD'))

    def test_another_name_refused(self):
        self.refused('which', 'other', 'given/file.md', HASH)

    def test_wrong_hash_refused(self):
        self.refused('hash', 'practice', 'given/file.md', '1' * 64)

    def test_link_refused(self):
        os.symlink('file.md', os.path.join(self.root, 'given', 'link.md'))
        self.refused('file', 'practice', 'given/link.md', HASH)

    def test_main_refused(self):
        self.git('checkout', '-q', '-b', 'main')
        self.refused('on-main', 'practice', 'given/file.md', HASH)

    def test_unclean_refused(self):
        self.write(PRINTS, b'changed\n')
        self.refused('not-clean', 'practice', 'given/file.md', HASH)
