// The close's reflection composed at run time (the plan's Task 10): U, its
// quotations found letter for letter in what the phone sent, then U-check.
// No model: every answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Lens } from '../src/instructions.ts';
import { ModelFailure } from '../src/models.ts';
import { U_FAILURES, reflectLive } from '../src/reflection-live.ts';
import type { ReflectionRequest, SentReading } from '../src/reflection.ts';
import { setSink } from '../src/safe-log.ts';
import { scripted } from './orchestrate.test.ts';
import { noWith, RECOMPOSE, RULES, toldOf } from './readings-fake.ts';

const lenses: Lens[] = Array.from({ length: 12 }, (_, i) => ({ label: `L${i}`, file: 'x.md', night: false, waking: null }));
const ctx = {
  lenses,
  rulesOf: (id: string) => `[rules ${id}]`,
  lensText: (file: string) => ['## 3. A', `account ${file}`, '## 4. V', `words ${file}`, '## 5. Q', 'question', '## 6. T', 'x'].join('\n\n'),
  list: 'means, symbol of, session, sessions',
  firstPerson: { read: { exact: ['I', "I'm"], anyCase: ['me', 'my'] }, unread: { exact: ['I', "I'm"], anyCase: ['me', 'my', 'we'] } },
  recompose: { file: RECOMPOSE, rules: RULES },
};
const read: ReflectionRequest = {
  lang: 'en',
  read: true,
  dreams: ['a door in the field'],
  readings: [
    { lens: 2, text: 'the door stands open', kind: 'reading' },
    { lens: 4, text: 'a decline here', kind: 'decline' },
  ],
  marks: [],
  responses: [],
  writes: ['I keep walking'],
  from: 0,
  quoted: [],
  inventory: [],
};
const unread: ReflectionRequest = { lang: 'en', read: false, dreams: ['a door in the field'], writes: ['I keep walking'], from: 0, quoted: [], given: 0, inventory: [] };
const pass = JSON.stringify({ pass: true, broken: [] });
const answer = (quotes: unknown[], reflection = ['You wrote "I keep walking."', 'In the dream: "a door in the field".'].join(' '), concepts: unknown[] = [], extra: Record<string, unknown> = {}) =>
  // The contract's own shape (schemas.json): all keys always, a reading's quotes carrying label and sentence_id; U-read
  // alone carries concepts (message 63), what returns and the kept quotes (message 72) and the plain possibility's
  // flag (message 73), the unread answer none.
  JSON.stringify({ reflection, quotes: quotes.map((q) => ({ label: null, sentence_id: null, ...(q as object) })), concepts, returning: [], kept_quotes: [], grounding: false, thanked: false, asked_what_app_is: false, ...extra });
const response = { text: 'I keep walking', from: 'response' };
// The unread answer has no concepts, no returning, no kept quotes, no grounding (message 64, 72, 73): and its quotes only words and source.
const unreadAnswer = (...a: Parameters<typeof answer>): string => {
  const o = JSON.parse(answer(...a)) as Record<string, unknown>;
  const quotes = (o['quotes'] as Record<string, unknown>[]).map(({ text, from }) => ({ text, from }));
  return JSON.stringify(Object.fromEntries(Object.entries({ ...o, quotes }).filter(([k]) => !['concepts', 'returning', 'kept_quotes', 'grounding'].includes(k))));
};

test('a reflection: each quotation sited where it stands, checked', async () => {
  const { ask, asked } = scripted({ 'U-read': [answer([response, { text: 'a door in the field', from: 'dream' }])], 'U-check': [pass] });
  const r = await reflectLive(ask, read, ctx, 1);
  assert.deepEqual(r.reflection?.quotes, [
    { source: { list: 'writes', index: 0 }, start: 0, end: 14 },
    { source: { list: 'dreams', index: 0 }, start: 0, end: 19 },
  ]);
  assert.equal(r.usage.length, 2);
  const sent = JSON.parse(asked[0]?.words ?? '{}');
  assert.deepEqual(sent.readings, [{ label: 'L2', text: 'the door stands open' }]);
  assert.equal(JSON.stringify(sent).includes('a decline here'), false);
  assert.equal(JSON.parse(asked[1]?.words ?? '{}').rules, '[rules U-read]');
});

test("a reading quoted by its tradition's label", async () => {
  const q = { text: 'stands open', from: 'reading', label: 'L2' };
  const { ask } = scripted({ 'U-read': [answer([response, q], 'You wrote "I keep walking." Under L2: "stands open".')], 'U-check': [pass] });
  assert.deepEqual((await reflectLive(ask, read, ctx, 1)).reflection?.quotes[1], { source: { list: 'readings', index: 0 }, start: 9, end: 20 });
});

test('every answer carries all its keys, as the schema makes it', async () => {
  const quote = (text: string, from: string) => ({ text, from, label: null, sentence_id: null });
  const { ask } = scripted({ 'U-read': [answer([quote('I keep walking', 'response'), quote('a door in the field', 'dream')])], 'U-check': [pass] });
  const r = await reflectLive(ask, read, ctx, 1);
  assert.equal(r.reflection?.quotes.length, 2);
  // An answer missing a key, or holding the retired nothing_connected, is refused, never half taken.
  const whole = JSON.parse(answer([response], 'You wrote "I keep walking."'));
  const bad = [
    { ...whole, nothing_connected: false },
    Object.fromEntries(Object.entries(whole).filter(([k]) => k !== 'returning')),
    Object.fromEntries(Object.entries(whole).filter(([k]) => k !== 'kept_quotes')),
    Object.fromEntries(Object.entries(whole).filter(([k]) => k !== 'grounding')),
    { ...whole, grounding: 'false' },
    { ...whole, grounding: null },
    Object.fromEntries(Object.entries(whole).filter(([k]) => k !== 'thanked')),
    { ...whole, reflection: null },
    { ...whole, quotes: [{ text: 'I keep walking', from: 'response' }] },
  ].map((o) => JSON.stringify(o));
  for (const u of bad) {
    const { ask: again } = scripted({ 'U-read': [u, u], 'U-check': [pass, pass] });
    const r = await reflectLive(again, read, ctx, 1);
    assert.deepEqual([r.reflection, r.leftOut], [null, true], u);
  }
});

