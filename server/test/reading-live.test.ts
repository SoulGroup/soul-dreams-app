// The readings composed at run time (the plan's Task 11): the budget, K's
// purchase, the traditions chosen, N with its span and N-check, the one
// decline, O and N-check again, the arc. No model: every answer is recorded
// here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Inserts, Waking } from '../src/instructions.ts';
import { freshState, type State } from '../src/opening-live.ts';
import { readLive, sectionFive } from '../src/reading-live.ts';
import type { Turn } from '../src/turns.ts';
import { scripted } from './orchestrate.test.ts';

const labels = Array.from({ length: 12 }, (_, i) => `L${i}`);
const inserts = (night: number[] = [], waking: Record<number, Waking> = {}, nothing: string[] = []): Inserts => ({
  marks: {},
  nothing,
  lenses: labels.map((label, i) => ({ label, file: `l${i}.md`, night: night.includes(i), waking: waking[i] ?? null })),
  budget: Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), { lenses: Math.min(n, 3), length: `len ${n}` }])) as Inserts['budget'],
});
const ctx = (night: number[] = [], waking: Record<number, Waking> = {}, nothing: string[] = []) => ({
  inserts: inserts(night, waking, nothing),
  lensText: (file: string) => ['## 3. A', `account ${file}`, '## 5. Q', `question ${file}`, '## 6. T', 'x'].join('\n\n'),
  rulesOf: (id: string) => `[rules ${id}]`,
});
const dreams = ['a door in the field', 'a boat on the sea'];
const door = { word: 'a door', dream: 1 };
const boat = { word: 'a boat', dream: 2 };
const state = (over: Partial<State> = {}): State => ({
  ...freshState(),
  images: [door, boat],
  shape: 'full',
  markers: [
    { ...door, marker: 'a', evidence: 'a door in the field' },
    { ...boat, marker: 'b', evidence: 'a boat on the sea' },
  ],
  chosen: door,
  ...over,
});
const t = (kind: Turn['kind'], answer: string): Turn => ({ kind, line: null, image: null, answer });
const k = (rows: { label: string; word: string; purchase: boolean; needs?: string[] }[]) =>
  JSON.stringify({
    lenses: labels.map((label) => ({
      label,
      images: rows
        .filter((r) => r.label === label)
        .map((r) => ({ word: r.word, purchase: r.purchase, evidence: r.purchase ? r.word : '', needs_not_told: r.needs ?? [] })),
    })),
  });
const block = (kind: 'reading' | 'decline', paragraphs = [{ dream: 1, span: 'a door', text: 'reads "a door".' }]) =>
  JSON.stringify({
    kind,
    why: { dream: 1, marker: 'a', span: 'a door', term: 't', text: 'on "a door", a.' },
    paragraphs,
  });
const pass = JSON.stringify({ pass: true, broken: [] });
const failV = JSON.stringify({ pass: false, broken: ['r'] });
const request = (turns: Turn[] = [], s: State = state()) => ({ lang: 'en' as const, dreams, kept: [], turns, state: s, seed: 3 });

test("a lens's section 5 alone, for K", () => {
  const file = ['## 4. V', 'v', '## 5. Q', 'q here', '## 6. T'].join('\n\n');
  assert.equal(sectionFive(file), ['## 5. Q', 'q here'].join('\n\n'));
});

test('score 3 buys three traditions, each read and checked', async () => {
  const rows = ['L1', 'L2', 'L3'].map((label) => ({ label, word: 'a door', purchase: true }));
  const { ask, asked } = scripted({ K: [k(rows)], N: [block('reading'), block('reading'), block('reading')], 'N-check': [pass, pass, pass], O: ['{"diverges":null}', '{"diverges":null}', '{"diverges":null}'] });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(read.readings.map((r) => r.kind), ['reading', 'reading', 'reading']);
  assert.deepEqual(new Set(read.readings.map((r) => r.lens)), new Set([1, 2, 3]));
  assert.deepEqual(read.readings[0], { lens: read.readings[0]?.lens, text: 'reads "a door".', kind: 'reading', why: 'on "a door", a.' });
  assert.deepEqual(read.band, { press: null, series: null });
  const n = asked.find((a) => a.id === 'N');
  assert.equal(JSON.parse(n?.words ?? '{}').chosen.word, 'a door');
  assert.ok(asked.filter((a) => a.id === 'K').length === 1);
});

