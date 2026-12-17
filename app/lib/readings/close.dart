// The close, in plain Dart (D171; close-spec §1, §2, §4; main-path.md, The
// Readings & Close). A read night, full or thin alike: the three
// invitations in their order (the dreamer's response, what they make of the
// night, the waking life), one send each its answer, Next moving on with
// none; nothing passes over the last but a send or Next, which is met; then
// the space, each send a write and a hand-over. Add to Journal from the
// waking invitation on, once. The reflections: the first once met, if the
// dreamer gave any response (H6), then one per hand-over, three at most;
// the app's part ends at the dreamer's last action plus 24 hours, at Add to
// Journal, or at the third, after which a write is still kept and nothing
// engages with it. An unread night has only its space: up to three
// reflections on its writes alone, kept as what was written before; once
// read, that stays and the close has its own three.
//
// Every answer and write is kept in the night before any call, so a failure
// loses nothing; each reflection is kept when it comes, as given. A failed
// reflection, or one the server left out (D197), shows nothing and spends
// nothing; the next hand-over carries its writes (Q9). /reflection gets the whitelist its kind allows and
// nothing else (H8, H11, R4): never the waking answer, the opening's turns,
// the press, what was written before a read night, Life Context's kept
// words, a name, a date or an id. Life Context's capture, which keeps
// nothing while Off, gets the dreamer's own words as each is kept
// (C159-I item 1), never the app's. Nothing of a night is logged (R3).
// SoulDreams Dev only; until the instructions come, our server answers
// with its stand-in.
import 'package:flutter/foundation.dart';

import '../core/hosts.dart';
import '../core/safe_log.dart';
import '../journal/journal.dart';
import '../journal/night.dart';
import '../journal/night_rules.dart' show isEmptyText;
import '../journal/returning.dart';
import 'readings.dart';
import 'questions.dart';
import 'usage.dart';

/// A reflection's answer: its paragraph, null where there was nothing to
/// respond to (shown nothing, and not one of the three: message 63), which
/// quotes nothing; the sites it quotes; the call's counts where kept; and
/// whether it was left out (D197): composed twice on the server and failed
/// both times, so there is no paragraph and no W22, and none is given.
typedef ReflectAnswer = ({String? text, List<Quote> quotes, List<ModelUsage>? usage, bool leftOut});

/// Sends one hand-over's request; completes with its reflection.
typedef ReflectSend = Future<ReflectAnswer> Function(Map<String, Object?> body);

const _answerKeys = {'reflection', 'left_out', 'usage'};
const _reflectionKeys = {'text', 'quotes'};
const _siteKeys = {'source', 'start', 'end'};
const _sourceKeys = {'list', 'index'};
final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');

/// How long after the dreamer's last action the app's part lasts.
const closeLapse = Duration(hours: 24);

// The texts [body] sent in [list]: its dreams, its writes, or its
// readings' words.
List<String> _sent(Map<String, Object?> body, SourceList list) => [
      for (final x in body[list.name] is List<Object?> ? body[list.name] as List<Object?> : const <Object?>[])
        switch (x) {
          final String text => text,
          {'text': final String text} => text,
          _ => '',
        },
    ];

// The site in [x], inside a text [body] sent; null when it is not one.
Quote? _siteOf(Object? x, Map<String, Object?> body) {
  if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _siteKeys)) return null;
  final source = x['source'];
  if (source is! Map<String, Object?> || !setEquals(source.keys.toSet(), _sourceKeys)) return null;
  final list = SourceList.values.where((v) => v.name == source['list']).firstOrNull;
  final index = source['index'];
  final start = x['start'];
  final end = x['end'];
  if (list == null || index is! int || start is! int || end is! int) return null;
  final texts = _sent(body, list);
  if (index < 0 || index >= texts.length || start < 0 || end <= start || end > texts[index].length) return null;
  return Quote(list, index, start, end);
}

