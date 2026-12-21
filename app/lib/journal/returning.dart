// What returns from earlier nights, and the only thing of one that ever leaves the phone (head's messages 65 item 4
// and 66; steps.json's payload_never): a word of tonight's inventory found in an earlier night's dreams, as the
// dreamer spelled it there, and the date or dates of those nights. The phone's own match, made when a request is
// built; nothing about recurrence is stored (R11): delete a night and it no longer returns.
import 'package:intl/intl.dart';

import '../words/lines.g.dart' show Lang;
import 'night.dart';

/// A returning word as the dreamer spelled it on an earlier night, and the dates of the earlier nights that hold it.
typedef Returning = ({String word, List<String> dates});

/// The most words that return in one request, and the most dates each carries.
const maxReturning = 10;
const maxReturningDates = 3;

final _letter = RegExp(r'[\p{L}\p{N}]', unicode: true);

bool _isLetter(String ch) => _letter.hasMatch(ch);

// The dreamer's spelling of [word] in [text] as a whole word (any case, the letters on both sides not part of it), or
// null. The first place it stands.
String? _spelledIn(String word, String text) {
  final low = text.toLowerCase();
  final target = word.toLowerCase();
  if (target.isEmpty || low.length != text.length) return null;
  var at = low.indexOf(target);
  while (at >= 0) {
    final before = at == 0 ? '' : text.substring(at - 1, at);
    final end = at + target.length;
    final after = end >= text.length ? '' : text.substring(end, end + 1);
    if ((before.isEmpty || !_isLetter(before)) && (after.isEmpty || !_isLetter(after))) {
      return text.substring(at, end);
    }
    at = low.indexOf(target, at + 1);
  }
  return null;
}

/// [d] as people say it in [lang] (head's message 68): the day and the month's name as the phone's own date data
/// gives it ("3 December", "3 december"), with the year after it only where it is not [thisYear], the year of the
/// night being asked about. Letters, digits and single spaces, never an ISO date: that is what the server takes.
String spokenDate(NightDate d, Lang lang, int thisYear) {
  final said = DateFormat('d MMMM', lang.name).format(DateTime(d.year, d.month, d.day));
  return d.year == thisYear ? said : '$said ${d.year}';
}

/// The words of [tonight]'s inventory (the images the opening's state kept) found in [others], never in tonight itself:
/// each as spelled in the latest earlier night that holds it, with at most [maxReturningDates] dates, latest first;
/// at most [maxReturning] words, in the inventory's order. Nothing of an earlier night but these. Each date is written
/// as people say it in tonight's language ([spokenDate]); where the phone's date data for that language is not loaded
/// (intl's LocaleDataException), none returns: a date is never sent in another form, and the opening goes on without.
List<Returning> returningFor(Night tonight, Iterable<Night> others) {
  try {
    return _returningFor(tonight, others);
  } on Exception {
    return const [];
  }
}

List<Returning> _returningFor(Night tonight, Iterable<Night> others) {
  final images = tonight.opening?.state?['images'];
  if (images is! List) return const [];
  final words = <String>[
    for (final i in images)
      if (i is Map && i['word'] is String && (i['word'] as String).trim().isNotEmpty) (i['word'] as String).trim(),
  ];
  final earlier = [...others.where((n) => n.firstRecorded.isBefore(tonight.firstRecorded))]
    ..sort((a, b) => b.firstRecorded.compareTo(a.firstRecorded));
  final out = <Returning>[];
  final seen = <String>{};
  for (final word in words) {
    if (out.length >= maxReturning || !seen.add(word.toLowerCase())) continue;
    String? spelled;
    final dates = <String>[];
    for (final n in earlier) {
      final found = n.dreams.map((d) => _spelledIn(word, d)).whereType<String>().firstOrNull;
      if (found == null) continue;
      spelled ??= found;
      final day = spokenDate(n.date, tonight.lang, tonight.date.year);
      if (!dates.contains(day) && dates.length < maxReturningDates) dates.add(day);
    }
    if (spelled != null) out.add((word: spelled, dates: dates));
  }
  return out;
}

/// [returning] as a request holds it.
List<Map<String, Object>> returningJson(List<Returning> returning) => [
  for (final r in returning) {'word': r.word, 'dates': r.dates},
];
