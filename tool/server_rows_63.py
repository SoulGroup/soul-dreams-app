# The server's mutation rows changed or added by head's message 63 (the instructions of D199: the exact checks of N
# and P, the hidden grounding, the rule ids, U-unread-check, the diagnosis and the export). server_mutations.py takes
# its ROWS list through [applied]: a row in RETIRED is dropped (its place in the code is gone), a row in REPOINTED
# replaces the row of its code (the same break, in the code as it now stands, or the test's new name), and NEW
# follows the list. Each row is (code, file, old, new, 'check' or 'test', the test that must fail), as there.

# Rows whose place in the code is gone or is held by another row below.
RETIRED = {
    'S346',  # the empty list was allowed by D194
    'S556',  # U-check's verdict is read in one place (S735)
    'S772', 'S773',  # the failed-check words became the told lines (S578, S579, S580)
    'S777',  # no decline exists (D195)
    'S601',  # the quotations are checked in exact.ts (S600)
    'S824',  # the speculation field became the phrase floor, read from the composing file (S889)
    'S825',  # a rule is named by its id, not found by its words
}

READINGS_TEST = 'readings: none to three, an arc only last'
UNREAD_TEST = 'an unread night: U-unread, U-unread-check, its own rules and ids'
U_REFUSED = 'what U may not give is left out, whole'
TOLD_CODE = "a reading's second try is told the code"
TOLD_ID = "N-check's refusal: each id and clause, no reason"
ARC_CODE = "the arc's second try is told the code"
FLOOR = 'the first-person floor holds a reading; an inventory word is exempt'
PHRASE = 'a floor phrase outside a quotation fails; inside one it stands'
PHRASE_WORDS = 'the phrase floor: a phrase outside quotation marks, any case'
QUOTED_LISTED = 'quoted words must be listed; a quoted question stands'
SEED_FIRST = "|| seed >= 2 ** " "32) throw new Error('no-seed');\n  " "const result = await runNights({"