test('every write is answered: no quotation is needed', async () => {
  const none = scripted({ 'U-read': [answer([], 'The door stands open, as the dream has it.')], 'U-check': [pass] });
  assert.deepEqual((await reflectLive(none.ask, read, ctx, 1)).reflection?.quotes, []);
  const dream = scripted({ 'U-read': [answer([{ text: 'a door in the field', from: 'dream' }], 'The door stays "a door in the field".')], 'U-check': [pass] });
  assert.equal((await reflectLive(dream.ask, read, ctx, 1)).reflection?.quotes.length, 1);
});

test('a read night with no reading: the close still reflects', async () => {
  const bare: ReflectionRequest = { ...read, readings: [] };
  const { ask, asked } = scripted({ 'U-read': [answer([response, { text: 'a door in the field', from: 'dream' }])], 'U-check': [pass] });
  const r = await reflectLive(ask, bare, ctx, 1);
  assert.equal(r.reflection?.quotes.length, 2);
  assert.deepEqual(JSON.parse(asked[0]?.words ?? '{}').readings, []);
});

test('an unread night too: no nothing_connected, quotations may be none', async () => {
  const dropped = JSON.stringify({ ...JSON.parse(unreadAnswer([])), nothing_connected: false });
  const { ask } = scripted({ 'U-unread': [dropped, dropped] });
  assert.equal((await reflectLive(ask, unread, ctx, 1)).leftOut, true);
  const plain = scripted({ 'U-unread': [unreadAnswer([], 'The door stands open.')], 'U-unread-check': [pass] });
  assert.equal((await reflectLive(plain.ask, unread, ctx, 1)).reflection?.quotes.length, 0);
});

test('what U may not give is left out, whole', async () => {
  const cases: [ReflectionRequest, string, string[]][] = [
    [read, answer([response, { text: 'a cat', from: 'dream' }]), []],
    [read, answer([response, { text: 'a decline here', from: 'reading', label: 'L4' }], 'You wrote "I keep walking." "a decline here".'), []],
    [read, answer([response], 'You wrote "I keep walking"?'), []],
    [unread, unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], 'You wrote "I keep walking".'), [noWith('U23')]],
  ];
  for (const [request, u, check] of cases) {
    const { ask } = scripted({ [request.read ? 'U-read' : 'U-unread']: [u, u], [request.read ? 'U-check' : 'U-unread-check']: [...check, ...check] });
    assert.equal((await reflectLive(ask, request, ctx, 1)).reflection, null, u);
  }
});

// D196 (owner): a paragraph that fails a rule is composed again once; failing again, the reflection alone is left out
// and the rest of the close stands. The close never fails the night.
const askedOut = answer([response], 'You wrote "I keep walking." Is the door open?');
const good = answer([response, { text: 'a door in the field', from: 'dream' }]);
const refused = noWith('U2', 'U9');
const heard = async <T>(work: () => Promise<T>): Promise<{ done: T; lines: string[] }> => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  try {
    return { done: await work(), lines };
  } finally {
    restore();
  }
};

test('a refused paragraph is composed again once', async () => {
  const { ask, asked } = scripted({ 'U-read': [askedOut, good], 'U-check': [pass] });
  const { done, lines } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 2);
  assert.equal(done.leftOut, false);
  assert.deepEqual(asked.map((a) => a.id), ['U-read', 'U-read', 'U-check']);
  // The second try is the first's words and then, last, the code of the rule the build's own check refused.
  assert.equal(toldOf(asked[0]?.words ?? ''), null);
  assert.equal(asked[1]?.words.startsWith(asked[0]?.words ?? 'x'), true);
  assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['question_mark_in_the_paragraph']);
  assert.equal(done.usage.length, 3);
  assert.equal(lines.filter((l) => l.startsWith('reflectionLeftOut')).length, 0);
});

test('a check that says no composes again once too', async () => {
  const { ask, asked } = scripted({ 'U-read': [good, good], 'U-check': [refused, pass] });
  const { done } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 2);
  assert.deepEqual(asked.map((a) => a.id), ['U-read', 'U-check', 'U-read', 'U-check']);
  // The second try is told each rule the check named, by id and clause, never the check's reason.
  assert.deepEqual(toldOf(asked[2]?.words ?? ''), ['U2: u clause two', 'U9: u clause nine']);
  assert.equal(asked[2]?.words.includes('invented reason'), false);
});

// Head's message 63: an unread night is checked by U-unread-check, its rules those of U-unread, its ids that group's.
test('an unread night: U-unread, U-unread-check, its own rules and ids', async () => {
  const text = unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], 'You wrote "I keep walking".');
  const { ask, asked } = scripted({ 'U-unread': [text, text], 'U-unread-check': [noWith('U23'), pass] });
  const { done } = await heard(() => reflectLive(ask, unread, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 1);
  assert.deepEqual(asked.map((a) => a.id), ['U-unread', 'U-unread-check', 'U-unread', 'U-unread-check']);
  assert.equal(JSON.parse(asked[1]?.words ?? '{}').rules, '[rules U-unread]');
  assert.deepEqual(toldOf(asked[2]?.words ?? ''), ['U23: unread clause']);
});

test('no rule named: the same words again', async () => {
  const { ask, asked } = scripted({ 'U-read': [good, good], 'U-check': [JSON.stringify({ pass: false, broken: [] }), pass] });
  const { done } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 2);
  assert.equal(asked[2]?.words, asked[0]?.words);
});

