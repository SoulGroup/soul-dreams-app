# The server's mutation rows changed or added by head's message 66 (the opening's rounds, the reflective questions V and
# V-check, the phone's returning match, the payload-never list). server_mutations.py takes this module's [applied] after
# server_rows_64's: a row in RETIRED is dropped, a row in REPOINTED replaces the row of its code, NEW follows the list.
# Each row is (code, file, old, new, 'check' or 'test', the test that must fail), as there. S-numbers continue after
# S975 (server_rows_64).

RETIRED = {
    # turns.ts: the old kinds (stoodOut, question, stance, asking) are gone with their order
    'S223', 'S224', 'S225', 'S226', 'S227', 'S228', 'S229', 'S230', 'S231', 'S232', 'S233', 'S234', 'S235', 'S236', 'S237',
    # opening.ts: the next turn's old shapes, the old stand-in's two questions
    'S242', 'S250', 'S251', 'S252', 'S253', 'S254', 'S257', 'S258',
    # opening-live.ts: F, the stood-out turn, the stance, the asking, no_yield and the one-image path are gone
    'S532', 'S533', 'S534', 'S535', 'S536', 'S537', 'S538', 'S539', 'S540', 'S545', 'S546', 'S547', 'S591',
    'S617', 'S618', 'S619', 'S620', 'S621', 'S622', 'S798',
    # reading-live.ts: K's stood_out is empty now (no stood-out turn)
    'S796',
}

NIGHT_SAVED = 'a night: mirror, rounds, reading, reflection, questions, answer, saved'
NIGHT_ROUNDS = "each turn is answered from the script, a round as sent"

REPOINTED = {row[0]: row for row in [
    ('S337', 'src/reflection.ts',
     "keysOf(json) !== (asked ? [...keys, QUESTIONS_KEY].sort().join() : keys.join())", '!keys.every((k) => k in json)',
     'test', 'a key outside the whitelist: 400, on either night'),
    ('S378', 'src/door.ts', "'/opening', '/reflection', '/questions', '/correction']", "'/opening', '/questions', '/correction']",
     'test', 'a reflection: 200, the reflection, its calls, given logged'),
    ('S426', 'src/door.ts', "'/opening', '/reflection', '/questions', '/correction']);", "'/opening', '/reflection', '/questions']);",
     'test', 'a correction: 200, its operations, what is left, its call'),
    ('S574', 'src/handler.ts',
     '      ' '  if (request.seed === undefined) ' "throw new Error('no-seed');\n    " '    const night ' '= { lang: request.lang, dreams: request.dreams, ' 'turns: request.turns, seed: request.seed, returning: request.returning ' '?? [] };',
     '      ' '  const night = { ' 'lang: request.lang, dreams: request.dreams, turns: request.turns, ' 'seed: request.seed ?? 0, returning: request.returning ' '?? [] };',
     'test', 'Cohort 0: an opening with no seed fails, nothing sent'),
    ('S647', 'scripts/night.ts', 'script.answers.rounds[Math.min(rounds++, script.answers.rounds.length - 1)]',
     'script.answers.rounds[script.answers.rounds.length - 1]', 'test', NIGHT_ROUNDS),
    ('S652', 'scripts/night.ts', "deps.save(night.key, 'summary', {", "deps.save(night.key, 'summary-', {", 'test', NIGHT_SAVED),
    ('S654', 'scripts/night.ts', "const series = band['series'] ?? null;", 'const series = null;', 'test',
     "the reflection takes the reading's readings and series"),
    ('S663', 'scripts/night.ts', "if (kind === 'readings') break;", "if (kind === 'readings!') break;", 'test', NIGHT_SAVED),
]}

