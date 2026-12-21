// The readings, in plain Dart (head's message 33; D155 item 1): one POST to
// our server's /reading with the beta key and the night: its language, its
// dreams told in words and, only while Life Context is on, the sentences it
// keeps with the day each was kept (head's messages 72 and 73: N is the first
// of three routes that take them, U-read and V the others; Off sends no key
// at all, and tonight's own night is never among them); nothing that names the
// phone (R4). The answer is one to three readings, each a tradition (its place
// among the lens labels, W13), its words and the names of the concepts it
// listed (hidden, kept with it, sent back to V and U-read); the band fixed
// with them (D171: the press as shown or null, the series question or null:
// the screens show neither now), kept with them in
// one keep; and each model call's counts and cost
// (head's message 34), kept beside the readings only in the builds that keep
// them (SoulDreams Dev; the founder's, later). With an opening (D164 item
// 2), the request holds its turns answered. Start Interpretation's session
// (opening.dart) asks for them and keeps them. Nothing of a night is ever
// logged (R3). SoulDreams Dev only; until the instructions come, our server
// answers with its stand-in.
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';

import '../core/hosts.dart';
import '../journal/night.dart';
import '../words/lines.g.dart' show Lang;
import 'usage.dart';

/// The server gave no readings: its HTTP status, 0 for no answer, -1 for an
/// answer that is not none to three whole readings, -2 for no server or beta
/// key in this build.
final class ReadingFailure implements Exception {
  const ReadingFailure(this.status);

  final int status;
}

/// A night's answer: its readings, the band fixed with them (D171), and
/// its calls' counts where kept.
typedef NightAnswer = ({List<Reading> readings, Band band, List<ModelUsage>? usage});

/// Sends one night's request; completes with its answer.
typedef SendNight = Future<NightAnswer> Function(Map<String, Object?> body);

const _wait = Duration(seconds: 30);

/// The wait for an answer the server composes in several model calls, each
/// with its check (D182; the orchestration plan's question 15): the mirror
/// with its lines, a turn of the opening, the readings' chain, a
/// reflection; inside the Cohort 0 function's five minutes.
const chainWait = Duration(seconds: 290);
final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');
const _readingKeys = {'lens', 'text'};
const _composedKeys = {'lens', 'text', 'kind', 'why'};
// A reading may also name its dream and the concepts it listed.
const _optionalKeys = {'dream', 'concepts'};
const _answerKeys = {'readings', 'band', 'usage'};
const _bandKeys = {'press', 'series'};
const _seriesKeys = {'lens', 'text'};

/// The request for [night]: its language and its dreams in words, with
/// its opening's turns answered when it has an opening (D164 item 2), and
/// [kept]: Life Context's kept words (life_context/kept_words.dart), given
/// only while it is on, so the key is left out when there are none (head's
/// message 73: N is one of the three steps that take them).
Map<String, Object?> requestOf(Night night, {List<Map<String, Object>> kept = const []}) => {
  'lang': night.lang.name,
  'dreams': night.dreams,
  if (kept.isNotEmpty) 'kept': kept,
  'turns': ?switch (night.opening) {
    null => null,
    final o => turnsOf(o),
  },
  'state': ?night.opening?.state,
  'seed': ?night.seed,
};

/// [opening]'s answered round turns, as a request holds them: a round as its numbered questions with their kinds, its
/// acknowledgement and the one answer (head's message 66). The server takes rounds only (turns.ts), so a stored turn
/// of an older kind is not sent.
List<Map<String, Object?>> turnsOf(Opening opening) => [
  for (final t in opening.turns)
    if (t.answer != null && t.kind == TurnKind.round)
      {
        'kind': TurnKind.round.name,
        'questions': [
          for (final (i, q) in t.questions.indexed)
            {'n': i + 1, 'kind': t.kinds.length == t.questions.length ? t.kinds[i] : 'detail', 'question': q},
        ],
        'acknowledgement': t.acknowledgement,
        'answer': t.answer,
      },
];

// The band in [x] (D171): the press, a string or null; the series
// question, its lens and words or null; nothing else. Null when misshapen.
Band? _bandOf(Object? x) {
  if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _bandKeys)) return null;
  final press = x['press'];
  final s = x['series'];
  if (press is! String? || press != null && press.trim().isEmpty) return null;
  Series? series;
  if (s != null) {
    if (s is! Map<String, Object?> || !setEquals(s.keys.toSet(), _seriesKeys)) return null;
    final lens = s['lens'];
    final text = s['text'];
    if (lens is! int || lens < 0 || text is! String || text.trim().isEmpty) return null;
    series = Series(lens, text);
  }
  return Band(press: press, series: series);
}

