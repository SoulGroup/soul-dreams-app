// The readings composed at run time (the plan's Part 9; head's messages 54 and 73): K's ranking of all twelve
// traditions by fit over the inventory's images, the order by degree with ties by the night's seed, the top three
// composed at once and a place lost replaced by the next of the order to a ceiling of six, N and N-check. The markers,
// the chain, the depth score, the second paragraph, the divergence (O) and the arc (P) retired at message 73. No model:
// every answer is recorded here, placeholders only (R2). The asker answers by tradition, so what is asked in
// parallel cannot change what a test sees.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { seeded } from '../src/orchestrate.ts';
import { type ReadingEvent, readingObserver, readLive, sectionFive } from '../src/reading-live.ts';
import { block, boat, ctx, door, dreams, judging, labels, logged, night, no, noWith, num, para, type Para, pass, rank, request, type Row, state, t, tag, tailOf, toldOf } from './readings-fake.ts';

/** The order K's ranking gives: by degree, ties by the seed from the labels sorted. */
const orderOf = (groups: string[][], seed = 3): string[] => groups.flatMap((g) => seeded([...g].sort(), seed));
const lensesOf = (read: { readings: { lens: number }[] }): number[] => read.readings.map((r) => r.lens);
const shownOrder = (labelsShown: string[], seed = 3): number[] => seeded([...labelsShown].sort(), seed + 1).map(num);
const REST = labels.filter((l) => !['L1', 'L2', 'L3', 'L4'].includes(l));
const L1 = [{ label: 'L1', fit: 'strong' as const }];
const bad = JSON.stringify({ kind: 'reading' });
const imageOf = (words: string): string => JSON.stringify(tailOf(words)['image']);

test("a lens's section 5 alone, for K", () => {
  const file = ['## 4. V', 'v', '## 5. Q', 'q here', '## 6. T'].join('\n\n');
  assert.equal(sectionFive(file), ['## 5. Q', 'q here'].join('\n\n'));
});

// ---- K: what it is asked and what it is not

test('K is asked once, with the inventory by dream', async () => {
  const field = { word: 'the field', dream: 1 };
  const { ask, asked } = night({ K: [rank([])] });
  await readLive(ask, request([t('it was open')], state({ images: [door, field, boat] })), ctx());
  assert.equal(asked.filter((a) => a.id === 'K').length, 1);
  const k = asked.find((a) => a.id === 'K');
  const words = JSON.parse(k?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['inventory', 'account', 'answers']);
  assert.deepEqual(words.inventory, [{ dream: 1, images: ['a door', 'the field'] }, { dream: 2, images: ['a boat'] }]);
  assert.deepEqual(words.answers, ['it was open']);
  assert.deepEqual(words.account, [{ dream: 1, text: dreams[0] }, { dream: 2, text: dreams[1] }]);
  // Nothing of the round's questions: only what the dreamer said.
  assert.equal(k?.words.includes('[question]'), false);
  assert.equal(k?.more?.blocks?.[0]?.includes('question l11.md'), true);
  // Section 5 alone: not the lens file's other sections.
  assert.equal(k?.more?.blocks?.[0]?.includes('account l11.md'), false);
});

test('K failing twice is the failed reading; a partial ranking fails', async () => {
  const { ask, asked } = night({ K: ['x', JSON.stringify({ ranking: [] })] });
  await assert.rejects(readLive(ask, request(), ctx()), /reading-unreadable/);
  assert.equal(asked.filter((a) => a.id === 'K').length, 2);
  assert.equal(asked.some((a) => a.id === 'N'), false);
});

test("an entry whose evidence is not the dreamer's words is none", async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong', evidence: ['a lighthouse'] }, { label: 'L2', fit: 'strong' }];
  const { ask, asked } = night({ K: [rank(rows)] });
  await readLive(ask, request(), ctx());
  // L2 is the only entry above none; L1 sits among the nones.
  const check = JSON.parse(asked.find((a) => a.id === 'K-check')?.words ?? '{}');
  assert.deepEqual(check.entries.map((e: { label: string }) => e.label), ['L2']);
});

test("evidence may be a word of the dreamer's reply", async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong', evidence: ['the bell rang'] }];
  const { ask, asked } = night({ K: [rank(rows)] });
  await readLive(ask, request([t('the bell rang')]), ctx());
  const check = JSON.parse(asked.find((a) => a.id === 'K-check')?.words ?? '{}');
  assert.deepEqual(check.entries.map((e: { label: string }) => e.label), ['L1']);
});

// ---- no image, and the image a none reads (K's rule_after (0) and (7))

test('no inventory: no K, no N, no reading', async () => {
  for (const none of [state({ chosen: null, images: [] }), state({ chosen: null, images: null })]) {
    const { ask, asked } = night({});
    const log = logged();
    const read = await readLive(ask, request([], none), ctx());
    log.restore();
    assert.equal(log.lines.find((l) => l.startsWith('readingEnd ')), 'readingEnd 0 0 0 0 0', 'no place composed');
    assert.equal(log.lines.find((l) => l.startsWith('readingPlan ')), 'readingPlan 0 3', 'no image, all three weaker');
    assert.deepEqual(read.readings, []);
    assert.equal(asked.length, 0, 'not even K is asked');
  }
});

test('a night with no state at all has no image either', async () => {
  const { ask, asked } = night({});
  const read = await readLive(ask, { lang: 'en', dreams, kept: [], turns: [], seed: 3 }, ctx());
  assert.deepEqual(read.readings, []);
  assert.equal(asked.length, 0);
});

test('a tradition that fits nothing reads state.chosen', async () => {
  const { ask, ns } = night({ K: [rank([])] });
  const read = await readLive(ask, request([], state({ chosen: boat })), ctx());
  assert.equal(ns().length, 3);
  assert.ok(ns().every((a) => imageOf(a.words) === JSON.stringify(boat)));
  // The readings stand in the chosen image's dream: counted from 0, the second dream is 1.
  assert.deepEqual(read.readings.map((r) => r.dream), [1, 1, 1]);
  assert.ok(read.readings.every((r) => r.text.includes('a boat')));
});

