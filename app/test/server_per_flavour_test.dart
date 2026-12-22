// Each build's server (D180): SoulDreams Dev and, with THE GATE open (head's
// message 76, C6-T: the founder confirmed that Anthropic's terms are saved),
// the founder's Cohort 0 app call only the Cohort 0 server, the one that may
// reach Anthropic. The testers' build never names it, holds no key and no
// address, and nothing in the app names Anthropic at all. No test runs the
// entry points, so this one reads them, comments removed.
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/gate.dart';

/// [line] without its `//` comment: a `//` inside a string literal (an address) stays.
String _bare(String line) {
  String? quote;
  for (var i = 0; i < line.length; i++) {
    final c = line[i];
    if (quote != null) {
      if (c == '\\') {
        i++;
      } else if (c == quote) {
        quote = null;
      }
    } else if (c == "'" || c == '"') {
      quote = c;
    } else if (c == '/' && i + 1 < line.length && line[i + 1] == '/') {
      return line.substring(0, i);
    }
  }
  return line;
}

String _code(String path) => File(path).readAsLinesSync().map(_bare).join('\n');

// Every call the entry points hand a server to.
const _calls = ['Recording.live(', 'liveFeedback(', 'liveReading(', 'liveOpening(', 'liveReflection(', 'livePainting('];

void main() {
  test('the comment stripper keeps an address and drops a note', () {
    expect(_bare("const a = 'https://api.example.com/v1'; // a note"), "const a = 'https://api.example.com/v1'; ");
    expect(_bare('x = "a // b"; y = 1; // c'), 'x = "a // b"; y = 1; ');
    expect(_bare("x = 'it\\'s // here'; // gone"), "x = 'it\\'s // here'; ");
    expect(_bare('// whole line'), '');
  });

  test('the gate is open: the founder confirmed the terms saved (C6-T)', () {
    expect(Gate.anthropicTermsSaved, isTrue);
  });

  for (final entry in ['lib/main_dev.dart', 'lib/main_founder.dart']) {
    test('$entry sends every call to the Cohort 0 server', () {
      final code = _code(entry);
      expect(code, contains('const server = Hosts.cohort0Server;'));
      expect(RegExp(r'Hosts\.server\b').hasMatch(code), isFalse);
      for (final call in _calls) {
        final at = code.indexOf(call);
        expect(at, greaterThan(0), reason: call);
        final end = code.indexOf(');', at);
        expect(code.substring(at, end), contains('server: server'), reason: call);
      }
    });
  }

  test("the founder's app takes its key by define, no Dev tool", () {
    final founder = _code('lib/main_founder.dart');
    expect(founder, contains("String.fromEnvironment('BETA_KEY')"));
    // Real nights: no preview, no phone check that writes a probe, no keyboard check, no seeded sentences.
    for (final dev in ['PREVIEW_READ', 'PREVIEW_KEPT', 'JOURNAL_SELF_CHECK', 'KEYBOARD_CHECK', 'allRead']) {
      expect(founder.contains(dev), isFalse, reason: dev);
    }
  });

  test("the testers' entry names no server, key or address", () {
    final testers = _code('lib/main.dart');
    expect(testers.contains('cohort0Server'), isFalse);
    expect(testers.contains('fromEnvironment'), isFalse);
    expect(testers.contains('server:'), isFalse);
    expect(testers.contains('Hosts.'), isFalse);
  });

  test('only hosts.dart and the two entry points name it in lib/', () {
    final named = [
      for (final f in Directory('lib').listSync(recursive: true).whereType<File>())
        if (f.path.endsWith('.dart') && _code(f.path).contains('cohort0Server')) f.path,
    ]..sort();
    expect(named, ['lib/core/hosts.dart', 'lib/main_dev.dart', 'lib/main_founder.dart']);
  });

  test('hosts.dart names it once, aliased nowhere', () {
    expect(RegExp(r'\bcohort0Server\b').allMatches(_code('lib/core/hosts.dart')).length, 1);
  });

  // C6-T: no tester build holds or reaches Anthropic's key. The key lives in the Cohort 0 deployment's parameter
  // store and nowhere on the phone: no file the app is built from names Anthropic, a key define for it, or its host.
  test('nothing the app is built from names Anthropic', () {
    final built = [
      for (final f in Directory('lib').listSync(recursive: true).whereType<File>())
        // The register's lines (lib/words/) may name Anthropic to the dreamer: they are words, not a key or a host.
        if (f.path.endsWith('.dart') && !f.path.startsWith('lib/words/')) f.path,
      for (final f in Directory('ios/Flutter').listSync().whereType<File>())
        if (f.path.endsWith('.xcconfig')) f.path,
      'ios/Runner/Info.plist',
      for (final f in Directory('ios/Runner').listSync().whereType<File>())
        if (f.path.endsWith('.swift')) f.path,
      'pubspec.yaml',
    ];
    expect(built, isNotEmpty);
    for (final path in built) {
      final text = path.endsWith('.dart') ? _code(path) : File(path).readAsStringSync();
      // The gate's own name is a flag, not a key, a define or a host.
      final bare = text.replaceAll('anthropicTermsSaved', '');
      expect(RegExp('anthropic', caseSensitive: false).hasMatch(bare), isFalse, reason: path);
    }
  });
}
