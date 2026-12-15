// The readings composed at run time (the plan's Part 9; head's message 54): K's ranking of all twelve
// traditions by fit, the order by degree with ties by the night's seed, three readings every night, one N for
// each of the first three and speculatively the next three, a place a decline leaves taken by the next down
// the order and never by which came back first, N and N-check, O, the arc. No model: every answer is recorded
// here, placeholders only (R2). The asker answers by tradition, so what is asked in parallel cannot change
// what a test sees.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chainOrder } from '../src/opening-live.ts';
import { readLive, sectionFive } from '../src/reading-live.ts';
import { seeded } from '../src/orchestrate.ts';
import type { State } from '../src/opening-live.ts';
import type { Turn } from '../src/turns.ts';
import { block, boat, ctx, door, dreams, labels, logged, night, num, one, pass, no, rank, request, state, t, tag, type Para, type Row } from './readings-fake.ts';

/** The order K's ranking gives: by degree, ties by the seed from the labels sorted. */
const orderOf = (groups: string[][], seed = 3): string[] => groups.flatMap((g) => seeded([...g].sort(), seed));
const lensesOf = (read: { readings: { lens: number; kind: string }[] }): number[] => read.readings.filter((r) => r.kind !== 'arc').map((r) => r.lens);
const shownOrder = (labelsShown: string[], seed = 3): number[] => seeded([...labelsShown].sort(), seed + 1).map(num);
const REST = labels.filter((l) => !['L1', 'L2', 'L3', 'L4'].includes(l));

test("a lens's section 5 alone, for K", () => {
  const file = ['## 4. V', 'v', '## 5. Q', 'q here', '## 6. T'].join('\n\n');
  assert.equal(sectionFive(file), ['## 5. Q', 'q here'].join('\n\n'));
});

// ---- K: what it is asked and what it is not

test('K is asked once; its words hold nothing of other turns', async () => {
  const turns = [t('stoodOut', 'a door mostly'), t('question', 'it was open'), t('stance', 'an invented stance'), t('asking', 'an invented asking'), t('bridge', 'an invented bridge')];
  const { ask, asked } = night({ K: [rank([])] });
  await readLive(ask, request(turns), ctx());
  assert.equal(asked.filter((a) => a.id === 'K').length, 1);
  const k = asked.find((a) => a.id === 'K');
  const words = JSON.parse(k?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['candidates', 'stood_out', 'account', 'answers']);
  assert.deepEqual(words.stood_out, ['a door']);
  assert.deepEqual(words.answers, ['it was open']);
  assert.deepEqual(words.account, [{ dream: 1, text: dreams[0] }, { dream: 2, text: dreams[1] }]);
  assert.equal(words.candidates[0].word, 'a door');
  for (const never of ['an invented stance', 'an invented asking', 'an invented bridge', 'a door mostly']) {
    assert.equal(k?.words.includes(never), false, never);
  }
  assert.equal(k?.more?.blocks?.[0]?.includes('question l11.md'), true);
  // Section 5 alone: not the lens file's other sections.
  assert.equal(k?.more?.blocks?.[0]?.includes('account l11.md'), false);
});

test('K holds marker evidence only where the account does', async () => {
  const marked = state({ markers: [{ ...door, marker: 'a', evidence: 'a lighthouse' }, { ...boat, marker: 'b', evidence: 'a boat on the sea' }] });
  const { ask, asked } = night({ K: [rank([])] });
  await readLive(ask, request([], marked), ctx());
  const words = JSON.parse(asked.find((a) => a.id === 'K')?.words ?? '{}');
  const evidence = Object.fromEntries(words.candidates.map((c: { word: string; markers: { evidence: string }[] }) => [c.word, c.markers[0]?.evidence]));
  assert.deepEqual(evidence, { 'a door': '', 'a boat': 'a boat on the sea' });
});

test('K failing twice is the failed reading; a partial ranking fails', async () => {
  const { ask, asked } = night({ K: ['x', JSON.stringify({ ranking: [] })] });
  await assert.rejects(readLive(ask, request(), ctx()), /reading-unreadable/);
  assert.equal(asked.filter((a) => a.id === 'K').length, 2);
  assert.equal(asked.some((a) => a.id === 'N'), false);
});

test('an entry whose evidence is not the dreamer\'s words is none', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong', evidence: ['a lighthouse'] }, { label: 'L2', fit: 'strong' }];
  const { ask, asked } = night({ K: [rank(rows)] });
  await readLive(ask, request(), ctx());
  // L2 is the only entry above none; L1 sits among the nones.
  const check = JSON.parse(asked.find((a) => a.id === 'K-check')?.words ?? '{}');
  assert.deepEqual(check.entries.map((e: { label: string }) => e.label), ['L2']);
});

// ---- the order, the three, the length