test('a chosen image outside the inventory: the stood-out one, or seed', async () => {
  const ghost = { word: 'a ghost', dream: 1 };
  const stood = night({ K: [rank([])] });
  await readLive(stood.ask, request([], state({ chosen: ghost, judged: [judging(boat)] })), ctx());
  assert.ok(stood.ns().every((a) => imageOf(a.words) === JSON.stringify(boat)));
  const unset = night({ K: [rank([])] });
  await readLive(unset.ask, request([], state({ chosen: null, judged: [judging(door)] })), ctx());
  assert.ok(unset.ns().every((a) => imageOf(a.words) === JSON.stringify(door)));
  // state.chosen outranks what stood out.
  const set = night({ K: [rank([])] });
  await readLive(set.ask, request([], state({ chosen: boat, judged: [judging(door)] })), ctx());
  assert.ok(set.ns().every((a) => imageOf(a.words) === JSON.stringify(boat)));
  // Nothing stood out: the night's seed picks among the inventory's, whichever the seed.
  const seen = new Set<string>();
  for (let seed = 0; seed < 10; seed++) {
    const { ask, ns } = night({ K: [rank([])] });
    await readLive(ask, request([], state({ chosen: null }), seed), ctx());
    const want = seeded([door, boat], seed)[0];
    assert.ok(ns().every((a) => imageOf(a.words) === JSON.stringify(want)), `seed ${seed}`);
    seen.add((want as { word: string }).word);
  }
  assert.equal(seen.size, 2, 'the seed decides which image');
});

test('a tradition K names reads its own image', async () => {
  const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong', image: boat, evidence: ['a boat on the sea'] }])] });
  await readLive(ask, request([], state({ chosen: door })), ctx());
  assert.deepEqual(tailOf(ns().find((a) => a.label === 'L1')?.words ?? '{}')['image'], boat);
  assert.deepEqual(tailOf(ns().find((a) => a.label !== 'L1')?.words ?? '{}')['image'], door);
});

test('Interpret Now: the readings stand on the inventory, K first', async () => {
  const { ask, asked } = night({ K: [rank(L1)] });
  const read = await readLive(ask, request([], state({ shape: null })), ctx());
  assert.equal(asked[0]?.id, 'K');
  assert.equal(read.readings.length, 3);
  assert.deepEqual([...new Set(asked.map((a) => a.id))].sort(), ['K', 'K-check', 'N', 'N-check']);
});

// ---- the order, the three

test('three readings: strong first, then some, ties by the seed', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'some' }, { label: 'L4', fit: 'little' }];
  for (const seed of [0, 1, 3, 5]) {
    const { ask, ns } = night({ K: [rank(rows)] });
    const read = await readLive(ask, request([], state(), seed), ctx());
    const expect = orderOf([['L1', 'L2'], ['L3'], ['L4'], REST], seed);
    assert.deepEqual([...lensesOf(read)].sort(), expect.slice(0, 3).map(num).sort(), `seed ${seed}`);
    assert.equal(lensesOf(read).length, 3);
    // The three offered and nothing else: nothing is composed speculatively (D195).
    assert.deepEqual(ns().map((a) => a.label).sort(), expect.slice(0, 3).sort(), `seed ${seed}`);
  }
});

test('a night K finds nothing in has three weaker readings', async () => {
  const { ask, ns } = night({ K: [rank([])] });
  const read = await readLive(ask, request(), ctx());
  assert.equal(lensesOf(read).length, 3);
  const tails = ns().map((a) => tailOf(a.words) as { weaker_fit: boolean; image: { word: string } });
  assert.ok(tails.every((w) => w.weaker_fit === true));
  assert.ok(tails.every((w) => w.image.word === 'a door'));
  assert.equal(ns().length, 3);
});

test('the rounds never change the count of readings', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'strong' }];
  for (const turns of [[], [t('the bell')], [t('the bell'), t('open'), t('wide')]]) {
    const { ask } = night({ K: [rank(rows)] });
    assert.equal(lensesOf(await readLive(ask, request(turns), ctx())).length, 3);
  }
});

test('weaker fits: little, none and replacements; not strong or some', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }, { label: 'L3', fit: 'little' }];
  const order = orderOf([['L1'], ['L2'], ['L3'], labels.filter((l) => !['L1', 'L2', 'L3'].includes(l))]);
  // L1 is lost: the fourth of the order is composed in its place, and is a weaker fit whatever its degree.
  const { ask, ns } = night({ K: [rank(rows)], N: { L1: [bad, bad] } });
  await readLive(ask, request(), ctx());
  const weaker = Object.fromEntries(ns().map((a) => [a.label, tailOf(a.words)['weaker_fit']]));
  assert.deepEqual([weaker['L1'], weaker['L2'], weaker['L3'], weaker[order[3] as string]], [false, false, true, true]);
  // A strong fit beyond the three is a replacement too, and weaker for it.
  const four = ['L1', 'L2', 'L3', 'L4'];
  const names = orderOf([four, labels.filter((l) => !four.includes(l))]);
  const many = night({ K: [rank(four.map((label) => ({ label, fit: 'strong' as const })))], N: { [names[0] as string]: [bad, bad] } });
  await readLive(many.ask, request(), ctx());
  const flags = Object.fromEntries(many.ns().map((a) => [a.label, tailOf(a.words)['weaker_fit']]));
  assert.deepEqual(names.slice(0, 4).map((l) => flags[l]), [false, false, false, true]);
});

