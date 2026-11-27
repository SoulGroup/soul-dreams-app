// The correction (step B; head's message 42; main-path.md, The Mirror): the
// dreamer says or types something at the mirror and the model answers with
// operations on the boxes, never a sentence of its own. Each operation is
// checked on its own, in order, and applied only when it holds (steps.json B,
// exact_check): a failing one is not applied and its words stay unplaced, and
// the ones that pass stand. Its dream numbers are the ones of the list the
// model was shown (head's message 43), mapped through the operations before
// it. The phone only cuts, joins, moves and places the dreamer's own words,
// adding at most a single joining space (R1).
import 'package:flutter/foundation.dart';

/// QUESTION (to the head, plan Part 11): dream numbers are counted from this.
/// A guess that the files do not settle: one-based, as the dreamer sees the
/// dreams numbered. [move]'s `to` uses the same base.
const int dreamNumberBase = 1;

/// Whether an add is applied (head's message 43): until B.md states what an
/// add means it is not, and every add is a failing op whose text shows
/// unplaced. [applyOps] takes `applyAdd`, which defaults to this, so the
/// applied path is tested.
const bool addIsApplied = false;

int _index(int number) => number - dreamNumberBase;

/// One operation of the model's answer (steps.json B).
@immutable
sealed class Op {
  const Op();

  /// What makes two operations equal.
  List<Object?> get fields;

  @override
  bool operator ==(Object other) => other.runtimeType == runtimeType && listEquals(fields, (other as Op).fields);

  @override
  int get hashCode => Object.hash(runtimeType, Object.hashAll(fields));
}

/// Dream [dream] was two: the second begins at [before].
final class SplitOp extends Op {
  const SplitOp({required this.dream, required this.before});

  final int dream;
  final String before;

  @override
  List<Object?> get fields => [dream, before];
}

/// Dreams [first] and [second] were one.
final class MergeOp extends Op {
  const MergeOp({required this.first, required this.second});

  final int first;
  final int second;

  @override
  List<Object?> get fields => [first, second];
}

/// Dream [dream] goes to place [to].
final class MoveOp extends Op {
  const MoveOp({required this.dream, required this.to});

  final int dream;
  final int to;

  @override
  List<Object?> get fields => [dream, to];
}

/// In dream [dream], [old] becomes [replacement] (the wire's `new`).
final class ReplaceOp extends Op {
  const ReplaceOp({required this.dream, required this.old, required this.replacement});

  final int dream;
  final String old;
  final String replacement;

  @override
  List<Object?> get fields => [dream, old, replacement];
}

/// [text] goes into dream [dream] right after [after].
final class InsertOp extends Op {
  const InsertOp({required this.dream, required this.after, required this.text});

  final int dream;
  final String after;
  final String text;

  @override
  List<Object?> get fields => [dream, after, text];
}

/// More of the night, told now: [text], at the end of dream [dream] or, with
/// none, of the night's last box; never a new dream. Not applied until
/// [addIsApplied] is true (its meaning is a question).
final class AddOp extends Op {
  const AddOp({required this.dream, required this.text});

  final int? dream;
  final String text;

  @override
  List<Object?> get fields => [dream, text];
}

/// The operation in [x], as the server sends it, or null when it is not of
/// the shape of exactly one operation, each key given and no other.
Op? opFromJson(Object? x) {
  if (x is! Map<String, Object?>) return null;
  final keys = x.keys.toSet();
  bool is_(Set<String> own) => keys.length == own.length + 1 && keys.containsAll(own);
  switch (x['op']) {
    case 'split' when is_({'dream', 'before'}):
      if (x case {'dream': final int dream, 'before': final String before}) return SplitOp(dream: dream, before: before);
    case 'merge' when is_({'first', 'second'}):
      if (x case {'first': final int first, 'second': final int second}) return MergeOp(first: first, second: second);
    case 'move' when is_({'dream', 'to'}):
      if (x case {'dream': final int dream, 'to': final int to}) return MoveOp(dream: dream, to: to);
    case 'replace' when is_({'dream', 'old', 'new'}):
      if (x case {'dream': final int dream, 'old': final String old, 'new': final String now}) {
        return ReplaceOp(dream: dream, old: old, replacement: now);
      }
    case 'insert' when is_({'dream', 'after', 'text'}):
      if (x case {'dream': final int dream, 'after': final String after, 'text': final String text}) {
        return InsertOp(dream: dream, after: after, text: text);
      }
    case 'add' when is_({'dream', 'text'}):
      if (x case {'dream': final int? dream, 'text': final String text}) return AddOp(dream: dream, text: text);
  }
  return null;
}

