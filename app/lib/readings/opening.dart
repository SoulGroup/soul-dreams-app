// The opening, in plain Dart (D164 items 1 and 2; main-path.md, The Mirror
// and The Opening). Start Interpretation asks our server's /mirror for the
// read-back of the night's dreams; the dreamer corrects it (move up, move
// down, merge, split, edit), each change kept in the night, so that leaving
// resumes exactly where it was (C128-I item 4). "Looks right" makes the
// mirror the night's dreams (its waiting recordings after them) and asks
// /opening for the first turn; each answer is kept and the next turn asked,
// in the order our server keeps (O12), until it answers "readings" or the
// dreamer chooses Interpret Now (pressed, or said alone or last in an
// answer, TECH·2). The readings are asked with the turns answered; then the
// readings, the band (D171), the opening and every call's counts are kept
// together, and each answer goes to Life Context, which keeps nothing while
// Off (C159-I item 1; D134). A failure anywhere keeps only the dreams as corrected: the opening
// and its counts are dropped and the night stays unread (C127-I I4;
// handover §5). Nothing of a night is logged: a failure logs its step and
// status (R3). SoulDreams Dev only; until the instructions come, our server
// answers with its stand-in.
import 'dart:math';

import 'package:flutter/foundation.dart';

import '../core/hosts.dart';
import '../core/safe_log.dart';
import '../journal/journal.dart';
import '../journal/night.dart';
import '../words/lines.g.dart';
import 'correction.dart';
import 'readings.dart';
import 'questions.dart';
import '../journal/returning.dart';
import 'usage.dart';

/// Step A's split of the recording at [recording] into its dreams (D176;
/// head's message 39): [starts] are the first words of each dream after the
/// first, verbatim; the cut falls before each.
typedef MirrorSplit = ({int recording, List<String> starts});

/// The mirror's answer: the dreams read back, step A's splits, and the
/// call's counts where kept.
typedef MirrorAnswer = ({List<String> dreams, List<MirrorSplit> splits, List<ModelUsage>? usage, OpeningLines? lines});

/// The text step A's phrases are searched in, and the cut is made in: the
/// recording as sent. When The Model Work states what A receives with
/// respect to the filler rule, align this one function (head's message 39).
String mirrorSearchText(String told) => told;

// [text] cut immediately before each start in [starts] that holds, each part
// trimmed; a start that fails is ignored and the others stand. A start must
// come after the previous accepted cut and leave a part with words before it.
// Null when none holds. Only whitespace is lost.
List<String>? _cut(String text, List<String> starts) {
  final parts = <String>[];
  var from = 0;
  for (final phrase in starts) {
    final at = startOf(text, phrase, from + 1);
    if (at == null || text.substring(from, at).trim().isEmpty) continue;
    parts.add(text.substring(from, at).trim());
    from = at;
  }
  if (parts.isEmpty) return null;
  parts.add(text.substring(from).trim());
  return parts;
}

final _blanks = RegExp(r'\s');

// The words of [parts] with every blank removed, as one string.
String _words(Iterable<String> parts) => parts.join().replaceAll(_blanks, '');

// The boxes [cut] made of [dream], only when they hold its words exactly, in
// order (blanks aside), as the dreamer told them; else the dream whole.
List<String> _held(String dream, List<String>? cut) =>
    cut != null && _words(cut) == _words([dream]) ? cut : [dream];

/// The mirror's boxes, one per dream (D176): each recording read back, cut
/// at step A's phrases only when they hold against [told], the words sent,
/// and the read-back is those words unchanged; a recording whose split is
/// off in any way, or named twice, keeps its one box. Nothing is guessed.
/// The cut searches the text [searchText] gives for a recording.
List<String> cutMirror(
  List<String> told,
  List<String> readBack,
  List<MirrorSplit> splits, {
  String Function(String) searchText = mirrorSearchText,
}) => [
  for (final (i, dream) in readBack.indexed)
    ...switch (splits.where((s) => s.recording == i).toList()) {
      [final split] when i < told.length && told[i] == dream => _held(dream, _cut(searchText(dream), split.starts)),
      _ => [dream],
    },
];

