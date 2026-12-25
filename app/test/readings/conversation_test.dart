// What a turn of a night sends (D213), and how a night read before version 7
// is told from what it holds (Q138). Every word here is a placeholder or an
// invented night's (R2).
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/conversation.dart';

import '../fixtures.dart';

void main() {
  final at = DateTime.utc(2026, 10, 13, 8);
  DateTime later(int minutes) => at.add(Duration(minutes: minutes));

  test('an old read night: all it holds, in order', () {
    final n = nightsFromFixtures().first
        .withOpening(Opening(turns: [
          Turn(TurnKind.round, questions: ['[q]'], answer: '[answer]'),
          Turn(TurnKind.stoodOut, answer: '[older]'),
          Turn(TurnKind.round, questions: ['[unanswered]']),
        ]))
        .withReadings([
          Reading(2, '[reading]'),
          Reading(0, '[declined]', kind: ReadingKind.decline),
          Reading(traditions, '[outside]'),
        ])
        .withClose(Close(
          asked: [Asked(AskKind.response, answer: '[response]')],
          met: true,
          writes: [Write('[write two]', later(5))],
          reflections: [Reflection('[reply]', later(1)), Reflection(null, later(2))],
          responses: [Reflection('[reply two]', later(6))],
          questions: ['[asked]'],
          last: later(6),
        ));
    expect(saidOf(n), [
      {'questions': ['[q]'], 'answer': '[answer]'},
      {
        'readings': [
          {'lens': 2, 'text': '[reading]'},
        ],
        'across': '',
        'back': <String>[],
      },
      {'write': '[response]'},
      {'reply': '[reply]'},
      {'write': '[write two]'},
      {'reply': '[reply two]'},
    ]);
  });

  test('a new night: rounds, readings, then what was written', () {
    final n = nightsFromFixtures().first
        .withReadings([Reading(1, '[reading]')])
        .withTalk(Talk(
          rounds: [Round(['[q]'], '')],
          alongside: Alongside(across: '[across]', back: ['[back]']),
          after: [After('[write]', at), After('[reply]', later(1), reply: true)],
        ));
    expect(saidOf(n), [
      {'questions': ['[q]'], 'answer': ''},
      {
        'readings': [
          {'lens': 1, 'text': '[reading]'},
        ],
        'across': '[across]',
        'back': ['[back]'],
      },
      {'write': '[write]'},
      {'reply': '[reply]'},
    ]);
  });

  test('the request: five fields, nothing else', () {
    final n = nightsFromFixtures().first;
    final body = turnRequest(n, wantReply, [(word: '[word]', dates: ['3 December'])]);
    expect(body.keys, ['lang', 'dreams', 'returning', 'said', 'want']);
    expect(body['returning'], [
      {'word': '[word]', 'dates': ['3 December']},
    ]);
    expect(mirrorRequest(n), {'lang': n.lang.name, 'dreams': n.dreams});
  });

  test('questions or readings until three rounds, or Interpret Now', () {
    Talk rounds(int n) => Talk(rounds: [for (var i = 0; i < n; i++) Round(['[q]'], '[a]')]);
    expect([for (var i = 0; i <= 3; i++) wantNext(rounds(i))], [wantAskOrRead, wantAskOrRead, wantAskOrRead, wantRead]);
    expect(wantNext(Talk(now: true)), wantRead);
  });
}
