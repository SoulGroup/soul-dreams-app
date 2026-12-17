// The readings, in plain Dart (head's message 33; D155 item 1): one POST to
// our server's /reading with the beta key and the night: its language, its
// dreams told in words and, only while Life Context is on, the sentences it
// keeps (D134; Off sends nothing kept); nothing that names the phone (R4).
// The answer is one to three readings, each a tradition (its place among
// the lens labels, W13) and its words; the band fixed with them (D171: the
// press as shown or null, the series question or null), kept with them in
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
import '../life_context/life_context.dart';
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
const _answerKeys = {'readings', 'band', 'usage'};
const _bandKeys = {'press', 'series'};
const _seriesKeys = {'lens', 'text'};

/// The request for [night]: its language and its dreams in words, with
/// its opening's turns answered when it has an opening (D164 item 2), and
/// [kept] only when given (Life Context on).
Map<String, Object?> requestOf(Night night, List<String>? kept) => {
  'lang': night.lang.name,
  'dreams': night.dreams,
  'turns': ?switch (night.opening) {
    null => null,
    final o => turnsOf(o),
  },
  'kept': ?kept,
  'state': ?night.opening?.state,
  'seed': ?night.seed,
};

/// [opening]'s answered turns, as a request holds them: a round as its numbered questions with their kinds, its
/// acknowledgement and the one answer (head's message 66).
List<Map<String, Object?>> turnsOf(Opening opening) => [
  for (final t in opening.turns)
    if (t.answer != null)
      if (t.kind == TurnKind.round)
        {
          'kind': TurnKind.round.name,
          'questions': [
            for (final (i, q) in t.questions.indexed)
              {'n': i + 1, 'kind': t.kinds.length == t.questions.length ? t.kinds[i] : 'detail', 'question': q},
          ],
          'acknowledgement': t.acknowledgement,
          'answer': t.answer,
        }
      else
        t.toJson(),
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
    final keys = r.keys.toSet()..remove('dream');
    if (!setEquals(keys, _readingKeys) && !setEquals(keys, _composedKeys)) return null;
    final dream = r['dream'];
    if (r.containsKey('dream') && (dream is! int || dream < 0)) return null;
    final lens = r['lens'];
    final text = r['text'];
    final why = r['why'];
    final kind = keys.contains('kind') ? ReadingKind.values.where((k) => k.name == r['kind']).firstOrNull : ReadingKind.reading;
    if (lens is! int || lens < 0 || text is! String || text.isEmpty || kind == null) return null;
    if (why != null && (why is! String || why.trim().isEmpty)) return null;
    readings.add(Reading(lens, text, kind: kind, why: why as String?, dream: dream as int?));
  }
  final arc = readings.indexWhere((r) => r.kind == ReadingKind.arc);
  final others = readings.where((r) => r.kind != ReadingKind.arc).length;
  // None at all is a night read (head's message 42 item 3, D194); an arc stands only beside a reading.
  if ((arc != -1 && arc != readings.length - 1) || (others < 1 && readings.isNotEmpty) || others > maxReadings) return null;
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

/// What Life Context gives a reading (D134): while on, the sentences in
/// the Recent window, word for word; while off, or with none, nothing.
Future<List<String>?> keptFor(LifeContext? life) async {
  if (life == null || !life.on) return null;
  final recent = await life.recent();
  // Off may have come while the sentences were read: nothing goes (D134).
  if (!life.on) return null;
  return [for (final k in recent) k.text];
}

/// Reads a night: its request made at the moment of reading.
final class Reader {
  Reader(this._send, this._kept);

  final SendNight _send;
  final Future<List<String>?> Function() _kept;

  Future<NightAnswer> read(Night night) async => _send(requestOf(night, await _kept()));

  /// What Life Context gives at this moment (D134).
  Future<List<String>?> kept() => _kept();
}
