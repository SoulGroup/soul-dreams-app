// The close's three reflective questions (head's message 66 item 3): after the readings, our server's /questions
// composes three, from the night and what the dreamer said, or none where its checks refuse them twice (then nothing
// shows). Read nights only. A request carries the night's dreams, the readings shown, the dreamer's writes, the first
// reflection shown if any, and only what returns from earlier nights as the phone matched it (journal/returning.dart).
import 'package:flutter/foundation.dart';

import '../journal/night.dart';
import '../journal/returning.dart';
import 'close.dart';
import 'readings.dart';
import 'usage.dart';

/// The close's three questions for [night], given what returns from earlier nights, or null for none.
typedef QuestionSource = Future<List<String>?> Function(Night night, List<Returning> returning);

/// The request for [night]'s questions; null for an unread night or one with no dream in words.
Map<String, Object?>? questionsRequest(Night night, List<Returning> returning) {
  final readings = night.readings;
  final close = night.close;
  if (readings == null || close == null || night.dreams.isEmpty) return null;
  // The server refuses a request with nothing the dreamer said (all invitations passed, no write): none is made.
  final writes = responseOf(close);
  if (writes.isEmpty) return null;
  return {
    'lang': night.lang.name,
    'dreams': night.dreams,
    'readings': [
      for (final r in readings)
        if (r.kind != ReadingKind.decline) {'lens': r.lens, 'text': r.text, 'kind': r.kind.name},
    ],
    'series': ?night.band?.series?.toJson(),
    'turns': turnsOf(night.opening ?? Opening()),
    'writes': writes,
    'reflection': close.reflections.map((r) => r.text).whereType<String>().firstOrNull,
    if (returning.isNotEmpty) 'returning': returningJson(returning),
    'inventory': inventoryOf(night),
  };
}

const _answerKeys = {'questions', 'usage'};

/// Sends [body] to [server]'s /questions; completes with the three questions or null (200). A usage not whole fails
/// it only when [strictUsage].
Future<List<String>?> postQuestions(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async {
  final json = await postJson(server, 'questions', betaKey, body, wait: chainWait);
  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _answerKeys)) throw const ReadingFailure(-1);
  if (usageOf(json['usage'], UsageRoute.questions, strict: strictUsage) == null) throw const ReadingFailure(-1);
  final q = json['questions'];
  if (q == null) return null;
  if (q is! List<Object?> || q.length != maxRound || q.any((x) => x is! String || x.trim().isEmpty)) {
    throw const ReadingFailure(-1);
  }
  return q.cast<String>();
}
