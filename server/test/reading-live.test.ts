// The readings composed at run time (the plan's Part 9; head's message 54): K's ranking of all twelve
// traditions by fit, the order by degree with ties by the night's seed, three readings every night, one N for
// each of the first three and speculatively the next three, a place a decline leaves taken by the next down
// the order and never by which came back first, N and N-check, O, the arc. No model: every answer is recorded
// here, placeholders only (R2). The asker answers by tradition, so what is asked in parallel cannot change
// what a test sees.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chainOrder } from '../src/opening-live.ts';
import { type ReadingEvent, readingObserver, readLive, sectionFive } from '../src/reading-live.ts';
import { seeded } from '../src/orchestrate.ts';
import type { State } from '../src/opening-live.ts';
import type { Turn } from '../src/turns.ts';
import { asking, block, boat, ctx, door, dreams, labels, logged, night, noWith, num, one, pass, no, rank, request, state, t, tag, tailOf, toldOf, type Para, type Row } from './readings-fake.ts';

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
  const turns = [t('round', 'it was open'), t('bridge', 'an invented bridge')];
  const { ask, asked } = night({ K: [rank([])] });
  await readLive(ask, request(turns), ctx());
  assert.equal(asked.filter((a) => a.id === 'K').length, 1);
  const k = asked.find((a) => a.id === 'K');
  const words = JSON.parse(k?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['candidates', 'stood_out', 'account', 'answers']);
  assert.deepEqual(words.stood_out, []);
  assert.deepEqual(words.answers, ['it was open']);
  assert.deepEqual(words.account, [{ dream: 1, text: dreams[0] }, { dream: 2, text: dreams[1] }]);
  assert.equal(words.candidates[0].word, 'a door');
  for (const never of ['an invented bridge']) {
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

test('the depth score sets only the length, never the count', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'strong' }];
  for (const [turns, s] of [[[], one], [[t('round', 'the bell')], asking()]] as [Turn[], State][]) {
    const { ask } = night({ K: [rank(rows)] });
    assert.equal(lensesOf(await readLive(ask, request(turns, s), ctx())).length, 3);
  }
});

test('weaker fits: little, none and replacements; not strong or some', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }, { label: 'L3', fit: 'little' }];
  const order = orderOf([['L1'], ['L2'], ['L3'], labels.filter((l) => !['L1', 'L2', 'L3'].includes(l))]);
  const bad = JSON.stringify({ kind: 'reading' });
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

test("N's request: weaker fit, needs, image with marker, unresolved, account, budget", async () => {
  const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong', image: { word: 'a boat', dream: 2 }, evidence: ['a boat on the sea'] }])] });
  await readLive(ask, request(), ctx());
  const first = ns().find((a) => a.label === 'L1');
  const words = JSON.parse(first?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['weaker_fit', 'needs_not_told', 'image', 'unresolved', 'account', 'returning']);
  assert.deepEqual(words.image, { word: 'a boat', dream: 2, marker: 'b', evidence: 'a boat on the sea' });
  assert.deepEqual(first?.more?.fills, { paragraph_budget: 'len 1', second_paragraph_dream: '2' });
  assert.equal(first?.more?.blocks?.[0]?.startsWith('L1\n\n'), true);
});

// ---- replacements: by the order alone

