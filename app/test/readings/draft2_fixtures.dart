// The invented cases of Draft 2's opening document, read from the one checked
// copy under server/scripts/draft2/ (head's message 43, item 60): no case's
// words are written again in a test. An entry is a line of the copy that
// begins with its name in bold; its text runs to the next such line or to a
// blank line. The quoted parts of an entry are returned in the order they are
// written, and a test states how many it expects, so a changed copy fails
// loudly instead of testing something else.
import 'dart:io';

const _copy = '../server/scripts/draft2/model-work-opening-draft-2.fixtures.md';
final _quoted = RegExp(r'"([^"]*)"');

/// The text of entry [name] (such as `N21`), whole.
String entryText(String name) {
  final lines = File(_copy).readAsStringSync().split('\n');
  final start = lines.indexWhere((l) => l.startsWith('- **$name '));
  if (start < 0) throw StateError('no-entry');
  final out = <String>[];
  for (final l in lines.skip(start)) {
    if (out.isNotEmpty && (l.trim().isEmpty || l.startsWith('- **') || l.startsWith('**'))) break;
    out.add(l);
  }
  return out.join(' ').replaceAll(RegExp(r'\s+'), ' ');
}

/// The quoted parts of entry [name] in order, exactly [count] of them.
List<String> quotesOf(String name, int count) {
  final all = [for (final m in _quoted.allMatches(entryText(name))) m.group(1)!];
  if (all.length != count) throw StateError('quotes-changed');
  return all;
}