// Head's message 63: no first-person word outside quotation marks (the table's floor for U); the dreamer's own words,
// quoted, may hold them. The request carries no inventory words, so no word is exempt here.
// The opus review of message 63: every quoted segment is one of the listed quotes; a question mark inside a quotation
// is the dreamer's; a Swedish closing mark may follow the full stop.
test('quoted words must be listed; a quoted question stands', async () => {
  const hidden = answer([response], 'You wrote "I keep walking". ' + 'The lamp stays \u201cwhere I left it\u201d.');
  const a = scripted({ 'U-read': [hidden, hidden] });
  const r = await reflectLive(a.ask, read, ctx, 1);
  assert.equal(r.leftOut, true);
  assert.deepEqual(toldOf(a.asked[1]?.words ?? ''), ['quoted_words_not_listed']);
  const asked = { ...read, writes: ['where did it go?'] };
  const asking = answer([{ text: 'where did it go?', from: 'response' }], 'You asked "where did it go?" and the door stays.');
  const fine = scripted({ 'U-read': [asking], 'U-check': [pass] });
  assert.equal((await reflectLive(fine.ask, asked, ctx, 1)).leftOut, false);
  const bare = answer([response], 'Is the door where it was? "I keep walking".');
  assert.equal((await reflectLive(scripted({ 'U-read': [bare, bare] }).ask, read, ctx, 1)).leftOut, true);
  const swedish = answer([response], 'You wrote \u00bbI keep walking\u00ab vid d\u00f6rren.\u00ab');
  const ends = scripted({ 'U-read': [swedish], 'U-check': [pass] });
  assert.equal((await reflectLive(ends.ask, read, ctx, 1)).leftOut, false);
});

test('the first-person floor: refused outside quotation marks, never inside', async () => {
  const said = answer([response], 'I read "I keep walking." as it stands.');
  const mine = answer([response], 'The door is MY door. "I keep walking."');
  const { ask, asked } = scripted({ 'U-read': [said, mine] });
  const r = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(r.done.leftOut, true);
  assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['first_person_outside_a_quotation']);
  const fine = scripted({ 'U-read': [answer([response], 'The door stays, and "I keep walking." with it.')], 'U-check': [pass] });
  assert.equal((await reflectLive(fine.ask, read, ctx, 1)).leftOut, false);
  const wee = scripted({ 'U-unread': [unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], 'We stay with "I keep walking".'), unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], 'We stay with "I keep walking".')] });
  assert.equal((await reflectLive(wee.ask, unread, ctx, 1)).leftOut, true);
});

test('refused twice: left out, counted, logged', async () => {
  const { ask, asked } = scripted({ 'U-read': [askedOut, askedOut] });
  const { done, lines } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection, null);
  assert.equal(done.leftOut, true);
  assert.equal(asked.length, 2);
  assert.equal(done.usage.length, 2);
  assert.equal(lines.filter((l) => l.startsWith('answerRefused')).length, 2);
  assert.equal(lines.at(-1), 'reflectionLeftOut 2');
  const checked = scripted({ 'U-read': [good, good], 'U-check': [refused, refused] });
  const again = await heard(() => reflectLive(checked.ask, read, ctx, 1));
  assert.equal(again.done.reflection, null);
  assert.equal(again.done.leftOut, true);
  assert.equal(again.done.usage.length, 4);
  assert.equal(again.lines.at(-1), 'reflectionLeftOut 2');
});

test('a model failing twice leaves it out', async () => {
  const down = scripted({ 'U-read': [new ModelFailure(529), new ModelFailure(529)] });
  const gone = await reflectLive(down.ask, read, ctx, 1);
  assert.deepEqual([gone.reflection, gone.leftOut], [null, true]);
  const broken = scripted({ 'U-read': [new Error('build')] });
  await assert.rejects(reflectLive(broken.ask, read, ctx, 1), /build/);
});

// Head's message 64 item 3: no 120-word ceiling, no limit of five quotations.
test('a long reflection with many quotations stands', async () => {
  const long = { ...read, dreams: ['a door in the field'], writes: ['one two three four five six seven eight'] };
  const quotes = ['one', 'two', 'three', 'four', 'five', 'six'].map((text) => ({ text, from: 'response' }));
  const text = 'You wrote "one" and "two" and "three" ' + 'and "four" and "five" and "six" ' + `${'then more words follow here '.repeat(30)}.`;
  const { ask } = scripted({ 'U-read': [answer(quotes, text)], 'U-check': [pass] });
  const r = await reflectLive(ask, long, ctx, 1);
  assert.equal(r.leftOut, false);
  assert.equal(r.reflection?.quotes.length, 6);
});

// Head's messages 63 and 64: the concepts of U-read, hidden, checked by rule.
const concept = (name: string, tradition = 'L2', dreamer_span = 'I keep walking') => ({ tradition, name, dreamer_span });
const SPOKEN = 'The door stands open. The shadow falls near it. ' + 'You wrote "I keep walking."';
const conceptual = async (text: string, concepts: unknown[], request: ReflectionRequest = read): Promise<{ told: string[] | null; left: boolean }> => {
  const bad = answer([response], text, concepts);
  const { ask, asked } = scripted({ 'U-read': [bad, bad], 'U-check': [pass] });
  const r = await reflectLive(ask, request, ctx, 1);
  return { told: toldOf(asked.filter((a) => a.id === 'U-read')[1]?.words ?? ''), left: r.leftOut === true };
};

