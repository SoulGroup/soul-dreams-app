// Draft 2's known-bad tables, read from the one checked copy of its tests
// sections (head's message 45): each model check is shown failing at least
// once (C156-I section 4; LP-23). The outputs are the documents' own, read
// here and never written; a check's tail and its fail marker are not in the
// tables, so the script's own fixtures stay unwritten (R7) and this only
// proves that every check has an output to be shown failing on.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { STEP_RUNS, readTable } from '../src/steps-table.ts';
import { checkOf, knownBadTables, parseKnownBad } from '../scripts/known-bad-table.ts';

const COPY = new URL('../scripts/draft2/', import.meta.url);
const files = (): string[] => readdirSync(COPY).filter((n) => n.endsWith('.fixtures.md')).sort();
const table = (): Map<string, string[]> => knownBadTables(COPY);

test('a table row and an inline label give the output', () => {
  const text = [
    '## 6. Tests',
    '',
    '**Known-bad fixtures.** The paragraph runs on',
    'a second line.',
    '| Check | Known-bad output |',
    '|---|---|',
    '| C-check | first output |',
    '| D-check (close lines) | second; third |',
    '',
    'prose',
    '',
    '**Known-bad (U-check).** inline one',
    'continued here.',
    '',
    'after',
  ].join('\n');
  const got = parseKnownBad(text);
  assert.deepEqual([...got.entries()], [
    ['C-check', ['first output']],
    ['D-check', ['second; third']],
    ['U-check', ['inline one continued here.']],
  ]);
});

test('no label or another header is no table', () => {
  assert.deepEqual([...parseKnownBad('| Check | Other |\n|---|---|\n| C-check | x |\n').entries()], []);
  assert.deepEqual([...parseKnownBad(['**Known-bad fixtures.**', '| Check | Other |', '|---|---|', '| C-check | x |'].join('\n')).entries()], []);
  assert.deepEqual([...parseKnownBad('nothing here').entries()], []);
});

test('a check name is its id, or null', () => {
  assert.equal(checkOf('E-check'), 'E-check');
  assert.equal(checkOf('D-check (close lines)'), 'D-check');
  assert.equal(checkOf('Check'), null);
  assert.equal(checkOf('e-check'), null);
  assert.equal(checkOf('see E-check'), null);
});

test('the copy holds the four documents that have a tests section', () => {
  assert.equal(files().length, 4);
});

test('every check has a known-bad output in the copy', () => {
  const checks = readTable(new URL('../instructions/', import.meta.url))
    .filter((s) => s.role === 'check' && s.cohort0)
    .map((s) => s.id)
    .sort();
  // K-check (head's message 54) and U-unread-check (message 63) are new and the documents give them no known-bad
  // output yet: owed, asked of the head.
  const owed = ['K-check', 'U-unread-check', 'V-check', 'Y-check', 'Z-check'];
  // The documents still give rows to checks whose steps retired: X (message 34) and G, I, L, P and Q (message 73).
  // No step carries them, so none is run.
  const retired = ['X-check', 'G-check', 'I-check', 'L-check', 'P-check', 'Q-check'];
  assert.deepEqual([...table().keys()].filter((c) => !retired.includes(c)).sort(), checks.filter((c) => !owed.includes(c)));
  for (const id of retired) assert.equal(checks.includes(id), false, id);
  assert.deepEqual(checks, Object.keys(STEP_RUNS).filter((s) => s.endsWith('-check')).sort());
});

test('each check has the rows the documents give it', () => {
  const counts = Object.fromEntries([...table()].map(([id, outputs]) => [id, outputs.length]));
  assert.deepEqual(counts, {
    'C-check': 1,
    'D-check': 2,
    'E-check': 1,
    'G-check': 1,
    'I-check': 1,
    'L-check': 1,
    'N-check': 1,
    'P-check': 1,
    'Q-check': 1,
    'U-check': 1,
    'X-check': 1, // the document's row for a retired step: never run
  });
});

test('an output is a cell of the copy, word for word', () => {
  const all = files().map((n) => readFileSync(new URL(n, COPY), 'utf8')).join('\n');
  for (const outputs of table().values()) {
    for (const output of outputs) {
      assert.ok(output.length > 0);
      assert.ok(all.replace(/\s+/g, ' ').includes(output.replace(/\s+/g, ' ')));
    }
  }
});
