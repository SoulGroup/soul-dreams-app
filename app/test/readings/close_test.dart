// The close, in plain Dart (D171; close-spec §1, §2, §4): the three
// invitations, Next, Add to Journal, the space, the reflections and their
// budget, the 24 hours, what goes to /reflection and what never does, and
// what Life Context is given. Every word here is a placeholder or an
// invented night's (R2).
import 'dart:async';
import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/close.dart';
import 'package:souldreams/readings/readings.dart';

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

  Future<ReflectAnswer> call(Map<String, Object?> body) async {
    bodies.add(jsonDecode(jsonEncode(body)) as Map<String, Object?>);
    if (gate case final g?) await g.future;
    if (fail case final f?) throw f;
    if (leftOut) return (text: null, quotes: const <Quote>[], usage: null, leftOut: true);
    return (text: empty ? null : '[f${bodies.length}]', quotes: empty ? const <Quote>[] : quotes, usage: null, leftOut: false);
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

const readKeys = {'lang', 'read', 'dreams', 'readings', 'marks', 'series', 'writes', 'from', 'quoted', 'given', 'inventory'};
const unreadKeys = {'lang', 'read', 'dreams', 'writes', 'from', 'quoted', 'given', 'inventory'};

void main() {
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
    Reading(0, '[one]'),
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

  Future<CloseSession> session([int i = 0, ReflectSend? send]) async {
    final s = CloseSession(
      journal: journal,
      id: nights[i].id,
      reflect: send ?? reflect.call,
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
      'series': null,
      'writes': ['[w]'],
      'from': 0,
      'quoted': [],
      'given': 0,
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

  group('a read night: the invitations', () {
    test('response, night, waking, then the space, each kept', () async {
      await readIt();
      final s = await session();
      expect(s.stage, CloseStage.response);
      expect(await journal.night(id0()).then((n) => n!.close), isNull);
      expect(await s.answer('[r]'), isTrue);
      expect(s.stage, CloseStage.night);
      expect((await closeOf()).asked, [Asked(AskKind.response, answer: '[r]'), Asked(AskKind.night)]);
      tick();
      expect(await s.answer('[n]'), isTrue);
      expect(s.stage, CloseStage.waking);
      tick();
      expect(await s.answer('[w]'), isTrue);
      expect(s.stage, CloseStage.space);
      final c = await closeOf();
      expect(c.asked, [
        Asked(AskKind.response, answer: '[r]'),
        Asked(AskKind.night, answer: '[n]'),
        Asked(AskKind.waking, answer: '[w]'),
      ]);
      expect(c.met, isTrue);
      expect(c.last, clock);
      expect(c.marks, isEmpty);
    });

    // The orchestration (D182): an invitation D composed a line for takes
    // it, kept with its answer; one with none keeps the stand-in (null).
    test('each invitation takes the line D composed, kept', () async {
      final lines = OpeningLines(mp21: '[mp21]', w17: '[w17]');
      final composed = Opening(turns: opening.turns, now: opening.now, lines: lines);
      expect(await journal.keepReadings(nights[0].id, readings, opening: composed, band: band), isTrue);
      final s = await session();
      expect(await s.answer('[r]'), isTrue);
      expect((await closeOf()).asked, [Asked(AskKind.response, line: '[mp21]', answer: '[r]'), Asked(AskKind.night)]);
      tick();
      expect(await s.answer('[n]'), isTrue);
      expect((await closeOf()).asked.last, Asked(AskKind.waking, line: '[w17]'));
    });

    test('Next moves on with no answer, at each invitation', () async {
      await readIt();
      final s = await session();
      for (final stage in [CloseStage.night, CloseStage.waking, CloseStage.space]) {
        expect(await s.next(), isTrue);
        expect(s.stage, stage);
      }
      final c = await closeOf();
      expect(c.asked, [Asked(AskKind.response), Asked(AskKind.night), Asked(AskKind.waking)]);
      expect(c.met, isTrue);
      expect(reflect.bodies, isEmpty);
      expect(captured, isEmpty);
    });

    test('a blank answer is refused and keeps nothing', () async {
      await readIt();
      final s = await session();
      expect(await s.answer('  \n'), isFalse);
      expect(s.stage, CloseStage.response);
      expect((await journal.night(id0()))!.close, isNull);
    });

    test('nothing passes over waking: no write before it', () async {
      await readIt();
      final s = await session();
      expect(await s.write('[c]'), isFalse);
      await s.next();
      expect(await s.write('[c]'), isFalse);
      await s.next();
      expect(s.stage, CloseStage.waking);
      expect(await s.write('[c]'), isFalse);
      expect((await closeOf()).met, isFalse);
      expect((await closeOf()).writes, isEmpty);
    });

    test('the session resumes where the night stands', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      expect((await session()).stage, CloseStage.night);
      await s.next();
      await s.next();
      expect((await session()).stage, CloseStage.space);
    });
  });

  group('Add to Journal', () {
    test('only from waking, once; the dreamer stays on the night', () async {
      await readIt();
      final s = await session();
      expect(s.canAdd, isFalse);
      expect(await s.addToJournal(), isFalse);
      await s.next();
      expect(await s.addToJournal(), isFalse);
      await s.next();
      expect(s.canAdd, isTrue);
      tick();
      expect(await s.addToJournal(), isTrue);
      expect((await closeOf()).added, clock);
      expect(s.stage, CloseStage.waking);
      expect(s.canAdd, isFalse);
      tick();
      expect(await s.addToJournal(), isFalse);
      expect((await closeOf()).added, clock.subtract(const Duration(minutes: 1)));
    });

    test('after it, the waking answer and writes are kept, nothing called', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      await s.next();
      await s.addToJournal();
      expect(s.ended, isTrue);
      expect(await s.answer('[w]'), isTrue);
      expect(s.stage, CloseStage.space);
      expect(await s.write('[c]'), isTrue);
      expect(reflect.bodies, isEmpty);
      final c = await closeOf();
      expect(c.asked.last.answer, '[w]');
      expect(c.writes.single.text, '[c]');
      expect(c.reflections, isEmpty);
    });

    test('from the space too, while open', () async {
      await readIt();
      final s = await session();
      for (var i = 0; i < 3; i++) {
        await s.next();
      }
      expect(s.canAdd, isTrue);
      expect(await s.addToJournal(), isTrue);
      expect((await closeOf()).added, isNotNull);
    });
  });

  group('the reflections', () {
    test('none and no call when met without a response (H6)', () async {
      await readIt();
      final s = await session();
      await s.next();
      await s.next();
      await s.answer('[w]');
      expect(reflect.bodies, isEmpty);
      expect((await closeOf()).reflections, isEmpty);
      tick();
      await s.write('[c]');
      expect(reflect.bodies.single['writes'], ['[c]']);
      expect(reflect.bodies.single['from'], 0);
      expect(reflect.bodies.single['given'], 0);
    });

    // D201, question 31: the request carries the night's inventory words as the opening's state kept them.
    test('the inventory: the state\'s images\' words, none kept', () async {
      await readIt();
      final s = await session();
      await s.next();
      await s.next();
      await s.answer('[w]');
      tick();
      await s.write('[c]');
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
      await s.next();
      await s.next();
      await s.answer('[w]');
      tick();
      await s.write('[c]');
      expect(reflect.bodies.single['inventory'], ['[door]', '[boat]']);
    });

    test('the first comes once met, given a response', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      await s.next();
      expect(reflect.bodies, isEmpty);
      tick();
      await s.next();
      expect(reflect.bodies.single['writes'], ['[r]']);
      expect(reflect.bodies.single['from'], 0);
      final c = await closeOf();
      expect(c.reflections, [Reflection('[f1]', clock)]);
      expect(s.reflections, c.reflections);
      expect(lines.where((l) => l.startsWith('reflection')), ['reflectionRead']);
    });

    test('one per hand-over, three at most; then writes are kept', () async {
      await readIt();
      final s = await session();
      for (var i = 0; i < 3; i++) {
        await s.next();
      }
      for (final w in ['[c1]', '[c2]', '[c3]', '[c4]', '[c5]']) {
        tick();
        expect(await s.write(w), isTrue);
      }
      expect(reflect.bodies, hasLength(3));
      expect([for (final b in reflect.bodies) b['given']], [0, 1, 2]);
      expect([for (final b in reflect.bodies) b['from']], [0, 1, 2]);
      final c = await closeOf();
      expect([for (final r in c.reflections) r.text], ['[f1]', '[f2]', '[f3]']);
      expect([for (final w in c.writes) w.text], ['[c1]', '[c2]', '[c3]', '[c4]', '[c5]']);
      expect(s.ended, isTrue);
      expect(lines.where((l) => l.startsWith('reflection')), List.filled(3, 'reflectionRead'));
    });

    test('a write at the same instant follows the reflection', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      await s.next();
      await s.next();
      await s.write('[c1]');
      expect(reflect.bodies.last['from'], 1);
      clock = clock.subtract(const Duration(hours: 1));
      expect(await s.write('[c2]'), isTrue);
      expect(reflect.bodies.last['from'], 2);
      final c = await closeOf();
      expect(c.writes[1].at.isAfter(c.reflections[1].at), isTrue);
    });

    // Head's message 63: nothing to respond to keeps nothing and spends none of the three.
    test('the empty case is not kept and spends none', () async {
      await readIt();
      reflect.empty = true;
      final s = await session();
      await s.answer('[r]');
      await s.next();
      await s.next();
      final c = await closeOf();
      expect(c.reflections, isEmpty);
      expect(s.reflections, isEmpty);
      expect(reflect.bodies, hasLength(1));
    });

    test('quoted and given carry what this budget gave', () async {
      await readIt();
      reflect.quotes = [Quote(SourceList.writes, 0, 0, 2), Quote(SourceList.readings, 1, 0, 3)];
      final s = await session();
      await s.answer('[r]');
      await s.answer('[n]');
      tick();
      await s.next();
      tick();
      await s.write('[c]');
      final second = reflect.bodies[1];
      expect(second['writes'], ['[r]', '[n]', '[c]']);
      expect(second['from'], 2);
      expect(second['given'], 1);
      expect(second['quoted'], [
        {'source': {'list': 'writes', 'index': 0}, 'start': 0, 'end': 2},
        {'source': {'list': 'readings', 'index': 1}, 'start': 0, 'end': 3},
      ]);
      expect((await closeOf()).reflections.first.quotes, reflect.quotes);
    });

    test('a failed reflection shows nothing, spends nothing, keeps the write', () async {
      await readIt();
      final s = await session();
      for (var i = 0; i < 3; i++) {
        await s.next();
      }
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
      expect(last['given'], 0);
      expect((await closeOf()).reflections, hasLength(1));
    });

    // D197: a reflection left out, after two tries on the server, shows nothing and counts as none given.
    test('a reflection left out shows nothing, spends nothing, keeps the write', () async {
      await readIt();
      final s = await session();
      for (var i = 0; i < 3; i++) {
        await s.next();
      }
      reflect.leftOut = true;
      tick();
      expect(await s.write('[c1]'), isTrue);
      expect(s.reflections, isEmpty);
      expect(s.reflecting, isFalse);
      expect((await closeOf()).reflections, isEmpty);
      expect((await closeOf()).writes.single.text, '[c1]');
      expect(lines.where((l) => l.startsWith('closeFailed') || l == 'reflectionRead'), isEmpty);
      reflect.leftOut = false;
      tick();
      await s.write('[c2]');
      final last = reflect.bodies.last;
      expect(last['writes'], ['[c1]', '[c2]']);
      expect(last['from'], 0);
      expect(last['given'], 0);
      expect((await closeOf()).reflections, hasLength(1));
    });

    test('24 hours after the last action: kept, nothing called', () async {
      await readIt();
      final s = await session();
      for (var i = 0; i < 3; i++) {
        await s.next();
      }
      final last = (await closeOf()).last;
      clock = last.add(const Duration(hours: 24)).subtract(const Duration(seconds: 1));
      await s.write('[c1]');
      expect(reflect.bodies, hasLength(1));
      final again = (await closeOf()).last;
      expect(again, clock);
      clock = again.add(const Duration(hours: 24));
      expect(s.ended, isTrue);
      expect(await s.write('[c2]'), isTrue);
      expect(reflect.bodies, hasLength(1));
      final c = await closeOf();
      expect(c.writes.last.text, '[c2]');
      expect(c.last, again);
    });

    test('while one is asked, another write is refused', () async {
      await readIt();
      final s = await session();
      for (var i = 0; i < 3; i++) {
        await s.next();
      }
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
    test("a read night's: its whitelist, the response alone", () async {
      await journal.keepBefore(id0(), Before([Write('[b]', clock)]));
      await readIt();
      final s = await session();
      await s.answer('[r]');
      await s.answer('[n]');
      await s.answer('[w]');
      tick();
      await s.write('[c]');
      final n = (await journal.night(id0()))!;
      for (final body in reflect.bodies) {
        expect(body.keys.toSet(), readKeys);
        expect(body['lang'], n.lang.name);
        expect(body['read'], isTrue);
        expect(body['dreams'], n.dreams);
        expect(body['readings'], [
          {'lens': 0, 'text': '[one]', 'kind': 'reading'},
          {'lens': 2, 'text': '[two]', 'kind': 'reading'},
        ]);
        expect(body['marks'], isEmpty);
        expect(body['series'], {'lens': 1, 'text': '[series]'});
        final sent = jsonEncode(body);
        for (final never in ['[w]', '[b]', '[press]', '[stood]', '[declined]', n.id, '${n.date.year}']) {
          expect(sent.contains(never), isFalse, reason: never);
        }
        if (n.name case final name?) expect(sent.contains(name), isFalse);
      }
      expect(reflect.bodies.last['writes'], ['[r]', '[n]', '[c]']);
    });

    test('a read night with no series sends null', () async {
      await journal.keepReadings(id0(), [Reading(0, '[one]')]);
      final s = await session();
      await s.answer('[r]');
      await s.next();
      await s.next();
      expect(reflect.bodies.single['series'], isNull);
      expect(reflect.bodies.single.keys.toSet(), readKeys);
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
    // reflects as any other; the declines a stored night holds are never sent.
    for (final (name, kept) in [('none kept', <Reading>[]), ('only a decline kept', [Reading(0, '[x]', kind: ReadingKind.decline)])]) {
      test('a night with no reading shown still asks: $name', () async {
        await journal.keepReadings(id0(), kept);
        final s = await session();
        await s.answer('[r]');
        await s.next();
        await s.next();
        expect(reflect.bodies.single['read'], isTrue);
        expect(reflect.bodies.single['readings'], isEmpty);
      });
    }
  });

  group("Life Context's share", () {
    test('the answers, the waking answer and the writes, as kept', () async {
      await readIt();
      reflect.quotes = [Quote(SourceList.writes, 0, 0, 2)];
      final s = await session();
      await s.answer('[r]');
      await s.answer('[n]');
      await s.answer('[w]');
      tick();
      await s.write('[c]');
      await s.addToJournal();
      tick();
      await s.write('[d]');
      expect(captured, [for (final t in ['[r]', '[n]', '[w]', '[c]', '[d]']) (id0(), t)]);
    });

    test('Next, Add to Journal and reflections give nothing', () async {
      await readIt();
      final s = await session();
      await s.next();
      await s.next();
      await s.addToJournal();
      await s.next();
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

    test('once read, before stays and the close has its own three', () async {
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
      await r.next();
      tick();
      await r.next();
      expect(reflect.bodies.last['given'], 0);
      expect(reflect.bodies.last['writes'], ['[r]']);
      expect((await journal.night(id0()))!.before, before);
      expect(await s.write('[b3]'), isFalse);
      expect((await journal.night(id0()))!.before, before);
    });
  });

  group('the session', () {
    test('double taps: one answer, one Next', () async {
      await readIt();
      final s = await session();
      final a = s.answer('[r]');
      expect(await s.answer('[x]'), isFalse);
      expect(await s.next(), isFalse);
      expect(await a, isTrue);
      expect((await closeOf()).asked, [Asked(AskKind.response, answer: '[r]'), Asked(AskKind.night)]);
      final n = s.next();
      expect(await s.next(), isFalse);
      expect(await n, isTrue);
      expect(s.stage, CloseStage.waking);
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
      await s.next();
      final w = s.answer('[w]');
      s.dispose();
      expect(await w, isTrue);
      expect((await closeOf()).asked.last, Asked(AskKind.waking, answer: '[w]'));
      expect(captured, [(id0(), '[r]'), (id0(), '[w]')]);
      expect(reflect.bodies, isEmpty);
      expect(await s.answer('[x]'), isFalse);
      expect(await s.next(), isFalse);
      expect(captured, hasLength(2));
    });

    test('closed after a write is kept: captured, nothing called', () async {
      await readIt();
      final s = unwatched();
      await s.start();
      for (var i = 0; i < 3; i++) {
        await s.next();
      }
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

    test('closed mid-flight: the reflection is dropped, nothing kept', () async {
      await readIt();
      final s = CloseSession(journal: journal, id: id0(), reflect: reflect.call, now: () => clock);
      await s.start();
      await s.answer('[r]');
      await s.next();
      reflect.gate = Completer();
      final w = s.next();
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
      await s.answer('[r]');
      await s.next();
      reflect.gate = Completer();
      final w = s.next();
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

      test('a failed read-back: the answer stands; the next action refreshes', () async {
        expect(await j.keepReadings(id0(), readings), isTrue);
        final s = await sessionOf(reflect.call);
        flaky.failOn = 2;
        expect(await s.answer('[r]'), isTrue);
        expect(captured, [(id0(), '[r]')]);
        expect(await s.answer('[x]'), isFalse);
        expect(s.stage, CloseStage.night);
        final asked = [Asked(AskKind.response, answer: '[r]'), Asked(AskKind.night)];
        expect((await j.night(id0()))!.close!.asked, asked);
        expect(await s.answer('[n]'), isTrue);
        expect((await j.night(id0()))!.close!.asked[1], Asked(AskKind.night, answer: '[n]'));
        expect(captured, [(id0(), '[r]'), (id0(), '[n]')]);
      });
    });

    test('nothing logged holds a word', () async {
      await readIt();
      final s = await session();
      await s.answer('[r]');
      await s.next();
      await s.next();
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
