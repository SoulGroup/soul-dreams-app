// The close, in plain Dart (D171; close-spec §2, §4; head's messages 70 to 73; main-path.md, The Readings & Close). A
// read night, full or thin alike: ONE invitation (MP·21, D's only line) and the field under it. The dreamer's first
// write answers it (or Next passes it); that first write is answered by U-read's first response, and V's questions
// follow that response, or follow the readings where nothing was written. Every later write is answered, with no
// cap and no count of writes or responses, and Add to Journal is available from the start until tapped. Nothing
// passes the dreamer over, nothing counts, nothing shows progress.
//
// The plain possibility (steps.json, grounding_program): a response or the questions may come back marked
// `grounding`; the night keeps that it was offered. Once the questions have shown and no turn is marked, the next
// U-read request carries `grounding_due`; and where the night's close ends (Add to Journal, or 24 hours after the
// dreamer's last action, found when the close next opens) with none marked, the night keeps 'absent': the record and
// nothing more.
//
// Every answer and write is kept in the night before any call, so a failure loses nothing; each response is kept when
// it comes, as given. A failed response, or one the server left out (D197), shows nothing; the next hand-over carries
// its writes (Q9). /reflection gets the whitelist its kind allows and nothing else (H8, H11, R4): never the waking
// answer of an older night, the opening's turns, the press, what was written before a read night, a name, a date or an
// id; Life Context's kept words only on a read night's request and only while it is on (kept_words.dart). Life
// Context's capture, which keeps nothing while Off, gets the dreamer's own words as each is kept (C159-I item 1),
// never the app's. An unread night has only its space: up to three reflections on its writes alone, kept as what was
// written before; once read, that stays. Nothing of a night is logged (R3). SoulDreams Dev only.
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
/// quotes nothing; the sites it quotes; the call's counts where kept; whether
/// it was left out (D197): composed twice on the server and failed both times,
/// so there is no paragraph and no W22, and none is given; and whether the
/// response carries the plain possibility (a read night's `grounding`).
typedef ReflectAnswer = ({String? text, List<Quote> quotes, List<ModelUsage>? usage, bool leftOut, bool grounding});

/// Sends one hand-over's request; completes with its reflection.
typedef ReflectSend = Future<ReflectAnswer> Function(Map<String, Object?> body);

const _answerKeys = {'reflection', 'left_out', 'usage'};
const _groundingKey = 'grounding';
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
  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet().difference({_groundingKey}), _answerKeys)) return null;
  final usage = usageOf(json['usage'], UsageRoute.reflection, strict: strict);
  if (usage == null) return null;
  final r = json['reflection'];
  final left = json['left_out'];
  final marked = json[_groundingKey];
  if (json.containsKey(_groundingKey) && marked is! bool) return null;
  if (left is! bool || left && r != null) return null;
  if (r == null) return (text: null, quotes: const <Quote>[], usage: usage, leftOut: left, grounding: false);
  if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(), _reflectionKeys)) return null;
  final text = r['text'];
  final sites = r['quotes'];
  if (text is! String || text.trim().isEmpty || sites is! List<Object?>) return null;
  final quotes = [for (final q in sites) _siteOf(q, body)];
  if (quotes.contains(null)) return null;
  return (text: text, quotes: quotes.cast<Quote>(), usage: usage, leftOut: false, grounding: marked == true);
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
    return keepUsage ? a : (text: a.text, quotes: a.quotes, usage: null, leftOut: a.leftOut, grounding: a.grounding);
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
///
/// A read night's request carries the app's responses so far (`responses`, in order, every one that has words: no
/// count and no cap), the readings with the concepts each listed, the questions once V has shown them, whether the
/// plain possibility is due (`grounding_due`, only when true) and, with Life Context on, [kept] (head's messages 72
/// and 73). An unread night's request carries none of those and never kept words.
Map<String, Object?>? reflectionRequest(Night night, {List<Map<String, Object>> kept = const []}) {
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
      if (r.kind != ReadingKind.decline)
        {'lens': r.lens, 'text': r.text, 'kind': r.kind.name, if (r.concepts.isNotEmpty) 'concepts': r.concepts},
  ];
  if (from >= writes.length) return null;
  return {
    'lang': night.lang.name,
    'read': true,
    'dreams': dreams,
    'readings': sent,
    'marks': const <Object>[],
    'writes': writes,
    'from': from,
    'quoted': _quoted(all),
    'responses': [for (final r in all) ?r.text],
    // The reflective questions the writes answer, once V has shown them (head's message 66 item 3).
    if (close.questions.isNotEmpty) 'questions': close.questions,
    // The program's rule (grounding_program): V has shown and no turn so far is marked.
    if (groundingDue(close)) 'grounding_due': true,
    'inventory': inventoryOf(night),
    if (kept.isNotEmpty) 'kept': kept,
  };
}

