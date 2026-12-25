// The close on the night's page (D171; D213; main-path.md, The Readings &
// Close): what came with the readings (the passage across under its heading,
// the questions back), what a close before version 7 holds, then each write
// with its reply, the field and Add to Journal, the line for a reply that did
// not come, an unread night's kept writing, and the failures. Every word on
// screen is a line, a pending line's handle or a placeholder (R1, R2).
import 'dart:async';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/app_line.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/design/palette.dart';
import 'package:souldreams/design/stand_ins.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/night_look.dart';
import 'package:souldreams/journal/pages/close_view.dart';
import 'package:souldreams/journal/pages/night_page.dart';
import 'package:souldreams/journal/pages/parts.dart';
import 'package:souldreams/readings/send.dart';
import 'package:souldreams/recording/recording.dart';
import 'package:souldreams/words/lines.g.dart';

import '../../design/field_look_expect.dart';
import '../../recording/fakes.dart';
import '../memory_journal_files.dart';
import '../zones.dart';
import 'harness.dart';

/// Our server's /night for replies: each body as sent; the answers wait for
/// [gate] while it is set; [fail] is thrown while set.
final class Server {
  final bodies = <Map<String, Object?>>[];
  Completer<void>? gate;
  Object? fail;

  NightSend get send => NightSend(
    mirror: (_) async => throw const SendFailure(-9),
    night: (body) async {
      bodies.add(body);
      if (gate case final g?) await g.future;
      if (fail case final f?) throw f;
      return Replies('[reply ${bodies.length}]', instruction: '');
    },
  );
}

/// A folder whose writes, or reads, can fail.
final class FailingFiles extends MemoryJournalFiles {
  bool failWrites = false;
  bool failReads = false;

  @override
  Future<void> write(String name, Uint8List bytes) async {
    if (failWrites) throw const FormatException('write');
    return super.write(name, bytes);
  }

  @override
  Future<Uint8List?> read(String name) async {
    if (failReads) throw const FormatException('read');
    return super.read(name);
  }
}

