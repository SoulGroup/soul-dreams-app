// The close, in plain Dart (D171; close-spec §1, §2, §4; head's messages 70 to 73): the one invitation, Next, Add to
// Journal, the first response and every later one (no cap, no count), the questions' place, the plain possibility, what
// goes to /reflection and what never does, the kept words, and what Life Context is given. Every word here is a
// placeholder or an invented night's (R2).
import 'dart:async';
import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/close.dart';
import 'package:souldreams/journal/returning.dart';
import 'package:souldreams/readings/questions.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/words/lines.g.dart' show Lang;

import '../fixtures.dart';
import '../journal/memory_journal_files.dart';
import '../journal/zones.dart';
import 'readings_test.dart' show BrokenFiles, FakeServer;

/// One reflection call's counts, made up for the tests.
const reflectionCall = {
  'step': 'reflection', 'model': 'stand-in-reflection', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0,
  'cost': 0,
};

/// Our server's /reflection, faked: each body as sent, and its answer.
final class FakeReflect {
  final bodies = <Map<String, Object?>>[];

  /// Thrown instead of an answer while set.
  Object? fail;

  /// When set, each answer waits for it.
  Completer<void>? gate;

  /// The quotes each answer gives.
  List<Quote> quotes = const [];

  /// When true, the empty case.
  bool empty = false;

  /// When true, a reflection left out: no paragraph, told from the empty case (D197).
  bool leftOut = false;

  /// When true, each response comes marked as carrying the plain possibility.
  bool grounding = false;

  Future<ReflectAnswer> call(Map<String, Object?> body) async {
    bodies.add(jsonDecode(jsonEncode(body)) as Map<String, Object?>);
    if (gate case final g?) await g.future;
    if (fail case final f?) throw f;
    if (leftOut) return (text: null, quotes: const <Quote>[], usage: null, leftOut: true, grounding: false);
    return (
      text: empty ? null : '[f${bodies.length}]',
      quotes: empty ? const <Quote>[] : quotes,
      usage: null,
      leftOut: false,
      grounding: grounding,
    );
  }
}

/// Our server's /questions, faked: the night each call was made for, what each was given besides, and its answer.
final class FakeQuestions {
  FakeQuestions(this.order);

  /// Shared with the reflection's closure, so the order of the two kinds of call can be read.
  final List<String> order;
  final nights = <Night>[];
  final kept = <List<Map<String, Object>>>[];

  /// What each call answers; null for none.
  QuestionsAnswer? answer = (questions: ['[q1]', '[q2]', '[q3]'], grounding: false);

  Future<QuestionsAnswer?> call(Night night, List<Returning> returning, List<Map<String, Object>> given) async {
    order.add('v');
    nights.add(night);
    kept.add(given);
    return answer;
  }
}

/// The journal's folder in memory, whose [failOn]th read from now fails,
/// once: a keep whose reading back fails.
final class ReadBackFails extends MemoryJournalFiles {
  int failOn = 0;

  @override
  Future<Uint8List?> read(String name) async {
    if (failOn > 0 && --failOn == 0) throw StateError('journal-io');
    return super.read(name);
  }
}

const readKeys = {'lang', 'read', 'dreams', 'readings', 'marks', 'writes', 'from', 'quoted', 'responses', 'inventory'};
const unreadKeys = {'lang', 'read', 'dreams', 'writes', 'from', 'quoted', 'given', 'inventory'};

