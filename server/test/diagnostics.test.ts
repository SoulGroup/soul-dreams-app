// What a night's readings were chosen from, as numbers only (D188): the readings' plan. Placeholder words (R2, R3).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ModelFailure, STEPS } from '../src/models.ts';
import { objectIn, passOf, run } from '../src/orchestrate.ts';
import { readingObserver, readLive } from '../src/reading-live.ts';
import { reflectLive, U_FAILURES } from '../src/reflection-live.ts';
import type { ReflectionRequest } from '../src/reflection.ts';
import { setSink } from '../src/safe-log.ts';
import { scripted } from './orchestrate.test.ts';
import { block, ctx, inserts, night as asNight, no, pass, rank, RECOMPOSE, request, RULES, state, type Row } from './readings-fake.ts';


function logged(): { lines: string[]; restore: () => void } {
  const lines: string[] = [];
  return { lines, restore: setSink((l) => lines.push(l)) };
}

const rows1: Row[] = [{ label: 'L1', fit: 'strong' }];

test('the readings plan is logged as numbers only', async () => {
  const { ask } = asNight({ K: [rank([{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }])] });
  const log = logged();
  await readLive(ask, request(), ctx());
  log.restore();
  // Two images in the inventory; the third of the three offered is a none, the one weaker fit.
  assert.ok(log.lines.includes('readingPlan 2 1'), log.lines.join('|'));
});

test('no inventory: no K, no place composed, the plan still logged', async () => {
  const bare = state({ chosen: null, images: [] });
  const { ask, asked } = asNight({});
  const log = logged();
  await readLive(ask, request([], bare), ctx());
  log.restore();
  assert.ok(log.lines.includes('readingPlan 0 3'), log.lines.join('|'));
  assert.equal(asked.length, 0);
});

// An answer the build refused, or a check that said no, is a number too (D190):
// the step's place, then 0 not an object, 1 its shape or rules refused, 2 a
// verdict unreadable, 3 a check that did not pass; kind 0 adds the text's length
// and the codes of its first and last character.
const place = (id: string): number => STEPS.indexOf(id as (typeof STEPS)[number]);
const rule = {
  id: 'N',
  words: 'w',
  tries: 2 as const,
  parse: (a: Record<string, unknown>) => (typeof a['x'] === 'string' ? a['x'] : null),
  check: { id: 'N-check', words: (v: string) => v, passes: passOf },
};

test('a try refused is logged: not an object, then its shape', async () => {
  const { ask } = scripted({ N: ['not json at all', '{"y":1}'] });
  const log = logged();
  const ran = await run(ask, rule);
  log.restore();
  assert.equal(ran.value, null);
  assert.deepEqual(log.lines, [`answerRefused ${place('N')} 0 15 110 108`, `answerRefused ${place('N')} 1`]);
});

test('a check that says no, or is unreadable, is logged', async () => {
  const no = JSON.stringify({ pass: false, broken: ['r'] });
  const { ask } = scripted({ N: ['{"x":"a"}', '{"x":"a"}'], 'N-check': [no, '{"pass":"maybe"}'] });
  const log = logged();
  await run(ask, rule);
  log.restore();
  assert.deepEqual(log.lines, [`answerRefused ${place('N-check')} 3`, `answerRefused ${place('N-check')} 2`]);
});

test('a model failure in a run adds no line', async () => {
  const { ask } = scripted({ N: [new ModelFailure(-3), '{"x":"a"}'], 'N-check': [JSON.stringify({ pass: true, broken: [] })] });
  const log = logged();
  const ran = await run(ask, rule);
  log.restore();
  assert.equal(ran.value, 'a');
  assert.deepEqual(log.lines, []);
});

test('a check answering no object is refused', async () => {
  const { ask } = scripted({ N: ['{"x":"a"}', '{"x":"a"}'], 'N-check': ['no', 'no'] });
  const log = logged();
  await run(ask, rule);
  log.restore();
  assert.deepEqual(log.lines, [`answerRefused ${place('N-check')} 0 2 110 111`, `answerRefused ${place('N-check')} 0 2 110 111`]);
  assert.equal(objectIn('no'), null);
});

