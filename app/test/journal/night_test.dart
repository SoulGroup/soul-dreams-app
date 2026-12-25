// A night and its file format: version 7 written, versions 1 to 6 still
// read (D49 b; D92, D93 Q2; D155 item 2; D164 item 2; D171; the
// orchestration, D182, D183; docs/workflow.md (c)).
import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/night.dart';

import '../fixtures.dart';

Map<String, Object?> fields(Night n) =>
    jsonDecode(utf8.decode(encodeNight(n))) as Map<String, Object?>;

Uint8List bytesOf(Map<String, Object?> json) => utf8.encode(jsonEncode(json));

/// The night as a file of [version] held it: no why-line, opening lines or
/// state before version 6; no band, close or before (version 5), readings
/// with no kind; no opening before version 4, no readings or usage before
/// version 3.
Map<String, Object?> asVersion(Night n, int version) {
  final json = {...fields(n), 'version': version}..remove('talk');
  if (version < 6) {
    json.remove('seed');
    if (json['readings'] case final List<Object?> r) {
      json['readings'] = [for (final x in r) {...x! as Map<String, Object?>}..remove('why')];
    }
    if (json['opening'] case final Map<String, Object?> o) json['opening'] = {...o}..remove('lines')..remove('state');
  }
  if (version == 5) return json;
  json..remove('band')..remove('close')..remove('before');
  if (json['readings'] case final List<Object?> r) {
    json['readings'] = [for (final x in r) {...x! as Map<String, Object?>}..remove('kind')];
  }
  if (version < 4) json.remove('opening');
  if (version < 3) json..remove('readings')..remove('usage');
  return json;
}

/// The night as a version-1 file held it: the same fields, version 1, the
/// dreams as words only, no readings or usage.
Uint8List versionOne(Night n) => bytesOf(asVersion(n, 1));

/// The night as a version-2 file held it: version 2, no readings or usage.
Uint8List versionTwo(Night n) => bytesOf(asVersion(n, 2));

/// The night as a version-3 file held it: version 3, no opening.
Uint8List versionThree(Night n) => bytesOf(asVersion(n, 3));

/// The night as a version-4 file held it: version 4, nothing of the close.
Uint8List versionFour(Night n) => bytesOf(asVersion(n, 4));

/// The night as a version-5 file held it: version 5, no why-line, no opening lines or state.
Uint8List versionFive(Night n) => bytesOf(asVersion(n, 5));

/// The keys versions 5 and 6 add, null on a night read from an older file.
const closeKeys = {'band', 'close', 'before', 'seed', 'talk'};

/// [saved]'s readings are [old]'s, each now of the kind `reading`, with no why-line.
void sameReadings(Object? saved, Object? old) => expect(saved,
    old == null ? isNull : [for (final r in old as List<Object?>) {...r! as Map<String, Object?>, 'kind': 'reading', 'why': null}]);

/// [saved]'s opening is [old]'s, with no lines and no state.
void sameOpening(Object? saved, Object? old) =>
    expect(saved, old == null ? isNull : {...old as Map<String, Object?>, 'lines': null, 'state': null});

/// An opening made up for the tests: placeholders, never a dreamer's words.
Opening opening({bool answered = true}) => Opening(turns: [
  Turn(TurnKind.stoodOut, answer: '[stood out]'),
  Turn(TurnKind.question, line: '[question]', answer: '[answer]'),
  Turn(TurnKind.bridge, image: '[image]', answer: answered ? '[bridge]' : null),
]);

/// One model call's counts, made up for the tests.
ModelUsage call([int input = 1200]) => ModelUsage(
  step: 'readings',
  model: 'stand-in',
  input: input,
  output: 300,
  cacheRead: 1000,
  cacheWrite: 0,
  cost: 9100,
);

/// Readings made up for the tests: no tradition's words, placeholders.
final readings = [Reading(0, '[one]'), Reading(4, '[two]'), Reading(1, '[three]')];

/// Two waiting recordings' ids, made up for the tests.
final audioA = 'a' * 32;
final audioB = '0123456789abcdef' * 2;