test('a concept: listed whole, named, shown tradition, not after "your"', async () => {
  const fine = scripted({ 'U-read': [answer([response], SPOKEN, [concept('shadow')])], 'U-check': [pass] });
  const ok = await reflectLive(fine.ask, read, ctx, 1);
  assert.equal(ok.leftOut, false);
  assert.equal(JSON.stringify(ok.reflection).includes('shadow'), true, 'its words show');
  assert.equal(JSON.stringify(ok.reflection).includes('dreamer_span'), false, 'the list does not');
  const cases: [string, string, unknown[]][] = [
    ['concept_name_not_in_the_text', SPOKEN, [concept('anima')]],
    ['concept_after_your', 'The door stands open. It is by your Shadow. ' + 'You wrote "I keep walking."', [concept('shadow')]],
    ['concept_tradition_not_shown', SPOKEN, [concept('shadow', 'L9')]],
    ['concept_span_not_from_the_dreamer', SPOKEN, [concept('shadow', 'L2', 'a door in the field')]],
    ['the_answer_not_whole', SPOKEN, [{ tradition: 'L2', name: 'shadow' }]],
  ];
  for (const [code, text, concepts] of cases) assert.deepEqual((await conceptual(text, concepts)).told, [code], code);
  // A concept in the first sentence stands (the first-sentence rule retired, message 73), and so does a label there.
  const first = scripted({ 'U-read': [answer([response], 'The SHADOW falls. It is near. ' + 'You wrote "I keep walking."', [concept('shadow')])], 'U-check': [pass] });
  assert.equal((await reflectLive(first.ask, read, ctx, 1)).leftOut, false);
  const label = scripted({ 'U-read': [answer([response], 'That is where L2 stood too. The shadow is near. ' + 'You wrote "I keep walking."', [concept('shadow')])], 'U-check': [pass] });
  assert.equal((await reflectLive(label.ask, read, ctx, 1)).leftOut, false);
  // A concept quoted after "your" stands, inside the dreamer's own quotation marks.
  const quoted = { ...read, writes: ['your shadow is near'] };
  const yours = scripted({
    'U-read': [answer([{ text: 'your shadow is near', from: 'response' }], 'The door stands open. The shadow is near. ' + 'You wrote "your shadow is near."', [concept('shadow', 'L2', 'your shadow is near')])],
    'U-check': [pass],
  });
  assert.equal((await reflectLive(yours.ask, quoted, ctx, 1)).leftOut, false);
});

test("a concept's span is from what was written after the readings", async () => {
  // The writes of a request are the dreamer's response: all of it came after the readings, `from` only marks this
  // hand-over's first write. A span in an earlier write stands; one found nowhere does not; whitespace runs alike.
  const later = { ...read, writes: ['early words\nhere', 'I keep walking'], from: 1, given: 1 as const };
  const span = (text: string) => answer([response], SPOKEN, [concept('shadow', 'L2', text)]);
  const early = scripted({ 'U-read': [span('early words here')], 'U-check': [pass] });
  assert.equal((await reflectLive(early.ask, later, ctx, 1)).leftOut, false);
  const nowhere = scripted({ 'U-read': [span('words nobody wrote'), span('words nobody wrote')] });
  assert.equal((await reflectLive(nowhere.ask, later, ctx, 1)).leftOut, true);
  assert.deepEqual(toldOf(nowhere.asked[1]?.words ?? ''), ['concept_span_not_from_the_dreamer']);
});

test("U-read's request and U-check's: sections 3 and 4, layouts", async () => {
  const text = SPOKEN;
  const { ask, asked } = scripted({ 'U-read': [answer([response], text, [concept('shadow')])], 'U-check': [pass] });
  await reflectLive(ask, read, ctx, 1);
  const sent = JSON.parse(asked[0]?.words ?? '{}');
  assert.deepEqual(Object.keys(sent), ['account', 'readings', 'traditions', 'marked', 'conversation', 'returning', 'grounding_due', 'writes', 'quoted']);
  assert.deepEqual(sent.traditions.map((t: { label: string }) => t.label), ['L2']);
  // Every tradition shown tonight, not only those a concept names: three readings.
  const wide: ReflectionRequest = { ...read, readings: [read.readings[0] as SentReading, { lens: 7, text: 'the boat waits', kind: 'reading' }, { lens: 5, text: 'what stays', kind: 'reading' }] };
  const two = scripted({ 'U-read': [answer([response], SPOKEN, [concept('shadow')])], 'U-check': [pass] });
  await reflectLive(two.ask, wide, ctx, 1);
  assert.deepEqual(JSON.parse(two.asked[0]?.words ?? '{}').traditions.map((t: { label: string }) => t.label), ['L2', 'L5', 'L7']);
  assert.equal(two.asked[1]?.more?.blocks?.length, 1, 'only the tradition a concept names');
  assert.equal(sent.traditions[0].sections.includes('## 3.'), true);
  assert.equal(sent.traditions[0].sections.includes('## 4.'), true);
  assert.equal(sent.traditions[0].sections.includes('## 5.'), false);
  const check = asked[1];
  const checked = JSON.parse(check?.words ?? '{}');
  assert.deepEqual(Object.keys(checked), ['response', 'quotations', 'concepts', 'returning', 'conversation', 'written', 'night', 'grounding_due', 'rules']);
  assert.deepEqual(checked.concepts, [concept('shadow')]);
  assert.deepEqual(checked.quotations, [{ text: 'I keep walking', source: 'response' }]);
  assert.equal(check?.more?.blocks?.length, 1);
  assert.equal(check?.more?.blocks?.[0]?.startsWith('L2\n\n## 3.'), true);
  assert.equal(check?.more?.blocks?.[0]?.includes('## 5.'), false);
  // No concept named: no tradition block at all.
  const none = scripted({ 'U-read': [answer([response], 'The door stands. You wrote "I keep walking."')], 'U-check': [pass] });
  await reflectLive(none.ask, read, ctx, 1);
  assert.deepEqual(none.asked[1]?.more ?? {}, {});
});