/// Whether the next U-read request is told the plain possibility is due: V has shown its questions and no turn
/// tonight came back marked (steps.json, grounding_program).
bool groundingDue(Close close) => close.questions.isNotEmpty && close.grounding != Grounding.offered;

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

/// Whether the night's close has ended at [now] (B10, never shown; the night's record of the plain possibility is
/// settled there): Add to Journal tapped, or 24 hours past the dreamer's last action. Nothing else ends it: responses
/// have no cap. A close not yet begun has not.
bool closeEnded(Close? close, DateTime now) =>
    close != null && (close.added != null || !now.isBefore(close.last.add(closeLapse)));

/// Where a close stands: the invitation waiting, the space after it, or the night gone.
enum CloseStage { idle, response, space, gone }

DateTime _later(DateTime a, DateTime b) => a.isBefore(b) ? b : a;

/// One night's close (a read night) or its space before the readings (an
/// unread one).
final class CloseSession extends ChangeNotifier {
  CloseSession({
    required this.journal,
    required this.id,
    this.reflect,
    this.capture,
    this.questions,
    this.kept,
    DateTime Function()? now,
  }) : _now = now ?? journal.now;

  final Journal journal;

  /// The night's id.
  final String id;

  /// How a reflection is asked for, or null: none is.
  final ReflectSend? reflect;

  /// Life Context's capture (C159-I item 1), which keeps nothing while Off.
  final Future<int> Function(String night, String text)? capture;

  /// Where the reflective questions come from, asked once the first response is over (or the invitation passed); null:
  /// none, and the close is as it was (head's message 65).
  final QuestionSource? questions;

  /// Life Context's kept words for a night, none while it is Off (life_context.dart `words`): given only to a read
  /// night's U-read and V requests, never an unread night's (head's message 73); null: none are.
  final KeptSource? kept;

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

  /// Whether an unread night's three reflections are given: a write is still kept, nothing engages. A read night's
  /// responses have no end.
  bool get ended => !read && reflections.length >= maxReflections;

  /// Whether Add to Journal shows: a read night, from the start of its close until tapped.
  bool get canAdd => read && _night?.close?.added == null;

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

  // A read night waits at the one invitation until it is answered or passed; a close begun under the older three
  // invitations goes straight to the space (the others retire).
  static CloseStage _stageOf(Night? n) {
    if (n == null) return CloseStage.gone;
    if (n.readings == null) return CloseStage.space;
    final c = n.close;
    if (c == null || c.asked.isEmpty) return CloseStage.response;
    return c.met || c.asked.length > 1 ? CloseStage.space : CloseStage.response;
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
    final c = _night?.close;
    if (c == null) return;
    // A close that ended with no turn marked keeps that, found when it next opens (grounding_program).
    if (closeEnded(c, _now()) && c.grounding == null) {
      _busy = true;
      try {
        await _keepClose(_closeOf(c, grounding: Grounding.absent, last: c.last));
      } finally {
        _busy = false;
      }
    }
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

  /// The dreamer's answer to the invitation waiting: kept, then the first response. False when blank, or when it
  /// could not be kept (the words stay).
  Future<bool> answer(String text) async {
    if (_busy || _closed || _stage != CloseStage.response || isEmptyText(text)) return false;
    return _once(() => _invited(text));
  }

  /// Next: the invitation passes with no answer, and the questions come straight after the readings.
  Future<bool> next() async {
    if (_busy || _closed || _stage != CloseStage.response) return false;
    return _once(() => _invited(null));
  }

  /// A write in the space, which is a hand-over. False when blank, before
  /// the space, or when it could not be kept (the words stay).
  Future<bool> write(String text) async {
    if (_busy || _closed || _stage != CloseStage.space || isEmptyText(text)) return false;
    return _once(() => read ? _written(text) : _writtenBefore(text));
  }

  /// Add to Journal: the dreamer stays where they are; the close's end is recorded (and with it that no turn was
  /// marked, where none was).
  Future<bool> addToJournal() async {
    if (_busy || _closed || !canAdd) return false;
    return _once(() async {
      final now = _now();
      final was = _night!.close ?? Close(asked: [_invitation(null)], last: now);
      return _keepClose(
        _closeOf(was, added: now, grounding: was.grounding ?? Grounding.absent, last: _last(_night!.close, now)),
      );
    });
  }

  // The dreamer's last action: [now] while the close lasts, never
  // earlier than the one kept; once ended, it stays.
  DateTime _last(Close? was, DateTime now) {
    if (was == null) return now;
    return closeEnded(was, now) ? was.last : _later(now, was.last);
  }

  static Close _closeOf(Close was,
          {List<Asked>? asked, bool? met, List<Write>? writes, List<Reflection>? reflections, DateTime? added,
          List<String>? questions, List<Reflection>? responses, int? questionsTries, Grounding? grounding,
          required DateTime last}) =>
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
        grounding: grounding ?? was.grounding,
      );

