// The journal's operations, on the store (D56; D58). Plain Dart: the
// pages call these and decide nothing themselves.
//
// - A Save of new text makes a new dream (P2). The first Save makes the
//   night, and an empty Save keeps nothing (P10).
// - An edit replaces a dream's text. An emptied dream disappears and the
//   night's other dreams remain (D58 Q3); a night left with no dream is
//   deleted, as a deletion deletes it (P10).
// - The two consents and the settings (D103; D122; D125) are kept and read
//   here. When the journal is deleted, they go with it, and `consentGone`
//   tells the app, which returns to its start (D110).
// - A dream is told in words or waits as a recording (D93 Q2); a dream's
//   index counts both, and a waiting one is never edited. A Save puts the
//   recordings its screen left waiting after its words, in order; a Save
//   with nothing typed but a recording waiting keeps it (D93 Q7).
// - Life Context's kept sentences (C159-I item 1; D131): kept from a piece
//   of the dreamer's words said in a night, sentence by sentence, each with
//   the day it was said; edited (only the kept copy, D131 item 2), deleted
//   one by one, several, or all; and swept when past the Recent window.
//   Whether Life Context is on is decided above (`LifeContext`), not here.
// - A read night's personal painting (D162 item 3), and how many of its
//   tries failed, kept beside it and deleted with it.
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter/foundation.dart' show ValueListenable, ValueNotifier, listEquals;

import '../life_context/kept.dart';
import '../life_context/sentences.dart';
import '../settings/consents.dart';
import '../settings/settings.dart';
import '../words/lines.g.dart' show Lang;
import 'journal_store.dart';
import 'night.dart';
import 'night_rules.dart';

final class Journal {
  Journal(this._store, {this.zone = const PhoneZone(), DateTime Function()? now, this.random})
      : _now = now ?? (() => DateTime.now().toUtc());

  final JournalStore _store;
  final Zone zone;
  final DateTime Function() _now;

  /// The source of new nights' ids; the system's secure one when null.
  final Random? random;

  /// Now, in UTC.
  DateTime now() => _now();

  /// Every night, newest first recording first.
  Future<List<Night>> newestFirst() async => (await _store.nights()).reversed.toList();

  /// The night with [id], or null.
  Future<Night?> night(String id) async {
    for (final n in await _store.nights()) {
      if (n.id == id) return n;
    }
    return null;
  }

  /// Where a typing screen opened now from the journal saves.
  Future<Target> targetNow() async => targetAt(await _store.nights(), _now());

  /// Saves [text] as a new dream at [target], and after it the recordings
  /// [waiting] for their words. Returns whether anything was kept.
  Future<bool> addDream(Target target, String text, Lang lang, {List<Waiting> waiting = const []}) async =>
      await addDreamTo(target, text, lang, waiting: waiting) != null;

  /// As [addDream], giving the id of the night the dream landed in, null
  /// when nothing was kept (D170 item 1: the typing screen starts the
  /// interpretation of that night).
  Future<String?> addDreamTo(Target target, String text, Lang lang, {List<Waiting> waiting = const []}) async {
    final added = <Dream>[if (!isEmptyText(text)) Told(text), ...waiting];
    if (added.isEmpty) return null;
    switch (target) {
      case NewNight(:final begun):
        final id = newNightId(random);
        await _store.save(Night(
          id: id,
          firstRecorded: begun,
          date: dateOf(begun, zone),
          closes: closesAfter(begun, zone),
          lang: lang,
          entries: added,
        ));
        return id;
      case IntoNight(:final id):
        // One turn of the store's queue: a delete cannot fall between
        // the read and the write, nor another Save lose this one (D61).
        final there = await _store.update(id, (n) => n.withEntries([...n.entries, ...added]));
        return there ? id : null;
    }
  }