test("U-unread: no tradition, no concept; its floor and layouts", async () => {
  const q = [{ text: 'I keep walking', from: 'written_before_read' }];
  const cases: [string, string][] = [
    ['You wrote "I keep walking." That is a concept.', 'concept'],
    ['You wrote "I keep walking." Several Concepts stand here.', 'concepts'],
    ['A tradition of walking. "I keep walking."', 'tradition'],
    ['Under L3 the door stands. "I keep walking."', 'label'],
  ];
  for (const [text, what] of cases) {
    const bad = unreadAnswer(q, text);
    const { ask, asked } = scripted({ 'U-unread': [bad, bad] });
    const r = await reflectLive(ask, unread, ctx, 1);
    assert.equal(r.leftOut, true, what);
    assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['tradition_or_concept_word_outside_a_quotation'], what);
  }
  // Inside quotation marks, or in tonight's account, the word is exempt.
  const inside = { ...unread, writes: ['a concept of mine'] };
  const fine = scripted({ 'U-unread': [unreadAnswer([{ text: 'a concept of mine', from: 'written_before_read' }], 'You wrote "a concept of mine."')], 'U-unread-check': [pass] });
  assert.equal((await reflectLive(fine.ask, inside, ctx, 1)).leftOut, false);
  const told = { ...unread, dreams: ['a tradition of doors in the field'] };
  const own = scripted({ 'U-unread': [unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], 'The tradition of doors stays. "I keep walking."')], 'U-unread-check': [pass] });
  assert.equal((await reflectLive(own.ask, told, ctx, 1)).leftOut, false);
  // An unread answer carrying concepts is not the answer (the field is gone).
  const stray = scripted({ 'U-unread': [answer(q, 'You wrote "I keep walking."'), answer(q, 'You wrote "I keep walking."')] });
  assert.equal((await reflectLive(stray.ask, unread, ctx, 1)).leftOut, true);
  // The layout: the request, then the check's.
  const ok = scripted({ 'U-unread': [unreadAnswer(q, 'You wrote "I keep walking."')], 'U-unread-check': [pass] });
  await reflectLive(ok.ask, unread, ctx, 1);
  assert.deepEqual(Object.keys(JSON.parse(ok.asked[0]?.words ?? '{}')), ['account', 'writes', 'quoted']);
  assert.deepEqual(Object.keys(JSON.parse(ok.asked[1]?.words ?? '{}')), ['response', 'quotations', 'written', 'dream', 'rules']);
  assert.equal(ok.asked[1]?.more?.blocks, undefined);
  assert.deepEqual(JSON.parse(ok.asked[1]?.words ?? '{}').written, [{ text: 'I keep walking', start: true }]);
});

// D201 (question 31): the request's inventory words make the first-person floor's exemption work.
test('an inventory word is exempt from the first-person floor', async () => {
  const mine = answer([response], 'The mine stands open. "I keep walking."', []);
  const bare = scripted({ 'U-read': [mine, mine] });
  assert.equal((await reflectLive(bare.ask, read, { ...ctx, firstPerson: { ...ctx.firstPerson, read: { exact: ['I'], anyCase: ['mine'] } } }, 1)).leftOut, true);
  const withInventory = scripted({ 'U-read': [mine], 'U-check': [pass] });
  const floor = { ...ctx, firstPerson: { ...ctx.firstPerson, read: { exact: ['I'], anyCase: ['mine'] } } };
  assert.equal((await reflectLive(withInventory.ask, { ...read, inventory: ['a mine'] }, floor, 1)).leftOut, false);
});

// The review of message 64: a tradition is the same label whatever its dash, apostrophe, case or composition; a lens
// index no label stands for is no tradition shown.
test('a concept tradition by its label, however the model spells it', async () => {
  const odd = [{ label: 'Sufi \u2013 Ibn \u02bfArab\u012b', file: 'x.md', night: false, waking: null }];
  const wide = { ...ctx, lenses: [...lenses.slice(0, 2), ...odd, ...lenses.slice(3)] };
  const sufi = { ...read, readings: [{ lens: 2, text: 'the door stands open', kind: 'reading' as const }] };
  const fine = scripted({ 'U-read': [answer([response], SPOKEN, [concept('shadow', 'sufi - Ibn  \u02bfArab\u012b')])], 'U-check': [pass] });
  assert.equal((await reflectLive(fine.ask, sufi, wide, 1)).leftOut, false);
  // The check is given the label as the table files it, so its block is found.
  assert.equal(fine.asked[1]?.more?.blocks?.[0]?.startsWith('Sufi \u2013 Ibn \u02bfArab\u012b\n\n## 3.'), true);
  assert.equal(JSON.parse(fine.asked[1]?.words ?? '{}').concepts[0].tradition, 'Sufi \u2013 Ibn \u02bfArab\u012b');
});

test('a lens index no label stands for is no tradition shown', async () => {
  const far = { ...read, readings: [...read.readings, { lens: 99, text: 'a far reading', kind: 'reading' as const }] };
  const fine = scripted({ 'U-read': [answer([response], SPOKEN, [concept('shadow')])], 'U-check': [pass] });
  assert.equal((await reflectLive(fine.ask, far, ctx, 1)).leftOut, false);
  assert.deepEqual(JSON.parse(fine.asked[0]?.words ?? '{}').traditions.map((t: { label: string }) => t.label), ['L2']);
});

// Head's message 66: the write that answers the reflective questions is given them, in the tail only then.
test('the questions a write answers go to U-read, and only then', async () => {
  const qs = ['Was it a way in, or out?', 'What was the bell to you?', 'Which room was it?'];
  const both = [response, { text: 'a door in the field', from: 'dream' }];
  const one = scripted({ 'U-read': [answer(both)], 'U-check': [pass] });
  await reflectLive(one.ask, { ...read, questions: qs } as ReflectionRequest, ctx, 1);
  const sent = JSON.parse(one.asked[0]?.words ?? '{}');
  assert.deepEqual(sent.reflective_questions, qs);
  assert.equal(JSON.stringify(JSON.parse(one.asked[1]?.words ?? '{}')).includes(qs[0] as string), false, 'U-check is given the response and the night, not the questions');
  const two = scripted({ 'U-read': [answer(both)], 'U-check': [pass] });
  await reflectLive(two.ask, read, ctx, 1);
  assert.equal('reflective_questions' in JSON.parse(two.asked[0]?.words ?? '{}'), false);
});

// ---- Head's message 72: what returns, no ISO date, kept words, the conversation

const KEPT = [{ text: 'My aunt died in September.', date: '3 December' }];
// The build's own kept floors are the table's remembering list, and no "before" window (steps.json, message 73).
const KEPT_U = { instruction: '[U kept words]', floors: { never: ['last time', 'as you know'] } };
const spokenReturn = [{ word: 'a door', dates: ['4 March'] }];

