// D208 (owner): the founder's Cohort 0 app is signed under the owner's free personal team for now, as SoulDreams
// Dev is: the team's id comes from the untracked Signing.xcconfig (D20 Q9a), never from the repository. The
// testers' build is signed by nobody here: it waits for the paid membership (D20 Q10). No test reads the id.
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';

String _read(String name) => File('ios/Flutter/$name.xcconfig').readAsLinesSync().map((l) => l.split('//').first).join('\n');

void main() {
  for (final flavour in ['dev', 'founder']) {
    test('$flavour includes the untracked signing file, last, so its team wins', () {
      final text = _read(flavour);
      expect(text, contains('#include? "Signing.xcconfig"'));
      final lines = text.split('\n').where((l) => l.trim().isNotEmpty).toList();
      expect(lines.last, '#include? "Signing.xcconfig"');
    });
  }

  test('the testers build has no signing; no flavour names a team', () {
    expect(_read('tester').contains('Signing'), isFalse);
    for (final flavour in ['dev', 'founder', 'tester']) {
      expect(RegExp(r'DEVELOPMENT_TEAM').hasMatch(_read(flavour)), isFalse, reason: flavour);
    }
  });

  test("the founder's bundle id and entry point stay its own", () {
    final founder = _read('founder');
    expect(founder, contains('PRODUCT_BUNDLE_IDENTIFIER = app.souldreams.founder'));
    expect(founder, contains('FLUTTER_TARGET = lib/main_founder.dart'));
    expect(founder, contains('FLAVOR = founder'));
  });
}
