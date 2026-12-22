# The words generator on invented registers and lists, built here from
# placeholder words. No register line appears in this file (R1, R2).
import csv
import io
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

import helpers  # noqa: F401  (puts tool/checks on the path)
import wordsgen
from guardlib import CSV, GENERATED, LINES, LIST_WORDS, LISTS, STRINGS_EN, STRINGS_SV
from guardlib import PENDING_CSV, PENDING_DART, WORDS_XCCONFIG

DOT = '·'
PILCROW = '¶'


def row(handle, status, en='', sv=''):
    f = dict.fromkeys(wordsgen.HEADER, '')
    f.update(handle=handle, status=status, english=en, swedish=sv, flag='a note')
    return [f[h] for h in wordsgen.HEADER]


def table(rows):
    out = io.StringIO(newline='')
    w = csv.writer(out, lineterminator='\n')
    w.writerow(wordsgen.HEADER)
    for r in rows:
        w.writerow(r)
    return out.getvalue().encode('utf-8')


def ios_register(name_en, name_sv, mic_en, mic_sv):
    return table([row('MP' + DOT + '55', 'written', name_en, name_sv),
                  row('EM' + DOT + '3', 'written', mic_en, mic_sv)])


def register(*rows):
    return table([row('MP' + DOT + '55', 'written', 'Name', 'Name'),
                  row('EM' + DOT + '3', 'written', 'mic word', 'mik ord')] + list(rows))


def sect(n, en=None, sv=None, title=' — Title'):
    # One invented section of the lists, in the real file's shape (D36 Q3):
    # a heading, prose, then a marker line and its items for each language.
    en = ['word%d' % n, 'other'] if en is None else en
    sv = ['ord%d' % n, 'annat'] if sv is None else sv
    return ('## TECH%s%d%s\n\n**Checks.** note\n\n**English** here\n\n%s\n**Swedish** here\n\n%s\n---\n\n'
            % (DOT, n, title, ''.join('- %s\n' % w for w in en), ''.join('- %s\n' % w for w in sv)))


def five(custom=None):
    custom = custom or {}
    return ''.join(custom.get(n) or sect(n) for n in range(1, 6))


def lists(body=None):
    return ('# Lists\n\nintro text\n\n' + (five() if body is None else body)).encode('utf-8')


def gen(*rows):
    return wordsgen.generate(register(*rows), lists())


def pending_row(handle, en='pa', sv='pb', status='pending', given='a message'):
    return [handle, 'a place', status, en, sv, given]


def pending(*rows, header=None):
    out = io.StringIO(newline='')
    w = csv.writer(out, lineterminator='\n')
    w.writerow(header or wordsgen.PENDING_HEADER)
    for r in rows:
        w.writerow(r)
    return out.getvalue().encode('utf-8')


def pending_dart(pending_bytes, *rows):
    return wordsgen.generate(register(*rows), lists(), pending_bytes)[PENDING_DART].decode('utf-8')


def lines(*rows):
    return gen(*rows)[LINES].decode('utf-8')