// The answer in [json] to [body], or null when it is not a whole
// reflection or the empty case, and its calls (usage.dart; [strict] as there).
ReflectAnswer? _reflectionOf(Object? json, Map<String, Object?> body, {required bool strict}) {
  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _answerKeys)) return null;
  final usage = usageOf(json['usage'], UsageRoute.reflection, strict: strict);
  if (usage == null) return null;
  final r = json['reflection'];
  final left = json['left_out'];
  if (left is! bool || left && r != null) return null;
  if (r == null) return (text: null, quotes: const <Quote>[], usage: usage, leftOut: left);
  if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(), _reflectionKeys)) return null;
  final text = r['text'];
  final sites = r['quotes'];
  if (text is! String || text.trim().isEmpty || sites is! List<Object?>) return null;
  final quotes = [for (final q in sites) _siteOf(q, body)];
  if (quotes.contains(null)) return null;
  return (text: text, quotes: quotes.cast<Quote>(), usage: usage, leftOut: false);
}

/// Sends [body] to [server]'s /reflection; completes with the reflection
/// or the empty case (200). A usage not whole fails it only when
/// [strictUsage] (usage.dart).
Future<ReflectAnswer> postReflection(
  Uri server,
  String betaKey,
  Map<String, Object?> body, {
  bool strictUsage = true,
}) async =>
    _reflectionOf(await postJson(server, 'reflection', betaKey, body, wait: chainWait), body, strict: strictUsage) ??
    (throw const ReadingFailure(-1));

/// SoulDreams Dev's own: our server, with the build's beta key; with no
/// server or a beta key not of its shape, every reflection fails (-2). The
/// call's counts are given only when [keepUsage]; a usage not whole fails
/// it only when [strictUsage] (SoulDreams Dev's; usage.dart).
ReflectSend liveReflection({
  required String betaKey,
  String server = Hosts.server,
  bool keepUsage = false,
  bool strictUsage = false,
}) {
  final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);
  return (body) async {
    if (!on) throw const ReadingFailure(-2);
    final a = await postReflection(Uri.parse(server), betaKey, body, strictUsage: strictUsage);
    return keepUsage ? a : (text: a.text, quotes: a.quotes, usage: null, leftOut: a.leftOut);
  };
}

/// A read night's response (B7), in order: the answers to the first two
/// invitations, then the space's writes. Never the waking answer.
List<String> responseOf(Close close) => [
      for (final a in close.asked)
        if (a.kind != AskKind.waking && a.answer != null) a.answer!,
      for (final w in close.writes) w.text,
    ];

// This hand-over's first write: after the last reflection given, the
// [answers] (all before it) and the writes no later than it are behind.
int _from(int answers, List<Write> writes, List<Reflection> given) {
  if (given.isEmpty) return 0;
  final at = given.last.at;
  return answers + writes.where((w) => !w.at.isAfter(at)).length;
}

List<Map<String, Object>> _quoted(List<Reflection> given) => [
      for (final r in given)
        for (final q in r.quotes) q.toJson(),
    ];

/// The request for [night]'s hand-over, built from what it holds: null
/// when there is nothing new to reflect on, or nothing a reflection can be
/// asked from (no dreams in words). A read night with no reading shown asks as any other (D195).
///
/// An index into `readings`, in `quoted` here and in a reflection's
/// `quotes`, counts the list sent to the server, declines left out, not
/// [Night.readings].
Map<String, Object?>? reflectionRequest(Night night) {
  final dreams = night.dreams;
  final readings = night.readings;
  if (dreams.isEmpty) return null;
  if (readings == null) {
    final before = night.before;
    if (before == null) return null;
    final from = _from(0, before.writes, before.reflections);
    if (from >= before.writes.length) return null;
    return {
      'lang': night.lang.name,
      'read': false,
      'dreams': dreams,
      'writes': [for (final w in before.writes) w.text],
      'from': from,
      'quoted': _quoted(before.reflections),
      'given': before.reflections.length,
      'inventory': inventoryOf(night),
    };
  }
  final close = night.close;
  if (close == null || !close.met) return null;
  final writes = responseOf(close);
  final all = givenOf(close);
  final from = _from(writes.length - close.writes.length, close.writes, all);
  final sent = [
    for (final r in readings)
      if (r.kind != ReadingKind.decline) {'lens': r.lens, 'text': r.text, 'kind': r.kind.name},
  ];
  if (from >= writes.length) return null;
  return {
    'lang': night.lang.name,
    'read': true,
    'dreams': dreams,
    'readings': sent,
    'marks': const <Object>[],
    'series': night.band?.series?.toJson(),
    'writes': writes,
    'from': from,
    'quoted': _quoted(all),
    // The server counts three at most (0 to 2 given): the responses to the answers after the questions spend none.
    'given': close.reflections.length.clamp(0, maxReflections - 1),
    // The three reflective questions the writes answer, once asked (head's message 66 item 3).
    if (close.questions.isNotEmpty) 'questions': close.questions,
    'inventory': inventoryOf(night),
  };
}

