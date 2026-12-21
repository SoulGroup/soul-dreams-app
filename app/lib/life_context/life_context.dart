// Life Context while the journal is open (C159-I item 1; D110; D127; D128;
// D131; D134), in plain Dart: whether it is on, what its page shows, and what
// the dreamer does there. On is consent (b), the Life Context row (MP·83):
// Off PAUSES it (D134): nothing new is kept (a capture keeps nothing) and the
// readings may not use what is kept (`words` gives none while Off), but nothing is deleted, and
// On again brings everything back as it was. While On, `words` gives the kept sentences with their days to a read
// night's N, U-read and V only (kept_words.dart; head's message 73).
//
// - The page shows what is kept, On or Off: the Recent list, every kept
//   sentence inside the window (MP·84), newest first, and the Kept longer
//   list, empty until its rule exists (D131 item 5).
// - The sweep (D131 item 4; D134 item 2): sentences past the window are
//   deleted when the journal opens, when the app comes back, and at each
//   local midnight while it is open, On or Off.
// - A change that cannot be done logs a code and the page shows what is
//   kept; nothing here carries a sentence into a log (R3).
import 'dart:async';

import 'package:flutter/foundation.dart';

import '../core/safe_log.dart';
import '../journal/journal.dart';
import '../journal/night_rules.dart';
import '../settings/consents.dart';
import '../settings/settings.dart';
import '../settings/settings_controller.dart';
import '../words/lines.g.dart' show Lang;
import 'kept.dart';
import 'kept_words.dart';

final class LifeContext extends ChangeNotifier {
  LifeContext(this._journal, this._settings);

  final Journal _journal;
  final SettingsController _settings;
  Timer? _midnight;

  /// Whether Life Context is on: consent (b) is given.
  bool get on => _settings.consents.given(Consent.lifeContext);

  /// The Recent window as set (MP·84).
  LifeContextLength get length => _settings.settings.length;

  /// Keeps the sentences of [text], said now in night [night], when Life
  /// Context is on. Returns how many were kept. Nothing calls it yet: its
  /// sources come with Questions and Reflection.
  Future<int> capture(String night, String text) async {
    if (!on) return 0;
    try {
      final n = await _journal.keep(night, text);
      if (n > 0) notifyListeners();
      return n;
    } on Object {
      SafeLog.event(LogEvent.keptKeepFailed);
      return 0;
    }
  }

  /// The Recent list: every kept sentence inside the window today, newest
  /// first. While Off the list is the same: Off only pauses (D134).
  Future<List<Kept>> recent() async {
    final today = dateOf(_journal.now(), _journal.zone);
    return newestFirst([for (final k in await _journal.kept()) if (inWindow(k, today, length)) k]);
  }

  /// The Kept longer list: empty until its rule exists (D131 item 5).
  List<Kept> get longer => const [];

  /// The kept words a request for night [tonight] may carry (kept_words.dart): the Recent list and the Kept longer
  /// list, tonight's own night left out; none while Off, or when Off came while they were read (D134). Only N's,
  /// U-read's and V's requests take them.
  Future<List<Map<String, Object>>> words({required String tonight, required Lang lang}) async {
    if (!on) return const [];
    final recent = await this.recent();
    if (!on) return const [];
    return keptWordsOf(
      [...recent, ...longer],
      tonight: tonight,
      today: dateOf(_journal.now(), _journal.zone),
      lang: lang,
    );
  }

  /// Deletes what is past the window, On or Off (D134 item 2).
  Future<void> sweep() async {
    try {
      final gone = await _journal.sweepKept(length);
      if (gone > 0) SafeLog.event(LogEvent.keptExpired, [gone]);
    } on Object {
      SafeLog.event(LogEvent.keptDeleteFailed);
    }
  }

  /// Sweeps now, and again at each local midnight while the journal is open.
  void start() {
    unawaited(sweep());
    _schedule();
  }

  void _schedule() {
    _midnight?.cancel();
    final now = _journal.now();
    final w = _journal.zone.wall(now);
    final next = _journal.zone.instantAt(w.year, w.month, w.day + 1, 0);
    _midnight = Timer(next.difference(now), () {
      unawaited(sweep());
      _schedule();
    });
  }

  /// The app came back: a day may have passed.
  void resumed() => unawaited(sweep());

  /// Replaces sentence [id]'s words with [text]: the kept copy only (D131
  /// item 2); nothing but spaces deletes it.
  Future<void> edit(String id, String text) => _change(() => _journal.editKept(id, text), LogEvent.keptKeepFailed);

  /// Deletes the sentences [ids].
  Future<void> delete(Set<String> ids) => _change(() => _journal.deleteKept(ids), LogEvent.keptDeleteFailed);

  /// Deletes every kept sentence: Delete all, and the Recent list while the
  /// Kept longer list is empty.
  Future<void> deleteAll() => _change(_journal.deleteAllKept, LogEvent.keptDeleteFailed);

  Future<void> _change(Future<void> Function() change, LogEvent failed) async {
    try {
      await change();
    } on Object {
      SafeLog.event(failed);
    }
    notifyListeners();
  }

  @override
  void dispose() {
    _midnight?.cancel();
    super.dispose();
  }
}