void main() {
  test('every invented night survives encoding and decoding', () {
    for (final n in nightsFromFixtures()) {
      expect(decodeNight(encodeNight(n)), n);
    }
  });

  test('the file holds exactly the version-7 fields', () {
    final n = nightsFromFixtures().first;
    final json = fields(n);
    expect(json.keys.toSet(), {
      'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams', 'readings', 'usage', 'opening',
      'band', 'close', 'before', 'seed', 'talk',
    });
    expect(json['version'], 7);
    expect(json['readings'], isNull);
    expect(json['opening'], isNull);
    expect(json['usage'], isNull);
    expect(json['band'], isNull);
    expect(json['close'], isNull);
    expect(json['before'], isNull);
    expect(json['seed'], isNull);
    expect(json['id'], n.id);
    expect(json['firstRecorded'], '2026-10-12T06:40:00.000Z');
    expect(json['date'], '2026-10-12');
    expect(json['closes'], '2026-10-12T20:40:00.000Z');
    expect(json['lang'], 'en');
    expect(json['dreams'], n.dreams);
  });

  // docs/workflow.md (c): the old format loads, and the new one loses
  // nothing; every night, dream and field counted before and after.
  test('every version-1 night reads whole and saves as version 7', () {
    final nights = nightsFromFixtures();
    var dreams = 0;
    for (final n in nights) {
      final old = jsonDecode(utf8.decode(versionOne(n))) as Map<String, Object?>;
      final read = decodeNight(versionOne(n));
      expect(read, n);
      expect(read!.readings, isNull);
      final saved = fields(read);
      expect(saved['version'], 7);
      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage', 'opening', ...closeKeys});
      expect(saved['readings'], isNull);
      expect(saved['usage'], isNull);
      expect(saved['opening'], isNull);
      for (final key in closeKeys) {
        expect(saved[key], isNull);
      }
      for (final key in old.keys.where((k) => k != 'version')) {
        expect(saved[key], old[key], reason: '${n.id} $key');
      }
      expect(read.entries, [for (final d in old['dreams'] as List<Object?>) Told(d as String)]);
      expect(decodeNight(encodeNight(read)), n);
      dreams += read.dreams.length;
    }
    expect(nights.length, inventedNights().length);
    expect(dreams, inventedNights().fold<int>(0, (sum, n) => sum + n.dreams.length));
  });

  // docs/workflow.md (c), D155 item 2: every version-2 night, waiting
  // recordings among its dreams, reads whole and unread, and saves as
  // version 4 losing nothing; every night, dream and field counted.
  test('every version-2 night reads whole, unread, and saves as version 7', () {
    final nights = [
      for (final (i, n) in nightsFromFixtures().indexed)
        i.isEven ? n : n.withEntries([...n.entries, Waiting(audioA, 2 * i)]),
    ];
    var told = 0;
    var waiting = 0;
    for (final n in nights) {
      final old = jsonDecode(utf8.decode(versionTwo(n))) as Map<String, Object?>;
      expect(old['version'], 2);
      final read = decodeNight(versionTwo(n));
      expect(read, n);
      expect(read!.readings, isNull);
      final saved = fields(read);
      expect(saved['version'], 7);
      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage', 'opening', ...closeKeys});
      expect(saved['opening'], isNull);
      for (final key in closeKeys) {
        expect(saved[key], isNull);
      }
      for (final key in old.keys.where((k) => k != 'version')) {
        expect(saved[key], old[key], reason: '${n.id} $key');
      }
      expect(decodeNight(encodeNight(read)), n);
      told += read.dreams.length;
      waiting += read.entries.whereType<Waiting>().length;
    }
    expect(nights.length, inventedNights().length);
    expect(told, inventedNights().fold<int>(0, (sum, n) => sum + n.dreams.length));
    expect(waiting, nights.length ~/ 2);
  });

  // docs/workflow.md (c), D164 item 2: every version-3 night, read or not,
  // with its calls or not, reads whole and saves as version 4 with no
  // opening, losing nothing; every night, dream, reading and call counted.
  test('every version-3 night reads whole and saves as version 7', () {
    final nights = [
      for (final (i, n) in nightsFromFixtures().indexed)
        switch (i % 3) {
          0 => n,
          1 => n.withReadings(readings),
          _ => n.withEntries([...n.entries, Waiting(audioA)]).withReadings(readings.take(1).toList(), usage: [call(i)]),
        },
    ];
    var (dreams, kept, calls) = (0, 0, 0);
    for (final n in nights) {
      final old = jsonDecode(utf8.decode(versionThree(n))) as Map<String, Object?>;
      expect(old['version'], 3);
      final back = decodeNight(versionThree(n));
      expect(back, n);
      expect(back!.opening, isNull);
      expect(back.readings?.map((r) => r.kind).toSet() ?? {ReadingKind.reading}, {ReadingKind.reading});
      final saved = fields(back);
      expect(saved['version'], 7);
      expect(saved.keys.toSet(), {...old.keys, 'opening', ...closeKeys});
      expect(saved['opening'], isNull);
      for (final key in closeKeys) {
        expect(saved[key], isNull);
      }
      for (final key in old.keys.where((k) => k != 'version' && k != 'readings')) {
        expect(saved[key], old[key], reason: '${n.id} $key');
      }
      sameReadings(saved['readings'], old['readings']);
      expect(decodeNight(encodeNight(back)), n);
      dreams += back.entries.length;
      kept += back.readings?.length ?? 0;
      calls += back.usage?.length ?? 0;
    }
    expect(nights.length, inventedNights().length);
    expect(dreams, inventedNights().fold<int>(0, (sum, n) => sum + n.dreams.length) + 2);
    expect(kept, 8);
    expect(calls, 2);
  });

  // docs/workflow.md (c), D171: every version-4 night, read with its
  // readings, calls and opening, waiting on a recording, opened at its
  // mirror or not opened, reads whole and saves as version 6 with nothing
  // of the close; every night, dream, reading, call and turn counted.
  test('every version-4 night reads whole and saves as version 7', () {
    final mirror = Opening(mirror: ['[m]'], built: ['[a]']);
    final nights = [
      for (final (i, n) in nightsFromFixtures().indexed)
        switch (i) {
          0 => n.withOpening(opening(), usage: [call()]).withReadings(readings, usage: [call(), call(7)]),
          1 => n.withEntries([...n.entries, Waiting(audioA, 64)]),
          2 => n.withOpening(mirror, usage: [call(3)]),
          3 => n.withEntries([Waiting(audioB), ...n.entries]).withOpening(opening(answered: false)),
          _ => n,
        },
    ];
    var (dreams, waiting, kept, calls, turns) = (0, 0, 0, 0, 0);
    for (final n in nights) {
      final old = jsonDecode(utf8.decode(versionFour(n))) as Map<String, Object?>;
      expect(old['version'], 4);
      expect(old.keys.toSet().intersection(closeKeys), isEmpty);
      final back = decodeNight(versionFour(n));
      expect(back, n);
      expect(back!.band, isNull);
      expect(back.close, isNull);
      expect(back.before, isNull);
      final saved = fields(back);
      expect(saved['version'], 7);
      expect(saved.keys.toSet(), {...old.keys, ...closeKeys});
      for (final key in closeKeys) {
        expect(saved[key], isNull);
      }
      for (final key in old.keys.where((k) => k != 'version' && k != 'readings' && k != 'opening')) {
        expect(saved[key], old[key], reason: '${n.id} $key');
      }
      sameReadings(saved['readings'], old['readings']);
      sameOpening(saved['opening'], old['opening']);
      expect(decodeNight(encodeNight(back)), n);
      dreams += back.dreams.length;
      waiting += back.entries.whereType<Waiting>().length;
      kept += back.readings?.length ?? 0;
      calls += back.usage?.length ?? 0;
      turns += back.opening?.turns.length ?? 0;
    }
    expect(nights.length, inventedNights().length);
    expect(dreams, inventedNights().fold<int>(0, (sum, n) => sum + n.dreams.length));
    expect((waiting, kept, calls, turns), (2, 3, 3, 6));
    final read = decodeNight(versionFour(nights[0]))!;
    expect(read.readings, readings);
    expect(read.opening, opening());
    expect(read.usage, [call(), call(7)]);
    expect(decodeNight(versionFour(nights[2]))!.opening, mirror);
  });

  // docs/workflow.md (c), D182, D183: every version-5 night (read with its
  // readings of each kind, its band and close; opened at its mirror; in
  // progress; unread) reads whole and saves as version 6 with no why-line,
  // no lines and no state; every night, dream, reading, call, turn and
  // invitation counted before and after.
  test('every version-5 night reads whole and saves as version 7', () {
    final mirror = Opening(mirror: ['[m]'], built: ['[a]']);
    final kinds = [Reading(0, '[one]'), Reading(4, '[no]', kind: ReadingKind.decline), Reading(1, '[arc]', kind: ReadingKind.arc)];
    final close = Close(asked: [Asked(AskKind.response, answer: '[r]'), Asked(AskKind.night)], last: DateTime.utc(2026, 10, 12, 8));
    final nights = [
      for (final (i, n) in nightsFromFixtures().indexed)
        switch (i) {
          0 => n.withOpening(opening(), usage: [call()]).withReadings(kinds, usage: [call(), call(7)], band: Band(press: '[p]')).withClose(close),
          1 => n.withEntries([...n.entries, Waiting(audioA, 64)]),
          2 => n.withOpening(mirror, usage: [call(3)]),
          3 => n.withOpening(opening(answered: false)),
          _ => n,
        },
    ];
    var (dreams, kept, calls, turns, asked) = (0, 0, 0, 0, 0);
    for (final n in nights) {
      final old = jsonDecode(utf8.decode(versionFive(n))) as Map<String, Object?>;
      expect(old['version'], 5);
      final back = decodeNight(versionFive(n));
      expect(back, n);
      final saved = fields(back!);
      expect(saved['version'], 7);
      expect(saved.keys.toSet(), {...old.keys, 'seed', 'talk'});
      expect(saved['seed'], isNull);
      for (final key in old.keys.where((k) => k != 'version' && k != 'readings' && k != 'opening')) {
        expect(saved[key], old[key], reason: '${n.id} $key');
      }
      expect(saved['readings'], switch (old['readings']) {
        null => isNull,
        final List<Object?> r => [for (final x in r) {...x! as Map<String, Object?>, 'why': null}],
        _ => fail('readings'),
      });
      sameOpening(saved['opening'], old['opening']);
      expect(decodeNight(encodeNight(back)), n);
      dreams += back.dreams.length;
      kept += back.readings?.length ?? 0;
      calls += back.usage?.length ?? 0;
      turns += back.opening?.turns.length ?? 0;
      asked += back.close?.asked.length ?? 0;
    }
    expect(nights.length, inventedNights().length);
    expect(dreams, inventedNights().fold<int>(0, (sum, n) => sum + n.dreams.length));
    expect((kept, calls, turns, asked), (3, 3, 6, 2));
    expect(decodeNight(versionFive(nights[0]))!.readings, kinds);
  });

  test('version 6: why-line, arc after three, lines and state kept', () {
    final lines = OpeningLines(w1: '[w1]', mp21: '[mp21]');
    final state = {'seed': 3, 'images': null, 'judged': <Object?>[]};
    final o = Opening(turns: [Turn(TurnKind.stoodOut, line: '[w1]', answer: '[a]')], lines: lines, state: state);
    final four = [
      Reading(0, '[one]', why: '[why one]'),
      Reading(1, '[two]', why: '[why two]'),
      Reading(2, '[three]', kind: ReadingKind.decline),
      Reading(6, '[arc]', kind: ReadingKind.arc, why: '[why arc]'),
    ];
    final n = nightsFromFixtures().first.withOpening(o).withReadings(four, band: Band());
    final json = fields(n);
    expect((json['opening'] as Map<String, Object?>)['lines'], {'W1': '[w1]', 'W3': null, 'W4': null, 'MP21': '[mp21]', 'MP22': null, 'W17': null});
    expect((json['opening'] as Map<String, Object?>)['state'], state);
    expect((json['readings'] as List<Object?>).first, {'lens': 0, 'text': '[one]', 'kind': 'reading', 'why': '[why one]'});
    final back = decodeNight(encodeNight(n))!;
    expect(back, n);
    expect(back.opening!.lines!.forAsk(AskKind.response), '[mp21]');
    expect(back.opening!.state, state);
    // Four readings, or four declines, or a blank why-line, are not a night.
    expect(() => nightsFromFixtures().first.withReadings([...four.take(3), Reading(5, '[x]'), Reading(7, '[y]')]), throwsArgumentError);
    expect(() => Reading(0, '[x]', why: ' '), throwsArgumentError);
    final good = fields(n);
    for (final (i, bad) in <Map<String, Object?>>[
      {...good, 'readings': [{'lens': 0, 'text': '[x]', 'kind': 'reading'}]},
      {...good, 'readings': [{'lens': 0, 'text': '[x]', 'kind': 'reading', 'why': ''}]},
      {...good, 'opening': {...good['opening']! as Map<String, Object?>, 'lines': {'W1': '[w1]'}}},
      {...good, 'opening': {...good['opening']! as Map<String, Object?>, 'lines': {...lines.toJson(), 'W1': ' '}}},
      {...good, 'opening': {...good['opening']! as Map<String, Object?>, 'state': '[s]'}},
      // A version-5 file never held them: its readings, or its opening's lines alone.
      {...good, 'version': 5},
      {...asVersion(n, 5), 'opening': good['opening']},
    ].indexed) {
      expect(decodeNight(bytesOf(bad)), isNull, reason: 'case $i');
    }
  });

  // Head's message 50, item 5: the night's seed, a bare number, kept once.
  test("version 6: the night's seed, kept once, through the file", () {
    final n = nightsFromFixtures().first.withSeed(7);
    expect(n.withSeed(8).seed, 7);
    expect(fields(n)['seed'], 7);
    expect(decodeNight(encodeNight(n)), n);
    expect(nightsFromFixtures().first.withSeed(maxSeed).seed, maxSeed);
    expect(() => nightsFromFixtures().first.withSeed(-1), throwsArgumentError);
    expect(() => nightsFromFixtures().first.withSeed(maxSeed + 1), throwsArgumentError);
    final good = fields(n);
    for (final bad in <Object?>[-1, maxSeed + 1, 1.5, '7']) {
      expect(decodeNight(bytesOf({...good, 'seed': bad})), isNull, reason: '$bad');
    }
    expect(decodeNight(bytesOf({...asVersion(n, 5), 'seed': 7})), isNull);
  });

  test('an opening in a version-1, 2 or 3 file is refused', () {
    final json = asVersion(nightsFromFixtures().first.withOpening(opening()), 4);
    for (final version in [1, 2, 3]) {
      expect(decodeNight(bytesOf({...json, 'version': version})), isNull, reason: '$version');
    }
    expect(decodeNight(bytesOf({...json, 'version': 4})), isNotNull);
  });

  test('an opening in progress keeps every turn through its file', () {
    final n = nightsFromFixtures().first.withOpening(opening(answered: false), usage: [call()]);
    expect(fields(n)['opening'], {
      'mirror': null,
      'built': null,
      'turns': [
        {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[stood out]'},
        {'kind': 'question', 'line': '[question]', 'image': null, 'answer': '[answer]'},
        {'kind': 'bridge', 'line': null, 'image': '[image]', 'answer': null},
      ],
      'now': false,
      'lines': null,
      'state': null,
    });
    final read = decodeNight(encodeNight(n))!;
    expect(read, n);
    expect(read.opening, opening(answered: false));
    expect(read.readings, isNull);
    expect(read.usage, [call()]);
    expect(read == n.withOpening(opening(), usage: [call()]), isFalse);
    expect(read == n.withOpening(opening(answered: false)), isFalse);
  });

  test('the mirror being corrected is kept, and only before any turn', () {
    final mirror = Opening(mirror: ['[one]', '[two]']);
    final n = nightsFromFixtures().first.withOpening(mirror);
    expect(fields(n)['opening'],
        {'mirror': ['[one]', '[two]'], 'built': null, 'turns': <Object?>[], 'now': false, 'lines': null, 'state': null});
    expect(decodeNight(encodeNight(n)), n);
    expect(() => Opening(mirror: ['[one]'], turns: [Turn(TurnKind.stoodOut)]),
        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
    expect(() => Opening(mirror: []), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
    expect(() => Opening(mirror: [' ']), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
    expect(() => Opening(mirror: ['[one]'], now: true), throwsArgumentError);
  });

  // D168 (Q31): the dreams the mirror was built from, kept beside it.
  test('the mirror keeps its built-from dreams through its file', () {
    final built = Opening(mirror: ['[one]', '[two]'], built: ['[a]', '[b]']);
    final n = nightsFromFixtures().first.withOpening(built);
    expect(fields(n)['opening'], {
      'mirror': ['[one]', '[two]'],
      'built': ['[a]', '[b]'],
      'turns': <Object?>[],
      'now': false,
      'lines': null,
      'state': null,
    });
    final read = decodeNight(encodeNight(n))!;
    expect(read, n);
    expect(read.opening!.built, ['[a]', '[b]']);
    expect(built == Opening(mirror: ['[one]', '[two]']), isFalse);
    expect(built == Opening(mirror: ['[one]', '[two]'], built: ['[a]', '[c]']), isFalse);
    expect(built.hashCode == Opening(mirror: ['[one]', '[two]'], built: ['[a]', '[b]']).hashCode, isTrue);
    expect(() => built.built!.add('x'), throwsUnsupportedError);
    expect(() => Opening(mirror: ['[one]'], built: []), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'built')));
    // The dreams as the night holds them, even a blank one already on disk.
    expect(Opening(mirror: ['[one]'], built: ['', '[a]']).built, ['', '[a]']);
    expect(() => Opening(built: ['[a]']), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'built')));
  });

  test('a version-4 opening written before the field reads whole, with none', () {
    final good = fields(nightsFromFixtures().first);
    final x = {'mirror': ['[x]'], 'turns': <Object?>[], 'now': false};
    final read = decodeNight(bytesOf({...good, 'opening': x}))!;
    expect(read.opening, Opening(mirror: ['[x]']));
    expect(read.opening!.built, isNull);
    expect(fields(read)['opening'], {...x, 'built': null, 'lines': null, 'state': null});
  });

  test('a read night keeps its opening beside its readings', () {
    final n = nightsFromFixtures().first.withOpening(opening()).withReadings(readings, usage: [call()]);
    expect(n.opening, opening());
    final read = decodeNight(encodeNight(n))!;
    expect(read, n);
    expect(read.opening, opening());
    expect(read.withDreams(['y']).opening, opening());
    final now = Opening(turns: [Turn(TurnKind.stoodOut)], now: true);
    expect(decodeNight(encodeNight(n.withOpening(now)))!.opening!.now, isTrue);
    expect(now == Opening(turns: [Turn(TurnKind.stoodOut)]), isFalse);
    expect(() => n.withOpening(Opening(mirror: ['[one]'])), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'opening')));
  });

  test('a turn: a question needs its line, a bridge its image', () {
    expect(() => Turn(TurnKind.question), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'line')));
    expect(() => Turn(TurnKind.stance, line: ''), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'line')));
    expect(() => Turn(TurnKind.stance, image: '[x]'), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'image')));
    expect(() => Turn(TurnKind.bridge), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'image')));
    expect(() => Turn(TurnKind.bridge, image: ' '), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'image')));
    expect(() => Turn(TurnKind.asking, answer: ' '), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'answer')));
    expect(Turn(TurnKind.bridge, line: '[line]').image, isNull);
    expect(Turn(TurnKind.asking, answer: '[a]').withAnswer('[b]'), Turn(TurnKind.asking, answer: '[b]'));
  });

  test('only the last turn may wait for its answer', () {
    expect(() => Opening(turns: [Turn(TurnKind.stoodOut), Turn(TurnKind.stance)]),
        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'turns')));
    expect(Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]'), Turn(TurnKind.stance)]).waiting, isTrue);
    expect(opening().waiting, isFalse);
    expect(() => opening().turns.add(Turn(TurnKind.stance)), throwsUnsupportedError);
    expect(() => Opening(mirror: ['[one]']).mirror!.add('x'), throwsUnsupportedError);
  });

  test('usage beside an opening alone is kept; with neither, refused', () {
    final n = nightsFromFixtures().first;
    expect(n.withOpening(opening(), usage: [call()]).usage, [call()]);
    expect(() => n.withOpening(null, usage: [call()]), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'usage')));
    expect(n.withOpening(opening(), usage: [call()]).withOpening(null).usage, isNull);
  });

  test('a misshapen opening decodes to null', () {
    final good = fields(nightsFromFixtures().first);
    final turn = {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[a]'};
    Map<String, Object?> o(List<Object?> turns, {Object? mirror, Object? now = false}) =>
        {'mirror': mirror, 'turns': turns, 'now': now};
    for (final (i, x) in <Object?>[
      <Object?>[],
      '[x]',
      {'turns': [turn], 'now': false},
      {...o([turn]), 'extra': 1},
      o([turn], now: null),
      o([turn], now: 1),
      o([], mirror: []),
      o([], mirror: [''] ),
      o([], mirror: [7]),
      o([], mirror: '[x]'),
      o([turn], mirror: ['[x]']),
      o([], mirror: ['[x]'], now: true),
      o([{...turn, 'kind': 'press'}]),
      o([{...turn, 'kind': 0}]),
      o([{...turn}..remove('image')]),
      o([{...turn, 'extra': 1}]),
      o([{...turn, 'answer': ''}]),
      o([{...turn, 'answer': 7}]),
      o([{...turn, 'line': ''}]),
      o([{...turn, 'image': '[x]'}]),
      o([{...turn, 'kind': 'question'}]),
      o([{...turn, 'kind': 'bridge'}]),
      o([{...turn, 'answer': null}, turn]),
      o(['[x]']),
      o([turn, turn], now: 'yes'),
      {...o([], mirror: ['[x]']), 'built': []},
      {...o([], mirror: ['[x]']), 'built': [7]},
      {...o([], mirror: ['[x]']), 'built': '[b]'},
      {...o([turn]), 'built': ['[b]']},
      {...o([]), 'built': ['[b]']},
    ].indexed) {
      expect(decodeNight(bytesOf({...good, 'opening': x})), isNull, reason: 'case $i');
    }
    expect(decodeNight(bytesOf({...good, 'opening': o([turn])}))!.opening, Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]));
    final read = fields(nightsFromFixtures().first.withReadings(readings));
    expect(decodeNight(bytesOf({...read, 'opening': o([], mirror: ['[x]'])})), isNull);
    expect(decodeNight(bytesOf({...good, 'opening': {...o([], mirror: ['[x]']), 'built': ['[b]']}}))!.opening,
        Opening(mirror: ['[x]'], built: ['[b]']));
  });

  test('a read night keeps its readings, in order, through its file', () {
    final n = nightsFromFixtures().first.withReadings(readings);
    expect(fields(n)['readings'], [
      {'lens': 0, 'text': '[one]', 'kind': 'reading', 'why': null},
      {'lens': 4, 'text': '[two]', 'kind': 'reading', 'why': null},
      {'lens': 1, 'text': '[three]', 'kind': 'reading', 'why': null},
    ]);
    final read = decodeNight(encodeNight(n))!;
    expect(read, n);
    expect(read.readings, readings);
    expect(read.dreams, n.dreams);
    expect(read == n.withReadings(readings.reversed.toList()), isFalse);
    expect(read == nightsFromFixtures().first, isFalse);
  });

  test("a read night keeps its calls' counts beside its readings", () {
    final n = nightsFromFixtures().first.withReadings(readings, usage: [call(), call(5)]);
    expect(fields(n)['usage'], [
      {'step': 'readings', 'model': 'stand-in', 'input': 1200, 'output': 300, 'cacheRead': 1000, 'cacheWrite': 0, 'cost': 9100},
      {'step': 'readings', 'model': 'stand-in', 'input': 5, 'output': 300, 'cacheRead': 1000, 'cacheWrite': 0, 'cost': 9100},
    ]);
    final read = decodeNight(encodeNight(n))!;
    expect(read.usage, [call(), call(5)]);
    expect(read, n);
    expect(read == n.withReadings(readings, usage: [call(5), call()]), isFalse);
    expect(read == n.withReadings(readings), isFalse);
    expect(n.withDreams(['y']).usage, [call(), call(5)]);
    expect(nightsFromFixtures().first.withReadings(readings, usage: []).usage, isEmpty);
  });

  test('usage misshapen, or on an unread night, decodes to null', () {
    final good = fields(nightsFromFixtures().first.withReadings(readings));
    final whole = call().toJson();
    for (final (i, u) in <Object?>[
      {...whole},
      ['x'],
      [{...whole, 'input': -1}],
      [{...whole, 'cost': 1.5}],
      [{...whole, 'step': ''}],
      [{...whole, 'model': 7}],
      [{...whole, 'extra': 1}],
      [{...whole}..remove('cacheWrite')],
    ].indexed) {
      expect(decodeNight(bytesOf({...good, 'usage': u})), isNull, reason: 'case $i');
    }
    expect(decodeNight(bytesOf({...good, 'usage': [whole]}))!.usage, [call()]);
    final unread = fields(nightsFromFixtures().first);
    expect(decodeNight(bytesOf({...unread, 'usage': [whole]})), isNull);
  });

  test('usage without readings, or a bad count, is refused', () {
    final n = nightsFromFixtures().first;
    expect(
      () => Night(id: n.id, firstRecorded: n.firstRecorded, date: n.date, closes: n.closes, lang: n.lang, usage: [call()]),
      throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'usage')),
    );
    expect(() => call(-1), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'count')));
    expect(() => ModelUsage(step: '', model: 'm', input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0),
        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'step')));
    expect(() => ModelUsage(step: 's', model: '', input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0),
        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'model')));
  });

  test('a read night stays read when its dreams change', () {
    final n = nightsFromFixtures().first.withReadings(readings);
    expect(n.withEntries([Told('x'), Waiting(audioA)]).readings, readings);
    expect(n.withDreams(['y']).readings, readings);
  });

  test('readings in a version-1 or version-2 file are refused', () {
    // Without the opening's field, so only the readings' can refuse them.
    final read = asVersion(nightsFromFixtures().first.withReadings(readings), 4)..remove('opening');
    expect(decodeNight(bytesOf({...read, 'version': 1})), isNull);
    expect(decodeNight(bytesOf({...read, 'version': 2})), isNull);
    expect(decodeNight(bytesOf({...read, 'version': 2, 'readings': null})), isNull);
    expect(decodeNight(bytesOf({...read, 'version': 3})), isNotNull);
    expect(decodeNight(bytesOf({...read, 'version': 4, 'opening': null})), isNotNull);
  });

  test('misshapen readings decode to null', () {
    final good = asVersion(nightsFromFixtures().first, 5);
    const k = 'kind';
    for (final (i, r) in <Object?>[
      [for (var k = 0; k < 4; k++) {'lens': k, 'text': '[x]', 'kind': 'reading'}],
      [for (var k = 0; k < 5; k++) {'lens': k, 'text': '[x]', 'kind': k == 4 ? 'arc' : 'reading'}],
      [{'lens': -1, 'text': '[x]', k: 'reading'}],
      [{'lens': 1.0, 'text': '[x]', k: 'reading'}],
      [{'lens': '1', 'text': '[x]', k: 'reading'}],
      [{'lens': 1, 'text': '', k: 'reading'}],
      [{'lens': 1, 'text': 7, k: 'reading'}],
      [{'lens': 1, k: 'reading'}],
      [{'lens': 1, 'text': '[x]', k: 'reading', 'extra': 1}],
      ['[x]'],
      {'lens': 1, 'text': '[x]', k: 'reading'},
      '[x]',
      // Version 5: every reading has its kind, one of three.
      [{'lens': 1, 'text': '[x]'}],
      [{'lens': 1, 'text': '[x]', k: 'press'}],
      [{'lens': 1, 'text': '[x]', k: null}],
      [{'lens': 1, 'text': '[x]', k: 0}],
      // At most one arc, and it is last.
      [{'lens': 1, 'text': '[x]', k: 'arc'}, {'lens': 2, 'text': '[y]', k: 'reading'}],
      [{'lens': 1, 'text': '[x]', k: 'arc'}, {'lens': 2, 'text': '[y]', k: 'arc'}],
    ].indexed) {
      expect(decodeNight(bytesOf({...good, 'readings': r})), isNull, reason: 'case $i');
    }
    expect(decodeNight(bytesOf({...good, 'readings': [{'lens': 1, 'text': '[x]', k: 'reading'}]}))!.readings,
        [Reading(1, '[x]')]);
    final kinds = [
      {'lens': 1, 'text': '[x]', k: 'decline'},
      {'lens': 2, 'text': '[y]', k: 'reading'},
      {'lens': 3, 'text': '[z]', k: 'arc'},
    ];
    expect(decodeNight(bytesOf({...good, 'readings': kinds}))!.readings, [
      Reading(1, '[x]', kind: ReadingKind.decline),
      Reading(2, '[y]'),
      Reading(3, '[z]', kind: ReadingKind.arc),
    ]);
    // A version-4 file's readings have no kind, and read as readings.
    final four = {...asVersion(nightsFromFixtures().first, 4), 'readings': [{'lens': 1, 'text': '[x]'}]};
    expect(decodeNight(bytesOf(four))!.readings, [Reading(1, '[x]')]);
    expect(decodeNight(bytesOf({...four, 'readings': [{'lens': 1, 'text': '[x]', k: 'reading'}]})), isNull);
  });

  test('a reading has its kind; one arc at most, and last', () {
    expect(Reading(0, '[x]').kind, ReadingKind.reading);
    expect(Reading(0, '[x]') == Reading(0, '[x]', kind: ReadingKind.arc), isFalse);
    expect(Reading(0, '[x]', kind: ReadingKind.decline).hashCode,
        Reading(0, '[x]', kind: ReadingKind.decline).hashCode);
    final n = nightsFromFixtures().first;
    final arc = Reading(3, '[arc]', kind: ReadingKind.arc);
    final no = Reading(2, '[no]', kind: ReadingKind.decline);
    expect(n.withReadings([readings[0], arc]).readings!.last, arc);
    expect(n.withReadings([arc]).readings, [arc]);
    expect(n.withReadings([no, no]).readings, [no, no]);
    for (final bad in [
      [arc, readings[0]],
      [arc, arc],
      [readings[0], arc, no],
    ]) {
      expect(() => n.withReadings(bad), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'readings')));
    }
    final round = n.withReadings([no, readings[1], arc]);
    expect(decodeNight(encodeNight(round)), round);
    expect(fields(round)['readings'], [
      {'lens': 2, 'text': '[no]', 'kind': 'decline', 'why': null},
      {'lens': 4, 'text': '[two]', 'kind': 'reading', 'why': null},
      {'lens': 3, 'text': '[arc]', 'kind': 'arc', 'why': null},
    ]);
  });

  // D194: a night read with no reading is a night, kept and read back whole, in the file's present version.
  test('a read night with no readings is kept whole', () {
    final n = nightsFromFixtures().first.withReadings([], band: Band());
    expect(n.readings, isEmpty);
    expect(fields(n)['readings'], <Object?>[]);
    final back = decodeNight(encodeNight(n))!;
    expect(back, n);
    expect(back.readings, isNotNull);
    expect(back.readings, isEmpty);
    // The unread night is still the one with no readings field at all.
    expect(decodeNight(encodeNight(nightsFromFixtures().first))!.readings, isNull);
    // A file that holds the empty list and anything else wrong is still refused.
    final bad = {...fields(n), 'readings': 'x'};
    expect(decodeNight(utf8.encode(jsonEncode(bad))), isNull);
  });

  test('a bad lens, no words, or too many: refused', () {
    expect(() => Reading(-1, '[x]'), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'lens')));
    expect(() => Reading(0, ''), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'text')));
    final n = nightsFromFixtures().first;
    expect(() => n.withReadings([Reading(2, '[x]', kind: ReadingKind.arc), Reading(3, '[y]')]), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'readings')));
    expect(() => n.withReadings([...readings, Reading(2, '[four]')]), throwsArgumentError);
    expect(n.withReadings(readings.take(1).toList()).readings, hasLength(1));
  });

  test("a night's readings cannot be changed in place", () {
    final n = nightsFromFixtures().first.withReadings(readings);
    expect(() => n.readings!.add(Reading(2, '[four]')), throwsUnsupportedError);
  });

  test('a waiting recording keeps its place among the told dreams', () {
    final n = nightsFromFixtures().first;
    final night = n.withEntries([Told(n.dreams.first), Waiting(audioA, 64000), Told('x'), Waiting(audioB)]);
    expect(fields(night)['dreams'], [
      n.dreams.first,
      {'waiting': audioA, 'from': 64000},
      'x',
      {'waiting': audioB, 'from': 0},
    ]);
    expect(decodeNight(encodeNight(night)), night);
    expect(night.dreams, [n.dreams.first, 'x']);
    expect(decodeNight(encodeNight(n.withEntries([Waiting(audioA)])))!.dreams, isEmpty);
  });

  test('a waiting recording is refused in a version-1 file', () {
    final n = nightsFromFixtures().first.withEntries([Waiting(audioA)]);
    expect(decodeNight(versionTwo(n)), n);
    expect(decodeNight(versionOne(n)), isNull);
  });

  test('a misshapen waiting recording, or one twice, decodes to null', () {
    final good = fields(nightsFromFixtures().first);
    for (final (i, dreams) in [
      [{'waiting': audioA}],
      [{'waiting': audioA, 'from': 0, 'extra': 1}],
      [{'waiting': 'A' * 32, 'from': 0}],
      [{'waiting': audioA, 'from': -2}],
      [{'waiting': audioA, 'from': 3}],
      [{'waiting': audioA, 'from': 2.0}],
      [{'waiting': audioA, 'from': '0'}],
      [{'waiting': audioA, 'from': 0}, {'waiting': audioA, 'from': 2}],
      [<Object?>[]],
    ].indexed) {
      expect(decodeNight(bytesOf({...good, 'dreams': dreams})), isNull, reason: 'case $i');
    }
  });

  test('a waiting recording with a bad id or from is refused', () {
    expect(() => Waiting('x'), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'audio')));
    expect(() => Waiting(audioA, -2), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'from')));
    expect(() => Waiting(audioA, 1), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'from')));
    final n = nightsFromFixtures().first;
    expect(() => n.withEntries([Waiting(audioA), Waiting(audioA, 2)]), throwsArgumentError);
    expect(
      () => Night(
        id: n.id,
        firstRecorded: n.firstRecorded,
        date: n.date,
        closes: n.closes,
        lang: n.lang,
        dreams: n.dreams,
        entries: [Waiting(audioA)],
      ),
      throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'dreams')),
    );
  });

  test('not a night of version 1 to 7: null', () {
    final good = fields(nightsFromFixtures().first);
    Map<String, Object?> without(String key) => {...good}..remove(key);
    Map<String, Object?> with_(String key, Object? value) => {...good, key: value};
    final two = asVersion(nightsFromFixtures().first, 2);
    final bad = <Uint8List>[
      Uint8List.fromList([0xff, 0xfe]),
      utf8.encode('not json'),
      utf8.encode('[]'),
      bytesOf(without('dreams')),
      bytesOf(with_('extra', 1)),
      bytesOf(with_('version', 0)),
      bytesOf(with_('version', 8)),
      bytesOf(with_('version', 4)),
      bytesOf(without('readings')),
      bytesOf(without('usage')),
      bytesOf(without('opening')),
      bytesOf(without('band')),
      bytesOf(without('close')),
      bytesOf(without('before')),
      bytesOf(with_('version', '2')),
      // The version check itself: the version-2 keys, so only an unknown
      // version can refuse them (the cases above fail the key set first).
      bytesOf({...two, 'version': 0}),
      bytesOf({...two, 'version': 8}),
      bytesOf(with_('id', 'ABC')),
      bytesOf(with_('firstRecorded', '2026-10-12T06:40:00.000')),
      bytesOf(with_('firstRecorded', 'tomorrow')),
      bytesOf(with_('date', '2026-02-30')),
      bytesOf(with_('date', '12/10/2026')),
      bytesOf(without('closes')),
      bytesOf(with_('closes', '2026-10-12T20:40:00.000')),
      bytesOf(with_('closes', good['firstRecorded'])),
      bytesOf(with_('closes', '2026-10-12T06:39:00.000Z')),
      bytesOf(with_('lang', 'de')),
      bytesOf(with_('name', 7)),
      bytesOf(with_('dreams', [1])),
      bytesOf(with_('dreams', 'one')),
    ];
    for (final (i, b) in bad.indexed) {
      expect(decodeNight(b), isNull, reason: 'case $i');
    }
    expect(decodeNight(bytesOf(two)), isNotNull);
  });

  test('a new id is 32 hex digits, and two differ', () {
    final a = newNightId();
    final b = newNightId();
    expect(a, matches(RegExp(r'^[0-9a-f]{32}$')));
    expect(a, isNot(b));
    expect(newNightId(Random(7)), newNightId(Random(7)));
  });

  test('a bad id or a local time is refused', () {
    final n = nightsFromFixtures().first;
    expect(
        () => Night(
            id: 'x', firstRecorded: n.firstRecorded, date: n.date, closes: n.closes, lang: n.lang, dreams: n.dreams),
        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'id')));
    expect(
        () => Night(
            id: n.id, firstRecorded: DateTime(2026), date: n.date, closes: n.closes, lang: n.lang, dreams: n.dreams),
        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'firstRecorded')));
  });

  test('a local or too early closing instant is refused', () {
    final n = nightsFromFixtures().first;
    for (final closes in [n.firstRecorded, n.firstRecorded.subtract(const Duration(minutes: 1)), DateTime(2027)]) {
      expect(
          () => Night(
              id: n.id, firstRecorded: n.firstRecorded, date: n.date, closes: closes, lang: n.lang, dreams: n.dreams),
          throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'closes')),
          reason: '$closes');
    }
    expect(n.withDreams(const ['x']).closes, n.closes);
  });

  test('a date its file could not hold is refused', () {
    final n = nightsFromFixtures().first;
    Night on(NightDate date) =>
        Night(id: n.id, firstRecorded: n.firstRecorded, date: date, closes: n.closes, lang: n.lang, dreams: n.dreams);
    for (final date in [
      (year: 2026, month: 2, day: 30),
      (year: 2026, month: 13, day: 1),
      (year: 2026, month: 0, day: 1),
      (year: 2026, month: 1, day: 0),
      (year: 10000, month: 1, day: 1),
      (year: -1, month: 1, day: 1),
    ]) {
      expect(() => on(date), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'date')),
          reason: '$date');
    }
    final leap = on((year: 2028, month: 2, day: 29));
    expect(decodeNight(encodeNight(leap)), leap);
  });

  test("a night's dreams cannot be changed in place", () {
    final n = nightsFromFixtures().first;
    expect(() => n.dreams.add('x'), throwsUnsupportedError);
    expect(() => n.entries.add(const Told('x')), throwsUnsupportedError);
  });

  test('a closing instant over 26 hours on is refused as damaged', () {
    final n = nightsFromFixtures().first;
    Night closing(DateTime closes) =>
        Night(id: n.id, firstRecorded: n.firstRecorded, date: n.date, closes: closes, lang: n.lang, dreams: n.dreams);
    final limit = n.firstRecorded.add(const Duration(hours: 26));
    expect(decodeNight(encodeNight(closing(limit))), closing(limit));
    final late = limit.add(const Duration(minutes: 1));
    expect(() => closing(late), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'closes')));
    expect(decodeNight(bytesOf({...fields(n), 'closes': late.toIso8601String()})), isNull);
  });

  test('a night at the far end of time reads without throwing', () {
    final n = nightsFromFixtures().first;
    final json = {
      ...fields(n),
      'firstRecorded': '+275760-09-12T23:00:00.000Z',
      'closes': '+275760-09-13T00:00:00.000Z',
    };
    // A whole night, however far off: read as one, and never thrown at.
    expect(() => decodeNight(bytesOf(json)), returnsNormally);
    final end = DateTime.utc(275760, 9, 12, 23);
    expect(
        () => Night(
            id: n.id,
            firstRecorded: end,
            date: n.date,
            closes: DateTime.utc(275760, 9, 13),
            lang: n.lang,
            dreams: n.dreams),
        returnsNormally);
  });
  // Head's messages 73 and 75 (docs/workflow.md (c)): the opening now asks rounds and holds D's one line, and no
  // stored night loses anything. The file's shape is unchanged: version 6, the six keys of the lines.
  group('a night stored before the rounds, and one made after', () {
    final earlierState = {'anchors': <Object?>[], 'markers': null, 'images': <Object?>[], 'judged': <Object?>[]};
    final earlierLines = OpeningLines(w1: '[w1]', w3: '[w3]', w4: '[w4]', mp21: '[mp21]', mp22: '[mp22]', w17: '[w17]');
    Night stored() => nightsFromFixtures().first.withOpening(Opening(
      turns: [
        Turn(TurnKind.stoodOut, line: '[w1]', answer: '[a]'),
        Turn(TurnKind.question, line: '[q]', answer: '[b]'),
        Turn(TurnKind.stance, line: '[w3]', answer: '[c]'),
        Turn(TurnKind.asking, answer: '[d]'),
        Turn(TurnKind.bridge, image: '[i]', answer: '[e]'),
        Turn(TurnKind.round, questions: ['[q1]', '[q2]'], kinds: ['figure', 'bridge'], answer: '[f]'),
      ],
      lines: earlierLines,
      state: earlierState,
    ));

    test('every turn, line and state key kept, counted', () {
      final before = stored();
      final json = (fields(before)['opening']! as Map<String, Object?>);
      expect((json['turns']! as List<Object?>).length, 6);
      expect((json['lines']! as Map<String, Object?>).values.whereType<String>().length, 6);
      expect((json['state']! as Map<String, Object?>).keys.toSet(), earlierState.keys.toSet());
      final after = decodeNight(encodeNight(before))!;
      expect(after, before);
      expect(fields(after)['opening'], json);
      expect(after.opening!.retired, isTrue);
      final lines = after.opening!.lines!;
      expect([lines.w1, lines.w3, lines.w4, lines.mp21, lines.mp22, lines.w17], ['[w1]', '[w3]', '[w4]', '[mp21]', '[mp22]', '[w17]']);
      expect(lines.forAsk(AskKind.night), '[mp22]');
      expect(lines.forAsk(AskKind.waking), '[w17]');
    });

    test('a new night carries MP21 alone; six keys, five null', () {
      final n = nightsFromFixtures().first.withOpening(Opening(lines: OpeningLines(mp21: '[mp21]')));
      expect((fields(n)['opening']! as Map<String, Object?>)['lines'], {
        'W1': null, 'W3': null, 'W4': null, 'MP21': '[mp21]', 'MP22': null, 'W17': null,
      });
      expect(decodeNight(encodeNight(n))!.opening!.lines, OpeningLines(mp21: '[mp21]'));
      expect(OpeningLines.fromServer({'MP21': '[x]'}), OpeningLines(mp21: '[x]'));
      expect(OpeningLines.fromServer({'MP21': null}), OpeningLines());
      for (final bad in <Object?>[
        {'W1': null, 'W3': null, 'W4': null, 'MP21': null, 'MP22': null, 'W17': null},
        {'MP21': null, 'W17': null},
        {'MP21': ''},
        {'MP21': 3},
        <String, Object?>{},
        null,
        'MP21',
      ]) {
        expect(OpeningLines.fromServer(bad), isNull, reason: '$bad');
      }
      // A stored file's lines are still the six keys, and only they.
      expect(OpeningLines.fromJson({'MP21': '[x]'}), isNull);
    });

    test('the new question kinds are kept; an unknown one is damage', () {
      final kinds = ['stood_out', 'session_asking', 'figure'];
      final n = nightsFromFixtures().first.withOpening(Opening(
        turns: [Turn(TurnKind.round, questions: ['[a]', '[b]', '[c]'], kinds: kinds, answer: '[x]')],
      ));
      expect(decodeNight(encodeNight(n))!.opening!.turns.single.kinds, kinds);
      expect(() => Turn(TurnKind.round, questions: ['[a]'], kinds: ['press']), throwsArgumentError);
      final good = fields(n);
      final turn = ((good['opening']! as Map<String, Object?>)['turns']! as List<Object?>).single! as Map<String, Object?>;
      Object? withKinds(List<String> k) => {
        ...good,
        'opening': {...(good['opening']! as Map<String, Object?>), 'turns': [{...turn, 'kinds': k}]},
      };
      expect(decodeNight(bytesOf(withKinds(['stood_out', 'session_asking', 'figure']) as Map<String, Object?>)), isNotNull);
      expect(decodeNight(bytesOf(withKinds(['stood_out', 'session_asking', 'press']) as Map<String, Object?>)), isNull);
    });
  });
}
