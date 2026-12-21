# D182: what the model is given that the build makes from the checked
# copies (modelgen.py), and G1's proof of it. Every source here is
# invented: placeholders in the copies' shapes, never a copy's words.
import json
import shutil
import unittest
from unittest import mock

from helpers import make_tree, run
import g1_words
import guardlib
import modelgen
import test_g1_g2
import wordsgen

CSV = 'app/assets/words/places-register.csv'
LISTS = 'app/assets/words/founder-lists-for-technology.md'
HEADER = 'handle,place,source,screen,also_on,moment,must,never,length,status,draft,english,swedish,flag\n'


def lists():
    out = ['# lists', '']
    for n in range(1, 6):
        out += ['## TECH·%d — t%d' % (n, n), '', '**English** (2):', '', '- e%da' % n, '- e%db' % n, '',
                '**Swedish** (1):', '', '- s%d' % n, '']
    return '\n'.join(out).encode('utf-8')


def lens(n, night):
    head = '**Yes, of a kind.**' if night else '**Not established.**'
    sections = ['# Lens file — n%d' % n]
    for k in range(1, 13):
        body = head if k == 10 else 'body %d of %d' % (k, n)
        sections += ['', '## %d. Heading %d' % (k, k), '', body]
    return ('\n'.join(sections) + '\n').encode('utf-8')


def copy_section(n):
    items = ['%d. **Place %d.** *Must:* m%d a\n   b. *Fails if:* f%d.' % (i, i, i, i) for i in range(1, n + 1)]
    return ('# Doc\n\n## Copy the founder must write\n\nIntro.\n\n' + '\n'.join(items) + '\n\n---\n').encode('utf-8')


ADDS = {'talmudic': ('NAMES', '**The stance answer**, a.'), 'biblical': ('NAMES', '**The asking answer — alone.** b'),
        'sufi': ('NAMES', '**The bridge answer — c**'), 'artemidorus': ('NAMES', '**Nothing — neither.** d')}


def waking_table():
    row = '| lens-%s.md (0000) | **%s** ' '| k | c | `s` | %s |'
    rows = [row % ((n,) + ADDS.get(n, ('DOES NOT', 'Nothing.'))) for n in modelgen.LENS_NAMES + ('other',)]
    head = '| File | VALUE ' '| Kind | c | s | a |\n|---|\n'
    after = '\n\n## The count\n\n' '| lens-x.md (1) | **NAMES** | z |\n'
    return ('# Pass\n\n' + modelgen.WAKING_HEADING + '\n\n' + head + '\n'.join(rows) + after).encode('utf-8')


def sources():
    labels = ' / '.join('L%d' % i for i in range(12))
    register = HEADER + 'W13,p,s,x,,m,,,,written,,%s,,\n' % labels + 'W1,p,s,x,,m,must one,never one,,written,,a,b,\n'
    files = {CSV: register.encode('utf-8'), LISTS: lists(), modelgen.OPENING: copy_section(5),
             modelgen.CLOSE: copy_section(9), modelgen.WAKING: waking_table()}
    for i, name in enumerate(modelgen.LENS_NAMES):
        files[modelgen.lens_source(name)] = lens(i, night=i in (6, 7))
    return files


STEP = ('⟨_preface-data.md⟩ ⟨TECH·3 English⟩ ⟨W1 Must⟩ ⟨W1 Never⟩ '
        '⟨D8 item 1 Must⟩ ⟨Close item 8 Fails if⟩ ⟨LP §15.1⟩\n').encode('utf-8')


LESS_STEP = ('⟨_preface-data.md⟩ ⟨' + modelgen.TECH_LESS + '⟩ ⟨TECH·3 English⟩\n').encode('utf-8')


def floors_table(words):
    # A table of invented shape: only the floor the generator reads, worded as the table words it.
    text = ("TECH·3 in the night's language, " 'less its five in-the-night time words: %s ' '(and their Swedish forms: s)') % words
    return json.dumps({'floors': {'TECH3': {'words': text}}})


def made(files):
    return modelgen.generate(lambda p: files[p], {'D.md': STEP}, files.get(guardlib.PENDING_LISTS_CSV))


