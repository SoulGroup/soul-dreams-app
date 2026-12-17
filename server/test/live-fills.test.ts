// D186 (question 1): each run-time fill a live entry's own file names is given by the code that
// runs it, checked against the real instruction files. The asker here does what the handler's
// does first: put the fills into the entry's system prompt, which refuses one left unfilled.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readInserts } from '../src/instructions.ts';
import { freshState, openLive, type Night } from '../src/opening-live.ts';
import { type Asker, filledIn } from '../src/orchestrate.ts';
import { readTable, systemOf } from '../src/steps-table.ts';
import type { Turn } from '../src/turns.ts';
import { scripted } from './orchestrate.test.ts';

const dir = new URL('../instructions/', import.meta.url);
const table = readTable(dir);
const inserts = readInserts(dir);
const file = (name: string): string => readFileSync(new URL(name, dir), 'utf8');
const system = (id: string): string => {
  const entry = table.find((e) => e.id === id && e.cohort0);
  if (entry === undefined) throw new Error('no-entry');
  return systemOf(entry, file, inserts.marks);
};
const t = (answer: string): Turn => ({ kind: 'round', questions: [{ n: 1, kind: 'detail', question: '[question]' }], acknowledgement: null, answer });

test("the bridge fills I's file, one other image to a line", async () => {
  const answers = scripted({
    G: [JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }] }] }] })],
    'G-check': [JSON.stringify({ fail: [] })],
    I: [JSON.stringify({ W5: 'What does a door touch?' })],
    'I-check': [JSON.stringify({ should_hold: false, pass: true, broken: [] })],
  });
  const ask: Asker = async (id, words, more) => {
    filledIn(system(id), more?.fills ?? {});
    return answers.ask(id, words, more);
  };
  const night: Night = { lang: 'en', dreams: ['a door in the field. the bell rang. a cat sat'], turns: [t('a door, mostly')], seed: 7 };
  const images = [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }, { word: 'a cat', dream: 1 }];
  const state = { ...freshState(), images, shape: 'full' as const, stop: 'composition_failed' as const };
  const rules = (id: string): string => filledIn(system(id), { other_images: 'the bell\na cat' });
  const opened = await openLive(ask, night, state, { marks: inserts.marks, rulesOf: (id) => system(id), nothing: [], labels: [], firstPerson: { exact: [], anyCase: [] }, recompose: { file: '{{broken_rules}}', rules: {} } });
  assert.deepEqual(opened.next, { kind: 'bridge', line: 'What does a door touch?', image: 'a door' });
  assert.deepEqual(answers.asked.find((a) => a.id === 'I')?.more?.fills, { other_images: 'the bell\na cat' });
  const check = JSON.parse(answers.asked.find((a) => a.id === 'I-check')?.words ?? '{}');
  assert.equal(check.rules, rules('I'));
});

// Head's message 66: E, E-check, V and V-check build from the copies with nothing left unfilled, and E and V carry the
// founder's TECH·3 list; the rules each check is given are its composing file's own built prompt.
test('the rounds and the reflective questions build whole from the copies', () => {
  for (const id of ['E', 'E-check', 'V', 'V-check']) {
    const text = system(id);
    assert.equal(/⟨[^⟩]*⟩/.test(text), false, id);
    assert.equal(/\{\{[a-z_]+\}\}/.test(text), false, id);
  }
  const list = inserts.marks['TECH·3 English'] ?? '';
  assert.notEqual(list, '');
  for (const id of ['E', 'V']) assert.ok(system(id).includes(list), id);
});
