// The close on the night's page (D171; D213; main-path.md, The Readings &
// Close: one continuous page, below the readings). Shown only with the means
// to reply, and only on a read night.
//
// First what a night closed before version 7 holds, as it flowed: an
// invitation the dreamer answered and their answer, the app's responses with
// the words they quote in italics (How the AI Appears §2.3), the numbered
// questions, the writes. Then what was written since (D213): each write in
// the dreamer's bubble and the reply to it as the app's paragraph, for as long
// as they write. Under them AI·5, heard, while a reply is asked; the line for
// a reply that did not come (MP·113, pending); W21's first part, or its third
// once Add to Journal is tapped; W20 while the dreamer writes; the field
// (MP·19's second part, sent with the keyboard's send key and, in a build that
// records, holding the microphone, MP·11, MP·64 while it records) and Add to
// Journal (W24). No invitation, no Next, no count. Every word is a line or the
// server's (R1).
import 'dart:async';

import 'package:flutter/material.dart';

import '../../core/app_line.dart';
import '../../core/language.dart';
import '../../design/field_look.dart';
import '../../design/palette.dart';
import '../../design/stand_ins.dart';
import '../../design/tokens.g.dart';
import '../../readings/after.dart';
import '../../readings/send.dart';
import '../../recording/recording.dart';
import '../../words/lines.g.dart';
import '../../words/pending.g.dart';
import '../journal.dart';
import '../night.dart';
import '../night_rules.dart' show isEmptyText;
import 'parts.dart';

/// The line for a reply that did not come, or its handle while the words are
/// not filed (R1).
String failedReplyLine(Lang lang) =>
    PendingLines.all.where((l) => l.handle == 'MP·113').firstOrNull?.text(lang) ?? '[MP·113]';

/// Invitation [kind]'s stand-in, shown where its line was not composed.
Line standInFor(AskKind kind) => switch (kind) {
      AskKind.response => Lines.MP_21,
      AskKind.night => Lines.MP_22,
      AskKind.waking => Lines.W17,
    };

const _italic = TextStyle(fontStyle: FontStyle.italic);

/// [text] with the dreamer's words it quotes in italics: each site of
/// [quotes] in [dreams] or [writes] (as they were numbered when asked),
/// clamped to its text, set where those words stand in [text]. A site that no
/// longer fits its list, or whose words are not there, changes nothing; a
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

/// What was written and responded to before version 7, in time order (a write
/// before a response of the same instant, which came after it): each write in
/// the dreamer's bubble, each response the app's paragraph, one with no text
/// nothing at all (D201). [sent] is the writes as they were numbered when
/// asked; [first] is set on the first response.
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
    // A stored response with no text shows nothing, never W22 (D201, question 29).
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
    required this.send,
    required this.scroll,
    this.atFoot = true,
    this.capture,
    this.recording,
    this.reflection,
  });

  static const questionsKey = Key('close-questions');
  static const headingKey = Key('close-heading');
  static const fieldKey = Key('close-field');
  static const micKey = Key('close-mic');
  static const addKey = Key('close-add');
  static const stateKey = Key('close-state');
  static const promiseKey = Key('close-promise');
  static const waitKey = Key('close-wait');
  static const failedKey = Key('close-failed');

  /// Invitation [kind]'s line, and the dreamer's answer to it.
  static Key askedKey(AskKind kind) => ValueKey('close-asked-${kind.name}');
  static Key answerKey(AskKind kind) => ValueKey('close-answer-${kind.name}');

  /// Write [i] and response [i] of the close, or of what was written [before]
  /// the readings.
  static Key writeKey(int i, {bool before = false}) => ValueKey('close-write-$before-$i');
  static Key reflectionKey(int i, {bool before = false}) => ValueKey('close-reflection-$before-$i');

  /// Write [i] and reply [i] of what was written since version 7.
  static Key afterKey(int i) => ValueKey('close-after-$i');

  final Journal journal;

  /// The night's id.
  final String id;

  /// How a reply is asked for.
  final NightSend send;

  /// The page's scroll, which follows the close to its foot.
  final ScrollController scroll;

  /// Whether the close opens at its foot; not when the page has just been
  /// read and lands at the readings (D173).
  final bool atFoot;

  /// Life Context's capture, which keeps nothing while Off (D134).
  final Future<int> Function(String night, String text)? capture;

  /// How to record by voice, or null; no audio is kept for a write.
  final Recording? recording;

  /// Set on the first response, for the Reflection jump.
  final GlobalKey? reflection;

  @override
  State<CloseView> createState() => _CloseViewState();
}

class _CloseViewState extends State<CloseView> {
  late final AfterSession _session;
  final _field = TextEditingController();
  bool _opened = false;

  // Whether the close opens at its foot, as it was built.
  late final bool _atFoot;
  // Words in the field: W20 shows while there are.
  bool _writing = false;
  // A send from the field not yet taken: the send key pressed again does
  // nothing.
  bool _inFlight = false;

  // A spoken write: its session, and the field's words before it began.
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
    _session = AfterSession(journal: widget.journal, id: widget.id, send: widget.send, capture: widget.capture)
      ..addListener(_changed);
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