// K's rule_after (3) to (5) (D195): the three at once; a place lost is replaced by the next, composed only then; the
// readings shown are the first three of the order that passed, whichever came back first.
const six: Row[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((label) => ({ label, fit: 'strong' as const }));
const sixOrder = orderOf([['L1', 'L2', 'L3', 'L4', 'L5', 'L6'], labels.filter((l) => !['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].includes(l))]);
const bad = JSON.stringify({ kind: 'reading' });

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

test('none passed: no reading, no arc, no second paragraph', async () => {
  const everyone = Object.fromEntries(labels.map((l) => [l, [bad, bad]]));
  const { ask, ns, asked } = night({ K: [rank([])], N: everyone, P: [] });
  const read = await readLive(ask, request(), ctx(labels.map(num)));
  assert.equal(ns().length, 12, 'six places, two tries each');
  assert.deepEqual(read.readings, []);
  assert.equal(read.second, null);
  assert.equal(asked.some((a) => a.id === 'P' || a.id === 'O'), false);
});

test('N-check saying no twice loses the place', async () => {
  const lost = sixOrder[0] as string;
  const { ask, ns } = night({ K: [rank(six)], 'N-check': { [lost]: [no, no] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().filter((a) => a.label === lost).length, 2);
  assert.deepEqual(lensesOf(read).sort(), sixOrder.slice(1, 4).map(num).sort());
});

test('the drawn tradition lost: nobody holds the second paragraph', async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const drawn = seeded(['L1', 'L2', 'L3'], 3 + 4)[0] as string;
  const { ask } = night({ K: [rank(rows)], N: { [drawn]: [bad, bad] } });
  const read = await readLive(ask, request([t('round', 'the bell')], asking()), ctx());
  assert.equal(lensesOf(read).includes(num(drawn)), false);
  assert.equal(lensesOf(read).length, 3);
  assert.equal(read.second, null);
});

test('a thrown error beyond the three is a failed place', async () => {
  const names = orderOf([['L1', 'L2', 'L3', 'L4', 'L5', 'L6'], labels.filter((l) => !['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].includes(l))]);
  const rows: Row[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((label) => ({ label, fit: 'strong' as const }));
  // The first is lost, so the fourth is composed in its place, and it throws: that place is lost, the fifth follows.
  const late = night({ K: [rank(rows)], N: { [names[0] as string]: [bad, bad], [names[3] as string]: [new Error('invented failure')] } });
  const read = await readLive(late.ask, request(), ctx());
  assert.deepEqual(lensesOf(read).sort(), [1, 2, 4].map((i) => num(names[i] as string)).sort());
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
  assert.ok(ns().every((a) => (tailOf(a.words)['image'] as { word: string }).word === want));
});

test('no inventory: no K, no N, no reading', async () => {
  for (const none of [state({ markers: [], chosen: null, images: [] }), state({ markers: [], chosen: null, images: null as unknown as State['images'] })]) {
    const { ask, asked } = night({});
    const log = logged();
    const read = await readLive(ask, request([], none), ctx());
    log.restore();
    assert.equal(log.lines.find((l) => l.startsWith('readingEnd ')), 'readingEnd 0 0 0 0 0', 'no place composed');
    assert.deepEqual(read.readings, []);
    assert.equal(read.second, null);
    assert.equal(asked.length, 0);
  }
});

// ---- the second paragraph and the length

const long = (label: string) => block(label, [{ dream: 1, span: 'a door', text: `one "a door" ${tag(label)}.` }, { dream: 1, span: 'a door', text: `two "a door" ${tag(label)}.` }]);

test('score 4 or 5: the seeded draw holds a second paragraph', async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const seen = new Set<string>();
  for (let seed = 0; seed < 8; seed++) {
    const drawn = seeded(['L1', 'L2', 'L3'], seed + 4)[0] as string;
    const { ask, ns } = night({ K: [rank(rows)], N: { [drawn]: [long(drawn)] } });
    const read = await readLive(ask, request([t('round', 'the bell')], asking(), seed), ctx());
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
  const read = await readLive(ask, request([t('round', 'the bell')], asking(), 0), ctx());
  assert.equal(ns().filter((a) => a.label === others[0]).length, 2, 'refused, then composed again');
  assert.equal(read.readings.some((r) => r.text.includes('two "a door"')), false);
  const three = night({ K: [rank(rows)] });
  assert.equal((await readLive(three.ask, request(), ctx())).second, null);
});

// Head's message 54, the second exact test: a score-5 night whose three shown readings are all weaker has no second paragraph.
test('a score-5 night of three weaker fits has no second paragraph', async () => {
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'little' as const }));
  const { ask, ns } = night({ K: [rank(rows)] });
  const read = await readLive(ask, request([t('round', 'the bell')], asking()), ctx());
  assert.equal(read.second, null);
  assert.equal(ns().some((a) => a.more?.fills?.['paragraph_budget'] === 'len 4'), false);
  assert.equal(lensesOf(read).length, 3);
});

test("a weaker fit: one paragraph in its image's dream, never two", async () => {
  const names = orderOf([['L1', 'L2', 'L3'], labels.filter((l) => !['L1', 'L2', 'L3'].includes(l))]);
  const rows: Row[] = [{ label: 'L1', fit: 'little' }, { label: 'L2', fit: 'little' }, { label: 'L3', fit: 'little' }];
  const first = names[0] as string;
  const elsewhere = block(first, [{ dream: 2, span: 'a boat', text: `x "a boat" ${tag(first)}.` }]);
  const { ask, ns } = night({ K: [rank(rows)], N: { [first]: [elsewhere, elsewhere] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().filter((a) => a.label === first).length, 2);
  assert.equal(lensesOf(read).includes(num(first)), false, 'failed twice: replaced');
  assert.deepEqual(toldOf(ns().filter((a) => a.label === first)[1]?.words ?? ''), ['weaker_fit_not_one_paragraph']);
  assert.equal(lensesOf(read).length, 3);
  // Two paragraphs in two dreams are not one paragraph.
  const both = block(first, [{ dream: 1, span: 'a door', text: `x "a door" ${tag(first)}.` }, { dream: 2, span: 'a boat', text: `y "a boat" ${tag(first)}.` }]);
  const split = night({ K: [rank(rows)], N: { [first]: [both, block(first)] } });
  await readLive(split.ask, request(), ctx());
  assert.deepEqual(toldOf(split.ns().filter((a) => a.label === first)[1]?.words ?? ''), ['weaker_fit_not_one_paragraph']);
  // Two paragraphs in the image's dream are over the budget, which is one.
  const twice = night({ K: [rank(rows)], N: { [first]: [long(first), block(first)] } });
  const fine = await readLive(twice.ask, request(), ctx());
  assert.deepEqual(toldOf(twice.ns().filter((a) => a.label === first)[1]?.words ?? ''), ['paragraphs_over_the_budget']);
  assert.ok(lensesOf(fine).includes(num(first)));
});

// ---- the speculation floor

test('a floor phrase outside a quotation fails; inside one it stands', async () => {
  const phrase = 'in the';
  const rows: Row[] = ['L1', 'L2', 'L3'].map((label) => ({ label, fit: 'strong' as const }));
  const said = block('L1', [{ dream: 1, span: 'a door', text: 'reads "a door" and so In The way [L1].' }]);
  const quoted = block('L2', [{ dream: 1, span: 'a door', text: 'reads "a door", "in the" being the span [L2].' }]);
  const curly = block('L3', [{ dream: 1, span: 'a door', text: 'reads “a door”, “in the” being the span [L3].' }]);
  const { ask, ns } = night({ K: [rank(rows)], N: { L1: [said, block('L1')], L2: [quoted], L3: [curly] } });
  const read = await readLive(ask, request(), ctx([], [], [phrase]));
  assert.deepEqual(toldOf(ns().filter((a) => a.label === 'L1')[1]?.words ?? ''), ['speculation_outside_a_quotation']);
  assert.deepEqual(lensesOf(read).sort(), [1, 2, 3]);
  assert.equal(ns().filter((a) => a.label === 'L3').length, 1, 'a quotation in curly marks stands');
});

// ---- the checks

test('N-check is given the account, the block and the rules', async () => {
  const { ask, asked } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])] });
  await readLive(ask, request(), ctx());
  const words = JSON.parse(asked.find((a) => a.id === 'N-check')?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['account', 'weaker_fit', 'concepts', 'block', 'rules']);
  assert.equal(words.weaker_fit, false);
  assert.deepEqual(words.account, [{ dream: 1, text: dreams[0] }, { dream: 2, text: dreams[1] }]);
  assert.equal(words.rules, '[rules N]');
  const one = JSON.parse(asked.find((a) => a.id === 'N-check' && a.label === 'L1')?.words ?? '{}');
  assert.deepEqual(one.block, { paragraphs: ['reads "a door" [L1].'] });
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
    // Three composed, each checked once; no amended block is checked again.
    assert.equal(labelsOf('N-check').length, 3, `${from} ${sentence}`);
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
    grounding: { spans: [{ dream: 1, span: 'a door' }, { dream: 2, span: 'a boat' }] },
    concepts: [],
    text: 'a door and a boat sit side by side.',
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

// ---- the arc's exact check (head's message 63)

const ARC_ROWS: Row[] = [{ label: 'L6', fit: 'some' }, { label: 'L7', fit: 'strong' }, { label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }];
const arcAnswer = (over: Record<string, unknown> = {}) =>
  JSON.stringify({ grounding: { spans: [{ dream: 1, span: 'a door' }, { dream: 2, span: 'a boat' }] }, concepts: [], text: 'a door and a boat sit side by side.', ...over });
const arcNight = async (answers: string[], checks: string[] = [pass], withCtx = ctx([6, 7])) => {
  const n = night({ K: [rank(ARC_ROWS)], P: answers, 'P-check': checks });
  const read = await readLive(n.ask, request(), withCtx);
  return { read, ps: n.asked.filter((a) => a.id === 'P'), checks: n.asked.filter((a) => a.id === 'P-check') };
};

test("the arc's request and its check's request", async () => {
  const { read, ps, checks } = await arcNight([arcAnswer()]);
  assert.equal(read.readings.at(-1)?.text, 'a door and a boat sit side by side.');
  assert.equal(read.readings.at(-1)?.why, null);
  const words = JSON.parse(ps[0]?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['account', 'inventory', 'readings']);
  assert.deepEqual(words.inventory, [{ dream: 1, words: ['a door'] }, { dream: 2, words: ['a boat'] }]);
  const asked = JSON.parse(checks[0]?.words ?? '{}');
  assert.deepEqual(Object.keys(asked), ['account', 'concepts', 'arc', 'rules']);
  assert.deepEqual(asked.concepts, []);
  // Its fixed user block: the arc's tradition's sections 3 and 4.
  assert.equal(checks[0]?.more?.blocks?.[0]?.includes('## 3.'), true);
  assert.equal(checks[0]?.more?.blocks?.[0]?.includes('## 5.'), false);
  assert.equal(asked.arc, 'a door and a boat sit side by side.');
  assert.equal(asked.rules, '[rules P]');
});

test("the arc's second try is told the code", async () => {
  const withFloors = { ...ctx([6, 7], [], ['you seem']), firstPerson: { reading: { exact: [], anyCase: [] }, arc: { exact: ['I'], anyCase: [] } } };
  const bad: [string, string][] = [
    ['not_the_output', JSON.stringify({ text: 'a door and a boat.' })],
    ['grounding_span_not_in_its_dream', arcAnswer({ grounding: { spans: [{ dream: 1, span: 'a lighthouse' }, { dream: 2, span: 'a boat' }] } })],
    ['grounding_in_one_dream', arcAnswer({ grounding: { spans: [{ dream: 1, span: 'a door' }, { dream: 1, span: 'the field' }] } })],
    ['images_not_named_from_two_dreams', arcAnswer({ text: 'a door sits alone, and a gate.' })],
    ['quotation_not_in_the_night', arcAnswer({ text: 'a door and a boat, "a window".' })],
    ['first_person_outside_a_quotation', arcAnswer({ text: 'I see a door and a boat.' })],
    ['speculation_outside_a_quotation', arcAnswer({ text: 'You seem to hold a door and a boat.' })],
  ];
  for (const [code, first] of bad) {
    const { read, ps, checks } = await arcNight([first, arcAnswer()], [pass], withFloors);
    assert.equal(read.readings.at(-1)?.kind, 'arc', code);
    assert.deepEqual(ps.map((p) => toldOf(p.words)), [null, [code]], code);
    assert.equal(checks.length, 1, 'the refused answer is not sent to the check');
  }
});

test("the arc's concepts: named, its tradition, not after \"your\"", async () => {
  const first = await arcNight([arcAnswer()]);
  const speaker = (first.ps[0]?.more?.blocks?.[0] ?? '').split('\n')[0] as string;
  const said = (name: string, text: string, tradition = speaker) => arcAnswer({ concepts: [{ tradition, name }], text });
  const bad: [string, string][] = [
    ['concept_name_not_in_the_text', said('shadow', 'a door and a boat sit side by side.')],
    ['concept_after_your', said('shadow', 'a door and a boat, your shadow at both.')],
    ['concept_tradition_not_this_lens', said('shadow', 'a door and a boat, the shadow at both.', 'L9')],
    ['not_the_output', JSON.stringify({ grounding: { spans: [{ dream: 1, span: 'a door' }, { dream: 2, span: 'a boat' }] }, text: 'a door and a boat.' })],
  ];
  for (const [code, answer] of bad) {
    const { ps } = await arcNight([answer, arcAnswer()]);
    assert.deepEqual(ps.map((p) => toldOf(p.words)), [null, [code]], code);
  }
  const fine = await arcNight([said('shadow', 'a door and a boat, the Shadow at both.')]);
  assert.equal(fine.read.readings.at(-1)?.kind, 'arc');
  // The check is given the concepts the arc lists, and its tradition's account by label.
  assert.deepEqual(JSON.parse(fine.checks[0]?.words ?? '{}').concepts, [{ tradition: speaker, name: 'shadow' }]);
  assert.equal(fine.checks[0]?.more?.blocks?.[0]?.startsWith(`${speaker}\n\n## 3.`), true);
  assert.equal(JSON.stringify(fine.read.readings).includes('Shadow'), true, 'its words show');
  assert.equal(JSON.stringify(fine.read.readings).includes('"concepts"'), false, 'the list does not');
});

test("the arc's check refuses by id, the clause told", async () => {
  const heard: ReadingEvent[] = [];
  readingObserver.current = (e) => heard.push(e);
  try {
    const { read, ps } = await arcNight([arcAnswer(), arcAnswer()], [noWith('P7', 'P1'), pass]);
    assert.equal(read.readings.at(-1)?.kind, 'arc');
    assert.deepEqual(toldOf(ps[1]?.words ?? ''), ['P7: arc clause seven', 'P1: arc clause one']);
    assert.equal((ps[1]?.words ?? '').includes('invented reason'), false);
  } finally {
    readingObserver.current = null;
  }
  const refused = heard.find((e) => e.check === 'P-check');
  assert.deepEqual(refused?.broken, ['P7', 'P1']);
  assert.equal(refused?.cited?.[0]?.reason, 'invented reason');
});

test('the arc failing twice: no arc, the readings stand', async () => {
  const exact = await arcNight([JSON.stringify({ text: 'x' }), JSON.stringify({ text: 'x' })]);
  assert.equal(exact.read.readings.some((r) => r.kind === 'arc'), false);
  assert.equal(exact.read.readings.length, 3);
  assert.equal(exact.checks.length, 0);
  const refused = await arcNight([arcAnswer(), arcAnswer()], [no, no]);
  assert.equal(refused.read.readings.some((r) => r.kind === 'arc'), false);
  assert.equal(refused.read.readings.length, 3);
  assert.equal(refused.ps.length, 2);
});

test('the arc: a night of one dream has none', async () => {
  const rows: Row[] = [{ label: 'L6', fit: 'strong' }, { label: 'L7', fit: 'strong' }, { label: 'L1', fit: 'strong' }];
  const { ask, asked } = night({ K: [rank(rows)] });
  const read = await readLive(ask, { ...request([], one), dreams: [dreams[0] as string] }, ctx([6, 7]));
  assert.equal(read.readings.some((r) => r.kind === 'arc'), false);
  assert.equal(asked.some((a) => a.id === 'P'), false);
});

// Head's message 72 item 2: kept words go to N and N-check alone, only when sent, and always as the last block.
const KEPT = [{ text: 'My aunt died in September.', date: '3 December' }];
const KEPT_CTX = {
  disclaimer: ['another reading', 'may fit better', 'everything can be different', 'fit better', 'fits better'],
  kept: { instruction: '[N kept words]', rules: ' N28 [kept rules]', floors: { never: ['last time', 'you told me'], before: [] as string[] } },
};
const one1 = () => ({ K: [rank([{ label: 'L1', fit: 'strong' }])] });

test('kept words reach N and N-check alone, never another step', async () => {
  const { ask, asked } = night(one1());
  await readLive(ask, { ...request(), kept: KEPT }, ctx([], [], [], KEPT_CTX));
  assert.ok(asked.length > 4);
  for (const a of asked) {
    const holds = JSON.stringify(a).includes(KEPT[0]?.text ?? 'x');
    assert.equal(holds, a.id === 'N' || a.id === 'N-check', a.id);
  }
});

test('kept words in N: the instruction beside, the sentences last', async () => {
  const { ask, ns } = night(one1());
  await readLive(ask, { ...request(), kept: KEPT, returning: [{ word: 'fox', dates: ['31 January'] }] }, ctx([], [], [], KEPT_CTX));
  const n = ns()[0];
  assert.deepEqual(n?.more?.system, ['[N kept words]']);
  const tail = tailOf(n?.words ?? '{}');
  const keys = Object.keys(tail);
  assert.equal(keys.at(-1), 'kept');
  assert.deepEqual(tail['kept'], KEPT);
  assert.deepEqual(tail['returning'], [{ word: 'fox', dates: ['31 January'] }]);
});

test('no kept words sent: no instruction, no block, none in N-check', async () => {
  const { ask, asked } = night(one1());
  await readLive(ask, { ...request(), kept: [] }, ctx([], [], [], KEPT_CTX));
  for (const a of asked) {
    assert.equal(a.more?.system, undefined, a.id);
    assert.equal(a.words.includes('"kept"'), false, a.id);
  }
  const check = JSON.parse(asked.find((a) => a.id === 'N-check')?.words ?? '{}');
  assert.equal(check.rules.includes('N28'), false);
  assert.equal('kept' in check, false);
});

test("N-check gets N28 to N30 and " + "the kept sentences, only with them", async () => {
  const { ask, asked } = night(one1());
  await readLive(ask, { ...request(), kept: KEPT }, ctx([], [], [], KEPT_CTX));
  const check = JSON.parse(asked.find((a) => a.id === 'N-check')?.words ?? '{}');
  assert.equal(check.rules, '[rules N] N28 [kept rules]');
  assert.deepEqual(check.kept, KEPT);
});

const secondTold = async (first: string, over: Record<string, unknown> = {}, extras = KEPT_CTX): Promise<string[] | null> => {
  const { ask, ns } = night({ ...one1(), N: { L1: [first, block('L1')] } });
  await readLive(ask, { ...request(), ...over }, ctx([], [], [], extras));
  return toldOf(ns().filter((a) => a.label === 'L1')[1]?.words ?? '');
};
const paraOf = (text: string): Para[] => [{ dream: 1, span: 'a door', text }];

test("refused: a disclaimer, an ISO date, " + "a returning entry not the phone's", async () => {
  assert.deepEqual(await secondTold(block('L1', paraOf('reads "a door" and that is ' + 'all. Another reading may fit better [L1].'))), ['disclaimer_outside_a_quotation']);
  assert.deepEqual(await secondTold(block('L1', paraOf('reads "a door" on 2026-03-04 [L1].'))), ['iso_date_in_text']);
  const returning = [{ word: 'a door', dates: ['4 March'] }];
  const named = block('L1', paraOf('reads "a door", which came back on 4 March [L1].'), {}, [], { returning: [{ word: 'a door', date: '4 March' }] });
  assert.equal(await secondTold(named, { returning }), null, 'the phones match, both in the text');
  const notMatch = block('L1', paraOf('reads "a door", which came back on 5 March [L1].'), {}, [], { returning: [{ word: 'a door', date: '5 March' }] });
  assert.deepEqual(await secondTold(notMatch, { returning }), ['returning_not_the_phones_or_not_in_the_text']);
  const notInText = block('L1', paraOf('reads "a door" [L1].'), {}, [], { returning: [{ word: 'a door', date: '4 March' }] });
  assert.deepEqual(await secondTold(notInText, { returning }), ['returning_not_the_phones_or_not_in_the_text']);
  const shape = block('L1', undefined, {}, [], { returning: [{ word: 'a door' }] });
  assert.deepEqual(await secondTold(shape, { returning }), ['not_the_output']);
});

test('refused: kept words as the kept-words check holds them', async () => {
  const quoted = block('L1', paraOf('On 3 December, "My aunt died ' + 'in September." sits beside "a door" [L1].'), {}, [], { kept_quotes: KEPT });
  assert.equal(await secondTold(quoted, { kept: KEPT }), null, 'a kept sentence quoted with its date, listed');
  assert.deepEqual(await secondTold(quoted, { kept: [] }), ['quotation_not_in_the_account'], 'none were sent: the quotation is not the night\'s');
  const listedOnly = block('L1', undefined, {}, [], { kept_quotes: KEPT });
  assert.deepEqual(await secondTold(listedOnly, { kept: [] }), ['kept_quotes_not_the_kept_sentences'], 'listed with none sent');
  const unlisted = block('L1', paraOf('On 3 December, "My aunt died ' + 'in September." sits beside "a door" [L1].'));
  assert.deepEqual(await secondTold(unlisted, { kept: KEPT }), ['kept_sentence_quoted_unlisted']);
  const remembered = block('L1', paraOf('Last time, "a door" stood open [L1].'));
  assert.deepEqual(await secondTold(remembered, { kept: KEPT }), ['remembering_outside_a_quotation']);
  assert.equal(await secondTold(remembered, { kept: [] }), null, 'the check is for kept words');
  const paraphrase = block('L1', paraOf('"a door" [L1].'), {}, [], { kept_quotes: [{ text: 'My aunt died.', date: '3 December' }] });
  assert.deepEqual(await secondTold(paraphrase, { kept: KEPT }), ['kept_quotes_not_the_kept_sentences']);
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
  ['reading_without_a_paragraph', [], {}],
  ['grounding_dream_not_in_the_night', undefined, { dream: 3 }],
  ['grounding_span_over_ten_words', undefined, { span: 'a door in the field and then some more of it' }],
  ['grounding_span_not_in_its_dream', undefined, { span: 'a lighthouse' }],
  ['image_not_named_in_its_paragraph', [{ dream: 1, span: 'a door', text: 'a gate stands in "the field" [L1].' }], {}],
  ['quotation_not_in_the_account', [{ dream: 1, span: 'a door', text: 'a door and "a window" [L1].' }], {}],
];

test("a reading's second try is told the code", async () => {
  for (const [code, paragraphs, grounding] of BAD) {
    const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', paragraphs, grounding), block('L1')] } });
    const read = await readLive(ask, request(), ctx());
    assert.ok(lensesOf(read).includes(1), code);
    const tries = ns().filter((a) => a.label === 'L1').map((a) => toldOf(a.words));
    assert.deepEqual(tries, [null, [code]], code);
  }
});

test("N-check's refusal: each id and clause, no reason", async () => {
  const check = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], 'N-check': { L1: [noWith('N7', 'N1', 'N9', 'N7'), pass] } });
  await readLive(check.ask, request(), ctx());
  const second = check.ns().filter((a) => a.label === 'L1')[1]?.words ?? '';
  // N9 is not in the placeholders' list of clauses: left out. Last in the words, after the night's own.
  assert.deepEqual(toldOf(second), ['N7: clause seven', 'N1: clause one']);
  assert.equal(second.includes('invented reason'), false);
  assert.equal(second.indexOf('"account"') < second.indexOf('AGAIN'), true);
  // No rule named, nothing told: the same words again.
  const bare = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], 'N-check': { L1: [JSON.stringify({ pass: false, broken: [] }), pass] } });
  await readLive(bare.ask, request(), ctx());
  const both = bare.ns().filter((a) => a.label === 'L1');
  assert.equal(both[1]?.words, both[0]?.words);
});

// Head's message 63: the image's word as K gives it stands in the paragraph of the grounding's dream.
test("a possessive of the image's word passes, a plural does not", async () => {
  const para = (text: string): Para[] => [{ dream: 1, span: 'a door', text }];
  const kinds: [string, boolean][] = [["reads a door's open side [L1].", true], ['reads A DOOR open [L1].', true], ['reads a doors open [L1].', false], ['reads "a door" [L1].', true]];
  for (const [text, passes] of kinds) {
    const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', para(text)), block('L1')] } });
    await readLive(ask, request(), ctx());
    assert.equal(ns().filter((a) => a.label === 'L1').length, passes ? 1 : 2, text);
  }
});

test("the image's word in another dream's paragraph does not count", async () => {
  const elsewhere: Para[] = [{ dream: 1, span: 'a door', text: 'a gate [L1].' }, { dream: 2, span: 'a boat', text: 'a boat and a door [L1].' }];
  const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', elsewhere), block('L1')] } });
  await readLive(ask, request([t('round', 'the bell')], asking()), { ...ctx() });
  assert.deepEqual(toldOf(ns().filter((a) => a.label === 'L1')[1]?.words ?? ''), ['image_not_named_in_its_paragraph']);
});

// Head's messages 63 and 64: the concepts. Each is listed in the hidden field; its name stands in the text, never
// directly after "your", of this tradition, at most one for a weaker fit; nothing of it is shown.
const SHADOW = [{ tradition: 'L1', name: 'shadow' }];
const para = (text: string): Para[] => [{ dream: 1, span: 'a door', text }];

test('a concept: named in the text, this tradition, not after "your"', async () => {
  const cases: [string, string, Para[], { tradition: string; name: string }[]][] = [
    ['concept_name_not_in_the_text', 'a name the text lacks', para('reads "a door" with no more [L1].'), SHADOW],
    ['concept_after_your', 'directly after "your"', para('reads "a door" and your Shadow [L1].'), SHADOW],
    ['concept_tradition_not_this_lens', 'another tradition', para('reads "a door" and the shadow [L1].'), [{ tradition: 'L2', name: 'shadow' }]],
  ];
  for (const [code, what, paragraphs, concepts] of cases) {
    const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', paragraphs, {}, concepts), block('L1')] } });
    await readLive(ask, request(), ctx());
    assert.deepEqual(ns().filter((a) => a.label === 'L1').map((a) => toldOf(a.words)), [null, [code]], what);
  }
  const fine = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', para('reads "a door" and the Shadow [L1].'), {}, SHADOW)] } });
  const read = await readLive(fine.ask, request(), ctx());
  assert.equal(fine.ns().filter((a) => a.label === 'L1').length, 1);
  // Nothing hidden is shown: the concepts reach neither a reading nor its why.
  assert.equal(JSON.stringify(read.readings).includes('"concepts"'), false);
  assert.equal(read.readings.every((r) => r.why === null), true);
});

test('a concept quoted after "your" stands; the field whole', async () => {
  const quoted = para('reads "a door" and the Shadow, ' + 'with "a door in the field" and your quiet [L1].');
  const fine = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', quoted, {}, SHADOW)] } });
  await readLive(fine.ask, request(), ctx());
  assert.equal(fine.ns().filter((a) => a.label === 'L1').length, 1);
  const odd = [JSON.stringify({ ...JSON.parse(block('L1')), concepts: [{ tradition: 'L1', name: 'shadow', extra: 'x' }] }), '{"grounding":{"dream":1,"marker":"a","span":"a door"},"paragraphs":[]}', JSON.stringify({ ...JSON.parse(block('L1')), concepts: [{ tradition: 'L1' }] }), JSON.stringify({ ...JSON.parse(block('L1')), concepts: 'none' })];
  for (const bad of odd) {
    const run = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [bad, block('L1')] } });
    await readLive(run.ask, request(), ctx());
    assert.deepEqual(toldOf(run.ns().filter((a) => a.label === 'L1')[1]?.words ?? ''), ['not_the_output']);
  }
});