void main() {
  setUpAll(() => initializeDateFormatting());

  final beta = 'Ab0' * 16;

  late List<String> lines;
  late MemoryJournalFiles files;
  late JournalStore store;
  late Journal journal;
  late List<Night> nights;
  late DateTime clock;
  late FakeReflect reflect;
  late List<(String, String)> captured;
  final readings = [
    Reading(0, '[one]', concepts: ['[k1]', '[k2]']),
    Reading(1, '[declined]', kind: ReadingKind.decline),
    Reading(2, '[two]'),
  ];
  final band = Band(press: '[press]', series: Series(1, '[series]'));
  final opening = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[stood]')]);

  setUp(() async {
    JournalStore.newQueueForTests();
    lines = [];
    final sink = SafeLog.sink;
    SafeLog.sink = lines.add;
    addTearDown(() => SafeLog.sink = sink);
    files = MemoryJournalFiles();
    store = await JournalStore.open(files);
    clock = DateTime.utc(2026, 10, 12, 9);
    journal = Journal(store, zone: const FixedZone(1), random: Random(4), now: () => clock);
    nights = nightsFromFixtures();
    for (final n in nights) {
      await store.save(n);
    }
    reflect = FakeReflect();
    captured = [];
  });

  String id0() => nights[0].id;

  Future<void> readIt([int i = 0]) async {
    expect(await journal.keepReadings(nights[i].id, readings, opening: opening, band: band), isTrue);
  }

  Future<CloseSession> session([int i = 0, ReflectSend? send, QuestionSource? questions, KeptSource? kept]) async {
    final s = CloseSession(
      journal: journal,
      id: nights[i].id,
      reflect: send ?? reflect.call,
      questions: questions,
      kept: kept,
      capture: (night, text) async {
        captured.add((night, text));
        return 1;
      },
      now: () => clock,
    );
    addTearDown(s.dispose);
    await s.start();
    return s;
  }

  Future<Close> closeOf([int i = 0]) async => (await journal.night(nights[i].id))!.close!;

  void tick([Duration d = const Duration(minutes: 1)]) => clock = clock.add(d);

  Future<int> failure(Future<void> f) async {
    try {
      await f;
    } on ReadingFailure catch (e) {
      return e.status;
    }
    fail('no failure');
  }

  group('our server', () {
    late FakeServer server;
    setUp(() async {
      server = await FakeServer.start();
      addTearDown(server.stop);
    });

    final body = {
      'lang': 'en',
      'read': true,
      'dreams': ['[a]'],
      'readings': [
        {'lens': 0, 'text': '[one]', 'kind': 'reading'},
      ],
      'marks': [],
      'writes': ['[w]'],
      'from': 0,
      'quoted': [],
      'responses': [],
      'inventory': [],
    };
    Map<String, Object?> site(String list, int index, int start, int end) => {
          'source': {'list': list, 'index': index},
          'start': start,
          'end': end,
        };

    test('POST /reflection: the beta key and the request alone', () async {
      server.reply = jsonEncode({
        'reflection': {'text': '[f]', 'quotes': [site('writes', 0, 0, 3), site('readings', 0, 1, 4)]},
        'left_out': false,
        'usage': [reflectionCall],
      });
      final answer = await postReflection(server.url, beta, body);
      expect(answer.text, '[f]');
      expect(answer.leftOut, isFalse);
      expect(answer.quotes, [Quote(SourceList.writes, 0, 0, 3), Quote(SourceList.readings, 0, 1, 4)]);
      expect(answer.usage, [ModelUsage.fromJson(reflectionCall)]);
      final r = server.requests.single;
      expect((r.method, r.path), ('POST', '/reflection'));
      expect(jsonDecode(r.body), body);
      expect(r.headers['authorization'], ['Bearer $beta']);
      expect(r.headers.keys.toSet(), {'authorization', 'host', 'content-length', 'content-type', 'accept-encoding'});
    });

    test('the empty case: no paragraph, no quotes', () async {
      server.reply = jsonEncode({'reflection': null, 'left_out': false, 'usage': []});
      final answer = await postReflection(server.url, beta, body);
      expect(answer.text, isNull);
      expect(answer.quotes, isEmpty);
      expect(answer.leftOut, isFalse);
    });

    // Head's message 73: a read night's answer may say it carries the plain possibility (`grounding`).
    test('the answer may carry grounding, a boolean only', () async {
      server.reply = jsonEncode({'reflection': {'text': '[f]', 'quotes': []}, 'left_out': false, 'grounding': true, 'usage': []});
      expect((await postReflection(server.url, beta, body)).grounding, isTrue);
      server.reply = jsonEncode({'reflection': {'text': '[f]', 'quotes': []}, 'left_out': false, 'grounding': false, 'usage': []});
      expect((await postReflection(server.url, beta, body)).grounding, isFalse);
      server.reply = jsonEncode({'reflection': {'text': '[f]', 'quotes': []}, 'left_out': false, 'usage': []});
      expect((await postReflection(server.url, beta, body)).grounding, isFalse);
      for (final bad in <Object?>['yes', 1, null]) {
        server.reply = jsonEncode({'reflection': {'text': '[f]', 'quotes': []}, 'left_out': false, 'grounding': bad, 'usage': []});
        expect(await failure(postReflection(server.url, beta, body)), -1, reason: '$bad');
      }
    });

    test('a reflection left out: no paragraph, and not the empty case', () async {
      server.reply = jsonEncode({'reflection': null, 'left_out': true, 'usage': []});
      final answer = await postReflection(server.url, beta, body);
      expect(answer.text, isNull);
      expect(answer.quotes, isEmpty);
      expect(answer.leftOut, isTrue);
    });

    test('an answer not of the shape: -1; not 200: its status', () async {
      for (final reply in [
        {'reflection': null, 'left_out': false},
        {'left_out': false, 'reflection': null, 'usage': [], 'extra': 1},
        {'reflection': null, 'usage': []},
        {'reflection': null, 'left_out': 'yes', 'usage': []},
        {'reflection': {'text': '[f]', 'quotes': []}, 'left_out': true, 'usage': []},
        {'left_out': false, 'reflection': null, 'usage': [{...reflectionCall, 'cost': -1}]},
        {'left_out': false, 'reflection': {'text': ' ', 'quotes': []}, 'usage': []},
        {'left_out': false, 'reflection': {'text': '[f]'}, 'usage': []},
        {'left_out': false, 'reflection': {'text': '[f]', 'quotes': [], 'closedSet': false}, 'usage': []},
        {'left_out': false, 'reflection': {'text': '[f]', 'quotes': [site('marks', 0, 0, 1)]}, 'usage': []},
        {'left_out': false, 'reflection': {'text': '[f]', 'quotes': [site('writes', 1, 0, 1)]}, 'usage': []},
        {'left_out': false, 'reflection': {'text': '[f]', 'quotes': [site('writes', 0, 0, 4)]}, 'usage': []},
        {'left_out': false, 'reflection': {'text': '[f]', 'quotes': [site('dreams', 0, 2, 2)]}, 'usage': []},
        {'left_out': false, 'reflection': {'text': '[f]', 'quotes': [site('dreams', 0, -1, 2)]}, 'usage': []},
        {'left_out': false, 'reflection': {'text': '[f]', 'quotes': [{...site('dreams', 0, 0, 2), 'x': 1}]}, 'usage': []},
        {'left_out': false, 'reflection': {'text': '[f]', 'quotes': [{'source': {'list': 'dreams'}, 'start': 0, 'end': 1}]}, 'usage': []},
        {
          'left_out': false,
          'reflection': {
            'text': '[f]',
            'quotes': [
              {'source': {'list': 'dreams', 'index': 0, 'x': 1}, 'start': 0, 'end': 1},
            ],
          },
          'usage': [],
        },
        {'left_out': false, 'reflection': {'text': '[f]', 'quotes': [{...site('dreams', 0, 0, 1), 'end': 1.5}]}, 'usage': []},
      ]) {
        server.reply = jsonEncode(reply);
        expect(await failure(postReflection(server.url, beta, body)), -1, reason: '$reply');
      }
      server.status = 502;
      expect(await failure(postReflection(server.url, beta, body)), 502);
    });

    test("Dev's own: our server, with a well-shaped beta key", () async {
      server.reply = jsonEncode({'reflection': null, 'left_out': false, 'usage': [reflectionCall]});
      expect((await liveReflection(betaKey: beta, server: '${server.url}', keepUsage: true)(body)).usage, hasLength(1));
      expect((await liveReflection(betaKey: beta, server: '${server.url}')(body)).usage, isNull);
      expect(await failure(liveReflection(betaKey: 'short', server: '${server.url}')(body)), -2);
      expect(await failure(liveReflection(betaKey: beta, server: '')(body)), -2);
      expect(server.requests, hasLength(2));
      server.reply = jsonEncode({'reflection': null, 'left_out': true, 'usage': []});
      expect((await liveReflection(betaKey: beta, server: '${server.url}')(body)).leftOut, isTrue);
    });
  });

  group('a read night: the one invitation', () {
    test('the first write answers it and is answered', () async {
      await readIt();
      final s = await session();
      expect(s.stage, CloseStage.response);
      expect(await journal.night(id0()).then((n) => n!.close), isNull);
      expect(await s.answer('[r]'), isTrue);
      expect(s.stage, CloseStage.space);
      final c = await closeOf();
      expect(c.asked, [Asked(AskKind.response, answer: '[r]')]);
      expect(c.met, isTrue);
      expect(c.writes, isEmpty);
      expect(c.last, clock);
      expect(c.marks, isEmpty);
      expect(c.reflections, [Reflection('[f1]', clock)]);
      expect(reflect.bodies.single['writes'], ['[r]']);
      expect(reflect.bodies.single['from'], 0);
      expect(reflect.bodies.single['responses'], <String>[]);
    });

    // The orchestration (D182): the invitation D composed a line for takes it, kept with its answer; one with none
    // keeps the stand-in (null). MP·21 is D's only line now (head's message 73).
    test('the invitation takes the line D composed, kept', () async {
      final lines = OpeningLines(mp21: '[mp21]');
      final composed = Opening(turns: opening.turns, now: opening.now, lines: lines);
      expect(await journal.keepReadings(nights[0].id, readings, opening: composed, band: band), isTrue);
      final s = await session();
      expect(await s.answer('[r]'), isTrue);
      expect((await closeOf()).asked, [Asked(AskKind.response, line: '[mp21]', answer: '[r]')]);
    });

    test('Next passes it: no answer, no response, no second', () async {
      await readIt();
      final s = await session();
      expect(await s.next(), isTrue);
      expect(s.stage, CloseStage.space);
      final c = await closeOf();
      expect(c.asked, [Asked(AskKind.response)]);
      expect(c.met, isTrue);
      expect(reflect.bodies, isEmpty);
      expect(captured, isEmpty);
      expect(await s.next(), isFalse);
    });

    test('a blank answer is refused and keeps nothing', () async {
      await readIt();
      final s = await session();
      expect(await s.answer('  \n'), isFalse);
      expect(s.stage, CloseStage.response);
      expect((await journal.night(id0()))!.close, isNull);
    });

    test('no write before the invitation is met', () async {
      await readIt();
      final s = await session();
      expect(await s.write('[c]'), isFalse);
      expect((await journal.night(id0()))!.close, isNull);
      expect(reflect.bodies, isEmpty);
    });

    test('the session resumes where the night stands', () async {
      await readIt();
      final s = await session();
      expect((await session()).stage, CloseStage.response);
      await s.answer('[r]');
      expect((await session()).stage, CloseStage.space);
    });

    test('an older three-invitation close goes to the space', () async {
      await readIt();
      final was = Close(asked: [Asked(AskKind.response, answer: '[r]'), Asked(AskKind.night)], last: clock);
      expect(await journal.keepClose(id0(), was), isTrue);
      final s = await session();
      expect(s.stage, CloseStage.space);
      tick();
      expect(await s.write('[c]'), isTrue);
      final c = await closeOf();
      expect(c.met, isTrue);
      expect(c.writes.single.text, '[c]');
      expect(reflect.bodies.single['writes'], ['[r]', '[c]']);
    });
  });

  group('Add to Journal', () {
    test('available from the start, once; the dreamer stays on the night', () async {
      await readIt();
      final s = await session();
      expect(s.canAdd, isTrue);
      tick();
      expect(await s.addToJournal(), isTrue);
      final c = await closeOf();
      expect(c.added, clock);
      expect(c.asked, [Asked(AskKind.response)]);
      expect(s.stage, CloseStage.response);
      expect(s.canAdd, isFalse);
      tick();
      expect(await s.addToJournal(), isFalse);
      expect((await closeOf()).added, clock.subtract(const Duration(minutes: 1)));
    });

    test('from the space too', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      expect(s.canAdd, isTrue);
      expect(await s.addToJournal(), isTrue);
      expect((await closeOf()).added, isNotNull);
    });

    test("once added, the close's last action stands", () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      tick();
      await s.addToJournal();
      final addedAt = clock;
      tick();
      expect(await s.write('[c]'), isTrue);
      expect((await closeOf()).last, addedAt);
    });

    test('after it, every write is still kept and answered', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      await s.addToJournal();
      tick();
      expect(await s.write('[c]'), isTrue);
      expect(reflect.bodies, hasLength(2));
      final c = await closeOf();
      expect(c.writes.single.text, '[c]');
      expect(c.responses.single.text, '[f2]');
      expect(captured, [(id0(), '[r]'), (id0(), '[c]')]);
    });
  });

  group('the responses', () {
    test('none and no call when the invitation was passed', () async {
      await readIt();
      final s = await session();
      await s.next();
      expect(reflect.bodies, isEmpty);
      expect((await closeOf()).reflections, isEmpty);
      tick();
      await s.write('[c]');
      expect(reflect.bodies.single['writes'], ['[c]']);
      expect(reflect.bodies.single['from'], 0);
      expect(reflect.bodies.single['responses'], <String>[]);
    });

    // D201, question 31: the request carries the night's inventory words as the opening's state kept them.
    test("an older night's waking answer is never sent", () async {
      await readIt();
      final was = Close(
        asked: [
          Asked(AskKind.response, answer: '[r]'),
          Asked(AskKind.night, answer: '[n]'),
          Asked(AskKind.waking, answer: '[w]'),
        ],
        met: true,
        last: clock,
      );
      expect(await journal.keepClose(id0(), was), isTrue);
      final s = await session();
      tick();
      expect(await s.write('[c]'), isTrue);
      expect(reflect.bodies.single['writes'], ['[r]', '[n]', '[c]']);
    });

    test('the inventory: the state\'s images\' words, none kept', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      expect(reflect.bodies.single['inventory'], <String>[]);
    });

    test('the inventory words come from the state, blanks left out', () async {
      final kept = Opening(state: {
        'images': [
          {'word': '[door]', 'dream': 1},
          {'word': '  ', 'dream': 1},
          {'word': 7},
          '[stray]',
          {'word': '[boat]', 'dream': 2},
        ],
      });
      expect(await journal.keepReadings(nights[0].id, readings, opening: kept, band: band), isTrue);
      final s = await session();
      await s.answer('[r]');
      expect(reflect.bodies.single['inventory'], ['[door]', '[boat]']);
    });

    test('every write is answered: no cap, no count, one response each', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      for (var i = 1; i <= 6; i++) {
        tick();
        expect(await s.write('[c$i]'), isTrue);
      }
      expect(reflect.bodies, hasLength(7));
      for (final (i, b) in reflect.bodies.indexed) {
        expect(b['from'], i);
        expect(b['responses'], [for (var k = 1; k <= i; k++) '[f$k]']);
        expect(b.containsKey('given'), isFalse);
      }
      final c = await closeOf();
      expect([for (final r in c.reflections) r.text], ['[f1]']);
      expect([for (final r in c.responses) r.text], [for (var k = 2; k <= 7; k++) '[f$k]']);
      expect([for (final w in c.writes) w.text], [for (var k = 1; k <= 6; k++) '[c$k]']);
      expect(lines.where((l) => l.startsWith('reflection')), List.filled(7, 'reflectionRead'));
    });

    test('a write at the same instant follows the response', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      await s.write('[c1]');
      expect(reflect.bodies.last['from'], 1);
      clock = clock.subtract(const Duration(hours: 1));
      expect(await s.write('[c2]'), isTrue);
      expect(reflect.bodies.last['from'], 2);
      final c = await closeOf();
      expect(c.writes[1].at.isAfter(c.responses[0].at), isTrue);
    });

    // Head's message 63: nothing to respond to keeps nothing.
    test('the empty case is not kept', () async {
      await readIt();
      reflect.empty = true;
      final s = await session();
      await s.answer('[r]');
      final c = await closeOf();
      expect(c.reflections, isEmpty);
      expect(c.responses, isEmpty);
      expect(s.reflections, isEmpty);
      expect(reflect.bodies, hasLength(1));
    });

    test('quoted carries what was quoted; the response keeps its quotes', () async {
      await readIt();
      reflect.quotes = [Quote(SourceList.writes, 0, 0, 2), Quote(SourceList.readings, 1, 0, 3)];
      final s = await session();
      await s.answer('[r]');
      tick();
      await s.write('[c]');
      final second = reflect.bodies[1];
      expect(second['writes'], ['[r]', '[c]']);
      expect(second['from'], 1);
      expect(second['quoted'], [
        {'source': {'list': 'writes', 'index': 0}, 'start': 0, 'end': 2},
        {'source': {'list': 'readings', 'index': 1}, 'start': 0, 'end': 3},
      ]);
      expect((await closeOf()).reflections.first.quotes, reflect.quotes);
    });

    test('a failed response keeps the write; the next carries it', () async {
      await readIt();
      final s = await session();
      await s.next();
      reflect.fail = const ReadingFailure(502);
      tick();
      expect(await s.write('[c1]'), isTrue);
      expect(s.reflections, isEmpty);
      expect(s.reflecting, isFalse);
      expect((await closeOf()).writes.single.text, '[c1]');
      expect(lines, contains('closeFailed 0 502'));
      reflect.fail = StateError('x');
      clock = clock.subtract(const Duration(hours: 1));
      expect(await s.write('[c2]'), isTrue);
      expect(lines, contains('closeFailed 0 -3'));
      reflect.fail = null;
      tick();
      await s.write('[c3]');
      final last = reflect.bodies.last;
      expect(last['writes'], ['[c1]', '[c2]', '[c3]']);
      expect(last['from'], 0);
      expect(last['responses'], <String>[]);
      // The night's first response is the close's reflection, whenever it comes.
      expect((await closeOf()).reflections, hasLength(1));
      expect((await closeOf()).responses, isEmpty);
    });

    // D197: a response left out, after two tries on the server, shows nothing and counts as none given.
    test('a response left out shows nothing and keeps the write', () async {
      await readIt();
      final s = await session();
      await s.next();
      reflect.leftOut = true;
      tick();
      expect(await s.write('[c1]'), isTrue);
      expect((await closeOf()).responses, isEmpty);
      expect((await closeOf()).writes.single.text, '[c1]');
      expect(lines.where((l) => l.startsWith('closeFailed') || l == 'reflectionRead'), isEmpty);
      reflect.leftOut = false;
      tick();
      await s.write('[c2]');
      final last = reflect.bodies.last;
      expect(last['writes'], ['[c1]', '[c2]']);
      expect(last['from'], 0);
    });

    test('24 hours after the last action the app still answers', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      final last = (await closeOf()).last;
      clock = last.add(const Duration(hours: 24)).subtract(const Duration(seconds: 1));
      await s.write('[c1]');
      expect(reflect.bodies, hasLength(2));
      final again = (await closeOf()).last;
      expect(again, clock);
      clock = again.add(const Duration(hours: 24));
      expect(closeEnded(await closeOf(), clock), isTrue);
      expect(await s.write('[c2]'), isTrue);
      expect(reflect.bodies, hasLength(3));
      final c = await closeOf();
      expect(c.writes.last.text, '[c2]');
      expect(c.responses.last.text, '[f3]');
      expect(c.last, again);
    });

    test('while one is asked, another write is refused', () async {
      await readIt();
      final s = await session();
      await s.next();
      reflect.gate = Completer();
      tick();
      final first = s.write('[c1]');
      await pumpUntil(() => s.reflecting);
      expect(await s.write('[c2]'), isFalse);
      expect(await s.addToJournal(), isFalse);
      reflect.gate!.complete();
      expect(await first, isTrue);
      expect(reflect.bodies, hasLength(1));
      expect((await closeOf()).writes, hasLength(1));
    });
  });

  group('the request to /reflection', () {
    test('a met close with nothing written asks for nothing', () async {
      await readIt();
      expect(await journal.keepClose(id0(), Close(asked: [Asked(AskKind.response)], met: true, last: clock)), isTrue);
      expect(reflectionRequest((await journal.night(id0()))!), isNull);
    });

    test("a read night's: its whitelist, the response alone", () async {
      await journal.keepBefore(id0(), Before([Write('[b]', clock)]));
      await readIt();
      final s = await session();
      await s.answer('[r]');
      tick();
      await s.write('[c]');
      final n = (await journal.night(id0()))!;
      for (final body in reflect.bodies) {
        expect(body.keys.toSet(), readKeys);
        expect(body['lang'], n.lang.name);
        expect(body['read'], isTrue);
        expect(body['dreams'], n.dreams);
        // The concepts a reading listed go back with it, hidden; a reading that listed none sends none.
        expect(body['readings'], [
          {'lens': 0, 'text': '[one]', 'kind': 'reading', 'concepts': ['[k1]', '[k2]']},
          {'lens': 2, 'text': '[two]', 'kind': 'reading'},
        ]);
        expect(body['marks'], isEmpty);
        final sent = jsonEncode(body);
        for (final never in ['[b]', '[press]', '[series]', '[stood]', '[declined]', n.id, '${n.date.year}']) {
          expect(sent.contains(never), isFalse, reason: never);
        }
        if (n.name case final name?) expect(sent.contains(name), isFalse);
      }
      expect(reflect.bodies.last['writes'], ['[r]', '[c]']);
      expect(reflect.bodies.last['responses'], ['[f1]']);
    });

    test("an unread night's: its whitelist, the space's writes", () async {
      final s = await session();
      expect(s.stage, CloseStage.space);
      await s.write('[b1]');
      tick();
      await s.write('[b2]');
      final n = (await journal.night(id0()))!;
      for (final body in reflect.bodies) {
        expect(body.keys.toSet(), unreadKeys);
        expect(body['read'], isFalse);
        expect(body['dreams'], n.dreams);
      }
      expect(reflect.bodies.last['writes'], ['[b1]', '[b2]']);
      expect(reflect.bodies.last['from'], 1);
      expect(reflect.bodies.last['given'], 1);
    });

    test("an unread night's inventory: the opening's state", () async {
      expect(await journal.keepOpening(id0(), Opening(state: {'images': [{'word': '[door]', 'dream': 1}]})), isTrue);
      final s = await session();
      await s.write('[b1]');
      expect(reflect.bodies.single['inventory'], ['[door]']);
    });

    // D195 (head's message 59 item 2): a night with no reading to show is read all the same, and its close
    // responds as any other; the declines a stored night holds are never sent.
    for (final (name, kept) in [('none kept', <Reading>[]), ('only a decline kept', [Reading(0, '[x]', kind: ReadingKind.decline)])]) {
      test('a night with no reading shown still asks: $name', () async {
        await journal.keepReadings(id0(), kept);
        final s = await session();
        await s.answer('[r]');
        expect(reflect.bodies.single['read'], isTrue);
        expect(reflect.bodies.single['readings'], isEmpty);
      });
    }
  });

  group("the reflective questions' place", () {
    late FakeQuestions questions;
    final order = <String>[];

    setUp(() {
      questions = FakeQuestions(order);
      order.clear();
    });

    Future<CloseSession> withQuestions({KeptSource? kept}) async {
      final s = await session(0, (b) {
        order.add('u');
        return reflect.call(b);
      }, questions.call, kept);
      return s;
    }

    test('they follow the first response', () async {
      await readIt();
      final s = await withQuestions();
      await s.answer('[r]');
      expect(order, ['u', 'v']);
      final body = questionsRequest(questions.nights.single, [])!;
      expect(body['writes'], ['[r]']);
      expect(body['reflection'], '[f1]');
      expect((await closeOf()).questions, ['[q1]', '[q2]', '[q3]']);
    });

    test('they follow the readings where the invitation was passed', () async {
      await readIt();
      final s = await withQuestions();
      await s.next();
      expect(order, ['v']);
      final body = questionsRequest(questions.nights.single, [])!;
      expect(body['writes'], <String>[]);
      expect(body['reflection'], isNull);
      expect((await closeOf()).questions, ['[q1]', '[q2]', '[q3]']);
    });

    test('a failed first response still brings them', () async {
      await readIt();
      reflect.fail = const ReadingFailure(502);
      final s = await withQuestions();
      await s.answer('[r]');
      expect(order, ['u', 'v']);
      expect((await closeOf()).questions, hasLength(3));
    });

    test('one to three are kept; four or none are not', () async {
      await readIt();
      questions.answer = (questions: ['[q1]'], grounding: false);
      final s = await withQuestions();
      await s.next();
      expect((await closeOf()).questions, ['[q1]']);
      await journal.delete(id0());
      nights = nightsFromFixtures();
      for (final n in nights) {
        await store.save(n);
      }
      await readIt();
      questions.answer = (questions: ['[a]', '[b]', '[c]', '[d]'], grounding: false);
      final t = await withQuestions();
      await t.next();
      expect((await closeOf()).questions, isEmpty);
      expect((await closeOf()).questionsTries, 1);
    });

    test('after the questions the first write is answered among the responses', () async {
      await readIt();
      final s = await withQuestions();
      await s.next();
      tick();
      expect(await s.write('[c]'), isTrue);
      final c = await closeOf();
      expect(c.reflections, isEmpty);
      expect(c.responses.single.text, '[f1]');
    });

    test('the request carries the readings with their concepts, never a series', () async {
      await readIt();
      final s = await withQuestions();
      await s.next();
      final body = questionsRequest(questions.nights.single, [])!;
      expect(body.containsKey('series'), isFalse);
      expect(body['readings'], [
        {'lens': 0, 'text': '[one]', 'kind': 'reading', 'concepts': ['[k1]', '[k2]']},
        {'lens': 2, 'text': '[two]', 'kind': 'reading'},
      ]);
    });
  });

  group('the plain possibility', () {
    late FakeQuestions questions;

    setUp(() => questions = FakeQuestions(<String>[]));

    Future<CloseSession> go() => session(0, null, questions.call);

    test('a marked response is kept as offered', () async {
      await readIt();
      reflect.grounding = true;
      final s = await go();
      await s.answer('[r]');
      expect((await closeOf()).grounding, Grounding.offered);
      expect(questionsRequest(questions.nights.single, [])!['grounding_offered'], isTrue);
    });

    test('an unmarked first response tells V it was not offered', () async {
      await readIt();
      final s = await go();
      await s.answer('[r]');
      expect(questionsRequest(questions.nights.single, [])!['grounding_offered'], isFalse);
      expect((await closeOf()).grounding, isNull);
    });

    test('V marked: kept as offered', () async {
      await readIt();
      questions.answer = (questions: ['[q1]'], grounding: true);
      final s = await go();
      await s.next();
      expect((await closeOf()).grounding, Grounding.offered);
    });

    test('after V with none marked, the next is due', () async {
      await readIt();
      final s = await go();
      await s.answer('[r]');
      expect(reflect.bodies.single.containsKey('grounding_due'), isFalse);
      tick();
      await s.write('[c1]');
      expect(reflect.bodies.last['grounding_due'], isTrue);
      tick();
      await s.write('[c2]');
      expect(reflect.bodies.last['grounding_due'], isTrue);
      reflect.grounding = true;
      tick();
      await s.write('[c3]');
      expect(reflect.bodies.last['grounding_due'], isTrue);
      expect((await closeOf()).grounding, Grounding.offered);
      tick();
      await s.write('[c4]');
      expect(reflect.bodies.last.containsKey('grounding_due'), isFalse);
    });

    test('not due when V marked, or showed none', () async {
      await readIt();
      questions.answer = (questions: ['[q1]'], grounding: true);
      final s = await go();
      await s.next();
      tick();
      await s.write('[c1]');
      expect(reflect.bodies.single.containsKey('grounding_due'), isFalse);
      await journal.delete(id0());
      nights = nightsFromFixtures();
      for (final n in nights) {
        await store.save(n);
      }
      reflect.bodies.clear();
      await readIt();
      questions.answer = null;
      final t = await go();
      await t.next();
      tick();
      await t.write('[c1]');
      expect(reflect.bodies.single.containsKey('grounding_due'), isFalse);
    });

    test('Add to Journal with none marked records the absence', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      expect(await s.addToJournal(), isTrue);
      expect((await closeOf()).grounding, Grounding.absent);
      await journal.delete(id0());
      nights = nightsFromFixtures();
      for (final n in nights) {
        await store.save(n);
      }
      await readIt();
      reflect.grounding = true;
      final t = await session();
      await t.answer('[r]');
      await t.addToJournal();
      expect((await closeOf()).grounding, Grounding.offered);
    });

    test('a lapsed close records the absence at its next opening', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      final last = (await closeOf()).last;
      clock = last.add(const Duration(hours: 24)).subtract(const Duration(seconds: 1));
      await session();
      expect((await closeOf()).grounding, isNull);
      clock = last.add(const Duration(hours: 24));
      await session();
      final c = await closeOf();
      expect(c.grounding, Grounding.absent);
      expect(c.last, last);
    });

    test('a response marked after the absence was recorded makes it offered', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      await s.addToJournal();
      expect((await closeOf()).grounding, Grounding.absent);
      reflect.grounding = true;
      tick();
      await s.write('[c]');
      expect((await closeOf()).grounding, Grounding.offered);
    });

    test('an unread night records and sends nothing of it', () async {
      final s = await session();
      await s.write('[b]');
      expect(reflect.bodies.single.containsKey('grounding_due'), isFalse);
      expect((await journal.night(id0()))!.close, isNull);
    });
  });

  group("Life Context's kept words", () {
    const words = [
      {'text': '[kept one]', 'date': '3 December'},
      {'text': '[kept two]', 'date': '9 November 2025'},
    ];
    late FakeQuestions questions;
    final asked = <(String, Lang)>[];

    setUp(() {
      questions = FakeQuestions(<String>[]);
      asked.clear();
    });

    Future<List<Map<String, Object>>> supply(String night, Lang lang) async {
      asked.add((night, lang));
      return [for (final w in words) {...w}];
    }

    test('a read night: U-read and V get them', () async {
      await readIt();
      final s = await session(0, null, questions.call, supply);
      await s.answer('[r]');
      expect(reflect.bodies.single['kept'], words);
      expect(questions.kept.single, words);
      expect(asked.first, (id0(), nights[0].lang));
      tick();
      await s.write('[c]');
      expect(reflect.bodies.last['kept'], words);
    });

    test('none supplied, or none kept: no key at all', () async {
      await readIt();
      final s = await session(0, null, questions.call, (night, lang) async => const []);
      await s.answer('[r]');
      expect(reflect.bodies.single.containsKey('kept'), isFalse);
      expect(questions.kept.single, isEmpty);
      expect(questionsRequest(questions.nights.single, [])!.containsKey('kept'), isFalse);
    });

    test('a supply that fails sends none', () async {
      await readIt();
      final s = await session(0, null, questions.call, (night, lang) async => throw StateError('x'));
      await s.answer('[r]');
      expect(reflect.bodies.single.containsKey('kept'), isFalse);
    });

    test("an unread night's request never carries them, and nothing is asked", () async {
      final s = await session(0, null, null, supply);
      await s.write('[b]');
      expect(reflect.bodies.single.containsKey('kept'), isFalse);
      expect(asked, isEmpty);
    });

    test("the questions' request carries them only when given", () async {
      await readIt();
      final s = await session();
      await s.next();
      final n = (await journal.night(id0()))!;
      expect(questionsRequest(n, [], kept: const [])!.containsKey('kept'), isFalse);
      expect(questionsRequest(n, [], kept: words)!['kept'], words);
    });
  });

  group("Life Context's share", () {
    test('the answer and the writes, as kept', () async {
      await readIt();
      reflect.quotes = [Quote(SourceList.writes, 0, 0, 2)];
      final s = await session();
      await s.answer('[r]');
      tick();
      await s.write('[c]');
      await s.addToJournal();
      tick();
      await s.write('[d]');
      expect(captured, [for (final t in ['[r]', '[c]', '[d]']) (id0(), t)]);
    });

    test('Next, Add to Journal and responses give nothing', () async {
      await readIt();
      final s = await session();
      await s.next();
      await s.addToJournal();
      expect(captured, isEmpty);
    });

    test("an unread night's space writes", () async {
      final s = await session();
      await s.write('[b]');
      expect(captured, [(id0(), '[b]')]);
    });
  });

  group('the unread night', () {
    test('a failed reflection there logs its own step', () async {
      reflect.fail = const ReadingFailure(502);
      final s = await session();
      expect(await s.write('[b]'), isTrue);
      expect(lines, contains('closeFailed 1 502'));
      expect((await journal.night(id0()))!.before!.writes.single.text, '[b]');
      expect(s.reflections, isEmpty);
    });

    test('a reflection left out there keeps nothing', () async {
      reflect.leftOut = true;
      final s = await session();
      expect(await s.write('[b]'), isTrue);
      expect(reflect.bodies, hasLength(1));
      expect((await journal.night(id0()))!.before!.reflections, isEmpty);
      expect(s.reflecting, isFalse);
      expect(lines.where((l) => l.startsWith('reflection')), isEmpty);
    });

    test('nothing to respond to there keeps nothing', () async {
      reflect.empty = true;
      final s = await session();
      expect(await s.write('[b]'), isTrue);
      expect(reflect.bodies, hasLength(1));
      expect((await journal.night(id0()))!.before!.reflections, isEmpty);
      expect(s.reflecting, isFalse);
      expect(lines.where((l) => l.startsWith('reflection')), isEmpty);
    });

    test('each reflection there is logged by its code alone', () async {
      final s = await session();
      await s.write('[b1]');
      tick();
      await s.write('[b2]');
      expect(lines.where((l) => l.startsWith('reflection')), ['reflectionRead', 'reflectionRead']);
    });

    test('a night deleted while its reflection is asked logs none', () async {
      final s = await session();
      reflect.gate = Completer();
      final w = s.write('[b]');
      await pumpUntil(() => reflect.bodies.isNotEmpty);
      await journal.delete(id0());
      reflect.gate!.complete();
      await w;
      expect(lines.where((l) => l.startsWith('reflectionRead')), isEmpty);
    });

    test('no dreams in words: the write is kept, nothing asked', () async {
      await store.save(nights[0].withEntries([Waiting('e' * 32)]));
      final s = await session();
      expect(await s.write('[b]'), isTrue);
      expect(reflect.bodies, isEmpty);
      expect((await journal.night(id0()))!.before!.writes.single.text, '[b]');
    });

    test('three reflections at most, as before', () async {
      final s = await session();
      for (final w in ['[b1]', '[b2]', '[b3]', '[b4]']) {
        tick();
        expect(await s.write(w), isTrue);
      }
      expect(reflect.bodies, hasLength(3));
      final before = (await journal.night(id0()))!.before!;
      expect([for (final w in before.writes) w.text], ['[b1]', '[b2]', '[b3]', '[b4]']);
      expect([for (final r in before.reflections) r.text], ['[f1]', '[f2]', '[f3]']);
      expect(s.ended, isTrue);
      expect(s.canAdd, isFalse);
      expect(await s.next(), isFalse);
      expect(await s.addToJournal(), isFalse);
    });

    test('once read, before stays and the close begins on its own', () async {
      final s = await session();
      await s.write('[b1]');
      tick();
      await s.write('[b2]');
      final before = (await journal.night(id0()))!.before!;
      await readIt();
      final r = await session();
      expect(r.stage, CloseStage.response);
      expect(r.reflections, isEmpty);
      await r.answer('[r]');
      expect(reflect.bodies.last.containsKey('given'), isFalse);
      expect(reflect.bodies.last['responses'], <String>[]);
      expect(reflect.bodies.last['writes'], ['[r]']);
      expect((await journal.night(id0()))!.before, before);
      expect(await s.write('[b3]'), isFalse);
      expect((await journal.night(id0()))!.before, before);
    });
  });

  group('the session', () {
    test('double taps: one answer, then no Next', () async {
      await readIt();
      final s = await session();
      final a = s.answer('[r]');
      expect(await s.answer('[x]'), isFalse);
      expect(await s.next(), isFalse);
      expect(await a, isTrue);
      expect((await closeOf()).asked, [Asked(AskKind.response, answer: '[r]')]);
      expect(await s.next(), isFalse);
      expect(s.stage, CloseStage.space);
    });

    test('the same tap twice is one tap', () async {
      await readIt();
      final s = await session();
      final a = s.answer('[r]');
      expect(await s.answer('[r]'), isFalse);
      expect(await a, isTrue);
      expect(reflect.bodies, hasLength(1));
    });

    test('Next twice is one Next', () async {
      await readIt();
      final s = await session();
      final a = s.next();
      expect(await s.next(), isFalse);
      expect(await a, isTrue);
    });

    CloseSession unwatched() => CloseSession(journal: journal, id: id0(), reflect: reflect.call, capture: (n, t) async {
          captured.add((n, t));
          return 1;
        }, now: () => clock);

    test('closed: a word kept is captured; nothing called after it', () async {
      await readIt();
      final s = unwatched();
      await s.start();
      await s.answer('[r]');
      final w = s.write('[c]');
      s.dispose();
      expect(await w, isTrue);
      expect((await closeOf()).writes.last.text, '[c]');
      expect(captured, [(id0(), '[r]'), (id0(), '[c]')]);
      expect(reflect.bodies, hasLength(1));
      expect(await s.write('[x]'), isFalse);
      expect(captured, hasLength(2));
    });

    test('closed after a write is kept: captured, nothing called', () async {
      await readIt();
      final s = unwatched();
      await s.start();
      await s.next();
      final w = s.write('[c]');
      s.dispose();
      expect(await w, isTrue);
      expect((await closeOf()).writes.single.text, '[c]');
      expect(captured, [(id0(), '[c]')]);
      expect(reflect.bodies, isEmpty);
      expect(await s.write('[d]'), isFalse);
      expect((await closeOf()).writes, hasLength(1));
    });

    test('closed after a before-write is kept: captured, nothing called', () async {
      final s = unwatched();
      await s.start();
      final w = s.write('[b]');
      s.dispose();
      expect(await w, isTrue);
      expect((await journal.night(id0()))!.before!.writes.single.text, '[b]');
      expect(captured, [(id0(), '[b]')]);
      expect(reflect.bodies, isEmpty);
    });

    test('closed mid-flight: the response is dropped, nothing kept', () async {
      await readIt();
      final s = CloseSession(journal: journal, id: id0(), reflect: reflect.call, now: () => clock);
      await s.start();
      reflect.gate = Completer();
      final w = s.answer('[r]');
      await pumpUntil(() => reflect.bodies.isNotEmpty);
      s.dispose();
      reflect.gate!.complete();
      await w;
      expect((await closeOf()).reflections, isEmpty);
      expect(lines.where((l) => l.startsWith('reflection')), isEmpty);
    });

    test('a night deleted mid-flight keeps nothing, makes nothing again', () async {
      await readIt();
      final s = await session();
      reflect.gate = Completer();
      final w = s.answer('[r]');
      await pumpUntil(() => reflect.bodies.isNotEmpty);
      await journal.delete(id0());
      reflect.gate!.complete();
      await w;
      expect(await journal.night(id0()), isNull);
      expect(s.stage, CloseStage.gone);
      expect(lines.where((l) => l.startsWith('reflectionRead')), isEmpty);
      expect(await s.write('[c]'), isFalse);
      expect(await journal.night(id0()), isNull);
      expect(files.files.keys.where((k) => k.contains(id0())), isEmpty);
    });

    test('a gone night: gone at start', () async {
      await journal.delete(id0());
      expect((await session()).stage, CloseStage.gone);
    });

    test('a night that cannot be read: idle, a code, no error', () async {
      final broken = BrokenFiles();
      final store = await JournalStore.open(broken);
      final j = Journal(store, zone: const FixedZone(1), random: Random(4), now: () => clock);
      await store.save(nights[0]);
      await j.keepReadings(nights[0].id, readings);
      final s = CloseSession(journal: j, id: nights[0].id, reflect: reflect.call, now: () => clock);
      addTearDown(s.dispose);
      broken.failing = true;
      await s.start();
      expect(s.stage, CloseStage.idle);
      expect(s.night, isNull);
      expect(lines, ['closeStartFailed']);
      expect(await s.answer('[r]'), isFalse);
      expect(reflect.bodies, isEmpty);
    });

    test('a failed keep logs a code; the words stay to send', () async {
      final broken = BrokenFiles();
      final store = await JournalStore.open(broken);
      final j = Journal(store, zone: const FixedZone(1), random: Random(4), now: () => clock);
      await store.save(nights[0]);
      await j.keepReadings(nights[0].id, readings);
      final s = CloseSession(journal: j, id: nights[0].id, reflect: reflect.call, now: () => clock);
      addTearDown(s.dispose);
      await s.start();
      broken.failing = true;
      expect(await s.answer('[r]'), isFalse);
      expect(lines, contains('closeKeepFailed'));
      expect(s.stage, CloseStage.response);
      broken.failing = false;
      expect(await s.answer('[r]'), isTrue);
    });

    group('a read-back that fails after a good keep', () {
      late ReadBackFails flaky;
      late Journal j;
      setUp(() async {
        flaky = ReadBackFails();
        final st = await JournalStore.open(flaky);
        j = Journal(st, zone: const FixedZone(1), random: Random(4), now: () => clock);
        await st.save(nights[0]);
      });

      Future<CloseSession> sessionOf(ReflectSend? send) async {
        final s = CloseSession(journal: j, id: id0(), reflect: send, capture: (n, t) async {
          captured.add((n, t));
          return 1;
        }, now: () => clock);
        addTearDown(s.dispose);
        await s.start();
        return s;
      }

      test('a failed read-back: the write stands, the reflection asks from it', () async {
        final s = await sessionOf(reflect.call);
        flaky.failOn = 2;
        expect(await s.write('[b1]'), isTrue);
        expect(lines, contains('closeReadFailed'));
        expect(captured, [(id0(), '[b1]')]);
        expect(reflect.bodies.single['writes'], ['[b1]']);
        tick();
        expect(await s.write('[b2]'), isTrue);
        final b = (await j.night(id0()))!.before!;
        expect([for (final w in b.writes) w.text], ['[b1]', '[b2]']);
        expect([for (final r in b.reflections) r.text], ['[f1]', '[f2]']);
      });

      test('a failed read-back, nothing asked: the next write extends it', () async {
        final s = await sessionOf(null);
        flaky.failOn = 2;
        expect(await s.write('[b1]'), isTrue);
        tick();
        expect(await s.write('[b2]'), isTrue);
        final b = (await j.night(id0()))!.before!;
        expect([for (final w in b.writes) w.text], ['[b1]', '[b2]']);
        expect(captured, [(id0(), '[b1]'), (id0(), '[b2]')]);
      });

      test('a failed read-back, then the night gone: no write', () async {
        expect(await j.keepReadings(id0(), readings), isTrue);
        final s = await sessionOf(null);
        await s.answer('[r]');
        tick();
        flaky.failOn = 2;
        expect(await s.write('[b]'), isTrue);
        expect(lines, contains('closeReadFailed'));
        await j.delete(id0());
        tick();
        expect(await s.write('[c]'), isFalse);
        expect(s.stage, CloseStage.gone);
      });

      test('a failed read-back: the answer stands; the next action refreshes', () async {
        expect(await j.keepReadings(id0(), readings), isTrue);
        final s = await sessionOf(reflect.call);
        flaky.failOn = 2;
        expect(await s.answer('[r]'), isTrue);
        expect(captured, [(id0(), '[r]')]);
        expect(await s.answer('[x]'), isFalse);
        expect(s.stage, CloseStage.space);
        expect((await j.night(id0()))!.close!.asked, [Asked(AskKind.response, answer: '[r]')]);
        expect(await s.write('[n]'), isTrue);
        expect((await j.night(id0()))!.close!.writes.single.text, '[n]');
        expect(captured, [(id0(), '[r]'), (id0(), '[n]')]);
      });
    });

    test('nothing logged holds a word', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      reflect.fail = const ReadingFailure(0);
      await s.write('[c]');
      expect(lines, isNotEmpty);
      for (final l in lines) {
        expect(l, matches(RegExp(r'^[A-Za-z]+( -?[0-9]+)*$')), reason: l);
      }
    });
  });
}

/// Lets the event loop run until [done] holds.
Future<void> pumpUntil(bool Function() done) async {
  for (var i = 0; i < 1000 && !done(); i++) {
    await Future<void>.delayed(Duration.zero);
  }
  expect(done(), isTrue);
}
