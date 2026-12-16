# The server's mutation rows changed or added by head's messages 63 (resent) and 64: the concepts (N, P and U-read),
# the unread night's floor, the ceilings gone, the inventory words, U-unread-check as the one build override, the
# checks' layouts with the lenses' sections 3 and 4. server_mutations.py takes this module's [applied] after
# server_rows_63's: a row in RETIRED is dropped, a row in REPOINTED replaces the row of its code, NEW follows the
# list. Each row is (code, file, old, new, 'check' or 'test', the test that must fail), as there.

RETIRED = {
    'S553', 'S833',  # the ceiling of 120 words is gone (message 64 item 3)
}

CONCEPT_N = 'a concept: named in the text, this tradition, not after "your"'
FIELD_N = 'a concept quoted after "your" stands; the field whole'
WEAK = 'a weaker fit lists at most one concept'
N_CHECK = "N-check is given the reading's concepts and its tradition's account"
ARC_CONCEPTS = "the arc's concepts: named, its tradition, not after \"your\""
U_CONCEPTS = 'a concept: listed whole, named, shown tradition, not after "your"'
U_SHORT = 'a short start lists one concept, a long one more'
U_SPAN = "a concept's span is from what was written after the readings"
U_LAYOUT = "U-read's request and U-check's: sections 3 and 4, layouts"
U_UNREAD = "U-unread: no tradition, no concept; its floor and layouts"
U_REFUSED = 'a reflection refused says by which rule'
INVENTORY = 'an inventory word is exempt from the first-person floor'
IMAGE_DREAM = "the image's dream: its paragraph must name the image"
PROVISIONAL = 'the provisional entry is U-unread-check'
EXACT_YOUR = 'a concept directly after "your", outside quotation marks'

REPOINTED = {row[0]: row for row in [
    ('S727', 'src/reflection-live.ts', "|| keysOf(a) !== keys) return refuse(2);", "|| keysOf(a) !== keys) return refuse(1);",
     'test', U_REFUSED),
    ('S728', 'src/reflection-live.ts', '|| list.length === 0) return refuse(3);', '|| list.length === 0) return refuse(4);',
     'test', U_REFUSED),
    ('S823', 'src/reflection-live.ts',
     "return text === null && Array.isArray(list) && list.length " "=== 0 && concepts.length === 0 ? 'none' : refuse(2);",
     "return 'none';", 'test', 'every answer carries all five keys, as the schema makes it'),
    ('S845', 'src/provisional.ts', "Object.freeze(['U-unread-check'])", 'Object.freeze([])', 'test', PROVISIONAL),
    ('S858', 'src/provisional.ts', "Object.freeze(['U-unread-check'])", "Object.freeze(['U-unread-check', 'N-check'])",
     'test', PROVISIONAL),
    ('S882', 'src/reflection-live.ts', 'if (firstPersonIn(text, floor, request.inventory) !== null) return refuse(11, ...counted);',
     'if (firstPersonIn(text, floor, []) !== null) return refuse(11, ...counted);', 'test', INVENTORY),
    ('S891', 'src/reading-live.ts', 'p.dream === image.dream && namesWord(p.text, image.word)',
     'namesWord(p.text, image.word)', 'test', "the image's word in another dream's paragraph does not count"),
]}

