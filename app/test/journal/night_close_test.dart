// The night file's version 5 (D171; close-spec §2): the band kept with the
// readings, the close and what was written before the readings, each
// invariant refusing a damaged file, the key sets strict. Placeholders
// only, never a dreamer's words (R2).
import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/night.dart';

import '../fixtures.dart';

Map<String, Object?> fields(Night n) => jsonDecode(utf8.decode(encodeNight(n))) as Map<String, Object?>;

Uint8List bytesOf(Map<String, Object?> json) => utf8.encode(jsonEncode(json));

DateTime at(int minute) => DateTime.utc(2026, 10, 12, 9, minute);

String iso(int minute) => at(minute).toIso8601String();

final readings = [Reading(0, '[one]'), Reading(4, '[two]', kind: ReadingKind.decline), Reading(1, '[three]')];

Band band() => Band(press: '[press]', series: Series(2, '[series]'));

Close full({List<Mark> marks = const []}) => Close(
      asked: [
        Asked(AskKind.response, answer: '[r]'),
        Asked(AskKind.night, line: '[l]'),
        Asked(AskKind.waking, answer: '[w]'),
      ],
      met: true,
      writes: [Write('[a]', at(1)), Write('[b]', at(1)), Write('[c]', at(3))],
      reflections: [
        Reflection('[f1]', at(2), quotes: [Quote(SourceList.writes, 0, 0, 2), Quote(SourceList.dreams, 1, 1, 3)]),
        Reflection(null, at(4)),
        Reflection('[f3]', at(5), closedSet: true),
      ],
      marks: marks,
      added: at(6),
      last: at(7),
    );

Before before() => Before([Write('[x]', at(0)), Write('[y]', at(0))],
    reflections: [Reflection('[r0]', at(0), quotes: [Quote(SourceList.writes, 1, 0, 1)])]);

/// A read night holding all of version 5.
Night whole() => nightsFromFixtures().first.withBefore(before()).withReadings(readings, band: band()).withClose(full());

Matcher refused(String field) => throwsA(isA<ArgumentError>().having((e) => e.message, 'message', field));

/// A deep copy of [json], to damage.
Map<String, Object?> copy(Map<String, Object?> json) => jsonDecode(jsonEncode(json)) as Map<String, Object?>;

