// Inside a night (main-path.md, The Journal, designs 2 and 3; P1, P6, P7;
// D58 Q1, Q4, Q8; head's message 20, items 10 to 12; D110, head's message
// 24): the header, the screen's width from its top, the night's picture (an
// unread night's the painted gradient, a read night's its painting) with
// its date centred over its foot, with a soft dark shade behind it over a
// painting (D113), and light status-bar text over the header, in both themes
// (D113; the app holds the style of its own theme under the other pages, D114); a name
// kept from before naming was removed is not shown. Over the header, the back control top left and the
// "⋯" menu top right, a bordered pill opening the phone's menu, spoken as
// MP·39,
// holding "delete this night" (EM·11's second part), plain, and above it
// the item the entry point gives, if any (D107 item 1: the founder's
// export, in SoulDreams Dev; R8); one
// confirmation, the phone's standard dialog, Cancel first and Delete
// destructive (MP·61, MP·60, pending lines); the dreams under "Dreams"
// (MP·38, centred, D112), in bubbles 30 from the screen's left edge and 10 from its
// right (Spacing.bubbleDreamer), each opening the typing screen to edit
// it; at the foot of an unread night, "Add dreams" (MP·29) left and Start
// Interpretation (EM·1) right, which opens the interpretation's page (the
// mirror, the opening, the readings; D164 item 1) with the page's reader
// and sender, SoulDreams Dev's only, where the night's interpretation
// stands, and does nothing without them (P3, as D71 Q3); a read night has
// neither (main-path; close-spec Q14), and a dream is still tapped to edit.
// A read night shows, under its dreams, its conversation's rounds (and, on a
// night begun before version 7, its opening's turns: the app's lines plain and
// centred, the dreamer's answers in their bubbles), which the Questions jump
// brings into view; then MP·20, "The Readings" (MP·36) and its readings, each
// in the readings' bubble under its tradition's label (W13: its English name
// in Dev and the founder's app, D188, else its handle until it has a line);
// after the third, the passage across under its heading (MP·112, pending) and
// the three questions back, numbered (D213). A recording that
// waits to be turned into text shows nothing in its place and cannot be
// tapped; while it is being turned into text, AI·6 shows in its place,
// heard by a screen reader (D93 Q3; the shimmer is not built, a stand-in).
// When its words come, the page shows them. On a read night, under the
// header, four jump buttons (MP·77: Dreams, Questions, Readings,
// Reflection; D119 item 4); Dreams brings "Dreams" into view and Readings
// "The Readings", Questions the first round, Reflection the close's first
// response. With the means to reply, a read night's close follows its
// readings (close_view.dart); what was written on a night's space before it
// was read stays shown. Opened from a search, the night's first match shows in
// Bold in its dream, found again on each read; gone when the page goes
// (main-path.md, Search; D117 Q6). While Night images is Personal, a read
// night with no painting of its own yet asks our server for one, once each
// time its page opens and only with the page's painter (SoulDreams Dev's);
// while it is made, the header shows the set's painting with "New painting
// on the way" (MP·81) over it, heard as it comes; the night's own painting
// replaces it when it arrives; a failure leaves the set's, silently (D162
// items 1 and 2).
import 'dart:async';

import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart' show ScrollCacheExtent;
import 'package:flutter/services.dart';

import '../../core/app_line.dart';
import '../../core/flavour.dart';
import '../../core/language.dart';
import '../../core/safe_log.dart';
import '../../core/status_bar.dart';
import '../../design/palette.dart';
import '../../design/stand_ins.dart';
import '../../design/tokens.g.dart';
import '../../words/lines.g.dart';
import '../../words/pending.g.dart';
import '../../readings/interpretation_page.dart';
import '../../readings/painting.dart';
import '../../readings/send.dart';
import '../../recording/recording.dart';
import '../journal.dart';
import '../night.dart';
import '../night_action.dart';
import '../night_look.dart';
import '../night_rules.dart';
import '../row_text.dart';
import '../../settings/agreement_popup.dart';
import '../../settings/settings.dart';
import '../search.dart';
import 'close_view.dart';
import 'night_art.dart';
import 'parts.dart';
import 'typing_page.dart';

