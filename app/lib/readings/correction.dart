// The correction (step B; head's message 42; main-path.md, The Mirror): the
// dreamer says or types something at the mirror and the model answers with
// operations on the boxes, never a sentence of its own. Each operation is
// checked on its own, in order, on the list as it stands, and applied only
// when it holds (steps.json B, exact_check): a failing one is not applied
// and its words stay unplaced, and the ones that pass stand. The phone only
// cuts, joins, moves and places the dreamer's own words, adding at most a
// single joining space (R1).
import 'package:flutter/foundation.dart';

/// QUESTION (to the head, plan Part 11): dream numbers are counted from this.
/// A guess that the files do not settle: one-based, as the dreamer sees the
/// dreams numbered. [move]'s `to` uses the same base.
const int dreamNumberBase = 1;

/// QUESTION (to the head, plan Part 11): the list an operation's numbers
/// refer to. A guess that the files do not settle: the list as it stands when
/// the operation is applied, after the earlier ones, not as it was shown.
List<String> numberingList(List<String> shown, List<String> current) => current;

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

/// More of the night, told now: [text], after dream [dream] or, with none,
/// at the end. Not applied in this build (its meaning is a question).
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
  if (phrase.isEmpty || phrase != phrase.trim()) return null;
  final words = phrase.split(_runs).map(RegExp.escape);
  final found = RegExp(words.join(r'\s+'));
  final first = found.firstMatch(text);
  if (first == null || found.allMatches(text, first.start + 1).isNotEmpty) return null;
  return first;
}

/// Where [phrase] begins in [text] when it is a start (head's message 41): its
/// one match at or after [floor] (so never at the text's first character),
/// just after whitespace. Else null.
int? startOf(String text, String phrase, int floor) {
  final at = anchorIn(text, phrase)?.start;
  if (at == null || at < floor || at == 0 || !_space.hasMatch(text[at - 1])) return null;
  return at;
}

// A mark, a joiner or an emoji's skin tone, which cannot begin a cluster.
final _joins = RegExp(r'^[\p{M}\u200D\u{1F3FB}-\u{1F3FF}]', unicode: true);

// Whether a cut or an insertion at [at] would fall inside what is one
// character on the screen: between the halves of a surrogate pair, before a
// mark or a skin tone, or beside a joiner. A guess at the clusters that
// matter; flags are not looked at.
bool _inside(String text, int at) {
  if (at <= 0 || at >= text.length) return false;
  final before = text.codeUnitAt(at - 1);
  final after = text.codeUnitAt(at);
  if (before >= 0xD800 && before <= 0xDBFF && after >= 0xDC00 && after <= 0xDFFF) return true;
  return before == 0x200D || _joins.hasMatch(text.substring(at));
}

String _words(Iterable<String> parts) => parts.join().replaceAll(_blanks, '');

bool _blank(String s) => s.trim().isEmpty;

// Two dreams as one, a single space between.
String _joined(String a, String b) => '${a.trim()} ${b.trim()}';

// [text] is not blank and is a verbatim part of [utterance].
bool _said(String text, String utterance) => !_blank(text) && utterance.contains(text);

// The one place [part] occurs in [whole], plainly; else -1.
int _once(String whole, String part) {
  final at = part.isEmpty ? -1 : whole.indexOf(part);
  return at < 0 || whole.indexOf(part, at + 1) >= 0 ? -1 : at;
}

// Each operation's result: the new list, or null when it does not hold.
List<String>? _split(List<String> list, SplitOp op) {
  final i = _index(op.dream);
  if (i < 0 || i >= list.length) return null;
  final at = startOf(list[i], op.before, 1);
  if (at == null || _inside(list[i], at)) return null;
  final first = list[i].substring(0, at).trim();
  final second = list[i].substring(at).trim();
  if (first.isEmpty || second.isEmpty) return null;
  return [...list]..replaceRange(i, i + 1, [first, second]);
}