test('a weaker fit lists at most one concept', async () => {
  const two = [{ tradition: 'L3', name: 'shadow' }, { tradition: 'L3', name: 'anima' }];
  const text: Para[] = [{ dream: 1, span: 'a door', text: 'reads "a door", the shadow and the anima [L3].' }];
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }, { label: 'L3', fit: 'little' }];
  const { ask, ns } = night({ K: [rank(rows)], N: { L3: [block('L3', text, {}, two), block('L3', text, {}, two.slice(0, 1))] } });
  await readLive(ask, request(), ctx());
  assert.deepEqual(ns().filter((a) => a.label === 'L3').map((a) => toldOf(a.words)), [null, ['weaker_fit_over_one_concept']]);
});

test("N-check is given the reading's concepts and its tradition's account", async () => {
  const { ask, asked } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', para('reads "a door" and the shadow [L1].'), {}, SHADOW)] } });
  await readLive(ask, request(), ctx());
  const check = asked.find((a) => a.id === 'N-check');
  const words = JSON.parse(check?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['account', 'weaker_fit', 'concepts', 'block', 'rules']);
  assert.deepEqual(words.concepts, SHADOW);
  // Its fixed user block: the lens's sections 3 and 4, under its label, and no other section.
  const blocks = check?.more?.blocks ?? [];
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0]?.startsWith('L1\n\n## 3.'), true);
  assert.equal(blocks[0]?.includes('words '), true);
  assert.equal(blocks[0]?.includes('## 5.'), false);
});

