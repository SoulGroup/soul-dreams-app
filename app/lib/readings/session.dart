// A night's interpretation, in plain Dart (D213; docs/plans/one-conversation.md
// §2): Start Interpretation asks /mirror for the telling cleaned and split;
// the dreamer corrects it (move up, move down, merge, split, edit), each
// change kept in the night, so that leaving resumes exactly where it was.
// "Looks right" makes the mirror the night's dreams (its waiting recordings
// after them); then /night is asked, and each answer is kept and the next
// turn asked, until it answers with readings. Interpret Now (pressed, or said
// alone or last in an answer, TECH·2) asks for them at once. An answer left
// empty is sent empty. The readings and what came with them are kept
// together, and each answer goes to Life Context, which keeps nothing while
// Off (D134). A call that fails after its two further tries keeps everything
// already said: the night goes on from that call the next time. Nothing of a
// night is logged: a failure logs its step and status (R3).
import 'package:flutter/foundation.dart';

import '../core/safe_log.dart';
import '../journal/journal.dart';
import '../journal/night.dart';
import '../journal/returning.dart';
import '../words/lines.g.dart';
import 'conversation.dart';
import 'correction.dart';
import 'send.dart';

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

/// Where a session stands.
enum Stage { idle, waiting, mirror, turn, read, failed, nothing, gone }

/// What a session waits for, so its label can say (AI·7, AI·1, AI·2, AI·3).
enum Wait { mirror, first, next, readings }

bool _blank(String s) => s.trim().isEmpty;

/// The calls kept so far, with [more].
List<ModelUsage>? plusUsage(List<ModelUsage>? had, List<ModelUsage>? more) =>
    more == null ? had : [...?had, ...more];

/// One night's interpretation, from Start Interpretation to its readings.
final class Session extends ChangeNotifier {
  Session({required this.journal, required this.id, required this.send, this.capture});

  final Journal journal;
  final NightSend send;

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

  bool _again() => !_closed;

  /// Opens the session where the night left it.
  Future<void> start() async {
    final n = _night = await journal.night(id);
    if (_closed) return;
    if (n == null) return _to(Stage.gone);
    _was = n.dreams;
    if (n.hasReading) return _to(Stage.read);
    final talk = n.talk;
    if (talk == null) {
      // A night never begun, or stopped halfway in the opening before version 7: from its mirror.
      if (n.dreams.isEmpty) return _to(Stage.nothing);
      return _askMirror(n);
    }
    if (talk.mirror case final mirror?) {
      // The dreams changed since the mirror was built (D169): it is asked
      // again from the current ones; its corrections are lost, no word is.
      if (talk.built case final built? when !listEquals(built, n.dreams)) {
        if (n.dreams.isEmpty) {
          if (await _keep(null)) _to(Stage.nothing);
          return;
        }
        return _askMirror(n);
      }
      _mirror = [...mirror];
      return _to(Stage.mirror);
    }
    return talk.waiting && !talk.now ? _to(Stage.turn) : _ask();
  }

  Future<void> _askMirror(Night n) async {
    _to(Stage.waiting, Wait.mirror);
    final MirrorAnswer answer;
    try {
      answer = await tried(() => send.mirror(mirrorRequest(n)), again: _again);
    } on Object catch (e) {
      return _fail(LogEvent.openingFailed, [0, e is SendFailure ? e.status : -3]);
    }
    if (_closed) return;
    _mirror = answer.dreams;
    if (await _keep(Talk(mirror: _mirror, built: n.dreams), usage: plusUsage(n.usage, answer.usage))) {
      _to(Stage.mirror);
    }
  }