test('a tradition needing what was not told is never chosen', async () => {
  const rows = [
    { label: 'L1', word: 'a door', purchase: true, needs: ['station'] },
    { label: 'L2', word: 'a door', purchase: true, needs: ['tonight_stance'] },
  ];
  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const { ask } = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass] });
  const read = await readLive(ask, request([t('stance', 'x')], low), ctx([], { 2: 'stance' }));
  assert.deepEqual(read.readings.map((r) => r.lens), [2]);
});

// Head's message 50, item 1: the Waking-Material Pass's table decides which
// tradition an answer may supply, and its purchase comes after the dream's.
test('the stance supplies only a tradition the table names for it', async () => {
  const rows = [
    { label: 'L1', word: 'a door', purchase: true, needs: ['tonight_stance'] },
    { label: 'L2', word: 'a door', purchase: true, needs: ['tonight_stance'] },
    { label: 'L4', word: 'a door', purchase: true, needs: ['session_asking'] },
  ];
  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const { ask } = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass] });
  const read = await readLive(ask, request([t('stance', 'x')], low), ctx([], { 1: 'asking', 2: 'stance', 4: 'stance' }));
  assert.deepEqual(read.readings.map((r) => r.lens), [2]);
});

test('a purchase by waking material is spent after the spill', async () => {
  const rows = [
    { label: 'L2', word: 'a door', purchase: true, needs: ['tonight_stance'] },
    { label: 'L5', word: 'a boat', purchase: true },
  ];
  const n = [block('reading', [{ dream: 2, span: 'a boat', text: 'on "a boat".' }]), block('reading')];
  const { ask } = scripted({ K: [k(rows)], N: n, 'N-check': [pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] });
  const read = await readLive(ask, request([t('stance', 'x')]), ctx([], { 2: 'stance' }));
  assert.deepEqual(read.readings.map((r) => r.lens), [5, 2]);
  // No stance told: it supplies nothing.
  const none = scripted({ K: [k(rows)], N: [block('reading', [{ dream: 2, span: 'a boat', text: 'on "a boat".' }])], 'N-check': [pass] });
  assert.deepEqual((await readLive(none.ask, request(), ctx([], { 2: 'stance' }))).readings.map((r) => r.lens), [5]);
});

test('the asking alone lets its tradition read, after the dream', async () => {
  const rows = [{ label: 'L1', word: 'a door', purchase: true }];
  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const asked = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] });
  const read = await readLive(asked.ask, request([t('asking', 'x')], low), ctx([], { 7: 'asking' }));
  assert.deepEqual(read.readings.map((r) => r.lens), [1, 7]);
  const none = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass] });
  const without = await readLive(none.ask, request([], low), ctx([], { 7: 'asking' }));
  assert.deepEqual(without.readings.map((r) => r.lens), [1]);
});

// Head's message 52 (question 30): TECH·6, once filed, makes a listed answer "none"; until then only no answer is.
test('an asking answer the nothing list names supplies nothing', async () => {
  const rows = [{ label: 'L1', word: 'a door', purchase: true }];
  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const said = request([t('asking', 'Nothing.')], low);
  const o = ['{"diverges":null}', '{"diverges":null}'];
  const unfiled = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass], O: o });
  assert.deepEqual((await readLive(unfiled.ask, said, ctx([], { 7: 'asking' }))).readings.map((r) => r.lens), [1, 7]);
  const filed = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass] });
  assert.deepEqual((await readLive(filed.ask, said, ctx([], { 7: 'asking' }, ['nothing']))).readings.map((r) => r.lens), [1]);
});

