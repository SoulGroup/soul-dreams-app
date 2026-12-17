// The night's new shape (head's messages 65 and 65a): the opening in rounds of up to three numbered questions with one
// answer each, a reading's dream, the close's three reflective questions and the response to every answer after them;
// the night file that holds them (this branch's one storage change, docs/workflow.md (c)). Every word is a placeholder
// or an invented night's (R2).
import 'dart:async';
import 'dart:convert';
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/pages/night_page.dart' show dreamLabel;
import 'package:souldreams/readings/close.dart';
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/readings/questions.dart';
import 'package:souldreams/journal/returning.dart';
import 'package:souldreams/words/lines.g.dart';
import 'package:souldreams/words/pending.g.dart';

import '../fixtures.dart';
import '../journal/memory_journal_files.dart';
import '../journal/zones.dart';
import 'readings_test.dart' show FakeServer;

Map<String, Object?> fileOf(Night n) => jsonDecode(utf8.decode(encodeNight(n))) as Map<String, Object?>;
Night? readFile(Map<String, Object?> json) => decodeNight(utf8.encode(jsonEncode(json)));

final t0 = DateTime.utc(2026, 10, 12, 9);

Close metClose({
  int tries = 0,
  List<String> questions = const [],
  List<Write> writes = const [],
  List<Reflection> reflections = const [],
  List<Reflection> responses = const [],
}) => Close(
  asked: [Asked(AskKind.response, answer: '[a]'), Asked(AskKind.night), Asked(AskKind.waking)],
  met: true,
  writes: writes,
  reflections: reflections,
  last: t0.add(const Duration(minutes: 30)),
  questions: questions,
  responses: responses,
  questionsTries: tries,
);

