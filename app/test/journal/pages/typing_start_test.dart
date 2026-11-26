// D170 item 1: Start Interpretation on the typing screen. It saves what is
// there exactly as Save does (a new dream, or the edit) and hands the night's
// id back to whoever opened the screen, which opens the interpretation for
// that night; before agreeing, the popup; with nothing typed, nothing; a
// failed save keeps the screen. Invented dreams only (R2).
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/night_rules.dart';
import 'package:souldreams/journal/pages/typing_page.dart';
import 'package:souldreams/words/lines.g.dart';
import 'package:souldreams/words/pending.g.dart';

import '../../fixtures.dart';
import '../memory_journal_files.dart';
import 'harness.dart';
import 'typing_page_test.dart' show FlakyFiles;

/// A first page that opens [page] and keeps what the screen hands back.
class _Host extends StatelessWidget {
  const _Host(this.page, this.handed);

  final Future<Widget> Function() page;
  final ValueNotifier<String?> handed;

  @override
  Widget build(BuildContext context) => Scaffold(
        body: Center(
          child: IconButton(
            key: Opener.openKey,
            icon: const Icon(Icons.add),
            onPressed: () async {
              final next = await page();
              if (!context.mounted) return;
              handed.value = await Navigator.of(context).push<String>(MaterialPageRoute<String>(builder: (_) => next));
            },
          ),
        ),
      );
}

void main() {
  final dreams = invented('two-dreams-en').dreams;

  Future<(Harness, ValueNotifier<String?>)> open(
    WidgetTester tester, {
    DreamEdit? edit,
    MemoryJournalFiles? files,
    bool canStart = true,
    bool agreed = true,
    Future<DreamEdit?> Function(Harness)? editOf,
  }) async {
    final h = await Harness.make(files: files);
    final handed = ValueNotifier<String?>(null);
    await h.pump(
      tester,
      _Host(() async {
        return TypingPage(
          journal: h.journal,
          target: await h.journal.targetNow(),
          edit: edit ?? await editOf?.call(h),
          canStart: canStart,
          agreed: agreed,
        );
      }, handed),
    );
    await tester.tap(find.byKey(Opener.openKey));
    await tester.pumpAndSettle();
    return (h, handed);
  }

  testWidgets('Start saves a new dream and hands its night back', (tester) async {
    final (h, handed) = await open(tester);
    await tester.enterText(find.byKey(TypingPage.fieldKey), dreams[0]);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(TypingPage), findsNothing);
    final nights = await h.nights();
    expect([for (final n in nights) n.dreams], [
      [dreams[0]],
    ]);
    expect(handed.value, nights.single.id);
  });

  testWidgets('Start into a night adds the dream, hands it back', (tester) async {
    final h = await Harness.make();
    final handed = ValueNotifier<String?>(null);
    await h.journal.addDream(await h.journal.targetNow(), dreams[0], Lang.en);
    final night = (await h.nights()).single;
    await h.pump(
      tester,
      _Host(() async => TypingPage(journal: h.journal, target: IntoNight(night.id), canStart: true), handed),
    );
    await tester.tap(find.byKey(Opener.openKey));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(TypingPage.fieldKey), dreams[1]);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect([for (final n in await h.nights()) n.dreams], [dreams]);
    expect(handed.value, night.id);
  });

  testWidgets('Start into a deleted night: a new one holds it', (tester) async {
    final h = await Harness.make();
    final handed = ValueNotifier<String?>(null);
    await h.journal.addDream(await h.journal.targetNow(), dreams[0], Lang.en);
    final night = (await h.nights()).single;
    await h.pump(
      tester,
      _Host(() async => TypingPage(journal: h.journal, target: IntoNight(night.id), canStart: true), handed),
    );
    await tester.tap(find.byKey(Opener.openKey));
    await tester.pumpAndSettle();
    await h.journal.delete(night.id);
    await tester.enterText(find.byKey(TypingPage.fieldKey), dreams[1]);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    final nights = await h.nights();
    expect([for (final n in nights) n.dreams], [
      [dreams[1]],
    ]);
    expect(handed.value, nights.single.id);
    expect(handed.value, isNot(night.id));
  });

  testWidgets('Start on an edit keeps it and hands its night back', (tester) async {
    final h = await Harness.make();
    final handed = ValueNotifier<String?>(null);
    await h.journal.addDream(await h.journal.targetNow(), dreams[0], Lang.en);
    final night = (await h.nights()).single;
    await h.pump(
      tester,
      _Host(
        () async => TypingPage(
          journal: h.journal,
          target: IntoNight(night.id),
          edit: (id: night.id, index: 0, text: dreams[0]),
          canStart: true,
        ),
        handed,
      ),
    );
    await tester.tap(find.byKey(Opener.openKey));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(TypingPage.fieldKey), dreams[1]);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect([for (final n in await h.nights()) n.dreams], [
      [dreams[1]],
    ]);
    expect(handed.value, night.id);
  });

  testWidgets('Start with nothing typed does nothing: the screen stays, nothing kept', (tester) async {
    final (h, handed) = await open(tester);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(TypingPage), findsOneWidget);
    expect(await h.nights(), isEmpty);
    expect(handed.value, isNull);
  });

  testWidgets('without the means to interpret, Start does nothing, as before', (tester) async {
    final (h, handed) = await open(tester, canStart: false);
    await tester.enterText(find.byKey(TypingPage.fieldKey), dreams[0]);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(TypingPage), findsOneWidget);
    expect(await h.nights(), isEmpty);
    expect(handed.value, isNull);
  });

  testWidgets('before agreeing: the popup, nothing saved, the screen stays', (tester) async {
    final (h, handed) = await open(tester, agreed: false);
    await tester.enterText(find.byKey(TypingPage.fieldKey), dreams[0]);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect(find.text(PendingLines.MP_101.text(Lang.en)), findsOneWidget);
    expect(find.byType(TypingPage), findsOneWidget);
    expect(await h.nights(), isEmpty);
    expect(handed.value, isNull);
  });

  testWidgets('a save that fails: MP·62 shows, the screen stays, nothing handed', (tester) async {
    final files = FlakyFiles();
    final (h, handed) = await open(tester, files: files);
    files.failures = 1;
    await tester.enterText(find.byKey(TypingPage.fieldKey), dreams[0]);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(TypingPage), findsOneWidget);
    expect(find.text(Lines.MP_62.text(Lang.en)), findsOneWidget);
    expect(handed.value, isNull);
    expect(await h.nights(), isEmpty);
  });
}