test('the bridge supplies only on the image it was asked of', async () => {
  const on = (word: string) => [
    { label: 'L1', word: 'a door', purchase: true },
    { label: 'L3', word, purchase: true, needs: ['day_residue'] },
  ];
  const bridged = [t('bridge', 'x')];
  const o = ['{"diverges":null}', '{"diverges":null}'];
  const chosen = scripted({ K: [k(on('a door'))], N: [block('reading'), block('reading')], 'N-check': [pass, pass], O: o });
  assert.deepEqual((await readLive(chosen.ask, request(bridged), ctx([], { 3: 'bridge' }))).readings.map((r) => r.lens), [1, 3]);
  const other = scripted({ K: [k(on('a boat'))], N: [block('reading')], 'N-check': [pass] });
  assert.deepEqual((await readLive(other.ask, request(bridged), ctx([], { 3: 'bridge' }))).readings.map((r) => r.lens), [1]);
  const unbridged = scripted({ K: [k(on('a door'))], N: [block('reading')], 'N-check': [pass] });
  assert.deepEqual((await readLive(unbridged.ask, request(), ctx([], { 3: 'bridge' }))).readings.map((r) => r.lens), [1]);
});

test('anchor before spill', async () => {
  const rows = [
    { label: 'L5', word: 'a boat', purchase: true },
    { label: 'L1', word: 'a door', purchase: true },
  ];
  const { ask } = scripted({ K: [k(rows)], N: [block('reading'), block('reading', [{ dream: 2, span: 'a boat', text: 'on "a boat".' }])], 'N-check': [pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(read.readings.map((r) => r.lens), [1, 5]);
});

test('a span not in its dream: again, then the failed reading', async () => {
  const bad = block('reading', [{ dream: 2, span: 'a door', text: 'x "a door"' }]);
  const rows = [{ label: 'L1', word: 'a door', purchase: true }];
  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const { ask, asked } = scripted({ K: [k(rows)], N: [bad, bad] });
  await assert.rejects(readLive(ask, request([], low), ctx()), /reading-unreadable/);
  assert.equal(asked.filter((a) => a.id === 'N').length, 2);
  assert.equal(asked.some((a) => a.id === 'N-check'), false);
});

test('a second decline gives its slot to the next', async () => {
  const rows = ['L1', 'L2', 'L3', 'L4'].map((label) => ({ label, word: 'a door', purchase: true }));
  const two = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const { ask, asked } = scripted({
    K: [k(rows)],
    N: [block('decline'), block('decline'), block('reading')],
    'N-check': [pass, pass, pass],
  });
  const read = await readLive(ask, request([], two), ctx());
  assert.deepEqual(read.readings.map((r) => r.kind).sort(), ['decline', 'reading']);
  assert.equal(asked.filter((a) => a.id === 'N').length, 3);
});

test("O's sentence, kept only when N-check passes again", async () => {
  const rows = ['L1', 'L2'].map((label) => ({ label, word: 'a door', purchase: true }));
  const two = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const diverge = JSON.stringify({ diverges: { from: 'L2', span: 'a door', sentence: 'Where L2 reads "a door" one way.', after_paragraph: 1 } });
  const { ask } = scripted({
    K: [k(rows)],
    N: [block('reading'), block('reading')],
    'N-check': [pass, pass, pass],
    O: [diverge, diverge],
  });
  const read = await readLive(ask, request([t('asking', 'x')], two), ctx());
  assert.equal(read.readings.filter((r) => r.text.includes('Where L2')).length, 1);
  // Its N-check failing again: the block stands without it.
  const again = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass, failV], O: [diverge, diverge] });
  const kept = await readLive(again.ask, request([t('asking', 'x')], two), ctx());
  assert.equal(kept.readings.some((r) => r.text.includes('Where L2')), false);
});