/// The next turn: one to ask, or null for the readings.
typedef Next = Turn?;

/// A turn's answer: the next turn, and the call's counts where kept.
typedef NextAnswer = ({Next next, List<ModelUsage>? usage, Map<String, Object?>? state});

/// The correction's answer (step B): the operations, the words the model
/// could not place, and the call's counts where kept.
typedef CorrectionAnswer = ({List<Op> ops, String unapplied, List<ModelUsage>? usage});

/// What the opening sends our server: the mirror, each turn and, where a
/// build has the mirror's correction, [correct] (step B).
final class OpeningSend {
  const OpeningSend({required this.mirror, required this.next, this.correct, this.questions});

  final Future<MirrorAnswer> Function(Map<String, Object?> body) mirror;
  final Future<NextAnswer> Function(Map<String, Object?> body) next;

  /// The correction at the mirror; null where a build has none.
  final Future<CorrectionAnswer> Function(Map<String, Object?> body)? correct;

  /// Where the close's three reflective questions come from; null: the close has none.
  final QuestionSource? questions;
}

const _mirrorKeys = {'dreams', 'usage'};
const _splitKeys = {'recording', 'starts'};
const _nextKeys = {'next', 'usage'};
const _correctionKeys = {'ops', 'unapplied', 'usage'};
// Our server's next: a round (its questions and acknowledgement) or the readings, and nothing else (turns.ts, Next).
const _readingsKeys = {'kind'};
const _roundTurnKeys = {'kind', 'questions', 'acknowledgement'};
const _questionKeys = {'kind', 'question'};
final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');

/// The mirror's request: the night's language and its dreams in words.
Map<String, Object?> mirrorRequest(Night night) => {'lang': night.lang.name, 'dreams': night.dreams};

/// A turn's request: the dreams and the turns answered, and what returns from
/// earlier nights. No kept lines of Life Context (D205).
Map<String, Object?> openingRequest(Night night, [List<Returning> returning = const []]) => {
  'lang': night.lang.name,
  'dreams': night.dreams,
  'turns': turnsOf(night.opening ?? Opening()),
  if (returning.isNotEmpty) 'returning': returningJson(returning),
  'state': ?night.opening?.state,
  'seed': ?night.seed,
};

// Step A's splits in [x]: those of their shape (head's message 41), a split of
// another shape dropped alone; none when [x] is not a list. Never a refusal of
// the mirror (D174).
List<MirrorSplit> _splitsOf(Object? x) {
  if (x is! List<Object?>) return const [];
  return [
    for (final s in x)
      if (s is Map<String, Object?> && setEquals(s.keys.toSet(), _splitKeys))
        if (s case {'recording': final int recording, 'starts': final List<Object?> at} when at.every((k) => k is String))
          (recording: recording, starts: at.cast<String>()),
  ];
}

/// Sends [body] to [server]'s /mirror; completes with the read-back, one
/// whole dream for each sent, and step A's splits as given. A usage not
/// whole fails it only when [strictUsage] (usage.dart).
Future<MirrorAnswer> postMirror(
  Uri server,
  String betaKey,
  Map<String, Object?> body, {
  bool strictUsage = true,
}) async {
  final json = await postJson(server, 'mirror', betaKey, body, wait: chainWait);
  final sent = body['dreams'];
  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet()..remove('splits')..remove('lines'), _mirrorKeys)) {
    throw const ReadingFailure(-1);
  }
  // D's one line (MP·21), where our server composed it (the orchestration,
  // D182; head's message 73): a line or null, else the answer is not whole.
  final lines = json.containsKey('lines') ? OpeningLines.fromServer(json['lines']) : null;
  if (json.containsKey('lines') && lines == null) throw const ReadingFailure(-1);
  final dreams = json['dreams'];
  final usage = usageOf(json['usage'], UsageRoute.mirror, strict: strictUsage);
  if (usage == null || dreams is! List<Object?> || sent is! List<Object?> || dreams.length != sent.length) {
    throw const ReadingFailure(-1);
  }
  if (dreams.any((d) => d is! String || d.trim().isEmpty)) throw const ReadingFailure(-1);
  return (dreams: dreams.cast<String>(), splits: _splitsOf(json['splits']), usage: usage, lines: lines);
}