test("what returns: only the phone's own word and date", async () => {
  const text = 'The door stands "a door in the field" and a ' + 'door came back on 4 March. You wrote "I keep walking."';
  const ok = scripted({ 'U-read': [answer([response, { text: 'a door in the field', from: 'dream' }], text, [], { returning: [{ word: 'a door', date: '4 March' }] })], 'U-check': [pass] });
  const withReturn: ReflectionRequest = { ...read, returning: spokenReturn };
  assert.notEqual((await reflectLive(ok.ask, withReturn, ctx, 1)).reflection, null);
  const sent = JSON.parse(ok.asked[0]?.words ?? '{}');
  assert.deepEqual(sent.returning, spokenReturn);
  assert.deepEqual(JSON.parse(ok.asked[1]?.words ?? '{}').returning, spokenReturn, 'U-check has them as the phone gave them');
  // Listed and said nowhere in the text: stands (the text need not carry it, message 73).
  const silent = scripted({ 'U-read': [answer([response], 'The door stays open. You wrote "I keep walking."', [], { returning: [{ word: 'a door', date: '4 March' }] })], 'U-check': [pass] });
  assert.notEqual((await reflectLive(silent.ask, withReturn, ctx, 1)).reflection, null);
  const rows: [string, Record<string, unknown>, ReflectionRequest][] = [
    ['not the phones date', { returning: [{ word: 'a door', date: '5 March' }] }, withReturn],
    ['not the phones word', { returning: [{ word: 'a fox', date: '4 March' }] }, withReturn],
    ['listed with none sent', { returning: [{ word: 'a door', date: '4 March' }] }, read],
    ['not the shape', { returning: [{ word: 'a door' }] }, withReturn],
    ['not the shape, no strings', { returning: [{ word: 'a door', date: 4 }] }, withReturn],
  ];
  for (const [why, extra, request] of rows) {
    const u = answer([response], 'The door stays open. You wrote "I keep walking."', [], extra);
    const { ask, asked } = scripted({ 'U-read': [u, u] });
    const r = await reflectLive(ask, request, ctx, 1);
    assert.equal(r.leftOut, true, why);
    assert.deepEqual(toldOf(asked[1]?.words ?? ''), [why.startsWith('not the shape') ? 'the_answer_not_whole' : 'returning_not_the_phones'], why);
  }
});

test('kept words: instruction and sentences only with Life Context on', async () => {
  const on = { ...ctx, kept: KEPT_U };
  const text = 'On 3 December, "My aunt died in September." ' + 'sits beside the door. You wrote "I keep walking."';
  const u = answer([response], text, [], { kept_quotes: KEPT });
  const fine = scripted({ 'U-read': [u], 'U-check': [pass] });
  assert.notEqual((await reflectLive(fine.ask, { ...read, kept: KEPT }, on, 1)).reflection, null);
  const sent = JSON.parse(fine.asked[0]?.words ?? '{}');
  assert.equal(Object.keys(sent).at(-1), 'kept');
  assert.deepEqual(sent.kept, KEPT);
  assert.deepEqual(fine.asked[0]?.more?.system, ['[U kept words]']);
  assert.deepEqual(JSON.parse(fine.asked[1]?.words ?? '{}').kept, KEPT, 'U-check is given them with their dates');
  // Off: nothing sent, nothing quoted may be listed, no instruction, no block.
  const off = scripted({ 'U-read': [answer([response], 'You wrote "I keep walking."')], 'U-check': [pass] });
  await reflectLive(off.ask, read, on, 1);
  for (const a of off.asked) {
    assert.equal(a.more?.system, undefined);
    assert.equal(a.words.includes('"kept"'), false);
  }
  // Kept sentences with no instruction file to go with them are not sent either.
  const bare = scripted({ 'U-read': [answer([response], 'You wrote "I keep walking."')], 'U-check': [pass] });
  await reflectLive(bare.ask, { ...read, kept: KEPT }, ctx, 1);
  for (const a of bare.asked) assert.equal(a.words.includes('"kept"'), false);
  // Never a kept sentence on an unread night, whatever came.
  const un = scripted({ 'U-unread': [unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], 'You wrote "I keep walking."')], 'U-unread-check': [pass] });
  await reflectLive(un.ask, unread, on, 1);
  assert.equal(JSON.stringify(un.asked).includes('My aunt'), false);
});

test("kept words refused: each way, with its code", async () => {
  const on = { ...ctx, kept: KEPT_U };
  const quoted = 'On 3 December, "My aunt died ' + 'in September." sits beside the door.';
  const rows: [string, string, string, Record<string, unknown>, boolean][] = [
    ['kept_quotes_not_the_kept_sentences', 'listed with none sent', 'The aunt stays beside the door.', { kept_quotes: KEPT }, false],
    ['kept_quotes_not_the_kept_sentences', 'not a kept sentence', quoted, { kept_quotes: [{ text: 'My aunt died.', date: '3 December' }] }, true],
    ['kept_sentence_quoted_unlisted', 'quoted, not listed', quoted, {}, true],
    ['kept_quote_not_quoted', 'listed, not quoted', 'The aunt stays beside the door.', { kept_quotes: KEPT }, true],
    ['remembering_outside_a_quotation', 'remembering', `Last time the door stood open. ${quoted}`, { kept_quotes: KEPT }, true],
  ];
  for (const [code, why, body, extra, sent] of rows) {
    const u = answer([response], `${body} You wrote "I keep walking."`, [], extra);
    const { ask, asked } = scripted({ 'U-read': [u, u] });
    const r = await reflectLive(ask, sent ? { ...read, kept: KEPT } : read, on, 1);
    assert.equal(r.leftOut, true, why);
    assert.deepEqual(toldOf(asked[1]?.words ?? ''), [code], why);
  }
  // The date need not stand beside a kept quotation, and nothing is held before it: "you wrote" stands.
  const dateless = answer([response], 'The door stays open: ' + '"My aunt died in September." beside it. ' + 'You wrote "I keep walking."', [], { kept_quotes: KEPT });
  const bare = scripted({ 'U-read': [dateless], 'U-check': [pass] });
  assert.notEqual((await reflectLive(bare.ask, { ...read, kept: KEPT }, on, 1)).reflection, null);
  const wrote = answer([response], 'You wrote on 3 December, ' + '"My aunt died in September." ' + 'beside the door. You wrote "I keep walking."', [], { kept_quotes: KEPT });
  const stands = scripted({ 'U-read': [wrote], 'U-check': [pass] });
  assert.notEqual((await reflectLive(stands.ask, { ...read, kept: KEPT }, on, 1)).reflection, null);
  // The same words are plain where no kept word was sent: the check is for kept words.
  const plain = answer([response], 'Last time the door stood open. You wrote "I keep walking."');
  const { ask } = scripted({ 'U-read': [plain], 'U-check': [pass] });
  assert.notEqual((await reflectLive(ask, read, on, 1)).reflection, null);
});