PHEAD = 'list,group,word,language\n'


def pending_made(body, files=None):
    files = files if files is not None else sources()
    files[guardlib.PENDING_LISTS_CSV] = body.encode('utf-8') if isinstance(body, str) else body
    return json.loads(made(files)[modelgen.INSERTS_FILE])['pending']


def pending_refused(body):
    try:
        pending_made(body)
    except modelgen.ModelError as e:
        return e.code
    return None


def tree():
    files = sources()
    files[guardlib.INSTRUCTIONS + 'D.md'] = STEP
    files.update(made(files))
    return files


def findings(files):
    root = make_tree(files)
    try:
        return sorted(f.key() for f in g1_words.model_findings(guardlib.Source(root, 'walk')))
    finally:
        shutil.rmtree(root)


class PendingLists(unittest.TestCase):
    # Head's message 54, item 6; D192: the list words not yet filed, written by the owner in
    # pending-lists.csv (list, group, word, language), reach the server's inserts under their
    # list and group, in their two languages. The words in these tests are placeholders (R1).
    def test_no_file_is_no_pending_words(self):
        self.assertEqual(json.loads(made(sources())[modelgen.INSERTS_FILE])['pending'], {})

    def test_the_header_alone_is_no_pending_words(self):
        self.assertEqual(pending_made(PHEAD), {})

    def test_rows_are_kept_by_list_and_group_and_language_in_order(self):
        body = (PHEAD + 'TECH·5,,pw1,en\nTECH·5,,pw2,en\nTECH·5,,ps1,sv\nTECH·6,nothing,pn1,en\n'
                'TECH·6,fillers,pf1,en\nTECH·6,fillers,pf2,sv\nTECH·6,thanks,pt1,en\nTECH·7,,p71,en\n'
                'TECH·8,,p81,en\nTECH·9,mood,p91,en\n')
        self.assertEqual(pending_made(body), {
            'TECH·5': {'en': ['pw1', 'pw2'], 'sv': ['ps1']},
            'TECH·6 fillers': {'en': ['pf1'], 'sv': ['pf2']},
            'TECH·6 nothing': {'en': ['pn1'], 'sv': []},
            'TECH·6 thanks': {'en': ['pt1'], 'sv': []},
            'TECH·7': {'en': ['p71'], 'sv': []},
            'TECH·8': {'en': ['p81'], 'sv': []},
            'TECH·9 mood': {'en': ['p91'], 'sv': []},
        })

    def test_a_word_may_hold_a_comma_in_quotes(self):
        self.assertEqual(pending_made(PHEAD + 'TECH·5,,"a, b",en\n'), {'TECH·5': {'en': ['a, b'], 'sv': []}})

    def test_a_file_not_of_the_shape_refuses(self):
        self.assertEqual(pending_refused(b'\xff\xfe'), 'pending-lists-not-text')
        self.assertEqual(pending_refused(''), 'pending-lists-header')
        self.assertEqual(pending_refused('list,word,language\n'), 'pending-lists-header')
        self.assertEqual(pending_refused(PHEAD + 'TECH·5,,pw1\n'), 'pending-lists-row')
        self.assertEqual(pending_refused(PHEAD + 'TECH·5,,"pw1,en\n'), 'pending-lists-csv')

    def test_a_row_not_allowed_refuses(self):
        for row, code in (('TECH·4,,pw1,en', 'pending-lists-list'), ('TECH·10,,pw1,en', 'pending-lists-list'),
                          ('TECH·5,x,pw1,en', 'pending-lists-group'), ('TECH·6,,pw1,en', 'pending-lists-group'),
                          ('TECH·6,other,pw1,en', 'pending-lists-group'), ('TECH·7,A b,pw1,en', 'pending-lists-group'),
                          ('TECH·5,,pw1,fr', 'pending-lists-language'), ('TECH·5,,pw1,EN', 'pending-lists-language'),
                          ('TECH·5,, ,en', 'pending-lists-word'), ('TECH·5,,,en', 'pending-lists-word'),
                          ('TECH·5,,a\x07b,en', 'pending-lists-word'), ('TECH·5,, pw1,en', 'pending-lists-word'),
                          ('TECH·5,,pw1 ,en', 'pending-lists-word')):
            self.assertEqual(pending_refused(PHEAD + row + '\n'), code, row)

    def test_a_word_twice_in_a_list_refuses_whatever_its_case(self):
        self.assertEqual(pending_refused(PHEAD + 'TECH·5,,pw1,en\nTECH·5,,PW1,en\n'), 'pending-lists-repeat')
        # The same word in the other language, or in another list, is another word.
        pending_made(PHEAD + 'TECH·5,,pw1,en\nTECH·5,,pw1,sv\nTECH·7,,pw1,en\n')

    def test_a_word_the_filed_list_holds_refuses_so_that_filing_retires_it(self):
        self.assertEqual(pending_refused(PHEAD + 'TECH·5,,E5A,en\n'), 'pending-lists-filed')
        self.assertEqual(pending_refused(PHEAD + 'TECH·5,,s5,sv\n'), 'pending-lists-filed')


