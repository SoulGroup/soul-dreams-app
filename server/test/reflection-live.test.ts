// The close's reflection composed at run time (the plan's Task 10): U, its
// quotations found letter for letter in what the phone sent, then U-check.
// No model: every answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Lens } from '../src/instructions.ts';
import { reflectLive } from '../src/reflection-live.ts';
import type { ReflectionRequest } from '../src/reflection.ts';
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
    const { ask: again } = scripted({ 'U-read': [u] });
    await assert.rejects(reflectLive(again, read, ctx, 1), /reflection-unreadable/, u);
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
  assert.equal((await reflectLive(ask, unread, ctx, 1)).reflection, null);
  assert.equal(asked.length, 1);
});

test('what U may not give is refused whole', async () => {
  const cases: [ReflectionRequest, string, string[]][] = [
    [read, answer([response, { text: 'a cat', from: 'dream' }]), []],
    [read, answer([response, { text: 'a decline here', from: 'reading', label: 'L4' }], 'You wrote "I keep walking." "a decline here".'), []],
    [read, answer([{ text: 'a door in the field', from: 'dream' }, response]), []],
    [read, answer([response], `"I keep walking" ${'word '.repeat(120)}.`), []],
    [read, answer([response], 'You wrote "I keep walking"?'), []],
    [unread, answer([{ text: 'I keep walking', from: 'written_before_read' }], 'You wrote "I keep walking".'), [JSON.stringify({ pass: false, broken: ['r'] })]],
  ];
  for (const [request, u, check] of cases) {
    const { ask } = scripted({ [request.read ? 'U-read' : 'U-unread']: [u], 'U-check': check });
    await assert.rejects(reflectLive(ask, request, ctx, 1), /reflection-unreadable/, u);
  }
});

test('a site already quoted in this budget is never quoted again', async () => {
  const again = { ...read, quoted: [{ source: { list: 'writes' as const, index: 0 }, start: 0, end: 6 }] };
  const { ask } = scripted({ 'U-read': [answer([response])] });
  await assert.rejects(reflectLive(ask, again, ctx, 1), /reflection-unreadable/);
});