  /// Replaces dream [index] of night [id] with [text], and puts the
  /// recordings [waiting] for their words after it (at the night's end if
  /// that dream is gone). The index counts every dream, told or waiting; a
  /// waiting one is never replaced. With [was], the dream's words when its
  /// screen opened: if words that came for a recording moved it meanwhile
  /// (D94), it is found by them. Returns whether the night was there to
  /// change (D96 Q3).
  Future<bool> editDream(String id, int index, String text, {List<Waiting> waiting = const [], String? was}) {
    return _store.update(id, (n) {
      final entries = [...n.entries];
      var at = entries.length;
      if (was != null && !(index >= 0 && index < entries.length && entries[index] == Told(was))) {
        index = _nearest(entries, Told(was), index);
      }
      if (index >= 0 && index < entries.length && entries[index] is Told) {
        if (isEmptyText(text)) {
          entries.removeAt(index);
          at = index;
        } else {
          entries[index] = Told(text);
          at = index + 1;
        }
      }
      entries.insertAll(at, waiting);
      if (entries.isEmpty) return null;
      return listEquals(entries, n.entries) ? n : n.withEntries(entries);
    });
  }

  // The place of [dream] in [entries] nearest [near], the lower when two are
  // as near; -1 when it is not there. Equal words in two dreams must not send
  // an edit to the wrong one (D96).
  static int _nearest(List<Dream> entries, Dream dream, int near) {
    var best = -1;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i] != dream) continue;
      if (best < 0 || (i - near).abs() < (best - near).abs()) best = i;
    }
    return best;
  }

  /// Keeps [readings] in night [id], which is then read (D155 item 2), with
  /// the [opening] they were read with (D164 item 2), their calls' [usage]
  /// where kept (head's message 34) and the [band] fixed with them (D171); a
  /// night already read keeps its first, band and all. An opening or calls
  /// not given are the ones already kept in the night, never erased; an
  /// opening still at its mirror is no part of a read night and is dropped.
  /// What was written before stays as it was. Returns whether the night was
  /// there.
  Future<bool> keepReadings(String id, List<Reading> readings,
          {Opening? opening, List<ModelUsage>? usage, Band? band}) =>
      _store.update(
          id,
          (n) => n.readings == null
              ? n.withOpening(opening ?? (n.opening?.mirror == null ? n.opening : null)).withReadings(readings, usage: usage ?? n.usage, band: band)
              : n);

  /// Keeps [talk] as unread night [id]'s conversation, null to drop it, with
  /// the calls' [usage] where kept; with [dreams], the mirror is confirmed,
  /// [was] the told dreams it was built from, as [keepOpening] does it. An
  /// opening stopped at its mirror before version 7 stays stored. A night
  /// with a reading keeps what it was read with. Returns whether the night
  /// was there.
  Future<bool> keepTalk(String id, Talk? talk, {List<ModelUsage>? usage, List<String>? dreams, List<String>? was}) =>
      _store.update(id, (n) {
        if (n.hasReading) return n;
        final entries = dreams == null
            ? n.entries
            : [
                for (final d in dreams)
                  if (!isEmptyText(d)) Told(d),
                ..._arrived(n.entries, was),
                ...n.entries.whereType<Waiting>(),
              ];
        if (entries.isEmpty) return null;
        return n.withTalk(talk, usage: usage, entries: entries);
      });

  /// Keeps [readings] and their conversation [talk] in night [id], which is
  /// then read; a night already holding a reading keeps its first. An opening
  /// still at its mirror is no part of a read night and is dropped. Returns
  /// whether the night was there.
  Future<bool> keepRead(String id, List<Reading> readings, Talk talk, {List<ModelUsage>? usage}) => _store.update(
      id,
      (n) => n.hasReading
          ? n
          : n.withTalk(talk,
              // A night that held only declines keeps them, before what it gets now (version 7).
              readings: [...?n.readings, ...readings], usage: usage, dropOpening: n.opening?.mirror != null));

  /// Keeps [talk] as read night [id]'s conversation: what was written after
  /// its readings, and the replies. Returns whether it was kept: a night
  /// gone, or not read, keeps nothing; nor does a conversation that does not
  /// extend what was written before, so a late one never undoes a write.
  Future<bool> keepAfter(String id, Talk talk, {List<ModelUsage>? usage}) async {
    var kept = false;
    final there = await _store.update(id, (n) {
      kept = n.hasReading && _begins(talk.after, n.talk?.after ?? const []);
      return kept ? n.withTalk(talk, usage: usage) : n;
    });
    return there && kept;
  }

  /// Keeps [close] as read night [id]'s close (D171), replacing the one
  /// before, nothing else changed. Returns whether it was kept: a night gone,
  /// or not read, keeps nothing and its file is untouched; so does a close
  /// that does not extend the one kept (D91 review): a close passed late
  /// never undoes what the dreamer already did.
  Future<bool> keepClose(String id, Close close) async {
    var kept = false;
    final there = await _store.update(id, (n) {
      kept = n.readings != null && _extends(n.close, close);
      return kept ? n.withClose(close) : n;
    });
    return there && kept;
  }

  // Whether [next] extends [was]: its invitations, writes and reflections
  // begin with the kept ones unchanged, save that the last invitation, while
  // it waits (not met), may gain its answer; `added` stays once set; `met`
  // never goes back to false; `last` never moves back. Any close extends
  // none.
  static bool _extends(Close? was, Close next) {
    if (was == null) return true;
    if (!_begins(next.writes, was.writes) || !_begins(next.reflections, was.reflections)) return false;
    if (next.asked.length < was.asked.length) return false;
    for (final (i, a) in was.asked.indexed) {
      final b = next.asked[i];
      final answered = !was.met && i == was.asked.length - 1 && a.answer == null && b.line == a.line;
      if (b != a && !answered) return false;
    }
    if (was.added != null && next.added != was.added) return false;
    if (was.met && !next.met) return false;
    return !next.last.isBefore(was.last);
  }

  static bool _begins<T>(List<T> list, List<T> start) =>
      list.length >= start.length && listEquals(list.sublist(0, start.length), start);

  /// Keeps [before], what was written in unread night [id]'s space (D171).
  /// A read night keeps the before it was read with (C127-I I3). Returns
  /// whether it was kept: a night gone, or read, keeps nothing; nor does a
  /// before that does not extend the one kept: a stale one never drops or
  /// changes a write. Null is kept only where none is.
  Future<bool> keepBefore(String id, Before? before) async {
    var kept = false;
    final there = await _store.update(id, (n) {
      kept = n.readings == null && _extendsBefore(n.before, before);
      return kept ? n.withBefore(before) : n;
    });
    return there && kept;
  }

  // Whether [next] extends [was]: its writes and reflections begin with the
  // kept ones unchanged. Anything extends none; none extends nothing kept.
  static bool _extendsBefore(Before? was, Before? next) {
    if (was == null) return true;
    if (next == null) return false;
    return _begins(next.writes, was.writes) && _begins(next.reflections, was.reflections);
  }

  /// Keeps [opening] in unread night [id] (D164 item 2), null to drop it,
  /// with the calls' [usage] where kept; with [dreams], the mirror is
  /// confirmed: the night's told dreams become [dreams], its waiting
  /// recordings after them in their order, a blank one kept by no one and a
  /// night left with nothing gone (P10). [was] is the told dreams the mirror
  /// was built from: a told dream in the night that is not one of them
  /// arrived since (a recording's words, D166), and is kept after the
  /// corrected dreams, before the recordings still waiting. A read night
  /// keeps the opening it was read with. [seed], where given, becomes the
  /// night's seed if it has none (it keeps its first). Returns whether the
  /// night was there.
  Future<bool> keepOpening(String id, Opening? opening,
          {List<ModelUsage>? usage, List<String>? dreams, List<String>? was, int? seed}) =>
      _store.update(id, (n) {
        if (n.readings != null) return n;
        final entries = dreams == null
            ? n.entries
            : [
                for (final d in dreams)
                  if (!isEmptyText(d)) Told(d),
                ..._arrived(n.entries, was),
                ...n.entries.whereType<Waiting>(),
              ];
        if (entries.isEmpty) return null;
        // The night's seed: the first given is kept, never another (head's message 50, item 5).
        final kept = seed == null ? n : n.withSeed(seed);
        return kept.withEntries(entries).withOpening(opening, usage: usage);
      });

  // The told dreams of [entries] that are not among [was], each of [was]
  // counted once: what arrived since the mirror was built.
  static List<Told> _arrived(List<Dream> entries, List<String>? was) {
    if (was == null) return const [];
    final left = [...was];
    return [
      for (final t in entries.whereType<Told>())
        if (!left.remove(t.text)) t,
    ];
  }

  /// Night [id]'s personal painting, or null while it has none (D162).
  Future<Uint8List?> painting(String id) => _store.painting(id);

  /// Every night's personal painting, by the night's id.
  Future<Map<String, Uint8List>> paintings() => _store.paintings();

  /// Keeps night [id]'s personal painting. Returns whether the night was
  /// there: a night deleted meanwhile keeps nothing.
  Future<bool> keepPainting(String id, Uint8List jpeg) => _store.keepPainting(id, jpeg);

  /// How many of night [id]'s paintings failed (D162 item 2).
  Future<int> paintTries(String id) => _store.paintTries(id);

  /// Counts one more failed painting of night [id].
  Future<bool> countPaintTry(String id) => _store.countPaintTry(id);

  /// Deletes the night, and everything of it (X11).
  Future<void> delete(String id) => _store.delete(id);

  Future<bool> firstUseSeen() => _store.firstUseSeen();

  Future<void> markFirstUseSeen() => _store.markFirstUseSeen();

  /// The consents answered in onboarding, or null when none is kept.
  Future<Consents?> consents() => _store.consents();

  /// Keeps the consents (D122).
  Future<void> keepConsents(Consents consents) => _store.keepConsents(consents);

  /// The settings kept, or null when none is.
  Future<Settings?> settings() => _store.settings();

  /// Keeps the settings (D122).
  Future<void> keepSettings(Settings settings) => _store.keepSettings(settings);

  /// The kept sentences, in the order kept.
  Future<List<Kept>> kept() => _store.kept();

  /// Keeps the sentences of [text], said now in night [night], word for
  /// word. Returns how many were kept: none when that night is gone.
  Future<int> keep(String night, String text) async {
    final day = dateOf(_now(), zone);
    final add = [for (final s in sentencesOf(text)) Kept(id: newKeptId(random), night: night, day: day, text: s)];
    return await _store.addKept(night, add) ? add.length : 0;
  }

  /// Replaces kept sentence [id]'s words with [text]; nothing but spaces
  /// deletes it. The night's own text never changes (D131 item 2).
  Future<void> editKept(String id, String text) => _store.changeKept(
    (kept) => [
      for (final k in kept)
        if (k.id != id) k else if (!isEmptyText(text)) k.withText(text.trim()),
    ],
  );

  /// Deletes the kept sentences [ids].
  Future<void> deleteKept(Set<String> ids) =>
      _store.changeKept((kept) => [for (final k in kept) if (!ids.contains(k.id)) k]);

  /// Deletes every kept sentence.
  Future<void> deleteAllKept() => _store.deleteKept();

  /// Deletes the kept sentences past the Recent window of [length] today.
  /// Returns how many went.
  Future<int> sweepKept(LifeContextLength length) async {
    final today = dateOf(_now(), zone);
    var gone = 0;
    await _store.changeKept((kept) {
      final rest = [for (final k in kept) if (inWindow(k, today, length)) k];
      gone = kept.length - rest.length;
      return rest;
    });
    return gone;
  }

  /// Moves on each time the journal is deleted, the consents with it: the
  /// app returns to its start (D110).
  ValueListenable<int> get consentGone => _consentGone;
  final _consentGone = ValueNotifier<int>(0);

  /// Deletes the whole journal, the consents, the settings and the first-use
  /// flag with it (X11; D54). Then the app returns to its start (D110).
  Future<void> deleteAll() async {
    await _store.deleteAll();
    _consentGone.value++;
  }
}
