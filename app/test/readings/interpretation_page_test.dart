// The interpretation's page (main-path.md, The Mirror and The Opening; How
// the AI Appears §3, §5; D164 item 1): AI·7 while the mirror is asked; the
// mirror's line, W6 on a night of several dreams, each dream in its box
// with its tag, controls to move up, merge and move down, the scissor while
// a box is edited, "Looks right"; then the dreams in the dreamer's voice and
// each turn, the app's line and the dreamer's answer; AI·1, AI·2 and AI·3
// while each is asked; the field at the foot, typed or spoken, and
// Interpret Now above it; C4-P·6 alone on a failure. Back pauses. Every
// word on screen is a line or an invented night's (R1, R2).
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/app_line.dart';
import 'package:souldreams/design/palette.dart';
import 'package:souldreams/design/stand_ins.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/pages/parts.dart';
import 'package:souldreams/readings/interpretation_page.dart';
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/recording/recording.dart';
import 'package:souldreams/words/lines.g.dart';

import '../design/field_look_expect.dart';
import '../journal/pages/harness.dart';
import '../journal/zones.dart';
import '../recording/fakes.dart';

/// Our server, held: each step's answer waits for the test.
final class Held {
  final sent = <(String, Map<String, Object?>)>[];
  final _answers = <Completer<Object>>[];

  Completer<Object> _next(String path, Map<String, Object?> body) {
    sent.add((path, body));
    final c = Completer<Object>();
    _answers.add(c);
    return c;
  }

  /// Answers the oldest step waiting with [answer], or fails it with [error].
  void answer(Object answer) => _answers.removeAt(0).complete(answer);
  void fail(Object error) => _answers.removeAt(0).completeError(error);

  OpeningSend get send => OpeningSend(
    mirror: (body) async => await _next('mirror', body).future as MirrorAnswer,
    next: (body) async => await _next('opening', body).future as NextAnswer,
  );

  Reader get reader => Reader((body) async => await _next('reading', body).future as NightAnswer, () async => null);
}

