// What is written after the readings (D213): kept before it is replied to,
// the reply after it, the two further tries, what a failed reply leaves, and
// Add to Journal. Every word here is a placeholder (R2).
import 'dart:async';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/after.dart';
import 'package:souldreams/readings/send.dart';

import 'night_fixtures.dart';

void main() {
  late Journal journal;
  late Night n;
  late FakeNight server;
  late List<String> captured;
  late List<String> lines;

  setUp(() async {
    final (j, store, nights) = await journalOfNights();
    journal = j;
    n = nights[3].withReadings([Reading(0, '[reading]')]);
    await store.save(n);
    server = FakeNight()..answers = [const Replies('[reply]', instruction: 'abcd1234')];
    captured = [];
    lines = [];
    final sink = SafeLog.sink;
    SafeLog.sink = lines.add;
    addTearDown(() => SafeLog.sink = sink);
  });

  Future<AfterSession> open() async {
    final s = AfterSession(
      journal: journal,
      id: n.id,
      send: server.send,
      capture: (night, text) async {
        captured.add(text);
        return 1;
      },
    );
    await s.start();
    return s;
  }

  Future<Night> kept() async => (await journal.night(n.id))!;
  List<(String, bool)> after(Night night) => [for (final a in night.talk!.after) (a.text, a.reply)];

  test('a write is kept and replied to, the reply kept', () async {
    final s = await open();
    var taken = false;
    expect(await s.write('[write]', kept: () => taken = true), isTrue);
    expect(taken, isTrue);
    expect(after(await kept()), [('[write]', false), ('[reply]', true)]);
    expect((await kept()).talk!.instruction, 'abcd1234');
    expect(server.bodies.single['want'], 'reply');
    expect((server.bodies.single['said']! as List).last, {'write': '[write]'});
    expect(captured, ['[write]']);
    expect(s.failed, isFalse);
    expect(s.waiting, isFalse);
  });

  test('a failed reply: two more tries; the write stays', () async {
    server.answers = [const SendFailure(502)];
    final s = await open();
    expect(await s.write('[write]'), isTrue);
    expect(server.bodies, hasLength(tries));
    expect(s.failed, isTrue);
    expect(after(await kept()), [('[write]', false)]);
    expect(lines, ['closeFailed 1 502']);
    server.answers = [const Replies('[reply]', instruction: '')];
    // The field sent empty asks for it again.
    expect(await s.write(''), isFalse);
    expect(after(await kept()), [('[write]', false), ('[reply]', true)]);
    expect(s.failed, isFalse);
  });

  test('opening the night asks for a reply still owed, once', () async {
    server.answers = [const SendFailure(422)];
    await (await open()).write('[write]');
    server.answers = [const Replies('[reply]', instruction: '')];
    server.bodies.clear();
    await open();
    expect(server.bodies, hasLength(1));
    expect(after(await kept()), [('[write]', false), ('[reply]', true)]);
    server.bodies.clear();
    await open();
    expect(server.bodies, isEmpty);
  });

  test('an answer that is not a reply is a failure', () async {
    server.answers = [const Asks(['[q]'], instruction: '')];
    final s = await open();
    await s.write('[write]');
    expect(s.failed, isTrue);
  });

  test('a blank write, or an unread night, keeps nothing', () async {
    final s = await open();
    expect(await s.write('  '), isFalse);
    expect(server.bodies, isEmpty);
    expect((await kept()).talk, isNull);
  });

  test('Add to Journal: once, the writing goes on', () async {
    final s = await open();
    expect(s.canAdd, isTrue);
    expect(await s.addToJournal(), isTrue);
    expect((await kept()).close!.added, DateTime.utc(2026, 12, 1, 8));
    expect(s.canAdd, isFalse);
    expect(await s.addToJournal(), isFalse);
    expect(await s.write('[write]'), isTrue);
  });

  test('after the page is gone, a reply that comes is dropped', () async {
    final gate = Completer<NightAnswer>();
    final s = AfterSession(
      journal: journal,
      id: n.id,
      send: NightSend(mirror: (_) async => throw const SendFailure(0), night: (_) => gate.future),
    );
    await s.start();
    final written = s.write('[write]');
    await Future<void>.delayed(const Duration(milliseconds: 10));
    s.dispose();
    gate.complete(const Replies('[reply]', instruction: ''));
    await written;
    expect(after(await kept()), [('[write]', false)]);
  });

  test('a kept conversation that drops a write is refused', () async {
    final s = await open();
    await s.write('[write]');
    expect(await journal.keepAfter(n.id, Talk()), isFalse);
    expect(after(await kept()), hasLength(2));
  });
}
