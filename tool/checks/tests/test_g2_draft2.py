# G2's row for the Draft 2 fixtures and known-bad tables (head's message 43,
# item 60): server/scripts/draft2/, when it exists, holds exactly what its
# FINGERPRINTS.txt lists, under the same checked zip and the same five
# documents that server/instructions/FINGERPRINTS.txt records. Placeholder
# text only, never a fixture.
import hashlib
import unittest

from helpers import GuardTest
import g2_copies

SOURCES = 'docs/source/SOURCES'
DIR = 'server/scripts/draft2/'
PRINTS = DIR + 'FINGERPRINTS.txt'
INSTRUCTIONS = 'server/instructions/FINGERPRINTS.txt'
HEAD = '# Copied by tool/import_draft2_fixtures.sh from the checked zip.' + ' Never edited by hand.\n'
ZIP = 'zip ' + 'a' * 64 + '\n'
DOCS = [('b' * 64, 'doc-one-draft-2.md'), ('c' * 64, 'doc-two-draft-1.md')]
DOCUMENT_LINES = ''.join('document %s  %s\n' % d for d in DOCS)
FILES = {'doc-one-draft-2.fixtures.md': '## 6. Tests\nplaceholder\n'}
NONE = '# none: doc-two-draft-1.md tests\n'
RECORD = "# The model's instructions, as the owner's intake copied them.\n" + '# DRAFT: x\n'


def sha(data):
    return hashlib.sha256(data.encode('utf-8')).hexdigest()


def tree(files=None, head=HEAD, zip_line=ZIP, documents=DOCUMENT_LINES, none=NONE, extra=''):
    files = FILES if files is None else files
    lines = ''.join('%s  %s\n' % (sha(b), n) for n, b in sorted(files.items()))
    out = {SOURCES: '# empty\n',
           INSTRUCTIONS: RECORD + ZIP + DOCUMENT_LINES,
           PRINTS: head + zip_line + documents + lines + none + extra}
    out.update({DIR + n: b for n, b in files.items()})
    return out


class G2Draft2(GuardTest):
    guard = g2_copies

    def test_no_folder_proves_nothing(self):
        self.passed({SOURCES: '# empty\n', INSTRUCTIONS: RECORD + ZIP + DOCUMENT_LINES})

    def test_listed_folder_passes(self):
        self.passed(tree())

    def test_files_without_fingerprints_refused(self):
        t = tree()
        del t[PRINTS]
        self.refused(t, 'draft2-unlisted')

    def test_header_required(self):
        self.refused(tree(head='# something else\n'), 'draft2-fingerprints-malformed')

    def test_zip_line_required(self):
        self.refused(tree(zip_line=''), 'draft2-fingerprints-malformed')

    def test_a_malformed_zip_line_refused(self):
        self.refused(tree(zip_line='zip nonsense\n'), 'draft2-fingerprints-malformed')

    def test_a_none_line_twice_refused(self):
        self.refused(tree(extra=NONE), 'draft2-fingerprints-malformed')

    def test_a_malformed_line_refused(self):
        self.refused(tree(extra='nonsense\n'), 'draft2-fingerprints-malformed')

    def test_a_malformed_document_line_refused(self):
        self.refused(tree(extra='document nonsense\n'), 'draft2-fingerprints-malformed')

    def test_a_malformed_none_line_refused(self):
        self.refused(tree(extra='# none: doc-two-draft-1.md other\n'), 'draft2-fingerprints-malformed')

    # Head's message 45: a document that points to review/fixtures.md is
    # waiting for it, recorded in place of a file; it is no error.
    def test_a_waiting_line_stands_in_for_a_file(self):
        self.passed(tree(none='# waiting: doc-two-draft-1.md tests\n'))

    def test_a_waiting_and_a_none_line_for_one_document_refused(self):
        self.refused(tree(extra='# waiting: doc-two-draft-1.md tests\n'), 'draft2-fingerprints-malformed')

    def test_a_waiting_line_for_a_document_with_a_file_refused(self):
        self.refused(tree(extra='# waiting: doc-one-draft-2.md tests\n'), 'draft2-fingerprints-malformed')

    def test_a_waiting_line_for_no_document_refused(self):
        self.refused(tree(extra='# waiting: other.md tests\n'), 'draft2-fingerprints-malformed')

    def test_a_listed_twice_refused(self):
        t = tree()
        first = 'doc-one-draft-2.fixtures.md'
        t[PRINTS] += '%s  %s\n' % (sha(FILES[first]), first)
        self.refused(t, 'draft2-fingerprints-malformed')

    def test_a_file_and_its_none_line_refused(self):
        self.refused(tree(extra='# none: doc-one-draft-2.md tests\n'), 'draft2-fingerprints-malformed')

    def test_neither_a_file_nor_a_none_line_refused(self):
        self.refused(tree(none=''), 'draft2-fingerprints-malformed')

    def test_a_none_line_for_no_document_refused(self):
        self.refused(tree(extra='# none: other.md tests\n'), 'draft2-fingerprints-malformed')

    def test_a_file_for_no_document_refused(self):
        files = dict(FILES)
        files['other.fixtures.md'] = 'placeholder\n'
        self.refused(tree(files), 'draft2-fingerprints-malformed')

    def test_changed_file_refused(self):
        t = tree()
        t[DIR + 'doc-one-draft-2.fixtures.md'] = 'changed\n'
        self.refused(t, 'draft2-hash-mismatch')

    def test_unlisted_file_refused(self):
        t = tree()
        t[DIR + 'extra.md'] = 'placeholder\n'
        self.refused(t, 'draft2-unlisted')
        t = tree()
        t[DIR + 'sub/extra.md'] = 'placeholder\n'
        self.refused(t, 'draft2-unlisted')

    def test_listed_missing_refused(self):
        t = tree()
        del t[DIR + 'doc-one-draft-2.fixtures.md']
        self.refused(t, 'draft2-missing')

    def test_another_zip_refused(self):
        self.refused(tree(zip_line='zip ' + 'd' * 64 + '\n'), 'draft2-zip-differs')

    def test_no_instructions_record_refused(self):
        t = tree()
        del t[INSTRUCTIONS]
        self.refused(t, 'draft2-zip-differs')

    def test_another_document_refused(self):
        self.refused(tree(documents=DOCUMENT_LINES.replace('b' * 64, 'e' * 64)), 'draft2-document-differs')

    def test_fewer_documents_refused(self):
        self.refused(tree(documents=DOCUMENT_LINES.split('\n')[0] + '\n'), 'draft2-document-differs')

    def test_the_instructions_record_decides_the_documents(self):
        t = tree()
        t[INSTRUCTIONS] += 'document %s  doc-three.md\n' % ('f' * 64)
        self.refused(t, 'draft2-document-differs')


if __name__ == '__main__':
    unittest.main()
