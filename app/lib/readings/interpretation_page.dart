// The interpretation's page (main-path.md, The Mirror and The Opening; How
// the AI Appears §3 and §5; D164 item 1), opened by Start Interpretation in
// SoulDreams Dev. Back (MP·14) top left pauses: everything is already kept
// in the night (opening.dart), and Start Interpretation resumes it where it
// was (C128-I item 4).
//
// The mirror: while it is asked, AI·7; then the mirror's line (C125-I·3,
// the founder's stand-in) plain and centred, W6 above the boxes on a night
// of several dreams, and each dream in its box in the app's voice and face
// with its tag (MP·34), the read-back the dreamer checks (C135-I D4). Under
// each box, the controls to move it up, merge it with the next and move it
// down, icons named for a screen reader by MP·35 and MP·17's handles, which
// are one part each in the register (Part 4). Tapping a box's text edits it
// in place; while it is edited, a scissor beside it splits it at the caret
// (Flutter cannot add a key to the phone's keyboard; Part 4). "Looks right"
// (MP·16) ends the mirror.
//
// The opening: the dreams in the dreamer's voice, then each round, its numbered
// questions plain and centred, the dreamer's answer in a bubble from the right;
// where the first answer is the readings, no round shows (head's message 73);
// AI·1 before the first
// turn, AI·2 between turns, AI·3 before the readings (labels; the shimmer
// is not built). At the foot, while a turn waits for its answer, Interpret
// Now (W2), a control, above the field, which sends with the keyboard's own
// send key and, in a build that records, holds the microphone (MP·11, MP·64
// while it records): the words heard go into the field, and no audio is
// kept for an answer. A failure shows C4-P·6 alone (handover §5). When the
// readings are kept, the page goes back to the night's page.
import 'dart:async';

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';

import '../core/app_line.dart';
import '../core/language.dart';
import '../design/field_look.dart';
import '../design/palette.dart';
import '../design/stand_ins.dart';
import '../design/tokens.g.dart';
import '../journal/journal.dart';
import '../journal/night.dart' show TurnKind;
import '../journal/pages/parts.dart';
import '../recording/recording.dart';
import '../words/lines.g.dart';
import 'opening.dart';
import 'readings.dart';

/// [line]'s handle as a visible placeholder (R1): MP·35 and MP·17 are one
/// part each, so no control has words of its own yet (Part 4).
String placeholder(Line line) => '[${line.handle}]';

// [label] with a zero-width space after it: heard the same, a different
// action's name.
String _unheard(String label) => '$label\u200B';

class InterpretationPage extends StatefulWidget {
  const InterpretationPage({
    super.key,
    required this.journal,
    required this.id,
    required this.send,
    required this.reader,
    this.capture,
    this.recording,
    this.readThen,
  });

  static const waitingKey = Key('interpretation-waits');
  static const failedKey = Key('interpretation-failed');
  static const looksRightKey = Key('interpretation-looks-right');
  static const splitKey = Key('interpretation-split');
  static const fieldKey = Key('interpretation-field');
  static const micKey = Key('interpretation-mic');
  static const nowKey = Key('interpretation-now');

  /// Dream [i]'s box at the mirror, and its text field.
  static Key boxKey(int i) => ValueKey('mirror-box-$i');
  static Key fieldOf(int i) => ValueKey('mirror-field-$i');

  /// The merge under dream [i]'s box.
  static Key mergeKey(int i) => ValueKey('mirror-merge-$i');

  /// VoiceOver's way to move a box (D173): its own actions, named by MP·35's
  /// handle as the old controls were (R1), never Flutter's built-in reorder
  /// actions, whose words are not the register's. One node cannot hold two
  /// actions of one name, so the second carries a zero-width space, unheard.
  static final moveUpAction = CustomSemanticsAction(label: placeholder(Lines.MP_35));
  static final moveDownAction = CustomSemanticsAction(label: _unheard(placeholder(Lines.MP_35)));

