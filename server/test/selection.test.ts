// The readings chosen by fit (head's message 54, K's rule_after): K's ranking checked by its exact check,
// the order by degree with ties by the night's seed, and the walk down that order, three readings at most,
// replacements composed speculatively and chosen by the order alone. No model: placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { seeded } from '../src/orchestrate.ts';
import { CAP, CEILING, FITS, orderByFit, parseRanking, type Outcome, type Ranked, walk } from '../src/selection.ts';

const labels = Array.from({ length: 12 }, (_, i) => `L${i}`);
const sources = ['a door in the field', 'a boat on the sea', 'I kept the key'];
const candidates = [{ word: 'a door', dream: 1 }, { word: 'a boat', dream: 2 }];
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
  entry(label, { fit: 'strong', image: { word: 'a door', dream: 1 }, evidence: ['a door in the field'], ...over });

test('the cap is three, the ceiling six, four degrees', () => {
  assert.equal(CAP, 3);
  assert.equal(CEILING, 6);
  assert.deepEqual(FITS, ['strong', 'some', 'little', 'none']);
});

test("a ranking: all twelve once, each entry as K gave it", () => {
  const got = parseRanking(answer([strong('L3', { needs_not_told: ['station'] }), strong('L1', { fit: 'little' })]), labels, candidates, sources);
  assert.ok(got !== null);
  assert.equal(got.entries.length, 12);
  assert.deepEqual(got.entries.find((e) => e.label === 'L3'), { label: 'L3', fit: 'strong', image: { word: 'a door', dream: 1 }, evidence: ['a door in the field'], needs: ['station'] });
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
    // An image given as a bare word, or with more or less than a word and a dream, is not K's answer.
    { ranking: [...rows.slice(1), { ...rows[0], image: 'a door' }] },
    { ranking: [...rows.slice(1), { ...rows[0], image: { word: 'a door' } }] },
    { ranking: [...rows.slice(1), { ...rows[0], image: { word: 'a door', dream: 1, extra: 1 } }] },
    { ranking: [...rows.slice(1), { ...rows[0], image: { word: 'a door', dream: 1.5 } }] },
  ];
  for (const a of bad) assert.equal(parseRanking(a, labels, candidates, sources), null, JSON.stringify(a).slice(0, 60));
});