class Pending(unittest.TestCase):
    # D57 Q11, D58 Q11: lines given and approved, not yet filed.
    def refused(self, code, pending_bytes, *rows):
        with self.assertRaises(wordsgen.WordsError) as cm:
            wordsgen.generate(register(*rows), lists(), pending_bytes)
        self.assertEqual((cm.exception.source, cm.exception.code), ('pending', code))
        return cm.exception

    def test_no_pending_file_makes_an_empty_class(self):
        dart = pending_dart(None)
        self.assertIn('(sha256 none)', dart)
        self.assertIn('final class PendingLine {', dart)
        self.assertIn('  static const all = <PendingLine>[];\n}\n', dart)

    def test_pending_lines_are_their_own_type(self):
        body = pending(pending_row('MP' + DOT + '60', 'pa / pc', 'pb / pd'))
        dart = pending_dart(body)
        self.assertIn("  static const MP_60 = PendingLine('MP" + DOT + "60', ['pa', 'pc'], ['pb', 'pd']);",
                      dart)
        self.assertIn('  static const all = <PendingLine>[MP_60];', dart)
        self.assertIn("    if (flavor != 'dev' && flavor != 'founder') return ['[$handle]'];", dart)
        self.assertIn('(sha256 %s)' % wordsgen.sha256(body), dart)
        self.assertNotIn('Line(', dart.replace('PendingLine(', ''))

    def test_a_filed_handle_stops(self):
        filed = row('MP' + DOT + '60', 'written', 'w', 'v')
        e = self.refused('pending-filed', pending(pending_row('MP' + DOT + '60')), filed)
        self.assertEqual(e.row, 2)
        retired = row('MP' + DOT + '61', 'retired')
        self.refused('pending-filed', pending(pending_row('MP' + DOT + '61')), retired)

    def test_each_row_rule_stops(self):
        h = 'MP' + DOT + '60'
        self.refused('bad-header', pending(header=('handle', 'english')))
        self.refused('bad-row', pending(pending_row(h)[:-1]))
        self.refused('bad-handle', pending(pending_row('mp60')))
        self.refused('repeated-handle', pending(pending_row(h), pending_row(h)))
        self.refused('dart-name-clash', pending(pending_row('MP-60')), row('MP' + DOT + '60', 'retired'))
        self.refused('pending-status', pending(pending_row(h, status='written')))
        self.refused('pending-given', pending(pending_row(h, given=' ')))
        self.refused('missing-language', pending(pending_row(h, sv='')))
        self.refused('parts-differ', pending(pending_row(h, 'pa / pc', 'pb')))
        self.refused('pending-slot', pending(pending_row(h, '{n} pa', '{n} pb')))
        self.refused('control-character', pending(pending_row(h, 'p\ta')))
        self.refused('bad-csv', b'handle,"place\n')