// What K ranked and what stood, and how each place's N went, as numbers (D191, head's message 54).
// Each readingTried line of one tradition: its attempt and outcome (the place of the tradition and its place in the order left out).
const tried = (lines: string[], place = 1) =>
  lines.filter((l) => l.startsWith(`readingTried ${place} `)).map((l) => l.split(' ').slice(2, 4).join(' '));

test('K ranked: degrees, entries turned to none, whether K-check ran', async () => {
  const log = logged();
  const a = asNight({ K: [rank([{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }, { label: 'L3', fit: 'little' }])] });
  await readLive(a.ask, request(), ctx());
  const lost = asNight({ K: [rank([{ label: 'L1', fit: 'strong', evidence: ['words the account lacks'] }])] });
  await readLive(lost.ask, request(), ctx());
  const failed = asNight({ K: [rank(rows1)], 'K-check': [JSON.stringify({ fail: [{ label: 'L1', why: 'x' }] })] });
  await readLive(failed.ask, request(), ctx());
  log.restore();
  assert.deepEqual(log.lines.filter((l) => l.startsWith('rankingRead')), ['rankingRead 1 1 1 9 0 0 1', 'rankingRead 0 0 0 12 1 0 0', 'rankingRead 0 0 0 12 0 1 1']);
});

test('a place tried: each attempt and how it ended', async () => {
  const log = logged();
  const { ask } = asNight({ K: [rank(rows1)], 'N-check': { L1: [no, pass] } });
  await readLive(ask, request(), ctx());
  log.restore();
  assert.deepEqual(tried(log.lines), ['0 2', '1 0']);
  // Its place in the order, too: the strong one is first.
  assert.ok(log.lines.includes('readingTried 1 1 0 0'), log.lines.join('|'));
});

test('a block the build refuses: the check it failed, by place', async () => {
  const log = logged();
  const wrong = JSON.stringify({ kind: 'reading' });
  const { ask } = asNight({ K: [rank(rows1)], N: { L1: [wrong, block('L1')] } });
  await readLive(ask, request(), ctx());
  log.restore();
  assert.deepEqual(tried(log.lines), ['0 1', '1 0']);
});

test('N not an object, a verdict unreadable: their own codes', async () => {
  const log = logged();
  const { ask } = asNight({ K: [rank(rows1)], N: { L1: ['not json', block('L1')] }, 'N-check': { L1: ['no'] } });
  await readLive(ask, request(), ctx());
  log.restore();
  assert.deepEqual(tried(log.lines), ['0 1', '1 2']);
});

test('the places at the end: shown, composed, replacements, ceiling, calls', async () => {
  const ok = logged();
  const a = asNight({ K: [rank(rows1)] });
  await readLive(a.ask, request(), ctx());
  ok.restore();
  assert.ok(ok.lines.includes('readingEnd 3 3 0 0 3'), ok.lines.join('|'));
  const bad = logged();
  const refused = JSON.stringify({ kind: 'reading' });
  const everyone = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`L${i}`, [refused, refused]]));
  const b = asNight({ K: [rank(rows1)], N: everyone });
  const read = await readLive(b.ask, request(), ctx());
  bad.restore();
  assert.deepEqual(read.readings, []);
  assert.ok(bad.lines.includes('readingEnd 0 6 3 1 12'), bad.lines.join('|'));
});

// The reflection's refusals and N-check's broken rules, as numbers (D192).
const handOver: ReflectionRequest = {
  lang: 'en',
  read: true,
  dreams: ['a door in the field'],
  readings: [{ lens: 2, text: 'the door stands open', kind: 'reading' }],
  marks: [],
  responses: [],
  writes: ['I keep walking'],
  from: 0,
  quoted: [],
  inventory: [],
};
const reflected = (quotes: unknown[], text = 'You wrote "I keep walking." ' + 'In the dream: "a door in the field".') =>
  JSON.stringify({ reflection: text, quotes: (quotes as object[]).map((q) => ({ label: null, sentence_id: null, ...q })), concepts: [], grounding: false, returning: [], kept_quotes: [], thanked: false, asked_what_app_is: false });
