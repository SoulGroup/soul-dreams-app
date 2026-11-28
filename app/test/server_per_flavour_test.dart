// Each build's server (D180): SoulDreams Dev calls only the Cohort 0 server,
// the one that may reach Anthropic; the testers' build never names it, and
// the founder's not while the gate is shut (head's message 46). No test runs
// the entry points, so this one reads them, comments removed.
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/gate.dart';

String _code(String path) => File(path).readAsLinesSync().map((line) => line.split('//').first).join('\n');

void main() {
  test('Dev sends every call to the Cohort 0 server', () {
    final dev = _code('lib/main_dev.dart');
    expect(dev, contains('const server = Hosts.cohort0Server;'));
    expect(RegExp(r'Hosts\.server\b').hasMatch(dev), isFalse);
    for (final call in ['Recording.live(', 'liveFeedback(', 'liveReading(', 'liveOpening(', 'liveReflection(', 'livePainting(']) {
      final at = dev.indexOf(call);
      expect(at, greaterThan(0), reason: call);
      final end = dev.indexOf(');', at);
      expect(dev.substring(at, end), contains('server: server'), reason: call);
    }
  });

  test("the testers' entry point never names it", () {
    expect(_code('lib/main.dart').contains('cohort0Server'), isFalse);
  });

  test("the gate is shut: the founder's app never names it", () {
    expect(Gate.anthropicTermsSaved, isFalse);
    expect(_code('lib/main_founder.dart').contains('cohort0Server'), isFalse);
  });

  test('only hosts.dart and main_dev.dart name it in lib/', () {
    final named = [
      for (final f in Directory('lib').listSync(recursive: true).whereType<File>())
        if (f.path.endsWith('.dart') && _code(f.path).contains('cohort0Server')) f.path,
    ]..sort();
    expect(named, ['lib/core/hosts.dart', 'lib/main_dev.dart']);
  });
}
