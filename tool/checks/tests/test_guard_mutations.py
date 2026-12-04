# tests/mutations.py (the guards' own mutation rows), on a stand-in checks
# folder in $TMPDIR: its run_tests.py is a stand-in. D193: every named run
# has its own limit and the job has its own, and neither relies on anyone
# watching.
import contextlib
import io
import os
import shutil
import sys
import tempfile
import time
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import mutations  # noqa: E402

# The stand-in run_tests.py: "hang" leaves a child process alive, "slow"
# takes three seconds, "new" fails, anything else passes.
RUNNER = '\n'.join([
    'import os, subprocess, sys, time',
    "text = open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'a.py')).read()",
    "if 'hang' in text:",
    "    child = subprocess.Popen(['sleep', '300'])",
    "    open(os.environ['PIDFILE'], 'w').write(str(child.pid))",
    '    child.wait()',
    "if 'slow' in text:",
    '    time.sleep(3)',
    "sys.exit(1 if 'new' in text or 'slow' in text else 0)",
    '',
])


class GuardMutations(unittest.TestCase):
    def setUp(self):
        self.checks = tempfile.mkdtemp(prefix='checks-')
        self.addCleanup(shutil.rmtree, self.checks)
        os.makedirs(os.path.join(self.checks, 'tests'))
        with open(os.path.join(self.checks, 'a.py'), 'w') as f:
            f.write('x = old\n')
        with open(os.path.join(self.checks, 'tests', 'run_tests.py'), 'w') as f:
            f.write(RUNNER)
        saved = dict(os.environ)
        self.addCleanup(lambda: (os.environ.clear(), os.environ.update(saved)))
        self.pidfile = os.path.join(self.checks, 'pid')
        os.environ['PIDFILE'] = self.pidfile
        for name, value in (('CHECKS', self.checks), ('MUTATIONS', [('a.py', 'old', 'new', ['t'])])):
            self.addCleanup(setattr, mutations, name, getattr(mutations, name))
            setattr(mutations, name, value)

    def limits(self, **values):
        for name, value in values.items():
            self.addCleanup(setattr, mutations, name, getattr(mutations, name))
            setattr(mutations, name, value)

    def main(self):
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            code = mutations.main([])
        return code, out.getvalue().splitlines()

    def test_a_row_is_caught_when_the_unbroken_tests_pass(self):
        code, lines = self.main()
        self.assertEqual(lines, ['mutation 1 a.py: caught', 'mutations: 1 run, all caught'])
        self.assertEqual(code, 0)

    def test_a_run_that_hangs_is_a_timeout_and_its_processes_die(self):
        mutations.MUTATIONS = [('a.py', 'old', 'hang', ['t']), ('a.py', 'old', 'new', ['t'])]
        self.limits(ROW_SECONDS=1)
        code, lines = self.main()
        self.assertEqual(lines, ['mutation 1 a.py: TIMEOUT', 'mutation 2 a.py: caught', 'mutations: 2 run, FAILED'])
        self.assertEqual(code, 1)
        with open(self.pidfile, encoding='utf-8') as f:
            pid = int(f.read())
        for _ in range(30):
            try:
                os.kill(pid, 0)
            except ProcessLookupError:
                break
            time.sleep(0.1)
        else:
            self.fail('the hung run left a process running')

    def test_the_job_stops_itself_at_its_limit_and_names_its_row(self):
        mutations.MUTATIONS = [('a.py', 'old', 'slow', ['t']), ('a.py', 'old', 'new', ['t'])]
        self.limits(ROW_SECONDS=30, JOB_SECONDS=1)
        began = time.monotonic()
        code, lines = self.main()
        self.assertLess(time.monotonic() - began, 3)
        self.assertEqual(lines[-1], 'mutations: STOPPED at mutation 1 (twice the expected time): 0 run')
        self.assertEqual(code, 1)


if __name__ == '__main__':
    unittest.main()
