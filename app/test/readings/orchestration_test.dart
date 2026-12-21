// The opening and the readings composed by our server (the orchestration
// plan's Task 14; D182, D183; head's message 73): D's one line (MP·21) comes
// with the mirror and is kept; no turn takes a line of D's; the server's state
// is kept whole and sent back; a composed reading carries its kind and
// why-line, kept and not shown (D199). Every word here is a placeholder (R2).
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

// What our server's mirror answer holds of D's: MP·21 alone.
const _lines = {'MP21': '[mp21]'};
// The server's opening state, by its keys today (night.dart, openingStateKeys); the phone only keeps it.
const _state = {'chosen': null, 'images': <Object?>[], 'judged': <Object?>[], 'shape': null, 'stop': null};
Map<String, Object?> _shaped(String shape) => {..._state, 'shape': shape};

Turn round(int n) => Turn(TurnKind.round, questions: ['[q$n]'], kinds: const ['detail']);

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
      expect(answer.lines, OpeningLines(mp21: '[mp21]'));
      expect([answer.lines!.w1, answer.lines!.w3, answer.lines!.w4, answer.lines!.mp22, answer.lines!.w17], everyElement(isNull));
      for (final bad in [
        // The six keys of before are not what the server sends now.
        {'W1': null, 'W3': null, 'W4': null, 'MP21': '[mp21]', 'MP22': null, 'W17': null},
        {'W1': '[w1]'},
        {'MP21': ' '},
        {'MP21': 7},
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
      final next = {'kind': 'readings'};
      server.reply = jsonEncode({'next': next, 'usage': [], 'state': _state});
      expect((await postOpening(server.url, beta, {})).state, _state);
      server.reply = jsonEncode({'next': next, 'usage': [], 'state': '[s]'});
      expect(await failure(postOpening(server.url, beta, {})), -1);
    });

    test('composed readings: kind and why-line; no arc', () async {
      Map<String, Object?> r(int lens, String kind, [String? why = '[why]']) => {
        'lens': lens,
        'text': '[t$lens]',
        'kind': kind,
        'why': why,
      };
      server.reply = jsonEncode({
        'readings': [r(0, 'reading'), r(1, 'decline', null), r(2, 'reading')],
        'band': band,
        'usage': [],
      });
      final read = await postReading(server.url, beta, {});
      expect(read.readings, [
        Reading(0, '[t0]', why: '[why]'),
        Reading(1, '[t1]', kind: ReadingKind.decline),
        Reading(2, '[t2]', why: '[why]'),
      ]);
      for (final bad in [
        [r(0, 'reading'), r(1, 'reading'), r(2, 'reading'), r(3, 'reading')],
        // The arc is gone from the server (head's message 73): it is no kind a reading may have.
        [r(0, 'reading'), r(6, 'arc')],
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
        (next: round(1), state: _state),
        (next: round(2), state: _shaped('fragment')),
        (next: null, state: _shaped('full')),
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
            lines: OpeningLines.fromServer(_lines),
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
      }),
    );

    Future<Night> kept(Night n) async => (await journal.night(n.id))!;

    test('the line kept, no turn takes one, state sent whole', () async {
      final n = nights[0];
      final s = session(n);
      await s.start();
      expect((await kept(n)).opening!.lines, OpeningLines(mp21: '[mp21]'));
      expect(await s.looksRight(), isTrue);
      final first = await kept(n);
      expect(first.opening!.lines, OpeningLines(mp21: '[mp21]'));
      // A round shows its questions, never a line of D's (W1, W3 and W4 retired).
      expect(first.opening!.turns.single.line, isNull);
      expect(first.opening!.state, _state);
      expect(sent[1].$2.containsKey('state'), isFalse);
      expect(await s.answer('[stood]'), isTrue);
      final second = await kept(n);
      expect(second.opening!.turns.last.line, isNull);
      expect(sent[2].$2['state'], _state);
      expect(await s.answer('[stance]'), isTrue);
      expect(sent[3].$2['state'], _shaped('fragment'));
      expect(sent.last.$1, 'reading');
      expect(sent.last.$2['state'], _shaped('full'));
      expect((await kept(n)).readings, [Reading(0, '[one]', why: '[why]')]);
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
      final n = await resting(Opening(mirror: nights[0].dreams, built: nights[0].dreams, lines: OpeningLines.fromServer(_lines)));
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
      final n = await resting(Opening(turns: [round(1)], lines: OpeningLines.fromServer(_lines), state: _state));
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
      final n = await resting(Opening(turns: [round(1).withAnswer('[stood]')], now: true));
      await session(n).start();
      expect(sent.map((r) => r.$1), ['reading']);
      expect(sent.single.$2['seed'], drawn);
      expect((await kept(n)).seed, drawn);
    });
  });

  test('a reading shown plainly: its words alone (D199)', () {
    expect(readingText(Reading(0, '[t]', why: '[why]')), '[t]');
    expect(readingText(Reading(0, '[t]')), '[t]');
    // MP·52 retires from the screens (head's message 74): a stored arc is labelled by its tradition alone.
    final arc = Reading(6, '[t]', kind: ReadingKind.arc);
    expect(readingLabel(arc, Lang.en), readingLabel(Reading(6, '[t]'), Lang.en));
    expect(readingLabel(arc, Lang.en), isNot(contains(Lines.MP_52(tradition: '').text(Lang.en).split('{').first.trim())));
  });
}
