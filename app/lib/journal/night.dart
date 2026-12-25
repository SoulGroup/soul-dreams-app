// A night as the journal keeps it on the phone (D49 b; R11), and its
// file format. Which fields a night holds is settled with Product's
// answers; until the format first reaches the founder app it may change
// freely (D49, O5). After that, any change is a storage change
// (docs/workflow.md, "On-phone storage changes"). Version 2 (D92, D93
// Q2): a dream may be a recording that waits on the phone to be turned
// into text. Version 3 (D155 item 2): a read night holds its readings,
// an unread one null; and, beside them, each model call's counts and cost
// (head's message 34), in the builds that keep them, else null. Version 4
// (D164 item 2): the night holds its opening (the mirror being corrected,
// then each turn asked and the dreamer's answer to it), null before Start
// Interpretation and after a failed one, and, while the mirror is open, the
// told dreams it was built from (D168; a version-4 file without them still
// reads); the calls may sit beside an
// opening as well as beside readings. Version 5 (D171; close-spec §2): each
// reading has its kind (a reading, the arc, a decline); a read night holds
// its band (the press, the series question, the cap note) and its close
// (what was asked and answered, the space's writes, the reflections, the
// marks, when it was added and last touched); and any night, what was
// written before the readings. None of these holds a count, a presence
// figure, a status shown, or anything about distress. Version 6 (the
// orchestration, D182, D183; its questions 10 and 11): a reading holds its
// why-line, which W12 heads, and an arc may follow three readings; the
// opening holds the six lines D composed with the mirror and what our
// server's next opening call needs (its state, kept whole and read by
// nothing on the phone); and the night holds its seed, drawn once on the
// phone (head's message 50, item 5). Version 1 to 5 files still read, with what they
// did not hold null and each reading a reading. Version 7 (D213; the one
// conversation) adds one field, the night's conversation (talk.dart), null
// until one begins; a night read with no reading among what it holds may be
// read again, its declines kept before the new readings. Versions 1 to 6 are
// written as version 7 when next saved.
import 'dart:convert';
import 'dart:math';

import 'package:flutter/foundation.dart';

import '../words/lines.g.dart' show Lang;
import 'talk.dart';

export 'talk.dart';

/// The file format's version, written in every night's file.
const formatVersion = 7;

/// The versions before it, still read (docs/workflow.md (c)).
const _firstVersion = 1;
const _secondVersion = 2;
const _thirdVersion = 3;
const _fourthVersion = 4;
const _fifthVersion = 5;
const _sixthVersion = 6;

/// At most three readings a night (L3), besides the arc, which may follow
/// them (Lens Practice §9; the orchestration, D183).
const maxReadings = 3;

final _id = RegExp(r'^[0-9a-f]{32}$');
const _waitingKeys = {'waiting', 'from'};
final _date = RegExp(r'^(\d{4})-(\d{2})-(\d{2})$');
const _keys = {'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams'};
const _readKeys = {..._keys, 'readings', 'usage'};
const _openingKeys = {..._readKeys, 'opening'};
const _closeKeys = {..._openingKeys, 'band', 'close', 'before'};
const _seedKeys = {..._closeKeys, 'seed'};
const _talkKeys = {..._seedKeys, 'talk'};

/// The largest seed a night holds: 32 bits.
const maxSeed = 0xFFFFFFFF;
const _readingKeys = {'lens', 'text'};
const _kindKeys = {..._readingKeys, 'kind'};
const _whyKeys = {..._kindKeys, 'why'};
const _bandKeys = {'press', 'pressFailed', 'series', 'cap'};
const _seriesKeys = {'lens', 'text'};
const _closedKeys = {'asked', 'met', 'writes', 'reflections', 'marks', 'added', 'last'};
const _askedKeys = {'kind', 'line', 'answer'};
const _writeKeys = {'text', 'at'};
const _reflectionKeys = {'text', 'quotes', 'at', 'closedSet'};
const _quoteKeys = {'source', 'start', 'end'};
const _sourceKeys = {'list', 'index'};
const _markKeys = {'reading', 'start', 'end'};
const _beforeKeys = {'writes', 'reflections'};
const _openKeys = {'mirror', 'built', 'turns', 'now', 'lines', 'state'};
const _linesKeys = {'W1', 'W3', 'W4', 'MP21', 'MP22', 'W17'};
const _serverLinesKeys = {'MP21'};
const _turnKeys = {'kind', 'line', 'image', 'answer'};
// A round's turn also holds its questions (the night's new shape; a file's other turns do not).
const _roundKeys = {..._turnKeys, 'questions'};
const _roundOptional = {'kinds', 'acknowledgement'};
/// The kinds a round's question may have (E's output): kept so each answer is kept as what it is.
const questionKinds = {
  'stood_out', 'figure', 'feeling', 'detail', 'image', 'follow_up', 'returning', 'stance', 'session_asking', 'asking',
  'bridge', 'danger_room',
};

/// The keys the server's opening state holds today (server/src/opening-live.ts, STATE_KEYS). The phone does not read
/// the state's content; it only keeps it whole and sends it back, and it knows a state of another set of keys is one
/// the server now refuses (head's message 75: a night begun under the old turn kinds restarts at its mirror).
const openingStateKeys = {'chosen', 'images', 'judged', 'shape', 'stop'};
// A close may hold its reflective questions and the responses to the answers (each response answers one write; the
// two keys come together), where the plain possibility was offered or its absence was recorded (one optional key), and
// how many times the questions were asked for.
const _questionedKeys = {..._closedKeys, 'questions', 'responses'};
const _triedKey = 'questionsTries';
const _groundingKey = 'grounding';

/// How many times the close's questions may be asked for: once when the close is met, once more on a later open
/// when the first never came back (D206).
const maxQuestionsTries = 2;
const _usageKeys = {'step', 'model', 'input', 'output', 'cacheRead', 'cacheWrite', 'cost'};

/// A new night's id: 128 bits from the system's secure source, as 32 hex
/// digits. It names a file on the phone and is never sent anywhere (R4).
String newNightId([Random? random]) {
  final r = random ?? Random.secure();
  return [for (var i = 0; i < 16; i++) r.nextInt(256).toRadixString(16).padLeft(2, '0')].join();
}

/// The longest a night stays open after its first recording: the next 21:00
/// is at most 25 hours on, across a clock change (D61). A file that says
/// more is damaged.
const maxOpen = Duration(hours: 26);

/// A calendar date, as the phone showed it at the first recording.
typedef NightDate = ({int year, int month, int day});

// A real day its file can hold: four digits of year, a month and a day
// that exist. The constructor and decodeNight share it, so every night
// that can be made reads back after a save.
bool _isDay(int y, int m, int d) {
  if (y < 0 || y > 9999) return false;
  final check = DateTime.utc(y, m, d);
  return check.year == y && check.month == m && check.day == d;
}

/// One of a night's dreams, in order: told in words, or a recording that
/// waits to be turned into text (D93 Q2).
sealed class Dream {
  const Dream();
}

/// A dream in the dreamer's words.
final class Told extends Dream {
  const Told(this.text);

  final String text;

  @override
  bool operator ==(Object other) => other is Told && other.text == text;

  @override
  int get hashCode => text.hashCode;
}

/// A recording kept on the phone until its words come (D92, D94): its
/// audio's id, and how many bytes from its start are already in words
/// (always whole samples, so even).
final class Waiting extends Dream {
  Waiting(this.audio, [this.from = 0]) {
    if (!_id.hasMatch(audio)) throw ArgumentError('audio');
    if (from < 0 || from.isOdd) throw ArgumentError('from');
  }

