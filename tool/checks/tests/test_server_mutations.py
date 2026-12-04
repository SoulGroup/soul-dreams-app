# tool/server_mutations.py, on a stand-in server in $TMPDIR with a
# stand-in npm first on PATH (never the real server, never the real
# npm): a row counts as caught only when the unbroken server passes its
# check and tests first.
import contextlib
import io
import os
import shutil
import sys
import tempfile
import time
import unittest

from helpers import CHECKS

sys.path.insert(0, os.path.dirname(CHECKS))

import server_mutations  # noqa: E402

# The stand-in npm fails, naming the test, when the file is broken;
# with BROKEN_FROM_START set it fails that way even unbroken.
NPM = '\n'.join([
    '#!/bin/sh',
    'if [ -n "${BROKEN_FROM_START:-}" ] ||',
    '  grep -q new a.txt; then',
    "  echo '✖ named (1ms)'",
    '  exit 1',
    'fi',
    'exit 0',
    '',
])
# D193: a row whose test never ends ("hang": a child process that lives on)
# or takes long ("slow"); the hang leaves its child's pid in $PIDFILE.
NPM = NPM.replace('if [ -n "${BROKEN_FROM_START:-}" ] ||', '\n'.join([
    'if grep -q hang a.txt; then',
    '  sleep 300 &',
    '  echo $! > "$PIDFILE"',
    '  wait',
    'fi',
    'if grep -q slow a.txt; then',
    '  sleep 3',
    "  echo '✖ named (1ms)'",
    '  exit 1',
    'fi',
    'if [ -n "${BROKEN_FROM_START:-}" ] ||',
]), 1)


class ServerMutations(unittest.TestCase):
    def setUp(self):
        self.server = tempfile.mkdtemp(prefix='server-')
        self.addCleanup(shutil.rmtree, self.server)
        os.makedirs(os.path.join(self.server, 'node_modules'))
        with open(os.path.join(self.server, 'a.txt'), 'w') as f:
            f.write('old\n')
        bin_dir = tempfile.mkdtemp(prefix='server-bin-')
        self.addCleanup(shutil.rmtree, bin_dir)
        npm = os.path.join(bin_dir, 'npm')
        with open(npm, 'w', encoding='utf-8') as f:
            f.write(NPM)
        os.chmod(npm, 0o755)
        saved = dict(os.environ)
        self.addCleanup(lambda: (os.environ.clear(), os.environ.update(saved)))
        os.environ['PATH'] = bin_dir + os.pathsep + os.environ.get('PATH', '')
        os.environ.pop('BROKEN_FROM_START', None)
        for name, value in (('SERVER', self.server),
                            ('ROWS', [('X1', 'a.txt', 'old', 'new', 'test', 'named')])):
            self.addCleanup(setattr, server_mutations, name, getattr(server_mutations, name))
            setattr(server_mutations, name, value)

    def main(self, *argv):
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            code = server_mutations.main(list(argv))
        return code, out.getvalue().splitlines()

    def rows(self, rows):
        self.addCleanup(setattr, server_mutations, 'ROWS', server_mutations.ROWS)
        server_mutations.ROWS = rows

    def limits(self, **values):
        for name, value in values.items():
            self.addCleanup(setattr, server_mutations, name, getattr(server_mutations, name))
            setattr(server_mutations, name, value)

    # D193: every row has its own limit, the job has its own, and neither
    # relies on anyone watching.
    def test_the_row_limit_is_the_floor_or_three_times_the_normal_run(self):
        self.assertEqual(server_mutations.row_limit(0.0), server_mutations.ROW_FLOOR)
        self.assertEqual(server_mutations.row_limit(100.0), 300)

    def test_a_row_that_hangs_is_a_timeout_and_its_processes_die(self):
        pidfile = os.path.join(self.server, 'pid')
        os.environ['PIDFILE'] = pidfile
        self.addCleanup(os.environ.pop, 'PIDFILE', None)
        self.rows([('X1', 'a.txt', 'old', 'hang', 'test', 'named'), ('X2', 'a.txt', 'old', 'new', 'test', 'named')])
        self.limits(ROW_FLOOR=1)
        code, lines = self.main()
        self.assertIn('X1 timeout: named', lines)
        self.assertIn('X2 caught: named', lines)
        self.assertEqual(lines[-1], 'server mutations: 2 run, 1 caught, 1 timeout')
        self.assertEqual(code, 1)
        with open(pidfile, encoding='utf-8') as f:
            pid = int(f.read())
        for _ in range(30):
            try:
                os.kill(pid, 0)
            except ProcessLookupError:
                break
            time.sleep(0.1)
        else:
            self.fail('the hung row left a process running')

    def test_the_job_stops_itself_at_twice_its_expected_time_and_names_its_row(self):
        self.rows([('X1', 'a.txt', 'old', 'slow', 'test', 'named'), ('X2', 'a.txt', 'old', 'new', 'test', 'named')])
        self.limits(ROW_FLOOR=30, JOB_FLOOR=1)
        began = time.monotonic()
        code, lines = self.main()
        self.assertLess(time.monotonic() - began, 3)
        self.assertIn('X1 stopped: named', lines)
        self.assertEqual(lines[-1], 'server mutations: STOPPED on X1 (twice the expected time): ' '0 run, 0 caught, 0 timeout, 1 not run')
        self.assertEqual(code, 1)

    def test_only_the_rows_named_run(self):
        self.rows([('X1', 'a.txt', 'old', 'new', 'test', 'named'), ('X2', 'a.txt', 'old', 'new', 'test', 'named')])
        code, lines = self.main('--rows', 'X2')
        self.assertEqual(lines, ['X2 caught: named', 'server mutations: 1 run, 1 caught'])
        self.assertEqual(code, 0)
        code, lines = self.main('--rows', 'X9')
        self.assertEqual((code, lines), (2, ['server mutations: refused usage (a row that does not exist)']))

    def test_rows_in_parallel_report_in_their_order(self):
        self.rows([('X%d' % n, 'a.txt', 'old', 'new', 'test', 'named') for n in range(1, 5)])
        code, lines = self.main('--jobs', '3')
        self.assertEqual(lines, ['X%d caught: named' % n for n in range(1, 5)] + ['server mutations: 4 run, 4 caught'])
        self.assertEqual(code, 0)

    def test_caught_when_unbroken_passes(self):
        code, lines = self.main()
        self.assertEqual(lines[-1], 'server mutations: 1 run, 1 caught')
        self.assertEqual(code, 0)

    def test_failing_unbroken_server_fails_the_run(self):
        os.environ['BROKEN_FROM_START'] = '1'
        code, lines = self.main()
        self.assertEqual(lines, ['server mutations: FAILED (the unbroken server fails)'])
        self.assertEqual(code, 1)


if __name__ == '__main__':
    unittest.main()