void main() {
  late Harness h;
  late Night n;
  late Server server;
  late List<(String, String)> captured;
  final three = [Reading(0, '[STAND-IN · 1]'), Reading(1, '[STAND-IN · 2]'), Reading(2, '[STAND-IN · 3]')];
  // The journal's clock at open (Harness.make), and a moment [m] minutes before it.
  final now = stockholm(2026, 6, 10, 12);
  DateTime ago(int m) => now.subtract(Duration(minutes: m));

  // A window tall enough to hold the whole night, or a phone's.
  Future<void> open(
    WidgetTester tester, {
    bool read = true,
    Close? close,
    Before? before,
    Talk? talk,
    FailingFiles? files,
    bool means = true,
    bool phone = false,
    int hour = 12,
    Recording? recording,
    Object? failing,
    bool declined = false,
  }) async {
    tester.view.physicalSize = Size(1170, phone ? 2532 : 12000);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
    h = await Harness.make(files: files);
    n = await keep(h, 'two-dreams-en', stockholm(2026, 6, 2, 23));
    if (before != null) n = n.withBefore(before);
    if (read) n = n.withReadings(three).withClose(close);
    if (declined) n = n.withReadings([Reading(4, '[no]', kind: ReadingKind.decline)]).withClose(close);
    if (talk != null) n = n.withTalk(talk);
    await h.store.save(n);
    server = Server()..fail = failing;
    captured = [];
    await h.pump(
      tester,
      Opener(
        () async => NightPage(
          journal: h.journal,
          id: n.id,
          read: isRead,
          send: means ? server.send : null,
          capture: (night, text) async {
            captured.add((night, text));
            return 1;
          },
          recording: recording,
        ),
      ),
      hour: hour,
    );
    await tester.tap(find.byKey(Opener.openKey));
    await tester.pumpAndSettle();
  }

  Future<void> say(WidgetTester tester, String words) async {
    await tester.enterText(find.byKey(CloseView.fieldKey), words);
    await tester.testTextInput.receiveAction(TextInputAction.send);
    await tester.pumpAndSettle();
  }

  String lineIn(WidgetTester tester, Key key) =>
      tester.widget<AppLine>(find.descendant(of: find.byKey(key), matching: find.byType(AppLine))).text;

  TextField field(WidgetTester tester) => tester.widget<TextField>(find.byKey(CloseView.fieldKey));

  Future<Night> kept() async => (await h.journal.night(n.id))!;

  void expectInOrder(WidgetTester tester, List<Finder> order) {
    var top = double.negativeInfinity;
    for (final (i, f) in order.indexed) {
      expect(f, findsOneWidget, reason: 'at $i');
      expect(tester.getRect(f).top, greaterThan(top), reason: 'at $i');
      top = tester.getRect(f).top;
    }
  }

  final alongside = Alongside(across: '[across]', back: ['[back one]', '[back two]', '[back three]']);

  testWidgets('the readings, the passage across, the questions back, the field', (tester) async {
    await open(tester, talk: Talk(rounds: [Round(['[q1]'], '[answer]')], alongside: alongside));
    // Not filed yet: the handle stands for the heading (R1).
    expect(find.text('[MP·112]'), findsOneWidget);
    expectInOrder(tester, [
      find.byKey(NightPage.turnKey(0)),
      find.widgetWithText(DreamBubble, '[answer]'),
      find.byKey(NightPage.readingKey(2)),
      find.text('[MP·112]'),
      find.byKey(NightPage.acrossKey),
      find.byKey(NightPage.backKey),
      find.byKey(CloseView.fieldKey),
      find.byKey(CloseView.addKey),
    ]);
    for (var i = 1; i <= 3; i++) {
      expect(find.descendant(of: find.byKey(NightPage.backKey), matching: find.text('$i.')), findsOneWidget);
    }
    expect(field(tester).decoration!.hintText, Lines.MP_19.parts(Lang.en)[1]);
    expect(lineIn(tester, CloseView.stateKey), Lines.W21.parts(Lang.en)[0]);
    // No invitation, no Next, no standsOn or image on the page.
    expect(find.text(Lines.MP_21.text(Lang.en)), findsNothing);
    expect(find.text(Lines.MP_23.text(Lang.en)), findsNothing);
  });

  testWidgets('a night with nothing alongside shows no heading and no questions', (tester) async {
    await open(tester);
    expect(find.text('[MP·112]'), findsNothing);
    expect(find.byKey(NightPage.acrossKey), findsNothing);
    expect(find.byKey(NightPage.backKey), findsNothing);
    expect(find.byKey(CloseView.fieldKey), findsOneWidget);
  });

  testWidgets('a write: kept, captured, its bubble, then the reply', (tester) async {
    await open(tester);
    server.gate = Completer<void>();
    await tester.enterText(find.byKey(CloseView.fieldKey), '[write]');
    await tester.testTextInput.receiveAction(TextInputAction.send);
    await tester.pumpAndSettle();
    expect(lineIn(tester, CloseView.waitKey), Lines.AI_5.text(Lang.en));
    expect(field(tester).controller!.text, isEmpty, reason: 'emptied once kept');
    // A second send while the first waits sends nothing more.
    await say(tester, '[another]');
    expect(server.bodies, hasLength(1));
    server.gate!.complete();
    await tester.pumpAndSettle();
    expect(find.byKey(CloseView.waitKey), findsNothing);
    expectInOrder(tester, [find.widgetWithText(DreamBubble, '[write]'), find.byKey(CloseView.afterKey(1))]);
    expect(lineIn(tester, CloseView.afterKey(1)), '[reply 1]');
    expect(captured, [(n.id, '[write]')]);
    expect([for (final a in (await kept()).talk!.after) a.text], ['[write]', '[reply 1]']);
  });

  testWidgets('a failed reply: its line; sent empty it comes', (tester) async {
    await open(tester);
    server.fail = const SendFailure(502);
    await say(tester, '[write]');
    expect(server.bodies, hasLength(tries));
    expect(lineIn(tester, CloseView.failedKey), '[MP·113]');
    expect(tester.widget<Semantics>(find.byKey(CloseView.failedKey)).properties.liveRegion, isTrue);
    expect(find.widgetWithText(DreamBubble, '[write]'), findsOneWidget);
    server.fail = null;
    await say(tester, '');
    expect(find.byKey(CloseView.failedKey), findsNothing);
    expect(find.byKey(CloseView.afterKey(1)), findsOneWidget);
  });

  testWidgets('W20 shows only while the dreamer writes', (tester) async {
    await open(tester);
    expect(find.byKey(CloseView.promiseKey), findsNothing);
    await tester.enterText(find.byKey(CloseView.fieldKey), '[w]');
    await tester.pumpAndSettle();
    expect(lineIn(tester, CloseView.promiseKey), Lines.W20.text(Lang.en));
  });

  testWidgets('Add to Journal: W21 says entered; the writing goes on', (tester) async {
    await open(tester);
    await tester.tap(find.byKey(CloseView.addKey));
    await tester.pumpAndSettle();
    expect(find.byKey(CloseView.addKey), findsNothing);
    expect(lineIn(tester, CloseView.stateKey), Lines.W21.parts(Lang.en)[2]);
    await say(tester, '[write]');
    expect(find.byKey(CloseView.afterKey(1)), findsOneWidget);
  });

  testWidgets('an old close shows as it flowed, then new writing', (tester) async {
    await open(
      tester,
      close: Close(
        asked: [Asked(AskKind.response, answer: '[response]'), Asked(AskKind.night, answer: '[night]'), Asked(AskKind.waking)],
        met: true,
        writes: [Write('[b]', ago(40))],
        reflections: [Reflection('[x] [b]', ago(30), quotes: [Quote(SourceList.writes, 2, 0, 3)])],
        questions: ['[asked]'],
        last: ago(30),
      ),
      talk: Talk(after: [After('[now]', ago(10)), After('[replied]', ago(9), reply: true)]),
    );
    expectInOrder(tester, [
      find.byKey(CloseView.answerKey(AskKind.response)),
      find.byKey(CloseView.answerKey(AskKind.night)),
      find.byKey(CloseView.reflectionKey(0)),
      find.byKey(CloseView.questionsKey),
      find.byKey(CloseView.writeKey(0)),
      find.byKey(CloseView.afterKey(0)),
      find.byKey(CloseView.afterKey(1)),
      find.byKey(CloseView.fieldKey),
    ]);
    // An invitation nobody answered does not show.
    expect(find.byKey(CloseView.askedKey(AskKind.waking)), findsNothing);
    final text = tester.widget<Text>(find.descendant(of: find.byKey(CloseView.reflectionKey(0)), matching: find.byType(Text)));
    final spans = (text.textSpan! as TextSpan).children!.cast<TextSpan>();
    expect([for (final s in spans) if (s.style?.fontStyle == FontStyle.italic) s.text], ['[b]']);
    expect(server.bodies, isEmpty);
  });

  test('an unfit quote changes nothing; a reading stays upright', () {
    final spans = quotedSpans(
      '[x] [b] [y]',
      [Quote(SourceList.dreams, 9, 0, 1), Quote(SourceList.readings, 0, 0, 3), Quote(SourceList.writes, 0, 0, 99)],
      dreams: ['[y]'],
      writes: ['[b]'],
    );
    expect([for (final s in spans) s.text].join(), '[x] [b] [y]');
    expect([for (final s in spans) if (s.style?.fontStyle == FontStyle.italic) s.text], ['[b]']);
  });

  testWidgets('a reply still owed is asked for as the night opens', (tester) async {
    await open(tester, talk: Talk(after: [After('[write]', ago(5))]));
    expect(server.bodies, hasLength(1));
    expect(find.byKey(CloseView.afterKey(1)), findsOneWidget);
  });

  testWidgets('the Reflection jump brings the first reply into view', (tester) async {
    await open(tester, phone: true, talk: Talk(after: [After('[write]', ago(9)), After('[reply]', ago(8), reply: true)]));
    tester.state<ScrollableState>(find.byType(Scrollable).first).position.jumpTo(0);
    await tester.pumpAndSettle();
    expect(find.byKey(CloseView.afterKey(1)).hitTestable(), findsNothing);
    await tester.tap(find.byKey(NightPage.jumpKey(Jump.reflection)));
    await tester.pumpAndSettle();
    expect(find.byKey(CloseView.afterKey(1)).hitTestable(), findsOneWidget);
  });

  testWidgets('without the means to reply: no close', (tester) async {
    await open(tester, means: false);
    expect(find.byKey(CloseView.fieldKey), findsNothing);
  });

  testWidgets('an unread night: no field; what was written there stays shown', (tester) async {
    await open(tester, read: false, before: Before([Write('[before]', ago(60))]));
    expect(find.byKey(CloseView.fieldKey), findsNothing);
    expect(find.widgetWithText(DreamBubble, '[before]'), findsOneWidget);
    expect(find.byKey(NightPage.startKey), findsOneWidget);
    expect(server.bodies, isEmpty);
  });

  // Plan §4, Q139: a night with only declines counts as not read; what was written stays shown.
  testWidgets("declines only: an old close's writing stays, no field", (tester) async {
    await open(
      tester,
      read: false,
      declined: true,
      close: Close(
        asked: [Asked(AskKind.response, answer: '[response]')],
        met: true,
        writes: [Write('[b]', ago(40))],
        last: ago(30),
      ),
    );
    expect(find.byKey(CloseView.answerKey(AskKind.response)), findsOneWidget);
    expect(find.byKey(CloseView.writeKey(0)), findsOneWidget);
    expect(find.byKey(CloseView.fieldKey), findsNothing);
    expect(find.byKey(CloseView.addKey), findsNothing);
    expect(server.bodies, isEmpty);
  });

  testWidgets('a failed save keeps the words in the field', (tester) async {
    final files = FailingFiles();
    await open(tester, files: files);
    files.failWrites = true;
    await say(tester, '[a]');
    expect(field(tester).controller!.text, '[a]');
    expect(server.bodies, isEmpty);
    expect(captured, isEmpty);
    files.failWrites = false;
    // The same words, sent again as they stand.
    await tester.showKeyboard(find.byKey(CloseView.fieldKey));
    await tester.testTextInput.receiveAction(TextInputAction.send);
    await tester.pumpAndSettle();
    expect(field(tester).controller!.text, isEmpty);
    expect((await kept()).talk!.after.first.text, '[a]');
  });

  testWidgets('a night that cannot be read: the close blank, a code', (tester) async {
    final lines = <String>[];
    final sink = SafeLog.sink;
    SafeLog.sink = lines.add;
    addTearDown(() => SafeLog.sink = sink);
    final files = FailingFiles();
    h = await Harness.make(files: files);
    n = await keep(h, 'two-dreams-en', stockholm(2026, 6, 2, 23));
    await h.store.save(n.withReadings(three));
    files.failReads = true;
    final scroll = ScrollController();
    addTearDown(scroll.dispose);
    await h.pump(
      tester,
      Scaffold(
        body: SingleChildScrollView(
          controller: scroll,
          child: CloseView(journal: h.journal, id: n.id, send: Server().send, scroll: scroll),
        ),
      ),
    );
    expect(tester.takeException(), isNull);
    expect(find.byKey(CloseView.fieldKey), findsNothing);
    expect(lines, ['closeStartFailed']);
  });

  testWidgets('at the largest text nothing overflows', (tester) async {
    tester.platformDispatcher.textScaleFactorTestValue = 3.1;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    final mic = Recording(on: true, microphone: SilentMicrophone(), key: () async => 'k', connect: (_) async => MemoryLink());
    await open(tester, phone: true, recording: mic, talk: Talk(alongside: alongside));
    expect(tester.takeException(), isNull);
    await tester.ensureVisible(find.byKey(CloseView.fieldKey, skipOffstage: false));
    await tester.pumpAndSettle();
    await say(tester, '[b] [b] [b] [b] [b] [b]');
    expect(tester.takeException(), isNull);
  });

  for (final (hour, p) in [(12, Palette.light), (23, Palette.dark)]) {
    testWidgets('the field has the shared style at $hour', (tester) async {
      await open(tester, hour: hour);
      expectSharedField(tester, find.byKey(CloseView.fieldKey), p);
      final line = tester.widget<AppLine>(find.descendant(of: find.byKey(CloseView.stateKey), matching: find.byType(AppLine)));
      expect(line.style.color, isNotNull);
      expect(StandIns.gap, greaterThan(0));
    });
  }

  testWidgets('VoiceOver: each control named by its words', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester);
    final heard = tester.getSemantics(find.byKey(CloseView.addKey));
    expect(heard.label, Lines.W24.text(Lang.en));
    expect(heard.flagsCollection.isButton, isTrue);
    expect(find.bySemanticsLabel(Lines.MP_19.parts(Lang.en)[1]), findsOneWidget);
    handle.dispose();
  });

  testWidgets('a spoken write: the words heard go into the field', (tester) async {
    final mic = SilentMicrophone();
    final link = MemoryLink();
    await open(tester, recording: Recording(on: true, microphone: mic, key: () async => 'k', connect: (_) async => link));
    expect(tester.widget<IconButton>(find.byKey(CloseView.micKey)).tooltip, Lines.MP_11.text(Lang.en));
    await tester.tap(find.byKey(CloseView.micKey));
    await tester.pump();
    await tester.pump();
    expect(mic.running, isTrue);
    link.reply(reply(done: ['[spoken'], shown: [' words]']));
    await tester.pump();
    expect(field(tester).controller!.text, '[spoken words]');
    await tester.showKeyboard(find.byKey(CloseView.fieldKey));
    await tester.testTextInput.receiveAction(TextInputAction.send);
    await tester.pumpAndSettle();
    expect(mic.running, isFalse);
    expect((await kept()).talk!.after.first.text, '[spoken words]');
    expect(field(tester).controller!.text, isEmpty);
  });

  testWidgets('no microphone in a build that does not record', (tester) async {
    await open(tester);
    expect(find.byKey(CloseView.micKey), findsNothing);
  });
}
