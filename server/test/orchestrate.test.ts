// The orchestration's engine (the plan's Task 7): one entry run as the table
// says, its check, again once where the table says so, every call counted.
// No model: each answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type Call, ModelFailure } from '../src/models.ts';
import {
  type Asker,
  checked,
  filledIn,
  holdsListWord,
  objectIn,
  occursIn,
  once,
  brokenIds,
  passOf,
  recomposed,
  run,
  seeded,
  wordCount,
} from '../src/orchestrate.ts';

const call = (id: string): Call => ({ step: id as Call['step'], model: 'stand-in', input: 1, output: 1, cacheRead: 0, cacheWrite: 0, cost: 0 });

/** An asker answering each id from its own queue, in order; a thrown value is thrown. */
export function scripted(answers: Record<string, (string | Error)[]>): { ask: Asker; asked: { id: string; words: string; more: Parameters<Asker>[2] }[] } {
  const asked: { id: string; words: string; more: Parameters<Asker>[2] }[] = [];
  const ask: Asker = async (id, words, more) => {
    asked.push({ id, words, more });
    const next = answers[id]?.shift();
    if (next === undefined) throw new Error(`unscripted ${id}`);
    if (next instanceof Error) throw next;
    return { text: next, call: call(id) };
  };
  return { ask, asked };
}

const parse = (a: Record<string, unknown>) => (typeof a['x'] === 'string' ? a['x'] : null);
const check = { id: 'X-check', words: (v: string) => v, passes: passOf };
const pass = JSON.stringify({ pass: true, broken: [] });
const fail = JSON.stringify({ pass: false, broken: ['r'] });

test('one try: the value, its call', async () => {
  const { ask } = scripted({ X: ['{"x":"a"}'] });
  const ran = await run(ask, { id: 'X', words: 'w', parse, tries: 1 });
  assert.equal(ran.value, 'a');
  assert.equal(ran.calls.length, 1);
});

test('a check passing: the value, two calls', async () => {
  const { ask, asked } = scripted({ X: ['{"x":"a"}'], 'X-check': [pass] });
  const ran = await run(ask, { id: 'X', words: 'w', parse, check, tries: 2 });
  assert.equal(ran.value, 'a');
  assert.deepEqual(asked.map((a) => [a.id, a.words]), [['X', 'w'], ['X-check', 'a']]);
});

test('composed again once: a failed check, then the second passes', async () => {
  const { ask } = scripted({ X: ['{"x":"a"}', '{"x":"b"}'], 'X-check': [fail, pass] });
  const ran = await run(ask, { id: 'X', words: 'w', parse, check, tries: 2 });
  assert.equal(ran.value, 'b');
  assert.equal(ran.calls.length, 4);
});

test('twice failed: the fallback, no third try', async () => {
  const { ask, asked } = scripted({ X: ['{"x":"a"}', 'not json'], 'X-check': [fail] });
  const ran = await run(ask, { id: 'X', words: 'w', parse, check, tries: 2 });
  assert.equal(ran.value, null);
  assert.equal(asked.length, 3);
  assert.equal(ran.calls.length, 3);
});

test('one try where the table says no retry', async () => {
  const { ask, asked } = scripted({ X: ['{"y":1}'] });
  assert.equal((await run(ask, { id: 'X', words: 'w', parse, tries: 1 })).value, null);
  assert.equal(asked.length, 1);
});

test("a model's failure is a failed try; the build's is not", async () => {
  const { ask } = scripted({ X: [new ModelFailure(529), '{"x":"a"}'] });
  assert.equal((await run(ask, { id: 'X', words: 'w', parse, tries: 2 })).value, 'a');
  const broken = scripted({ X: [new Error('inserts')] });
  await assert.rejects(run(broken.ask, { id: 'X', words: 'w', parse, tries: 2 }), /inserts/);
});

