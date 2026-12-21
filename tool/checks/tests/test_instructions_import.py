# The intake of the model's instructions (head's messages 35 and 36), end
# to end, in a throwaway app repository in $TMPDIR holding a copy of
# tool/checks. Every zip is built here from invented placeholder text:
# never a prompt, never a night. Nothing real is read. The layout is
# Draft 2's: instructions/ (copied, with its settings table), docs/ (five
# documents, fingerprinted) and review/ (left out, never read).
import hashlib
import io
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile

from helpers import CHECKS

ENV = dict(os.environ, GIT_CONFIG_GLOBAL=os.devnull, GIT_CONFIG_NOSYSTEM='1',
           GIT_AUTHOR_NAME='t', GIT_AUTHOR_EMAIL='t@x.example',
           GIT_COMMITTER_NAME='t', GIT_COMMITTER_EMAIL='t@x.example')
WRAPPER = os.path.join(os.path.dirname(CHECKS), 'import_instructions.sh')
FOLDER = os.path.join('server', 'instructions')
PLACEHOLDER = 'AWAITING-INSTRUCTIONS.md'
TABLE = 'steps.json'
LABEL = 'Model Work Draft 2'
STEPS = ('A.md', 'A-check.md', 'B.md', '_limits.md', 'U-read.md')
DOCS = ('Doc one.md', 'Doc two.md', 'Doc three.md', 'Doc four.md', 'Doc five.md', 'Doc six.md', 'Doc seven.md')
REVIEW = ('Z.md', 'Y.md')
COPIED = ['A-check.md', 'A.md', 'B.md', 'FINGERPRINTS.txt', 'U-read.md', '_limits.md', 'steps.json']


def digest(data):
    return hashlib.sha256(data).hexdigest()


def body(name):
    return ('placeholder ' + name + '\n').encode('utf-8')


def members(top=''):
    out = {top + 'instructions/' + n: body(n) for n in STEPS}
    out[top + 'instructions/' + TABLE] = body('table')
    out.update({top + 'docs/' + d: body(d) for d in DOCS})
    out.update({top + 'review/' + r: body(r) for r in REVIEW})
    return out


def make_zip(files, folders=True, links=()):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w') as z:
        if folders:
            seen = []
            for name in files:
                parts = name.split('/')[:-1]
                for i in range(1, len(parts) + 1):
                    folder = '/'.join(parts[:i]) + '/'
                    if folder and folder not in seen and not folder.startswith('/'):
                        seen.append(folder)
            for folder in seen:
                z.writestr(folder, b'')
        for name, data in files.items():
            z.writestr(name, data)
        for name in links:
            info = zipfile.ZipInfo(name)
            info.external_attr = 0o120777 << 16
            z.writestr(info, b'A.md')
    return buf.getvalue()


