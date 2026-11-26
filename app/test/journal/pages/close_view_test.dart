// The close on the night's page (D171; close-spec §1 and §5, tasks 6, 7
// and 9; main-path.md, The Readings & Close): the band (the press, the
// series question under AI·11), the three invitations with the field and
// Next, Add to Journal, the reflections, the space and its lines, the look
// back, an unread night's space, and the failures. Every word on screen is
// a line, a server's marked stand-in or a placeholder (R1, R2).
import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/app_line.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/night_look.dart';
import 'package:souldreams/journal/pages/close_view.dart';
import 'package:souldreams/journal/pages/night_page.dart';
import 'package:souldreams/journal/pages/parts.dart';
import 'package:souldreams/readings/close.dart';
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/words/lines.g.dart';

import '../memory_journal_files.dart';
import '../zones.dart';
import 'harness.dart';

/// Our server's /reflection, faked: each body as sent; the answers wait
/// for [gate] while it is set; [fail] is thrown while set.
final class Reflections {
  final bodies = <Map<String, Object?>>[];
  Completer<void>? gate;
  Object? fail;
  bool empty = false;
  List<Quote> quotes = const [];

  Future<ReflectAnswer> call(Map<String, Object?> body) async {
    bodies.add(jsonDecode(jsonEncode(body)) as Map<String, Object?>);
    if (gate case final g?) await g.future;
    if (fail case final f?) throw f;
    return (text: empty ? null : '[r${bodies.length}]', quotes: empty ? const <Quote>[] : quotes, usage: null);
  }
}

/// A folder whose writes can fail.
final class FailingFiles extends MemoryJournalFiles {
  bool failWrites = false;

  @override
  Future<void> write(String name, Uint8List bytes) async {
    if (failWrites) throw const FormatException('write');
    return super.write(name, bytes);
  }
}

// Never called in these tests: the close needs only the means to be there.
final _send = OpeningSend(
  mirror: (_) async => throw const ReadingFailure(-9),
  next: (_) async => throw const ReadingFailure(-9),
);
final _reader = Reader((_) async => throw const ReadingFailure(-9), () async => null);