class Generator(unittest.TestCase):
    def refused(self, code, csv_bytes=None, lists_bytes=None):
        with self.assertRaises(wordsgen.WordsError) as cm:
            wordsgen.generate(csv_bytes if csv_bytes is not None else register(),
                              lists_bytes if lists_bytes is not None else lists())
        self.assertEqual(cm.exception.code, code)
        return cm.exception

    def test_every_path_generated(self):
        self.assertEqual(sorted(gen()), sorted(GENERATED))

    def test_same_input_same_bytes(self):
        a = gen(row('A' + DOT + '1', 'written', 'x / y', 'x / y'))
        b = gen(row('A' + DOT + '1', 'written', 'x / y', 'x / y'))
        self.assertEqual(a, b)

    def test_line_statuses_make_lines(self):
        out = lines(row('A' + DOT + '1', 'written', 'en', 'sv'),
                    row('A' + DOT + '2', 'written, in its parts', 'a / b', 'c / d'),
                    row('A' + DOT + '3', 'composed (stand-in written)', 'e', 'f'))
        self.assertIn("static const A_1 = Line('A·1', ['en'], ['sv']);", out)
        self.assertIn("static const A_2 = Line('A·2', ['a', 'b'], ['c', 'd']);", out)
        self.assertIn("static const A_3 = Line('A·3', ['e'], ['f'], standIn: true);", out)

    def test_to_rewrite_is_built_as_written(self):
        # The owner, 2026-11-21 (C18-P's import, item 3): a stand-in until
        # rewritten. A sentence still owed stays as written, braces and all.
        out = lines(row('A' + DOT + '1', 'to rewrite', 'en', 'sv'),
                    row('A' + DOT + '2', 'to rewrite', 'a {Still owed.} b', 'c {Ännu inte.} d'),
                    row('A' + DOT + '3', 'to rewrite', '{n} a {Owed.}', '{n} b {Skyldig.}'))
        self.assertIn("static const A_1 = Line('A·1', ['en'], ['sv'], " + 'standIn: true);', out)
        self.assertIn("static const A_2 = Line('A·2', ['a {Still owed.} b'], "
                      + "['c {Ännu inte.} d'], standIn: true);", out)
        self.assertIn("static const _A_3 = Line('A·3', ['{n} a {Owed.}'], "
                      + "['{n} b {Skyldig.}'], standIn: true);", out)
        self.assertIn('static Line A_3({required int n})', out)
        self.refused('missing-language', register(row('A' + DOT + '1', 'to rewrite', 'x', '')))

    def test_an_owed_sentence_only_in_to_rewrite(self):
        self.refused('unknown-slot', register(row('A' + DOT + '1', 'written', 'a {Owed.}', 'b {Skyldig.}')))
        self.refused('unknown-slot', register(row('A' + DOT + '1', 'composed (stand-in written)',
                                                  '{Owed.}', '{Skyldig.}')))
        self.refused('unknown-slot', register(row('A' + DOT + '1', 'to rewrite', '{name}', '{name}')))
        self.refused('owed-differs', register(row('A' + DOT + '1', 'to rewrite', 'a {Owed.}', 'b')))
        self.refused('slots-differ', register(row('A' + DOT + '1', 'to rewrite', '{n} {Owed.}', '{Skyldig.}')))

    def test_waiting_statuses_make_placeholders(self):
        # D109: "English written, Swedish to write" waits, as "to write" does.
        for n, status in enumerate(('to write', 'composed, no stand-in',
                                    'English written, Swedish to write',
                                    'paused: some reason', 'blocked: other reason'), 1):
            out = lines(row('W' + DOT + str(n), status, 'draft', 'draft'))
            self.assertIn("static const W_%d = Line('W·%d', null, null);" % (n, n), out)
            self.assertNotIn('draft', out)
            self.assertNotIn('reason', out)

    def test_english_only_stands_apart_from_lines(self):
        # D188: Cohort 0 reads in English only; the testers' Lines keep the place waiting.
        out = lines(row('W' + DOT + '1', 'English written, Swedish to write', 'aaa / bbb', ''))
        only, _, kept = out.partition('abstract final class Lines {')
        self.assertIn("static const W_1 = Line('W·1', null, null);", kept)
        self.assertNotIn('aaa', kept)
        self.assertIn("static const W_1 = Line('W·1', ['aaa', 'bbb'], null);", only)
        self.assertIn('abstract final class EnglishOnlyLines {', only)
        self.assertIn('static const all = <Line>[W_1];', only)

    def test_english_only_needs_english_and_no_swedish(self):
        both = lines(row('W' + DOT + '1', 'English written, Swedish to write', 'aaa', 'ett'))
        none = lines(row('W' + DOT + '2', 'English written, Swedish to write', '', ''))
        other = lines(row('W' + DOT + '3', 'to write', 'aaa', ''))
        for out in (both, none, other):
            self.assertIn('abstract final class EnglishOnlyLines {\n\n', out)
            self.assertIn('static const all = <Line>[];', out.partition('EnglishOnlyLines')[2])
        self.assertNotIn('ett', both)

    def test_english_only_refuses_a_slot(self):
        self.refused('slots-differ', register(row('A' + DOT + '1', 'English written, Swedish to write', 'a {n}', '')))

    def test_statuses_without_constant(self):
        for status in ('retired', 'no line: by decision', 'no line: prohibition',
                       'merged into EM' + DOT + '3'):
            out = lines(row('N' + DOT + '1', status, 'en', 'sv'))
            self.assertNotIn('N_1', out)

    def test_unknown_status_stops(self):
        e = self.refused('unknown-status', register(row('A' + DOT + '1', 'Written', 'x', 'y')))
        self.assertEqual(e.row, 4)
        self.refused('unknown-status', register(row('A' + DOT + '1', 'pause: x', 'x', 'y')))
        self.refused('unknown-status', register(row('A' + DOT + '1', '', 'x', 'y')))

    def test_merged_into_unknown_handle_stops(self):
        self.refused('merged-unknown', register(row('A' + DOT + '1', 'merged into Z' + DOT + '9')))

    def test_missing_language_stops(self):
        self.refused('missing-language', register(row('A' + DOT + '1', 'written', 'x', '')))
        self.refused('missing-language', register(row('A' + DOT + '1', 'written', ' ', 'y')))

    def test_in_its_parts_may_be_empty_and_has_no_constant(self):
        # D36 Q2: its parts carry the text. Only that status, only both empty.
        out = lines(row('A' + DOT + '1', 'written, in its parts', '', ''),
                    row('A' + DOT + '2', 'written, in its parts', ' ', ' '))
        self.assertNotIn('A_1', out)
        self.assertNotIn('A_2', out)
        self.refused('missing-language', register(row('A' + DOT + '1', 'written, in its parts',
                                                      'x', '')))
        self.refused('missing-language', register(row('A' + DOT + '1', 'written', '', '')))
        self.refused('missing-language', register(row('A' + DOT + '1',
                                                      'composed (stand-in written)', '', '')))

    def test_parts_and_paragraphs(self):
        out = lines(row('A' + DOT + '1', 'written', 'a ' + PILCROW + ' b / c', 'd' + PILCROW + 'e / f'))
        self.assertIn("['a\\n\\nb', 'c'], ['d\\n\\ne', 'f']", out)
        self.refused('parts-differ', register(row('A' + DOT + '1', 'written', 'a / b', 'c')))
        self.refused('empty-part', register(row('A' + DOT + '1', 'written', 'a /  / b', 'c')))
        self.refused('empty-part', register(row('A' + DOT + '1', 'written', PILCROW + ' a', 'c')))

    def test_slash_without_spaces_is_text(self):
        out = lines(row('A' + DOT + '1', 'written', 'a/b', 'c/d'))
        self.assertIn("['a/b'], ['c/d']", out)

    def test_slots(self):
        out = lines(row('S' + DOT + '1', 'written', '{n} x {tradition}', '{tradition} y {n}'),
                    row('S' + DOT + '2', 'written', '{pointed image} / {read image}',
                        '{read image} / {pointed image}'))
        self.assertIn("static const _S_1 = Line(", out)
        self.assertIn("static Line S_1({required int n, required String tradition}) => "
                      "_S_1._fill({'{n}': '$n', '{tradition}': tradition});", out)
        self.assertIn("static Line S_2({required String pointedImage, "
                      "required String readImage})", out)
        self.assertIn('static const all = <Line>[MP_55, EM_3, _S_1, _S_2];', out)

    def test_slot_errors_stop(self):
        self.refused('unknown-slot', register(row('A' + DOT + '1', 'written', '{name}', '{name}')))
        self.refused('unknown-slot', register(row('A' + DOT + '1', 'written', 'a } b', 'c')))
        self.refused('slots-differ', register(row('A' + DOT + '1', 'written', '{n}', 'x')))

    def test_dart_escaping(self):
        out = lines(row('A' + DOT + '1', 'written', "it's $5 \\ ok", 'x'))
        self.assertIn("['it\\'s \\$5 \\\\ ok']", out)

    def test_handle_forms(self):
        # D36 Q1: the register's real forms. Dart name: "·" and "-" as "_".
        out = lines(row('W3', 'written', 'a', 'b'),
                    row('P1', 'written', 'c', 'd'),
                    row('C4-P' + DOT + '2', 'written', 'e', 'f'),
                    row('C125-I' + DOT + '3', 'composed (stand-in written)', 'g', 'h'),
                    row('W3' + DOT + '1', 'to write'))
        for name, handle in (('W3', 'W3'), ('P1', 'P1'), ('C4_P_2', 'C4-P·2'),
                             ('C125_I_3', 'C125-I·3'), ('W3_1', 'W3·1')):
            self.assertIn("static const %s = Line('%s'," % (name, handle), out)

    def test_dart_name_clash_stops(self):
        e = self.refused('dart-name-clash', register(row('A-1', 'written', 'x', 'y'),
                                                     row('A' + DOT + '1', 'written', 'x', 'y')))
        self.assertEqual(e.row, 5)

    def test_register_shape_stops(self):
        self.refused('bad-header', b'handle,status\n')
        bad = register().replace(b'Name,Name,a note', b'Name,Name')
        self.refused('bad-row', bad)
        for handle in ('a' + DOT + '1', 'A--1', 'A-', 'A' + DOT, DOT + '1', 'A' + DOT + '1' + DOT + '2',
                       'A' + DOT + '1-B', 'A 1', ''):
            self.refused('bad-handle', register(row(handle, 'written', 'x', 'y')))
        self.refused('repeated-handle', register(row('EM' + DOT + '3', 'retired')))
        self.refused('control-character', register(row('A' + DOT + '1', 'written', 'a\nb', 'c')))
        self.refused('not-utf8', b'\xff\xfe')

    def test_bad_csv_and_missing_inputs_stop(self):
        e = self.refused('bad-csv', register() + b'"a"b,c\n')
        self.assertGreater(e.row, 0)
        for args, source in (((None, lists()), 'register'), ((register(), None), 'lists')):
            with self.assertRaises(wordsgen.WordsError) as cm:
                wordsgen.generate(*args)
            self.assertEqual((cm.exception.source, cm.exception.code, cm.exception.row),
                             (source, 'missing', 0))

    def test_bom_accepted(self):
        self.assertEqual(wordsgen.generate(b'\xef\xbb\xbf' + register(), lists())[LINES],
                         gen()[LINES].replace(
                             wordsgen.sha256(register()).encode(),
                             wordsgen.sha256(b'\xef\xbb\xbf' + register()).encode()))

    def test_flag_is_ignored(self):
        out = lines(row('A' + DOT + '1', 'written', 'x', 'y'))
        self.assertNotIn('a note', out)

    def test_ios_files(self):
        out = gen()
        xc = out[WORDS_XCCONFIG].decode('utf-8')
        self.assertIn('\nWORDS_APP_NAME = Name\nWORDS_MIC_USAGE = mic word\n', xc)
        self.assertTrue(out[STRINGS_EN].decode('utf-8').endswith(
            '"NSMicrophoneUsageDescription" = "mic word";\n'))
        self.assertTrue(out[STRINGS_SV].decode('utf-8').endswith(
            '"NSMicrophoneUsageDescription" = "mik ord";\n'))

    def test_strings_escaping(self):
        out = wordsgen.generate(ios_register('Name', 'Name', 'a "b" \\ c', 'd'), lists())
        self.assertTrue(out[STRINGS_EN].decode('utf-8').endswith('= "a \\"b\\" \\\\ c";\n'))

    def ios(self, name_en, name_sv, mic):
        return ios_register(name_en, name_sv, mic, mic)

    def test_ios_lines_checked(self):
        self.refused('name-languages-differ', self.ios('Name', 'Namn', 'mic'))
        self.refused('ios-line-parts', self.ios('Name', 'Name', 'a / b'))
        self.refused('ios-line-parts', self.ios('Name', 'Name', '{n} x'))
        self.refused('ios-line-paragraphs', self.ios('Name', 'Name', 'a ' + PILCROW + ' b'))
        self.refused('xcconfig-unsafe', self.ios('Name', 'Name', 'a // b'))
        self.refused('xcconfig-unsafe', self.ios('Na$(X)', 'Na$(X)', 'mic'))
        missing = ios_register('Name', 'Name', 'mic', 'mic').replace(b'written,,Name,Name',
                                                                     b'to write,,,')
        self.refused('ios-line-missing', missing)

    def test_lists(self):
        # D36 Q3: ten constants, one per section and language.
        out = gen()[LIST_WORDS].decode('utf-8')
        self.assertIn("  static const tech1En = <String>['word1', 'other'];\n", out)
        self.assertIn("  static const tech1Sv = <String>['ord1', 'annat'];\n", out)
        self.assertIn("  static const tech5En = <String>['word5', 'other'];\n", out)
        self.assertIn("  static const tech5Sv = <String>['ord5', 'annat'];\n", out)
        self.assertEqual(out.count('static const'), 10)

    def test_lists_ignore_other_lines(self):
        body = five() + 'trailing prose\n*italic note*\n---\n'
        out = wordsgen.generate(register(), lists(body))[LIST_WORDS].decode('utf-8')
        for hidden in ('prose', 'italic', 'Title', 'note', 'here'):
            self.assertNotIn(hidden, out)
        self.assertEqual(out.count('static const'), 10)

    def test_prose_closes_a_list_and_a_later_item_stops(self):
        # D37: after a marker, a non-blank line that is not an item closes
        # that list; a later "- " item in the section is then unexpected.
        def shape(body):
            return self.refused('lists-shape', lists_bytes=lists(body))
        shape(five({5: sect(5) + '**Note.** see below\n- noteword\n'}))
        shape(five({3: '## TECH' + DOT + '3 — T\n**English**\n- a\nprose\n- b\n'
                       '**Swedish**\n- c\n'}))
        shape(five({3: sect(3) + '---\n- late\n'}))
        # Blank lines between items do not close a list.
        spaced = '## TECH' + DOT + '3 — T\n**English**\n- a\n\n  \n- b\n**Swedish**\n- c\n'
        out = wordsgen.generate(register(), lists(five({3: spaced})))[LIST_WORDS].decode('utf-8')
        self.assertIn("static const tech3En = <String>['a', 'b'];", out)
        self.assertIn("static const tech3Sv = <String>['c'];", out)

    def test_item_like_lines_stop_never_dropped(self):
        # D38: a line that looks like an item but is not a valid "- word"
        # item stops the generator, in a section or under a marker.
        def shape(body):
            return self.refused('lists-shape', lists_bytes=lists(body))
        for bad in ('  - b', '\t- b', '-x', '-', '--x', '* b', '  * b', '+ b', '  + b'):
            shape(five({3: sect(3) + bad + '\n'}))                         # after the lists
            shape(five({3: sect(3).replace('**English** here\n',
                                           '**English** here\n' + bad + '\n')}))  # under a marker
            shape(five({3: '## TECH' + DOT + '3 — T\n' + bad + '\n**English**\n- a\n'
                           '**Swedish**\n- c\n'}))                          # before a marker
        shape(bad + '\n' + five())                                          # in the introduction
        # Prose that only resembles a bullet is still prose: rules, bold
        # and italic lines, a dash that is a long dash.
        prose = '---\n-----\n**Bold.** x\n*italic note*\n***\n— long dash\n'
        out = wordsgen.generate(register(), lists(five({3: sect(3) + prose})))[LIST_WORDS]
        self.assertIn("static const tech3En = <String>['word3', 'other'];", out.decode('utf-8'))

    def test_lists_shape_stops(self):
        def shape(body):
            return self.refused('lists-shape', lists_bytes=lists(body))
        shape(''.join(sect(n) for n in range(1, 5)))                      # four sections
        shape(''.join(sect(n) for n in (2, 1, 3, 4, 5)))                  # out of order
        shape(five() + '## Notes\n')                                      # a sixth, other section
        shape(five({3: '## TECH' + DOT + '3\n**English**\n- a\n**Swedish**\n- b\n'}))  # no title
        shape(five({3: sect(3, title=' - Title')}))                       # hyphen for the dash
        shape(five({3: sect(3) + '### sub\n'}))                           # a deeper heading
        shape(five() + '# Again\n')                                       # a second level-1 title
        shape(five({3: '## TECH' + DOT + '3 — T\n- a\n**English**\n- b\n**Swedish**\n- c\n'}))
        shape('- stray\n' + five())                                       # an item in the intro
        shape('**English** x\n- a\n' + five())                            # a marker in the intro
        shape(five({3: sect(3) + '**English**\n- x\n'}))                  # a second marker
        shape(five({3: '## TECH' + DOT + '3 — T\n**English**\n- a\n'}))   # no Swedish
        shape(five({3: sect(3, en=[])}))                                  # an empty list
        shape(five({3: sect(3, en=[''])}))                                # an empty item
        shape(five({3: sect(3, sv=['a\x01b'])}))                          # a control character
        e = shape(five({3: sect(3) + '### sub\n'}))
        self.assertGreater(e.row, 0)