/// Every reflection and response given in [close], in time order.
List<Reflection> givenOf(Close close) => [...close.reflections, ...close.responses]..sort((a, b) => a.at.compareTo(b.at));

/// The night's inventory words, as the opening's state kept them: the
/// images' words, none where it kept none (D201, question 31). The server
/// uses them to exempt a word of the dreamer's own from its first-person
/// floor; they are the dreamer's words and go nowhere else.
List<String> inventoryOf(Night night) {
  final images = night.opening?.state?['images'];
  if (images is! List) return const [];
  return [
    for (final i in images)
      if (i is Map && i['word'] is String && (i['word'] as String).trim().isNotEmpty) i['word'] as String,
  ];
}

/// Whether the app's part of [close] has ended at [now] (B10, never
/// shown): Add to Journal tapped, three reflections given, or 24 hours
/// past the dreamer's last action. A close not yet begun has not.
bool closeEnded(Close? close, DateTime now) =>
    close != null &&
    (close.added != null || close.reflections.length >= maxReflections || !now.isBefore(close.last.add(closeLapse)));

/// Where a close stands: an invitation waiting, the space, or the night
/// gone.
enum CloseStage { idle, response, night, waking, space, gone }

DateTime _later(DateTime a, DateTime b) => a.isBefore(b) ? b : a;

/// One night's close (a read night) or its space before the readings (an
/// unread one).
final class CloseSession extends ChangeNotifier {
  CloseSession({required this.journal, required this.id, this.reflect, this.capture, this.questions, DateTime Function()? now})
      : _now = now ?? journal.now;

  final Journal journal;

  /// The night's id.
  final String id;

  /// How a reflection is asked for, or null: none is.
  final ReflectSend? reflect;

  /// Life Context's capture (C159-I item 1), which keeps nothing while Off.
  final Future<int> Function(String night, String text)? capture;

  /// Where the three reflective questions come from, asked once the close is met and its reflection is over; null:
  /// none, and the close is as it was (head's message 65).
  final QuestionSource? questions;

  final DateTime Function() _now;

  CloseStage _stage = CloseStage.idle;
  Night? _night;
  // One tap is one send: set before the first await of an answer, Next, a
  // write or Add to Journal, and held while its reflection is asked.
  bool _busy = false;
  bool _reflecting = false;
  // The page is gone: nothing is kept or asked after it; a word kept as it
  // went is still captured.
  bool _closed = false;
  // A keep whose reading back failed: the night is read again first.
  bool _stale = false;

  CloseStage get stage => _stage;

  /// The night as last kept.
  Night? get night => _night;

  /// Whether the night is read: its close; else its space before.
  bool get read => _night?.readings != null;

  /// A reflection asked and not yet come (AI·5; AI·8).
  bool get reflecting => _reflecting;

  /// The reflections of this budget, as kept.
  List<Reflection> get reflections =>
      (read ? _night?.close?.reflections : _night?.before?.reflections) ?? const [];

  /// Whether the app's part is over: a write is still kept, nothing engages.
  bool get ended => read ? closeEnded(_night?.close, _now()) : reflections.length >= maxReflections;

  /// Whether Add to Journal shows: a read night, from the waking invitation
  /// on, until tapped.
  bool get canAdd =>
      read && _night?.close?.added == null && (_stage == CloseStage.waking || _stage == CloseStage.space);

  @override
  void dispose() {
    _closed = true;
    super.dispose();
  }

  void _to(CloseStage stage) {
    if (_closed) return;
    _stage = stage;
    notifyListeners();
  }