test('three readings: strong first, then some, ties by the seed', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'some' }, { label: 'L4', fit: 'little' }];
  for (const seed of [0, 1, 3, 5]) {
    const { ask, ns } = night({ K: [rank(rows)] });
    const read = await readLive(ask, request([], state(), seed), ctx());
    const expect = orderOf([['L1', 'L2'], ['L3'], ['L4'], REST], seed);
    assert.deepEqual([...lensesOf(read)].sort(), expect.slice(0, 3).map(num).sort(), `seed ${seed}`);
    assert.equal(lensesOf(read).length, 3);
    // Three offered, three more composed speculatively; no seventh.
    assert.deepEqual(ns().map((a) => a.label).sort(), expect.slice(0, 6).sort(), `seed ${seed}`);
  }
});

test('a night K finds nothing in has three weaker readings', async () => {
  const { ask, ns } = night({ K: [rank([])] });
  const read = await readLive(ask, request(), ctx());
  assert.equal(lensesOf(read).length, 3);
  const tails = ns().map((a) => JSON.parse(a.words));
  assert.ok(tails.every((w) => w.weaker_fit === true));
  assert.ok(tails.every((w) => w.image.word === 'a door'));
  assert.equal(ns().length, 6);
});

test('the depth score sets only the length, never the count', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'strong' }];
  for (const [turns, s] of [[[], one], [[t('asking', 'the bell')], state()]] as [Turn[], State][]) {
    const { ask } = night({ K: [rank(rows)] });
    assert.equal(lensesOf(await readLive(ask, request(turns, s), ctx())).length, 3);
  }
});

test('weaker fits: little, none and replacements; not strong or some', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }, { label: 'L3', fit: 'little' }];
  const { ask, ns } = night({ K: [rank(rows)] });
  await readLive(ask, request(), ctx());
  const weaker = Object.fromEntries(ns().map((a) => [a.label, JSON.parse(a.words).weaker_fit]));
  assert.deepEqual([weaker['L1'], weaker['L2'], weaker['L3']], [false, false, true]);
  // Everything composed beyond the three is a replacement, weaker whatever its degree.
  const beyond = orderOf([['L1'], ['L2'], ['L3'], labels.filter((l) => !['L1', 'L2', 'L3'].includes(l))]).slice(3, 6);
  assert.ok(beyond.every((l) => weaker[l] === true));
  // A strong fit beyond the three is a replacement too, and weaker for it.
  const five = ['L1', 'L2', 'L3', 'L4', 'L5'];
  const many = night({ K: [rank(five.map((label) => ({ label, fit: 'strong' as const })))] });
  await readLive(many.ask, request(), ctx());
  const names = orderOf([five, labels.filter((l) => !five.includes(l))]);
  const flags = Object.fromEntries(many.ns().map((a) => [a.label, JSON.parse(a.words).weaker_fit]));
  assert.deepEqual(names.slice(0, 5).map((l) => flags[l]), [false, false, false, true, true]);
});

test('needs never drop a tradition; N is told what to avoid', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong', needs: ['station', 'history'] }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'strong' }];
  const { ask, ns } = night({ K: [rank(rows)] });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), [1, 2, 3]);
  assert.deepEqual(JSON.parse(ns().find((a) => a.label === 'L1')?.words ?? '{}').needs_not_told, ['station', 'history']);
  assert.deepEqual(JSON.parse(ns().find((a) => a.label === 'L2')?.words ?? '{}').needs_not_told, []);
});

test("N's request: weaker fit, needs, image with marker, unresolved, account, budget", async () => {
  const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong', image: 'a boat', evidence: ['a boat on the sea'] }])] });
  await readLive(ask, request(), ctx());
  const first = ns().find((a) => a.label === 'L1');
  const words = JSON.parse(first?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['weaker_fit', 'needs_not_told', 'image', 'unresolved', 'account']);
  assert.deepEqual(words.image, { word: 'a boat', dream: 2, marker: 'b', evidence: 'a boat on the sea' });
  assert.deepEqual(first?.more?.fills, { paragraph_budget: 'len 1', second_paragraph_dream: '2' });
  assert.equal(first?.more?.blocks?.[0]?.startsWith('L1\n\n'), true);
});

// ---- replacements: by the order alone