// Head's message 64 / D201 Q30: the image's own dream's paragraph names the image.
test("the image's dream: its paragraph must name the image", async () => {
  const boatRow: Row = { label: 'L1', fit: 'strong', image: boat };
  const named: Para[] = [{ dream: 1, span: 'a door', text: 'a gate [L1].' }, { dream: 2, span: 'a boat', text: 'a boat and the sea [L1].' }];
  const unnamed: Para[] = [{ dream: 1, span: 'a door', text: 'a boat [L1].' }, { dream: 2, span: 'a boat', text: 'the sea alone [L1].' }];
  const grounded = { dream: 2, marker: 'b', span: 'a boat' };
  const ok = night({ K: [rank([boatRow])], N: { L1: [block('L1', named, grounded)] } });
  await readLive(ok.ask, request(), ctx());
  assert.equal(ok.ns().filter((a) => a.label === 'L1').length, 1, 'named in the paragraph of the image\u2019s dream');
  const no = night({ K: [rank([boatRow])], N: { L1: [block('L1', unnamed, grounded), block('L1')] } });
  await readLive(no.ask, request(), ctx());
  assert.deepEqual(toldOf(no.ns().filter((a) => a.label === 'L1')[1]?.words ?? ''), ['image_not_named_in_its_paragraph']);
});

