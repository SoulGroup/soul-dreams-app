// The readings chosen by fit (head's message 54, K's rule_after): K's ranking checked by its exact check,
// the order by degree with ties by the night's seed, and the walk down that order, three readings at most,
// replacements composed speculatively and chosen by the order alone. No model: placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { seeded } from '../src/orchestrate.ts';
import { CAP, FITS, orderByFit, parseRanking, type Outcome, type Ranked, walk } from '../src/selection.ts';

const labels = Array.from({ length: 12 }, (_, i) => `L${i}`);
const sources = ['a door in the field', 'a boat on the sea', 'I kept the key'];
const candidates = ['a door', 'a boat'];
const entry = (label: string, over: Record<string, unknown> = {}) => ({
  label,
  fit: 'none',
  image: null,
  evidence: [],
  needs_not_told: [],
  ...over,
});
const answer = (rows: Record<string, unknown>[] = []) => ({ ranking: labels.map((l) => rows.find((r) => r['label'] === l) ?? entry(l)) });
const strong = (label: string, over: Record<string, unknown> = {}) =>
  entry(label, { fit: 'strong', image: 'a door', evidence: ['a door in the field'], ...over });

test('the cap is three; the degrees are four, best first', () => {
  assert.equal(CAP, 3);
  assert.deepEqual(FITS, ['strong', 'some', 'little', 'none']);
});

test("a ranking: all twelve once, each entry as K gave it", () => {
  const got = parseRanking(answer([strong('L3', { needs_not_told: ['station'] }), strong('L1', { fit: 'little' })]), labels, candidates, sources);
  assert.ok(got !== null);
  assert.equal(got.entries.length, 12);
  assert.deepEqual(got.entries.find((e) => e.label === 'L3'), { label: 'L3', fit: 'strong', image: 'a door', evidence: ['a door in the field'], needs: ['station'] });
  assert.equal(got.entries.find((e) => e.label === 'L1')?.fit, 'little');
  assert.equal(got.demoted, 0);
});

test('a ranking not whole is refused whatever is wrong with it', () => {
  const rows = answer().ranking;
  const bad: Record<string, unknown>[] = [
    {},
    { ranking: 'x' },
    { ranking: rows.slice(1) },
    { ranking: [...rows, rows[0]] },
    { ranking: [...rows.slice(1), rows[1]] },
    { ranking: [...rows.slice(1), entry('L99')] },
    { ranking: rows, extra: 1 },
    { ranking: [...rows.slice(1), { ...rows[0], fit: 'high' }] },
    { ranking: [...rows.slice(1), { ...rows[0], more: 1 }] },
    { ranking: [...rows.slice(1), { ...rows[0], evidence: 'x' }] },
    { ranking: [...rows.slice(1), { ...rows[0], needs_not_told: 'x' }] },
  ];
  for (const a of bad) assert.equal(parseRanking(a, labels, candidates, sources), null, JSON.stringify(a).slice(0, 60));
});

// Rule 1: an entry failing the exact check is none; the others stand.
test('an entry failing the exact check is none, and counted', () => {
  const rows = [
    strong('L1', { image: 'a lamp' }),
    strong('L2', { evidence: [] }),
    strong('L3', { evidence: ['a door in the field', 'a lighthouse'] }),
    strong('L4', { image: null }),
    strong('L5', { needs_not_told: ['a thing'] }),
    strong('L6', { evidence: ['a  door\nin the field'] }),
    strong('L7', { evidence: ['I kept the key'] }),
  ];
  const got = parseRanking(answer(rows), labels, candidates, sources);
  assert.ok(got !== null);
  const fit = (l: string) => got.entries.find((e) => e.label === l)?.fit;
  assert.deepEqual(['L1', 'L2', 'L3', 'L4', 'L5'].map(fit), ['none', 'none', 'none', 'none', 'none']);
  assert.deepEqual(['L6', 'L7'].map(fit), ['strong', 'strong']);
  assert.equal(got.demoted, 5);
  // A none holds no image and no evidence, whatever K put there.
  assert.deepEqual(got.entries.find((e) => e.label === 'L1'), { label: 'L1', fit: 'none', image: null, evidence: [], needs: [] });
  // A none that was one stays one, uncounted.
  assert.equal(parseRanking(answer([entry('L2', { image: 'a door', evidence: ['x'] })]), labels, candidates, sources)?.entries[2]?.image, null);
});

const ranked = (fits: Record<string, Ranked['fit']>): Ranked[] =>
  labels.map((label) => ({ label, fit: fits[label] ?? 'none', image: null, evidence: [], needs: [] }));

