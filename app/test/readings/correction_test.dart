// The correction (step B; head's message 42): the operations the model
// answers with, each checked and applied on its own, in order, on the
// mirror's boxes; the wire's strict reading of the answer; and the session's
// one send. Every word here is an invented placeholder (R2).
import 'dart:async';
import 'dart:convert';
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/correction.dart';
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/readings.dart';

import '../fixtures.dart';
import '../journal/memory_journal_files.dart';
import '../journal/zones.dart';
import 'readings_test.dart' show FakeServer;

const _call = {'step': 'mirror', 'model': 'stand-in-mirror', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 0};

void main() {
  final beta = 'Ab0' * 16;

  // The boxes and the words left, after [ops] applied to [dreams].
  ({List<String> dreams, List<String> unplaced}) apply(
    List<String> dreams,
    String utterance,
    List<Op> ops, {
    bool add = false,
  }) => applyOps(dreams, utterance, ops, applyAdd: add);

  group('the anchor, as step A and the correction find it', () {
    test('found exactly once, whitespace runs matching whitespace runs', () {
      final m = anchorIn('the  heron\n stood here', 'heron stood');
      expect(m?.start, 5);
      expect(m?.end, 17);
      expect(anchorIn('a heron stood', 'heron stood')?.start, 2);
    });

    test('found twice, overlapping included, is not found', () {
      expect(anchorIn('one two. one two', 'one two'), isNull);
      expect(anchorIn('aa aa aa', 'aa aa'), isNull);
      expect(anchorIn('a heron', 'owl'), isNull);
    });

    test('empty, or with whitespace at an edge, is no anchor', () {
      for (final phrase in ['', ' ', ' heron', 'heron ', '\nheron']) {
        expect(anchorIn('a heron stood', phrase), isNull, reason: '[$phrase]');
      }
    });

    test('the phrase is plain words: nothing in it is a pattern', () {
      expect(anchorIn('who? (maybe) so', '(maybe)')?.start, 5);
      expect(anchorIn('axb a.b', 'a.b')?.start, 4);
    });

    test('exact to the code point: case and marks count', () {
      expect(anchorIn('a Heron stood', 'heron'), isNull);
      expect(anchorIn('café noir', 'cafe noir'), isNull);
      expect(anchorIn('café noir', 'café noir')?.start, 0);
    });

    test('a start: never the first character, only after whitespace', () {
      expect(startOf('a heron stood', 'heron', 1), 2);
      expect(startOf('heron stood', 'heron', 1), isNull);
      expect(startOf('a heron stood', 'eron', 1), isNull);
      expect(startOf('a heron stood', 'heron', 3), isNull);
      expect(startOf('heron stood', 'heron', 0), isNull);
    });

    test('a start never begins with a mark or a joiner', () {
      expect(startOf('cat \u0301dog', '\u0301dog', 1), isNull);
      expect(startOf('a \u200Dx', '\u200Dx', 1), isNull);
      expect(startOf('a \u{1F3FD}x', '\u{1F3FD}x', 1), isNull);
      expect(startOf('a \u{1F468}x', '\u{1F468}x', 1), 2);
    });
  });

  group('split', () {
    const dream = 'the heron stood on the stairs and the clock was loud';

    test('cuts immediately before the phrase; both parts trimmed', () {
      final r = apply([dream, 'next'], 'x', [SplitOp(dream: 1, before: 'and the clock')]);
      expect(r.dreams, ['the heron stood on the stairs', 'and the clock was loud', 'next']);
      expect(r.unplaced, isEmpty);
    });

    test('a dream with whitespace at its end gives two trimmed parts', () {
      expect(apply(['one two three  \n'], 'x', [SplitOp(dream: 1, before: 'three')]).dreams, ['one two', 'three']);
    });

    test('whitespace runs match whitespace runs', () {
      final r = apply(['one two  three\nfour five'], 'x', [SplitOp(dream: 1, before: 'three four')]);
      expect(r.dreams, ['one two', 'three\nfour five']);
    });

    test('a phrase found twice is no cut', () {
      final r = apply(['a door. a door.'], 'x', [SplitOp(dream: 1, before: 'a door.')]);
      expect(r.dreams, ['a door. a door.']);
      expect(r.unplaced, isEmpty);
    });

    test('a phrase at the very start is no cut', () {
      expect(apply([dream], 'x', [SplitOp(dream: 1, before: 'the heron stood')]).dreams, [dream]);
    });

    test('a phrase not after whitespace is no cut', () {
      expect(apply([dream], 'x', [SplitOp(dream: 1, before: 'lock was loud')]).dreams, [dream]);
    });

    test('a phrase missing, empty or padded is no cut', () {
      for (final before in ['the owl', '', ' and the clock', 'and the clock ']) {
        expect(apply([dream], 'x', [SplitOp(dream: 1, before: before)]).dreams, [dream], reason: '[$before]');
      }
    });

    test('a dream that does not exist is no cut', () {
      for (final n in [0, 2, -1, 9]) {
        expect(apply([dream], 'x', [SplitOp(dream: n, before: 'and the clock')]).dreams, [dream], reason: '$n');
      }
    });

    test('a trimmed character that is no space is no cut', () {
      expect(apply(['alpha\u0085 beta'], 'x', [SplitOp(dream: 1, before: 'beta')]).dreams, ['alpha\u0085 beta']);
    });

    test('a first part with no words is no cut', () {
      expect(apply(['  \n heron and owl'], 'x', [SplitOp(dream: 1, before: 'heron and')]).dreams, ['  \n heron and owl']);
      // It is no emptying either: a later cut of the same dream still holds.
      final later = apply(['  \n heron and owl'], 'x', [
        SplitOp(dream: 1, before: 'heron and'),
        SplitOp(dream: 1, before: 'owl'),
      ]);
      expect(later.dreams, ['heron and', 'owl']);
    });

    test('a part with no letter or digit blocks the dream', () {
      final r = apply(['... heron and owl'], 'x', [
        SplitOp(dream: 1, before: 'heron'),
        SplitOp(dream: 1, before: 'owl'),
      ]);
      expect(r.dreams, ['... heron and owl']);
      expect(apply(['... heron and owl'], 'x', [SplitOp(dream: 1, before: 'owl')]).dreams, ['... heron and', 'owl']);
    });

    test('a cut never falls inside a mark or a joined emoji', () {
      expect(apply(['cat ́dog ran'], 'x', [SplitOp(dream: 1, before: '́dog ran')]).dreams, ['cat ́dog ran']);
      const joined = 'a \u{1F468}\u200D\u{1F469} walked';
      expect(apply([joined], 'x', [SplitOp(dream: 1, before: '\u{1F468}\u200D\u{1F469} walked')]).dreams, ['a', '\u{1F468}\u200D\u{1F469} walked']);
    });
  });

  group('split, by the number the model was shown', () {
    test('a start in the second half is found by number', () {
      final r = apply(['one two three four', 'five'], 'x', [
        SplitOp(dream: 1, before: 'two'),
        SplitOp(dream: 1, before: 'four'),
      ]);
      expect(r.dreams, ['one', 'two three', 'four', 'five']);
    });

    test('a start found once in each half is found twice', () {
      final r = apply(['a go b c go'], 'x', [SplitOp(dream: 1, before: 'b'), SplitOp(dream: 1, before: 'go')]);
      expect(r.dreams, ['a go', 'b c go']);
    });

    test('a start of a mark or a joiner is no cut', () {
      for (final start in ['\u0301x', '\u200Dx', '\u{1F3FD}x']) {
        final r = apply(['a $start y'], 'x', [SplitOp(dream: 1, before: start)]);
        expect(r.dreams, ['a $start y'], reason: start);
      }
    });
  });

  group('insert', () {
    String insert(String dream, String after, String text, [String? utterance]) {
      final r = apply([dream], utterance ?? text, [InsertOp(dream: 1, after: after, text: text)]);
      expect(r.unplaced, isEmpty, reason: dream);
      return r.dreams.single;
    }

    test('the text goes right after the anchor, one space each side', () {
      expect(insert('the heron stood on the stairs', 'the heron', 'grey'), 'the heron grey stood on the stairs');
      expect(insert('It rained. Then dark.', 'It rained.', 'The corridor was wet.'), 'It rained. The corridor was wet. Then dark.');
    });

    test('at the end of a dream: a space before, none after', () {
      expect(insert('the corridor', 'the corridor', 'was wet'), 'the corridor was wet');
    });

    test('before a punctuation mark: a space on both sides', () {
      expect(insert('abc, def', 'abc', 'XY'), 'abc XY , def');
    });

    test('a space only where the neighbour is not already whitespace', () {
      expect(insert('the corridor', 'the corridor', ' was wet'), 'the corridor was wet');
      expect(insert('abc, def', 'abc', 'XY '), 'abc XY , def');
      expect(insert('abc def', 'abc', ' XY'), 'abc XY def');
      expect(insert('abc\ndef', 'abc', 'XY'), 'abc XY\ndef');
    });

    test('no existing character changes', () {
      const dream = 'one  two\n\nthree';
      final out = insert(dream, 'one', 'X');
      expect(out, 'one X  two\n\nthree');
      expect(out.replaceAll(RegExp(r'\s'), ''), 'oneXtwothree');
    });

    test('the anchor matches whitespace runs; found twice or missing fails', () {
      expect(insert('on  the\nstairs stood', 'on the stairs', 'a heron'), 'on  the\nstairs a heron stood');
      for (final after in ['the', 'the owl', '', ' the heron', 'the heron ']) {
        final r = apply(['the heron saw the door'], 'a fox', [InsertOp(dream: 1, after: after, text: 'a fox')]);
        expect(r.dreams, ['the heron saw the door'], reason: '[$after]');
        expect(r.unplaced, ['a fox'], reason: '[$after]');
      }
    });

    test('an anchor found twice with overlap fails', () {
      final r = apply(['aa aa aa'], 'x', [InsertOp(dream: 1, after: 'aa aa', text: 'x')]);
      expect(r.dreams, ['aa aa aa']);
      expect(r.unplaced, ['x']);
    });

    test('text not in the utterance fails, the utterance shows whole', () {
      final r = apply(['the heron stood'], 'the owl flew', [InsertOp(dream: 1, after: 'the heron', text: 'a fox')]);
      expect(r.dreams, ['the heron stood']);
      expect(r.unplaced, ['the owl flew']);
    });

    test('words never said are never shown: once the utterance, once', () {
      final r = apply(['the heron stood'], 'the owl flew', [
        InsertOp(dream: 1, after: 'the heron', text: 'a fox'),
        ReplaceOp(dream: 1, old: 'heron', replacement: 'cat'),
        AddOp(dream: null, text: 'flew'),
        AddOp(dream: null, text: 'a bird'),
      ]);
      expect(r.dreams, ['the heron stood']);
      expect(r.unplaced, ['the owl flew', 'flew']);
    });

    test('text must be exact: case and a changed space fail', () {
      for (final text in ['The Owl', 'the  owl']) {
        final r = apply(['the heron stood'], 'make it say the owl', [InsertOp(dream: 1, after: 'the heron', text: text)]);
        expect(r.dreams, ['the heron stood'], reason: text);
        expect(r.unplaced, ['make it say the owl'], reason: text);
      }
    });

    test('blank text fails and places nothing', () {
      final r = apply(['the heron stood'], 'a b  c', [InsertOp(dream: 1, after: 'the heron', text: '  ')]);
      expect(r.dreams, ['the heron stood']);
      expect(r.unplaced, isEmpty);
    });

    test('a dream that does not exist fails', () {
      final r = apply(['the heron stood'], 'owl', [InsertOp(dream: 2, after: 'the heron', text: 'owl')]);
      expect(r.dreams, ['the heron stood']);
      expect(r.unplaced, ['owl']);
    });

    test('never inside a mark or a surrogate pair', () {
      for (final (dream, after) in [
        ('café noir', 'cafe'),
        ('a \u{1F98A} b', 'a ${String.fromCharCode(0xD83E)}'),
        ('a \u{1F44D}\u{1F3FD} b', 'a \u{1F44D}'),
        ('a \u{1F468}\u200D\u{1F469} b', 'a \u{1F468}'),
        ('a \u{1F468}\u200D\u{1F469} b', 'a \u{1F468}\u200D'),
      ]) {
        final r = apply([dream], 'x', [InsertOp(dream: 1, after: after, text: 'x')]);
        expect(r.dreams, [dream], reason: dream);
        expect(r.unplaced, ['x'], reason: dream);
      }
    });

    test('the anchor must end at a word end', () {
      for (final dream in ['abcdef', 'abc7', 'abc\u0301', 'abc\u200D x']) {
        final r = apply([dream], 'x', [InsertOp(dream: 1, after: 'abc', text: 'x')]);
        expect(r.dreams, [dream], reason: dream);
        expect(r.unplaced, ['x'], reason: dream);
      }
    });

    test('a word end is whitespace, punctuation or the dream end', () {
      expect(insert('abc, def', 'abc', 'x'), 'abc x , def');
      expect(insert('abc\ndef', 'abc', 'x'), 'abc x\ndef');
      expect(insert('abc', 'abc', 'x'), 'abc x');
      expect(insert('abc\u00BF d', 'abc', 'x'), 'abc x \u00BF d');
      expect(insert('abc\u3002d', 'abc', 'x'), 'abc x \u3002d');
    });

    test('an anchor ending in a joiner is no place', () {
      const dream = 'a \u{1F468}\u200D b';
      final r = apply([dream], 'x', [InsertOp(dream: 1, after: 'a \u{1F468}\u200D', text: 'x')]);
      expect(r.dreams, [dream]);
      expect(r.unplaced, ['x']);
    });

    test('an anchor in the second half is found by number', () {
      final r = apply(['one two three four'], 'X', [
        SplitOp(dream: 1, before: 'three'),
        InsertOp(dream: 1, after: 'three', text: 'X'),
      ]);
      expect(r.dreams, ['one two', 'three X four']);
      expect(r.unplaced, isEmpty);
    });

    test('an anchor found once in each half is found twice', () {
      final r = apply(['a go b c go d'], 'X', [
        SplitOp(dream: 1, before: 'b'),
        InsertOp(dream: 1, after: 'go', text: 'X'),
      ]);
      expect(r.dreams, ['a go', 'b c go d']);
      expect(r.unplaced, ['X']);
    });

    test('after an emoji whole: placed, the emoji untouched', () {
      expect(insert('a \u{1F98A} ran', 'a \u{1F98A}', 'fast'), 'a \u{1F98A} fast ran');
    });
  });

  group('replace', () {
    test('old exactly once becomes new, verbatim from the utterance', () {
      final r = apply(['a dog barked'], 'it was a fox', [ReplaceOp(dream: 1, old: 'dog', replacement: 'fox')]);
      expect(r.dreams, ['a fox barked']);
      expect(r.unplaced, isEmpty);
    });

    test('old found twice, or not at all, fails; new shows unplaced', () {
      for (final old in ['dog', 'owl']) {
        final r = apply(['dog and dog'], 'a fox', [ReplaceOp(dream: 1, old: old, replacement: 'fox')]);
        expect(r.dreams, ['dog and dog'], reason: old);
        expect(r.unplaced, ['fox'], reason: old);
      }
    });

    test('old is plain: whitespace runs do not match', () {
      final r = apply(['a  big dog'], 'a fox', [ReplaceOp(dream: 1, old: 'a big dog', replacement: 'a fox')]);
      expect(r.dreams, ['a  big dog']);
      expect(r.unplaced, ['a fox']);
    });

    test('new that is not in the utterance, or blank, fails', () {
      final r = apply(['a dog barked'], 'it was a fox', [ReplaceOp(dream: 1, old: 'dog', replacement: 'cat')]);
      expect(r.dreams, ['a dog barked']);
      expect(r.unplaced, ['it was a fox']);
      final b = apply(['a dog barked'], 'it was a fox', [ReplaceOp(dream: 1, old: ' dog ', replacement: ' ')]);
      expect(b.dreams, ['a dog barked']);
      expect(b.unplaced, isEmpty);
    });

    // Head's message 45: neither old nor new begins or ends with whitespace.
    test('old or new with whitespace at an edge is no replace', () {
      for (final (old, now) in [('red ', 'blue'), ('red', 'blue '), (' red', 'blue'), ('red', ' blue'), ('red ', 'blue '), (' red', ' blue')]) {
        final r = apply(['the red cat sat'], 'it was $now', [ReplaceOp(dream: 1, old: old, replacement: now)]);
        expect(r.dreams, ['the red cat sat'], reason: '[$old] [$now]');
      }
    });

    // Head's message 44, item 69: old begins and ends at word boundaries.
    test('old begins and ends at a word boundary', () {
      expect(apply(['the red cat sat'], 'blue', [ReplaceOp(dream: 1, old: 'red', replacement: 'blue')]).dreams, ['the blue cat sat']);
      expect(apply(['the red, cat sat'], 'blue', [ReplaceOp(dream: 1, old: 'red', replacement: 'blue')]).dreams, ['the blue, cat sat']);
      expect(apply(['say "red" now'], 'blue', [ReplaceOp(dream: 1, old: 'red', replacement: 'blue')]).dreams, ['say "blue" now']);
      expect(apply(['red cat'], 'blue', [ReplaceOp(dream: 1, old: 'red', replacement: 'blue')]).dreams, ['blue cat']);
      expect(apply(['cat red'], 'blue', [ReplaceOp(dream: 1, old: 'red', replacement: 'blue')]).dreams, ['cat blue']);
      for (final old in ['re', 'ed', 'ca']) {
        final r = apply(['the red cat sat'], 'blue', [ReplaceOp(dream: 1, old: old, replacement: 'blue')]);
        expect(r.dreams, ['the red cat sat'], reason: old);
        expect(r.unplaced, ['blue'], reason: old);
      }
      final inside = apply(['the redder cat'], 'blue', [ReplaceOp(dream: 1, old: 'red', replacement: 'blue')]);
      expect(inside.dreams, ['the redder cat']);
    });

    // Head's message 45: a new that is empty removes old and one adjacent
    // space, the one before it when there is one, else the one after.
    test('an empty new removes old and one adjacent space', () {
      ReplaceOp cut(String old) => ReplaceOp(dream: 1, old: old, replacement: '');
      expect(apply(['the red cat sat'], 'x', [cut('red')]).dreams, ['the cat sat']);
      expect(apply(['red cat sat'], 'x', [cut('red')]).dreams, ['cat sat']);
      expect(apply(['the red cat'], 'x', [cut('cat')]).dreams, ['the red']);
      expect(apply(['the red, cat'], 'x', [cut('red')]).dreams, ['the, cat']);
      expect(apply(['the  red  cat'], 'x', [cut('red')]).dreams, ['the   cat']);
      expect(apply(['the red cat sat'], 'x', [cut('red')]).unplaced, isEmpty);
      expect(apply(['the red cat sat'], 'x', [cut('re')]).dreams, ['the red cat sat']);
    });

    // Head's message 44, item 69 (a), message 45: judged on the result, and
    // empty means no letter or digit left.
    test('a replace that leaves no letter or digit is refused', () {
      final cut = ReplaceOp(dream: 1, old: 'dog', replacement: '');
      expect(apply(['dog'], 'x', [cut]).dreams, ['dog']);
      expect(apply(['a dog'], 'x', [ReplaceOp(dream: 1, old: 'a dog', replacement: '...')]).dreams, ['a dog']);
      expect(apply(['dog'], '...', [ReplaceOp(dream: 1, old: 'dog', replacement: '...')]).dreams, ['dog']);
      expect(apply(['dog'], '...', [ReplaceOp(dream: 1, old: 'dog', replacement: '...')]).unplaced, ['...']);
      expect(apply(['dog'], 'cat', [ReplaceOp(dream: 1, old: 'dog', replacement: 'cat')]).dreams, ['cat']);
      expect(apply(['dog'], '7', [ReplaceOp(dream: 1, old: 'dog', replacement: '7')]).dreams, ['7']);
    });

    test('a refused emptying blocks the dream, every later op on it', () {
      final r = apply(['dog', 'cat'], 'fox', [
        ReplaceOp(dream: 1, old: 'dog', replacement: ''),
        ReplaceOp(dream: 1, old: 'dog', replacement: 'fox'),
        InsertOp(dream: 1, after: 'dog', text: 'fox'),
        ReplaceOp(dream: 2, old: 'cat', replacement: 'fox'),
      ]);
      expect(r.dreams, ['dog', 'fox']);
      expect(r.unplaced, ['fox', 'fox']);
      // A refusal for another cause blocks nothing.
      final s = apply(['dog and cat'], 'fox', [
        ReplaceOp(dream: 1, old: 'mouse', replacement: ''),
        ReplaceOp(dream: 1, old: 'dog', replacement: 'fox'),
      ]);
      expect(s.dreams, ['fox and cat']);
    });

    test('a second replace that would empty the dream is refused', () {
      final r = apply(['red cat'], 'x', [
        ReplaceOp(dream: 1, old: 'red', replacement: ''),
        ReplaceOp(dream: 1, old: 'cat', replacement: ''),
      ]);
      expect(r.dreams, ['cat']);
    });

    // Head's message 43, item 61: a cut only between characters as they show.
    test('a cut never splits a tag sequence, flag or jamo', () {
      const tags = '\u{1F3F4}\u{E0067}\u{E0062}\u{E007F}';
      expect(apply(['a $tags b'], 'q', [ReplaceOp(dream: 1, old: '\u{1F3F4}', replacement: 'q')]).dreams, ['a $tags b']);
      expect(apply(['a $tags b'], 'q', [ReplaceOp(dream: 1, old: tags, replacement: 'q')]).dreams, ['a q b']);
      const flags = 'flag \u{1F1F8}\u{1F1EA}\u{1F1F3}\u{1F1F4} here';
      expect(apply([flags], 'x', [ReplaceOp(dream: 1, old: '\u{1F1F8}', replacement: 'x')]).dreams, [flags]);
      expect(apply([flags], 'x', [ReplaceOp(dream: 1, old: '\u{1F1EA}', replacement: 'x')]).dreams, [flags]);
      expect(apply([flags], 'x', [ReplaceOp(dream: 1, old: '\u{1F1F8}\u{1F1EA}', replacement: 'x')]).dreams, [flags]);
      expect(apply([flags], 'x', [ReplaceOp(dream: 1, old: '\u{1F1F8}\u{1F1EA}\u{1F1F3}\u{1F1F4}', replacement: 'x')]).dreams, [
        'flag x here',
      ]);
      expect(apply([flags], 'x', [ReplaceOp(dream: 1, old: '\u{1F1F3}', replacement: 'x')]).dreams, [flags]);
      const jamo = 'x \u1100\u1161 y';
      expect(apply([jamo], 'z', [ReplaceOp(dream: 1, old: '\u1100', replacement: 'z')]).dreams, [jamo]);
      expect(apply([jamo], 'z', [ReplaceOp(dream: 1, old: '\u1100\u1161', replacement: 'z')]).dreams, ['x z y']);
      const zwnj = 'a b\u200Cc d';
      expect(apply([zwnj], 'x', [ReplaceOp(dream: 1, old: 'b', replacement: 'x')]).dreams, [zwnj]);
    });

    test('text with a mark first or a joiner last is refused', () {
      expect(apply(['cafe now'], '\u0301z', [ReplaceOp(dream: 1, old: 'now', replacement: '\u0301z')]).dreams, ['cafe now']);
      expect(apply(['a now b'], 'x\u200D', [ReplaceOp(dream: 1, old: 'now', replacement: 'x\u200D')]).dreams, ['a now b']);
      expect(apply(['the heron stood'], '\u0301', [InsertOp(dream: 1, after: 'the heron', text: '\u0301')]).dreams, [
        'the heron stood',
      ]);
      expect(apply(['the heron stood'], 'x\u200D', [InsertOp(dream: 1, after: 'the heron', text: 'x\u200D')]).dreams, [
        'the heron stood',
      ]);
    });

    test('empty old fails', () {
      final r = apply(['a dog barked'], 'fox', [ReplaceOp(dream: 1, old: '', replacement: 'fox')]);
      expect(r.dreams, ['a dog barked']);
    });

    test('a dream that does not exist fails', () {
      final r = apply(['a dog barked'], 'fox', [ReplaceOp(dream: 3, old: 'dog', replacement: 'fox')]);
      expect(r.dreams, ['a dog barked']);
      expect(r.unplaced, ['fox']);
    });

    test('never inside a mark', () {
      final r = apply(['café noir'], 'cafe', [ReplaceOp(dream: 1, old: 'cafe', replacement: 'cafe')]);
      expect(r.dreams, ['café noir']);
      expect(r.unplaced, ['cafe']);
    });

    test('never starting inside a mark either', () {
      final r = apply(['ae\u0301 x'], 'y', [ReplaceOp(dream: 1, old: '\u0301 x', replacement: 'y')]);
      expect(r.dreams, ['ae\u0301 x']);
      expect(r.unplaced, ['y']);
    });

    // Judged on the result (head's message 44, item 69): the whole dream's
    // words replaced by other words leave a dream, so it stands.
    test('a replace of the whole dream by other words stands', () {
      expect(apply(['a dog'], 'a fox', [ReplaceOp(dream: 1, old: 'a dog', replacement: 'a fox')]).dreams, ['a fox']);
      expect(apply([' a dog\n'], 'a fox', [ReplaceOp(dream: 1, old: 'a dog', replacement: 'a fox')]).dreams, [' a fox\n']);
      expect(apply(['a dog sat'], 'a fox', [ReplaceOp(dream: 1, old: 'a dog', replacement: 'a fox')]).dreams, ['a fox sat']);
    });

    // Head's message 44, item 67: the replaces run before the splits, so they
    // are checked against the dream as it was shown.
    test('a replace runs before a split of the same dream', () {
      final r = apply(['one dog two three'], 'cat', [
        SplitOp(dream: 1, before: 'two'),
        ReplaceOp(dream: 1, old: 'dog', replacement: 'cat'),
        ReplaceOp(dream: 1, old: 'three', replacement: 'cat'),
      ]);
      expect(r.dreams, ['one cat', 'two cat']);
    });

    test('old found twice is refused though a split parts them', () {
      final r = apply(['dog x a dog'], 'cat', [
        SplitOp(dream: 1, before: 'a'),
        ReplaceOp(dream: 1, old: 'dog', replacement: 'cat'),
      ]);
      expect(r.dreams, ['dog x', 'a dog']);
      expect(r.unplaced, ['cat']);
    });

    test('never inside a joiner, a skin tone or a pair', () {
      final half = String.fromCharCode(0xD83E);
      for (final (dream, old) in [
        ('cafe\u0301 noir', 'cafe'),
        ('a \u{1F98A} b', 'a $half'),
        ('a \u{1F468}\u200D\u{1F469} b', 'a \u{1F468}'),
        ('a \u{1F468}\u200D\u{1F469} b', 'a \u{1F468}\u200D'),
        ('a \u{1F44D}\u{1F3FD} b', 'a \u{1F44D}'),
        ('a \u{1F44D}\u{1F3FD} b x', '\u{1F3FD} b'),
      ]) {
        final r = apply([dream], 'z', [ReplaceOp(dream: 1, old: old, replacement: 'z')]);
        expect(r.dreams, [dream], reason: dream);
        expect(r.unplaced, ['z'], reason: dream);
      }
    });

    test('overlapping old found twice fails', () {
      final r = apply(['a a a'], 'b', [ReplaceOp(dream: 1, old: 'a a', replacement: 'b')]);
      expect(r.dreams, ['a a a']);
      expect(apply(['a a b'], 'x', [ReplaceOp(dream: 1, old: 'a a', replacement: 'x')]).dreams, ['x b']);
    });

    test('old never starts with a mark, ends in a joiner', () {
      for (final mark in ['\u0301', '\u200C', '\u200D', '\u{1F3FD}', '\u{E0067}', '\u1161', '\uD7B0']) {
        final orphan = apply(['a ${mark}x b'], 'z', [ReplaceOp(dream: 1, old: '${mark}x', replacement: 'z')]);
        expect(orphan.dreams, ['a ${mark}x b'], reason: mark);
      }
      final joiner = apply(['x a\u200D b'], 'z', [ReplaceOp(dream: 1, old: 'a\u200D', replacement: 'z')]);
      expect(joiner.dreams, ['x a\u200D b']);
      final cut = apply(['a\u200D red b'], 'x', [ReplaceOp(dream: 1, old: 'red', replacement: '')]);
      expect(cut.dreams, ['a\u200D red b']);
    });
  });

  group('merge', () {
    test('a dream and the one after it, joined by one space', () {
      expect(apply(['one', 'two', 'three'], 'x', [MergeOp(first: 1, second: 2)]).dreams, ['one two', 'three']);
      expect(apply(['one', 'two', 'three'], 'x', [MergeOp(first: 2, second: 3)]).dreams, ['one', 'two three']);
      expect(apply([' one\n', '\n two '], 'x', [MergeOp(first: 1, second: 2)]).dreams, ['one two']);
    });

    // Head's message 45 (B's exact_check): dream m's text is joined onto the
    // end of dream n wherever each sits; the same dream, or one that is not
    // there, is no merge.
    test('a merge joins onto the end wherever it sits', () {
      expect(apply(['one', 'two', 'three'], 'x', [MergeOp(first: 1, second: 3)]).dreams, ['one three', 'two']);
      expect(apply(['one', 'two', 'three'], 'x', [MergeOp(first: 2, second: 1)]).dreams, ['two one', 'three']);
    });

    test('the same dream, or one not there, is no merge', () {
      for (final (a, b) in [(1, 1), (3, 4), (0, 1), (-1, 0), (4, 1)]) {
        final r = apply(['one', 'two', 'three'], 'x', [MergeOp(first: a, second: b)]);
        expect(r.dreams, ['one', 'two', 'three'], reason: '$a $b');
        expect(r.unplaced, isEmpty);
      }
    });

    test('a blank box is no merge', () {
      expect(apply(['one', ' '], 'x', [MergeOp(first: 1, second: 2)]).dreams, ['one', ' ']);
    });

    // Head's message 45: a merge naming a dream split in the same utterance
    // is refused, whichever comes first.
    test('a merge naming a split dream is refused', () {
      final a = apply(['a b', 'c'], 'x', [SplitOp(dream: 1, before: 'b'), MergeOp(first: 1, second: 2)]);
      expect(a.dreams, ['a', 'b', 'c']);
      final b = apply(['a', 'b c'], 'x', [SplitOp(dream: 2, before: 'c'), MergeOp(first: 1, second: 2)]);
      expect(b.dreams, ['a', 'b', 'c']);
      final c = apply(['a', 'b c'], 'x', [MergeOp(first: 1, second: 2), SplitOp(dream: 2, before: 'c')]);
      expect(c.dreams, ['a', 'b', 'c']);
      final d = apply(['a b', 'c'], 'x', [MergeOp(first: 1, second: 2), SplitOp(dream: 1, before: 'b')]);
      expect(d.dreams, ['a', 'b', 'c']);
      final other = apply(['a b', 'c', 'd'], 'x', [SplitOp(dream: 1, before: 'b'), MergeOp(first: 2, second: 3)]);
      expect(other.dreams, ['a', 'b', 'c d']);
    });

    test('two numbers whose boxes became one are no merge', () {
      final r = apply(['a', 'b'], 'x', [MergeOp(first: 1, second: 2), MergeOp(first: 1, second: 2)]);
      expect(r.dreams, ['a b']);
      expect(apply(['a', 'b'], 'x', [MergeOp(first: 1, second: 2), MergeOp(first: 2, second: 1)]).dreams, ['a b']);
    });

    test('the halves of one dream are no merge by one number', () {
      expect(apply(['a b'], 'x', [SplitOp(dream: 1, before: 'b'), MergeOp(first: 1, second: 1)]).dreams, ['a', 'b']);
    });

    test('a merged box answers to both numbers', () {
      expect(apply(['a', 'b', 'c'], 'x', [MergeOp(first: 1, second: 2), MergeOp(first: 2, second: 3)]).dreams, ['a b c']);
      expect(apply(['a', 'b', 'c'], 'x', [MergeOp(first: 2, second: 3), MergeOp(first: 1, second: 2)]).dreams, ['a b c']);
      expect(apply(['a', 'b', 'c'], 'x', [MergeOp(first: 3, second: 1), MergeOp(first: 2, second: 3)]).dreams, ['b c a']);
    });
  });

  group('move', () {
    test('a dream to a place, counted after it leaves', () {
      expect(apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 1, to: 3)]).dreams, ['b', 'c', 'a']);
      expect(apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 3, to: 1)]).dreams, ['c', 'a', 'b']);
      expect(apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 2, to: 2)]).dreams, ['a', 'b', 'c']);
    });

    // Head's message 44, item 67: moves run first, against the list as shown.
    test('a move runs before a split of the same dream', () {
      final r = apply(['a b', 'c'], 'x', [SplitOp(dream: 1, before: 'b'), MoveOp(dream: 1, to: 2)]);
      expect(r.dreams, ['c', 'a', 'b']);
    });

    test('a place is a place in the list as shown', () {
      final one = apply(['a b', 'c'], 'x', [SplitOp(dream: 1, before: 'b'), MoveOp(dream: 2, to: 2)]);
      expect(one.dreams, ['a', 'b', 'c']);
      final two = apply(['a', 'b c', 'd'], 'x', [SplitOp(dream: 2, before: 'c'), MoveOp(dream: 1, to: 3)]);
      expect(two.dreams, ['b', 'c', 'd', 'a']);
    });

    test('a place past the list as shown is no move', () {
      final r = apply(['a b', 'c'], 'x', [SplitOp(dream: 1, before: 'b'), MoveOp(dream: 2, to: 3)]);
      expect(r.dreams, ['a', 'b', 'c']);
    });

    test('a dream named in two moves has both refused', () {
      final r = apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 1, to: 3), MoveOp(dream: 1, to: 2)]);
      expect(r.dreams, ['a', 'b', 'c']);
      final other = apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 1, to: 3), MoveOp(dream: 1, to: 2), MoveOp(dream: 3, to: 1)]);
      expect(other.dreams, ['c', 'a', 'b']);
    });

    test('a text across a cut is placed before the cut', () {
      final r = apply(['a b c'], 'x', [SplitOp(dream: 1, before: 'b'), ReplaceOp(dream: 1, old: 'a b', replacement: 'x')]);
      expect(r.dreams, ['x c']);
      final m = apply(['a', 'b', 'c'], 'x', [MergeOp(first: 2, second: 3), MoveOp(dream: 1, to: 3)]);
      expect(m.dreams, ['b c', 'a']);
    });

    test('an add after a move finds its shown dream', () {
      final add = apply(['a', 'b'], 'x', [MoveOp(dream: 1, to: 2), AddOp(dream: 1, text: 'x')], add: true);
      expect(add.dreams, ['b', 'a x']);
      final insert = apply(['a b', 'c d'], 'x', [MoveOp(dream: 1, to: 2), InsertOp(dream: 1, after: 'a', text: 'x')]);
      expect(insert.dreams, ['c d', 'a x b']);
    });

    // The review of message 44: every move is read against the list as shown.
    test('several moves each take their place in the list as shown', () {
      expect(apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 1, to: 2), MoveOp(dream: 3, to: 1)]).dreams, ['c', 'a', 'b']);
      expect(apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 3, to: 1), MoveOp(dream: 1, to: 2)]).dreams, ['c', 'a', 'b']);
      expect(apply(['a', 'b', 'c', 'd'], 'x', [MoveOp(dream: 1, to: 4), MoveOp(dream: 4, to: 1)]).dreams, ['d', 'b', 'c', 'a']);
    });

    test('two moves claiming one place are both refused, the others stand', () {
      expect(apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 1, to: 3), MoveOp(dream: 2, to: 3)]).dreams, ['a', 'b', 'c']);
      final r = apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 1, to: 3), MoveOp(dream: 2, to: 3), MoveOp(dream: 3, to: 1)]);
      expect(r.dreams, ['c', 'a', 'b']);
    });

    // Head's message 45: null is the end of the night's last dream as shown,
    // wherever a move has put it.
    test('no number is the last dream as shown', () {
      final r = apply(['a', 'b', 'c'], 'x', [MoveOp(dream: 3, to: 1), AddOp(dream: null, text: 'x')], add: true);
      expect(r.dreams, ['c x', 'a', 'b']);
    });

    test('an add with no dream number respects a blocked last dream', () {
      final r = apply(['a', 'dog'], 'x fox', [
        ReplaceOp(dream: 2, old: 'dog', replacement: ''),
        AddOp(dream: null, text: 'fox'),
      ], add: true);
      expect(r.dreams, ['a', 'dog']);
      expect(r.unplaced, ['fox']);
    });

    test('the kinds run in a fixed order', () {
      final r = apply(['one two', 'three four', 'five'], 'big', [
        MergeOp(first: 2, second: 3),
        SplitOp(dream: 1, before: 'two'),
        InsertOp(dream: 3, after: 'five', text: 'big'),
        ReplaceOp(dream: 2, old: 'four', replacement: 'big'),
        MoveOp(dream: 3, to: 1),
      ]);
      expect(r.dreams, ['one', 'two', 'three big five big']);
    });

    test('a dream or place out of range is no move', () {
      for (final (n, p) in [(0, 1), (4, 1), (1, 0), (1, 4), (-1, 2), (2, -3)]) {
        final r = apply(['a', 'b', 'c'], 'x', [MoveOp(dream: n, to: p)]);
        expect(r.dreams, ['a', 'b', 'c'], reason: '$n $p');
        expect(r.unplaced, isEmpty);
      }
    });
  });

  group('add', () {
    test('is not applied by default: its text shows unplaced', () {
      for (final op in [AddOp(dream: null, text: 'more'), AddOp(dream: 1, text: 'more')]) {
        final r = applyOps(['one', 'two'], 'there was more', [op]);
        expect(r.dreams, ['one', 'two']);
        expect(r.unplaced, ['more']);
        final off = apply(['one', 'two'], 'there was more', [op]);
        expect(off.dreams, ['one', 'two']);
        expect(off.unplaced, ['more']);
      }
    });

    test('applied, it ends dream n, never a new dream', () {
      final r = apply(['one', 'two'], 'there was more', [AddOp(dream: 1, text: 'more')], add: true);
      expect(r.dreams, ['one more', 'two']);
      expect(r.unplaced, isEmpty);
    });

    test('when applied, no dream means the end of the last box', () {
      final r = apply(['one', 'two'], 'there was more', [AddOp(dream: null, text: 'more')], add: true);
      expect(r.dreams, ['one', 'two more']);
    });

    test('a joining space only between two non-whitespace characters', () {
      for (final (dream, text, want) in [
        ('one', 'more', 'one more'),
        ('one ', 'more', 'one more'),
        ('one\n', 'more', 'one\nmore'),
        ('one', ' more', 'one more'),
        ('one', '\nmore', 'one\nmore'),
        ('one  ', ' more ', 'one   more '),
        ('', 'more', 'more'),
      ]) {
        final r = apply([dream], 'a$text', [AddOp(dream: 1, text: text)], add: true);
        expect(r.dreams, [want], reason: '[$dream] [$text]');
      }
    });

    test('an add of unsaid or blank text is not placed', () {
      final r = apply(['one'], 'there was more', [AddOp(dream: 1, text: 'MORE'), AddOp(dream: 1, text: ' ')], add: true);
      expect(r.dreams, ['one']);
      expect(r.unplaced, ['there was more']);
    });

    test('a number past the shown list is no add', () {
      final r = apply(['a b', 'c'], 'more', [
        SplitOp(dream: 1, before: 'b'),
        AddOp(dream: 3, text: 'more'),
        AddOp(dream: 0, text: 'more'),
      ], add: true);
      expect(r.dreams, ['a', 'b', 'c']);
      expect(r.unplaced, ['more', 'more']);
    });

    test('after a split of dream n, it ends the last half', () {
      final r = apply(['a b'], 'more', [SplitOp(dream: 1, before: 'b'), AddOp(dream: 1, text: 'more')], add: true);
      expect(r.dreams, ['a', 'b more']);
    });

    test('no dream at all is no add', () {
      final r = apply(<String>[], 'more', [AddOp(dream: null, text: 'more')], add: true);
      expect(r.dreams, isEmpty);
      expect(r.unplaced, ['more']);
    });

    test('text joining a mark or a joiner is no add', () {
      for (final (dream, text) in [('a', '\u0301b'), ('a \u{1F468}\u200D', '\u{1F469}'), ('a', '\u200Db')]) {
        final r = apply([dream], 'x$text', [AddOp(dream: 1, text: text)], add: true);
        expect(r.dreams, [dream], reason: text);
        expect(r.unplaced, [text], reason: text);
      }
    });

    test('a blank text places nothing', () {
      expect(apply(['one'], 'x', [AddOp(dream: null, text: ' ')]).unplaced, isEmpty);
    });
  });

  group('the ops together', () {
    test('numbers are one-based and the list is as it was shown', () {
      expect(dreamNumberBase, 1);
      expect(apply(['one'], 'x', [MoveOp(dream: 0, to: 1)]).dreams, ['one']);
      final r = apply(['one two three', 'four'], 'x', [
        SplitOp(dream: 1, before: 'two three'),
        MoveOp(dream: 2, to: 1),
      ]);
      expect(r.dreams, ['four', 'one', 'two three']);
    });

    test('a number past the shown list fails even after a split', () {
      final r = apply(['one two', 'a three'], 'fox', [
        ReplaceOp(dream: 3, old: 'three', replacement: 'fox'),
        SplitOp(dream: 1, before: 'two'),
        ReplaceOp(dream: 3, old: 'three', replacement: 'fox'),
        ReplaceOp(dream: 2, old: 'three', replacement: 'fox'),
      ]);
      expect(r.dreams, ['one', 'two', 'a fox']);
      expect(r.unplaced, ['fox', 'fox']);
    });

    test('a number is the shown dream, not its place', () {
      final r = apply(['a dog', 'b cat'], 'fox', [
        MoveOp(dream: 1, to: 2),
        ReplaceOp(dream: 1, old: 'dog', replacement: 'fox'),
        ReplaceOp(dream: 2, old: 'cat', replacement: 'fox'),
      ]);
      expect(r.dreams, ['b fox', 'a fox']);
      expect(r.unplaced, isEmpty);
    });

    test('a failing op beside passing ones: they stand, its words show', () {
      final r = apply(['a dog barked', 'the door'], 'a fox, and it was grey', [
        ReplaceOp(dream: 1, old: 'a dog', replacement: 'a fox'),
        InsertOp(dream: 2, after: 'no such words', text: 'it was grey'),
        MergeOp(first: 1, second: 2),
        AddOp(dream: null, text: 'and it was grey'),
        MoveOp(dream: 9, to: 1),
      ]);
      expect(r.dreams, ['a fox barked the door']);
      expect(r.unplaced, ['it was grey', 'and it was grey']);
    });

    test('no ops: nothing changes', () {
      final r = apply(['one', 'two'], 'x', const []);
      expect(r.dreams, ['one', 'two']);
      expect(r.unplaced, isEmpty);
    });

    test('the list given is never changed', () {
      final given = ['one two', 'three'];
      apply(given, 'x', [SplitOp(dream: 1, before: 'two'), MergeOp(first: 1, second: 2)]);
      expect(given, ['one two', 'three']);
    });

    test('every character comes from the telling or the utterance', () {
      final told = ['the heron  stood\nthere and the clock rang', 'a dog barked'];
      const said = 'it was a fox, and the corridor was wet';
      final r = apply(told, said, [
        SplitOp(dream: 1, before: 'and the clock'),
        ReplaceOp(dream: 2, old: 'dog', replacement: 'a fox'),
        InsertOp(dream: 1, after: 'and the clock', text: 'the corridor was wet'),
        MoveOp(dream: 2, to: 1),
      ]);
      final words = '${told.join()}$said'.replaceAll(RegExp(r'\s'), '');
      final rest = r.dreams.join().replaceAll(RegExp(r'\s'), '');
      for (final ch in rest.split('')) {
        expect(words.contains(ch), isTrue, reason: ch);
      }
      expect(rest.length, lessThan(words.length));
    });
  });

  group('the check that only whitespace and the verbatim words change', () {
    test('a split or merge keeps every word, in order', () {
      expect(conserved(SplitOp(dream: 1, before: 'b'), ['a b'], ['a', 'b']), isTrue);
      expect(conserved(SplitOp(dream: 1, before: 'b'), ['a b'], ['a', 'c']), isFalse);
      expect(conserved(SplitOp(dream: 1, before: 'b'), ['a b'], ['b', 'a']), isFalse);
      expect(conserved(SplitOp(dream: 1, before: 'b'), ['a b'], ['a b']), isFalse);
      expect(conserved(MergeOp(first: 1, second: 2), ['a', 'b'], ['a b']), isTrue);
      expect(conserved(MergeOp(first: 1, second: 2), ['a', 'b'], ['ab c']), isFalse);
      expect(conserved(MergeOp(first: 1, second: 2), ['a', 'b'], ['a', 'b']), isFalse);
    });

    test('a move keeps the same dreams', () {
      expect(conserved(MoveOp(dream: 1, to: 2), ['a', 'b'], ['b', 'a']), isTrue);
      expect(conserved(MoveOp(dream: 1, to: 2), ['a', 'b'], ['b', 'a ']), isFalse);
      expect(conserved(MoveOp(dream: 1, to: 2), ['a', 'b'], ['b']), isFalse);
    });

    test('an insert adds only its text', () {
      final insert = InsertOp(dream: 1, after: 'a', text: 'X');
      expect(conserved(insert, ['a b'], ['a X b']), isTrue);
      expect(conserved(insert, ['a b'], ['a Y b']), isFalse);
      expect(conserved(insert, ['a b'], ['a X']), isFalse);
      expect(conserved(insert, ['a b'], ['a X b', '']), isFalse);
      expect(conserved(insert, ['a b', 'c'], ['a X b', 'd']), isFalse);
      expect(conserved(InsertOp(dream: 3, after: 'a', text: 'X'), ['a b'], ['a X b']), isFalse);
      expect(conserved(InsertOp(dream: 1, after: 'zzz', text: 'X'), ['a b'], ['a X b']), isFalse);
    });

    test('a replace swaps old for new', () {
      final replace = ReplaceOp(dream: 1, old: 'b', replacement: 'X');
      expect(conserved(replace, ['a b c'], ['a X c']), isTrue);
      expect(conserved(replace, ['a b c'], ['a X d']), isFalse);
      expect(conserved(replace, ['a b c'], ['a b c']), isFalse);
      expect(conserved(replace, ['a b c', 'd'], ['a X c', 'e']), isFalse);
      expect(conserved(replace, ['a b c'], ['a X c', '']), isFalse);
      expect(conserved(ReplaceOp(dream: 2, old: 'b', replacement: 'X'), ['a b c'], ['a X c']), isFalse);
      expect(conserved(ReplaceOp(dream: 1, old: 'zzz', replacement: 'X'), ['a b c'], ['a X c']), isFalse);
    });

    test('an add ends one box with its text only', () {
      expect(conserved(AddOp(dream: 1, text: 'x'), ['a'], ['a x']), isTrue);
      expect(conserved(AddOp(dream: 1, text: 'x'), ['a'], ['a']), isFalse);
      expect(conserved(AddOp(dream: 1, text: 'x'), ['a'], ['a y']), isFalse);
      expect(conserved(AddOp(dream: 1, text: 'x'), ['a'], ['x a']), isFalse);
      expect(conserved(AddOp(dream: 1, text: 'x'), ['a'], ['a', 'x']), isFalse);
      expect(conserved(AddOp(dream: 1, text: 'x'), ['a', 'b'], ['a x', 'c']), isFalse);
      expect(conserved(AddOp(dream: 2, text: 'x'), ['a', 'b'], ['a x', 'b']), isFalse);
      expect(conserved(AddOp(dream: 3, text: 'x'), ['a', 'b'], ['a', 'b']), isFalse);
      expect(conserved(AddOp(dream: null, text: 'x'), ['a', 'b'], ['a', 'b x']), isTrue);
      expect(conserved(AddOp(dream: null, text: 'x'), ['a', 'b'], ['a x', 'b']), isFalse);
      expect(conserved(AddOp(dream: null, text: 'x'), <String>[], <String>[]), isFalse);
    });
  });

  group('the wire reads an op strictly', () {
    test('each op, as the server sends it', () {
      expect(opFromJson({'op': 'split', 'dream': 1, 'before': 'a b'}), SplitOp(dream: 1, before: 'a b'));
      expect(opFromJson({'op': 'merge', 'first': 1, 'second': 2}), MergeOp(first: 1, second: 2));
      expect(opFromJson({'op': 'move', 'dream': 2, 'to': 1}), MoveOp(dream: 2, to: 1));
      expect(opFromJson({'op': 'replace', 'dream': 1, 'old': 'a', 'new': 'b'}), ReplaceOp(dream: 1, old: 'a', replacement: 'b'));
      expect(opFromJson({'op': 'insert', 'dream': 1, 'after': 'a', 'text': 'b'}), InsertOp(dream: 1, after: 'a', text: 'b'));
      expect(opFromJson({'op': 'add', 'dream': null, 'text': 'b'}), AddOp(dream: null, text: 'b'));
      expect(opFromJson({'op': 'add', 'dream': 2, 'text': 'b'}), AddOp(dream: 2, text: 'b'));
    });

    test('another shape is no op', () {
      for (final bad in <Object?>[
        null, 'split', 3, <Object?>[], <String, Object?>{},
        {'op': 'other', 'dream': 1},
        {'op': 'split', 'dream': 1},
        {'op': 'split', 'dream': '1', 'before': 'x'},
        {'op': 'split', 'dream': 1.5, 'before': 'x'},
        {'op': 'split', 'dream': null, 'before': 'x'},
        {'op': 'split', 'dream': 1, 'before': 2},
        {'op': 'split', 'dream': 1, 'before': 'x', 'more': 1},
        {'op': 'merge', 'first': 1},
        {'op': 'merge', 'first': 1, 'second': '2'},
        {'op': 'move', 'dream': 1, 'to': null},
        {'op': 'move', 'dream': 1, 'to': 2, 'extra': 0},
        {'op': 'replace', 'dream': 1, 'old': 'a'},
        {'op': 'replace', 'dream': 1, 'old': 'a', 'new': 2},
        {'op': 'insert', 'dream': null, 'after': 'a', 'text': 'b'},
        {'op': 'insert', 'dream': 1, 'after': 'a', 'text': 'b', 'more': 1},
        {'op': 'add', 'dream': '1', 'text': 'x'},
        {'op': 'add', 'text': 'x'},
        {'op': 'add', 'dream': 1, 'text': {'a': 'b'}},
      ]) {
        expect(opFromJson(bad), isNull, reason: '$bad');
      }
    });
  });

  group('our server', () {
    late FakeServer server;
    setUp(() async {
      server = await FakeServer.start();
      addTearDown(server.stop);
    });

    Future<int> failure(Future<void> f) async {
      try {
        await f;
      } on ReadingFailure catch (e) {
        return e.status;
      }
      fail('no failure');
    }

    final body = {'lang': 'en', 'dreams': ['[a]', '[b]'], 'utterance': '[said]'};

    test('POST /correction: the beta key; the ops, the words left, counted', () async {
      server.reply = jsonEncode({
        'ops': [
          {'op': 'merge', 'first': 1, 'second': 2},
          {'op': 'add', 'dream': null, 'text': '[more]'},
        ],
        'unapplied': '[left]',
        'usage': [_call],
      });
      final answer = await postCorrection(server.url, beta, body);
      expect(answer.ops, [MergeOp(first: 1, second: 2), AddOp(dream: null, text: '[more]')]);
      expect(answer.unapplied, '[left]');
      expect(answer.usage, [ModelUsage.fromJson(_call)]);
      final r = server.requests.single;
      expect((r.method, r.path), ('POST', '/correction'));
      expect(jsonDecode(r.body), body);
      expect(r.headers['authorization'], ['Bearer $beta']);
    });

    test('no ops and nothing left is an answer', () async {
      server.reply = jsonEncode({'ops': [], 'unapplied': '', 'usage': []});
      final answer = await postCorrection(server.url, beta, body);
      expect(answer.ops, isEmpty);
      expect(answer.unapplied, '');
    });

    test('an answer of another shape: -1; a status: its own', () async {
      for (final reply in <Object?>[
        {'ops': [], 'unapplied': ''},
        {'ops': [], 'usage': []},
        {'unapplied': '', 'usage': []},
        {'ops': [], 'unapplied': '', 'usage': [], 'extra': 1},
        {'ops': {}, 'unapplied': '', 'usage': []},
        {'ops': [], 'unapplied': 3, 'usage': []},
        {'ops': [], 'unapplied': null, 'usage': []},
        {'ops': [], 'unapplied': '', 'usage': {}},
        {'ops': [], 'unapplied': '', 'usage': [{..._call, 'cost': -1}]},
        {'ops': [{'op': 'split', 'dream': 1}], 'unapplied': '', 'usage': []},
        {'ops': [{'op': 'merge', 'first': 1, 'second': 2}, 7], 'unapplied': '', 'usage': []},
        [],
        'x',
      ]) {
        server.reply = jsonEncode(reply);
        expect(await failure(postCorrection(server.url, beta, body)), -1, reason: '$reply');
      }
      server.status = 502;
      expect(await failure(postCorrection(server.url, beta, body)), 502);
    });

    test('the live send: the same request, counts kept only when asked', () async {
      server.reply = jsonEncode({'ops': [], 'unapplied': '[left]', 'usage': [_call]});
      final off = liveOpening(betaKey: beta, server: server.url.toString());
      final a = await off.correct!(body);
      expect(a.ops, isEmpty);
      expect(a.unapplied, '[left]');
      expect(a.usage, isNull);
      final on = liveOpening(betaKey: beta, server: server.url.toString(), keepUsage: true);
      expect((await on.correct!(body)).usage, [ModelUsage.fromJson(_call)]);
      expect(server.requests.map((r) => r.path), ['/correction', '/correction']);
    });

    test('with no server or a key not of its shape: -2', () async {
      expect(await failure(liveOpening(betaKey: beta, server: '').correct!(body)), -2);
      expect(await failure(liveOpening(betaKey: 'short', server: server.url.toString()).correct!(body)), -2);
      expect(server.requests, isEmpty);
    });
  });

  group('a session', () {
    late Journal journal;
    late List<Night> nights;
    late List<Map<String, Object?>> sent;
    late List<String> lines;
    late Object? failure;
    late CorrectionAnswer Function(Map<String, Object?>) answer;
    late JournalStore store;
    Completer<void>? gate;
    final usage = [ModelUsage.fromJson(_call)!];

    setUp(() async {
      JournalStore.newQueueForTests();
      store = await JournalStore.open(MemoryJournalFiles());
      journal = Journal(store, zone: const FixedZone(1), random: Random(4));
      nights = nightsFromFixtures();
      for (final n in nights) {
        await store.save(n);
      }
      sent = [];
      failure = null;
      gate = null;
      lines = [];
      final sink = SafeLog.sink;
      SafeLog.sink = lines.add;
      addTearDown(() => SafeLog.sink = sink);
      answer = (body) => (ops: <Op>[], unapplied: '', usage: usage);
    });

    Session session(Night n, {bool withCorrect = true}) => Session(
      journal: journal,
      id: n.id,
      send: OpeningSend(
        mirror: (body) async => (dreams: body['dreams']! as List<String>, splits: const <MirrorSplit>[], usage: null, lines: null),
        next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
        correct: withCorrect
            ? (body) async {
                sent.add(body);
                if (gate case final g?) await g.future;
                if (failure case final f?) throw f;
                return answer(body);
              }
            : null,
      ),
      reader: Reader((body) async => throw const ReadingFailure(502), () async => null),
    );

    Future<Night> kept(Night n) async => (await journal.night(n.id))!;

    test('the boxes as they stand and the words said go', () async {
      final n = nights[3];
      final s = session(n);
      await s.start();
      final [a, b, c] = s.mirror;
      answer = (body) => (ops: [MoveOp(dream: 1, to: 3), MergeOp(first: 2, second: 3)], unapplied: '', usage: usage);
      final left = await s.correct('[said]');
      expect(left, isEmpty);
      expect(sent.single, {'lang': n.lang.name, 'dreams': [a, b, c], 'utterance': '[said]'});
      expect(s.mirror, ['$b $c', a]);
      expect(s.stage, Stage.mirror);
      final night = await kept(n);
      expect(night.opening!.mirror, ['$b $c', a]);
      expect(night.opening!.built, n.dreams);
      expect(night.dreams, n.dreams);
      expect(night.usage, usage);
    });

    test('the models own words are shown only when said', () async {
      final s = session(nights[3]);
      await s.start();
      answer = (body) => (ops: <Op>[], unapplied: 'the heron', usage: null);
      expect(await s.correct('a fox and the heron'), ['the heron']);
      answer = (body) => (ops: <Op>[], unapplied: 'a bird that was never said', usage: null);
      expect(await s.correct('a fox and the heron'), ['a fox and the heron']);
      answer = (body) => (ops: [AddOp(dream: null, text: 'a ghost')], unapplied: 'a bird', usage: null);
      expect(await s.correct('a fox and the heron'), ['a fox and the heron']);
    });

    test('the listeners hear of the new boxes once', () async {
      final s = session(nights[3]);
      await s.start();
      var heard = 0;
      s.addListener(() => heard++);
      answer = (body) => (ops: [MoveOp(dream: 1, to: 2)], unapplied: '', usage: null);
      await s.correct('[said]');
      expect(heard, 1);
    });

    test('the second send holds the boxes as the first left them', () async {
      final s = session(nights[3]);
      await s.start();
      final [a, b, c] = s.mirror;
      answer = (body) => (ops: [MoveOp(dream: 1, to: 3)], unapplied: '', usage: null);
      await s.correct('[first]');
      await s.correct('[second]');
      expect(sent.last, {'lang': nights[3].lang.name, 'dreams': [b, c, a], 'utterance': '[second]'});
    });

    test('an op that holds is applied with the utterance said', () async {
      final s = session(nights[3]);
      await s.start();
      final [a, b, c] = s.mirror;
      final first = b.split(RegExp(r'\s+')).first;
      answer = (body) => (ops: [InsertOp(dream: 2, after: first, text: '[fox]')], unapplied: '', usage: null);
      expect(await s.correct('say [fox] here'), isEmpty);
      expect(s.mirror, [a, '$first [fox]${b.substring(first.length)}', c]);
    });

    test('the words left: the models first, then the ones unplaced', () async {
      final s = session(nights[3]);
      await s.start();
      answer = (body) => (
        ops: [InsertOp(dream: 1, after: 'no such words at all', text: '[b]'), AddOp(dream: null, text: '[c]')],
        unapplied: '[a]',
        usage: null,
      );
      expect(await s.correct('[a] [b] [c]'), ['[a]', '[b]', '[c]']);
    });

    test('a blank unapplied adds nothing; the unchanged boxes stay kept', () async {
      final s = session(nights[3]);
      await s.start();
      final before = s.mirror;
      expect(await s.correct('[said]'), isEmpty);
      answer = (body) => (ops: <Op>[], unapplied: '  ', usage: null);
      expect(await s.correct('[said]'), isEmpty);
      expect(s.mirror, before);
    });

    test('a failure leaves the boxes as they were, and returns null', () async {
      final n = nights[3];
      final s = session(n);
      await s.start();
      final before = s.mirror;
      final opening = (await kept(n)).opening;
      failure = const ReadingFailure(502);
      expect(await s.correct('[said]'), isNull);
      failure = StateError('invented failure text');
      expect(await s.correct('[said]'), isNull);
      expect(s.mirror, before);
      expect(s.stage, Stage.mirror);
      expect((await kept(n)).opening, opening);
      expect(lines, ['openingFailed 2 502', 'openingFailed 2 -3']);
      // A tap after a failure sends again.
      failure = null;
      expect(await s.correct('[said]'), isEmpty);
      expect(sent, hasLength(3));
    });

    test('one tap is one send: a second while busy does nothing', () async {
      final s = session(nights[3]);
      await s.start();
      gate = Completer<void>();
      final first = s.correct('[said]');
      await Future<void>.delayed(Duration.zero);
      expect(await s.correct('[again]'), isNull);
      expect(await s.looksRight(), isFalse);
      gate!.complete();
      expect(await first, isEmpty);
      expect(sent, hasLength(1));
    });

    test('an edit meanwhile is ignored', () async {
      final s = session(nights[3]);
      await s.start();
      final before = s.mirror;
      gate = Completer<void>();
      final first = s.correct('[said]');
      await Future<void>.delayed(Duration.zero);
      await s.edit(0, '[edited]');
      gate!.complete();
      await first;
      expect(s.mirror, before);
    });

    test('after the page is gone, what comes back is dropped', () async {
      final n = nights[3];
      final s = session(n);
      await s.start();
      final opening = (await kept(n)).opening;
      gate = Completer<void>();
      answer = (body) => (ops: [MoveOp(dream: 1, to: 3)], unapplied: '', usage: usage);
      final first = s.correct('[said]');
      await Future<void>.delayed(Duration.zero);
      s.dispose();
      gate!.complete();
      expect(await first, isNull);
      expect((await kept(n)).opening, opening);
      expect(await s.correct('[said]'), isNull);
      expect(sent, hasLength(1));
    });

    test('only at the mirror: not before it, not after Looks right', () async {
      final n = nights[3];
      final s = session(n);
      expect(await s.correct('[said]'), isNull);
      await s.start();
      expect(await s.looksRight(), isTrue);
      expect(s.stage, Stage.turn);
      expect(await s.correct('[said]'), isNull);
      expect(sent, isEmpty);
    });

    test('a blank utterance, or a blank box, sends nothing', () async {
      final s = session(nights[3]);
      await s.start();
      expect(await s.correct(' \n'), isNull);
      expect(await s.correct(''), isNull);
      await s.edit(0, ' ');
      expect(await s.correct('[said]'), isNull);
      expect(sent, isEmpty);
    });

    test('a send that was not given: nothing is sent, null', () async {
      final s = session(nights[3], withCorrect: false);
      await s.start();
      expect(await s.correct('[said]'), isNull);
      expect(s.mirror, isNotEmpty);
    });

    test('the corrected boxes resume as kept', () async {
      final n = nights[3];
      final s = session(n);
      await s.start();
      final [a, b, c] = s.mirror;
      answer = (body) => (ops: [MoveOp(dream: 3, to: 1)], unapplied: '', usage: null);
      await s.correct('[said]');
      final again = session(n);
      await again.start();
      expect(again.stage, Stage.mirror);
      expect(again.mirror, [c, a, b]);
    });

    test('Looks right then makes the corrected boxes the dreams', () async {
      final n = nights[3];
      final s = session(n);
      await s.start();
      final [a, b, c] = s.mirror;
      answer = (body) => (ops: [MoveOp(dream: 3, to: 1)], unapplied: '', usage: null);
      await s.correct('[said]');
      expect(await s.looksRight(), isTrue);
      expect((await kept(n)).dreams, [c, a, b]);
    });
  });
}