// Rule 1: an entry failing the exact check is none; the others stand.
test('an entry failing the exact check is none, and counted', () => {
  const rows = [
    strong('L1', { image: { word: 'a lamp', dream: 1 } }),
    strong('L8', { image: { word: 'a door', dream: 2 } }),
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
  assert.deepEqual(['L1', 'L2', 'L3', 'L4', 'L5', 'L8'].map(fit), ['none', 'none', 'none', 'none', 'none', 'none']);
  assert.deepEqual(['L6', 'L7'].map(fit), ['strong', 'strong']);
  assert.equal(got.demoted, 6);
  // A none holds no image and no evidence, whatever K put there.
  assert.deepEqual(got.entries.find((e) => e.label === 'L1'), { label: 'L1', fit: 'none', image: null, evidence: [], needs: [] });
  // A none that was one stays one, uncounted.
  assert.equal(parseRanking(answer([entry('L2', { image: { word: 'a door', dream: 1 }, evidence: ['x'] })]), labels, candidates, sources)?.entries[2]?.image, null);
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

// ---- the walk (D195)
const read = (n: number): Outcome<string> => ({ kind: 'reading', block: `T${n}` });
const failed: Outcome<string> = { kind: 'failed' };
const tick = (): Promise<void> => new Promise((r) => setImmediate(r));

/** A compose whose places settle only when told, so a test sees what is composed between one settling and the next. */
function gated(outcomes: Outcome<string>[]) {
  const started: number[] = [];
  const doors = outcomes.map(() => Promise.withResolvers<Outcome<string>>());
  const compose = (i: number): Promise<Outcome<string>> => {
    started.push(i);
    return (doors[i] as PromiseWithResolvers<Outcome<string>>).promise;
  };
  const settle = async (i: number): Promise<void> => {
    (doors[i] as PromiseWithResolvers<Outcome<string>>).resolve(outcomes[i] as Outcome<string>);
    await tick();
  };
  return { compose, started, settle };
}

test('the top three are composed at once, no more', { timeout: 10_000 }, async () => {
  const asked: number[] = [];
  const got = await walk(12, async (i) => {
    asked.push(i);
    return read(i + 1);
  });
  assert.deepEqual(asked, [0, 1, 2]);
  assert.deepEqual(got.readings.map((r) => r.index), [0, 1, 2]);
  assert.equal(got.launched, 3);
  assert.equal(got.ceiling, false);
});

test('a place lost is replaced by the next, composed only then', { timeout: 10_000 }, async () => {
  const g = gated([read(1), failed, read(3), read(4), read(5)]);
  const walking = walk(12, g.compose);
  await tick();
  assert.deepEqual(g.started, [0, 1, 2]);
  await g.settle(0);
  await g.settle(2);
  assert.deepEqual(g.started, [0, 1, 2], 'nothing is composed beyond the three while they stand');
  await g.settle(1);
  assert.deepEqual(g.started, [0, 1, 2, 3], 'the fourth only after the second was lost');
  await g.settle(3);
  const got = await walking;
  assert.deepEqual(got.readings.map((r) => r.block), ['T1', 'T3', 'T4']);
  assert.equal(got.launched, 4);
});

test('the shown are the first of the order that passed', { timeout: 10_000 }, async () => {
  const g = gated([read(1), failed, failed, read(4), read(5)]);
  const walking = walk(12, g.compose);
  await tick();
  await g.settle(0);
  await g.settle(1);
  await g.settle(2);
  assert.deepEqual(g.started, [0, 1, 2, 3, 4]);
  // The fifth comes back before the fourth; the order, not the speed, decides the order of what is kept.
  await g.settle(4);
  await g.settle(3);
  const got = await walking;
  assert.deepEqual(got.readings.map((r) => r.index), [0, 3, 4]);
});

test('the ceiling: six composed and two passed shows two', { timeout: 10_000 }, async () => {
  const outcomes = [read(1), failed, failed, read(4), failed, failed, read(7), read(8)];
  const asked: number[] = [];
  const got = await walk(12, async (i) => {
    asked.push(i);
    return outcomes[i] as Outcome<string>;
  });
  assert.deepEqual([...asked].sort((x, y) => x - y), [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(got.readings.map((r) => r.index), [0, 3]);
  assert.equal(got.launched, 6);
  assert.equal(got.ceiling, true);
});

test('none passed: nothing is shown, the ceiling is reached', { timeout: 10_000 }, async () => {
  const got = await walk(12, async () => failed);
  assert.deepEqual(got.readings, []);
  assert.equal(got.launched, 6);
  assert.equal(got.ceiling, true);
});

test('three passing at the sixth is not the ceiling', { timeout: 10_000 }, async () => {
  const outcomes = [failed, failed, failed, read(4), read(5), read(6)];
  const got = await walk(12, async (i) => outcomes[i] as Outcome<string>);
  assert.deepEqual(got.readings.map((r) => r.index), [3, 4, 5]);
  assert.equal(got.ceiling, false);
});

test('fewer in the order than three: all, no ceiling', { timeout: 10_000 }, async () => {
  const asked: number[] = [];
  const got = await walk(2, async (i) => {
    asked.push(i);
    return read(i + 1);
  });
  assert.deepEqual(asked, [0, 1]);
  assert.equal(got.readings.length, 2);
  assert.equal(got.ceiling, false);
  assert.equal((await walk(0, async () => read(1))).launched, 0);
});

test('a place that throws ends the walk with its error', { timeout: 10_000 }, async () => {
  await assert.rejects(
    walk(12, async (i) => {
      if (i === 1) throw new Error('invented');
      return read(i + 1);
    }),
    /invented/,
  );
});

test('a walk that has failed composes nothing more', { timeout: 10_000 }, async () => {
  const doors = [0, 1, 2, 3, 4].map(() => Promise.withResolvers<Outcome<string>>());
  const started: number[] = [];
  const done = walk(12, (i) => {
    started.push(i);
    return (doors[i] as PromiseWithResolvers<Outcome<string>>).promise;
  });
  const caught = assert.rejects(done, /invented/);
  (doors[0] as PromiseWithResolvers<Outcome<string>>).reject(new Error('invented'));
  await tick();
  // A place lost after the failure is not replaced: the night has ended.
  (doors[1] as PromiseWithResolvers<Outcome<string>>).resolve(failed);
  await tick();
  await caught;
  assert.deepEqual(started, [0, 1, 2]);
});