test("the order: by degree, ties by seed, never by K's order", () => {
  const fits = { L5: 'strong', L2: 'strong', L9: 'strong', L1: 'some', L7: 'some', L4: 'little' } as const;
  for (const seed of [0, 1, 2, 7, 99]) {
    const got = orderByFit(ranked(fits), seed).map((e) => e.label);
    const expect = [
      ...seeded(['L2', 'L5', 'L9'].sort(), seed),
      ...seeded(['L1', 'L7'].sort(), seed),
      'L4',
      ...seeded(['L0', 'L3', 'L6', 'L8', 'L10', 'L11'].sort(), seed),
    ];
    assert.deepEqual(got, expect, `seed ${seed}`);
    // K's own order of its entries changes nothing.
    assert.deepEqual(orderByFit([...ranked(fits)].reverse(), seed).map((e) => e.label), expect);
  }
  const seen = new Set<string>();
  for (let seed = 0; seed < 12; seed++) seen.add(orderByFit(ranked({ L5: 'strong', L2: 'strong', L9: 'strong' }), seed)[0]?.label ?? '');
  assert.ok(seen.size > 1, 'a tie is broken by the seed');
});

// ---- the walk
const read = (n: number): Outcome<string> => ({ kind: 'reading', block: `T${n}` });
const decline = (n: number): Outcome<string> => ({ kind: 'decline', block: `T${n}` });
const failed: Outcome<string> = { kind: 'failed' };

/** A compose that settles each index in [settle] order, whatever the order asked. */
function staged(outcomes: Outcome<string>[], settle: number[]) {
  const started: number[] = [];
  const doors = outcomes.map(() => Promise.withResolvers<Outcome<string>>());
  const compose = (i: number): Promise<Outcome<string>> => {
    started.push(i);
    return (doors[i] as PromiseWithResolvers<Outcome<string>>).promise;
  };
  const release = async (): Promise<void> => {
    for (const i of settle) {
      (doors[i] as PromiseWithResolvers<Outcome<string>>).resolve(outcomes[i] as Outcome<string>);
      await new Promise((r) => setImmediate(r));
    }
  };
  return { compose, started, release };
}

// The exact test of rule 10: T2 declines, T4 and T5 come back first; shown are T1, T3, T4, never T5.
test('a decline above: the next in the order takes its place', { timeout: 10_000 }, async () => {
  const outcomes = [read(1), decline(2), read(3), read(4), read(5), read(6), read(7)];
  const s = staged(outcomes, [3, 4, 5, 0, 2, 1]);
  const walking = walk(7, s.compose);
  await new Promise((r) => setImmediate(r));
  await s.release();
  const got = await walking;
  assert.deepEqual(got.readings.map((r) => r.block), ['T1', 'T3', 'T4']);
  assert.deepEqual(got.declines.map((r) => r.block), ['T2']);
});

test('the first wave is six; then three at a time', { timeout: 10_000 }, async () => {
  const outcomes = [failed, failed, failed, failed, failed, failed, failed, read(8), failed, read(10), read(11), read(12)];
  let settled = 0;
  const asked: [number, number][] = [];
  const got = await walk(12, async (i) => {
    asked.push([i, settled]);
    await new Promise((r) => setImmediate(r));
    settled++;
    return outcomes[i] as Outcome<string>;
  });
  // Each pair: the place composed, and how many had settled when it began.
  assert.deepEqual(asked, [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 6], [7, 6], [8, 6], [9, 9], [10, 9], [11, 9]]);
  assert.deepEqual(got.readings.map((r) => r.index), [7, 9, 10]);
  assert.equal(got.launched, 12);
});

test('three readings above stop the walk: no more is composed', { timeout: 10_000 }, async () => {
  const asked: number[] = [];
  const got = await walk(12, async (i) => {
    asked.push(i);
    return read(i + 1);
  });
  assert.deepEqual(asked, [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(got.readings.map((r) => r.index), [0, 1, 2]);
  assert.equal(got.launched, 6);
});

test('a failed one is skipped like a decline; fewer than three', { timeout: 10_000 }, async () => {
  const outcomes = [failed, read(2), decline(3), failed];
  const got = await walk(4, async (i) => outcomes[i] as Outcome<string>);
  assert.deepEqual(got.readings.map((r) => r.index), [1]);
  assert.deepEqual(got.declines.map((r) => r.index), [2]);
  assert.equal(got.launched, 4);
});

test('fewer in the order than a wave: all of them, once', { timeout: 10_000 }, async () => {
  const asked: number[] = [];
  const got = await walk(2, async (i) => {
    asked.push(i);
    return read(i + 1);
  });
  assert.deepEqual(asked, [0, 1]);
  assert.equal(got.readings.length, 2);
  assert.equal((await walk(0, async () => read(1))).launched, 0);
});