  final String audio;
  final int from;

  @override
  bool operator ==(Object other) => other is Waiting && other.audio == audio && other.from == from;

  @override
  int get hashCode => Object.hash(audio, from);
}

/// What a reading is (D171): a reading, the arc (at most one, last), or a
/// tradition's decline. A file before version 5 holds only readings.
enum ReadingKind { reading, arc, decline }

/// One of a read night's readings, as our server gave it (head's message
/// 33): its tradition, as its place among the lens labels (W13), its
/// words, its [kind], and (from version 6, D183) its why-line, which W12
/// heads, or null where it has none (a stand-in; a decline with no paragraph).
final class Reading {
  Reading(this.lens, this.text, {this.kind = ReadingKind.reading, this.why, this.dream, List<String> concepts = const []})
      : concepts = List.unmodifiable(concepts) {
    if (lens < 0) throw ArgumentError('lens');
    if (dream != null && dream! < 0) throw ArgumentError('dream');
    if (text.isEmpty) throw ArgumentError('text');
    if (why != null && why!.trim().isEmpty) throw ArgumentError('why');
    if (concepts.any(_blank)) throw ArgumentError('concepts');
  }

  final int lens;
  final String text;
  final ReadingKind kind;
  final String? why;

  /// The dream the reading is about, counted from 0 in the night's dreams; null where the server named none
  /// (an arc, an older night's reading). A one-dream night shows none whatever it holds.
  final int? dream;

  /// The names of the concepts the reading listed (head's message 73): hidden, never shown, kept with the reading only
  /// to be sent back to V's and U-read's floors; none on a night read before they came and on a stand-in's reading.
  final List<String> concepts;

  @override
  bool operator ==(Object other) =>
      other is Reading &&
      other.lens == lens &&
      other.text == text &&
      other.kind == kind &&
      other.why == why &&
      other.dream == dream &&
      listEquals(other.concepts, concepts);

  @override
  int get hashCode => Object.hash(lens, text, kind, why, dream, Object.hashAll(concepts));
}

// At most one arc, and it is last (D171); at most three readings besides it,
// and at most three declines: a night that held only declines keeps them
// before the readings it gets later (version 7).
bool _arcLast(List<Reading> readings) {
  final arc = readings.indexWhere((r) => r.kind == ReadingKind.arc);
  int of(ReadingKind k) => readings.where((r) => r.kind == k).length;
  return (arc == -1 || arc == readings.length - 1) &&
      of(ReadingKind.reading) <= maxReadings &&
      of(ReadingKind.decline) <= maxReadings;
}

/// The line D composes for a night (head's messages 70 to 73): MP·21 alone,
/// null where its register stand-in shows. Kept in the opening as it came
/// with the mirror. A night opened before then holds six (W1, W3, W4, MP·21,
/// MP·22, W17): those five others are kept as stored, so the file reads and
/// writes back whole, but a new night never gets one and nothing shows W1, W3
/// or W4 any more.
final class OpeningLines {
  OpeningLines({this.w1, this.w3, this.w4, this.mp21, this.mp22, this.w17}) {
    for (final l in [w1, w3, w4, mp21, mp22, w17]) {
      if (l != null && l.trim().isEmpty) throw ArgumentError('lines');
    }
  }

  /// Only a stored night's: kept as it was written, never composed or shown for a new one.
  final String? w1;
  final String? w3;
  final String? w4;
  final String? mp21;
  final String? mp22;
  final String? w17;

  /// The line for the close's invitation [kind].
  String? forAsk(AskKind kind) => switch (kind) {
        AskKind.response => mp21,
        AskKind.night => mp22,
        AskKind.waking => w17,
      };

  Map<String, Object?> toJson() => {'W1': w1, 'W3': w3, 'W4': w4, 'MP21': mp21, 'MP22': mp22, 'W17': w17};

  /// The lines as our server's mirror answer gives them (D's output): the one key MP21, a line or null; null when it
  /// is not that. Never the six of an earlier night.
  static OpeningLines? fromServer(Object? x) {
    if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _serverLinesKeys)) return null;
    final line = x['MP21'];
    if (line != null && line is! String) return null;
    try {
      return OpeningLines(mp21: line as String?);
    } on ArgumentError {
      return null;
    }
  }

  /// The lines in [x] as a file holds them, six keys, each a line or null; null when it is not that.
  static OpeningLines? fromJson(Object? x) {
    if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _linesKeys)) return null;
    if (x.values.any((v) => v != null && v is! String)) return null;
    try {
      return OpeningLines(
        w1: x['W1'] as String?,
        w3: x['W3'] as String?,
        w4: x['W4'] as String?,
        mp21: x['MP21'] as String?,
        mp22: x['MP22'] as String?,
        w17: x['W17'] as String?,
      );
    } on ArgumentError {
      return null;
    }
  }

  @override
  bool operator ==(Object other) => other is OpeningLines && mapEquals(other.toJson(), toJson());

  @override
  int get hashCode => Object.hashAll(toJson().values);
}

/// One model call's counts, as our server gave them (head's message 34): its
/// step and model by name, its input, output, cache-read and cache-written
/// tokens, and its cost in millionths of a US dollar. Never a word.
final class ModelUsage {
  ModelUsage({
    required this.step,
    required this.model,
    required this.input,
    required this.output,
    required this.cacheRead,
    required this.cacheWrite,
    required this.cost,
  }) {
    if (step.isEmpty) throw ArgumentError('step');
    if (model.isEmpty) throw ArgumentError('model');
    if ([input, output, cacheRead, cacheWrite, cost].any((n) => n < 0)) throw ArgumentError('count');
  }

  final String step;
  final String model;
  final int input;
  final int output;
  final int cacheRead;
  final int cacheWrite;
  final int cost;

  /// As its file and our server's answer hold it.
  Map<String, Object> toJson() => {
    'step': step,
    'model': model,
    'input': input,
    'output': output,
    'cacheRead': cacheRead,
    'cacheWrite': cacheWrite,
    'cost': cost,
  };

  /// The call in [json], or null when it is not one whole call.
  static ModelUsage? fromJson(Object? json) {
    if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _usageKeys)) return null;
    if (json
        case {
          'step': final String step,
          'model': final String model,
          'input': final int input,
          'output': final int output,
          'cacheRead': final int cacheRead,
          'cacheWrite': final int cacheWrite,
          'cost': final int cost,
        }) {
      if (step.isEmpty || model.isEmpty || [input, output, cacheRead, cacheWrite, cost].any((n) => n < 0)) {
        return null;
      }
      return ModelUsage(
        step: step,
        model: model,
        input: input,
        output: output,
        cacheRead: cacheRead,
        cacheWrite: cacheWrite,
        cost: cost,
      );
    }
    return null;
  }

  @override
  bool operator ==(Object other) =>
      other is ModelUsage && mapEquals(other.toJson(), toJson());

  @override
  int get hashCode => Object.hashAll(toJson().values);
}

/// What the opening asks (head's message 73): a [round]. The other five are the
/// kinds of turn a night begun before then holds (what stood out, a question,
/// the stance, the asking, the bridge): they are read from a stored night and
/// shown in a read one, but never asked, kept or sent again.
enum TurnKind { stoodOut, question, stance, asking, bridge, round }

