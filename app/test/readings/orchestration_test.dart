// The opening and the readings composed by our server (the orchestration
// plan's Task 14; D182, D183): D's lines come with the mirror and are kept;
// a turn D composed a line for takes it; the server's state is kept whole
// and sent back; a composed reading carries its kind and why-line, shown
// plainly under W12 (TO TRY). Every word here is a placeholder (R2).
import 'dart:convert';
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/pages/night_page.dart' show readingLabel, readingText;
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/words/lines.g.dart';

import '../fixtures.dart';
import '../journal/memory_journal_files.dart';
import '../journal/zones.dart';
import 'readings_test.dart' show FakeServer, band;

const _lines = {'W1': '[w1]', 'W3': null, 'W4': '[w4]', 'MP21': '[mp21]', 'MP22': null, 'W17': null};
const _state = {'opaque': 3, 'judged': <Object?>[]};

void main() {
  final beta = 'Ab0' * 16;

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

    test("the mirror's lines: read whole, or the mirror is -1", () async {
      server.reply = jsonEncode({
        'dreams': ['[a]'],
        'usage': [],
        'lines': _lines,
      });
      final answer = await postMirror(server.url, beta, {
        'dreams': ['[a]'],
      });
      expect(answer.lines, OpeningLines(w1: '[w1]', w4: '[w4]', mp21: '[mp21]'));
      for (final bad in [
        {'W1': '[w1]'},
        {..._lines, 'W1': ' '},
        {..._lines, 'W1': 7},
      ]) {
        server.reply = jsonEncode({
          'dreams': ['[a]'],
          'usage': [],
          'lines': bad,
        });
        expect(
          await failure(
            postMirror(server.url, beta, {
              'dreams': ['[a]'],
            }),
          ),
          -1,
          reason: '$bad',
        );
      }
      server.reply = jsonEncode({
        'dreams': ['[a]'],
        'usage': [],
      });
      expect(
        (await postMirror(server.url, beta, {
          'dreams': ['[a]'],
        })).lines,
        isNull,
      );
    });

    test("a turn's state: an object kept whole, else -1", () async {
      final next = {'kind': 'stance', 'line': null, 'image': null};
      server.reply = jsonEncode({'next': next, 'usage': [], 'state': _state});
      expect((await postOpening(server.url, beta, {})).state, _state);
      server.reply = jsonEncode({'next': next, 'usage': [], 'state': '[s]'});
      expect(await failure(postOpening(server.url, beta, {})), -1);
    });

    test('composed readings: kind, why-line, an arc after three', () async {
      Map<String, Object?> r(int lens, String kind, [String? why = '[why]']) => {
        'lens': lens,
        'text': '[t$lens]',
        'kind': kind,
        'why': why,
      };
      server.reply = jsonEncode({
        'readings': [r(0, 'reading'), r(1, 'decline', null), r(2, 'reading'), r(6, 'arc')],
        'band': band,
        'usage': [],
      });
      final read = await postReading(server.url, beta, {});
      expect(read.readings, [
        Reading(0, '[t0]', why: '[why]'),
        Reading(1, '[t1]', kind: ReadingKind.decline),
        Reading(2, '[t2]', why: '[why]'),
        Reading(6, '[t6]', kind: ReadingKind.arc, why: '[why]'),
      ]);
      for (final bad in [
        [r(0, 'reading'), r(1, 'reading'), r(2, 'reading'), r(3, 'reading')],
        [r(6, 'arc'), r(0, 'reading')],
        [r(0, 'reading', ' ')],
        [
          {'lens': 0, 'text': '[t]', 'kind': 'reading'},
        ],
        [r(0, 'press')],
      ]) {
        server.reply = jsonEncode({'readings': bad, 'band': band, 'usage': []});
        expect(await failure(postReading(server.url, beta, {})), -1, reason: '$bad');
      }
    });
  });

  group('a session', () {
    late JournalStore store;
    late Journal journal;
    late List<Night> nights;
    late List<(String, Map<String, Object?>)> sent;
    late List<({Turn? next, Map<String, Object?>? state})> script;

    setUp(() async {
      store = await JournalStore.open(MemoryJournalFiles());
      journal = Journal(store, zone: const FixedZone(1), random: Random(4));
      nights = nightsFromFixtures();
      for (final n in nights) {
        await store.save(n);
      }
      sent = [];
      script = [
        (next: Turn(TurnKind.stoodOut), state: _state),
        (next: Turn(TurnKind.stance), state: {..._state, 'opaque': 4}),
        (next: null, state: {..._state, 'opaque': 5}),
      ];
    });

    Session session(Night n, [int draw = 9]) => Session(
      journal: journal,
      id: n.id,
      random: Random(draw),
      send: OpeningSend(
        mirror: (body) async {
          sent.add(('mirror', body));
          return (
            dreams: [...(body['dreams']! as List<Object?>).cast<String>()],
            splits: const <MirrorSplit>[],
            usage: null,
            lines: OpeningLines.fromJson(_lines),
          );
        },
        next: (body) async {
          sent.add(('opening', jsonDecode(jsonEncode(body)) as Map<String, Object?>));
          final s = script.removeAt(0);
          return (next: s.next, usage: null, state: s.state);
        },
      ),
      reader: Reader((body) async {
        sent.add(('reading', jsonDecode(jsonEncode(body)) as Map<String, Object?>));
        return (readings: [Reading(0, '[one]', why: '[why]')], band: Band(), usage: null);
      }, () async => null),
    );

    Future<Night> kept(Night n) async => (await journal.night(n.id))!;

    test('lines kept, a composed turn takes its line, state sent back', () async {
      final n = nights[0];
      final s = session(n);
      await s.start();
      expect((await kept(n)).opening!.lines, OpeningLines.fromJson(_lines));
      expect(await s.looksRight(), isTrue);
      final first = await kept(n);
      expect(first.opening!.lines, OpeningLines.fromJson(_lines));
      // W1 as D composed it, kept with the turn (C128-I item 1).
      expect(first.opening!.turns.single.line, '[w1]');
      expect(first.opening!.state, _state);
      expect(sent[1].$2.containsKey('state'), isFalse);
      expect(await s.answer('[stood]'), isTrue);
      // The stance: D's W3 was null, so its stand-in shows (no line kept).
      final second = await kept(n);
      expect(second.opening!.turns.last.line, isNull);
      expect(sent[2].$2['state'], _state);
      expect(await s.answer('[stance]'), isTrue);
      expect(sent[3].$2['state'], {..._state, 'opaque': 4});
      expect(sent.last.$1, 'reading');
      expect(sent.last.$2['state'], {..._state, 'opaque': 5});
      expect((await kept(n)).readings, [Reading(0, '[one]', why: '[why]')]);
      expect(lineOf((await kept(n)).opening!.turns.first, Lang.en), '[w1]');
      // The night's seed: drawn once at Start Interpretation, kept, sent as a bare number.
      final seed = Random(9).nextInt(maxSeed + 1);
      expect((await kept(n)).seed, seed);
      expect([
        for (final (path, body) in sent)
          if (path != 'mirror') body['seed'],
      ], everyElement(seed));
      expect(sent.first.$2.containsKey('seed'), isFalse);
    });

    // A night kept before the seed existed, resumed (a version 5 file, or a
    // version 6 one with no seed): the first call draws and keeps it.
    Future<Night> resting(Opening opening) async {
      final n = nights[0].withOpening(opening);
      expect(n.seed, isNull);
      await store.save(n);
      return n;
    }

    final drawn = Random(9).nextInt(maxSeed + 1);

    test('a night resumed at its mirror sends one seed, kept', () async {
      final n = await resting(Opening(mirror: nights[0].dreams, built: nights[0].dreams, lines: OpeningLines.fromJson(_lines)));
      final s = session(n);
      await s.start();
      expect(await s.looksRight(), isTrue);
      expect(await s.answer('[stood]'), isTrue);
      // A later session, with another source of chance, keeps the first seed.
      final later = session(n, 10);
      await later.start();
      expect(await later.answer('[stance]'), isTrue);
      expect((await kept(n)).seed, drawn);
      expect([for (final (_, body) in sent) body['seed']], everyElement(drawn));
      expect(sent.last.$1, 'reading');
    });

    test('a night resumed amid its turns sends one seed, kept', () async {
      final n = await resting(Opening(turns: [Turn(TurnKind.stoodOut)], lines: OpeningLines.fromJson(_lines), state: _state));
      final s = session(n);
      await s.start();
      expect(await s.answer('[stood]'), isTrue);
      expect((await kept(n)).seed, drawn);
      final later = session(n, 10);
      await later.start();
      expect(await later.answer('[stance]'), isTrue);
      expect(await later.answer('[asked]'), isTrue);
      expect((await kept(n)).seed, drawn);
      expect([for (final (_, body) in sent) body['seed']], everyElement(drawn));
      expect(sent.map((r) => r.$1), ['opening', 'opening', 'opening', 'reading']);
    });

    test('a night resumed with Interpret Now set reads with one seed', () async {
      final n = await resting(Opening(turns: [Turn(TurnKind.stoodOut).withAnswer('[stood]')], now: true));
      await session(n).start();
      expect(sent.map((r) => r.$1), ['reading']);
      expect(sent.single.$2['seed'], drawn);
      expect((await kept(n)).seed, drawn);
    });
  });

  test('a reading shown plainly: W12, its why-line, its words', () {
    final head = Lines.W12.written ? Lines.W12.text(Lang.en) : '[W12]';
    expect(readingText(Reading(0, '[t]', why: '[why]'), Lang.en, flavor: 'tester'), '$head [why]\n\n[t]');
    expect(readingText(Reading(0, '[t]'), Lang.en, flavor: 'tester'), '[t]');
    final arc = Reading(6, '[t]', kind: ReadingKind.arc);
    expect(readingLabel(arc, Lang.en), Lines.MP_52(tradition: readingLabel(Reading(6, '[t]'), Lang.en)).text(Lang.en));
  });
}