test('needs never drop a tradition; N is told what to avoid', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong', needs: ['station', 'history'] }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'strong' }];
  const { ask, ns } = night({ K: [rank(rows)] });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), [1, 2, 3]);
  assert.deepEqual(JSON.parse(ns().find((a) => a.label === 'L1')?.words ?? '{}').needs_not_told, ['station', 'history']);
  assert.deepEqual(JSON.parse(ns().find((a) => a.label === 'L2')?.words ?? '{}').needs_not_told, []);
});

test("N's request: weaker fit, needs, image, account, what returns; no budget", async () => {
  const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong', image: boat, evidence: ['a boat on the sea'] }])] });
  const returning = [{ word: 'fox', dates: ['31 January'] }];
  await readLive(ask, { ...request(), returning }, ctx());
  const first = ns().find((a) => a.label === 'L1');
  const words = JSON.parse(first?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['weaker_fit', 'needs_not_told', 'image', 'account', 'returning']);
  assert.deepEqual(words.image, { word: 'a boat', dream: 2 });
  assert.deepEqual(words.returning, returning);
  assert.deepEqual(Object.keys(first?.more ?? {}), ['blocks'], 'no fills: the length and the second paragraph retired');
  assert.equal(first?.more?.blocks?.[0]?.startsWith('L1\n\n'), true);
});

// ---- replacements: by the order alone

// K's rule_after (3) to (5) (D195): the three at once; a place lost is replaced by the next, composed only then; the
// readings shown are the first three of the order that passed, whichever came back first.
const six: Row[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((label) => ({ label, fit: 'strong' as const }));
const sixOrder = orderOf([['L1', 'L2', 'L3', 'L4', 'L5', 'L6'], labels.filter((l) => !['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].includes(l))]);

test('the top three are composed and nothing more where they pass', async () => {
  const { ask, ns } = night({ K: [rank(six)] });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(ns().map((a) => a.label).sort(), sixOrder.slice(0, 3).sort());
  assert.deepEqual(lensesOf(read).sort(), sixOrder.slice(0, 3).map(num).sort());
});

test('a place lost is replaced by the next, composed only after', async () => {
  const lost = sixOrder[1] as string;
  const { ask, ns } = night({ K: [rank(six)], N: { [lost]: [bad, bad] }, delay: { [sixOrder[0] as string]: 40, [sixOrder[2] as string]: 40 } });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), [0, 2, 3].map((i) => num(sixOrder[i] as string)).sort());
  assert.deepEqual([...new Set(ns().map((a) => a.label))].sort(), sixOrder.slice(0, 4).sort());
  assert.equal(ns().filter((a) => a.label === lost).length, 2, 'its one recomposition, no more');
  // The fourth was asked after the lost place's second try, not with the first three.
  const asks = ns().map((a) => a.label);
  assert.ok(asks.lastIndexOf(lost) < asks.indexOf(sixOrder[3] as string));
});

test('two lost: each replaced by the next of the order', async () => {
  const [a, b] = sixOrder as [string, string];
  const { ask, ns } = night({ K: [rank(six)], N: { [a]: [bad, bad], [b]: [bad, bad] } });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), sixOrder.slice(2, 5).map(num).sort());
  assert.deepEqual([...new Set(ns().map((x) => x.label))].sort(), sixOrder.slice(0, 5).sort());
});

test('the same, whatever order the answers come back in', async () => {
  const shown = new Set<string>();
  for (const delays of [[0, 10, 20, 30, 40, 50], [50, 40, 30, 20, 10, 0], [20, 0, 40, 10, 30, 5]]) {
    const { ask } = night({
      K: [rank(six)],
      N: { [sixOrder[1] as string]: [bad, bad] },
      delay: Object.fromEntries(sixOrder.slice(0, 6).map((n, i) => [n, delays[i] ?? 0])),
    });
    shown.add(lensesOf(await readLive(ask, request(), ctx())).sort().join());
  }
  assert.equal(shown.size, 1, 'one result however the answers came');
});

test('a reading failing its checks twice is replaced', async () => {
  const lost = sixOrder[0] as string;
  const { ask, ns } = night({ K: [rank(six)], N: { [lost]: [bad, bad] } });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), sixOrder.slice(1, 4).map(num).sort());
  assert.equal(ns().filter((a) => a.label === lost).length, 2);
});

test('the ceiling: six composed, fewer than three passed', async () => {
  const passing = [sixOrder[1] as string, sixOrder[4] as string];
  const lostAll = Object.fromEntries(sixOrder.filter((l) => !passing.includes(l)).map((l) => [l, [bad, bad]]));
  const log = logged();
  const { ask, ns } = night({ K: [rank(six)], N: lostAll });
  const read = await readLive(ask, request(), ctx());
  log.restore();
  assert.deepEqual(lensesOf(read).sort(), passing.map(num).sort());
  assert.deepEqual([...new Set(ns().map((a) => a.label))].sort(), sixOrder.slice(0, 6).sort(), 'no seventh');
  assert.equal(ns().length, 10, 'two tries for each lost place, one for each that passed');
  assert.ok(log.lines.some((l) => l.startsWith('readingEnd 2 6 3 1 ')), log.lines.join('|'));
});

test('none passed: no reading, and only the steps that remain asked', async () => {
  const everyone = Object.fromEntries(labels.map((l) => [l, [bad, bad]]));
  const { ask, ns, asked } = night({ K: [rank([])], N: everyone });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().length, 12, 'six places, two tries each');
  assert.deepEqual(read.readings, []);
  assert.deepEqual([...new Set(asked.map((a) => a.id))], ['K', 'N']);
});

