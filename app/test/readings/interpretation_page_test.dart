// The interpretation's page (main-path.md, The Mirror and The Opening; How
// the AI Appears §3, §5; D164 item 1): AI·7 while the mirror is asked; the
// mirror's line, W6 on a night of several dreams, each dream in its box
// with its tag, held and dragged to reorder (or moved by VoiceOver's
// actions), merge between boxes, the scissor while a box is edited,
// "Looks right"; then the dreams in the dreamer's voice and each turn, the app's line and the dreamer's answer; AI·1, AI·2 and AI·3
// while each is asked; the field at the foot, typed or spoken, and
// Interpret Now above it; C4-P·6 alone on a failure. Back pauses. Every
// word on screen is a line or an invented night's (R1, R2).
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/app_line.dart';
import 'package:souldreams/design/palette.dart';
import 'package:souldreams/design/stand_ins.dart';
import 'package:souldreams/design/tokens.g.dart';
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

  Reader get reader => Reader((body) async => await _next('reading', body).future as NightAnswer);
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
    double? tall,
  }) async {
    tester.view.physicalSize = Size(1170, tall ?? (phone ? 2532 : 7000));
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
    server.answer((dreams: n.dreams, splits: const <MirrorSplit>[], usage: null, lines: null));
    await tester.pumpAndSettle();
  }

  // A round of one invented question, as the server now asks them (head's message 73).
  Turn stood() => Turn(TurnKind.round, questions: ['[q1]'], kinds: ['stood_out']);

  Future<void> next(WidgetTester tester, Turn? turn) async {
    server.answer((next: turn, usage: null, state: null));
    await tester.pumpAndSettle();
  }

  // Box [i]'s tag, its side padding beside the field, the white field's
  // margin beside the words, and a word (D174).
  Finder tagOf(int i) => find.descendant(
    of: find.byKey(InterpretationPage.boxKey(i)),
    matching: find.text(Lines.MP_34(n: i + 1).text(Lang.en)),
  );
  Rect wordsOf(WidgetTester tester, int i) => tester.getRect(
    find.descendant(of: find.byKey(InterpretationPage.fieldOf(i)), matching: find.byType(EditableText)),
  );
  Offset tag(WidgetTester tester, int i) => tester.getCenter(tagOf(i));
  Offset padding(WidgetTester tester, int i) {
    final words = wordsOf(tester, i);
    return Offset(tester.getRect(find.byKey(InterpretationPage.boxKey(i))).left + 4, words.center.dy);
  }

  Offset margin(WidgetTester tester, int i) {
    final words = wordsOf(tester, i);
    final field = tester.getRect(find.byKey(InterpretationPage.fieldOf(i)));
    return Offset((field.left + words.left) / 2, words.center.dy);
  }

  Offset word(WidgetTester tester, int i) => wordsOf(tester, i).topLeft + const Offset(6, 6);

  // Box [from] held for [hold] at [at] (its tag by default), then dragged
  // past box [to]'s middle.
  Future<void> drag(WidgetTester tester, int from, int to, Duration hold, {Offset? at}) async {
    final start = at ?? tag(tester, from);
    final end = tester.getCenter(find.byKey(InterpretationPage.boxKey(to)));
    final dy = end.dy - start.dy + (to > from ? 10 : -10);
    final g = await tester.startGesture(start);
    await tester.pump(hold);
    for (var k = 0; k < 10; k++) {
      await g.moveBy(Offset(0, dy / 10));
      await tester.pump();
    }
    await g.up();
    await tester.pumpAndSettle();
  }

  // Box [i]'s own semantics actions, and doing one.
  Map<CustomSemanticsAction, int> actionsOf(WidgetTester tester, int i) {
    final node = tester.getSemantics(find.byKey(InterpretationPage.boxKey(i)));
    return {
      for (final id in node.getSemanticsData().customSemanticsActionIds ?? const <int>[])
        CustomSemanticsAction.getAction(id)!: id,
    };
  }

  void perform(WidgetTester tester, int i, CustomSemanticsAction action) {
    final node = tester.getSemantics(find.byKey(InterpretationPage.boxKey(i)));
    node.owner!.performAction(node.id, SemanticsAction.customAction, actionsOf(tester, i)[action]);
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

  // D176: a recording told as several dreams, cut at step A's phrases.
  testWidgets("one recording cut at step A's phrase: a box each", (tester) async {
    await open(tester, key: 'one-dream-sv');
    final told = n.dreams.single;
    final at = told.indexOf(' ', told.indexOf(' ') + 1);
    final phrase = told.substring(at + 1);
    server.answer((dreams: n.dreams, splits: [(recording: 0, starts: [phrase])], usage: null, lines: null));
    await tester.pumpAndSettle();
    expect(find.text(Lines.W6.text(Lang.en)), findsOneWidget);
    for (final (i, d) in [told.substring(0, at), phrase].indexed) {
      expect(find.text(Lines.MP_34(n: i + 1).text(Lang.en)), findsOneWidget);
      expect(find.descendant(of: find.byKey(InterpretationPage.boxKey(i)), matching: find.text(d)), findsOneWidget);
    }
    expect(find.byKey(InterpretationPage.boxKey(2)), findsNothing);
  });

  testWidgets('one dream: no W6, no controls between boxes', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester, key: 'one-dream-sv');
    await mirror(tester);
    expect(find.text(Lines.W6.text(Lang.en)), findsNothing);
    expect(find.byKey(InterpretationPage.mergeKey(0)), findsNothing);
    expect(actionsOf(tester, 0), isEmpty);
    handle.dispose();
  });

  // D173: a box held for 0.4 s, then dragged, takes its new place.
  testWidgets('a hold of 0.4 s and a drag reorders, kept', (tester) async {
    await open(tester);
    await mirror(tester);
    final [a, b, c] = n.dreams;
    await drag(tester, 0, 2, const Duration(milliseconds: 400));
    expect((await h.journal.night(n.id))!.opening!.mirror, [b, c, a]);
    expect(find.descendant(of: find.byKey(InterpretationPage.boxKey(2)), matching: find.text(a)), findsOneWidget);
    await drag(tester, 1, 0, const Duration(milliseconds: 400));
    expect((await h.journal.night(n.id))!.opening!.mirror, [c, b, a]);
  });

  // D173 review: a box dragged to the screen's edge scrolls the page, so
  // it reaches a place below the screen.
  testWidgets('a box dragged to the edge reaches a place off screen', (tester) async {
    await open(tester, tall: 2400);
    await mirror(tester);
    final [a, b, c] = n.dreams;
    final edge = tester.getTopLeft(find.byKey(InterpretationPage.looksRightKey)).dy - StandIns.gap;
    expect(find.byKey(InterpretationPage.boxKey(2)).hitTestable(), findsNothing);
    final start = tag(tester, 0);
    final g = await tester.startGesture(start);
    await tester.pump(StandIns.reorderHold);
    for (var k = 0; k < 10; k++) {
      await g.moveTo(Offset(start.dx, start.dy + (edge - start.dy) * (k + 1) / 10));
      await tester.pump();
    }
    for (var k = 0; k < 120; k++) {
      await tester.pump(const Duration(milliseconds: 50));
    }
    await g.up();
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror, [b, c, a]);
  });

  testWidgets('a drag after a shorter hold does not reorder', (tester) async {
    await open(tester);
    await mirror(tester);
    await drag(tester, 0, 2, const Duration(milliseconds: 350));
    expect(find.descendant(of: find.byKey(InterpretationPage.boxKey(0)), matching: find.text(n.dreams[0])),
        findsOneWidget);
    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
  });

  // D174: held anywhere but on the words, a box is reordered; held on a
  // word, the text field has it.
  final ios = TargetPlatformVariant.only(TargetPlatform.iOS);
  testWidgets('held on the tag, padding or margin, a box reorders', (tester) async {
    await open(tester);
    await mirror(tester);
    final [a, b, c] = n.dreams;
    await drag(tester, 0, 2, StandIns.reorderHold, at: tag(tester, 0));
    expect((await h.journal.night(n.id))!.opening!.mirror, [b, c, a]);
    await drag(tester, 0, 2, StandIns.reorderHold, at: padding(tester, 0));
    expect((await h.journal.night(n.id))!.opening!.mirror, [c, a, b]);
    await drag(tester, 0, 2, StandIns.reorderHold, at: margin(tester, 0));
    expect((await h.journal.night(n.id))!.opening!.mirror, [a, b, c]);
  }, variant: ios);

  testWidgets('held briefly on the padding or margin, no reorder', (tester) async {
    await open(tester);
    await mirror(tester);
    const brief = Duration(milliseconds: 350);
    await drag(tester, 0, 2, brief, at: padding(tester, 0));
    await drag(tester, 0, 2, brief, at: margin(tester, 0));
    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
  }, variant: ios);

  testWidgets('a long press on a word selects it, no reorder', (tester) async {
    await open(tester);
    await mirror(tester);
    final field = tester.widget<TextField>(find.byKey(InterpretationPage.fieldOf(0)));
    expect(field.controller!.selection.isValid, isFalse);
    await tester.longPressAt(word(tester, 0));
    await tester.pumpAndSettle();
    expect(field.controller!.selection.isValid, isTrue);
    expect(field.controller!.selection.isCollapsed, isFalse);
    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
  }, variant: ios);

  // D175: the empty space after a short last line is not text. A point
  // past the last line's end in the first box whose last line is short.
  (int, Offset, Offset) afterWords(WidgetTester tester) {
    for (var i = 0; i < n.dreams.length; i++) {
      final words = wordsOf(tester, i);
      final editable = tester.renderObject<RenderEditable>(
        find.descendant(
          of: find.byKey(InterpretationPage.fieldOf(i)),
          matching: find.byWidgetPredicate((w) => w.runtimeType.toString() == '_Editable'),
        ),
      );
      final end = editable.getLocalRectForCaret(TextPosition(offset: n.dreams[i].length));
      if (end.right < words.width - 20) {
        final y = words.top + end.center.dy;
        return (i, Offset(words.right - 3, y), Offset(words.left + end.right - 8, y));
      }
    }
    fail('no box with a short last line');
  }

  testWidgets('held past the last line, a box reorders', (tester) async {
    await open(tester);
    await mirror(tester);
    final (i, at, _) = afterWords(tester);
    final was = [...n.dreams];
    await drag(tester, i, i == 2 ? 0 : 2, StandIns.reorderHold, at: at);
    expect((await h.journal.night(n.id))!.opening!.mirror, isNot(was));
  }, variant: ios);

  testWidgets('held on a word of the last line, no reorder', (tester) async {
    await open(tester);
    await mirror(tester);
    final (i, _, on) = afterWords(tester);
    await drag(tester, i, i == 2 ? 0 : 2, StandIns.reorderHold, at: on);
    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
  }, variant: ios);

  testWidgets('held past the last line, briefly, no reorder', (tester) async {
    await open(tester);
    await mirror(tester);
    final (i, at, _) = afterWords(tester);
    await drag(tester, i, i == 2 ? 0 : 2, const Duration(milliseconds: 350), at: at);
    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
  }, variant: ios);

  testWidgets('a hold and drag from a word does not reorder', (tester) async {
    await open(tester);
    await mirror(tester);
    await drag(tester, 0, 2, const Duration(milliseconds: 600), at: word(tester, 0));
    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
    await drag(tester, 0, 2, StandIns.reorderHold, at: word(tester, 0));
    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
  }, variant: ios);

  testWidgets('a word selected, a tap places the caret, the scissor splits', (tester) async {
    await open(tester);
    await mirror(tester);
    final field = tester.widget<TextField>(find.byKey(InterpretationPage.fieldOf(0)));
    await tester.longPressAt(word(tester, 0));
    await tester.pumpAndSettle();
    expect(field.controller!.selection.isCollapsed, isFalse);
    final dream = n.dreams.first;
    // A word's edge past the word selected.
    final cut = dream.indexOf(' ', dream.indexOf(' ') + 1);
    final caret = tester
        .renderObject<RenderEditable>(
          find.descendant(
            of: find.byKey(InterpretationPage.fieldOf(0)),
            matching: find.byWidgetPredicate((w) => w.runtimeType.toString() == '_Editable'),
          ),
        )
        .getLocalRectForCaret(TextPosition(offset: cut));
    await tester.tapAt(wordsOf(tester, 0).topLeft + caret.centerLeft);
    await tester.pumpAndSettle();
    expect(field.controller!.selection.isCollapsed, isTrue);
    expect(field.controller!.selection.baseOffset, cut);
    await tester.tap(find.byKey(InterpretationPage.splitKey));
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror!.take(2), [
      dream.substring(0, cut),
      dream.substring(cut + 1),
    ]);
  }, variant: ios);

  testWidgets('no up or down icons; merge follows, kept', (tester) async {
    await open(tester);
    await mirror(tester);
    final [a, b, c] = n.dreams;
    expect(find.byIcon(Icons.arrow_upward), findsNothing);
    expect(find.byIcon(Icons.arrow_downward), findsNothing);
    await tester.tap(find.byKey(InterpretationPage.mergeKey(0)));
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror, ['$a\n$b', c]);
    expect(find.byKey(InterpretationPage.mergeKey(1)), findsNothing);
  });

  // VoiceOver moves a box by its own actions, named by MP·35's handle (R1).
  testWidgets("each box's move actions, named by the handle, move it", (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester);
    await mirror(tester);
    final [a, b, c] = n.dreams;
    final up = InterpretationPage.moveUpAction;
    final down = InterpretationPage.moveDownAction;
    expect(up.label!.trim().replaceAll('\u200B', ''), '[MP·35]');
    expect(down.label!.trim().replaceAll('\u200B', ''), '[MP·35]');
    expect(actionsOf(tester, 0).keys, [down]);
    expect(actionsOf(tester, 1).keys, unorderedEquals([up, down]));
    expect(actionsOf(tester, 2).keys, [up]);
    perform(tester, 0, down);
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror, [b, a, c]);
    perform(tester, 2, up);
    await tester.pumpAndSettle();
    expect((await h.journal.night(n.id))!.opening!.mirror, [b, c, a]);
    handle.dispose();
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

  testWidgets('the merge is named by its handle until filed in parts', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester);
    await mirror(tester);
    expect(tester.getSemantics(find.byKey(InterpretationPage.mergeKey(0))).label, '[MP·17]');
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
      await next(tester, stood());
      expectSharedField(tester, find.byKey(InterpretationPage.fieldKey), p);
    });
  }

  testWidgets('Looks right: AI·1, then the first round, the field', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await tester.pump();
    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_1.text(Lang.en));
    await next(tester, stood());
    expect(find.byKey(InterpretationPage.looksRightKey), findsNothing);
    for (final d in n.dreams) {
      expect(find.widgetWithText(DreamBubble, d), findsOneWidget);
    }
    expect(find.descendant(of: find.byKey(InterpretationPage.turnKey(0)), matching: find.text('[q1]')), findsOneWidget);
    // W1 no longer stands in front of the first round: the stood-out question is the round's own.
    expect(find.text(Lines.W1.text(Lang.en)), findsNothing);
    expect(find.byKey(InterpretationPage.fieldKey), findsOneWidget);
    expect(find.text(Lines.W2.text(Lang.en)), findsOneWidget);
  });

  testWidgets('an answer sent: its bubble, AI·2, the next round', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, stood());
    await tester.enterText(find.byKey(InterpretationPage.fieldKey), '[stood out]');
    await tester.testTextInput.receiveAction(TextInputAction.send);
    await tester.pump();
    await tester.pump();
    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_2.text(Lang.en));
    expect(find.descendant(of: find.byKey(InterpretationPage.answerKey(0)), matching: find.text('[stood out]')),
        findsOneWidget);
    await next(tester, Turn(TurnKind.round, questions: ['[q2]']));
    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, isEmpty);
    expect(find.descendant(of: find.byKey(InterpretationPage.turnKey(1)), matching: find.text('[q2]')), findsOneWidget);
  });

  testWidgets('a round: acknowledgement, numbered questions, one answer', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(
      tester,
      Turn(
        TurnKind.round,
        questions: ['[q1]', '[q2]', '[q3]'],
        kinds: ['figure', 'feeling', 'detail'],
        acknowledgement: '[ack]',
      ),
    );
    final turn = find.byKey(InterpretationPage.turnKey(0));
    expect(turn, findsOneWidget);
    for (var i = 0; i < 3; i++) {
      expect(find.descendant(of: turn, matching: find.text('${i + 1}.')), findsOneWidget);
      expect(find.descendant(of: turn, matching: find.text('[q${i + 1}]')), findsOneWidget);
    }
    // The acknowledgement first, then the numbered questions, in the app's look from the page's margin.
    final ack = tester.getRect(find.byKey(RoundTurn.acknowledgementKey));
    expect(tester.getRect(find.byKey(NumberedQuestions.questionKey(0))).top, greaterThan(ack.bottom));
    expect(tester.getRect(find.byKey(NumberedQuestions.questionKey(1))).top, greaterThan(tester.getRect(find.byKey(NumberedQuestions.questionKey(0))).bottom));
    expect(tester.getRect(find.byKey(NumberedQuestions.questionKey(0))).left, greaterThan(Spacing.pageSide));
    // Interpret Now and the field at every round; no skip control, no count, no mark.
    expect(find.byKey(InterpretationPage.nowKey), findsOneWidget);
    expect(find.byKey(InterpretationPage.fieldKey), findsOneWidget);
    await tester.enterText(find.byKey(InterpretationPage.fieldKey), '[one reply to all]');
    await tester.testTextInput.receiveAction(TextInputAction.send);
    await tester.pump();
    await tester.pump();
    expect(find.byKey(InterpretationPage.answerKey(0)), findsOneWidget);
    expect(find.byKey(InterpretationPage.answerKey(1)), findsNothing);
    expect(find.descendant(of: find.byKey(InterpretationPage.answerKey(0)), matching: find.text('[one reply to all]')), findsOneWidget);
    await next(tester, Turn(TurnKind.round, questions: ['[q4]', '[q5]']));
    expect(find.byKey(InterpretationPage.turnKey(1)), findsOneWidget);
    expect(find.byKey(RoundTurn.acknowledgementKey), findsOneWidget, reason: 'only the first round carried one');
    expect(find.byKey(InterpretationPage.nowKey), findsOneWidget);
    // The first round's questions stay above its answer.
    expect(tester.getRect(find.byKey(InterpretationPage.turnKey(0))).bottom, lessThan(tester.getRect(find.byKey(InterpretationPage.answerKey(0))).top));
  });

  // W3 and W4 retire from the screens (head's message 74): a stance or an asking turn, which a night begun
  // before the rounds holds, shows no line of the register's.
  for (final (kind, line) in [(TurnKind.stance, Lines.W3), (TurnKind.asking, Lines.W4)]) {
    testWidgets('${kind.name} turn: ${line.handle} does not show', (tester) async {
      await open(tester);
      await mirror(tester);
      await tester.tap(find.byKey(InterpretationPage.looksRightKey));
      await tester.pump();
      await next(tester, Turn(kind));
      expect(find.text(line.text(Lang.en)), findsNothing);
      expect(find.byKey(InterpretationPage.turnKey(0)), findsNothing);
    });
  }

  // Q63: the readings as the very first answer: no round shows, the page leaves for the readings.
  testWidgets('readings as the first answer: no round, to the readings', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, null);
    expect(find.byKey(InterpretationPage.turnKey(0)), findsNothing);
    expect(find.byKey(InterpretationPage.fieldKey), findsNothing);
    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_3.text(Lang.en));
    expect(server.sent.last.$1, 'reading');
  });

  testWidgets('Interpret Now: what is typed kept, AI·3, then back, read', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, stood());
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
    await next(tester, stood());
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
    await next(tester, stood());
    await tester.tap(find.byKey(InterpretationPage.micKey));
    await tester.pump();
    await tester.pump();
    link.reply(reply(done: ['[spoken'], shown: [' words]']));
    await tester.pump();
    await tester.showKeyboard(find.byKey(InterpretationPage.fieldKey));
    await tester.testTextInput.receiveAction(TextInputAction.send);
    await tester.pumpAndSettle();
    await next(tester, Turn(TurnKind.round, questions: ['[q2]']));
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
    await next(tester, stood());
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
    server.answer((dreams: n.dreams, splits: const <MirrorSplit>[], usage: null, lines: null));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    expect((await h.journal.night(n.id))!.opening, isNull);
  });

  testWidgets('no microphone in a build that does not record', (tester) async {
    await open(tester);
    await mirror(tester);
    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
    await tester.pump();
    await next(tester, stood());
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
    await next(tester, stood());
    expect(tester.takeException(), isNull);
  });
}
