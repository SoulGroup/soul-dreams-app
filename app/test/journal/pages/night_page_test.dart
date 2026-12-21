// A night's page (P1, P6, P7; D58 Q1, Q3, Q4, Q8; head's message 20,
// items 10 to 12; D110): the header, its picture and date, the back control
// and the menu over it; on a read night, the jump buttons; "Dreams", the
// dreams; editing through the
// typing screen; Add dreams and Start Interpretation at the foot; the menu,
// a bordered pill opening the phone's menu, holding delete, spoken as
// MP·39, and above it the item an entry point gives (D107 item 1); one confirmation, Cancel first, Delete destructive; deleting
// leaves nothing. The readings (head's message 33; D164): Start
// Interpretation opens the interpretation's page with the page's reader and
// sender (SoulDreams Dev's); a read night shows its opening, MP·20, "The
// Readings" (MP·36) and its readings, each under its tradition's label.
import 'dart:async';
import 'dart:io';

import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart' show Theme;
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/app_line.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/design/stand_ins.dart';
import 'package:souldreams/design/tokens.g.dart';
import 'package:souldreams/journal/journal_audio.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/night_action.dart';
import 'package:souldreams/journal/night_look.dart';
import 'package:souldreams/journal/pages/night_art.dart';
import 'package:souldreams/journal/pages/close_view.dart';
import 'package:souldreams/journal/pages/night_page.dart';
import 'package:souldreams/journal/pages/parts.dart';
import 'package:souldreams/journal/pages/typing_page.dart';
import 'package:souldreams/journal/row_text.dart';
import 'package:souldreams/journal/search.dart';
import 'package:souldreams/readings/close.dart';
import 'package:souldreams/readings/interpretation_page.dart';
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/painting.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/recording/recording.dart';
import 'package:souldreams/words/lines.g.dart';
import 'package:souldreams/words/pending.g.dart';

import '../../fixtures.dart';
import '../../recording/fakes.dart';
import '../memory_journal_files.dart';
import '../zones.dart';
import 'harness.dart';
import '../../core/status_bar_recorder.dart';

/// A folder that can fail a delete or a read, or hold a delete open.
final class UnsteadyFiles extends MemoryJournalFiles {
  bool failDeletes = false;
  Completer<void>? holdDeletes;
  bool failReads = false;
  int readsOk = 0;

  @override
  Future<void> delete(String name) async {
    await holdDeletes?.future;
    if (failDeletes) throw const FormatException('delete');
    return super.delete(name);
  }

  @override
  Future<Uint8List?> read(String name) async {
    if (failReads) {
      if (readsOk > 0) {
        readsOk--;
      } else {
        throw const FormatException('read');
      }
    }
    return super.read(name);
  }
}

/// A phone's screen, 390 by 844 (D110: the header takes 240 of it).
void phone(WidgetTester tester) {
  tester.view.physicalSize = const Size(1170, 2532);
  tester.view.devicePixelRatio = 3;
  addTearDown(tester.view.reset);
}