REPOINTED = {row[0]: row for row in [
    ('S832', 'src/reflection-live.ts', "if (outside(text).includes('?')) return refuse(10, ...counted);",
     "if (outside(text).includes('!')) return refuse(10, ...counted);", 'test', 'a reflection refused says by which rule'),
    ('S852', 'src/reflection-live.ts', r'\u2019\u201d\u00ab\u00bb', r'\u2019\u00ab\u00bb', 'test',
     'a full stop inside closing marks ends a paragraph'),
    ('S345', 'src/reflection.ts', '  if (arc === ' '-1) return readings.length <= 3 ' '? readings : null;',
     '  if (arc === ' '-1) return readings.length <= 4 ' '? readings : null;', 'test', READINGS_TEST),
    ('S348', 'src/reflection.ts', '!Number.isInteger(lens) || (lens as number) < 0 || !filled(text)) return null;',
     '!filled(text)) return null;', 'test', READINGS_TEST),
    ('S349', 'src/reflection.ts', '(lens as number) < 0 || !filled(text)',
     "(lens as number) < 0 || typeof text !== 'string'", 'test', READINGS_TEST),
    ('S350', 'src/reflection.ts', 'if (!(READING_KINDS as readonly unknown[]).includes(kind)) return null;\n', '',
     'test', READINGS_TEST),
    ('S351', 'src/reflection.ts', '  return arc === readings.length - 1 ? readings : null;',
     '  return arc >= -1 ? readings : null;', 'test', READINGS_TEST),
    ('S383', 'src/door.ts', ', usage: reflected.usage }),', ' }),',
     'test', 'a reflection: 200, the reflection, its calls, given logged'),
    ('S553', 'src/reflection-live.ts', 'if (counted[0]! > MOST_WORDS) return refuse(4, ...counted);',
     'if (counted[0]! > MOST_WORDS * 9) return refuse(4, ...counted);', 'test', U_REFUSED),
    ('S554', 'src/reflection-live.ts', "list[0]?.['from'] !== FIRST[request.read ? 'read' : 'unread']",
     "list[0]?.['from'] === FIRST[request.read ? 'read' : 'unread'] + 'x'", 'test', U_REFUSED),
    ('S562', 'src/reading-live.ts',
     "      if (!occursIn(p['span'], dreams[(d as number) - 1] ?? '')) return 'paragraph_span_not_in_its_dream';",
     "      if (!occursIn(p['span'], dreams.join(' '))) return 'paragraph_span_not_in_its_dream';", 'test', TOLD_CODE),
    ('S578', 'src/reading-live.ts', '        told = [made];\n        continue;', '        told = [];\n        continue;',
     'test', TOLD_CODE),
    ('S579', 'src/rule-ids.ts', '.filter((id) => Object.hasOwn(held, id))', '.filter((id) => id !== undefined)',
     'test', 'the lines told: id, a colon, the clause'),
    ('S580', 'src/reading-live.ts', "      told = brokenLines(ctx.recompose.rules, 'N', ids);",
     '      told = [];', 'test', TOLD_ID),
    ('S598', 'src/reading-live.ts', 'wordCount(span) > 10', 'wordCount(span) > 99', 'test', TOLD_CODE),
    ('S599', 'src/reading-live.ts', 'if (!occursIn(span,', 'if (occursIn(span,', 'test', TOLD_CODE),
    ('S600', 'src/exact.ts', 'quotedIn(text).some((q) => !night.some((t) => occursIn(q, t)))',
     'quotedIn(text).some((q) => !night.some((t) => occursIn(q, t)) && night.length > 99)', 'test',
     "a quotation not in the night's words is found out"),
    ('S609', 'src/orchestrate.ts', "!broken.every((b) => typeof b === 'string' || brokenRule(b))",
     '!broken.every((b) => b !== undefined)', 'test', 'the verdict: broken all strings, should_hold a boolean'),
    ('S645', 'scripts/night.ts', 'const whole = reply.status === 200 && record(reply.body);',
     'const whole = record(reply.body);', 'test', 'any status but 200 fails the route, body or none'),
    ('S677', 'scripts/run.ts', SEED_FIRST, SEED_FIRST.replace('2 ** 32', '2 ** 33'),
     'test', 'the runner refuses a seed that is not whole'),
    ('S678', 'scripts/run.ts', "seed < 0 || seed " ">= 2 ** 32) throw " "new Error('no-seed');\n  const result",
     "seed < -1 || seed " ">= 2 ** 32) throw " "new Error('no-seed');\n  const result",
     'test', 'the runner refuses a seed that is not whole'),
    ('S679', 'scripts/run.ts', '\n  return result.failed === ' '0 && result.mismatched === 0 ' '? 0 : 1;',
     '\n  return result.failed === 0 ? 0 : 1;', 'test', 'the runner exits 1 on a model the setup lacks'),
    ('S680', 'scripts/run.ts', "\n    ...(argv.includes('--nights') ? { only: flag(argv, '--nights').split(',') } : {}),\n",
     '\n', 'test', 'the runner reads the key file; one folder to a night'),
    ('S681', 'scripts/run.ts', '\n    expected: (step) => setup[step]?.model,', '\n    expected: () => undefined,',
     'test', 'the runner exits 1 on a model the setup lacks'),
    ('S729', 'src/reflection-live.ts', "if (outside(text).includes('?')) return refuse(10, ...counted);",
     "if (outside(text).includes('?')) return refuse(3, ...counted);", 'test', 'a reflection refused says by which rule'),
    ('S734', 'src/reflection-live.ts', 'if (u.answer !== null) refusal(id, 1, ...why);',
     'if (u.answer !== null) refusal(id, 1, ...why.map((w) => w * 0));', 'test',
     'a reflection refused says by which rule'),
    ('S735', 'src/reflection-live.ts', 'refusal(checkId, verdict === null ? 2 : 3);',
     'refusal(checkId, verdict === null ? 3 : 2);', 'test', 'a reflection whose check says no: the check logged'),
    ('S771', 'src/reading-live.ts', 'attempt < 2; attempt++) {\n      const base = JSON.stringify(tail);',
     'attempt < 1; attempt++) {\n      const base = JSON.stringify(tail);', 'test',
     'a reading failing its checks twice is replaced'),
    ('S799', 'src/reading-live.ts', 'second: secondShown ? labels.indexOf(second) : null',
     'second: (secondShown || second !== ' 'null) && second !== null ' '? labels.indexOf(second) : null',
     'test', 'the drawn tradition lost: nobody holds the second paragraph'),
    ('S784', 'src/reading-live.ts', '  if (chain.length > 0) {\n    const ran', '  if (true) {\n    const ran',
     'test', 'no inventory: no K, no N, no reading'),
    ('S790', 'src/exact.ts', "text.replace(QUOTATION, ' ')", "text.replace(QUOTATION, '$&')", 'test', PHRASE),
    ('S791', 'src/exact.ts', '|“[^”]*”|', '|', 'test', PHRASE),
    ('S827', 'scripts/diagnose.ts',
     "if (event.broken.length === 0) bump(c.nCheckBy, 'unnamed');",
     "if (event.broken.length === 1) bump(c.nCheckBy, 'unnamed');", 'test',
     'the tally holds counts by id and code, no words'),
    ('S831', 'src/reflection-live.ts', 'if (!endsOnFullStop(text)) return refuse(9, ...counted);',
     "if (!text.trim().endsWith(',')) return refuse(9, ...counted);", 'test', 'a reflection refused says by which rule'),
    ('S837', 'src/reflection-live.ts',
     'if (verdict === true) return ' '{ reflection: { text: made.text, ' 'quotes: made.quotes }, leftOut: false, ' 'usage };',
     'if (verdict !== null) return ' '{ reflection: { text: made.text, ' 'quotes: made.quotes }, leftOut: false, ' 'usage };',
     'test', 'a check that says no composes again once too'),
    ('S839', 'src/reflection-live.ts', "      continue;\n    }\n    if (made === 'none')",
     "      throw new Error('reflection-unreadable');\n    }\n    if (made === 'none')", 'test',
     'a refused paragraph is composed again once'),
    ('S840', 'src/reflection-live.ts', 'return { reflection: null, leftOut: true, usage };',
     'return { reflection: null, leftOut: true, usage: [] };', 'test', 'refused twice: left out, counted, logged'),
    ('S841', 'src/reflection-live.ts', "safeLog('reflectionLeftOut', [TRIES]);\n  return { reflection: null, leftOut: true, usage };",
     "safeLog('reflectionLeftOut', [TRIES]);\n  throw new Error('reflection-unreadable');", 'test',
     'a model failing twice leaves it out'),
    ('S845', 'src/provisional.ts', "Object.freeze(['N-check', 'U-check', 'P-check'])", "Object.freeze(['U-check', 'P-check'])",
     'test', 'the provisional entries are N-check, U-check and P-check'),
    ('S858', 'src/provisional.ts', "Object.freeze(['N-check', 'U-check', 'P-check'])", "Object.freeze(['N-check', 'P-check'])",
     'test', 'the provisional entries are N-check, U-check and P-check'),
    ('S866', 'scripts/diagnose.ts', 'if (event.at === undefined) return;',
     'if (event.at === undefined) this.refused.push(this.refused[0] as Refusal);', 'test',
     'an N-check refusal is kept with its ids, reasons and clauses'),
    ('S867', 'scripts/diagnose.ts',
     'text: Object.hasOwn(this.clauses, id) ? (this.clauses[id] as string) : null',
     'text: this.clauses[id] as string', 'test', 'an N-check refusal is kept with its ids, reasons and clauses'),
    ('S872', 'scripts/export-model-work.ts', 'Object.keys(file).sort().join() !== KEYS.join() ||', 'false ||', 'test',
     'a refusals file not whole is refused'),
    ('S873', 'scripts/run.ts', "if (what === 'export') return exportFile(argv);",
     "if (what === 'export' && argv.includes('--live')) return exportFile(argv);", 'test',
     'the runner writes the file; night runs skipped'),
    ('S874', 'scripts/export-model-work.ts', "typeof x['reading'] !== 'string' ||", 'false ||', 'test',
     'a refusals file not whole is refused'),
]}