// The next turn in [x], or (null,) for the readings; null when it is
// neither. A round holds its questions with their kinds and its plain
// acknowledgement, or null (head's messages 66 and 73); the readings hold
// their kind alone. No other turn is asked (the bridge, the stance and the
// asking are kinds of question now).
(Next,)? _nextOf(Object? x) {
  if (x is! Map<String, Object?>) return null;
  if (x['kind'] == TurnKind.round.name) return _roundOf(x);
  if (x['kind'] == 'readings' && setEquals(x.keys.toSet(), _readingsKeys)) return (null,);
  return null;
}

(Next,)? _roundOf(Map<String, Object?> x) {
  if (!setEquals(x.keys.toSet(), _roundTurnKeys)) return null;
  final qs = x['questions'];
  final ack = x['acknowledgement'];
  if (qs is! List<Object?> || ack != null && ack is! String) return null;
  final questions = <String>[];
  final kinds = <String>[];
  for (final q in qs) {
    if (q is! Map<String, Object?> || !setEquals(q.keys.toSet(), _questionKeys)) return null;
    if (q case {'kind': final String kind, 'question': final String text}) {
      questions.add(text);
      kinds.add(kind);
    } else {
      return null;
    }
  }
  try {
    return (Turn(TurnKind.round, questions: questions, kinds: kinds, acknowledgement: ack as String?),);
  } on ArgumentError {
    return null;
  }
}

/// Sends [body] to [server]'s /opening; completes with the next turn. A
/// usage not whole fails it only when [strictUsage] (usage.dart).
Future<NextAnswer> postOpening(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async {
  final json = await postJson(server, 'opening', betaKey, body, wait: chainWait);
  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet()..remove('state'), _nextKeys)) {
    throw const ReadingFailure(-1);
  }
  // What the server's next call needs, where it composes the opening: kept whole, never read here.
  final state = json['state'];
  if (json.containsKey('state') && state is! Map<String, Object?>) throw const ReadingFailure(-1);
  final next = _nextOf(json['next']);
  final usage = usageOf(json['usage'], UsageRoute.opening, strict: strictUsage);
  if (next == null || usage == null) throw const ReadingFailure(-1);
  return (next: next.$1, usage: usage, state: state as Map<String, Object?>?);
}

/// Sends [body] to [server]'s /correction; completes with the operations as
/// given, the words left and the call. An answer of another shape, a
/// malformed operation included, is -1 (the server never sends one). A
/// usage not whole fails it only when [strictUsage] (usage.dart).
Future<CorrectionAnswer> postCorrection(
  Uri server,
  String betaKey,
  Map<String, Object?> body, {
  bool strictUsage = true,
}) async {
  final json = await postJson(server, 'correction', betaKey, body);
  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _correctionKeys)) throw const ReadingFailure(-1);
  final list = json['ops'];
  final unapplied = json['unapplied'];
  final usage = usageOf(json['usage'], UsageRoute.correction, strict: strictUsage);
  if (list is! List<Object?> || unapplied is! String || usage == null) throw const ReadingFailure(-1);
  final ops = [for (final o in list) opFromJson(o)];
  if (ops.contains(null)) throw const ReadingFailure(-1);
  return (ops: ops.cast<Op>(), unapplied: unapplied, usage: usage);
}