// The answer in [json], or null when it is not none to three whole readings,
// a whole band and its calls (usage.dart; [strict] as there).
NightAnswer? _answerOf(Object? json, {required bool strict}) {
  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _answerKeys)) return null;
  final band = _bandOf(json['band']);
  if (band == null) return null;
  final usage = usageOf(json['usage'], UsageRoute.reading, strict: strict);
  if (usage == null) return null;
  final list = json['readings'];
  if (list is! List<Object?>) return null;
  final readings = <Reading>[];
  for (final r in list) {
    // A composed reading (the orchestration, D183) names its kind and its
    // why-line; the stand-in's has neither and is a reading.
    if (r is! Map<String, Object?>) return null;
    // The dream a reading is about, where the server names it (the label of a night of several dreams).
    final keys = r.keys.toSet().difference(_optionalKeys);
    if (!setEquals(keys, _readingKeys) && !setEquals(keys, _composedKeys)) return null;
    final dream = r['dream'];
    if (r.containsKey('dream') && (dream is! int || dream < 0)) return null;
    final listed = r['concepts'];
    if (r.containsKey('concepts') &&
        (listed is! List<Object?> || listed.length > 40 || listed.any((c) => c is! String || c.trim().isEmpty))) {
      return null;
    }
    final lens = r['lens'];
    final text = r['text'];
    final why = r['why'];
    // The arc is gone from the server (message 73): a reading or a decline, nothing else.
    final kind = keys.contains('kind')
        ? [ReadingKind.reading, ReadingKind.decline].where((k) => k.name == r['kind']).firstOrNull
        : ReadingKind.reading;
    if (lens is! int || lens < 0 || text is! String || text.isEmpty || kind == null) return null;
    if (why != null && (why is! String || why.trim().isEmpty)) return null;
    readings.add(Reading(lens, text,
        kind: kind, why: why as String?, dream: dream as int?, concepts: [...?(listed as List<Object?>?)?.cast<String>()]));
  }
  // None at all is a night read (head's message 42 item 3, D194); more than three is not an answer.
  if (readings.length > maxReadings) return null;
  return (readings: readings, band: band, usage: usage);
}

/// Sends [body] to [server]'s /reading; completes with the answer (200). A
/// usage not whole fails it only when [strictUsage] (usage.dart).
Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async =>
    _answerOf(await postJson(server, 'reading', betaKey, body, wait: chainWait), strict: strictUsage) ??
    (throw const ReadingFailure(-1));

/// Sends [body] to [path] on [server] with the beta key; completes with
/// the answer's JSON (200). Not 200: its status; no answer within [wait]
/// (connecting within 30 seconds): 0; not JSON: -1.
Future<Object?> postJson(
  Uri server,
  String path,
  String betaKey,
  Map<String, Object?> body, {
  Duration wait = _wait,
}) async {
  final client = HttpClient()
    ..userAgent = null
    ..connectionTimeout = _wait;
  final String answer;
  try {
    final bytes = utf8.encode(jsonEncode(body));
    final request = await client.postUrl(server.resolve(path)).timeout(wait);
    request.headers.set(HttpHeaders.authorizationHeader, 'Bearer $betaKey');
    request.headers.contentType = ContentType.json;
    request.contentLength = bytes.length;
    request.add(bytes);
    final reply = await request.close().timeout(wait);
    if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);
    try {
      answer = await utf8.decodeStream(reply).timeout(wait);
    } on FormatException {
      throw const ReadingFailure(-1);
    }
  } on ReadingFailure {
    rethrow;
  } on Object {
    throw const ReadingFailure(0);
  } finally {
    client.close(force: true);
  }
  try {
    return jsonDecode(answer);
  } on FormatException {
    throw const ReadingFailure(-1);
  }
}

/// SoulDreams Dev's own: our server, with the build's beta key; with no
/// server or a beta key not of its shape, every reading fails (-2). The
/// calls' counts are kept only when [keepUsage] (head's message 34); a
/// usage not whole fails it only when [strictUsage] (SoulDreams Dev's).
SendNight liveReading({
  required String betaKey,
  String server = Hosts.server,
  bool keepUsage = false,
  bool strictUsage = false,
}) {
  final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);
  return (body) async {
    if (!on) throw const ReadingFailure(-2);
    final answer = await postReading(Uri.parse(server), betaKey, body, strictUsage: strictUsage);
    return keepUsage ? answer : (readings: answer.readings, band: answer.band, usage: null);
  };
}

/// Where a reading gets Life Context's kept words for a night: its id and its language in; none, an empty list, or
/// the words out (life_context/life_context.dart `words`).
typedef KeptSource = Future<List<Map<String, Object>>> Function(String night, Lang lang);

/// Reads a night: its request made at the moment of reading, with the kept words [kept] gives while Life Context is
/// on (head's message 73), never tonight's own night's.
final class Reader {
  Reader(this._send, {this.kept});

  final SendNight _send;
  final KeptSource? kept;

  Future<NightAnswer> read(Night night) async => _send(requestOf(night, kept: await _words(night)));

  // The kept words for [night]; none where there is no source, Life Context is Off, or the source fails.
  Future<List<Map<String, Object>>> _words(Night night) async {
    try {
      return await kept?.call(night.id, night.lang) ?? const [];
    } on Object {
      return const [];
    }
  }
}