test('N-check saying no twice loses the place', async () => {
  const lost = sixOrder[0] as string;
  const { ask, ns } = night({ K: [rank(six)], 'N-check': { [lost]: [no, no] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().filter((a) => a.label === lost).length, 2);
  assert.deepEqual(lensesOf(read).sort(), sixOrder.slice(1, 4).map(num).sort());
});

test('a thrown error beyond the three is a failed place', async () => {
  const names = sixOrder;
  // The first is lost, so the fourth is composed in its place, and it throws: that place is lost, the fifth follows.
  const late = night({ K: [rank(six)], N: { [names[0] as string]: [bad, bad], [names[3] as string]: [new Error('invented failure')] } });
  const read = await readLive(late.ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), [1, 2, 4].map((i) => num(names[i] as string)).sort());
  const early = night({ K: [rank(six)], N: { [names[0] as string]: [new Error('invented failure')] } });
  await assert.rejects(readLive(early.ask, request(), ctx()), /invented failure/);
});

test('the time logged includes the slowest N', async () => {
  const log = logged();
  const { ask } = night({ K: [rank(L1)], delay: { L1: 60 } });
  await readLive(ask, request(), ctx());
  log.restore();
  const ms = Number((log.lines.find((l) => l.startsWith('readingTimed ')) ?? '').split(' ')[1]);
  assert.ok(ms >= 60, `${ms}`);
});

test("the night's seed comes from the phone; none is refused", async () => {
  const { ask, asked } = night({});
  await assert.rejects(readLive(ask, { ...request(), seed: undefined }, ctx()), /no-seed/);
  assert.equal(asked.length, 0);
});

// ---- what a reading is: its paragraphs, its dream, its hidden concepts

test('a reading: kind reading, no why, no second, no arc', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'some' }];
  const { ask } = night({ K: [rank(rows)] });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(Object.keys(read).sort(), ['band', 'readings', 'usage']);
  assert.deepEqual(read.band, { press: null, series: null });
  assert.equal(read.readings.length, 3);
  assert.ok(read.readings.every((r) => r.kind === 'reading' && r.why === null));
  // The default block speaks in the first dream: counted from 0 it is 0, never 1.
  assert.deepEqual(read.readings.map((r) => r.dream), [0, 0, 0]);
});

test('a reading names its dream from its grounding, counted from 0', async () => {
  const { ask } = night({ K: [rank([{ label: 'L1', fit: 'strong', image: boat, evidence: ['a boat on the sea'] }])] });
  const read = await readLive(ask, request(), ctx());
  assert.equal(read.readings.find((r) => r.lens === 1)?.dream, 1);
});

test('any number of paragraphs stands, a weaker fit too', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'little' }, { label: 'L2', fit: 'little' }, { label: 'L3', fit: 'little' }];
  const first = orderOf([['L1', 'L2', 'L3'], labels.filter((l) => !['L1', 'L2', 'L3'].includes(l))])[0] as string;
  const long = block(first, [{ text: `one "a door" ${tag(first)}.` }, { text: 'two.' }, { text: 'three.' }]);
  const { ask, ns } = night({ K: [rank(rows)], N: { [first]: [long] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().filter((a) => a.label === first).length, 1, 'composed once: nothing refused');
  assert.equal(read.readings.find((r) => r.lens === num(first))?.text, `one "a door" ${tag(first)}.\n\ntwo.\n\nthree.`);
});

test('a reading carries its concepts by name, hidden', async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const listed = [{ tradition: 'L1', name: 'shadow' }, { tradition: 'L1', name: 'the threshold' }];
  const text = para('reads "a door", the shadow and the threshold [L1].');
  const { ask } = night({ K: [rank(rows)], N: { L1: [block('L1', text, {}, listed)] } });
  const read = await readLive(ask, request(), ctx());
  assert.deepEqual(read.readings.find((r) => r.lens === 1)?.concepts, ['shadow', 'the threshold']);
  assert.deepEqual(read.readings.find((r) => r.lens === 2)?.concepts, []);
  assert.equal(JSON.stringify(read.readings).includes('grounding'), false, 'the grounding is never kept');
});

// ---- the checks

test('N-check is given the account, what returns, the block, the rules', async () => {
  const returning = [{ word: 'a door', dates: ['4 March'] }];
  const { ask, asked } = night({ K: [rank(L1)] });
  await readLive(ask, { ...request(), returning }, ctx());
  const words = JSON.parse(asked.find((a) => a.id === 'N-check')?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['account', 'weaker_fit', 'returning', 'concepts', 'block', 'rules']);
  assert.equal(words.weaker_fit, false);
  assert.deepEqual(words.account, [{ dream: 1, text: dreams[0] }, { dream: 2, text: dreams[1] }]);
  assert.deepEqual(words.returning, returning);
  assert.equal(words.rules, '[rules N]');
  const one = JSON.parse(asked.find((a) => a.id === 'N-check' && a.label === 'L1')?.words ?? '{}');
  assert.deepEqual(one.block, { paragraphs: ['reads "a door" [L1].'] });
});

test("N-check is given the reading's concepts and its tradition's account", async () => {
  const shadow = [{ tradition: 'L1', name: 'shadow' }];
  const { ask, asked } = night({ K: [rank(L1)], N: { L1: [block('L1', para('reads "a door" and the shadow [L1].'), {}, shadow)] } });
  await readLive(ask, request(), ctx());
  const check = asked.find((a) => a.id === 'N-check');
  assert.deepEqual(JSON.parse(check?.words ?? '{}').concepts, shadow);
  // Its fixed user block: the lens's sections 3 and 4, under its label, and no other section.
  const blocks = check?.more?.blocks ?? [];
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0]?.startsWith('L1\n\n## 3.'), true);
  assert.equal(blocks[0]?.includes('words '), true);
  assert.equal(blocks[0]?.includes('## 5.'), false);
});

