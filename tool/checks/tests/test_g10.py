# G10, the lens guard (head's messages 33 and 35; C155-I item 8): a lens
# file the model is given holds sections 3, 4, 5, 6 and 11 only. Made-up
# headings only, never a lens file's text.
import os
import shutil
import subprocess
import sys
import unittest

from helpers import CHECKS, GuardTest, make_tree
import g10_lenses

DIR = 'server/instructions/lenses/'


class G10(GuardTest):
    guard = g10_lenses

    def test_the_five_sections_pass(self):
        body = ''.join('## %s. Heading\n\ntext\n' % n for n in (3, 4, 5, 6, 11))
        self.passed({DIR + 'a.md': body + '### 3.1 sub\n'})

    def test_section_seven_refused(self):
        self.refused({DIR + 'a.md': '## 3. Heading\n## 7. Heading\n'}, 'lens-section')

    def test_other_headings_refused(self):
        for line in ('## 1. Heading', '## 12. Heading', '## 33 Heading', '## Heading', '##  3. x'):
            self.refused({DIR + 'a.md': line + '\n'}, 'lens-section')

    def test_not_text_refused(self):
        self.refused({DIR + 'a.md': b'\xff\xfe'}, 'lens-not-text')

    def test_outside_the_folder_passes(self):
        self.passed({'server/instructions/A.md': '## 7. Heading\n',
                     'docs/plans/p.md': '## 7. Heading\n'})

    def test_guards_runs_it(self):
        root = make_tree({DIR + 'a.md': '## 7. Heading\n'})
        self.addCleanup(shutil.rmtree, root)
        r = subprocess.run([sys.executable, '-I', '-B', os.path.join(CHECKS, 'guards.py'),
                            '--walk', root, '--only', 'G10'], capture_output=True, text=True)
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn('G10 ' + DIR + 'a.md:1 lens-section', r.stdout)


if __name__ == '__main__':
    unittest.main()