/// A tradition's label: [line]'s part at [lens] (W13), or its handle while
/// it has no line or no part there (R1).
String lensLabel(Line line, int lens, Lang lang) {
  final parts = line.parts(lang);
  return line.written && lens < parts.length ? parts[lens] : '[${line.handle}]';
}

/// The line the tradition names come from (W13): where Cohort 0 reads in
/// English only, SoulDreams Dev and the founder's app (D188), the register's
/// English-only line, whose Swedish stays owed; the testers' build, the
/// register's own, which waits until both languages are filed.
Line lensNames({String? flavor = appFlavor}) =>
    flavor == Flavour.dev.name || flavor == Flavour.founder.name ? EnglishOnlyLines.W13 : Lines.W13;

/// A reading's label: its tradition's. The arc is gone from the readings (head's message 73), and MP·52 with it: a
/// night stored with one shows it under its tradition's name like any other.
String readingLabel(Reading r, Lang lang, {String? flavor = appFlavor}) => lensLabel(lensNames(flavor: flavor), r.lens, lang);

/// The small label under a reading's tradition on a night of several dreams, naming its dream (head's message 65
/// item 2): the pending line MP·110, "Dream" / "Dröm", a space, then the dream's number counted from 1 (D207). Null
/// on a night of one dream, on the arc and where the server named no dream. The pending line's words show in
/// SoulDreams Dev only; elsewhere its handle stands (the number is not a word).
String? dreamLabel(Reading r, int dreams, Lang lang, {String? flavor = appFlavor}) {
  final at = r.dream;
  if (dreams < 2 || r.kind != ReadingKind.reading || at == null || at >= dreams) return null;
  return [PendingLines.MP_110.text(lang, flavor: flavor), (at + 1).toString()].join(' ');
}

/// A reading's words as its bubble shows them (D199): its paragraphs alone, a blank line between. Its why-line is
/// kept in the night's record and not shown, and nothing heads it (W12 is not used).
String readingText(Reading r) => r.text;

/// The heading over the passage across, or its handle while the words are not filed (R1).
String acrossHeading(Lang lang) =>
    PendingLines.all.where((l) => l.handle == 'MP·112').firstOrNull?.text(lang) ?? '[MP·112]';

/// A read night's jump buttons, in MP·77's order (C18-P; D119 item 4).
enum Jump {
  dreams,
  questions,
  readings,
  reflection;

  /// Its words: MP·77's part at this button's place.
  String text(Lang lang) => Lines.MP_77.parts(lang)[index];
}

class NightPage extends StatefulWidget {
  const NightPage({
    super.key,
    required this.journal,
    required this.id,
    this.recording,
    this.action,
    this.read = noneRead,
    this.images = true,
    this.agreed = true,
    this.query,
    this.send,
    this.capture,
    this.personal = false,
    this.painter,
    this.atReadings = false,
  });

  static const menuKey = Key('night-menu');
  static const deleteKey = Key('night-delete');
  static const actionKey = Key('night-action');
  static const addKey = Key('night-add');
  static const startKey = Key('night-start');
  static const transcribingKey = Key('night-transcribing');
  static const dreamsKey = Key('night-dreams');
  static const readingsKey = Key('night-readings');
  static const paintingKey = Key('night-painting-made');

  /// The app's turn [index]: an old opening's turns, then the rounds.
  static Key turnKey(int index) => ValueKey('night-turn-$index');

  static const acrossKey = Key('night-across');
  static const backKey = Key('night-back');

  /// The night's reading at [index].
  static Key readingKey(int index) => ValueKey('reading-$index');

  /// A read night's jump button.
  static Key jumpKey(Jump jump) => ValueKey('jump-${jump.name}');

  final Journal journal;
  final String id;

  /// How to record by voice in the typing screen, or null (D69).
  final Recording? recording;

  /// The menu's item above delete, or null (D107 item 1).
  final NightAction? action;

  /// Whether a night has been read: none is yet (the readings come later).
  final ReadCheck read;

  /// False while Night images is Off: the gradient (D121 item 3).
  final bool images;

  /// Whether the dreamer has agreed (D128): when not, Start Interpretation
  /// shows the popup.
  final bool agreed;

  /// The search this night was opened from, as searched, or null.
  final String? query;

  /// How the night is mirrored, read and replied to (D213): SoulDreams Dev's
  /// and the founder's only; null, and Start Interpretation does nothing.
  final NightSend? send;