/// SoulDreams Dev's own: our server, with the build's beta key; with no
/// server or a beta key not of its shape, every step fails (-2). The calls'
/// counts are kept only when [keepUsage] (head's message 34); a usage not
/// whole fails a step only when [strictUsage] (SoulDreams Dev's; usage.dart).
OpeningSend liveOpening({
  required String betaKey,
  String server = Hosts.server,
  bool keepUsage = false,
  bool strictUsage = false,
}) {
  final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);
  Uri at() => on ? Uri.parse(server) : throw const ReadingFailure(-2);
  return OpeningSend(
    questions: (night, returning, kept) async {
      final body = questionsRequest(night, returning, kept: kept);
      if (body == null) return null;
      return postQuestions(at(), betaKey, body, strictUsage: strictUsage);
    },
    mirror: (body) async {
      final a = await postMirror(at(), betaKey, body, strictUsage: strictUsage);
      return (dreams: a.dreams, splits: a.splits, usage: keepUsage ? a.usage : null, lines: a.lines);
    },
    next: (body) async {
      final a = await postOpening(at(), betaKey, body, strictUsage: strictUsage);
      return (next: a.next, usage: keepUsage ? a.usage : null, state: a.state);
    },
    correct: (body) async {
      final a = await postCorrection(at(), betaKey, body, strictUsage: strictUsage);
      return (ops: a.ops, unapplied: a.unapplied, usage: keepUsage ? a.usage : null);
    },
  );
}

final _after = RegExp(r'[\s.!?…]+$');
final _before = RegExp(r'[\s,;:–—-]+$');
final _wordEnd = RegExp(r'[\p{L}\p{N}]$', unicode: true);

/// [text] without Interpret Now (W2's words in [lang]) said alone or as
/// its very last words, and whether it was said (main-path.md, The
/// Opening; TECH·2). Any case; a full stop, a question or exclamation mark
/// or an ellipsis after it, and a comma or dash before it, go with it; the
/// rest is kept word for word.
({String rest, bool now}) interpretNowIn(String text, Lang lang) {
  final said = text.replaceFirst(_after, '');
  final words = Lines.W2.text(lang).toLowerCase();
  if (!said.toLowerCase().endsWith(words)) return (rest: text, now: false);
  final before = said.substring(0, said.length - words.length);
  if (_wordEnd.hasMatch(before)) return (rest: text, now: false);
  return (rest: before.replaceFirst(_before, '').trim(), now: true);
}

/// What the app said at a turn of an earlier night, in [lang]: its composed
/// line, or the stand-in for its kind that still shows (W1; W5 naming the
/// bridge's image). W3 and W4 retire from the screens (head's message 74): a
/// stored stance or asking turn without a composed line shows nothing, the
/// empty string. A round shows its questions, never one line; new nights ask
/// only rounds, so this serves only a night stored before them.
String lineOf(Turn turn, Lang lang) =>
    turn.line ??
    switch (turn.kind) {
      TurnKind.stoodOut => Lines.W1.text(lang),
      TurnKind.stance || TurnKind.asking => '',
      TurnKind.bridge => Lines.W5(pointedImage: turn.image!).text(lang),
      // A question always has its line (Turn); a round shows its questions numbered, never one line.
      TurnKind.question || TurnKind.round => throw StateError('question'),
    };

/// Where a session stands.
enum Stage { idle, waiting, mirror, turn, read, failed, nothing, gone }

bool _blank(String s) => s.trim().isEmpty;

/// What a session waits for, so its label can say (AI·7, AI·1, AI·2, AI·3).
enum Wait { mirror, first, next, readings }

List<ModelUsage>? _plus(List<ModelUsage>? had, List<ModelUsage>? more) => more == null ? had : [...?had, ...more];

/// One night's interpretation, from Start Interpretation to its readings.
final class Session extends ChangeNotifier {
  Session({required this.journal, required this.id, required this.send, required this.reader, this.capture, Random? random})
      : _random = random ?? Random.secure();

  // Where the night's seed is drawn from, once (head's message 50, item 5).
  final Random _random;

  final Journal journal;
  final OpeningSend send;

  /// The readings' reader, which also gives what Life Context keeps.
  final Reader reader;

  /// Life Context's capture (C159-I item 1), which keeps nothing while Off.
  final Future<int> Function(String night, String text)? capture;

  /// The night's id.
  final String id;

  Stage _stage = Stage.idle;
  Wait? _wait;
  Night? _night;
  List<String> _mirror = const [];
  // The told dreams the mirror was built from, when the session opened.
  List<String> _was = const [];
  // One tap is one send: set before the first await of Looks right, an
  // answer or Interpret Now, so a second one meanwhile does nothing.
  bool _busy = false;
  // The page is gone (Back): what a request still in flight brings is
  // dropped, never kept, captured or shown; the next session starts again
  // from what is kept (D91 review of the opening's flow).
  bool _closed = false;

