// The night's three calls (D213): what goes, what comes back, what is
// refused, and the two further tries. Every word here is a placeholder (R2).
import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/readings/correction.dart';
import 'package:souldreams/readings/send.dart';

import 'fake_server.dart';

Matcher failed(int status) => throwsA(isA<SendFailure>().having((e) => e.status, 'status', status));

const _scenery = {
  'landscape': '[land]',
  'light': '[light]',
  'weather': '[weather]',
  'colour': ['[one]', '[two]'],
  'mood': '[mood]',
};

Map<String, Object?> _reads({Object? readings, Object? scenery = _scenery}) => {
  'kind': 'readings',
  'readings':
      readings ??
      [
        {'lens': 0, 'text': '[first]', 'standsOn': ['[word]']},
        {'lens': 11, 'text': '[second]', 'standsOn': <String>[]},
      ],
  'across': '[across]',
  'back': ['[back]'],
  'images': ['[image]'],
  'scenery': scenery,
};

Map<String, Object?> _top(Object? answer) => {'answer': answer, 'instruction': 'abcd1234', 'usage': [call]};

void main() {
  final beta = 'Ab0' * 16;
  late FakeServer server;
  setUp(() async {
    server = await FakeServer.start();
    addTearDown(server.stop);
  });

  test('one turn: one post to /night, key and body alone', () async {
    server.reply = jsonEncode(_top({'kind': 'questions', 'questions': ['[q]']}));
    final answer = await postNight(server.url, beta, {'want': 'read'});
    expect(answer, isA<Asks>().having((a) => a.questions, 'questions', ['[q]']));
    expect(answer.instruction, 'abcd1234');
    expect(answer.usage!.single.cost, 3);
    final sent = server.requests.single;
    expect((sent.method, sent.path, sent.body), ('POST', '/night', '{"want":"read"}'));
    expect(sent.headers['authorization'], ['Bearer $beta']);
    expect(sent.headers.containsKey('cookie'), isFalse);
    expect(sent.headers.containsKey('user-agent'), isFalse);
  });

  test('readings and what comes with them', () {
    final a = nightAnswerOf(_top(_reads())) as Reads;
    expect([for (final r in a.readings) r.lens], [0, 11]);
    expect([for (final r in a.readings) r.text], ['[first]', '[second]']);
    expect(a.readings.first.standsOn, ['[word]']);
    expect(a.across, '[across]');
    expect(a.back, ['[back]']);
    expect(a.images, ['[image]']);
    expect(a.scenery, Scenery.fromJson(_scenery));
    expect((nightAnswerOf(_top(_reads(scenery: null))) as Reads).scenery, isNull);
  });

  test('a reply', () {
    expect(nightAnswerOf(_top({'kind': 'reply', 'reply': '[reply]'})), isA<Replies>().having((a) => a.reply, 'reply', '[reply]'));
  });

  test('an answer not of its shape is -1', () {
    for (final (name, answer) in [
      ('no kind', <String, Object?>{}),
      ('another kind', {'kind': 'close'}),
      ('no question', {'kind': 'questions', 'questions': <String>[]}),
      ('a blank question', {'kind': 'questions', 'questions': [' ']}),
      ('a key more', {'kind': 'reply', 'reply': '[r]', 'more': 1}),
      ('a blank reply', {'kind': 'reply', 'reply': ''}),
      ('no reading', _reads(readings: <Object>[])),
      ('four readings', _reads(readings: [for (var i = 0; i < 4; i++) {'lens': i, 'text': '[r]', 'standsOn': <String>[]}])),
      ('a blank reading', _reads(readings: [{'lens': 0, 'text': ' ', 'standsOn': <String>[]}])),
      ('a scenery of another shape', _reads(scenery: {'landscape': '[land]'})),
    ]) {
      expect(() => nightAnswerOf(_top(answer)), failed(-1), reason: name);
    }
    expect(() => nightAnswerOf({'answer': _reads(), 'usage': [call]}), failed(-1));
  });

  test('a usage not whole fails only where strict', () {
    final json = {..._top({'kind': 'reply', 'reply': '[r]'}), 'usage': [{'step': 'night'}]};
    expect(() => nightAnswerOf(json), failed(-1));
    expect(nightAnswerOf(json, strictUsage: false).usage, isEmpty);
  });

  test('the mirror: the dreams read back', () async {
    server.reply = jsonEncode({'dreams': ['[a]', '[b]'], 'usage': [call]});
    final answer = await postMirror(server.url, beta, {'lang': 'en'});
    expect(answer.dreams, ['[a]', '[b]']);
    expect(server.requests.single.path, '/mirror');
    for (final reply in [{'dreams': <String>[], 'usage': <Object>[]}, {'dreams': [''], 'usage': <Object>[]}, {'dreams': ['[a]']}]) {
      server.reply = jsonEncode(reply);
      await expectLater(postMirror(server.url, beta, {}), failed(-1));
    }
  });

  test('the correction: the operations, a malformed one refused', () async {
    server.reply = jsonEncode({'ops': [{'op': 'merge', 'first': 1, 'second': 2}], 'unapplied': '', 'usage': [call]});
    final answer = await postCorrection(server.url, beta, {});
    expect(answer.ops, [const MergeOp(first: 1, second: 2)]);
    server.reply = jsonEncode({'ops': [{'op': 'merge'}], 'unapplied': '', 'usage': <Object>[]});
    await expectLater(postCorrection(server.url, beta, {}), failed(-1));
  });

  test('not 200 is its status; not JSON -1; nobody there 0', () async {
    server.status = 422;
    await expectLater(postNight(server.url, beta, {}), failed(422));
    server
      ..status = 200
      ..reply = 'nothing';
    await expectLater(postNight(server.url, beta, {}), failed(-1));
    final gone = server.url;
    await server.stop();
    await expectLater(postNight(gone, beta, {}), failed(0));
  });

  test('a slow answer past its wait is no answer (0)', () async {
    expect(answerWait, const Duration(seconds: 290));
    server.delay = const Duration(seconds: 1);
    await expectLater(postJson(server.url, 'night', beta, {}, wait: const Duration(milliseconds: 300)), failed(0));
    expect(await postJson(server.url, 'night', beta, {}), <String, Object?>{});
  });

  group('tried', () {
    Future<(Object?, int)> run(List<int?> statuses, {bool Function()? again}) async {
      var made = 0;
      Object? out;
      try {
        out = await tried(() async {
          final status = statuses[made++];
          if (status != null) throw SendFailure(status);
          return 'given';
        }, again: again);
      } on SendFailure catch (e) {
        out = e.status;
      }
      return (out, made);
    }

    test('a failure is tried twice more, then thrown', () async {
      expect(await run([502, 0, null]), ('given', 3));
      expect(await run([502, 0, -1, null]), (-1, 3));
    });

    test('what another try cannot change is not tried again', () async {
      for (final status in [-2, 400, 401, 404, 413, 422]) {
        expect(await run([status, null]), (status, 1), reason: '$status');
      }
    });

    test('nothing more once the page is gone', () async {
      expect(await run([502, null], again: () => false), (502, 1));
    });
  });

  test('our server, the beta key; counts kept only where asked', () async {
    server.reply = jsonEncode(_top(_reads()));
    final kept = await liveNight(betaKey: beta, server: server.url.toString(), keepUsage: true).night({});
    expect(kept.usage, hasLength(1));
    final dropped = await liveNight(betaKey: beta, server: server.url.toString()).night({}) as Reads;
    expect(dropped.usage, isNull);
    expect(dropped.across, '[across]');
    expect(dropped.scenery, Scenery.fromJson(_scenery));
    expect(dropped.images, ['[image]']);
    for (final (key, url) in [('short', server.url.toString()), (beta, ''), ('${beta}x', server.url.toString())]) {
      final send = liveNight(betaKey: key, server: url);
      await expectLater(send.night({}), failed(-2));
      await expectLater(send.mirror({}), failed(-2));
      await expectLater(send.correct!({}), failed(-2));
    }
    expect(server.requests, hasLength(2));
  });
}