  /// Life Context's capture for the answers (C159-I item 1), or null.
  final Future<int> Function(String night, String text)? capture;

  /// Whether Night images is Personal (D162): the night's own painting is
  /// shown, and asked for while it has none.
  final bool personal;

  /// How a read night's own painting is asked for: SoulDreams Dev's only;
  /// null, and none is.
  final Painter? painter;

  /// Opened just read (D173): the page shows the readings at its top once,
  /// on its first load.
  final bool atReadings;

  @override
  State<NightPage> createState() => _NightPageState();
}

class _NightPageState extends State<NightPage> {
  Night? _night;

  // A delete is in flight: the menu, Add dreams and the dreams wait (D64).
  bool _busy = false;

  // The "Dreams" label, which its jump button brings into view.
  final _dreamsLabel = GlobalKey();

  // "The Readings" label, which its jump button brings into view.
  final _readingsLabel = GlobalKey();

  // A read night's first turn, which the Questions jump brings into view.
  final _questions = GlobalKey();

  // The close's first reflection, which the Reflection jump brings into
  // view (D171).
  final _reflection = GlobalKey();

  // The night's own painting, while Personal (D162); whether it is being
  // made; whether it was asked for since the page opened.
  Uint8List? _own;
  bool _making = false;
  bool _asked = false;

  // The part that scrolls.
  final _scroll = ScrollController();

  // Just read: the next load lands at the readings, and the close built
  // with it opens where it stands rather than at its foot (D173).
  late bool _landing = widget.atReadings;

  @override
  void initState() {
    super.initState();
    _load();
    widget.recording?.retries?.addListener(_retried);
  }

  @override
  void dispose() {
    widget.recording?.retries?.removeListener(_retried);
    _scroll.dispose();
    super.dispose();
  }

  String? get _transcribing => widget.recording?.retries?.transcribing;

  // A retry began, ended, or brought words (D94): shown at once.
  void _retried() {
    if (!mounted) return;
    setState(() {});
    if (!_busy) _load();
  }