final _space = RegExp(r'^\s$');
final _blanks = RegExp(r'\s');
final _runs = RegExp(r'\s+');

/// Where [phrase] occurs in [text], the one match; else null (step A's cut
/// and the correction's split and insert find their anchors with this one
/// function, head's messages 41, 42). Code point for code point, except that
/// any run of whitespace in the phrase matches any run of whitespace in the
/// text; the phrase is not empty and has no whitespace at its edges; found
/// exactly once, an overlapping occurrence counted.
RegExpMatch? anchorIn(String text, String phrase) {
  final found = _found(text, phrase);
  return found.length == 1 ? found.single : null;
}

// The first match of [phrase] in [text] and, when there is one, the next
// match beginning after the first's start (so an overlap counts): none, one,
// or two. Not found at all when the phrase is empty or padded.
List<RegExpMatch> _found(String text, String phrase) {
  if (phrase.isEmpty || phrase != phrase.trim()) return const [];
  final words = phrase.split(_runs).map(RegExp.escape);
  final found = RegExp(words.join(r'\s+'));
  final first = found.firstMatch(text);
  if (first == null) return const [];
  return [first, ...found.allMatches(text, first.start + 1).take(1)];
}

/// Where [phrase] begins in [text] when it is a start (head's messages 41,
/// 61): its one match at or after [floor] (so never at the text's first
/// character), just after whitespace, and where a cut is possible (see
/// [startAt]). Else null.
int? startOf(String text, String phrase, int floor) {
  final at = anchorIn(text, phrase)?.start;
  return at == null ? null : startAt(text, at, floor);
}

/// [at] when a start may begin there in [text] (see [startOf]), else null: a
/// start whose first character is a mark, a joiner or a skin tone is refused,
/// because the mark belongs to the whitespace before it.
int? startAt(String text, int at, int floor) {
  if (at < floor || at == 0 || !_space.hasMatch(text[at - 1]) || _inside(text, at)) return null;
  return at;
}

// What cannot begin a cluster: a mark, a zero-width joiner or non-joiner, an
// emoji's skin tone, a tag character of a flag sequence, a Hangul vowel or
// final jamo.
final _joins = RegExp(r'^[\p{M}\u200C\u200D\u{1F3FB}-\u{1F3FF}\u{E0020}-\u{E007F}\u1160-\u11FF\uD7B0-\uD7FF]', unicode: true);

final _regional = RegExp(r'^[\u{1F1E6}-\u{1F1FF}]', unicode: true);

// Whether [at] falls between the two halves of a flag: before a regional
// indicator that follows an odd run of them.
bool _flagSplit(String text, int at) {
  if (!_regional.hasMatch(text.substring(at))) return false;
  var run = 0;
  for (final r in text.substring(0, at).runes.toList().reversed) {
    if (r < 0x1F1E6 || r > 0x1F1FF) break;
    run++;
  }
  return run.isOdd;
}

// Whether a cut or an insertion at [at] would fall inside what is one
// character on the screen: between the halves of a surrogate pair or a flag,
// before a mark, a skin tone, a tag character or a jamo, or beside a joiner.
// A guess at the clusters that matter, with no package; Indic and prepended
// clusters are not looked at.
bool _inside(String text, int at) {
  if (at <= 0 || at >= text.length) return false;
  final before = text.codeUnitAt(at - 1);
  final after = text.codeUnitAt(at);
  if (before >= 0xD800 && before <= 0xDBFF && after >= 0xDC00 && after <= 0xDFFF) return true;
  return before == 0x200D || _joins.hasMatch(text.substring(at)) || _flagSplit(text, at);
}

String _words(Iterable<String> parts) => parts.join().replaceAll(_blanks, '');

bool _blank(String s) => s.trim().isEmpty;