  static CloseStage _stageOf(Night? n) {
    if (n == null) return CloseStage.gone;
    if (n.readings == null) return CloseStage.space;
    final c = n.close;
    if (c == null || c.asked.isEmpty) return CloseStage.response;
    if (c.met) return CloseStage.space;
    final last = c.asked.last;
    final kind = last.answer == null || last.kind == AskKind.waking ? last.kind : AskKind.values[last.kind.index + 1];
    return CloseStage.values.byName(kind.name);
  }

  /// Opens the session where the night left it. When the journal fails (a
  /// code), the close stays blank.
  Future<void> start() async {
    try {
      _night = await journal.night(id);
    } on Object {
      SafeLog.event(LogEvent.closeStartFailed);
      return;
    }
    if (_closed) return;
    _to(_stageOf(_night));
    // Questions asked for and never received (the app killed, the network gone) are asked for once more now (D206).
    if (_night?.close case final c? when c.met && c.questions.isEmpty && c.questionsTries == 1) {
      _busy = true;
      try {
        await _askQuestions(again: true);
      } finally {
        _busy = false;
        if (!_closed) notifyListeners();
      }
    }
  }

  AskKind? get _asking => switch (_stage) {
        CloseStage.response => AskKind.response,
        CloseStage.night => AskKind.night,
        CloseStage.waking => AskKind.waking,
        _ => null,
      };

  // One action, on the night as kept: when its last reading back failed, it
  // is read again first, and an action meant for a stage since passed is
  // not taken (the words stay).
  Future<bool> _once(Future<bool> Function() step) async {
    _busy = true;
    try {
      if (_stale) {
        final was = _stage;
        if (!await _refresh() || _stage != was) return false;
      }
      return await step();
    } finally {
      _busy = false;
    }
  }

  /// The dreamer's answer to the invitation waiting: kept, then the next.
  /// False when blank, or when it could not be kept (the words stay).
  Future<bool> answer(String text) async {
    final kind = _asking;
    if (_busy || _closed || kind == null || isEmptyText(text)) return false;
    return _once(() => _invited(kind, text));
  }

  /// Next: the invitation waiting passes with no answer.
  Future<bool> next() async {
    final kind = _asking;
    if (_busy || _closed || kind == null) return false;
    return _once(() => _invited(kind, null));
  }

  /// A write in the space, which is a hand-over. False when blank, before
  /// the space, or when it could not be kept (the words stay).
  Future<bool> write(String text) async {
    if (_busy || _closed || _stage != CloseStage.space || isEmptyText(text)) return false;
    return _once(() => read ? _written(text) : _writtenBefore(text));
  }

  /// Add to Journal: the app's part ends; the dreamer stays where they are.
  Future<bool> addToJournal() async {
    if (_busy || _closed || !canAdd) return false;
    return _once(() async {
      final was = _night!.close!;
      final now = _now();
      return _keepClose(_closeOf(was, added: now, last: _last(was, now)));
    });
  }

  // The dreamer's last action: [now] while the app's part lasts, never
  // earlier than the one kept; once ended, it stays.
  DateTime _last(Close? was, DateTime now) {
    if (was == null) return now;
    return closeEnded(was, now) ? was.last : _later(now, was.last);
  }

  static Close _closeOf(Close was,
          {List<Asked>? asked, bool? met, List<Write>? writes, List<Reflection>? reflections, DateTime? added,
          List<String>? questions, List<Reflection>? responses, int? questionsTries, required DateTime last}) =>
      Close(
        asked: asked ?? was.asked,
        met: met ?? was.met,
        writes: writes ?? was.writes,
        reflections: reflections ?? was.reflections,
        marks: was.marks,
        added: added ?? was.added,
        last: last,
        questions: questions ?? was.questions,
        responses: responses ?? was.responses,
        questionsTries: questionsTries ?? was.questionsTries,
      );

  // [asked] with [kind] answered by [answer] (null for Next), its line
  // kept (the one D composed with the mirror, from [lines], where the
  // invitation was not yet kept), and the next invitation waiting after it,
  // with its own composed line (the orchestration, D182).
  static List<Asked> _resolved(List<Asked> asked, AskKind kind, String? answer, OpeningLines? lines) {
    final out = [...asked];
    final line = out.isNotEmpty && out.last.kind == kind ? out.removeLast().line : lines?.forAsk(kind);
    out.add(Asked(kind, line: line, answer: answer));
    if (kind != AskKind.waking) {
      final next = AskKind.values[kind.index + 1];
      out.add(Asked(next, line: lines?.forAsk(next)));
    }
    return out;
  }