  // The invitation with its [answer] (null for Next), its line as D composed it with the mirror, or null where the
  // register's stand-in shows.
  Asked _invitation(String? answer) {
    final was = _night?.close?.asked.firstOrNull;
    return Asked(AskKind.response, line: was?.line ?? _night?.opening?.lines?.forAsk(AskKind.response), answer: answer);
  }

  // The invitation answered, or passed with [text] null; then the first response, then the questions.
  Future<bool> _invited(String? text) async {
    final was = _night!.close;
    final now = _now();
    final asked = [_invitation(text)];
    final close = was == null
        ? Close(asked: asked, met: true, last: now)
        : _closeOf(was, asked: asked, met: true, last: _last(was, now));
    if (!await _keepClose(close)) return false;
    if (text != null) {
      await _capture(text);
      await _respond();
    }
    await _askQuestions();
    return true;
  }

  // The kept words for [n]: none where Life Context is Off, none supplied, or the supply failed.
  Future<List<Map<String, Object>>> _keptWords(Night n) async {
    final source = kept;
    if (source == null) return const [];
    try {
      return await source(n.id, n.lang);
    } on Object {
      return const [];
    }
  }

  // The reflective questions, once, after the first response (or at once where the dreamer wrote nothing): kept in
  // the close, shown numbered. A source that fails or gives none leaves the close without them. Each ask is counted
  // before the request goes, so that a kill is counted too: the second, on a later open, is the last (D206). None
  // from the server is an answer and ends it. A question marked with the plain possibility is kept as offered.
  Future<void> _askQuestions({bool again = false}) async {
    final source = questions;
    if (source == null || _closed) return;
    final n = await _fresh();
    final c = n?.close;
    if (n == null || c == null || !c.met || c.questions.isNotEmpty) return;
    if (c.questionsTries != (again ? 1 : 0)) return;
    if (!await _keepClose(_closeOf(c, questionsTries: c.questionsTries + 1, last: c.last))) return;
    final QuestionsAnswer? asked;
    try {
      asked = await source(n, returningFor(n, await journal.newestFirst()), await _keptWords(n));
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
    final shown = asked;
    final set = shown.questions;
    if (set.isEmpty || set.length > maxRound || set.any(isEmptyText)) return;
    await _keep(() {
      final now = _night!.close!;
      return journal.keepClose(
        id,
        _closeOf(
          now,
          questions: set,
          grounding: shown.grounding ? Grounding.offered : null,
          last: now.last,
        ),
      );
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

  // A later write: kept, then answered, whatever came before (no cap, no count).
  Future<bool> _written(String text) async {
    final was = _night!.close!;
    final now = _now();
    final write = Write(text, _writtenAt(was.writes, givenOf(was), now));
    if (!await _keepClose(_closeOf(was, met: true, writes: [...was.writes, write], last: _last(was, now)))) {
      return false;
    }
    await _capture(text);
    await _respond();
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

  // The response to the writes not yet answered. The night's first response is the close's reflection; every other
  // is kept among its responses, none counted (head's message 72). A response marked with the plain possibility makes
  // the night's record 'offered'.
  Future<void> _respond() async {
    final send = reflect;
    if (send == null) return;
    final n = await _fresh();
    if (_closed || n == null) return;
    final body = reflectionRequest(n, kept: await _keptWords(n));
    if (body == null) return;
    _reflecting = true;
    notifyListeners();
    final ReflectAnswer answer;
    final Reflection given;
    try {
      answer = await send(body);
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
      final first = c.reflections.isEmpty && c.responses.isEmpty && c.questions.isEmpty;
      return journal.keepClose(
        id,
        _closeOf(
          c,
          reflections: first ? [given] : null,
          responses: first ? null : [...c.responses, given],
          grounding: answer.grounding ? Grounding.offered : null,
          last: c.last,
        ),
      );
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
    await _reflectBefore();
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

  // An unread night's hand-over: its reflection, three at most, kept with what was written before the readings.
  Future<void> _reflectBefore() async {
    final send = reflect;
    if (send == null) return;
    final n = await _fresh();
    if (_closed || n == null || reflections.length >= maxReflections) return;
    final body = reflectionRequest(n);
    if (body == null) return;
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
      given = _given(answer, n.before?.writes ?? const <Write>[]);
    } on Object catch (e) {
      _reflecting = false;
      if (_closed) return;
      SafeLog.event(LogEvent.closeFailed, [1, e is ReadingFailure ? e.status : -3]);
      notifyListeners();
      return;
    }
    _reflecting = false;
    if (_closed) return;
    final kept = await _keep(() {
      final b = _night!.before!;
      return journal.keepBefore(id, Before(b.writes, reflections: [...b.reflections, given]));
    });
    if (kept) SafeLog.event(LogEvent.reflectionRead);
  }
}
