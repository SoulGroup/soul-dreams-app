// The dates that return from earlier nights, written as people say them in the night's language (head's message 68;
// server/src/returning.ts, spokenDate): letters, digits and spaces, forty characters at most, never an ISO date.
// Every night here is invented (R2).
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/returning.dart';
import 'package:souldreams/words/lines.g.dart' show Lang;

import '../fixtures.dart';

// What the server takes of a date (returning.ts, spokenDate), as a pattern.
final _spoken = RegExp(r'^[\p{L}\p{N}][\p{L}\p{N} ]*$', unicode: true);
final _iso = RegExp(r'\d{4}-\d{2}-\d{2}');

bool _server(String d) => d.length <= 40 && _spoken.hasMatch(d) && !_iso.hasMatch(d) && !d.endsWith(' ');

void main() {
  setUpAll(() => initializeDateFormatting());

  // An earlier night whose conversation kept 'fox' among its images.
  Night earlier(Night tonight, String id, List<String> dreams, int year, int month, int day, {List<String> images = const ['fox']}) =>
      Night(
        id: id * 32,
        firstRecorded: DateTime.utc(year, month, day, 6),
        date: (year: year, month: month, day: day),
        closes: DateTime.utc(year, month, day, 20),
        lang: tonight.lang,
        dreams: dreams,
        readings: [Reading(0, '[reading]')],
        talk: Talk(alongside: Alongside(images: images)),
      );

  Night tonightOf(Lang lang) =>
      nightsFromFixtures().firstWhere((n) => n.lang == lang).withEntries([const Told('a Fox by the door')]);

  group('spokenDate', () {
    test('English: the day, then the month by name', () {
      expect(spokenDate((year: 2026, month: 12, day: 3), Lang.en, 2026), '3 December');
      expect(spokenDate((year: 2026, month: 1, day: 21), Lang.en, 2026), '21 January');
    });

    test('Swedish: the day, then the month by name, in Swedish', () {
      expect(spokenDate((year: 2026, month: 12, day: 3), Lang.sv, 2026), '3 december');
      expect(spokenDate((year: 2026, month: 5, day: 21), Lang.sv, 2026), '21 maj');
    });

    test('the year follows only where it is not the night\'s own', () {
      expect(spokenDate((year: 2025, month: 12, day: 3), Lang.en, 2026), '3 December 2025');
      expect(spokenDate((year: 2025, month: 12, day: 3), Lang.sv, 2026), '3 december 2025');
      expect(spokenDate((year: 2026, month: 12, day: 3), Lang.en, 2026), isNot(contains('2026')));
    });

    test('every day of two years is what the server takes', () {
      for (final lang in Lang.values) {
        for (var d = DateTime.utc(2025); d.year < 2027; d = d.add(const Duration(days: 1))) {
          final said = spokenDate((year: d.year, month: d.month, day: d.day), lang, 2026);
          expect(_server(said), isTrue, reason: '${lang.name} $said');
        }
      }
    });
  });

  group('returningFor writes each date as people say it', () {
    test('English night: no ISO date reaches the request', () {
      final n = tonightOf(Lang.en);
      final back = returningFor(n, [
        earlier(n, 'a', ['a fox at the gate'], 2026, 9, 3),
        earlier(n, 'b', ['the fox again'], 2025, 9, 3),
      ]);
      expect(returningJson(back), [
        {'word': 'fox', 'dates': ['3 September', '3 September 2025']},
      ]);
      for (final r in back) {
        for (final d in r.dates) {
          expect(_server(d), isTrue, reason: d);
        }
      }
    });

    test('Swedish night: the dates in Swedish', () {
      final n = tonightOf(Lang.sv);
      final back = returningFor(n, [earlier(n, 'a', ['en fox vid grinden'], 2026, 9, 3)]);
      expect(returningJson(back), [
        {'word': 'fox', 'dates': ['3 september']},
      ]);
    });

    test('two nights of one day make one date; two years, two', () {
      final n = tonightOf(Lang.en);
      final same = returningFor(n, [
        earlier(n, 'a', ['a fox'], 2026, 9, 3),
        earlier(n, 'b', ['a fox'], 2026, 9, 3),
      ]);
      expect(same.single.dates, ['3 September']);
      final years = returningFor(n, [
        earlier(n, 'a', ['a fox'], 2026, 9, 3),
        earlier(n, 'b', ['a fox'], 2025, 9, 3),
      ]);
      expect(years.single.dates, hasLength(2));
      expect(years.single.dates.toSet(), hasLength(2));
    });

    test('an image tonight does not say does not return', () {
      final n = tonightOf(Lang.en);
      expect(returningFor(n, [earlier(n, 'a', ['a heron'], 2026, 9, 3, images: ['heron'])]), isEmpty);
    });

    test('as spelled on the latest earlier night that holds it', () {
      final n = tonightOf(Lang.en);
      final back = returningFor(n, [
        earlier(n, 'a', ['the FOX'], 2026, 9, 2, images: []),
        earlier(n, 'b', ['a Fox there'], 2026, 9, 3),
      ]);
      expect(back.single.word, 'Fox');
      expect(back.single.dates, ['3 September', '2 September']);
    });

    test('a list kept by an old opening takes part', () {
      final n = tonightOf(Lang.en);
      final old = Night(
        id: 'c' * 32,
        firstRecorded: DateTime.utc(2026, 9, 3, 6),
        date: (year: 2026, month: 9, day: 3),
        closes: DateTime.utc(2026, 9, 3, 20),
        lang: n.lang,
        dreams: ['a fox'],
        opening: Opening(state: {
          'images': [
            {'word': 'fox', 'dream': 1},
          ],
        }),
      );
      expect(returningFor(n, [old]).single.word, 'fox');
      // Deleted, it no longer returns: nothing about recurrence is stored (R11).
      expect(returningFor(n, const []), isEmpty);
    });
  });

  group('what returns', () {
    test('a whole word, as spelled latest, three dates at most', () {
      final n = tonightOf(Lang.en);
      final back = returningFor(n, [
        earlier(n, 'a', ['I met a Fox at the gate.'], 2020, 9, 3),
        earlier(n, 'b', ['A foxlike dream.'], 2020, 9, 5, images: const []),
        earlier(n, 'c', ['the fox again, and the fox'], 2020, 9, 7),
        earlier(n, 'd', ['Fox.'], 2020, 9, 9),
        earlier(n, 'e', ['FOX!'], 2020, 9, 11),
        earlier(n, 'f', ['a foxlike thing, no more'], 2020, 9, 12, images: const []),
        earlier(n, '1', ['an outfox of it'], 2020, 9, 13, images: const []),
      ]);
      expect(returningJson(back), [
        {'word': 'FOX', 'dates': ['11 September 2020', '9 September 2020', '7 September 2020']},
      ]);
    });

    test('a night recorded after tonight is not an earlier night', () {
      final n = tonightOf(Lang.en);
      final later = earlier(n, 'c', ['a fox again'], n.firstRecorded.year + 1, 1, 1);
      expect(returningFor(n, [later]), isEmpty);
      expect(returningFor(n, [later, earlier(n, 'a', ['a fox'], 2020, 9, 3)]).single.dates, ['3 September 2020']);
    });

    test('at most ten words return, each date once', () {
      final words = [for (var i = 0; i < 12; i++) 'word${String.fromCharCode(97 + i)}'];
      final n = tonightOf(Lang.en).withEntries([Told(words.join(' '))]);
      // Two earlier nights of one day hold every word: one date each.
      final back = returningFor(n, [
        earlier(n, 'a', [words.join(' ')], 2020, 9, 3, images: words),
        earlier(n, 'b', [words.join(' ')], 2020, 9, 3, images: words),
      ]);
      expect([for (final r in back) r.word], words.take(10));
      expect(back.every((r) => r.dates.length == 1), isTrue);
    });
  });
}
