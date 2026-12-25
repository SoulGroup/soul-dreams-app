// A night's conversation (D213; storage version 7,
// docs/plans/one-conversation.md §4): the one field version 7 adds. While the
// mirror is open, its cleaned dreams; then each round of questions with the
// answer to it; what came with the readings besides the three readings
// themselves (those are the night's readings); and what was written after
// them with each reply. Nothing here is a count or a status.
import 'package:flutter/foundation.dart';

final _instruction = RegExp(r'^[0-9a-f]{8}$');

bool _blank(String s) => s.trim().isEmpty;

List<String>? _strings(Object? x) =>
    x is List<Object?> && x.every((s) => s is String) ? x.cast<String>() : null;

Map<String, Object?>? _exactly(Object? x, Set<String> keys) =>
    x is Map<String, Object?> && setEquals(x.keys.toSet(), keys) ? x : null;

// What [make] makes, or null when it refuses.
T? _made<T>(T Function() make) {
  try {
    return make();
  } on ArgumentError {
    return null;
  }
}

/// One round: the questions as asked, and the answer to them. [answer] is
/// null while it waits; empty when the dreamer left it so, which is a full
/// answer.
@immutable
final class Round {
  Round(List<String> questions, [this.answer]) : questions = List.unmodifiable(questions) {
    if (questions.isEmpty || questions.any(_blank)) throw ArgumentError('questions');
  }

  final List<String> questions;
  final String? answer;

  Round withAnswer(String answer) => Round(questions, answer);

  Map<String, Object?> toJson() => {'questions': questions, 'answer': answer};

  static Round? fromJson(Object? x) {
    final m = _exactly(x, const {'questions', 'answer'});
    final questions = _strings(m?['questions']);
    final answer = m?['answer'];
    if (questions == null || answer is! String?) return null;
    return _made(() => Round(questions, answer));
  }

  @override
  bool operator ==(Object other) => other is Round && listEquals(other.questions, questions) && other.answer == answer;

  @override
  int get hashCode => Object.hash(Object.hashAll(questions), answer);
}

/// The setting the model chose for the night's painting, from the lists.
@immutable
final class Scenery {
  Scenery({
    required this.landscape,
    required this.light,
    required this.weather,
    required List<String> colour,
    required this.mood,
  }) : colour = List.unmodifiable(colour) {
    if ([landscape, light, weather, mood, ...colour].any(_blank) || colour.isEmpty) throw ArgumentError('scenery');
  }

  final String landscape;
  final String light;
  final String weather;
  final List<String> colour;
  final String mood;

  Map<String, Object> toJson() =>
      {'landscape': landscape, 'light': light, 'weather': weather, 'colour': colour, 'mood': mood};

  static Scenery? fromJson(Object? x) {
    final m = _exactly(x, const {'landscape', 'light', 'weather', 'colour', 'mood'});
    final colour = _strings(m?['colour']);
    if (m == null || colour == null) return null;
    if (m case {'landscape': final String landscape, 'light': final String light, 'weather': final String weather, 'mood': final String mood}) {
      return _made(() => Scenery(landscape: landscape, light: light, weather: weather, colour: colour, mood: mood));
    }
    return null;
  }

  @override
  bool operator ==(Object other) => other is Scenery && mapEquals(_flat(other), _flat(this));

  static Map<String, String> _flat(Scenery s) =>
      {'landscape': s.landscape, 'light': s.light, 'weather': s.weather, 'colour': s.colour.join('\n'), 'mood': s.mood};

  @override
  int get hashCode => Object.hash(landscape, light, weather, Object.hashAll(colour), mood);
}

/// What came with the readings besides them: the passage [across] and the
/// three questions [back], shown; and, never shown, the dreamer's words each
/// reading [standsOn], the night's [images] (matched on later nights) and the
/// painting's [scenery].
@immutable
final class Alongside {
  Alongside({
    this.across = '',
    List<String> back = const [],
    List<List<String>> standsOn = const [],
    List<String> images = const [],
    this.scenery,
  })  : back = List.unmodifiable(back),
        standsOn = List.unmodifiable([for (final s in standsOn) List<String>.unmodifiable(s)]),
        images = List.unmodifiable(images) {
    if (back.any(_blank) || images.any(_blank)) throw ArgumentError('alongside');
  }

  final String across;
  final List<String> back;
  final List<List<String>> standsOn;
  final List<String> images;
  final Scenery? scenery;

  Map<String, Object?> toJson() =>
      {'across': across, 'back': back, 'standsOn': standsOn, 'images': images, 'scenery': scenery?.toJson()};

  static Alongside? fromJson(Object? x) {
    final m = _exactly(x, const {'across', 'back', 'standsOn', 'images', 'scenery'});
    if (m == null) return null;
    final across = m['across'];
    final back = _strings(m['back']);
    final images = _strings(m['images']);
    final lists = m['standsOn'];
    if (across is! String || back == null || images == null || lists is! List<Object?>) return null;
    final standsOn = [for (final l in lists) _strings(l)];
    final scenery = m['scenery'] == null ? null : Scenery.fromJson(m['scenery']);
    if (standsOn.contains(null) || (m['scenery'] != null && scenery == null)) return null;
    return _made(() =>
        Alongside(across: across, back: back, standsOn: standsOn.cast<List<String>>(), images: images, scenery: scenery));
  }

  @override
  bool operator ==(Object other) =>
      other is Alongside &&
      other.across == across &&
      listEquals(other.back, back) &&
      other.standsOn.length == standsOn.length &&
      [for (var i = 0; i < standsOn.length; i++) listEquals(other.standsOn[i], standsOn[i])].every((same) => same) &&
      listEquals(other.images, images) &&
      other.scenery == scenery;