class Intake(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp(prefix='intake-')
        self.app = os.path.join(self.tmp, 'app')
        subprocess.run(['git', 'init', '-q', '-b', 'work', self.app], check=True, env=ENV)
        checks = os.path.join(self.app, 'tool', 'checks')
        shutil.copytree(CHECKS, checks, ignore=shutil.ignore_patterns('__pycache__', 'tests'))
        if os.path.exists(WRAPPER):  # not in the mutation checks' copy
            shutil.copy2(WRAPPER, os.path.join(self.app, 'tool', 'import_instructions.sh'))
        os.makedirs(os.path.join(self.app, FOLDER))
        open(os.path.join(self.app, FOLDER, PLACEHOLDER), 'wb').close()
        self.zip = os.path.join(self.tmp, 'draft.zip')

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def put_zip(self, data):
        with open(self.zip, 'wb') as f:
            f.write(data)
        return digest(data)

    def run_intake(self, *args):
        script = os.path.join(self.app, 'tool', 'checks', 'instructions_import.py')
        r = subprocess.run([sys.executable, '-I', '-B', script] + list(args),
                           capture_output=True, env=ENV)
        return r.returncode, r.stdout.decode()

    def intake(self, sha, label=LABEL, settings=TABLE):
        return self.run_intake('--zip', self.zip, '--sha', sha, '--label', label,
                               '--settings', settings)

    def folder(self):
        return sorted(os.listdir(os.path.join(self.app, FOLDER)))

    def read(self, name):
        with open(os.path.join(self.app, FOLDER, name), 'rb') as f:
            return f.read()

    def refused(self, code, data=None, **kw):
        sha = self.put_zip(make_zip(members()) if data is None else data)
        rc, out = self.intake(kw.pop('sha', sha), **kw)
        self.assertEqual(rc, 1, out)
        self.assertEqual(out, 'instructions: refused ' + code + '\n')
        self.assertEqual(self.folder(), [PLACEHOLDER])

    def test_clean_intake_copies_and_records(self):
        data = make_zip(members())
        rc, out = self.intake(self.put_zip(data))
        self.assertEqual(rc, 0, out)
        self.assertEqual(out, 'instructions: copied 6 files, recorded 7 documents,'
                              ' skipped 2 review files\n'
                              'instructions: review git status, then commit\n')
        self.assertEqual(self.folder(), COPIED)
        self.assertEqual(self.read('A.md'), body('A.md'))
        self.assertEqual(self.read(TABLE), body('table'))
        lines = self.read('FINGERPRINTS.txt').decode('utf-8').split('\n')
        self.assertTrue(lines[0].startswith('# The model'))
        self.assertEqual(lines[1], '# DRAFT: ' + LABEL
                         + ' (not approved; the approved filing replaces it). Never edited by hand.')
        self.assertEqual(lines[2], 'zip ' + digest(data))
        names = sorted(STEPS + (TABLE,))
        files = ['%s  %s' % (digest(body('table' if n == TABLE else n)), n) for n in names]
        docs = ['document %s  %s' % (digest(body(d)), d) for d in sorted(DOCS)]
        self.assertEqual(lines[3:], files + docs + [''])

    # Head's message 54: the structured-output schemas come as one more file in instructions/, a JSON object.
    def test_schemas_copied_and_fingerprinted(self):
        files = members()
        files['instructions/schemas.json'] = b'{"K": {"type": "object"}}\n'
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertEqual(out.split('\n')[0], 'instructions: copied 7 files, recorded 7 documents, skipped 2 review files')
        self.assertEqual(self.folder(), sorted(COPIED + ['schemas.json']))
        self.assertEqual(self.read('schemas.json'), b'{"K": {"type": "object"}}\n')
        prints = self.read('FINGERPRINTS.txt').decode('utf-8')
        self.assertIn('%s  schemas.json\n' % digest(b'{"K": {"type": "object"}}\n'), prints)

    def test_schemas_not_a_json_object_refused(self):
        for text in (b'not json\n', b'[1, 2]\n', b'"text"\n', b''):
            files = members()
            files['instructions/schemas.json'] = text
            self.refused('bad-schemas', make_zip(files))

    def test_schemas_is_not_the_settings_table(self):
        files = members()
        files['instructions/schemas.json'] = b'{}\n'
        self.refused('bad-settings-name', make_zip(files), settings='schemas.json')

    # Head's message 63: N-check's clause ids come as check-rule-ids.json, a JSON object, copied as it is and
    # fingerprinted like schemas.json; _recompose.md and U-unread-check.md are plain step files.
    def test_rule_ids_copied_and_fingerprinted(self):
        text = b'{"N1": "a clause", "N2": "another"}\n'
        files = members()
        files['instructions/check-rule-ids.json'] = text
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertEqual(out.split('\n')[0], 'instructions: copied 7 files, recorded 7 documents, skipped 2 review files')
        self.assertEqual(self.folder(), sorted(COPIED + ['check-rule-ids.json']))
        self.assertEqual(self.read('check-rule-ids.json'), text)
        prints = self.read('FINGERPRINTS.txt').decode('utf-8')
        self.assertIn('%s  check-rule-ids.json\n' % digest(text), prints)

    def test_rule_ids_not_a_json_object_refused(self):
        for text in (b'not json\n', b'[1, 2]\n', b'"text"\n', b''):
            files = members()
            files['instructions/check-rule-ids.json'] = text
            self.refused('bad-rule-ids', make_zip(files))

    def test_rule_ids_is_not_the_settings_table(self):
        files = members()
        files['instructions/check-rule-ids.json'] = b'{}\n'
        self.refused('bad-settings-name', make_zip(files), settings='check-rule-ids.json')

    def test_the_recompose_and_unread_check_files_copied(self):
        files = members()
        files['instructions/_recompose.md'] = body('_recompose.md')
        files['instructions/U-unread-check.md'] = body('U-unread-check.md')
        files['instructions/check-rule-ids.json'] = b'{}\n'
        files['review/D199-fixtures.md'] = body('D199-fixtures.md')
        files['review/N-check-clauses-5-7-13-14.md'] = body('N-check-clauses-5-7-13-14.md')
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertEqual(out.split('\n')[0], 'instructions: copied 9 files, recorded 7 documents, skipped 4 review files')
        self.assertEqual(self.folder(), sorted(COPIED + ['_recompose.md', 'U-unread-check.md', 'check-rule-ids.json']))

    def test_review_is_neither_copied_nor_fingerprinted(self):
        self.intake(self.put_zip(make_zip(members())))
        for name in REVIEW:
            self.assertNotIn(name, self.folder())
            self.assertNotIn(digest(body(name)), self.read('FINGERPRINTS.txt').decode('utf-8'))
            self.assertNotIn(name, self.read('FINGERPRINTS.txt').decode('utf-8'))

    def test_review_is_never_read(self):
        files = members()
        files['review/Z.md'] = b'a\0b\xff'
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertEqual(self.folder(), COPIED)

    def test_no_review_folder_passes(self):
        files = {k: v for k, v in members().items() if '/review/' not in '/' + k}
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertIn('skipped 0 review files', out)

    # Head's message 72: docs/retired/ holds what the zip retired (instructions and a table, any names). It is
    # set aside: counted, never read, copied, fingerprinted or counted among the seven documents; never refused.
    RETIRED = {'docs/retired/N-before-message-35.md': b'a\0b\xff', 'docs/retired/steps-before.json': b'not json',
               'docs/retired/two words.txt': b'\0'}

    def test_a_retired_folder_is_set_aside(self):
        files = members()
        files.update(self.RETIRED)
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertEqual(out, 'instructions: copied 6 files, recorded 7 documents, skipped 2 review files\n'
                              'instructions: set aside 3 retired files\n'
                              'instructions: review git status, then commit\n')
        self.assertEqual(self.folder(), COPIED)
        prints = self.read('FINGERPRINTS.txt').decode('utf-8')
        for name in self.RETIRED:
            self.assertNotIn(name.split('/')[-1], prints)
            self.assertNotIn(digest(self.RETIRED[name]), prints)
        self.assertNotIn('retired', prints)

    def test_no_retired_folder_prints_no_retired_line(self):
        rc, out = self.intake(self.put_zip(make_zip(members())))
        self.assertNotIn('retired', out)

    def test_a_retired_folder_passes_under_a_wrapping_folder_and_without_folder_entries(self):
        files = members(top='model-work-draft-2/')
        files.update({'model-work-draft-2/' + k: v for k, v in self.RETIRED.items()})
        for folders in (True, False):
            rc, out = self.intake(self.put_zip(make_zip(files, folders=folders)))
            self.assertEqual(rc, 0, out)
            self.assertIn('set aside 3 retired files', out)

    def test_an_empty_retired_folder_passes_and_counts_none(self):
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, 'w') as z:
            z.writestr('docs/retired/', b'')
            for name, data in members().items():
                z.writestr(name, data)
        rc, out = self.intake(self.put_zip(buf.getvalue()))
        self.assertEqual(rc, 0, out)
        self.assertNotIn('retired', out)

    def test_retired_is_only_the_one_folder_under_docs(self):
        for name in ('docs/retired/deeper/x.md', 'docs/other/x.md', 'instructions/retired/x.md',
                     'review/retired/x.md', 'retired/x.md'):
            files = members()
            files[name] = b'x\n'
            code = 'nested' if name != 'retired/x.md' else 'unexpected-member'
            self.refused(code, make_zip(files))
            if name != 'retired/x.md':  # no folder entries: the file's own path alone must be refused
                self.refused(code, make_zip(files, folders=False))
        files = members()
        files['docs/retired'] = b'x\n'  # a file named retired is no folder, and no document name
        self.refused('unexpected-member', make_zip(files))

    def test_a_retired_file_is_checked_for_path_and_duplicate_and_link(self):
        files = members()
        files['docs/retired/x.md'] = b'x\n'
        files['docs/retired/X.md'] = b'y\n'
        self.refused('duplicate-member', make_zip(files))
        files = members()
        files['docs/retired/../x.md'] = b'x\n'
        self.refused('bad-member-path', make_zip(files))
        self.refused('symlink', make_zip(members(), links=('docs/retired/x.md',)))

    def test_the_exact_listing_of_message_72_replaces_x_with_y_and_z(self):
        # ef24fb85's folder (X and X-check among them) becomes message 72's: new files in, X and X-check out.
        for old in ('X.md', 'X-check.md', 'N.md'):
            with open(os.path.join(self.app, FOLDER, old), 'wb') as f:
                f.write(b'old\n')
        os.makedirs(os.path.join(self.app, FOLDER, 'inserts'))
        new = ('N.md', 'N-kept-words.md', 'N-check-kept-words.md', 'U-kept-words.md', 'Y.md', 'Y-check.md',
               'Z.md', 'Z-check.md')
        files = members()
        files.update({'instructions/' + n: body(n) for n in new})
        files.update({'docs/retired/' + n: body(n) for n in (
            'N-check-kept-words-before-message-35.md', 'N-kept-words-before-message-35.md',
            'X-check-retired-message-34.md', 'X-retired-message-34.md')})
        files['docs/retired/review-steps-before-message-35.json'] = b'{}\n'
        files['review/close-conversation-fixtures.md'] = body('close')
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertEqual(out.split('\n')[:2], ['instructions: copied 14 files, recorded 7 documents, skipped 3 review files',
                                               'instructions: set aside 5 retired files'])
        self.assertEqual(self.folder(), sorted(COPIED + [n for n in new if n not in COPIED] + ['inserts']))
        self.assertNotIn('X.md', self.folder())
        self.assertNotIn('X-check.md', self.folder())

    def test_one_wrapping_folder_passes(self):
        data = make_zip(members(top='model-work-draft-2/'))
        rc, out = self.intake(self.put_zip(data))
        self.assertEqual(rc, 0, out)
        self.assertEqual(self.folder(), COPIED)

    def test_the_guards_accept_what_it_writes(self):
        self.intake(self.put_zip(make_zip(members())))
        sys.path.insert(0, CHECKS)
        import guardlib
        import g0_kinds
        import g2_copies
        src = guardlib.Source(self.app, 'walk')
        self.assertEqual(g2_copies.instruction_findings(src), [])
        self.assertEqual([f for f in g0_kinds.check(src)[0] if f.path.startswith('server/')], [])

    def test_wrapper_runs_it(self):
        sha = self.put_zip(make_zip(members()))
        r = subprocess.run(['sh', os.path.join(self.app, 'tool', 'import_instructions.sh'),
                            self.zip, sha, LABEL, TABLE], capture_output=True, env=ENV)
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertNotIn(PLACEHOLDER, self.folder())

    def test_the_folder_becomes_exactly_the_zip(self):
        for old in ('C.md', 'settings.md'):
            with open(os.path.join(self.app, FOLDER, old), 'wb') as f:
                f.write(b'old\n')
        os.makedirs(os.path.join(self.app, FOLDER, 'lenses'))
        self.intake(self.put_zip(make_zip(members())))
        self.assertEqual(self.folder(), sorted(COPIED + ['lenses']))

    def test_never_prints_a_member(self):
        rc, out = self.intake(self.put_zip(make_zip(members())))
        self.assertNotIn('placeholder', out)
        self.assertNotIn('Doc one', out)
        self.assertNotIn('limits', out)

    def test_on_main_refused(self):
        subprocess.run(['git', '-C', self.app, 'checkout', '-q', '-b', 'main'], check=True, env=ENV)
        self.refused('on-main')

    def test_bad_hash_refused(self):
        self.refused('bad-hash', sha='ABC')

    def test_hash_mismatch_refused(self):
        self.refused('hash-mismatch', sha='0' * 64)

    def test_bad_label_refused(self):
        self.refused('bad-label', label=' x')
        self.refused('bad-label', label='a\nb')

    def test_bad_settings_name_refused(self):
        for name in ('a/b.json', 'table.csv', 'two words.json', '.hidden.json'):
            self.refused('bad-settings-name', settings=name)

    def test_no_zip_refused(self):
        rc, out = self.intake('0' * 64)
        self.assertEqual((rc, out), (1, 'instructions: refused no-zip\n'))

    def test_not_a_zip_refused(self):
        self.refused('not-a-zip', b'not a zip at all')

    def test_member_paths_refused(self):
        for name in ('/abs.md', 'instructions/../A.md', 'instructions\\A.md', 'instructions//A.md'):
            files = members()
            files[name] = b'x\n'
            self.refused('bad-member-path', make_zip(files))

    def test_symlink_refused(self):
        self.refused('symlink', make_zip(members(), links=('instructions/C.md',)))
        self.refused('symlink', make_zip(members(), links=('review/C.md',)))

    def test_nesting_refused(self):
        files = members()
        files['instructions/deeper/C.md'] = b'x\n'
        self.refused('nested', make_zip(files))
        self.refused('nested', make_zip(files, folders=False))
        self.refused('nested', make_zip(members(top='outer/draft-2/')))
        files = members()
        files['C.md'] = b'x\n'
        self.refused('nested', make_zip(files))
        files = members(top='draft-2/')
        files['C.md'] = b'x\n'
        self.refused('nested', make_zip(files))

    def test_an_empty_nested_folder_refused(self):
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, 'w') as z:
            z.writestr('instructions/deeper/', b'')
            for name, data in members().items():
                z.writestr(name, data)
        self.refused('nested', buf.getvalue())

    def test_a_zip_of_one_folder_is_not_wrapped(self):
        files = {k: v for k, v in members().items() if k.startswith('instructions/')}
        self.refused('documents-not-seven', make_zip(files))

    def test_a_loose_file_alone_refused(self):
        self.refused('nested', make_zip({'C.md': b'x\n'}))

    def test_another_folder_refused(self):
        files = members()
        files['other/C.md'] = b'x\n'
        self.refused('unexpected-member', make_zip(files))

    def test_finder_extras_skipped(self):
        files = members()
        files['__MACOSX/'] = b''
        files['__MACOSX/instructions/._A.md'] = b'\0\xff'
        files['instructions/.DS_Store'] = b'\0\xff'
        files['.DS_Store'] = b'\0\xff'
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        kept = {n: self.read(n) for n in self.folder()}
        shutil.rmtree(os.path.join(self.app, FOLDER))
        os.makedirs(os.path.join(self.app, FOLDER))
        self.intake(self.put_zip(make_zip(members())))
        plain = {n: self.read(n) for n in self.folder()}
        self.assertEqual(sorted(kept), sorted(plain))
        tail = lambda b: b.split(b'\n')[3:]  # noqa: E731
        self.assertEqual(tail(kept.pop('FINGERPRINTS.txt')), tail(plain.pop('FINGERPRINTS.txt')))
        self.assertEqual(kept, plain)

    def test_finder_lookalikes_refused(self):
        files = members()
        files['instructions/__MACOSX/A.md'] = b'x\n'
        self.refused('nested', make_zip(files))
        files = members()
        files['__MACOSXY/A.md'] = b'x\n'
        self.refused('unexpected-member', make_zip(files))
        files = members()
        files['instructions/x.DS_Store'] = b'x\n'
        self.refused('unexpected-member', make_zip(files))

    def test_duplicate_refused(self):
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, 'w') as z:
            for name, data in members().items():
                z.writestr(name, data)
            z.writestr('instructions/A.md', b'again\n')
        self.refused('duplicate-member', buf.getvalue())

    def test_names_differing_only_in_case_refused(self):
        files = members()
        files['instructions/a.md'] = b'x\n'
        self.refused('duplicate-member', make_zip(files))
        files = {'instructions/a.md': b'x\n'}
        files.update(members())
        self.refused('duplicate-member', make_zip(files))

    def test_unicode_twin_document_names_refused(self):
        files = members()
        files['docs/Å.md'] = b'x\n'
        files['docs/Å.md'] = b'x\n'
        self.refused('duplicate-member', make_zip(files))

    def test_draft_two_document_names_pass(self):
        files = {k: v for k, v in members().items() if not k.startswith('docs/')}
        for name in ('model-work-opening-draft-2.md', 'model-work-lens-practice-draft-2.md',
                     'model-work-life-context-and-image-draft-1.md', 'model-work-recurrence-draft-2.md',
                     'model-work-close-draft-2.md', 'calls-and-checks-cohort-0.md',
                     'model-work-rules-pass-cohort-0.md'):
            files['docs/' + name] = body(name)
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertIn('recorded 7 documents', out)

    def test_prose_document_names_pass(self):
        files = members()
        del files['docs/Doc four.md']
        files["docs/Founder's notes (v2).md"] = b'x\n'
        files['docs/Interpretation – Draft 2.md'] = b'x\n'
        files['docs/Svenska åäö.md'] = b'x\n'
        del files['docs/Doc three.md']
        del files['docs/Doc two.md']
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertIn('recorded 7 documents', out)

    def test_too_many_members_refused(self):
        files = members()
        files.update({'review/r%03d.md' % n: b'x\n' for n in range(300)})
        self.refused('too-large', make_zip(files))

    def test_total_size_refused(self):
        files = members()
        files.update({'instructions/s%d.md' % n: b'a' * (900 * 1024) for n in range(10)})
        self.refused('too-large', make_zip(files))

    def test_document_names_checked(self):
        for name in ('docs/ lead.md', 'docs/a\nb.md', 'docs/.hidden.md', 'docs/a\tb.md',
                     'docs/a .md', 'docs/a b.md', 'docs/a​b.md', 'docs/.md', 'docs/ x.md'):
            files = members()
            files[name] = b'x\n'
            self.refused('unexpected-member', make_zip(files))

    def test_the_placeholder_name_refused(self):
        files = members()
        files['instructions/AWAITING-INSTRUCTIONS.md'] = b'x\n'
        self.refused('unexpected-member', make_zip(files))
        self.refused('bad-settings-name', settings='Awaiting-Instructions.md')

    def test_the_same_name_in_two_folders_passes(self):
        files = members()
        files['review/A.md'] = b'x\n'
        rc, out = self.intake(self.put_zip(make_zip(files)))
        self.assertEqual(rc, 0, out)
        self.assertEqual(self.read('A.md'), body('A.md'))

    def test_not_text_refused(self):
        for name in ('instructions/B.md', 'instructions/steps.json', 'docs/Doc one.md'):
            for data in (b'a\0b\n', b'\xff\xfe\n'):
                files = members()
                files[name] = data
                self.refused('not-text', make_zip(files))

    def test_unexpected_members_refused(self):
        for name in ('instructions/notes.txt', 'instructions/x.DS_Store', 'instructions/a.md.docx',
                     'instructions/two words.md', 'instructions/.hidden.md', 'instructions/other.json',
                     'docs/notes.txt', 'docs/.hidden.md'):
            files = members()
            files[name] = b'x\n'
            self.refused('unexpected-member', make_zip(files))

    def test_no_instructions_refused(self):
        files = {k: v for k, v in members().items()
                 if not (k.startswith('instructions/') and k.endswith('.md'))}
        self.refused('no-instructions', make_zip(files))

    def test_documents_not_seven_refused(self):
        # Head's messages 73 and 74: the approved set holds seven documents; five (the draft's) or eight are refused.
        files = members()
        del files['docs/Doc seven.md']
        self.refused('documents-not-seven', make_zip(files))
        files = members()
        for name in ('Doc six.md', 'Doc seven.md'):
            del files['docs/' + name]
        self.refused('documents-not-seven', make_zip(files))
        files = members()
        files['docs/Doc eight.md'] = b'x\n'
        self.refused('documents-not-seven', make_zip(files))

    def test_no_settings_refused(self):
        files = members()
        del files['instructions/' + TABLE]
        self.refused('no-settings', make_zip(files))

    def test_a_table_not_named_refused(self):
        self.refused('unexpected-member', settings='other.json')

    def test_too_large_refused(self):
        files = members()
        files['instructions/B.md'] = b'a' * (1024 * 1024 + 1)
        self.refused('too-large', make_zip(files))

    def test_usage_refused(self):
        rc, out = self.run_intake('--zip', self.zip)
        self.assertEqual((rc, out), (1, 'instructions: refused usage\n'))


if __name__ == '__main__':
    unittest.main()
