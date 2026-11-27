// The steps by letter (head's message 35 b): each instruction file is named
// by its step's letter, its check model's as the letter with "-check"; one
// table maps a letter to a step of the one interface (models.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { STEPS } from '../src/models.ts';
import { LETTERS, instructionOfLetter, instructionsFor } from '../src/steps.ts';

const all = [
  { name: 'A-check.md', text: 'a check' },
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

test("a step's check model gets the letter's check file", () => {
  assert.deepEqual(instructionsFor('mirror', all, letters, 'check'), [{ name: 'A-check.md', text: 'a check' }]);
  assert.deepEqual(instructionsFor('opening', all, letters, 'check'), []);
});

test('two letters on one step: both, in name order', () => {
  const two = { A: 'readings', B: 'readings' } as const;
  assert.deepEqual(instructionsFor('readings', all, two).map((i) => i.name), ['A.md', 'B.md']);
});

test('the table is empty until the intake, and names only steps', () => {
  assert.deepEqual(LETTERS, {});
  assert.ok(Object.isFrozen(LETTERS));
  for (const step of Object.values(LETTERS)) assert.ok((STEPS as readonly string[]).includes(step as string));
  assert.deepEqual(instructionsFor('readings', all), []);
});

test("one letter's own file, whatever the table says", () => {
  assert.deepEqual(instructionOfLetter('B', all), [{ name: 'B.md', text: 'b' }]);
  assert.deepEqual(instructionOfLetter('A', all), [{ name: 'A.md', text: 'a' }]);
  assert.deepEqual(instructionOfLetter('C', all), []);
  assert.deepEqual(instructionOfLetter('B', []), []);
  assert.deepEqual(instructionOfLetter('Z', all), [{ name: 'Z.md', text: 'z' }]);
});