// Two dreams as one, a single space between.
String _joined(String a, String b) => '${a.trim()} ${b.trim()}';

// [text] is not blank and is a verbatim part of [utterance].
bool _said(String text, String utterance) => !_blank(text) && utterance.contains(text);

// What may follow an insert's anchor: whitespace or punctuation.
final _wordEnd = RegExp(r'^[\s\p{P}]', unicode: true);

// Whether [at] is at the end of a word in [text]: at the end of the text, or
// before whitespace or punctuation.
bool _atWordEnd(String text, int at) => at >= text.length || _wordEnd.hasMatch(text.substring(at));

// A box of the mirror, with the numbers of the shown dreams it came from.
@immutable
class _Box {
  const _Box(this.text, this.origins);

  final String text;
  final Set<int> origins;
}

// An operation applied: the new boxes, and the operation with its numbers
// counted in the list it was applied to, as [conserved] reads it.
typedef _Step = ({List<_Box> boxes, Op resolved});

List<String> _texts(List<_Box> boxes) => [for (final b in boxes) b.text];

// The places of the boxes that came from the shown dream [number].
List<int> _candidates(List<_Box> boxes, int number) => [
  for (final (i, b) in boxes.indexed)
    if (b.origins.contains(number)) i,
];

// Where [part] occurs in [whole], plainly: none, one, or two (an overlap
// counts).
List<int> _plainFound(String whole, String part) {
  final at = part.isEmpty ? -1 : whole.indexOf(part);
  if (at < 0) return const [];
  final next = whole.indexOf(part, at + 1);
  return [at, if (next >= 0) next];
}

// The one place [part] occurs in [whole], plainly; else -1.
int _once(String whole, String part) {
  final found = _plainFound(whole, part);
  return found.length == 1 ? found.single : -1;
}

// The one match of [phrase] over the [candidates] boxes together (so a
// phrase in each half of a split dream is found twice); else null.
({int box, RegExpMatch at})? _theOne(List<_Box> boxes, List<int> candidates, String phrase) {
  final all = [
    for (final i in candidates)
      for (final m in _found(boxes[i].text, phrase)) (box: i, at: m),
  ];
  return all.length == 1 ? all.single : null;
}

// The same over plain text: the box and the place.
({int box, int at})? _plainOne(List<_Box> boxes, List<int> candidates, String part) {
  final all = [
    for (final i in candidates)
      for (final at in _plainFound(boxes[i].text, part)) (box: i, at: at),
  ];
  return all.length == 1 ? all.single : null;
}

// Each operation's result: the new boxes, or null when it does not hold. The
// dream numbers are the shown ones: a text operation's anchor must occur once
// over every box that came from that dream.
_Step? _split(List<_Box> boxes, SplitOp op) {
  final one = _theOne(boxes, _candidates(boxes, op.dream), op.before);
  if (one == null) return null;
  final box = boxes[one.box];
  final at = startAt(box.text, one.at.start, 1);
  if (at == null) return null;
  final first = box.text.substring(0, at).trim();
  final second = box.text.substring(at).trim();
  if (first.isEmpty || second.isEmpty) return null;
  return (
    boxes: [...boxes]..replaceRange(one.box, one.box + 1, [_Box(first, box.origins), _Box(second, box.origins)]),
    resolved: SplitOp(dream: one.box + dreamNumberBase, before: op.before),
  );
}

// The last box of the first dream and the first of the second, which must be
// two boxes side by side, in that order.
_Step? _merge(List<_Box> boxes, MergeOp op) {
  final firsts = _candidates(boxes, op.first);
  final seconds = _candidates(boxes, op.second);
  if (firsts.isEmpty || seconds.isEmpty) return null;
  final a = firsts.last;
  if (seconds.first != a + 1) return null;
  if (_blank(boxes[a].text) || _blank(boxes[a + 1].text)) return null;
  final merged = _Box(_joined(boxes[a].text, boxes[a + 1].text), {...boxes[a].origins, ...boxes[a + 1].origins});
  return (
    boxes: [...boxes]..replaceRange(a, a + 2, [merged]),
    resolved: MergeOp(first: a + dreamNumberBase, second: a + 1 + dreamNumberBase),
  );
}