  // Shown at once; a night opens at its close's foot, and each step after
  // brings the foot into view.
  void _changed() {
    if (!mounted) return;
    setState(() {});
    final first = !_opened;
    _opened = true;
    if (first && !_atFoot) return;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final scroll = widget.scroll;
      if (mounted && scroll.hasClients) scroll.jumpTo(scroll.position.maxScrollExtent);
    });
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

  // One send. The field empties once the words are kept, while the reply is
  // still asked.
  Future<void> _send([String? _]) async {
    if (_inFlight) return;
    _inFlight = true;
    try {
      await _stopVoice();
      final text = _field.text;
      await _session.write(text, kept: () {
        _inFlight = false;
        if (mounted && _field.text == text) _field.clear();
      });
    } finally {
      _inFlight = false;
    }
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

  // A line heard as it comes.
  Widget _heardLine(Key key, String text, TextStyle style) => Padding(
        padding: _side,
        child: Semantics(key: key, liveRegion: true, child: AppLine(text, style: style)),
      );

  // What a close before version 7 holds, as it flowed.
  List<Widget> _stored(Night n, Palette p) {
    final close = n.close;
    if (close == null) return const [];
    final sent = [
      for (final a in close.asked)
        ?a.answer,
      for (final w in close.writes) w.text,
    ];
    final given = [...close.reflections, ...close.responses]..sort((a, b) => a.at.compareTo(b.at));
    return [
      // An invitation shows only where the dreamer answered it (D213: no invitation is asked any more).
      for (final a in close.asked)
        if (a.answer case final words?) ...[
          if (a.kind == AskKind.waking) ...[
            const SizedBox(height: Spacing.turnApp),
            Padding(
              key: CloseView.headingKey,
              padding: _side,
              child: Semantics(
                header: true,
                child: Text(Lines.MP_53.text(appLanguage), textAlign: TextAlign.center, style: TypeRoles.h3.style(p.text)),
              ),
            ),
          ],
          const SizedBox(height: Spacing.turnApp),
          _app(a.line ?? standInFor(a.kind).text(appLanguage), p, key: CloseView.askedKey(a.kind)),
          const SizedBox(height: StandIns.gap),
          KeyedSubtree(key: CloseView.answerKey(a.kind), child: DreamBubble(words, onTap: () {})),
        ],
      if (close.questions.isNotEmpty) ...[
        ...flowOf(p, writes: const [], reflections: close.reflections, dreams: n.dreams, sent: sent, first: widget.reflection),
        const SizedBox(height: Spacing.turnApp),
        KeyedSubtree(key: CloseView.questionsKey, child: NumberedQuestions(close.questions)),
        ...flowOf(p,
            writes: close.writes,
            reflections: close.responses,
            dreams: n.dreams,
            sent: sent,
            reflectionBase: close.reflections.length),
      ] else
        ...flowOf(p, writes: close.writes, reflections: given, dreams: n.dreams, sent: sent, first: widget.reflection),
    ];
  }

  // What was written since, with each reply.
  List<Widget> _since(Night n, Palette p) {
    final after = n.talk?.after ?? const <After>[];
    final close = n.close;
    final responded = close != null && [...close.reflections, ...close.responses].any((r) => r.text != null);
    final firstReply = responded ? -1 : after.indexWhere((a) => a.reply);
    return [
      for (final (i, a) in after.indexed)
        if (a.reply) ...[
          const SizedBox(height: Spacing.turnApp),
          KeyedSubtree(
            key: i == firstReply ? widget.reflection : null,
            child: _app(a.text, p, key: CloseView.afterKey(i), response: i == after.length - 1),
          ),
        ] else ...[
          const SizedBox(height: StandIns.gap),
          KeyedSubtree(key: CloseView.afterKey(i), child: DreamBubble(a.text, onTap: () {})),
        ],
    ];
  }

  @override
  Widget build(BuildContext context) {
    final n = _session.night;
    if (n == null) return const SizedBox.shrink();
    final p = Palette.of(context);
    // A night with only declines counts as not read: what its close holds stays shown, with nothing to send (Q139).
    if (!n.hasReading) return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: _stored(n, p));
    final added = n.close?.added != null;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        ..._stored(n, p),
        ..._since(n, p),
        if (_session.waiting) ...[
          const SizedBox(height: Spacing.turnApp),
          _heardLine(CloseView.waitKey, Lines.AI_5.text(appLanguage), StandIns.voiceApp(p.text)),
        ],
        if (_session.failed) ...[
          const SizedBox(height: Spacing.turnApp),
          _heardLine(CloseView.failedKey, failedReplyLine(appLanguage), StandIns.voiceApp(p.text)),
        ],
        const SizedBox(height: Spacing.turnApp),
        _heardLine(CloseView.stateKey, Lines.W21.parts(appLanguage)[added ? 2 : 0], TypeRoles.button.style(p.text)),
        if (_writing) ...[
          const SizedBox(height: StandIns.gap),
          _app(Lines.W20.text(appLanguage), p, key: CloseView.promiseKey),
        ],
        const SizedBox(height: StandIns.gap),
        _fieldBox(p, Lines.MP_19.parts(appLanguage)[1]),
        if (_session.canAdd) ...[
          const SizedBox(height: StandIns.gap),
          Padding(
            padding: _side,
            child: Center(
              child: FittedBox(
                fit: BoxFit.scaleDown,
                child: KeyedSubtree(
                  key: CloseView.addKey,
                  child: PlainButton(Lines.W24.text(appLanguage), onPressed: () => unawaited(_session.addToJournal())),
                ),
              ),
            ),
          ),
        ],
        const SizedBox(height: StandIns.gap),
      ],
    );
  }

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