test('the arc: two dreams, a tradition with a night account', async () => {
  const rows = [
    { label: 'L6', word: 'a door', purchase: true },
    { label: 'L6', word: 'a boat', purchase: true },
  ];
  const one = state();
  const arc = JSON.stringify({
    why: { spans: [{ dream: 1, span: 'a door' }, { dream: 2, span: 'a boat' }], text: 'on "a door" and "a boat".' },
    text: 'the two sit side by side.',
  });
  const { ask } = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass], P: [arc], 'P-check': [pass] });
  const read = await readLive(ask, request([], one), ctx([6]));
  assert.deepEqual(read.readings.at(-1), { lens: 6, text: 'the two sit side by side.', kind: 'arc', why: 'on "a door" and "a boat".' });
  const none = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass] });
  assert.equal((await readLive(none.ask, request([], one), ctx())).readings.some((r) => r.kind === 'arc'), false);
});

test('Interpret Now: G now; no purchase: traditions by seed', async () => {
  const fresh = state({ markers: null, chosen: null });
  const g = JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }] }] }] });
  const { ask, asked } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], K: [k([])], N: [block('decline'), block('reading')], 'N-check': [pass, pass], O: [] });
  const read = await readLive(ask, request([], fresh), ctx());
  assert.equal(asked[0]?.id, 'G');
  assert.equal(read.readings.length, 2);
});

test('K failing twice is the failed reading', async () => {
  const { ask } = scripted({ K: ['x', 'y'] });
  await assert.rejects(readLive(ask, request(), ctx()), /reading-unreadable/);
});

test("the night's seed comes from the phone; none is refused", async () => {
  const { ask, asked } = scripted({});
  await assert.rejects(readLive(ask, { ...request(), seed: undefined }, ctx()), /no-seed/);
  assert.equal(asked.length, 0);
});

// Head's message 51 on 29: a decline that fails is replaced, never retried.
test('a failed decline gives its slot to the next tradition', async () => {
  // Score 2 buys two traditions; three have purchase, so the third takes a failed decline's slot.
  const rows = ['L1', 'L2', 'L3'].map((label) => ({ label, word: 'a door', purchase: true }));
  const one = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const badSpan = block('decline', [{ dream: 2, span: 'a door', text: 'x "a door"' }]);
  for (const answers of [
    { K: [k(rows)], N: [block('decline'), block('reading'), block('reading')], 'N-check': [failV, pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] },
    { K: [k(rows)], N: [badSpan, block('reading'), block('reading')], 'N-check': [pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] },
  ]) {
    const { ask, asked } = scripted(answers);
    const read = await readLive(ask, request([], one), ctx());
    assert.deepEqual(read.readings.map((r) => r.kind), ['reading', 'reading']);
    assert.equal(asked.filter((a) => a.id === 'N').length, 3);
  }
});

// Head's message 50, item 16: a reading composed again is told the check it failed, never a dreamer's word.
test("a reading's second try names the failed check", async () => {
  const rows = [{ label: 'L1', word: 'a door', purchase: true }];
  const one = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const bad = block('reading', [{ dream: 2, span: 'a door', text: 'x "a door"' }]);
  const span = scripted({ K: [k(rows)], N: [bad, block('reading')], 'N-check': [pass] });
  await readLive(span.ask, request([], one), ctx());
  const tries = span.asked.filter((a) => a.id === 'N').map((a) => JSON.parse(a.words).failed_check);
  assert.deepEqual(tries, [undefined, { code: 'paragraph_span_not_in_its_dream' }]);
  const broken = JSON.stringify({ pass: false, broken: ['[rules N]', 'a door in the field'] });
  const check = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [broken, pass] });
  await readLive(check.ask, request([], one), ctx());
  assert.deepEqual(JSON.parse(check.asked.filter((a) => a.id === 'N')[1]?.words ?? '{}').failed_check, { broken: ['[rules N]'] });
});