// Head's message 54, rule 10's exact test: T2 declines, T4 and T5 come back first; shown are T1, T3, T4, never T5.
test('a decline above: the next in the order takes its place', async () => {
  const names = orderOf([['L1', 'L2', 'L3', 'L4', 'L5', 'L6'], labels.filter((l) => !['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].includes(l))]);
  const rows: Row[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((label) => ({ label, fit: 'strong' as const }));
  const [t1, t2, t3, t4, t5] = names as [string, string, string, string, string];
  const { ask } = night({
    K: [rank(rows)],
    N: { [t2]: [block(t2, 'decline')] },
    delay: { [t1]: 40, [t2]: 30, [t3]: 20, [t4]: 1, [t5]: 0 },
  });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), [t1, t3, t4].map(num).sort());
  assert.equal(lensesOf(read).includes(num(t5)), false);
  assert.ok(read.readings.every((r) => r.kind === 'reading'));
});

test('the same, whatever order the answers come back in', async () => {
  const names = orderOf([['L1', 'L2', 'L3', 'L4', 'L5', 'L6'], labels.filter((l) => !['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].includes(l))]);
  const rows: Row[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((label) => ({ label, fit: 'strong' as const }));
  const shown = new Set<string>();
  for (const delays of [[0, 10, 20, 30, 40, 50], [50, 40, 30, 20, 10, 0], [20, 0, 40, 10, 30, 5]]) {
    const { ask } = night({
      K: [rank(rows)],
      N: { [names[1] as string]: [block(names[1] as string, 'decline')] },
      delay: Object.fromEntries(names.slice(0, 6).map((n, i) => [n, delays[i] ?? 0])),
    });
    const read = await readLive(ask, request(), ctx());
    shown.add(lensesOf(read).sort().join());
  }
  assert.equal(shown.size, 1, 'one result however the answers came');
});

test('a reading failing its checks twice is replaced', async () => {
  const names = orderOf([['L1', 'L2', 'L3', 'L4', 'L5', 'L6'], labels.filter((l) => !['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].includes(l))]);
  const rows: Row[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((label) => ({ label, fit: 'strong' as const }));
  const bad = JSON.stringify({ kind: 'reading' });
  const lost = names[0] as string;
  const { ask, ns } = night({ K: [rank(rows)], N: { [lost]: [bad, bad] } });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), names.slice(1, 4).map(num).sort());
  assert.equal(ns().filter((a) => a.label === lost).length, 2);
});

test('the walk goes on down the whole order, none included', async () => {
  // Every tradition above the three declines but one low in the order: it is reached, as a weaker fit.
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }];
  const order = orderOf([['L1'], labels.filter((l) => l !== 'L1')]);
  const reads = order[10] as string;
  const decl = Object.fromEntries(order.filter((l) => l !== reads && l !== 'L1').map((l) => [l, [block(l, 'decline')]]));
  const { ask, ns } = night({ K: [rank(rows)], N: decl });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), ['L1', reads].map(num).sort());
  assert.equal(ns().length, 12, 'every place composed once');
  assert.ok(JSON.parse(ns().find((a) => a.label === reads)?.words ?? '{}').weaker_fit);
});

test('a decline shows only when the order is exhausted, alone', async () => {
  const everyone = Object.fromEntries(labels.map((l) => [l, [block(l, 'decline')]]));
  const order = orderOf([labels]);
  const { ask, ns } = night({ K: [rank([])], N: everyone });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().length, 12);
  assert.deepEqual(read.readings.map((r) => [r.lens, r.kind]), [[num(order[0] as string), 'decline']]);
  // Never a filler: with a reading standing, no decline shows.
  const mixed = night({ K: [rank([])], N: Object.fromEntries(labels.filter((l) => l !== order[0]).map((l) => [l, [block(l, 'decline')]])) });
  const one = await readLive(mixed.ask, request(), ctx());
  assert.deepEqual(one.readings.map((r) => [r.lens, r.kind]), [[num(order[0] as string), 'reading']]);
  // One reading alone has nothing beside it: O is not asked.
  assert.equal(mixed.asked.some((a) => a.id === 'O'), false);
});

test('a decline N-check refuses is not composed again', async () => {
  const names = orderOf([['L1', 'L2', 'L3', 'L4'], labels.filter((l) => !['L1', 'L2', 'L3', 'L4'].includes(l))]);
  const rows: Row[] = ['L1', 'L2', 'L3', 'L4'].map((label) => ({ label, fit: 'strong' as const }));
  const first = names[0] as string;
  const { ask, ns } = night({ K: [rank(rows)], N: { [first]: [block(first, 'decline')] }, 'N-check': { [first]: [no] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().filter((a) => a.label === first).length, 1);
  assert.deepEqual(lensesOf(read).sort(), names.slice(1, 4).map(num).sort());
  // A decline that fails its spans is not composed again either.
  const lost = block(first, 'decline', undefined, { span: 'a lighthouse' });
  const spans = night({ K: [rank(rows)], N: { [first]: [lost] } });
  const again = await readLive(spans.ask, request(), ctx());
  assert.equal(spans.ns().filter((a) => a.label === first).length, 1);
  assert.deepEqual(lensesOf(again).sort(), names.slice(1, 4).map(num).sort());
});

// ---- D195, behind a switch: only the three best fits, no declines, replacements one at a time

const six: Row[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((label) => ({ label, fit: 'strong' as const }));
const sixOrder = orderOf([['L1', 'L2', 'L3', 'L4', 'L5', 'L6'], labels.filter((l) => !['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].includes(l))]);
const three = { ...ctx(), threeOnly: true };

test('the three-only switch composes the top three and no more', async () => {
  const { ask, ns } = night({ K: [rank(six)] });
  const read = await readLive(ask, request(), three);
  assert.deepEqual(ns().map((a) => a.label).sort(), sixOrder.slice(0, 3).sort());
  assert.deepEqual(lensesOf(read).sort(), sixOrder.slice(0, 3).map(num).sort());
  // Off, the speculative three more are composed as before.
  const off = night({ K: [rank(six)] });
  await readLive(off.ask, request(), ctx());
  assert.equal(off.ns().length, 6);
});

test('three only: a place lost is replaced by the next, alone', async () => {
  const bad = JSON.stringify({ kind: 'reading' });
  const lost = sixOrder[0] as string;
  const { ask, ns } = night({ K: [rank(six)], N: { [lost]: [bad, bad] } });
  const read = await readLive(ask, request(), three);
  assert.deepEqual(lensesOf(read).sort(), sixOrder.slice(1, 4).map(num).sort());
  assert.deepEqual([...new Set(ns().map((a) => a.label))].sort(), sixOrder.slice(0, 4).sort());
  assert.equal(ns().filter((a) => a.label === lost).length, 2);
});

test('three only: two lost, replaced one after the other', async () => {
  const bad = JSON.stringify({ kind: 'reading' });
  const [a, b] = sixOrder as [string, string];
  const { ask, ns } = night({ K: [rank(six)], N: { [a]: [bad, bad], [b]: [bad, bad] }, delay: { [sixOrder[3] as string]: 40 } });
  const read = await readLive(ask, request(), three);
  assert.deepEqual(lensesOf(read).sort(), sixOrder.slice(2, 5).map(num).sort());
  assert.deepEqual([...new Set(ns().map((x) => x.label))].sort(), sixOrder.slice(0, 5).sort());
  const first = (label: string): number => ns().findIndex((x) => x.label === label);
  assert.ok(first(sixOrder[3] as string) < first(sixOrder[4] as string));
});

test('three only: a decline is a failed place, never shown', async () => {
  const gone = sixOrder[1] as string;
  const log = logged();
  const { ask, ns, asked } = night({ K: [rank(six)], N: { [gone]: [block(gone, 'decline')] } });
  const read = await readLive(ask, request(), three);
  log.restore();
  assert.deepEqual(lensesOf(read).sort(), [0, 2, 3].map((i) => num(sixOrder[i] as string)).sort());
  assert.ok(read.readings.every((r) => r.kind === 'reading'));
  assert.equal(ns().filter((x) => x.label === gone).length, 1);
  assert.equal(asked.filter((x) => x.id === 'N-check').length, 3);
  assert.ok(log.lines.some((l) => l.startsWith('readingTried') && l.split(' ')[3] === '24'));
});

test('three only: the order exhausted leaves what stands, no decline', async () => {
  const everyone = Object.fromEntries(labels.map((l) => [l, [block(l, 'decline')]]));
  const { ask, ns } = night({ K: [rank([])], N: everyone });
  const read = await readLive(ask, request(), three);
  assert.equal(ns().length, 12);
  assert.deepEqual(read.readings, []);
  assert.equal(read.second, null);
});

test('the drawn tradition declining: nobody holds the second paragraph', async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const drawn = seeded(['L1', 'L2', 'L3'], 3 + 4)[0] as string;
  const { ask } = night({ K: [rank(rows)], N: { [drawn]: [block(drawn, 'decline')] } });
  const read = await readLive(ask, request([t('asking', 'the bell')]), ctx());
  assert.equal(lensesOf(read).includes(num(drawn)), false);
  assert.equal(lensesOf(read).length, 3);
  assert.equal(read.second, null);
});

test('a thrown error beyond the three is a failed place', async () => {
  const names = orderOf([['L1', 'L2', 'L3', 'L4', 'L5', 'L6'], labels.filter((l) => !['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].includes(l))]);
  const rows: Row[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((label) => ({ label, fit: 'strong' as const }));
  const late = night({ K: [rank(rows)], N: { [names[3] as string]: [new Error('invented failure')] } });
  const read = await readLive(late.ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), names.slice(0, 3).map(num).sort());
  const early = night({ K: [rank(rows)], N: { [names[0] as string]: [new Error('invented failure')] } });
  await assert.rejects(readLive(early.ask, request(), ctx()), /invented failure/);
});

test('the time logged includes O and the arc', async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const log = logged();
  const { ask } = night({ K: [rank(rows)], delay: { O: 60 } });
  await readLive(ask, request(), ctx());
  log.restore();
  const ms = Number((log.lines.find((l) => l.startsWith('readingTimed ')) ?? '').split(' ')[1]);
  assert.ok(ms >= 60, `${ms}`);
});

test('every tradition failing is a night with no reading', async () => {
  const bad = JSON.stringify({ kind: 'reading' });
  const all = Object.fromEntries(labels.map((l) => [l, [bad, bad]]));
  const { ask } = night({ K: [rank([])], N: all });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(read.readings, []);
  assert.equal(read.second, null);
});

// ---- the chosen image where none was chosen (head's message 57)

test('no marker, no stood-out image: the seeded chain picks an image', async () => {
  const bare = state({ markers: [], chosen: null });
  const seen = new Set<string>();
  for (let seed = 0; seed < 10; seed++) {
    const { ask, asked } = night({ K: [rank([])] });
    await readLive(ask, request([], bare, seed), ctx());
    const words = JSON.parse(asked.find((a) => a.id === 'K')?.words ?? '{}');
    const expect = chainOrder([], [door, boat], [], seed).map((i) => i.word);
    assert.deepEqual(words.candidates.map((c: { word: string }) => c.word), expect, `seed ${seed}`);
    assert.deepEqual(words.candidates.map((c: { markers: unknown[] }) => c.markers), [[], []]);
    seen.add(expect[0] as string);
  }
  assert.equal(seen.size, 2, 'the seed decides which image');
});

test('a none stands on that chosen image, one paragraph', async () => {
  const bare = state({ markers: [], chosen: null });
  const { ask, ns } = night({ K: [rank([])] });
  await readLive(ask, request([], bare, 4), ctx());
  const want = chainOrder([], [door, boat], [], 4)[0]?.word;
  assert.ok(ns().every((a) => JSON.parse(a.words).image.word === want));
});

test('no inventory: no K, no N, no reading, no decline', async () => {
  for (const none of [state({ markers: [], chosen: null, images: [] }), state({ markers: [], chosen: null, images: null as unknown as State['images'] })]) {
    const { ask, asked } = night({});
    const log = logged();
    const read = await readLive(ask, request([], none), ctx());
    log.restore();
    assert.equal(log.lines.find((l) => l.startsWith('readingEnd ')), 'readingEnd 0 0 0 0', 'no place composed');
    assert.deepEqual(read.readings, []);
    assert.equal(read.second, null);
    assert.equal(asked.length, 0);
  }
});

// ---- the second paragraph and the length

const long = (label: string) => block(label, 'reading', [{ dream: 1, span: 'a door', text: `one "a door" ${tag(label)}.` }, { dream: 1, span: 'a door', text: `two "a door" ${tag(label)}.` }]);

test('score 4 or 5: the seeded draw holds a second paragraph', async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const seen = new Set<string>();
  for (let seed = 0; seed < 8; seed++) {
    const drawn = seeded(['L1', 'L2', 'L3'], seed + 4)[0] as string;
    const { ask, ns } = night({ K: [rank(rows)], N: { [drawn]: [long(drawn)] } });
    const read = await readLive(ask, request([t('asking', 'the bell')], state(), seed), ctx());
    assert.equal(read.second, num(drawn), `seed ${seed}`);
    assert.deepEqual(ns().filter((a) => a.label !== null && a.more?.fills?.['paragraph_budget'] === 'len 4').map((a) => a.label), [drawn]);
    assert.deepEqual(read.readings.filter((r) => r.text.includes('two "a door"')).map((r) => r.lens), [num(drawn)]);
    seen.add(drawn);
  }
  assert.ok(seen.size > 1, 'the draw varies with the seed');
});

test('a block outside the draw holds one paragraph; none at 3', async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const drawn = seeded(['L1', 'L2', 'L3'], 0 + 4)[0] as string;
  const others = ['L1', 'L2', 'L3'].filter((l) => l !== drawn);
  const { ask, ns } = night({ K: [rank(rows)], N: { [others[0] as string]: [long(others[0] as string), block(others[0] as string)] } });
  const read = await readLive(ask, request([t('asking', 'the bell')], state(), 0), ctx());
  assert.equal(ns().filter((a) => a.label === others[0]).length, 2, 'refused, then composed again');
  assert.equal(read.readings.some((r) => r.text.includes('two "a door"')), false);
  const three = night({ K: [rank(rows)] });
  assert.equal((await readLive(three.ask, request(), ctx())).second, null);
});

// Head's message 54, the second exact test: a score-5 night whose three shown readings are all weaker has no second paragraph.
test('a score-5 night of three weaker fits has no second paragraph', async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'little' as const }));
  const { ask, ns } = night({ K: [rank(rows)] });
  const read = await readLive(ask, request([t('asking', 'the bell')]), ctx());
  assert.equal(read.second, null);
  assert.equal(ns().some((a) => a.more?.fills?.['paragraph_budget'] === 'len 4'), false);
  assert.equal(lensesOf(read).length, 3);
});

test("a weaker fit: one paragraph in its image's dream, never two", async () => {
  const names = orderOf([['L1', 'L2', 'L3'], labels.filter((l) => !['L1', 'L2', 'L3'].includes(l))]);
  const rows: Row[] = [{ label: 'L1', fit: 'little' }, { label: 'L2', fit: 'little' }, { label: 'L3', fit: 'little' }];
  const first = names[0] as string;
  const elsewhere = block(first, 'reading', [{ dream: 2, span: 'a boat', text: `x "a boat" ${tag(first)}.` }]);
  const { ask, ns } = night({ K: [rank(rows)], N: { [first]: [elsewhere, elsewhere] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().filter((a) => a.label === first).length, 2);
  assert.equal(lensesOf(read).includes(num(first)), false, 'failed twice: replaced');
  assert.deepEqual(JSON.parse(ns().filter((a) => a.label === first)[1]?.words ?? '{}').failed_check, { code: 'weaker_fit_not_one_paragraph' });
  assert.equal(lensesOf(read).length, 3);
  // Two paragraphs in two dreams are not one paragraph.
  const both = block(first, 'reading', [{ dream: 1, span: 'a door', text: `x "a door" ${tag(first)}.` }, { dream: 2, span: 'a boat', text: `y "a boat" ${tag(first)}.` }]);
  const split = night({ K: [rank(rows)], N: { [first]: [both, block(first)] } });
  await readLive(split.ask, request(), ctx());
  assert.deepEqual(JSON.parse(split.ns().filter((a) => a.label === first)[1]?.words ?? '{}').failed_check, { code: 'weaker_fit_not_one_paragraph' });
  // Two paragraphs in the image's dream are over the budget, which is one.
  const twice = night({ K: [rank(rows)], N: { [first]: [long(first), block(first)] } });
  const fine = await readLive(twice.ask, request(), ctx());
  assert.deepEqual(JSON.parse(twice.ns().filter((a) => a.label === first)[1]?.words ?? '{}').failed_check, { code: 'paragraphs_over_the_budget' });
  assert.ok(lensesOf(fine).includes(num(first)));
});

// ---- the speculation floor

test('a floor phrase outside a quotation fails; inside one it stands', async () => {
  const phrase = 'you seem';
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const said = block('L1', 'reading', [{ dream: 1, span: 'a door', text: 'reads "a door" and You Seem steady [L1].' }]);
  const quoted = block('L2', 'reading', [{ dream: 1, span: 'a door', text: 'reads "a door", "you seem" being the span [L2].' }]);
  const curly = block('L3', 'reading', [{ dream: 1, span: 'a door', text: 'reads “a door”, “you seem” being the span [L3].' }]);
  const { ask, ns } = night({ K: [rank(rows)], N: { L1: [said, block('L1')], L2: [quoted], L3: [curly] } });
  const read = await readLive(ask, request(), ctx([], [], [phrase]));
  assert.deepEqual(JSON.parse(ns().filter((a) => a.label === 'L1')[1]?.words ?? '{}').failed_check, { code: 'speculation_outside_a_quotation' });
  assert.deepEqual(lensesOf(read).sort(), [1, 2, 3]);
  assert.equal(ns().filter((a) => a.label === 'L3').length, 1, 'a quotation in curly marks stands');
  // The why-line too.
  const why = night({ K: [rank(rows)], N: { L1: [block('L1', 'reading', undefined, { text: 'on "a door", maybe you [L1].' }), block('L1')] } });
  await readLive(why.ask, request(), ctx([], [], ['maybe you']));
  assert.deepEqual(JSON.parse(why.ns().filter((a) => a.label === 'L1')[1]?.words ?? '{}').failed_check, { code: 'speculation_outside_a_quotation' });
});

// ---- the checks

test('N-check is given the account, the block and the rules', async () => {
  const { ask, asked } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])] });
  await readLive(ask, request(), ctx());
  const words = JSON.parse(asked.find((a) => a.id === 'N-check')?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['account', 'block', 'rules']);
  assert.deepEqual(words.account, [{ dream: 1, text: dreams[0] }, { dream: 2, text: dreams[1] }]);
  assert.equal(words.rules, '[rules N]');
  const one = JSON.parse(asked.find((a) => a.id === 'N-check' && a.label === 'L1')?.words ?? '{}');
  assert.deepEqual(one.block, { kind: 'reading', why: 'on "a door", a [L1].', paragraphs: ['reads "a door" [L1].'] });
});

test('K-check: asked over entries above none; failures become none', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }, { label: 'L3', fit: 'little' }];
  const a = night({ K: [rank(rows)], 'K-check': [JSON.stringify({ fail: [{ label: 'L2', why: 'invented' }] })] });
  const asked = await readLive(a.ask, request(), ctx());
  const check = JSON.parse(a.asked.find((x) => x.id === 'K-check')?.words ?? '{}');
  assert.deepEqual(Object.keys(check), ['account', 'answers', 'entries']);
  assert.deepEqual(check.entries.map((e: { label: string; fit: string; image: string }) => [e.label, e.fit, e.image]), [['L1', 'strong', 'a door'], ['L2', 'some', 'a door'], ['L3', 'little', 'a door']]);
  assert.deepEqual(Object.keys(check.entries[0]), ['label', 'question', 'image', 'fit', 'evidence']);
  assert.equal(check.entries[0].question.startsWith('## 5. Q'), true);
  // L2 is none now: it sits after L3 (little), among the nones.
  const order = orderOf([['L1'], ['L3'], labels.filter((l) => l !== 'L1' && l !== 'L3')]);
  assert.deepEqual([...lensesOf(asked)].sort(), order.slice(0, 3).map(num).sort());
  // Unreadable: nothing dropped.
  const log = logged();
  const b = night({ K: [rank(rows)], 'K-check': ['not json'] });
  const kept = await readLive(b.ask, request(), ctx());
  log.restore();
  assert.deepEqual([...lensesOf(kept)].sort(), orderOf([['L1'], ['L2'], ['L3'], labels.filter((l) => !['L1', 'L2', 'L3'].includes(l))]).slice(0, 3).map(num).sort());
  assert.ok(log.lines.some((l) => l.startsWith('rankingRead 1 1 1 9 0 0 2')), log.lines.join('|'));
  // All none: not asked.
  const c = night({ K: [rank([])] });
  await readLive(c.ask, request(), ctx());
  assert.equal(c.asked.some((x) => x.id === 'K-check'), false);
});

// ---- the shown order, O, the arc

test('the shown order is the seed, never the degree', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }, { label: 'L3', fit: 'little' }];
  const firsts = new Set<number>();
  for (let seed = 0; seed < 8; seed++) {
    const { ask } = night({ K: [rank(rows)] });
    const read = await readLive(ask, request([], state(), seed), ctx());
    const group = lensesOf(read);
    assert.deepEqual(group, shownOrder(orderOf([['L1'], ['L2'], ['L3'], labels.filter((l) => !['L1', 'L2', 'L3'].includes(l))], seed).slice(0, 3), seed), `seed ${seed}`);
    firsts.add(group[0] as number);
  }
  assert.ok(firsts.size > 1, 'it moves with the seed');
});

