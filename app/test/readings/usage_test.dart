// A malformed usage record (head's message 48, banked item 176 (a)): in
// SoulDreams Dev it fails the call loudly (-1, C4-P·6); in any other build
// it is ignored and counted (usageMalformed, with the route and how many),
// and never fails a mirror, a turn, a correction, a reading or a
// reflection. Every word here is a placeholder (R2).
import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/close.dart';
import 'package:souldreams/readings/opening.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/readings/usage.dart';

import 'readings_test.dart' show FakeServer, band;

const _call = {
  'step': 'readings',
  'model': 'stand-in',
  'input': 1,
  'output': 2,
  'cacheRead': 0,
  'cacheWrite': 0,
  'cost': 3,
};

// The usage shapes that are not whole: a cost not whole millionths (the
// first real mirror, Task 18), a count below zero, a key missing, a record
// that is not a map, and a list that is not a list.
final _malformed = <Object?>[
  [
    {..._call, 'cost': 6890.4},
  ],
  [
    {..._call, 'input': -1},
  ],
  [
    {..._call}..remove('model'),
  ],
  ['[call]'],
  {'calls': 1},
];

void main() {
  final beta = 'Ab0' * 16;

  late List<String> lines;
  setUp(() {
    lines = [];
    final sink = SafeLog.sink;
    SafeLog.sink = lines.add;
    addTearDown(() => SafeLog.sink = sink);
  });

  Future<int> failure(Future<void> f) async {
    try {
      await f;
    } on ReadingFailure catch (e) {
      return e.status;
    }
    fail('no failure');
  }

  group('usageOf', () {
    test('whole calls: the same, strict or not, nothing logged', () {
      for (final strict in [true, false]) {
        expect(usageOf([_call, _call], UsageRoute.reading, strict: strict), [
          ModelUsage.fromJson(_call),
          ModelUsage.fromJson(_call),
        ]);
        expect(usageOf([], UsageRoute.reading, strict: strict), isEmpty);
      }
      expect(lines, isEmpty);
    });

    test('strict (SoulDreams Dev): any malformed record refuses the whole usage', () {
      for (final x in _malformed) {
        expect(usageOf(x, UsageRoute.mirror, strict: true), isNull, reason: '$x');
      }
      expect(lines, isEmpty);
    });

    test('not strict: malformed records ignored and counted, whole ones kept', () {
      expect(
        usageOf(
          [
            _call,
            {..._call, 'cost': 6890.4},
            '[call]',
          ],
          UsageRoute.opening,
          strict: false,
        ),
        [ModelUsage.fromJson(_call)],
      );
      expect(lines, ['usageMalformed 1 2']);
      lines.clear();
      expect(usageOf({'calls': 1}, UsageRoute.reflection, strict: false), isEmpty);
      expect(lines, ['usageMalformed 4 1']);
    });

    test('the routes, as the log numbers them', () {
      expect(UsageRoute.values.map((r) => r.name), ['mirror', 'opening', 'correction', 'reading', 'reflection', 'questions']);
    });
  });

  group('our server', () {
    late FakeServer server;
    setUp(() async {
      server = await FakeServer.start();
      addTearDown(server.stop);
    });

    final bad = [
      {..._call, 'cost': 6890.4},
    ];

    test('the mirror: -1 when strict; read, counted, when not', () async {
      final body = {
        'lang': 'en',
        'dreams': ['[a]'],
      };
      server.reply = jsonEncode({
        'dreams': ['[a]'],
        'usage': bad,
      });
      expect(await failure(postMirror(server.url, beta, body)), -1);
      final answer = await postMirror(server.url, beta, body, strictUsage: false);
      expect(answer.dreams, ['[a]']);
      expect(answer.usage, isEmpty);
      expect(lines, ['usageMalformed 0 1']);
    });

    test('a turn: -1 when strict; read, counted, when not', () async {
      final body = {
        'lang': 'en',
        'dreams': ['[a]'],
        'turns': [],
      };
      server.reply = jsonEncode({
        'next': {'kind': 'readings', 'line': null, 'image': null},
        'usage': bad,
      });
      expect(await failure(postOpening(server.url, beta, body)), -1);
      final answer = await postOpening(server.url, beta, body, strictUsage: false);
      expect(answer.next, null);
      expect(answer.usage, isEmpty);
      expect(lines, ['usageMalformed 1 1']);
    });

    test('a correction: -1 when strict; read, counted, when not', () async {
      final body = {
        'lang': 'en',
        'dreams': ['[a]'],
        'utterance': '[b]',
      };
      server.reply = jsonEncode({'ops': [], 'unapplied': '[b]', 'usage': bad});
      expect(await failure(postCorrection(server.url, beta, body)), -1);
      final answer = await postCorrection(server.url, beta, body, strictUsage: false);
      expect(answer.unapplied, '[b]');
      expect(answer.usage, isEmpty);
      expect(lines, ['usageMalformed 2 1']);
    });

    test('a reading: -1 when strict; read, counted, when not', () async {
      final body = {
        'lang': 'en',
        'dreams': ['[a]'],
      };
      server.reply = jsonEncode({
        'readings': [
          {'lens': 0, 'text': '[one]'},
        ],
        'band': band,
        'usage': bad,
      });
      expect(await failure(postReading(server.url, beta, body)), -1);
      final answer = await postReading(server.url, beta, body, strictUsage: false);
      expect(answer.readings.single.text, '[one]');
      expect(answer.usage, isEmpty);
      expect(lines, ['usageMalformed 3 1']);
    });

    test('a reflection: -1 when strict; read, counted, when not', () async {
      final body = {
        'lang': 'en',
        'read': false,
        'dreams': ['[a]'],
        'writes': ['[b]'],
        'from': 0,
        'quoted': [],
        'given': 0,
      };
      server.reply = jsonEncode({'reflection': null, 'left_out': false, 'usage': bad});
      expect(await failure(postReflection(server.url, beta, body)), -1);
      final answer = await postReflection(server.url, beta, body, strictUsage: false);
      expect(answer.text, null);
      expect(answer.usage, isEmpty);
      expect(lines, ['usageMalformed 4 1']);
    });

    test('a missing usage key fails the shape, strict or not', () async {
      server.reply = jsonEncode({
        'dreams': ['[a]'],
      });
      expect(
        await failure(
          postMirror(server.url, beta, {
            'dreams': ['[a]'],
          }, strictUsage: false),
        ),
        -1,
      );
    });

    test('live senders are lenient unless Dev asks for strict usage', () async {
      final at = server.url.toString();
      final night = {
        'lang': 'en',
        'dreams': ['[a]'],
      };
      server.reply = jsonEncode({
        'dreams': ['[a]'],
        'usage': bad,
      });
      expect((await liveOpening(betaKey: beta, server: at).mirror(night)).dreams, ['[a]']);
      expect(await failure(liveOpening(betaKey: beta, server: at, strictUsage: true).mirror(night)), -1);
      server.reply = jsonEncode({
        'readings': [
          {'lens': 0, 'text': '[one]'},
        ],
        'band': band,
        'usage': bad,
      });
      expect((await liveReading(betaKey: beta, server: at)(night)).readings.single.text, '[one]');
      expect(await failure(liveReading(betaKey: beta, server: at, strictUsage: true)(night)), -1);
      final unread = {
        'lang': 'en',
        'read': false,
        'dreams': ['[a]'],
        'writes': ['[b]'],
        'from': 0,
        'quoted': [],
        'given': 0,
      };
      server.reply = jsonEncode({'reflection': null, 'left_out': false, 'usage': bad});
      expect((await liveReflection(betaKey: beta, server: at)(unread)).text, isNull);
      expect(await failure(liveReflection(betaKey: beta, server: at, strictUsage: true)(unread)), -1);
      expect(lines, ['usageMalformed 0 1', 'usageMalformed 3 1', 'usageMalformed 4 1']);
    });
  });
}
