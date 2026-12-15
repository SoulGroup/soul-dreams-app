// The close's reflection composed at run time (the plan's Task 10): U, its
// quotations found letter for letter in what the phone sent, then U-check.
// No model: every answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Lens } from '../src/instructions.ts';
import { ModelFailure } from '../src/models.ts';
import { reflectLive } from '../src/reflection-live.ts';
import type { ReflectionRequest } from '../src/reflection.ts';
import { setSink } from '../src/safe-log.ts';
import { scripted } from './orchestrate.test.ts';

const lenses: Lens[] = Array.from({ length: 12 }, (_, i) => ({ label: `L${i}`, file: 'x.md', night: false, waking: null }));
const ctx = { lenses, rulesOf: (id: string) => `[rules ${id}]` };
const read: ReflectionRequest = {
  lang: 'en',
  read: true,
  dreams: ['a door in the field'],
  readings: [
    { lens: 2, text: 'the door stands open', kind: 'reading' },
    { lens: 4, text: 'a decline here', kind: 'decline' },
  ],
  marks: [],
  series: null,
  writes: ['I keep walking'],
  from: 0,
  quoted: [],
  given: 0,
};
const unread: ReflectionRequest = { lang: 'en', read: false, dreams: ['a door in the field'], writes: ['I keep walking'], from: 0, quoted: [], given: 0 };
const pass = JSON.stringify({ pass: true, broken: [] });
const answer = (quotes: unknown[], reflection = ['You wrote "I keep walking."', 'In the dream: "a door in the field".'].join(' ')) =>
  // The contract's own shape (schemas.json): all five keys always, a reading's quotes carrying label and sentence_id.
  JSON.stringify({ nothing_connected: false, reflection, quotes, thanked: false, asked_what_app_is: false });
const response = { text: 'I keep walking', from: 'response' };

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

test('every answer carries all five keys, as the schema makes it', async () => {
  const quote = (text: string, from: string) => ({ text, from, label: null, sentence_id: null });
  const { ask } = scripted({ 'U-read': [answer([quote('I keep walking', 'response'), quote('a door in the field', 'dream')])], 'U-check': [pass] });
  const r = await reflectLive(ask, read, ctx, 1);
  assert.equal(r.reflection?.quotes.length, 2);
  // Nothing connected holds a reflection or a quotation: refused, never half taken.
  const half = JSON.stringify({ nothing_connected: true, reflection: 'x.', quotes: [], thanked: false, asked_what_app_is: false });
  const stray = JSON.stringify({ nothing_connected: true, reflection: null, quotes: [response], thanked: false, asked_what_app_is: false });
  const notFlag = JSON.stringify({ nothing_connected: 'yes', reflection: null, quotes: [], thanked: false, asked_what_app_is: false });
  for (const u of [half, stray, notFlag, JSON.stringify({ reflection: 'x.', quotes: [response], thanked: false, asked_what_app_is: false })]) {
    const { ask: again } = scripted({ 'U-read': [u, u] });
    assert.equal((await reflectLive(again, read, ctx, 1)).reflection, null, u);
  }
});

test('a read night with no reading: the close still reflects', async () => {
  const bare: ReflectionRequest = { ...read, readings: [] };
  const { ask, asked } = scripted({ 'U-read': [answer([response, { text: 'a door in the field', from: 'dream' }])], 'U-check': [pass] });
  const r = await reflectLive(ask, bare, ctx, 1);
  assert.equal(r.reflection?.quotes.length, 2);
  assert.deepEqual(JSON.parse(asked[0]?.words ?? '{}').readings, []);
});

test('nothing connected: the empty case, nothing checked', async () => {
  const { ask, asked } = scripted({ 'U-unread': [JSON.stringify({ nothing_connected: true, reflection: null, quotes: [], thanked: false, asked_what_app_is: false })] });
  const empty = await reflectLive(ask, unread, ctx, 1);
  assert.deepEqual([empty.reflection, empty.leftOut], [null, false]);
  assert.equal(asked.length, 1);
});

