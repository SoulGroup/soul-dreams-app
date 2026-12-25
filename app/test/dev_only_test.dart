// The journal and the pending lines reach SoulDreams Dev only (D49 O1;
// D57 Q11). G8 reads direct imports only (banked item 25), so this test
// follows the ordinary forms of import, export and part (any quote, a
// conditional import's every alternative, comments, several lines or
// several directives to a line), from each entry point, through every file
// it reaches in lib/. It is a floor, not a proof: it does not read a
// directive written with no space after the keyword, as a raw string, with
// metadata or a script tag before it, with `//` inside its address, or
// with an address whose case differs from the file's (D66; D17).
// `flutter test` runs in app/.
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/onboarding/onboarding.dart';

final _blockComment = RegExp(r'/\*.*?\*/', dotAll: true);
// A directive's start: import, export, part or part of, then an address.
final _directive = RegExp(r"""^(?:import|export|part)\s+(?:of\s+)?['"]""");
// A conditional import's test, which may hold a quoted word of its own.
final _condition = RegExp(r'\bif\s*\([^)]*\)');
final _address = RegExp(r"""(['"])(.+?)\1""");

String _readFile(String path) => File(path).readAsStringSync();

/// Every address a directive in [text] names: any quote, every alternative
/// of a conditional import, whatever stands between the words and the
/// address, over any number of lines. Comments are not read.
Iterable<String> addressesIn(String text) sync* {
  final bare = text.replaceAll(_blockComment, ' ').split('\n').map((l) => l.split('//').first).join('\n');
  for (final statement in bare.split(';')) {
    final directive = statement.trim();
    if (!_directive.hasMatch(directive)) continue;
    for (final m in _address.allMatches(directive.replaceAll(_condition, ' '))) {
      yield m[2]!;
    }
  }
}

/// Every file in lib/ that [entry] reaches through its directives. [read]
/// gives a file's text (a synthetic tree in the tests of the walk itself).
Set<String> reached(String entry, {String Function(String path) read = _readFile}) {
  final seen = <String>{};
  final todo = [entry];
  while (todo.isNotEmpty) {
    final path = todo.removeLast();
    if (!seen.add(path)) continue;
    for (final uri in addressesIn(read(path))) {
      if (uri.startsWith('dart:')) continue;
      if (uri.startsWith('package:')) {
        if (uri.startsWith('package:souldreams/')) todo.add('lib/${uri.substring(19)}');
        continue;
      }
      todo.add(Uri.parse(path).resolve(uri).path);
    }
  }
  return seen;
}