  /// The app's line at turn [i], and the dreamer's answer to it.
  static Key turnKey(int i) => ValueKey('turn-$i');
  static Key answerKey(int i) => ValueKey('answer-$i');

  final Journal journal;
  final String id;
  final OpeningSend send;
  final Reader reader;

  /// Life Context's capture, which keeps nothing while Off (D134).
  final Future<int> Function(String night, String text)? capture;

  /// How to record by voice, or null; no audio is kept for an answer.
  final Recording? recording;

  /// Read: the page that takes this one's place, in one step (D173
  /// review); null, the page leaves saying so.
  final Route<void> Function()? readThen;

  @override
  State<InterpretationPage> createState() => _InterpretationPageState();
}

class _InterpretationPageState extends State<InterpretationPage> {
  late final Session _session;
  final _boxes = <TextEditingController>[];
  final _focus = <FocusNode>[];
  int? _editing;
  final _answer = TextEditingController();
  final _scroll = ScrollController();
  bool _left = false;

  // A spoken answer: its session, and the field's words before it began.
  RecordingSession? _heard;
  String _before = '';
  String _finals = '';
  // Which recording's words may still reach the field: a sent answer or a
  // closed page ends it, and what it hears after that is nobody's.
  int _voiceGen = 0;

  // A recording for answers: the same microphone and key, nothing kept.
  Recording? get _voice => switch (widget.recording) {
    final r? when r.on => Recording(on: true, microphone: r.microphone, key: r.key, connect: r.connect),
    _ => null,
  };

  @override
  void initState() {
    super.initState();
    _session = Session(
      journal: widget.journal,
      id: widget.id,
      send: widget.send,
      reader: widget.reader,
      capture: widget.capture,
    )..addListener(_changed);
    unawaited(_session.start());
  }

  @override
  void dispose() {
    _session.removeListener(_changed);
    _session.dispose();
    _voiceGen++;
    unawaited(_heard?.cancel());
    for (final c in _boxes) {
      c.dispose();
    }
    for (final f in _focus) {
      f.dispose();
    }
    _answer.dispose();
    _scroll.dispose();
    super.dispose();
  }