void main() {
  late Harness h;
  late Night n;
  late Reflections server;
  late List<(String, String)> captured;
  final three = [Reading(0, '[STAND-IN · 1]'), Reading(1, '[STAND-IN · 2]'), Reading(2, '[STAND-IN · 3]')];
  final band = Band(press: '[STAND-IN · press]', series: Series(1, '[STAND-IN · series question]'));

  // A window tall enough to hold the whole night, or a phone's.
  Future<void> open(
    WidgetTester tester, {
    bool read = true,
    Band? withBand,
    Close? close,
    Before? before,
    FailingFiles? files,
    bool reflect = true,
    bool means = true,
    bool phone = false,
    int hour = 12,
  }) async {
    tester.view.physicalSize = Size(1170, phone ? 2532 : 12000);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
    h = await Harness.make(files: files);
    n = await keep(h, 'two-dreams-en', stockholm(2026, 6, 2, 23));
    if (before != null) n = n.withBefore(before);
    if (read) n = n.withReadings(three, band: withBand).withClose(close);
    await h.store.save(n);
    server = Reflections();
    captured = [];
    await h.pump(
      tester,
      Opener(
        () async => NightPage(
          journal: h.journal,
          id: n.id,
          read: isRead,
          reader: means ? _reader : null,
          send: means ? _send : null,
          reflect: reflect ? server.call : null,
          capture: (night, text) async {
            captured.add((night, text));
            return 1;
          },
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

  Future<void> tap(WidgetTester tester, Key key) async {
    await tester.tap(find.byKey(key));
    await tester.pumpAndSettle();
  }

  String lineIn(WidgetTester tester, Key key) =>
      tester.widget<AppLine>(find.descendant(of: find.byKey(key), matching: find.byType(AppLine))).text;

  double top(WidgetTester tester, Finder f) => tester.getRect(f).top;

  String hint(WidgetTester tester) =>
      tester.widget<TextField>(find.byKey(CloseView.fieldKey)).decoration!.hintText!;

  Future<Close?> kept() async => (await h.journal.night(n.id))!.close;

  group('the band', () {
    testWidgets('the press under the readings: plain, centred, unlabelled', (tester) async {
      await open(tester, withBand: Band(press: '[STAND-IN · press]'));
      expect(lineIn(tester, CloseView.pressKey), '[STAND-IN · press]');
      final line = tester.widget<AppLine>(find.descendant(of: find.byKey(CloseView.pressKey), matching: find.byType(AppLine)));
      expect(line.textAlign, TextAlign.center);
      expect(top(tester, find.byKey(CloseView.pressKey)), greaterThan(tester.getRect(find.byKey(NightPage.readingKey(2))).bottom));
      // Unlabelled: no label beyond "Dreams" and "The Readings".
      expect(find.byType(SectionLabel), findsNWidgets(2));
      expect(find.ancestor(of: find.text('[STAND-IN · press]'), matching: find.byType(ReadingBubble)), findsNothing);
    });

    testWidgets('no press and no series: neither shows', (tester) async {
      await open(tester, withBand: Band());
      expect(find.byKey(CloseView.pressKey), findsNothing);
      expect(find.byKey(CloseView.seriesKey), findsNothing);
      expect(find.byKey(CloseView.seriesLabelKey), findsNothing);
      expect(lineIn(tester, CloseView.askedKey(AskKind.response)), Lines.MP_21.text(Lang.en));
    });

    testWidgets('a night read before the close: invitation 1, no band', (tester) async {
      await open(tester);
      expect(find.byKey(CloseView.pressKey), findsNothing);
      expect(find.byKey(CloseView.seriesKey), findsNothing);
      expect(lineIn(tester, CloseView.askedKey(AskKind.response)), Lines.MP_21.text(Lang.en));
    });

    testWidgets('the series question: AI·11 above, its bubble under W13', (tester) async {
      await open(tester, withBand: band);
      final label = Lines.AI_11(tradition: lensLabel(Lines.W13, 1, Lang.en)).text(Lang.en);
      expect(find.descendant(of: find.byKey(CloseView.seriesLabelKey), matching: find.text(label)), findsOneWidget);
      expect(find.ancestor(of: find.byKey(CloseView.seriesLabelKey), matching: find.byType(SectionLabel)), findsNothing);
      expect(tester.widget(find.byKey(CloseView.seriesLabelKey)), isA<SectionLabel>());
      final bubble = tester.widget<ReadingBubble>(find.byKey(CloseView.seriesKey));
      expect(bubble.label, lensLabel(Lines.W13, 1, Lang.en));
      expect(bubble.text, '[STAND-IN · series question]');
      expect(bubble.mark, isNull);
      final order = [
        top(tester, find.byKey(CloseView.pressKey)),
        top(tester, find.byKey(CloseView.seriesLabelKey)),
        top(tester, find.byKey(CloseView.seriesKey)),
        top(tester, find.byKey(CloseView.askedKey(AskKind.response))),
      ];
      for (var i = 1; i < order.length; i++) {
        expect(order[i], greaterThan(order[i - 1]), reason: 'at $i');
      }
    });
  });

  group('the invitations', () {
    testWidgets('one send each: its answer kept, captured, then the next', (tester) async {
      await open(tester, withBand: band);
      expect(hint(tester), Lines.MP_19.parts(Lang.en)[0]);
      await say(tester, '[a]');
      expect(find.descendant(of: find.byKey(CloseView.answerKey(AskKind.response)), matching: find.text('[a]')),
          findsOneWidget);
      expect(lineIn(tester, CloseView.askedKey(AskKind.night)), Lines.MP_22.text(Lang.en));
      expect(tester.widget<TextField>(find.byKey(CloseView.fieldKey)).controller!.text, isEmpty);
      expect((await kept())!.asked.first.answer, '[a]');
      expect(captured, [(n.id, '[a]')]);
    });

    testWidgets('Next passes with no answer; W17 under MP·53', (tester) async {
      await open(tester, withBand: band);
      expect(find.text(Lines.MP_23.text(Lang.en)), findsOneWidget);
      await tap(tester, CloseView.nextKey);
      await tap(tester, CloseView.nextKey);
      expect(find.byKey(CloseView.answerKey(AskKind.response)), findsNothing);
      expect(find.byKey(CloseView.answerKey(AskKind.night)), findsNothing);
      expect(find.descendant(of: find.byKey(CloseView.headingKey), matching: find.text(Lines.MP_53.text(Lang.en))),
          findsOneWidget);
      expect(lineIn(tester, CloseView.askedKey(AskKind.waking)), Lines.W17.text(Lang.en));
      expect(top(tester, find.byKey(CloseView.headingKey)),
          lessThan(top(tester, find.byKey(CloseView.askedKey(AskKind.waking)))));
      expect(top(tester, find.byKey(CloseView.askedKey(AskKind.night))),
          lessThan(top(tester, find.byKey(CloseView.headingKey))));
      expect((await kept())!.asked.map((a) => a.answer), [null, null, null]);
      expect(captured, isEmpty);
    });

    testWidgets('the field, then Next, below the invitation waiting', (tester) async {
      await open(tester);
      final line = tester.getRect(find.byKey(CloseView.askedKey(AskKind.response)));
      final field = tester.getRect(find.byKey(CloseView.fieldKey));
      expect(field.top, greaterThan(line.bottom));
      expect(top(tester, find.byKey(CloseView.nextKey)), greaterThan(field.bottom));
    });

    testWidgets('a blank send keeps nothing and moves nowhere', (tester) async {
      await open(tester);
      await say(tester, '   ');
      expect(find.byKey(CloseView.askedKey(AskKind.night)), findsNothing);
      expect(await kept(), isNull);
    });

    testWidgets('without the means to reflect: no close at all', (tester) async {
      for (final (reflect, means) in [(false, true), (true, false)]) {
        await open(tester, withBand: band, reflect: reflect, means: means);
        expect(find.byType(CloseView), findsNothing);
        expect(find.byKey(CloseView.fieldKey), findsNothing);
        expect(find.text('[STAND-IN · press]'), findsNothing);
        await tester.pumpWidget(const SizedBox());
      }
    });
  });
}
