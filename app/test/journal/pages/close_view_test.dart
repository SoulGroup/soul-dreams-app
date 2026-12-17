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
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/design/palette.dart';
import 'package:souldreams/design/stand_ins.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/night_look.dart';
import 'package:souldreams/journal/pages/close_view.dart';
import 'package:souldreams/journal/pages/night_page.dart';
import 'package:souldreams/journal/pages/parts.dart';
import 'package:souldreams/journal/pages/typing_page.dart';
import 'package:souldreams/readings/close.dart';
import 'package:souldreams/readings/questions.dart';
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/recording/recording.dart';
import 'package:souldreams/words/lines.g.dart';

import '../../design/field_look_expect.dart';
import '../../recording/fakes.dart';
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
  bool leftOut = false;
  List<Quote> quotes = const [];

  Future<ReflectAnswer> call(Map<String, Object?> body) async {
    bodies.add(jsonDecode(jsonEncode(body)) as Map<String, Object?>);
    if (gate case final g?) await g.future;
    if (fail case final f?) throw f;
    if (leftOut) return (text: null, quotes: const <Quote>[], usage: null, leftOut: true);
    return (text: empty ? null : '[r${bodies.length}]', quotes: empty ? const <Quote>[] : quotes, usage: null, leftOut: false);
  }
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

