// The model's instructions (R7; head's message 33): files dropped into
// server/instructions/, read in name order; the placeholder is not one.
import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import {
  FINGERPRINTS,
  INSTRUCTIONS_STATUSES,
  PLACEHOLDER,
  instructionsStatus,
  parseInserts,
  readInserts,
  readInstructions,
} from '../src/instructions.ts';

const folder = (files: Record<string, string>): URL => {
  const dir = mkdtempSync(join(tmpdir(), 'instructions-'));
  for (const [name, text] of Object.entries(files)) {
    if (name.endsWith('/')) mkdirSync(join(dir, name));
    else writeFileSync(join(dir, name), text);
  }
  return pathToFileURL(`${dir}/`);
};

// Draft 2 is in the folder (the owner's intake): its .md files, the settings
// table beside them and the fingerprints; the placeholder is gone.
test('the folder holds the intake: no placeholder, the table, the fingerprints', () => {
  const here = new URL('../instructions/', import.meta.url);
  const names = readdirSync(here);
  assert.ok(!names.includes(PLACEHOLDER));
  assert.ok(names.includes(FINGERPRINTS) && names.includes('steps.json'));
  const read = readInstructions(here).map((i) => i.name);
  assert.deepEqual(read, names.filter((n) => n.endsWith('.md')).sort());
  assert.ok(read.length > 0 && !read.includes('steps.json'));
  for (const i of readInstructions(here)) assert.equal(i.text, readFileSync(new URL(i.name, here), 'utf8'));
});

test('every .md file but the placeholder, in name order, unchanged', () => {
  const dir = folder({ [PLACEHOLDER]: '', 'b.md': 'two\n', 'a.md': 'one', 'c.txt': 'no', 'e.md/': '' });
  assert.deepEqual(readInstructions(dir), [
    { name: 'a.md', text: 'one' },
    { name: 'b.md', text: 'two\n' },
  ]);
});

test('no folder: an error, never an empty set of instructions', () => {
  assert.throws(() => readInstructions(new URL('gone/', folder({ 'a.md': 'x' }))));
});

// The draft mark (head's message 35 c): the intake's fingerprints say
// whether the instructions are a draft or the approved filing.
test('no fingerprints: the instructions are awaited; Draft 2 is a draft', () => {
  assert.deepEqual(INSTRUCTIONS_STATUSES, ['awaiting', 'draft', 'approved']);
  assert.equal(FINGERPRINTS, 'FINGERPRINTS.txt');
  assert.equal(instructionsStatus(new URL('../instructions/', import.meta.url)), 'draft');
  assert.equal(instructionsStatus(folder({ 'A.md': 'x' })), 'awaiting');
});

test("the fingerprints' second line marks a draft or the approved", () => {
  const head = '# The instructions.\n';
  assert.equal(instructionsStatus(folder({ [FINGERPRINTS]: `${head}# DRAFT: Draft 2\nzip 0\n` })), 'draft');
  assert.equal(instructionsStatus(folder({ [FINGERPRINTS]: `${head}# APPROVED: C1-I\n` })), 'approved');
});

test('anything else in the fingerprints reads as a draft', () => {
  for (const text of ['', '# One line only\n', '# x\n#  APPROVED: y\n', '# x\nAPPROVED\n']) {
    assert.equal(instructionsStatus(folder({ [FINGERPRINTS]: text })), 'draft', text);
  }
});

test('the fingerprints file is never an instruction', () => {
  assert.deepEqual(readInstructions(folder({ [FINGERPRINTS]: '# x\n# DRAFT: y\n', 'A.md': 'a' })), [
    { name: 'A.md', text: 'a' },
  ]);
});

// D182: the inserts the build makes from the checked copies, read strictly.
test('the inserts: marks, lenses and budget, refused on any doubt', () => {
  const lens = { label: 'L', file: 'a-b.md', night: false, waking: null };
  const budget = Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), { lenses: Math.min(n, 3), length: `len ${n}` }]));
  const good = { marks: { 'W1 Must': 'must one' }, lenses: Array.from({ length: 12 }, () => lens), budget, nothing: [] };
  assert.equal(parseInserts(JSON.stringify(good)).marks['W1 Must'], 'must one');
  assert.deepEqual(parseInserts(JSON.stringify({ ...good, nothing: ['x', 'y'] })).nothing, ['x', 'y']);
  const asking = { ...good, lenses: [...good.lenses.slice(1), { ...lens, waking: 'asking' }] };
  assert.equal(parseInserts(JSON.stringify(asking)).lenses[11]?.waking, 'asking');
  const bad = [
    '{',
    JSON.stringify({ ...good, extra: 1 }),
    JSON.stringify({ marks: good.marks, lenses: good.lenses, budget }),
    JSON.stringify({ ...good, nothing: 'none' }),
    JSON.stringify({ ...good, nothing: [''] }),
    JSON.stringify({ ...good, marks: { x: '' } }),
    JSON.stringify({ ...good, lenses: good.lenses.slice(1) }),
    JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, file: '../x.md' }] }),
    JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, night: 'yes' }] }),
    JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, waking: 'station' }] }),
    JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { label: 'L', file: 'a-b.md', night: false }] }),
    JSON.stringify({ ...good, budget: { ...budget, '5': { lenses: 4, length: 'x' } } }),
  ];
  for (const text of bad) assert.throws(() => parseInserts(text), (e: Error) => e.message === 'inserts-file', text);
  const real = readInserts(new URL('../instructions/', import.meta.url));
  assert.equal(real.lenses.length, 12);
  assert.deepEqual([1, 2, 3, 4, 5].map((n) => real.budget[String(n) as '1'].lenses), [1, 2, 3, 3, 3]);
  assert.deepEqual(real.lenses.filter((l) => l.night).map((l) => l.file), ['talmudic.md', 'biblical.md']);
  // TECH·6 is not filed: no answer to the asking is none by its words yet (head's message 52).
  assert.deepEqual(real.nothing, []);
  // The Waking-Material Pass's table: the stance adds Talmudic's purchase, the asking Biblical's; nothing else.
  assert.deepEqual(
    real.lenses.filter((l) => l.waking !== null).map((l) => [l.file, l.waking]),
    [
      ['talmudic.md', 'stance'],
      ['biblical.md', 'asking'],
    ],
  );
});