  void _changed() {
    if (!mounted) return;
    // Read: the page leaves saying so, and its caller shows the readings
    // (D173), or the page given takes its place.
    if (_session.stage == Stage.read && !_left) {
      _left = true;
      if (widget.readThen case final then?) {
        unawaited(Navigator.of(context).pushReplacement(then()));
      } else {
        Navigator.of(context).pop(true);
      }
      return;
    }
    _syncBoxes();
    setState(() {});
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted && _scroll.hasClients && _session.stage != Stage.mirror) {
        _scroll.jumpTo(_scroll.position.maxScrollExtent);
      }
    });
  }

  // The boxes follow the mirror when it changed other than by typing.
  void _syncBoxes() {
    final mirror = _session.mirror;
    if (_boxes.length == mirror.length && [for (final c in _boxes) c.text].join('\u0000') == mirror.join('\u0000')) {
      return;
    }
    for (final c in _boxes) {
      c.dispose();
    }
    for (final f in _focus) {
      f.dispose();
    }
    _boxes
      ..clear()
      ..addAll([for (final d in mirror) TextEditingController(text: d)]);
    _focus
      ..clear()
      ..addAll([
        for (var i = 0; i < mirror.length; i++)
          FocusNode()..addListener(() => setState(() => _editing = _focus.indexWhere((f) => f.hasFocus))),
      ]);
    _editing = null;
  }

  Future<void> _split() async {
    final i = _editing;
    if (i == null || i < 0) return;
    final at = _boxes[i].selection;
    if (!at.isValid) return;
    await _session.split(i, at.baseOffset);
  }

  // Ends the recording for good: the words it still hears are dropped.
  Future<void> _stopVoice() async {
    _voiceGen++;
    final session = _heard;
    if (session == null) return;
    _heard = null;
    if (mounted) setState(() {});
    await session.cancel();
  }

  Future<void> _send([String? _]) async {
    await _stopVoice();
    final text = _answer.text;
    if (await _session.answer(text)) _answer.clear();
  }

  Future<void> _now() async {
    await _stopVoice();
    final text = _answer.text;
    _answer.clear();
    await _session.interpretNow(text);
  }

  Future<void> _mic() async {
    if (_heard case final session?) {
      await session.stop();
      return;
    }
    final voice = _voice;
    if (voice == null) return;
    _before = _answer.text;
    _finals = '';
    final mine = ++_voiceGen;
    final session = RecordingSession(
      voice,
      onHeard: (done, shown) {
        if (!mounted || mine != _voiceGen) return;
        _finals += done;
        _answer.text = _before + _finals + shown;
      },
      onLevel: (_) {},
      onStopping: () {},
      onEnded: () {
        if (!mounted || mine != _voiceGen) return;
        _answer.text = _before + _finals;
        setState(() => _heard = null);
      },
    );
    setState(() => _heard = session);
    if (!await session.start() && mounted && mine == _voiceGen) setState(() => _heard = null);
  }

  @override
  Widget build(BuildContext context) {
    final p = Palette.of(context);
    const side = EdgeInsets.symmetric(horizontal: Spacing.pageSide);
    final stage = _session.stage;
    return Scaffold(
      body: SafeArea(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Padding(
              padding: side,
              child: Align(
                alignment: Alignment.centerLeft,
                child: BackControl(onPressed: () => Navigator.of(context).pop()),
              ),
            ),
            Expanded(
              // One scroll view: a box dragged to its edge scrolls the page
              // (D173 review).
              child: CustomScrollView(
                controller: _scroll,
                slivers: [
                  const SliverToBoxAdapter(child: SizedBox(height: StandIns.gap)),
                  if (stage == Stage.mirror) ..._mirror(p, side) else SliverList.list(children: _opening(p, side)),
                  SliverList.list(children: _state(p, side)),
                  const SliverToBoxAdapter(child: SizedBox(height: StandIns.gap)),
                ],
              ),
            ),
            if (stage == Stage.mirror)
              Padding(
                padding: const EdgeInsets.all(StandIns.gap),
                child: Center(
                  // At large text the words shrink to stay on one row.
                  child: FittedBox(
                    fit: BoxFit.scaleDown,
                    child: KeyedSubtree(
                      key: InterpretationPage.looksRightKey,
                      child: PlainButton(Lines.MP_16.text(appLanguage), onPressed: () => _session.looksRight()),
                    ),
                  ),
                ),
              ),
            if (stage == Stage.turn) _foot(p, side),
          ],
        ),
      ),
    );
  }

  Widget _app(String text, EdgeInsets side, Palette p, {Key? key}) => Padding(
    key: key,
    padding: side,
    child: AppLine(text, style: StandIns.voiceApp(p.text), response: true),
  );

  // The mirror, as slivers of the page's scroll view: its line, W6 on a
  // night of several dreams, the boxes, each a white field under its tag
  // (D173), held and dragged to a new place, a merge between each two.
  List<Widget> _mirror(Palette p, EdgeInsets side) {
    final last = _boxes.length - 1;
    Widget box(int i) => KeyedSubtree(
      key: ValueKey('mirror-item-$i'),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const SizedBox(height: StandIns.gap),
          Semantics(
            key: InterpretationPage.boxKey(i),
            container: true,
            customSemanticsActions: {
              if (i > 0) InterpretationPage.moveUpAction: () => unawaited(_session.moveUp(i)),
              if (i < last) InterpretationPage.moveDownAction: () => unawaited(_session.moveDown(i)),
            },
            child: _Hold(
              index: i,
              child: Padding(
                padding: side,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    DecoratedBox(
                      decoration: BoxDecoration(
                        gradient: LinearGradient(colors: [p.tagTop, p.tagBottom]),
                        borderRadius: BorderRadius.circular(Spacing.radius),
                      ),
                      child: Padding(
                        padding: StandIns.labelPadding,
                        child: Text(Lines.MP_34(n: i + 1).text(appLanguage), style: TypeRoles.button.style(p.tagText)),
                      ),
                    ),
                    const SizedBox(height: StandIns.jumpGap),
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: TextField(
                            key: InterpretationPage.fieldOf(i),
                            controller: _boxes[i],
                            focusNode: _focus[i],
                            maxLines: null,
                            style: FieldLook.text(p, face: StandIns.voiceApp),
                            cursorColor: FieldLook.cursor(p),
                            decoration: FieldLook.decoration(p),
                            onChanged: (text) => _session.edit(i, text),
                          ),
                        ),
                        if (_editing == i)
                          Semantics(
                            key: InterpretationPage.splitKey,
                            button: true,
                            label: placeholder(Lines.MP_17),
                            excludeSemantics: true,
                            child: IconButton(onPressed: _split, icon: Icon(Icons.content_cut, color: p.buttonText)),
                          ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ),
          if (i < last)
            Center(
              child: Semantics(
                key: InterpretationPage.mergeKey(i),
                button: true,
                label: placeholder(Lines.MP_17),
                excludeSemantics: true,
                child: IconButton(
                  onPressed: () => _session.merge(i),
                  icon: Icon(Icons.call_merge, color: p.buttonText),
                ),
              ),
            ),
        ],
      ),
    );
    return [
      SliverList.list(
        children: [
          _app(Lines.C125_I_3.text(appLanguage), side, p),
          if (_boxes.length > 1) ...[
            const SizedBox(height: StandIns.gap),
            _app(Lines.W6.text(appLanguage), side, p),
          ],
        ],
      ),
      SliverReorderableList(
        itemCount: _boxes.length,
        itemBuilder: (context, i) => box(i),
        onReorderItem: (from, to) => unawaited(_session.reorder(from, to)),
        // The box lifted keeps its fields' look above the page.
        proxyDecorator: (child, _, _) => Material(type: MaterialType.transparency, child: child),
      ),
    ];
  }

  // Past the mirror: the dreams in the dreamer's voice, then each turn.
  List<Widget> _opening(Palette p, EdgeInsets side) {
    final night = _session.night;
    final opening = night?.opening;
    if (night == null || opening == null || _session.stage == Stage.failed) return const [];
    return [
      for (final d in night.dreams) ...[
        DreamBubble(d, onTap: () {}),
        const SizedBox(height: StandIns.bubbleGap),
      ],
      for (final (i, t) in opening.turns.indexed) ...[
        const SizedBox(height: Spacing.turnApp),
        if (t.kind == TurnKind.round)
          KeyedSubtree(
            key: InterpretationPage.turnKey(i),
            child: RoundTurn(t.questions, acknowledgement: t.acknowledgement, response: true),
          )
        else if (lineOf(t, appLanguage) case final line when line.isNotEmpty)
          // Only a turn of a night begun before the rounds: such an opening restarts at its mirror (Session.start),
          // so none is asked here; W3 and W4 show nothing.
          _app(line, side, p, key: InterpretationPage.turnKey(i)),
        if (t.answer case final words?) ...[
          const SizedBox(height: StandIns.gap),
          KeyedSubtree(key: InterpretationPage.answerKey(i), child: DreamBubble(words, onTap: () {})),
        ],
      ],
    ];
  }

  // The waiting label, or the failure sentence alone.
  List<Widget> _state(Palette p, EdgeInsets side) {
    Widget line(Key key, Line said) => Padding(
      padding: side,
      child: Semantics(
        key: key,
        liveRegion: true,
        child: AppLine(said.text(appLanguage), style: StandIns.voiceApp(p.text)),
      ),
    );
    return switch (_session.stage) {
      Stage.waiting => [
        const SizedBox(height: Spacing.turnApp),
        line(InterpretationPage.waitingKey, switch (_session.wait) {
          Wait.mirror => Lines.AI_7,
          Wait.first => Lines.AI_1,
          Wait.next => Lines.AI_2,
          _ => Lines.AI_3,
        }),
      ],
      Stage.failed => [const SizedBox(height: Spacing.turnApp), line(InterpretationPage.failedKey, Lines.C4_P_6)],
      _ => const [],
    };
  }

  // Interpret Now above the field; the field sends with the keyboard.
  Widget _foot(Palette p, EdgeInsets side) {
    final voice = _voice;
    return Padding(
      padding: const EdgeInsets.fromLTRB(Spacing.pageSide, StandIns.gap, Spacing.pageSide, StandIns.gap),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          FittedBox(
            fit: BoxFit.scaleDown,
            child: KeyedSubtree(
              key: InterpretationPage.nowKey,
              child: PlainButton(Lines.W2.text(appLanguage), onPressed: _now),
            ),
          ),
          const SizedBox(height: StandIns.gap),
          TextField(
            key: InterpretationPage.fieldKey,
            controller: _answer,
            minLines: 1,
            maxLines: 4,
            textInputAction: TextInputAction.send,
            style: FieldLook.text(p),
            cursorColor: FieldLook.cursor(p),
            decoration: FieldLook.decoration(
              p,
              suffixIcon: voice == null
                  ? null
                  : IconButton(
                      key: InterpretationPage.micKey,
                      tooltip: _heard != null ? Lines.MP_64.text(appLanguage) : Lines.MP_11.text(appLanguage),
                      onPressed: _mic,
                      icon: _heard != null
                          ? Icon(Icons.stop_rounded, color: p.fieldText)
                          : Icon(Icons.mic_none, color: p.placeholder),
                    ),
            ),
            onSubmitted: _send,
          ),
        ],
      ),
    );
  }
}