test('a part of a kept sentence, listed, stands', async () => {
  const on = { ...ctx, kept: KEPT_U };
  const part = [{ text: 'My aunt died', date: '3 December' }];
  const body = 'On 3 December, "My aunt died" ' + 'sits beside the door. You wrote "I keep walking."';
  const listed = scripted({ 'U-read': [answer([response], body, [], { kept_quotes: part })], 'U-check': [pass] });
  assert.notEqual((await reflectLive(listed.ask, { ...read, kept: KEPT }, on, 1)).reflection, null);
  // Not listed as kept, a part of a kept sentence is still words quoted without being listed.
  const bare = answer([response], body, [], {});
  const refused = scripted({ 'U-read': [bare, bare] });
  assert.equal((await reflectLive(refused.ask, { ...read, kept: KEPT }, on, 1)).leftOut, true);
  assert.deepEqual(toldOf(refused.asked[1]?.words ?? ''), ['quoted_words_not_listed']);
});

test('a kept quote of punctuation alone lists nothing', async () => {
  const on = { ...ctx, kept: KEPT_U };
  const dot = [{ text: '.', date: '3 December' }];
  const body = 'On 3 December, "." ' + 'sits beside the door. You wrote "I keep walking."';
  const u = answer([response], body, [], { kept_quotes: dot });
  const { ask, asked } = scripted({ 'U-read': [u, u] });
  assert.equal((await reflectLive(ask, { ...read, kept: KEPT }, on, 1)).leftOut, true);
  assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['quoted_words_not_listed']);
});

test('the conversation is given and the write to answer marked', async () => {
  const later: ReflectionRequest = { ...read, writes: ['I keep walking', 'It was dark'], responses: ['The door stands open.'], from: 1 };
  const u = answer([{ text: 'It was dark', from: 'response' }], 'The dark stays. "It was dark".');
  const { ask, asked } = scripted({ 'U-read': [u], 'U-check': [pass] });
  assert.notEqual((await reflectLive(ask, later, ctx, 1)).reflection, null);
  const sent = JSON.parse(asked[0]?.words ?? '{}');
  assert.deepEqual(sent.conversation, ['The door stands open.']);
  assert.deepEqual(sent.writes, [{ text: 'I keep walking', start: false }, { text: 'It was dark', start: true }]);
});

// ---- Head's message 73: the plain possibility's flag, the floors built from the table, the codes

test('grounding: required on a read night, boolean, returned with the reflection', async () => {
  for (const flag of [true, false]) {
    const { ask } = scripted({ 'U-read': [answer([response], 'The door stays open. You wrote "I keep walking."', [], { grounding: flag })], 'U-check': [pass] });
    const r = await reflectLive(ask, read, ctx, 1);
    assert.equal(r.grounding, flag, String(flag));
  }
  // An unread night has none: nothing comes back, and an answer carrying the flag is not the answer.
  const un = scripted({ 'U-unread': [unreadAnswer([], 'The door stands open.')], 'U-unread-check': [pass] });
  assert.equal('grounding' in (await reflectLive(un.ask, unread, ctx, 1)), false);
  const stray = JSON.stringify({ ...JSON.parse(unreadAnswer([], 'The door stands open.')), grounding: false });
  const again = scripted({ 'U-unread': [stray, stray] });
  assert.equal((await reflectLive(again.ask, unread, ctx, 1)).leftOut, true);
  // A reflection left out gives no flag.
  const left = scripted({ 'U-read': [askedOut, askedOut] });
  assert.equal((await reflectLive(left.ask, read, ctx, 1)).grounding, undefined);
});

test('grounding_due goes to U-read and U-check as given', async () => {
  for (const due of [true, false, undefined]) {
    const { ask, asked } = scripted({ 'U-read': [good], 'U-check': [pass] });
    await reflectLive(ask, { ...read, ...(due === undefined ? {} : { groundingDue: due }) } as ReflectionRequest, ctx, 1);
    assert.equal(JSON.parse(asked[0]?.words ?? '{}').grounding_due, due === true, `U-read ${due}`);
    assert.equal(JSON.parse(asked[1]?.words ?? '{}').grounding_due, due === true, `U-check ${due}`);
  }
  // An unread night has no such key in either request.
  const un = scripted({ 'U-unread': [unreadAnswer([], 'The door stands open.')], 'U-unread-check': [pass] });
  await reflectLive(un.ask, unread, ctx, 1);
  for (const a of un.asked) assert.equal(a.words.includes('grounding_due'), false);
});

