// The frozen version 6 night files (docs/plans/one-conversation.md): as the
// version 6 encoder wrote them, one for each state, all invented (R2).
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

/// Each frozen file by its state's name, as its JSON.
Map<String, Map<String, Object?>> v6Files() {
  final json = jsonDecode(File('../fixtures/invented-nights.json').readAsStringSync()) as Map<String, Object?>;
  return {
    for (final e in (json['v6Files'] as Map<String, Object?>).entries) e.key: e.value as Map<String, Object?>,
  };
}

/// The bytes of one frozen file.
Uint8List v6Bytes(Map<String, Object?> file) => utf8.encode(jsonEncode(file));

/// What a night file holds, counted from its JSON alone.
typedef Held = ({int dreams, int answers, int readings, int writes, int reflections});

Held heldIn(Map<String, Object?> file) {
  List<Object?> list(Object? x) => x as List<Object?>? ?? const [];
  Map<String, Object?> map(Object? x) => x as Map<String, Object?>? ?? const {};
  final close = map(file['close']);
  final before = map(file['before']);
  final asked = [...list(map(file['opening'])['turns']), ...list(close['asked'])];
  return (
    dreams: list(file['dreams']).length,
    answers: asked.where((t) => map(t)['answer'] != null).length,
    readings: list(file['readings']).length,
    writes: list(close['writes']).length + list(before['writes']).length,
    reflections: list(close['reflections']).length + list(close['responses']).length + list(before['reflections']).length,
  );
}