test('K-check: asked over entries above none; failures become none', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }, { label: 'L3', fit: 'little' }];
  const a = night({ K: [rank(rows)], 'K-check': [JSON.stringify({ fail: [{ label: 'L2', why: 'invented' }] })] });
  const asked = await readLive(a.ask, request(), ctx());
  const check = JSON.parse(a.asked.find((x) => x.id === 'K-check')?.words ?? '{}');
  assert.deepEqual(Object.keys(check), ['account', 'answers', 'entries']);
  assert.deepEqual(check.entries.map((e: { label: string; fit: string; image: unknown }) => [e.label, e.fit, e.image]), [['L1', 'strong', { word: 'a door', dream: 1 }], ['L2', 'some', { word: 'a door', dream: 1 }], ['L3', 'little', { word: 'a door', dream: 1 }]]);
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

// ---- N's exact check, one code each (steps.json, N's exact_check): what a second try is told

/** N's second try's words after [first] was refused, for tradition L1 (the one tradition K named), or null where it was not told. */
const secondTold = async (first: string, over: Record<string, unknown> = {}, extras: Record<string, unknown> = {}, floors: Parameters<typeof ctx>[0] = {}): Promise<string[] | null> => {
  const { ask, ns } = night({ K: [rank(L1)], N: { L1: [first, block('L1')] } });
  await readLive(ask, { ...request(), ...over }, ctx(floors, extras));
  return toldOf(ns().filter((a) => a.label === 'L1')[1]?.words ?? '');
};
const said = (text: string): string => block('L1', para(text));

test('N refused for its shape: not the output', async () => {
  const stale = [
    JSON.stringify({ kind: 'reading' }),
    JSON.stringify({ why: { dream: 1, marker: 'a', span: 'a door', term: 't', text: 'on "a door".' }, paragraphs: [{ dream: 1, span: 'a door', text: 'reads "a door".' }] }),
    block('L1', undefined, { marker: 'a' }),
    block('L1', undefined, { span: ' ' }),
    block('L1', [{ dream: 1, span: 'a door', text: 'reads "a door" [L1].' }] as unknown as Para[]),
    block('L1', [{ text: ' ' }]),
    block('L1', undefined, {}, [], { sources: 'none' }),
    block('L1', undefined, {}, [], { second: 1 }),
    JSON.stringify({ ...JSON.parse(block('L1')), concepts: 'none' }),
    JSON.stringify({ ...JSON.parse(block('L1')), concepts: [{ tradition: 'L1' }] }),
    JSON.stringify({ ...JSON.parse(block('L1')), concepts: [{ tradition: 'L1', name: 'shadow', extra: 'x' }] }),
    JSON.stringify({ ...JSON.parse(block('L1')), returning: [{ word: 'a door' }] }),
    JSON.stringify({ ...JSON.parse(block('L1')), paragraphs: 'text' }),
  ];
  for (const first of stale) assert.deepEqual(await secondTold(first, { returning: [{ word: 'a door', dates: ['4 March'] }] }), ['not_the_output'], first);
});

test("the grounding: the image's dream, a span from its dream", async () => {
  // D209 (head's message 61, item 2): the recorded words it stands on, verified verbatim against the account. The
  // image is the door, in the first dream: any words of that dream stand, whether or not they hold the image's word.
  assert.deepEqual(await secondTold(block('L1', undefined, { dream: 2 })), ['grounding_dream_not_the_images']);
  assert.deepEqual(await secondTold(block('L1', undefined, { dream: 3 })), ['grounding_dream_not_the_images']);
  assert.deepEqual(await secondTold(block('L1', undefined, { span: 'a lighthouse' })), ['grounding_span_not_in_its_dream']);
  assert.deepEqual(await secondTold(block('L1', undefined, { span: 'a boat' })), ['grounding_span_not_in_its_dream'], 'a span of the other dream');
  assert.equal(await secondTold(block('L1', undefined, { span: 'the field' })), null, 'in the dream, beside the image');
  assert.equal(await secondTold(block('L1', undefined, { span: 'a door in the field' })), null, 'wider than the image');
  // Never required in the text, and a part of the image's own words stands.
  assert.equal(await secondTold(block('L1', undefined, { span: 'door' })), null);
});

test('the grounding follows the image K named, in another dream', async () => {
  const boatRow: Row = { label: 'L1', fit: 'strong', image: boat, evidence: ['a boat on the sea'] };
  const grounded = block('L1', undefined, {}, [], {}, boat);
  const ok = night({ K: [rank([boatRow])], N: { L1: [grounded] } });
  await readLive(ok.ask, request(), ctx());
  assert.equal(ok.ns().filter((a) => a.label === 'L1').length, 1);
  // The door's grounding for a boat's night: the dream is not the image's.
  const wrong = night({ K: [rank([boatRow])], N: { L1: [block('L1', para('reads "a boat" [L1].')), grounded] } });
  await readLive(wrong.ask, request(), ctx());
  assert.deepEqual(toldOf(wrong.ns().filter((a) => a.label === 'L1')[1]?.words ?? ''), ['grounding_dream_not_the_images']);
});

test('N refused for its paragraphs, its sources and the image unnamed', async () => {
  assert.deepEqual(await secondTold(block('L1', [])), ['reading_without_a_paragraph']);
  assert.deepEqual(await secondTold(block('L1', undefined, {}, [], { sources: [{ passage: 'invented' }] })), ['sources_not_empty']);
  assert.deepEqual(await secondTold(said('a gate stands in "the field" [L1].')), ['image_not_named_in_the_text']);
  // Named in any paragraph, in or out of quotation marks, as a whole word or its possessive; not a plural.
  const later = block('L1', [{ text: 'a gate [L1].' }, { text: 'then a door stands open [L1].' }]);
  assert.equal(await secondTold(later), null, 'the second paragraph names it');
  for (const [text, passes] of [["reads a door's open side [L1].", true], ['reads A DOOR open [L1].', true], ['reads a doors open [L1].', false], ['reads "a door" [L1].', true]] as [string, boolean][]) {
    assert.deepEqual(await secondTold(said(text)), passes ? null : ['image_not_named_in_the_text'], text);
  }
});

