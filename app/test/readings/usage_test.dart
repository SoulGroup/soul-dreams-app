// The calls' counts in our server's answers (head's messages 34 and 48): in
// SoulDreams Dev a usage record that is not whole fails the call; in any other
// build it is ignored and counted. Every word here is a placeholder (R2).
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/usage.dart';

const _call = {'step': 'night', 'model': 'stand-in', 'input': 1, 'output': 2, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 3};

// The usage shapes that are not whole.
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
  late List<String> lines;
  setUp(() {
    lines = [];
    final sink = SafeLog.sink;
    SafeLog.sink = lines.add;
    addTearDown(() => SafeLog.sink = sink);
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
        UsageRoute.correction,
        strict: false,
      ),
      [ModelUsage.fromJson(_call)],
    );
    expect(lines, ['usageMalformed 2 2']);
    lines.clear();
    expect(usageOf({'calls': 1}, UsageRoute.night, strict: false), isEmpty);
    expect(lines, ['usageMalformed 6 1']);
  });
}