test('a check alone, again after an amendment', async () => {
  const { ask } = scripted({ 'X-check': [fail] });
  assert.deepEqual((await checked(ask, check, 'a')).passed, false);
});

test('a check alone passing: passed, and its one call', async () => {
  const { ask } = scripted({ 'X-check': [pass] });
  const done = await checked(ask, check, 'a');
  assert.equal(done.passed, true);
  assert.equal(done.calls.length, 1);
});

test('once: the answer and its call; a model failure is none', async () => {
  const { ask } = scripted({ X: ['{"x":"a"}', new ModelFailure(529)] });
  const first = await once(ask, 'X', 'w');
  assert.deepEqual(first.answer, { x: 'a' });
  assert.equal(first.calls.length, 1);
  const second = await once(ask, 'X', 'w');
  assert.equal(second.answer, null);
  assert.equal(second.calls.length, 0);
});

test('fills and blocks reach the asker; a retry sends them', async () => {
  const { ask, asked } = scripted({ X: ['{"y":1}', '{"x":"a"}'], 'X-check': [pass] });
  const more = { fills: { a: '1' }, blocks: ['b'] };
  await run(ask, { id: 'X', words: 'w', ...more, parse, check, tries: 2 });
  assert.deepEqual(asked.map((a) => a.id), ['X', 'X', 'X-check']);
  assert.deepEqual(asked[0]?.more, more);
  assert.deepEqual(asked[1]?.more, more);
  assert.deepEqual(asked[2]?.more, {});
  assert.equal(asked[0]?.words, asked[1]?.words);
});

test('a failed call that was billed is counted, a try lost', async () => {
  const billed = new ModelFailure(-3);
  billed.call = call('X');
  const { ask } = scripted({ X: [billed, '{"x":"a"}'] });
  const ran = await run(ask, { id: 'X', words: 'w', parse, tries: 2 });
  assert.equal(ran.value, 'a');
  assert.equal(ran.calls.length, 2);
  const lone = scripted({ X: [billed] });
  assert.equal((await once(lone.ask, 'X', 'w')).calls.length, 1);
});

test('the verdict: broken all strings, should_hold a boolean', () => {
  assert.equal(passOf({ pass: true, broken: [1] }), null);
  assert.equal(passOf({ pass: true }), null);
  assert.equal(passOf({ pass: true, broken: [], should_hold: 'yes' }), null);
});

test('the verdict, read strictly', () => {
  assert.equal(passOf({ pass: true, broken: [] }), true);
  assert.equal(passOf({ pass: true, broken: ['r'] }), false);
  assert.equal(passOf({ pass: false, broken: [] }), false);
  assert.equal(passOf({ pass: 'yes', broken: [] }), null);
  assert.equal(passOf({ pass: true, broken: [], extra: 1 }), null);
  assert.equal(passOf({ pass: true, broken: [], should_hold: false }), true);
  assert.equal(objectIn('[1]'), null);
});

// Head's message 63: a check names its broken rules as {id, reason}; the checks not yet changed still name strings.
test('the verdict: a broken rule is an id with a reason', () => {
  assert.equal(passOf({ pass: false, broken: [{ id: 'N1', reason: 'r' }] }), false);
  assert.equal(passOf({ pass: true, broken: [{ id: 'N1', reason: 'r' }] }), false);
  assert.equal(passOf({ pass: true, broken: [] }), true);
  for (const broken of [[{ id: 'N1' }], [{ id: 1, reason: 'r' }], [{ id: 'N1', reason: 'r', more: 1 }], [{ reason: 'r' }], [['N1']], [null]]) {
    assert.equal(passOf({ pass: false, broken }), null, JSON.stringify(broken));
  }
});