void main() {
  const pending = 'lib/words/pending.g.dart';

  // The testers' app reaches none of it, and never the export (R8).
  test('lib/main.dart reaches no journal, onboarding or recording code, no pending line', () {
    final files = reached('lib/main.dart');
    expect(files, contains('lib/app.dart'));
    expect(files.where((f) => f.startsWith('lib/founder/')), isEmpty);
    expect(files.where((f) => f.startsWith('lib/journal/')), isEmpty);
    expect(files.where((f) => f.startsWith('lib/recording/')), isEmpty);
    expect(files.where((f) => f.startsWith('lib/onboarding/')), isEmpty);
    // Settings and the consents (D122): not the testers'.
    expect(files.where((f) => f.startsWith('lib/settings/')), isEmpty);
    // Life Context, its page and Dev's invented sentences (D131).
    expect(files.where((f) => f.startsWith('lib/life_context/')), isEmpty);
    // Feedback (D152 item 5).
    expect(files.where((f) => f.startsWith('lib/feedback/')), isEmpty);
    // The readings (head's message 33).
    expect(files.where((f) => f.startsWith('lib/readings/')), isEmpty);
    expect(files, isNot(contains(pending)));
  });

  // THE GATE is open (head's message 76): the founder's Cohort 0 app is SoulDreams Dev's journal, with the export,
  // on real nights. Its pending lines show their handles there (pending.g.dart: the words show in Dev only, R1).
  test("the founder's app reaches the journal and the export", () {
    final files = reached('lib/main_founder.dart');
    expect(files, containsAll(['lib/journal/pages/journal_page.dart', 'lib/journal/pages/night_page.dart']));
    expect(files, containsAll(['lib/onboarding/onboarding.dart', 'lib/onboarding/disclosure_page.dart']));
    expect(files, contains('lib/recording/record_microphone.dart'));
    expect(files, containsAll(['lib/settings/settings_page.dart', 'lib/settings/consent_page.dart']));
    expect(files, containsAll(['lib/founder/founder_export.dart', 'lib/founder/export_text.dart']));
    expect(files, containsAll(['lib/readings/send.dart', 'lib/readings/session.dart', 'lib/readings/painting.dart']));
    expect(files, containsAll(['lib/life_context/life_context.dart', 'lib/life_context/life_context_page.dart']));
    expect(files, containsAll(['lib/feedback/feedback.dart', 'lib/feedback/feedback_section.dart']));
  });

  // C17-P filed every pending line; MP·107 and MP·108 (D125 item 9; D161 item 1) are pending
  // again, on Life Context's consent page: SoulDreams Dev reaches them.
  test('SoulDreams Dev reaches the journal pages', () {
    final files = reached('lib/main_dev.dart');
    expect(files, contains(pending));
    expect(files, contains('lib/journal/search.dart'));
    expect(files, containsAll(['lib/settings/settings_page.dart', 'lib/settings/consent_page.dart']));
    expect(files, contains('lib/journal/pages/journal_page.dart'));
    expect(files, contains('lib/journal/pages/night_page.dart'));
    expect(files, contains('lib/recording/record_microphone.dart'));
    expect(files, containsAll(['lib/onboarding/onboarding.dart', 'lib/onboarding/disclosure_page.dart']));
    expect(files, containsAll(['lib/founder/founder_export.dart', 'lib/founder/export_text.dart']));
    expect(
      files,
      containsAll([
        'lib/life_context/sentences.dart',
        'lib/life_context/kept.dart',
        'lib/life_context/life_context.dart',
        'lib/life_context/life_context_page.dart',
        'lib/life_context/preview.dart',
      ]),
    );
    expect(files, containsAll(['lib/feedback/feedback.dart', 'lib/feedback/feedback_section.dart']));
    expect(files, containsAll(['lib/readings/send.dart', 'lib/readings/painting.dart']));
    expect(files, containsAll(['lib/readings/session.dart', 'lib/readings/interpretation_page.dart', 'lib/readings/after.dart']));
  });

  // R8, D108: the journal's pages, which testers will get, carry only the
  // hook; nothing in lib/journal/ reaches the export.
  test('nothing in lib/journal/ reaches lib/founder/', () {
    final journal = [
      for (final f in Directory('lib/journal').listSync(recursive: true))
        if (f is File && f.path.endsWith('.dart')) f.path,
    ];
    expect(journal, contains('lib/journal/pages/night_page.dart'));
    for (final f in journal) {
      expect(reached(f).where((r) => r.startsWith('lib/founder/')), isEmpty, reason: f);
    }
  });

  // D106 3: no tester or founder build shows onboarding or the full disclosure
  // while any part it shows has no line. (They show neither today; this holds
  // when a later ruling lets them.)
  test('no tester or founder build while a part lacks a line', () {
    for (final entry in ['lib/main.dart', 'lib/main_founder.dart']) {
      if (Onboarding.missing.isEmpty) continue;
      expect(reached(entry).where((f) => f.startsWith('lib/onboarding/')), isEmpty, reason: entry);
    }
  });

  test('the walk follows relative and package imports', () {
    final files = reached('lib/journal/pages/night_page.dart');
    expect(files, containsAll(['lib/words/lines.g.dart', 'lib/journal/night.dart', 'lib/design/tokens.g.dart']));
  });

  // D65 (the review of Task 12): the walk is proved on synthetic trees, one
  // for each ordinary form of a directive (see the header for what it leaves).
  Set<String> walk(Map<String, String> tree) => reached('lib/main.dart', read: (p) => tree[p] ?? (throw StateError(p)));

  const j = 'lib/journal/j.dart';

  test('the walk follows double-quoted directives', () {
    expect(walk({'lib/main.dart': 'import "journal/j.dart";', j: ''}), contains(j));
    expect(walk({'lib/main.dart': 'export "journal/j.dart";', j: ''}), contains(j));
  });

  test('the walk follows every alternative of a conditional import', () {
    final files = walk({
      'lib/main.dart': "import 'stub.dart'\n    if (dart.library.io) 'journal/j.dart'\n    if (dart.library.html == \"true\") 'journal/h.dart';",
      'lib/stub.dart': '',
      j: '',
      'lib/journal/h.dart': '',
    });
    expect(files, containsAll([j, 'lib/journal/h.dart', 'lib/stub.dart']));
  });

  test('the walk follows part directives, both ways', () {
    expect(walk({'lib/main.dart': "part 'journal/j.dart';", j: ''}), contains(j));
    expect(walk({'lib/main.dart': "part of 'journal/j.dart';", j: ''}), contains(j));
  });

  test('the walk follows a directive with a comment before its address', () {
    expect(walk({'lib/main.dart': "import /* x */ 'journal/j.dart';", j: ''}), contains(j));
    expect(walk({'lib/main.dart': "import // x\n    'journal/j.dart';", j: ''}), contains(j));
  });

  test('the walk follows multi-line directives, and two on a line', () {
    expect(walk({'lib/main.dart': "import\n  'journal/j.dart'\n  show X,\n  hide Y;", j: ''}), contains(j));
    final files = walk({'lib/main.dart': "import 'a.dart'; import 'journal/j.dart' as j;", 'lib/a.dart': '', j: ''});
    expect(files, containsAll(['lib/a.dart', j]));
  });

  test('the walk skips comments and other packages', () {
    final files = walk({
      'lib/main.dart': [
        "/* x; import 'journal/j.dart'; */",
        "// import 'journal/j.dart';",
        "import 'dart:io';",
        "import 'package:flutter/material.dart';",
      ].join('\n'),
    });
    expect(files, {'lib/main.dart'});
  });

  test('the walk fails on an address that is not a file', () {
    expect(() => walk({'lib/main.dart': "import 'nowhere.dart';"}), throwsStateError);
  });

  test('the walk reaches lib/founder/ through a chain', () {
    final files = walk({
      'lib/main.dart': "import 'core/a.dart';",
      'lib/core/a.dart': "import '../founder/x.dart';",
      'lib/founder/x.dart': '',
    });
    expect(files.where((f) => f.startsWith('lib/founder/')), ['lib/founder/x.dart']);
  });

  test('the testers app reaches nothing of the founder (R8)', () {
    expect(reached('lib/main.dart').where((f) => f.startsWith('lib/founder/')), isEmpty);
  });
}