bool _blank(String text) => text.trim().isEmpty;

/// The most questions a round holds, and the most rounds an opening has (head's message 65).
const maxRound = 3;
const maxRounds = 3;

/// One turn of the opening: what the app asked and the dreamer's answer.
/// [line] is the composed line, or null where the founder's stand-in for
/// its kind shows (W1, W3, W4, W5); a question always has its line. Only a
/// bridge has an [image], the word W5 names, and it has one when its line
/// is the stand-in. [answer] is null while it waits for one.
final class Turn {
  Turn(this.kind, {
    this.line,
    this.image,
    this.answer,
    List<String> questions = const [],
    List<String> kinds = const [],
    this.acknowledgement,
  })  : questions = List.unmodifiable(questions),
        kinds = List.unmodifiable(kinds) {
    if (kind == TurnKind.round) {
      // A round is one app turn of one to three questions and one answer (head's message 65); no line of its own.
      if (line != null || image != null || questions.isEmpty || questions.length > maxRound || questions.any(_blank)) {
        throw ArgumentError('questions');
      }
      if (kinds.isNotEmpty && (kinds.length != questions.length || kinds.any((k) => !questionKinds.contains(k)))) {
        throw ArgumentError('kinds');
      }
      if (acknowledgement != null && _blank(acknowledgement!)) throw ArgumentError('acknowledgement');
    } else if (questions.isNotEmpty || kinds.isNotEmpty || acknowledgement != null) {
      throw ArgumentError('questions');
    }
    if (line != null && _blank(line!) || kind == TurnKind.question && line == null) throw ArgumentError('line');
    if (image != null && (kind != TurnKind.bridge || _blank(image!))) throw ArgumentError('image');
    if (kind == TurnKind.bridge && line == null && image == null) throw ArgumentError('image');
    if (answer != null && _blank(answer!)) throw ArgumentError('answer');
  }

  final TurnKind kind;
  final String? line;
  final String? image;
  final String? answer;

  /// A round's questions, in the order the dreamer sees them numbered; empty for every other turn.
  final List<String> questions;

  /// Each question's kind, in order (figure, feeling, ... bridge); empty where none was given.
  final List<String> kinds;

  /// The plain sentence a round carries beside its questions where the dreamer told of a real danger, or null.
  final String? acknowledgement;

  /// The same turn, answered with [answer].
  Turn withAnswer(String answer) =>
      Turn(kind, line: line, image: image, answer: answer, questions: questions, kinds: kinds, acknowledgement: acknowledgement);

  Map<String, Object?> toJson() => {
    'kind': kind.name,
    'line': line,
    'image': image,
    'answer': answer,
    if (kind == TurnKind.round) 'questions': questions,
    if (kinds.isNotEmpty) 'kinds': kinds,
    if (acknowledgement != null) 'acknowledgement': acknowledgement,
  };

  @override
  bool operator ==(Object other) =>
      other is Turn &&
      other.kind == kind &&
      other.line == line &&
      other.image == image &&
      other.answer == answer &&
      listEquals(other.questions, questions) &&
      listEquals(other.kinds, kinds) &&
      other.acknowledgement == acknowledgement;

  @override
  int get hashCode =>
      Object.hash(kind, line, image, answer, Object.hashAll(questions), Object.hashAll(kinds), acknowledgement);
}

/// A night's opening (D164 item 2): while the mirror is corrected, its
/// [mirror], the read-back as it stands, and no turn; once "Looks right",
/// [mirror] is null and [turns] holds every turn asked, only the last
/// waiting for its answer. [now]: Interpret Now was chosen. [built], only
/// beside a [mirror] (D168): the told dreams the mirror was built from, so a
/// dream that arrives while it is open, or before it is resumed, is told
/// from the ones it was built from; null in a file written before the field.
final class Opening {
  Opening({
    List<String>? mirror,
    List<String>? built,
    List<Turn> turns = const [],
    this.now = false,
    this.lines,
    Map<String, Object?>? state,
  })  : mirror = mirror == null ? null : List.unmodifiable(mirror),
        built = built == null ? null : List.unmodifiable(built),
        turns = List.unmodifiable(turns),
        state = state == null ? null : Map.unmodifiable(state) {
    if (mirror != null && (mirror.isEmpty || mirror.any(_blank) || turns.isNotEmpty || now)) {
      throw ArgumentError('mirror');
    }
    if (built != null && (mirror == null || built.isEmpty)) {
      throw ArgumentError('built');
    }
    for (var i = 0; i < turns.length - 1; i++) {
      if (turns[i].answer == null) throw ArgumentError('turns');
    }
    if (turns.where((t) => t.kind == TurnKind.round).length > maxRounds) throw ArgumentError('turns');
  }

  final List<String>? mirror;
  final List<String>? built;
  final List<Turn> turns;
  final bool now;

  /// D's six lines, as they came with the mirror (version 6); null before.
  final OpeningLines? lines;

  /// What our server's next opening call needs, as its last answer gave it
  /// (version 6; the orchestration's question 11): kept whole, read by
  /// nothing on the phone, sent back with the next turn and the readings.
  final Map<String, Object?>? state;

  /// This opening with [turns], [now] and [state] in place of its own; its lines kept.
  Opening next({List<Turn>? turns, bool? now, Map<String, Object?>? state}) =>
      Opening(turns: turns ?? this.turns, now: now ?? this.now, lines: lines, state: state ?? this.state);

  /// Whether the last turn asked waits for its answer.
  bool get waiting => turns.isNotEmpty && turns.last.answer == null;

  /// Whether this opening was begun under the retired turn kinds or the retired state (head's message 75): a turn
  /// that is not a round, or a state whose keys are not the ones the server now holds ([openingStateKeys]). Our
  /// server refuses such a state, so the phone never sends it: the opening restarts at its mirror. Only the keys of
  /// the state are looked at, never what they hold.
  bool get retired =>
      turns.any((t) => t.kind != TurnKind.round) ||
      (state != null && !setEquals(state!.keys.toSet(), openingStateKeys));

  Map<String, Object?> toJson() => {
    'mirror': mirror,
    'built': built,
    'turns': [for (final t in turns) t.toJson()],
    'now': now,
    'lines': lines?.toJson(),
    'state': state,
  };

  @override
  bool operator ==(Object other) =>
      other is Opening &&
      listEquals(other.mirror, mirror) &&
      listEquals(other.built, built) &&
      listEquals(other.turns, turns) &&
      other.now == now &&
      other.lines == lines &&
      jsonEncode(other.state) == jsonEncode(state);

  @override
  int get hashCode => Object.hash(
        switch (mirror) { null => null, final m => Object.hashAll(m) },
        switch (built) { null => null, final b => Object.hashAll(b) },
        Object.hashAll(turns),
        now,
      );
}

String? _iso(DateTime? t) => t?.toIso8601String();

/// The series question (D171; W18): its tradition, as its place among the
/// lens labels, and its words.
final class Series {
  Series(this.lens, this.text) {
    if (lens < 0) throw ArgumentError('lens');
    if (_blank(text)) throw ArgumentError('text');
  }

  final int lens;
  final String text;

  Map<String, Object> toJson() => {'lens': lens, 'text': text};

  @override
  bool operator ==(Object other) => other is Series && other.lens == lens && other.text == text;

  @override
  int get hashCode => Object.hash(lens, text);
}