NEW = [
    # exact.ts: the concepts' helpers
    ('S917', 'src/exact.ts', 'const unquoted = squeeze(outside(text));', 'const unquoted = squeeze(text);', 'test', EXACT_YOUR),
    ('S918', 'src/exact.ts', '(?<!${edge})your ${escaped(n)}(?!${edge})', 'your ${escaped(n)}(?!${edge})', 'test', EXACT_YOUR),
    ('S919', 'src/exact.ts', '(?<!${edge})your ${escaped(n)}(?!${edge})', '(?<!${edge})your ${escaped(n)}', 'test', EXACT_YOUR),
    ('S920', 'src/exact.ts', "'iu').test(unquoted)) return name;", "'u').test(unquoted)) return name;", 'test', EXACT_YOUR),
    ('S921', 'src/exact.ts', r"const ends = /(?:[.!?]|\u2026)", r"const ends = /(?:[.]|\u2026)", 'test',
     'the first sentence: up to the first full stop'),
    ('S922', 'src/exact.ts', 'if (namesWord(free, p) && !account.some((a) => namesWord(a, p))) return p;',
     'if (namesWord(free, p) && account.length > 99) return p;', 'test',
     'phrases outside quotation marks, the account exempt'),
    ('S923', 'src/exact.ts', 'if (namesWord(free, p) && !account.some((a) => namesWord(a, p))) return p;',
     'if (namesWord(text + free.slice(0, 0), p) && ' '!account.some((a) => namesWord(a, p))) return p;', 'test',
     'phrases outside quotation marks, the account exempt'),
    # N: the concepts
    ('S924', 'src/reading-live.ts', "if (keysOf(a) !== 'concepts,grounding,paragraphs') return 'not_the_output';",
     "if (keysOf(a) !== 'grounding,paragraphs') return 'not_the_output';", 'test', FIELD_N),
    ('S925', 'src/reading-live.ts', "if (concepts.some((c) => !sameLabel(c.tradition, label))) return 'concept_tradition_not_this_lens';",
     "if (concepts.some((c) => c.tradition === '')) return 'concept_tradition_not_this_lens';", 'test', CONCEPT_N),
    ('S926', 'src/reading-live.ts',
     "if (concepts.some((c) => !texts.some((x) => namesWord(x, c.name)))) return 'concept_name_not_in_the_text';",
     "if (concepts.some((c) => !texts.some((x) => namesWord(x, c.name)) " "&& texts.length > 99)) return 'concept_name_not_in_the_text';",
     'test', CONCEPT_N),
    ('S927', 'src/reading-live.ts', "if (texts.some((x) => afterYour(x, concepts.map((c) => c.name)) !== null)) return 'concept_after_your';",
     "if (texts.some((x) => afterYour(x, concepts.map((c) => c.name)) === 'x')) return 'concept_after_your';", 'test', CONCEPT_N),
    ('S928', 'src/reading-live.ts', "if (weak && concepts.length > 1) return 'weaker_fit_over_one_concept';",
     "if (weak && concepts.length > 9) return 'weaker_fit_over_one_concept';", 'test', WEAK),
    ('S929', 'src/reading-live.ts', "keysOf(c) !== (spans ? 'dreamer_span,name,tradition' : 'name,tradition')",
     "keysOf(c).length < 0", 'test', FIELD_N),
    ('S930', 'src/reading-live.ts', "more: (b) => ({ blocks: [accountOf(b.label)] }),", 'more: (b) => ({ blocks: [accountOf(b.label)].slice(0, 0) }),', 'test', N_CHECK),
    ('S931', 'src/reading-live.ts', "nCheck.words(made), nCheck.more?.(made));", 'nCheck.words(made));', 'test', N_CHECK),
    ('S932', 'src/reading-live.ts', "concepts: b.concepts, block:", 'concepts: [], block:', 'test', N_CHECK),
    ('S933', 'src/reading-live.ts', "l.startsWith('## ') && !l.startsWith('## 4.'))", "l.startsWith('## '))", 'test', N_CHECK),
    ('S934', 'src/reading-live.ts', "const start = lines.findIndex((l) => l.startsWith('## 3.'));",
     "const start = lines.findIndex((l) => l.startsWith('## 4.'));", 'test', N_CHECK),
    # P: the arc's concepts
    ('S935', 'src/reading-live.ts', "keysOf(a) !== 'concepts,grounding,text' ||", "keysOf(a) !== 'grounding,text' ||", 'test',
     "the arc's request and its check's request"),
    ('S936', 'src/reading-live.ts', "if (concepts.some((c) => !sameLabel(c.tradition, speaker))) return 'concept_tradition_not_this_lens';",
     "if (concepts.some((c) => c.tradition === '')) return 'concept_tradition_not_this_lens';", 'test', ARC_CONCEPTS),
    ('S937', 'src/reading-live.ts', "if (concepts.some((c) => !namesWord(text, c.name))) return 'concept_name_not_in_the_text';",
     "if (concepts.some((c) => !namesWord(text, c.name) && text.length > 9999)) return 'concept_name_not_in_the_text';",
     'test', ARC_CONCEPTS),
    ('S938', 'src/reading-live.ts', "if (afterYour(text, concepts.map((c) => c.name)) !== null) return 'concept_after_your';",
     "if (afterYour(text, concepts.map((c) => c.name)) === 'x') return 'concept_after_your';", 'test', ARC_CONCEPTS),
    ('S939', 'src/reading-live.ts', "JSON.stringify({ account: numbered(dreams), concepts: made.concepts, arc: made.text,",
     "JSON.stringify({ account: numbered(dreams), concepts: [], arc: made.text,", 'test', ARC_CONCEPTS),
    ('S940', 'src/reading-live.ts', "{ blocks: [`${lens.label}\\n\\n${sectionsThreeFour(ctx.lensText(lens.file))}`] },\n          );",
     '{},\n          );', 'test', ARC_CONCEPTS),
    # U-read: the concepts
    ('S941', 'src/reflection-live.ts', 'if (names.some((n) => !namesWord(text, n))) return refuse(13);',
     'if (names.some((n) => !namesWord(text, n) && names.length > 99)) return refuse(13);', 'test', U_CONCEPTS),
    ('S942', 'src/reflection-live.ts', 'if (afterYour(text, names) !== null) return refuse(14);',
     "if (afterYour(text, names) === 'x') return refuse(14);", 'test', U_CONCEPTS),
    ('S943', 'src/reflection-live.ts', 'if (concepts.some((c) => labelOf(c.tradition) === undefined)) return refuse(15);',
     "if (concepts.some((c) => c.tradition === '')) return refuse(15);", 'test', U_CONCEPTS),
    ('S944', 'src/reflection-live.ts', 'if (concepts.some((c) => !request.writes.some((w) => occursIn((c as Concept).span, w)))) return refuse(16);',
     'if (concepts.some((c) => !request.writes.slice(0, 0).some((w) ' '=> occursIn((c as Concept).span, w)))) return refuse(16);',
     'test', U_SPAN),
    ('S945', 'src/reflection-live.ts', 'if (names.some((n) => namesWord(first, n))) return refuse(17);',
     'if (names.some((n) => namesWord(text, n) && first === \'\')) return refuse(17);', 'test', U_CONCEPTS),
    ('S946', 'src/reflection-live.ts', 'if (startWords < 40 && concepts.length > 1) return refuse(18);',
     'if (startWords < 2 && concepts.length > 1) return refuse(18);', 'test', U_SHORT),
    ('S947', 'src/reflection-live.ts', 'if (startWords < 40 && concepts.length > 1) return refuse(18);',
     'if (startWords < 400 && concepts.length > 1) return refuse(18);', 'test', U_SHORT),
    ('S948', 'src/reflection-live.ts', "const concepts = request.read ? conceptsOf(a['concepts'], true) : [];",
     "const concepts = request.read ? conceptsOf(a['concepts'], false) : [];", 'test', U_CONCEPTS),
    ('S949', 'src/reflection-live.ts', "'asked_what_app_is,nothing_connected,quotes,reflection,thanked';",
     "'asked_what_app_is,concepts,nothing_connected,quotes,reflection,thanked';", 'test', U_UNREAD),
    # U-unread: its floor and its layout
    ('S950', 'src/reflection-live.ts', "if (!request.read && phraseOutside(", "if (request.read && phraseOutside(", 'test', U_UNREAD),
    ('S951', 'src/reflection-live.ts', "...ctx.lenses.map((l) => l.label)], request.dreams) !== null)",
     "...[]], request.dreams) !== null)", 'test', U_UNREAD),
    ('S952', 'src/reflection-live.ts', "...ctx.lenses.map((l) => l.label)], request.dreams) !== null)",
     "...ctx.lenses.map((l) => l.label)], []) !== null)", 'test', U_UNREAD),
    ('S953', 'src/reflection-live.ts', "['concept', 'concepts', 'tradition', 'traditions', ", "['concept', 'tradition', ", 'test', U_UNREAD),
    # the layouts
    ('S954', 'src/reflection-live.ts', "traditions: shown.map((name) => ({ label: name, sections: sectionsOf(name) })),",
     'traditions: [],', 'test', U_LAYOUT),
    ('S955', 'src/reflection-live.ts', "...(request.series === null ? [] : [request.series.lens])])]", '...[]])]', 'test', U_LAYOUT),
    ('S956', 'src/reflection-live.ts', "const named = [...new Set(made.concepts.map((c) => c.tradition))];", 'const named = shown;',
     'test', U_LAYOUT),
    ('S957', 'src/reflection-live.ts', "named.length === 0 ? {} : { blocks:", "named.length === 0 ? { blocks: [] } : { blocks:", 'test',
     U_LAYOUT),
    ('S958', 'src/reflection-live.ts', "? { response: made.text, quotations, concepts: made.concepts, " "written: writes, night, rules: ctx.rulesOf(id) }",
     "? { response: made.text, quotations, concepts: [], " "written: writes, night, rules: ctx.rulesOf(id) }", 'test', U_LAYOUT),
    ('S959', 'src/reflection-live.ts', ": { response: made.text, quotations, written: " "writes, dream: account, rules: ctx.rulesOf(id) };",
     ": { response: made.text, quotations, written: " "[], dream: account, rules: ctx.rulesOf(id) };", 'test', U_UNREAD),
    # the request's inventory (D201, question 31) and the image's own dream (question 30)
    ('S960', 'src/reflection.ts', "if (!Array.isArray(inventory) || inventory.length > 200 || !inventory.every((w) " "=> filled(w) && w.length <= 200)) return { refused: 400 };",
     "if (!Array.isArray(inventory) || inventory.length > 9999 || " "!inventory.every((w) => filled(w) && " "w.length <= 200)) return { refused: 400 };",
     'test', 'the inventory: filled strings, empty where none was kept'),
    ('S961', 'src/reflection.ts', "inventory.every((w) => filled(w) && w.length <= 200)", "inventory.every((w) => w.length <= 200)", 'test',
     'the inventory: filled strings, empty where none was kept'),
    ('S962', 'scripts/night.ts', ".map((i) => i['word']).filter(filled) : [];", ".map((i) => i['word']) : [];", 'test',
     "the reflection's inventory: the state's images' words"),
    ('S963', 'src/exact.ts', ".replace(/[\\u2010-\\u2015\\u2212]/gu, '-')", '', 'test',
     'two labels alike: case, dashes, apostrophes, whitespace and composition'),
    ('S964', 'src/exact.ts', "squeeze(s.normalize('NFC'))", 'squeeze(s)', 'test',
     'two labels alike: case, dashes, apostrophes, whitespace and composition'),
    ('S965', 'src/exact.ts', '.toLowerCase();\n\n/** Whether [a] and [b]', '.slice(0);\n\n/** Whether [a] and [b]', 'test',
     'two labels alike: case, dashes, apostrophes, whitespace and composition'),
    ('S966', 'src/exact.ts', "if (m[0][0] === '.' && ABBREVIATIONS.test(stopped)) continue;", "if (m[0][0] === '.' && ABBREVIATIONS.test(stopped) && stopped === '') continue;", 'test',
     'the first sentence: up to the first full stop'),
    ('S967', 'src/exact.ts', "const last = /[.!?\\u2026]$/u.test(inner) ? inner.slice(-1) : ' ';", "const last = ' ';", 'test',
     'the first sentence: up to the first full stop'),
    ('S968', 'src/reflection-live.ts', ".filter((name) => name !== '')", '', 'test', 'a lens index no label stands for is no tradition shown'),
    ('S969', 'src/reflection-live.ts', 'tradition: labelOf(c.tradition) as string,', 'tradition: c.tradition,', 'test',
     'a concept tradition by its label, however the model spells it'),
    ('S970', 'src/reading-live.ts', 'concepts.map(({ name }) => ({ tradition: label, name }))', 'concepts.map(({ name, tradition }) => ({ tradition, name }))', 'test',
     'a concept tradition by its label, however the model spells it'),
    ('S971', 'src/anthropic.ts', 'return kind * 10 + topic;', 'return kind * 10 + topic * 0;', 'test',
     'a refusal says why by a number, type and topic'),
    ('S972', 'src/anthropic.ts', "reply.status, undefined, await whyRefused(reply));", "reply.status, undefined, (await whyRefused(reply)) && undefined);", 'test',
     'a non-200 status is its code, its body a number'),
    ('S973', 'src/models.ts', '...(failure.why === undefined ? [] : [failure.why])]);', ']);', 'test',
     'a refusal with a reason is logged with it'),
    ('S974', 'scripts/schemas-call.ts', '...(why === undefined ? [] : [why])]);', ']);', 'test',
     'a refused schema is logged with the reason as a number'),
    ('S975', 'src/anthropic.ts', "['credit balance'],", "['credit balance', 'model'],", 'test',
     'a refusal says why by a number, type and topic'),
]


def applied(rows):
    # [rows] with the retired rows dropped, the repointed ones in their place, and the new ones after them.
    kept = [REPOINTED.get(r[0], r) for r in rows if r[0] not in RETIRED]
    return kept + NEW
