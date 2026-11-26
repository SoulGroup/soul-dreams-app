// D170 item 2: a defect seen on the phone: Start Interpretation showed
// "Preparing questions..." and the night then appeared read, with no mirror
// or opening. What the session does when our server answers /mirror, /opening
// or /reading with a failure (a route it has not got yet answers 404, a stale
// deploy): the failure sentence's stage and the night kept unread, never
// read. Real HTTP against the test server; invented nights only (R2).
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/readings.dart';

import '../fixtures.dart';
import '../journal/memory_journal_files.dart';
import '../journal/zones.dart';
import 'readings_test.dart' show FakeServer;

void main() {
  final beta = 'Ab0' * 16;
  late FakeServer server;
  late Journal journal;
  late Night night;

  setUp(() async {
    JournalStore.newQueueForTests();
    server = await FakeServer.start();
    final store = await JournalStore.open(MemoryJournalFiles());
    journal = Journal(store, zone: const FixedZone(1), random: Random(4));
    night = nightsFromFixtures()[0];
    await store.save(night);
  });
  tearDown(() => server.stop());

  Session session() => Session(
    journal: journal,
    id: night.id,
    send: liveOpening(betaKey: beta, server: server.url.toString()),
    reader: Reader(liveReading(betaKey: beta, server: server.url.toString()), () async => null),
  );

  Future<Night> kept() async => (await journal.night(night.id))!;

  for (final status in [404, 500, 403, 502]) {
    test('/mirror answers $status: failed, the night unread, one request', () async {
      server.status = status;
      final s = session();
      await s.start();
      expect(s.stage, Stage.failed);
      expect((await kept()).readings, isNull);
      expect((await kept()).opening, isNull);
      expect(server.requests.map((r) => r.path), ['/mirror']);
    });
  }

  test('/mirror answers the readings: refused, the night unread', () async {
    // What a server that answers every path with a reading would give.
    final s = session();
    await s.start();
    expect(s.stage, Stage.failed);
    expect((await kept()).readings, isNull);
    expect(server.requests.map((r) => r.path), ['/mirror']);
  });

  test('/opening answers 404: failed, the night unread', () async {
    final mirror = '{"dreams": ${_dreams(night)}, "usage": []}';
    server.reply = mirror;
    final s = session();
    await s.start();
    expect(s.stage, Stage.mirror);
    server.status = 404;
    await s.looksRight();
    expect(s.stage, Stage.failed);
    expect((await kept()).readings, isNull);
    expect((await kept()).opening, isNull);
  });

  test('/reading answers 404: failed, the night unread', () async {
    server.reply = '{"dreams": ${_dreams(night)}, "usage": []}';
    final s = session();
    await s.start();
    server.reply = '{"next": {"kind": "readings", "line": null, "image": null}, "usage": []}';
    await s.looksRight();
    server.status = 404;
    expect(s.stage, isNot(Stage.read));
    expect(s.stage, Stage.failed);
    expect((await kept()).readings, isNull);
  });
}

String _dreams(Night n) => '[${[for (final d in n.dreams) '"${d.replaceAll('"', '\\"')}"'].join(',')}]';