test("a quotation is the account's, or a kept sentence's", async () => {
  assert.deepEqual(await secondTold(said('a door and "a window" [L1].')), ['quotation_not_in_the_account']);
  assert.deepEqual(await secondTold(said('a door and "a window" [L1].'), { dreams: ['a door in the field, a window', dreams[1]] }), null, 'in the account');
  // Curly marks are quotations too.
  assert.deepEqual(await secondTold(said('a door and \u201ca window\u201d [L1].')), ['quotation_not_in_the_account']);
  // The answers are not the account: a quotation from a reply is refused.
  assert.deepEqual(await secondTold(said('a door and "a window" [L1].'), { turns: [t('a window')] }), ['quotation_not_in_the_account']);
});

// The floors (steps.json, `floors`): QUESTION, FIRST_PERSON, PICTURE and RANKING, each outside quotation marks, each
// its own code. A phrase inside quotation marks is the dreamer's, and stands.
test("a question mark outside a quotation is refused, the dreamer's stands", async () => {
  assert.deepEqual(await secondTold(said('reads "a door", and then? [L1].')), ['question_outside_a_quotation']);
  assert.deepEqual(await secondTold(said('reads "a door"? [L1].')), ['question_outside_a_quotation'], 'after the mark, not in it');
  const asked = { dreams: ['a door in the field, who is there?', dreams[1]] };
  assert.deepEqual(await secondTold(said('reads "a door" beside "who is there?" [L1].'), asked), null);
  assert.deepEqual(await secondTold(said('reads "a door" beside \u201cwho is there?\u201d [L1].'), asked), null);
});

test('the first-person floor holds a reading; an inventory word is exempt', async () => {
  const floors = { firstPerson: { exact: ['I'], anyCase: ['field', 'boat'] } };
  const cases: [string, boolean][] = [
    ['I read "a door" [L1].', false],
    ['i read "a door" [L1].', true],
    ['reads "a door" in the Field [L1].', false],
    ['reads "a door" in "the field" [L1].', true],
    ['reads "a door" beside the boat [L1].', true],
  ];
  for (const [text, passes] of cases) {
    assert.deepEqual(await secondTold(said(text), {}, {}, floors), passes ? null : ['first_person_outside_a_quotation'], text);
  }
  const mine = { dreams: ['a door in the field, I ran', dreams[1]] };
  assert.deepEqual(await secondTold(said('reads "a door" and "I ran" [L1].'), mine), null, "quoted: the dreamer's own");
});

test('the picture and the ranking floors hold outside quotation marks', async () => {
  assert.deepEqual(await secondTold(said('reads "a door" and you seem to wait [L1].')), ['picture_outside_a_quotation']);
  assert.deepEqual(await secondTold(said('reads "a door" and YOU SEEM to wait [L1].')), ['picture_outside_a_quotation'], 'any case');
  assert.deepEqual(await secondTold(said('reads "a door"; it may fit better [L1].')), ['ranking_outside_a_quotation']);
  const spoken = { dreams: ['a door in the field, you seem small, fit better', dreams[1]] };
  for (const text of ['reads "a door" and "you seem small" [L1].', 'reads "a door" and \u201cyou seem small\u201d [L1].', 'reads "a door" and "fit better" [L1].']) {
    assert.deepEqual(await secondTold(said(text), spoken), null, text);
  }
  // Whole words: a floor phrase inside a longer word is not the phrase.
  assert.deepEqual(await secondTold(said('reads "a door" and the unfit betterment [L1].')), null);
  // The floors are the table's own: with none set, nothing is refused.
  assert.deepEqual(await secondTold(said('reads "a door" and you seem to wait [L1].'), {}, {}, { picture: [], ranking: [] }), null);
});

// Head's messages 63 and 64: the concepts. Each is listed in the hidden field; its name stands in the text, never
// directly after "your", of this tradition; nothing of it is shown.
test('a concept: named in the text, this tradition, not after "your"', async () => {
  const shadow = [{ tradition: 'L1', name: 'shadow' }];
  const cases: [string, string, string, { tradition: string; name: string }[]][] = [
    ['concept_name_not_in_the_text', 'a name the text lacks', 'reads "a door" with no more [L1].', shadow],
    ['concept_after_your', 'directly after "your"', 'reads "a door" and your Shadow [L1].', shadow],
    ['concept_tradition_not_this_lens', 'another tradition', 'reads "a door" and the shadow [L1].', [{ tradition: 'L2', name: 'shadow' }]],
  ];
  for (const [code, what, text, concepts] of cases) {
    assert.deepEqual(await secondTold(block('L1', para(text), {}, concepts)), [code], what);
  }
  assert.equal(await secondTold(block('L1', para('reads "a door" and the Shadow [L1].'), {}, shadow)), null);
  // A quotation after "your" is the dreamer's: it stands.
  const yours = { dreams: ['a door in the field, your shadow fell', dreams[1]] };
  assert.equal(await secondTold(block('L1', para('reads "a door" and the Shadow near "your shadow fell" [L1].'), {}, shadow), yours), null);
});

