// The night's three calls, in plain Dart (D213;
// docs/plans/one-conversation.md §2): /mirror cleans the telling,
// /correction turns what the dreamer said at the mirror into operations, and
// /night takes one turn of the night's conversation and answers with
// questions, readings or a reply. Each is one POST to our server with the
// build's beta key and nothing that names the phone (R4). A failed call is
// tried twice more (`tried`); nothing of a night is ever logged (R3).
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';

import '../core/hosts.dart';
import '../journal/night.dart';
import 'correction.dart';
import 'usage.dart';

/// The server gave no usable answer: its HTTP status, 0 for no answer, -1
/// for an answer not of its shape, -2 for no server or beta key in this
/// build.
final class SendFailure implements Exception {
  const SendFailure(this.status);

  final int status;
}

// A status another try cannot change: no key in the build, a request the
// server refuses, or an error it says will last (422).
const _lasting = {-2, 400, 401, 404, 413, 422};

/// How many times one call is made before the app says it did not go through.
const tries = 3;

/// [call], tried twice more after a failure that may pass, while [again]
/// still says so.
Future<T> tried<T>(Future<T> Function() call, {bool Function()? again}) async {
  for (var made = 1;; made++) {
    try {
      return await call();
    } on SendFailure catch (e) {
      if (made >= tries || _lasting.contains(e.status) || again?.call() == false) rethrow;
    }
  }
}

/// The mirror's answer: the dreams read back, and the call's counts where
/// kept.
typedef MirrorAnswer = ({List<String> dreams, List<ModelUsage>? usage});

/// The correction's answer: the operations, the words the model could not
/// place, and the call's counts where kept.
typedef CorrectionAnswer = ({List<Op> ops, String unapplied, List<ModelUsage>? usage});

/// One reading as answered: its tradition's place among the twelve, its
/// words and the dreamer's own words it stands on.
typedef Answered = ({int lens, String text, List<String> standsOn});

/// What the night answered.
@immutable
sealed class NightAnswer {
  const NightAnswer({required this.instruction, this.usage});

  /// The first eight characters of the instruction's fingerprint; empty from
  /// a stand-in.
  final String instruction;
  final List<ModelUsage>? usage;
}

final class Asks extends NightAnswer {
  const Asks(this.questions, {required super.instruction, super.usage});

  final List<String> questions;
}

final class Reads extends NightAnswer {
  const Reads(
    this.readings, {
    this.across = '',
    this.back = const [],
    this.images = const [],
    this.scenery,
    required super.instruction,
    super.usage,
  });

  final List<Answered> readings;
  final String across;
  final List<String> back;
  final List<String> images;
  final Scenery? scenery;
}

final class Replies extends NightAnswer {
  const Replies(this.reply, {required super.instruction, super.usage});

  final String reply;
}

/// What the night sends our server.
final class NightSend {
  const NightSend({required this.mirror, required this.night, this.correct});

  final Future<MirrorAnswer> Function(Map<String, Object?> body) mirror;
  final Future<NightAnswer> Function(Map<String, Object?> body) night;

  /// The correction at the mirror; null where a build has none.
  final Future<CorrectionAnswer> Function(Map<String, Object?> body)? correct;
}

/// The wait for an answer: our server allows one request to the model 240
/// seconds, inside its own five minutes.
const answerWait = Duration(seconds: 290);
const _connectWait = Duration(seconds: 30);
final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');

/// Sends [body] to [path] on [server] with the beta key; completes with the
/// answer's JSON (200). Not 200: its status; no answer within [wait]
/// (connecting within 30 seconds): 0; not JSON: -1.
Future<Object?> postJson(
  Uri server,
  String path,
  String betaKey,
  Map<String, Object?> body, {
  Duration wait = answerWait,
}) async {
  final client = HttpClient()
    ..userAgent = null
    ..connectionTimeout = _connectWait;
  final String answer;
  try {
    final bytes = utf8.encode(jsonEncode(body));
    final request = await client.postUrl(server.resolve(path)).timeout(wait);
    request.headers.set(HttpHeaders.authorizationHeader, 'Bearer $betaKey');
    request.headers.contentType = ContentType.json;
    request.contentLength = bytes.length;
    request.add(bytes);
    final reply = await request.close().timeout(wait);
    if (reply.statusCode != 200) throw SendFailure(reply.statusCode);
    try {
      answer = await utf8.decodeStream(reply).timeout(wait);
    } on FormatException {
      throw const SendFailure(-1);
    }
  } on SendFailure {
    rethrow;
  } on Object {
    throw const SendFailure(0);
  } finally {
    client.close(force: true);
  }
  try {
    return jsonDecode(answer);
  } on FormatException {
    throw const SendFailure(-1);
  }
}

Map<String, Object?> _object(Object? x, Set<String> keys) =>
    x is Map<String, Object?> && setEquals(x.keys.toSet(), keys) ? x : throw const SendFailure(-1);

bool _text(Object? x) => x is String && x.trim().isNotEmpty;

List<String> _texts(Object? x) =>
    x is List<Object?> && x.every(_text) ? x.cast<String>() : throw const SendFailure(-1);

