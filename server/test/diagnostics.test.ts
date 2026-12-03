// What a night's readings were chosen from, as numbers only (D188): what G's
// markers became, and the readings' plan. Placeholder words (R2, R3).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Inserts } from '../src/instructions.ts';
import { ModelFailure, STEPS } from '../src/models.ts';
import { objectIn, passOf, run } from '../src/orchestrate.ts';
import { freshState, placeMarkers, type State } from '../src/opening-live.ts';
import { readLive } from '../src/reading-live.ts';
import { reflectLive } from '../src/reflection-live.ts';
import type { ReflectionRequest } from '../src/reflection.ts';
import { setSink } from '../src/safe-log.ts';
import { scripted } from './orchestrate.test.ts';

const dreams = ['a door in the field', 'a boat on the sea'];
const door = { word: 'a door', dream: 1 };
const boat = { word: 'a boat', dream: 2 };
const night = { lang: 'en' as const, dreams, turns: [], seed: 3 };

function logged(): { lines: string[]; restore: () => void } {
  const lines: string[] = [];
  return { lines, restore: setSink((l) => lines.push(l)) };
}

const marks = (images: unknown[]) => JSON.stringify({ dreams: [{ dream: 1, images }] });

test('G markers counted: offered, placed, and each drop', async () => {
  const g = marks([
    { word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }, { marker: 'b', evidence: 'not theirs' }, { marker: 'zz', evidence: 'a door' }] },
    { word: 'a ghost', markers: [{ marker: 'a', evidence: 'a door' }] },
  ]);
  const { ask } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })] });
  const log = logged();
  const placed = await placeMarkers(ask, night, { ...freshState(), images: [door, boat] }, []);
  log.restore();
  assert.equal(Array.isArray(placed) ? placed.length : -1, 1);
  assert.deepEqual(log.lines, ['markersPlaced 0 1 2 3 1 1 1 1']);
});

test('a G answer not shaped is counted, once for each try', async () => {
  const { ask } = scripted({ G: [marks([{ word: 'a door' }]), marks([{ word: 'a door' }])] });
  const log = logged();
  const placed = await placeMarkers(ask, night, { ...freshState(), images: [door] }, []);
  log.restore();
  assert.equal(placed, 'failed');
  assert.deepEqual(log.lines, ['markersPlaced 0 0 0 0 0 0 0 0', 'markersPlaced 1 0 0 0 0 0 0 0']);
});

const labels = Array.from({ length: 12 }, (_, i) => `L${i}`);
const inserts: Inserts = {
  marks: {},
  nothing: [],
  lenses: labels.map((label, i) => ({ label, file: `l${i}.md`, night: false, waking: null })),
  budget: Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), { lenses: Math.min(n, 3), length: `len ${n}` }])) as Inserts['budget'],
};
const ctx = {
  inserts,
  lensText: (file: string) => ['## 3. A', `account ${file}`, '## 5. Q', `question ${file}`, '## 6. T', 'x'].join('\n\n'),
  rulesOf: (id: string) => `[rules ${id}]`,
};
const pass = JSON.stringify({ pass: true, broken: [] });
const block = (kind: 'reading' | 'decline') =>
  JSON.stringify({ kind, why: { dream: 1, marker: 'a', span: 'a door', term: 't', text: 'on "a door", a.' }, paragraphs: [{ dream: 1, span: 'a door', text: 'reads "a door".' }] });
const k = (rows: { label: string; word: string }[]) =>
  JSON.stringify({
    lenses: labels.map((label) => ({
      label,
      images: rows.filter((r) => r.label === label).map((r) => ({ word: r.word, purchase: true, evidence: r.word, needs_not_told: [] })),
    })),
  });

