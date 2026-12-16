// Every model call through one interface (head's message 34): the model
// named per step in one setting; each call's tokens and cost counted and
// logged as numbers only; prompt caching off until AWS's pages say it fits
// retention mode none; the stand-in behind it like any model.
import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
  ACTIVE,
  type Caller,
  MODELS,
  MODELS_LIVE,
  ModelFailure,
  PRICES,
  PROMPT_CACHING,
  SETUP,
  SETUPS,
  STAND_INS,
  STAND_IN_SCENERY,
  STAND_IN_TEXT,
  LETTER_STEPS,
  STEPS,
  callModel,
  costOf,
  standInCaller,
  standInSceneryCaller,
} from '../src/models.ts';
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

test('the steps, and one setting naming each step its model', () => {
  assert.deepEqual(STEPS.slice(0, 8), ['mirror', 'opening', 'readings', 'checks', 'scenery', 'recurrence', 'reflection', 'correction']);
  // Head's message 44, item 65: one step for each letter after them, so no logged place moves.
  assert.deepEqual(STEPS.slice(8), LETTER_STEPS);
  assert.equal(new Set(STEPS).size, STEPS.length);
  assert.deepEqual(MODELS, [
    'stand-in',
    'stand-in-scenery',
    'stand-in-mirror',
    'stand-in-opening',
    'stand-in-reflection',
    'stand-in-correction',
    'claude-opus-5-5',
    'claude-sonnet-5-5',
    'claude-haiku-5-5',
  ]);
  assert.deepEqual(Object.keys(SETUP), [...STEPS]);
  for (const step of STEPS) {
    assert.deepEqual(SETUP[step], { model: STAND_INS[step] });
  }
  assert.ok(Object.isFrozen(SETUP));
});

test('setups A and B; B in force; both stand-ins for now', () => {
  assert.deepEqual(Object.keys(SETUPS), ['A', 'B']);
  assert.equal(ACTIVE, 'B');
  assert.equal(SETUP, SETUPS.B);
  assert.deepEqual(SETUPS.B, SETUPS.A);
  assert.ok(Object.isFrozen(SETUPS) && Object.isFrozen(SETUPS.B));
});

test('the models are switched off: every step has its stand-in', () => {
  assert.equal(MODELS_LIVE, false);
  assert.deepEqual(Object.keys(STAND_INS), [...STEPS]);
  assert.deepEqual(STAND_INS, {
    mirror: 'stand-in-mirror',
    opening: 'stand-in-opening',
    readings: 'stand-in',
    checks: 'stand-in',
    scenery: 'stand-in-scenery',
    recurrence: 'stand-in',
    reflection: 'stand-in-reflection',
    correction: 'stand-in-correction',
    ...Object.fromEntries(LETTER_STEPS.map((l) => [l, 'stand-in'])),
  });
  assert.ok(Object.isFrozen(STAND_INS));
});

test("while off, a call goes to its step's stand-in", async () => {
  const seen: string[] = [];
  const named = (name: string): Caller => async () => {
    seen.push(name);
    return { text: 'x', usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } };
  };
  const callers = { 'stand-in': named('stand-in'), 'stand-in-scenery': named('scenery') };
  const setup = { ...SETUP, readings: { model: 'stand-in-scenery' as const } };
  const off = await callModel('readings', prompt, { setup, callers, caching: false, live: false });
  const on = await callModel('readings', prompt, { setup, callers, caching: false, live: true });
  assert.deepEqual(seen, ['stand-in', 'scenery']);
  assert.equal(off.call.model, 'stand-in');
  assert.equal(on.call.model, 'stand-in-scenery');
});

// A live call whose step is run by instruction files and is given none fails
// before any request: never a model with no instructions.
test('a live call with no instruction files fails closed', async () => {
  let asked = 0;
  const caller: Caller = async () => {
    asked++;
    return { text: 'x', usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } };
  };
  const deps = { setup: SETUP, callers: { 'stand-in-mirror': caller }, caching: false };
  const bare = { fixed: [], words: 'w' };
  const given = { fixed: ['an instruction'], words: 'w' };
  const needs = () => true;
  await assert.rejects(callModel('mirror', bare, { ...deps, live: true, instructed: needs }), { message: 'no-instructions' });
  assert.equal(asked, 0);
  await callModel('mirror', given, { ...deps, live: true, instructed: needs });
  await callModel('mirror', bare, { ...deps, live: false, instructed: needs });
  await callModel('mirror', bare, { ...deps, live: true, instructed: () => false });
  await callModel('mirror', bare, { ...deps, live: true });
  assert.equal(asked, 4);
});

test('prompt caching is off until confirmed', () => {
  assert.equal(PROMPT_CACHING, false);
});

test("a call goes to its step's model and effort", async () => {
  const seen: unknown[] = [];
  const caller: Caller = async (choice, p, cache) => {
    seen.push([choice, p, cache]);
    return { text: 'x', usage: { input: 10, output: 2, cacheRead: 3, cacheWrite: 4 } };
  };
  const setup = { ...SETUP, readings: { model: 'stand-in' as const, effort: 'high' as const } };
  const answer = await callModel('readings', prompt, { setup, callers: { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller }, caching: false, live: true });
  assert.deepEqual(seen, [[{ model: 'stand-in', effort: 'high' }, prompt, false]]);
  assert.deepEqual(answer, {
    text: 'x',
    call: { step: 'readings', model: 'stand-in', input: 10, output: 2, cacheRead: 3, cacheWrite: 4, cost: 0 },
  });
});