List<ModelUsage> _calls(Object? x, UsageRoute route, bool strict) =>
    usageOf(x, route, strict: strict) ?? (throw const SendFailure(-1));

/// Sends [body] to [server]'s /mirror; completes with the read-back. A usage
/// not whole fails it only when [strictUsage] (usage.dart).
Future<MirrorAnswer> postMirror(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async {
  final json = _object(await postJson(server, 'mirror', betaKey, body), const {'dreams', 'usage'});
  final dreams = _texts(json['dreams']);
  if (dreams.isEmpty) throw const SendFailure(-1);
  return (dreams: dreams, usage: _calls(json['usage'], UsageRoute.mirror, strictUsage));
}

/// Sends [body] to [server]'s /correction; completes with the operations as
/// given, the words left and the call. An answer of another shape, a
/// malformed operation included, is -1 (the server never sends one).
Future<CorrectionAnswer> postCorrection(Uri server, String betaKey, Map<String, Object?> body,
    {bool strictUsage = true}) async {
  final json = _object(await postJson(server, 'correction', betaKey, body), const {'ops', 'unapplied', 'usage'});
  final list = json['ops'];
  final unapplied = json['unapplied'];
  if (list is! List<Object?> || unapplied is! String) throw const SendFailure(-1);
  final ops = [for (final o in list) opFromJson(o)];
  if (ops.contains(null)) throw const SendFailure(-1);
  return (ops: ops.cast<Op>(), unapplied: unapplied, usage: _calls(json['usage'], UsageRoute.correction, strictUsage));
}

List<Answered> _readings(Object? x) {
  if (x is! List<Object?> || x.isEmpty || x.length > maxReadings) throw const SendFailure(-1);
  return [
    for (final r in x)
      if (_object(r, const {'lens', 'text', 'standsOn'}) case {'lens': final int lens, 'text': final String text, 'standsOn': final Object? on}
          when lens >= 0 && text.trim().isNotEmpty)
        (lens: lens, text: text, standsOn: _texts(on))
      else
        throw const SendFailure(-1),
  ];
}

/// The answer in [json], as our server gives one turn of a night.
NightAnswer nightAnswerOf(Object? json, {bool strictUsage = true}) {
  final top = _object(json, const {'answer', 'instruction', 'usage'});
  final instruction = top['instruction'];
  if (instruction is! String) throw const SendFailure(-1);
  final usage = _calls(top['usage'], UsageRoute.night, strictUsage);
  final x = top['answer'];
  switch (x is Map<String, Object?> ? x['kind'] : null) {
    case 'questions':
      final questions = _texts(_object(x, const {'kind', 'questions'})['questions']);
      if (questions.isEmpty) throw const SendFailure(-1);
      return Asks(questions, instruction: instruction, usage: usage);
    case 'readings':
      final m = _object(x, const {'kind', 'readings', 'across', 'back', 'images', 'scenery'});
      final across = m['across'];
      final scenery = m['scenery'] == null ? null : Scenery.fromJson(m['scenery']);
      if (across is! String || (m['scenery'] != null && scenery == null)) throw const SendFailure(-1);
      return Reads(
        _readings(m['readings']),
        across: across,
        back: _texts(m['back']),
        images: _texts(m['images']),
        scenery: scenery,
        instruction: instruction,
        usage: usage,
      );
    case 'reply':
      final reply = _object(x, const {'kind', 'reply'})['reply'];
      if (!_text(reply)) throw const SendFailure(-1);
      return Replies(reply! as String, instruction: instruction, usage: usage);
    default:
      throw const SendFailure(-1);
  }
}

/// Sends [body] to [server]'s /night; completes with the answer.
Future<NightAnswer> postNight(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async =>
    nightAnswerOf(await postJson(server, 'night', betaKey, body), strictUsage: strictUsage);

/// Our server, with the build's beta key; with no server or a beta key not of
/// its shape, every call fails (-2). The calls' counts are kept only when
/// [keepUsage]; a usage not whole fails a call only when [strictUsage].
NightSend liveNight({
  required String betaKey,
  String server = Hosts.server,
  bool keepUsage = false,
  bool strictUsage = false,
}) {
  final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);
  Uri at() => on ? Uri.parse(server) : throw const SendFailure(-2);
  List<ModelUsage>? kept(List<ModelUsage>? usage) => keepUsage ? usage : null;
  return NightSend(
    mirror: (body) async {
      final a = await postMirror(at(), betaKey, body, strictUsage: strictUsage);
      return (dreams: a.dreams, usage: kept(a.usage));
    },
    night: (body) async {
      final a = await postNight(at(), betaKey, body, strictUsage: strictUsage);
      return switch (a) {
        Asks() => Asks(a.questions, instruction: a.instruction, usage: kept(a.usage)),
        Reads() => Reads(a.readings,
            across: a.across,
            back: a.back,
            images: a.images,
            scenery: a.scenery,
            instruction: a.instruction,
            usage: kept(a.usage)),
        Replies() => Replies(a.reply, instruction: a.instruction, usage: kept(a.usage)),
      };
    },
    correct: (body) async {
      final a = await postCorrection(at(), betaKey, body, strictUsage: strictUsage);
      return (ops: a.ops, unapplied: a.unapplied, usage: kept(a.usage));
    },
  );
}
