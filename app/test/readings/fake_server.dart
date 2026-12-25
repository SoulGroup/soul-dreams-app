// A server on the loopback for the phone's calls: what was asked, and the
// reply to give. Every word here is a placeholder (R2).
import 'dart:convert';
import 'dart:io';

/// One model call, as our server names it.
const call = {
  'step': 'night',
  'model': 'stand-in',
  'input': 1,
  'output': 2,
  'cacheRead': 0,
  'cacheWrite': 0,
  'cost': 3,
};

final class FakeServer {
  FakeServer._(this._server);

  final HttpServer _server;
  final requests = <({String method, String path, Map<String, List<String>> headers, String body})>[];
  int status = 200;

  /// How long the reply waits.
  Duration delay = Duration.zero;

  /// When set, the reply's bytes as they are (not text), instead of [reply].
  List<int>? rawReply;
  String reply = '{}';

  Uri get url => Uri.parse('http://127.0.0.1:${_server.port}/');

  static Future<FakeServer> start() async {
    final server = await HttpServer.bind(InternetAddress.loopbackIPv4, 0);
    final fake = FakeServer._(server);
    server.listen(fake._handle);
    return fake;
  }

  Future<void> _handle(HttpRequest request) async {
    final headers = <String, List<String>>{};
    request.headers.forEach((name, values) => headers[name] = values);
    final body = await utf8.decodeStream(request);
    requests.add((method: request.method, path: request.uri.path, headers: headers, body: body));
    await Future<void>.delayed(delay);
    request.response.statusCode = status;
    if (rawReply case final raw?) {
      request.response.add(raw);
    } else {
      request.response.write(reply);
    }
    await request.response.close();
  }

  Future<void> stop() => _server.close(force: true);
}
