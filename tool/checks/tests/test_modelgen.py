# D182: what the model is given that the build makes from the checked
# copies (modelgen.py), and G1's proof of it. Every source here is
# invented: placeholders in the copies' shapes, never a copy's words.
import json
import shutil
import unittest

from helpers import make_tree, run
import g1_words
import guardlib
import modelgen
import test_g1_g2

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


def budget_table():
    rows = ['| %d | %d | len %d |' % (n, min(n, 3), n) for n in range(1, 6)]
    return ('# LP\n\n' + modelgen.BUDGET_HEAD + '\n|---|---|---|\n' + '\n'.join(rows) + '\n').encode('utf-8')


def sources():
    labels = ' / '.join('L%d' % i for i in range(12))
    register = HEADER + 'W13,p,s,x,,m,,,,written,,%s,,\n' % labels + 'W1,p,s,x,,m,must one,never one,,written,,a,b,\n'
    files = {CSV: register.encode('utf-8'), LISTS: lists(), modelgen.OPENING: copy_section(5),
             modelgen.CLOSE: copy_section(9), modelgen.LENS_PRACTICE: budget_table()}
    for i, name in enumerate(modelgen.LENS_NAMES):
        files[modelgen.lens_source(name)] = lens(i, night=i in (6, 7))
    return files


STEP = ('⟨_preface-data.md⟩ ⟨TECH·3 English⟩ ⟨W1 Must⟩ ⟨W1 Never⟩ '
        '⟨D8 item 1 Must⟩ ⟨Close item 8 Fails if⟩ ⟨LP §15.1⟩\n').encode('utf-8')


def made(files):
    return modelgen.generate(lambda p: files[p], {'D.md': STEP})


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

    def test_the_budget_is_lens_practice_table(self):
        budget = json.loads(made(sources())[modelgen.INSERTS_FILE])['budget']
        self.assertEqual(budget['1'], {'lenses': 1, 'length': 'len 1'})
        self.assertEqual(budget['5'], {'lenses': 3, 'length': 'len 5'})

    def test_a_budget_table_out_of_order_refuses(self):
        files = sources()
        files[modelgen.LENS_PRACTICE] = files[modelgen.LENS_PRACTICE].replace(b'| 2 | 2 |', b'| 3 | 2 |')
        with self.assertRaises(modelgen.ModelError) as e:
            made(files)
        self.assertEqual(e.exception.code, 'budget-table-shape')

    def test_a_mark_no_copy_fills_is_left_out(self):
        self.assertNotIn('LP §15.1', json.loads(made(sources())[modelgen.INSERTS_FILE])['marks'])

    def test_lenses_in_w13_order_with_their_night(self):
        lenses = json.loads(made(sources())[modelgen.INSERTS_FILE])['lenses']
        self.assertEqual([l['label'] for l in lenses], ['L%d' % i for i in range(12)])
        self.assertEqual([l['file'] for l in lenses], [n + '.md' for n in modelgen.LENS_NAMES])
        self.assertEqual([i for i, l in enumerate(lenses) if l['night']], [6, 7])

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