/// What shows between the readings and the close, fixed with the readings
/// (D171; H5, H14): the [press] as shown, null when it did not show, and
/// [pressFailed] only then, when it failed (B14); the [series] question, if
/// any; whether the cap note showed ([cap], W7).
final class Band {
  Band({this.press, this.pressFailed = false, this.series, this.cap = false}) {
    if (press != null && _blank(press!)) throw ArgumentError('press');
    if (pressFailed && press != null) throw ArgumentError('pressFailed');
  }

  final String? press;
  final bool pressFailed;
  final Series? series;
  final bool cap;

  Map<String, Object?> toJson() =>
      {'press': press, 'pressFailed': pressFailed, 'series': series?.toJson(), 'cap': cap};

  @override
  bool operator ==(Object other) =>
      other is Band && other.press == press && other.pressFailed == pressFailed && other.series == series && other.cap == cap;

  @override
  int get hashCode => Object.hash(press, pressFailed, series, cap);
}

/// The close's three invitations, in their order: the dreamer's response,
/// what they make of the night, the waking life.
enum AskKind { response, night, waking }

/// One invitation of the close and its answer. [line] is the composed line,
/// or null where the founder's stand-in shows (MP·21, MP·22, W17); [answer]
/// is null for Next, or while the last waits for one.
final class Asked {
  Asked(this.kind, {this.line, this.answer}) {
    if (line != null && _blank(line!)) throw ArgumentError('line');
    if (answer != null && _blank(answer!)) throw ArgumentError('answer');
  }

  final AskKind kind;
  final String? line;
  final String? answer;

  Map<String, Object?> toJson() => {'kind': kind.name, 'line': line, 'answer': answer};

  @override
  bool operator ==(Object other) =>
      other is Asked && other.kind == kind && other.line == line && other.answer == answer;

  @override
  int get hashCode => Object.hash(kind, line, answer);
}

/// One write in the space, and when it was handed over, in UTC.
final class Write {
  Write(this.text, this.at) {
    if (_blank(text)) throw ArgumentError('text');
    if (!at.isUtc) throw ArgumentError('at');
  }

  final String text;
  final DateTime at;

  Map<String, Object> toJson() => {'text': text, 'at': at.toIso8601String()};

  @override
  bool operator ==(Object other) => other is Write && other.text == text && other.at == at;

  @override
  int get hashCode => Object.hash(text, at);
}

// Writes in the order handed over.
bool _inTime(List<Write> writes) {
  for (var i = 1; i < writes.length; i++) {
    if (writes[i].at.isBefore(writes[i - 1].at)) return false;
  }
  return true;
}

/// Where a quoted span comes from, as `/reflection` names it.
enum SourceList { dreams, readings, writes }

/// A span a reflection quotes: item [index] of [list], characters [start]
/// to [end] (end excluded) of that item's text.
final class Quote {
  Quote(this.list, this.index, this.start, this.end) {
    if (index < 0) throw ArgumentError('index');
    if (start < 0 || end <= start) throw ArgumentError('span');
  }

  final SourceList list;
  final int index;
  final int start;
  final int end;

  Map<String, Object> toJson() => {
        'source': {'list': list.name, 'index': index},
        'start': start,
        'end': end,
      };

  @override
  bool operator ==(Object other) =>
      other is Quote && other.list == list && other.index == index && other.start == start && other.end == end;

  @override
  int get hashCode => Object.hash(list, index, start, end);
}

/// One reflection: its paragraph, null for one kept without text (shown
/// nothing, D201), which quotes nothing; the spans it quotes; when it came, in UTC; whether it
/// took the closed-set form.
final class Reflection {
  Reflection(this.text, this.at, {List<Quote> quotes = const [], this.closedSet = false})
      : quotes = List.unmodifiable(quotes) {
    if (text != null && _blank(text!)) throw ArgumentError('text');
    if (text == null && quotes.isNotEmpty) throw ArgumentError('quotes');
    if (!at.isUtc) throw ArgumentError('at');
  }

  final String? text;
  final List<Quote> quotes;
  final DateTime at;
  final bool closedSet;

  Map<String, Object?> toJson() => {
        'text': text,
        'quotes': [for (final q in quotes) q.toJson()],
        'at': at.toIso8601String(),
        'closedSet': closedSet,
      };

  @override
  bool operator ==(Object other) =>
      other is Reflection &&
      other.text == text &&
      listEquals(other.quotes, quotes) &&
      other.at == at &&
      other.closedSet == closedSet;

  @override
  int get hashCode => Object.hash(text, Object.hashAll(quotes), at, closedSet);
}

/// At most three reflections in a session (close-spec §2).
const maxReflections = 3;

/// A span the dreamer marked in reading [reading], characters [start] to
/// [end] (end excluded). Not built yet (Q10): a close's marks stay empty.
final class Mark {
  Mark(this.reading, this.start, this.end) {
    if (reading < 0) throw ArgumentError('reading');
    if (start < 0 || end <= start) throw ArgumentError('span');
  }

  final int reading;
  final int start;
  final int end;

  Map<String, Object> toJson() => {'reading': reading, 'start': start, 'end': end};

  @override
  bool operator ==(Object other) => other is Mark && other.reading == reading && other.start == start && other.end == end;

  @override
  int get hashCode => Object.hash(reading, start, end);
}

// Each mark inside its reading's text, never on a decline.
bool _marksFit(List<Mark> marks, List<Reading> readings) => marks.every((m) =>
    m.reading < readings.length &&
    readings[m.reading].kind != ReadingKind.decline &&
    m.end <= readings[m.reading].text.length);

/// Whether the plain possibility (that a dream comes from the dreamer's waking life) was offered on a read night
/// (steps.json, grounding_program): [offered] once a turn of U-read or V came back marked, [absent] where the night's
/// close ended with none marked: the record and nothing more.
enum Grounding { offered, absent }

/// A read night's close (D171; close-spec §2; head's messages 70 to 72). [asked]: the invitations asked, in their
/// order, each once (a new night's is MP·21 alone; a night closed before holds up to three); [met] once the dreamer has
/// answered the invitation or passed it; [writes]: what the dreamer wrote after it, only once met (the invitation's
/// answer is their first write); [reflections]: the app's response to the first write (up to three on a night closed
/// before); [responses]: every later response, none of it counted; [marks]; [added]: when Add to Journal was tapped;
/// [last]: the dreamer's last action in the session; [grounding]: see [Grounding].
final class Close {
  Close({
    List<Asked> asked = const [],
    this.met = false,
    List<Write> writes = const [],
    List<Reflection> reflections = const [],
    List<Mark> marks = const [],
    this.added,
    required this.last,
    List<String> questions = const [],
    List<Reflection> responses = const [],
    this.questionsTries = 0,
    this.grounding,
  })  : asked = List.unmodifiable(asked),
        writes = List.unmodifiable(writes),
        reflections = List.unmodifiable(reflections),
        marks = List.unmodifiable(marks),
        questions = List.unmodifiable(questions),
        responses = List.unmodifiable(responses) {
    if (asked.length > AskKind.values.length) throw ArgumentError('asked');
    for (final (i, a) in asked.indexed) {
      if (a.kind != AskKind.values[i]) throw ArgumentError('asked');
    }
    if (met && asked.isEmpty) throw ArgumentError('met');
    if (writes.isNotEmpty && !met || !_inTime(writes)) throw ArgumentError('writes');
    final responded = writes.isNotEmpty || asked.any((a) => a.kind != AskKind.waking && a.answer != null);
    if (reflections.length > maxReflections || reflections.isNotEmpty && !responded) {
      throw ArgumentError('reflections');
    }
    if (added != null && (asked.isEmpty || !added!.isUtc)) throw ArgumentError('added');
    if (grounding != null && asked.isEmpty) throw ArgumentError('grounding');
    if (!last.isUtc) throw ArgumentError('last');
    // The three reflective questions come once the close is met; each answer after them gets a response, none counted
    // among the three reflections (head's messages 65 and 65a).
    if (questions.isNotEmpty && (questions.length > maxRound || !met || questions.any(_blank))) {
      throw ArgumentError('questions');
    }
    if (responses.length > writes.length) throw ArgumentError('responses');
    if (questionsTries < 0 || questionsTries > maxQuestionsTries || questionsTries > 0 && !met) {
      throw ArgumentError('questionsTries');
    }
  }