test('what U may not give is left out, whole', async () => {
  const cases: [ReflectionRequest, string, string[]][] = [
    [read, answer([response, { text: 'a cat', from: 'dream' }]), []],
    [read, answer([response, { text: 'a decline here', from: 'reading', label: 'L4' }], 'You wrote "I keep walking." "a decline here".'), []],
    [read, answer([{ text: 'a door in the field', from: 'dream' }, response]), []],
    [read, answer([response], `"I keep walking" ${'word '.repeat(120)}.`), []],
    [read, answer([response], 'You wrote "I keep walking"?'), []],
    [unread, answer([{ text: 'I keep walking', from: 'written_before_read' }], 'You wrote "I keep walking".'), [JSON.stringify({ pass: false, broken: ['r'] })]],
  ];
  for (const [request, u, check] of cases) {
    const { ask } = scripted({ [request.read ? 'U-read' : 'U-unread']: [u, u], 'U-check': [...check, ...check] });
    assert.equal((await reflectLive(ask, request, ctx, 1)).reflection, null, u);
  }
});

test('a site already quoted in this budget is never quoted again', async () => {
  const again = { ...read, quoted: [{ source: { list: 'writes' as const, index: 0 }, start: 0, end: 6 }] };
  const { ask } = scripted({ 'U-read': [answer([response]), answer([response])] });
  assert.equal((await reflectLive(ask, again, ctx, 1)).reflection, null);
});

// D196 (owner): a paragraph that fails a rule is composed again once; failing again, the reflection alone is left out
// and the rest of the close stands. The close never fails the night.
const noStop = answer([response], 'You wrote "I keep walking"');
const good = answer([response, { text: 'a door in the field', from: 'dream' }]);
const refused = JSON.stringify({ pass: false, broken: ['r'] });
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
  const { ask, asked } = scripted({ 'U-read': [noStop, good], 'U-check': [pass] });
  const { done, lines } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 2);
  assert.equal(done.leftOut, false);
  assert.deepEqual(asked.map((a) => a.id), ['U-read', 'U-read', 'U-check']);
  assert.equal(asked[0]?.words, asked[1]?.words);
  assert.equal(done.usage.length, 3);
  assert.equal(lines.filter((l) => l.startsWith('reflectionLeftOut')).length, 0);
});

test('a check that says no composes again once too', async () => {
  const { ask, asked } = scripted({ 'U-read': [good, good], 'U-check': [refused, pass] });
  const { done } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 2);
  assert.deepEqual(asked.map((a) => a.id), ['U-read', 'U-check', 'U-read', 'U-check']);
});

test('refused twice: left out, counted, logged', async () => {
  const { ask, asked } = scripted({ 'U-read': [noStop, noStop] });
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

// D197 (owner, Q26): a paragraph ends in a full stop when the stop is followed only by closing quotation marks or
// brackets; the live runs' closes ended on a quotation mark, code 34.
test('a full stop inside closing marks ends a paragraph', async () => {
  const endings = ['You wrote "I keep walking."', 'You wrote \u201cI keep walking.\u201d', 'You wrote (\u201cI keep walking.\u201d)', "You wrote 'I keep walking.'", 'You wrote \u00abI keep walking.\u00bb', 'You wrote "I keep walking."]'];
  for (const text of endings) {
    const { ask } = scripted({ 'U-read': [answer([response], text)], 'U-check': [pass] });
    const r = await reflectLive(ask, read, ctx, 1);
    assert.equal(r.leftOut, false, text);
  }
  const bad = ['You wrote "I keep walking"', 'You wrote "I keep walking.", then more', 'You wrote "I keep walking."!', 'You wrote "I keep walking".,'];
  for (const text of bad) {
    const { ask } = scripted({ 'U-read': [answer([response], text), answer([response], text)] });
    assert.equal((await reflectLive(ask, read, ctx, 1)).leftOut, true, text);
  }
});
