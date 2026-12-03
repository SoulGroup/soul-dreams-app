// The readings composed at run time (the plan's Task 11): the budget, K's
// purchase, the traditions chosen, N with its span and N-check, the one
// decline, O and N-check again, the arc. No model: every answer is recorded
// here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Inserts, Waking } from '../src/instructions.ts';
import { chainOrder, freshState, type State } from '../src/opening-live.ts';
import { readLive, sectionFive } from '../src/reading-live.ts';
import type { Turn } from '../src/turns.ts';
import { type Asker, seeded } from '../src/orchestrate.ts';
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

// Three places, five candidates: the anchor's two first, then one of the spill, the waking one left out.
test('the places go to the anchor, the spill, then waking', async () => {
  const rows = [
    { label: 'L1', word: 'a door', purchase: true },
    { label: 'L2', word: 'a door', purchase: true },
    { label: 'L3', word: 'a door', purchase: true, needs: ['tonight_stance'] },
    { label: 'L5', word: 'a boat', purchase: true },
    { label: 'L6', word: 'a boat', purchase: true },
  ];
  const n = [block('reading'), block('reading'), block('reading')];
  const o = ['{"diverges":null}', '{"diverges":null}', '{"diverges":null}'];
  const { ask } = scripted({ K: [k(rows)], N: n, 'N-check': [pass, pass, pass], O: o });
  const read = await readLive(ask, request([t('stance', 'x')]), ctx([], { 3: 'stance' }));
  const lenses = read.readings.map((r) => r.lens);
  assert.equal(lenses.length, 3);
  assert.ok(lenses.includes(1) && lenses.includes(2), 'the anchor first');
  assert.equal(lenses.includes(3), false, 'waking last');
  assert.equal(lenses.includes(5) !== lenses.includes(6), true, 'one of the spill');
});

// Lens Practice §3.3 chooses the spill by the chain's order, image by image; §7 shows each group in a
// seeded order that carries no meaning (D186, question 7).
test('the spill is chosen by chain, shown in seeded order', async () => {
  const three = ['a door in the field', 'a boat on the sea', 'a bell in the hall'];
  const bell = { word: 'a bell', dream: 3 };
  const marks = [door, boat, bell].map((i) => ({ ...i, marker: 'a' as const, evidence: i.word }));
  let flipped = false;
  for (let seed = 0; seed < 8; seed++) {
    const s = state({ images: [door, boat, bell], markers: marks });
    const [, second, third] = [door, ...chainOrder(marks, [], [], seed).filter((i) => i.word !== door.word)];
    const rows = [
      { label: 'L1', word: door.word, purchase: true },
      { label: 'L2', word: (second ?? boat).word, purchase: true },
      { label: 'L3', word: (third ?? bell).word, purchase: true },
      { label: 'L4', word: (third ?? bell).word, purchase: true },
    ];
    const n = [block('reading'), block('reading'), block('reading')];
    const o = ['{"diverges":null}', '{"diverges":null}', '{"diverges":null}'];
    const { ask } = scripted({ K: [k(rows)], N: n, 'N-check': [pass, pass, pass], O: o });
    const read = await readLive(ask, { ...request([], s), dreams: three, seed }, ctx());
    const lenses = read.readings.map((r) => r.lens);
    const last = seeded(['L3', 'L4'], seed + 2)[0] as string;
    const spill = seeded(['L2', last], seed + 1).map((l) => Number(l.slice(1)));
    assert.deepEqual(lenses, [1, ...spill], `seed ${seed}`);
    if (lenses[1] !== 2) flipped = true;
  }
  assert.ok(flipped, 'the display order is not the chain order');
});

// What Lens Practice §3.1 and the pass let waking material add: a purchase that stands, with every need supplied.
test('waking purchase needs a purchase, and every need supplied', async () => {
  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const waking = { 2: 'stance' as const, 3: 'stance' as const };
  const unsure = [
    { label: 'L1', word: 'a door', purchase: true },
    { label: 'L2', word: 'a door', purchase: false, needs: ['tonight_stance'] },
    { label: 'L3', word: 'a door', purchase: true, needs: ['tonight_stance', 'station'] },
  ];
  const { ask } = scripted({ K: [k(unsure)], N: [block('reading')], 'N-check': [pass] });
  const read = await readLive(ask, request([t('stance', 'x')], low), ctx([], waking));
  assert.deepEqual(read.readings.map((r) => r.lens), [1]);
});