List<String>? _merge(List<String> list, MergeOp op) {
  final i = _index(op.first);
  if (op.second != op.first + 1 || i < 0 || i >= list.length - 1) return null;
  if (_blank(list[i]) || _blank(list[i + 1])) return null;
  return [...list]..replaceRange(i, i + 2, [_joined(list[i], list[i + 1])]);
}

List<String>? _move(List<String> list, MoveOp op) {
  final i = _index(op.dream);
  final to = _index(op.to);
  if (i < 0 || i >= list.length || to < 0 || to >= list.length) return null;
  final moved = [...list];
  moved.insert(to, moved.removeAt(i));
  return moved;
}

List<String>? _replace(List<String> list, ReplaceOp op, String utterance) {
  final i = _index(op.dream);
  if (i < 0 || i >= list.length || !_said(op.replacement, utterance)) return null;
  final at = _once(list[i], op.old);
  if (at < 0) return null;
  // The edges stay as they were: whitespace dropped or added at an edge would
  // glue two words or split one.
  if (_space.hasMatch(op.old[0]) != _space.hasMatch(op.replacement[0]) ||
      _space.hasMatch(op.old[op.old.length - 1]) != _space.hasMatch(op.replacement[op.replacement.length - 1])) {
    return null;
  }
  final end = at + op.old.length;
  if (_inside(list[i], at) || _inside(list[i], end)) return null;
  return [...list]..[i] = '${list[i].substring(0, at)}${op.replacement}${list[i].substring(end)}';
}

List<String>? _insert(List<String> list, InsertOp op, String utterance) {
  final i = _index(op.dream);
  if (i < 0 || i >= list.length || !_said(op.text, utterance)) return null;
  final dream = list[i];
  final end = anchorIn(dream, op.after)?.end;
  if (end == null || _inside(dream, end)) return null;
  final text = op.text;
  // A single space only where the neighbour is not already whitespace; the
  // anchor never ends in whitespace, so only the text's first character counts.
  final spaceBefore = !_space.hasMatch(text[0]);
  final spaceAfter = end < dream.length && !_space.hasMatch(dream[end]) && !_space.hasMatch(text[text.length - 1]);
  final lead = spaceBefore ? ' ' : '';
  final trail = spaceAfter ? ' ' : '';
  return [...list]..[i] = [dream.substring(0, end), lead, text, trail, dream.substring(end)].join();
}

/// Whether [after] differs from [before] by [op] alone, in the dreamer's
/// words: a split or merge changes only whitespace, a move only the order,
/// an insert adds only its text after its anchor, a replace swaps only its
/// old text for its new, and an add changes nothing. The check that every
/// character of the account comes from the telling or the utterance.
bool conserved(Op op, List<String> before, List<String> after) {
  switch (op) {
    case SplitOp():
      return after.length == before.length + 1 && _words(after) == _words(before);
    case MergeOp():
      return after.length == before.length - 1 && _words(after) == _words(before);
    case MoveOp():
      return listEquals([...after]..sort(), [...before]..sort());
    case AddOp():
      return listEquals(after, before);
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

/// [dreams] with [ops] applied, each on its own, in order, on the list as it
/// stands (see [numberingList]); a failing operation is not applied, and the
/// text it would have placed, [utterance]'s words, is in `unplaced` (the
/// utterance whole when that text is not in it): an
/// insert's, a replace's or an add's (a split, merge or move has none). The
/// ones that pass stand. [dreams] is never changed.
({List<String> dreams, List<String> unplaced}) applyOps(List<String> dreams, String utterance, List<Op> ops) {
  var list = [...dreams];
  final unplaced = <String>[];
  for (final op in ops) {
    final here = numberingList(dreams, list);
    final List<String>? next = switch (op) {
      SplitOp() => _split(here, op),
      MergeOp() => _merge(here, op),
      MoveOp() => _move(here, op),
      ReplaceOp() => _replace(here, op, utterance),
      InsertOp() => _insert(here, op, utterance),
      // Its meaning is a question: never applied in this build.
      AddOp() => null,
    };
    if (next != null && conserved(op, here, next)) {
      list = next;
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
  return (dreams: list, unplaced: unplaced);
}