void main() {
  late List<Night> nights;
  setUp(() => nights = nightsFromFixtures());
  Night several() => nights.firstWhere((n) => n.dreams.length >= 3);

  group('the night file: rounds, dream, questions', () {
    final rounds = Opening(turns: [
      Turn(
        TurnKind.round,
        questions: ['[q1]', '[q2]', '[q3]'],
        kinds: ['figure', 'feeling', 'danger_room'],
        acknowledgement: '[ack]',
        answer: '[a1]',
      ),
      Turn(TurnKind.round, questions: ['[q4]'], answer: '[a2]'),
      Turn(TurnKind.round, questions: ['[q5]', '[q6]']),
    ]);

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

    test('rounds, dreams and questions keep every part, counted', () {
      final close = metClose(
        questions: ['[c1]', '[c2]', '[c3]'],
        writes: [Write('[w1]', t0.add(const Duration(minutes: 10))), Write('[w2]', t0.add(const Duration(minutes: 20)))],
        reflections: [Reflection('[r1]', t0.add(const Duration(minutes: 5)))],
        responses: [Reflection('[p1]', t0.add(const Duration(minutes: 11))), Reflection('[p2]', t0.add(const Duration(minutes: 21)))],
      );
      final n = several()
          .withReadings([Reading(0, '[x]', dream: 2), Reading(1, '[y]', dream: 0), Reading(2, '[arc]', kind: ReadingKind.arc)])
          .withOpening(rounds)
          .withClose(close);
      final back = readFile(fileOf(n))!;
      expect(back, n);
      expect(back.opening!.turns.length, 3);
      expect([for (final t in back.opening!.turns) t.questions.length], [3, 1, 2]);
      expect(back.opening!.turns.first.kinds, ['figure', 'feeling', 'danger_room']);
      expect(back.opening!.turns.first.acknowledgement, '[ack]');
      expect(back.opening!.turns.last.answer, isNull);
      expect([for (final r in back.readings!) r.dream], [2, 0, null]);
      expect(back.close!.questions, ['[c1]', '[c2]', '[c3]']);
      expect(back.close!.writes.length, 2);
      expect(back.close!.reflections.length, 1);
      expect(back.close!.responses.length, 2);
    });

    test('a file written before them still reads whole', () {
      final n = several()
          .withReadings([Reading(0, '[x]'), Reading(1, '[y]')])
          .withOpening(Opening(turns: [Turn(TurnKind.question, line: '[q]', answer: '[a]')]))
          .withClose(metClose());
      final json = fileOf(n);
      // Nothing of the new shape is written where it is not used.
      expect(json['version'], formatVersion);
      expect((json['readings']! as List).every((r) => !(r as Map).containsKey('dream')), isTrue);
      expect(((json['opening']! as Map)['turns'] as List).every((t) => !(t as Map).containsKey('questions')), isTrue);
      expect((json['close']! as Map).containsKey('questions'), isFalse);
      expect((json['close']! as Map).containsKey('responses'), isFalse);
      expect(readFile(json), n);
    });

    test('damage is refused, never repaired', () {
      final n = several()
          .withReadings([Reading(0, '[x]', dream: 1)])
          .withOpening(rounds)
          .withClose(metClose(questions: ['[c1]', '[c2]', '[c3]'], writes: [Write('[w]', t0.add(const Duration(minutes: 9)))]));
      Map<String, Object?> copy() => jsonDecode(jsonEncode(fileOf(n))) as Map<String, Object?>;
      expect(readFile(copy()), n);
      // A round with no questions, or a question turn holding some.
      var json = copy();
      (((json['opening']! as Map)['turns'] as List).first as Map).remove('questions');
      expect(readFile(json), isNull);
      json = copy();
      (((json['opening']! as Map)['turns'] as List).first as Map)['kind'] = 'question';
      expect(readFile(json), isNull);
      // A kind that is not E's.
      json = copy();
      (((json['opening']! as Map)['turns'] as List).first as Map)['kinds'] = ['why', 'why', 'why'];
      expect(readFile(json), isNull);
      // Four questions in a round.
      json = copy();
      (((json['opening']! as Map)['turns'] as List).first as Map)['questions'] = ['a', 'b', 'c', 'd'];
      expect(readFile(json), isNull);
      // A negative or non-whole dream.
      for (final bad in [-1, 1.5, '1']) {
        json = copy();
        ((json['readings']! as List).first as Map)['dream'] = bad;
        expect(readFile(json), isNull, reason: '$bad');
      }
      // Two questions, a response with no questions, more responses than answers.
      json = copy();
      ((json['close']! as Map)['questions'] as List).removeLast();
      expect(readFile(json), isNull);
      json = copy();
      ((json['close']! as Map)['responses'] as List).add(Reflection('[p]', t0.add(const Duration(minutes: 40))).toJson());
      ((json['close']! as Map)['responses'] as List).add(Reflection('[q]', t0.add(const Duration(minutes: 41))).toJson());
      expect(readFile(json), isNull);
      json = copy();
      (json['close']! as Map).remove('responses');
      expect(readFile(json), isNull);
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
      expect(() => metClose(questions: ['a', 'b']), throwsArgumentError);
      expect(() => metClose(questions: ['a', 'b', ' ']), throwsArgumentError);
      expect(() => metClose(responses: [Reflection('[p]', t0)]), throwsArgumentError);
      final w = Write('[w]', t0.add(const Duration(minutes: 1)));
      expect(() => metClose(writes: [w], responses: [Reflection('[p]', t0)]), throwsArgumentError);
      expect(() => metClose(questions: ['a', 'b', 'c'], writes: [w], responses: [Reflection('[p]', t0), Reflection('[q]', t0)]), throwsArgumentError);
      expect(() => metClose(questions: ['a', 'b', 'c'], responses: [Reflection('[p]', t0)]), throwsArgumentError);
    });
  });

  group("a reading's dream label", () {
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
  });

  group('our server', () {
    late FakeServer server;
    final beta = 'Ab0' * 16;
    setUp(() async {
      server = await FakeServer.start();
      addTearDown(server.stop);
    });

    Map<String, Object?> readingReply(Object? dream, {bool absent = false}) => {
      'readings': [
        {'lens': 0, 'text': '[x]', 'kind': 'reading', 'why': null, if (!absent) 'dream': dream},
      ],
      'band': {'press': null, 'series': null},
      'usage': <Object>[],
    };

    test("a reading's dream key: whole, or absent; never negative, never text", () async {
      server.reply = jsonEncode(readingReply(2));
      expect((await postReading(server.url, beta, {'lang': 'en', 'dreams': ['[a]']})).readings.single.dream, 2);
      server.reply = jsonEncode(readingReply(null, absent: true));
      expect((await postReading(server.url, beta, {'lang': 'en', 'dreams': ['[a]']})).readings.single.dream, isNull);
      for (final bad in [-1, '1', 1.5]) {
        server.reply = jsonEncode(readingReply(bad));
        await expectLater(
          () => postReading(server.url, beta, {'lang': 'en', 'dreams': ['[a]']}),
          throwsA(isA<ReadingFailure>()),
          reason: '$bad',
        );
      }
    });

    Map<String, Object?> opening(Object? next) => {'next': next, 'usage': <Object>[]};
    Map<String, Object?> round(List<Map<String, Object?>> qs, {Object? ack}) =>
        {'kind': 'round', 'line': null, 'image': null, 'questions': qs, 'acknowledgement': ack};

    test("/opening's round: its questions with their kinds, its acknowledgement or none", () async {
      server.reply = jsonEncode(opening(round([
        {'kind': 'figure', 'question': '[q1]'},
        {'kind': 'feeling', 'question': '[q2]'},
        {'kind': 'bridge', 'question': '[q3]'},
      ], ack: '[ack]')));
      final a = await postOpening(server.url, beta, {'lang': 'en'});
      expect(a.next!.kind, TurnKind.round);
      expect(a.next!.questions, ['[q1]', '[q2]', '[q3]']);
      expect(a.next!.kinds, ['figure', 'feeling', 'bridge']);
      expect(a.next!.acknowledgement, '[ack]');
      server.reply = jsonEncode(opening(round([{'kind': 'detail', 'question': '[q]'}])));
      expect((await postOpening(server.url, beta, {'lang': 'en'})).next!.acknowledgement, isNull);
    });

    test("/opening's round of another shape is no answer: -1", () async {
      for (final bad in [
        round([]),
        round([{'kind': 'figure', 'question': '[a]'}, {'kind': 'figure', 'question': '[b]'}, {'kind': 'figure', 'question': '[c]'}, {'kind': 'figure', 'question': '[d]'}]),
        round([{'kind': 'unknown', 'question': '[a]'}]),
        round([{'kind': 'figure', 'question': ' '}]),
        round([{'kind': 'figure', 'question': '[a]', 'n': 1}]),
        round([{'kind': 'figure', 'question': '[a]'}], ack: 4),
        {...round([{'kind': 'figure', 'question': '[a]'}]), 'line': '[x]'},
      ]) {
        server.reply = jsonEncode(opening(bad));
        await expectLater(() => postOpening(server.url, beta, {'lang': 'en'}), throwsA(isA<ReadingFailure>()), reason: '$bad');
      }
    });

    Map<String, Object?> questionsAnswer(Object? q) => {'questions': q, 'usage': <Object>[]};

    test('/questions: three questions, or none; nothing else', () async {
      server.reply = jsonEncode(questionsAnswer(['[a]', '[b]', '[c]']));
      expect(await postQuestions(server.url, beta, {'lang': 'en'}), ['[a]', '[b]', '[c]']);
      expect(server.requests.single.path, '/questions');
      server.reply = jsonEncode(questionsAnswer(null));
      expect(await postQuestions(server.url, beta, {'lang': 'en'}), isNull);
      for (final bad in [['[a]', '[b]'], ['[a]', '[b]', ' '], ['[a]', '[b]', 3], 'x']) {
        server.reply = jsonEncode(questionsAnswer(bad));
        await expectLater(() => postQuestions(server.url, beta, {'lang': 'en'}), throwsA(isA<ReadingFailure>()), reason: '$bad');
      }
      server.reply = jsonEncode({...questionsAnswer(['[a]', '[b]', '[c]']), 'extra': 1});
      await expectLater(() => postQuestions(server.url, beta, {'lang': 'en'}), throwsA(isA<ReadingFailure>()));
    });
  });

  group('the requests', () {
    final images = {'images': [{'word': 'fox', 'dream': 1}, {'word': 'door', 'dream': 2}]};
    Night earlier(Night n, String id, List<String> dreams, int day) => Night(
      id: id * 32,
      firstRecorded: DateTime.utc(2020, 9, day, 6),
      date: (year: 2020, month: 9, day: day),
      closes: DateTime.utc(2020, 9, day, 20),
      lang: n.lang,
      name: null,
      dreams: dreams,
    );

    test("a round goes as numbered questions with one answer", () {
      final n = several().withOpening(Opening(turns: [
        Turn(TurnKind.round, questions: ['[q1]', '[q2]'], kinds: ['figure', 'feeling'], acknowledgement: '[ack]', answer: '[a]'),
        Turn(TurnKind.round, questions: ['[q3]']),
      ]));
      expect(turnsOf(n.opening!), [
        {
          'kind': 'round',
          'questions': [
            {'n': 1, 'kind': 'figure', 'question': '[q1]'},
            {'n': 2, 'kind': 'feeling', 'question': '[q2]'},
          ],
          'acknowledgement': '[ack]',
          'answer': '[a]',
        },
      ]);
    });

    test('only what returns, as spelled then, three dates at most', () {
      final n = several().withOpening(Opening(state: images, turns: [Turn(TurnKind.round, questions: ['[q]'], answer: '[a]')]));
      final others = [
        earlier(n, 'a', ['I met a Fox at the gate.'], 3),
        earlier(n, 'b', ['A foxlike dream, a door of oak.'], 5),
        earlier(n, 'c', ['the fox again, and the fox'], 7),
        earlier(n, 'd', ['Fox.'], 9),
        earlier(n, 'e', ['FOX!'], 11),
        earlier(n, 'f', ['a foxlike thing, no more'], 12),
        earlier(n, '1', ['an outfox of it'], 13),
      ];
      final back = returningFor(n, others);
      // "foxlike" is not the word; its spelling is the latest earlier night's; three dates at most, latest first.
      expect(returningJson(back), [
        {'word': 'FOX', 'dates': ['2020-09-11', '2020-09-09', '2020-09-07']},
        {'word': 'door', 'dates': ['2020-09-05']},
      ]);
    });

    test('tonight never returns to itself; none shows in a request', () {
      final n = several().withOpening(Opening(state: images, turns: [Turn(TurnKind.round, questions: ['[q]'], answer: '[a]')]));
      final itself = Night(
        id: n.id,
        firstRecorded: n.firstRecorded,
        date: n.date,
        closes: n.closes,
        lang: n.lang,
        name: null,
        dreams: ['a fox at the door'],
        opening: n.opening,
      );
      expect(returningFor(itself, [itself]), isEmpty);
      expect(returningFor(several(), [earlier(n, 'a', ['a fox'], 3)]), isEmpty);
      expect(openingRequest(n).containsKey('returning'), isFalse);
      expect(openingRequest(n, [(word: 'fox', dates: ['2020-09-03'])])['returning'], [
        {'word': 'fox', 'dates': ['2020-09-03']},
      ]);
    });

    test('a night recorded after tonight is not an earlier night', () {
      final n = several().withOpening(Opening(state: images, turns: [Turn(TurnKind.round, questions: ['[q]'], answer: '[a]')]));
      final later = Night(
        id: 'c' * 32,
        firstRecorded: n.firstRecorded.add(const Duration(days: 400)),
        date: n.date,
        closes: n.closes.add(const Duration(days: 400)),
        lang: n.lang,
        name: null,
        dreams: ['a fox again'],
      );
      expect(returningFor(n, [later]), isEmpty);
      expect(returningFor(n, [later, earlier(n, 'a', ['a fox'], 3)]).single.dates, ['2020-09-03']);
    });

    test('at most ten words return, each date once', () {
      final words = [for (var i = 0; i < 12; i++) 'word${String.fromCharCode(97 + i)}'];
      final n = several().withOpening(Opening(
        state: {'images': [for (final w in words) {'word': w, 'dream': 1}]},
        turns: [Turn(TurnKind.round, questions: ['[q]'], answer: '[a]')],
      ));
      // Two earlier nights of the same day hold every word: one date each.
      final back = returningFor(n, [earlier(n, 'a', [words.join(' ')], 3), earlier(n, 'b', [words.join(' ')], 3)]);
      expect(back.length, 10);
      expect([for (final r in back) r.word], words.take(10));
      expect(back.every((r) => r.dates.length == 1), isTrue);
    });

    test("the questions' request: readings, writes, reflection, returning", () {
      final close = metClose(
        writes: [Write('[w]', t0.add(const Duration(minutes: 10)))],
        reflections: [Reflection('[r1]', t0.add(const Duration(minutes: 5)))],
      );
      final n = several()
          .withReadings([Reading(0, '[x]'), Reading(1, '[d]', kind: ReadingKind.decline)])
          .withOpening(Opening(state: images, turns: [Turn(TurnKind.round, questions: ['[q]'], answer: '[a]')]))
          .withClose(close);
      final body = questionsRequest(n, [(word: 'fox', dates: ['2020-09-03'])])!;
      expect(body['readings'], [
        {'lens': 0, 'text': '[x]', 'kind': 'reading'},
      ]);
      expect(body['writes'], ['[a]', '[w]']);
      expect((body['turns']! as List).single, containsPair('answer', '[a]'));
      expect(body['reflection'], '[r1]');
      expect(body['returning'], [
        {'word': 'fox', 'dates': ['2020-09-03']},
      ]);
      expect(body['inventory'], ['fox', 'door']);
      expect(questionsRequest(several(), const []), isNull, reason: 'a night not read');
      final silent = several().withReadings([Reading(0, '[x]')]).withClose(
        Close(asked: [Asked(AskKind.response), Asked(AskKind.night), Asked(AskKind.waking)], met: true, last: t0),
      );
      expect(questionsRequest(silent, const []), isNull, reason: 'nothing the dreamer said: no request');
    });

    test('a reflection request carries the questions a write answers, once asked', () {
      final plain = several().withReadings([Reading(0, '[x]')]).withClose(
        metClose(writes: [Write('[w]', t0.add(const Duration(minutes: 10)))]),
      );
      expect(reflectionRequest(plain)!.containsKey('questions'), isFalse);
      final asked = several().withReadings([Reading(0, '[x]')]).withClose(
        metClose(questions: ['[c1]', '[c2]', '[c3]'], writes: [Write('[w]', t0.add(const Duration(minutes: 10)))]),
      );
      expect(reflectionRequest(asked)!['questions'], ['[c1]', '[c2]', '[c3]']);
      // The server counts three at most (0 to 2 given): a close of three reflections still asks within it.
      final full = several().withReadings([Reading(0, '[x]')]).withClose(
        metClose(
          questions: ['[c1]', '[c2]', '[c3]'],
          writes: [Write('[w]', t0.add(const Duration(minutes: 10)))],
          reflections: [
            for (var i = 0; i < 3; i++) Reflection('[r$i]', t0.add(Duration(minutes: 2 + i))),
          ],
        ),
      );
      expect(reflectionRequest(full)!['given'], 2);
    });
  });

  group('an opening in rounds', () {
    late Journal journal;
    late List<(String, Map<String, Object?>)> sent;
    late List<String> captured;
    late List<Turn?> script;

    setUp(() async {
      final store = await JournalStore.open(MemoryJournalFiles());
      journal = Journal(store, zone: const FixedZone(1), random: Random(4));
      for (final n in nights) {
        await store.save(n);
      }
      sent = [];
      captured = [];
      script = [
        for (var i = 1; i <= 3; i++)
          Turn(TurnKind.round, questions: ['[r$i q1]', '[r$i q2]', '[r$i q3]'], kinds: ['figure', 'feeling', 'detail']),
        null,
      ];
    });

    Session session(Night n) => Session(
      journal: journal,
      id: n.id,
      send: OpeningSend(
        mirror: (body) async => (dreams: n.dreams, splits: const <MirrorSplit>[], usage: null, lines: null),
        next: (body) async {
          sent.add(('opening', body));
          return (next: script.removeAt(0), usage: null, state: null);
        },
      ),
      reader: Reader((body) async {
        sent.add(('reading', body));
        return (readings: [Reading(0, '[x]')], band: Band(), usage: null);
      }),
      capture: (night, text) async {
        captured.add(text);
        return 1;
      },
    );

    Future<Session> atFirstRound(Night n) async {
      final s = session(n);
      addTearDown(s.dispose);
      await s.start();
      expect(s.stage, Stage.mirror);
      expect(await s.looksRight(), isTrue);
      return s;
    }

    test('round 1: one app turn of three questions, one answer', () async {
      final s = await atFirstRound(nights[0]);
      expect(s.stage, Stage.turn);
      final turn = s.opening!.turns.single;
      expect(turn.kind, TurnKind.round);
      expect(turn.questions, ['[r1 q1]', '[r1 q2]', '[r1 q3]']);
      expect(turn.kinds, ['figure', 'feeling', 'detail']);
      expect(turn.answer, isNull);
    });

    test('one answer a round, three rounds, then the readings', () async {
      final s = await atFirstRound(nights[0]);
      expect(await s.answer('[one] for all three'), isTrue);
      expect(s.stage, Stage.turn);
      expect(s.opening!.turns.length, 2);
      expect(await s.answer('[two]'), isTrue);
      expect(await s.answer('[three]'), isTrue);
      expect(s.stage, Stage.read);
      final night = (await journal.night(nights[0].id))!;
      expect([for (final t in night.opening!.turns) t.answer], ['[one] for all three', '[two]', '[three]']);
      expect(night.opening!.turns.every((t) => t.kind == TurnKind.round), isTrue);
      expect(captured, ['[one] for all three', '[two]', '[three]']);
    });

    test('a fourth round from the server: readings follow', () async {
      script = [for (var i = 1; i <= 4; i++) Turn(TurnKind.round, questions: ['[r$i q1]'])];
      final s = await atFirstRound(nights[0]);
      await s.answer('[1]');
      await s.answer('[2]');
      await s.answer('[3]');
      expect(s.stage, Stage.read);
      expect((await journal.night(nights[0].id))!.opening!.turns.length, 3);
    });

    test('each request holds the rounds answered, as the server reads them', () async {
      final s = await atFirstRound(nights[0]);
      await s.answer('[one]');
      final second = sent.where((x) => x.$1 == 'opening').last.$2['turns']! as List<Object?>;
      expect(second.single, {
        'kind': 'round',
        'questions': [
          {'n': 1, 'kind': 'figure', 'question': '[r1 q1]'},
          {'n': 2, 'kind': 'feeling', 'question': '[r1 q2]'},
          {'n': 3, 'kind': 'detail', 'question': '[r1 q3]'},
        ],
        'acknowledgement': null,
        'answer': '[one]',
      });
    });

    test('Interpret Now at every round: typed words are the answer', () async {
      var i = 0;
      for (final typed in ['[typed]', '']) {
        final n = nights[i++];
        script = [Turn(TurnKind.round, questions: ['[q]']), null];
        final s = await atFirstRound(n);
        await s.interpretNow(typed);
        expect(s.stage, Stage.read);
        expect((await journal.night(n.id))!.opening!.turns.single.answer, typed.isEmpty ? isNull : typed);
        final turns = sent.last.$2['turns']! as List<Object?>;
        expect(turns.length, typed.isEmpty ? 0 : 1);
      }
    });

    test('a blank answer is no answer, and the opening waits', () async {
      final s = await atFirstRound(nights[0]);
      expect(await s.answer('   '), isFalse);
      expect(s.opening!.turns.single.answer, isNull);
      expect(s.stage, Stage.turn);
    });

    test('resumed: the round waiting is shown, not asked again', () async {
      final s = await atFirstRound(nights[0]);
      await s.answer('[one]');
      final before = sent.length;
      final again = session(nights[0]);
      addTearDown(again.dispose);
      await again.start();
      expect(again.stage, Stage.turn);
      expect(sent.length, before);
      expect(again.opening!.turns.length, 2);
    });
  });

  group('the close: three questions, a response to every answer after them', () {
    late Journal journal;
    late DateTime clock;
    late List<Map<String, Object?>> bodies;
    late List<List<Returning>> asked;

    setUp(() async {
      final store = await JournalStore.open(MemoryJournalFiles());
      clock = DateTime.utc(2026, 10, 12, 9);
      journal = Journal(store, zone: const FixedZone(1), random: Random(4), now: () => clock);
      for (final n in nights) {
        await store.save(n);
      }
      bodies = [];
      asked = [];
      expect(
        await journal.keepReadings(nights[0].id, [Reading(0, '[one]')], opening: Opening(), band: Band()),
        isTrue,
      );
    });

    Future<CloseSession> open({QuestionSource? questions, bool left = false}) async {
      final s = CloseSession(
        journal: journal,
        id: nights[0].id,
        reflect: (body) async {
          bodies.add(jsonDecode(jsonEncode(body)) as Map<String, Object?>);
          return left
              ? (text: null, quotes: const <Quote>[], usage: null, leftOut: true)
              : (text: '[f${bodies.length}]', quotes: const <Quote>[], usage: null, leftOut: false);
        },
        questions: questions,
        now: () => clock,
      );
      addTearDown(s.dispose);
      await s.start();
      return s;
    }

    Future<List<String>?> three(Night n, List<Returning> returning) async {
      asked.add(returning);
      return ['[c1]', '[c2]', '[c3]'];
    }

    Future<void> meet(CloseSession s) async {
      await s.answer('[a]');
      await s.next();
      await s.next();
    }

    Future<Close> close() async => (await journal.night(nights[0].id))!.close!;

    test('after the reflection the three questions are kept', () async {
      final s = await open(questions: three);
      await meet(s);
      final c = await close();
      expect(c.questions, ['[c1]', '[c2]', '[c3]']);
      expect(c.reflections.length, 1);
      expect(bodies.length, 1);
      expect(bodies.single.containsKey('questions'), isFalse, reason: 'the first reflection precedes them');
    });

    test('a source giving none, two or failing: the close has none', () async {
      for (final source in <QuestionSource?>[
        null,
        (n, r) async => null,
        (n, r) async => ['[a]', '[b]'],
        (n, r) async => ['[a]', '[b]', ' '],
        (n, r) async => throw StateError('x'),
      ]) {
        final fresh = await JournalStore.open(MemoryJournalFiles());
        journal = Journal(fresh, zone: const FixedZone(1), random: Random(4), now: () => clock);
        for (final n in nights) {
          await fresh.save(n);
        }
        await journal.keepReadings(nights[0].id, [Reading(0, '[one]')], opening: Opening(), band: Band());
        final s = await open(questions: source);
        await meet(s);
        expect((await close()).questions, isEmpty);
        expect((await close()).met, isTrue);
      }
    });

    test('every answer after them gets a response, no cap', () async {
      final s = await open(questions: three);
      await meet(s);
      for (var i = 1; i <= 6; i++) {
        clock = clock.add(const Duration(minutes: 1));
        expect(await s.write('[w$i]'), isTrue);
        final c = await close();
        expect(c.writes.length, i);
        expect(c.responses.length, i, reason: 'a response to answer $i');
        expect(c.reflections.length, 1, reason: 'the three reflections are not spent');
      }
      expect(bodies.length, 7);
      // Each hand-over carries the three questions and only the writes not yet responded to.
      expect([for (final b in bodies.skip(1)) b['from']], [1, 2, 3, 4, 5, 6]);
      expect(bodies.skip(1).every((b) => (b['questions']! as List).length == 3), isTrue);
      // The server counts three at most (0 to 2 given).
      expect(bodies.every((b) => (b['given']! as int) <= 2), isTrue);
    });

    test('after Add to Journal or a lapse, a response comes', () async {
      final s = await open(questions: three);
      await meet(s);
      expect(await s.addToJournal(), isTrue);
      clock = clock.add(const Duration(hours: 30));
      expect(await s.write('[late]'), isTrue);
      expect((await close()).responses.length, 1);
    });

    test('a response left out is not kept; the next carries both', () async {
      final s = await open(questions: three);
      await meet(s);
      clock = clock.add(const Duration(minutes: 1));
      var first = true;
      final fake = CloseSession(
        journal: journal,
        id: nights[0].id,
        reflect: (body) async {
          bodies.add(jsonDecode(jsonEncode(body)) as Map<String, Object?>);
          final out = first;
          first = false;
          return out
              ? (text: null, quotes: const <Quote>[], usage: null, leftOut: true)
              : (text: '[ok]', quotes: const <Quote>[], usage: null, leftOut: false);
        },
        now: () => clock,
      );
      addTearDown(fake.dispose);
      await fake.start();
      await fake.write('[w1]');
      expect((await close()).responses, isEmpty);
      clock = clock.add(const Duration(minutes: 1));
      await fake.write('[w2]');
      expect((await close()).responses.length, 1);
      expect(bodies.last['from'], 1);
    });

    test('questions never received are asked for once more', () async {
      var calls = 0;
      Future<List<String>?> flaky(Night n, List<Returning> r) async {
        calls++;
        if (calls == 1) throw StateError('network');
        return ['[c1]', '[c2]', '[c3]'];
      }

      final s = await open(questions: flaky);
      await meet(s);
      expect((await close()).questions, isEmpty);
      expect((await close()).questionsTries, 1);
      expect(calls, 1);
      await open(questions: flaky);
      expect(calls, 2);
      expect((await close()).questions, ['[c1]', '[c2]', '[c3]']);
      await open(questions: flaky);
      expect(calls, 2, reason: 'questions in hand are not asked for again');
    });

    test('the second try is the last', () async {
      var calls = 0;
      Future<List<String>?> never(Night n, List<Returning> r) async {
        calls++;
        throw StateError('network');
      }

      final s = await open(questions: never);
      await meet(s);
      await open(questions: never);
      expect(calls, 2);
      expect((await close()).questionsTries, 2);
      await open(questions: never);
      await open(questions: never);
      expect(calls, 2);
      expect((await close()).questions, isEmpty);
    });

    test('none from the server is an answer: not asked for again', () async {
      var calls = 0;
      Future<List<String>?> none(Night n, List<Returning> r) async {
        calls++;
        return null;
      }

      final s = await open(questions: none);
      await meet(s);
      expect((await close()).questionsTries, 2);
      await open(questions: none);
      expect(calls, 1);
    });

    test('a kill mid-request leaves the mark: the next open asks', () async {
      var calls = 0;
      final hung = Completer<List<String>?>();
      Future<List<String>?> source(Night n, List<Returning> r) {
        calls++;
        return calls == 1 ? hung.future : Future.value(['[c1]', '[c2]', '[c3]']);
      }

      final s = await open(questions: source);
      unawaited(meet(s));
      for (var i = 0; i < 200 && calls == 0; i++) {
        await Future<void>.delayed(Duration.zero);
      }
      expect(calls, 1);
      expect((await close()).questionsTries, 1, reason: 'kept before the request goes');
      await open(questions: source);
      expect(calls, 2);
      expect((await close()).questions, ['[c1]', '[c2]', '[c3]']);
    });

    test('a night not met, or no source, is not asked', () async {
      var calls = 0;
      Future<List<String>?> source(Night n, List<Returning> r) async {
        calls++;
        return ['[c1]', '[c2]', '[c3]'];
      }

      await open(questions: source);
      expect(calls, 0);
      final s = await open(questions: null);
      await meet(s);
      expect((await close()).questionsTries, 0);
      await open(questions: source);
      expect(calls, 0, reason: 'no source, no mark to retry from');
    });

    test('what returns is given to the source, asked once', () async {
      final s = await open(questions: three);
      await meet(s);
      expect(asked.length, 1);
      await s.write('[w]');
      expect(asked.length, 1, reason: 'asked once');
    });
  });
}