// Head's message 63: no first-person word outside quotation marks; a floor word that is an inventory word is exempt.
test('the first-person floor holds a reading; an inventory word is exempt', async () => {
  const withFloor = { ...ctx(), firstPerson: { reading: { exact: ['I'], anyCase: ['field', 'boat'] }, arc: { exact: [], anyCase: [] } } };
  const cases: [string, boolean][] = [
    ['I read "a door" [L1].', false],
    ['reads "a door" in the Field [L1].', false],
    ['reads "a door" in "the field" [L1].', true],
    ['reads "a door" beside the boat [L1].', true],
  ];
  for (const [text, passes] of cases) {
    const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', [{ dream: 1, span: 'a door', text }]), block('L1')] } });
    await readLive(ask, request(), withFloor);
    assert.equal(ns().filter((a) => a.label === 'L1').length, passes ? 1 : 2, text);
    if (!passes) assert.deepEqual(toldOf(ns().filter((a) => a.label === 'L1')[1]?.words ?? ''), ['first_person_outside_a_quotation'], text);
  }
});

// Head's message 63: the grounding is hidden: nothing of it is shown, and its span is never required in the text.
test('the grounding is never shown, and never required in the text', async () => {
  const hidden = { span: 'door in the field' };
  const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', undefined, hidden)] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(ns().filter((a) => a.label === 'L1').length, 1);
  const mine = read.readings.find((r) => r.lens === 1);
  assert.equal(mine?.text, 'reads "a door" [L1].');
  assert.equal(JSON.stringify(read.readings).includes('door in the field'), false);
  assert.equal(read.readings.every((r) => r.why === null), true);
});