  // A night gone (every dream emptied) leaves its page (P10).
  Future<void> _load() async {
    final Night? n;
    try {
      n = await widget.journal.night(widget.id);
    } on Object {
      SafeLog.event(LogEvent.journalReadFailed);
      return;
    }
    if (!mounted) return;
    if (n == null) {
      _leave();
      return;
    }
    Uint8List? own;
    if (widget.personal) {
      try {
        own = await widget.journal.painting(widget.id);
      } on Object {
        SafeLog.event(LogEvent.paintingKeepFailed);
      }
      if (!mounted) return;
    }
    setState(() {
      _night = n;
      _own = own;
    });
    if (_landing) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        _landing = false;
        final at = _readingsLabel.currentContext;
        if (mounted && at != null) Scrollable.ensureVisible(at);
      });
    }
    _paint(n);
  }

  // A read night's own painting, asked for once each time the page opens,
  // while Personal and while it has none (D162 items 1 and 2): MP·81 shows
  // while it is made; when it comes, the page shows it.
  void _paint(Night n) {
    final painter = widget.painter;
    if (painter == null || !widget.images || !widget.personal || _asked || !widget.read(n)) return;
    _asked = true;
    final made = painter.paint(widget.journal, n, NightImages.personal, sending: () {
      if (mounted) setState(() => _making = true);
    });
    unawaited(made.then((done) async {
      if (!mounted) return;
      setState(() => _making = false);
      if (done == Painted.made) await _load();
    }));
  }

  // The page leaves by its own route: with a question or a typing screen
  // open above it, popping would close that instead (D96).
  void _leave() {
    final route = ModalRoute.of(context);
    if (route == null || route.isCurrent) {
      Navigator.of(context).pop();
    } else {
      Navigator.of(context).removeRoute(route);
    }
  }

  Future<void> _type(DreamEdit? edit) async {
    if (_busy) return;
    final page = TypingPage(
      journal: widget.journal,
      target: IntoNight(widget.id),
      edit: edit,
      recording: widget.recording,
      agreed: widget.agreed,
      canStart: widget.send != null && !(_night?.hasReading ?? false),
    );
    // Start Interpretation on the typing screen hands back the night it
    // saved into, and the interpretation of that night opens (D170).
    final id = await Navigator.of(context).push<String>(MaterialPageRoute<String>(builder: (_) => page));
    await _load();
    if (id != null && mounted) await _interpret(id);
  }

  Future<void> _delete() async {
    if (_busy) return;
    final yes = await showCupertinoDialog<bool>(
      context: context,
      builder: (context) => CupertinoAlertDialog(
        content: Text(Lines.C4_P_4.text(appLanguage)),
        actions: [
          CupertinoDialogAction(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(Lines.MP_61.text(appLanguage)),
          ),
          CupertinoDialogAction(
            isDestructiveAction: true,
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(Lines.MP_60.text(appLanguage)),
          ),
        ],
      ),
    );
    if (yes != true || !mounted) return;
    setState(() => _busy = true);
    try {
      await widget.journal.delete(widget.id);
    } on Object {
      SafeLog.event(LogEvent.journalDeleteFailed);
      if (mounted) setState(() => _busy = false);
      return;
    }
    if (mounted) Navigator.of(context).pop();
  }

  // Start Interpretation: the popup before agreeing (D128); else, with a
  // sender, the interpretation's page, where it stands (D164).
  Future<void> _start() async {
    if (!widget.agreed) {
      showAgreementPopup(context);
      return;
    }
    if (_night == null || _busy) return;
    await _interpret(widget.id);
  }

  // The interpretation of night [id], with the page's sender.
  Future<void> _interpret(String id) async {
    final send = widget.send;
    if (send == null) return;
    final page = InterpretationPage(
      journal: widget.journal,
      id: id,
      send: send,
      capture: widget.capture,
      recording: widget.recording,
    );
    final read = await Navigator.of(context).push<bool>(MaterialPageRoute<bool>(builder: (_) => page));
    if (read == true) _landing = true;
    await _load();
  }

  // The entry point's item, with the night shown; not while a delete runs.
  Future<void> _act() async {
    final night = _night;
    if (_busy || night == null) return;
    await widget.action?.run(night);
  }

  // The "⋯" menu: a bordered pill (color.button) opening the phone's menu;
  // while a delete runs, a tap opens nothing (D64).
  Widget _menu(Palette p) => CupertinoMenuAnchor(
    // A tap outside the open menu only closes it (D102).
    consumeOutsideTaps: true,
    menuChildren: [
      if (widget.action case final action?)
        CupertinoMenuItem(
          key: NightPage.actionKey,
          onPressed: _act,
          child: Text(action.label),
        ),
      CupertinoMenuItem(
        key: NightPage.deleteKey,
        onPressed: _delete,
        child: Text(Lines.EM_11.parts(appLanguage)[1]),
      ),
    ],
    builder: (context, controller, _) => Tooltip(
      message: Lines.MP_39.text(appLanguage),
      child: Semantics(
        button: true,
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: () {
            if (_busy) return;
            // The menu hangs from the look, as before the tap box grew: its
            // right edge on the pill's, the framework's 8 below its foot (D102).
            controller.isOpen
                ? controller.close()
                : controller.open(position: const Offset(StandIns.menuWidth, StandIns.backSize + 8));
          },
          // A tap box of at least 44 around the look, anchored to the top
          // (D102).
          child: SizedBox(
            width: StandIns.menuWidth,
            height: StandIns.hitMin,
            child: Align(
              alignment: Alignment.topCenter,
              child: SizedBox(
                key: NightPage.menuKey,
                width: StandIns.menuWidth,
                height: StandIns.backSize,
                child: DecoratedBox(
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      begin: Alignment.topCenter,
                      end: Alignment.bottomCenter,
                      colors: [p.buttonTop, p.buttonBottom],
                    ),
                    borderRadius: BorderRadius.circular(StandIns.backSize / 2),
                    border: Border.all(color: p.buttonBorder),
                  ),
                  child: Icon(Icons.more_horiz, color: p.buttonText),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );

  // Brings a section into view: only "Dreams" is built (D110).
  void _jump(GlobalKey? section) {
    final at = section?.currentContext;
    if (at == null) return;
    Scrollable.ensureVisible(at, duration: StandIns.jumpTime, curve: Curves.easeInOut);
  }

  // A read night's four jump buttons, centred, wrapping at large text.
  Widget _jumps(Palette p) {
    Widget jump(Jump label, List<Color> colours, GlobalKey? section) => Semantics(
      button: true,
      child: GestureDetector(
        key: NightPage.jumpKey(label),
        onTap: () => _jump(section),
        child: DecoratedBox(
          decoration: BoxDecoration(
            gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: colours),
            borderRadius: BorderRadius.circular(Spacing.radius),
          ),
          child: Padding(
            padding: StandIns.labelPadding,
            child: Text(label.text(appLanguage), style: TypeRoles.button.style(p.sectionText)),
          ),
        ),
      ),
    );
    final tradition = LightColours.labelTradition;
    final tag = LightColours.tagDream;
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: Spacing.pageSide),
      child: Wrap(
        alignment: WrapAlignment.center,
        spacing: StandIns.jumpGap,
        runSpacing: StandIns.jumpGap,
        children: [
          jump(Jump.dreams, [p.sectionTop, p.sectionBottom], _dreamsLabel),
          jump(Jump.questions, StandIns.jumpQuestions, _questions),
          // A night read with no reading to show has no readings' place to jump to (D194, D195).
          if (_night?.readings?.any((r) => r.kind != ReadingKind.decline) != false) jump(Jump.readings, [tradition.colour!, tradition.colourEnd!], _readingsLabel),
          jump(Jump.reflection, [tag.colour!, tag.colourEnd!], _reflection),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final p = Palette.of(context);
    final n = _night;
    const side = EdgeInsets.symmetric(horizontal: Spacing.pageSide);
    final top = MediaQuery.paddingOf(context).top;
    final read = n != null && widget.read(n);
    final look = n == null
        ? null
        : lookOf(n, read: read, paintings: NightArt.paintings, images: widget.images, personal: _own);
    final query = widget.query;
    final found = n == null || query == null ? null : findIn(n, query);
    // Light time and battery over the header's picture, in both themes (D113);
    // while the page is blank, the app's own theme (D114).
    final overlay = look != null ? SystemUiOverlayStyle.light : statusBarFor(Theme.of(context).brightness);
    final controls = Padding(
      padding: side,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          BackControl(onPressed: () => Navigator.of(context).pop()),
          const Spacer(),
          _menu(p),
        ],
      ),
    );
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: overlay,
      child: Scaffold(
        body: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // The header: the picture from the screen's top, the controls
            // under the status bar, the date at its foot (D110).
            SizedBox(
              height: top + StandIns.headerHeight,
              child: n == null
                  ? Padding(padding: EdgeInsets.only(top: top), child: Align(alignment: Alignment.topCenter, child: controls))
                  : NightArt(
                      look!,
                      overlay: ArtOverlay.header,
                      child: Padding(
                        padding: EdgeInsets.only(top: top),
                        child: Column(
                          // The controls at the top, the date at the foot.
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          crossAxisAlignment: CrossAxisAlignment.stretch,
                          children: [
                            controls,
                            // MP·81 while the night's own painting is made
                            // (D162 item 1), scaled down to its room.
                            if (_making)
                              Flexible(
                                child: Padding(
                                  padding: side,
                                  child: Semantics(
                                    key: NightPage.paintingKey,
                                    liveRegion: true,
                                    child: FittedBox(
                                      fit: BoxFit.scaleDown,
                                      child: Text(
                                        Lines.MP_81.text(appLanguage),
                                        textAlign: TextAlign.center,
                                        style: TypeRoles.button.style(NightArt.over),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            // The date takes the room under the controls and
                            // scales down to it, so a very large text size
                            // never overflows the header (D150: it is 55 pt).
                            Flexible(
                              child: Padding(
                                padding: EdgeInsets.only(
                                  left: Spacing.pageSide,
                                  right: Spacing.pageSide,
                                  bottom: Spacing.nightHeader.bottom,
                                ),
                                child: Semantics(
                                  header: true,
                                  child: FittedBox(
                                    fit: BoxFit.scaleDown,
                                    child: Text(
                                      shownDate(n.date),
                                      textAlign: TextAlign.center,
                                      style: StandIns.headerDate.style(NightArt.over),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
            ),
            if (n != null) ...[
              Expanded(
                // The bubbles keep their own margins from the screen's edges
                // (design-system.md §5); everything else keeps the page's.
                child: ListView(
                  controller: _scroll,
                  // Every part laid out, so a jump reaches a section below
                  // the screen (a night's page is short).
                  scrollCacheExtent: const ScrollCacheExtent.pixels(100000),
                  padding: EdgeInsets.only(
                    top: Spacing.nightHeader.top,
                    // A read night has no foot: its last part keeps clear of
                    // the phone's edge.
                    bottom: !n.hasReading ? 0 : MediaQuery.paddingOf(context).bottom,
                  ),
                  children: [
                    // A read night's jump buttons head the part that scrolls.
                    if (read) ...[_jumps(p), const SizedBox(height: StandIns.gap)],
                    Padding(
                      key: NightPage.dreamsKey,
                      padding: side,
                      child: Align(
                        alignment: Alignment.center,
                        child: SectionLabel(key: _dreamsLabel, Lines.MP_38.text(appLanguage)),
                      ),
                    ),
                    const SizedBox(height: StandIns.gap),
                    for (final (i, d) in n.entries.indexed)
                      if (d case Told(:final text)) ...[
                        DreamBubble(
                          text,
                          bold: found?.entry == i ? found!.span : null,
                          onTap: () => _type((id: n.id, index: i, text: text)),
                        ),
                        const SizedBox(height: StandIns.bubbleGap),
                      ] else if (d case Waiting(:final audio) when _transcribing == audio) ...[
                        Padding(
                          padding: side,
                          child: Semantics(
                            key: NightPage.transcribingKey,
                            liveRegion: true,
                            child: AppLine(Lines.AI_6.text(appLanguage), style: StandIns.voiceApp(p.text)),
                          ),
                        ),
                        const SizedBox(height: StandIns.bubbleGap),
                      ],
                    // What was written in the night's space before it was read stays shown (Q139); an unread night
                    // whose conversation has begun shows it so far (D200).
                    if (!n.hasReading) ..._turns(n, p, side),
                    ..._before(n, p),
                    ..._readings(n, p, side),
                    // The close, below the readings; on a night not read, only what an old one holds.
                    if (n.hasReading || n.close != null) ?_close(n),
                  ],
                ),
              ),
              // Gone once the night is read (Q14).
              if (!n.hasReading)
                SafeArea(
                  top: false,
                  child: Padding(
                    padding: const EdgeInsets.fromLTRB(Spacing.pageSide, StandIns.gap, Spacing.pageSide, StandIns.gap),
                    child: ButtonRow(
                      left: KeyedSubtree(
                        key: NightPage.addKey,
                        child: PlainButton(Lines.MP_29.text(appLanguage), onPressed: () => _type(null)),
                      ),
                      right: KeyedSubtree(
                        key: NightPage.startKey,
                        child: PlainButton(Lines.EM_1.text(appLanguage), onPressed: _start),
                      ),
                    ),
                  ),
                ),
            ],
          ],
        ),
      ),
    );
  }

  // A read night's close, with the means to reply.
  Widget? _close(Night n) {
    final send = widget.send;
    if (send == null) return null;
    return CloseView(
      // Made anew when the night is read, so it opens the night as it then stands.
      key: ValueKey(n.hasReading),
      journal: widget.journal,
      id: widget.id,
      send: send,
      scroll: _scroll,
      atFoot: n.hasReading && !_landing,
      capture: widget.capture,
      recording: widget.recording,
      reflection: _reflection,
    );
  }

  // What was written in a night's space before its readings, as it flowed (C127-I I3).
  List<Widget> _before(Night n, Palette p) {
    final before = n.before;
    if (before == null || widget.send == null) return const [];
    return flowOf(
      p,
      writes: before.writes,
      reflections: before.reflections,
      dreams: n.dreams,
      sent: [for (final w in before.writes) w.text],
      before: true,
    );
  }

  // The conversation so far, in order: a night begun before version 7's turns, then each round, the app's questions
  // and the dreamer's answer in a bubble (D164 item 2; an unread night's, D200). None where it has begun none.
  List<Widget> _turns(Night n, Palette p, EdgeInsets side) {
    final old = n.opening?.turns ?? const <Turn>[];
    Widget round(int i, List<String> questions, String? acknowledgement) => KeyedSubtree(
          key: NightPage.turnKey(i),
          child: KeyedSubtree(
            key: i == 0 ? _questions : null,
            child: RoundTurn(questions, acknowledgement: acknowledgement),
          ),
        );
    List<Widget> answered(String? words) => [
          if (words != null && words.isNotEmpty) ...[
            const SizedBox(height: StandIns.gap),
            DreamBubble(words, onTap: () {}),
          ],
        ];
    return [
      for (final (i, t) in old.indexed) ...[
        // A stored stance or asking turn with no composed line shows no line (the opening's W3 and W4 are retired);
        // the dreamer's own answer to it still shows.
        if (t.kind == TurnKind.round) ...[
          const SizedBox(height: Spacing.turnApp),
          round(i, t.questions, t.acknowledgement),
        ] else if (lineOf(t, appLanguage).isNotEmpty) ...[
          const SizedBox(height: Spacing.turnApp),
          Padding(
            key: NightPage.turnKey(i),
            padding: side,
            child: AppLine(key: i == 0 ? _questions : null, lineOf(t, appLanguage), style: StandIns.voiceApp(p.text)),
          ),
        ],
        ...answered(t.answer),
      ],
      for (final (i, r) in (n.talk?.rounds ?? const <Round>[]).indexed) ...[
        const SizedBox(height: Spacing.turnApp),
        round(old.length + i, r.questions, null),
        ...answered(r.answer),
      ],
    ];
  }

  // Under the dreams: a read night's conversation, then its readings (MP·20, "The Readings", each reading), the
  // passage across and the questions back.
  List<Widget> _readings(Night n, Palette p, EdgeInsets side) {
    if (n.readings case final kept?) {
      // No decline ever shows (D195): one a stored night holds is left out, and nothing marks its place.
      final readings = kept.where((r) => r.kind != ReadingKind.decline).toList();
      // No reading at all (head's message 42 item 3, D194): the readings' place shows nothing, no line, label or
      // decline, and nothing says the dream held nothing. The night is then unread, its turns shown above.
      if (readings.isEmpty) return const [];
      final alongside = n.talk?.alongside;
      return [
        ..._turns(n, p, side),
        const SizedBox(height: Spacing.turnApp),
        Padding(padding: side, child: AppLine(Lines.MP_20.text(appLanguage), style: StandIns.voiceApp(p.text))),
        const SizedBox(height: StandIns.gap),
        Padding(
          key: NightPage.readingsKey,
          padding: side,
          child: Align(
            alignment: Alignment.center,
            child: SectionLabel(key: _readingsLabel, Lines.MP_36.text(appLanguage)),
          ),
        ),
        const SizedBox(height: Spacing.labelReadings),
        for (final (i, r) in readings.indexed) ...[
          ReadingBubble(
            key: NightPage.readingKey(i),
            label: readingLabel(r, appLanguage),
            dreamLabel: dreamLabel(r, n.dreams.length, appLanguage),
            text: readingText(r),
          ),
          const SizedBox(height: StandIns.bubbleGap),
        ],
        if (alongside != null && alongside.across.isNotEmpty) ...[
          const SizedBox(height: Spacing.turnApp),
          Padding(
            padding: side,
            child: Align(alignment: Alignment.center, child: SectionLabel(acrossHeading(appLanguage))),
          ),
          const SizedBox(height: Spacing.labelReadings),
          Padding(
            key: NightPage.acrossKey,
            padding: side,
            child: AppLine(alongside.across, style: StandIns.voiceApp(p.text)),
          ),
        ],
        if (alongside != null && alongside.back.isNotEmpty) ...[
          const SizedBox(height: Spacing.turnApp),
          KeyedSubtree(key: NightPage.backKey, child: NumberedQuestions(alongside.back)),
        ],
      ];
    }
    return const [];
  }
}

/// What the app said at a turn of a night begun before the rounds, in [lang]: its composed line, or the stand-in for
/// its kind that still shows (W1; W5 naming the bridge's image). W3 and W4 retire from the screens (head's message
/// 74): a stored stance or asking turn without a composed line shows nothing, the empty string.
String lineOf(Turn turn, Lang lang) =>
    turn.line ??
    switch (turn.kind) {
      TurnKind.stoodOut => Lines.W1.text(lang),
      TurnKind.stance || TurnKind.asking => '',
      TurnKind.bridge => Lines.W5(pointedImage: turn.image!).text(lang),
      // A question always has its line (Turn); a round shows its questions numbered, never one line.
      TurnKind.question || TurnKind.round => throw StateError('question'),
    };