test("O's sentence stands only from a shown tradition, holding its span", async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const o = (from: string, sentence: string) => JSON.stringify({ diverges: { after_paragraph: 1, from, span: 'a door', sentence } });
  for (const [from, sentence] of [['L9', 'it is "a door".'], ['L1', 'nothing here'], ['L2', 'nothing here']]) {
    const { ask, labelsOf } = night({ K: [rank(rows)], O: [o(from!, sentence!), o(from!, sentence!), o(from!, sentence!)] });
    const read = await readLive(ask, request(), ctx());
    // Six composed (three and the three after them), each checked once; no amended block is checked again.
    assert.equal(labelsOf('N-check').length, 6, `${from} ${sentence}`);
    assert.ok(read.readings.every((r) => /^reads "a door" \[L\d+\]\.$/.test(r.text)));
  }
});

test("O's sentence, kept only when N-check passes again", async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const diverge = (from: string) => JSON.stringify({ diverges: { from, span: 'a door', sentence: `Where ${from} reads "a door" one way.`, after_paragraph: 1 } });
  const first = night({ K: [rank(rows)], O: [diverge('L2'), diverge('L1'), diverge('L1')] });
  const read = await readLive(first.ask, request([], state(), 3), ctx());
  assert.ok(read.readings.some((r) => r.text.includes('Where L')));
  // A passing check on the amended block is a second N-check for that block; saying no drops the sentence.
  const again = night({ K: [rank(rows)], O: [diverge('L2'), diverge('L1'), diverge('L1')], 'N-check': { L1: [pass, no], L2: [pass, no], L3: [pass, no] } });
  const kept = await readLive(again.ask, request([], state(), 3), ctx());
  assert.equal(kept.readings.some((r) => r.text.includes('Where L')), false);
});

