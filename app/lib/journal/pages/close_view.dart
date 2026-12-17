// The close on the night's page (D171; close-spec §1 and §5, tasks 6 and
// 7; main-path.md, The Readings & Close: one continuous page, below the
// readings). SoulDreams Dev only: the night's page shows it only with the
// means to read and to reflect.
//
// A read night: the band, fixed with the readings (the press, the app's
// look, plain, centred, unlabelled, unmarkable; the series question under
// AI·11 in the reading look, W13's label on its bubble); then the three
// invitations as they flowed (MP·21, MP·22, and W17 under the heading
// MP·53), each an app line, the dreamer's answer in their bubble. While one
// waits: the field (MP·19's first part as its placeholder), sent with the
// keyboard's send key and, in a build that records, holding the microphone
// (MP·11, MP·64 while it records), as the interpretation's page does; Next
// (MP·23) under it; Add to Journal (W24) from the waking invitation on,
// until tapped. Once past the waking invitation, the space: what is
// written and reflected, in time order, each write in the dreamer's bubble
// and each reflection one paragraph in the app's look, the dreamer's words
// it quotes in italics (How the AI Appears §2.3; a quoted span is clamped
// to its text, and one that is not found stays upright); a stored reflection
// with no text shows nothing (D201); AI·5, heard, while one is composed; W23 after the third. Above the
// field (MP·19's second part), W21's part for where the app's part stands,
// in the button type, and W20 while the dreamer writes. After the app's
// part ends the space stays writable.
//
// An unread night (close-spec §1(c); task 9): only its space, below the
// dreams; each send a write and a hand-over; AI·8 while a reflection is
// composed; after the third, W23's and W21's parts for a night that can
// still be read. No invitation, no Next, no Add to Journal, no promise
// (Q12); Start Interpretation stays. Once read, what was written stays under
// the dreams, and the close has its own three. Nothing counts or tracks
// progress.
// Every word is a line, or the server's marked stand-in (R1).
import 'dart:async';

import 'package:flutter/material.dart';

import '../../core/app_line.dart';
import '../../core/language.dart';
import '../../design/field_look.dart';
import '../../design/palette.dart';
import '../../design/stand_ins.dart';
import '../../design/tokens.g.dart';
import '../../readings/close.dart';
import '../../readings/questions.dart' show QuestionSource;
import '../../recording/recording.dart';
import '../../words/lines.g.dart';
import '../journal.dart';
import '../night.dart';
import '../night_rules.dart' show isEmptyText;
import 'night_page.dart' show lensLabel, lensNames;
import 'parts.dart';

/// Invitation [kind]'s stand-in, shown while its line is not composed (Q7).
Line standInFor(AskKind kind) => switch (kind) {
      AskKind.response => Lines.MP_21,
      AskKind.night => Lines.MP_22,
      AskKind.waking => Lines.W17,
    };

const _italic = TextStyle(fontStyle: FontStyle.italic);

/// [text] with the dreamer's words it quotes in italics: each site of
/// [quotes] in [dreams] or [writes] (as /reflection numbered them), clamped
/// to its text, set where those words stand in [text]. A site that no longer
/// fits its list, or whose words are not there, changes nothing; a
/// reading's words stay upright (How the AI Appears §2.3).
List<TextSpan> quotedSpans(String text, List<Quote> quotes, {required List<String> dreams, required List<String> writes}) {
  final spans = <(int, int)>[];
  for (final q in quotes) {
    final source = switch (q.list) {
      SourceList.dreams => dreams,
      SourceList.writes => writes,
      SourceList.readings => const <String>[],
    };
    if (q.index >= source.length) continue;
    final of = source[q.index];
    final start = q.start.clamp(0, of.length);
    final end = q.end.clamp(start, of.length);
    if (end == start) continue;
    final words = of.substring(start, end);
    var at = text.indexOf(words);
    while (at >= 0 && spans.any((s) => at < s.$2 && at + words.length > s.$1)) {
      at = text.indexOf(words, at + 1);
    }
    if (at >= 0) spans.add((at, at + words.length));
  }
  spans.sort((a, b) => a.$1.compareTo(b.$1));
  var from = 0;
  return [
    for (final (start, end) in spans) ...[
      if (start > from) TextSpan(text: text.substring(from, start)),
      TextSpan(text: text.substring(start, (from = end)), style: _italic),
    ],
    if (from < text.length) TextSpan(text: text.substring(from)),
  ];
}