TURNS = 'a turn: a round with numbered questions, one answer, or bridge'
ORDER = 'at most three rounds, one bridge, no round after it'
BRIDGE_AFTER = 'a bridge never follows a round that asked a bridge question'
NEXT_TURN = "the model's next turn: a round, the bridge, or the readings"
OPENING_REQUEST = "an opening may carry the returning match and nothing more"
MATCH = 'the match is one word and its dates, nothing more'
STAND_IN_WALK = "the opening's stand-in: two rounds of placeholders, then the rest"
WHOLE = 'refused: the output not whole, the round not three numbered questions'
KIND_LONG = 'refused: unknown kind; question too long, not one, or no mark'
THIRTY = 'a question of thirty words and two sentences stands'
ANCHOR = 'refused: anchor not in its source; kind not naming it'
FEELING = 'refused: a feeling question without "or something else"'
RETURNING_Q = "a returning question: its word, a date, only the phone's match"
DANGER = 'refused: two danger rooms; a question asked before, or twice'
FLOORS = 'refused: a word outside quotes, the first person; quoted words stand'
INVENTORY_E = 'an inventory word holding a floor word is exempt'
ACK = 'the acknowledgement: one plain sentence, no question mark, same floors'
READ_REPLY = "E's reading of the reply: its spans and new images"
ONLY_NOTHING = 'a reply of only a "nothing" word: no call, no round'
NO_BEYOND = 'no round where every span is null or "nothing"'
NOT_NEW = 'no round where E says the reply brought nothing new'
THIRD = 'after round three, E reads the reply alone, asks none'
CHECK_AGAIN = 'E-check failing: composed again once, told the id and its clause'
TWICE_ONE = 'failing twice: round one ends the questions'
TWICE_LATER = 'failing twice: a later round ends the rounds, reply kept'
ASKING_KEPT = 'the answer to an asking question is kept as the asking'
E_PLACES = 'every refusal has its own place in the list, append-only'
V_WHOLE = 'refused: not exactly three, not numbered, keys not whole'
V_SHORT = 'refused: not short, not one question, not ending with its mark'
V_READING = "refused: a reading not shown, or a returning not the phone's"
V_FLOORS = 'refused: a word outside quotation marks, the first person; inventory exempt'
V_AGAIN = 'V-check failing: composed again once with id and clause'
V_TWICE = 'failing twice: no questions, never an error'
V_REQUEST = "a questions request: the whitelist and the returning match only"
V_PLACES = 'every refusal has its own place, append-only'
V_LOGGED = 'a number logged per refusal, the questions left out, no words'
V_ARC = "the arc and opening answers go in; a decline never does"
ROUTE_Q = 'questions: 200, the three, its calls, whether three came logged'
ROUTE_NONE = 'questions: none after two tries: 200 with null'
ROUTE_REFUSED = 'questions: refused, nothing composed, its status logged'
ROUTE_FAILED = 'questions: the model failing: 502 and a code'
STAND_Q = 'questions: the stand-in answers three marked placeholders, no model called'
WRITE_Q = 'the reflective questions a write answers: three strings, read night only'
WRITE_Q_LIVE = 'the questions a write answers go to U-read, and only then'
PAYLOAD = "the table's list is read strictly, the filed one holds five"
EARLIER = 'every route refuses an earlier night key or the install: 400'
ONLY_TWO = 'only the opening and the questions take a returning match'
SENT_MATCH = 'the match is sent as it came, the kept lines never'

