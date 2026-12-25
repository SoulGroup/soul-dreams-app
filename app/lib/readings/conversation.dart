// What a turn of a night sends (D213; docs/plans/one-conversation.md §2): the
// confirmed account, any word that returns from an earlier night with its
// dates, everything asked, answered, read and written so far, and what comes
// next. No id, night's date or Life Context (R4, D205). A night read before
// version 7 is told from what it holds (Q138).
import '../journal/night.dart';
import '../journal/returning.dart';

/// The frame's own words for what comes next.
const wantAskOrRead = 'ask or read'; // not-dreamer-facing: the frame's own word for what comes next
const wantRead = 'read';
const wantReply = 'reply';

/// The places of the twelve traditions; a stored reading outside them is not
/// sent.
const traditions = 12;

/// The next turn's want: questions or readings while fewer than three rounds
/// have been asked and Interpret Now has not been chosen.
String wantNext(Talk talk) => talk.now || talk.rounds.length >= maxRounds ? wantRead : wantAskOrRead;

// An old opening's answered rounds, as said.
List<Map<String, Object>> _openingSaid(Night n) => [
      for (final t in n.opening?.turns ?? const <Turn>[])
        if (t.kind == TurnKind.round && t.answer != null) {'questions': t.questions, 'answer': t.answer!},
    ];

Map<String, Object>? _readingsSaid(Night n) {
  final readings = [
    for (final r in n.readings ?? const <Reading>[])
      if (r.kind != ReadingKind.decline && r.lens < traditions) {'lens': r.lens, 'text': r.text},
  ];
  if (readings.isEmpty) return null;
  final alongside = n.talk?.alongside;
  return {'readings': readings, 'across': alongside?.across ?? '', 'back': alongside?.back ?? const <String>[]};
}

// What was written on the night before this version, and the app's words to
// it, in time order.
List<Map<String, Object>> _closeSaid(Night n) {
  final timed = <(DateTime, int, Map<String, Object>)>[];
  void write(DateTime at, String text) => timed.add((at, 0, {'write': text}));
  void reply(Reflection r) {
    if (r.text case final text?) timed.add((r.at, 1, {'reply': text}));
  }

  for (final w in n.before?.writes ?? const <Write>[]) {
    write(w.at, w.text);
  }
  (n.before?.reflections ?? const <Reflection>[]).forEach(reply);
  for (final w in n.close?.writes ?? const <Write>[]) {
    write(w.at, w.text);
  }
  [...?n.close?.reflections, ...?n.close?.responses].forEach(reply);
  timed.sort((a, b) {
    final at = a.$1.compareTo(b.$1);
    return at != 0 ? at : a.$2.compareTo(b.$2);
  });
  return [
    // The answer to the older invitation came first and carries no time.
    for (final a in n.close?.asked ?? const <Asked>[])
      if (a.answer case final words?) {'write': words},
    for (final t in timed) t.$3,
  ];
}

/// Everything said on [night] so far, in order.
List<Map<String, Object>> saidOf(Night night) {
  final talk = night.talk;
  return [
    ..._openingSaid(night),
    for (final r in talk?.rounds ?? const <Round>[])
      if (r.answer case final answer?) {'questions': r.questions, 'answer': answer},
    ?_readingsSaid(night),
    if (night.hasReading) ..._closeSaid(night),
    for (final a in talk?.after ?? const <After>[]) {a.reply ? 'reply' : 'write': a.text},
  ];
}

/// One turn's request.
Map<String, Object?> turnRequest(Night night, String want, List<Returning> returning) => {
      'lang': night.lang.name,
      'dreams': night.dreams,
      'returning': returningJson(returning),
      'said': saidOf(night),
      'want': want,
    };

/// The mirror's request: the night's language and its dreams in words.
Map<String, Object?> mirrorRequest(Night night) => {'lang': night.lang.name, 'dreams': night.dreams};
