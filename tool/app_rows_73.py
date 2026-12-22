# The app's mutation rows changed or added by head's messages 70 to 75 (the close on one invitation, the opening in
# rounds, the questions and the plain possibility, Life Context's kept words, the pruned set: commit 7c838de and the
# ones before it). app_mutations.py takes this module's [applied] after its own rows: a row in RETIRED is dropped (its
# rule is gone: three invitations, the cap of three, `given`, the series question and the press, the bridge, `forTurn`,
# MP.52), a row in REPOINTED replaces the row of its code (its rule stands in its new form), NEW follows the list.
# Each row is (code, file in app/, old, new, test file, the test that must fail). A-numbers continue after A1794.

RETIRED = {
    'A873', 'A877', 'A1001', 'A1057', 'A1109', 'A1256', 'A1257', 'A1262', 'A1278', 'A1279', 'A1281', 'A1284', 'A1291',
    'A1296', 'A1303', 'A1304', 'A1306', 'A1307', 'A1314', 'A1684', 'A1691', 'A1693', 'A1749', 'A1758', 'A1762',
    'A1767', 'A1779',
}

REPOINTED = {row[0]: row for row in [
    ('A1250', 'lib/readings/close.dart',
     '!w.at.isAfter(at)',
     'w.at.isBefore(at)',
     'test/readings/close_test.dart', 'every write is answered: no cap, no count, '
     'one response each'),
    ('A1249', 'lib/readings/close.dart',
     'return answers + writes',
     'return writes',
     'test/readings/close_test.dart', 'quoted carries what was quoted; the response keeps '
     'its quotes'),
    ('A1248', 'lib/readings/close.dart',
     'for (final w in close.writes) w.text,',
     '',
     'test/readings/close_test.dart', "a read night's: its whitelist, the response alone"),
    ('A1263', 'lib/readings/close.dart',
     '!now.isBefore(close.last.add(closeLapse))',
     'false',
     'test/readings/close_test.dart', '24 hours after the last action the app '
     'still answers'),
    ('A1264', 'lib/readings/close.dart',
     'closeLapse = Duration(hours: 24);',
     'closeLapse = Duration(hours: 25);',
     'test/readings/close_test.dart', '24 hours after the last action the app '
     'still answers'),
    ('A1274', 'lib/readings/close.dart',
     '_stage != CloseStage.space || ',
     '',
     'test/readings/close_test.dart', 'no write before the invitation is met'),
    ('A1277', 'lib/readings/close.dart',
     'return closeEnded(was, now) ? was.last : _later(now, was.last);',
     'return _later(now, was.last);',
     'test/readings/close_test.dart', '24 hours after the last action the app '
     'still answers'),
    ('A1282', 'lib/readings/close.dart',
     'if (given.isNotEmpty && !at.isAfter(given.last.at)) at =',
     'if (false) at =',
     'test/readings/close_test.dart', 'a write at the same instant follows the '
     'response'),
    ('A1283', 'lib/readings/close.dart',
     'var at = writes.isEmpty ? now : _later(now, '
     'writes.last.at);',
     'var at = now;',
     'test/readings/close_test.dart', 'a failed response keeps the write; the next '
     'carries it'),
    ('A1298', 'lib/readings/close.dart',
     'quotes: answer.quotes);',
     ');',
     'test/readings/close_test.dart', 'quoted carries what was quoted; the response keeps '
     'its quotes'),
    ('A1309', 'lib/journal/pages/close_view.dart',
     'onPressed: () => unawaited(_next())',
     'onPressed: () {}',
     'test/journal/pages/close_view_test.dart', 'Next: nothing written, no response, the space at '
     'once'),
    ('A1308', 'lib/journal/pages/close_view.dart',
     'Lines.MP_19.parts(appLanguage)[space ? 1 : 0]',
     'Lines.MP_19.parts(appLanguage)[1]',
     'test/journal/pages/close_view_test.dart', 'a first write: kept, captured, answered by the '
     'first response'),
    ('A1310', 'lib/journal/pages/close_view.dart',
     '        if (a.answer case final words?) ...[',
     '        if (a.answer case final words? when words.isEmpty) ...[',
     'test/journal/pages/close_view_test.dart', 'a first write: kept, captured, answered by the '
     'first response'),
    ('A1311', 'lib/journal/pages/close_view.dart',
     '?? false))\n        Asked(asking,',
     '?? true))\n        Asked(asking,',
     'test/journal/pages/close_view_test.dart', 'a night read before the close: one invitation, '
     'MP·21'),
    ('A1312', 'lib/journal/pages/night_page.dart',
     '                    if (n.readings != null) ?_close(n),\n',
     '',
     'test/journal/pages/close_view_test.dart', 'a first write: kept, captured, answered by the '
     'first response'),
    ('A1315', 'lib/journal/pages/close_view.dart',
     '_asking != null ? await _session.answer(text) : await '
     '_session.write(text);',
     'await _session.write(text);',
     'test/journal/pages/close_view_test.dart', 'a first write: kept, captured, answered by the '
     'first response'),
    ('A1321', 'lib/journal/pages/close_view.dart',
     '      if (_session.reflecting) ...[\n        const SizedBox(height: Spacing.turnApp),\n        _heardLine(CloseView.waitKey, Lines.AI_5',
     '      if (_session.reflecting && _writing) ...[\n        const SizedBox(height: Spacing.turnApp),\n        '
     '_heardLine(CloseView.waitKey, Lines.AI_5',
     'test/journal/pages/close_view_test.dart', 'a first write: AI·5 while composed, then the '
     'response'),
    ('A1330', 'lib/journal/pages/close_view.dart',
     '      if (asking != null || space) ...[',
     '      if (asking != null) ...[',
     'test/journal/pages/close_view_test.dart', 'Next: nothing written, no response, the space at '
     'once'),
    ('A1322', 'lib/journal/pages/close_view.dart',
     'child: Semantics(key: key, liveRegion: true,',
     'child: Semantics(key: key, liveRegion: false,',
     'test/journal/pages/close_view_test.dart', 'a first write: AI·5 while composed, then the '
     'response'),
    ('A1326', 'lib/journal/pages/close_view.dart',
     'Lines.W21.parts(appLanguage)[added ? 2 : 0]',
     'Lines.W21.parts(appLanguage)[0]',
     'test/journal/pages/close_view_test.dart', 'Add to Journal in the space: W21, responses '
     'go on'),
    ('A1331', 'lib/journal/pages/close_view.dart',
     'Lines.MP_19.parts(appLanguage)[space ? 1 : 0]',
     'Lines.MP_19.parts(appLanguage)[0]',
     'test/journal/pages/close_view_test.dart', 'Next: nothing written, no response, the space at '
     'once'),
    ('A1332', 'lib/journal/pages/close_view.dart',
     '          if (_session.canAdd)\n            KeyedSubtree(',
     '          if (_session.canAdd && _writing)\n            KeyedSubtree(',
     'test/journal/pages/close_view_test.dart', 'Add to Journal shows from the start, until '
     'tapped'),
    ('A1361', 'lib/readings/close.dart',
     '    await _refresh();\n    return kept;',
     '    return kept;',
     'test/readings/close_test.dart', "a read night's: its whitelist, the response alone"),
    ('A1340', 'lib/journal/pages/close_view.dart',
     '    if (_field.text == sending) _field.clear();\n',
     '',
     'test/journal/pages/close_view_test.dart', 'a first write: kept, captured, answered by the '
     'first response'),
    ('A1333', 'lib/journal/pages/close_view.dart',
     'onPressed: () => unawaited(_session.addToJournal())',
     'onPressed: () {}',
     'test/journal/pages/close_view_test.dart', 'Add to Journal shows from the start, until '
     'tapped'),
    ('A1341', 'lib/journal/pages/close_view.dart',
     '    _emptyOnceKept();\n    setState(() {});',
     '    setState(() {});',
     'test/journal/pages/close_view_test.dart', 'a first write: AI·5 while composed, then the '
     'response'),
    ('A1686', 'lib/readings/readings.dart',
     "  'state': ?night.opening?.state,\n  'seed': ?night.seed,",
     "  'seed': ?night.seed,",
     'test/readings/orchestration_test.dart', 'the line kept, no turn takes one, state '
     'sent whole'),
    ('A1417', 'lib/journal/pages/close_view.dart',
     'onPressed: () => unawaited(_next())',
     'onPressed: () => unawaited(_session.next())',
     'test/journal/pages/close_view_test.dart', 'after Next the field is empty, nothing kept'),
    ('A1420', 'lib/journal/pages/close_view.dart',
     ' _field.text = unsent;\n',
     ' _field.text = unsent;\n    if (mounted) _field.clear();\n',
     'test/journal/pages/close_view_test.dart', 'a failed Next keeps the words in the '
     'field'),
    ('A1416', 'lib/journal/pages/close_view.dart',
     '    final unsent = _field.text;\n    _field.clear();\n',
     '    final unsent = _field.text;\n',
     'test/journal/pages/close_view_test.dart', 'after Next the field is empty, nothing kept'),
    ('A1702', 'lib/readings/readings.dart',
     "  'state': ?night.opening?.state,\n  'seed': ?night.seed,",
     "  'state': ?night.opening?.state,",
     'test/readings/orchestration_test.dart', 'the line kept, no turn takes one, state '
     'sent whole'),
    ('A1768', 'lib/readings/close.dart',
     'List<Reflection> givenOf(Close close) => [...close.reflections, ...close.responses]..sort(',
     'List<Reflection> givenOf(Close close) => [...close.reflections]..sort(',
     'test/readings/rounds_test.dart', 'every write after the first gets a response, '
     'no cap'),
    ('A1247', 'lib/readings/close.dart',
     'if (a.kind != AskKind.waking && a.answer != null)',
     'if (a.answer != null)',
     'test/readings/close_test.dart', "an older night's waking answer is never sent"),
    ('A1294', 'lib/readings/close.dart',
     '    if (kept) SafeLog.event(LogEvent.reflectionRead);\n  }\n}',
     '    SafeLog.event(LogEvent.reflectionRead);\n  }\n}',
     'test/readings/close_test.dart', 'a night deleted while its reflection is asked '
     'logs none'),
    ('A1362', 'lib/readings/close.dart',
     '    if (_closed || n == null || reflections',
     '    if (n == null || reflections',
     'test/readings/close_test.dart', 'closed after a before-write is kept: captured, nothing '
     'called'),
    ('A1364', 'lib/readings/close.dart',
     ' || _stage != was) return false;',
     ') return false;',
     'test/readings/close_test.dart', 'a failed read-back, then the night gone: no '
     'write'),
    ('A1685', 'lib/readings/opening.dart',
     "  'state': ?night.opening?.state,\n  'seed': ?night.seed,",
     "  'seed': ?night.seed,",
     'test/readings/orchestration_test.dart', 'the line kept, no turn takes one, state '
     'sent whole'),
    ('A1687', 'lib/readings/opening.dart',
     '    final opened = Opening(mirror: _mirror, built: n.dreams, lines: '
     'answer.lines);',
     '    final opened = Opening(mirror: _mirror, built: n.dreams);',
     'test/readings/orchestration_test.dart', 'the line kept, no turn takes one, state '
     'sent whole'),
    ('A1688', 'lib/readings/opening.dart',
     '      if (!await _keep(Opening(lines: _night?.opening?.lines), _night?.usage, dreams: _mirror, was: '
     '_was)) return;',
     '      if (!await _keep(Opening(), _night?.usage, dreams: _mirror, was: _was)) '
     'return;',
     'test/readings/orchestration_test.dart', 'the line kept, no turn takes one, state '
     'sent whole'),
    ('A1701', 'lib/readings/opening.dart',
     "  'state': ?night.opening?.state,\n  'seed': ?night.seed,",
     "  'state': ?night.opening?.state,",
     'test/readings/orchestration_test.dart', 'the line kept, no turn takes one, state '
     'sent whole'),
    ('A1703', 'lib/readings/opening.dart',
     '    if (await _keep(opened, _plus(n.usage, answer.usage), seed: seed)) _to(Stage.mirror);',
     '    if (await _keep(opened, _plus(n.usage, answer.usage))) _to(Stage.mirror);',
     'test/readings/orchestration_test.dart', 'the line kept, no turn takes one, state '
     'sent whole'),
    ('A844', 'lib/journal/night.dart',
     "!setEquals(r.keys.toSet(), {...keys, if (named) 'dream', if (listed) 'concepts'})) "
     '{',
     'false) {',
     'test/journal/night_test.dart', 'misshapen readings decode to null'),
    ('A867', 'lib/readings/readings.dart',
     "  'dreams': night.dreams,",
     "  'dreams': [...night.dreams, ''],",
     'test/readings/readings_test.dart', "the night's language and dreams in words, and "
     'nothing else'),
    ('A872', 'lib/readings/readings.dart',
     '  if (readings.length > maxReadings) return null;\n',
     '',
     'test/readings/readings_test.dart', 'an answer that is not none to three '
     'whole readings: -1'),
    ('A916', 'lib/life_context/life_context.dart',
     '    final recent = await this.recent();\n    if (!on) return '
     'const [];',
     '    final recent = await this.recent();',
     'test/readings/readings_test.dart', 'Off while the kept sentences are read: nothing '
     'is sent'),
    ('A996', 'lib/readings/readings.dart',
     'if (t.answer != null && t.kind == TurnKind.round)',
     'if (t.kind == TurnKind.round)',
     'test/readings/opening_test.dart', "the readings': the turns answered, only with an "
     'opening'),
    ('A1106', 'lib/readings/opening.dart',
     'goes with them.\n          if (await _keep(null, null)) _to(Stage.nothing);',
     'goes with them.\n          _to(Stage.nothing);',
     'test/readings/opening_test.dart', 'a mirror whose dreams are all gone: nothing '
     'to read'),
    ('A1130', 'lib/journal/night.dart',
     "              'kind': r.kind.name,\n              'why': r.why,",
     "              'kind': 'reading',\n              'why': r.why,",
     'test/journal/night_test.dart', 'a reading has its kind; one arc at '
     'most, and last'),
    ('A1134', 'lib/journal/night.dart',
     '      other.kind == kind &&\n      other.why == why &&\n      '
     'other.dream == dream &&',
     '      other.why == why &&\n      other.dream == dream &&',
     'test/journal/night_test.dart', 'a reading has its kind; one arc at '
     'most, and last'),
    ('A1153', 'lib/journal/night.dart',
     "    if (met && asked.isEmpty) throw ArgumentError('met');\n",
     '',
     'test/journal/night_close_test.dart', 'met needs the invitation asked, and no more'),
    ('A1163', 'lib/journal/night.dart',
     'if (added != null && (asked.isEmpty || !added!.isUtc))',
     'if (added != null && (!added!.isUtc))',
     'test/journal/night_close_test.dart', 'added once the invitation is asked; all times '
     'in UTC'),
    ('A1164', 'lib/journal/night.dart',
     'if (added != null && (asked.isEmpty || !added!.isUtc))',
     'if (added != null && (asked.isEmpty))',
     'test/journal/night_close_test.dart', 'added once the invitation is asked; all times '
     'in UTC'),
    ('A1231', 'lib/readings/close.dart',
     '!setEquals(json.keys.toSet().difference({_groundingKey}), _answerKeys)',
     'false',
     'test/readings/close_test.dart', 'an answer not of the shape: -1; not '
     '200: its status'),
    ('A1253', 'lib/readings/close.dart',
     '  if (from >= writes.length) return null;\n  return {',
     '  return {',
     'test/readings/close_test.dart', 'a met close with nothing written asks for '
     'nothing'),
    ('A1255', 'lib/readings/close.dart',
     "      if (r.kind != ReadingKind.decline)\n        {'lens': r.lens,",
     "      if (true)\n        {'lens': r.lens,",
     'test/readings/close_test.dart', "a read night's: its whitelist, the response alone"),
    ('A1266', 'lib/readings/close.dart',
     'return c.met || c.asked.length > 1 ? CloseStage.space '
     ': CloseStage.response;',
     'return c.asked.length > 1 ? CloseStage.space : CloseStage.response;',
     'test/readings/close_test.dart', 'the session resumes where the night stands'),
    ('A1268', 'lib/readings/close.dart',
     'bool get canAdd => read && _night?.close?.added == '
     'null;',
     'bool get canAdd => read;',
     'test/readings/close_test.dart', 'available from the start, once; the dreamer stays '
     'on the night'),
    ('A1269', 'lib/readings/close.dart',
     'bool get canAdd => read && _night?.close?.added == '
     'null;',
     'bool get canAdd => _night?.close?.added == null;',
     'test/readings/close_test.dart', 'three reflections at most, as before'),
    ('A1270', 'lib/readings/close.dart',
     'bool get ended => !read && reflections.length >= '
     'maxReflections;',
     'bool get ended => false;',
     'test/readings/close_test.dart', 'three reflections at most, as before'),
    ('A1271', 'lib/readings/close.dart',
     '_stage != CloseStage.response || isEmptyText(text)) return false;\n    return '
     '_once(() => _invited(text));',
     '_stage != CloseStage.response) return false;\n    return _once(() => '
     '_invited(text));',
     'test/readings/close_test.dart', 'a blank answer is refused and keeps nothing'),
    ('A1272', 'lib/readings/close.dart',
     'if (_busy || _closed || _stage != CloseStage.response '
     '|| isEmptyText(text)) return false;',
     'if (_closed || _stage != CloseStage.response || isEmptyText(text)) '
     'return false;',
     'test/readings/close_test.dart', 'the same tap twice is one tap'),
    ('A1273', 'lib/readings/close.dart',
     'if (_busy || _closed || _stage != CloseStage.response) '
     'return false;',
     'if (_closed || _stage != CloseStage.response) return false;',
     'test/readings/close_test.dart', 'Next twice is one Next'),
    ('A1275', 'lib/readings/close.dart',
     'if (_busy || _closed || _stage != CloseStage.space',
     'if (_closed || _stage != CloseStage.space',
     'test/readings/close_test.dart', 'while one is asked, another write is refused'),
    ('A1280', 'lib/readings/close.dart',
     '      await _capture(text);\n      await _respond();',
     '      await _respond();',
     'test/readings/close_test.dart', 'the answer and the writes, as kept'),
    ('A1285', 'lib/readings/close.dart',
     '    await _capture(text);\n    await _respond();\n    return true;',
     '    await _respond();\n    return true;',
     'test/readings/close_test.dart', 'the answer and the writes, as kept'),
    ('A1286', 'lib/readings/close.dart',
     '    await _capture(text);\n    await _reflectBefore();',
     '    await _reflectBefore();',
     'test/readings/close_test.dart', "an unread night's space writes"),
    ('A1287', 'lib/readings/close.dart',
     '    await _reflectBefore();\n    return true;',
     '    return true;',
     'test/readings/close_test.dart', "an unread night's: its whitelist, the space's writes"),
    ('A1292', 'lib/readings/close.dart',
     '[1, e is ReadingFailure ? e.status : -3]',
     '[1, -3]',
     'test/readings/close_test.dart', 'a failed reflection there logs its own step'),
    ('A1293', 'lib/readings/close.dart',
     'LogEvent.closeFailed, [1, e is ReadingFailure',
     'LogEvent.closeFailed, [0, e is ReadingFailure',
     'test/readings/close_test.dart', 'a failed reflection there logs its own step'),
    ('A1327', 'lib/journal/pages/close_view.dart',
     '      if (added || space) ...[',
     '      if (space) ...[',
     'test/journal/pages/close_view_test.dart', 'Add to Journal shows from the start, until '
     'tapped'),
    ('A1034', 'lib/readings/interpretation_page.dart',
     'Wait.first => Lines.AI_1,',
     'Wait.first => Lines.AI_2,',
     'test/readings/interpretation_page_test.dart', 'Looks right: AI·1, then the first round, the '
     'field'),
    ('A1694', 'lib/readings/close.dart',
     'was?.line ?? _night?.opening?.lines?.forAsk(AskKind.response)',
     'was?.line',
     'test/readings/close_test.dart', 'the invitation takes the line D composed, kept'),
    ('A1695', 'lib/readings/close.dart',
     'forAsk(AskKind.response), answer: answer)',
     'forAsk(AskKind.night), answer: answer)',
     'test/readings/close_test.dart', 'the invitation takes the line D composed, kept'),
    ('A1717', 'lib/journal/pages/night_page.dart',
     '?.any((r) => r.kind != ReadingKind.decline) != false) jump(Jump.readings',
     '?.any((r) => r.kind != ReadingKind.decline) != null) jump(Jump.readings',
     'test/journal/pages/night_page_test.dart', 'no readings: no readings place and no jump'),
    ('A1719', 'lib/readings/readings.dart',
     '  if (readings.length > maxReadings) return null;',
     '  if (readings.length > maxReadings || readings.isEmpty) return null;',
     'test/readings/readings_test.dart', 'an answer with no readings is accepted'),
    ('A1724', 'lib/readings/close.dart',
     'usage: usage, leftOut: left, grounding: false);',
     'usage: usage, leftOut: false, grounding: false);',
     'test/readings/close_test.dart', 'a reflection left out: no paragraph, and not '
     'the empty case'),
    ('A1726', 'lib/readings/close.dart',
     'usage: null, leftOut: a.leftOut, grounding: a.grounding);',
     'usage: null, leftOut: false, grounding: a.grounding);',
     'test/readings/close_test.dart', "Dev's own: our server, with a well-shaped beta "
     'key'),
    ('A1738', 'lib/readings/close.dart',
     "'inventory': inventoryOf(night),\n    };",
     "'inventory': const <String>[],\n    };",
     'test/readings/close_test.dart', "an unread night's inventory: the opening's state"),
    ('A1756', 'lib/journal/night.dart',
     'questions.length > maxRound || !met || questions.any(_blank))',
     'questions.length > maxRound || questions.any(_blank))',
     'test/readings/rounds_test.dart', 'a close holds questions once met, responses with '
     'them'),
    ('A1757', 'lib/journal/night.dart',
     'if (responses.length > writes.length) throw',
     'if (false) throw',
     'test/readings/rounds_test.dart', 'a close holds questions once met, responses with '
     'them'),
    ('A1770', 'lib/readings/questions.dart',
     "'reflection': givenOf(close).map((r) => r.text).whereType<String>().firstOrNull,",
     "'reflection': null,",
     'test/readings/rounds_test.dart', "the questions' request: readings, writes, reflection, returning"),
    ('A1772', 'lib/readings/questions.dart',
     'if (r.kind != ReadingKind.decline) r];',
     'r];',
     'test/readings/rounds_test.dart', "the questions' request: readings, writes, reflection, returning"),
    ('A1773', 'lib/readings/questions.dart',
     'q.isEmpty || q.length > maxRound || q.any(',
     'q.isEmpty || q.any(',
     'test/readings/rounds_test.dart', '/questions: one to three questions, or none, and '
     'grounding'),
    ('A1774', 'lib/readings/questions.dart',
     "!setEquals(json.keys.toSet().difference({'grounding'}), _answerKeys)",
     'false',
     'test/readings/rounds_test.dart', '/questions: one to three questions, or none, and '
     'grounding'),
    ('A1776', 'lib/readings/readings.dart',
     "'acknowledgement': t.acknowledgement,\n        'answer': t.answer,",
     "'answer': t.answer,",
     'test/readings/rounds_test.dart', 'a round goes as numbered questions with one '
     'answer'),
    ('A1251', 'lib/readings/close.dart',
     'for (final q in r.quotes) q.toJson(),',
     'for (final q in r.quotes) ...const <Map<String, Object>>[],',
     'test/readings/close_test.dart', 'quoted carries what was quoted; the response keeps '
     'its quotes'),
    ('A1261', 'lib/readings/close.dart',
     '(close.added != null || ',
     '(',
     'test/readings/close_test.dart', "once added, the close's last action stands"),
    ('A1295', 'lib/readings/close.dart',
     '    if (kept) SafeLog.event(LogEvent.reflectionRead);\n  }\n}',
     '    if (kept) SafeLog.event(LogEvent.reflectionRead, [reflections.length]);\n  }\n}',
     'test/readings/close_test.dart', 'each reflection there is logged by its code '
     'alone'),
    ('A1725', 'lib/readings/close.dart',
     'if (answer.leftOut || answer.text == null) {\n        // '
     'Left out',
     'if (answer.leftOut && answer.text != null) {\n        // '
     'Left out',
     'test/readings/close_test.dart', 'a reflection left out there keeps nothing'),
    ('A1730', 'lib/readings/close.dart',
     'if (answer.leftOut || answer.text == null) {\n        // '
     'Left out',
     'if (answer.leftOut) {\n        // Left out',
     'test/readings/close_test.dart', 'nothing to respond to there keeps nothing'),
    ('A1732', 'lib/readings/close.dart',
     'if (answer.leftOut || answer.text == null) {\n        // '
     'Left out',
     'if (answer.leftOut) {\n        // Left out',
     'test/journal/pages/close_view_test.dart', 'an unread night: nothing to respond to keeps '
     'nothing'),
    ('A1035', 'lib/readings/interpretation_page.dart',
     'Wait.next => Lines.AI_2,',
     'Wait.next => Lines.AI_3,',
     'test/readings/interpretation_page_test.dart', 'an answer sent: its bubble, AI·2, the next '
     'round'),
    ('A1048', 'lib/readings/interpretation_page.dart',
     'if (await _session.answer(text)) _answer.clear();',
     'await _session.answer(text);',
     'test/readings/interpretation_page_test.dart', 'an answer sent: its bubble, AI·2, the next '
     'round'),
    ('A1058', 'lib/readings/interpretation_page.dart',
     'child: DreamBubble(words, onTap: () {})),',
     'child: const SizedBox()),',
     'test/readings/interpretation_page_test.dart', 'an answer sent: its bubble, AI·2, the next '
     'round'),
    ('A1059', 'lib/readings/interpretation_page.dart',
     'for (final d in night.dreams) ...[',
     'for (final d in const <String>[]) ...[',
     'test/readings/interpretation_page_test.dart', 'Looks right: AI·1, then the first round, the '
     'field'),
    ('A1002', 'lib/readings/opening.dart',
     "!setEquals(json.keys.toSet()..remove('state'), _nextKeys)",
     "!json.containsKey('next')",
     'test/readings/opening_test.dart', 'a next that is no round or readings, '
     'as sent: -1'),
    ('A1165', 'lib/journal/night.dart',
     "    if (!last.isUtc) throw ArgumentError('last');\n",
     '',
     'test/journal/night_close_test.dart', 'added once the invitation is asked; all times '
     'in UTC'),
    ('A1700', 'lib/journal/journal.dart',
     '        final kept = seed == null ? n : n.withSeed(seed);',
     '        final kept = seed == null ? n : n;',
     'test/readings/orchestration_test.dart', 'the line kept, no turn takes one, state '
     'sent whole'),
]}

