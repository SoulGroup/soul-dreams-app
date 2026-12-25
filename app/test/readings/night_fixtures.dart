// A journal of invented nights in memory, and a server that answers at once,
// for the session's and the close's tests (R2).
import 'dart:math';

import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/send.dart';

import '../fixtures.dart';
import '../journal/memory_journal_files.dart';
import '../journal/zones.dart';

const usage = {'step': 'night', 'model': 'stand-in', 'input': 1, 'output': 2, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 3};

/// One of each model call's counts.
final counts = [ModelUsage.fromJson(usage)!];

/// A journal holding the invented nights.
Future<(Journal, JournalStore, List<Night>)> journalOfNights() async {
  JournalStore.newQueueForTests();
  final store = await JournalStore.open(MemoryJournalFiles());
  final journal = Journal(store, zone: const FixedZone(1), random: Random(4), now: () => DateTime.utc(2026, 12, 1, 8));
  final nights = nightsFromFixtures();
  for (final n in nights) {
    await store.save(n);
  }
  return (journal, store, nights);
}

const readings = Reads(
  [(lens: 0, text: '[first]', standsOn: ['[word]']), (lens: 3, text: '[second]', standsOn: <String>[])],
  across: '[across]',
  back: ['[back]'],
  images: ['[image]'],
  instruction: 'abcd1234',
);

/// Our server, at once: every body it was sent, and answers taken in turn
/// (an answer or a failure to throw); the last one stays.
final class FakeNight {
  final bodies = <Map<String, Object?>>[];
  List<Object> answers = [const Asks(['[q1]'], instruction: 'abcd1234')];
  List<String> mirrored = const [];

  NightSend get send => NightSend(
    mirror: (body) async => (dreams: mirrored.isEmpty ? (body['dreams']! as List<String>) : mirrored, usage: counts),
    night: (body) async {
      bodies.add(body);
      final answer = answers.length > 1 ? answers.removeAt(0) : answers.single;
      if (answer is NightAnswer) return answer;
      throw answer;
    },
  );
}