class Generate(unittest.TestCase):
    def test_marks_are_copied_word_for_word(self):
        out = json.loads(made(sources())[modelgen.INSERTS_FILE])
        self.assertEqual(out['marks'], {
            'TECH·3 English': 'e3a, e3b',
            'W1 Must': 'must one',
            'W1 Never': 'never one',
            'D8 item 1 Must': 'm1 a b.',
            'Close item 8 Fails if': 'f8.',
        })

    def test_no_budget_is_made_any_more(self):
        self.assertNotIn('budget', json.loads(made(sources())[modelgen.INSERTS_FILE]))

    def less_made(self, table):
        files = sources()
        if table is not None:
            files[modelgen.TABLE_FILE] = table.encode('utf-8') if isinstance(table, str) else table
        return json.loads(modelgen.generate(lambda p: files[p], {'D.md': LESS_STEP}, None)[modelgen.INSERTS_FILE])['marks']

    def test_the_list_less_its_time_words_is_the_table_s_five_taken_off(self):
        marks = self.less_made(floors_table('e3a, x2, x3, x4, x5'))
        self.assertEqual(marks[modelgen.TECH_LESS], 'e3b')
        self.assertEqual(marks['TECH·3 English'], 'e3a, e3b')

    def test_a_time_word_the_list_lacks_takes_nothing_off(self):
        self.assertEqual(self.less_made(floors_table('x1, x2, x3, x4, x5'))[modelgen.TECH_LESS], 'e3a, e3b')

    def test_the_time_words_match_whatever_the_case(self):
        self.assertEqual(self.less_made(floors_table('E3A, x2, x3, x4, x5'))[modelgen.TECH_LESS], 'e3b')

    def test_the_time_words_are_not_read_where_no_step_wants_them(self):
        files = sources()
        self.assertNotIn(modelgen.TECH_LESS, json.loads(made(files)[modelgen.INSERTS_FILE])['marks'])

    def test_the_time_words_refuse_where_the_table_is_missing_or_misworded(self):
        for table, code in ((None, 'time-words-missing'), ('{', 'time-words-missing'), ('{}', 'time-words-missing'),
                            (b'\xff', 'time-words-not-text'), (floors_table('a, b, c, d'), 'time-words-shape'),
                            (floors_table('a, b, c, d, e, f'), 'time-words-shape'),
                            (floors_table('a, b, , d, e'), 'time-words-shape'),
                            (json.dumps({'floors': {'TECH3': {'words': 'no time words here'}}}), 'time-words-shape')):
            with self.assertRaises(modelgen.ModelError, msg=code) as e:
                self.less_made(table)
            self.assertEqual(e.exception.code, code)

    def test_a_mark_no_copy_fills_is_left_out(self):
        self.assertNotIn('LP §15.1', json.loads(made(sources())[modelgen.INSERTS_FILE])['marks'])

    def test_lenses_in_w13_order_with_their_night(self):
        lenses = json.loads(made(sources())[modelgen.INSERTS_FILE])['lenses']
        self.assertEqual([l['label'] for l in lenses], ['L%d' % i for i in range(12)])
        self.assertEqual([l['file'] for l in lenses], [n + '.md' for n in modelgen.LENS_NAMES])
        self.assertEqual([i for i, l in enumerate(lenses) if l['night']], [6, 7])

    def test_waking_is_the_pass_table_answer(self):
        lenses = json.loads(made(sources())[modelgen.INSERTS_FILE])['lenses']
        got = {l['file']: l['waking'] for l in lenses if l['waking'] is not None}
        self.assertEqual(got, {'talmudic.md': 'stance', 'biblical.md': 'asking', 'sufi.md': 'bridge'})
        self.assertEqual(len(lenses), 12)

    def waking_refuses(self, old, new, code):
        files = sources()
        files[modelgen.WAKING] = files[modelgen.WAKING].replace(old, new, 1)
        with self.assertRaises(modelgen.ModelError) as e:
            made(files)
        self.assertEqual(e.exception.code, code)

    def test_a_waking_answer_unknown_refuses(self):
        self.waking_refuses(b'**The stance answer**', b'**The station answer**', 'waking-answer-unknown')

    def test_a_waking_answer_off_a_names_row_refuses(self):
        self.waking_refuses(b'**NAMES** | k | c | `s` | **The asking', b'**DOES NOT** | k | c | `s` | **The asking',
                            'waking-table-shape')

    def test_a_waking_row_not_six_cells_refuses(self):
        self.waking_refuses(b'| k | c | `s` | **The bridge', b'| k | `s` | **The bridge', 'waking-table-shape')

    def test_a_lens_without_its_waking_row_refuses(self):
        self.waking_refuses(b'| lens-advaita.md', b'| lens-advaita2.md', 'waking-row-missing')

    def test_a_lens_with_two_waking_rows_refuses(self):
        self.waking_refuses(b'| lens-other.md', b'| lens-sufi.md', 'waking-row-twice')

    def test_no_waking_table_refuses(self):
        self.waking_refuses(modelgen.WAKING_HEADING.encode('utf-8'), b'## A table', 'waking-table-missing')

    def test_nothing_is_empty_until_tech_6_is_filed(self):
        self.assertEqual(json.loads(made(sources())[modelgen.INSERTS_FILE])['nothing'], [])

    def test_nothing_is_the_filed_list_in_both_languages(self):
        real = wordsgen.read_lists
        with mock.patch.object(wordsgen, 'read_lists', lambda data: real(data) + [('TECH·6', ['n1', 'n2'], ['s1'])]):
            got = json.loads(made(sources())[modelgen.INSERTS_FILE])['nothing']
        self.assertEqual(got, ['n1', 'n2', 's1'])

    def night_of(self, opening):
        files = sources()
        old = files[modelgen.lens_source('sufi')]
        files[modelgen.lens_source('sufi')] = old.replace(b'**Not established.**', opening.encode('utf-8'))
        lenses = json.loads(made(files)[modelgen.INSERTS_FILE])['lenses']
        return [l['night'] for l in lenses if l['file'] == 'sufi.md'][0]

    # Head's message 57: the arc flag is yes only where section 10's first
    # bold sentence begins "Yes"; every other opening the files hold is no;
    # an opening none of them has refuses, so a new file is never guessed.
    def test_the_arc_flag_is_yes_only_where_section_10_begins_yes(self):
        self.assertTrue(self.night_of('**Yes — sourced.** more'))
        for opening in ('**Not established, and probably not.**', '**Of the parts of one dream, yes; of two, no.**',
                        '**Partly established, of a kind.**', '**Across nights, yes; within one, no.**',
                        '**No account of the night; of the hour.**', '**Not established as to relations.**'):
            self.assertFalse(self.night_of(opening), opening)

    def test_a_section_10_with_an_unknown_opening_refuses(self):
        for opening in ('**Perhaps.**', 'Yes, plain', '**yes**', '**Mostly yes.**'):
            with self.assertRaises(modelgen.ModelError) as e:
                self.night_of(opening)
            self.assertEqual(e.exception.code, 'lens-night-unknown', opening)

    def test_a_lens_file_holds_sections_3_4_5_6_11_alone(self):
        text = made(sources())[guardlib.LENSES + 'sufi.md'].decode('utf-8')
        heads = [l for l in text.split('\n') if l.startswith('## ')]
        self.assertEqual(heads, ['## 3. Heading 3', '## 4. Heading 4', '## 5. Heading 5', '## 6. Heading 6',
                                 '## 11. Heading 11'])
        self.assertTrue(text.startswith('# L5\n\n'))
        self.assertNotIn('body 7 of', text)

    def test_a_lens_missing_a_section_refuses(self):
        files = sources()
        files[modelgen.lens_source('sufi')] = files[modelgen.lens_source('sufi')].replace(b'## 6. ', b'## 66. ')
        with self.assertRaises(modelgen.ModelError) as e:
            made(files)
        self.assertEqual(e.exception.code, 'lens-section-missing')

    def test_labels_not_twelve_refuse(self):
        files = sources()
        files[CSV] = files[CSV].replace(b' / L11', b'')
        with self.assertRaises(modelgen.ModelError) as e:
            made(files)
        self.assertEqual(e.exception.code, 'labels-shape')

    def test_a_copy_item_without_its_parts_refuses(self):
        files = sources()
        files[modelgen.OPENING] = files[modelgen.OPENING].replace(b'*Fails if:* f1', b'f1')
        with self.assertRaises(modelgen.ModelError) as e:
            made(files)
        self.assertEqual(e.exception.code, 'copy-item-shape')