// A box is lifted after a hold of 0.4 s, not Flutter's 0.5 s (D173), held
// anywhere but on its words: the tag, the padding, the white field's margin
// and the space after a short last line. A hold on a word is the text
// field's, so iOS's own long press selects it (D174, D175).
class _Hold extends StatelessWidget {
  const _Hold({required this.index, required this.child});

  final int index;
  final Widget child;

  @override
  Widget build(BuildContext context) => Listener(
    behavior: HitTestBehavior.opaque,
    onPointerDown: (event) {
      if (_onWords(context, event.position)) return;
      SliverReorderableList.maybeOf(context)?.startItemDragReorder(
        index: index,
        event: event,
        recognizer: DelayedMultiDragGestureRecognizer(delay: StandIns.reorderHold, debugOwner: this)
          ..gestureSettings = MediaQuery.maybeGestureSettingsOf(context),
      );
    },
    child: child,
  );

  // Whether [at], in global coordinates, falls on the words of box
  // [index]'s field: its EditableText's render box, found from its key.
  bool _onWords(BuildContext context, Offset at) {
    final key = InterpretationPage.fieldOf(index);
    RenderEditable? words;
    void find(Element e, bool inField) {
      if (words != null) return;
      final here = inField || e.widget.key == key;
      if (here && e is RenderObjectElement && e.renderObject is RenderEditable) {
        words = e.renderObject as RenderEditable;
        return;
      }
      e.visitChildElements((c) => find(c, here));
    }

    context.visitChildElements((c) => find(c, false));
    final box = words;
    if (box == null || !box.attached || !box.hasSize) return false;
    if (!(box.localToGlobal(Offset.zero) & box.size).contains(at)) return false;
    // Inside the field, on the words only where a letter of that line is:
    // the space after a short last line is not text (D175).
    final local = box.globalToLocal(at);
    final line = box.getLineAtOffset(box.getPositionForPoint(at));
    return box.getBoxesForSelection(line).any((b) => b.toRect().contains(local));
  }
}