class Command(unittest.TestCase):
    def setUp(self):
        self.root = tempfile.mkdtemp(prefix='wordsgen-')
        for path, data in ((CSV, register()), (LISTS, lists())):
            os.makedirs(os.path.join(self.root, os.path.dirname(path)), exist_ok=True)
            with open(os.path.join(self.root, path), 'wb') as f:
                f.write(data)

    def tearDown(self):
        shutil.rmtree(self.root)

    def run_gen(self, *args):
        script = os.path.join(helpers.CHECKS, 'wordsgen.py')
        r = subprocess.run([sys.executable, '-I', '-B', script, '--root', self.root] + list(args),
                           capture_output=True)
        return r.returncode, r.stdout.decode()

    def test_write_then_check(self):
        self.assertEqual(self.run_gen('--check')[0], 1)
        rc, out = self.run_gen('--write')
        self.assertEqual(rc, 0, out)
        for path in GENERATED:
            self.assertIn('wordsgen: wrote ' + path, out)
        self.assertIn('wordsgen: status "written" 2', out)
        self.assertEqual(self.run_gen('--check'), (0, 'wordsgen: up to date\n'))
        with open(os.path.join(self.root, STRINGS_SV), 'ab') as f:
            f.write(b'\n')
        rc, out = self.run_gen('--check')
        self.assertEqual(rc, 1)
        self.assertIn('wordsgen: differs ' + STRINGS_SV, out)

    def test_summary_hides_free_text(self):
        with open(os.path.join(self.root, CSV), 'wb') as f:
            f.write(register(row('A' + DOT + '1', 'paused: hidden reason')))
        rc, out = self.run_gen('--write')
        self.assertEqual(rc, 0, out)
        self.assertIn('wordsgen: status "paused:" 1', out)
        self.assertIn('wordsgen: list words 20', out)
        self.assertNotIn('hidden', out)

    def test_refusal_names_code_and_row_only(self):
        with open(os.path.join(self.root, CSV), 'wb') as f:
            f.write(register(row('A' + DOT + '1', 'secret status')))
        rc, out = self.run_gen('--write')
        self.assertEqual((rc, out), (1, 'wordsgen: refused register unknown-status row 4\n'))
        self.assertFalse(os.path.exists(os.path.join(self.root, LINES)))

    def test_symlinked_input_is_treated_as_missing(self):
        path = os.path.join(self.root, CSV)
        real = path + '.real'
        os.replace(path, real)
        os.symlink(real, path)
        self.assertEqual(self.run_gen('--check'), (1, 'wordsgen: refused register missing row 0\n'))

    def test_pending_file_is_read_from_root(self):
        with open(os.path.join(self.root, PENDING_CSV), 'wb') as f:
            f.write(pending(pending_row('MP' + DOT + '60')))
        rc, out = self.run_gen('--write')
        self.assertEqual(rc, 0, out)
        self.assertIn('wordsgen: pending lines 1', out)
        with open(os.path.join(self.root, PENDING_DART), 'rb') as f:
            self.assertIn(b'static const MP_60 = PendingLine(', f.read())
        with open(os.path.join(self.root, PENDING_CSV), 'wb') as f:
            f.write(pending(pending_row('MP' + DOT + '60', status='filed')))
        self.assertEqual(self.run_gen('--check'), (1, 'wordsgen: refused pending pending-status row 2\n'))

    def test_usage(self):
        self.assertEqual(self.run_gen()[0], 1)
        self.assertEqual(self.run_gen('--write', '--check')[0], 1)


if __name__ == '__main__':
    unittest.main()