  final List<Asked> asked;
  final bool met;
  final List<Write> writes;
  final List<Reflection> reflections;
  final List<Mark> marks;
  final DateTime? added;
  final DateTime last;

  /// The three reflective questions asked once the close was met, or none (a night met before them, or built
  /// without them); in order, numbered 1, 2, 3 where shown.
  final List<String> questions;

  /// The responses to every write after the first: no cap and no count, not among [reflections].
  final List<Reflection> responses;

  /// Whether the plain possibility was offered, or the close ended without it; null until either.
  final Grounding? grounding;

  /// How many times the questions were asked for, kept before the request goes so that a kill is counted (D206); 2
  /// also where the server answered with none. 0 where they were never asked for.
  final int questionsTries;

  Map<String, Object?> toJson() => {
        'asked': [for (final a in asked) a.toJson()],
        'met': met,
        'writes': [for (final w in writes) w.toJson()],
        'reflections': [for (final r in reflections) r.toJson()],
        'marks': [for (final m in marks) m.toJson()],
        'added': _iso(added),
        'last': last.toIso8601String(),
        if (questions.isNotEmpty || responses.isNotEmpty) 'questions': questions,
        if (questions.isNotEmpty || responses.isNotEmpty) 'responses': [for (final r in responses) r.toJson()],
        if (questionsTries > 0) _triedKey: questionsTries,
        if (grounding != null) _groundingKey: grounding!.name,
      };

  @override
  bool operator ==(Object other) =>
      other is Close &&
      listEquals(other.asked, asked) &&
      other.met == met &&
      listEquals(other.writes, writes) &&
      listEquals(other.reflections, reflections) &&
      listEquals(other.marks, marks) &&
      other.added == added &&
      other.last == last &&
      listEquals(other.questions, questions) &&
      listEquals(other.responses, responses) &&
      other.questionsTries == questionsTries &&
      other.grounding == grounding;

  @override
  int get hashCode => Object.hash(Object.hashAll(asked), met, Object.hashAll(writes), Object.hashAll(reflections),
      Object.hashAll(marks), added, last, Object.hashAll(questions), Object.hashAll(responses), questionsTries, grounding);
}

/// What was written in a night's space before it was read, and the
/// reflections on it (D171; C127-I I3): at least one write, in time order;
/// at most three reflections. Kept unchanged once the night is read.
final class Before {
  Before(List<Write> writes, {List<Reflection> reflections = const []})
      : writes = List.unmodifiable(writes),
        reflections = List.unmodifiable(reflections) {
    if (writes.isEmpty || !_inTime(writes)) throw ArgumentError('writes');
    if (reflections.length > maxReflections) throw ArgumentError('reflections');
  }

  final List<Write> writes;
  final List<Reflection> reflections;

  Map<String, Object?> toJson() => {
        'writes': [for (final w in writes) w.toJson()],
        'reflections': [for (final r in reflections) r.toJson()],
      };

  @override
  bool operator ==(Object other) =>
      other is Before && listEquals(other.writes, writes) && listEquals(other.reflections, reflections);

  @override
  int get hashCode => Object.hash(Object.hashAll(writes), Object.hashAll(reflections));
}

final class Night {
  /// A night of [dreams] told in words, or of [entries] (told or waiting);
  /// never both. Read when it holds [readings], none to three (none is a night
  /// read that had no reading, D194), at most one arc and it last; its [opening] while it is read and after; [usage]
  /// only beside either. A read night's opening is past the mirror. Only a
  /// read night has a [band] or a [close], whose marks sit inside their
  /// readings; any night may hold what was written [before] the readings.
  Night({
    required this.id,
    required this.firstRecorded,
    required this.date,
    required this.closes,
    required this.lang,
    this.name,
    List<String> dreams = const [],
    List<Dream>? entries,
    List<Reading>? readings,
    this.opening,
    List<ModelUsage>? usage,
    this.band,
    this.close,
    this.before,
    this.seed,
    this.talk,
  }) : entries = List.unmodifiable(entries ?? [for (final d in dreams) Told(d)]),
       readings = readings == null ? null : List.unmodifiable(readings),
       usage = usage == null ? null : List.unmodifiable(usage) {
    if (usage != null && readings == null && opening == null && talk == null) throw ArgumentError('usage');
    if (readings == null && talk != null && (talk!.alongside != null || talk!.after.isNotEmpty)) {
      throw ArgumentError('talk');
    }
    if (readings != null && opening?.mirror != null) throw ArgumentError('opening');
    if (entries != null && dreams.isNotEmpty) throw ArgumentError('dreams');
    if (readings != null && !_arcLast(readings)) throw ArgumentError('readings');
    if (seed != null && (seed! < 0 || seed! > maxSeed)) throw ArgumentError('seed');
    if (band != null && readings == null) throw ArgumentError('band');
    if (close != null && readings == null) throw ArgumentError('close');
    if (close != null && !_marksFit(close!.marks, readings!)) throw ArgumentError('marks');
    final audio = [for (final e in this.entries) if (e is Waiting) e.audio];
    if (audio.toSet().length != audio.length) throw ArgumentError('entries');
    if (!_id.hasMatch(id)) throw ArgumentError('id');
    if (!firstRecorded.isUtc) throw ArgumentError('firstRecorded');
    if (!_isDay(date.year, date.month, date.day)) throw ArgumentError('date');
    if (!closes.isUtc || !closes.isAfter(firstRecorded) || closes.difference(firstRecorded) > maxOpen) {
      throw ArgumentError('closes');
    }
  }

  final String id;

  /// The moment of the first recording, in UTC.
  final DateTime firstRecorded;

  /// The phone's date at the first recording, kept so that it never moves.
  final NightDate date;

  /// The first 21:00 after the first recording, in the zone in force at
  /// that moment, in UTC (C152-I item 2; D58 Q2, P9). Fixed once: a later
  /// change of zone or clock never moves it.
  final DateTime closes;

  /// The language the night was recorded in.
  final Lang lang;

  /// The dreamer's name for the night, if they gave one.
  final String? name;

  /// The dreams, in order: told, or waiting to be turned into text.
  final List<Dream> entries;

  /// Its readings, in the order given, once read; null while unread.
  final List<Reading>? readings;

  /// Its opening, from Start Interpretation on (D164 item 2); null before,
  /// and after a failed one.
  final Opening? opening;

  /// The model calls that made its opening and readings, where the build
  /// keeps them (SoulDreams Dev, the founder's); else null.
  final List<ModelUsage>? usage;

  /// What showed between its readings and its close, kept with the
  /// readings; null while unread, and on a night read before version 5.
  final Band? band;