const _side = EdgeInsets.symmetric(horizontal: Spacing.pageSide);

Widget _app(String text, Palette p, {Key? key, bool response = false}) => Padding(
      key: key,
      padding: _side,
      child: AppLine(text, style: StandIns.voiceApp(p.text), response: response),
    );

/// What was written in a space and reflected on, in time order (a write
/// before a reflection of the same instant, which came after it): each
/// write in the dreamer's bubble, each reflection the app's paragraph, one
/// with no text nothing at all (D201). [sent] is the writes as /reflection numbered
/// them; [first] is set on the first reflection.
List<Widget> flowOf(
  Palette p, {
  required List<Write> writes,
  required List<Reflection> reflections,
  required List<String> dreams,
  required List<String> sent,
  bool before = false,
  GlobalKey? first,
  int reflectionBase = 0,
}) {
  final out = <Widget>[];
  var w = 0;
  var r = 0;
  while (w < writes.length || r < reflections.length) {
    if (r >= reflections.length || w < writes.length && !reflections[r].at.isBefore(writes[w].at)) {
      out.addAll([
        const SizedBox(height: StandIns.gap),
        KeyedSubtree(
          key: CloseView.writeKey(w, before: before),
          child: DreamBubble(writes[w].text, onTap: () {}),
        ),
      ]);
      w++;
      continue;
    }
    final given = reflections[r];
    final key = CloseView.reflectionKey(reflectionBase + r, before: before);
    // A stored reflection with no text shows nothing, never W22 (D201, question 29).
    if (given.text == null) {
      r++;
      continue;
    }
    out.addAll([
      const SizedBox(height: Spacing.turnApp),
      KeyedSubtree(
        key: r == 0 ? first : null,
        child: Padding(
          key: key,
          padding: _side,
          child: Semantics(
            label: given.text,
            excludeSemantics: true,
            child: Text.rich(
              TextSpan(children: quotedSpans(given.text!, given.quotes, dreams: dreams, writes: sent)),
              textAlign: TextAlign.center,
              style: StandIns.voiceApp(p.text),
            ),
          ),
        ),
      ),
    ]);
    r++;
  }
  return out;
}

class CloseView extends StatefulWidget {
  const CloseView({
    super.key,
    required this.journal,
    required this.id,
    required this.reflect,
    required this.scroll,
    this.atFoot = true,
    this.capture,
    this.recording,
    this.reflection,
    this.questions,
  });

  static const questionsKey = Key('close-questions');
  static const pressKey = Key('close-press');
  static const seriesLabelKey = Key('close-series-label');
  static const seriesKey = Key('close-series');
  static const headingKey = Key('close-heading');
  static const fieldKey = Key('close-field');
  static const micKey = Key('close-mic');
  static const nextKey = Key('close-next');
  static const addKey = Key('close-add');
  static const stateKey = Key('close-state');
  static const promiseKey = Key('close-promise');
  static const waitKey = Key('close-wait');

  /// Invitation [kind]'s line, and the dreamer's answer to it.
  static Key askedKey(AskKind kind) => ValueKey('close-asked-${kind.name}');
  static Key answerKey(AskKind kind) => ValueKey('close-answer-${kind.name}');

  /// Write [i] and reflection [i] of the close, or of what was written
  /// [before] the readings.
  static Key writeKey(int i, {bool before = false}) => ValueKey('close-write-$before-$i');
  static Key reflectionKey(int i, {bool before = false}) => ValueKey('close-reflection-$before-$i');

  final Journal journal;

  /// The night's id.
  final String id;

  /// How a reflection is asked for.
  final ReflectSend reflect;

  /// The page's scroll, which follows the close to its foot.
  final ScrollController scroll;

  /// Whether a read night's close opens at its foot; not when the page has
  /// just been read and lands at the readings (D173).
  final bool atFoot;

  /// Life Context's capture, which keeps nothing while Off (D134).
  final Future<int> Function(String night, String text)? capture;

  /// How to record by voice, or null; no audio is kept for an answer.
  final Recording? recording;

  /// Set on the close's first reflection, for the Reflection jump.
  final GlobalKey? reflection;