  Future<bool> _invited(AskKind kind, String? text) async {
    final was = _night!.close;
    final now = _now();
    final live = !closeEnded(was, now);
    final asked = _resolved(was?.asked ?? const [], kind, text, _night!.opening?.lines);
    final met = kind == AskKind.waking;
    final close = was == null
        ? Close(asked: asked, last: now)
        : _closeOf(was, asked: asked, met: met || was.met, last: _last(was, now));
    if (!await _keepClose(close)) return false;
    if (text != null) await _capture(text);
    if (met && live) await _reflect();
    if (met) await _askQuestions();
    return true;
  }

  // The three reflective questions, once, after the reflection (head's message 65): kept in the close, shown
  // numbered. A source that fails or gives other than three leaves the close without them.
  // Each ask is counted before the request goes, so that a kill is counted too: the second, on a later open, is the
  // last (D206). None from the server is an answer and ends it.
  Future<void> _askQuestions({bool again = false}) async {
    final source = questions;
    if (source == null || _closed) return;
    final n = await _fresh();
    final c = n?.close;
    if (n == null || c == null || !c.met || c.questions.isNotEmpty) return;
    if (c.questionsTries != (again ? 1 : 0)) return;
    if (!await _keepClose(_closeOf(c, questionsTries: c.questionsTries + 1, last: c.last))) return;
    final List<String>? asked;
    try {
      asked = await source(n, returningFor(n, await journal.newestFirst()));
    } on Object {
      SafeLog.event(LogEvent.closeFailed, [2, -3]);
      return;
    }
    if (_closed) return;
    if (asked == null) {
      await _keep(() {
        final now = _night!.close!;
        return journal.keepClose(id, _closeOf(now, questionsTries: maxQuestionsTries, last: now.last));
      });
      return;
    }
    if (asked.length != maxRound || asked.any(isEmptyText)) return;
    await _keep(() {
      final now = _night!.close!;
      return journal.keepClose(id, _closeOf(now, questions: asked, last: now.last));
    });
  }

  // When a write is handed over: [now], in order after the writes and
  // strictly after the last reflection, so that it is never taken as
  // reflected on already.
  static DateTime _writtenAt(List<Write> writes, List<Reflection> given, DateTime now) {
    var at = writes.isEmpty ? now : _later(now, writes.last.at);
    if (given.isNotEmpty && !at.isAfter(given.last.at)) at = given.last.at.add(const Duration(microseconds: 1));
    return at;
  }

  Future<bool> _written(String text) async {
    final was = _night!.close!;
    final now = _now();
    final live = !closeEnded(was, now);
    final write = Write(text, _writtenAt(was.writes, givenOf(was), now));
    if (!await _keepClose(_closeOf(was, writes: [...was.writes, write], last: _last(was, now)))) return false;
    await _capture(text);
    // After the questions every answer gets a response, whatever the app's part: it spends none of the three
    // reflections and has no cap (head's message 65a).
    if (was.questions.isNotEmpty) {
      await _respond();
    } else if (live) {
      await _reflect();
    }
    return true;
  }

  // The night as it stands, read again first when a failed read left it stale; null when that read fails.
  Future<Night?> _fresh() async {
    if (_stale && !await _refresh()) return null;
    return _night;
  }

  // [answer] as a reflection given now, in order after [writes], with the words it quotes.
  Reflection _given(ReflectAnswer answer, List<Write> writes) {
    final now = _now();
    return Reflection(answer.text, writes.isEmpty ? now : _later(now, writes.last.at), quotes: answer.quotes);
  }