// Never called in these tests: the close needs only the means to be there.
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
    Recording? recording,
    QuestionSource? questions,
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
          send: means
              ? OpeningSend(
                  mirror: (_) async => throw const ReadingFailure(-9),
                  next: (_) async => throw const ReadingFailure(-9),
                  questions: questions,
                )
              : null,
          reflect: reflect ? server.call : null,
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
        final before = Before([Write('[b]', stockholm(2026, 6, 10, 9))]);
        await open(tester, withBand: band, before: before, reflect: reflect, means: means);
        expect(find.byType(CloseView), findsNothing);
        expect(find.text('[b]'), findsNothing);
        expect(find.byKey(CloseView.fieldKey), findsNothing);
        expect(find.text('[STAND-IN · press]'), findsNothing);
        await tester.pumpWidget(const SizedBox());
      }
    });
  });

  // The journal's clock at open (Harness.make), and a moment [m] minutes
  // before it.
  final now = stockholm(2026, 6, 10, 12);
  DateTime ago(int m) => now.subtract(Duration(minutes: m));

  // A close past the waking invitation: the first two answered as given.
  Close met({
    String? first = '[a]',
    List<Write> writes = const [],
    List<Reflection> reflections = const [],
    DateTime? last,
  }) =>
      Close(
        asked: [Asked(AskKind.response, answer: first), Asked(AskKind.night), Asked(AskKind.waking, answer: '[w]')],
        met: true,
        writes: writes,
        reflections: reflections,
        last: last ?? ago(1),
      );

  String w21(int part) => Lines.W21.parts(Lang.en)[part];

  // The close with its three questions asked (head's messages 65 and 66).
  Close questioned({List<Write> writes = const [], List<Reflection> reflections = const [], List<Reflection> responses = const []}) =>
      Close(
        asked: [Asked(AskKind.response, answer: '[a]'), Asked(AskKind.night), Asked(AskKind.waking, answer: '[w]')],
        met: true,
        writes: writes,
        reflections: reflections,
        questions: ['[c1]', '[c2]', '[c3]'],
        responses: responses,
        last: ago(1),
      );

  group('the three reflective questions', () {
    testWidgets('after the reflection: numbered, field open, Add to Journal', (tester) async {
      await open(tester, close: questioned(reflections: [Reflection('[r1]', ago(2))]));
      for (var i = 0; i < 3; i++) {
        expect(find.byKey(NumberedQuestions.questionKey(i)), findsOneWidget);
        expect(find.text('${i + 1}.'), findsOneWidget);
        expect(find.text('[c${i + 1}]'), findsOneWidget);
      }
      final order = [
        find.byKey(CloseView.reflectionKey(0)),
        find.byKey(CloseView.questionsKey),
        find.byKey(CloseView.stateKey),
        find.byKey(CloseView.fieldKey),
        find.byKey(CloseView.addKey),
      ];
      for (var i = 1; i < order.length; i++) {
        expect(top(tester, order[i]), greaterThan(top(tester, order[i - 1])), reason: 'at $i');
      }
      expect(lineIn(tester, CloseView.stateKey), w21(0));
      expect(find.byKey(CloseView.nextKey), findsNothing);
    });

    testWidgets('no reflection shown: the questions follow the invitations', (tester) async {
      await open(tester, close: questioned());
      expect(find.byKey(CloseView.reflectionKey(0)), findsNothing);
      expect(top(tester, find.byKey(CloseView.questionsKey)), greaterThan(top(tester, find.byKey(CloseView.askedKey(AskKind.waking)))));
      expect(top(tester, find.byKey(CloseView.fieldKey)), greaterThan(top(tester, find.byKey(CloseView.questionsKey))));
    });

    testWidgets('an answer gets its response, spends none, nothing marks', (tester) async {
      await open(tester, close: questioned(reflections: [Reflection('[r1]', ago(2))]));
      for (var i = 1; i <= 4; i++) {
        await say(tester, '[w$i]');
        expect(find.descendant(of: find.byKey(CloseView.writeKey(i - 1)), matching: find.text('[w$i]')), findsOneWidget);
        // The response comes after its answer, under the questions; the reflection keeps its place above them.
        expect(find.byKey(CloseView.reflectionKey(i)), findsOneWidget);
        expect(top(tester, find.byKey(CloseView.reflectionKey(i))), greaterThan(top(tester, find.byKey(CloseView.writeKey(i - 1)))));
        expect(lineIn(tester, CloseView.stateKey), w21(0), reason: 'reflections remain');
      }
      final c = (await kept())!;
      expect((c.reflections.length, c.writes.length, c.responses.length), (1, 4, 3 + 1));
      expect(find.text(Lines.W22.text(Lang.en)), findsNothing);
      expect(find.byKey(CloseView.fieldKey), findsOneWidget);
      // Left alone, the questions carry no mark, no count and no prompt: three numbered texts and nothing else.
      expect(find.byKey(CloseView.nextKey), findsNothing);
      expect(server.bodies.skip(0).every((b) => (b['questions']! as List).length == 3), isTrue);
    });

    testWidgets('the first reflection, then the questions, both from the invitations passed', (tester) async {
      var asked = 0;
      await open(tester, questions: (night, returning) async {
        asked++;
        return ['[c1]', '[c2]', '[c3]'];
      });
      await say(tester, '[a]');
      await tap(tester, CloseView.nextKey);
      await tap(tester, CloseView.nextKey);
      expect(asked, 1);
      expect(find.descendant(of: find.byKey(CloseView.reflectionKey(0)), matching: find.text('[r1]')), findsOneWidget);
      expect(top(tester, find.byKey(CloseView.questionsKey)), greaterThan(top(tester, find.byKey(CloseView.reflectionKey(0)))));
      expect((await kept())!.questions, ['[c1]', '[c2]', '[c3]']);
    });

    testWidgets('with none composed nothing shows', (tester) async {
      await open(tester, questions: (night, returning) async => null);
      await say(tester, '[a]');
      await tap(tester, CloseView.nextKey);
      await tap(tester, CloseView.nextKey);
      expect(find.byKey(CloseView.questionsKey), findsNothing);
      expect(find.descendant(of: find.byKey(CloseView.reflectionKey(0)), matching: find.text('[r1]')), findsOneWidget);
      expect(find.byKey(CloseView.fieldKey), findsOneWidget);
    });
  });

  group('the space and the reflections', () {
    testWidgets('Add to Journal from the waking invitation on, once', (tester) async {
      await open(tester);
      expect(find.byKey(CloseView.addKey), findsNothing);
      await tap(tester, CloseView.nextKey);
      expect(find.byKey(CloseView.addKey), findsNothing);
      await tap(tester, CloseView.nextKey);
      expect(find.descendant(of: find.byKey(CloseView.addKey), matching: find.text(Lines.W24.text(Lang.en))),
          findsOneWidget);
      expect(find.byKey(CloseView.stateKey), findsNothing);
      await tap(tester, CloseView.addKey);
      expect((await kept())!.added, isNotNull);
      expect(find.byKey(CloseView.addKey), findsNothing);
      expect(lineIn(tester, CloseView.stateKey), w21(2));
      expect(find.byType(NightPage), findsOneWidget);
      expect(find.byKey(CloseView.fieldKey), findsOneWidget);
    });

    testWidgets('past waking with a response: AI·5, then the first', (tester) async {
      await open(tester);
      await say(tester, '[a]');
      await tap(tester, CloseView.nextKey);
      server.gate = Completer<void>();
      await say(tester, '[w]');
      expect(lineIn(tester, CloseView.waitKey), Lines.AI_5.text(Lang.en));
      expect(tester.widget<Semantics>(find.byKey(CloseView.waitKey)).properties.liveRegion, isTrue);
      // Kept, so the field is empty while the reflection is composed.
      expect(tester.widget<TextField>(find.byKey(CloseView.fieldKey)).controller!.text, isEmpty);
      expect(find.byKey(CloseView.reflectionKey(0)), findsNothing);
      server.gate!.complete();
      await tester.pumpAndSettle();
      expect(find.byKey(CloseView.waitKey), findsNothing);
      expect(find.descendant(of: find.byKey(CloseView.reflectionKey(0)), matching: find.text('[r1]')), findsOneWidget);
      expect(top(tester, find.byKey(CloseView.reflectionKey(0))),
          greaterThan(tester.getRect(find.byKey(CloseView.answerKey(AskKind.waking))).bottom));
      expect(server.bodies, hasLength(1));
    });

    // D173: words typed but not sent are not carried past Next.
    testWidgets('after each Next the field is empty, nothing kept', (tester) async {
      await open(tester);
      String field() => tester.widget<TextField>(find.byKey(CloseView.fieldKey)).controller!.text;
      for (var i = 0; i < 3; i++) {
        expect(field(), isEmpty, reason: '$i');
        await tester.enterText(find.byKey(CloseView.fieldKey), '[unsent $i]');
        await tap(tester, CloseView.nextKey);
        expect(field(), isEmpty, reason: '$i');
      }
      expect(find.byKey(CloseView.nextKey), findsNothing);
      expect([for (final a in (await kept())!.asked) a.answer], everyElement(isNull));
    });

    // D173 review: Next at the waking invitation drops the words unsent
    // then, never a write typed while its reflection is composed.
    testWidgets('a write typed while Next reflects is kept in the field', (tester) async {
      await open(tester);
      String field() => tester.widget<TextField>(find.byKey(CloseView.fieldKey)).controller!.text;
      await say(tester, '[a]');
      await tap(tester, CloseView.nextKey);
      server.gate = Completer<void>();
      await tester.enterText(find.byKey(CloseView.fieldKey), '[unsent]');
      await tap(tester, CloseView.nextKey);
      expect(find.byKey(CloseView.nextKey), findsNothing);
      expect(field(), isEmpty);
      await tester.enterText(find.byKey(CloseView.fieldKey), '[new]');
      await tester.pump();
      server.gate!.complete();
      await tester.pumpAndSettle();
      expect(find.descendant(of: find.byKey(CloseView.reflectionKey(0)), matching: find.text('[r1]')), findsOneWidget);
      expect(field(), '[new]');
      expect((await kept())!.asked.last.answer, isNull);
    });

    testWidgets('met with no response: no reflection, the space at once', (tester) async {
      await open(tester);
      for (var i = 0; i < 3; i++) {
        await tap(tester, CloseView.nextKey);
      }
      expect(server.bodies, isEmpty);
      expect(find.byKey(CloseView.reflectionKey(0)), findsNothing);
      expect(find.byKey(CloseView.nextKey), findsNothing);
      expect(hint(tester), Lines.MP_19.parts(Lang.en)[1]);
      expect(lineIn(tester, CloseView.stateKey), w21(0));
      expect(find.byKey(CloseView.addKey), findsOneWidget);
    });

    testWidgets('W20 shows only while the dreamer writes in the space', (tester) async {
      await open(tester);
      await tester.enterText(find.byKey(CloseView.fieldKey), '[a]');
      await tester.pump();
      expect(find.byKey(CloseView.promiseKey), findsNothing);
      await tester.enterText(find.byKey(CloseView.fieldKey), '');
      for (var i = 0; i < 3; i++) {
        await tap(tester, CloseView.nextKey);
      }
      expect(find.byKey(CloseView.promiseKey), findsNothing);
      await tester.enterText(find.byKey(CloseView.fieldKey), '[b]');
      await tester.pump();
      expect(lineIn(tester, CloseView.promiseKey), Lines.W20.text(Lang.en));
      final state = tester.getRect(find.byKey(CloseView.stateKey));
      expect(top(tester, find.byKey(CloseView.promiseKey)), greaterThan(state.top));
      expect(top(tester, find.byKey(CloseView.fieldKey)), greaterThan(state.bottom));
      await tester.enterText(find.byKey(CloseView.fieldKey), ' ');
      await tester.pump();
      expect(find.byKey(CloseView.promiseKey), findsNothing);
    });

    testWidgets('after the third: no closing line, still writable', (tester) async {
      await open(tester);
      await say(tester, '[a]');
      await tap(tester, CloseView.nextKey);
      await tap(tester, CloseView.nextKey);
      await say(tester, '[b]');
      await say(tester, '[c]');
      // W23 and W21's second state are retired (head's message 65a): nothing follows the third.
      expect(find.byKey(CloseView.stateKey), findsNothing);
      for (var i = 0; i < 3; i++) {
        expect(find.descendant(of: find.byKey(CloseView.reflectionKey(i)), matching: find.text('[r${i + 1}]')),
            findsOneWidget);
      }
      await say(tester, '[d]');
      expect((await kept())!.writes.map((w) => w.text), ['[b]', '[c]', '[d]']);
      expect(find.descendant(of: find.byKey(CloseView.writeKey(2)), matching: find.text('[d]')), findsOneWidget);
      expect(server.bodies, hasLength(3));
      expect(find.byKey(CloseView.reflectionKey(3)), findsNothing);
    });

    // Head's message 63: nothing to respond to shows nothing (no stand-in, no W22) and is not one of the three.
    testWidgets('nothing to respond to shows nothing, spends none', (tester) async {
      await open(tester);
      server.empty = true;
      await say(tester, '[a]');
      await tap(tester, CloseView.nextKey);
      await tap(tester, CloseView.nextKey);
      expect(server.bodies, hasLength(1));
      expect(find.byKey(CloseView.reflectionKey(0)), findsNothing);
      expect(find.text(Lines.W22.text(Lang.en)), findsNothing);
      server.empty = false;
      for (final t in ['[b]', '[c]', '[d]']) {
        await say(tester, t);
      }
      expect(server.bodies, hasLength(4), reason: 'three more answered after the empty one');
      expect(find.byKey(CloseView.reflectionKey(2)), findsOneWidget);
      expect(find.byKey(CloseView.reflectionKey(3)), findsNothing);
    });

    // D197: a reflection left out shows nothing in its place, never W22.
    testWidgets('a reflection left out shows nothing, not W22', (tester) async {
      await open(tester);
      server.leftOut = true;
      await say(tester, '[a]');
      await tap(tester, CloseView.nextKey);
      await tap(tester, CloseView.nextKey);
      expect(server.bodies, hasLength(1));
      expect(find.byKey(CloseView.reflectionKey(0)), findsNothing);
      expect(find.text(Lines.W22.text(Lang.en)), findsNothing);
    });

    testWidgets('Add to Journal in the space: W21 entered, the field stays', (tester) async {
      await open(tester, close: met());
      expect(lineIn(tester, CloseView.stateKey), w21(0));
      await tap(tester, CloseView.addKey);
      expect(lineIn(tester, CloseView.stateKey), w21(2));
      expect(find.byKey(CloseView.addKey), findsNothing);
      await say(tester, '[b]');
      expect((await kept())!.writes.single.text, '[b]');
      expect(server.bodies, isEmpty);
      expect(lineIn(tester, CloseView.stateKey), w21(2));
    });

    testWidgets('24 hours after the last action: a write asks nothing', (tester) async {
      await open(tester, close: met(last: ago(25 * 60)));
      expect(find.byKey(CloseView.stateKey), findsNothing);
      await say(tester, '[b]');
      expect((await kept())!.writes.single.text, '[b]');
      expect(server.bodies, isEmpty);
    });

    testWidgets('the look back: as it flowed, in time order', (tester) async {
      await open(
        tester,
        close: met(
          writes: [Write('[b]', ago(40)), Write('[c]', ago(20))],
          reflections: [Reflection('[r1]', ago(50)), Reflection('[r2]', ago(40)), Reflection(null, ago(10))],
        ),
      );
      final order = [
        find.byKey(CloseView.answerKey(AskKind.response)),
        find.byKey(CloseView.askedKey(AskKind.night)),
        find.byKey(CloseView.headingKey),
        find.byKey(CloseView.answerKey(AskKind.waking)),
        find.byKey(CloseView.reflectionKey(0)),
        find.byKey(CloseView.writeKey(0)),
        find.byKey(CloseView.reflectionKey(1)),
        find.byKey(CloseView.writeKey(1)),
        find.byKey(CloseView.fieldKey),
      ];
      for (var i = 1; i < order.length; i++) {
        expect(top(tester, order[i]), greaterThan(top(tester, order[i - 1])), reason: 'at $i');
      }
      // The dreamer's words in their bubble; the app's in its look.
      expect(find.descendant(of: find.byKey(CloseView.writeKey(1)), matching: find.byType(DreamBubble)), findsOneWidget);
      // A stored reflection with no text shows nothing, never W22 (D201, question 29).
      expect(find.byKey(CloseView.reflectionKey(2)), findsNothing);
      expect(find.text(Lines.W22.text(Lang.en)), findsNothing);
      expect(find.byKey(CloseView.nextKey), findsNothing);
    });

    testWidgets("a reflection sets the dreamer's quoted words in italics", (tester) async {
      await open(
        tester,
        close: met(writes: [
          Write('[b]', ago(40)),
        ], reflections: [
          Reflection('[x] [b] [y] [a]', ago(30), quotes: [
            Quote(SourceList.writes, 1, 0, 3),
            Quote(SourceList.dreams, 0, 0, 99999),
            Quote(SourceList.dreams, 9, 0, 1),
            Quote(SourceList.readings, 0, 0, 3),
          ]),
        ]),
      );
      final text = tester.widget<Text>(find.descendant(of: find.byKey(CloseView.reflectionKey(0)), matching: find.byType(Text)));
      final spans = (text.textSpan! as TextSpan).children!.cast<TextSpan>();
      expect([for (final s in spans) s.text].join(), '[x] [b] [y] [a]');
      expect([for (final s in spans) if (s.style?.fontStyle == FontStyle.italic) s.text], ['[b]']);
      expect(tester.takeException(), isNull);
    });

    testWidgets('a read night opens at the foot of its close', (tester) async {
      // A phone with a home indicator: 34 at its foot.
      tester.view.padding = const FakeViewPadding(bottom: 102);
      await open(tester, close: met(reflections: [Reflection('[r1]', ago(30))]), phone: true);
      final list = tester.state<ScrollableState>(find.byType(Scrollable).first).position;
      expect(list.pixels, greaterThan(0));
      expect(list.pixels, list.maxScrollExtent);
      expect(find.byKey(CloseView.fieldKey).hitTestable(), findsOneWidget);
      // No foot on a read night: the last control keeps clear of the edge.
      final height = tester.getSize(find.byType(NightPage)).height;
      expect(tester.getRect(find.byKey(CloseView.addKey)).bottom, lessThanOrEqualTo(height - 34 - StandIns.gap + 0.5));
    });

    testWidgets('the Reflection jump brings the first reflection into view', (tester) async {
      await open(tester, close: met(reflections: [Reflection('[r1]', ago(30))]), phone: true);
      // The jump buttons head the part that scrolls.
      tester.state<ScrollableState>(find.byType(Scrollable).first).position.jumpTo(0);
      await tester.pumpAndSettle();
      expect(find.byKey(CloseView.reflectionKey(0)).hitTestable(), findsNothing);
      await tap(tester, NightPage.jumpKey(Jump.reflection));
      expect(find.byKey(CloseView.reflectionKey(0)).hitTestable(), findsOneWidget);
    });
  });

  // D173: every field of the close is the one white field, light and dark:
  // an invitation's, the space's and an unread night's.
  group('the shared field style', () {
    for (final (hour, p) in [(12, Palette.light), (23, Palette.dark)]) {
      testWidgets("an invitation's field has the shared style at $hour", (tester) async {
        await open(tester, hour: hour);
        expectSharedField(tester, find.byKey(CloseView.fieldKey), p);
      });

      testWidgets("the space's field has the shared style at $hour", (tester) async {
        await open(tester, hour: hour);
        for (var i = 0; i < 3; i++) {
          await tap(tester, CloseView.nextKey);
        }
        expect(find.byKey(CloseView.nextKey), findsNothing);
        expectSharedField(tester, find.byKey(CloseView.fieldKey), p);
      });

      testWidgets("an unread night's field has the shared style at $hour", (tester) async {
        await open(tester, read: false, hour: hour);
        expectSharedField(tester, find.byKey(CloseView.fieldKey), p);
      });
    }
  });

  group("an unread night's space", () {
    testWidgets('below the dreams: the field alone; Start stays', (tester) async {
      await open(tester, read: false);
      expect(top(tester, find.byKey(CloseView.fieldKey)), greaterThan(tester.getRect(find.text(n.dreams.last)).bottom));
      expect(hint(tester), Lines.MP_19.parts(Lang.en)[1]);
      await tester.enterText(find.byKey(CloseView.fieldKey), '[b]');
      await tester.pump();
      for (final none in [CloseView.nextKey, CloseView.addKey, CloseView.stateKey, CloseView.promiseKey]) {
        expect(find.byKey(none), findsNothing);
      }
      expect(find.byKey(NightPage.startKey), findsOneWidget);
      expect(find.byKey(NightPage.addKey), findsOneWidget);
    });

    testWidgets('a write: kept as before, AI·8, then its reflection', (tester) async {
      await open(tester, read: false);
      server.gate = Completer<void>();
      await say(tester, '[b]');
      expect(find.descendant(of: find.byKey(CloseView.writeKey(0, before: true)), matching: find.text('[b]')),
          findsOneWidget);
      expect(lineIn(tester, CloseView.waitKey), Lines.AI_8.text(Lang.en));
      expect(tester.widget<Semantics>(find.byKey(CloseView.waitKey)).properties.liveRegion, isTrue);
      server.gate!.complete();
      await tester.pumpAndSettle();
      expect(find.byKey(CloseView.waitKey), findsNothing);
      expect(find.descendant(of: find.byKey(CloseView.reflectionKey(0, before: true)), matching: find.text('[r1]')),
          findsOneWidget);
      expect((await h.journal.night(n.id))!.before!.writes.single.text, '[b]');
      expect(server.bodies.single['read'], isFalse);
      expect(captured, [(n.id, '[b]')]);
    });

    testWidgets('after the third: W23 and W21, their unread parts', (tester) async {
      await open(tester, read: false);
      await say(tester, '[b]');
      await say(tester, '[c]');
      expect(find.byKey(CloseView.stateKey), findsNothing);
      await say(tester, '[d]');
      // W23's lines and W21's unread-night form are retired (head's message 65a): nothing follows the third.
      expect(find.byKey(CloseView.stateKey), findsNothing);
      await say(tester, '[e]');
      expect((await h.journal.night(n.id))!.before!.writes, hasLength(4));
      expect(server.bodies, hasLength(3));
      expect(find.byKey(NightPage.startKey), findsOneWidget);
    });

    testWidgets('once read, what was written before stays under the dreams', (tester) async {
      await open(
        tester,
        before: Before([Write('[b]', ago(90))], reflections: [Reflection('[r0]', ago(80))]),
      );
      final shown = [
        tester.getRect(find.text(n.dreams.last)).bottom,
        top(tester, find.byKey(CloseView.writeKey(0, before: true))),
        top(tester, find.byKey(CloseView.reflectionKey(0, before: true))),
        top(tester, find.text(Lines.MP_20.text(Lang.en))),
        top(tester, find.byKey(CloseView.askedKey(AskKind.response))),
      ];
      for (var i = 1; i < shown.length; i++) {
        expect(shown[i], greaterThan(shown[i - 1]), reason: 'at $i');
      }
      expect(find.byKey(CloseView.reflectionKey(0)), findsNothing);
    });
  });

  group('failures', () {
    TextField field(WidgetTester tester) => tester.widget<TextField>(find.byKey(CloseView.fieldKey));

    testWidgets('a failed save keeps the words in the field', (tester) async {
      final files = FailingFiles();
      await open(tester, files: files);
      files.failWrites = true;
      await say(tester, '[a]');
      expect(field(tester).controller!.text, '[a]');
      expect(find.byKey(CloseView.answerKey(AskKind.response)), findsNothing);
      expect(find.byKey(CloseView.askedKey(AskKind.night)), findsNothing);
      expect(find.byKey(CloseView.waitKey), findsNothing);
      expect(captured, isEmpty);
      files.failWrites = false;
      // The same words, sent again as they stand.
      await tester.showKeyboard(find.byKey(CloseView.fieldKey));
      await tester.testTextInput.receiveAction(TextInputAction.send);
      await tester.pumpAndSettle();
      expect(field(tester).controller!.text, isEmpty);
      expect((await kept())!.asked.first.answer, '[a]');
    });

    testWidgets('a failed Next keeps the words in the field', (tester) async {
      final files = FailingFiles();
      await open(tester, files: files);
      files.failWrites = true;
      await tester.enterText(find.byKey(CloseView.fieldKey), '[unsent]');
      await tap(tester, CloseView.nextKey);
      expect(field(tester).controller!.text, '[unsent]');
      expect(find.byKey(CloseView.askedKey(AskKind.night)), findsNothing);
    });

    testWidgets('a failed write in the space: the words stay, nothing asked', (tester) async {
      for (final read in [true, false]) {
        final files = FailingFiles();
        await open(tester, files: files, read: read, close: read ? met() : null);
        files.failWrites = true;
        await say(tester, '[b]');
        expect(field(tester).controller!.text, '[b]', reason: 'read $read');
        expect(find.byKey(CloseView.writeKey(0, before: !read)), findsNothing, reason: 'read $read');
        expect(server.bodies, isEmpty, reason: 'read $read');
        await tester.pumpWidget(const SizedBox());
      }
    });

    testWidgets('a failed reflection shows nothing; the write is kept', (tester) async {
      for (final read in [true, false]) {
        await open(tester, read: read, close: read ? met() : null);
        server.fail = const ReadingFailure(502);
        await say(tester, '[b]');
        expect(find.byKey(CloseView.writeKey(0, before: !read)), findsOneWidget, reason: 'read $read');
        expect(find.byKey(CloseView.reflectionKey(0, before: !read)), findsNothing, reason: 'read $read');
        expect(find.byKey(CloseView.waitKey), findsNothing, reason: 'read $read');
        expect(find.text(Lines.W22.text(Lang.en)), findsNothing, reason: 'read $read');
        expect(field(tester).controller!.text, isEmpty, reason: 'read $read');
        server.fail = null;
        await say(tester, '[c]');
        expect(find.descendant(of: find.byKey(CloseView.reflectionKey(0, before: !read)), matching: find.text('[r2]')),
            findsOneWidget, reason: 'read $read');
        await tester.pumpWidget(const SizedBox());
      }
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
            child: CloseView(journal: h.journal, id: n.id, reflect: Reflections().call, scroll: scroll),
          ),
        ),
      );
      expect(tester.takeException(), isNull);
      expect(find.byKey(CloseView.fieldKey), findsNothing);
      expect(find.byKey(CloseView.askedKey(AskKind.response)), findsNothing);
      expect(lines, ['closeStartFailed']);
    });
  });

  group('a double send', () {
    TextField field(WidgetTester tester) => tester.widget<TextField>(find.byKey(CloseView.fieldKey));

    // The keyboard's send key, pressed twice before the first is kept.
    Future<void> twice(WidgetTester tester, String words) async {
      await tester.enterText(find.byKey(CloseView.fieldKey), words);
      final send = field(tester).onSubmitted!;
      send(words);
      send(words);
      await tester.pumpAndSettle();
    }

    testWidgets('an invitation answered once; the field empties', (tester) async {
      await open(tester);
      await twice(tester, '[a]');
      expect(field(tester).controller!.text, isEmpty);
      await tap(tester, CloseView.nextKey);
      await twice(tester, '[w]');
      expect(field(tester).controller!.text, isEmpty);
      final close = (await kept())!;
      expect(close.asked.map((a) => a.answer), ['[a]', null, '[w]']);
      expect(close.writes, isEmpty);
      expect(captured, [(n.id, '[a]'), (n.id, '[w]')]);
      expect(server.bodies, hasLength(1));
    });

    testWidgets('a write kept once, one reflection; the field empties', (tester) async {
      for (final read in [true, false]) {
        await open(tester, read: read, close: read ? met() : null);
        await twice(tester, '[b]');
        expect(field(tester).controller!.text, isEmpty, reason: 'read $read');
        final night = (await h.journal.night(n.id))!;
        final writes = read ? night.close!.writes : night.before!.writes;
        expect(writes.map((w) => w.text), ['[b]'], reason: 'read $read');
        expect(server.bodies, hasLength(1), reason: 'read $read');
        expect(captured, [(n.id, '[b]')], reason: 'read $read');
        await tester.pumpWidget(const SizedBox());
      }
    });
  });

  group('the page, the text size, the theme, VoiceOver', () {
    testWidgets('no Add dreams on a read night; a dream still edits', (tester) async {
      for (final reflect in [true, false]) {
        await open(tester, reflect: reflect);
        expect(find.byKey(NightPage.addKey), findsNothing, reason: 'reflect $reflect');
        expect(find.byKey(NightPage.startKey), findsNothing, reason: 'reflect $reflect');
        await tester.tap(find.text(n.dreams.first));
        await tester.pumpAndSettle();
        expect(find.byType(TypingPage), findsOneWidget, reason: 'reflect $reflect');
        await tester.pumpWidget(const SizedBox());
      }
    });

    testWidgets('at the largest text the close does not overflow', (tester) async {
      tester.platformDispatcher.textScaleFactorTestValue = 3.1;
      addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
      final mic = Recording(on: true, microphone: SilentMicrophone(), key: () async => 'k', connect: (_) async => MemoryLink());
      await open(tester, withBand: band, phone: true, recording: mic);
      expect(tester.takeException(), isNull);
      await say(tester, '[a]');
      await tap(tester, CloseView.nextKey);
      expect(find.byKey(CloseView.addKey), findsOneWidget);
      expect(tester.takeException(), isNull);
      await say(tester, '[w]');
      await say(tester, '[b] [b] [b] [b] [b] [b]');
      await say(tester, '[c]');
      await tester.enterText(find.byKey(CloseView.fieldKey), '[d]');
      await tester.pumpAndSettle();
      expect(find.byKey(CloseView.promiseKey), findsOneWidget);
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
      await open(tester, read: false, phone: true, recording: mic);
      await tester.ensureVisible(find.byKey(CloseView.fieldKey, skipOffstage: false));
      await tester.pumpAndSettle();
      for (final w in ['[b]', '[c]', '[d]']) {
        await say(tester, w);
      }
      expect(find.byKey(CloseView.stateKey), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets("the dark theme: the close's words in its palette", (tester) async {
      await open(tester, hour: 23, close: met(reflections: [Reflection('[r1]', ago(30))]));
      final context = tester.element(find.byType(CloseView));
      expect(Theme.of(context).brightness, Brightness.dark);
      final text = Palette.of(context).text;
      for (final key in [CloseView.askedKey(AskKind.waking), CloseView.stateKey]) {
        final line = tester.widget<AppLine>(find.descendant(of: find.byKey(key), matching: find.byType(AppLine)));
        expect(line.style.color, text, reason: '$key');
      }
      final paragraph = tester.widget<Text>(find.descendant(of: find.byKey(CloseView.reflectionKey(0)), matching: find.byType(Text)));
      expect(paragraph.style!.color, text);
      // The field is the one white field (D173): its words in the field's text.
      expect(tester.widget<TextField>(find.byKey(CloseView.fieldKey)).style!.color, Palette.of(context).fieldText);
      expect(tester.widget<Text>(find.descendant(of: find.byKey(CloseView.headingKey), matching: find.byType(Text))).style!.color,
          text);
    });

    testWidgets('VoiceOver: each control named by its words', (tester) async {
      final handle = tester.ensureSemantics();
      await open(tester);
      await tap(tester, CloseView.nextKey);
      await tap(tester, CloseView.nextKey);
      for (final (key, words) in [(CloseView.nextKey, Lines.MP_23.text(Lang.en)), (CloseView.addKey, Lines.W24.text(Lang.en))]) {
        final heard = tester.getSemantics(find.byKey(key));
        expect(heard.label, words);
        expect(heard.flagsCollection.isButton, isTrue);
      }
      expect(tester.getSemantics(find.byKey(CloseView.headingKey)).flagsCollection.isHeader, isTrue);
      expect(find.bySemanticsLabel(Lines.MP_19.parts(Lang.en)[0]), findsOneWidget);
      handle.dispose();
    });

    testWidgets('a spoken write: the words heard go into the field', (tester) async {
      final mic = SilentMicrophone();
      final link = MemoryLink();
      await open(tester,
          close: met(), recording: Recording(on: true, microphone: mic, key: () async => 'k', connect: (_) async => link));
      expect(tester.widget<IconButton>(find.byKey(CloseView.micKey)).tooltip, Lines.MP_11.text(Lang.en));
      await tester.tap(find.byKey(CloseView.micKey));
      await tester.pump();
      await tester.pump();
      expect(mic.running, isTrue);
      expect(tester.widget<IconButton>(find.byKey(CloseView.micKey)).tooltip, Lines.MP_64.text(Lang.en));
      link.reply(reply(done: ['[spoken'], shown: [' words]']));
      await tester.pump();
      expect(tester.widget<TextField>(find.byKey(CloseView.fieldKey)).controller!.text, '[spoken words]');
      await tester.showKeyboard(find.byKey(CloseView.fieldKey));
      await tester.testTextInput.receiveAction(TextInputAction.send);
      await tester.pumpAndSettle();
      expect(mic.running, isFalse);
      expect((await kept())!.writes.single.text, '[spoken words]');
      expect(tester.widget<TextField>(find.byKey(CloseView.fieldKey)).controller!.text, isEmpty);
    });

    // D173: Next ends the recording, and its words go with it.
    testWidgets('Next while speaking: the recording stops, the field stays empty', (tester) async {
      final mic = SilentMicrophone();
      final link = MemoryLink();
      await open(tester, recording: Recording(on: true, microphone: mic, key: () async => 'k', connect: (_) async => link));
      await tester.tap(find.byKey(CloseView.micKey));
      await tester.pump();
      await tester.pump();
      link.reply(reply(done: ['[spoken'], shown: [' words]']));
      await tester.pump();
      await tap(tester, CloseView.nextKey);
      expect(mic.running, isFalse);
      expect(tester.widget<TextField>(find.byKey(CloseView.fieldKey)).controller!.text, isEmpty);
      expect((await kept())!.asked.first.answer, isNull);
    });

    testWidgets('no microphone in a build that does not record', (tester) async {
      await open(tester, close: met());
      expect(find.byKey(CloseView.micKey), findsNothing);
    });
  });
}