NEW = [
    # U: the unread night, the told lines, the first-person floor (message 63 item 4)
    ('S878', 'src/reflection-live.ts', "const checkId = request.read ? 'U-check' : 'U-unread-check';",
     "const checkId = request.read ? 'U-check' : 'U-check';", 'test', UNREAD_TEST),
    ('S879', 'src/reflection-live.ts', "const group = request.read ? 'U' : 'U-unread';",
     "const group = request.read ? 'U' : 'U';", 'test', UNREAD_TEST),
    ('S880', 'src/reflection-live.ts', 'told.length === 0 ? base : recomposed(base, ctx.recompose.file, told)',
     'told.length === 0 ? base : recomposed(base, ctx.recompose.file, [])',
     'test', 'a check that says no composes again once too'),
    ('S881', 'src/reflection-live.ts', 'told = brokenLines(ctx.recompose.rules, group, brokenIds(check.answer));',
     'told = brokenLines(ctx.recompose.rules, group, brokenIds(check.answer).slice(0, 0));', 'test',
     'a check that says no composes again once too'),
    ('S882', 'src/reflection-live.ts', 'if (firstPersonIn(text, floor, []) !== null) return refuse(11, ...counted);',
     "if (firstPersonIn(text, floor, []) === 'x') return refuse(11, ...counted);",
     'test', 'the first-person floor: refused outside quotation marks, never inside'),
    ('S883', 'src/reflection-live.ts', "const floor = request.read ? ctx.firstPerson.read : ctx.firstPerson.unread;",
     "const floor = request.read ? ctx.firstPerson.read : ctx.firstPerson.read;", 'test',
     'the first-person floor: refused outside quotation marks, never inside'),
    # The exact checks' string rules
    ('S884', 'src/exact.ts', "'iu').test(squeeze(text))", "'u').test(squeeze(text))", 'test',
     "a possessive of the image's word passes, a plural does not"),
    ('S886', 'src/exact.ts', '(?<!${edge})${escaped(w)}', '${escaped(w)}', 'test',
     "the image's word: whole, any case, possessive"),
    ('S887', 'src/exact.ts', '&& !free.has(token.toLowerCase())) return token;', '&& free.size < 0) return token;', 'test', FLOOR),
    ('S888', 'src/exact.ts', 'floor.exact.includes(token) ||', 'floor.exact.includes(token.toLowerCase()) ||', 'test',
     FLOOR),
    ('S889', 'src/exact.ts', 'const own = squeeze(outside(text));', 'const own = squeeze(text);', 'test', PHRASE),
    ('S890', 'src/exact.ts', 'a.dream !== b.dream &&', '', 'test', 'an image named by a dream, each dream once'),
    # N: the image named in the paragraph of the grounding's dream, the floors, the told lines
    ('S891', 'src/reading-live.ts', 'p.dream === dream && namesWord(p.text, image.word)', 'namesWord(p.text, image.word)',
     'test', "the image's word in another dream's paragraph does not count"),
    ('S892', 'src/reading-live.ts', 'firstPersonIn(x, ctx.firstPerson.reading, inventory)',
     'firstPersonIn(x, ctx.firstPerson.arc, inventory)', 'test', FLOOR),
    ('S893', 'src/reading-live.ts', 'texts.some((x) => speculationIn(x, floor))', 'false', 'test', PHRASE),
    ('S894', 'src/reading-live.ts', "const markerOk = marker === " "null ? carried.length === 0 " ": carried.some((m) => m.marker === " "marker);",
     'const markerOk = marker === ' 'null ? carried.length === 0 ' ': carried.some((m) => m.marker === ' 'marker || true);', 'test', 'a marker the image does not carry is refused'),
    ('S896', 'src/orchestrate.ts', "return `${words}\\n\\n${file.replace('{{broken_rules}}', () => lines.join('\\n'))}`;",
     "return `${file.replace('{{broken_rules}}', () => lines.join('\\n'))}\\n\\n${words}`;", 'test',
     'the second try: the rules file last, after the words'),
    # P: the arc's exact check and its check
    ('S897', 'src/reading-live.ts', "if (at.size < 2) return 'grounding_in_one_dream';", '', 'test', ARC_CODE),
    ('S898', 'src/reading-live.ts', "if (!namedBy(text, arcInventory)) return 'images_not_named_from_two_dreams';",
     "if (!namedBy(text, arcInventory) && at.size > 99) return 'images_not_named_from_two_dreams';",
     'test', ARC_CODE),
    ('S899', 'src/reading-live.ts', "if (unfoundQuote(text, sources)) return 'quotation_not_in_the_night';", '', 'test',
     ARC_CODE),
    ('S900', 'src/reading-live.ts',
     "for (let attempt = 0; " "attempt < 2; attempt++) {\n " "     " "  const p = " "await once(ask, 'P'",
     "for (let attempt = 0; " "attempt < 1; attempt++) {\n " "     " "  const p = " "await once(ask, 'P'", 'test',
     'the arc failing twice: no arc, the readings stand'),
    ('S901', 'src/reading-live.ts', "told = brokenLines(ctx.recompose.rules, 'P', ids);", 'told = [];', 'test',
     "the arc's check refuses by id, the clause told"),
    ('S902', 'src/reading-live.ts', "readingObserver.current?.({ check: 'P-check', broken: ids, cited: citedOf(verdict.answer) });",
     '', 'test', "the arc's check refuses by id, the clause told"),
    # The grounding is hidden
    # The diagnosis and the export (item 7)
    ('S904', 'scripts/export-model-work.ts', "skipped.push(name);\n      continue;",
     "throw new Error('no-refusals');", 'test', 'a night with no refusals file is skipped and listed'),
    ('S905', 'scripts/export-model-work.ts', 'nightsRun: names.length - skipped.length, skipped,',
     'nightsRun: names.length, skipped: [],', 'test', 'a night with no refusals file is skipped and listed'),
    ('S906', 'scripts/diagnose.ts', 'cited: event.cited ?? [],', 'cited: [],', 'test',
     'an N-check refusal is kept with its ids, reasons and clauses'),
    ('S907', 'scripts/diagnose.ts', "if (!CONNECTION.test(kind)) throw failure;", '', 'test',
     'a second error, an answer or another error: no retry'),
    ('S908', 'scripts/diagnose.ts', 'await pause(RETRY_AFTER_MS);', '', 'test',
     'a connection error is tried once more, by kind'),
    ('S909', 'scripts/run.ts', "if (file === 'reading' || (file === 'summary' && !written.has(name))) {",
     "if (file === 'reading') {", 'test', 'a night that stops keeps its lines and counts'),
    # The review of the exact checks (Opus, D91)
    ('S910', 'src/exact.ts', "new RegExp(`(?<!${edge})${escaped(squeeze(p))}(?!${edge})`, 'iu').test(own)",
     "new RegExp(`(?<!${edge})${escaped(squeeze(p))}(?!${edge})`, 'iu').test(own) || own.toLowerCase().includes(squeeze(p).toLowerCase())",
     'test', PHRASE_WORDS),
    ('S911', 'src/reflection-live.ts', "if (outside(text).includes('?')) return refuse(10, ...counted);",
     "if (outside(text).includes('?') || text.includes('?')) return refuse(10, ...counted);", 'test', QUOTED_LISTED),
    ('S912', 'src/reflection-live.ts', 'quotedIn(text).some((seg) => !listed.includes(core(seg)))',
     'quotedIn(text).some((seg) => !listed.includes(core(seg)) && listed.length > 99)', 'test', QUOTED_LISTED),
    ('S913', 'src/reflection-live.ts', r'\u2019\u201d\u00ab\u00bb\u203a', r'\u2019\u201d\u00bb\u203a', 'test',
     QUOTED_LISTED),
    ('S914', 'src/orchestrate.ts', "file.replace('{{broken_rules}}', () => lines.join('\\n'))",
     "file.replace('{{broken_rules}}', lines.join('\\n'))", 'test', 'the second try: the rules file last, after the words'),
    ('S915', 'src/exact.ts', '!y(x(a.word), x(b.word)) && !y(x(b.word), x(a.word))', '!y(x(a.word), x(b.word))', 'test',
     'an image named by a dream, each dream once'),
    ('S916', 'src/exact.ts', 'a.dream !== b.dream && !y(', 'true && !y(', 'test', 'an image named by a dream, each dream once'),
]


def applied(rows):
    # [rows] with the retired rows dropped, the repointed ones in their place, and the new ones after them.
    kept = [REPOINTED.get(r[0], r) for r in rows if r[0] not in RETIRED]
    return kept + NEW