  /// Its close; null while unread, and on a night read before version 5.
  final Close? close;

  /// What was written in its space before it was read; null when nothing.
  final Before? before;

  /// The night's seed (version 6; head's message 50, item 5; Lens Practice
  /// §3.3 step 3, §7.3): drawn once on the phone at its first Start
  /// Interpretation and kept, so the chain's tie and the readings' order are
  /// the same each time; sent as a bare number with each turn and the
  /// readings. It identifies nothing and no other night reads it. Null before.
  final int? seed;

  /// Its conversation (version 7); null before one begins.
  final Talk? talk;

  /// Whether it has been read: it holds a reading, not only declines or none.
  bool get hasReading => readings?.any((r) => r.kind != ReadingKind.decline) ?? false;

  /// The same night holding [talk], [usage] and [entries] where given.
  Night withTalk(Talk? talk, {List<ModelUsage>? usage, List<Dream>? entries, List<Reading>? readings, Opening? opening, bool dropOpening = false}) => Night(
      id: id,
      firstRecorded: firstRecorded,
      date: date,
      closes: closes,
      lang: lang,
      name: name,
      entries: entries ?? this.entries,
      band: band,
      close: close,
      before: before,
      readings: readings ?? this.readings,
      opening: dropOpening ? null : opening ?? this.opening,
      // Counts are kept only beside what they made.
      usage: talk == null && (readings ?? this.readings) == null && (dropOpening ? null : opening ?? this.opening) == null
          ? null
          : usage ?? this.usage,
      seed: seed,
      talk: talk);

  /// The same night holding [seed]; a night keeps the first it was given.
  Night withSeed(int seed) => this.seed != null ? this : _copy(seed: seed);

  Night _copy({int? seed}) => Night(
      id: id,
      firstRecorded: firstRecorded,
      date: date,
      closes: closes,
      lang: lang,
      name: name,
      entries: entries,
      band: band,
      close: close,
      before: before,
      readings: readings,
      opening: opening,
      usage: usage,
      seed: seed ?? this.seed,
      talk: talk);

  /// The dreams told in words, in order.
  List<String> get dreams => List.unmodifiable([for (final e in entries) if (e is Told) e.text]);

  /// The same night holding [entries] instead; read or not as it was.
  Night withEntries(List<Dream> entries) => Night(
      id: id,
      firstRecorded: firstRecorded,
      date: date,
      closes: closes,
      lang: lang,
      name: name,
      entries: entries,
      band: band,
      close: close,
      before: before,
      readings: readings,
      opening: opening,
      usage: usage,
      seed: seed,
      talk: talk);

  /// The same night, read: holding [readings], and [usage] if kept; its
  /// opening as it was; its [band] if given, else the one it held.
  Night withReadings(List<Reading> readings, {List<ModelUsage>? usage, Band? band}) => Night(
      id: id,
      firstRecorded: firstRecorded,
      date: date,
      closes: closes,
      lang: lang,
      name: name,
      entries: entries,
      band: band ?? this.band,
      close: close,
      before: before,
      readings: readings,
      opening: opening,
      usage: usage,
      seed: seed,
      talk: talk);

  /// The same night holding [opening] and [usage] (both replaced).
  Night withOpening(Opening? opening, {List<ModelUsage>? usage}) => Night(
      id: id,
      firstRecorded: firstRecorded,
      date: date,
      closes: closes,
      lang: lang,
      name: name,
      entries: entries,
      band: band,
      close: close,
      before: before,
      readings: readings,
      opening: opening,
      usage: usage,
      seed: seed,
      talk: talk);

  /// The same night holding [close] instead (null for none).
  Night withClose(Close? close) => Night(
      id: id,
      firstRecorded: firstRecorded,
      date: date,
      closes: closes,
      lang: lang,
      name: name,
      entries: entries,
      band: band,
      close: close,
      before: before,
      readings: readings,
      opening: opening,
      usage: usage,
      seed: seed,
      talk: talk);

  /// The same night holding [before] instead (null for none).
  Night withBefore(Before? before) => Night(
      id: id,
      firstRecorded: firstRecorded,
      date: date,
      closes: closes,
      lang: lang,
      name: name,
      entries: entries,
      band: band,
      close: close,
      before: before,
      readings: readings,
      opening: opening,
      usage: usage,
      seed: seed,
      talk: talk);

  /// The same night holding [dreams], all told, instead.
  Night withDreams(List<String> dreams) => withEntries([for (final d in dreams) Told(d)]);

  @override
  bool operator ==(Object other) =>
      other is Night &&
      other.id == id &&
      other.firstRecorded == firstRecorded &&
      other.date == date &&
      other.closes == closes &&
      other.lang == lang &&
      other.name == name &&
      listEquals(other.entries, entries) &&
      listEquals(other.readings, readings) &&
      other.opening == opening &&
      other.band == band &&
      other.close == close &&
      other.before == before &&
      other.seed == seed &&
      other.talk == talk &&
      listEquals(other.usage, usage);

  @override
  int get hashCode => Object.hash(id, firstRecorded, date, closes, lang, name, Object.hashAll(entries),
      switch (readings) { null => null, final r => Object.hashAll(r) }, opening,
      switch (usage) { null => null, final u => Object.hashAll(u) }, band, close, before, seed, talk);
}

String _two(int n) => n.toString().padLeft(2, '0');

/// The night's file: UTF-8 JSON, version [formatVersion].
Uint8List encodeNight(Night n) => utf8.encode(jsonEncode({
      'version': formatVersion,
      'id': n.id,
      'firstRecorded': n.firstRecorded.toIso8601String(),
      'date': '${n.date.year.toString().padLeft(4, '0')}-${_two(n.date.month)}-${_two(n.date.day)}',
      'closes': n.closes.toIso8601String(),
      'lang': n.lang.name,
      'name': n.name,
      'dreams': [
        for (final e in n.entries)
          switch (e) {
            Told(:final text) => text,
            Waiting(:final audio, :final from) => {'waiting': audio, 'from': from},
          },
      ],
      'readings': switch (n.readings) {
        null => null,
        final readings => [
          for (final r in readings)
            {
              'lens': r.lens,
              'text': r.text,
              'kind': r.kind.name,
              'why': r.why,
              if (r.dream != null) 'dream': r.dream,
              if (r.concepts.isNotEmpty) 'concepts': r.concepts,
            },
        ],
      },
      'usage': n.usage?.map((u) => u.toJson()).toList(),
      'opening': n.opening?.toJson(),
      'band': n.band?.toJson(),
      'close': n.close?.toJson(),
      'before': n.before?.toJson(),
      'seed': n.seed,
      'talk': n.talk?.toJson(),
    }));

// One dream as its file holds it: words, or (from version 2) a waiting
// recording; null when it is neither.
Dream? _dreamOf(Object? x, int version) {
  if (x is String) return Told(x);
  if (version == _firstVersion || x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _waitingKeys)) {
    return null;
  }
  final audio = x['waiting'];
  final from = x['from'];
  if (audio is! String || !_id.hasMatch(audio) || from is! int || from < 0 || from.isOdd) return null;
  return Waiting(audio, from);
}

