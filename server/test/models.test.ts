// Every model call through one interface (head's message 34): the model
// named per step in one table; each call's tokens and cost counted and
// logged as numbers only.
import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { type Caller, CHOICES, CLAUDE_NAMES, COHORT0_MODELS, callModel, costOf, ModelFailure, STEPS, validPrice } from '../src/models.ts';
import { setSink } from '../src/safe-log.ts';

let lines: string[] = [];
let restore = (): void => {};
beforeEach(() => {
  lines = [];
  restore = setSink((line) => {
    lines.push(line);
  });
});
afterEach(() => {
  restore();
});

const prompt = { fixed: ['instructions'], words: '{"dreams":["a"]}' };
const price = { input: 4, output: 20, cacheRead: 1, cacheWrite: 5 };
const answers = (usage = { input: 10, output: 2, cacheRead: 3, cacheWrite: 4 }): Caller => async () => ({ text: 'never logged', usage });

test('the steps and their models: Opus for each (D213)', () => {
  assert.deepEqual(STEPS, ['mirror', 'correction', 'night']);
  assert.deepEqual(CHOICES, {
    mirror: { model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 8000 },
    correction: { model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 1000 },
    night: { model: 'claude-opus-5-5', effort: 'medium', maxOutputTokens: 8000 },
  });
  assert.equal(COHORT0_MODELS, 'anthropic');
});

test("a call goes to its step's model, and comes back counted", async () => {
  const seen: unknown[] = [];
  const caller: Caller = async (choice, p) => {
    seen.push([choice, p]);
    return answers()(choice, p);
  };
  const answer = await callModel('night', prompt, caller, price);
  assert.deepEqual(seen, [[CHOICES.night, prompt]]);
  assert.deepEqual(answer.call, { step: 'night', model: 'claude-opus-5-5', input: 10, output: 2, cacheRead: 3, cacheWrite: 4, cost: 103 });
  assert.deepEqual(lines, [`modelUsage 2 ${CLAUDE_NAMES.indexOf('claude-opus-5-5')} 10 2 3 4 103`]);
});

test('a cost is a whole number of millionths', async () => {
  const answer = await callModel('mirror', prompt, answers({ input: 736, output: 166, cacheRead: 0, cacheWrite: 0 }), { ...price, input: 4.4, output: 22 });
  assert.equal(answer.call.cost, 6890);
});

test('no price: the call fails before any request', async () => {
  let asked = 0;
  const caller: Caller = async (choice, p) => {
    asked++;
    return answers()(choice, p);
  };
  await assert.rejects(callModel('mirror', prompt, caller, { ...price, output: NaN }), { message: 'no-price' });
  assert.equal(asked, 0);
});

test('the cost: each count at its price, in millionths', () => {
  assert.equal(costOf(price, { input: 1000, output: 100, cacheRead: 10, cacheWrite: 2 }), 4000 + 2000 + 10 + 10);
  assert.equal(validPrice(price), true);
  for (const bad of [null, 3, {}, { ...price, input: -1 }, { ...price, cacheRead: Infinity }]) assert.equal(validPrice(bad), false);
});

test('a model failing: the call fails, nothing logged', async () => {
  const caller: Caller = async () => {
    throw new Error('invented failure text');
  };
  await assert.rejects(callModel('night', prompt, caller, price));
  assert.deepEqual(lines, []);
});

test('a model failing by code: code and why, numbers only', async () => {
  const failing = (failure: ModelFailure): Caller => async () => {
    throw failure;
  };
  await assert.rejects(callModel('mirror', prompt, failing(new ModelFailure(-2)), price), (e: unknown) => e instanceof ModelFailure && e.code === -2 && e.message === 'model');
  await assert.rejects(callModel('correction', prompt, failing(new ModelFailure(400, undefined, 11)), price));
  assert.deepEqual(lines, ['modelFailed 0 0 -2', 'modelFailed 1 0 400 11']);
});

// D186 (question 3): a failed call that was billed is counted and logged like any other.
test('a failure that carries its tokens is counted, with its cost', async () => {
  const caller: Caller = async () => {
    throw new ModelFailure(-3, { input: 7, output: 5, cacheRead: 1, cacheWrite: 2 });
  };
  await assert.rejects(callModel('night', prompt, caller, price), (e: unknown) => e instanceof ModelFailure && e.call?.cost === 139 && e.call.step === 'night');
  assert.deepEqual(lines, ['modelFailed 2 0 -3', 'modelUsage 2 0 7 5 1 2 139']);
});