test('the readings plan is logged: score, chain, purchases, groups, places', async () => {
  const state: State = {
    ...freshState(),
    images: [door, boat],
    shape: 'full',
    markers: [
      { ...door, marker: 'a', evidence: 'a door in the field' },
      { ...boat, marker: 'b', evidence: 'a boat on the sea' },
    ],
    chosen: door,
  };
  const { ask } = scripted({
    K: [k([{ label: 'L1', word: 'a door' }, { label: 'L2', word: 'a boat' }])],
    N: [block('reading'), block('reading')],
    'N-check': [pass, pass],
    O: ['{"diverges":null}', '{"diverges":null}'],
  });
  const log = logged();
  await readLive(ask, { lang: 'en', dreams, kept: [], turns: [], state, seed: 3 }, ctx);
  log.restore();
  assert.ok(log.lines.includes('readingPlan 3 2 2 2 1 1 0 3'), log.lines.join('|'));
});

test('no marker, no chain: no K, one place drawn', async () => {
  const state: State = { ...freshState(), images: [door, boat], shape: 'full', markers: [] };
  const { ask, asked } = scripted({ N: [block('decline')], 'N-check': [pass] });
  const log = logged();
  await readLive(ask, { lang: 'en', dreams, kept: [], turns: [], state, seed: 3 }, ctx);
  log.restore();
  assert.ok(log.lines.includes('readingPlan 1 0 0 0 0 0 0 1'), log.lines.join('|'));
  assert.equal(asked.some((a) => a.id === 'K'), false);
  assert.equal(asked.filter((a) => a.id === 'N').length, 1);
});

// An answer the build refused, or a check that said no, is a number too (D190):
// the step's place, then 0 not an object, 1 its shape or rules refused, 2 a
// verdict unreadable, 3 a check that did not pass; kind 0 adds the text's length
// and the codes of its first and last character.
const place = (id: string): number => STEPS.indexOf(id as (typeof STEPS)[number]);
const rule = {
  id: 'N',
  words: 'w',
  tries: 2 as const,
  parse: (a: Record<string, unknown>) => (typeof a['x'] === 'string' ? a['x'] : null),
  check: { id: 'N-check', words: (v: string) => v, passes: passOf },
};

test('a try refused is logged: not an object, then its shape', async () => {
  const { ask } = scripted({ N: ['not json at all', '{"y":1}'] });
  const log = logged();
  const ran = await run(ask, rule);
  log.restore();
  assert.equal(ran.value, null);
  assert.deepEqual(log.lines, [`answerRefused ${place('N')} 0 15 110 108`, `answerRefused ${place('N')} 1`]);
});

test('a check that says no, or is unreadable, is logged', async () => {
  const no = JSON.stringify({ pass: false, broken: ['r'] });
  const { ask } = scripted({ N: ['{"x":"a"}', '{"x":"a"}'], 'N-check': [no, '{"pass":"maybe"}'] });
  const log = logged();
  await run(ask, rule);
  log.restore();
  assert.deepEqual(log.lines, [`answerRefused ${place('N-check')} 3`, `answerRefused ${place('N-check')} 2`]);
});

test('a model failure in a run adds no line', async () => {
  const { ask } = scripted({ N: [new ModelFailure(-3), '{"x":"a"}'], 'N-check': [JSON.stringify({ pass: true, broken: [] })] });
  const log = logged();
  const ran = await run(ask, rule);
  log.restore();
  assert.equal(ran.value, 'a');
  assert.deepEqual(log.lines, []);
});

test('a check answering no object is refused', async () => {
  const { ask } = scripted({ N: ['{"x":"a"}', '{"x":"a"}'], 'N-check': ['no', 'no'] });
  const log = logged();
  await run(ask, rule);
  log.restore();
  assert.deepEqual(log.lines, [`answerRefused ${place('N-check')} 0 2 110 111`, `answerRefused ${place('N-check')} 0 2 110 111`]);
  assert.equal(objectIn('no'), null);
});

// What K gave and what stood, and how each place's N went, as numbers (D191).
const withMarkers = (): State => ({
  ...freshState(),
  images: [door, boat],
  shape: 'full',
  markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }],
  chosen: door,
});
const kWith = (word: string, purchase: boolean, evidence: string, needs: string[] = []) =>
  JSON.stringify({
    lenses: labels.map((label) => ({
      label,
      images: label === 'L1' ? [{ word, purchase, evidence, needs_not_told: needs }] : [],
    })),
  });
