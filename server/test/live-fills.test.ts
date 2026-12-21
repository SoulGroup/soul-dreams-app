// D186 (question 1): each live entry's own file builds from the real instruction files with nothing left unfilled
// (the run-time fills the retired entries named went with them, head's message 73).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readInserts } from '../src/instructions.ts';
import { LIST_MARK } from '../src/opening-live.ts';
import { readTable, systemOf } from '../src/steps-table.ts';

const dir = new URL('../instructions/', import.meta.url);
const table = readTable(dir);
const inserts = readInserts(dir);
const file = (name: string): string => readFileSync(new URL(name, dir), 'utf8');
const system = (id: string): string => {
  const entry = table.find((e) => e.id === id && e.cohort0);
  if (entry === undefined) throw new Error('no-entry');
  return systemOf(entry, file, inserts.marks);
};
// Head's messages 66 and 73: D, D-check, E, E-check, V and V-check build from the copies with nothing left unfilled;
// D and E carry the founder's TECH·3 list less its in-the-night time words, V carries the whole of it; the rules each
// check is given are its composing file's own built prompt.
test('D, E and V build whole from the copies', () => {
  for (const id of ['D', 'D-check', 'E', 'E-check', 'V', 'V-check']) {
    const text = system(id);
    assert.equal(/⟨[^⟩]*⟩/.test(text), false, id);
    assert.equal(/\{\{[a-z_]+\}\}/.test(text), false, id);
  }
  const night = inserts.marks[LIST_MARK] ?? '';
  const whole = inserts.marks['TECH·3 English'] ?? '';
  assert.notEqual(night, '');
  assert.notEqual(whole, '');
  for (const id of ['D', 'E']) assert.ok(system(id).includes(night), id);
  assert.ok(system('V').includes(whole));
});
