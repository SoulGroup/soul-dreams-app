// Version 7: the conversation is kept whole and read back, broken ones are
// refused, and a journal of frozen version 6 nights loses nothing when its
// nights are saved and one with no reading is read again.
import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/night_rules.dart';

import 'memory_journal_files.dart';
import 'v6_files.dart';
import 'zones.dart';
import '../readings/night_fixtures.dart';

void main() {
  final at = DateTime.utc(2026, 12, 25, 7);
  final scenery = Scenery(landscape: '[l]', light: '[i]', weather: '[w]', colour: ['[c1]', '[c2]'], mood: '[m]');
  final full = Talk(
    rounds: [Round(['[q1]', '[q2]'], '[a]'), Round(['[q3]'], '')],
    now: true,
    alongside: Alongside(across: '[x]', back: ['[b]'], standsOn: [['[s]'], []], images: ['[img]'], scenery: scenery),
    after: [After('[w]', at), After('[r]', at, reply: true)],
    instruction: '0123abcd',
  );
  final readings = [Reading(0, '[one]'), Reading(1, '[two]'), Reading(2, '[three]')];

  Night night(String name) => decodeNight(v6Bytes(v6Files()[name]!))!;

  test('kept with its dreams: blanks dropped, a later arrival stays', () async {
    final (journal, _, nights) = await journalOfNights();
    final n = nights[3];
    final was = n.dreams;
    await journal.addDream(IntoNight(n.id), '[arrived]', n.lang);
    expect(await journal.keepTalk(n.id, Talk(), dreams: ['[a]', '  '], was: was), isTrue);
    expect((await journal.night(n.id))!.dreams, ['[a]', '[arrived]']);
  });

  test('a read night keeps its conversation from a late turn', () async {
    final (journal, store, nights) = await journalOfNights();
    final read = nights[3].withReadings(readings).withTalk(full);
    await store.save(read);
    await journal.keepTalk(read.id, Talk());
    expect((await journal.night(read.id))!.talk, full);
  });

  test('a conversation is kept and read back whole', () {
    final kept = night('unread').withTalk(full, readings: readings);
    final back = decodeNight(encodeNight(kept))!;
    expect(back.talk, full);
    expect(back, kept);
    expect(back.talk!.waiting, isFalse);
    expect(back.talk!.unanswered, isFalse);
  });

  test('every other change keeps the conversation', () {
    final kept = night('read').withTalk(full);
    for (final changed in [
      kept.withSeed(3),
      kept.withDreams(['x']),
      kept.withReadings(readings),
      kept.withClose(null),
      kept.withBefore(null),
      kept.withOpening(null, usage: kept.usage),
    ]) {
      expect(changed.talk, full);
    }
  });

  test('at the mirror, and waiting for an answer', () {
    final mirror = night('unread').withTalk(Talk(mirror: ['[a]'], built: ['[b]']));
    expect(decodeNight(encodeNight(mirror)), mirror);
    final asked = night('unread').withTalk(Talk(rounds: [Round(['[q]'])]));
    expect(decodeNight(encodeNight(asked))!.talk!.waiting, isTrue);
  });

  test('a broken conversation is refused, the file left alone', () {
    final saved = jsonDecode(utf8.decode(encodeNight(night('read').withTalk(full)))) as Map<String, Object?>;
    Night? with_(String key, Object? value) =>
        decodeNight(utf8.encode(jsonEncode({...saved, 'talk': {...saved['talk'] as Map<String, Object?>, key: value}})));
    expect(with_('now', true), isNotNull);
    expect(with_('now', 1), isNull);
    expect(with_('mirror', ['[a]']), isNull);
    expect(with_('rounds', [{'questions': <String>[], 'answer': null}]), isNull);
    expect(with_('rounds', [{'questions': ['[q]'], 'answer': null}, {'questions': ['[r]'], 'answer': null}]), isNull);
    expect(with_('after', [{'write': ' ', 'at': at.toIso8601String()}]), isNull);
    expect(with_('instruction', 'abc'), isNull);
    expect(with_('extra', 1), isNull);
  });

  test('nothing after readings is held by a night with none', () {
    expect(() => night('unread').withTalk(full), throwsArgumentError);
  });

  test('read means holding a reading, not only declines or none', () {
    expect(night('read').hasReading, isTrue);
    for (final name in ['unread', 'readEmpty', 'readDeclines']) {
      expect(night(name).hasReading, isFalse, reason: name);
    }
  });

  test('one journal of version 6 nights keeps everything', () async {
    JournalStore.newQueueForTests();
    final files = MemoryJournalFiles();
    await files.open();
    final frozen = v6Files();
    for (final f in frozen.values) {
      await files.write(JournalStore.fileOf(f['id']! as String), v6Bytes(f));
    }
    Held total(Iterable<Held> all) => all.fold(
          (dreams: 0, answers: 0, readings: 0, writes: 0, reflections: 0),
          (a, b) => (
            dreams: a.dreams + b.dreams,
            answers: a.answers + b.answers,
            readings: a.readings + b.readings,
            writes: a.writes + b.writes,
            reflections: a.reflections + b.reflections,
          ),
        );
    Future<Held> held(JournalStore store) async => total([
          for (final n in await store.nights()) heldIn(jsonDecode(utf8.decode(encodeNight(n))) as Map<String, Object?>),
        ]);
    final store = await JournalStore.open(files);
    final before = total(frozen.values.map(heldIn));
    expect(await store.nights(), hasLength(frozen.length));
    expect(await held(store), before);
    for (final n in await store.nights()) {
      await store.save(n);
    }
    expect(await store.nights(), hasLength(frozen.length));
    expect(await held(store), before);
    // The empty night, and the one with only declines, are read again.
    for (final name in ['readEmpty', 'readDeclines']) {
      final id = frozen[name]!['id']! as String;
      expect(await Journal(store, zone: const FixedZone(1)).keepRead(id, readings, full), isTrue);
    }
    expect(await store.nights(), hasLength(frozen.length));
    final after = await held(store);
    expect(after, (
      dreams: before.dreams,
      answers: before.answers,
      readings: before.readings + 6,
      writes: before.writes,
      reflections: before.reflections,
    ));
    final declines = (await store.nights()).singleWhere((n) => n.id == frozen['readDeclines']!['id']);
    expect(declines.close!.writes, hasLength(1));
    expect(declines.hasReading, isTrue);
  });
}