  // Keeps [talk] (and [dreams] with it) in the night. False when the night is
  // gone or could not be kept (the stage says which).
  Future<bool> _keep(Talk? talk, {List<ModelUsage>? usage, List<String>? dreams, List<String>? was}) async {
    final bool there;
    try {
      there = await journal.keepTalk(id, talk, usage: usage, dreams: dreams, was: was);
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
    if (mirror.any(_blank)) return;
    await _keep(Talk(mirror: mirror, built: _night?.talk?.built));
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
  /// model and applied to the boxes as they stand. The new boxes are kept;
  /// completes with the words left unplaced, the model's own first (head's
  /// message 42). Null, and nothing changed, when it is not the mirror, a
  /// send is under way, the page is gone, there is nothing said, a box is
  /// blank, the build has no correction, or the send failed.
  Future<List<String>?> correct(String utterance) async {
    final correct = send.correct;
    if (_closed || _busy || _stage != Stage.mirror || correct == null) return null;
    if (_blank(utterance) || _mirror.any(_blank)) return null;
    List<String>? left;
    await _once(() async {
      final CorrectionAnswer answer;
      try {
        answer = await tried(
          () => correct({'lang': _night!.lang.name, 'dreams': [..._mirror], 'utterance': utterance}),
          again: _again,
        );
      } on Object catch (e) {
        // Only a log: the boxes and the night stay as they were.
        if (!_closed) SafeLog.event(LogEvent.openingFailed, [2, e is SendFailure ? e.status : -3]);
        return;
      }
      if (_closed) return;
      final applied = applyOps(_mirror, utterance, answer.ops);
      if (!await _keep(
        Talk(mirror: applied.dreams, built: _night?.talk?.built),
        usage: plusUsage(_night?.usage, answer.usage),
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
    if (_busy || _stage != Stage.mirror || _mirror.any(_blank)) return false;
    await _once(() async {
      if (!await _keep(Talk(), dreams: _mirror, was: _was)) return;
      await _ask();
    });
    return true;
  }

  // One turn of /night, from the night as kept.
  Future<void> _ask() async {
    final talk = _night!.talk!;
    final want = wantNext(talk);
    _to(Stage.waiting, want == wantRead ? Wait.readings : (talk.rounds.isEmpty ? Wait.first : Wait.next));
    final n = _night!;
    final NightAnswer answer;
    try {
      final body = turnRequest(n, want, returningFor(n, await journal.newestFirst()));
      answer = await tried(() async {
        final a = await send.night(body);
        // A reply, or questions where readings were wanted, is no answer to this turn.
        if (a is Replies || (a is Asks && want == wantRead)) throw const SendFailure(-1);
        return a;
      }, again: _again);
    } on Object catch (e) {
      return _fail(want == wantRead ? LogEvent.readingFailed : LogEvent.openingFailed,
          [if (want != wantRead) 1, e is SendFailure ? e.status : -3]);
    }
    if (_closed) return;
    final usage = plusUsage(n.usage, answer.usage);
    switch (answer) {
      case Asks():
        final next = talk.next(rounds: [...talk.rounds, Round(answer.questions)], instruction: answer.instruction);
        if (await _keep(next, usage: usage)) _to(Stage.turn);
      case Reads():
        await _keepReadings(talk, answer, usage);
      case Replies():
        return;
    }
  }

  Future<void> _keepReadings(Talk talk, Reads answer, List<ModelUsage>? usage) async {
    final readings = [for (final r in answer.readings) Reading(r.lens, r.text)];
    final held = talk.next(
      // A round asked and left for Interpret Now with nothing typed was answered with nothing.
      rounds: [for (final r in talk.rounds) r.answer == null ? r.withAnswer('') : r],
      alongside: Alongside(
        across: answer.across,
        back: answer.back,
        standsOn: [for (final r in answer.readings) r.standsOn],
        images: answer.images,
        scenery: answer.scenery,
      ),
      instruction: answer.instruction,
    );
    final bool there;
    try {
      there = await journal.keepRead(id, readings, held, usage: usage);
      _night = await journal.night(id);
    } on Object {
      SafeLog.event(LogEvent.readingKeepFailed);
      return _to(Stage.failed);
    }
    if (!there || _night == null) return _to(Stage.gone);
    for (final r in held.rounds) {
      if (r.answer case final words? when !_blank(words)) await capture?.call(id, words);
    }
    SafeLog.event(LogEvent.readingRead, [readings.length]);
    _to(Stage.read);
  }

  /// The dreamer's answer to the round asked, empty or not. Said with
  /// Interpret Now, the rest is kept and the readings follow.
  Future<bool> answer(String text) async {
    if (_busy || _stage != Stage.turn) return false;
    final (:rest, :now) = interpretNowIn(text, _night!.lang);
    await _once(() => _answered(rest, now: now));
    return true;
  }

  /// Interpret Now, pressed: what is [typed] is kept as the answer first.
  Future<void> interpretNow([String typed = '']) async {
    if (_busy || _stage != Stage.turn) return;
    await _once(() => _answered(interpretNowIn(typed, _night!.lang).rest, now: true));
  }

  Future<void> _answered(String rest, {required bool now}) async {
    final talk = _night!.talk!;
    final rounds = [...talk.rounds];
    rounds.last = rounds.last.withAnswer(rest.trim().isEmpty ? '' : rest);
    if (!await _keep(talk.next(rounds: rounds, now: now))) return;
    return _ask();
  }

  // A failed step: everything said stays, and the next start goes on from it.
  Future<void> _fail(LogEvent code, List<num> numbers) async {
    if (_closed) return;
    SafeLog.event(code, numbers);
    _to(Stage.failed);
  }
}