const response = { text: 'I keep walking', from: 'response' };
const dreamQuote = { text: 'a door in the field', from: 'dream' };
const rctx = {
  lenses: inserts().lenses,
  rulesOf: (id: string) => `[rules ${id}]`,
  lensText: (file: string) => ['## 3. A', `account ${file}`, '## 4. V', `words ${file}`, '## 5. Q', 'q'].join('\n\n'),
  list: 'invented, placeholder',
  firstPerson: { read: { exact: [], anyCase: [] }, unread: { exact: [], anyCase: [] } },
  recompose: { file: RECOMPOSE, rules: RULES },
};
const reasonOf = async (u: string): Promise<string[]> => {
  // Composed again once (D196): the same refusal twice.
  const { ask } = scripted({ 'U-read': [u, u], 'U-check': [pass, pass] });
  const log = logged();
  await reflectLive(ask, handOver, rctx, 1);
  log.restore();
  const lines = log.lines.filter((l) => l.startsWith('answerRefused'));
  assert.equal(lines.length, 2);
  return [lines[0] as string];
};

test('a reflection refused says by which rule', async () => {
  const u = place('U-read');
  // The rule's place in U_FAILURES, by its code: the number logged is that place, then (for the floors) the words
  // counted and the codes of the last two characters.
  const at = (code: (typeof U_FAILURES)[number]) => U_FAILURES.indexOf(code);
  const flags = JSON.stringify({ reflection: 'x.', quotes: [{ ...response, label: null, sentence_id: null }], concepts: [], grounding: false, returning: [], kept_quotes: [], thanked: 'yes', asked_what_app_is: false });
  assert.deepEqual(await reasonOf(flags), [`answerRefused ${u} 1 ${at('flags_not_given')}`]);
  assert.deepEqual(await reasonOf(JSON.stringify({ thanked: false, asked_what_app_is: false, more: 1 })), [`answerRefused ${u} 1 ${at('the_answer_not_whole')}`]);
  assert.deepEqual(await reasonOf(JSON.stringify({ ...JSON.parse(reflected([response])), reflection: '' })), [`answerRefused ${u} 1 ${at('paragraph_or_quotations_wrong')}`]);
  // The floors: a question outside quotation marks, with the words counted and the codes of its last two characters.
  assert.deepEqual(await reasonOf(reflected([response], 'You wrote "I keep walking". Why?.')), [`answerRefused ${u} 1 ${at('question_mark_in_the_paragraph')} 6 46 63`]);
  assert.deepEqual(await reasonOf(reflected([response, { text: 'a cat', from: 'dream' }])), [`answerRefused ${u} 1 ${at('quotation_not_found_in_its_source')}`]);
  assert.deepEqual(await reasonOf(reflected([response, dreamQuote], 'You wrote "I keep walking." And more.')), [`answerRefused ${u} 1 ${at('quotation_not_in_the_paragraph')}`]);
  // The concepts (messages 63 and 64): the rule's place alone, never a name or a span.
  const spoken = 'The door stands open. The shadow falls near it. ' + 'You wrote "I keep walking."';
  const hidden = (concepts: unknown[], text = spoken) => JSON.stringify({ ...JSON.parse(reflected([response], text)), concepts });
  const c = { tradition: rctx.lenses[2]?.label ?? '', name: 'shadow', dreamer_span: 'I keep walking' };
  assert.deepEqual(await reasonOf(hidden([{ ...c, name: 'anima' }])), [`answerRefused ${u} 1 ${at('concept_name_not_in_the_text')}`]);
  assert.deepEqual(await reasonOf(hidden([c], spoken.replace('The shadow', 'Your shadow'))), [`answerRefused ${u} 1 ${at('concept_after_your')}`]);
  assert.deepEqual(await reasonOf(hidden([{ ...c, tradition: 'L99' }])), [`answerRefused ${u} 1 ${at('concept_tradition_not_shown')}`]);
  assert.deepEqual(await reasonOf(hidden([{ ...c, dreamer_span: 'a door' }])), [`answerRefused ${u} 1 ${at('concept_span_not_from_the_dreamer')}`]);
});

