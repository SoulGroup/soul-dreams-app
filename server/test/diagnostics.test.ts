// What a night's readings were chosen from, as numbers only (D188): what G's
// markers became, and the readings' plan. Placeholder words (R2, R3).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Inserts } from '../src/instructions.ts';
import { freshState, placeMarkers, type State } from '../src/opening-live.ts';
import { readLive } from '../src/reading-live.ts';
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