// QUESTION (to the head, plan Part 11): where a move's `to` puts the box. A
// guess that the files do not settle: a place in the current list, counted
// from the same base as the dream numbers, in the list as it is once the box
// has left (so the last place is the list's length). The place in the list
// without the box, or null when there is none.
int? _moveTo(int to, int length) {
  final i = _index(to);
  return i < 0 || i >= length ? null : i;
}

_Step? _move(List<_Box> boxes, MoveOp op) {
  final found = _candidates(boxes, op.dream);
  if (found.length != 1) return null;
  final to = _moveTo(op.to, boxes.length);
  if (to == null) return null;
  final moved = [...boxes];
  moved.insert(to, moved.removeAt(found.single));
  return (boxes: moved, resolved: MoveOp(dream: found.single + dreamNumberBase, to: op.to));
}

_Step? _replace(List<_Box> boxes, ReplaceOp op, String utterance) {
  if (!_said(op.replacement, utterance)) return null;
  final one = _plainOne(boxes, _candidates(boxes, op.dream), op.old);
  if (one == null) return null;
  final dream = boxes[one.box].text;
  final at = one.at;
  // The edges stay as they were: whitespace dropped or added at an edge would
  // glue two words or split one.
  if (_space.hasMatch(op.old[0]) != _space.hasMatch(op.replacement[0]) ||
      _space.hasMatch(op.old[op.old.length - 1]) != _space.hasMatch(op.replacement[op.replacement.length - 1])) {
    return null;
  }
  final end = at + op.old.length;
  if (_inside(dream, at) || _inside(dream, end)) return null;
  // Taking a dream away is the dreamer's own act: never the whole of it.
  if (op.old.trim() == dream.trim()) return null;
  final text = '${dream.substring(0, at)}${op.replacement}${dream.substring(end)}';
  if (_blank(text)) return null;
  // The new words join the old at characters too.
  if (_inside(text, at) || _inside(text, at + op.replacement.length)) return null;
  return (
    boxes: [...boxes]..[one.box] = _Box(text, boxes[one.box].origins),
    resolved: ReplaceOp(dream: one.box + dreamNumberBase, old: op.old, replacement: op.replacement),
  );
}

_Step? _insert(List<_Box> boxes, InsertOp op, String utterance) {
  if (!_said(op.text, utterance)) return null;
  final one = _theOne(boxes, _candidates(boxes, op.dream), op.after);
  if (one == null) return null;
  final dream = boxes[one.box].text;
  final end = one.at.end;
  if (_inside(dream, end) || !_atWordEnd(dream, end)) return null;
  final text = op.text;
  // A single space only where the neighbour is not already whitespace; the
  // anchor never ends in whitespace, so only the text's first character counts.
  final spaceBefore = !_space.hasMatch(text[0]);
  final spaceAfter = end < dream.length && !_space.hasMatch(dream[end]) && !_space.hasMatch(text[text.length - 1]);
  final lead = spaceBefore ? ' ' : '';
  final trail = spaceAfter ? ' ' : '';
  final result = [dream.substring(0, end), lead, text, trail, dream.substring(end)].join();
  final from = end + lead.length;
  if (_inside(result, from) || _inside(result, from + text.length)) return null;
  return (
    boxes: [...boxes]..[one.box] = _Box(result, boxes[one.box].origins),
    resolved: InsertOp(dream: one.box + dreamNumberBase, after: op.after, text: op.text),
  );
}

// An add: [AddOp.text] at the very end of the last box of dream n, or of the
// night, a single space between only where both characters are not
// whitespace; never a new dream.
_Step? _add(List<_Box> boxes, AddOp op, String utterance) {
  if (boxes.isEmpty || !_said(op.text, utterance)) return null;
  final n = op.dream;
  final int i;
  if (n == null) {
    i = boxes.length - 1;
  } else {
    final found = _candidates(boxes, n);
    if (found.isEmpty) return null;
    i = found.last;
  }
  final dream = boxes[i].text;
  final glue = dream.isNotEmpty && !_space.hasMatch(dream[dream.length - 1]) && !_space.hasMatch(op.text[0]);
  final gap = glue ? ' ' : '';
  final text = '$dream$gap${op.text}';
  if (_inside(text, dream.length) || _inside(text, text.length - op.text.length)) return null;
  return (
    boxes: [...boxes]..[i] = _Box(text, boxes[i].origins),
    resolved: AddOp(dream: i + dreamNumberBase, text: op.text),
  );
}