  Stage get stage => _stage;

  /// While [stage] is waiting, what for.
  Wait? get wait => _wait;

  /// The night as last kept.
  Night? get night => _night;

  /// The opening as last kept.
  Opening? get opening => _night?.opening;

  /// The mirror as on screen: a box emptied by an edit is held here only.
  List<String> get mirror => List.unmodifiable(_mirror);

  @override
  void dispose() {
    _closed = true;
    super.dispose();
  }

  Future<void> _once(Future<void> Function() step) async {
    _busy = true;
    try {
      await step();
    } finally {
      _busy = false;
    }
  }

  void _to(Stage stage, [Wait? wait]) {
    if (_closed) return;
    _stage = stage;
    _wait = wait;
    notifyListeners();
  }

  /// Opens the session where the night left it.
  Future<void> start() async {
    final n = _night = await journal.night(id);
    if (_closed) return;
    if (n == null) return _to(Stage.gone);
    _was = n.dreams;
    if (n.readings != null) return _to(Stage.read);
    final o = n.opening;
    if (o == null) {
      if (n.dreams.isEmpty) return _to(Stage.nothing);
      return _askMirror(n);
    }
    if (o.mirror case final mirror?) {
      // The dreams changed since the mirror was built (D169): it is asked
      // again from the current ones; its corrections are lost, no word is.
      if (o.built case final built? when !listEquals(built, n.dreams)) {
        if (n.dreams.isEmpty) {
          // Nothing to read: the old mirror, which holds the deleted
          // dreams' words, goes with them.
          if (await _keep(null, null)) _to(Stage.nothing);
          return;
        }
        return _askMirror(n);
      }
      _mirror = [...mirror];
      return _to(Stage.mirror);
    }
    if (o.retired) {
      // Begun under the retired turn kinds or state (head's message 75): our server refuses such a state, so none
      // is sent. Its turns, state and lines go; the dreams as corrected stay, and the mirror is asked again from them.
      if (n.dreams.isEmpty) {
        if (await _keep(null, null)) _to(Stage.nothing);
        return;
      }
      return _askMirror(n);
    }
    if (o.now) return _read();
    return o.waiting ? _to(Stage.turn) : _askNext();
  }

  Future<void> _askMirror(Night n) async {
    _to(Stage.waiting, Wait.mirror);
    final MirrorAnswer answer;
    try {
      answer = await send.mirror(mirrorRequest(n));
    } on Object catch (e) {
      return _fail(LogEvent.openingFailed, [0, e is ReadingFailure ? e.status : -3]);
    }
    if (_closed) return;
    // One box per dream (D174); the dreams told stay what it was built from.
    _mirror = cutMirror(n.dreams, answer.dreams, answer.splits);
    final opened = Opening(mirror: _mirror, built: n.dreams, lines: answer.lines);
    // The night's seed, drawn once at its first Start Interpretation and kept.
    final seed = n.seed ?? _random.nextInt(maxSeed + 1);
    if (await _keep(opened, _plus(n.usage, answer.usage), seed: seed)) _to(Stage.mirror);
  }

  // Keeps [opening] and [usage] in the night, and [dreams] with them. False
  // when the night is gone or could not be kept (the stage says which).
  Future<bool> _keep(Opening? opening, List<ModelUsage>? usage, {List<String>? dreams, List<String>? was, int? seed}) async {
    final bool there;
    try {
      there = await journal.keepOpening(id, opening, usage: usage, dreams: dreams, was: was, seed: seed);
      _night = await journal.night(id);
    } on Object {
      SafeLog.event(LogEvent.openingKeepFailed);
      _to(Stage.failed);
      return false;
    }
    if (_closed) return false;
    if (!there || _night == null) {
      _to(Stage.gone);
      return false;
    }
    return true;
  }