void main() {
  late Harness h;
  late Night n;

  Future<void> open(
    WidgetTester tester, {
    UnsteadyFiles? files,
    String? name,
    NightAction? action,
    ReadCheck read = noneRead,
    String key = 'two-dreams-en',
    bool wide = false,
    int hour = 12,
    bool unread = false,
    String? query,
    bool images = true,
    bool agreed = true,
    Reader? reader,
    OpeningSend? send,
    List<Reading>? readings,
    Opening? opening,
    bool personal = false,
    Painter? painter,
    ReflectSend? reflect,
    Close? close,
  }) async {
    // The test's own 800 by 600, where the foot's two buttons do not fill
    // the row, or a phone.
    if (!wide) phone(tester);
    h = await Harness.make(files: files);
    n = await keep(h, key, stockholm(2026, 6, 2, 23));
    if (name != null) {
      // An invented name, added here and not in the fixture (D64).
      n = Night(
        id: n.id,
        firstRecorded: n.firstRecorded,
        date: n.date,
        closes: n.closes,
        lang: n.lang,
        name: name,
        dreams: n.dreams,
      );
      await h.store.save(n);
    }
    if (readings != null) {
      n = n.withOpening(opening).withReadings(readings);
      if (close != null) n = n.withClose(close);
      await h.store.save(n);
    }
    if (readings == null && opening != null) {
      n = n.withOpening(opening);
      await h.store.save(n);
    }
    // A first read that fails leaves the page blank, with no picture.
    if (unread) files!.failReads = true;
    await h.pump(
      tester,
      Opener(
        () async => NightPage(
          journal: h.journal,
          id: n.id,
          action: action,
          read: read,
          images: images,
          query: query,
          agreed: agreed,
          reader: reader,
          send: send,
          personal: personal,
          painter: painter,
          reflect: reflect,
        ),
      ),
      hour: hour,
    );
    await tester.tap(find.byKey(Opener.openKey));
    await tester.pumpAndSettle();
  }

  // D117 Q6: opened from a search, the night shows its first match in
  // Bold, in its dream; every other dream, and every opening without a
  // search, as before.
  List<TextSpan>? boldParts(WidgetTester tester, String dream) {
    final text = tester.widget<Text>(find.text(dream));
    if (text.data != null) return null;
    return (text.textSpan! as TextSpan).children!.cast<TextSpan>();
  }

  testWidgets('from a search: the first match in its dream, in Bold', (tester) async {
    await open(tester, key: 'named-three-dreams-sv', query: 'NYCKEL');
    final d = n.dreams[2];
    final at = firstMatch(d, 'NYCKEL')!;
    final parts = boldParts(tester, d)!;
    expect([for (final s in parts) s.text], [d.substring(0, at.start), d.substring(at.start, at.end), d.substring(at.end)]);
    expect(parts[1].style!.fontWeight, FontWeight.w700);
    expect(parts[0].style, isNull);
    expect(parts[2].style, isNull);
    expect(boldParts(tester, n.dreams[0]), isNull);
    expect(boldParts(tester, n.dreams[1]), isNull);
  });

  testWidgets('without a search, or with no match, nothing is bold', (tester) async {
    await open(tester, key: 'named-three-dreams-sv');
    for (final d in n.dreams) {
      expect(boldParts(tester, d), isNull);
    }
  });

  testWidgets('a match no longer there leaves nothing bold', (tester) async {
    await open(tester, key: 'named-three-dreams-sv', query: 'zzz');
    for (final d in n.dreams) {
      expect(boldParts(tester, d), isNull);
    }
  });

  Future<void> openMenu(WidgetTester tester) async {
    await tester.tap(find.byKey(NightPage.menuKey));
    await tester.pumpAndSettle();
  }

  testWidgets('the header, the label "Dreams", the dreams in order', (tester) async {
    await open(tester);
    expect(find.text(shownDate(n.date)), findsOneWidget);
    expect(find.text(Lines.MP_38.text(Lang.en)), findsOneWidget);
    final first = tester.getTopLeft(find.text(n.dreams[0]));
    final second = tester.getTopLeft(find.text(n.dreams[1]));
    expect(first.dy, lessThan(second.dy));
    expect(find.text(Lines.MP_29.text(Lang.en)), findsOneWidget);
  });

  testWidgets("a reading's dream label: several dreams only, never the arc", (tester) async {
    final named = [Reading(0, '[one]', dream: 1), Reading(1, '[two]', dream: 0), Reading(2, '[arc]', kind: ReadingKind.arc)];
    await open(tester, read: isRead, readings: named);
    tester.view.physicalSize = const Size(1170, 9000);
    await tester.pumpAndSettle();
    final label = ReadingBubble.dreamKey;
    expect(find.descendant(of: find.byKey(NightPage.readingKey(0)), matching: find.byKey(label)), findsOneWidget);
    expect(find.descendant(of: find.byKey(NightPage.readingKey(1)), matching: find.byKey(label)), findsOneWidget);
    expect(find.descendant(of: find.byKey(NightPage.readingKey(2)), matching: find.byKey(label)), findsNothing);
    expect(find.descendant(of: find.byKey(NightPage.readingKey(0)), matching: find.text(dreamLabel(named[0], n.dreams.length, Lang.en)!)), findsOneWidget);
    // Under the tradition's name, above its words.
    final pill = tester.getRect(find.descendant(of: find.byKey(NightPage.readingKey(0)), matching: find.byKey(ReadingBubble.labelKey)));
    final small = tester.getRect(find.descendant(of: find.byKey(NightPage.readingKey(0)), matching: find.byKey(label)));
    final words = tester.getRect(find.descendant(of: find.byKey(NightPage.readingKey(0)), matching: find.text('[one]')));
    expect(small.top, greaterThan(pill.bottom));
    expect(words.top, greaterThan(small.bottom));
  });

  testWidgets('a night of one dream shows no dream label', (tester) async {
    await open(tester, read: isRead, key: 'one-dream-sv', readings: [Reading(0, '[one]', dream: 0)]);
    tester.view.physicalSize = const Size(1170, 9000);
    await tester.pumpAndSettle();
    expect(find.byKey(ReadingBubble.dreamKey), findsNothing);
  });

  testWidgets('"Dreams" is heard as a heading', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester);
    expect(tester.getSemantics(find.text(Lines.MP_38.text(Lang.en))).flagsCollection.isHeader, isTrue);
    handle.dispose();
  });

  testWidgets('tapping a dream opens it filled; Save replaces it', (tester) async {
    await open(tester);
    // C18-P's larger voices push the second dream below the test's view.
    await tester.ensureVisible(find.text(n.dreams[1]));
    await tester.pumpAndSettle();
    await tester.tap(find.text(n.dreams[1]));
    await tester.pumpAndSettle();
    expect(find.byType(TypingPage), findsOneWidget);
    final other = invented('one-dream-sv').dreams.single;
    await tester.enterText(find.byKey(TypingPage.fieldKey), other);
    await tester.tap(find.byKey(TypingPage.saveKey));
    await tester.pumpAndSettle();
    expect(find.text(other), findsOneWidget);
    expect((await h.journal.night(n.id))!.dreams, [n.dreams[0], other]);
  });

  // D93 Q3: a waiting recording shows nothing and cannot be tapped; the
  // told dreams around it keep their places.
  testWidgets('a waiting recording shows nothing; edits keep the order', (tester) async {
    await open(tester);
    final w1 = Waiting('1' * 32);
    final w2 = Waiting('2' * 32);
    await h.store.save(n.withEntries([w1, Told(n.dreams[0]), w2, Told(n.dreams[1])]));
    await tester.tap(find.byType(BackControl));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(Opener.openKey));
    await tester.pumpAndSettle();
    expect(find.byType(DreamBubble), findsNWidgets(2));
    expect(tester.getTopLeft(find.text(n.dreams[0])).dy, lessThan(tester.getTopLeft(find.text(n.dreams[1])).dy));
    await tester.ensureVisible(find.text(n.dreams[1]));
    await tester.pumpAndSettle();
    await tester.tap(find.text(n.dreams[1]));
    await tester.pumpAndSettle();
    final other = invented('one-dream-sv').dreams.single;
    await tester.enterText(find.byKey(TypingPage.fieldKey), other);
    await tester.tap(find.byKey(TypingPage.saveKey));
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.entries, [w1, Told(n.dreams[0]), w2, Told(other)]);
  });

  // D93 Q3: while a waiting recording is turned into words, AI·6 shows in
  // its place, heard by a screen reader; then its words, as its own dream.
  testWidgets('AI·6 shows in its place while it is transcribed', (tester) async {
    phone(tester);
    h = await Harness.make();
    n = await keep(h, 'two-dreams-en', stockholm(2026, 6, 2, 23));
    final x = '1' * 32;
    await h.store.save(n.withEntries([Told(n.dreams[0]), Waiting(x), Told(n.dreams[1])]));
    await h.store.appendAudio(x, Uint8List(6400));
    final links = <MemoryLink>[];
    final audio = JournalAudio(h.store);
    final recording = Recording(
      on: true,
      microphone: SilentMicrophone(),
      key: () async => 'k',
      connect: (_) async {
        final link = MemoryLink();
        links.add(link);
        return link;
      },
    ).keeping(audio, waiting: audio);
    await h.pump(tester, Opener(() async => NightPage(journal: h.journal, id: n.id, recording: recording)));
    await tester.tap(find.byKey(Opener.openKey));
    await tester.pumpAndSettle();
    expect(find.byKey(NightPage.transcribingKey), findsNothing);
    recording.retries!.kick();
    await tester.pump();
    await tester.pump();
    final label = find.byKey(NightPage.transcribingKey);
    expect(label, findsOneWidget);
    expect(tester.widget<Semantics>(label).properties.liveRegion, isTrue);
    final line = tester.widget<AppLine>(find.descendant(of: label, matching: find.byType(AppLine)));
    expect(line.text, Lines.AI_6.text(Lang.en));
    expect(tester.getTopLeft(label).dy, greaterThan(tester.getTopLeft(find.text(n.dreams[0])).dy));
    expect(tester.getTopLeft(label).dy, lessThan(tester.getTopLeft(find.text(n.dreams[1])).dy));
    await tester.pump(const Duration(milliseconds: 300));
    final word = n.dreams[1].split(' ').first;
    links.single.reply(reply(done: [word], finished: true));
    await tester.pump();
    await tester.pumpAndSettle();
    expect(find.byKey(NightPage.transcribingKey), findsNothing);
    expect(find.byType(DreamBubble), findsNWidgets(3));
    expect((await h.journal.night(n.id))!.entries, [Told(n.dreams[0]), Told(word), Told(n.dreams[1])]);
    await tester.pump(const Duration(seconds: 11));
  });

  // D96: the page leaves by its own route. A night that goes while the delete
  // question is open (its only recording heard as silence) must not close the
  // question in the page's place.
  testWidgets('night gone under a question: page leaves, question stays', (tester) async {
    h = await Harness.make();
    n = await keep(h, 'one-dream-sv', stockholm(2026, 6, 2, 23));
    final x = '1' * 32;
    await h.store.save(n.withEntries([Waiting(x)]));
    await h.store.appendAudio(x, Uint8List(3200));
    final links = <MemoryLink>[];
    final audio = JournalAudio(h.store);
    final recording = Recording(
      on: true,
      microphone: SilentMicrophone(),
      key: () async => 'k',
      connect: (_) async {
        final link = MemoryLink();
        links.add(link);
        return link;
      },
    ).keeping(audio, waiting: audio);
    await h.pump(tester, Opener(() async => NightPage(journal: h.journal, id: n.id, recording: recording)));
    await tester.tap(find.byKey(Opener.openKey));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(NightPage.menuKey));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(NightPage.deleteKey));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 300));
    recording.retries!.kick();
    await tester.pump();
    await tester.pump();
    expect(find.byType(CupertinoAlertDialog), findsOneWidget);
    links.single.reply(reply(finalMs: 100, finished: true));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 300));
    expect(find.byType(NightPage), findsNothing);
    expect(find.byType(CupertinoAlertDialog), findsOneWidget);
    expect(await h.store.nights(), isEmpty);
    await tester.pump(const Duration(seconds: 11));
  });

  testWidgets('an emptied dream disappears; the others remain', (tester) async {
    await open(tester);
    await tester.tap(find.text(n.dreams[0]));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(TypingPage.fieldKey), '  ');
    await tester.tap(find.byKey(TypingPage.saveKey));
    await tester.pumpAndSettle();
    expect(find.byType(NightPage), findsOneWidget);
    expect(find.text(n.dreams[0]), findsNothing);
    expect((await h.journal.night(n.id))!.dreams, [n.dreams[1]]);
  });

  testWidgets('a night emptied of every dream leaves, deleted', (tester) async {
    await open(tester);
    for (final d in n.dreams) {
      await tester.tap(find.text(d));
      await tester.pumpAndSettle();
      await tester.enterText(find.byKey(TypingPage.fieldKey), '');
      await tester.tap(find.byKey(TypingPage.saveKey));
      await tester.pumpAndSettle();
    }
    expect(find.byType(NightPage), findsNothing);
    expect(await h.nights(), isEmpty);
    expect(h.files.files.keys.where((k) => k.contains(n.id)), isEmpty);
  });

  testWidgets('Add dreams adds to this night, even after its 21:00', (tester) async {
    await open(tester);
    Harness.clock = stockholm(2026, 6, 9, 12);
    await tester.tap(find.byKey(NightPage.addKey));
    await tester.pumpAndSettle();
    final added = invented('one-dream-sv').dreams.single;
    await tester.enterText(find.byKey(TypingPage.fieldKey), added);
    await tester.tap(find.byKey(TypingPage.saveKey));
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.dreams, [...n.dreams, added]);
    expect(await h.nights(), hasLength(1));
  });

  testWidgets('the menu: spoken as MP·39, holding only delete, plain', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester);
    expect(find.byTooltip(Lines.MP_39.text(Lang.en)), findsOneWidget);
    final spoken = tester.getSemantics(find.byTooltip(Lines.MP_39.text(Lang.en)));
    expect(spoken.tooltip, Lines.MP_39.text(Lang.en));
    expect(spoken.flagsCollection.isButton, isTrue);
    await openMenu(tester);
    final items = tester.widgetList<CupertinoMenuItem>(find.byType(CupertinoMenuItem));
    expect(items, hasLength(1));
    expect(items.single.isDestructiveAction, isFalse);
    expect(find.text(Lines.EM_11.parts(Lang.en)[1]), findsOneWidget);
    handle.dispose();
  });

  // D107 item 1: the entry point's item, above delete, plain, its words given.
  NightAction given(List<Night> ran) =>
      NightAction(label: Lines.MP_65.text(Lang.en), run: (night) async => ran.add(night));

  testWidgets('a given item shows above delete, plain', (tester) async {
    await open(tester, action: given([]));
    await openMenu(tester);
    final items = tester.widgetList<CupertinoMenuItem>(find.byType(CupertinoMenuItem)).toList();
    expect([for (final i in items) i.key], [NightPage.actionKey, NightPage.deleteKey]);
    expect(items.first.isDestructiveAction, isFalse);
    expect(find.text(Lines.MP_65.text(Lang.en)), findsOneWidget);
  });

  testWidgets('a given item runs once, with the night shown', (tester) async {
    final ran = <Night>[];
    await open(tester, action: given(ran));
    await openMenu(tester);
    await tester.tap(find.byKey(NightPage.actionKey));
    await tester.pumpAndSettle();
    expect(ran, [n]);
    expect(find.byType(NightPage), findsOneWidget);
    expect(await h.nights(), [n]);
  });

  testWidgets('one confirmation: Cancel first keeps the night', (tester) async {
    await open(tester);
    await openMenu(tester);
    await tester.tap(find.byKey(NightPage.deleteKey));
    await tester.pumpAndSettle();
    expect(find.text(Lines.C4_P_4.text(Lang.en)), findsOneWidget);
    final actions = tester.widgetList<CupertinoDialogAction>(find.byType(CupertinoDialogAction)).toList();
    expect(actions, hasLength(2));
    expect(actions[0].isDestructiveAction, isFalse);
    expect(actions[1].isDestructiveAction, isTrue);
    expect((actions[0].child as Text).data, Lines.MP_61.text(Lang.en));
    expect((actions[1].child as Text).data, Lines.MP_60.text(Lang.en));
    await tester.tap(find.byWidget(actions[0]));
    await tester.pumpAndSettle();
    expect(find.byType(NightPage), findsOneWidget);
    expect(await h.nights(), hasLength(1));
  });

  testWidgets('Delete removes the night, leaving nothing, and goes back', (tester) async {
    await open(tester);
    await openMenu(tester);
    await tester.tap(find.byKey(NightPage.deleteKey));
    await tester.pumpAndSettle();
    final delete = tester.widgetList<CupertinoDialogAction>(find.byType(CupertinoDialogAction)).last;
    await tester.tap(find.byWidget(delete));
    await tester.pumpAndSettle();
    expect(find.byType(NightPage), findsNothing);
    expect(await h.nights(), isEmpty);
    expect(h.files.files.keys.where((k) => k.contains(n.id)), isEmpty);
  });

  // C17-P filed MP·60 and MP·61: words in every build, no longer pending.
  testWidgets('the confirmation\'s two choices are filed lines', (tester) async {
    for (final line in [Lines.MP_60, Lines.MP_61]) {
      expect(line.written, isTrue, reason: line.handle);
      expect(line.text(Lang.en), isNot('[${line.handle}]'));
      expect(line.text(Lang.sv), isNot(line.text(Lang.en)));
    }
  });

  testWidgets('text at twice the size does not overflow', (tester) async {
    tester.platformDispatcher.textScaleFactorTestValue = 2;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    await open(tester);
    expect(tester.takeException(), isNull);
  });

  // D150: the 55 pt date scales down to the room under the controls rather
  // than being cut off: at twice the size it is drawn inside the header and
  // not over the menu.
  testWidgets('at twice the size the date is drawn inside the header', (tester) async {
    tester.platformDispatcher.textScaleFactorTestValue = 2;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    for (final read in [true, false]) {
      await open(tester, read: read ? (_) => true : noneRead);
      final header = tester.getRect(find.byType(NightArt));
      final date = tester.getRect(find.text(shownDate(n.date)));
      expect(date.top, greaterThanOrEqualTo(header.top), reason: 'read $read');
      expect(date.bottom, lessThanOrEqualTo(header.bottom + 0.5), reason: 'read $read');
      expect(date.top, greaterThanOrEqualTo(tester.getRect(find.byKey(NightPage.menuKey)).bottom - 0.5), reason: 'read $read');
      await tester.pumpWidget(const SizedBox());
    }
  });

  testWidgets('a read night, text at twice the size: no overflow', (tester) async {
    tester.platformDispatcher.textScaleFactorTestValue = 2;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    await open(tester, read: (_) => true);
    expect(tester.takeException(), isNull);
  });

  // D64 (the review of Task 10): failures, a delete in flight, semantics.
  Future<List<String>> logged() async {
    final lines = <String>[];
    final sink = SafeLog.sink;
    SafeLog.sink = lines.add;
    addTearDown(() => SafeLog.sink = sink);
    return lines;
  }

  Future<void> confirmDelete(WidgetTester tester) async {
    await openMenu(tester);
    await tester.tap(find.byKey(NightPage.deleteKey));
    await tester.pumpAndSettle();
    await tester.tap(find.byWidget(tester.widgetList<CupertinoDialogAction>(find.byType(CupertinoDialogAction)).last));
    await tester.pumpAndSettle();
  }

  testWidgets('a failed delete keeps the page and night, logs a code', (tester) async {
    final lines = await logged();
    final files = UnsteadyFiles();
    await open(tester, files: files);
    files.failDeletes = true;
    await confirmDelete(tester);
    expect(tester.takeException(), isNull);
    expect(lines, ['journalDeleteFailed']);
    expect(find.byType(NightPage), findsOneWidget);
    expect(find.text(n.dreams[0]), findsOneWidget);
    expect(await h.nights(), hasLength(1));
    files.failDeletes = false;
    await confirmDelete(tester);
    expect(find.byType(NightPage), findsNothing);
    expect(await h.nights(), isEmpty);
  });

  testWidgets('a failed read after typing keeps the page, logs a code', (tester) async {
    final lines = await logged();
    final files = UnsteadyFiles();
    await open(tester, files: files);
    files.failReads = true;
    files.readsOk = 1;
    await tester.tap(find.text(n.dreams[0]));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(BackControl.buttonKey));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    expect(lines, ['journalReadFailed']);
    expect(find.byType(NightPage), findsOneWidget);
    expect(find.byType(TypingPage), findsNothing);
  });

  testWidgets('the menu, Add and a dream wait while a delete runs', (tester) async {
    final files = UnsteadyFiles();
    await open(tester, files: files);
    files.holdDeletes = Completer<void>();
    await confirmDelete(tester);
    await tester.tap(find.byKey(NightPage.menuKey), warnIfMissed: false);
    await tester.pumpAndSettle();
    expect(find.byType(CupertinoMenuItem), findsNothing);
    await tester.tap(find.byKey(NightPage.addKey));
    await tester.pumpAndSettle();
    await tester.tap(find.text(n.dreams[0]));
    await tester.pumpAndSettle();
    expect(find.byType(TypingPage), findsNothing);
    expect(find.byType(NightPage), findsOneWidget);
    files.holdDeletes!.complete();
    await tester.pumpAndSettle();
    expect(find.byType(NightPage), findsNothing);
    expect(await h.nights(), isEmpty);
  });

  testWidgets('a dream is heard as a button', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester);
    for (final d in n.dreams) {
      expect(tester.getSemantics(find.text(d)).flagsCollection.isButton, isTrue, reason: d);
    }
    handle.dispose();
  });

  // D110: the header, the screen's width from its top, an unread night's
  // painted gradient; the date centred over its foot in h2.
  testWidgets("the header: the date centred over an unread night's gradient", (tester) async {
    await open(tester);
    final date = find.text(shownDate(n.date));
    expect(tester.widget<Text>(date).textAlign, TextAlign.center);
    final width = tester.getSize(find.byType(NightPage)).width;
    expect(tester.getCenter(date).dx, closeTo(width / 2, 1));
    final style = tester.widget<Text>(date).style!;
    expect(style.color, NightArt.over);
    expect(style.fontFamily, TypeRoles.h2.family);
    final art = find.byType(NightArt);
    expect(tester.widget<NightArt>(art).look, const PaintedGradient());
    final box = tester.getRect(art);
    expect(box, Rect.fromLTWH(0, 0, width, StandIns.headerHeight));
    expect(box.bottom - tester.getRect(date).bottom, closeTo(Spacing.nightHeader.bottom, 1));
    expect(tester.getTopLeft(find.text(Lines.MP_38.text(Lang.en))).dy, greaterThan(box.bottom));
  });

  // D150 item 3: the header's date is 55 pt (it was type.h2's 33), in h2's
  // face, centred at the header's foot.
  testWidgets("the header's date is 55 pt, centred at the foot", (tester) async {
    for (final read in [true, false]) {
      await open(tester, read: read ? (_) => true : noneRead);
      final date = find.text(shownDate(n.date));
      final style = tester.widget<Text>(date).style!;
      expect(style.fontSize, 55, reason: 'read $read');
      expect(style.fontFamily, TypeRoles.h2.family);
      expect(style.fontWeight, TypeRoles.h2.weight);
      expect(style.height, TypeRoles.h2.height);
      // h2's spacing in em, at 55.
      expect(style.letterSpacing, closeTo(TypeRoles.h2.letterEm! * 55, 0.001));
      expect(style.color, NightArt.over);
      final width = tester.getSize(find.byType(NightPage)).width;
      expect(tester.getCenter(date).dx, closeTo(width / 2, 1));
      final box = tester.getRect(find.byType(NightArt));
      expect(box.bottom - tester.getRect(date).bottom, closeTo(Spacing.nightHeader.bottom, 1));
      await tester.pumpWidget(const SizedBox());
    }
  });

  // D110: naming is removed; a name kept from before is not shown.
  testWidgets('a named night shows only its date', (tester) async {
    await open(tester, name: 'Night by the harbour');
    expect(find.text('Night by the harbour'), findsNothing);
    expect(find.text(shownDate(n.date)), findsOneWidget);
  });

  testWidgets('an unread night has no jump buttons', (tester) async {
    await open(tester);
    // By key: MP·77's "Dreams" is MP·38's word too, which stands.
    for (final o in Jump.values) {
      expect(find.byKey(NightPage.jumpKey(o)), findsNothing);
    }
    expect(find.text(Lines.MP_77.parts(Lang.en)[1]), findsNothing);
  });

  // C18-P (D119 item 4): the jump buttons' words are MP·77's four parts, in
  // order, each on its own button.
  testWidgets("the jump buttons' words: MP·77, in order", (tester) async {
    await open(tester, read: (_) => true);
    expect([for (final o in Jump.values) o.text(Lang.en)], Lines.MP_77.parts(Lang.en));
    expect([for (final o in Jump.values) o.text(Lang.sv)], Lines.MP_77.parts(Lang.sv));
    for (final o in Jump.values) {
      final words = find.descendant(of: find.byKey(NightPage.jumpKey(o)), matching: find.byType(Text));
      expect(tester.widget<Text>(words).data, Lines.MP_77.parts(Lang.en)[o.index]);
    }
  });

  // D121 item 3: Night images Off, a read night's header shows the
  // gradient; its jump buttons stay.
  testWidgets('with Night images Off, a read night: the gradient', (tester) async {
    await open(tester, read: (_) => true, images: false);
    expect(tester.widget<NightArt>(find.byType(NightArt)).look, const PaintedGradient());
    expect(find.byKey(NightPage.jumpKey(Jump.dreams)), findsOneWidget);
  });

  // D194 (head's message 42 item 3): a read night with no reading shows nothing in the readings' place,
  // and its jump button is hidden; the rest of the page stays.
  testWidgets('no readings: no readings place and no jump', (tester) async {
    await open(tester, read: (_) => true, readings: const []);
    expect(find.byKey(NightPage.jumpKey(Jump.readings)), findsNothing);
    for (final o in Jump.values.where((o) => o != Jump.readings)) {
      expect(find.byKey(NightPage.jumpKey(o)), findsOneWidget);
    }
    expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsNothing);
    expect(find.text(Lines.MP_20.text(Lang.en), skipOffstage: false), findsNothing);
    expect(find.text(Lines.MP_36.text(Lang.en), skipOffstage: false), findsNothing);
    expect(find.byKey(NightPage.readingKey(0), skipOffstage: false), findsNothing);
  });

  // D195 (head's message 59 item 3): no decline ever shows; a night whose readings are all declines is a night
  // with no reading, and the readings that stand show with nothing marking the others.
  testWidgets('a decline is never shown; the jump stays', (tester) async {
    await open(tester, read: (_) => true, readings: [Reading(0, '[one]'), Reading(4, '[no]', kind: ReadingKind.decline)]);
    expect(find.byKey(NightPage.jumpKey(Jump.readings)), findsOneWidget);
    expect(find.byKey(NightPage.readingKey(0), skipOffstage: false), findsOneWidget);
    expect(find.byKey(NightPage.readingKey(1), skipOffstage: false), findsNothing);
    expect(find.text('[no]', skipOffstage: false), findsNothing);
  });

  testWidgets('declines only: no readings place and no jump', (tester) async {
    await open(tester, read: (_) => true, readings: [Reading(4, '[no]', kind: ReadingKind.decline)]);
    expect(find.byKey(NightPage.jumpKey(Jump.readings)), findsNothing);
    expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsNothing);
    expect(find.text('[no]', skipOffstage: false), findsNothing);
  });

  // D110: a read night shows its painting, and the four jump buttons in
  // order, centred under the header, each heard as a button.
  testWidgets('a read night: its painting, then four jump buttons', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester, read: (_) => true);
    final art = tester.widget<NightArt>(find.byType(NightArt));
    expect(art.look, Painting(paintingFor(n.id, NightArt.paintings)));
    final header = tester.getRect(find.byType(NightArt));
    final jumps = Jump.values;
    final boxes = [for (final o in jumps) tester.getRect(find.byKey(NightPage.jumpKey(o)))];
    for (final (i, b) in boxes.indexed) {
      expect(b.top, greaterThan(header.bottom));
      expect(b.bottom, lessThan(tester.getTopLeft(find.byKey(NightPage.dreamsKey)).dy));
      expect(tester.getSemantics(find.byKey(NightPage.jumpKey(jumps[i]))), matchesSemantics(
        label: jumps[i].text(Lang.en), isButton: true, hasTapAction: true));
      if (i > 0) expect(b.left > boxes[i - 1].right || b.top > boxes[i - 1].bottom, isTrue);
    }
    // Each row of them centred.
    final width = tester.getSize(find.byType(NightPage)).width;
    for (final top in {for (final b in boxes) b.top}) {
      final row = boxes.where((b) => b.top == top);
      expect((row.first.left + row.last.right) / 2, closeTo(width / 2, 1));
    }
    handle.dispose();
  });

  // The jump buttons' gradients: the section label's green, a stand-in
  // brown, the tradition label's terracotta and the dream tag's blue.
  testWidgets('the jump buttons: green, brown, terracotta, blue', (tester) async {
    await open(tester, read: (_) => true);
    List<Color> colours(Jump o) {
      final box = tester.widget<DecoratedBox>(
        find.descendant(of: find.byKey(NightPage.jumpKey(o)), matching: find.byType(DecoratedBox)),
      );
      return ((box.decoration as BoxDecoration).gradient! as LinearGradient).colors;
    }

    expect(colours(Jump.dreams), [LightColours.labelSection.colour, LightColours.labelSection.colourEnd]);
    expect(colours(Jump.questions), StandIns.jumpQuestions);
    expect(colours(Jump.readings), [LightColours.labelTradition.colour, LightColours.labelTradition.colourEnd]);
    expect(colours(Jump.reflection), [LightColours.tagDream.colour, LightColours.tagDream.colourEnd]);
  });

  // The jump buttons stand at the top of the scrolling part, so they scroll
  // away with it; Dreams brings its label to the top of that part.
  testWidgets('the Dreams jump brings "Dreams" to the top', (tester) async {
    await open(tester, read: (_) => true, key: 'long-dream-en');
    final list = tester.getRect(find.byType(ListView));
    final jump = find.byKey(NightPage.jumpKey(Jump.dreams));
    expect(find.descendant(of: find.byType(ListView), matching: jump), findsOneWidget);
    final label = find.descendant(of: find.byKey(NightPage.dreamsKey), matching: find.text(Lines.MP_38.text(Lang.en)));
    expect(tester.getRect(find.byKey(NightPage.dreamsKey)).top, greaterThan(list.top + 10));
    await tester.tap(jump);
    await tester.pump();
    await tester.pump(StandIns.jumpTime ~/ 2);
    expect(tester.getRect(find.byKey(NightPage.dreamsKey)).top, greaterThan(list.top));
    // It has arrived when the time is up, not before.
    await tester.pump(StandIns.jumpTime - StandIns.jumpTime ~/ 2);
    expect(tester.getRect(find.byKey(NightPage.dreamsKey)).top, closeTo(list.top, 1));
    await tester.pumpAndSettle();
    expect(tester.getRect(find.byKey(NightPage.dreamsKey)).top, closeTo(list.top, 1));
    expect(label, findsOneWidget);
  });

  // D112: the "Dreams" label stands centred.
  testWidgets('the "Dreams" label is centred', (tester) async {
    await open(tester);
    final width = tester.getSize(find.byType(NightPage)).width;
    expect(tester.getCenter(find.text(Lines.MP_38.text(Lang.en))).dx, closeTo(width / 2, 1));
  });

  testWidgets('the Questions and Reflection jumps do nothing yet', (tester) async {
    await open(tester, read: (_) => true, key: 'long-dream-en');
    final at = tester.getRect(find.byKey(NightPage.dreamsKey));
    for (final o in [Jump.questions, Jump.reflection]) {
      await tester.tap(find.byKey(NightPage.jumpKey(o)));
      await tester.pumpAndSettle();
      expect(tester.getRect(find.byKey(NightPage.dreamsKey)), at);
      expect(find.byType(NightPage), findsOneWidget);
      expect(find.byType(TypingPage), findsNothing);
    }
    expect(tester.takeException(), isNull);
  });

  // Item 10: the menu a bordered pill top right, on the page's margin.
  testWidgets('the menu: a bordered pill, top right', (tester) async {
    await open(tester);
    final menu = find.byKey(NightPage.menuKey);
    expect(tester.getSize(menu), const Size(StandIns.menuWidth, StandIns.backSize));
    final width = tester.getSize(find.byType(NightPage)).width;
    expect(tester.getTopRight(menu).dx, closeTo(width - Spacing.pageSide, 1));
    expect(tester.getCenter(menu).dy, closeTo(tester.getCenter(find.byKey(BackControl.buttonKey)).dy, 1));
    expect(tester.getTopLeft(find.byKey(BackControl.buttonKey)).dx, closeTo(Spacing.pageSide, 1));
    final look = tester.widget<DecoratedBox>(find.descendant(of: menu, matching: find.byType(DecoratedBox))).decoration
        as BoxDecoration;
    expect(look.border, Border.all(color: LightColours.button.border!));
    expect(look.borderRadius, BorderRadius.circular(StandIns.backSize / 2));
  });

  // D102 (1): a tap outside the open menu only closes it.
  testWidgets('a tap outside the open menu only closes it', (tester) async {
    await open(tester);
    for (final outside in [find.byKey(NightPage.addKey), find.text(n.dreams[0]), find.byKey(BackControl.buttonKey)]) {
      await openMenu(tester);
      expect(find.byType(CupertinoMenuItem), findsOneWidget);
      await tester.tap(outside, warnIfMissed: false);
      await tester.pumpAndSettle();
      expect(find.byType(CupertinoMenuItem), findsNothing);
      expect(find.byType(TypingPage), findsNothing);
      expect(find.byType(NightPage), findsOneWidget);
    }
  });

  // D102 (2): the pill and the back control look 41 and take a tap in a
  // box of 44 (Apple's minimum); the look and the layout are as reviewed.
  testWidgets('the back control and the pill take a tap in 44', (tester) async {
    await open(tester);
    final menu = tester.getTopLeft(find.byKey(NightPage.menuKey));
    await tester.tapAt(menu + const Offset(27, StandIns.hitMin - 1));
    await tester.pumpAndSettle();
    expect(find.byType(CupertinoMenuItem), findsOneWidget);
    await tester.tapAt(const Offset(2, 2));
    await tester.pumpAndSettle();
    final back = tester.getTopLeft(find.byKey(BackControl.buttonKey));
    await tester.tapAt(back + const Offset(StandIns.hitMin - 1, 20));
    await tester.pumpAndSettle();
    expect(find.byType(NightPage), findsNothing);
  });

  // D102 (2): the menu opens where it did, 8 below the 41 look, its right
  // edge on the pill's, not 3 lower with the tap box.
  testWidgets('the menu opens 8 below the look, on its right edge', (tester) async {
    await open(tester);
    final look = tester.getRect(find.byKey(NightPage.menuKey));
    await openMenu(tester);
    final item = tester.getRect(find.byType(CupertinoMenuItem));
    expect(item.top - look.bottom, closeTo(8, 0.5));
    expect(look.right - item.right, closeTo(0, 0.5));
  });

  // D113, D114: the light status-bar text is for the header alone. Flutter
  // leaves the last style in place when a frame has none, so the app holds
  // the style of its own theme under every page and the night page overrides
  // it while its picture shows.
  testWidgets("leaving a night gives back the app's own status bar", (tester) async {
    final calls = recordStatusBar(tester);
    addTearDown(tester.platformDispatcher.clearPlatformBrightnessTestValue);
    // The phone's own setting plays no part: noon is the light theme, 22:00
    // the dark, whichever the phone says.
    for (final (hour, phone) in [
      (12, Brightness.light),
      (12, Brightness.dark),
      (22, Brightness.light),
      (22, Brightness.dark),
    ]) {
      tester.platformDispatcher.platformBrightnessTestValue = phone;
      await tester.pumpWidget(const SizedBox());
      await forceChange(tester, calls);
      await open(tester, hour: hour);
      expect(calls.last, 'Brightness.dark', reason: 'over the header, light text');
      await tester.tap(find.byKey(BackControl.buttonKey));
      await tester.pumpAndSettle();
      expect(find.byType(NightPage), findsNothing);
      // Over the light theme, dark text again (`light`); over the dark theme
      // it stays light text (`dark`).
      expect(calls.last, hour == 12 ? 'Brightness.light' : 'Brightness.dark', reason: 'hour $hour, phone $phone');
    }
  });

  // D149: a night's header over a painting fades its bottom half to black
  // (the pixels are proved in art_overlay_test); the gradient is not changed
  // by it. The date stands over it either way.
  testWidgets("a header carries the fade, painting or gradient", (tester) async {
    for (final read in [true, false]) {
      await open(tester, read: read ? (_) => true : noneRead);
      final art = tester.widget<NightArt>(find.byType(NightArt));
      expect(art.overlay, ArtOverlay.header, reason: 'read $read');
      expect(art.look is Painting, read, reason: 'read $read');
      expect(find.descendant(of: find.byType(NightArt), matching: find.text(shownDate(n.date))), findsOneWidget);
      await tester.pumpWidget(const SizedBox());
    }
  });

  // D113: over a night's header the status bar's time and battery are light,
  // in both themes; while the page is blank, they follow the theme.
  testWidgets('light status-bar text over the header, in both themes', (tester) async {
    for (final hour in [12, 22]) {
      await tester.pumpWidget(const SizedBox());
      await open(tester, hour: hour);
      final theme = Theme.of(tester.element(find.byType(NightPage))).brightness;
      expect(theme, hour == 12 ? Brightness.light : Brightness.dark);
      final region = tester.widget<AnnotatedRegion<SystemUiOverlayStyle>>(
          find.descendant(of: find.byType(NightPage), matching: find.byType(AnnotatedRegion<SystemUiOverlayStyle>)));
      expect(region.value.statusBarBrightness, Brightness.dark);
      expect(region.value.statusBarIconBrightness, Brightness.light);
    }
  });

  testWidgets('while the page is blank, the status bar follows the theme', (tester) async {
    for (final hour in [12, 22]) {
      await tester.pumpWidget(const SizedBox());
      await open(tester, files: UnsteadyFiles(), hour: hour, unread: true);
      expect(find.byType(NightArt), findsNothing);
      final region = tester.widget<AnnotatedRegion<SystemUiOverlayStyle>>(
          find.descendant(of: find.byType(NightPage), matching: find.byType(AnnotatedRegion<SystemUiOverlayStyle>)));
      expect(region.value.statusBarBrightness, hour == 12 ? Brightness.light : Brightness.dark);
    }
  });

  // D110: the picture runs from the screen's top and the header is 240 below
  // the status bar; the controls stand under it (the final review).
  testWidgets('the header and its controls clear the status bar', (tester) async {
    await open(tester);
    tester.view.padding = const FakeViewPadding(top: 141);
    tester.view.viewPadding = const FakeViewPadding(top: 141);
    await tester.pump();
    final art = tester.getRect(find.byType(NightArt));
    expect(art.top, 0);
    expect(art.height, 47 + StandIns.headerHeight);
    expect(tester.getTopLeft(find.byKey(BackControl.buttonKey)).dy, 47);
    expect(tester.getTopLeft(find.byKey(NightPage.menuKey)).dy, 47);
  });

  // D110: the back control and the pill stand over the header, at its top.
  testWidgets('the back control and the pill over the header', (tester) async {
    await open(tester);
    final back = find.byKey(BackControl.buttonKey);
    expect(tester.getSize(back), const Size(StandIns.backSize, StandIns.backSize));
    expect(tester.getSize(find.byKey(NightPage.menuKey)).height, StandIns.backSize);
    final top = tester.getTopLeft(back).dy;
    expect(top, 0);
    expect(tester.getTopLeft(find.byKey(NightPage.menuKey)).dy, top);
    expect(find.descendant(of: find.byType(NightArt), matching: back), findsOneWidget);
    expect(find.descendant(of: find.byType(NightArt), matching: find.byKey(NightPage.menuKey)), findsOneWidget);
    await tester.tapAt(tester.getTopLeft(back) + const Offset(20, StandIns.hitMin - 1));
    await tester.pumpAndSettle();
    expect(find.byType(NightPage), findsNothing);
  });

  // Item 11: the dreamer's bubbles 30 from the screen's left edge and 10
  // from its right (design-system.md §5).
  testWidgets("the bubbles: 30 from the left edge, 10 from the right", (tester) async {
    await open(tester);
    final width = tester.getSize(find.byType(NightPage)).width;
    for (final d in n.dreams) {
      final bubble = tester.getRect(find.ancestor(of: find.text(d), matching: find.byType(DecoratedBox)).first);
      expect(bubble.right, closeTo(width - Spacing.bubbleDreamer.right, 1), reason: d);
      expect(bubble.left, greaterThanOrEqualTo(Spacing.bubbleDreamer.left - 1), reason: d);
    }
  });

  // Item 10: at the foot, Add dreams on the left and Start Interpretation on
  // the right, which does nothing yet (P3, as D71 Q3).
  testWidgets('Add dreams bottom left, Start Interpretation bottom right', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester, wide: true);
    expect(tester.getSemantics(find.byKey(NightPage.startKey)).flagsCollection.isButton, isTrue);
    final size = tester.getSize(find.byType(NightPage));
    final add = tester.getRect(find.byKey(NightPage.addKey));
    final start = tester.getRect(find.byKey(NightPage.startKey));
    expect(find.text(Lines.EM_1.text(Lang.en)), findsOneWidget);
    expect(add.left, closeTo(Spacing.pageSide, 1));
    expect(start.right, closeTo(size.width - Spacing.pageSide, 1));
    expect(add.center.dy, closeTo(start.center.dy, 1));
    expect(add.bottom, closeTo(size.height - StandIns.gap, 1));
    await tester.tap(find.byKey(NightPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(NightPage), findsOneWidget);
    expect(find.byType(TypingPage), findsNothing);
    expect((await h.journal.night(n.id))!.dreams, n.dreams);
    handle.dispose();
  });

  // D128 item 3: before the dreamer has agreed, Start Interpretation shows
  // MP·101 with its one button MP·102; nothing is started.
  testWidgets('before agreeing: Start Interpretation shows the popup', (tester) async {
    await open(tester, wide: true, agreed: false);
    await tester.tap(find.byKey(NightPage.startKey));
    await tester.pumpAndSettle();
    expect(find.text(PendingLines.MP_101.text(Lang.en)), findsOneWidget);
    expect(find.byType(CupertinoDialogAction), findsOneWidget);
    await tester.tap(find.text(PendingLines.MP_102.text(Lang.en)));
    await tester.pumpAndSettle();
    expect(find.text(PendingLines.MP_101.text(Lang.en)), findsNothing);
    expect(find.byType(NightPage), findsOneWidget);
  });

  // D128 item 3: Add dreams from a night, before agreeing, opens the typing
  // screen told so: the microphone shows, with the popup.
  testWidgets('before agreeing: Add dreams opens a typing screen with the microphone', (tester) async {
    await open(tester, wide: true, agreed: false);
    await tester.tap(find.byKey(NightPage.addKey));
    await tester.pumpAndSettle();
    expect(find.byType(TypingPage), findsOneWidget);
    expect(find.byKey(TypingPage.micKey), findsOneWidget);
    await tester.tap(find.byKey(TypingPage.micKey));
    await tester.pumpAndSettle();
    expect(find.text(PendingLines.MP_101.text(Lang.en)), findsOneWidget);
  });

  testWidgets('the date is heard as a heading', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester);
    expect(tester.getSemantics(find.text(shownDate(n.date))).flagsCollection.isHeader, isTrue);
    handle.dispose();
  });

  testWidgets('text at twice the size, menu open: no overflow, delete reachable', (tester) async {
    tester.platformDispatcher.textScaleFactorTestValue = 2;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    await open(tester);
    await openMenu(tester);
    expect(tester.takeException(), isNull);
    expect(find.byKey(NightPage.deleteKey).hitTestable(), findsOneWidget);
  });

  testWidgets('text at twice the size, dialog open: no overflow, both reachable', (tester) async {
    tester.platformDispatcher.textScaleFactorTestValue = 2;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    await open(tester);
    await openMenu(tester);
    await tester.tap(find.byKey(NightPage.deleteKey));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    final actions = find.byType(CupertinoDialogAction);
    expect(actions, findsNWidgets(2));
    expect(actions.first.hitTestable(), findsOneWidget);
    expect(actions.last.hitTestable(), findsOneWidget);
  });

  // The readings (head's message 33; D155 item 1). Placeholder readings, as
  // the server's stand-in gives them: no tradition's words.
  final three = [Reading(0, '[STAND-IN · 1]'), Reading(1, '[STAND-IN · 2]'), Reading(2, '[STAND-IN · 3]')];

  // Our server's stand-in, at once: the mirror as sent, the first turn
  // (what stood out), then, on Interpret Now, [readings]; each request kept.
  ({Reader reader, OpeningSend send, List<String> sent}) quick([List<Reading>? readings]) {
    final sent = <String>[];
    return (
      sent: sent,
      send: OpeningSend(
        mirror: (body) async {
          sent.add('mirror');
          return (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null, lines: null);
        },
        next: (body) async {
          sent.add('opening');
          return (next: Turn(TurnKind.stoodOut), usage: null, state: null);
        },
      ),
      reader: Reader((body) async {
        sent.add('reading');
        return (readings: readings ?? three, band: Band(), usage: null);
      }),
    );
  }

  // D164 item 1: Start Interpretation opens the interpretation's page; once
  // the readings are kept, the night's page shows them.
  testWidgets('Start Interpretation opens the mirror; read, the readings show', (tester) async {
    final q = quick();
    await open(tester, reader: q.reader, send: q.send);
    expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsNothing);
    await tester.tap(find.byKey(NightPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(InterpretationPage), findsOneWidget);
    expect(q.sent, ['mirror']);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(InterpretationPage.nowKey));
    await tester.pumpAndSettle();
    expect(q.sent, ['mirror', 'opening', 'reading']);
    expect(find.byType(InterpretationPage), findsNothing);
    expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsOneWidget);
    for (final x in three) {
      expect(find.text(x.text, skipOffstage: false), findsOneWidget);
    }
    expect((await h.journal.night(n.id))!.readings, three);
    // Read: Start Interpretation is gone, and so is Add dreams (main-path;
    // close-spec Q14).
    expect(find.byKey(NightPage.startKey), findsNothing);
    expect(find.byKey(NightPage.addKey), findsNothing);
  });

  // D194: Interpret Now with an answer of no readings keeps the night as read; the close still comes.
  testWidgets('no readings after Interpret Now: read, the close comes', (tester) async {
    final q = quick(const <Reading>[]);
    await open(tester, read: isRead, reader: q.reader, send: q.send, reflect: (_) async {
      return (text: '[r]', quotes: const <Quote>[], usage: null, leftOut: false, grounding: false);
    });
    await tester.tap(find.byKey(NightPage.startKey));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(InterpretationPage.nowKey));
    await tester.pumpAndSettle();
    expect(q.sent, ['mirror', 'opening', 'reading']);
    expect(find.byType(NightPage), findsOneWidget);
    expect((await h.journal.night(n.id))!.readings, isEmpty);
    expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsNothing);
    expect(find.byKey(NightPage.jumpKey(Jump.readings)), findsNothing);
    // What the opening asked stays on the page.
    expect(find.byKey(NightPage.turnKey(0), skipOffstage: false), findsOneWidget);
    expect(find.byKey(NightPage.startKey), findsNothing);
    expect(find.byType(CloseView, skipOffstage: false), findsOneWidget);
  });

  // D173: read, the dreamer lands on this night's page with the readings at
  // the top, the close below them not pulling the page to its foot.
  testWidgets('Interpret Now lands here, the readings at the top', (tester) async {
    final long = [for (final r in three) Reading(r.lens, '${r.text}\n[…]\n[…]')];
    final q = quick(long);
    await open(tester, key: 'long-dream-en', read: isRead, reader: q.reader, send: q.send, reflect: (_) async {
      return (text: '[r]', quotes: const <Quote>[], usage: null, leftOut: false, grounding: false);
    });
    await tester.tap(find.byKey(NightPage.startKey));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(InterpretationPage.nowKey));
    await tester.pumpAndSettle();
    expect(find.byType(InterpretationPage), findsNothing);
    expect(find.byType(NightPage), findsOneWidget);
    final list = tester.getRect(find.byType(ListView));
    expect(tester.getRect(find.byKey(NightPage.readingsKey)).top, closeTo(list.top, 1));
  });

  // D170 item 1: from "Add dreams", Start Interpretation saves the dream into
  // this night and goes into the flow for it.
  testWidgets('Start Interpretation on the typing screen: saved here, then the mirror', (tester) async {
    final q = quick();
    await open(tester, reader: q.reader, send: q.send);
    await tester.tap(find.byKey(NightPage.addKey));
    await tester.pumpAndSettle();
    final added = invented('one-dream-sv').dreams.single;
    await tester.enterText(find.byKey(TypingPage.fieldKey), added);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(TypingPage), findsNothing);
    expect(find.byType(InterpretationPage), findsOneWidget);
    expect(q.sent, ['mirror']);
    expect((await h.journal.night(n.id))!.dreams, [...n.dreams, added]);
  });

  // D91 review of D170 item 1: a read night has nothing to interpret. It
  // has no Add dreams (Q14); a dream is still tapped to edit.
  testWidgets('a read night: Start on the typing screen does nothing', (tester) async {
    final q = quick();
    await open(tester, readings: three, read: isRead, reader: q.reader, send: q.send);
    expect(find.byKey(NightPage.addKey), findsNothing);
    await tester.tap(find.text(n.dreams.first));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(TypingPage.fieldKey), invented('one-dream-sv').dreams.single);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(TypingPage), findsOneWidget);
    expect(find.byType(InterpretationPage), findsNothing);
    expect((await h.journal.night(n.id))!.dreams, n.dreams);
  });

  testWidgets('read while the typing screen was open: saved, no interpretation', (tester) async {
    final q = quick();
    await open(tester, reader: q.reader, send: q.send);
    await tester.tap(find.byKey(NightPage.addKey));
    await tester.pumpAndSettle();
    await h.journal.keepReadings(n.id, three);
    final added = invented('one-dream-sv').dreams.single;
    await tester.enterText(find.byKey(TypingPage.fieldKey), added);
    await tester.tap(find.byKey(TypingPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(InterpretationPage), findsNothing);
    expect(find.byType(NightPage), findsOneWidget);
    expect((await h.journal.night(n.id))!.dreams, [...n.dreams, added]);
    expect(q.sent, isEmpty);
  });

  testWidgets('left at the mirror: Start Interpretation resumes it there', (tester) async {
    final q = quick();
    await open(tester, reader: q.reader, send: q.send);
    await tester.tap(find.byKey(NightPage.startKey));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(BackControl.buttonKey));
    await tester.pumpAndSettle();
    expect(find.byType(InterpretationPage), findsNothing);
    await tester.tap(find.byKey(NightPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byKey(InterpretationPage.looksRightKey), findsOneWidget);
    expect(q.sent, ['mirror']);
  });

  testWidgets('without a sender, Start Interpretation opens nothing', (tester) async {
    final q = quick();
    await open(tester, reader: q.reader);
    await tester.tap(find.byKey(NightPage.startKey));
    await tester.pumpAndSettle();
    expect(find.byType(InterpretationPage), findsNothing);
    expect(q.sent, isEmpty);
  });

  testWidgets('before agreeing, with a reader: the popup, nothing sent', (tester) async {
    final q = quick();
    await open(tester, wide: true, agreed: false, reader: q.reader, send: q.send);
    await tester.tap(find.byKey(NightPage.startKey));
    await tester.pumpAndSettle();
    expect(find.text(PendingLines.MP_101.text(Lang.en)), findsOneWidget);
    expect(q.sent, isEmpty);
    expect(find.byType(InterpretationPage), findsNothing);
  });

  // D200 (question 28): an unread night whose opening has begun shows the turns so far, in order, the app's
  // questions and the dreamer's bubbles, between its dreams and its space.
  testWidgets('an unread night with a begun opening shows its turns', (tester) async {
    final opening = Opening(turns: [
      Turn(TurnKind.stoodOut, answer: '[stood out]'),
      Turn(TurnKind.question, line: '[STAND-IN · question 1]', answer: '[answer]'),
      Turn(TurnKind.question, line: '[STAND-IN · question 2]'),
    ]);
    await open(tester, opening: opening);
    expect(find.byKey(NightPage.startKey), findsOneWidget, reason: 'still unread');
    final order = [
      find.text(n.dreams.first, skipOffstage: false),
      find.byKey(NightPage.turnKey(0), skipOffstage: false),
      find.text('[stood out]', skipOffstage: false),
      find.byKey(NightPage.turnKey(1), skipOffstage: false),
      find.text('[answer]', skipOffstage: false),
      find.byKey(NightPage.turnKey(2), skipOffstage: false),
    ];
    for (final f in order) {
      expect(f, findsOneWidget);
    }
    for (var i = 1; i < order.length; i++) {
      expect(tester.getTopLeft(order[i]).dy, greaterThan(tester.getTopLeft(order[i - 1]).dy), reason: 'at $i');
    }
    expect(find.text('[STAND-IN · question 2]', skipOffstage: false), findsOneWidget);
    expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsNothing);
  });

  testWidgets('an unread night with no opening shows no turns', (tester) async {
    await open(tester);
    expect(find.byKey(NightPage.turnKey(0), skipOffstage: false), findsNothing);
  });

  // D164 item 2: a read night shows its opening between its dreams and
  // MP·20; the Questions jump brings its first turn into view.
  testWidgets('a read night shows its opening; Questions jumps to it', (tester) async {
    final opening = Opening(turns: [
      Turn(TurnKind.stoodOut, answer: '[stood out]'),
      Turn(TurnKind.question, line: '[STAND-IN · question 1]', answer: '[answer]'),
    ]);
    await open(tester, read: isRead, readings: three, opening: opening);
    final first = find.text(Lines.W1.text(Lang.en), skipOffstage: false);
    expect(first, findsOneWidget);
    expect(find.text('[STAND-IN · question 1]', skipOffstage: false), findsOneWidget);
    expect(find.widgetWithText(DreamBubble, '[answer]', skipOffstage: false), findsOneWidget);
    final mp20 = find.text(Lines.MP_20.text(Lang.en), skipOffstage: false);
    expect(tester.getTopLeft(first).dy, lessThan(tester.getTopLeft(mp20).dy));
    expect(tester.getTopLeft(find.text(n.dreams.last, skipOffstage: false)).dy, lessThan(tester.getTopLeft(first).dy));
    await tester.tap(find.byKey(NightPage.jumpKey(Jump.questions)));
    await tester.pumpAndSettle();
    expect(first.hitTestable(), findsOneWidget);
  });

  // A window tall enough to hold the whole night, so every part is built.
  Future<void> tall(WidgetTester tester) async {
    tester.view.physicalSize = const Size(1170, 9000);
    await tester.pumpAndSettle();
  }

  // D199 (owner): every answer stays on the page as the dreamer's own bubble, in order, so the night reads as one
  // exchange, and reopening the night shows them all. The night's file holds what is needed: the opening's turns with
  // their answers, the close's invitations with theirs, the writes and the reflections, each in its place.
  testWidgets('a night reopened: every answer a bubble, in order', (tester) async {
    final opening = Opening(turns: [
      Turn(TurnKind.stoodOut, answer: '[stood out]'),
      Turn(TurnKind.question, line: '[STAND-IN · question 1]', answer: '[answer one]'),
      Turn(TurnKind.stance, answer: '[stance]'),
    ]);
    final at = DateTime.utc(2026, 6, 3, 8);
    final close = Close(
      asked: [Asked(AskKind.response, answer: '[response]'), Asked(AskKind.night, answer: '[night]'), Asked(AskKind.waking, answer: '[waking]')],
      met: true,
      writes: [Write('[write one]', at), Write('[write two]', at.add(const Duration(minutes: 5)))],
      reflections: [Reflection('[a reflection]', at.add(const Duration(minutes: 1)))],
      last: at.add(const Duration(minutes: 5)),
    );
    final q = quick();
    await open(tester, read: isRead, readings: three, opening: opening, close: close, reader: q.reader, send: q.send, reflect: (_) async {
      return (text: '[r]', quotes: const <Quote>[], usage: null, leftOut: false, grounding: false);
    });
    await tall(tester);
    // A stored stance turn has no line now (W3 and W4 are retired): no blank line stands for it, its answer does.
    expect(find.byKey(NightPage.turnKey(2)), findsNothing);
    final order = <Finder>[
      find.text('[stood out]'),
      find.text('[answer one]'),
      find.text('[stance]'),
      find.byKey(NightPage.readingKey(0)),
      find.byKey(NightPage.readingKey(2)),
      find.byKey(CloseView.answerKey(AskKind.response)),
      find.byKey(CloseView.answerKey(AskKind.night)),
      find.byKey(CloseView.answerKey(AskKind.waking)),
      find.byKey(CloseView.writeKey(0)),
      find.byKey(CloseView.reflectionKey(0)),
      find.byKey(CloseView.writeKey(1)),
    ];
    final tops = <double>[];
    for (final f in order) {
      expect(f, findsOneWidget);
      tops.add(tester.getRect(f).top);
    }
    for (var i = 1; i < tops.length; i++) {
      expect(tops[i], greaterThan(tops[i - 1]), reason: 'at $i');
    }
    // Each answer is its own bubble, the dreamer's.
    for (final words in ['[stood out]', '[answer one]', '[stance]', '[response]', '[night]', '[waking]', '[write one]', '[write two]']) {
      expect(find.widgetWithText(DreamBubble, words), findsOneWidget, reason: words);
    }
  });

  testWidgets('a read night: MP·20, "The Readings", the readings in order, left', (tester) async {
    await open(tester, readings: three, read: isRead);
    await tall(tester);
    final width = tester.getSize(find.byType(NightPage)).width;
    final intro = find.text(Lines.MP_20.text(Lang.en));
    final label = find.descendant(of: find.byKey(NightPage.readingsKey), matching: find.text(Lines.MP_36.text(Lang.en)));
    expect(intro, findsOneWidget);
    expect(label, findsOneWidget);
    expect(tester.getCenter(label).dx, closeTo(width / 2, 1));
    final tops = [
      tester.getRect(find.text(n.dreams.last)).bottom,
      tester.getRect(intro).top,
      tester.getRect(label).top,
      for (var i = 0; i < 3; i++) tester.getRect(find.byKey(NightPage.readingKey(i))).top,
    ];
    for (var i = 1; i < tops.length; i++) {
      expect(tops[i], greaterThan(tops[i - 1]), reason: 'at $i');
    }
    for (var i = 0; i < 3; i++) {
      final bubble = find.byKey(NightPage.readingKey(i));
      final box = find.descendant(of: bubble, matching: find.byType(DecoratedBox)).first;
      expect(tester.getRect(box).left, closeTo(Spacing.bubbleTradition.left, 1));
      expect(tester.getRect(box).right, lessThanOrEqualTo(width - Spacing.bubbleTradition.right + 1));
      expect(find.descendant(of: bubble, matching: find.text(three[i].text)), findsOneWidget);
      expect(find.descendant(of: bubble, matching: find.text(lensLabel(Lines.W13, three[i].lens, Lang.en))), findsOneWidget);
    }
    // A reading's words in the readings' voice.
    expect(tester.widget<Text>(find.text(three[0].text)).style!.fontFamily, TypeRoles.voiceReadings.family);
    expect(find.byKey(NightPage.startKey), findsNothing);
  });

  testWidgets("a reading's label: the tradition's pill, in its gradient, white words", (tester) async {
    await open(tester, readings: three.take(1).toList(), read: isRead);
    await tall(tester);
    final pill = find.descendant(of: find.byKey(NightPage.readingKey(0)), matching: find.byKey(ReadingBubble.labelKey));
    final look = tester.widget<DecoratedBox>(pill).decoration as BoxDecoration;
    expect((look.gradient! as LinearGradient).colors,
        [LightColours.labelTradition.colour, LightColours.labelTradition.colourEnd]);
    final words = tester.widget<Text>(find.descendant(of: pill, matching: find.byType(Text)));
    expect(words.style!.color, LightColours.labelTradition.text);
  });

  // D188 (owner): no "Made by AI" (MP·71) under a reading; the first launch says it.
  testWidgets('no AI mark stands under a reading', (tester) async {
    await open(tester, readings: three, read: isRead);
    await tall(tester);
    expect(find.text(Lines.MP_71.text(Lang.en)), findsNothing);
    expect(find.byType(ReadingBubble), findsNWidgets(3));
  });

  test("a tradition's label: W13's part at its place, else its handle", () {
    expect(Lines.W13.written, isFalse);
    expect(lensLabel(Lines.W13, 0, Lang.en), '[W13]');
    expect(lensLabel(Lines.W13, 2, Lang.sv), '[W13]');
    const filed = Line('W13', ['A', 'B'], ['C', 'D']);
    expect(lensLabel(filed, 1, Lang.en), 'B');
    expect(lensLabel(filed, 0, Lang.sv), 'C');
    expect(lensLabel(filed, 2, Lang.en), '[W13]');
  });

  // D188 (owner): Cohort 0 reads in English only, so Dev and the founder's app name the traditions.
  test("Dev and founder take the English-only names", () {
    expect(lensNames(flavor: 'dev'), same(EnglishOnlyLines.W13));
    expect(lensNames(flavor: 'founder'), same(EnglishOnlyLines.W13));
    expect(lensNames(flavor: 'tester'), same(Lines.W13));
    expect(lensNames(flavor: null), same(Lines.W13));
  });

  test('Dev labels a reading in English, testers by handle', () {
    final names = EnglishOnlyLines.W13.parts(Lang.en);
    expect(names, hasLength(12));
    for (final lens in [0, 5, 8, 11]) {
      expect(readingLabel(Reading(lens, '[t]'), Lang.en, flavor: 'dev'), names[lens]);
      expect(readingLabel(Reading(lens, '[t]'), Lang.en, flavor: 'founder'), names[lens]);
      expect(readingLabel(Reading(lens, '[t]'), Lang.en, flavor: 'tester'), '[W13]');
    }
  });

  // D199 (owner): a reading opens straight into its paragraphs; neither W12 nor the why-line shows. The why-line
  // stays in the night's record.
  test('a reading is its paragraphs alone', () {
    final r = Reading(0, '[t]', why: '[why]');
    expect(readingText(r), '[t]');
    expect(readingText(Reading(0, '[t]')), '[t]');
    expect(readingText(Reading(6, '[t]', kind: ReadingKind.arc, why: '[why]')), '[t]');
  });

  testWidgets('a why-line is kept, not shown', (tester) async {
    await open(tester, readings: [Reading(0, '[t0]', why: '[why0]'), Reading(2, '[t2]', why: '[why2]')]);
    expect(find.text('[t0]', skipOffstage: false), findsOneWidget);
    expect(find.text('[t2]', skipOffstage: false), findsOneWidget);
    expect(find.textContaining('[why', skipOffstage: false), findsNothing);
    expect(find.textContaining('Looking at', skipOffstage: false), findsNothing);
    expect(find.textContaining('[W12]', skipOffstage: false), findsNothing);
    expect((await h.journal.night(n.id))!.readings!.map((r) => r.why), ['[why0]', '[why2]']);
  });

  test('the Swedish names stay owed, in Dev as in the testers', () {
    expect(readingLabel(Reading(3, '[t]'), Lang.sv, flavor: 'dev'), '[W13]');
    expect(lensLabel(EnglishOnlyLines.W13, 3, Lang.sv), '[W13]');
  });

  testWidgets('the Readings jump brings "The Readings" to the top', (tester) async {
    // Readings long enough to fill the screen under their label: a read
    // night has no foot (Q14).
    final long = [for (final r in three) Reading(r.lens, '${r.text}\n[…]\n[…]')];
    await open(tester, read: isRead, readings: long, key: 'long-dream-en');
    final list = tester.getRect(find.byType(ListView));
    await tester.tap(find.byKey(NightPage.jumpKey(Jump.readings)));
    await tester.pumpAndSettle();
    expect(tester.getRect(find.byKey(NightPage.readingsKey)).top, closeTo(list.top, 1));
  });

  testWidgets('a read night at twice the text size: no overflow', (tester) async {
    tester.platformDispatcher.textScaleFactorTestValue = 2;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    await open(tester, read: isRead, readings: three);
    await tall(tester);
    expect(find.byKey(NightPage.readingKey(2), skipOffstage: false), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  // D162: a read night's own painting, while Personal. Its JPEG is one of
  // the set's files, as bytes, standing in for the server's.
  group("a read night's own painting", () {
    final own = File('assets/paintings/03.jpg').readAsBytesSync();
    final one = [Reading(0, '[STAND-IN · 1]')];

    // A painter whose answers wait for the test; each request counted.
    ({Painter painter, List<Completer<Uint8List>> asked}) painting() {
      final asked = <Completer<Uint8List>>[];
      return (
        asked: asked,
        painter: Painter(() {
          final c = Completer<Uint8List>();
          asked.add(c);
          return c.future;
        }),
      );
    }

    NightLook look(WidgetTester tester) => tester.widget<NightArt>(find.byType(NightArt)).look;

    testWidgets("MP·81 over the set's painting, then its own painting", (tester) async {
      final p = painting();
      await open(tester, readings: one, read: isRead, personal: true, painter: p.painter);
      expect(p.asked, hasLength(1));
      expect(look(tester), Painting(paintingFor(n.id, NightArt.paintings)));
      expect(find.text(Lines.MP_81.text(Lang.en)), findsOneWidget);
      final line = tester.getRect(find.text(Lines.MP_81.text(Lang.en)));
      expect(tester.getRect(find.byType(NightArt)).contains(line.center), isTrue);
      p.asked.single.complete(own);
      await tester.pumpAndSettle();
      expect(find.text(Lines.MP_81.text(Lang.en)), findsNothing);
      expect((look(tester) as PersonalPainting).jpeg, own);
      expect(await h.journal.painting(n.id), own);
    });

    testWidgets('MP·81 is heard as it comes', (tester) async {
      final handle = tester.ensureSemantics();
      final p = painting();
      await open(tester, readings: one, read: isRead, personal: true, painter: p.painter);
      expect(tester.getSemantics(find.byKey(NightPage.paintingKey)), matchesSemantics(isLiveRegion: true, label: Lines.MP_81.text(Lang.en)));
      p.asked.single.complete(own);
      await tester.pumpAndSettle();
      handle.dispose();
    });

    testWidgets("a failure: the set's painting stays, silently; one try", (tester) async {
      final p = painting();
      await open(tester, readings: one, read: isRead, personal: true, painter: p.painter);
      p.asked.single.completeError(const PaintingFailure(502));
      await tester.pumpAndSettle();
      expect(find.text(Lines.MP_81.text(Lang.en)), findsNothing);
      expect(look(tester), Painting(paintingFor(n.id, NightArt.paintings)));
      expect(await h.journal.paintTries(n.id), 1);
      // Asked once while the page is open, though it loads again.
      await tester.tap(find.text(n.dreams.first));
      await tester.pumpAndSettle();
      await tester.pageBack();
      await tester.pumpAndSettle();
      expect(p.asked, hasLength(1));
    });

    testWidgets('the next opening of the night tries again', (tester) async {
      final p = painting();
      await open(tester, readings: one, read: isRead, personal: true, painter: p.painter);
      p.asked.single.completeError(const PaintingFailure(0));
      await tester.pumpAndSettle();
      await tester.pageBack();
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(Opener.openKey));
      await tester.pumpAndSettle();
      expect(p.asked, hasLength(2));
      p.asked.last.complete(own);
      await tester.pumpAndSettle();
      expect((look(tester) as PersonalPainting).jpeg, own);
    });

    testWidgets('a night with its own painting: shown, nothing asked', (tester) async {
      final p = painting();
      await open(tester, readings: one, read: isRead, personal: true, painter: p.painter);
      p.asked.single.complete(own);
      await tester.pumpAndSettle();
      await tester.pageBack();
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(Opener.openKey));
      await tester.pumpAndSettle();
      expect(p.asked, hasLength(1));
      expect((look(tester) as PersonalPainting).jpeg, own);
      expect(find.text(Lines.MP_81.text(Lang.en)), findsNothing);
    });

    testWidgets("Random, Off, unread or no painter: nothing asked", (tester) async {
      final p = painting();
      for (final (readings, images, personal, painter) in [
        (one, true, false, p.painter),
        (one, false, true, p.painter),
        (null, true, true, p.painter),
        (one, true, true, null),
      ]) {
        await open(tester, readings: readings, read: isRead, images: images, personal: personal, painter: painter);
        expect(find.text(Lines.MP_81.text(Lang.en)), findsNothing);
        await tester.pumpWidget(const SizedBox());
      }
      expect(p.asked, isEmpty);
    });

    testWidgets('Random: its own painting is kept, the set shown', (tester) async {
      await open(tester, readings: one, read: isRead);
      await h.journal.keepPainting(n.id, own);
      await tester.pageBack();
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(Opener.openKey));
      await tester.pumpAndSettle();
      expect(look(tester), Painting(paintingFor(n.id, NightArt.paintings)));
    });

    testWidgets('read by Start Interpretation, then painted', (tester) async {
      final q = quick();
      final p = painting();
      await open(tester, read: isRead, reader: q.reader, send: q.send, personal: true, painter: p.painter);
      expect(p.asked, isEmpty);
      await tester.tap(find.byKey(NightPage.startKey));
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(InterpretationPage.looksRightKey));
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(InterpretationPage.nowKey));
      await tester.pumpAndSettle();
      expect(p.asked, hasLength(1));
      expect(find.text(Lines.MP_81.text(Lang.en)), findsOneWidget);
      p.asked.single.complete(own);
      await tester.pumpAndSettle();
      expect((look(tester) as PersonalPainting).jpeg, own);
    });

    testWidgets('MP·81 at three times the text size: inside the header', (tester) async {
      tester.platformDispatcher.textScaleFactorTestValue = 3;
      addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
      final p = painting();
      await open(tester, readings: one, read: isRead, personal: true, painter: p.painter);
      expect(tester.takeException(), isNull);
      final header = tester.getRect(find.byType(NightArt));
      for (final line in [find.byKey(NightPage.paintingKey), find.text(Lines.MP_81.text(Lang.en))]) {
        final r = tester.getRect(line);
        expect(header.contains(r.topLeft) && header.contains(r.bottomRight - const Offset(1, 1)), isTrue);
      }
      p.asked.single.complete(own);
      await tester.pumpAndSettle();
    });
  });
}
