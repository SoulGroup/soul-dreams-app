// A night's session (D213; docs/plans/one-conversation.md §2): from the
// mirror through the rounds to the readings, where each kept state resumes,
// the two further tries, and what stays when a call fails. Every word here is
// a placeholder or an invented night's (R2).
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/night_rules.dart';
import 'package:souldreams/readings/conversation.dart';
import 'package:souldreams/readings/send.dart';
import 'package:souldreams/readings/session.dart';
import 'package:souldreams/words/lines.g.dart';

import 'night_fixtures.dart';

void main() {
  late Journal journal;
  late JournalStore store;
  late Night n;
  late FakeNight server;
  late List<String> captured;
  late List<String> lines;

  setUpAll(() => initializeDateFormatting());

  setUp(() async {
    final (j, s, nights) = await journalOfNights();
    journal = j;
    store = s;
    n = nights[3];
    server = FakeNight();
    captured = [];
    lines = [];
    final sink = SafeLog.sink;
    SafeLog.sink = lines.add;
    addTearDown(() => SafeLog.sink = sink);
  });

  Session session() => Session(
    journal: journal,
    id: n.id,
    send: server.send,
    capture: (night, text) async {
      captured.add(text);
      return 1;
    },
  );

  Future<Night> kept() async => (await journal.night(n.id))!;

  Future<Session> atFirstRound() async {
    final s = session();
    await s.start();
    await s.looksRight();
    return s;
  }

  List<Object?> wants() => [for (final b in server.bodies) b['want']];

  test('the mirror is kept, then Looks right asks the first turn', () async {
    final s = session();
    await s.start();
    expect(s.stage, Stage.mirror);
    expect((await kept()).talk, Talk(mirror: n.dreams, built: n.dreams));
    await s.looksRight();
    expect(s.stage, Stage.turn);
    expect((await kept()).talk, Talk(rounds: [Round(['[q1]'])], instruction: 'abcd1234'));
    expect(server.bodies.single, {
      'lang': n.lang.name,
      'dreams': n.dreams,
      'returning': <Object>[],
      'said': <Object>[],
      'want': 'ask or read',
    });
    expect((await kept()).usage, counts);
  });

  test('three rounds at most: the fourth turn asks for the readings', () async {
    final s = await atFirstRound();
    server.answers = [const Asks(['[q2]'], instruction: ''), const Asks(['[q3]'], instruction: ''), readings];
    await s.answer('[one]');
    await s.answer('[two]');
    await s.answer('[three]');
    expect(wants(), ['ask or read', 'ask or read', 'ask or read', 'read']);
    expect(s.stage, Stage.read);
    final night = await kept();
    expect(night.readings, [Reading(0, '[first]'), Reading(3, '[second]')]);
    expect(night.talk!.rounds.map((r) => r.answer), ['[one]', '[two]', '[three]']);
    expect(night.talk!.alongside, Alongside(across: '[across]', back: ['[back]'], standsOn: [['[word]'], []], images: ['[image]']));
    expect(night.talk!.instruction, 'abcd1234');
    expect(captured, ['[one]', '[two]', '[three]']);
  });

  test('a fourth round is never kept, whatever the server says', () async {
    final s = await atFirstRound();
    server.answers = [const Asks(['[q2]'], instruction: ''), const Asks(['[q3]'], instruction: ''), const Asks(['[q4]'], instruction: '')];
    await s.answer('[one]');
    await s.answer('[two]');
    await s.answer('[three]');
    expect(s.stage, Stage.failed);
    expect((await kept()).talk!.rounds, hasLength(3));
  });

  test('an empty answer is an answer', () async {
    final s = await atFirstRound();
    server.answers = [readings];
    expect(await s.answer('  '), isTrue);
    expect(server.bodies.last['said'], [
      {'questions': ['[q1]'], 'answer': ''},
    ]);
    expect(captured, isEmpty);
  });

  test('Interpret Now, said or pressed, asks for the readings', () async {
    for (final said in [true, false]) {
      final (j, _, nights) = await journalOfNights();
      journal = j;
      n = nights[3];
      server = FakeNight();
      final s = await atFirstRound();
      server.answers = [readings];
      final words = '[one] ${Lines.W2.text(n.lang)}.';
      said ? await s.answer(words) : await s.interpretNow('[one]');
      expect(wants().last, 'read');
      expect((await kept()).talk!.rounds.single.answer, '[one]');
      expect(s.stage, Stage.read);
    }
  });

  test('Interpret Now with nothing typed answers with nothing', () async {
    final s = await atFirstRound();
    server.answers = [readings];
    await s.interpretNow();
    expect((await kept()).talk!.rounds.single.answer, '');
  });

  test('a failed turn: tried thrice, kept, asked at next start', () async {
    final s = await atFirstRound();
    server.answers = [const SendFailure(502)];
    await s.answer('[one]');
    expect(s.stage, Stage.failed);
    // The first turn, then this one made three times.
    expect(server.bodies, hasLength(4));
    expect((await kept()).talk!.rounds.single.answer, '[one]');
    expect(lines.last, 'openingFailed 1 502');
    server.answers = [const Asks(['[q2]'], instruction: '')];
    final again = session();
    await again.start();
    expect(again.stage, Stage.turn);
    expect(server.bodies.last['said'], [
      {'questions': ['[q1]'], 'answer': '[one]'},
    ]);
  });

  test('a reply, or questions where readings were wanted, is a failure', () async {
    final s = await atFirstRound();
    server.answers = [const Replies('[r]', instruction: '')];
    await s.answer('[one]');
    expect(s.stage, Stage.failed);
    server.answers = [const Asks(['[q9]'], instruction: '')];
    final again = session();
    await again.start();
    await again.interpretNow();
    expect((await kept()).talk!.rounds, hasLength(2));
  });

  test('resume: a round waiting, a night read, a night without words', () async {
    await atFirstRound();
    final waiting = session();
    await waiting.start();
    expect(waiting.stage, Stage.turn);
    server.answers = [readings];
    await waiting.answer('[one]');
    final read = session();
    await read.start();
    expect(read.stage, Stage.read);
    expect(server.bodies, hasLength(2));
    final gone = Session(journal: journal, id: '0' * 32, send: server.send);
    await gone.start();
    expect(gone.stage, Stage.gone);
  });

  test('an old night stopped mid-opening starts at its mirror', () async {
    final old = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[old]')]);
    await store.save(n.withOpening(old));
    final s = session();
    await s.start();
    expect(s.stage, Stage.mirror);
    expect((await kept()).opening, old);
  });

  test('the old mirror goes when the night is read', () async {
    await store.save(n.withOpening(Opening(mirror: n.dreams, built: n.dreams)));
    final s = await atFirstRound();
    server.answers = [readings];
    await s.answer('[one]');
    expect(s.stage, Stage.read);
    expect((await kept()).opening, isNull);
  });

  test('an empty reading is read anew, the rest kept', () async {
    final old = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[old]')]);
    await store.save(n.withOpening(old).withReadings(const <Reading>[]));
    final s = await atFirstRound();
    server.answers = [readings];
    await s.answer('[one]');
    final night = await kept();
    expect(night.hasReading, isTrue);
    expect(night.opening, old);
  });

  test('dreams changed since the mirror: asked again from them', () async {
    await session().start();
    await journal.addDream(IntoNight(n.id), '[another]', n.lang);
    final s = session();
    await s.start();
    expect(s.mirror.last, '[another]');
  });

  test('an earlier night kept image returns with its date', () async {
    final (j, s0, nights) = await journalOfNights();
    journal = j;
    final word = nights[1].dreams.first.split(RegExp(r'\s+')).firstWhere((w) => w.length > 4);
    n = nights[1].withEntries([Told(nights[1].dreams.first)]);
    final earlier = nights[0]
        .withReadings([Reading(0, '[r]')])
        .withTalk(Talk(alongside: Alongside(images: [word])));
    await s0.save(earlier);
    await s0.save(n);
    server = FakeNight();
    await atFirstRound();
    expect(server.bodies.single['returning'], [
      {'word': word, 'dates': isNotEmpty},
    ]);
    expect(wantNext(Talk(now: true)), wantRead);
  });
}