// Head's message 66: E-check and V-check name the question a broken rule is about (0: the round as a whole).
test('a broken rule may name its question, from 0', () => {
  assert.equal(passOf({ pass: false, broken: [{ id: 'E4', question: 2, reason: 'r' }] }), false);
  assert.equal(passOf({ pass: false, broken: [{ id: 'E23', question: 0, reason: 'r' }] }), false);
  assert.equal(passOf({ pass: true, broken: [{ id: 'V2', question: 1, reason: 'r' }] }), false);
  assert.deepEqual(brokenIds({ pass: false, broken: [{ id: 'E4', question: 2, reason: 'a' }, { id: 'E4', question: 3, reason: 'b' }, { id: 'E9', question: 1, reason: 'c' }] }), ['E4', 'E9']);
  for (const question of ['1', 1.5, -1, null, undefined]) {
    assert.equal(passOf({ pass: false, broken: [{ id: 'E4', question, reason: 'r' }] }), null, String(question));
  }
  assert.equal(passOf({ pass: false, broken: [{ id: 'E4', question: 1, reason: 'r', more: 1 }] }), null);
  assert.equal(passOf({ pass: false, broken: [{ id: 'E4', question: 1 }] }), null);
});

test('the ids a verdict names, in its order, once each', () => {
  assert.deepEqual(brokenIds({ pass: false, broken: [{ id: 'N7', reason: 'a' }, { id: 'N2', reason: 'b' }, { id: 'N7', reason: 'c' }] }), ['N7', 'N2']);
  assert.deepEqual(brokenIds({ pass: false, broken: ['a rule', 'a rule'] }), ['a rule']);
  assert.deepEqual(brokenIds({ pass: true, broken: [] }), []);
  assert.deepEqual(brokenIds({ pass: false }), []);
  assert.deepEqual(brokenIds({ pass: false, broken: [{ id: 'N1', reason: 'r' }, { nope: 1 }, 5, ''] }), ['N1']);
});

test('the second try: the rules file last, after the words', () => {
  const file = 'YOUR LAST ATTEMPT broke these rules.\n{{broken_rules}}\n';
  assert.equal(recomposed('{"tail":1}', file, ['N1: asks', 'N7: costume']), '{"tail":1}\n\nYOUR LAST ATTEMPT broke these rules.\nN1: asks\nN7: costume\n');
  assert.equal(recomposed('w', file, []), 'w\n\nYOUR LAST ATTEMPT broke these rules.\n\n');
  assert.throws(() => recomposed('w', 'no mark here', ['x']), /no-recompose/);
  // A clause is put in as it stands: no `$` code in it works on the file.
  const out = recomposed('w', file, ['N1: costs $& and $$']);
  assert.equal(out, 'w\n\nYOUR LAST ATTEMPT broke these rules.\n' + 'N1: costs $& and $$\n');
});

test("the night's words: exact, any whitespace run matching any", () => {
  assert.equal(occursIn('the  glass\nwas', 'and the glass was warm'), true);
  assert.equal(occursIn('the Glass', 'and the glass was warm'), false);
  assert.equal(occursIn('  ', 'x'), false);
  assert.equal(wordCount(' a  b c '), 3);
});

test('the list words: whole words or phrases, any case', () => {
  const list = 'means, symbol of, deep down';
  assert.equal(holdsListWord('What it Means to you?', list), true);
  assert.equal(holdsListWord('A symbol of rain.', list), true);
  assert.equal(holdsListWord('meanwhile the door', list), false);
  assert.equal(holdsListWord('deep downstairs', list), false);
});

test('a seeded order: the same for one seed, all items kept', () => {
  const items = [1, 2, 3, 4, 5, 6];
  assert.deepEqual(seeded(items, 7), seeded(items, 7));
  assert.deepEqual([...seeded(items, 7)].sort(), items);
  assert.notDeepEqual(seeded(items, 7), seeded(items, 8));
});

test('run-time fills put in; one left unfilled refused', () => {
  assert.equal(filledIn('a {{one}} b {{two}}', { one: '1', two: '2' }), 'a 1 b 2');
  assert.throws(() => filledIn('a {{one}} b {{two}}', { one: '1' }), /fills/);
});