class G1Model(unittest.TestCase):
    def test_outputs_as_made_pass(self):
        self.assertEqual(findings(tree()), [])

    def test_no_copies_and_no_outputs_pass(self):
        self.assertEqual(findings({}), [])

    # D192: G1 makes the inserts from the owner's pending list words too.
    def test_pending_words_are_in_the_inserts_g1_proves(self):
        files = tree()
        files[guardlib.PENDING_LISTS_CSV] = (PHEAD + 'TECH·5,,pw1,en\n').encode('utf-8')
        self.assertEqual(findings(files), [(modelgen.INSERTS_FILE, 0, 'model-generated-differs')])
        files.update(made(files))
        self.assertEqual(findings(files), [])

    def test_a_pending_file_not_of_the_shape_is_refused(self):
        files = tree()
        files[guardlib.PENDING_LISTS_CSV] = b'list,word\n'
        self.assertEqual(findings(files), [(modelgen.INSERTS_FILE, 0, 'model-generator-refused:pending-lists-header')])

    def test_an_output_changed_is_refused(self):
        files = tree()
        files[modelgen.INSERTS_FILE] = files[modelgen.INSERTS_FILE].replace(b'must one', b'must 1')
        self.assertIn((modelgen.INSERTS_FILE, 0, 'model-generated-differs'), findings(files))

    def test_an_output_missing_is_refused(self):
        files = tree()
        del files[guardlib.LENSES + 'sufi.md']
        self.assertIn((guardlib.LENSES + 'sufi.md', 0, 'model-generated-missing'), findings(files))

    def test_another_file_beside_them_is_refused(self):
        files = tree()
        files[guardlib.INSERTS + 'other.json'] = b'{}\n'
        self.assertIn((guardlib.INSERTS + 'other.json', 0, 'model-unknown-file'), findings(files))

    def test_a_copy_missing_is_refused(self):
        files = tree()
        del files[modelgen.CLOSE]
        self.assertIn((modelgen.CLOSE, 0, 'model-source-missing'), findings(files))

    def test_the_waking_pass_missing_is_refused(self):
        files = tree()
        del files[modelgen.WAKING]
        self.assertIn((modelgen.WAKING, 0, 'model-source-missing'), findings(files))

    def test_a_step_mark_added_needs_its_insert(self):
        files = tree()
        files[guardlib.INSTRUCTIONS + 'D.md'] = STEP + '⟨W1 Must⟩ ⟨TECH·4 English⟩'.encode('utf-8')
        self.assertIn((modelgen.INSERTS_FILE, 0, 'model-generated-differs'), findings(files))


    def test_g1_runs_it_on_the_whole_tree(self):
        files = test_g1_g2.armed()
        files[modelgen.OPENING] = copy_section(5)
        found, _ = run(g1_words, files)
        self.assertIn((modelgen.CLOSE, 0, 'model-source-missing'), found)

if __name__ == '__main__':
    unittest.main()