test('each call logs its step, model, tokens and cost, numbers only', async () => {
  const caller: Caller = async () => ({ text: 'never logged', usage: { input: 7, output: 5, cacheRead: 1, cacheWrite: 2 } });
  await callModel('scenery', prompt, { setup: SETUP, callers: { 'stand-in': standInCaller, 'stand-in-scenery': caller }, caching: false, live: false });
  assert.deepEqual(lines, ['modelUsage 4 1 7 5 1 2 0']);
});

test("the correction step: its stand-in, usage name and place", async () => {
  const caller: Caller = async () => ({ text: 'x', usage: { input: 1, output: 2, cacheRead: 0, cacheWrite: 0 } });
  const answered = await callModel('correction', prompt, { setup: SETUP, callers: { 'stand-in-correction': caller }, caching: false, live: false });
  assert.equal(answered.call.step, 'correction');
  assert.equal(answered.call.model, 'stand-in-correction');
  assert.deepEqual(lines, ['modelUsage 7 5 1 2 0 0 0']);
  assert.deepEqual(SETUP.correction, { model: 'stand-in-correction' });
  assert.deepEqual(SETUPS.B.correction, { model: 'stand-in-correction' });
  assert.deepEqual(PRICES['stand-in-correction'], { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
});

test('the cost: each count at its price, in millionths', () => {
  assert.deepEqual(PRICES['stand-in'], { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
  // The stand-ins cost nothing; Claude's prices are unset until AWS's page is read.
  for (const model of MODELS.filter((m) => m.startsWith('stand-in'))) {
    assert.deepEqual(PRICES[model], { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
  }
  for (const model of MODELS.filter((m) => m.startsWith('claude'))) assert.ok(Number.isNaN(PRICES[model].input));
  const price = { input: 4, output: 20, cacheRead: 1, cacheWrite: 5 };
  assert.equal(costOf(price, { input: 1000, output: 100, cacheRead: 10, cacheWrite: 2 }), 4000 + 2000 + 10 + 10);
});

test("a model failing: the call fails, nothing logged", async () => {
  const caller: Caller = async () => {
    throw new Error('invented failure text');
  };
  await assert.rejects(
    callModel('readings', prompt, { setup: SETUP, callers: { 'stand-in': caller, 'stand-in-scenery': caller }, caching: false, live: false }),
  );
  assert.deepEqual(lines, []);
});

test('a model failing by code: the call fails, its code logged', async () => {
  const caller: Caller = async () => {
    throw new ModelFailure(-2);
  };
  await assert.rejects(
    callModel('mirror', prompt, { setup: SETUP, callers: { 'stand-in-mirror': caller }, caching: false, live: false }),
    (e: unknown) => e instanceof ModelFailure && e.code === -2 && e.message === 'model',
  );
  assert.deepEqual(lines, ['modelFailed 0 2 -2']);
});

// Why a request was refused goes with its code, as one number (R3).
test('a refusal with a reason is logged with it', async () => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  const caller: Caller = async () => {
    throw new ModelFailure(400, undefined, 11);
  };
  try {
    await assert.rejects(callModel('mirror', prompt, { setup: SETUP, callers: { 'stand-in-mirror': caller }, caching: false, live: false }));
  } finally {
    restore();
  }
  assert.deepEqual(lines, ['modelFailed 0 2 400 11']);
});

test('the stand-in: the same placeholder, zero tokens, whatever asked', async () => {
  const one = await standInCaller({ model: 'stand-in' }, prompt, false);
  const two = await standInCaller({ model: 'stand-in' }, { fixed: [], words: 'other' }, true);
  assert.deepEqual(one, { text: STAND_IN_TEXT, usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } });
  assert.deepEqual(two, one);
});

test("the scenery stand-in: one fixed scene, zero tokens, whatever asked", async () => {
  const one = await standInSceneryCaller({ model: 'stand-in-scenery' }, prompt, false);
  const two = await standInSceneryCaller({ model: 'stand-in-scenery' }, { fixed: [], words: '' }, true);
  assert.deepEqual(one, { text: STAND_IN_SCENERY, usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } });
  assert.deepEqual(two, one);
});

test('a model with no caller: the call fails, nothing logged', async () => {
  await assert.rejects(callModel('mirror', prompt, { setup: SETUP, callers: {}, caching: false, live: false }));
  assert.deepEqual(lines, []);
});

// D186 (question 3): a failed call that was billed is counted and logged like any other.
test('a failure that carries its tokens is counted, with its cost', async () => {
  const counts = { input: 7, output: 5, cacheRead: 1, cacheWrite: 2 };
  const caller: Caller = async () => {
    throw new ModelFailure(-3, counts);
  };
  const callers = { 'stand-in': standInCaller, 'stand-in-scenery': caller };
  await assert.rejects(
    callModel('scenery', prompt, { setup: SETUP, callers, caching: false, live: false }),
    (e: unknown) =>
      e instanceof ModelFailure &&
      JSON.stringify(e.call) === JSON.stringify({ step: 'scenery', model: 'stand-in-scenery', input: 7, output: 5, cacheRead: 1, cacheWrite: 2, cost: 0 }),
  );
  assert.deepEqual(lines, ['modelFailed 4 1 -3', 'modelUsage 4 1 7 5 1 2 0']);
});