test('floor QUESTION: a question mark outside quotation marks, either night', async () => {
  const cases: [ReflectionRequest, string][] = [
    [read, answer([response], 'The door stays open. Is it ' + 'a way in? "I keep walking."')],
    [read, answer([response], 'The door stays open, or not? "I keep walking."')],
    [unread, unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], 'Is the door open? "I keep walking."')],
  ];
  for (const [request, u] of cases) {
    const { ask, asked } = scripted({ [request.read ? 'U-read' : 'U-unread']: [u, u] });
    assert.equal((await reflectLive(ask, request, ctx, 1)).leftOut, true, u);
    assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['question_mark_in_the_paragraph'], u);
  }
  // The dreamer's own question, in their quoted words, stands.
  const own = { ...read, writes: ['where did it go?'] };
  const fine = scripted({ 'U-read': [answer([{ text: 'where did it go?', from: 'response' }], 'You asked "where did it go?" and the door stays.')], 'U-check': [pass] });
  assert.equal((await reflectLive(fine.ask, own, ctx, 1)).leftOut, false);
});

test('floor TECH3: a list word outside quotation marks, either night', async () => {
  const cases: [ReflectionRequest, (t: string) => string, string][] = [
    [read, (t) => answer([response], t), 'The door means a way in. "I keep walking."'],
    [read, (t) => answer([response], t), 'A symbol of home stands here. "I keep walking."'],
    [read, (t) => answer([response], t), 'This session leaves the door open. "I keep walking."'],
    [unread, (t) => unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], t), 'The door means a way in. "I keep walking."'],
  ];
  for (const [request, make, text] of cases) {
    const u = make(text);
    const { ask, asked } = scripted({ [request.read ? 'U-read' : 'U-unread']: [u, u] });
    assert.equal((await reflectLive(ask, request, ctx, 1)).leftOut, true, text);
    assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['word_outside_a_quotation'], text);
  }
  // Inside the dreamer's quoted words the list word is theirs.
  const own = { ...read, writes: ['it means home'] };
  const fine = scripted({ 'U-read': [answer([{ text: 'it means home', from: 'response' }], 'You wrote "it means home" and the door stays.')], 'U-check': [pass] });
  assert.equal((await reflectLive(fine.ask, own, ctx, 1)).leftOut, false);
});

test('floor FIRST_PERSON: its code, on either night', async () => {
  const said = answer([response], 'I read the door. "I keep walking."');
  const a = scripted({ 'U-read': [said, said] });
  await reflectLive(a.ask, read, ctx, 1);
  assert.deepEqual(toldOf(a.asked[1]?.words ?? ''), ['first_person_outside_a_quotation']);
  const u = unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], 'We read the door. "I keep walking."');
  const b = scripted({ 'U-unread': [u, u] });
  await reflectLive(b.ask, unread, ctx, 1);
  assert.deepEqual(toldOf(b.asked[1]?.words ?? ''), ['first_person_outside_a_quotation']);
});

test('quotations: from the response, the dream or a reading only', async () => {
  const text = 'You wrote "I keep walking." The door stays.';
  const fromOther = answer([{ text: 'I keep walking', from: 'written_before_read' }], text);
  const arc = answer([{ text: 'stands open', from: 'arc', label: 'L2' }], 'The door stays "stands open".');
  for (const u of [fromOther, arc]) {
    const { ask, asked } = scripted({ 'U-read': [u, u] });
    assert.equal((await reflectLive(ask, read, ctx, 1)).leftOut, true, u);
    assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['quotation_not_found_in_its_source'], u);
  }
});

test('floor UNREAD: no tradition word, its code, and an own-account exemption', async () => {
  const bad = unreadAnswer([{ text: 'I keep walking', from: 'written_before_read' }], 'A tradition of walking. "I keep walking."');
  const { ask, asked } = scripted({ 'U-unread': [bad, bad] });
  assert.equal((await reflectLive(ask, unread, ctx, 1)).leftOut, true);
  assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['tradition_or_concept_word_outside_a_quotation']);
  // The same words on a read night are plain: the floor is the unread night's.
  const fine = scripted({ 'U-read': [answer([response], 'A tradition of walking. "I keep walking."')], 'U-check': [pass] });
  assert.equal((await reflectLive(fine.ask, read, ctx, 1)).leftOut, false);
});

test('a refusal tells its place: flags, shape, a quotation', async () => {
  const whole = JSON.parse(answer([response], 'The door stays open. You wrote "I keep walking."'));
  const without = (key: string) => Object.fromEntries(Object.entries(whole).filter(([k]) => k !== key));
  const cases: [string, Record<string, unknown>][] = [
    ['flags_not_given', without('thanked')],
    ['the_answer_not_whole', without('grounding')],
    ['paragraph_or_quotations_wrong', { ...whole, reflection: null }],
    ['paragraph_or_quotations_wrong', { ...whole, quotes: [{ text: 'I keep walking', from: 'response' }] }],
    ['quotation_not_in_the_paragraph', { ...whole, reflection: 'The door stays open.' }],
  ];
  for (const [code, body] of cases) {
    const u = JSON.stringify(body);
    const { ask, asked } = scripted({ 'U-read': [u, u] });
    assert.equal((await reflectLive(ask, read, ctx, 1)).leftOut, true, code);
    assert.deepEqual(toldOf(asked[1]?.words ?? ''), [code], code);
  }
});

test('every refusal has its own place, append-only', () => {
  assert.equal(new Set(U_FAILURES).size, U_FAILURES.length);
  assert.deepEqual([...U_FAILURES], [
    'not_the_output',
    'flags_not_given',
    'the_answer_not_whole',
    'paragraph_or_quotations_wrong',
    'quotation_not_found_in_its_source',
    'quotation_not_in_the_paragraph',
    'question_mark_in_the_paragraph',
    'first_person_outside_a_quotation',
    'quoted_words_not_listed',
    'word_outside_a_quotation',
    'concept_name_not_in_the_text',
    'concept_after_your',
    'concept_tradition_not_shown',
    'concept_span_not_from_the_dreamer',
    'tradition_or_concept_word_outside_a_quotation',
    'returning_not_the_phones',
    'kept_quotes_not_the_kept_sentences',
    'kept_quote_not_quoted',
    'kept_sentence_quoted_unlisted',
    'remembering_outside_a_quotation',
  ]);
});