test('the old why-line shape is not the output', async () => {
  const old = JSON.stringify({ why: { dream: 1, marker: 'a', span: 'a door', term: 't', text: 'on "a door".' }, paragraphs: [{ dream: 1, span: 'a door', text: 'reads "a door".' }] });
  const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [old, block('L1')] } });
  await readLive(ask, request(), ctx());
  assert.deepEqual(toldOf(ns().filter((a) => a.label === 'L1')[1]?.words ?? ''), ['not_the_output']);
});

// The Dev diagnosis listens (head's message 58 item 3; message 63): the code of the build's check, or the ids N-check
// named with their reasons; never set in a deployed server.
test('the observer hears the code, or the ids with their reasons', async () => {
  const heard: ReadingEvent[] = [];
  readingObserver.current = (e) => heard.push(e);
  try {
    const { ask } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [bad, block('L1')] }, 'N-check': { L1: [noWith('N7', 'N1'), pass] } });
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

test('a marker the image does not carry is refused', async () => {
  // The door carries marker a: b is not its marker, and null is for an image that carries none.
  for (const marker of ['b', null]) {
    const { ask, ns } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', undefined, { marker }), block('L1')] } });
    const read = await readLive(ask, request(), ctx());
    assert.ok(lensesOf(read).includes(1), String(marker));
    assert.deepEqual(ns().filter((x) => x.label === 'L1').map((x) => toldOf(x.words)), [null, ['not_the_output']], String(marker));
  }
});

