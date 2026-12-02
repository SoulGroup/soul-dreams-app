# G2's row for the model's instructions (head's message 35): the folder
# holds only the empty placeholder, or exactly what FINGERPRINTS.txt lists,
# under a DRAFT or APPROVED line. Placeholder text only, never a prompt.
import hashlib
import unittest

from helpers import GuardTest
import g2_copies

SOURCES = 'docs/source/SOURCES'
DIR = 'server/instructions/'
PRINTS = DIR + 'FINGERPRINTS.txt'
HEAD = ('# The model\'s instructions, as the owner\'s intake copied them'
        ' (tool/import_instructions.sh).\n')
DRAFT = '# DRAFT: Draft 2 (not approved).' + ' Never edited by hand.\n'
ZIP = 'zip ' + 'a' * 64 + '\n'


def sha(data):
    return hashlib.sha256(data.encode('utf-8')).hexdigest()


def tree(files=None, status=DRAFT, extra=''):
    files = {'A.md': 'placeholder A\n', 'settings.md': 'placeholder table\n'} if files is None else files
    lines = ''.join('%s  %s\n' % (sha(b), n) for n, b in sorted(files.items()))
    out = {SOURCES: '# empty\n', PRINTS: HEAD + status + ZIP + lines + extra
           + 'document %s  Doc one.md\n' % ('b' * 64)}
    out.update({DIR + n: b for n, b in files.items()})
    return out


class G2Instructions(GuardTest):
    guard = g2_copies

    def test_placeholder_alone_passes(self):
        self.passed({SOURCES: '# empty\n', DIR + 'AWAITING-INSTRUCTIONS.md': ''})

    def test_placeholder_not_empty_refused(self):
        self.refused({SOURCES: '# empty\n', DIR + 'AWAITING-INSTRUCTIONS.md': 'x\n'},
                     'placeholder-not-empty')

    def test_unfingerprinted_file_refused(self):
        self.refused({SOURCES: '# empty\n', DIR + 'A.md': 'placeholder A\n'},
                     'instructions-unfingerprinted')

    def test_listed_draft_passes(self):
        self.passed(tree())

    def test_approved_line_passes(self):
        self.passed(tree(status='# APPROVED: C1-I (filed). Never edited by hand.\n'))

    def test_status_line_required(self):
        self.refused(tree(status='# something else\n'), 'instructions-fingerprints-malformed')

    def test_zip_line_required(self):
        t = tree()
        t[PRINTS] = t[PRINTS].replace(ZIP, '')
        self.refused(t, 'instructions-fingerprints-malformed')

    def test_bad_line_refused(self):
        self.refused(tree(extra='nonsense\n'), 'instructions-fingerprints-malformed')

    def test_changed_file_refused(self):
        t = tree()
        t[DIR + 'A.md'] = 'changed\n'
        self.refused(t, 'instruction-hash-mismatch')

    def test_unlisted_file_refused(self):
        t = tree()
        t[DIR + 'B.md'] = 'placeholder B\n'
        self.refused(t, 'instruction-unlisted')

    def test_listed_missing_refused(self):
        t = tree()
        del t[DIR + 'A.md']
        self.refused(t, 'instruction-missing')

    def test_placeholder_beside_instructions_refused(self):
        t = tree()
        t[DIR + 'AWAITING-INSTRUCTIONS.md'] = ''
        self.refused(t, 'placeholder-with-instructions')

    def test_other_subfolders_refused(self):
        for path in ('extra/night.md', 'Lenses/x.md', 'lenses2/x.md', 'inserts2/x.json'):
            t = tree()
            t[DIR + path] = 'x\n'
            self.refused(t, 'instruction-subfolder')

    def test_lens_folder_is_not_this_row(self):
        t = tree()
        t[DIR + 'lenses/a.md'] = '## 3. Account\n'
        self.passed(t)

    # D182: the inserts made from the checked copies (G1 proves them).
    def test_inserts_folder_is_not_this_row(self):
        t = tree()
        t[DIR + 'inserts/inserts.json'] = '{}\n'
        self.passed(t)


if __name__ == '__main__':
    unittest.main()