// A version-3 to 6 file's readings: (null,) for an unread night; null when
// they are not none to three whole readings, at most one arc and it last.
// From version 5 each names its kind, from 6 its why-line ([version]);
// before, each is a reading with none.
(List<Reading>?,)? _readingsOf(Object? x, int version) {
  if (x == null) return (null,);
  if (x is! List<Object?>) return null;
  final keys = version >= _sixthVersion ? _whyKeys : (version == _fifthVersion ? _kindKeys : _readingKeys);
  final readings = <Reading>[];
  for (final r in x) {
    // A version-6 reading may also name its dream and the concepts it listed (each its own optional key).
    final named = version >= _sixthVersion && r is Map<String, Object?> && r.containsKey('dream');
    final listed = version >= _sixthVersion && r is Map<String, Object?> && r.containsKey('concepts');
    if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(), {...keys, if (named) 'dream', if (listed) 'concepts'})) {
      return null;
    }
    final lens = r['lens'];
    final text = r['text'];
    final why = r['why'];
    final dream = r['dream'];
    final concepts = r['concepts'];
    if (named && (dream is! int || dream < 0)) return null;
    if (listed && (concepts is! List<Object?> || concepts.isEmpty || concepts.any((c) => c is! String || _blank(c)))) {
      return null;
    }
    final kind = version >= _fifthVersion ? ReadingKind.values.where((k) => k.name == r['kind']).firstOrNull : ReadingKind.reading;
    if (lens is! int || lens < 0 || text is! String || text.isEmpty) return null;
    if (kind == null || (why != null && (why is! String || why.trim().isEmpty))) return null;
    readings.add(Reading(lens, text,
        kind: kind,
        why: why as String?,
        dream: named ? dream as int : null,
        concepts: listed ? (concepts as List<Object?>).cast<String>() : const []));
  }
  return _arcLast(readings) ? (readings,) : null;
}

// What [make] makes, or null when it refuses (an ArgumentError): a part of a
// version-5 or 6 file that breaks its rules is damage, never thrown past.
T? _made<T>(T Function() make) {
  try {
    return make();
  } on ArgumentError {
    return null;
  }
}

// [x] as a list of what [of] makes of each item, or null when it is not a
// list or an item is not whole.
List<T>? _listOf<T>(Object? x, T? Function(Object? item) of) {
  if (x is! List<Object?>) return null;
  final out = <T>[];
  for (final item in x) {
    final made = of(item);
    if (made == null) return null;
    out.add(made);
  }
  return out;
}

// [x] as an instant, or null; whether it is in UTC is for what holds it.
DateTime? _instantOf(Object? x) => x is String ? DateTime.tryParse(x) : null;

// [x] as a map of exactly [keys], or null.
Map<String, Object?>? _exactly(Object? x, Set<String> keys) =>
    x is Map<String, Object?> && setEquals(x.keys.toSet(), keys) ? x : null;

Series? _seriesOf(Object? x) {
  if (_exactly(x, _seriesKeys) case {'lens': final int lens, 'text': final String text}) {
    return _made(() => Series(lens, text));
  }
  return null;
}

// A version-5 or 6 file's band: (null,) for none; null when it is not one whole
// band, or held by a night not read.
(Band?,)? _bandOf(Object? x, bool read) {
  if (x == null) return (null,);
  if (!read) return null;
  if (_exactly(x, _bandKeys)
      case {'press': final String? press, 'pressFailed': final bool failed, 'series': final Object? s, 'cap': final bool cap}) {
    final series = s == null ? null : _seriesOf(s);
    if (s != null && series == null) return null;
    final band = _made(() => Band(press: press, pressFailed: failed, series: series, cap: cap));
    return band == null ? null : (band,);
  }
  return null;
}

Asked? _askedOf(Object? x) {
  if (_exactly(x, _askedKeys) case {'kind': final String kind, 'line': final String? line, 'answer': final String? answer}) {
    final k = AskKind.values.where((v) => v.name == kind).firstOrNull;
    return k == null ? null : _made(() => Asked(k, line: line, answer: answer));
  }
  return null;
}

Write? _writeOf(Object? x) {
  if (_exactly(x, _writeKeys) case {'text': final String text, 'at': final Object? at}) {
    final when = _instantOf(at);
    return when == null ? null : _made(() => Write(text, when));
  }
  return null;
}

Quote? _quoteOf(Object? x) {
  if (_exactly(x, _quoteKeys) case {'source': final Object? source, 'start': final int start, 'end': final int end}) {
    if (_exactly(source, _sourceKeys) case {'list': final String list, 'index': final int index}) {
      final l = SourceList.values.where((v) => v.name == list).firstOrNull;
      return l == null ? null : _made(() => Quote(l, index, start, end));
    }
  }
  return null;
}

Reflection? _reflectionOf(Object? x) {
  if (_exactly(x, _reflectionKeys)
      case {'text': final String? text, 'quotes': final Object? q, 'at': final Object? at, 'closedSet': final bool closed}) {
    final quotes = _listOf(q, _quoteOf);
    final when = _instantOf(at);
    if (quotes == null || when == null) return null;
    return _made(() => Reflection(text, when, quotes: quotes, closedSet: closed));
  }
  return null;
}

Mark? _markOf(Object? x) {
  if (_exactly(x, _markKeys) case {'reading': final int reading, 'start': final int start, 'end': final int end}) {
    return _made(() => Mark(reading, start, end));
  }
  return null;
}

// A version-5 or 6 file's close: (null,) for none; null when it is not one whole
// close, held by a night not read, or marking outside its [readings].
(Close?,)? _closeOf(Object? x, List<Reading>? readings) {
  if (x == null) return (null,);
  if (readings == null) return null;
  final questioned = x is Map<String, Object?> && (x.containsKey('questions') || x.containsKey('responses'));
  final tried = x is Map<String, Object?> && x.containsKey(_triedKey);
  final grounded = x is Map<String, Object?> && x.containsKey(_groundingKey);
  if (_exactly(x, {...(questioned ? _questionedKeys : _closedKeys), if (tried) _triedKey, if (grounded) _groundingKey})
      case {
        'asked': final Object? a,
        'met': final bool met,
        'writes': final Object? w,
        'reflections': final Object? r,
        'marks': final Object? m,
        'added': final Object? added,
        'last': final Object? last,
      }) {
    final qs = questioned ? x['questions'] : const <Object?>[];
    if (qs is! List<Object?> || qs.any((q) => q is! String)) return null;
    final rs = questioned ? _listOf(x['responses'], _reflectionOf) : const <Reflection>[];
    if (rs == null) return null;
    final tries = tried ? x[_triedKey] : 0;
    if (tries is! int || tried && tries < 1) return null;
    final shown = grounded ? Grounding.values.where((g) => g.name == x[_groundingKey]).firstOrNull : null;
    if (grounded && shown == null) return null;
    final asked = _listOf(a, _askedOf);
    final writes = _listOf(w, _writeOf);
    final reflections = _listOf(r, _reflectionOf);
    final marks = _listOf(m, _markOf);
    final addedAt = added == null ? null : _instantOf(added);
    final lastAt = _instantOf(last);
    if (asked == null || writes == null || reflections == null || marks == null || lastAt == null) return null;
    if (added != null && addedAt == null) return null;
    if (!_marksFit(marks, readings)) return null;
    final close = _made(() => Close(
        asked: asked, met: met, writes: writes, reflections: reflections, marks: marks, added: addedAt, last: lastAt,
        questions: qs.cast<String>(), responses: rs, questionsTries: tries, grounding: shown));
    return close == null ? null : (close,);
  }
  return null;
}

