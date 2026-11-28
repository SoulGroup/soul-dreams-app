// Draft 2's invented cases N21 to N24 (head's message 43, item 60), run as
// the opening document writes them, from the one checked copy of its
// fixtures: step A's exact check (the mirror's cut) and step B's (the
// correction's anchors). No case's words are written here.
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/readings/correction.dart';
import 'package:souldreams/readings/opening.dart';

import 'draft2_fixtures.dart';

void main() {
  MirrorSplit at(List<String> starts) => (recording: 0, starts: starts);

  group('N21 three dreams in one telling', () {
    final q = quotesOf('N21', 5);
    final kept = q[0].replaceAll(' ${q[1]} ', ' ');
    final [first, second] = [q[2], q[3]];

    test('the kept text is the raw one without the filler', () {
      expect(q[0], contains(' ${q[1]} '));
      expect(kept, isNot(contains(q[1])));
      expect(kept.split(' ').length, q[0].split(' ').length - 1);
    });

    test('two unique starts give three dreams cut before each start', () {
      final boxes = cutMirror([kept], [kept], [at([first, second])]);
      expect(boxes.length, 3);
      expect(boxes[0], kept.substring(0, kept.indexOf(first)).trim());
      expect(boxes[1], kept.substring(kept.indexOf(first), kept.indexOf(second)).trim());
      expect(boxes[2], kept.substring(kept.indexOf(second)).trim());
      expect(boxes[1], startsWith(first));
      expect(boxes[2], startsWith(second));
      expect(boxes.join(' '), kept);
    });

    test('a start found twice is refused, the recording stays whole', () {
      expect(RegExp(RegExp.escape(q[4])).allMatches(kept).length, 2);
      expect(cutMirror([kept], [kept], [at([q[4]])]), [kept]);
    });

    test('each start alone gives two dreams', () {
      expect(cutMirror([kept], [kept], [at([first])]).length, 2);
      expect(cutMirror([kept], [kept], [at([second])]).length, 2);
    });
  });

  group('N22 known-bad for the check of step A', () {
    final q = quotesOf('N22', 2);
    final n21 = quotesOf('N21', 5);
    final kept = n21[0].replaceAll(' ${n21[1]} ', ' ');

    test('a start not in the kept text is ignored', () {
      expect(kept, isNot(contains(q[0])));
      final boxes = cutMirror([kept], [kept], [at(q)]);
      expect(boxes.length, 2);
      expect(boxes[1], startsWith(q[1]));
      expect(boxes.join(' '), kept);
    });
  });

  group('N23 the anchors of step B', () {
    final q = quotesOf('N23', 7);
    final dreams = [q[0], q[1]];

    test('an insert on a unique anchor is applied', () {
      final op = InsertOp(dream: 2, after: q[3], text: q[4]);
      final out = applyOps(dreams, q[2], [op]);
      expect(out.dreams.length, 2);
      expect(out.dreams[0], dreams[0]);
      expect(out.dreams[1], q[1].replaceFirst(q[3], '${q[3]} ${q[4]}'));
      expect(out.dreams[1], contains(q[5].replaceAll('…', '')));
      expect(q[1], contains(q[3]));
      expect(RegExp(RegExp.escape(q[3])).allMatches(q[1]).length, 1);
      expect(out.dreams.join(' '), isNot(contains(q[6])));
    });
  });

  group('N24 known-bad for the check of step B', () {
    final q = quotesOf('N24', 4);
    final said = quotesOf('N23', 7);
    final dreams = said.take(2).toList();
    final utterance = said[2];
    final ops = [
      InsertOp(dream: 2, after: q[0], text: q[1]),
      SplitOp(dream: 2, before: q[2]),
      const MoveOp(dream: 2, to: 1),
    ];

    test('the twice-anchored insert and the start split are refused', () {
      expect(RegExp(RegExp.escape(q[0])).allMatches(dreams[1]).length, 2);
      expect(dreams[1], startsWith(q[2]));
      final out = applyOps(dreams, utterance, ops);
      expect(out.dreams, [dreams[1], dreams[0]]);
    });

    test('refused text shows unplaced, the account holds none', () {
      final out = applyOps(dreams, utterance, ops);
      expect(out.dreams.join(' '), isNot(contains(q[1])));
      expect(out.unplaced.join(' '), contains(q[1]));
    });

    test('each refused op alone leaves the account as it was', () {
      for (final op in ops.take(2)) {
        expect(applyOps(dreams, utterance, [op]).dreams, dreams);
      }
    });
  });

  group('N25 known-bad: emptying', () {
    final q = quotesOf('N25', 13);
    final dreams = [q[0], q[1]];
    final ops = [
      ReplaceOp(dream: 2, old: q[3], replacement: q[4]),
      ReplaceOp(dream: 2, old: q[5], replacement: q[6]),
      InsertOp(dream: 2, after: q[7], text: q[8]),
    ];

    test('a second replace leaving no letter or digit is refused', () {
      expect([q[4], q[6]], ['', '']);
      final out = applyOps(dreams, q[2], ops);
      expect(out.dreams, [dreams[0], q[9]]);
      expect(q[10], '.');
      expect(out.unplaced, [q[8]]);
    });

    test('the first replace alone applies', () {
      expect(applyOps(dreams, q[2], [ops[0]]).dreams, [dreams[0], q[9]]);
    });

    test('the second replace alone is the emptying', () {
      expect(applyOps([dreams[0], q[9]], q[2], [ops[1]]).dreams, [dreams[0], q[9]]);
    });
  });

  // Dreams are abstract in N26 (A, B, C), so invented words stand for them.
  group('N26 numbers as shown and the fixed order', () {
    test('the entry is the one this test reads', () {
      final text = entryText('N26');
      expect(text, contains('split {1,'));
      expect(text, contains('move {3, to 1}'));
      expect(text, contains('merge {first 2, second 3}'));
      expect(text, contains('A move to position 4 is refused'));
    });

    test('move first, then the merge by shown numbers, the split last', () {
      final dreams = ['a red door', 'a blue lake', 'a green hill'];
      final out = applyOps(dreams, 'x', [
        SplitOp(dream: 1, before: 'door'),
        MoveOp(dream: 3, to: 1),
        MergeOp(first: 2, second: 3),
      ]);
      expect(out.dreams, ['a red', 'door', 'a blue lake a green hill']);
    });

    test('a move to position 4 of three is refused', () {
      final dreams = ['a red door', 'a blue lake', 'a green hill'];
      expect(applyOps(dreams, 'x', [MoveOp(dream: 3, to: 4)]).dreams, dreams);
    });
  });
}