// Each readingTried line's attempt and outcome (its first number, the tradition's place, left out).
const many = (text: string): string[] => Array.from({ length: 12 }, () => text);
const tried = (lines: string[]) => lines.filter((l) => l.startsWith('readingTried')).map((l) => l.split(' ').slice(2).join(' '));

test('K read: its lenses, entries, purchases claimed, standing, and needing', async () => {
  const log = logged();
  const run1 = scripted({ K: [kWith('a door', true, 'a door in the field', ['station'])], N: many(block('reading')), 'N-check': many(pass), O: many('{"diverges":null}') });
  await readLive(run1.ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx);
  const run2 = scripted({ K: [kWith('a door', true, 'words the account lacks')], N: many(block('reading')), 'N-check': many(pass), O: many('{"diverges":null}') });
  await readLive(run2.ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx);
  log.restore();
  const read = log.lines.filter((l) => l.startsWith('purchaseRead'));
  assert.deepEqual(read, ['purchaseRead 12 1 1 1 1', 'purchaseRead 12 1 1 0 0']);
});

test('a place tried: each attempt and how it ended', async () => {
  const log = logged();
  const { ask } = scripted({
    K: [kWith('a door', true, 'a door in the field')],
    N: [block('reading'), block('reading')],
    'N-check': [JSON.stringify({ pass: false, broken: ['r'] }), pass],
  });
  await readLive(ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx);
  log.restore();
  assert.deepEqual(tried(log.lines), ['0 20', '1 0']);
});

test('a block the build refuses: the check it failed, by place', async () => {
  const log = logged();
  const wrong = JSON.stringify({ kind: 'reading' });
  const { ask } = scripted({ K: [kWith('a door', true, 'a door in the field')], N: [wrong, block('reading')], 'N-check': [pass] });
  await readLive(ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx);
  log.restore();
  assert.deepEqual(tried(log.lines), ['0 1', '1 0']);
});

test('N not an object, a verdict unreadable: their own codes', async () => {
  const log = logged();
  const { ask } = scripted({
    K: [kWith('a door', true, 'a door in the field')],
    N: ['not json', block('reading'), block('reading')],
    'N-check': ['no', pass],
  });
  await readLive(ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx).catch(() => undefined);
  log.restore();
  assert.deepEqual(tried(log.lines), ['0 22', '1 21']);
});

test('the places at the end: reads, declines, failed, and declines unfilled', async () => {
  const ok = logged();
  const a = scripted({ K: [kWith('a door', true, 'a door in the field')], N: [block('reading')], 'N-check': [pass] });
  await readLive(a.ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx);
  ok.restore();
  assert.ok(ok.lines.some((l) => /^readingEnd 1 0 0 0$/.test(l)), ok.lines.join('|'));
  const bad = logged();
  const refused = JSON.stringify({ kind: 'reading' });
  const b = scripted({ K: [kWith('a door', true, 'a door in the field')], N: [refused, refused], 'N-check': [] });
  await assert.rejects(readLive(b.ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx), /reading-unreadable/);
  bad.restore();
  assert.ok(bad.lines.some((l) => /^readingEnd 0 0 1 0$/.test(l)), bad.lines.join('|'));
});

test('a decline failing with none left leaves the place open', async () => {
  const log = logged();
  // The decline's why-line names a dream the night does not have: the build refuses it, and nothing replaces it.
  const lost = JSON.stringify({ kind: 'decline', why: { dream: 9, marker: 'a', span: 'a door', term: 't', text: 'on "a door", a.' }, paragraphs: [] });
  const { ask } = scripted({ K: [kWith('a door', true, 'a door in the field')], N: [lost] });
  await assert.rejects(readLive(ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx), /reading-unreadable/);
  log.restore();
  assert.ok(log.lines.includes('readingEnd 0 0 0 1'), log.lines.join('|'));
});

// The reflection's refusals and N-check's broken rules, as numbers (D192).
const handOver: ReflectionRequest = {
  lang: 'en',
  read: true,
  dreams: ['a door in the field'],
  readings: [{ lens: 2, text: 'the door stands open', kind: 'reading' }],
  marks: [],
  series: null,
  writes: ['I keep walking'],
  from: 0,
  quoted: [],
  given: 0,
};
const reflected = (quotes: unknown[], text = 'You wrote "I keep walking." ' + 'In the dream: "a door in the field".') =>
  JSON.stringify({ reflection: text, quotes, thanked: false, asked_what_app_is: false });
