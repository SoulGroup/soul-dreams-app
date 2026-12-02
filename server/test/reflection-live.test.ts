// The close's reflection composed at run time (the plan's Task 10): U, its
// quotations found letter for letter in what the phone sent, then U-check.
// No model: every answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Lens } from '../src/instructions.ts';
import { reflectLive } from '../src/reflection-live.ts';
import type { ReflectionRequest } from '../src/reflection.ts';
import { scripted } from './orchestrate.test.ts';

const lenses: Lens[] = Array.from({ length: 12 }, (_, i) => ({ label: `L${i}`, file: 'x.md', night: false }));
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
const answer = (quotes: unknown[], reflection = 'You wrote "I keep walking." ' + 'In the dream: "a door in the field".') =>
  JSON.stringify({ reflection, quotes, thanked: false, asked_what_app_is: false });
const response = { text: 'I keep walking', from: 'response' };

test('a reflection: quotes sited where found, checked, every call counted', async () => {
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

test('nothing connected: the empty case, nothing checked', async () => {
  const { ask, asked } = scripted({ 'U-unread': [JSON.stringify({ nothing_connected: true, thanked: false, asked_what_app_is: false })] });
  assert.equal((await reflectLive(ask, unread, ctx, 1)).reflection, null);
  assert.equal(asked.length, 1);
});

test('refused whole: unfound quote, decline, foreign start, long, question, failed check', async () => {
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
