// The edges of keepReadings and keepOpening (D91 review of the night file's
// version 4; D164 item 2): an opening already kept is not erased by the
// readings, and a mirror confirmed with nothing in it is a night left with
// nothing (P10). Invented placeholder dreams only (R2).
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';

import '../fixtures.dart';
import 'memory_journal_files.dart';
import 'zones.dart';

void main() {
  late Journal journal;
  late List<Night> nights;
  final opening = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]);
  final other = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[b]')]);
  final readings = [Reading(0, '[one]')];
  final first = [
    ModelUsage(step: 'opening', model: 'stand-in', input: 1, output: 2, cacheRead: 0, cacheWrite: 0, cost: 3)
  ];
  final second = [
    ModelUsage(step: 'readings', model: 'stand-in', input: 4, output: 5, cacheRead: 0, cacheWrite: 0, cost: 6)
  ];

  setUp(() async {
    JournalStore.newQueueForTests();
    final store = await JournalStore.open(MemoryJournalFiles());
    journal = Journal(store, zone: const FixedZone(1), random: Random(4));
    nights = nightsFromFixtures();
    for (final n in nights) {
      await store.save(n);
    }
  });

  group('keepReadings after keepOpening', () {
    test('keeps the opening and its calls when it is given none', () async {
      await journal.keepOpening(nights[0].id, opening, usage: first);
      expect(await journal.keepReadings(nights[0].id, readings), isTrue);
      final read = (await journal.night(nights[0].id))!;
      expect(read.readings, readings);
      expect(read.opening, opening);
      expect(read.usage, first);
    });

    test('a mirror opening is not carried into a read night', () async {
      await journal.keepOpening(nights[0].id, Opening(mirror: ['[a]']), usage: first);
      expect(await journal.keepReadings(nights[0].id, readings), isTrue);
      final read = (await journal.night(nights[0].id))!;
      expect(read.readings, readings);
      expect(read.opening, isNull);
      expect(read.usage, first);
    });

    test('takes the opening and the calls it is given instead', () async {
      await journal.keepOpening(nights[0].id, opening, usage: first);
      await journal.keepReadings(nights[0].id, readings, opening: other, usage: second);
      final read = (await journal.night(nights[0].id))!;
      expect(read.opening, other);
      expect(read.usage, second);
    });
  });

  // D166 (Q29): the mirror is confirmed against the dreams it was built
  // from; a told dream that arrived since is kept after the corrected ones.
  group('keepOpening, the mirror built from [was]', () {
    Future<(Journal, String)> holding(List<Dream> entries) async {
      final store = await JournalStore.open(MemoryJournalFiles());
      final n = nights[3].withEntries(entries);
      await store.save(n);
      return (Journal(store, zone: const FixedZone(1), random: Random(4)), n.id);
    }

    test('a dream that arrived since stays after the corrected ones', () async {
      final (j, id) = await holding([const Told('[a]'), const Told('[t]')]);
      expect(await j.keepOpening(id, opening, dreams: ['[a2]'], was: ['[a]']), isTrue);
      expect((await j.night(id))!.entries, [const Told('[a2]'), const Told('[t]')]);
    });

    test('and before the recordings still waiting', () async {
      final (j, id) = await holding([const Told('[a]'), const Told('[t]'), Waiting('e' * 32)]);
      await j.keepOpening(id, opening, dreams: ['[a2]'], was: ['[a]']);
      expect((await j.night(id))!.entries, [const Told('[a2]'), const Told('[t]'), Waiting('e' * 32)]);
    });

    test('words equal to a built-from dream count once each', () async {
      final (j, id) = await holding([const Told('[x]'), const Told('[x]')]);
      await j.keepOpening(id, opening, dreams: ['[y]'], was: ['[x]']);
      expect((await j.night(id))!.dreams, ['[y]', '[x]']);
    });

    test('a built-from dream the dreamer edited away is not an arrival', () async {
      final (j, id) = await holding([const Told('[a]'), const Told('[b]')]);
      await j.keepOpening(id, opening, dreams: ['[ab]'], was: ['[a]', '[b]']);
      expect((await j.night(id))!.dreams, ['[ab]']);
    });
  });

  group('keepOpening with the mirror confirmed', () {
    test('no dream left: the night is gone (P10)', () async {
      expect(await journal.keepOpening(nights[1].id, opening, dreams: []), isTrue);
      expect(await journal.night(nights[1].id), isNull);
    });

    test('a blank dream is not kept', () async {
      expect(await journal.keepOpening(nights[3].id, opening, dreams: ['[a]', ' \n', '']), isTrue);
      expect((await journal.night(nights[3].id))!.dreams, ['[a]']);
    });

    test('only blank dreams, a recording waiting: the recording stays', () async {
      final store = await JournalStore.open(MemoryJournalFiles());
      final j = Journal(store, zone: const FixedZone(1), random: Random(4));
      final n = nights[3].withEntries([Waiting('e' * 32), ...nights[3].entries]);
      await store.save(n);
      expect(await j.keepOpening(n.id, opening, dreams: ['']), isTrue);
      expect((await j.night(n.id))!.entries, [Waiting('e' * 32)]);
    });
  });
}