  @override
  int get hashCode => Object.hash(across, Object.hashAll(back), Object.hashAll(images), scenery);
}

/// One thing said after the readings, and when, in UTC: what the dreamer
/// wrote, or the reply to it ([reply]).
@immutable
final class After {
  After(this.text, this.at, {this.reply = false}) {
    if (_blank(text)) throw ArgumentError('text');
    if (!at.isUtc) throw ArgumentError('at');
  }

  final String text;
  final DateTime at;
  final bool reply;

  Map<String, Object> toJson() => {reply ? 'reply' : 'write': text, 'at': at.toIso8601String()};

  static After? fromJson(Object? x) {
    if (x is! Map<String, Object?> || x.length != 2) return null;
    final reply = x.containsKey('reply');
    final text = x[reply ? 'reply' : 'write'];
    final at = x['at'];
    final when = at is String ? DateTime.tryParse(at) : null;
    if (text is! String || when == null) return null;
    return _made(() => After(text, when, reply: reply));
  }

  @override
  bool operator ==(Object other) => other is After && other.text == text && other.at == at && other.reply == reply;

  @override
  int get hashCode => Object.hash(text, at, reply);
}

/// A night's conversation. While the [mirror] is open nothing else is held;
/// [built] is the told dreams it was made from (as the old opening's, D168).
/// [now]: Interpret Now was chosen. [alongside]: what came with the readings,
/// null before them and on a night read before version 7. [instruction] is the
/// first eight characters of the fingerprint of the instruction that answered,
/// empty before any did.
@immutable
final class Talk {
  Talk({
    List<String>? mirror,
    List<String>? built,
    List<Round> rounds = const [],
    this.now = false,
    this.alongside,
    List<After> after = const [],
    this.instruction = '',
  })  : mirror = mirror == null ? null : List.unmodifiable(mirror),
        built = built == null ? null : List.unmodifiable(built),
        rounds = List.unmodifiable(rounds),
        after = List.unmodifiable(after) {
    if (mirror != null && (mirror.isEmpty || mirror.any(_blank) || rounds.isNotEmpty || now || alongside != null || after.isNotEmpty)) {
      throw ArgumentError('mirror');
    }
    if (built != null && (mirror == null || built.isEmpty)) throw ArgumentError('built');
    for (var i = 0; i < rounds.length - 1; i++) {
      if (rounds[i].answer == null) throw ArgumentError('rounds');
    }
    if (instruction.isNotEmpty && !_instruction.hasMatch(instruction)) throw ArgumentError('instruction');
  }

  final List<String>? mirror;
  final List<String>? built;
  final List<Round> rounds;
  final bool now;
  final Alongside? alongside;
  final List<After> after;
  final String instruction;

  /// Whether the last round asked waits for its answer.
  bool get waiting => rounds.isNotEmpty && rounds.last.answer == null;

  /// Whether the last thing written still waits for its reply.
  bool get unanswered => after.isNotEmpty && !after.last.reply;

  /// This conversation, past its mirror, with what is given in place of its own.
  Talk next({List<Round>? rounds, bool? now, Alongside? alongside, List<After>? after, String? instruction}) => Talk(
        rounds: rounds ?? this.rounds,
        now: now ?? this.now,
        alongside: alongside ?? this.alongside,
        after: after ?? this.after,
        instruction: instruction ?? this.instruction,
      );

  Map<String, Object?> toJson() => {
        'mirror': mirror,
        'built': built,
        'rounds': [for (final r in rounds) r.toJson()],
        'now': now,
        'read': alongside?.toJson(),
        'after': [for (final a in after) a.toJson()],
        'instruction': instruction,
      };

  /// The conversation in [x] as a file holds it, or null when it is not one
  /// whole conversation.
  static Talk? fromJson(Object? x) {
    final m = _exactly(x, const {'mirror', 'built', 'rounds', 'now', 'read', 'after', 'instruction'});
    if (m == null) return null;
    final mirror = m['mirror'] == null ? null : _strings(m['mirror']);
    final built = m['built'] == null ? null : _strings(m['built']);
    if ((m['mirror'] != null && mirror == null) || (m['built'] != null && built == null)) return null;
    final rounds = m['rounds'];
    final now = m['now'];
    final after = m['after'];
    final instruction = m['instruction'];
    if (rounds is! List<Object?> || now is! bool || after is! List<Object?> || instruction is! String) return null;
    final asked = [for (final r in rounds) Round.fromJson(r)];
    final said = [for (final a in after) After.fromJson(a)];
    final alongside = m['read'] == null ? null : Alongside.fromJson(m['read']);
    if (asked.contains(null) || said.contains(null) || (m['read'] != null && alongside == null)) return null;
    return _made(() => Talk(
          mirror: mirror,
          built: built,
          rounds: asked.cast<Round>(),
          now: now,
          alongside: alongside,
          after: said.cast<After>(),
          instruction: instruction,
        ));
  }

  @override
  bool operator ==(Object other) =>
      other is Talk &&
      listEquals(other.mirror, mirror) &&
      listEquals(other.built, built) &&
      listEquals(other.rounds, rounds) &&
      other.now == now &&
      other.alongside == alongside &&
      listEquals(other.after, after) &&
      other.instruction == instruction;

  @override
  int get hashCode => Object.hash(
        switch (mirror) { null => null, final m => Object.hashAll(m) },
        Object.hashAll(rounds),
        now,
        alongside,
        Object.hashAll(after),
        instruction,
      );
}