  // A change at the mirror, kept unless a box is blank.
  Future<void> _change(List<String> mirror) async {
    if (_stage != Stage.mirror || _busy) return;
    _mirror = mirror;
    notifyListeners();
    if (mirror.any((d) => d.trim().isEmpty)) return;
    await _keep(Opening(mirror: mirror, built: _night?.opening?.built, lines: _night?.opening?.lines), _night?.usage);
  }

  /// Moves dream [i] up one place.
  Future<void> moveUp(int i) async {
    if (i <= 0 || i >= _mirror.length) return;
    await _change([..._mirror]..insert(i - 1, _mirror[i])..removeAt(i + 1));
  }

  /// Moves dream [i] down one place.
  Future<void> moveDown(int i) async {
    if (i < 0 || i >= _mirror.length - 1) return;
    await _change([..._mirror]..insert(i + 2, _mirror[i])..removeAt(i));
  }

  /// Moves dream [from] to place [to], counted after it leaves (D173).
  Future<void> reorder(int from, int to) async {
    if (from == to || from < 0 || to < 0 || from >= _mirror.length || to >= _mirror.length) return;
    final moved = [..._mirror];
    moved.insert(to, moved.removeAt(from));
    await _change(moved);
  }

  /// Merges dream [i] with the one after it, a line break between.
  Future<void> merge(int i) async {
    if (i < 0 || i >= _mirror.length - 1) return;
    await _change([..._mirror]..replaceRange(i, i + 2, [[_mirror[i], _mirror[i + 1]].join('\n')]));
  }

  /// Splits dream [i] at [at]; false when either part would be blank.
  Future<bool> split(int i, int at) async {
    if (i < 0 || i >= _mirror.length || at < 0 || at > _mirror[i].length) return false;
    final first = _mirror[i].substring(0, at).trim();
    final second = _mirror[i].substring(at).trim();
    if (first.isEmpty || second.isEmpty) return false;
    await _change([..._mirror]..replaceRange(i, i + 1, [first, second]));
    return true;
  }

  /// Dream [i] as the dreamer edited it.
  Future<void> edit(int i, String text) async {
    if (i < 0 || i >= _mirror.length) return;
    await _change([..._mirror]..[i] = text);
  }

  /// What the dreamer said at the mirror, turned into operations by the
  /// model and applied to the boxes as they stand (step B). The new boxes
  /// are kept; completes with the words left unplaced, the model's own first
  /// (head's message 42). Null, and nothing changed, when it is not the
  /// mirror, a send is under way, the page is gone, there is nothing said, a
  /// box is blank, the build has no correction, or the send failed.
  Future<List<String>?> correct(String utterance) async {
    final correct = send.correct;
    if (_closed || _busy || _stage != Stage.mirror || correct == null) return null;
    if (_blank(utterance) || _mirror.any(_blank)) return null;
    List<String>? left;
    await _once(() async {
      final CorrectionAnswer answer;
      try {
        answer = await correct({'lang': _night!.lang.name, 'dreams': [..._mirror], 'utterance': utterance});
      } on Object catch (e) {
        // Only a log: the boxes and the night stay as they were.
        if (!_closed) SafeLog.event(LogEvent.openingFailed, [2, e is ReadingFailure ? e.status : -3]);
        return;
      }
      if (_closed) return;
      final applied = applyOps(_mirror, utterance, answer.ops);
      if (!await _keep(
        Opening(mirror: applied.dreams, built: _night?.opening?.built, lines: _night?.opening?.lines),
        _plus(_night?.usage, answer.usage),
      )) {
        return;
      }
      _mirror = applied.dreams;
      notifyListeners();
      // The model's own words are shown only when the dreamer said them.
      final own = _blank(answer.unapplied) ? null : (utterance.contains(answer.unapplied) ? answer.unapplied : utterance);
      left = [...{?own, ...applied.unplaced}];
    });
    return left;
  }

  /// "Looks right": the mirror becomes the night's dreams, then the first
  /// turn is asked. False while a box is blank.
  Future<bool> looksRight() async {
    if (_busy || _stage != Stage.mirror || _mirror.any((d) => d.trim().isEmpty)) return false;
    await _once(() async {
      if (!await _keep(Opening(lines: _night?.opening?.lines), _night?.usage, dreams: _mirror, was: _was)) return;
      await _askNext();
    });
    return true;
  }

