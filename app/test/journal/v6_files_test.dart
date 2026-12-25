// Every frozen version 6 file opens, and saving it in the current version
// loses nothing: every field it held is there unchanged.
import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/night.dart';

import 'v6_files.dart';

void main() {
  final files = v6Files();

  test('one file for each state of a version 6 night', () {
    expect(files.keys, [
      'unread',
      'mirror',
      'midOpening',
      'read',
      'readWithClose',
      'readEmpty',
      'readDeclines',
      'waiting',
      'writtenBefore',
    ]);
    expect(files.values.map((f) => f['version']), everyElement(6));
    expect(files.values.map((f) => f['id']).toSet(), hasLength(files.length));
  });

  test('the files hold what is to be counted', () {
    final all = files.values.map(heldIn);
    expect(all.fold(0, (n, h) => n + h.dreams), 14);
    expect(all.fold(0, (n, h) => n + h.answers), 4);
    expect(all.fold(0, (n, h) => n + h.readings), 8);
    expect(all.fold(0, (n, h) => n + h.writes), 5);
    expect(all.fold(0, (n, h) => n + h.reflections), 3);
  });

  for (final MapEntry(key: name, value: file) in files.entries) {
    test('$name opens and keeps everything when saved', () {
      final night = decodeNight(v6Bytes(file))!;
      expect(night.id, file['id']);
      final saved = jsonDecode(utf8.decode(encodeNight(night))) as Map<String, Object?>;
      expect(heldIn(saved), heldIn(file));
      for (final key in file.keys.where((k) => k != 'version')) {
        expect(jsonEncode(saved[key]), jsonEncode(file[key]), reason: '$name: $key');
      }
      expect(decodeNight(encodeNight(night)), night);
    });
  }
}