void main() {
  late Harness h;
  late Night n;
  late Held server;
  late List<(String, String)> captured;
  final readings = [Reading(0, '[STAND-IN · 1]')];

  // A window tall enough for every box, or a phone's.
  Future<void> open(
    WidgetTester tester, {
    String key = 'named-three-dreams-sv',
    Recording? recording,
    bool phone = false,
    int hour = 12,
  }) async {
    tester.view.physicalSize = Size(1170, phone ? 2532 : 7000);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
    h = await Harness.make();
    n = await keep(h, key, stockholm(2026, 6, 2, 23));
    server = Held();
    captured = [];
    await h.pump(
      tester,
      Opener(
        () async => InterpretationPage(
          journal: h.journal,
          id: n.id,
          send: server.send,
          reader: server.reader,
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
    await tester.pump();
    await tester.pump();
  }

  // The mirror read back as sent: the stand-in's way (Part 4).
  Future<void> mirror(WidgetTester tester) async {
    server.answer((dreams: n.dreams, usage: null));
    await tester.pumpAndSettle();
  }

  Future<void> next(WidgetTester tester, Turn? turn) async {
    server.answer((next: turn, usage: null));
    await tester.pumpAndSettle();
  }

  String lineIn(WidgetTester tester, Key key) =>
      tester.widget<AppLine>(find.descendant(of: find.byKey(key), matching: find.byType(AppLine))).text;

  testWidgets('AI·7 while the mirror is asked, heard as it comes', (tester) async {
    await open(tester);
    expect(server.sent.single.$1, 'mirror');
    expect(server.sent.single.$2, mirrorRequest(n));
    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_7.text(Lang.en));
    expect(tester.widget<Semantics>(find.byKey(InterpretationPage.waitingKey)).properties.liveRegion, isTrue);
  });

  testWidgets('the mirror: its line, W6, each dream boxed with its tag', (tester) async {
    await open(tester);
    await mirror(tester);
    expect(find.text(Lines.C125_I_3.text(Lang.en)), findsOneWidget);
    expect(find.text(Lines.W6.text(Lang.en)), findsOneWidget);
    for (final (i, d) in n.dreams.indexed) {
      expect(find.text(Lines.MP_34(n: i + 1).text(Lang.en)), findsOneWidget);
      expect(find.descendant(of: find.byKey(InterpretationPage.boxKey(i)), matching: find.text(d)), findsOneWidget);
    }
    expect(find.byKey(InterpretationPage.looksRightKey), findsOneWidget);
    expect(find.text(Lines.MP_16.text(Lang.en)), findsOneWidget);
    expect(find.byKey(InterpretationPage.fieldKey), findsNothing);
  });

  testWidgets('one dream: no W6, no controls between boxes', (tester) async {
    await open(tester, key: 'one-dream-sv');
    await mirror(tester);
    expect(find.text(Lines.W6.text(Lang.en)), findsNothing);
    expect(find.byKey(InterpretationPage.mergeKey(0)), findsNothing);
    expect(find.byKey(InterpretationPage.downKey(0)), findsNothing);
  });

  testWidgets('move down, move up and merge: the boxes follow, kept', (tester) async {
    await open(tester);
    await mirror(tester);
    final [a, b, c] = n.dreams;
    await tester.tap(find.byKey(InterpretationPage.downKey(0)));
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror, [b, a, c]);
    await tester.tap(find.byKey(InterpretationPage.upKey(2)));
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror, [b, c, a]);
    await tester.tap(find.byKey(InterpretationPage.mergeKey(0)));
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror, ['$b\n$c', a]);
    expect(find.descendant(of: find.byKey(InterpretationPage.boxKey(1)), matching: find.text(a)), findsOneWidget);
    expect(find.byKey(InterpretationPage.upKey(0)), findsNothing);
    expect(find.byKey(InterpretationPage.downKey(1)), findsNothing);
  });

  testWidgets('a box edited in place; the scissor splits at the caret', (tester) async {
    await open(tester);
    await mirror(tester);
    expect(find.byKey(InterpretationPage.splitKey), findsNothing);
    await tester.enterText(find.byKey(InterpretationPage.fieldOf(0)), '[one] [two]');
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror!.first, '[one] [two]');
    final field = tester.widget<TextField>(find.byKey(InterpretationPage.fieldOf(0)));
    field.controller!.selection = const TextSelection.collapsed(offset: 5);
    await tester.pump();
    await tester.tap(find.byKey(InterpretationPage.splitKey));
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror!.take(2), ['[one]', '[two]']);
    expect(find.text(Lines.MP_34(n: 4).text(Lang.en)), findsOneWidget);
  });

  testWidgets('the controls are named by their handles until filed in parts', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester);
    await mirror(tester);
    expect(tester.getSemantics(find.byKey(InterpretationPage.mergeKey(0))).label, '[MP·17]');
    expect(tester.getSemantics(find.byKey(InterpretationPage.downKey(0))).label, '[MP·35]');
    expect(tester.getSemantics(find.byKey(InterpretationPage.upKey(1))).label, '[MP·35]');
    handle.dispose();
  });

  // D173: the mirror's boxes and the answer field are the one white field,
  // light and dark; the boxes keep the app's face (C135-I D4).
  for (final (hour, p) in [(12, Palette.light), (23, Palette.dark)]) {
    testWidgets("the mirror's boxes have the shared style at $hour", (tester) async {
      await open(tester, hour: hour);
      await mirror(tester);
      for (var i = 0; i < n.dreams.length; i++) {
        expectSharedField(tester, find.byKey(InterpretationPage.fieldOf(i)), p, face: StandIns.voiceApp);
      }
    });

    testWidgets('the answer field has the shared style at $hour', (tester) async {
      await open(tester, hour: hour);
      await mirror(tester);
      await tester.tap(find.byKey(InterpretationPage.looksRightKey));
      await tester.pump();
      await next(tester, Turn(TurnKind.stoodOut));
      expectSharedField(tester, find.byKey(InterpretationPage.fieldKey), p);
    });
  }

  testWidgets('Looks right: AI·1, then W1 for what stood out, the field', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await tester.pump();
    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_1.text(Lang.en));
    await next(tester, Turn(TurnKind.stoodOut));
    expect(find.byKey(InterpretationPage.looksRightKey), findsNothing);
    for (final d in n.dreams) {
      expect(find.widgetWithText(DreamBubble, d), findsOneWidget);
    }
    expect(lineIn(tester, InterpretationPage.turnKey(0)), Lines.W1.text(Lang.en));
    expect(find.byKey(InterpretationPage.fieldKey), findsOneWidget);
    expect(find.text(Lines.W2.text(Lang.en)), findsOneWidget);
  });

  testWidgets('an answer typed and sent: its bubble, AI·2, then the question', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, Turn(TurnKind.stoodOut));
    await tester.enterText(find.byKey(InterpretationPage.fieldKey), '[stood out]');
    await tester.testTextInput.receiveAction(TextInputAction.send);
    await tester.pump();
    await tester.pump();
    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_2.text(Lang.en));
    expect(find.descendant(of: find.byKey(InterpretationPage.answerKey(0)), matching: find.text('[stood out]')),
        findsOneWidget);
    await next(tester, Turn(TurnKind.question, line: '[STAND-IN · question 1]'));
    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, isEmpty);
    expect(lineIn(tester, InterpretationPage.turnKey(1)), '[STAND-IN · question 1]');
  });

  testWidgets("the bridge's stand-in names its image", (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, Turn(TurnKind.bridge, image: '[STAND-IN · image]'));
    expect(lineIn(tester, InterpretationPage.turnKey(0)), Lines.W5(pointedImage: '[STAND-IN · image]').text(Lang.en));
  });

  testWidgets('Interpret Now: what is typed kept, AI·3, then back, read', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, Turn(TurnKind.stoodOut));
    await tester.enterText(find.byKey(InterpretationPage.fieldKey), '[typed]');
    await tester.tap(find.byKey(InterpretationPage.nowKey));
    await tester.pump();
    await tester.pump();
    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_3.text(Lang.en));
    expect(server.sent.last.$1, 'reading');
    server.answer((readings: readings, band: Band(), usage: null));
    await tester.pumpAndSettle();
    expect(find.byType(InterpretationPage), findsNothing);
    final read = (await h.journal.night(n.id))!;
    expect(read.readings, readings);
    expect(read.opening!.turns.single.answer, '[typed]');
    expect(captured, [(n.id, '[typed]')]);
  });

  testWidgets('a failure: C4-P·6 alone, heard; nothing else kept', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    server.fail(const ReadingFailure(502));
    await tester.pumpAndSettle();
    expect(lineIn(tester, InterpretationPage.failedKey), Lines.C4_P_6.text(Lang.en));
    expect(tester.widget<Semantics>(find.byKey(InterpretationPage.failedKey)).properties.liveRegion, isTrue);
    expect(find.byKey(InterpretationPage.waitingKey), findsNothing);
    expect(find.byKey(InterpretationPage.fieldKey), findsNothing);
    expect(find.byType(DreamBubble), findsNothing);
    expect((await h.journal.night(n.id))!.opening, isNull);
  });

  testWidgets('Back pauses: the page goes, the opening stays', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(BackControl.buttonKey));
    await tester.pumpAndSettle();
    expect(find.byType(InterpretationPage), findsNothing);
    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
  });

  testWidgets('a spoken answer: the words heard go into the field', (tester) async {
    final mic = SilentMicrophone();
    final link = MemoryLink();
    await open(tester,
        recording: Recording(on: true, microphone: mic, key: () async => 'k', connect: (_) async => link));
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, Turn(TurnKind.stoodOut));
    await tester.tap(find.byKey(InterpretationPage.micKey));
    await tester.pump();
    await tester.pump();
    expect(mic.running, isTrue);
    link.reply(reply(done: ['[spoken'], shown: [' words]']));
    await tester.pump();
    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, '[spoken words]');
    await tester.tap(find.byKey(InterpretationPage.micKey));
    await tester.pump();
    link.reply(reply(done: [' words]']));
    link.reply(reply(finished: true));
    await tester.pumpAndSettle();
    expect(mic.running, isFalse);
    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, '[spoken words]');
    expect((await h.journal.night(n.id))!.opening!.turns.single.answer, isNull);
  });

  // D91 review of the opening's flow: a sent answer ends the recording and
  // nothing it hears later reaches the field; Back while recording is quiet.
  testWidgets('sent while recording: the microphone stops, the next field is empty', (tester) async {
    final mic = SilentMicrophone();
    final link = MemoryLink();
    await open(tester,
        recording: Recording(on: true, microphone: mic, key: () async => 'k', connect: (_) async => link));
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, Turn(TurnKind.stoodOut));
    await tester.tap(find.byKey(InterpretationPage.micKey));
    await tester.pump();
    await tester.pump();
    link.reply(reply(done: ['[spoken'], shown: [' words]']));
    await tester.pump();
    await tester.showKeyboard(find.byKey(InterpretationPage.fieldKey));
    await tester.testTextInput.receiveAction(TextInputAction.send);
    await tester.pumpAndSettle();
    await next(tester, Turn(TurnKind.question, line: '[q]'));
    expect(mic.running, isFalse);
    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, '');
    expect((await h.journal.night(n.id))!.opening!.turns.first.answer, '[spoken words]');
  });

  testWidgets('Back while recording: nothing written to the field gone', (tester) async {
    final mic = SilentMicrophone();
    final link = MemoryLink();
    await open(tester,
        recording: Recording(on: true, microphone: mic, key: () async => 'k', connect: (_) async => link));
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, Turn(TurnKind.stoodOut));
    await tester.tap(find.byKey(InterpretationPage.micKey));
    await tester.pump();
    await tester.pump();
    link.reply(reply(done: ['[spoken'], shown: [' words]']));
    await tester.pump();
    await tester.tap(find.byKey(BackControl.buttonKey));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    expect(mic.running, isFalse);
    expect(find.byType(InterpretationPage), findsNothing);
  });

  testWidgets('Back while the mirror is asked: its answer is dropped', (tester) async {
    await open(tester);
    await tester.tap(find.byKey(BackControl.buttonKey));
    await tester.pumpAndSettle();
    server.answer((dreams: n.dreams, usage: null));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    expect((await h.journal.night(n.id))!.opening, isNull);
  });

  testWidgets('no microphone in a build that does not record', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, Turn(TurnKind.stoodOut));
    expect(find.byKey(InterpretationPage.micKey), findsNothing);
  });

  testWidgets('at three times the text size, nothing overflows', (tester) async {
    tester.platformDispatcher.textScaleFactorTestValue = 3;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    await open(tester, phone: true);
    await mirror(tester);
    expect(tester.takeException(), isNull);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, Turn(TurnKind.stoodOut));
    expect(tester.takeException(), isNull);
  });
}
