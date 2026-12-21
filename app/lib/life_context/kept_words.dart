// What Life Context gives a request (head's messages 72 and 73; steps.json's payload_never): the dreamer's own kept
// sentences, each word for word with the day it was kept as people say it (journal/returning.dart's `spokenDate`:
// "3 December"), and nothing else of them. The phone sends them to three routes only, N (/reading), U-read (/reflection on a read night) and V (/questions), and
// only while Life Context is on; tonight's own night is never among them. The server refuses the key anywhere else
// (an unread night's /reflection, the opening), and it refuses a line break, a sentence over 600 characters, more than
// 200 sentences and a date that reads as an ISO date; this leaves such a sentence out rather than change one word of
// it. Which sentences are chosen to be kept at all is Life Context's own rule (the Recent window, kept.dart), and the
// Kept longer list stays empty until its choice (Z) is built on the phone. A sentence that tells of a present danger is
// not filtered here: no check of that kind exists on the phone (R9); the model's own instructions never quote one.
// Nothing here logs anything (R3).
import 'package:intl/intl.dart';

import '../journal/night.dart';
import '../journal/returning.dart' show spokenDate;
import '../words/lines.g.dart' show Lang;
import 'kept.dart';

/// The most sentences a request carries, and the longest one (server/src/kept.ts).
const maxKeptWords = 200;
const maxKeptWordLength = 600;

/// [kept] as a request holds them, newest first, the sentences of [tonight] left out and any the server would refuse:
/// each `{text, date}`, nothing else (R4).
List<Map<String, Object>> keptWordsOf(
  Iterable<Kept> kept, {
  required String tonight,
  required NightDate today,
  required Lang lang,
}) {
  final out = <Map<String, Object>>[];
  // Where the phone holds no date data for the language, no date can be written as people say it, and none goes.
  if (!DateFormat.localeExists(lang.name)) return out;
  try {
    for (final k in kept) {
      if (k.night == tonight || k.text.length > maxKeptWordLength || k.text.contains(RegExp(r'[\r\n]'))) continue;
      out.add({'text': k.text, 'date': spokenDate(k.day, lang, today.year)});
      if (out.length == maxKeptWords) break;
    }
  } on Object {
    // The date data was not loaded: a sentence is never sent with a date in another form, so none is sent.
    return [];
  }
  return out;
}
