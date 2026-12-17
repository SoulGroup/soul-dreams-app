// The calls' counts in our server's answers (head's message 34), read the
// one way for every route (head's message 48; banked item 176 (a)): in
// SoulDreams Dev a usage record that is not whole fails the call loudly, as
// any answer of the wrong shape does; in any other build it is ignored and
// counted (usageMalformed: the route and how many), and never fails a
// mirror, a turn, a correction, a reading or a reflection.
import '../core/safe_log.dart';
import '../journal/night.dart';

/// The routes whose answers carry calls, numbered as usageMalformed logs them.
enum UsageRoute { mirror, opening, correction, reading, reflection, questions }

/// The calls in [x], an answer's usage for [route]. Whole: every call. Not
/// whole and [strict]: null, so the call fails. Not whole and not strict:
/// the whole calls alone, the others counted (a usage that is not a list
/// counts as one).
List<ModelUsage>? usageOf(Object? x, UsageRoute route, {required bool strict}) {
  final calls = x is List<Object?> ? [for (final c in x) ModelUsage.fromJson(c)] : null;
  final bad = calls == null ? 1 : calls.where((c) => c == null).length;
  if (bad == 0) return calls!.cast<ModelUsage>();
  if (strict) return null;
  SafeLog.event(LogEvent.usageMalformed, [route.index, bad]);
  return [...?calls?.whereType<ModelUsage>()];
}