  /// Where the three reflective questions come from (head's message 65); null: the close has none.
  final QuestionSource? questions;

  @override
  State<CloseView> createState() => _CloseViewState();
}

class _CloseViewState extends State<CloseView> {
  late final CloseSession _session;
  final _field = TextEditingController();
  bool _opened = false;

  // Whether a read night's close opens at its foot, as it was built.
  late final bool _atFoot;
  // Words in the field: W20 shows in the space while there are.
  bool _writing = false;
  // Words sent and not yet kept, and how many the night held before them:
  // once kept, the field empties, while a reflection is still composed.
  String? _sending;
  int _saidBefore = 0;
  // A send from the field not yet over: the send key pressed again does
  // nothing.
  bool _inFlight = false;

  // A spoken answer: its session, and the field's words before it began.
  RecordingSession? _heard;
  String _before = '';
  String _finals = '';
  // Which recording's words may still reach the field: a send or a closed
  // page ends it, and what it hears after that is nobody's.
  int _voiceGen = 0;

  // A recording for the close: the same microphone and key, nothing kept.
  Recording? get _voice => switch (widget.recording) {
        final r? when r.on => Recording(on: true, microphone: r.microphone, key: r.key, connect: r.connect),
        _ => null,
      };

  @override
  void initState() {
    super.initState();
    _session = CloseSession(
      journal: widget.journal,
      id: widget.id,
      reflect: widget.reflect,
      capture: widget.capture,
      questions: widget.questions,
    )..addListener(_changed);
    _atFoot = widget.atFoot;
    unawaited(_session.start());
    _field.addListener(_typed);
  }

  void _typed() {
    final writing = !isEmptyText(_field.text);
    if (writing != _writing && mounted) setState(() => _writing = writing);
  }

  @override
  void dispose() {
    _session.removeListener(_changed);
    _session.dispose();
    _voiceGen++;
    unawaited(_heard?.cancel());
    _field.dispose();
    super.dispose();
  }

