// What is written after the readings, in plain Dart (D213;
// docs/plans/one-conversation.md §2): each thing the dreamer writes is kept,
// then /night is asked for a reply, which is kept after it. A reply that fails
// after its two further tries leaves the words kept: it is asked for again
// when the night is opened again, or when the field is sent empty. Add to
// Journal records the close's end. Nothing of a night is logged (R3).
import 'package:flutter/foundation.dart';

import '../core/safe_log.dart';
import '../journal/journal.dart';
import '../journal/night.dart';
import '../journal/night_rules.dart' show isEmptyText;
import '../journal/returning.dart';
import 'conversation.dart';
import 'send.dart';
import 'session.dart' show plusUsage;

/// One read night's writing after its readings.
final class AfterSession extends ChangeNotifier {
  AfterSession({required this.journal, required this.id, required this.send, this.capture, DateTime Function()? now})
      : _now = now ?? journal.now;

  final Journal journal;

  /// The night's id.
  final String id;

  /// How a reply is asked for; null: what is written is kept, none asked.
  final NightSend? send;

  /// Life Context's capture (C159-I item 1), which keeps nothing while Off.
  final Future<int> Function(String night, String text)? capture;

  final DateTime Function() _now;

  Night? _night;
  bool _busy = false;
  bool _waiting = false;
  bool _failed = false;
  bool _closed = false;

  /// The night as last kept.
  Night? get night => _night;

  /// Whether a reply is asked and not yet come.
  bool get waiting => _waiting;

  /// Whether the last reply asked did not come.
  bool get failed => _failed;

  /// Whether Add to Journal shows: until tapped.
  bool get canAdd => _night?.close?.added == null;

  @override
  void dispose() {
    _closed = true;
    super.dispose();
  }

  void _show() {
    if (!_closed) notifyListeners();
  }

  /// Opens the night, and asks again for a reply still owed.
  Future<void> start() async {
    if (!await _refresh()) return;
    _show();
    if (_night?.talk?.unanswered ?? false) await _reply();
  }

  Future<bool> _refresh() async {
    try {
      _night = await journal.night(id);
    } on Object {
      SafeLog.event(LogEvent.closeStartFailed);
      return false;
    }
    return !_closed && _night != null;
  }

  Future<bool> _keep(Talk talk, {List<ModelUsage>? usage}) async {
    final bool there;
    try {
      there = await journal.keepAfter(id, talk, usage: usage);
    } on Object {
      SafeLog.event(LogEvent.closeKeepFailed);
      return false;
    }
    return await _refresh() && there;
  }

  /// One send from the field: [text] kept and replied to; empty, the reply
  /// still owed is asked for again. False when nothing was taken (the words
  /// stay in the field). [kept] is called as soon as the words are kept.
  Future<bool> write(String text, {VoidCallback? kept}) async {
    final n = _night;
    if (_busy || _closed || n == null || !n.hasReading) return false;
    final talk = n.talk ?? Talk();
    if (isEmptyText(text)) {
      if (talk.unanswered) await _reply();
      return false;
    }
    _busy = true;
    var taken = false;
    try {
      var at = _now();
      if (talk.after.isNotEmpty && at.isBefore(talk.after.last.at)) at = talk.after.last.at;
      taken = await _keep(talk.next(after: [...talk.after, After(text, at)]));
    } finally {
      _busy = false;
    }
    if (!taken) return false;
    kept?.call();
    _show();
    await capture?.call(id, text);
    await _reply();
    return true;
  }

  Future<void> _reply() async {
    final send = this.send;
    if (send == null || _busy || _closed) return;
    _busy = true;
    _waiting = true;
    _failed = false;
    _show();
    try {
      final n = _night!;
      final body = turnRequest(n, wantReply, returningFor(n, await journal.newestFirst()));
      final answer = await tried(() async {
        final a = await send.night(body);
        return a is Replies ? a : (throw const SendFailure(-1));
      }, again: () => !_closed);
      if (_closed || !await _refresh()) return;
      final talk = _night!.talk!;
      var at = _now();
      if (at.isBefore(talk.after.last.at)) at = talk.after.last.at;
      await _keep(
        talk.next(after: [...talk.after, After(answer.reply, at, reply: true)], instruction: answer.instruction),
        usage: plusUsage(_night!.usage, answer.usage),
      );
    } on Object catch (e) {
      if (_closed) return;
      SafeLog.event(LogEvent.closeFailed, [1, e is SendFailure ? e.status : -3]);
      _failed = true;
    } finally {
      _busy = false;
      _waiting = false;
      _show();
    }
  }

  /// Add to Journal: the dreamer stays where they are; the close's end is
  /// recorded.
  Future<bool> addToJournal() async {
    final n = _night;
    if (_closed || n == null || !n.hasReading || !canAdd) return false;
    final now = _now();
    final was = n.close;
    final close = Close(
      asked: was == null || was.asked.isEmpty ? [Asked(AskKind.response)] : was.asked,
      met: was?.met ?? false,
      writes: was?.writes ?? const [],
      reflections: was?.reflections ?? const [],
      marks: was?.marks ?? const [],
      added: now,
      last: was == null || now.isAfter(was.last) ? now : was.last,
      questions: was?.questions ?? const [],
      responses: was?.responses ?? const [],
      questionsTries: was?.questionsTries ?? 0,
      grounding: was?.grounding,
    );
    try {
      await journal.keepClose(id, close);
    } on Object {
      SafeLog.event(LogEvent.closeKeepFailed);
      return false;
    }
    final read = await _refresh();
    _show();
    return read;
  }
}
