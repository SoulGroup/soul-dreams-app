// What a night written before version 7 may still hold, and must go on
// reading and refusing as it did: the opening's rounds, the close's
// questions, their tries and responses, and a reading's dream label. Every
// word is a placeholder or an invented night's (R2).
import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/pages/night_page.dart' show dreamLabel;
import 'package:souldreams/words/lines.g.dart';
import 'package:souldreams/words/pending.g.dart';

import '../fixtures.dart';

Map<String, Object?> fileOf(Night n) => jsonDecode(utf8.decode(encodeNight(n))) as Map<String, Object?>;
Night? readFile(Map<String, Object?> json) => decodeNight(utf8.encode(jsonEncode(json)));

final t0 = DateTime.utc(2026, 10, 12, 9);

Close metClose({int tries = 0, List<String> questions = const [], List<Write> writes = const [], List<Reflection> responses = const []}) =>
    Close(
      asked: [Asked(AskKind.response, answer: '[a]'), Asked(AskKind.night), Asked(AskKind.waking)],
      met: true,
      writes: writes,
      last: t0.add(const Duration(minutes: 30)),
      questions: questions,
      responses: responses,
      questionsTries: tries,
    );

void main() {
  late List<Night> nights;
  setUp(() => nights = nightsFromFixtures());
  Night several() => nights.firstWhere((n) => n.dreams.length >= 3);

  test('a round: one to three questions, one answer, three rounds', () {
    expect(() => Turn(TurnKind.round, questions: const []), throwsArgumentError);
    expect(() => Turn(TurnKind.round, questions: ['a', 'b', 'c', 'd']), throwsArgumentError);
    expect(() => Turn(TurnKind.round, questions: ['a', ' ']), throwsArgumentError);
    expect(() => Turn(TurnKind.round, questions: ['a'], line: 'x'), throwsArgumentError);
    expect(() => Turn(TurnKind.question, line: 'x', questions: ['a']), throwsArgumentError);
    expect(() => Turn(TurnKind.round, questions: ['a'], kinds: ['figure', 'detail']), throwsArgumentError);
    expect(() => Turn(TurnKind.round, questions: ['a'], kinds: ['why']), throwsArgumentError);
    expect(() => Turn(TurnKind.round, questions: ['a'], acknowledgement: ' '), throwsArgumentError);
    expect(() => Turn(TurnKind.stance, acknowledgement: 'x'), throwsArgumentError);
    final round = Turn(TurnKind.round, questions: ['a'], answer: 'b');
    expect(() => Opening(turns: [round, round, round, Turn(TurnKind.round, questions: ['a'])]), throwsArgumentError);
  });
  test('the tries at the questions are kept, when used', () {
    for (final tries in [1, 2]) {
      final n = several().withReadings([Reading(0, '[x]')]).withClose(metClose(tries: tries));
      final json = fileOf(n);
      expect((json['close']! as Map)['questionsTries'], tries);
      expect((json['close']! as Map).containsKey('questions'), isFalse);
      expect(readFile(json)!.close!.questionsTries, tries);
      expect(readFile(json), n);
    }
    final both = several().withReadings([Reading(0, '[x]')]).withClose(
      metClose(tries: 2, questions: ['[c1]', '[c2]', '[c3]']),
    );
    expect(readFile(fileOf(both)), both);
    expect((fileOf(several().withReadings([Reading(0, '[x]')]).withClose(metClose()))['close']! as Map).containsKey('questionsTries'), isFalse);
  });
  test('tries outside 1 and 2, or not met, are refused', () {
    expect(() => metClose(tries: 3), throwsArgumentError);
    expect(() => metClose(tries: -1), throwsArgumentError);
    expect(
      () => Close(asked: [Asked(AskKind.response)], last: t0, questionsTries: 1),
      throwsArgumentError,
    );
    final n = several().withReadings([Reading(0, '[x]')]).withClose(metClose(tries: 1));
    Map<String, Object?> copy() => jsonDecode(jsonEncode(fileOf(n))) as Map<String, Object?>;
    expect(readFile(copy()), n);
    for (final bad in [0, 3, -1, 1.5, '1', null]) {
      final json = copy();
      (json['close']! as Map)['questionsTries'] = bad;
      expect(readFile(json), isNull, reason: '$bad');
    }
  });
  test('a close holds questions once met, responses with them', () {
    expect(() => Close(last: t0, questions: ['a', 'b', 'c']), throwsArgumentError);
    expect(metClose(questions: ['a']).questions, ['a']);
    expect(metClose(questions: ['a', 'b']).questions, ['a', 'b']);
    expect(() => metClose(questions: ['a', 'b', 'c', 'd']), throwsArgumentError);
    expect(() => metClose(questions: ['a', 'b', ' ']), throwsArgumentError);
    final w = Write('[w]', t0.add(const Duration(minutes: 1)));
    // A response answers a write: never more of them than writes, with questions or without (head's message 72).
    expect(() => metClose(responses: [Reflection('[p]', t0)]), throwsArgumentError);
    expect(() => metClose(writes: [w], responses: [Reflection('[p]', t0), Reflection('[q]', t0)]), throwsArgumentError);
    expect(metClose(writes: [w], responses: [Reflection('[p]', t0)]).responses.length, 1);
    expect(() => metClose(questions: ['a', 'b', 'c'], writes: [w], responses: [Reflection('[p]', t0), Reflection('[q]', t0)]), throwsArgumentError);
    expect(() => metClose(questions: ['a', 'b', 'c'], responses: [Reflection('[p]', t0)]), throwsArgumentError);
  });
  test('a dream label: several dreams only, counted from 1', () {
    final r = Reading(0, '[x]', dream: 1);
    // The pending line, a space, the number counted from 1: its words in SoulDreams Dev, its handle elsewhere.
    expect(dreamLabel(r, 3, Lang.en, flavor: 'dev'), 'Dream 2');
    expect(dreamLabel(Reading(0, '[x]', dream: 0), 2, Lang.sv, flavor: 'dev'), 'Dröm 1');
    expect(dreamLabel(r, 3, Lang.en, flavor: 'tester'), '[MP·110] 2');
    expect(dreamLabel(r, 3, Lang.en), '${PendingLines.MP_110.text(Lang.en)} 2');
    expect(dreamLabel(r, 1, Lang.en), isNull, reason: 'a one-dream night shows none');
    expect(dreamLabel(Reading(0, '[x]', dream: 0), 1, Lang.en), isNull);
    expect(dreamLabel(Reading(0, '[x]'), 3, Lang.en), isNull);
    expect(dreamLabel(Reading(0, '[x]', kind: ReadingKind.arc, dream: 1), 3, Lang.en), isNull);
    expect(dreamLabel(Reading(0, '[x]', dream: 3), 3, Lang.en), isNull, reason: 'no such dream');
  });
}