/// Whether [after] differs from [before] by [op] alone, in the dreamer's
/// words, [op]'s dream numbers counted in [before]: a split or merge changes
/// only whitespace, a move only the order, an insert adds only its text after
/// its anchor, a replace swaps only its old text for its new, and an add
/// ends one box (the last with no number) with its text. The check that every
/// character of the account comes from the telling or the utterance.
bool conserved(Op op, List<String> before, List<String> after) {
  switch (op) {
    case SplitOp():
      return after.length == before.length + 1 && _words(after) == _words(before);
    case MergeOp():
      return after.length == before.length - 1 && _words(after) == _words(before);
    case MoveOp():
      return listEquals([...after]..sort(), [...before]..sort());
    case AddOp(:final dream, :final text):
      final i = dream == null ? before.length - 1 : _index(dream);
      if (i < 0 || i >= before.length || after.length != before.length) return false;
      return _words([after[i]]) == _words([before[i], text]) && _sameBut(before, after, i);
    case InsertOp(:final dream, after: final anchor, :final text):
      final i = _index(dream);
      if (i < 0 || i >= before.length || after.length != before.length) return false;
      final end = anchorIn(before[i], anchor)?.end;
      if (end == null) return false;
      final wanted = _words([before[i].substring(0, end), text, before[i].substring(end)]);
      return _words([after[i]]) == wanted && _sameBut(before, after, i);
    case ReplaceOp(:final dream, :final old, :final replacement):
      final i = _index(dream);
      if (i < 0 || i >= before.length || after.length != before.length) return false;
      final at = _once(before[i], old);
      if (at < 0) return false;
      final wanted = _words([before[i].substring(0, at), replacement, before[i].substring(at + old.length)]);
      return _words([after[i]]) == wanted && _sameBut(before, after, i);
  }
}

// Every box but [i] is the same.
bool _sameBut(List<String> before, List<String> after, int i) =>
    [for (final (j, d) in before.indexed) if (j != i) d].join('\u0000') ==
    [for (final (j, d) in after.indexed) if (j != i) d].join('\u0000');

/// [dreams] with [ops] applied, each on its own, in order; a failing operation
/// is not applied, and the text it would have placed, [utterance]'s words, is
/// in `unplaced` (the utterance whole when that text is not in it): an
/// insert's, a replace's or an add's (a split, merge or move has none). The
/// ones that pass stand. The dream numbers are those of [dreams], the list as
/// shown to the model, whatever the operations before did to it. An add is
/// applied only when [applyAdd] is true. [dreams] is never changed.
({List<String> dreams, List<String> unplaced}) applyOps(
  List<String> dreams,
  String utterance,
  List<Op> ops, {
  bool applyAdd = addIsApplied,
}) {
  var boxes = [for (final (i, d) in dreams.indexed) _Box(d, {i + dreamNumberBase})];
  final unplaced = <String>[];
  for (final op in ops) {
    final _Step? step = switch (op) {
      SplitOp() => _split(boxes, op),
      MergeOp() => _merge(boxes, op),
      MoveOp() => _move(boxes, op),
      ReplaceOp() => _replace(boxes, op, utterance),
      InsertOp() => _insert(boxes, op, utterance),
      // Its meaning is a question: applied only when asked.
      AddOp() => applyAdd ? _add(boxes, op, utterance) : null,
    };
    if (step != null && conserved(step.resolved, _texts(boxes), _texts(step.boxes))) {
      boxes = step.boxes;
      continue;
    }
    final text = switch (op) {
      ReplaceOp() => op.replacement,
      InsertOp() => op.text,
      AddOp() => op.text,
      _ => '',
    };
    // Only words the dreamer said are shown as theirs: the text of a failing
    // op that is not in the utterance shows the utterance whole, once.
    if (_blank(text)) continue;
    if (utterance.contains(text)) {
      unplaced.add(text);
    } else if (!unplaced.contains(utterance)) {
      unplaced.add(utterance);
    }
  }
  return (dreams: _texts(boxes), unplaced: unplaced);
}