NEW = [
    ('A1801', 'lib/readings/opening.dart',
     "  if (x['kind'] == 'readings' && setEquals(x.keys.toSet(), _readingsKeys)) return "
     '(null,);',
     "  if (x['kind'] == 'readings') return (null,);",
     'test/readings/opening_test.dart', 'a next that is no round or readings, '
     'as sent: -1'),
    ('A1802', 'lib/readings/opening.dart',
     '  if (!setEquals(x.keys.toSet(), _roundTurnKeys)) return null;\n  final qs',
     '  final qs',
     'test/readings/rounds_test.dart', "/opening's round of another shape is no answer: "
     '-1'),
    ('A1803', 'lib/readings/opening.dart',
     '    if (o.retired) {',
     '    if (false) {',
     'test/readings/opening_test.dart', 'a stood-out turn: begun again at the mirror, '
     'the dreams kept'),
    ('A1804', 'lib/journal/night.dart',
     '      turns.any((t) => t.kind != TurnKind.round) ||',
     '      false ||',
     'test/readings/opening_test.dart', 'a stood-out turn: begun again at the mirror, '
     'the dreams kept'),
    ('A1805', 'lib/journal/night.dart',
     '      (state != null && !setEquals(state!.keys.toSet(), openingStateKeys));',
     '      false;',
     'test/readings/opening_test.dart', 'a round under the earlier state: begun again '
     'at the mirror, the dreams kept'),
    ('A1806', 'lib/journal/night.dart',
     "const openingStateKeys = {'chosen', 'images', 'judged', 'shape', 'stop'};",
     "const openingStateKeys = {'chosen', 'images', 'judged', 'shape'};",
     'test/readings/opening_test.dart', 'a current opening is resumed, its state sent '
     'whole'),
    ('A1807', 'lib/journal/night.dart',
     "const _serverLinesKeys = {'MP21'};",
     "const _serverLinesKeys = {'W1', 'W3', 'W4', 'MP21', 'MP22', "
     "'W17'};",
     'test/readings/opening_test.dart', "the mirror's lines: MP21 alone, a line or "
     'null'),
    ('A1808', 'lib/readings/opening.dart',
     '    if (next == null) {\n',
     '    if (next == null && o.turns.isEmpty) return _fail(LogEvent.openingFailed, '
     '[1, -4]);\n    if (next == null) {\n',
     'test/readings/opening_test.dart', 'readings as the first answer: straight to them'),
    ('A1809', 'lib/readings/opening.dart',
     "TurnKind.stance || TurnKind.asking => '',",
     'TurnKind.stance => Lines.W3.text(lang),\n      TurnKind.asking => Lines.W4.text(lang),',
     'test/readings/opening_test.dart', 'W3 and W4 show nothing: no composed line '
     'is empty'),
    ('A1810', 'lib/readings/interpretation_page.dart',
     'else if (lineOf(t, appLanguage) case final line when '
     'line.isNotEmpty)',
     'else if (lineOf(t, appLanguage) case final line)',
     'test/readings/interpretation_page_test.dart', 'stance turn: W3 does not show'),
    ('A1811', 'lib/journal/night.dart',
     "  'stood_out', 'figure',",
     "  'figure',",
     'test/journal/night_test.dart', 'the new question kinds are kept; an unknown '
     'one is damage'),
    ('A1812', 'lib/journal/night.dart',
     "'stance', 'session_asking', 'asking',",
     "'stance', 'asking',",
     'test/journal/night_test.dart', 'the new question kinds are kept; an unknown '
     'one is damage'),
    ('A1813', 'lib/journal/returning.dart',
     "  return d.year == thisYear ? said : '$said "
     "${d.year}';",
     '  return said;',
     'test/journal/returning_test.dart', 'the year follows only where it is not '
     "the night's own"),
    ('A1814', 'lib/journal/returning.dart',
     "DateFormat('d MMMM', lang.name)",
     "DateFormat('MMMM d', lang.name)",
     'test/journal/returning_test.dart', 'English: the day, then the month by name'),
    ('A1815', 'lib/journal/returning.dart',
     "DateFormat('d MMMM', lang.name)",
     "DateFormat('d MMMM', 'en')",
     'test/journal/returning_test.dart', 'Swedish: the day, then the month by name, '
     'in Swedish'),
    ('A1816', 'lib/journal/returning.dart',
     '  try {\n    return _returningFor(tonight, others);\n  } on Exception '
     '{\n    return const [];\n  }',
     '  return _returningFor(tonight, others);',
     'test/journal/returning_no_data_test.dart', 'date data not loaded: nothing returns, nothing is '
     'thrown'),
    ('A1817', 'lib/readings/close.dart',
     '          reflections: first ? [given] : null,\n          responses: first '
     '? null : [...c.responses, given],',
     '          reflections: null,\n          responses: [...c.responses, given],',
     'test/readings/close_test.dart', 'the first write answers it and is answered'),
    ('A1818', 'lib/readings/close.dart',
     'final first = c.reflections.isEmpty && c.responses.isEmpty && c.questions.isEmpty;',
     'final first = c.reflections.isEmpty && c.responses.isEmpty;',
     'test/readings/close_test.dart', 'after the questions the first write is answered '
     'among the responses'),
    ('A1819', 'lib/readings/close.dart',
     "    'responses': [for (final r in all) ?r.text],",
     "    'responses': [for (final r in all) ?r.text],\n    'given': "
     'all.length,',
     'test/readings/close_test.dart', 'every write is answered: no cap, no count, '
     'one response each'),
    ('A1820', 'lib/readings/close.dart',
     "    'responses': [for (final r in all) ?r.text],",
     "    'responses': [for (final r in all.take(3)) ?r.text],",
     'test/readings/close_test.dart', 'every write is answered: no cap, no count, '
     'one response each'),
    ('A1821', 'lib/readings/close.dart',
     'close.questions.isNotEmpty && close.grounding != Grounding.offered;',
     'close.grounding != Grounding.offered;',
     'test/readings/close_test.dart', "a read night's: its whitelist, the response alone"),
    ('A1822', 'lib/readings/close.dart',
     'close.questions.isNotEmpty && close.grounding != Grounding.offered;',
     'close.questions.isNotEmpty;',
     'test/readings/close_test.dart', 'after V with none marked, the next is '
     'due'),
    ('A1823', 'lib/readings/questions.dart',
     "'grounding_offered': close.grounding == Grounding.offered,",
     "'grounding_offered': false,",
     'test/readings/rounds_test.dart', "the questions' request: concepts, offer so far, kept "
     'words'),
    ('A1824', 'lib/readings/close.dart',
     'grounding: was.grounding ?? Grounding.absent, last: _last(_night!.close, now)',
     'grounding: was.grounding, last: _last(_night!.close, now)',
     'test/readings/close_test.dart', 'Add to Journal with none marked records the '
     'absence'),
    ('A1825', 'lib/readings/close.dart',
     '_closeOf(c, grounding: Grounding.absent, last: c.last)',
     '_closeOf(c, last: c.last)',
     'test/readings/close_test.dart', 'a lapsed close records the absence at its '
     'next opening'),
    ('A1826', 'lib/readings/close.dart',
     '          grounding: answer.grounding ? Grounding.offered : null,',
     '          grounding: null,',
     'test/readings/close_test.dart', 'a marked response is kept as offered'),
    ('A1827', 'lib/readings/close.dart',
     '          grounding: shown.grounding ? Grounding.offered : null,',
     '          grounding: null,',
     'test/readings/close_test.dart', 'V marked: kept as offered'),
    ('A1828', 'lib/readings/close.dart',
     '    final body = reflectionRequest(n);\n    if (body == null) '
     'return;\n    _reflecting = true;',
     "    final body = reflectionRequest(n)?..['kept'] = await _keptWords(n);\n    if "
     '(body == null) return;\n    _reflecting = true;',
     'test/readings/close_test.dart', "an unread night's: its whitelist, the space's writes"),
    ('A1829', 'lib/readings/close.dart',
     "    if (kept.isNotEmpty) 'kept': kept,\n  };",
     "    'kept': kept,\n  };",
     'test/readings/close_test.dart', "a read night's: its whitelist, the response alone"),
    ('A1830', 'lib/readings/questions.dart',
     "    if (kept.isNotEmpty) 'kept': kept,",
     "    'kept': kept,",
     'test/readings/rounds_test.dart', "the questions' request: readings, writes, reflection, returning"),
    ('A1831', 'lib/readings/readings.dart',
     "  if (kept.isNotEmpty) 'kept': kept,",
     "  'kept': kept,",
     'test/readings/readings_test.dart', "the night's language and dreams in words, and "
     'nothing else (D205)'),
    ('A1832', 'lib/readings/opening.dart',
     "  'turns': turnsOf(night.opening ?? Opening()),\n  if (returning.isNotEmpty)",
     "  'turns': turnsOf(night.opening ?? Opening()),\n  'kept': const <Object>[],\n  if "
     '(returning.isNotEmpty)',
     'test/readings/opening_test.dart', "a turn's: the dreams and the turns answered "
     'only'),
    ('A1833', 'lib/journal/night.dart',
     "              if (r.concepts.isNotEmpty) 'concepts': r.concepts,",
     '',
     'test/journal/night_close_test.dart', 'a reading keeps its concepts and its dream, '
     'each optional'),
    ('A1834', 'lib/readings/close.dart',
     "'kind': r.kind.name, if (r.concepts.isNotEmpty) 'concepts': r.concepts},",
     "'kind': r.kind.name},",
     'test/readings/close_test.dart', "a read night's: its whitelist, the response alone"),
    ('A1835', 'lib/readings/questions.dart',
     "          if (r.concepts.isNotEmpty) 'concepts': r.concepts,\n",
     '',
     'test/readings/rounds_test.dart', "the questions' request: concepts, offer so far, kept "
     'words'),
    ('A1836', 'lib/readings/readings.dart',
     'concepts: [...?(listed as List<Object?>?)?.cast<String>()]));',
     'concepts: const []));',
     'test/readings/readings_test.dart', 'a reading keeps its concepts and its dream'),
    ('A1837', 'lib/readings/readings.dart',
     '[ReadingKind.reading, ReadingKind.decline].where',
     '[ReadingKind.reading, ReadingKind.arc, ReadingKind.decline].where',
     'test/readings/readings_test.dart', 'an answer that is not none to three '
     'whole readings: -1'),
    ('A1838', 'lib/readings/close.dart',
     '    if (c == null || c.asked.isEmpty) return CloseStage.response;',
     '    if (c == null || c.asked.isEmpty) return CloseStage.space;',
     'test/readings/close_test.dart', 'the first write answers it and is answered'),
    ('A1839', 'lib/readings/close.dart',
     'return c.met || c.asked.length > 1 ? CloseStage.space '
     ': CloseStage.response;',
     'return CloseStage.space;',
     'test/readings/close_test.dart', 'available from the start, once; the dreamer stays '
     'on the night'),
    ('A1840', 'lib/readings/close.dart',
     '    if (text != null) {\n      await _capture(text);',
     '    if (true) {\n      await _capture(text!);',
     'test/readings/close_test.dart', 'Next passes it: no answer, no response, no '
     'second'),
    ('A1841', 'lib/life_context/kept_words.dart',
     ' || k.text.length > maxKeptWordLength',
     '',
     'test/life_context/kept_words_test.dart', 'a sentence the server would refuse is left '
     'out, not changed'),
    ('A1842', 'lib/life_context/kept_words.dart',
     " || k.text.contains(RegExp(r'[\\r\\n]'))",
     '',
     'test/life_context/kept_words_test.dart', 'a sentence the server would refuse is left '
     'out, not changed'),
    ('A1843', 'lib/life_context/kept_words.dart',
     '      if (out.length == maxKeptWords) break;\n',
     '',
     'test/life_context/kept_words_test.dart', 'at most two hundred, the first ones given'),
    ('A1844', 'lib/life_context/kept_words.dart',
     "'date': spokenDate(k.day, lang, today.year)",
     "'date': k.night",
     'test/life_context/kept_words_test.dart', 'each sentence as kept, its day as people '
     'say it'),
    ('A1845', 'lib/life_context/kept_words.dart',
     'k.night == tonight || ',
     '',
     'test/life_context/kept_words_test.dart', "tonight's own night is never among them"),
    ('A1846', 'lib/journal/night.dart',
     '    if (grounded && shown == null) return null;\n',
     '',
     'test/journal/night_close_test.dart', 'a damaged grounding decodes to null'),
    ('A1847', 'lib/journal/night.dart',
     'concepts is! List<Object?> || concepts.isEmpty || ',
     'concepts is! List<Object?> || ',
     'test/journal/night_close_test.dart', 'damaged concepts decode to null'),
    ('A1848', 'lib/journal/night.dart',
     '|| concepts.any((c) => c is! String || _blank(c))))',
     '))',
     'test/journal/night_close_test.dart', 'damaged concepts decode to null'),
    ('A1849', 'lib/journal/night.dart',
     'other.dream == dream &&\n      listEquals(other.concepts, concepts);',
     'other.dream == dream;',
     'test/journal/night_close_test.dart', 'readings that differ in their concepts differ'),
    ('A1850', 'lib/readings/close.dart',
     '    if (kept) SafeLog.event(LogEvent.reflectionRead);\n  }\n\n  Future<bool> _writtenBefore',
     '    SafeLog.event(LogEvent.reflectionRead);\n  }\n\n  Future<bool> _writtenBefore',
     'test/readings/close_test.dart', 'a night deleted mid-flight keeps nothing, makes nothing '
     'again'),
]


def applied(rows):
    # [rows] with the retired rows dropped, the repointed ones in their place, and the new ones after them.
    kept = [REPOINTED.get(r[0], r) for r in rows if r[0] not in RETIRED]
    return kept + NEW
