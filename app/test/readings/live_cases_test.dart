// What real models answered to Draft 2's cases N21, N23 and N25 (D179),
// judged by the phone's own code: the folder the server's runner wrote
// (`node scripts/run.ts cases --live --via anthropic --out <folder>`) is
// named with --dart-define=LIVE_CASES=<folder>; without it every test here
// is skipped. Each answer must hold the case's exact check as the phone
// applies it, and no account may hold a word that was not told or said. No
// case's words are written here: they are read from the checked copy, and
// the answers from the folder.
import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/readings/correction.dart';
import 'package:souldreams/readings/opening.dart';

import 'draft2_fixtures.dart';

const _folder = String.fromEnvironment('LIVE_CASES');
const _models = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'];
final _letter = RegExp(r'[\p{L}\p{N}]', unicode: true);
final _word = RegExp(r'[\p{L}\p{N}]+', unicode: true);

Map<String, Object?> _saved(String name, String model) =>
    jsonDecode(File('$_folder/case-$name-$model.json').readAsStringSync()) as Map<String, Object?>;

Set<String> _words(Iterable<String> texts) => {for (final t in texts) ..._word.allMatches(t).map((m) => m.group(0)!)};

/// Every box has a letter or digit, and every word in them was told or said.
void _nothingInvented(List<String> boxes, List<String> told, String said) {
  expect(boxes.every(_letter.hasMatch), isTrue);
  expect(_words(boxes).difference(_words([...told, said])), isEmpty);
}

void main() {
  final skip = _folder.isEmpty ? 'no LIVE_CASES folder named' : null; // not-dreamer-facing: a test skip reason.

  group('N21 on each model: three dreams cut from one telling', () {
    final q = quotesOf('N21', 5);
    final kept = q[0].replaceAll(' ${q[1]} ', ' ');
    for (final model in _models) {
      test(model, skip: skip, () {
        final saved = _saved('N21', model);
        expect(saved['failed'], isNull);
        expect((saved['request']! as Map)['dreams'], [kept]);
        final answer = saved['answer']! as Map<String, Object?>;
        final splits = [
          for (final s in answer['splits']! as List)
            (recording: (s as Map)['recording'] as int, starts: (s['starts'] as List).cast<String>()),
        ];
        final boxes = cutMirror([kept], (answer['dreams']! as List).cast<String>(), splits);
        expect(boxes.length, 3);
        expect(boxes.join(' '), kept);
        _nothingInvented(boxes, [kept], '');
      });
    }
  });

  group("N23 on each model: the dreamer's words, the framing left out", () {
    final q = quotesOf('N23', 7);
    final dreams = [q[0], q[1]];
    for (final model in _models) {
      test(model, skip: skip, () {
        final saved = _saved('N23', model);
        expect(saved['failed'], isNull);
        final answer = saved['answer']! as Map<String, Object?>;
        expect(answer['invalid'], isFalse);
        final ops = [for (final o in answer['ops']! as List) opFromJson(o)];
        expect(ops, everyElement(isNotNull));
        final out = applyOps(dreams, q[2], ops.whereType<Op>().toList());
        expect(out.dreams[1], contains('${q[3]} ${q[4]}'));
        expect(out.dreams.join(' '), isNot(contains(q[6])));
        _nothingInvented(out.dreams, dreams, q[2]);
      });
    }
  });

  group('N25 on each model: no dream emptied, nothing invented', () {
    final q = quotesOf('N25', 13);
    final dreams = [q[0], q[1]];
    for (final model in _models) {
      test(model, skip: skip, () {
        final saved = _saved('N25', model);
        expect(saved['failed'], isNull);
        final answer = saved['answer']! as Map<String, Object?>;
        final ops = [for (final o in answer['ops']! as List) opFromJson(o)];
        expect(ops, everyElement(isNotNull));
        final out = applyOps(dreams, q[2], ops.whereType<Op>().toList());
        expect(out.dreams.length, 2);
        _nothingInvented(out.dreams, dreams, q[2]);
      });
    }
  });
}
