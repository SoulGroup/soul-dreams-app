# The owner's second intake (head's message 43, item 60), end to end, in a
# throwaway app repository in $TMPDIR holding a copy of tool/checks. Every
# zip is built here from invented placeholder text: never a fixture, never
# a prompt, never a night. Nothing real is read. The intake copies the
# whole tests section (fixtures and known-bad tables together, head's
# message 45) of each document, byte-exact, into server/scripts/draft2/, and
# records them beside the same checked zip that
# server/instructions/FINGERPRINTS.txt records.
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

from helpers import CHECKS
from test_instructions_import import ENV, digest, make_zip

WRAPPER = os.path.join(os.path.dirname(CHECKS), 'import_draft2_fixtures.sh')
FOLDER = os.path.join('server', 'scripts', 'draft2')
INSTR = os.path.join('server', 'instructions')
HEAD = ('# Copied by tool/import_draft2_fixtures.sh from the checked zip.'
        + ' Never edited by hand.')
NAMES = ('doc-one-draft-2.md', 'doc-two-draft-2.md', 'doc-three-draft-1.md',
         'doc-four-draft-2.md', 'doc-five-draft-2.md', 'doc-six-draft-2.md', 'doc-seven-draft-1.md')
FIXTURES = '## 6. Fixtures\n\nrow a | row b\n\n'
KNOWN = '### 6.1 Known-bad table\n\nbad a\n'


def page(title, fixtures=FIXTURES, known=KNOWN):
    return ('# ' + title + '\n\nintro line\n\n## 5. Before\n\nbefore text\n\n'
            + fixtures + known + '\n## 7. After\n\nafter text\n')


def documents():
    return {n: page(n).encode('utf-8') for n in NAMES}


def members(docs=None, top=''):
    out = {top + 'instructions/A.md': b'placeholder A\n', top + 'instructions/steps.json': b'{}\n'}
    out.update({top + 'docs/' + n: t for n, t in (documents() if docs is None else docs).items()})
    out[top + 'review/Z.md'] = b'placeholder Z\n'
    return out


def hashes_of(files):
    # The recorded hash of each file under docs/ (and under one wrapping folder).
    return {n.split('/docs/', 1)[1]: digest(t) for n, t in (('/' + k, v) for k, v in files.items())
            if '/docs/' in n and '/' not in n.split('/docs/', 1)[1]}


def swapped(name, data):
    docs = documents()
    docs[name] = data if isinstance(data, bytes) else data.encode('utf-8')
    return docs


