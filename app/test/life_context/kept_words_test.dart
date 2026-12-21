// What Life Context gives a request (head's messages 72 and 73): the kept sentences word for word with a spoken date,
// tonight's own night never among them, nothing the server would refuse. Invented sentences only (R2).
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/life_context/kept.dart';
import 'package:souldreams/life_context/kept_words.dart';
import 'package:souldreams/words/lines.g.dart';

NightDate day(int y, int m, int d) => (year: y, month: m, day: d);

String id(int i) => i.toRadixString(16).padLeft(32, '0');

Kept kept(int i, String text, {String? night, NightDate? on}) =>
    Kept(id: id(i), night: night ?? id(100 + i), day: on ?? day(2026, 12, 3), text: text);

void main() {
  setUpAll(() => initializeDateFormatting());
  final today = day(2026, 12, 20);

  List<Map<String, Object>> words(Iterable<Kept> k, {String tonight = 'e', Lang lang = Lang.en}) =>
      keptWordsOf(k, tonight: tonight, today: today, lang: lang);

  test('each sentence as kept, its day as people say it', () {
    final out = words([kept(1, '[one]'), kept(2, '[two]', on: day(2025, 7, 9))]);
    expect(out, [
      {'text': '[one]', 'date': '3 December'},
      {'text': '[two]', 'date': '9 July 2025'},
    ]);
    expect(out.every((m) => m.keys.toSet().difference({'text', 'date'}).isEmpty), isTrue);
  });

  test('the date is in the language asked for', () {
    expect(words([kept(1, '[one]')], lang: Lang.sv).single['date'], '3 december');
  });

  test("tonight's own night is never among them", () {
    final mine = id(7);
    final out = words([kept(1, '[a]', night: mine), kept(2, '[b]'), kept(3, '[c]', night: mine)], tonight: mine);
    expect([for (final m in out) m['text']], ['[b]']);
  });

  test('a sentence the server would refuse is left out, not changed', () {
    final long = 'x' * (maxKeptWordLength + 1);
    final edge = 'y' * maxKeptWordLength;
    final out = words([kept(1, long), kept(2, 'two\nlines'), kept(3, 'two\rlines'), kept(4, edge), kept(5, '[ok]')]);
    expect([for (final m in out) m['text']], [edge, '[ok]']);
  });

  test('at most two hundred, the first ones given', () {
    final many = [for (var i = 0; i < maxKeptWords + 5; i++) kept(i, '[s$i]')];
    final out = words(many);
    expect(out.length, maxKeptWords);
    expect(out.first['text'], '[s0]');
    expect(out.last['text'], '[s${maxKeptWords - 1}]');
  });

  test('none, none', () {
    expect(words(const []), isEmpty);
  });

  test('an ISO-looking date never goes; with no date data, none goes', () {
    // The sentences stand; only the way their day is written is missing, so nothing is sent with it in another form.
    final out = words([kept(1, '[one]')]);
    expect(out.single['date'], isNot(matches(RegExp(r'\d{4}-\d{2}-\d{2}'))));
  });
}
