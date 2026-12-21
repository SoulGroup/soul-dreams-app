// The readings, in plain Dart (head's message 33; D134; D155 item 1): one
// POST to our server's /reading with the beta key and the night (its
// language and its dreams in words) and, only while Life Context is on, the
// sentences it keeps; nothing that names the phone (R4). What Start
// Interpretation does: the readings kept in the night, which is then read;
// a failure keeps nothing and logs a code (R3).
import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:souldreams/core/hosts.dart';
import 'package:souldreams/core/safe_log.dart';
import 'package:souldreams/journal/journal.dart';
import 'package:souldreams/journal/journal_store.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/life_context/life_context.dart';
import 'package:souldreams/readings/readings.dart';
import 'package:souldreams/settings/consents.dart';
import 'package:souldreams/settings/settings.dart';
import 'package:souldreams/settings/settings_controller.dart';
import 'package:souldreams/words/lines.g.dart' show Lang;

import '../fixtures.dart';
import '../journal/memory_journal_files.dart';
import '../journal/zones.dart';

/// Our server's door, on this Mac: what each request held, and the answer.
final class FakeServer {
  FakeServer._(this._server);

  final HttpServer _server;
  final requests = <({String method, String path, Map<String, List<String>> headers, String body})>[];
  int status = 200;

  /// When set, the reply's bytes as they are (not text), instead of [reply].
  List<int>? rawReply;
  String reply = jsonEncode({
    'readings': [
      {'lens': 0, 'text': '[one]'},
      {'lens': 2, 'text': '[two]'},
    ],
    'band': band,
    'usage': [call],
  });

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

/// The band as our server gives it (D171): the press and the series question.
const band = {'press': '[press]', 'series': {'lens': 1, 'text': '[series]'}};

/// One model call's counts, as our server gives them.
const call = {'step': 'readings', 'model': 'stand-in', 'input': 40, 'output': 9, 'cacheRead': 30, 'cacheWrite': 0, 'cost': 290};

void main() {
  setUpAll(() => initializeDateFormatting());

  final beta = 'Ab0' * 16;
  final readings = [Reading(0, '[one]'), Reading(2, '[two]')];
  final usage = [ModelUsage.fromJson(call)!];
  final theBand = Band(press: '[press]', series: Series(1, '[series]'));
  final answer = (readings: readings, band: theBand, usage: usage);
  final unkept = (readings: readings, band: theBand, usage: null);

  late List<String> lines;
  setUp(() {
    JournalStore.newQueueForTests();
    lines = [];
    final sink = SafeLog.sink;
    SafeLog.sink = lines.add;
    addTearDown(() => SafeLog.sink = sink);
  });

  // Two answers alike: the same readings and the same counts, or none.
  void same(NightAnswer a, NightAnswer b) {
    expect(a.readings, b.readings);
    expect(a.band, b.band);
    expect(a.usage, b.usage);
  }

  Future<int> failure(Future<void> f) async {
    try {
      await f;
    } on ReadingFailure catch (e) {
      return e.status;
    }
    fail('no failure');
  }

  group('the request', () {
    test("the night's language and dreams in words, and nothing else (D205)", () {
      final n = nightsFromFixtures()[1];
      final night = n.withEntries([...n.entries, Waiting('e' * 32)]);
      expect(requestOf(night), {'lang': n.lang.name, 'dreams': n.dreams});
    });

    test('one POST to /reading: beta key and the night alone', () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      final body = {'lang': 'sv', 'dreams': ['Ett hus.']};
      same(await postReading(server.url, beta, body), answer);
      final r = server.requests.single;
      expect(r.method, 'POST');
      expect(r.path, '/reading');
      expect(jsonDecode(r.body), body);
      expect(r.headers['authorization'], ['Bearer $beta']);
      expect(r.headers['content-type'], ['application/json; charset=utf-8']);
      expect(r.headers.keys.toSet(), {'authorization', 'host', 'content-length', 'content-type', 'accept-encoding'});
    });

    test("not 200: the server's status; no answer: 0", () async {
      final server = await FakeServer.start();
      for (final status in [204, 400, 401, 413, 500, 502]) {
        server.status = status;
        expect(await failure(postReading(server.url, beta, {})), status);
      }
      final gone = server.url;
      await server.stop();
      expect(await failure(postReading(gone, beta, {})), 0);
    });

    test('a reply that is not text: -1, or its own status', () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      server.rawReply = [0xff, 0xfe, 0x00];
      expect(await failure(postReading(server.url, beta, {})), -1);
      server.status = 502;
      expect(await failure(postReading(server.url, beta, {})), 502);
    });

    test('an answer that is not none to three whole readings: -1', () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      for (final reply in [
        'not json',
        '[]',
        // An arc with no reading beside it is not a night's answer.
        jsonEncode({'readings': [{'lens': 1, 'text': '[x]', 'kind': 'arc', 'why': '[w]'}], 'band': band, 'usage': []}),
        jsonEncode({'readings': 'x', 'band': band, 'usage': []}),
        jsonEncode({'readings': [for (var i = 0; i < 4; i++) {'lens': i, 'text': '[x]'}], 'band': band, 'usage': []}),
        jsonEncode({'readings': [{'lens': -1, 'text': '[x]'}], 'band': band, 'usage': []}),
        jsonEncode({'readings': [{'lens': 1, 'text': ''}], 'band': band, 'usage': []}),
        jsonEncode({'readings': [{'lens': '1', 'text': '[x]'}], 'band': band, 'usage': []}),
        jsonEncode({'readings': [{'lens': 1, 'text': '[x]', 'extra': 1}], 'band': band, 'usage': []}),
        jsonEncode({'readings': [{'lens': 1, 'text': '[x]'}], 'band': band, 'usage': [], 'extra': 1}),
        // The calls' counts: missing, or not whole.
        jsonEncode({'readings': [{'lens': 1, 'text': '[x]'}], 'band': band}),
        jsonEncode({'readings': [{'lens': 1, 'text': '[x]'}], 'band': band, 'usage': 'x'}),
        jsonEncode({'readings': [{'lens': 1, 'text': '[x]'}], 'band': band, 'usage': [{...call, 'input': -1}]}),
      ]) {
        server.reply = reply;
        expect(await failure(postReading(server.url, beta, {})), -1, reason: reply);
      }
    });