  // Shown at once; a read night opens at its close's foot, and each step
  // after brings the foot into view.
  void _changed() {
    if (!mounted) return;
    _emptyOnceKept();
    setState(() {});
    final first = !_opened;
    _opened = true;
    if (first && (!_session.read || !_atFoot)) return;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final scroll = widget.scroll;
      if (mounted && scroll.hasClients) scroll.jumpTo(scroll.position.maxScrollExtent);
    });
  }

  // How many of the dreamer's words the night holds: the answers, the
  // close's writes, and what was written before.
  static int _said(Night? n) =>
      (n?.close?.asked.where((a) => a.answer != null).length ?? 0) +
      (n?.close?.writes.length ?? 0) +
      (n?.before?.writes.length ?? 0);

  void _emptyOnceKept() {
    final sending = _sending;
    if (sending == null || _said(_session.night) <= _saidBefore) return;
    _sending = null;
    if (_field.text == sending) _field.clear();
  }

  AskKind? get _asking => switch (_session.stage) {
        CloseStage.response => AskKind.response,
        CloseStage.night => AskKind.night,
        CloseStage.waking => AskKind.waking,
        _ => null,
      };

  // Ends the recording for good: the words it still hears are dropped.
  Future<void> _stopVoice() async {
    _voiceGen++;
    final session = _heard;
    if (session == null) return;
    _heard = null;
    if (mounted) setState(() {});
    await session.cancel();
  }

  // One send: the answer to the invitation waiting. The field empties only
  // once the words are kept. A send while one is in flight does nothing.
  Future<void> _send([String? _]) async {
    if (_inFlight) return;
    _inFlight = true;
    try {
      await _stopVoice();
      final text = _field.text;
      _sending = text;
      _saidBefore = _said(_session.night);
      final kept = _asking != null ? await _session.answer(text) : await _session.write(text);
      if (!mounted) return;
      if (kept) _emptyOnceKept();
      _sending = null;
    } finally {
      _inFlight = false;
    }
  }

  // Next: the invitation passed by, and the field emptied, so words typed
  // or heard but not sent never become the next one's answer (D173). It
  // empties at the tap, so what is typed while the next step waits (the
  // waking's reflection) is kept; Next refused puts the words back.
  Future<void> _next() async {
    await _stopVoice();
    final unsent = _field.text;
    _field.clear();
    if (!await _session.next() && mounted && _field.text.isEmpty) _field.text = unsent;
  }

  Future<void> _mic() async {
    if (_heard case final session?) {
      await session.stop();
      return;
    }
    final voice = _voice;
    if (voice == null) return;
    _before = _field.text;
    _finals = '';
    final mine = ++_voiceGen;
    final session = RecordingSession(
      voice,
      onHeard: (done, shown) {
        if (!mounted || mine != _voiceGen) return;
        _finals += done;
        _field.text = _before + _finals + shown;
      },
      onLevel: (_) {},
      onStopping: () {},
      onEnded: () {
        if (!mounted || mine != _voiceGen) return;
        _field.text = _before + _finals;
        setState(() => _heard = null);
      },
    );
    setState(() => _heard = session);
    if (!await session.start() && mounted && mine == _voiceGen) setState(() => _heard = null);
  }

  @override
  Widget build(BuildContext context) {
    final n = _session.night;
    if (n == null || _session.stage == CloseStage.idle || _session.stage == CloseStage.gone) {
      return const SizedBox.shrink();
    }
    final p = Palette.of(context);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: _session.read ? _read(n, p) : _unread(n, p),
    );
  }

  // A line heard as it comes: AI·5 while a reflection is composed.
  Widget _heardLine(Key key, String text, TextStyle style) => Padding(
        padding: _side,
        child: Semantics(key: key, liveRegion: true, child: AppLine(text, style: style)),
      );

  // A read night's close: the band, the invitations, the space, the
  // controls.
  List<Widget> _read(Night n, Palette p) {
    final band = n.band;
    final close = n.close;
    final space = _session.stage == CloseStage.space;
    final added = close?.added != null;
    final asking = _asking;
    final asked = [
      ...?n.close?.asked,
      if (asking != null && !(n.close?.asked.any((a) => a.kind == asking) ?? false))
        Asked(asking, line: n.opening?.lines?.forAsk(asking)),
    ];
    return [
      if (band?.press case final press?) ...[
        const SizedBox(height: Spacing.turnApp),
        _app(press, p, key: CloseView.pressKey),
      ],
      if (band?.series case final series?) ...[
        const SizedBox(height: Spacing.turnApp),
        Center(
          child: SectionLabel(
            key: CloseView.seriesLabelKey,
            Lines.AI_11(tradition: lensLabel(lensNames(), series.lens, appLanguage)).text(appLanguage),
          ),
        ),
        const SizedBox(height: Spacing.labelReadings),
        ReadingBubble(
          key: CloseView.seriesKey,
          label: lensLabel(lensNames(), series.lens, appLanguage),
          text: series.text,
        ),
      ],
      for (final a in asked) ...[
        if (a.kind == AskKind.waking) ...[
          const SizedBox(height: Spacing.turnApp),
          Padding(
            key: CloseView.headingKey,
            padding: _side,
            child: Semantics(
              header: true,
              child: Text(
                Lines.MP_53.text(appLanguage),
                textAlign: TextAlign.center,
                style: TypeRoles.h3.style(p.text),
              ),
            ),
          ),
        ],
        const SizedBox(height: Spacing.turnApp),
        _app(
          a.line ?? standInFor(a.kind).text(appLanguage),
          p,
          key: CloseView.askedKey(a.kind),
          response: a.kind == asking,
        ),
        if (a.answer case final words?) ...[
          const SizedBox(height: StandIns.gap),
          KeyedSubtree(key: CloseView.answerKey(a.kind), child: DreamBubble(words, onTap: () {})),
        ],
      ],
      if (close != null && close.questions.isNotEmpty) ...[
        // The reflection first, then the three questions numbered, then each answer with its response (head's
        // messages 65 and 65a): the responses are not among the three reflections.
        ...flowOf(p, writes: const [], reflections: close.reflections, dreams: n.dreams, sent: responseOf(close), first: widget.reflection),
        const SizedBox(height: Spacing.turnApp),
        KeyedSubtree(key: CloseView.questionsKey, child: NumberedQuestions(close.questions, response: true)),
        ...flowOf(
          p,
          writes: close.writes,
          reflections: close.responses,
          dreams: n.dreams,
          sent: responseOf(close),
          reflectionBase: close.reflections.length,
        ),
      ] else if (close != null)
        ...flowOf(
          p,
          writes: close.writes,
          reflections: close.reflections,
          dreams: n.dreams,
          sent: responseOf(close),
          first: widget.reflection,
        ),
      if (_session.reflecting) ...[
        const SizedBox(height: Spacing.turnApp),
        _heardLine(CloseView.waitKey, Lines.AI_5.text(appLanguage), StandIns.voiceApp(p.text)),
      ],
      // W21: "will still respond" while reflections remain, "entered into the Journal" once added; its second
      // state and W23's lines are retired (head's message 65a).
      if (added || space && (close!.questions.isNotEmpty || !_session.ended)) ...[
        const SizedBox(height: Spacing.turnApp),
        _heardLine(
          CloseView.stateKey,
          Lines.W21.parts(appLanguage)[added ? 2 : 0],
          TypeRoles.button.style(p.text),
        ),
      ],
      if (space && _writing) ...[
        const SizedBox(height: StandIns.gap),
        _app(Lines.W20.text(appLanguage), p, key: CloseView.promiseKey),
      ],
      if (asking != null || space) ...[
        const SizedBox(height: StandIns.gap),
        _fieldBox(p, Lines.MP_19.parts(appLanguage)[space ? 1 : 0]),
      ],
      if (asking != null || _session.canAdd) ...[
        const SizedBox(height: StandIns.gap),
        _buttons([
          if (asking != null)
            KeyedSubtree(
              key: CloseView.nextKey,
              child: PlainButton(Lines.MP_23.text(appLanguage), onPressed: () => unawaited(_next())),
            ),
          if (_session.canAdd)
            KeyedSubtree(
              key: CloseView.addKey,
              child: PlainButton(Lines.W24.text(appLanguage), onPressed: () => unawaited(_session.addToJournal())),
            ),
        ]),
      ],
      const SizedBox(height: StandIns.gap),
    ];
  }

  // An unread night's space: what was written and reflected, the field.
  List<Widget> _unread(Night n, Palette p) {
    final before = n.before;
    return [
      if (before != null)
        ...flowOf(
          p,
          writes: before.writes,
          reflections: before.reflections,
          dreams: n.dreams,
          sent: [for (final w in before.writes) w.text],
          before: true,
        ),
      if (_session.reflecting) ...[
        const SizedBox(height: Spacing.turnApp),
        _heardLine(CloseView.waitKey, Lines.AI_8.text(appLanguage), StandIns.voiceApp(p.text)),
      ],
      const SizedBox(height: StandIns.gap),
      _fieldBox(p, Lines.MP_19.parts(appLanguage)[1]),
      const SizedBox(height: StandIns.gap),
    ];
  }

  // The close's buttons, centred, each shrinking its words to stay on one
  // row at large text.
  Widget _buttons(List<Widget> buttons) => Padding(
        padding: _side,
        child: Wrap(
          alignment: WrapAlignment.center,
          spacing: StandIns.gap,
          runSpacing: StandIns.gap,
          children: [for (final b in buttons) FittedBox(fit: BoxFit.scaleDown, child: b)],
        ),
      );

  // The field, as the interpretation's page has it: sent with the
  // keyboard's send key, the microphone beside it in a build that records.
  Widget _fieldBox(Palette p, String placeholder) {
    final voice = _voice;
    return Padding(
      padding: _side,
      child: TextField(
        key: CloseView.fieldKey,
        controller: _field,
        minLines: 1,
        maxLines: 4,
        textInputAction: TextInputAction.send,
        style: FieldLook.text(p),
        cursorColor: FieldLook.cursor(p),
        decoration: FieldLook.decoration(
          p,
          hint: placeholder,
          suffixIcon: voice == null
              ? null
              : IconButton(
                  key: CloseView.micKey,
                  tooltip: _heard != null ? Lines.MP_64.text(appLanguage) : Lines.MP_11.text(appLanguage),
                  onPressed: _mic,
                  icon: _heard != null
                      ? Icon(Icons.stop_rounded, color: p.fieldText)
                      : Icon(Icons.mic_none, color: p.placeholder),
                ),
        ),
        onSubmitted: _send,
      ),
    );
  }
}
