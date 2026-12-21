// The opening, in plain Dart (D164 items 1 and 2; main-path.md, The Mirror
// and The Opening): the mirror asked of our server and corrected, each turn
// asked and answered, Interpret Now, the readings with the opening's turns,
// the answers kept in the night and given to Life Context; a failure keeps
// only the dreams as corrected (C127-I I4; handover §5). Every word here is
// a placeholder or an invented night's (R2).
import 'dart:async';
import 'dart:convert';
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/life_context/life_context.dart';
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/settings/consents.dart';
import 'package:souldreams/settings/settings.dart';
import 'package:souldreams/settings/settings_controller.dart';
import 'package:souldreams/words/lines.g.dart';

import '../fixtures.dart';
import '../journal/memory_journal_files.dart';
import '../journal/zones.dart';
import 'readings_test.dart' show BrokenFiles, FakeServer;

/// One model call's counts, made up for the tests.
const mirrorCall = {'step': 'mirror', 'model': 'stand-in', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 0};
const openingCall = {'step': 'opening', 'model': 'stand-in', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 0};

void main() {
  final beta = 'Ab0' * 16;

  late List<String> lines;
  setUp(() {
    JournalStore.newQueueForTests();
    lines = [];
    final sink = SafeLog.sink;
    SafeLog.sink = lines.add;
    addTearDown(() => SafeLog.sink = sink);
  });

  Future<int> failure(Future<void> f) async {
    try {
      await f;
    } on ReadingFailure catch (e) {
      return e.status;
    }
    fail('no failure');
  }

  // A round of one invented question, kind detail, as the server now asks them (head's message 73).
  Turn round(int n, {String? answer}) =>
      Turn(TurnKind.round, questions: ['[q$n]'], kinds: const ['detail'], answer: answer);
  // The same round answered, as a request holds it.
  Map<String, Object?> roundJson(int n, String answer) => {
    'kind': 'round',
    'questions': [{'n': 1, 'kind': 'detail', 'question': '[q$n]'}],
    'acknowledgement': null,
    'answer': answer,
  };

  final asked = Opening(turns: [round(1, answer: '[stood out]'), round(2)]);

  group('the requests', () {
    test("the mirror's: the night's language and dreams in words", () {
      final n = nightsFromFixtures()[3];
      final night = n.withEntries([...n.entries, Waiting('e' * 32)]);
      expect(mirrorRequest(night), {'lang': 'sv', 'dreams': n.dreams});
    });

    test("a turn's: the dreams and the turns answered only", () {
      final n = nightsFromFixtures()[0].withOpening(asked);
      final turns = [roundJson(1, '[stood out]')];
      expect(openingRequest(n), {'lang': 'en', 'dreams': n.dreams, 'turns': turns});
    });

    test("the readings': the turns answered, only with an opening", () {
      final n = nightsFromFixtures()[0];
      expect(requestOf(n).containsKey('turns'), isFalse);
      expect(requestOf(n.withOpening(asked))['turns'], [roundJson(1, '[stood out]')]);
      expect(requestOf(n.withOpening(Opening()))['turns'], isEmpty);
    });
  });

  group('our server', () {
    late FakeServer server;
    setUp(() async {
      server = await FakeServer.start();
      addTearDown(server.stop);
    });

    test('POST /mirror: the beta key; the dreams read back, counted', () async {
      server.reply = jsonEncode({'dreams': ['[a]', '[b]'], 'usage': [mirrorCall]});
      final body = {'lang': 'sv', 'dreams': ['[a]', '[b]']};
      final answer = await postMirror(server.url, beta, body);
      expect(answer.dreams, ['[a]', '[b]']);
      expect(answer.splits, isEmpty);
      expect(answer.usage, [ModelUsage.fromJson(mirrorCall)]);
      final r = server.requests.single;
      expect((r.method, r.path), ('POST', '/mirror'));
      expect(jsonDecode(r.body), body);
      expect(r.headers['authorization'], ['Bearer $beta']);
    });

    test('a mirror that is not one whole dream for each: -1', () async {
      for (final reply in [
        {'dreams': ['[a]'], 'usage': []},
        {'dreams': ['[a]', ''], 'usage': []},
        {'dreams': ['[a]', 7], 'usage': []},
        {'dreams': ['[a]', '[b]', '[c]'], 'usage': []},
        {'dreams': ['[a]', '[b]']},
        {'dreams': ['[a]', '[b]'], 'usage': [], 'extra': 1},
        {'dreams': ['[a]', '[b]'], 'usage': [{...mirrorCall, 'cost': -1}]},
        // A cost is whole millionths: the server rounds it (the first real
        // mirror, Task 18, cost 6890.4 and failed here).
        {'dreams': ['[a]', '[b]'], 'usage': [{...mirrorCall, 'cost': 6890.4}]},
      ]) {
        server.reply = jsonEncode(reply);
        expect(await failure(postMirror(server.url, beta, {'dreams': ['[a]', '[b]']})), -1, reason: '$reply');
      }
      server.status = 502;
      expect(await failure(postMirror(server.url, beta, {'dreams': ['[a]']})), 502);
    });

    // Step A's splits (D176): read when well shaped; any other shape is
    // none, and never refuses the mirror.
    test("the mirror's splits: read when well shaped, else none", () async {
      final sent = {'dreams': ['[a]', '[b]']};
      server.reply = jsonEncode({
        'dreams': ['[a]', '[b]'],
        'splits': [{'recording': 1, 'starts': ['a fox', 'the sea']}],
        'usage': [],
      });
      final read = await postMirror(server.url, beta, sent);
      expect(read.splits.single.recording, 1);
      expect(read.splits.single.starts, ['a fox', 'the sea']);
      // Not a list: none. A split of the wrong shape: that one dropped.
      for (final splits in ['x', null, 1, {'recording': 0, 'starts': ['a fox']}]) {
        server.reply = jsonEncode({'dreams': ['[a]', '[b]'], 'splits': splits, 'usage': []});
        final a = await postMirror(server.url, beta, sent);
        expect(a.dreams, ['[a]', '[b]'], reason: '$splits');
        expect(a.splits, isEmpty, reason: '$splits');
      }
      final good = {'recording': 1, 'starts': ['a fox']};
      for (final bad in [
        null,
        'x',
        [],
        {'recording': '0', 'starts': ['a fox']},
        {'recording': 0.5, 'starts': ['a fox']},
        {'recording': 0, 'starts': 'a fox'},
        {'recording': 0, 'starts': [1]},
        {'recording': 0, 'starts': [null]},
        {'recording': 0},
        {'recording': 0, 'after_char': [1]},
        {'recording': 0, 'starts': ['a fox'], 'after_char': [1]},
        {'recording': 0, 'starts': ['a fox'], 'text': '[a]'},
      ]) {
        for (final splits in [[bad, good], [good, bad]]) {
          server.reply = jsonEncode({'dreams': ['[a]', '[b]'], 'splits': splits, 'usage': []});
          final a = await postMirror(server.url, beta, sent);
          expect(a.dreams, ['[a]', '[b]'], reason: '$splits');
          expect(a.splits.map((s) => s.starts), [['a fox']], reason: '$splits');
        }
      }
      // A blank start and an empty list are the cut's to ignore.
      server.reply = jsonEncode({
        'dreams': ['[a]', '[b]'],
        'splits': [
          {'recording': 0, 'starts': []},
          {'recording': 1, 'starts': ['', 'a fox']},
        ],
        'usage': [],
      });
      expect((await postMirror(server.url, beta, sent)).splits.map((s) => s.starts), [[], ['', 'a fox']]);
    });

    test('POST /opening: a round, or the readings', () async {
      Future<Next> next(Map<String, Object?> n) async {
        server.reply = jsonEncode({'next': n, 'usage': [openingCall]});
        final answer = await postOpening(server.url, beta, {});
        expect(answer.usage, [ModelUsage.fromJson(openingCall)]);
        return answer.next;
      }

      expect(
        await next({
          'kind': 'round',
          'questions': [{'kind': 'stood_out', 'question': '[q1]'}, {'kind': 'session_asking', 'question': '[q2]'}],
          'acknowledgement': null,
        }),
        Turn(TurnKind.round, questions: ['[q1]', '[q2]'], kinds: ['stood_out', 'session_asking']),
      );
      expect(
        await next({'kind': 'round', 'questions': [{'kind': 'figure', 'question': '[q]'}], 'acknowledgement': '[ack]'}),
        Turn(TurnKind.round, questions: ['[q]'], kinds: ['figure'], acknowledgement: '[ack]'),
      );
      // The readings hold their kind alone, as the server sends them (turns.ts, Next).
      expect(await next({'kind': 'readings'}), isNull);
      expect(server.requests.last.path, '/opening');
    });

    test('a next that is no round or readings, as sent: -1', () async {
      const round = {'kind': 'figure', 'question': '[q]'};
      for (final n in [
        // The retired turns, and the old shapes of a round and of the readings.
        {'kind': 'stoodOut', 'line': null, 'image': null},
        {'kind': 'question', 'line': '[q]', 'image': null},
        {'kind': 'stance', 'line': null, 'image': null},
        {'kind': 'asking', 'line': null, 'image': null},
        {'kind': 'bridge', 'line': null, 'image': '[i]'},
        {'kind': 'readings', 'line': null, 'image': null},
        {'kind': 'readings', 'line': '[x]'},
        {'kind': 'round', 'line': null, 'image': null, 'questions': [round], 'acknowledgement': null},
        // A round with no questions, a blank or unknown kind, a missing acknowledgement, an extra key.
        {'kind': 'round', 'questions': <Object?>[], 'acknowledgement': null},
        {'kind': 'round', 'questions': [{'kind': 'press', 'question': '[q]'}], 'acknowledgement': null},
        {'kind': 'round', 'questions': [{'kind': 'figure', 'question': ' '}], 'acknowledgement': null},
        {'kind': 'round', 'questions': [round]},
        {'kind': 'round', 'questions': [round], 'acknowledgement': null, 'answer': '[a]'},
        {'kind': 'press'},
      ]) {
        server.reply = jsonEncode({'next': n, 'usage': []});
        expect(await failure(postOpening(server.url, beta, {})), -1, reason: '$n');
      }
      server.reply = jsonEncode({'next': {'kind': 'readings'}});
      expect(await failure(postOpening(server.url, beta, {})), -1);
      server.reply = jsonEncode({'next': {'kind': 'readings'}, 'usage': [], 'extra': 1});
      expect(await failure(postOpening(server.url, beta, {})), -1);
    });

    // The opening's state is the server's: kept whole, never read here, sent back as it came.
    test("the opening's state: an object, handed back whole", () async {
      final state = {'chosen': null, 'images': null, 'judged': <Object?>[], 'shape': null, 'stop': null, 'x': {'y': 1}};
      server.reply = jsonEncode({'next': {'kind': 'readings'}, 'usage': [], 'state': state});
      expect((await postOpening(server.url, beta, {})).state, state);
      server.reply = jsonEncode({'next': {'kind': 'readings'}, 'usage': [], 'state': 'x'});
      expect(await failure(postOpening(server.url, beta, {})), -1);
    });

    // D's one line (head's message 73): MP21 alone; the six of before are not an answer.
    test("the mirror's lines: MP21 alone, a line or null", () async {
      final sent = {'dreams': ['[a]']};
      for (final line in ['[mp21]', null]) {
        server.reply = jsonEncode({'dreams': ['[a]'], 'lines': {'MP21': line}, 'usage': []});
        expect((await postMirror(server.url, beta, sent)).lines, OpeningLines(mp21: line));
      }
      for (final bad in [
        {'W1': null, 'W3': null, 'W4': null, 'MP21': null, 'MP22': null, 'W17': null},
        {'MP21': null, 'MP22': null},
        {'MP21': ' '},
        {'MP21': 4},
        <String, Object?>{},
        'x',
      ]) {
        server.reply = jsonEncode({'dreams': ['[a]'], 'lines': bad, 'usage': []});
        expect(await failure(postMirror(server.url, beta, sent)), -1, reason: '$bad');
      }
    });

    test("Dev's own: our server, with a well-shaped beta key", () async {
      server.reply = jsonEncode({
        'dreams': ['[a]'],
        'splits': [{'recording': 0, 'starts': ['a fox']}],
        'usage': [mirrorCall],
      });
      final kept = liveOpening(betaKey: beta, server: '${server.url}', keepUsage: true);
      final one = {'dreams': ['[a]']};
      final mirrored = await kept.mirror(one);
      expect(mirrored.usage, hasLength(1));
      expect(mirrored.splits.single.starts, ['a fox']);
      expect((await liveOpening(betaKey: beta, server: '${server.url}').mirror(one)).usage, isNull);
      expect(await failure(liveOpening(betaKey: 'short', server: '${server.url}').mirror({})), -2);
      expect(await failure(liveOpening(betaKey: beta, server: '').next({})), -2);
      expect(server.requests, hasLength(2));
    });
  });

  group('Interpret Now, said (TECH·2)', () {
    test('said alone, in any case, with a full stop: nothing kept', () {
      for (final said in ['Interpret Now', 'interpret now.', ' INTERPRET NOW! ', 'Interpret now…']) {
        expect(interpretNowIn(said, Lang.en), (rest: '', now: true), reason: said);
      }
    });

    test('said last: the answer before it kept, word for word', () {
      expect(interpretNowIn('[a]. Interpret now', Lang.en), (rest: '[a].', now: true));
      expect(interpretNowIn('[a], interpret now!', Lang.en), (rest: '[a]', now: true));
      expect(interpretNowIn('[a]\ninterpret now', Lang.en), (rest: '[a]', now: true));
    });

    test('anywhere else, or inside a word: not said', () {
      for (final said in ['reinterpret now', 'interpret now [a]', 'xinterpret now', 'interpret', '']) {
        expect(interpretNowIn(said, Lang.en), (rest: said, now: false), reason: said);
      }
    });

    test("in the night's own language only", () {
      expect(interpretNowIn('[a] tyd nu', Lang.sv), (rest: '[a]', now: true));
      expect(interpretNowIn('interpret now', Lang.sv).now, isFalse);
      expect(interpretNowIn('tyd nu', Lang.en).now, isFalse);
    });
  });

  group("the app's line at a turn of an earlier night", () {
    test('the composed line, else the stand-in that still shows', () {
      expect(lineOf(Turn(TurnKind.question, line: '[q]'), Lang.en), '[q]');
      expect(lineOf(Turn(TurnKind.stance, line: '[s]'), Lang.en), '[s]');
      expect(lineOf(Turn(TurnKind.stoodOut), Lang.en), Lines.W1.text(Lang.en));
    });

    // W3 and W4 retire from the screens (head's message 74): no stand-in of theirs shows.
    test('W3 and W4 show nothing: no composed line is empty', () {
      for (final lang in Lang.values) {
        expect(lineOf(Turn(TurnKind.stance), lang), '');
        expect(lineOf(Turn(TurnKind.asking), lang), '');
        expect(lineOf(Turn(TurnKind.stance), lang), isNot(Lines.W3.text(lang)));
        expect(lineOf(Turn(TurnKind.asking), lang), isNot(Lines.W4.text(lang)));
      }
    });

    test("the bridge's stand-in names its image", () {
      final line = lineOf(Turn(TurnKind.bridge, image: '[i]'), Lang.en);
      expect(line, Lines.W5(pointedImage: '[i]').text(Lang.en));
      expect(line, contains('[i]'));
    });
  });

  // D176 (head's message 39): step A's phrases, each found in the dream
  // told; one box per dream, or the recording's own box when anything is
  // off. Nothing is guessed.
  group("the mirror cut at step A's phrases", () {
    const told = 'a door then a fox sold tea then the sea';
    const fox = 'a fox sold tea';
    const sea = 'the sea';
    MirrorSplit at(List<String> starts, [int recording = 0]) => (recording: recording, starts: starts);
    final boxes = ['a door then', 'a fox sold tea then', 'the sea'];

    test('the cut searches one named function', () {
      expect(mirrorSearchText(told), told);
      // The cut searches the text it is given by that function, and keeps
      // only a cut whose boxes hold the recording's words as they are.
      String wide(String t) => t.replaceAll(' ', '  ');
      expect(cutMirror([told], [told], [at([fox])], searchText: wide), ['a  door  then', 'a  fox  sold  tea  then  the  sea']);
      String lossy(String t) => t.replaceAll('then ', '');
      expect(cutMirror([told], [told], [at([fox])], searchText: lossy), [told]);
    });

    test('a recording of three dreams, two phrases: three boxes', () {
      expect(cutMirror([told], [told], [at([fox, sea])]), boxes);
      expect(cutMirror(['[x]', told], ['[x]', told], [at([fox, sea], 1)]), ['[x]', ...boxes]);
      expect(cutMirror([told, '[x]'], [told, '[x]'], const []), [told, '[x]']);
      expect(cutMirror([told], [told], [at(['a fox sold'])]), ['a door then', 'a fox sold tea then the sea']);
    });

    test('a split that is not for this recording leaves it whole', () {
      for (final (name, text, split) in [
        ('recording out of range', told, at([sea], 1)),
        ('recording below zero', told, at([sea], -1)),
        ('no phrase', told, at([])),
        ('no phrase, a padded text', '  a door  ', at([])),
        ('only phrases that fail', told, at(['a bird sang', '', ' $sea'])),
      ]) {
        expect(cutMirror([text], [text], [split]), [text], reason: name);
      }
      const other = 'a door then a fox sold tea then the lake';
      expect(cutMirror([told], [other], [at([fox])]), [other]);
      expect(cutMirror([other], [told], [at([fox])]), [told]);
      expect(cutMirror([told], [told], [at([fox]), at([sea])]), [told]);
    });

    // Head's message 41: a start that fails is ignored; the others stand.
    test('a start that fails is ignored, the others stand', () {
      const rest = ['a door then a fox sold tea then', 'the sea'];
      const lone = ['a door then', 'a fox sold tea then the sea'];
      for (final (name, text, split, want) in [
        ('not found', told, at(['a bird sang', sea]), rest),
        ('blank', told, at(['', sea]), rest),
        ('a space at its start', told, at([' $fox', sea]), rest),
        ('a space at its end', told, at(['$fox ', sea]), rest),
        ('at the start', told, at(['a door', sea]), rest),
        ('found twice', 'x one two y one two z the sea', at(['one two', sea]), ['x one two y one two z', 'the sea']),
        ('found twice, overlapping', 'x aa aa aa the sea', at(['aa aa', sea]), ['x aa aa aa', 'the sea']),
        ('inside a word', told, at(['ox sold tea', sea]), rest),
        ('out of order', told, at([sea, fox]), rest),
        ('the same twice', told, at([fox, fox]), lone),
        ('ends inside a word', told, at(['a fox sold te']), lone),
        ('inside the one before', told, at(['$fox then the sea', sea]), boxes),
      ]) {
        expect(cutMirror([text], [text], [split]), want, reason: name);
      }
    });

    test('a blank part before a start ignores that start', () {
      expect(cutMirror([' $sea'], [' $sea'], [at([sea])]), [' $sea']);
      expect(cutMirror(['  $told  '], ['  $told  '], [at([fox, sea])]), boxes);
    });

    // Head's message 41: code-point exact, except that any whitespace run
    // matches any whitespace run.
    test('any whitespace run matches any whitespace run', () {
      const odd = 'one\ntwo then\u00A0three  four\tfive';
      expect(cutMirror([odd], [odd], [at(['two   then three four'])]), ['one', 'two then\u00A0three  four\tfive']);
      expect(cutMirror([odd], [odd], [at(['three\nfour five'])]), ['one\ntwo then', 'three  four\tfive']);
      expect(cutMirror([told], [told], [at(['a fox  sold\ttea'])]), ['a door then', 'a fox sold tea then the sea']);
      expect(cutMirror([told], [told], [at(['afox sold tea'])]), [told]);
      // A phrase is words, not a pattern: a dot is a dot.
      expect(cutMirror(['q aXb r a.b s'], ['q aXb r a.b s'], [at(['a.b'])]), ['q aXb r', 'a.b s']);
      expect(cutMirror([told], [told], [at(['A fox sold tea'])]), [told]);
    });

    test('emoji and combining characters are never cut inside', () {
      const moon = 'a moon\u{1F319} rose then \u{1F98A} ran off e\u0301 gone';
      expect(cutMirror([moon], [moon], [at(['\u{1F98A} ran off'])]), ['a moon\u{1F319} rose then', '\u{1F98A} ran off e\u0301 gone']);
      expect(cutMirror([moon], [moon], [at(['\u{DE0A} ran off'])]), [moon]);
      expect(cutMirror([moon], [moon], [at(['\u0301 gone'])]), [moon]);
    });
  });

  group('a session', () {
    late Journal journal;
    late List<Night> nights;
    late List<(String, Map<String, Object?>)> sent;
    late List<(String, String)> captured;
    late List<Turn?> script;
    late Object? fails;
    final mirrorUsage = [ModelUsage.fromJson(mirrorCall)!];
    final openingUsage = [ModelUsage.fromJson(openingCall)!];
    final readings = [Reading(0, '[one]')];
    final band = Band(press: '[press]', series: Series(0, '[series]'));
    late JournalStore store;

    setUp(() async {
      store = await JournalStore.open(MemoryJournalFiles());
      journal = Journal(store, zone: const FixedZone(1), random: Random(4));
      nights = nightsFromFixtures();
      for (final n in nights) {
        await store.save(n);
      }
      sent = [];
      captured = [];
      fails = null;
      script = [round(1), round(2), round(3), null];
    });

    // When set, every step waits for it before it answers.
    Completer<void>? gate;

    Session session(Night n, {Set<String> failing = const {}}) {
      Future<T> step<T>(String path, Map<String, Object?> body, T Function() answer) async {
        sent.add((path, body));
        if (gate case final g?) await g.future;
        if (failing.contains(path)) throw fails ?? const ReadingFailure(502);
        return answer();
      }

      return Session(
        journal: journal,
        id: n.id,
        send: OpeningSend(
          mirror: (body) => step('mirror', body, () => (
            dreams: [for (final d in body['dreams']! as List<Object?>) '[mirrored] $d'],
            splits: const <MirrorSplit>[],
            usage: mirrorUsage,
            lines: null,
          )),
          next: (body) => step('opening', body, () => (next: script.removeAt(0), usage: openingUsage, state: null)),
        ),
        reader: Reader((body) => step('reading', body, () => (readings: readings, band: band, usage: null))),
        capture: (night, text) async {
          captured.add((night, text));
          return 1;
        },
      );
    }

    Future<Night> kept(Night n) async => (await journal.night(n.id))!;

    test('Start: the mirror asked, kept as read back, with its calls', () async {
      final s = session(nights[3]);
      await s.start();
      expect(s.stage, Stage.mirror);
      expect(sent.single.$1, 'mirror');
      expect(sent.single.$2, mirrorRequest(nights[3]));
      final mirror = [for (final d in nights[3].dreams) '[mirrored] $d'];
      expect(s.mirror, mirror);
      expect((await kept(nights[3])).opening, Opening(mirror: mirror, built: nights[3].dreams));
      expect((await kept(nights[3])).usage, mirrorUsage);
      expect((await kept(nights[3])).dreams, nights[3].dreams);
    });

    // D174: one box per dream told in one recording; the dreams told kept
    // as built, so a return compares with them (D169).
    test("step A's phrases: one box per dream, kept, resumed", () async {
      final n = nights.last;
      final told = n.dreams.single;
      const first = 'a fox in a green coat sold umbrellas';
      const second = 'a kitchen where every cup';
      Session cut() => Session(
        journal: journal,
        id: n.id,
        send: OpeningSend(
          mirror: (body) async {
            sent.add(('mirror', body));
            return (
              dreams: n.dreams,
              splits: [(recording: 0, starts: [first, second])],
              usage: null,
              lines: null,
            );
          },
          next: (body) async => (next: round(1), usage: null, state: null),
        ),
        reader: Reader((body) async => (readings: readings, band: band, usage: null)),
      );
      final boxes = [for (final p in [told.substring(0, told.indexOf(first)), told.substring(told.indexOf(first), told.indexOf(second)), told.substring(told.indexOf(second))]) p.trim()];
      final s = cut();
      await s.start();
      expect(s.mirror, boxes);
      expect((await kept(n)).opening, Opening(mirror: boxes, built: n.dreams));
      expect((await kept(n)).dreams, n.dreams);
      final again = cut();
      await again.start();
      expect(again.stage, Stage.mirror);
      expect(again.mirror, boxes);
      expect(sent, hasLength(1));
    });

    test('left at the mirror: resumed exactly, nothing asked again', () async {
      await session(nights[3]).start();
      final again = session(nights[3]);
      await again.start();
      expect(again.stage, Stage.mirror);
      expect(sent, hasLength(1));
      expect(again.mirror, hasLength(3));
    });

    // D168 (Q31): the dreams the mirror was built from are kept with it.
    test('the built-from dreams stay through a change at the mirror', () async {
      final s = session(nights[3]);
      await s.start();
      await s.moveDown(0);
      expect((await kept(nights[3])).opening!.built, nights[3].dreams);
    });

    test('a night holding a blank dream still opens its mirror', () async {
      final blank = nights[3].withEntries([const Told(''), ...nights[3].entries]);
      await store.save(blank);
      final s = session(blank);
      await s.start();
      expect(s.stage, Stage.mirror);
      expect((await kept(blank)).opening!.built, blank.dreams);
    });

    // D169 (Q32): a mirror whose dreams changed since it was built is asked
    // again from the current dreams: its corrections are lost, no word is.
    test('a dream that arrived meanwhile is in the new mirror', () async {
      await session(nights[3]).start();
      await store.update(nights[3].id, (n) => n.withEntries([...n.entries, const Told('[arrived]')]));
      final again = session(nights[3]);
      await again.start();
      expect(again.stage, Stage.mirror);
      expect(again.mirror.last, '[mirrored] [arrived]');
      expect(sent.where((e) => e.$1 == 'mirror'), hasLength(2));
      await again.looksRight();
      expect((await kept(nights[3])).dreams, again.mirror);
    });

    test('an edited dream: the mirror is asked again from it', () async {
      await session(nights[3]).start();
      await store.update(nights[3].id, (n) => n.withEntries(['[edited]', ...n.dreams.skip(1)].map(Told.new).toList()));
      final again = session(nights[3]);
      await again.start();
      expect(again.mirror.first, '[mirrored] [edited]');
      expect((await kept(nights[3])).opening!.built, (await kept(nights[3])).dreams);
      expect((await kept(nights[3])).usage, hasLength(2));
    });

    test('a mirror with no built-from dreams is resumed as it is', () async {
      await store.update(nights[3].id, (n) => n.withOpening(Opening(mirror: ['[kept]'])));
      final s = session(nights[3]);
      await s.start();
      expect(s.stage, Stage.mirror);
      expect(s.mirror, ['[kept]']);
      expect(sent, isEmpty);
    });

    test('a mirror whose dreams are all gone: nothing to read', () async {
      await session(nights[3]).start();
      await store.update(nights[3].id, (n) => n.withEntries([Waiting('e' * 32)]));
      final again = session(nights[3]);
      await again.start();
      expect(again.stage, Stage.nothing);
      expect(sent.where((e) => e.$1 == 'mirror'), hasLength(1));
      // The deleted dreams leave nothing behind, not even in the old mirror.
      expect((await kept(nights[3])).opening, isNull);
      expect((await kept(nights[3])).usage, isNull);
    });

    test('move up, move down, merge and split: each kept at once', () async {
      final s = session(nights[3]);
      await s.start();
      final [a, b, c] = s.mirror;
      await s.moveDown(0);
      expect(s.mirror, [b, a, c]);
      await s.moveUp(2);
      expect(s.mirror, [b, c, a]);
      await s.merge(0);
      expect(s.mirror, ['$b\n$c', a]);
      expect(await s.split(0, b.length), isTrue);
      expect(s.mirror, [b, c, a]);
      expect((await kept(nights[3])).opening!.mirror, [b, c, a]);
      await s.moveUp(0);
      await s.moveDown(2);
      await s.merge(2);
      expect(s.mirror, [b, c, a]);
    });

    // D173: a box held and dragged lands in its new place, kept at once.
    test('reorder: a dream to its new place, kept at once', () async {
      final s = session(nights[3]);
      await s.start();
      final [a, b, c] = s.mirror;
      await s.reorder(0, 2);
      expect(s.mirror, [b, c, a]);
      expect((await kept(nights[3])).opening!.mirror, [b, c, a]);
      await s.reorder(2, 0);
      expect(s.mirror, [a, b, c]);
      expect((await kept(nights[3])).opening!.mirror, [a, b, c]);
      await s.reorder(1, 1);
      await s.reorder(-1, 0);
      await s.reorder(0, 3);
      expect(s.mirror, [a, b, c]);
    });

    test('a reorder beside a blank box keeps nothing; Looks right refuses', () async {
      final s = session(nights[3]);
      await s.start();
      final [a, b, c] = s.mirror;
      await s.edit(0, ' ');
      await s.reorder(0, 2);
      expect(s.mirror, [b, c, ' ']);
      expect((await kept(nights[3])).opening!.mirror, [a, b, c]);
      expect(await s.looksRight(), isFalse);
    });

    test('a split that leaves a part blank does nothing', () async {
      final s = session(nights[3]);
      await s.start();
      final before = [...s.mirror];
      expect(await s.split(0, 0), isFalse);
      expect(await s.split(0, before[0].length), isFalse);
      expect(s.mirror, before);
    });

    test('an emptied box stays on screen, unkept; Looks right waits', () async {
      final s = session(nights[3]);
      await s.start();
      final before = [...s.mirror];
      await s.edit(1, '[edited]');
      expect((await kept(nights[3])).opening!.mirror, [before[0], '[edited]', before[2]]);
      await s.edit(1, ' ');
      expect(s.mirror[1], ' ');
      expect((await kept(nights[3])).opening!.mirror, [before[0], '[edited]', before[2]]);
      expect(await s.looksRight(), isFalse);
      expect(s.stage, Stage.mirror);
      expect(sent, hasLength(1));
    });

    test('Looks right: the dreams as corrected, then the first turn', () async {
      final s = session(nights[3]);
      await s.start();
      await s.edit(0, '[edited]');
      expect(await s.looksRight(), isTrue);
      final night = await kept(nights[3]);
      expect(night.dreams, ['[edited]', ...s.mirror.skip(1)]);
      expect(night.opening, Opening(turns: [round(1)]));
      expect(night.usage, [...mirrorUsage, ...openingUsage]);
      expect(s.stage, Stage.turn);
      expect(sent.last.$1, 'opening');
      expect(sent.last.$2, openingRequest(night.withOpening(Opening())));
    });

    test('each answer kept, then the next turn asked with it', () async {
      final s = session(nights[0]);
      await s.start();
      await s.looksRight();
      expect(await s.answer('[stood out]'), isTrue);
      final night = await kept(nights[0]);
      expect(night.opening!.turns, [round(1, answer: '[stood out]'), round(2)]);
      expect((sent.last.$2['turns']! as List).single, roundJson(1, '[stood out]'));
      expect(await s.answer('  '), isFalse);
      expect(sent, hasLength(3));
    });

    // Head's message 73, Q63: where the server's first answer is the readings (no inventory, no round), the night
    // goes straight to them: no round is shown, none is kept empty, and it is not a failure.
    test('readings as the first answer: straight to them', () async {
      script = [null];
      final s = session(nights[0]);
      await s.start();
      await s.looksRight();
      expect(s.stage, Stage.read);
      expect([for (final (path, _) in sent) path], ['mirror', 'opening', 'reading']);
      final night = await kept(nights[0]);
      expect(night.readings, readings);
      expect(night.opening!.turns, isEmpty);
      expect(night.usage, [...mirrorUsage, ...openingUsage]);
      expect(sent.last.$2, requestOf(night));
      expect(sent.last.$2['turns'], isEmpty);
      expect(captured, isEmpty);
      expect(lines.last, 'readingRead 1');
    });

    test('readings first: the state goes to them whole', () async {
      final state = {'chosen': null, 'images': null, 'judged': <Object?>[], 'shape': null, 'stop': null, 'x': 1};
      final s = Session(
        journal: journal,
        id: nights[0].id,
        send: OpeningSend(
          mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null, lines: null),
          next: (body) async => (next: null, usage: null, state: state),
        ),
        reader: Reader((body) async {
          sent.add(('reading', body));
          return (readings: readings, band: band, usage: null);
        }),
      );
      await s.start();
      await s.looksRight();
      expect(s.stage, Stage.read);
      expect(sent.single.$2['state'], state);
      expect((await kept(nights[0])).opening!.state, state);
    });

    test('the questions end: read, kept whole, the answers to Life Context', () async {
      final s = session(nights[0]);
      await s.start();
      await s.looksRight();
      await s.answer('[stood out]');
      await s.answer('[answer]');
      await s.answer('[bridge]');
      expect(s.stage, Stage.read);
      final night = await kept(nights[0]);
      expect(night.readings, readings);
      expect(night.band, band);
      final opening = Opening(turns: [
        round(1, answer: '[stood out]'),
        round(2, answer: '[answer]'),
        round(3, answer: '[bridge]'),
      ]);
      expect(night.opening, opening);
      expect(night.usage, [...mirrorUsage, ...openingUsage, ...openingUsage, ...openingUsage, ...openingUsage]);
      expect(sent.last.$1, 'reading');
      expect(sent.last.$2, requestOf(night));
      expect(captured, [(night.id, '[stood out]'), (night.id, '[answer]'), (night.id, '[bridge]')]);
      expect(lines.last, 'readingRead 1');
    });

    // D171: the band is fixed with the readings, in the same keep (H5).
    test('the band kept with the readings, once', () async {
      final s = session(nights[0]);
      await s.start();
      await s.looksRight();
      await s.interpretNow('[a]');
      expect(s.stage, Stage.read);
      expect((await kept(nights[0])).band, band);
      await journal.keepReadings(nights[0].id, [Reading(1, '[x]')], band: Band());
      expect((await kept(nights[0])).band, band);
    });

    test('a band of the wrong shape: the night stays unread', () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      server.reply = jsonEncode({
        'readings': [{'lens': 0, 'text': '[one]'}],
        'band': {'press': '', 'series': null},
        'usage': [],
      });
      final s = Session(
        journal: journal,
        id: nights[0].id,
        send: OpeningSend(
          mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null, lines: null),
          next: (body) async => (next: round(1), usage: null, state: null),
        ),
        reader: Reader(liveReading(betaKey: beta, server: '${server.url}')),
      );
      await s.start();
      await s.looksRight();
      await s.interpretNow('[a]');
      expect(s.stage, Stage.failed);
      final night = await kept(nights[0]);
      expect(night.readings, isNull);
      expect(night.band, isNull);
      expect(lines, ['readingFailed -1']);
    });

    test('Interpret Now said last: the rest kept, then the readings', () async {
      final s = session(nights[0]);
      await s.start();
      await s.looksRight();
      expect(await s.answer('[stood out], interpret now'), isTrue);
      expect(s.stage, Stage.read);
      final night = await kept(nights[0]);
      expect(night.opening, Opening(turns: [round(1, answer: '[stood out]')], now: true));
      expect([for (final (path, _) in sent) path], ['mirror', 'opening', 'reading']);
      expect(captured, [(night.id, '[stood out]')]);
    });

    test('Interpret Now pressed: what is typed kept first, then the readings', () async {
      final s = session(nights[0]);
      await s.start();
      await s.looksRight();
      await s.interpretNow('[typed]');
      expect(s.stage, Stage.read);
      expect((await kept(nights[0])).opening!.turns.single.answer, '[typed]');
    });

    test('Interpret Now pressed with nothing typed: the turn unanswered', () async {
      final s = session(nights[0]);
      await s.start();
      await s.looksRight();
      await s.answer('[stood out]');
      await s.interpretNow(' ');
      expect(s.stage, Stage.read);
      final opening = (await kept(nights[0])).opening!;
      expect(opening.turns.last, round(2));
      expect(opening.now, isTrue);
      expect(captured.map((c) => c.$2), ['[stood out]']);
    });

    test('a failure anywhere: only the dreams as corrected stay', () async {
      for (final (path, at) in [('mirror', 0), ('opening', 1), ('reading', 2)]) {
        lines.clear();
        script = [round(1), null];
        final s = session(nights[at], failing: {path});
        await s.start();
        if (s.stage == Stage.mirror) {
          await s.edit(0, '[edited]');
          await s.looksRight();
        }
        if (s.stage == Stage.turn) await s.answer('[a]');
        expect(s.stage, Stage.failed, reason: path);
        final night = await kept(nights[at]);
        expect(night.opening, isNull, reason: path);
        expect(night.usage, isNull, reason: path);
        expect(night.readings, isNull, reason: path);
        expect(night.dreams.first, path == 'mirror' ? nights[at].dreams.first : '[edited]');
        expect(lines, [path == 'reading' ? 'readingFailed 502' : 'openingFailed ${at == 0 ? 0 : 1} 502']);
      }
      expect(captured, isEmpty);
    });

    test('a failure that is not the server: -3', () async {
      fails = StateError('invented failure text');
      final s = session(nights[0], failing: {'mirror'});
      await s.start();
      expect(lines, ['openingFailed 0 -3']);
    });

    test('left with a turn answered: the next asked on return', () async {
      await journal.keepOpening(nights[0].id, Opening(turns: [round(1, answer: '[a]')]));
      final s = session(nights[0]);
      await s.start();
      expect(s.stage, Stage.turn);
      expect(sent.single.$1, 'opening');
    });

    test('left waiting for an answer: resumed there, nothing asked', () async {
      await journal.keepOpening(nights[0].id, asked);
      final s = session(nights[0]);
      await s.start();
      expect(s.stage, Stage.turn);
      expect(s.opening, asked);
      expect(sent, isEmpty);
    });

    test('left after Interpret Now: the readings asked on return', () async {
      await journal.keepOpening(nights[0].id, Opening(turns: [round(1)], now: true));
      final s = session(nights[0]);
      await s.start();
      expect(s.stage, Stage.read);
      expect(sent.single.$1, 'reading');
    });

    // Head's message 75: our server refuses an opening of the old turn kinds or the old state (400), so a night begun
    // under them restarts at its mirror when resumed: the old turns, state and lines go, the dreams stay.
    group('an opening begun under the retired turns or state', () {
      final current = {'chosen': null, 'images': <Object?>[], 'judged': <Object?>[], 'shape': null, 'stop': null};
      final earlier = {...current, 'anchors': <Object?>[], 'markers': null};
      final lost = OpeningLines(w1: '[w1]', w3: '[w3]', w4: '[w4]', mp21: '[mp21]', mp22: '[mp22]', w17: '[w17]');
      for (final (name, opening) in <(String, Opening)>[
        ('a stood-out turn', Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')], lines: lost)),
        ('a question turn', Opening(turns: [Turn(TurnKind.question, line: '[q]')])),
        ('a stance turn', Opening(turns: [Turn(TurnKind.stance, answer: '[a]')])),
        ('an asking turn', Opening(turns: [Turn(TurnKind.asking)])),
        ('a bridge turn after a round', Opening(turns: [round(1, answer: '[a]'), Turn(TurnKind.bridge, image: '[i]')])),
        ('a round under the earlier state', Opening(turns: [round(1)], state: earlier)),
        ('the earlier state alone', Opening(state: earlier)),
        ('Interpret Now chosen at an old turn', Opening(turns: [Turn(TurnKind.stoodOut)], now: true)),
      ]) {
        test('$name: begun again at the mirror, the dreams kept', () async {
          await journal.keepOpening(nights[0].id, opening, usage: mirrorUsage, seed: 7);
          final s = session(nights[0]);
          await s.start();
          expect(s.stage, Stage.mirror);
          expect([for (final (path, _) in sent) path], ['mirror']);
          final night = await kept(nights[0]);
          final mirror = [for (final d in nights[0].dreams) '[mirrored] $d'];
          expect(night.opening, Opening(mirror: mirror, built: nights[0].dreams));
          expect(night.dreams, nights[0].dreams);
          expect(night.seed, 7);
          // What goes to the server after Looks right holds none of what was begun: no turn, no state.
          await s.looksRight();
          final request = sent.last.$2;
          expect(sent.last.$1, 'opening');
          expect(request['turns'], isEmpty);
          expect(request.containsKey('state'), isFalse);
          expect(sent.where((e) => e.$1 == 'reading'), isEmpty);
        });
      }

      test('a current opening is resumed, its state sent whole', () async {
        final held = {...current, 'images': [{'word': 'fox', 'dream': 1}]};
        await journal.keepOpening(nights[0].id, Opening(turns: [round(1, answer: '[a]')], state: held));
        final s = session(nights[0]);
        await s.start();
        expect(s.stage, Stage.turn);
        expect(sent.single.$1, 'opening');
        expect(sent.single.$2['state'], held);
        expect(sent.single.$2['turns'], [roundJson(1, '[a]')]);
      });

      test('a round waiting under the current state is shown, nothing asked', () async {
        await journal.keepOpening(nights[0].id, Opening(turns: [round(1)], state: current));
        final s = session(nights[0]);
        await s.start();
        expect(s.stage, Stage.turn);
        expect(sent, isEmpty);
      });

      test('a read night keeps the opening it was read with', () async {
        final old = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')], state: earlier);
        await journal.keepReadings(nights[0].id, readings, opening: old);
        final s = session(nights[0]);
        await s.start();
        expect(s.stage, Stage.read);
        expect(sent, isEmpty);
        expect((await kept(nights[0])).opening, old);
      });

      test('what is retired: other turn kinds, other state keys', () {
        for (final kind in TurnKind.values.where((k) => k != TurnKind.round)) {
          final turn = switch (kind) {
            TurnKind.question => Turn(kind, line: '[q]'),
            TurnKind.bridge => Turn(kind, image: '[i]'),
            _ => Turn(kind),
          };
          expect(Opening(turns: [turn]).retired, isTrue, reason: kind.name);
        }
        expect(Opening(turns: [round(1)]).retired, isFalse);
        expect(Opening().retired, isFalse);
        expect(Opening(state: current).retired, isFalse);
        expect(Opening(state: earlier).retired, isTrue);
        expect(Opening(state: {'chosen': null}).retired, isTrue);
        expect(Opening(state: {...current, 'extra': 1}).retired, isTrue);
        expect(Opening(mirror: ['[m]'], built: ['[b]']).retired, isFalse);
      });
    });

    test('a read night, or with no dream in words: nothing sent', () async {
      await journal.keepReadings(nights[0].id, readings);
      final read = session(nights[0]);
      await read.start();
      expect(read.stage, Stage.read);
      // A night holding only a recording still waiting: no dream in words.
      for (var i = nights[1].entries.length - 1; i > 0; i--) {
        await journal.editDream(nights[1].id, i, '');
      }
      await journal.editDream(nights[1].id, 0, '', waiting: [Waiting('e' * 32)]);
      final empty = session(nights[1]);
      await empty.start();
      expect(empty.stage, Stage.nothing);
      expect(sent, isEmpty);
    });

    test('the readings that cannot be kept: failed, a code', () async {
      final files = BrokenFiles();
      final store = await JournalStore.open(files);
      final broken = Journal(store, zone: const FixedZone(1), random: Random(4));
      await store.save(nights[0]);
      final s = Session(
        journal: broken,
        id: nights[0].id,
        send: OpeningSend(
          mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null, lines: null),
          next: (body) async => (next: round(1), usage: null, state: null),
        ),
        reader: Reader((body) async {
          files.failing = true;
          return (readings: readings, band: band, usage: null);
        }),
      );
      await s.start();
      await s.looksRight();
      await s.interpretNow();
      expect(s.stage, Stage.failed);
      expect(lines, ['readingKeepFailed']);
    });

    test('a night deleted meanwhile: gone, nothing made again', () async {
      final s = session(nights[0]);
      await s.start();
      await journal.delete(nights[0].id);
      await s.looksRight();
      expect(s.stage, Stage.gone);
      expect(await journal.night(nights[0].id), isNull);
    });

    // D91 review of the opening's flow: one tap is one send, and a session
    // whose page is gone keeps and captures nothing.
    test('Looks right twice: the dreams once, the first turn once', () async {
      final s = session(nights[3]);
      await s.start();
      final built = s.mirror;
      await Future.wait([s.looksRight(), s.looksRight()]);
      expect((await kept(nights[3])).dreams, built);
      expect(sent.where((e) => e.$1 == 'opening'), hasLength(1));
    });

    test('an answer and Interpret Now together: one answer, no readings', () async {
      final s = session(nights[3]);
      await s.start();
      await s.looksRight();
      await Future.wait([s.answer('[a]'), s.interpretNow('[b]')]);
      expect(sent.where((e) => e.$1 == 'reading'), isEmpty);
      expect((await kept(nights[3])).opening!.turns.first.answer, '[a]');
    });

    test('a session closed while it waits keeps and captures nothing', () async {
      final s = session(nights[3]);
      await s.start();
      await s.looksRight();
      gate = Completer<void>();
      final done = s.interpretNow('[a]');
      await pumpEventQueue();
      s.dispose();
      gate!.complete();
      await done;
      expect((await kept(nights[3])).readings, isNull);
      expect(captured, isEmpty);
    });

    test('Interpret Now and an answer together: the readings asked once', () async {
      final s = session(nights[3]);
      await s.start();
      await s.looksRight();
      await Future.wait([s.interpretNow('[b]'), s.answer('[a]')]);
      expect(sent.where((e) => e.$1 == 'reading'), hasLength(1));
      expect((await kept(nights[3])).opening!.turns.first.answer, '[b]');
    });

    test('closed while an answer is kept: the readings are not asked', () async {
      final s = session(nights[3]);
      await s.start();
      await s.looksRight();
      final done = s.interpretNow('[a]');
      s.dispose();
      await done;
      expect(sent.where((e) => e.$1 == 'reading'), isEmpty);
    });

    test('closed while Looks right is kept: no turn is asked', () async {
      final s = session(nights[3]);
      await s.start();
      final done = s.looksRight();
      s.dispose();
      await done;
      expect(sent.where((e) => e.$1 == 'opening'), isEmpty);
    });

    test('an edit while Looks right is kept is not kept', () async {
      final s = session(nights[3]);
      await s.start();
      final built = s.mirror;
      final done = s.looksRight();
      await s.edit(0, '[late edit]');
      await done;
      expect(s.mirror, built);
      expect((await kept(nights[3])).dreams, built);
      expect((await kept(nights[3])).opening!.mirror, isNull);
    });

    test('a session closed as it opens asks nothing', () async {
      final s = session(nights[3]);
      final started = s.start();
      s.dispose();
      await started;
      expect(sent, isEmpty);
    });

    test('a session closed while the mirror is asked keeps nothing', () async {
      final s = session(nights[3]);
      gate = Completer<void>();
      final started = s.start();
      await pumpEventQueue();
      s.dispose();
      gate!.complete();
      await started;
      expect((await kept(nights[3])).opening, isNull);
    });

    test('a session closed at a turn keeps nothing of it', () async {
      final s = session(nights[3]);
      await s.start();
      gate = Completer<void>();
      final done = s.looksRight();
      await pumpEventQueue();
      s.dispose();
      gate!.complete();
      await done;
      expect((await kept(nights[3])).opening!.turns, isEmpty);
    });

    // D166 (Q29): words that arrive while the mirror is open are not lost.
    test('a dream that arrived meanwhile is kept after the corrected ones', () async {
      final s = session(nights[0]);
      await s.start();
      await store.update(nights[0].id, (n) => n.withEntries([...n.entries, const Told('[arrived]')]));
      await s.looksRight();
      expect((await journal.night(nights[0].id))!.dreams, [...s.mirror, '[arrived]']);
    });

    // C159-I item 1; D164 item 2; D134: the answers, sentence by
    // sentence, while Life Context is On; nothing while it is Off.
    for (final on in [true, false]) {
      test('Life Context ${on ? 'On' : 'Off'}: answers kept, none sent', () async {
        final settings = SettingsController(
          journal,
          consents: Consents.answered({Consent.readings: true, Consent.lifeContext: on}, DateTime.utc(2026, 11, 22)),
          settings: Settings(),
        );
        final life = LifeContext(journal, settings);
        final waking = invented('two-dreams-en').waking.first;
        final asks = <Map<String, Object?>>[];
        final s = Session(
          journal: journal,
          id: nights[0].id,
          send: OpeningSend(
            mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null, lines: null),
            next: (body) async {
              asks.add(body);
              return (next: script.removeAt(0), usage: null, state: null);
            },
          ),
          reader: Reader((body) async => (readings: readings, band: band, usage: null)),
          capture: life.capture,
        );
        script = [round(1), null];
        await s.start();
        await s.looksRight();
        await s.answer(waking.text);
        expect(s.stage, Stage.read);
        expect([for (final k in await journal.kept()) k.text], on ? waking.sentences : isEmpty);
        expect(asks.any((b) => b.containsKey('kept')), isFalse);
      });
    }

    test('the waiting label names what is asked', () async {
      final waits = <Wait?>[];
      final s = session(nights[0]);
      s.addListener(() => waits.add(s.wait));
      await s.start();
      await s.looksRight();
      await s.answer('[a]');
      await s.interpretNow('');
      expect(waits.toSet().whereType<Wait>().toList(), [Wait.mirror, Wait.first, Wait.next, Wait.readings]);
      expect(s.wait, isNull);
    });
  });
}