    // D194 (head's message 42 item 3): no reading at all is a night that was read, not a failure.
    test('an answer with no readings is accepted', () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      server.reply = jsonEncode({'readings': [], 'band': band, 'usage': []});
      final got = await postReading(server.url, beta, {});
      expect(got.readings, isEmpty);
      expect(got.band.press, theBand.press);
      expect(got.band.series?.text, theBand.series?.text);
      expect(got.usage, isEmpty);
    });

    // D171: the band comes whole with the readings, or the reading fails.
    test('a band of the wrong shape: -1, the same as unreadable', () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      final one = [{'lens': 1, 'text': '[x]'}];
      for (final b in <Object?>[
        null,
        'x',
        <String, Object?>{},
        {'press': '[p]'},
        {'series': null},
        {...band, 'extra': 1},
        {...band, 'press': 7},
        {...band, 'press': ''},
        {...band, 'press': ' '},
        {...band, 'series': 'x'},
        {...band, 'series': <String, Object?>{}},
        {...band, 'series': {'lens': -1, 'text': '[s]'}},
        {...band, 'series': {'lens': '1', 'text': '[s]'}},
        {...band, 'series': {'lens': 1, 'text': ''}},
        {...band, 'series': {'lens': 1, 'text': ' '}},
        {...band, 'series': {'lens': 1, 'text': 7}},
        {...band, 'series': {'lens': 1}},
        {...band, 'series': {'lens': 1, 'text': '[s]', 'extra': 1}},
      ]) {
        server.reply = jsonEncode({'readings': one, 'band': b, 'usage': []});
        expect(await failure(postReading(server.url, beta, {})), -1, reason: '$b');
      }
      server.reply = jsonEncode({'readings': one, 'usage': []});
      expect(await failure(postReading(server.url, beta, {})), -1);
    });

    test('a band with no press and no series question reads', () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      server.reply = jsonEncode({'readings': [{'lens': 1, 'text': '[x]'}], 'band': {'press': null, 'series': null}, 'usage': []});
      final a = await postReading(server.url, beta, {});
      expect(a.band, Band());
      expect(a.readings, [Reading(1, '[x]')]);
    });

    // Head's message 73: a reading names the concepts it listed (hidden); the phone keeps them to send them back.
    test('a reading keeps its concepts and its dream', () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      server.reply = jsonEncode({
        'readings': [
          {'lens': 0, 'text': '[a]', 'kind': 'reading', 'why': null, 'dream': 1, 'concepts': ['[k1]', '[k2]']},
          {'lens': 2, 'text': '[b]', 'kind': 'reading', 'why': null, 'concepts': ['[k3]']},
          {'lens': 1, 'text': '[c]', 'kind': 'decline', 'why': null},
        ],
        'band': {'press': null, 'series': null},
        'usage': [],
      });
      final got = await postReading(server.url, beta, {});
      expect(got.readings, [
        Reading(0, '[a]', dream: 1, concepts: ['[k1]', '[k2]']),
        Reading(2, '[b]', concepts: ['[k3]']),
        Reading(1, '[c]', kind: ReadingKind.decline),
      ]);
      expect(got.readings[0].concepts, ['[k1]', '[k2]']);
      expect(got.readings[2].concepts, isEmpty);
    });

    test('bad concepts, or an arc, are no answer: -1', () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      Map<String, Object?> reading(Map<String, Object?> more) =>
          {'lens': 0, 'text': '[a]', 'kind': 'reading', 'why': null, ...more};
      for (final readings in [
        [reading({'concepts': '[k]'})],
        [reading({'concepts': [7]})],
        [reading({'concepts': ['']})],
        [reading({'concepts': [' ']})],
        [reading({'concepts': null})],
        // The arc left the server's kinds (message 73): a reading, or a decline.
        [reading({}), reading({'kind': 'arc'})],
        [reading({'kind': 'arc'})],
        [reading({'kind': 'other'})],
      ]) {
        server.reply = jsonEncode({'readings': readings, 'band': {'press': null, 'series': null}, 'usage': []});
        expect(await failure(postReading(server.url, beta, {})), -1, reason: '$readings');
      }
    });

    test("Dev's own: our server, with a well-shaped beta key", () async {
      final server = await FakeServer.start();
      addTearDown(server.stop);
      // The calls' counts kept only when asked (head's message 34).
      same(await liveReading(betaKey: beta, server: '${server.url}')({}), unkept);
      same(await liveReading(betaKey: beta, server: '${server.url}', keepUsage: true)({}), answer);
      expect(await failure(liveReading(betaKey: 'short', server: '${server.url}')({})), -2);
      expect(await failure(liveReading(betaKey: beta, server: '')({})), -2);
      expect(server.requests, hasLength(2));
      expect(Hosts.server, isNotEmpty);
    });
  });

  group('Life Context (D134; head\'s messages 72 and 73)', () {
    late DateTime now;
    final passages = [for (final n in inventedNights()) ...n.waking];

    Future<(Journal, SettingsController, LifeContext, List<Night>)> open({bool on = true}) async {
      now = DateTime.utc(2026, 11, 22, 9);
      final store = await JournalStore.open(MemoryJournalFiles());
      final journal = Journal(store, zone: const FixedZone(1), now: () => now, random: Random(4));
      final nights = nightsFromFixtures();
      for (final n in nights) {
        await store.save(n);
      }
      final settings = SettingsController(
        journal,
        consents: Consents.answered({Consent.readings: true, Consent.lifeContext: on}, now),
        settings: Settings(),
      );
      return (journal, settings, LifeContext(journal, settings), nights);
    }

    test('On: kept words of other nights, each with a day', () async {
      final (_, _, life, nights) = await open();
      await life.capture(nights.first.id, passages.first.text);
      await life.capture(nights[1].id, passages[1].text);
      final words = await life.words(tonight: nights.first.id, lang: Lang.en);
      expect(words, [for (final s in passages[1].sentences) {'text': s, 'date': '22 November'}]);
    });

    test("tonight's own night is never among them", () async {
      final (_, _, life, nights) = await open();
      await life.capture(nights.first.id, passages.first.text);
      expect(await life.words(tonight: nights.first.id, lang: Lang.en), isEmpty);
      expect(await life.words(tonight: nights[1].id, lang: Lang.en), isNotEmpty);
    });

    test('On with nothing kept: none', () async {
      final (_, _, life, nights) = await open();
      expect(await life.words(tonight: nights.first.id, lang: Lang.en), isEmpty);
    });

    test('Off: nothing kept is sent, and it comes back On', () async {
      final (_, settings, life, nights) = await open();
      await life.capture(nights.first.id, passages.first.text);
      await settings.answer(Consent.lifeContext, false);
      expect(await life.words(tonight: nights[1].id, lang: Lang.en), isEmpty);
      await settings.answer(Consent.lifeContext, true);
      expect(await life.words(tonight: nights[1].id, lang: Lang.en), hasLength(passages.first.sentences.length));
    });

    test('Off while the kept sentences are read: nothing is sent', () async {
      final (_, settings, life, nights) = await open();
      await life.capture(nights.first.id, passages.first.text);
      final asked = life.words(tonight: nights[1].id, lang: Lang.en);
      final off = settings.answer(Consent.lifeContext, false);
      expect(await asked, isEmpty);
      await off;
    });

    test("the request carries `kept`, or no key at all", () async {
      final (_, _, _, nights) = await open();
      const words = [
        {'text': '[kept]', 'date': '3 December'},
      ];
      expect(requestOf(nights[1]).containsKey('kept'), isFalse);
      expect(requestOf(nights[1], kept: const []).containsKey('kept'), isFalse);
      expect(requestOf(nights[1], kept: words)['kept'], words);
    });

    test('the Reader gives kept words only while On, tonight left out', () async {
      final (_, settings, life, nights) = await open();
      await life.capture(nights.first.id, passages.first.text);
      final sent = <Map<String, Object?>>[];
      final reader = Reader((body) async {
        sent.add(body);
        return answer;
      }, kept: (night, lang) => life.words(tonight: night, lang: lang));
      same(await reader.read(nights[1]), answer);
      await reader.read(nights.first);
      await settings.answer(Consent.lifeContext, false);
      await reader.read(nights[1]);
      expect(sent[0]['kept'], [for (final s in passages.first.sentences) {'text': s, 'date': '22 November'}]);
      expect(sent[1].containsKey('kept'), isFalse);
      expect(sent[2].containsKey('kept'), isFalse);
      expect(sent[2], requestOf(nights[1]));
    });

    test('a Reader with no source sends no kept words', () async {
      final (_, _, _, nights) = await open();
      final sent = <Map<String, Object?>>[];
      await Reader((body) async {
        sent.add(body);
        return answer;
      }).read(nights[1]);
      expect(sent.single.containsKey('kept'), isFalse);
    });
  });

  // The night kept: its readings and its opening (D155 item 2; D164 item 2).
  group('the night kept', () {
    late Journal journal;
    late List<Night> nights;

    setUp(() async {
      final store = await JournalStore.open(MemoryJournalFiles());
      journal = Journal(store, zone: const FixedZone(1), random: Random(4));
      nights = nightsFromFixtures();
      for (final n in nights) {
        await store.save(n);
      }
    });

    test('keepReadings: a night read keeps its first readings', () async {
      expect(await journal.keepReadings(nights[0].id, readings), isTrue);
      expect(await journal.keepReadings(nights[0].id, [Reading(1, '[x]')]), isTrue);
      expect((await journal.night(nights[0].id))!.readings, readings);
      expect(await journal.keepReadings('f' * 32, readings), isFalse);
    });

    // D164 item 2: the opening kept in the night, written whole each time.
    test('keepOpening: kept in an unread night, with its calls', () async {
      final o = Opening(turns: [Turn(TurnKind.stoodOut)]);
      expect(await journal.keepOpening(nights[0].id, o, usage: usage), isTrue);
      final kept = (await journal.night(nights[0].id))!;
      expect(kept.opening, o);
      expect(kept.usage, usage);
      expect(kept.readings, isNull);
      expect(await journal.keepOpening(nights[0].id, null), isTrue);
      expect((await journal.night(nights[0].id))!.opening, isNull);
      expect(await journal.keepOpening('f' * 32, o), isFalse);
    });

    test('keepOpening: the mirror confirmed, the dreams as corrected', () async {
      final o = Opening(turns: [Turn(TurnKind.stoodOut)]);
      expect(nights[3].dreams, hasLength(3));
      expect(await journal.keepOpening(nights[3].id, o, dreams: ['[a]', '[b]']), isTrue);
      final kept = (await journal.night(nights[3].id))!;
      expect(kept.dreams, ['[a]', '[b]']);
      expect(kept.opening, o);
    });

    test('keepOpening: the waiting recordings stay, after the corrected dreams', () async {
      final store = await JournalStore.open(MemoryJournalFiles());
      final j = Journal(store, zone: const FixedZone(1), random: Random(4));
      final n = nights[3].withEntries([Waiting('e' * 32), ...nights[3].entries]);
      await store.save(n);
      expect(await j.keepOpening(n.id, Opening(turns: [Turn(TurnKind.stoodOut)]), dreams: ['[a]']), isTrue);
      expect((await j.night(n.id))!.entries, [const Told('[a]'), Waiting('e' * 32)]);
    });

    test('keepOpening: a read night keeps the opening it was read with', () async {
      final o = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]);
      await journal.keepReadings(nights[0].id, readings, opening: o);
      expect(await journal.keepOpening(nights[0].id, null, dreams: ['[x]']), isTrue);
      final read = (await journal.night(nights[0].id))!;
      expect(read.opening, o);
      expect(read.readings, readings);
      expect(read.dreams, nights[0].dreams);
    });
  });
}

/// A folder that cannot be read once [failing] is set.
final class BrokenFiles extends MemoryJournalFiles {
  bool failing = false;

  @override
  Future<Uint8List?> read(String name) async => failing ? throw StateError('journal-io') : super.read(name);
}