test('the arc: two dreams, a night-account tradition ranked first', async () => {
  const rows: Row[] = [{ label: 'L6', fit: 'some' }, { label: 'L7', fit: 'strong' }, { label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }];
  const arc = JSON.stringify({
    why: { spans: [{ dream: 1, span: 'a door' }, { dream: 2, span: 'a boat' }], text: 'on "a door" and "a boat".' },
    text: 'the two sit side by side.',
  });
  // L7 is strong, L6 only some, and L1 and L2 have no account of a night: whatever the seed, the arc is L7's.
  for (let seed = 0; seed < 8; seed++) {
    const { ask } = night({ K: [rank(rows)], P: [arc], 'P-check': [pass] });
    const read = await readLive(ask, request([], state(), seed), ctx([6, 7]));
    const last = read.readings.at(-1);
    assert.equal(last?.kind, 'arc', `seed ${seed}`);
    assert.equal(last?.lens, 7, `seed ${seed}`);
  }
  const none = night({ K: [rank(rows)] });
  assert.equal((await readLive(none.ask, request(), ctx())).readings.some((r) => r.kind === 'arc'), false);
});

test('the arc: a night of one dream has none', async () => {
  const rows: Row[] = [{ label: 'L6', fit: 'strong' }, { label: 'L7', fit: 'strong' }, { label: 'L1', fit: 'strong' }];
  const { ask, asked } = night({ K: [rank(rows)] });
  const read = await readLive(ask, { ...request([], one), dreams: [dreams[0] as string] }, ctx([6, 7]));
  assert.equal(read.readings.some((r) => r.kind === 'arc'), false);
  assert.equal(asked.some((a) => a.id === 'P'), false);
});