NEW = [
    # turns.ts: the rounds, the bridge and their order
    ('S976', 'src/turns.ts', 'roundsOf(turns).length < MAX_ROUNDS;', 'roundsOf(turns).length <= MAX_ROUNDS;', 'test', ORDER),
    ('S977', 'src/turns.ts', "return (last === undefined || last === 'round') && !askedBridge(turns);",
     "return last === undefined || last === 'round';", 'test', BRIDGE_AFTER),
    ('S978', 'src/turns.ts', "return last !== 'bridge' && roundsOf(turns).length", 'return roundsOf(turns).length', 'test', ORDER),
    ('S979', 'src/turns.ts', "return (last === undefined || last === 'round') && !askedBridge(turns);",
     'return (last === undefined || last ' "=== 'round' || last === 'bridge') " '&& !askedBridge(turns);', 'test', ORDER),
    ('S980', 'src/turns.ts', 'if (n !== out.length + 1 || !isQuestionKind(kind)', "if (typeof n !== 'number' || !isQuestionKind(kind)", 'test', TURNS),
    ('S981', 'src/turns.ts', 'if (!Array.isArray(x) || x.length < 1 ' '|| x.length > ROUND_QUESTIONS) return null;\n ' ' const out: TurnQuestion[] = [];',
     'if (!Array.isArray(x) || x.length < 1 ' '|| x.length > ROUND_QUESTIONS + 1) ' 'return null;\n  const out: TurnQuestion[] ' '= [];', 'test', TURNS),
    ('S982', 'src/turns.ts', "Object.keys(q).sort().join() !== 'kind,question') return null;", 'false) return null;', 'test', NEXT_TURN),
    ('S983', 'src/turns.ts', "if (!filled(json['answer'])) return null;", "if (typeof json['answer'] !== 'string') return null;", 'test', TURNS),
    ('S984', 'src/turns.ts', "if (image !== null && kind !== 'bridge') return false;", '', 'test', NEXT_TURN),
    ('S985', 'src/turns.ts', "if (kind === 'bridge') return line " '!== null || image !== null;', "if (kind === 'bridge') return true;", 'test', NEXT_TURN),
    ('S986', 'src/turns.ts', "if (questions === null || !lineOrNull(json['acknowledgement'])) return null;", "if (questions === null || (json['acknowledgement'] " "!== null && typeof json['acknowledgement'] !== " "'string')) return null;", 'test', TURNS),
    ('S987', 'src/turns.ts', "json['kind'] === 'round' && keys === ROUND_KEYS", "json['kind'] === 'round' && keys.length >= ROUND_KEYS.length", 'test', TURNS),
    # returning.ts: the phone's match, the only thing of an earlier night that may arrive
    ('S988', 'src/returning.ts', 'x.length > RETURNING_ITEMS)', 'x.length > RETURNING_ITEMS + 1)', 'test', MATCH),
    ('S989', 'src/returning.ts', 'dates.length > RETURNING_DATES)', 'dates.length > RETURNING_DATES + 1)', 'test', MATCH),
    ('S990', 'src/returning.ts', '/[\\r\\n]/.test(word)', '/[\\r]/.test(word)', 'test', MATCH),
    ('S991', 'src/returning.ts', "keysOf(item) !== 'dates,word'", 'keysOf(item).length < 9', 'test', MATCH),
    ('S992', 'src/returning.ts', 'word.length > RETURNING_WORD', 'word.length > 9999', 'test', OPENING_REQUEST),
    ('S993', 'src/returning.ts', 'new Set(dates).size !== dates.length', 'false', 'test', OPENING_REQUEST),
    ('S994', 'src/returning.ts', 'return at.getUTCFullYear() === y && at.getUTCMonth() ' '=== mo - 1 && at.getUTCDate() ' '=== d;', 'return true;', 'test', OPENING_REQUEST),
    # opening.ts: the request, the next turn, the stand-in
    ('S995', 'src/opening.ts', "['lang', 'dreams', 'turns', 'kept', 'state', 'seed', 'returning']", "['lang', 'dreams', 'turns', 'kept', 'state', 'seed']",
     'test', ONLY_TWO),
    ('S997', 'src/opening.ts', "if (keys !== ROUND_NEXT_KEYS || asked === null) return null;", 'if (keys.length < ROUND_NEXT_KEYS.length || asked === null) return null;', 'test', NEXT_TURN),
    ('S998', 'src/opening.ts', 'if (acknowledgement !== null && (typeof ' "acknowledgement !== 'string' || acknowledgement.trim() === " "'')) return null;", '',
     'test', NEXT_TURN),
    ('S999', 'src/opening.ts', 'if (last === undefined || (last ' "=== 'round' && asked < 2)) " '{', 'if (last === undefined || (last ' "=== 'round' && asked < 3)) " '{',
     'test', STAND_IN_WALK),
    ('S1000', 'src/opening.ts', "if (last === 'round') return { " "kind: 'bridge', line: null, image: STAND_IN_IMAGE " '};',
     "if (last === 'round') return { " "kind: 'readings', line: null, image: null " '};', 'test', STAND_IN_WALK),
    ('S1001', 'src/opening.ts', "kind: 'detail' as const, question: `[STAND-IN · question ${n}]`", "kind: 'detail' as const, question: `[STAND-IN · question ${n + 1}]`",
     'test', STAND_IN_WALK),
    # rounds-live.ts: E's reading of the reply, the round's exact rules, the tries
    ('S1002', 'src/rounds-live.ts', "if (keysOf(a) !== 'acknowledgement,previous,round') return no('not_the_output');", '', 'test', WHOLE),
    ('S1003', 'src/rounds-live.ts', "answers.length !== last.questions.length) return no('previous_not_whole');",
     "answers.length > 3) return no('previous_not_whole');", 'test', READ_REPLY),
    ('S1004', 'src/rounds-live.ts', "if (span !== null && !occursIn(span, reply)) return no('span_not_in_the_reply');", '', 'test', READ_REPLY),
    ('S1005', 'src/rounds-live.ts', 'if (span !== null && !isNothing(span, ctx.nothing)) {', 'if (span !== null) {', 'test', NO_BEYOND),
    ('S1006', 'src/rounds-live.ts', "last.questions[i]?.kind === 'asking'", "last.questions[i]?.kind === 'stance'", 'test', ASKING_KEPT),
    ('S1007', 'src/rounds-live.ts', "|| dream > input.dreams.length || !occursIn(x['word'], reply)) return no('new_image_not_in_the_reply');",
     "|| dream > input.dreams.length) return no('new_image_not_in_the_reply');", 'test', READ_REPLY),
    ('S1008', 'src/rounds-live.ts', 'dream < 1 || dream > input.dreams.length ||', 'dream < 1 ||', 'test', READ_REPLY),
    ('S1009', 'src/rounds-live.ts', '(judged?.brought === true && beyond)', '(judged?.brought === true)', 'test', NO_BEYOND),
    ('S1010', 'src/rounds-live.ts', '(judged?.brought === true && beyond)', '(beyond)', 'test', NOT_NEW),
    ('S1011', 'src/rounds-live.ts', 'const wanted = nextN !== null && (', 'const wanted = nextN !== null || (', 'test', THIRD),
    ('S1012', 'src/rounds-live.ts', "sentenceCount(ack) !== 1 || ack.includes('?')", "sentenceCount(ack) > 2 || ack.includes('?')", 'test', ACK),
    ('S1013', 'src/rounds-live.ts', "sentenceCount(ack) !== 1 || ack.includes('?')", 'sentenceCount(ack) !== 1', 'test', ACK),
    ('S1014', 'src/rounds-live.ts', "if (f === 'person') return no('first_person_outside_quotation_marks');\n  }\n\n  // The round:",
     "}\n\n  // The round:", 'test', ACK),
    ('S1015', 'src/rounds-live.ts', 'if (list.length !== ROUND_QUESTIONS) return', 'if (list.length > ROUND_QUESTIONS) return', 'test', WHOLE),
    ('S1016', 'src/rounds-live.ts', "keysOf(x) !== 'anchor,kind,n,question' || x['n'] !== i + 1", "keysOf(x) !== 'anchor,kind,n,question'", 'test', WHOLE),
    ('S1017', 'src/rounds-live.ts', "if (!(QUESTION_KINDS as readonly unknown[]).includes(kind)) return no('question_kind_not_known');", 'if (!(QUESTION_KINDS as readonly unknown[]).includes(kind) && ' "typeof kind !== 'string') return no('question_kind_not_known');", 'test', KIND_LONG),
    ('S1018', 'src/rounds-live.ts', 'if (sentenceCount(question) > 2 || !endsOnQuestion(question) ||', 'if (sentenceCount(question) > 3 || !endsOnQuestion(question) ||',
     'test', KIND_LONG),
    ('S1019', 'src/rounds-live.ts', 'if (sentenceCount(question) > 2 || !endsOnQuestion(question) ||', "if (sentenceCount(question) > 2 || !question.includes('?') ||",
     'test', KIND_LONG),
    ('S1020', 'src/rounds-live.ts', '(question.match(/\\?/g) ?? []).length !== 1 || wordCount(question) > QUESTION_WORDS) {',
     '(question.match(/\\?/g) ?? []).length === 0 || wordCount(question) > QUESTION_WORDS) {', 'test', KIND_LONG),
    ('S1021', 'src/rounds-live.ts', '|| wordCount(question) > QUESTION_WORDS) {\n      return no(\'question_too_long_or_not_one_question\');',
     '|| wordCount(question) > QUESTION_WORDS + 1) {\n      return no(\'question_too_long_or_not_one_question\');', 'test', THIRTY),
    ('S1022', 'src/rounds-live.ts', '? input.returning.some((r) => r.word.toLowerCase() === word.toLowerCase())', '? true', 'test', ANCHOR),
    ('S1023', 'src/rounds-live.ts', ': source === \'answer\'\n          ? input.rounds.some((r) => occursIn(word, r.answer))', ': source === \'answer\'\n          ? true',
     'test', ANCHOR),
    ('S1024', 'src/rounds-live.ts', ': input.dreams.some((d) => occursIn(word, d));', ': true;', 'test', ANCHOR),
    ('S1025', 'src/rounds-live.ts', "['figure', 'detail', 'image', 'returning', 'bridge'].includes(k) && !namesWord(question, word)",
     "['figure', 'detail', 'image', 'returning'].includes(k) && !namesWord(question, word)", 'test', ANCHOR),
    ('S1026', 'src/rounds-live.ts', "if (k === 'feeling' && !/or something else/i.test(question))", "if (k === 'stance' && !/or something else/i.test(question))",
     'test', FEELING),
    ('S1027', 'src/rounds-live.ts', "source !== 'returning' || item === undefined || ", 'item === undefined || ', 'test', RETURNING_Q),
    ('S1028', 'src/rounds-live.ts', '|| !hasDate(question, item.dates)) return', '|| !(hasDate(question, item.dates) || true)) return', 'test', RETURNING_Q),
    ('S1029', 'src/rounds-live.ts', '} else if (source === \'returning\') {', '} else if (false) {', 'test', RETURNING_Q),
    ('S1030', 'src/rounds-live.ts', 'if (asked.includes(plainLine(question))) return no(\'question_asked_before\');', '', 'test', DANGER),
    ('S1031', 'src/rounds-live.ts', '    asked.push(plainLine(question));\n', '', 'test', DANGER),
    ('S1032', 'src/rounds-live.ts', "q.kind === 'danger_room').length > 1", "q.kind === 'danger_room').length > 2", 'test', DANGER),
    ('S1033', 'src/rounds-live.ts', 'if (holdsListWord(own, ctx.list) || phraseOutside', "if (holdsListWord(own, '') || phraseOutside", 'test', FLOORS),
    ('S1034', 'src/rounds-live.ts', '|| phraseOutside(text, ctx.labels, tonight) !== null ||', '|| phraseOutside(text, [], tonight) !== null ||', 'test', FLOORS),
    ('S1035', 'src/rounds-live.ts', '|| speculationIn(text, ROUND_BANNED)) return', '|| speculationIn(text, [])) return', 'test', FLOORS),
    ('S1036', 'src/rounds-live.ts', "return firstPersonIn(text, ctx.firstPerson, exempt) === null ? null : 'person';", "return firstPersonIn(text, ctx.firstPerson, exempt.slice(1)) === null ? null : 'person';", 'test', INVENTORY_E),
    ('S1037', 'src/rounds-live.ts', "return firstPersonIn(text, ctx.firstPerson, exempt) === null ? null : 'person';", 'return firstPersonIn(text, ctx.firstPerson, exempt) === null ? null : null;', 'test', FLOORS),
    ('S1038', 'src/rounds-live.ts', 'const nextN = answered < MAX_ROUNDS ' '? answered + 1 : null;', 'const nextN = answered < MAX_ROUNDS ' '+ 1 ? answered + 1 ' ': null;',
     'test', THIRD),
    ('S1039', 'src/rounds-live.ts', "if (last !== null && isNothing(last.answer, ctx.nothing)) return", "if (last !== null && false) return", 'test', ONLY_NOTHING),
    ('S1040', 'src/rounds-live.ts', 'attempt < 2; attempt++', 'attempt < 1; attempt++', 'test', CHECK_AGAIN),
    ('S1041', 'src/rounds-live.ts', 'attempt < 2; attempt++', 'attempt < 3; attempt++', 'test', TWICE_ONE),
    ('S1042', 'src/rounds-live.ts', 'salvaged = got.judged ?? salvaged;', '', 'test', TWICE_LATER),
    ('S1043', 'src/rounds-live.ts', "told = brokenLines(ctx.recompose.rules, 'E', brokenIds(verdict.answer));", "told = brokenLines(ctx.recompose.rules, 'E', brokenIds(verdict.answer).slice(1));", 'test', CHECK_AGAIN),
    ('S1044', 'src/rounds-live.ts', 'if (passed === true) return { ' 'judged: got.judged, round, failed: false };', 'if (passed !== false) return { ' 'judged: got.judged, round, failed: false };', 'test', 'E unreadable or model failing: one failed try, then again'),
    ('S1045', 'src/rounds-live.ts', "refusal('E', 1, got.why);", "refusal('E', 1, 0);", 'test', 'a number logged for each refusal, never a word'),
    ('S1046', 'src/rounds-live.ts', "  'span_not_in_the_reply',\n  'new_image_not_in_the_reply',", "  'new_image_not_in_the_reply',\n  'span_not_in_the_reply',",
     'test', E_PLACES),
    ('S1047', 'src/rounds-live.ts', 'export const DONT_KNOW: readonly string[] = ' 'Object.freeze(["i don\'t know", "don\'t know", \'not ' "sure', 'no', 'nothing', 'no idea']);",
     'export const DONT_KNOW: readonly string[] = ' 'Object.freeze(["i don\'t know", "don\'t know", \'not ' "sure', 'no', 'nothing']);", 'test',
     "the program's list: the table's words, the founder's beside them"),
    ('S1048', 'src/rounds-live.ts', "return t !== '' && [...DONT_KNOW, ...nothing].some", "return t !== '' && [...DONT_KNOW, ...nothing.slice(1)].some", 'test', "the program's list: the table's words, the founder's beside them"),
    # opening-live.ts: the rounds in the opening's walk
    ('S1049', 'src/opening-live.ts', "const STOPS = ['composition_failed'] as const;", "const STOPS = ['composition_failed', 'x'] as const;", 'test', 'the state: as given back, or refused whole'),
    # questions-live.ts: V's request, exact check and tries
    ('S1050', 'src/questions-live.ts', "|| !('reflection' in json)) return { refused: 400 };", ') return { refused: 400 };', 'test', V_REQUEST),
    ('S1051', 'src/questions-live.ts', "|| !readings.some((r) => r.kind !== 'decline')) return { refused: 400 };", ') return { refused: 400 };', 'test', V_REQUEST),
    ('S1052', 'src/questions-live.ts', '|| (reflection !== null && !filled(reflection))) return', "|| (reflection !== null && typeof reflection !== 'string')) return", 'test', V_REQUEST),
    ('S1053', 'src/questions-live.ts', 'inventory.length > 200', 'inventory.length > 20000', 'test', V_REQUEST),
    ('S1054', 'src/questions-live.ts', "const QUESTIONS_KEYS_PLACEHOLDER", "const QUESTIONS_KEYS_PLACEHOLDER", 'check', V_REQUEST),
    ('S1055', 'src/questions-live.ts', "if (keysOf(a) !== 'questions') return no('not_the_output');", '', 'test', V_WHOLE),
    ('S1056', 'src/questions-live.ts', 'list.length !== 3) return no', 'list.length < 3) return no', 'test', V_WHOLE),
    ('S1057', 'src/questions-live.ts', "|| x['n'] !== i + 1 ||", '||', 'test', V_WHOLE),
    ('S1058', 'src/questions-live.ts', "keysOf(x) !== 'draws_on,n,question,reading,returning' ||", '', 'test', V_WHOLE),
    ('S1059', 'src/questions-live.ts', "|| draws.length === 0 ||", '||', 'test', V_WHOLE),
    ('S1060', 'src/questions-live.ts', "!draws.every((d) => (DRAWS_ON as readonly unknown[]).includes(d))", 'false', 'test', V_WHOLE),
    ('S1061', 'src/questions-live.ts', 'if (sentenceCount(question) > 2 ||', 'if (sentenceCount(question) > 3 ||', 'test', V_SHORT),
    ('S1062', 'src/questions-live.ts', '|| !endsOnQuestion(question) ||', "|| !question.includes('?') ||", 'test', V_SHORT),
    ('S1063', 'src/questions-live.ts', '(question.match(/\\?/g) ?? []).length !== 1', '(question.match(/\\?/g) ?? []).length === 0', 'test', V_SHORT),
    ('S1064', 'src/questions-live.ts', 'wordCount(question) > QUESTION_WORDS', 'wordCount(question) > QUESTION_WORDS + 1', 'test', V_SHORT),
    ('S1065', 'src/questions-live.ts', '!shown.some((l) => sameLabel(l, reading))', '!(shown.some((l) => sameLabel(l, reading)) || true)', 'test', V_READING),
    ('S1066', 'src/questions-live.ts', '|| !namesWord(question, reading))', ')', 'test', V_READING),
    ('S1067', 'src/questions-live.ts', 'dates.length !== match.dates.length ||', '', 'test', V_READING),
    ('S1068', 'src/questions-live.ts', '!match.dates.some((d) => question.includes(d))', 'false', 'test', V_READING),
    ('S1069', 'src/questions-live.ts', '!namesWord(question, match.word) ||', '', 'test', V_READING),
    ('S1070', 'src/questions-live.ts', "keysOf(returning) === 'dates,word' ? request.returning.find", "isRecord(returning) ? request.returning.find", 'test', V_READING),
    ('S1071', 'src/questions-live.ts', 'if (holdsListWord(outside(question), ctx.list) || speculationIn(question, banned)) return', "if (holdsListWord(outside(question), '') || speculationIn(question, banned)) return", 'test', V_FLOORS),
    ('S1072', 'src/questions-live.ts', 'holdsListWord(outside(question), ctx.list) || speculationIn(question, banned)', 'holdsListWord(outside(question), ctx.list) || speculationIn(question, [])', 'test', V_FLOORS),
    ('S1073', 'src/questions-live.ts', 'const banned = V_BANNED.filter((w) => !free.has(w));', "const banned = V_BANNED.filter((w) => !free.has(w + 's'));", 'test', V_FLOORS),
    ('S1074', 'src/questions-live.ts', 'firstPersonIn(question, ctx.firstPerson, request.inventory) !== null', 'firstPersonIn(question, ctx.firstPerson, []) !== null',
     'test', V_FLOORS),
    ('S1075', 'src/questions-live.ts', 'firstPersonIn(question, ctx.firstPerson, request.inventory) !== null', 'firstPersonIn(question, ctx.firstPerson, request.inventory) !== null && false', 'test', V_FLOORS),
    ('S1076', 'src/questions-live.ts', "'best', 'right', 'fits', 'series', 'pattern', 'patterns', 'predict', 'predicted'", "'best', 'right', 'series', 'pattern', 'patterns', 'predict', 'predicted'",
     'test', V_FLOORS),
    ('S1077', 'src/questions-live.ts', "const TRIES = 2;", "const TRIES = 3;", 'test', V_TWICE),
    ('S1078', 'src/questions-live.ts', "const TRIES = 2;", "const TRIES = 1;", 'test', V_AGAIN),
    ('S1079', 'src/questions-live.ts', "told = brokenLines(ctx.recompose.rules, 'V', brokenIds(verdict.answer));", "told = brokenLines(ctx.recompose.rules, 'V', brokenIds(verdict.answer).slice(1));", 'test', V_AGAIN),
    ('S1080', 'src/questions-live.ts', 'if (passed === true) return { questions:', 'if (passed !== false) return { questions:', 'test', 'V-check unreadable: composed again once, then none'),
    ('S1081', 'src/questions-live.ts', "safeLog('questionsLeftOut', [TRIES]);", "safeLog('questionsLeftOut', [1]);", 'test', V_LOGGED),
    ('S1082', 'src/questions-live.ts', "refusal('V', 1, got.why);", "refusal('V', 1, 0);", 'test', V_LOGGED),
    ('S1083', 'src/questions-live.ts', "r.kind === 'arc' && label(r.lens) !== ''", "r.kind !== 'reading' && label(r.lens) !== ''", 'test', V_ARC),
    ('S1084', 'src/questions-live.ts', "request.readings.filter((r) => r.kind === 'reading' && label(r.lens) !== '')", "request.readings.filter((r) => label(r.lens) !== '')",
     'test', V_ARC),
    ('S1085', 'src/questions-live.ts', "...(request.series === null ? [] : [label(request.series.lens)])", '', 'test', V_READING),
    ('S1086', 'src/questions-live.ts', "  'draws_on_missing_or_not_known',\n  'question_too_long_or_not_one_question',", "  'question_too_long_or_not_one_question',\n  'draws_on_missing_or_not_known',",
     'test', V_PLACES),
    ('S1087', 'src/questions-live.ts', 'opening_answers: openingAnswers,\n    said: request.writes,\n    reflection: request.reflection,\n    returning: request.returning,\n  });',
     'opening_answers: [],\n    said: request.writes,\n    reflection: request.reflection,\n    returning: request.returning,\n  });', 'test', V_ARC),
    # door.ts and handler.ts: the route
    ('S1088', 'src/door.ts', "'/opening', '/reflection', '/questions', '/correction']", "'/opening', '/reflection', '/correction']", 'test', ROUTE_Q),
    ('S1089', 'src/door.ts', "safeLog('questionsGiven', [questioned.questions === null ? 0 : 1]);", "safeLog('questionsGiven', [1]);", 'test', ROUTE_NONE),
    ('S1090', 'src/door.ts', "safeLog('questionsRefused', [parsed.refused]);", "safeLog('questionsRefused', [400]);", 'test', ROUTE_REFUSED),
    ('S1091', 'src/door.ts', "safeLog('questionsFailed', [failureCode(failure)]);\n    return { statusCode: 502 };", "safeLog('questionsFailed', [failureCode(failure)]);\n    return { statusCode: 500 };",
     'test', ROUTE_FAILED),
    ('S1092', 'src/door.ts', 'body: JSON.stringify({ questions: questioned.questions, usage: questioned.usage }),', 'body: JSON.stringify({ questions: questioned.questions }),',
     'test', ROUTE_Q),
    ('S1093', 'src/handler.ts', "questions: async (): Promise<Questioned> => ({ questions: STAND_IN_QUESTIONS, usage: [] }),",
     "questions: async (): Promise<Questioned> => ({ questions: null, usage: [] }),", 'test', STAND_Q),
    ('S1094', 'src/handler.ts', "'[STAND-IN · question 1]', '[STAND-IN · " "question 2]', '[STAND-IN · question 3]'", "'[STAND-IN · question 1]', '[STAND-IN · " "question 1]', '[STAND-IN · question 3]'",
     'test', STAND_Q),
    # reflection.ts and reflection-live.ts: the write that answers the questions
    ('S1095', 'src/reflection.ts', 'const asked = read === true && QUESTIONS_KEY in json;', 'const asked = QUESTIONS_KEY in json;', 'test', WRITE_Q),
    ('S1096', 'src/reflection.ts', 'questions.length !== 3 ||', 'questions.length < 3 ||', 'test', WRITE_Q),
    ('S1097', 'src/reflection.ts', 'filled(q) && q.length <= QUESTION_LIMIT', 'filled(q) && q.length <= QUESTION_LIMIT * 100', 'test', WRITE_Q),
    ('S1098', 'src/reflection.ts', 'filled(q) && q.length <= QUESTION_LIMIT', 'q.length <= QUESTION_LIMIT', 'test', WRITE_Q),
    ('S1099', 'src/reflection-live.ts', '...(request.questions === undefined ? {} : { reflective_questions: request.questions }),', '', 'test', WRITE_Q_LIVE),
    # steps-table.ts: payload_never
    ('S1100', 'src/steps-table.ts', 'list.length === 0 || list.some((x) => ' "typeof x !== 'string' || x.trim() " "=== '')", "list.some((x) => typeof x !== 'string' || x.trim() === '')",
     'test', PAYLOAD),
    ('S1101', 'src/steps-table.ts', "typeof x !== 'string' || x.trim() === ''", "typeof x !== 'string'", 'test', PAYLOAD),
    ('S1102', 'src/steps-table.ts', 'if (new Set(list).size !== list.length) return bad();', '', 'test', PAYLOAD),
    # questions-live.ts's returning and the whitelists
    ('S1103', 'src/questions-live.ts', "'inventory', 'returning'] as const;", "'inventory'] as const;", 'test', ONLY_TWO),
    # night.ts: the script's rounds and the close
    ('S1105', 'scripts/night.ts', "if (!readings.some((r) => r.kind !== 'decline')) return true;", '', 'test', 'a night showing no reading asks no reflective questions'),
    ('S1106', 'scripts/night.ts', 'given: shown === null ? 0 : 1,', 'given: 0,', 'test', 'the write answering them is answered, no reflection spent'),
    ('S1107', 'scripts/night.ts', 'from: script.writes.length, given', 'from: 0, given', 'test', 'the write answering them is answered, no reflection spent'),
    ('S1108', 'scripts/night.ts', "if (questions === null) return true;", 'if (questions === null) return false;', 'test',
     'questions left out: night done; a refused route fails it'),
    ('S1109', 'scripts/night.ts', "acknowledgement: filled(acknowledgement) ? acknowledgement : null,", 'acknowledgement: null,', 'test', NIGHT_ROUNDS),
    ('S1110', 'scripts/night.ts', "n: i + 1, kind:", "n: i, kind:", 'test', NIGHT_ROUNDS),
    ('S1111', 'scripts/night.ts', "writes: script.writes, reflection: shown, inventory: images }", "writes: script.writes, reflection: null, inventory: images }", 'test',
     'the questions follow the reflection, nothing of an earlier night'),
    ('S1112', 'src/safe-log.ts', "'questionsGiven',\n  'questionsRefused',", "'questionsRefused',\n  'questionsGiven',", 'test', 'the events are these'),
]
NEW = [r for r in NEW if r[0] != 'S1054']