test("K is sent evidence only where the account holds it", async () => {
  const odd = state({ markers: [{ ...door, marker: 'a', evidence: 'a lighthouse' }] });
  const { ask, asked } = scripted({ K: [k([{ label: 'L1', word: 'a door', purchase: true }])], N: [block('reading')], 'N-check': [pass] });
  await readLive(ask, request([], odd), ctx());
  assert.equal(JSON.parse(asked.find((a) => a.id === 'K')?.words ?? '{}').candidates[0].markers[0].evidence, '');
});

test('a purchase whose evidence is not in the account is none', async () => {
  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const raw = JSON.stringify({
    lenses: labels.map((label) => ({
      label,
      images: label === 'L2' ? [{ word: 'a door', purchase: true, evidence: 'a lighthouse', needs_not_told: [] }] : label === 'L1' ? [{ word: 'a door', purchase: true, evidence: 'a door', needs_not_told: [] }] : [],
    })),
  });
  const { ask } = scripted({ K: [raw], N: [block('reading')], 'N-check': [pass] });
  assert.deepEqual((await readLive(ask, request([], low), ctx())).readings.map((r) => r.lens), [1]);
});

// N's answer, checked as §4.2 asks: each failure is told to the second try by its code.
const paragraph = (text: string, span = 'a door', dream = 1) => ({ dream, span, text });
const whole = (over: Record<string, unknown>) => JSON.stringify({ ...JSON.parse(block('reading')), ...over });
const why = (over: Record<string, unknown>) => ({ dream: 1, marker: 'a', span: 'a door', term: 't', text: 'on "a door", a.', ...over });
const badBlocks: [string, string][] = [
  ['why_span_over_ten_words', whole({ why: why({ span: 'a b c d e f g h i j k', text: 'a b c d e f g h i j k' }) })],
  ['why_span_not_in_its_dream', whole({ why: why({ span: 'a window', text: 'on a window' }) })],
  ['why_line_without_its_span', whole({ why: why({ text: 'nothing here' }) })],
  ['paragraph_without_its_span', whole({ paragraphs: [paragraph('nothing here')] })],
  ['reading_without_a_paragraph', whole({ paragraphs: [] })],
  ['paragraphs_over_the_budget', whole({ paragraphs: [paragraph('one "a door"'), paragraph('two "a door"')] })],
];
test('a failed span check is told to the second try', async () => {
  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  for (const [code, bad] of badBlocks) {
    const { ask, asked } = scripted({ K: [k([{ label: 'L1', word: 'a door', purchase: true }])], N: [bad, block('reading')], 'N-check': [pass] });
    const read = await readLive(ask, request([], low), ctx());
    assert.deepEqual(read.readings.map((r) => r.lens), [1], code);
    const second = asked.filter((a) => a.id === 'N')[1];
    assert.deepEqual(JSON.parse(second?.words ?? '{}').failed_check, { code }, code);
  }
});

test('at score 4 the chosen dream holds two paragraphs', async () => {
  const two = whole({ paragraphs: [paragraph('one "a door"'), paragraph('two "a door"')] });
  const rows = [{ label: 'L1', word: 'a door', purchase: true }];
  const at4 = scripted({ K: [k(rows)], N: [two], 'N-check': [pass] });
  const read = await readLive(at4.ask, request([t('asking', 'the bell')]), ctx());
  assert.equal(read.readings[0]?.text, 'one "a door"\n\ntwo "a door"');
});

test('a passing decline beside a failed reading is unreadable', async () => {
  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
  const rows = ['L1', 'L2'].map((label) => ({ label, word: 'a door', purchase: true }));
  const bad = whole({ paragraphs: [] });
  const { ask } = scripted({ K: [k(rows)], N: [bad, block('decline'), bad], 'N-check': [pass] });
  await assert.rejects(readLive(ask, request([], low), ctx()), /reading-unreadable/);
});

