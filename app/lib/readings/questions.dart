// The close's reflective questions (head's messages 66, 72 and 73): our server's /questions composes up to three, from
// the night and what the dreamer said, or none where its checks refuse them twice (then nothing shows). Read nights
// only; they follow the first response, or the readings where nothing was written. A request carries the night's
// dreams, the readings shown with the concepts each listed (hidden), the dreamer's writes, the first response shown if
// any, whether a turn tonight offered the plain possibility, only what returns from earlier nights as the phone matched
// it (journal/returning.dart) and, with Life Context on, its kept words (life_context/kept_words.dart). Its answer says
// whether one of its questions carries the plain possibility.
import 'package:flutter/foundation.dart';

import '../journal/night.dart';
import '../journal/returning.dart';
import 'close.dart';
import 'readings.dart';
import 'usage.dart';

/// V's answer: its questions (one to three) and whether one of them carries the plain possibility (marked grounding).
typedef QuestionsAnswer = ({List<String> questions, bool grounding});

/// The close's questions for [night], given what returns from earlier nights and Life Context's kept words (none while
/// it is Off), or null for none.
typedef QuestionSource = Future<QuestionsAnswer?> Function(
  Night night,
  List<Returning> returning,
  List<Map<String, Object>> kept,
);

/// The request for [night]'s questions; null for an unread night, one with no dream in words or no reading shown.
/// Where the dreamer wrote nothing, the writes are empty and no reflection is named (head's message 70).
Map<String, Object?>? questionsRequest(
  Night night,
  List<Returning> returning, {
  List<Map<String, Object>> kept = const [],
}) {
  final readings = night.readings;
  final close = night.close;
  if (readings == null || close == null || night.dreams.isEmpty) return null;
  final shown = [for (final r in readings) if (r.kind != ReadingKind.decline) r];
  // The server refuses a night whose readings are all declines or none: it has nothing to draw on.
  if (shown.isEmpty) return null;
  return {
    'lang': night.lang.name,
    'dreams': night.dreams,
    'readings': [
      for (final r in shown)
        {
          'lens': r.lens,
          'text': r.text,
          'kind': r.kind.name,
          if (r.concepts.isNotEmpty) 'concepts': r.concepts,
        },
    ],
    'turns': turnsOf(night.opening ?? Opening()),
    'writes': responseOf(close),
    'reflection': givenOf(close).map((r) => r.text).whereType<String>().firstOrNull,
    if (returning.isNotEmpty) 'returning': returningJson(returning),
    'inventory': inventoryOf(night),
    'grounding_offered': close.grounding == Grounding.offered,
    if (kept.isNotEmpty) 'kept': kept,
  };
}

const _answerKeys = {'questions', 'usage'};

/// Sends [body] to [server]'s /questions; completes with the questions and whether they carry the plain possibility,
/// or null for none (200). A usage not whole fails it only when [strictUsage].
Future<QuestionsAnswer?> postQuestions(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async {
  final json = await postJson(server, 'questions', betaKey, body, wait: chainWait);
  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet().difference({'grounding'}), _answerKeys)) {
    throw const ReadingFailure(-1);
  }
  if (usageOf(json['usage'], UsageRoute.questions, strict: strictUsage) == null) throw const ReadingFailure(-1);
  final grounding = json['grounding'];
  if (json.containsKey('grounding') && grounding is! bool) throw const ReadingFailure(-1);
  final q = json['questions'];
  if (q == null) return null;
  if (q is! List<Object?> || q.isEmpty || q.length > maxRound || q.any((x) => x is! String || x.trim().isEmpty)) {
    throw const ReadingFailure(-1);
  }
  return (questions: [...q.cast<String>()], grounding: grounding == true);
}