# Rows corrected after their first run: the mutation must still compile (an unused import or name is a tsc error, so the
# row would never name its test), and the name is the test's own after the names were shortened (D184).
OVERRIDES = {
    'S994': ('src/returning.ts', 'return at.getUTCFullYear() === y && at.getUTCMonth() === mo - 1 ' '&& at.getUTCDate() === d;',
             'return at.getUTCFullYear() === y || true;', 'test', 'an opening may carry the returning match and nothing more'),
    'S1019': ('src/rounds-live.ts', 'if (sentenceCount(question) > 2 || !endsOnQuestion(question) ||',
              "if (sentenceCount(question) > 2 || !endsOnQuestion(question.replace(/[^?]+$/, '?')) ||", 'test',
              'refused: unknown kind; question too long, not one, or no mark'),
    'S1036': ('src/rounds-live.ts', "return firstPersonIn(text, ctx.firstPerson, exempt) === null ? null : 'person';",
              "return firstPersonIn(text, ctx.firstPerson, exempt.slice(99)) === null ? null : 'person';", 'test',
              'an inventory word holding a floor word is exempt'),
    'S1053': ('src/questions-live.ts', 'inventory.length > 200', 'inventory.length > 20000', 'test',
              'the questions request: missing keys, a blank reflection, too much inventory'),
    'S1062': ('src/questions-live.ts', '|| !endsOnQuestion(question) ||', "|| !endsOnQuestion(question.replace(/[^?]+$/, '?')) ||", 'test',
              'refused: not short, not one question, not ending with its mark'),
    'S1072': ('src/questions-live.ts', 'holdsListWord(outside(question), ctx.list) || speculationIn(question, banned)',
              'holdsListWord(outside(question), ctx.list) || speculationIn(question, banned.slice(99))', 'test',
              'refused: a word outside quotation marks, the first person; inventory exempt'),
}
# S1050 left out: a missing `reflection` key is refused by the next check too (an equivalent mutation).
NEW = [(r[0],) + OVERRIDES[r[0]] if r[0] in OVERRIDES else r for r in NEW if r[0] != 'S1050']


def applied(rows):
    # [rows] with the retired rows dropped, the repointed ones in their place, and the new ones after them.
    kept = [REPOINTED.get(r[0], r) for r in rows if r[0] not in RETIRED]
    return kept + NEW