test("O's sentence stands only from a shown tradition, holding its span", async () => {
  const rows = ['L1', 'L2'].map((label) => ({ label, word: 'a door', purchase: true }));
  const o = (from: string, sentence: string) => JSON.stringify({ diverges: { after_paragraph: 1, from, span: 'a door', sentence } });
  for (const [from, sentence] of [['L9', 'it is "a door".'], ['L1', 'nothing here'], ['L2', 'nothing here']]) {
    const { ask, asked } = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass], O: [o(from!, sentence!), o(from!, sentence!)] });
    const read = await readLive(ask, request(), ctx());
    assert.equal(asked.filter((a) => a.id === 'N-check').length, 2, `${from} ${sentence}`);
    assert.ok(read.readings.every((r) => r.text === 'reads "a door".'));
  }
});

// Life Context Off is honoured (C159-I item 3): a kept sentence, On or Off, reaches no prompt.
test('no prompt holds a kept sentence', async () => {
  const sentence = 'an invented kept sentence';
  const rows = ['L1', 'L2'].map((label) => ({ label, word: 'a door', purchase: true }));
  const o = ['{"diverges":null}', '{"diverges":null}'];
  const { ask, asked } = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass], O: o });
  await readLive(ask, { ...request(), kept: [sentence] }, ctx());
  assert.ok(asked.length > 4);
  assert.equal(asked.some((a) => JSON.stringify(a).includes(sentence)), false);
});

// Ruling 7 (C156-I): the second paragraph goes to one block of the anchor group, drawn by the seed,
// independent of display order, recorded; the others write one paragraph (D186, question 3).
const longer = whole({ paragraphs: [paragraph('one "a door"'), paragraph('two "a door"')] });
const fourFold = (seed: number) => {
  const rows = ['L1', 'L2', 'L3'].map((label) => ({ label, word: 'a door', purchase: true }));
  const anchor = seeded(['L1', 'L2', 'L3'], seed);
  const drawn = seeded(anchor, seed + 4)[0] as string;
  return { rows, anchor, drawn };
};
test('the second paragraph goes to one block, drawn by seed', async () => {
  const seen = new Set<string>();
  for (let seed = 0; seed < 6; seed++) {
    const { rows, anchor, drawn } = fourFold(seed);
    const n = anchor.map((l) => (l === drawn ? longer : block('reading')));
    const base = scripted({ K: [k(rows)], N: n, 'N-check': [pass, pass, pass], O: ['{"diverges":null}', '{"diverges":null}', '{"diverges":null}'] });
    const budgets: string[] = [];
    const ask: Asker = async (id, words, more) => {
      if (id === 'N') budgets.push(more?.fills?.['paragraph_budget'] ?? '');
      return base.ask(id, words, more);
    };
    const read = await readLive(ask, { ...request([t('asking', 'the bell')]), seed }, ctx());
    assert.deepEqual(budgets, anchor.map((l) => (l === drawn ? ctx().inserts.budget['4'].length : ctx().inserts.budget['1'].length)), `seed ${seed}`);
    assert.equal(read.second, Number(drawn.slice(1)), `seed ${seed}`);
    assert.deepEqual(read.readings.filter((r) => r.text.includes('two "a door"')).map((r) => r.lens), [Number(drawn.slice(1))]);
    seen.add(drawn);
  }
  assert.ok(seen.size > 1, 'the draw varies with the seed');
});

test('a block outside the draw may not hold two paragraphs', async () => {
  const { rows, drawn } = fourFold(0);
  const { ask } = scripted({ K: [k(rows)], N: Array.from({ length: 5 }, () => longer), 'N-check': [pass, pass, pass], O: ['{"diverges":null}'] });
  const read = await readLive(ask, { ...request([t('asking', 'the bell')]), seed: 0 }, ctx());
  assert.deepEqual(read.readings.map((r) => r.lens), [Number(drawn.slice(1))]);
});

test('at score 3 no block is drawn for a second paragraph', async () => {
  const rows = ['L1', 'L2'].map((label) => ({ label, word: 'a door', purchase: true }));
  const { ask } = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] });
  assert.equal((await readLive(ask, request(), ctx())).second, null);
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