test('no arc on a night whose only reading is a decline', async () => {
  const everyone = Object.fromEntries(labels.map((l) => [l, [block(l, 'decline')]]));
  const { ask } = night({ K: [rank([])], N: everyone, P: [] });
  const read = await readLive(ask, request(), ctx(labels.map(num)));
  assert.equal(read.readings.some((r) => r.kind === 'arc'), false);
});

// Life Context Off is honoured (C159-I item 3): a kept sentence, On or Off, reaches no prompt.
test('no prompt holds a kept sentence', async () => {
  const sentence = 'an invented kept sentence';
  const { ask, asked } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])] });
  await readLive(ask, { ...request(), kept: [sentence] }, ctx());
  assert.ok(asked.length > 4);
  assert.equal(asked.some((a) => JSON.stringify(a).includes(sentence)), false);
});

test('Interpret Now: G now, then the ranking', async () => {
  const fresh = state({ markers: null, chosen: null });
  const g = JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }] }] }] });
  const { ask, asked } = night({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], K: [rank([{ label: 'L1', fit: 'strong' }])] });
  const read = await readLive(ask, request([], fresh), ctx());
  assert.equal(asked[0]?.id, 'G');
  assert.equal(lensesOf(read).length, 3);
});

test("the night's seed comes from the phone; none is refused", async () => {
  const { ask, asked } = night({});
  await assert.rejects(readLive(ask, { ...request(), seed: undefined }, ctx()), /no-seed/);
  assert.equal(asked.length, 0);
});