void main() {
  test('a full close keeps every field through its file', () {
    final n = whole();
    final json = fields(n);
    expect(json['band'], {
      'press': '[press]',
      'pressFailed': false,
      'series': {'lens': 2, 'text': '[series]'},
      'cap': false,
    });
    expect(json['close'], {
      'asked': [
        {'kind': 'response', 'line': null, 'answer': '[r]'},
        {'kind': 'night', 'line': '[l]', 'answer': null},
        {'kind': 'waking', 'line': null, 'answer': '[w]'},
      ],
      'met': true,
      'writes': [
        {'text': '[a]', 'at': iso(1)},
        {'text': '[b]', 'at': iso(1)},
        {'text': '[c]', 'at': iso(3)},
      ],
      'reflections': [
        {
          'text': '[f1]',
          'quotes': [
            {'source': {'list': 'writes', 'index': 0}, 'start': 0, 'end': 2},
            {'source': {'list': 'dreams', 'index': 1}, 'start': 1, 'end': 3},
          ],
          'at': iso(2),
          'closedSet': false,
        },
        {'text': null, 'quotes': <Object?>[], 'at': iso(4), 'closedSet': false},
        {'text': '[f3]', 'quotes': <Object?>[], 'at': iso(5), 'closedSet': true},
      ],
      'marks': <Object?>[],
      'added': iso(6),
      'last': iso(7),
    });
    expect(json['before'], {
      'writes': [
        {'text': '[x]', 'at': iso(0)},
        {'text': '[y]', 'at': iso(0)},
      ],
      'reflections': [
        {
          'text': '[r0]',
          'quotes': [
            {'source': {'list': 'writes', 'index': 1}, 'start': 0, 'end': 1},
          ],
          'at': iso(0),
          'closedSet': false,
        },
      ],
    });
    final back = decodeNight(encodeNight(n))!;
    expect(back, n);
    expect(back.band, band());
    expect(back.close, full());
    expect(back.before, before());
    expect(back.readings, readings);
    expect(fields(back), json);
  });

  test('a night with none of it holds null, and differs', () {
    final n = nightsFromFixtures().first;
    expect((n.band, n.close, n.before), (null, null, null));
    final read = n.withReadings(readings);
    expect(read.band, isNull);
    expect(read == read.withClose(full()), isFalse);
    expect(read == n.withReadings(readings, band: band()), isFalse);
    expect(n == n.withBefore(before()), isFalse);
    expect(whole().hashCode, whole().hashCode);
    expect(whole() == whole().withClose(full(marks: [Mark(0, 0, 1)])), isFalse);
    expect(whole().withClose(null).close, isNull);
    expect(whole().withBefore(null).before, isNull);
  });

  test('every change of the night carries the band, close and before', () {
    final n = whole().withSeed(7);
    for (final m in [
      n.withEntries([const Told('[e]')]),
      n.withDreams(['[d]']),
      n.withOpening(null),
      n.withReadings(readings),
    ]) {
      expect((m.band, m.close, m.before), (band(), full(), before()));
    }
    // And the night's seed, in each change of it, the close and before too.
    for (final m in [
      n.withEntries([const Told('[e]')]),
      n.withOpening(null),
      n.withReadings(readings),
      n.withClose(full(marks: [Mark(0, 0, 1)])),
      n.withBefore(before()),
    ]) {
      expect(m.seed, 7);
    }
    expect(n.withReadings(readings, band: Band(cap: true)).band, Band(cap: true));
  });

  test('the band and the close sit only beside readings', () {
    final n = nightsFromFixtures().first;
    Night make({Band? band, Close? close}) => Night(
        id: n.id, firstRecorded: n.firstRecorded, date: n.date, closes: n.closes, lang: n.lang, band: band, close: close);
    expect(() => make(band: band()), refused('band'));
    expect(() => make(close: full()), refused('close'));
    expect(() => n.withClose(full()), refused('close'));
    expect(n.withBefore(before()).before, before());
    final unread = fields(n.withBefore(before()));
    expect(decodeNight(bytesOf(unread))!.before, before());
    final json = fields(whole());
    expect(decodeNight(bytesOf({...unread, 'band': json['band']})), isNull);
    expect(decodeNight(bytesOf({...unread, 'close': json['close']})), isNull);
  });

  test('the asked kinds come in order, each once', () {
    Close asking(List<AskKind> kinds) => Close(asked: [for (final k in kinds) Asked(k)], last: at(0));
    final (r, n, w) = (AskKind.response, AskKind.night, AskKind.waking);
    for (final ok in [<AskKind>[], [r], [r, n], [r, n, w]]) {
      expect([for (final a in asking(ok).asked) a.kind], ok);
    }
    for (final bad in [[n], [w], [r, r], [r, w], [n, r], [r, n, w, w], [r, n, n]]) {
      expect(() => asking(bad), refused('asked'), reason: '$bad');
    }
    expect(() => Asked(r, line: ' '), refused('line'));
    expect(() => Asked(r, answer: ''), refused('answer'));
    // Only the last may wait: a null answer before it is a Next.
    final passed = Close(asked: [Asked(r), Asked(n), Asked(w)], met: true, last: at(0));
    expect(passed.asked.every((a) => a.answer == null), isTrue);
  });

  // Head's message 72: the close is one invitation; a night closed under three still reads.
  test('met needs the invitation asked, and no more', () {
    expect(() => Close(met: true, last: at(0)), refused('met'));
    expect(Close(asked: [Asked(AskKind.response)], met: true, last: at(0)).met, isTrue);
    final two = [Asked(AskKind.response), Asked(AskKind.night)];
    expect(Close(asked: two, met: true, last: at(0)).met, isTrue);
    expect(Close(asked: [...two, Asked(AskKind.waking)], met: true, last: at(0)).met, isTrue);
  });

  test('writes only once met, never blank, in time order', () {
    final asked = [Asked(AskKind.response), Asked(AskKind.night), Asked(AskKind.waking)];
    expect(() => Close(asked: asked, writes: [Write('[a]', at(1))], last: at(1)), refused('writes'));
    expect(() => Close(asked: asked, met: true, writes: [Write('[a]', at(2)), Write('[b]', at(1))], last: at(2)),
        refused('writes'));
    expect(() => Write(' ', at(1)), refused('text'));
    expect(() => Write('[a]', DateTime(2026)), refused('at'));
    expect(Close(asked: asked, met: true, writes: [Write('[a]', at(1))], last: at(1)).writes, [Write('[a]', at(1))]);
  });

  test('at most three reflections, and only after a response', () {
    final asked = [Asked(AskKind.response), Asked(AskKind.night), Asked(AskKind.waking, answer: '[w]')];
    final one = [Reflection('[f]', at(1))];
    // The waking answer is no response (B7): it alone earns none.
    expect(() => Close(asked: asked, met: true, reflections: one, last: at(1)), refused('reflections'));
    expect(Close(asked: asked, met: true, writes: [Write('[a]', at(1))], reflections: one, last: at(1)).reflections,
        one);
    expect(Close(asked: [Asked(AskKind.response, answer: '[r]')], reflections: one, last: at(1)).reflections, one);
    expect(Close(asked: [Asked(AskKind.response), Asked(AskKind.night, answer: '[n]')], reflections: one, last: at(1))
        .reflections, one);
    expect(() => Close(asked: [Asked(AskKind.response, answer: '[r]')], reflections: [...one, ...one, ...one, ...one],
        last: at(1)), refused('reflections'));
  });

  test('a reflection: null text is the empty case, quoting nothing', () {
    expect(Reflection(null, at(1)).text, isNull);
    expect(() => Reflection(' ', at(1)), refused('text'));
    expect(() => Reflection(null, at(1), quotes: [Quote(SourceList.writes, 0, 0, 1)]), refused('quotes'));
    expect(() => Reflection('[f]', DateTime(2026)), refused('at'));
    expect(Reflection('[f]', at(1)) == Reflection('[f]', at(1), closedSet: true), isFalse);
  });

  test('a quote and a mark: a span forward from zero', () {
    expect(() => Quote(SourceList.dreams, -1, 0, 1), refused('index'));
    expect(() => Quote(SourceList.dreams, 0, -1, 1), refused('span'));
    expect(() => Quote(SourceList.dreams, 0, 2, 2), refused('span'));
    expect(() => Mark(-1, 0, 1), refused('reading'));
    expect(() => Mark(0, -1, 1), refused('span'));
    expect(() => Mark(0, 3, 2), refused('span'));
    expect(Quote(SourceList.readings, 2, 0, 1) == Quote(SourceList.writes, 2, 0, 1), isFalse);
  });

  test('a mark sits inside its reading, never on a decline', () {
    final n = nightsFromFixtures().first.withReadings(readings);
    expect(n.withClose(full(marks: [Mark(0, 0, 5), Mark(2, 1, 7)])).close!.marks, [Mark(0, 0, 5), Mark(2, 1, 7)]);
    for (final bad in [Mark(3, 0, 1), Mark(1, 0, 1), Mark(0, 0, 6), Mark(2, 7, 8)]) {
      expect(() => n.withClose(full(marks: [bad])), refused('marks'));
    }
    final marked = n.withClose(full(marks: [Mark(2, 1, 7)]));
    expect(decodeNight(encodeNight(marked)), marked);
    expect((fields(marked)['close']! as Map)['marks'], [
      {'reading': 2, 'start': 1, 'end': 7},
    ]);
  });

  test('added once the invitation is asked; all times in UTC', () {
    expect(() => Close(added: at(1), last: at(1)), refused('added'));
    final asked = [Asked(AskKind.response)];
    expect(Close(asked: asked, added: at(1), last: at(1)).added, at(1));
    expect(() => Close(asked: asked, added: DateTime(2026), last: at(1)), refused('added'));
    expect(() => Close(last: DateTime(2026)), refused('last'));
  });

  test('before: a write at least, three reflections at most', () {
    expect(() => Before([]), refused('writes'));
    expect(() => Before([Write('[b]', at(2)), Write('[a]', at(1))]), refused('writes'));
    final r = Reflection(null, at(1));
    expect(() => Before([Write('[a]', at(1))], reflections: [r, r, r, r]), refused('reflections'));
    expect(Before([Write('[a]', at(1))], reflections: [r, r, r]).reflections, hasLength(3));
  });

  test('the band: a failed press has none; a series, its lens', () {
    expect(Band().press, isNull);
    expect(Band(pressFailed: true).pressFailed, isTrue);
    expect(() => Band(press: '[p]', pressFailed: true), refused('pressFailed'));
    expect(() => Band(press: ' '), refused('press'));
    expect(() => Series(-1, '[s]'), refused('lens'));
    expect(() => Series(0, ''), refused('text'));
    expect(Band(cap: true) == Band(), isFalse);
    expect(Band(series: Series(1, '[s]')) == Band(series: Series(2, '[s]')), isFalse);
  });

  test("the close's lists cannot be changed in place", () {
    final c = full();
    expect(() => c.asked.add(Asked(AskKind.waking)), throwsUnsupportedError);
    expect(() => c.writes.add(Write('[z]', at(9))), throwsUnsupportedError);
    expect(() => c.reflections.add(Reflection(null, at(9))), throwsUnsupportedError);
    expect(() => c.marks.add(Mark(0, 0, 1)), throwsUnsupportedError);
    expect(() => c.reflections.first.quotes.add(Quote(SourceList.dreams, 0, 0, 1)), throwsUnsupportedError);
    expect(() => before().writes.add(Write('[z]', at(9))), throwsUnsupportedError);
    expect(() => before().reflections.add(Reflection(null, at(9))), throwsUnsupportedError);
  });

  // Each damage to a version-5 file: the night reads as null, never
  // throwing, and nothing is guessed or repaired.
  test('a damaged band, close or before decodes to null', () {
    final good = fields(whole());
    final cases = <void Function(Map<String, Object?> c)>[
      // The band.
      (j) => j['band'] = '[x]',
      (j) => j['band'] = <Object?>[],
      (j) => (j['band']! as Map).remove('cap'),
      (j) => (j['band']! as Map)['extra'] = 1,
      (j) => (j['band']! as Map)['press'] = '',
      (j) => (j['band']! as Map)['press'] = 7,
      (j) => (j['band']! as Map)['pressFailed'] = true,
      (j) => (j['band']! as Map)['pressFailed'] = null,
      (j) => (j['band']! as Map)['cap'] = 'no',
      (j) => (j['band']! as Map)['series'] = '[s]',
      (j) => (j['band']! as Map)['series'] = {'lens': -1, 'text': '[s]'},
      (j) => (j['band']! as Map)['series'] = {'lens': 1.5, 'text': '[s]'},
      (j) => (j['band']! as Map)['series'] = {'lens': 1, 'text': ' '},
      (j) => (j['band']! as Map)['series'] = {'lens': 1},
      (j) => (j['band']! as Map)['series'] = {'lens': 1, 'text': '[s]', 'extra': 1},
      // The close itself.
      (j) => j['close'] = '[x]',
      (j) => j['close'] = <Object?>[],
      (j) => (j['close']! as Map).remove('marks'),
      (j) => (j['close']! as Map)['extra'] = 1,
      (j) => (j['close']! as Map)['met'] = 'yes',
      (j) => (j['close']! as Map)['met'] = null,
      (j) => (j['close']! as Map)['last'] = null,
      (j) => (j['close']! as Map)['last'] = '2026-10-12T09:07:00.000',
      (j) => (j['close']! as Map)['added'] = 'soon',
      (j) => (j['close']! as Map)['added'] = 7,
      // What was asked.
      (j) => (j['close']! as Map)['asked'] = '[x]',
      (j) => (j['close']! as Map)['asked'] = <Object?>[],
      (j) => ((j['close']! as Map)['asked'] as List).add({'kind': 'waking', 'line': null, 'answer': null}),
      (j) => ((j['close']! as Map)['asked'] as List)[0] = {'kind': 'night', 'line': null, 'answer': null},
      (j) => ((j['close']! as Map)['asked'] as List)[0]['kind'] = 'stoodOut',
      (j) => ((j['close']! as Map)['asked'] as List)[0]['kind'] = 0,
      (j) => ((j['close']! as Map)['asked'] as List)[0].remove('line'),
      (j) => ((j['close']! as Map)['asked'] as List)[0]['extra'] = 1,
      (j) => ((j['close']! as Map)['asked'] as List)[1]['line'] = ' ',
      (j) => ((j['close']! as Map)['asked'] as List)[1]['answer'] = '',
      (j) => ((j['close']! as Map)['asked'] as List)[1]['answer'] = 7,
      (j) => ((j['close']! as Map)['asked'] as List)[1] = '[x]',
      // The writes.
      (j) => (j['close']! as Map)['writes'] = '[x]',
      (j) => ((j['close']! as Map)['writes'] as List)[0]['text'] = ' ',
      (j) => ((j['close']! as Map)['writes'] as List)[0]['text'] = null,
      (j) => ((j['close']! as Map)['writes'] as List)[0]['at'] = '2026-10-12T09:01:00.000',
      (j) => ((j['close']! as Map)['writes'] as List)[0]['at'] = 'later',
      (j) => ((j['close']! as Map)['writes'] as List)[0]['at'] = iso(9),
      (j) => ((j['close']! as Map)['writes'] as List)[0].remove('at'),
      (j) => ((j['close']! as Map)['writes'] as List)[0]['extra'] = 1,
      (j) => ((j['close']! as Map)['writes'] as List)[0] = '[a]',
      // The reflections and what they quote.
      (j) => (j['close']! as Map)['reflections'] = '[x]',
      (j) => ((j['close']! as Map)['reflections'] as List).add(((j['close']! as Map)['reflections'] as List)[1]),
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['text'] = '',
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['text'] = 7,
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['at'] = null,
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['at'] = '2026-10-12T09:02:00.000',
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['closedSet'] = null,
      (j) => ((j['close']! as Map)['reflections'] as List)[0].remove('closedSet'),
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['extra'] = 1,
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'] = '[q]',
      (j) => ((j['close']! as Map)['reflections'] as List)[1]['quotes'] =
          ((j['close']! as Map)['reflections'] as List)[0]['quotes'],
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0]['source']['list'] = 'opening',
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0]['source']['index'] = -1,
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0]['source']['index'] = '0',
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0]['source']['extra'] = 1,
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0]['source'] = 'writes',
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0]['start'] = 2,
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0]['start'] = -1,
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0]['end'] = 1.5,
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0].remove('end'),
      (j) => ((j['close']! as Map)['reflections'] as List)[0]['quotes'][0]['extra'] = 1,
      // None unless a response exists: the waking answer is not one.
      (j) {
        final c = j['close']! as Map;
        (c['asked'] as List)[0]['answer'] = null;
        c['writes'] = <Object?>[];
      },
      // Writes only once met.
      (j) => (j['close']! as Map)['met'] = false,
      // The marks.
      (j) => (j['close']! as Map)['marks'] = '[m]',
      (j) => (j['close']! as Map)['marks'] = [{'reading': 3, 'start': 0, 'end': 1}],
      (j) => (j['close']! as Map)['marks'] = [{'reading': 1, 'start': 0, 'end': 1}],
      (j) => (j['close']! as Map)['marks'] = [{'reading': 0, 'start': 0, 'end': 6}],
      (j) => (j['close']! as Map)['marks'] = [{'reading': 0, 'start': 1, 'end': 1}],
      (j) => (j['close']! as Map)['marks'] = [{'reading': 0, 'start': -1, 'end': 1}],
      (j) => (j['close']! as Map)['marks'] = [{'reading': -1, 'start': 0, 'end': 1}],
      (j) => (j['close']! as Map)['marks'] = [{'reading': 0, 'start': 0}],
      (j) => (j['close']! as Map)['marks'] = [{'reading': 0, 'start': 0, 'end': 1, 'extra': 1}],
      (j) => (j['close']! as Map)['marks'] = ['[m]'],
      // Added only once the invitation is asked.
      (j) {
        final c = j['close']! as Map;
        c['asked'] = <Object?>[];
        c['met'] = false;
        c['writes'] = <Object?>[];
        c['reflections'] = <Object?>[];
      },
      // Before.
      (j) => j['before'] = '[x]',
      (j) => (j['before']! as Map)['writes'] = <Object?>[],
      (j) => (j['before']! as Map).remove('reflections'),
      (j) => (j['before']! as Map)['extra'] = 1,
      (j) => ((j['before']! as Map)['writes'] as List)[0]['text'] = '',
      (j) => ((j['before']! as Map)['writes'] as List)[0]['at'] = iso(9),
      (j) => (j['before']! as Map)['reflections'] = [
            for (var i = 0; i < 4; i++) ((j['before']! as Map)['reflections'] as List)[0],
          ],
      (j) => ((j['before']! as Map)['reflections'] as List)[0]['text'] = ' ',
      (j) => ((j['before']! as Map)['reflections'] as List)[0]['quotes'] = [7],
    ];
    for (final (i, damage) in cases.indexed) {
      final json = copy(good);
      damage(json);
      expect(() => decodeNight(bytesOf(json)), returnsNormally, reason: 'case $i');
      expect(decodeNight(bytesOf(json)), isNull, reason: 'case $i');
    }
    expect(decodeNight(bytesOf(good)), whole());
  });

  // The close's later responses (head's message 72): every one kept, no cap and no count, with or without questions.
  test('responses stand without questions, in any number', () {
    final asked = [Asked(AskKind.response, answer: '[r]')];
    final writes = [for (var i = 0; i < 12; i++) Write('[w$i]', at(i))];
    final responses = [for (var i = 0; i < 12; i++) Reflection('[g$i]', at(i, ))];
    final c = Close(asked: asked, met: true, writes: writes, reflections: [Reflection('[f]', at(0))],
        responses: responses, last: at(13));
    expect(c.responses, hasLength(12));
    final n = nightsFromFixtures().first.withReadings(readings).withClose(c);
    final json = (fields(n)['close']! as Map);
    expect(json['questions'], <Object?>[]);
    expect((json['responses'] as List), hasLength(12));
    expect(decodeNight(encodeNight(n)), n);
    // Never more responses than writes.
    expect(() => Close(asked: asked, met: true, writes: writes.take(2).toList(), responses: responses.take(3).toList(),
        last: at(13)), refused('responses'));
  });

  test('the questions: one to three, once met', () {
    final asked = [Asked(AskKind.response)];
    for (final q in [['[a]'], ['[a]', '[b]'], ['[a]', '[b]', '[c]']]) {
      expect(Close(asked: asked, met: true, questions: q, last: at(0)).questions, q);
    }
    expect(() => Close(asked: asked, met: true, questions: ['[a]', '[b]', '[c]', '[d]'], last: at(0)), refused('questions'));
    expect(() => Close(asked: asked, questions: ['[a]'], last: at(0)), refused('questions'));
    expect(() => Close(asked: asked, met: true, questions: ['[a]', ' '], last: at(0)), refused('questions'));
  });

  // grounding_program: a turn marked, or a night that ended with none; one optional key of the close.
  test('grounding is kept and read back whole', () {
    final base = nightsFromFixtures().first.withReadings(readings);
    final asked = [Asked(AskKind.response, answer: '[r]')];
    for (final g in Grounding.values) {
      final c = Close(asked: asked, met: true, grounding: g, last: at(1));
      final n = base.withClose(c);
      expect((fields(n)['close']! as Map)['grounding'], g.name);
      expect(decodeNight(encodeNight(n)), n);
      expect(decodeNight(encodeNight(n))!.close!.grounding, g);
    }
    final none = base.withClose(Close(asked: asked, met: true, last: at(1)));
    expect((fields(none)['close']! as Map).containsKey('grounding'), isFalse);
    expect(() => Close(grounding: Grounding.absent, last: at(0)), refused('grounding'));
    expect(Close(asked: asked, last: at(0)) == Close(asked: asked, grounding: Grounding.offered, last: at(0)), isFalse);
  });

  test('a damaged grounding decodes to null', () {
    final base = nightsFromFixtures().first.withReadings(readings);
    final good = fields(base.withClose(Close(asked: [Asked(AskKind.response)], met: true, grounding: Grounding.absent, last: at(1))));
    for (final bad in <Object?>['offered ', 'present', 7, null, true]) {
      final json = copy(good);
      (json['close']! as Map)['grounding'] = bad;
      expect(decodeNight(bytesOf(json)), isNull, reason: '$bad');
    }
    expect(decodeNight(bytesOf(good)), isNotNull);
  });

  // Head's message 73: a reading keeps the concepts it listed, one optional key beside `dream`; a file without it
  // reads with none, counted.
  test('a reading keeps its concepts and its dream, each optional', () {
    final listed = [
      Reading(0, '[a]', dream: 0, concepts: ['[k1]', '[k2]']),
      Reading(1, '[b]', concepts: ['[k3]']),
      Reading(2, '[c]', dream: 1),
    ];
    final n = nightsFromFixtures().first.withReadings(listed);
    final json = (fields(n)['readings']! as List);
    expect(json[0]['concepts'], ['[k1]', '[k2]']);
    expect(json[1].containsKey('concepts'), isTrue);
    expect(json[2].containsKey('concepts'), isFalse);
    expect(json[1].containsKey('dream'), isFalse);
    final back = decodeNight(encodeNight(n))!;
    expect(back, n);
    expect(back.readings, hasLength(3));
    expect([for (final r in back.readings!) r.concepts.length], [2, 1, 0]);
    // A file written before concepts came reads whole, with none.
    final before = copy(fields(n));
    for (final r in before['readings']! as List) {
      (r as Map).remove('concepts');
    }
    final old = decodeNight(bytesOf(before))!;
    expect(old.readings, hasLength(3));
    expect(old.readings!.every((r) => r.concepts.isEmpty), isTrue);
    expect([for (final r in old.readings!) r.text], ['[a]', '[b]', '[c]']);
    expect(() => Reading(0, '[a]', concepts: [' ']), refused('concepts'));
  });

  test('readings that differ in their concepts differ', () {
    expect(Reading(0, '[a]', concepts: ['[k]']) == Reading(0, '[a]'), isFalse);
    expect(Reading(0, '[a]', concepts: ['[k]']), Reading(0, '[a]', concepts: ['[k]']));
  });

  test('damaged concepts decode to null', () {
    final n = nightsFromFixtures().first.withReadings([Reading(0, '[a]', concepts: ['[k1]'])]);
    for (final bad in <Object?>['[k]', [7], [''], [' '], <Object?>[], null, {'a': 1}]) {
      final json = copy(fields(n));
      ((json['readings']! as List)[0] as Map)['concepts'] = bad;
      expect(decodeNight(bytesOf(json)), isNull, reason: '$bad');
    }
  });

  test('a close as the dreamer leaves it partway reads whole', () {
    final n = nightsFromFixtures().first.withReadings(readings);
    for (final c in [
      Close(last: at(0)),
      Close(asked: [Asked(AskKind.response, answer: '[r]')], last: at(1)),
      Close(asked: [Asked(AskKind.response), Asked(AskKind.night), Asked(AskKind.waking)], added: at(2), last: at(2)),
    ]) {
      expect(decodeNight(encodeNight(n.withClose(c)))!.close, c);
    }
    final only = nightsFromFixtures().first.withReadings([Reading(1, '[no]', kind: ReadingKind.decline)]);
    expect(decodeNight(encodeNight(only.withClose(Close(last: at(0))))), only.withClose(Close(last: at(0))));
  });
}