  // The night's seed where it has none: a night kept before the seed existed
  // (a version 5 file, or a version 6 one without) resumed past its mirror.
  // Drawn once and kept before a call is sent; never drawn again (head's
  // message 50, item 5). False when the night could not be kept.
  Future<bool> _seeded() async {
    final n = _night!;
    if (n.seed != null) return true;
    return _keep(n.opening, n.usage, seed: _random.nextInt(maxSeed + 1));
  }

  Future<void> _askNext() async {
    final o = _night!.opening ?? Opening();
    _to(Stage.waiting, o.turns.isEmpty ? Wait.first : Wait.next);
    if (!await _seeded()) return;
    final n = _night!;
    final NextAnswer answer;
    try {
      answer = await send.next(openingRequest(n, returningFor(n, await journal.newestFirst())));
    } on Object catch (e) {
      return _fail(LogEvent.openingFailed, [1, e is ReadingFailure ? e.status : -3]);
    }
    if (_closed) return;
    // A fourth round is never kept: three at most (head's message 65), whatever the server says.
    final next = answer.next?.kind == TurnKind.round && o.turns.where((t) => t.kind == TurnKind.round).length >= maxRounds
        ? null
        : answer.next;
    if (next == null) {
      // The readings, also as the very first answer (head's message 73, Q63): no round was asked, none is shown
      // and none is kept empty; the night goes straight to its readings with the state the server gave.
      if (await _keep(o.next(state: answer.state), _plus(n.usage, answer.usage))) await _read();
      return;
    }
    if (await _keep(o.next(turns: [...o.turns, next], state: answer.state), _plus(n.usage, answer.usage))) {
      _to(Stage.turn);
    }
  }

  /// The dreamer's answer to the turn asked: false when it is blank. Said
  /// with Interpret Now, the rest is kept and the readings follow.
  Future<bool> answer(String text) async {
    if (_busy || _stage != Stage.turn) return false;
    final (:rest, :now) = interpretNowIn(text, _night!.lang);
    if (!now && rest.trim().isEmpty) return false;
    await _once(() => _answered(rest, now: now));
    return true;
  }

  /// Interpret Now, pressed: what is [typed] is kept as the answer first.
  Future<void> interpretNow([String typed = '']) async {
    if (_busy || _stage != Stage.turn) return;
    await _once(() => _answered(interpretNowIn(typed, _night!.lang).rest, now: true));
  }

  Future<void> _answered(String rest, {required bool now}) async {
    final o = _night!.opening!;
    final turns = [...o.turns];
    if (rest.trim().isNotEmpty) turns.last = turns.last.withAnswer(rest);
    if (!await _keep(o.next(turns: turns, now: now), _night!.usage)) return;
    return now ? _read() : _askNext();
  }

  Future<void> _read() async {
    _to(Stage.waiting, Wait.readings);
    if (!await _seeded()) return;
    final n = _night!;
    final NightAnswer answer;
    try {
      answer = await reader.read(n);
    } on Object catch (e) {
      return _fail(LogEvent.readingFailed, [e is ReadingFailure ? e.status : -3]);
    }
    if (_closed) return;
    final bool there;
    try {
      there = await journal.keepReadings(id, answer.readings,
          opening: n.opening, usage: _plus(n.usage, answer.usage), band: answer.band);
      _night = await journal.night(id);
    } on Object {
      SafeLog.event(LogEvent.readingKeepFailed);
      return _to(Stage.failed);
    }
    if (!there || _night == null) return _to(Stage.gone);
    for (final t in n.opening?.turns ?? const <Turn>[]) {
      if (t.answer case final words?) await capture?.call(id, words);
    }
    SafeLog.event(LogEvent.readingRead, [answer.readings.length]);
    _to(Stage.read);
  }

  // A failed step: only the dreams as corrected stay (C127-I I4).
  Future<void> _fail(LogEvent code, List<num> numbers) async {
    if (_closed) return;
    SafeLog.event(code, numbers);
    if (await _keep(null, null)) _to(Stage.failed);
  }
}