// ---- N's second try

const BAD: [string, Para[] | undefined, Record<string, unknown>][] = [
  ['paragraph_span_not_in_its_dream', [{ dream: 2, span: 'a door', text: 'x "a door"' }], {}],
  ['paragraph_dream_not_in_the_night', [{ dream: 3, span: 'a door', text: 'x "a door"' }], {}],
  ['paragraph_without_its_span', [{ dream: 1, span: 'a door', text: 'no span here' }], {}],
  ['reading_without_a_paragraph', [], {}],
  ['why_dream_not_in_the_night', undefined, { dream: 3 }],
  ['why_span_over_ten_words', undefined, { span: 'a door in the field and then some more of it' }],
  ['why_span_not_in_its_dream', undefined, { span: 'a lighthouse' }],
  ['why_line_without_its_span', undefined, { text: 'a line without it [L1].' }],
];

test("a reading's second try names the failed check, not the words", async () => {
  for (const [code, paragraphs, why] of BAD) {
    const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', 'reading', paragraphs, why), block('L1')] } });
    const read = await readLive(ask, request(), ctx());
    assert.ok(lensesOf(read).includes(1), code);
    const tries = ns().filter((a) => a.label === 'L1').map((a) => JSON.parse(a.words).failed_check);
    assert.deepEqual(tries, [undefined, { code }], code);
  }
  const broken = JSON.stringify({ pass: false, broken: ['[rules N]', 'a door in the field'] });
  const check = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], 'N-check': { L1: [broken, pass] } });
  await readLive(check.ask, request(), ctx());
  assert.deepEqual(JSON.parse(check.ns().filter((a) => a.label === 'L1')[1]?.words ?? '{}').failed_check, { broken: ['[rules N]'] });
});

