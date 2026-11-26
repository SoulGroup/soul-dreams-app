import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/core/safe_log.dart';

void main() {
  final lines = <String>[];
  final original = SafeLog.sink;
  setUp(() {
    lines.clear();
    SafeLog.sink = lines.add;
  });
  tearDown(() => SafeLog.sink = original);

  test('an event with numbers is its code, then the numbers', () {
    SafeLog.event(LogEvent.appStarted, [1, 2.5]);
    expect(lines, ['appStarted 1 2.5']);
  });

  test("the close's events: codes and numbers only (D171)", () {
    SafeLog.event(LogEvent.closeFailed, [0, 502]);
    SafeLog.event(LogEvent.closeKeepFailed);
    SafeLog.event(LogEvent.closeReadFailed);
    SafeLog.event(LogEvent.reflectionRead);
    SafeLog.event(LogEvent.closeStartFailed);
    expect(lines, ['closeFailed 0 502', 'closeKeepFailed', 'closeReadFailed', 'reflectionRead', 'closeStartFailed']);
  });

  test('an event alone is its code', () {
    SafeLog.event(LogEvent.wrongFlavour);
    expect(lines, ['wrongFlavour']);
  });
}