test('a concept tradition by its label, however the model spells it', async () => {
  const spelled = [{ tradition: ' l1 ', name: 'shadow' }];
  const { ask, asked } = night({ K: [rank(L1)], N: { L1: [block('L1', para('reads "a door" and the shadow [L1].'), {}, spelled)] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(lensesOf(read).includes(1), true);
  assert.deepEqual(JSON.parse(asked.find((a) => a.id === 'N-check')?.words ?? '{}').concepts, [{ tradition: 'L1', name: 'shadow' }]);
});

// Head's message 72 item 2: kept words go to N and N-check alone, only when sent, and always as the last block.
const KEPT = [{ text: 'My aunt died in September.', date: '3 December' }];
const KEPT_CTX = { kept: { instruction: '[N kept words]', rules: ' N28 [kept rules]' } };

test('kept words reach N and N-check alone, never another step', async () => {
  const { ask, asked } = night({ K: [rank(L1)] });
  await readLive(ask, { ...request(), kept: KEPT }, ctx({}, KEPT_CTX));
  assert.ok(asked.length > 4);
  for (const a of asked) {
    const holds = JSON.stringify(a).includes(KEPT[0]?.text ?? 'x');
    assert.equal(holds, a.id === 'N' || a.id === 'N-check', a.id);
  }
});

test('kept words in N: the instruction beside, the sentences last', async () => {
  const { ask, ns } = night({ K: [rank(L1)] });
  await readLive(ask, { ...request(), kept: KEPT, returning: [{ word: 'fox', dates: ['31 January'] }] }, ctx({}, KEPT_CTX));
  const n = ns()[0];
  assert.deepEqual(n?.more?.system, ['[N kept words]']);
  const tail = tailOf(n?.words ?? '{}');
  assert.equal(Object.keys(tail).at(-1), 'kept');
  assert.deepEqual(tail['kept'], KEPT);
  assert.deepEqual(tail['returning'], [{ word: 'fox', dates: ['31 January'] }]);
});

test('no kept words sent: no instruction, no block, none in N-check', async () => {
  const { ask, asked } = night({ K: [rank(L1)] });
  await readLive(ask, { ...request(), kept: [] }, ctx({}, KEPT_CTX));
  for (const a of asked) {
    assert.equal(a.more?.system, undefined, a.id);
    assert.equal(a.words.includes('"kept"'), false, a.id);
  }
  const check = JSON.parse(asked.find((a) => a.id === 'N-check')?.words ?? '{}');
  assert.equal(check.rules.includes('N28'), false);
  assert.equal('kept' in check, false);
});

test('N-check gets N28 to N30 and the kept sentences', async () => {
  const { ask, asked } = night({ K: [rank(L1)] });
  await readLive(ask, { ...request(), kept: KEPT }, ctx({}, KEPT_CTX));
  const check = JSON.parse(asked.find((a) => a.id === 'N-check')?.words ?? '{}');
  assert.equal(check.rules, '[rules N] N28 [kept rules]');
  assert.deepEqual(check.kept, KEPT);
});

test("what returns is the phone's own; the text may omit it", async () => {
  const returning = [{ word: 'a door', dates: ['4 March'] }];
  const plain = said('reads "a door" [L1].');
  const named = block('L1', undefined, {}, [], { returning: [{ word: 'a door', date: '4 March' }] });
  assert.equal(await secondTold(named, { returning }), null, "the phone's, though the text says nothing of it");
  const other = block('L1', undefined, {}, [], { returning: [{ word: 'a door', date: '5 March' }] });
  assert.deepEqual(await secondTold(other, { returning }), ['returning_not_the_phones']);
  const stranger = block('L1', undefined, {}, [], { returning: [{ word: 'a boat', date: '4 March' }] });
  assert.deepEqual(await secondTold(stranger, { returning }), ['returning_not_the_phones']);
  assert.deepEqual(await secondTold(named, { returning: [] }), ['returning_not_the_phones'], 'the phone sent none');
  // Listing none stands where the phone sent some: the text may leave them out.
  assert.equal(await secondTold(plain, { returning }), null);
});

test('kept words as the kept-words check holds them', async () => {
  const quoted = block('L1', para('On 3 December, "My aunt died in September." ' + 'sits beside "a door" [L1].'), {}, [], { kept_quotes: KEPT });
  assert.equal(await secondTold(quoted, { kept: KEPT }, KEPT_CTX), null, 'a kept sentence quoted with its date, listed');
  assert.deepEqual(await secondTold(quoted, { kept: [] }), ['quotation_not_in_the_account'], "none were sent: the quotation is not the night's");
  const listedOnly = block('L1', undefined, {}, [], { kept_quotes: KEPT });
  assert.deepEqual(await secondTold(listedOnly, { kept: [] }), ['kept_quotes_not_the_kept_sentences'], 'listed with none sent');
  const unlisted = said('On 3 December, "My aunt died in September." ' + 'sits beside "a door" [L1].');
  assert.deepEqual(await secondTold(unlisted, { kept: KEPT }, KEPT_CTX), ['kept_sentence_quoted_unlisted']);
  const paraphrase = block('L1', para('"a door" [L1].'), {}, [], { kept_quotes: [{ text: 'My aunt died.', date: '3 December' }] });
  assert.deepEqual(await secondTold(paraphrase, { kept: KEPT }, KEPT_CTX), ['kept_quotes_not_the_kept_sentences']);
});

test("REMEMBERING: refused only with kept words sent, N's own list too", async () => {
  const general = said('Last time, "a door" stood open [L1].');
  assert.deepEqual(await secondTold(general, { kept: KEPT }, KEPT_CTX), ['remembering_outside_a_quotation']);
  assert.equal(await secondTold(general, { kept: [] }, KEPT_CTX), null, 'the check is for kept words');
  // N's own list (rememberingN) holds in N and nowhere else.
  const own = said('You told me "a door" stood open [L1].');
  assert.deepEqual(await secondTold(own, { kept: KEPT }, KEPT_CTX), ['remembering_outside_a_quotation']);
  assert.equal(await secondTold(own, { kept: [] }, KEPT_CTX), null);
  assert.equal(await secondTold(own, { kept: KEPT }, KEPT_CTX, { rememberingN: [] }), null, 'the table sets the list');
  // Inside quotation marks the phrase is the dreamer's.
  const kept = [{ text: 'You told me last time it ended.', date: '3 December' }];
  const quoted = block('L1', para('On 3 December, "You told me last time it ended." ' + 'sits beside "a door" [L1].'), {}, [], { kept_quotes: kept });
  assert.equal(await secondTold(quoted, { kept }, KEPT_CTX), null);
});

// ---- N's second try

test("N-check's refusal: each id and clause, no reason", async () => {
  const check = night({ K: [rank(L1)], 'N-check': { L1: [noWith('N7', 'N1', 'N9', 'N7'), pass] } });
  await readLive(check.ask, request(), ctx());
  const second = check.ns().filter((a) => a.label === 'L1')[1]?.words ?? '';
  // N9 is not in the placeholders' list of clauses: left out. Last in the words, after the night's own.
  assert.deepEqual(toldOf(second), ['N7: clause seven', 'N1: clause one']);
  assert.equal(second.includes('invented reason'), false);
  assert.equal(second.indexOf('"account"') < second.indexOf('AGAIN'), true);
  // No rule named, nothing told: the same words again.
  const bare = night({ K: [rank(L1)], 'N-check': { L1: [JSON.stringify({ pass: false, broken: [] }), pass] } });
  await readLive(bare.ask, request(), ctx());
  const both = bare.ns().filter((a) => a.label === 'L1');
  assert.equal(both[1]?.words, both[0]?.words);
});

// Head's message 63: the grounding is hidden: nothing of it is shown.
test('the grounding is never shown', async () => {
  const { ask, ns } = night({ K: [rank(L1)], N: { L1: [block('L1', undefined, { span: 'door' })] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().filter((a) => a.label === 'L1').length, 1);
  assert.equal(read.readings.find((r) => r.lens === 1)?.text, 'reads "a door" [L1].');
  assert.equal(JSON.stringify(read.readings).includes('span'), false);
  assert.equal(read.readings.every((r) => r.why === null), true);
});

// The Dev diagnosis listens (head's message 58 item 3; message 63): the code of the build's check, or the ids N-check
// named with their reasons; never set in a deployed server.
test('the observer hears the code, or the ids with their reasons', async () => {
  const heard: ReadingEvent[] = [];
  readingObserver.current = (e) => heard.push(e);
  try {
    const { ask } = night({ K: [rank(L1)], N: { L1: [bad, block('L1')] }, 'N-check': { L1: [noWith('N7', 'N1'), pass] } });
    await readLive(ask, request(), ctx());
  } finally {
    readingObserver.current = null;
  }
  const mine = heard.filter((e) => e.at === undefined || e.at.entry.label === 'L1');
  assert.deepEqual(mine[0], { check: 'exact', broken: ['not_the_output'] });
  const refused = heard.find((e) => e.check === 'N-check');
  assert.deepEqual(refused?.broken, ['N7', 'N1']);
  assert.deepEqual(refused?.cited, [{ id: 'N7', reason: 'invented reason' }, { id: 'N1', reason: 'invented reason' }]);
  assert.equal(refused?.at?.reading, 'reads "a door" [L1].');
});

// ---- the record

test("the night's record: order, degrees, replacements, places, time, numbers only", async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }];
  const order = orderOf([['L1'], ['L2'], labels.filter((l) => l !== 'L1' && l !== 'L2')]);
  const log = logged();
  const { ask } = night({ K: [rank(rows)], N: { [order[1] as string]: [bad, bad] } });
  await readLive(ask, request(), ctx());
  log.restore();
  const line = (name: string) => log.lines.find((l) => l.startsWith(`${name} `)) ?? '';
  assert.equal(line('rankingRead'), 'rankingRead 1 1 0 10 0 0 1');
  assert.equal(line('readingOrder'), `readingOrder ${[...order.map(num), 0, 1, ...Array(10).fill(3)].join(' ')}`);
  // Four composed, one beyond the three offered, each call costing 7: a lost place's two tries, then the three that read.
  assert.match(line('readingReplaced'), /^readingReplaced 1 \d+ 1$/);
  // Three shown, four places composed, one replacement, no ceiling, five N calls.
  assert.equal(line('readingEnd'), 'readingEnd 3 4 1 0 5');
  assert.match(line('readingTimed'), /^readingTimed \d+$/);
  // The plan: two images in the inventory, one weaker fit among the first three (the third, a none).
  assert.equal(line('readingPlan'), 'readingPlan 2 1');
  // Each try as the check that refused it: 1 'exact' twice for the lost place, never the rule.
  const tried = log.lines.filter((l) => l.startsWith('readingTried ')).map((l) => l.split(' ').slice(2, 4).join(' '));
  assert.equal(tried.filter((x) => x === '0 1').length >= 1, true);
  assert.equal(log.lines.some((l) => l.startsWith('readingBroken')), false, 'no rule is recorded');
  assert.equal(log.lines.some((l) => l.startsWith('markersPlaced') || l.startsWith('secondParagraphDrawn')), false);
  assert.ok(log.lines.every((l) => /^[A-Za-z]+( -?\d+)*$/.test(l)), 'event codes and numbers only');
});

test('each try that failed is recorded as exact or N-check only', async () => {
  const lost = sixOrder[0] as string;
  const log = logged();
  const { ask } = night({ K: [rank(six)], N: { [lost]: [bad, block(lost)] }, 'N-check': { [lost]: [no] } });
  await readLive(ask, request(), ctx());
  log.restore();
  const mine = log.lines.filter((l) => l.startsWith(`readingTried ${num(lost)} `)).map((l) => l.split(' ')[2] + ' ' + l.split(' ')[3]);
  // The first try failed the build's own check (1), the second N-check's (2): both lost, so the place is lost.
  assert.deepEqual(mine, ['0 1', '1 2']);
});

test('the plan counts the inventory and the weaker fits', async () => {
  const log = logged();
  const rows: Row[] = [{ label: 'L1', fit: 'little' }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'some' }];
  const { ask } = night({ K: [rank(rows)] });
  await readLive(ask, request([], state({ images: [door, boat, { word: 'the field', dream: 1 }] })), ctx());
  log.restore();
  assert.ok(log.lines.includes('readingPlan 3 1'), log.lines.join('|'));
});