// A version-5 or 6 file's before: (null,) for none; null when it is not whole.
(Before?,)? _beforeOf(Object? x) {
  if (x == null) return (null,);
  if (_exactly(x, _beforeKeys) case {'writes': final Object? w, 'reflections': final Object? r}) {
    final writes = _listOf(w, _writeOf);
    final reflections = _listOf(r, _reflectionOf);
    if (writes == null || reflections == null) return null;
    final before = _made(() => Before(writes, reflections: reflections));
    return before == null ? null : (before,);
  }
  return null;
}

// One turn as its file holds it, or null when it is not one whole turn.
Turn? _turnOf(Object? x) {
  if (x is! Map<String, Object?>) return null;
  final round = x['kind'] == TurnKind.round.name;
  final keys = x.keys.toSet();
  if (round ? !keys.containsAll(_roundKeys) || !{..._roundKeys, ..._roundOptional}.containsAll(keys) : !setEquals(keys, _turnKeys)) {
    return null;
  }
  if (x case {'kind': final String kind, 'line': final String? line, 'image': final String? image,
      'answer': final String? answer}) {
    final k = TurnKind.values.where((v) => v.name == kind).firstOrNull;
    final qs = x['questions'];
    final ks = x['kinds'];
    final ack = x['acknowledgement'];
    if (k == null || qs != null && (qs is! List<Object?> || qs.any((q) => q is! String))) return null;
    if (ks != null && (ks is! List<Object?> || ks.any((q) => q is! String))) return null;
    if (ack != null && ack is! String) return null;
    try {
      return Turn(
        k,
        line: line,
        image: image,
        answer: answer,
        questions: [...?(qs as List<Object?>?)?.cast<String>()],
        kinds: [...?(ks as List<Object?>?)?.cast<String>()],
        acknowledgement: ack as String?,
      );
    } on ArgumentError {
      return null;
    }
  }
  return null;
}

// A version-4 to 6 file's opening: (null,) for none; null when it is not
// one whole opening, or a read night's held at its mirror. Its lines and
// state only from version 6.
(Opening?,)? _openingOf(Object? x, bool read, int version) {
  if (x == null) return (null,);
  // `built` may be missing: a file written before D168 still reads whole.
  if (x is! Map<String, Object?> || !x.keys.every(_openKeys.contains)) return null;
  if (version < _sixthVersion && (x.containsKey('lines') || x.containsKey('state'))) return null;
  final linesJson = x['lines'];
  final lines = linesJson == null ? null : OpeningLines.fromJson(linesJson);
  if (linesJson != null && lines == null) return null;
  final state = x['state'];
  if (state != null && state is! Map<String, Object?>) return null;
  if (x case {'mirror': final List<Object?>? mirror, 'turns': final List<Object?> list, 'now': final bool now}) {
    final built = x['built'];
    if (built != null && (built is! List<Object?> || built.any((b) => b is! String))) return null;
    if (mirror != null && (read || mirror.any((m) => m is! String))) return null;
    final turns = [for (final t in list) _turnOf(t)];
    if (turns.contains(null)) return null;
    try {
      return (
        Opening(
          mirror: mirror?.cast<String>(),
          built: (built as List<Object?>?)?.cast<String>(),
          turns: turns.cast<Turn>(),
          now: now,
          lines: lines,
          state: state as Map<String, Object?>?,
        ),
      );
    } on ArgumentError {
      return null;
    }
  }
  return null;
}

// A version-3 to 6 file's usage: (null,) for none; null when it is not a
// list of whole calls, or held by a night neither read nor opened.
(List<ModelUsage>?,)? _usageOf(Object? x, bool read) {
  if (x == null) return (null,);
  if (x is! List<Object?> || !read) return null;
  final usage = [for (final u in x) ModelUsage.fromJson(u)];
  return usage.contains(null) ? null : (usage.cast<ModelUsage>(),);
}

/// The night in [bytes], or null when they are not a whole night of
/// version 1 to 7. Nothing is guessed or repaired.
Night? decodeNight(Uint8List bytes) {
  final Object? json;
  try {
    json = jsonDecode(utf8.decode(bytes));
  } on FormatException {
    return null;
  }
  if (json is! Map<String, Object?>) return null;
  // Only versions 3 to 6 hold the readings' field (D155 item 2), only 4
  // to 6 the opening's (D164 item 2), only 5 and 6 the close's (D171).
  final keys = switch (json['version']) {
    formatVersion => _talkKeys,
    _sixthVersion => _seedKeys,
    _fifthVersion => _closeKeys,
    _fourthVersion => _openingKeys,
    _thirdVersion => _readKeys,
    _ => _keys,
  };
  if (!setEquals(json.keys.toSet(), keys)) return null;
  if (json
      case {
        'version': final int version,
        'id': final String id,
        'firstRecorded': final String recorded,
        'date': final String date,
        'closes': final String closes,
        'lang': final String lang,
        'name': final String? name,
        'dreams': final List<Object?> dreams,
      }) {
    final at = DateTime.tryParse(recorded);
    final shut = DateTime.tryParse(closes);
    final d = _date.firstMatch(date);
    final language = Lang.values.where((l) => l.name == lang).firstOrNull;
    if (version != formatVersion &&
        version != _sixthVersion &&
        version != _fifthVersion &&
        version != _fourthVersion &&
        version != _thirdVersion && version != _secondVersion && version != _firstVersion) {
      return null;
    }
    if (!_id.hasMatch(id) || at == null || !at.isUtc || d == null || language == null) return null;
    if (shut == null || !shut.isUtc || !shut.isAfter(at) || shut.difference(at) > maxOpen) return null;
    final (y, m, day) = (int.parse(d[1]!), int.parse(d[2]!), int.parse(d[3]!));
    if (!_isDay(y, m, day)) return null;
    final entries = [for (final x in dreams) _dreamOf(x, version)];
    if (entries.contains(null)) return null;
    final audio = [for (final e in entries) if (e is Waiting) e.audio];
    if (audio.toSet().length != audio.length) return null;
    final read = version >= _thirdVersion ? _readingsOf(json['readings'], version) : (null,);
    if (read == null) return null;
    final opened = version >= _fourthVersion ? _openingOf(json['opening'], read.$1 != null, version) : (null,);
    if (opened == null) return null;
    // Before version 7 the key set leaves the conversation absent, so null.
    final talk = json['talk'] == null ? null : Talk.fromJson(json['talk']);
    if (json['talk'] != null && talk == null) return null;
    if (talk != null && read.$1 == null && (talk.alongside != null || talk.after.isNotEmpty)) return null;
    final used = version >= _thirdVersion
        ? _usageOf(json['usage'], read.$1 != null || opened.$1 != null || talk != null)
        : (null,);
    if (used == null) return null;
    // Before version 5 the key set leaves these three absent, so null.
    final banded = _bandOf(json['band'], read.$1 != null);
    if (banded == null) return null;
    final closed = _closeOf(json['close'], read.$1);
    if (closed == null) return null;
    final seed = json['seed'];
    if (seed != null && (seed is! int || seed < 0 || seed > maxSeed)) return null;
    final written = _beforeOf(json['before']);
    if (written == null) return null;
    return Night(
      id: id,
      firstRecorded: at,
      date: (year: y, month: m, day: day),
      closes: shut,
      lang: language,
      name: name,
      entries: entries.cast<Dream>(),
      readings: read.$1,
      opening: opened.$1,
      usage: used.$1,
      band: banded.$1,
      close: closed.$1,
      before: written.$1,
      seed: seed as int?,
      talk: talk,
    );
  }
  return null;
}