const response = { text: 'I keep walking', from: 'response' };
const dreamQuote = { text: 'a door in the field', from: 'dream' };
const rctx = { lenses: inserts.lenses, rulesOf: (id: string) => `[rules ${id}]` };
const reasonOf = async (u: string): Promise<string[]> => {
  const { ask } = scripted({ 'U-read': [u], 'U-check': [pass] });
  const log = logged();
  await reflectLive(ask, handOver, rctx, 1).catch(() => undefined);
  log.restore();
  return log.lines.filter((l) => l.startsWith('answerRefused'));
};

test('a reflection refused says by which rule', async () => {
  const u = place('U-read');
  const flags = JSON.stringify({ reflection: 'x.', quotes: [response], thanked: 'yes', asked_what_app_is: false });
  assert.deepEqual(await reasonOf(flags), [`answerRefused ${u} 1 1`]);
  assert.deepEqual(await reasonOf(JSON.stringify({ thanked: false, asked_what_app_is: false, more: 1 })), [`answerRefused ${u} 1 2`]);
  assert.deepEqual(await reasonOf(reflected([])), [`answerRefused ${u} 1 3`]);
  assert.deepEqual(await reasonOf(reflected([response], 'You wrote "I keep walking"?')), [`answerRefused ${u} 1 4`]);
  assert.deepEqual(await reasonOf(reflected([dreamQuote, response])), [`answerRefused ${u} 1 5`]);
  assert.deepEqual(await reasonOf(reflected([response, { text: 'a cat', from: 'dream' }])), [`answerRefused ${u} 1 6`]);
  assert.deepEqual(await reasonOf(reflected([response, dreamQuote], 'You wrote "I keep walking." And more.')), [`answerRefused ${u} 1 7`]);
  assert.deepEqual(await reasonOf(reflected([response, response])), [`answerRefused ${u} 1 8`]);
});

test('a reflection whose check says no: the check logged', async () => {
  const { ask } = scripted({ 'U-read': [reflected([response, dreamQuote])], 'U-check': [JSON.stringify({ pass: false, broken: ['r'] })] });
  const log = logged();
  await assert.rejects(reflectLive(ask, handOver, rctx, 1), /reflection-unreadable/);
  log.restore();
  assert.deepEqual(log.lines, [`answerRefused ${place('U-check')} 3`]);
  const unread = scripted({ 'U-read': [reflected([response, dreamQuote])], 'U-check': ['{"pass":"maybe","broken":[]}'] });
  const again = logged();
  await assert.rejects(reflectLive(unread.ask, handOver, rctx, 1), /reflection-unreadable/);
  again.restore();
  assert.deepEqual(again.lines, [`answerRefused ${place('U-check')} 2`]);
});

test('N-check saying no: the rules, by place in N', async () => {
  const log = logged();
  const no = JSON.stringify({ pass: false, broken: ['[rules N]', 'a rule not in N', 'rules'] });
  const { ask } = scripted({ K: [kWith('a door', true, 'a door in the field')], N: [block('reading'), block('reading')], 'N-check': [no, pass] });
  await readLive(ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx);
  log.restore();
  const broken = log.lines.filter((l) => l.startsWith('readingBroken')).map((l) => l.split(' ').slice(2).join(' '));
  assert.deepEqual(broken, ['0 0 3 0 -1 1']);
});

test('a decline N-check refuses is logged as a decline, once', async () => {
  const log = logged();
  const no = JSON.stringify({ pass: false, broken: ['[rules N]'] });
  const { ask } = scripted({ K: [kWith('a door', true, 'a door in the field')], N: [block('decline')], 'N-check': [no] });
  await readLive(ask, { lang: 'en', dreams, kept: [], turns: [], state: withMarkers(), seed: 3 }, ctx).catch(() => undefined);
  log.restore();
  assert.deepEqual(log.lines.filter((l) => l.startsWith('readingBroken')).map((l) => l.split(' ').slice(2).join(' ')), ['0 1 1 0']);
});