// ---- the record

test("the night's record: order, degrees, replacements, places, time, numbers only", async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }];
  const order = orderOf([['L1'], ['L2'], labels.filter((l) => l !== 'L1' && l !== 'L2')]);
  const log = logged();
  const { ask } = night({ K: [rank(rows)], N: { [order[1] as string]: [block(order[1] as string, 'decline')] } });
  await readLive(ask, request(), ctx());
  log.restore();
  const line = (name: string) => log.lines.find((l) => l.startsWith(`${name} `)) ?? '';
  assert.equal(line('rankingRead'), 'rankingRead 1 1 0 10 0 0 1');
  assert.equal(line('readingOrder'), `readingOrder ${[...order.map(num), 0, 1, ...Array(10).fill(3)].join(' ')}`);
  // Six composed, three beyond the three offered, each call costing 7: N and N-check twice over, minus the decline's.
  assert.match(line('readingReplaced'), /^readingReplaced 3 \d+ 1$/);
  assert.equal(line('readingEnd'), 'readingEnd 3 0 6 3');
  assert.match(line('readingTimed'), /^readingTimed \d+$/);
  assert.equal(line('readingPlan'), 'readingPlan 3 2 2 -1 1');
  assert.ok(log.lines.every((l) => /^[A-Za-z]+( -?\d+)*$/.test(l)), 'event codes and numbers only');
});
