// The journal's keeping of version 5 (D171; close-spec §2): the band kept
// once with the readings, the close only in a read night, what was written
// before the readings only in an unread one; each one turn of the store's
// queue, touching nothing else. Deleting a night still leaves nothing.
// Invented placeholder dreams only (R2).
import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';

import '../fixtures.dart';
import 'io_journal_files.dart';
import 'memory_journal_files.dart';
import 'zones.dart';

DateTime at(int minute) => DateTime.utc(2026, 10, 12, 9, minute);

void main() {
  late Journal journal;
  late MemoryJournalFiles files;
  late List<Night> nights;
  final readings = [Reading(0, '[one]'), Reading(2, '[two]', kind: ReadingKind.arc)];
  final band = Band(press: '[press]', series: Series(1, '[series]'));
  final opening = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]);
  final usage = [
    ModelUsage(step: 'readings', model: 'stand-in', input: 1, output: 2, cacheRead: 0, cacheWrite: 0, cost: 3),
  ];
  final asked = [
    Asked(AskKind.response, answer: '[r]'),
    Asked(AskKind.night),
    Asked(AskKind.waking, answer: '[w]'),
  ];
  final close = Close(asked: asked, met: true, writes: [Write('[c]', at(2))], last: at(2));
  final before = Before([Write('[b]', at(1))], reflections: [Reflection(null, at(1))]);

  setUp(() async {
    JournalStore.newQueueForTests();
    files = MemoryJournalFiles();
    final store = await JournalStore.open(files);
    journal = Journal(store, zone: const FixedZone(1), random: Random(4));
    nights = nightsFromFixtures();
    for (final n in nights) {
      await store.save(n);
    }
  });

  Future<Night> nightOf(int i) async => (await journal.night(nights[i].id))!;

  group('keepReadings with the band', () {
    test('the band is kept with the readings, beside the rest', () async {
      expect(await journal.keepReadings(nights[0].id, readings, opening: opening, usage: usage, band: band), isTrue);
      final n = await nightOf(0);
      expect(n.readings, readings);
      expect(n.band, band);
      expect(n.opening, opening);
      expect(n.usage, usage);
      expect(n.close, isNull);
    });

    test('a night already read keeps its first band, or none', () async {
      await journal.keepReadings(nights[0].id, readings, band: band);
      expect(await journal.keepReadings(nights[0].id, [Reading(1, '[x]')], band: Band(cap: true)), isTrue);
      expect((await nightOf(0)).band, band);
      await journal.keepReadings(nights[1].id, readings);
      await journal.keepReadings(nights[1].id, readings, band: band);
      expect((await nightOf(1)).band, isNull);
    });

    test('readings with no band keep none; a gone night keeps nothing', () async {
      await journal.keepReadings(nights[0].id, readings);
      expect((await nightOf(0)).band, isNull);
      expect(await journal.keepReadings('f' * 32, readings, band: band), isFalse);
    });

    test('what was written before is kept unchanged once read', () async {
      await journal.keepBefore(nights[0].id, before);
      await journal.keepReadings(nights[0].id, readings, band: band);
      expect((await nightOf(0)).before, before);
    });
  });

  group('keepClose', () {
    test('keeps the close in a read night, nothing else changed', () async {
      await journal.keepBefore(nights[0].id, before);
      await journal.keepReadings(nights[0].id, readings, opening: opening, usage: usage, band: band);
      final read = await nightOf(0);
      expect(await journal.keepClose(nights[0].id, close), isTrue);
      final n = await nightOf(0);
      expect(n.close, close);
      expect(n, read.withClose(close));
      final later = Close(asked: asked, met: true, writes: [Write('[c]', at(2)), Write('[d]', at(3))], last: at(3));
      expect(await journal.keepClose(nights[0].id, later), isTrue);
      expect((await nightOf(0)).close, later);
      expect((await nightOf(0)).before, before);
    });

    test('an unread night keeps no close; its file is untouched', () async {
      final was = Map.of(files.files);
      expect(await journal.keepClose(nights[0].id, close), isFalse);
      expect((await nightOf(0)).close, isNull);
      expect(files.files.keys, was.keys);
      for (final name in was.keys) {
        expect(files.files[name], same(was[name]), reason: name);
      }
    });

    test('a night gone keeps nothing, and is not made', () async {
      await journal.delete(nights[0].id);
      expect(await journal.keepClose(nights[0].id, close), isFalse);
      expect(await journal.night(nights[0].id), isNull);
      expect(await journal.keepClose('f' * 32, close), isFalse);
    });

    test('the first close kept may be any valid close', () async {
      await journal.keepReadings(nights[0].id, readings);
      final first = Close(asked: [Asked(AskKind.response)], last: at(1));
      expect(await journal.keepClose(nights[0].id, first), isTrue);
      expect((await nightOf(0)).close, first);
    });
  });

  // A close passed late must never undo what the dreamer already wrote
  // (D91 review): it is kept only when it extends the kept one.
  group('keepClose refuses a close that does not extend the kept one', () {
    final reflected = Close(
      asked: asked,
      met: true,
      writes: [Write('[c]', at(2))],
      reflections: [Reflection('[f]', at(3))],
      added: at(4),
      last: at(4),
    );

    Future<void> refused(Close kept, Close stale) async {
      await journal.keepReadings(nights[0].id, readings);
      expect(await journal.keepClose(nights[0].id, kept), isTrue);
      final was = Map.of(files.files);
      expect(await journal.keepClose(nights[0].id, stale), isFalse);
      expect((await nightOf(0)).close, kept);
      for (final name in was.keys) {
        expect(files.files[name], same(was[name]), reason: name);
      }
    }

    test('a close that drops a write is refused', () async {
      await refused(reflected, Close(asked: asked, met: true, reflections: reflected.reflections, added: at(4), last: at(5)));
    });

    test('a close that changes a write is refused', () async {
      await refused(reflected,
          Close(asked: asked, met: true, writes: [Write('[x]', at(2))], reflections: reflected.reflections, added: at(4), last: at(5)));
    });

    test('a close that drops a reflection is refused', () async {
      await refused(reflected, Close(asked: asked, met: true, writes: reflected.writes, added: at(4), last: at(5)));
    });

    test('a close that changes a reflection is refused', () async {
      await refused(reflected,
          Close(asked: asked, met: true, writes: reflected.writes, reflections: [Reflection(null, at(3))], added: at(4), last: at(5)));
    });

    test('a close that drops an invitation is refused', () async {
      final two = Close(asked: asked.sublist(0, 2), last: at(1));
      await refused(Close(asked: asked, last: at(1)), two);
    });

    test('a close that changes an answered invitation is refused', () async {
      final kept = Close(asked: [Asked(AskKind.response, answer: '[r]'), Asked(AskKind.night)], last: at(1));
      await refused(kept, Close(asked: [Asked(AskKind.response, answer: '[x]'), Asked(AskKind.night)], last: at(2)));
    });

    test('a close that clears or moves added is refused', () async {
      await refused(reflected,
          Close(asked: asked, met: true, writes: reflected.writes, reflections: reflected.reflections, last: at(5)));
      final moved = Close(
          asked: asked, met: true, writes: reflected.writes, reflections: reflected.reflections, added: at(5), last: at(5));
      expect(await journal.keepClose(nights[0].id, moved), isFalse);
      expect((await nightOf(0)).close, reflected);
    });

    test('a close that turns met back to false is refused', () async {
      await refused(Close(asked: asked, met: true, last: at(1)), Close(asked: asked, last: at(2)));
    });

    test('a close whose last moves back is refused', () async {
      await refused(Close(asked: asked, last: at(3)), Close(asked: asked, last: at(2)));
    });

    test('a close that extends the kept one is kept', () async {
      await journal.keepReadings(nights[0].id, readings);
      final steps = [
        Close(asked: [Asked(AskKind.response)], last: at(1)),
        Close(asked: [Asked(AskKind.response, answer: '[r]'), Asked(AskKind.night)], last: at(1)),
        Close(asked: asked, last: at(2)),
        Close(asked: asked, met: true, last: at(2)),
        Close(asked: asked, met: true, writes: [Write('[c]', at(2))], last: at(2)),
        Close(asked: asked, met: true, writes: [Write('[c]', at(2))], reflections: [Reflection('[f]', at(3))], last: at(3)),
        reflected,
        Close(asked: asked, met: true, writes: [...reflected.writes, Write('[d]', at(6))],
            reflections: reflected.reflections, added: at(4), last: at(6)),
      ];
      for (final c in steps) {
        expect(await journal.keepClose(nights[0].id, c), isTrue);
        expect((await nightOf(0)).close, c);
      }
    });

    test('only a waiting last invitation may gain its answer', () async {
      final waiting = Close(asked: [Asked(AskKind.response), Asked(AskKind.night)], last: at(1));
      final lined = Close(asked: [Asked(AskKind.response), Asked(AskKind.night, line: '[l]', answer: '[n]')], last: at(2));
      await refused(waiting, lined);
      final firstAnswered = Close(asked: [Asked(AskKind.response, answer: '[r]'), Asked(AskKind.night)], last: at(2));
      expect(await journal.keepClose(nights[0].id, firstAnswered), isFalse);
      final metWaking = Close(asked: asked.sublist(0, 2) + [Asked(AskKind.waking)], met: true, last: at(1));
      await journal.keepReadings(nights[1].id, readings);
      expect(await journal.keepClose(nights[1].id, metWaking), isTrue);
      final late = Close(asked: asked, met: true, last: at(2));
      expect(await journal.keepClose(nights[1].id, late), isFalse);
      expect((await journal.night(nights[1].id))!.close, metWaking);
      await journal.keepReadings(nights[2].id, readings);
      expect(await journal.keepClose(nights[2].id, Close(asked: asked, last: at(1))), isTrue);
      final changed = [...asked.sublist(0, 2), Asked(AskKind.waking, answer: '[x]')];
      expect(await journal.keepClose(nights[2].id, Close(asked: changed, last: at(2))), isFalse);
      expect((await journal.night(nights[2].id))!.close, Close(asked: asked, last: at(1)));
    });

    test('a mark off its reading is refused, nothing kept', () async {
      await journal.keepReadings(nights[0].id, readings);
      final marked = Close(marks: [Mark(0, 0, 99)], last: at(1));
      await expectLater(journal.keepClose(nights[0].id, marked), throwsArgumentError);
      expect((await nightOf(0)).close, isNull);
    });
  });

  group('keepBefore', () {
    test('kept in an unread night; null only where none is kept', () async {
      expect(await journal.keepBefore(nights[0].id, null), isTrue);
      expect(await nightOf(0), nights[0]);
      expect(await journal.keepBefore(nights[0].id, before), isTrue);
      expect((await nightOf(0)).before, before);
      expect((await nightOf(0)).dreams, nights[0].dreams);
      final more = Before([Write('[b]', at(1)), Write('[b2]', at(2))], reflections: before.reflections);
      expect(await journal.keepBefore(nights[0].id, more), isTrue);
      expect((await nightOf(0)).before, more);
      expect(await journal.keepBefore(nights[0].id, null), isFalse);
      expect((await nightOf(0)).before, more);
    });

    test('a stale before never drops or changes a kept write', () async {
      expect(await journal.keepBefore(nights[0].id, before), isTrue);
      final stale = Before([Write('[b2]', at(2))]);
      expect(await journal.keepBefore(nights[0].id, stale), isFalse);
      final changed = Before([Write('[x]', at(1)), Write('[b2]', at(2))], reflections: before.reflections);
      expect(await journal.keepBefore(nights[0].id, changed), isFalse);
      expect((await nightOf(0)).before, before);
    });

    test('a before that drops or changes a reflection is refused', () async {
      expect(await journal.keepBefore(nights[0].id, before), isTrue);
      final writes = [Write('[b]', at(1)), Write('[b2]', at(2))];
      expect(await journal.keepBefore(nights[0].id, Before(writes)), isFalse);
      final other = Before(writes, reflections: [Reflection('[x]', at(1))]);
      expect(await journal.keepBefore(nights[0].id, other), isFalse);
      expect((await nightOf(0)).before, before);
      final more = Before(writes, reflections: [...before.reflections, Reflection('[f]', at(2))]);
      expect(await journal.keepBefore(nights[0].id, more), isTrue);
    });

    test('a read night keeps the before it was read with', () async {
      await journal.keepBefore(nights[0].id, before);
      await journal.keepReadings(nights[0].id, readings);
      final other = Before([Write('[o]', at(5))]);
      expect(await journal.keepBefore(nights[0].id, other), isFalse);
      expect(await journal.keepBefore(nights[0].id, null), isFalse);
      expect((await nightOf(0)).before, before);
      await journal.keepReadings(nights[1].id, readings);
      expect(await journal.keepBefore(nights[1].id, other), isFalse);
      expect((await nightOf(1)).before, isNull);
    });

    test('a night gone keeps nothing', () async {
      expect(await journal.keepBefore('f' * 32, before), isFalse);
      expect(await journal.night('f' * 32), isNull);
    });
  });

  // docs/workflow.md (d): the close and before live in the night's file,
  // so deleting the night leaves none of their words anywhere.
  test('deleting a night leaves nothing of its close or before', () async {
    final dir = Directory.systemTemp.createTempSync('journal-');
    addTearDown(() => dir.deleteSync(recursive: true));
    final io = IoJournalFiles(Directory('${dir.path}/Journal'));
    final store = await JournalStore.open(io);
    final j = Journal(store, zone: const FixedZone(1), random: Random(4));
    for (final n in nights) {
      await store.save(n);
    }
    final id = nights[1].id;
    final words = ['[r]', '[w]', '[c]', '[b]', '[press]', '[series]'];
    await j.keepBefore(id, before);
    await j.keepReadings(id, readings, band: band);
    await j.keepClose(id, close);
    final file = io.everything()[JournalStore.fileOf(id)]!;
    for (final w in words) {
      expect(utf8.decode(file).contains(jsonEncode(w)), isTrue, reason: w);
    }
    await j.delete(id);
    final left = io.everything();
    expect(left.length, nights.length - 1);
    for (final bytes in left.values) {
      for (final w in [...words, id]) {
        expect(utf8.decode(bytes, allowMalformed: true).contains(w), isFalse, reason: w);
      }
    }
    expect(await j.night(id), isNull);
  });
}
