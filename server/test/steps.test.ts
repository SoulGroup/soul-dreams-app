// The steps by letter (head's message 35 b): each instruction file is named
// by its step's letter, its check model's as the letter with "-check"; one
// table maps a letter to a step of the one interface (models.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { STEPS } from '../src/models.ts';
import { LETTERS, checkLetters, instructionsFor } from '../src/steps.ts';

const all = [
  { name: 'A-check.md', text: 'a check' },
  { name: 'U-read.md', text: 'read' },
  { name: 'U-unread.md', text: 'unread' },
  { name: 'U-check.md', text: 'u check' },
  { name: 'Q-vectors.md', text: 'vectors' },
  { name: 'A.md', text: 'a' },
  { name: 'B.md', text: 'b' },
  { name: 'Z.md', text: 'z' },
  { name: 'settings.md', text: 's' },
  { name: 'AB.md', text: 'ab' },
];
const letters = { A: 'mirror', B: 'opening' } as const;

test('a step gets its own letter file, nothing else', () => {
  assert.deepEqual(instructionsFor('mirror', all, letters), [{ name: 'A.md', text: 'a' }]);
  assert.deepEqual(instructionsFor('opening', all, letters), [{ name: 'B.md', text: 'b' }]);
  assert.deepEqual(instructionsFor('readings', all, letters), []);
});

// The review of message 44: a file is named by its stem (`A`, `A-check`,
// `U-read`), and each stem maps to its own step, so a check step and a letter
// step each get only their own file.
test("a check step gets its own file only", () => {
  const own = { A: 'mirror', 'A-check': 'C-check' } as const;
  assert.deepEqual(instructionsFor('C-check', all, own), [{ name: 'A-check.md', text: 'a check' }]);
  assert.deepEqual(instructionsFor('mirror', all, own), [{ name: 'A.md', text: 'a' }]);
});

test('the reflection steps and their check each get their own file', () => {
  const own = { 'U-read': 'U-read', 'U-unread': 'U-unread', 'U-check': 'U-check' } as const;
  assert.deepEqual(instructionsFor('U-read', all, own), [{ name: 'U-read.md', text: 'read' }]);
  assert.deepEqual(instructionsFor('U-unread', all, own), [{ name: 'U-unread.md', text: 'unread' }]);
  assert.deepEqual(instructionsFor('U-check', all, own), [{ name: 'U-check.md', text: 'u check' }]);
  assert.deepEqual(instructionsFor('Q', all, { 'Q-vectors': 'Q' } as never), [{ name: 'Q-vectors.md', text: 'vectors' }]);
});

test('two letters on one step are refused (message 44)', () => {
  assert.throws(() => checkLetters({ A: 'readings', B: 'readings' }), { message: 'letters' });
  assert.doesNotThrow(() => checkLetters({ A: 'mirror', B: 'correction' }));
  assert.doesNotThrow(() => checkLetters({}));
});

test('the table is empty until the intake, and names only steps', () => {
  assert.deepEqual(LETTERS, {});
  assert.ok(Object.isFrozen(LETTERS));
  for (const step of Object.values(LETTERS)) assert.ok((STEPS as readonly string[]).includes(step as string));
  assert.deepEqual(instructionsFor('readings', all), []);
});

test("A for the mirror, B for the correction, each alone", () => {
  const own = { A: 'mirror', B: 'correction' } as const;
  assert.deepEqual(instructionsFor('mirror', all, own), [{ name: 'A.md', text: 'a' }]);
  assert.deepEqual(instructionsFor('correction', all, own), [{ name: 'B.md', text: 'b' }]);
  assert.deepEqual(instructionsFor('correction', all, { A: 'mirror' }), []);
});