  // The response to the answers not yet answered, kept beside the reflections, never among them (head's message 65a).
  Future<void> _respond() async {
    final send = reflect;
    if (send == null) return;
    final n = await _fresh();
    if (_closed || n == null) return;
    final body = reflectionRequest(n);
    if (body == null) return;
    _reflecting = true;
    notifyListeners();
    final Reflection given;
    try {
      final answer = await send(body);
      if (answer.leftOut || answer.text == null) {
        _reflecting = false;
        notifyListeners();
        return;
      }
      given = _given(answer, n.close?.writes ?? const <Write>[]);
    } on Object catch (e) {
      _reflecting = false;
      if (_closed) return;
      SafeLog.event(LogEvent.closeFailed, [0, e is ReadingFailure ? e.status : -3]);
      notifyListeners();
      return;
    }
    _reflecting = false;
    if (_closed) return;
    final kept = await _keep(() {
      final c = _night!.close!;
      return journal.keepClose(id, _closeOf(c, responses: [...c.responses, given], last: c.last));
    });
    if (kept) SafeLog.event(LogEvent.reflectionRead);
  }

  Future<bool> _writtenBefore(String text) async {
    final was = _night!.before;
    final writes = was?.writes ?? const <Write>[];
    final given = was?.reflections ?? const <Reflection>[];
    final before = Before([...writes, Write(text, _writtenAt(writes, given, _now()))], reflections: given);
    if (!await _keep(() => journal.keepBefore(id, before))) return false;
    await _capture(text);
    await _reflect();
    return true;
  }

  Future<bool> _keepClose(Close close) => _keep(() => journal.keepClose(id, close));

  // Keeps through [keep], then reads the night back. False when nothing was
  // kept: the night gone or changed (the stage follows it), the session
  // closed before it, or the journal failing to keep (a code; the stage
  // stays). Once kept it is kept, the session closed meanwhile or the
  // reading back failing (then read again before the next action).
  Future<bool> _keep(Future<bool> Function() keep) async {
    if (_closed) return false;
    final bool kept;
    try {
      kept = await keep();
    } on Object {
      SafeLog.event(LogEvent.closeKeepFailed);
      if (!_closed) notifyListeners();
      return false;
    }
    await _refresh();
    return kept;
  }

  // Reads the night back, the stage following it. False when the journal
  // fails (a code): the night is then stale until read again.
  Future<bool> _refresh() async {
    try {
      _night = await journal.night(id);
    } on Object {
      _stale = true;
      SafeLog.event(LogEvent.closeReadFailed);
      if (!_closed) notifyListeners();
      return false;
    }
    _stale = false;
    _to(_stageOf(_night));
    return true;
  }

  // A word kept is captured, even when the page went as it was kept.
  Future<void> _capture(String text) async {
    await capture?.call(id, text);
  }

  // Asks this hand-over's reflection, when the budget and the night allow,
  // and keeps it as given.
  // A night left stale is read again first.
  Future<void> _reflect() async {
    final send = reflect;
    if (send == null) return;
    final n = await _fresh();
    if (_closed || n == null || reflections.length >= maxReflections) return;
    final body = reflectionRequest(n);
    if (body == null) return;
    final unread = n.readings == null;
    _reflecting = true;
    notifyListeners();
    final Reflection given;
    try {
      final answer = await send(body);
      if (answer.leftOut || answer.text == null) {
        // Left out by the server after its second try, or nothing to respond to (head's message 63: no stand-in, no W22):
        // shown nothing, spends nothing; the next hand-over carries the writes.
        _reflecting = false;
        notifyListeners();
        return;
      }
      given = _given(answer, (unread ? n.before?.writes : n.close?.writes) ?? const <Write>[]);
    } on Object catch (e) {
      _reflecting = false;
      if (_closed) return;
      SafeLog.event(LogEvent.closeFailed, [if (unread) 1 else 0, e is ReadingFailure ? e.status : -3]);
      notifyListeners();
      return;
    }
    _reflecting = false;
    if (_closed) return;
    final kept = unread
        ? await _keep(() {
            final b = _night!.before!;
            return journal.keepBefore(id, Before(b.writes, reflections: [...b.reflections, given]));
          })
        : await _keep(() {
            final c = _night!.close!;
            return journal.keepClose(id, _closeOf(c, reflections: [...c.reflections, given], last: c.last));
          });
    if (kept) SafeLog.event(LogEvent.reflectionRead);
  }
}