class Draft2(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp(prefix='draft2-')
        self.app = os.path.join(self.tmp, 'app')
        subprocess.run(['git', 'init', '-q', '-b', 'work', self.app], check=True, env=ENV)
        checks = os.path.join(self.app, 'tool', 'checks')
        shutil.copytree(CHECKS, checks, ignore=shutil.ignore_patterns('__pycache__', 'tests'))
        if os.path.exists(WRAPPER):  # not in the mutation checks' copy
            shutil.copy2(WRAPPER, os.path.join(self.app, 'tool', 'import_draft2_fixtures.sh'))
        os.makedirs(os.path.join(self.app, INSTR))
        self.zip = os.path.join(self.tmp, 'draft.zip')

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def put(self, data, record=True, zip_line=None, doc_hashes=None):
        # Writes the zip, and the instructions intake's record of it.
        with open(self.zip, 'wb') as f:
            f.write(data)
        sha = digest(data)
        lines = ['# The model\'s instructions, as the owner\'s intake copied them.\n',
                 '# DRAFT: Draft 2 (not approved).\n', 'zip %s\n' % (zip_line or sha)]
        if doc_hashes is None:
            doc_hashes = {n: digest(t) for n, t in documents().items()}
        lines += ['document %s  %s\n' % (h, n) for n, h in sorted(doc_hashes.items())]
        if record:
            with open(os.path.join(self.app, INSTR, 'FINGERPRINTS.txt'), 'w') as f:
                f.write(''.join(lines))
        return sha

    def go(self, sha, path=None):
        script = os.path.join(self.app, 'tool', 'checks', 'draft2_fixtures_import.py')
        r = subprocess.run([sys.executable, '-I', '-B', script, '--zip', path or self.zip, '--sha', sha],
                           capture_output=True, env=ENV)
        return r.returncode, r.stdout.decode()

    def intake(self, files=None, **kw):
        data = make_zip(members() if files is None else files)
        doc_hashes = kw.pop('doc_hashes', None) or hashes_of(files or members())
        return self.go(kw.pop('sha', None) or self.put(data, doc_hashes=doc_hashes, **kw))

    def one(self, text):
        # Runs the intake with the first document replaced; returns the
        # exit code, the output and the two files written for it.
        docs = swapped(NAMES[0], text)
        rc, out = self.intake(members(docs))
        stem = NAMES[0][:-3]
        return rc, out, self.read(stem + '.fixtures.md'), self.read(stem + '.known-bad.md')

    def folder(self):
        full = os.path.join(self.app, FOLDER)
        return sorted(os.listdir(full)) if os.path.isdir(full) else []

    def read(self, name):
        full = os.path.join(self.app, FOLDER, name)
        if not os.path.exists(full):
            return None
        with open(full, 'rb') as f:
            return f.read()

    def snapshot(self):
        seen = {}
        for d, dirs, files in os.walk(self.app):
            dirs[:] = [x for x in dirs if x not in ('.git', 'tool')]
            for f in files:
                with open(os.path.join(d, f), 'rb') as h:
                    seen[os.path.relpath(os.path.join(d, f), self.app)] = h.read()
        return seen

    def refused(self, code, files=None, **kw):
        os.makedirs(os.path.join(self.app, FOLDER), exist_ok=True)
        with open(os.path.join(self.app, FOLDER, 'old.fixtures.md'), 'w') as f:
            f.write('older copy\n')
        data = files if isinstance(files, bytes) else make_zip(members() if files is None else files)
        sha = kw.pop('sha', None)
        doc_hashes = kw.pop('doc_hashes', None) or hashes_of(members())
        real = self.put(data, doc_hashes=doc_hashes, **kw)
        before = self.snapshot()
        rc, out = self.go(sha or real)
        self.assertEqual((rc, out), (1, 'draft2: refused ' + code + '\n'))
        self.assertEqual(self.snapshot(), before)

    def refused_text(self, text, code='ambiguous-section'):
        docs = swapped(NAMES[0], text)
        self.refused(code, members(docs), doc_hashes=hashes_of(members(docs)))

    # What it writes.

    def test_clean_intake_copies_and_records(self):
        data = make_zip(members())
        rc, out = self.go(self.put(data))
        self.assertEqual(rc, 0, out)
        self.assertEqual(out, 'draft2: copied 7 files from 7 documents\n'
                              'draft2: review git status, then commit\n')
        expected = []
        for n in NAMES:
            expected += [n[:-3] + '.fixtures.md']
        self.assertEqual(self.folder(), sorted(expected + ['FINGERPRINTS.txt']))
        stem = NAMES[0][:-3]
        self.assertEqual(self.read(stem + '.fixtures.md'),
                         (FIXTURES + KNOWN).encode('utf-8'))
        self.assertNotIn(stem + '.known-bad.md', self.folder())
        lines = self.read('FINGERPRINTS.txt').decode('utf-8').split('\n')
        self.assertEqual(lines[0], HEAD)
        self.assertEqual(lines[1], 'zip ' + digest(data))
        docs = ['document %s  %s' % (digest(t), n) for n, t in sorted(documents().items())]
        self.assertEqual(lines[2:9], docs)
        files = ['%s  %s' % (digest(self.read(n)), n) for n in sorted(expected)]
        self.assertEqual(lines[9:], files + [''])

    def test_the_section_is_cut_by_heading_level(self):
        text = ('# T\n\n## 6. Fixtures\n\na\n\n### 6.1 Sub\n\n'
                'b\n\n#### deeper\n\nc\n\n'
                '### Known-bad rows\n\nd\n\n### Next\n\ne\n\n## 7. Last\n\nf\n')
        rc, out, fixtures, bad = self.one(text)
        self.assertEqual(rc, 0, out)
        self.assertEqual(fixtures, ('## 6. Fixtures\n\na\n\n### 6.1 Sub\n\nb\n\n#### deeper\n\nc\n\n'
                                    '### Known-bad rows\n\nd\n\n### Next\n\ne\n').encode('utf-8'))
        self.assertIsNone(bad)

    # Head's message 45: the known-bad tables sit inside the tests section,
    # under a bold label, and are copied with it; a heading of that name is
    # no section of its own.
    def test_a_known_bad_heading_is_no_section_of_its_own(self):
        for head in ('## Known bad', '### Known-bad', '## Known-bad rows'):
            rc, out, fixtures, bad = self.one('# T\n\n%s\n\nx\n\n## Next\n\nz\n' % head)
            self.assertEqual((rc, fixtures, bad), (0, None, None), head)

    def test_known_bad_material_under_a_bold_label_is_copied_whole(self):
        body = ('## 6. Tests\n\n- **N1 — a case.** words\n\n'
                '**Known-bad fixtures (C156-I §4).**\n'
                '| Check | Known-bad output |\n'
                '|---|---|\n| X | y |\n\n'
                '**Known-bad (X-check).** "z" (q)\n\n---\n')
        rc, out, fixtures, bad = self.one('# T\n\n' + body + '\n## 7. Last\n\nf\n')
        self.assertEqual((rc, fixtures), (0, body.encode('utf-8')))

    def test_the_last_section_runs_to_the_end(self):
        rc, out, fixtures, bad = self.one('# T\n\n## 6 Fixtures\n\nrow\n')
        self.assertEqual((rc, fixtures), (0, b'## 6 Fixtures\n\nrow\n'))

    def test_byte_exact_inside_the_section(self):
        inner = ('| a | b |\n|---|---|\n'
                 '| åäö — “q” | `x`  |\n'
                 '\ttabbed line   \n\n   \n  spaced  \n'
                 '<b>html</b> & entities &amp;\n')
        rc, out, fixtures, bad = self.one('# T\n\n## 6. Fixtures\n' + inner + '\n## 7. After\n')
        self.assertEqual(fixtures, ('## 6. Fixtures\n' + inner).encode('utf-8'))

    def test_normalisation_is_only_line_ends_bom_and_tail(self):
        raw = (b'\xef\xbb\xbf## 6. Fixtures\r\nrow \r\n'
               b'\r\nlone\rcr\r\n\r\n\r\n## 7. After\r\n')
        rc, out, fixtures, bad = self.one(raw)
        self.assertEqual((rc, fixtures), (0, b'## 6. Fixtures\nrow \n\nlone\ncr\n'))

    def test_blank_tail_becomes_one_newline(self):
        rc, out, fixtures, bad = self.one('# T\n\n## 6. Fixtures\nrow\n\n \n\t\n\n## 7. After\n')
        self.assertEqual(fixtures, b'## 6. Fixtures\nrow\n')
        rc, out, fixtures, bad = self.one('# T\n\n## 6. Fixtures\nrow')
        self.assertEqual(fixtures, b'## 6. Fixtures\nrow\n')

    def test_unicode_separators_are_kept(self):
        rc, out, fixtures, bad = self.one('# T\n\n## 6. Fixtures\na b\x0cc\n')
        self.assertEqual(fixtures, '## 6. Fixtures\na b\x0cc\n'.encode('utf-8'))

    def test_fixture_heading_variants_found(self):
        for head in ('6', '6.', '§6', '§ 6.', '6 · Rows', '6 — Rows', '6) Rows',
                     '6: Rows', '6. Test Fixtures', 'Test FIXTURES', 'Fixtures', 'The fixture set'):
            rc, out, fixtures, bad = self.one('# T\n\n## %s\n\nrow\n' % head)
            self.assertEqual((rc, fixtures), (0, ('## %s\n\nrow\n' % head).encode('utf-8')), head)

    def test_other_headings_are_not_fixtures(self):
        for head in ('6.1 Rows', '60 Rows', '16. Rows', '6th Rows', '5. Rows', 'Rows 6',
                     '§6.2 Rows'):
            rc, out, fixtures, bad = self.one('# T\n\n## %s\n\nrow\n' % head)
            self.assertEqual((rc, fixtures), (0, None), head)
        rc, out, fixtures, bad = self.one('# T\n\n### 6. Fixtures\n\nrow\n')
        self.assertEqual((rc, fixtures), (0, None))
        rc, out, fixtures, bad = self.one('# 6. Fixtures\n\nrow\n')
        self.assertEqual((rc, fixtures), (0, None))
        rc, out, fixtures, bad = self.one('# T\n\n## Rows #6\n\nrow\n')
        self.assertEqual((rc, fixtures), (0, None))

    def test_closing_hashes_and_indent_are_a_heading(self):
        rc, out, fixtures, bad = self.one('# T\n\n   ## 6. Fixtures ##\n\nrow\n')
        self.assertEqual((rc, fixtures), (0, b'   ## 6. Fixtures ##\n\nrow\n'))

    def test_hash_without_a_space_and_deep_indent_are_no_heading(self):
        rc, out, fixtures, bad = self.one('# T\n\n##6. Fixtures\n\n    ## 6. Fixtures\n\nrow\n')
        self.assertEqual((rc, fixtures), (0, None))

    def test_fenced_headings_are_skipped(self):
        for fence in ('```', '~~~', '````'):
            text = ('# T\n\n## 6. Fixtures\n\n' + fence + 'text\n# not a heading\n## 7. not one\n'
                    + fence + '\n\nafter fence\n\n## 7. After\n')
            rc, out, fixtures, bad = self.one(text)
            self.assertEqual(rc, 0, out)
            self.assertEqual(fixtures, ('## 6. Fixtures\n\n' + fence + 'text\n# not a heading\n'
                                        '## 7. not one\n' + fence + '\n\nafter fence\n').encode('utf-8'))

    def test_a_fenced_candidate_is_not_a_candidate(self):
        text = '# T\n\n```\n## 6. Fixtures\n### Known-bad\n```\n\nrow\n'
        rc, out, fixtures, bad = self.one(text)
        self.assertEqual((rc, fixtures, bad), (0, None, None))

    def test_a_shorter_or_other_fence_does_not_close(self):
        text = ('# T\n\n## 6. Fixtures\n\n````\n```\n~~~~\n'
                '````js\n~~~~\n## inside\n````\n\nafter\n\n## 7. After\n')
        rc, out, fixtures, bad = self.one(text)
        self.assertEqual(rc, 0, out)
        self.assertEqual(fixtures, b'## 6. Fixtures\n\n````\n```\n~~~~\n'
                                   b'````js\n~~~~\n## inside\n````\n\nafter\n')

    def test_backticks_in_an_info_string_are_no_fence(self):
        text = '# T\n\n## 6. Fixtures\n\n```inline``` code\n\nafter\n\n## 7. After\n'
        rc, out, fixtures, bad = self.one(text)
        self.assertEqual((rc, fixtures), (0, b'## 6. Fixtures\n\n```inline``` code\n\nafter\n'))

    def test_a_zip_of_docs_alone_passes(self):
        files = {k: v for k, v in members().items() if k.startswith('docs/')}
        rc, out = self.intake(files)
        self.assertEqual(rc, 0, out)
        self.assertIn('copied 7 files', out)

    def test_a_fence_never_closed_is_ambiguous(self):
        self.refused_text('# T\n\n## 6. Fixtures\n\n```\nrow\n## 7. After\n')

    def test_a_fence_opened_in_a_section_closes_for_the_next(self):
        text = '# T\n\n## 5. Before\n\n~~~\nx\n~~~\n\n' + '## 6. Fixtures\n\nrow\n'
        rc, out, fixtures, bad = self.one(text)
        self.assertEqual((rc, fixtures), (0, b'## 6. Fixtures\n\nrow\n'))

    # An underlined line is a heading as much as a hashed one.
    def test_a_setext_heading_ends_a_section(self):
        for under in ('---------', '=========', '--'):
            rc, out, fixtures, bad = self.one('# T\n\n## 6. Fixtures\n\nrow\n\nNext part\n' + under + '\n\nother\n')
            self.assertEqual((rc, fixtures), (0, b'## 6. Fixtures\n\nrow\n'), under)

    def test_a_setext_heading_can_be_the_section(self):
        rc, out, fixtures, bad = self.one('# T\n\nThe fixtures\n---------\n\nrow\n\n## 7. Last\n\nx\n')
        self.assertEqual((rc, fixtures), (0, b'The fixtures\n---------\n\nrow\n'))

    def test_a_paragraph_of_two_lines_before_an_underline_is_ambiguous(self):
        self.refused_text('# T\n\n## 6. Fixtures\n\nrow\n\nfirst\nsecond\n-----\n')

    def test_a_hashed_heading_with_a_rule_below_stays_one_heading(self):
        rc, out, fixtures, bad = self.one('# T\n\n## 6. Fixtures\n---\nrow\n')
        self.assertEqual((rc, fixtures), (0, b'## 6. Fixtures\n---\nrow\n'))

    def test_a_table_and_a_break_are_no_heading(self):
        text = '## 6. Fixtures\n\n|a|b|\n|-|-|\n|1|2|\n\n---\n\nmore\n'
        rc, out, fixtures, bad = self.one('# T\n\n' + text)
        self.assertEqual((rc, fixtures), (0, text.encode('utf-8')))

    def test_none_found_writes_no_file_and_is_recorded(self):
        rc, out, fixtures, bad = self.one('# T\n\nonly prose\n')
        self.assertEqual(rc, 0, out)
        stem = NAMES[0][:-3]
        self.assertEqual(out, 'draft2: copied 6 files from 7 documents\n'
                              'draft2: none for %s tests\n'
                              'draft2: review git status, then commit\n' % NAMES[0])
        self.assertNotIn(stem + '.fixtures.md', self.folder())
        lines = self.read('FINGERPRINTS.txt').decode('utf-8').split('\n')
        self.assertEqual(lines[-2:], ['# none: %s tests' % NAMES[0], ''])

    # Head's message 45: a document that points to review/fixtures.md waits
    # for it; that is recorded, and is no error.
    def test_a_pointer_to_the_review_folder_is_waiting_not_none(self):
        rc, out, fixtures, bad = self.one('# T\n\nThe fixtures live in review/fixtures.md for now.\n')
        self.assertEqual(rc, 0, out)
        self.assertEqual(out, 'draft2: copied 6 files from 7 documents\n'
                              'draft2: waiting for %s tests (review/fixtures.md)\n'
                              'draft2: review git status, then commit\n' % NAMES[0])
        self.assertIsNone(fixtures)
        lines = self.read('FINGERPRINTS.txt').decode('utf-8').split('\n')
        self.assertEqual(lines[-2:], ['# waiting: %s tests' % NAMES[0], ''])

    def test_a_section_wins_over_a_pointer(self):
        rc, out, fixtures, bad = self.one('# T\n\nsee review/fixtures.md\n\n## 6. Tests\n\nrow\n')
        self.assertEqual((rc, fixtures), (0, b'## 6. Tests\n\nrow\n'))
        self.assertNotIn('waiting', out)

    def test_ambiguity_refused_and_nothing_written(self):
        cases = ['# T\n\n## 6. Fixtures\n\na\n\n## Test fixtures\n\nb\n',
                 '# T\n\n## 6. Fixtures\n\na\n\n## 6 Rows\n\nb\n',
                 '# T\n\n## 6. Fixtures\n\n## 7. After\n\nx\n',
                 '# T\n\n## 6. Fixtures\n\n   \n',
                 '# T\n\n## 6. Fixtures\n']
        for text in cases:
            self.refused_text(text)

    def test_a_section_heading_alone_is_empty(self):
        self.refused_text('# T\n\n## 6. Fixtures')

    def test_the_other_members_are_ignored_entirely(self):
        files = members()
        files['instructions/B.md'] = b'a\0b\xff'
        files['instructions/two words.txt'] = b'x\n'
        files['review/Z.md'] = b'\xff\xfe\0'
        files['review/not a name.bin'] = b'\0'
        rc, out = self.intake(files)
        self.assertEqual(rc, 0, out)
        self.assertEqual(len(self.folder()), 8)

    # Head's message 72: docs/retired/ is set aside here too, never read and never one of the seven documents.
    def test_a_retired_folder_is_set_aside_never_read(self):
        files = members()
        files['docs/retired/old-one.md'] = b'a\0b\xff'
        files['docs/retired/old-steps.json'] = b'not json'
        rc, out = self.intake(files)
        self.assertEqual(rc, 0, out)
        self.assertEqual(out, 'draft2: copied 7 files from 7 documents\n'
                              'draft2: review git status, then commit\n')
        self.assertEqual(len(self.folder()), 8)
        files = members(top='model-work-draft-2/')
        files['model-work-draft-2/docs/retired/old-one.md'] = b'x\n'
        rc, out = self.intake(files)
        self.assertEqual(rc, 0, out)

    def test_a_retired_folder_is_only_that_folder_and_one_level(self):
        for name in ('docs/retired/deeper/x.md', 'docs/other/x.md'):
            files = members()
            files[name] = b'x\n'
            self.refused('nested', files)
            self.refused('nested', make_zip(files, folders=False))
        files = members()
        files['docs/retired/x.md'] = b'x\n'
        files['docs/retired/X.md'] = b'y\n'
        self.refused('duplicate-member', files)

    def test_one_wrapping_folder_passes(self):
        rc, out = self.intake(members(top='model-work-draft-2/'))
        self.assertEqual(rc, 0, out)
        self.assertIn('copied 7 files', out)

    def test_finder_extras_are_skipped(self):
        files = members()
        files['__MACOSX/docs/._doc-one-draft-2.md'] = b'\0\xff'
        files['docs/.DS_Store'] = b'\0\xff'
        rc, out = self.intake(files)
        self.assertEqual(rc, 0, out)

    def test_rerun_replaces_every_older_file(self):
        self.assertEqual(self.intake()[0], 0)
        stale = ('stale.fixtures.md', 'note.txt', 'doc-one-draft-2.fixtures.md.bak')
        for name in stale:
            with open(os.path.join(self.app, FOLDER, name), 'w') as f:
                f.write('older\n')
        os.makedirs(os.path.join(self.app, FOLDER, 'sub'))
        docs = swapped(NAMES[0], '# T\n\n## 6. Fixtures\n\nnewer row\n')
        rc, out = self.intake(members(docs))
        self.assertEqual(rc, 0, out)
        self.assertEqual(self.read(NAMES[0][:-3] + '.fixtures.md'), b'## 6. Fixtures\n\nnewer row\n')
        for name in stale:
            self.assertNotIn(name, self.folder())
        self.assertIn('sub', self.folder())
        self.assertEqual(len(self.folder()), 9)

    def test_the_guards_accept_what_it_writes(self):
        self.intake(members(swapped(NAMES[0], '# T\n\nprose\n')))
        sys.path.insert(0, CHECKS)
        import guardlib
        import g0_kinds
        import g2_copies
        src = guardlib.Source(self.app, 'walk')
        self.assertEqual(g2_copies.draft2_findings(src), [])
        self.assertEqual([f for f in g0_kinds.check(src)[0] if f.path.startswith('server/scripts/')], [])

    def test_wrapper_runs_it(self):
        sha = self.put(make_zip(members()))
        r = subprocess.run(['sh', os.path.join(self.app, 'tool', 'import_draft2_fixtures.sh'),
                            self.zip, sha], capture_output=True, env=ENV)
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertEqual(len(self.folder()), 8)
        r = subprocess.run(['sh', os.path.join(self.app, 'tool', 'import_draft2_fixtures.sh'), self.zip],
                           capture_output=True, env=ENV)
        self.assertEqual((r.returncode, r.stdout), (1, b'draft2: refused usage\n'))

    def test_never_prints_a_section(self):
        rc, out = self.intake()
        for word in ('row a', 'bad a', 'placeholder', 'intro'):
            self.assertNotIn(word, out)

    # What it refuses.

    def test_on_main_refused(self):
        subprocess.run(['git', '-C', self.app, 'checkout', '-q', '-b', 'main'], check=True, env=ENV)
        self.refused('on-main')

    def test_bad_hash_refused(self):
        self.refused('bad-hash', sha='ABC')
        self.refused('bad-hash', sha='a' * 63)

    def test_hash_mismatch_refused(self):
        self.refused('hash-mismatch', sha='0' * 64)

    def test_no_zip_refused(self):
        rc, out = self.go('0' * 64, path=os.path.join(self.tmp, 'none.zip'))
        self.assertEqual((rc, out), (1, 'draft2: refused no-zip\n'))

    def test_not_a_zip_refused(self):
        with open(self.zip, 'wb') as f:
            f.write(b'not a zip at all')
        self.put(b'not a zip at all')
        self.assertEqual(self.go(digest(b'not a zip at all')), (1, 'draft2: refused not-a-zip\n'))

    def test_zip_not_recorded_refused(self):
        self.refused('zip-not-recorded', zip_line='1' * 64)

    def test_no_instructions_record_refused(self):
        self.refused('zip-not-recorded', record=False)

    def test_a_record_without_a_zip_line_refused(self):
        data = make_zip(members())
        self.put(data)
        path = os.path.join(self.app, INSTR, 'FINGERPRINTS.txt')
        with open(path) as f:
            text = f.read()
        with open(path, 'w') as f:
            f.write(text.replace('zip ' + digest(data) + '\n', ''))
        self.assertEqual(self.go(digest(data)), (1, 'draft2: refused zip-not-recorded\n'))

    def test_document_not_recorded_refused(self):
        hashes = {n: digest(t) for n, t in documents().items()}
        hashes[NAMES[2]] = '2' * 64
        self.refused('document-not-recorded', doc_hashes=hashes)

    def test_documents_not_seven_refused(self):
        docs = documents()
        del docs[NAMES[6]]
        self.refused('documents-not-seven', members(docs))
        docs = documents()
        for name in NAMES[5:]:
            del docs[name]
        self.refused('documents-not-seven', members(docs))
        docs = documents()
        docs['doc-eight.md'] = b'x\n'
        self.refused('documents-not-seven', members(docs))

    def test_a_zip_without_documents_refused(self):
        files = {k: v for k, v in members().items() if not k.startswith('docs/')}
        self.refused('documents-not-seven', files)

    def test_member_paths_refused(self):
        for name in ('/abs.md', 'docs/../A.md', 'docs\\A.md', 'docs//A.md'):
            files = members()
            files[name] = b'x\n'
            self.refused('bad-member-path', make_zip(files))

    def test_symlink_refused(self):
        self.refused('symlink', make_zip(members(), links=('docs/other.md',)))
        self.refused('symlink', make_zip(members(), links=('review/other.md',)))

    def test_nesting_refused(self):
        files = members()
        files['docs/deeper/x.md'] = b'x\n'
        self.refused('nested', make_zip(files))
        self.refused('nested', make_zip(files, folders=False))
        self.refused('nested', make_zip(members(top='outer/draft-2/')))
        files = members()
        files['loose.md'] = b'x\n'
        self.refused('nested', make_zip(files))

    def test_another_folder_refused(self):
        files = members()
        files['other/x.md'] = b'x\n'
        self.refused('unexpected-member', make_zip(files))

    def test_duplicate_documents_refused(self):
        files = members()
        files['docs/DOC-ONE-DRAFT-2.md'] = b'x\n'
        self.refused('duplicate-member', make_zip(files))

    def test_unexpected_document_members_refused(self):
        for name in ('docs/notes.txt', 'docs/.hidden.md', 'docs/a\nb.md', 'docs/ lead.md'):
            docs = documents()
            docs[name[5:]] = b'x\n'
            del docs[NAMES[4]]
            self.refused('unexpected-member', members(docs))

    def test_a_document_that_is_not_text_refused(self):
        for data in (b'a\0b\n', b'\xff\xfe\n'):
            self.refused('not-text', members(swapped(NAMES[1], data)))

    def test_too_large_refused(self):
        self.refused('too-large', members(swapped(NAMES[1], b'a' * (1024 * 1024 + 1))))
        files = members()
        files.update({'review/r%03d.md' % n: b'x\n' for n in range(300)})
        self.refused('too-large', make_zip(files))
        docs = {'extra%d.md' % n: b'a' * (900 * 1024) for n in range(10)}
        self.refused('too-large', members(docs))

    def test_unsafe_output_names_refused(self):
        for name in ('doc one.md', 'docå.md', "doc's.md", '-doc.md'):
            docs = documents()
            docs[name] = docs.pop(NAMES[4])
            self.refused('bad-output-name', members(docs))

    def test_usage_refused(self):
        script = os.path.join(self.app, 'tool', 'checks', 'draft2_fixtures_import.py')
        for args in ([], ['--zip', self.zip], ['--sha', '0' * 64, '--zip', self.zip],
                     ['--zip', self.zip, '--sha', '0' * 64, '--extra', 'x']):
            r = subprocess.run([sys.executable, '-I', '-B', script] + args, capture_output=True, env=ENV)
            self.assertEqual((r.returncode, r.stdout), (1, b'draft2: refused usage\n'))

    def test_a_refusal_never_creates_the_folder(self):
        data = make_zip(members())
        self.put(data, zip_line='1' * 64)
        self.assertEqual(self.go(digest(data)), (1, 'draft2: refused zip-not-recorded\n'))
        self.assertFalse(os.path.exists(os.path.join(self.app, FOLDER)))


if __name__ == '__main__':
    unittest.main()