// ---- the record

test("the night's record: order, degrees, replacements, places, time, numbers only", async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'some' }];
  const order = orderOf([['L1'], ['L2'], labels.filter((l) => l !== 'L1' && l !== 'L2')]);
  const log = logged();
  const bad = JSON.stringify({ kind: 'reading' });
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
  assert.equal(line('readingPlan'), 'readingPlan 3 2 2 -1 1');
  // Each try as the check that refused it: 1 'exact' twice for the lost place, never the rule.
  const tried = log.lines.filter((l) => l.startsWith('readingTried ')).map((l) => l.split(' ').slice(2, 4).join(' '));
  assert.equal(tried.filter((t) => t === '0 1').length >= 1, true);
  assert.equal(log.lines.some((l) => l.startsWith('readingBroken')), false, 'no rule is recorded');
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

test('a concept tradition by its label, however the model spells it', async () => {
  const text = para('reads "a door" and the shadow [L1].');
  const spelled = [{ tradition: ' l1 ', name: 'shadow' }];
  const { ask, asked } = night({ K: [rank([{ label: 'L1', fit: 'strong' }])], N: { L1: [block('L1', text, {}, spelled)] } });
  const read = await readLive(ask, request(), ctx());
  assert.equal(lensesOf(read).includes(1), true);
  assert.deepEqual(JSON.parse(asked.find((a) => a.id === 'N-check')?.words ?? '{}').concepts, [{ tradition: 'L1', name: 'shadow' }]);
});

test('a reading names its dream from 0; the arc none', async () => {
  const rows: Row[] = [{ label: 'L1', fit: 'strong' }, { label: 'L2', fit: 'strong' }, { label: 'L3', fit: 'some' }];
  const { ask } = night({ K: [rank(rows)] });
  const read = await readLive(ask, request(), ctx());
  const shown = read.readings.filter((r) => r.kind === 'reading');
  assert.equal(shown.length, 3);
  // The default block speaks in the first dream: counted from 0 it is 0, never 1.
  assert.deepEqual(shown.map((r) => r.dream), [0, 0, 0]);
  assert.equal(read.readings.filter((r) => r.kind === 'arc').every((r) => r.dream === undefined), true);
});
