// The phone's waits (D182; the orchestration plan's question 15): the
// answers the server composes in several model calls wait up to 290
// seconds, inside the Cohort 0 function's five minutes; the correction and
// the connection keep 30. Every word here is a placeholder (R2).
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/readings/readings.dart';

String _code(String path) => File(path).readAsLinesSync().map((line) => line.split('//').first).join('\n');

void main() {
  test('the chain wait is 290 seconds', () {
    expect(chainWait, const Duration(seconds: 290));
  });

  test('a slow answer past its wait is no answer (0)', () async {
    final server = await HttpServer.bind(InternetAddress.loopbackIPv4, 0);
    addTearDown(() => server.close(force: true));
    server.listen((request) async {
      await Future<void>.delayed(const Duration(milliseconds: 400));
      request.response.write('{}');
      await request.response.close();
    });
    final url = Uri.parse('http://127.0.0.1:${server.port}/');
    final quick = postJson(url, 'reading', 'b', {}, wait: const Duration(milliseconds: 50));
    await expectLater(quick, throwsA(isA<ReadingFailure>().having((e) => e.status, 'status', 0)));
    expect(await postJson(url, 'reading', 'b', {}, wait: const Duration(seconds: 5)), <String, Object?>{});
  });

  test('mirror, turn, readings and reflection wait the chain; correction does not', () {
    final opening = _code('lib/readings/opening.dart');
    for (final path in ['mirror', 'opening']) {
      expect(opening, contains("postJson(server, '$path', betaKey, body, wait: chainWait)"), reason: path);
    }
    expect(opening, contains("postJson(server, 'correction', betaKey, body);"));
    expect(
      _code('lib/readings/readings.dart'),
      contains("postJson(server, 'reading', betaKey, body, wait: chainWait)"),
    );
    expect(
      _code('lib/readings/close.dart'),
      contains("postJson(server, 'reflection', betaKey, body, wait: chainWait)"),
    );
  });
}
