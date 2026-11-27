// The one field style (D173) on the typing screen, Feedback and the
// journal's search, light and dark; the other inputs are checked in their
// pages' tests with the same expectation (field_look_expect.dart).
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/design/palette.dart';
import 'package:souldreams/design/stand_ins.dart';
import 'package:souldreams/design/tokens.g.dart';
import 'package:souldreams/feedback/feedback_section.dart';
import 'package:souldreams/journal/pages/journal_page.dart';
import 'package:souldreams/journal/pages/typing_page.dart';

import '../journal/pages/harness.dart';
import 'field_look_expect.dart';

void main() {
  final themes = [(12, Brightness.light, Palette.light), (23, Brightness.dark, Palette.dark)];

  testWidgets('the typing field has the shared style', (tester) async {
    for (final (hour, _, p) in themes) {
      await tester.pumpWidget(const SizedBox());
      final h = await Harness.make();
      await h.pump(
        tester,
        Opener(() async => TypingPage(journal: h.journal, target: await h.journal.targetNow())),
        hour: hour,
      );
      await tester.tap(find.byKey(Opener.openKey));
      await tester.pumpAndSettle();
      final dreamer = TypeRoles.voiceDreamer;
      final oneLine = dreamer.size * dreamer.height! + StandIns.fieldPadding.vertical;
      expectSharedField(tester, find.byKey(TypingPage.fieldKey), p, radius: oneLine / 2, reason: '$hour');
    }
  });

  testWidgets('the Feedback field has the shared style', (tester) async {
    for (final (_, brightness, p) in themes) {
      await tester.pumpWidget(
        MaterialApp(
          theme: themeFor(brightness),
          home: Scaffold(
            body: SingleChildScrollView(child: FeedbackSection(send: (_) async {}, agreed: () => true)),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expectSharedField(tester, find.byKey(FeedbackSection.fieldKey), p, edge: p.surfaceBorder, reason: '$brightness');
    }
  });

  testWidgets("the journal's search field has the shared style", (tester) async {
    for (final (hour, _, p) in themes) {
      await tester.pumpWidget(const SizedBox());
      final h = await Harness.make();
      await h.pump(tester, JournalPage(journal: h.journal), hour: hour);
      expectSharedField(
        tester,
        find.byKey(JournalPage.searchKey),
        p,
        radius: Spacing.sizeFieldSearch / 2,
        reason: '$hour',
      );
    }
  });

  // The search keeps its filed 50 at the standard size and grows as its
  // line grows, so large text is never cut.
  testWidgets('at triple text the search field grows with its line', (tester) async {
    tester.platformDispatcher.textScaleFactorTestValue = 3;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    final h = await Harness.make();
    await h.pump(tester, JournalPage(journal: h.journal));
    final line = TypeRoles.voiceDreamer.size * TypeRoles.voiceDreamer.height!;
    final height = tester.getSize(find.byKey(JournalPage.searchFieldKey)).height;
    expect(height, closeTo(Spacing.sizeFieldSearch + 2 * line, 1));
    expect(tester.takeException(), isNull);
  });
}