test('a reflection whose check says no: the check logged', async () => {
  const no3 = JSON.stringify({ pass: false, broken: ['r'] });
  const { ask } = scripted({ 'U-read': [reflected([response, dreamQuote]), reflected([response, dreamQuote])], 'U-check': [no3, no3] });
  const log = logged();
  assert.equal((await reflectLive(ask, handOver, rctx, 1)).reflection, null);
  log.restore();
  assert.deepEqual(log.lines, [`answerRefused ${place('U-check')} 3`, `answerRefused ${place('U-check')} 3`, 'reflectionLeftOut 2']);
  const maybe = '{"pass":"maybe","broken":[]}';
  const unread = scripted({ 'U-read': [reflected([response, dreamQuote]), reflected([response, dreamQuote])], 'U-check': [maybe, maybe] });
  const again = logged();
  assert.equal((await reflectLive(unread.ask, handOver, rctx, 1)).reflection, null);
  again.restore();
  assert.deepEqual(again.lines, [`answerRefused ${place('U-check')} 2`, `answerRefused ${place('U-check')} 2`, 'reflectionLeftOut 2']);
});

// Head's message 60 item 2: an N-check refusal carries where it was (the place, the attempt), its K entry and the
// reading refused, for the Model Work export; the build's own check's refusal carries none of it.
test('an N-check refusal is heard with its place and reading', async () => {
  const heard: { check: string; at: unknown }[] = [];
  readingObserver.current = (e) => heard.push({ check: e.check, at: e.at });
  try {
    const broken = JSON.stringify({ pass: false, broken: ['[rules N]'] });
    const wrong = JSON.stringify({ kind: 'reading' });
    const { ask } = asNight({ K: [rank(rows1)], N: { L1: [wrong, block('L1')] }, 'N-check': { L1: [broken, pass] } });
    await readLive(ask, request(), ctx());
  } finally {
    readingObserver.current = null;
  }
  assert.deepEqual(heard.map((h) => h.check), ['exact', 'N-check']);
  assert.equal(heard[0]?.at, undefined);
  const at = heard[1]?.at as { index: number; attempt: number; entry: { label: string; fit: string; image: unknown; evidence: string[]; needs: string[] }; reading: string };
  assert.equal(at.attempt, 1);
  assert.equal(at.entry.label, 'L1');
  assert.deepEqual(Object.keys(at.entry).sort(), ['evidence', 'fit', 'image', 'label', 'needs']);
  assert.equal(typeof at.index, 'number');
  assert.match(at.reading, /reads "a door"/);
});

// The Dev diagnosis (head's message 58 item 3): what failed a try, by the check, only where an observer is set.
test('the diagnosis hears each failed try', async () => {
  assert.equal(readingObserver.current, null);
  const seen: string[] = [];
  readingObserver.current = (e) => seen.push(`${e.check}:${e.broken.length}`);
  try {
    const broken = JSON.stringify({ pass: false, broken: ['[rules N]', 'a rule not in N'] });
    const wrong = JSON.stringify({ kind: 'reading' });
    const { ask } = asNight({ K: [rank(rows1)], N: { L1: [wrong, block('L1')] }, 'N-check': { L1: [broken, pass] } });
    await readLive(ask, request(), ctx());
  } finally {
    readingObserver.current = null;
  }
  assert.deepEqual(seen, ['exact:1', 'N-check:2']);
  // Without an observer nothing of the rules reaches the log.
  const log = logged();
  const { ask } = asNight({ K: [rank(rows1)], 'N-check': { L1: [JSON.stringify({ pass: false, broken: ['[rules N]'] }), pass] } });
  await readLive(ask, request(), ctx());
  log.restore();
  assert.equal(log.lines.some((l) => l.startsWith('readingBroken')), false);
});
