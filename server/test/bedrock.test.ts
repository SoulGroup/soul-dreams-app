// The Bedrock adapter (D170 item 4; D164 item 3): Claude through the EU
// inference profiles in eu-north-1, behind the one interface, tested here
// against a fake `converse`; the models stay switched off (MODELS_LIVE
// false) and nothing here reaches AWS. Profile ids and prices are unset
// until AWS's own pages are read, and a call with either unset fails.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type Converse, type ConverseInput, PROFILE_IDS, bedrockCaller, tokensFor } from '../src/bedrock.ts';
import { THINKING_ROOM } from '../src/effort.ts';
import { CLAUDE_NAMES, MODELS, MODELS_LIVE, PRICES, STAND_INS, STEPS, callModel, validPrice, type CallDeps, type ModelChoice } from '../src/models.ts';

const PROFILES = {
  'claude-opus-5-5': 'profile-opus',
  'claude-sonnet-5-5': 'profile-sonnet',
  'claude-haiku-5-5': 'profile-haiku',
} as const;

const answered: Converse = async () => ({
  output: { message: { content: [{ text: '[answer a]' }, { text: '[answer b]' }] } },
  usage: { inputTokens: 11, outputTokens: 7, cacheReadInputTokens: 0, cacheWriteInputTokens: 0 },
});

const choice = { model: 'claude-opus-5-5', maxOutputTokens: 200 } as const;
const prompt = { fixed: ['[fixed one]', '[fixed two]'], words: '[the words]' };

test('off: profiles and prices unset, the models not live', () => {
  assert.equal(MODELS_LIVE, false);
  assert.deepEqual(PROFILE_IDS, {});
  for (const name of CLAUDE_NAMES) {
    assert.ok(MODELS.includes(name));
    assert.ok(Number.isNaN(PRICES[name].input), name);
  }
  // Every step still calls its stand-in.
  for (const stand of Object.values(STAND_INS)) assert.ok(stand.startsWith('stand-in'));
});

test('a request: fixed text as the system, words last', async () => {
  let seen: ConverseInput | undefined;
  const caller = bedrockCaller(async (input) => {
    seen = input;
    return answered(input);
  }, PROFILES);
  const got = await caller(choice, prompt, false);
  assert.deepEqual(seen, {
    modelId: 'profile-opus',
    system: [{ text: '[fixed one]' }, { text: '[fixed two]' }],
    messages: [{ role: 'user', content: [{ text: '[the words]' }] }],
    inferenceConfig: { maxTokens: 200 + THINKING_ROOM },
    additionalModelRequestFields: { output_config: { effort: 'low' } },
  });
  assert.equal(got.text, '[answer a][answer b]');
  assert.deepEqual(got.usage, { input: 11, output: 7, cacheRead: 0, cacheWrite: 0 });
});

test('thinking as effort, never a budget, the room on top', async () => {
  let seen: ConverseInput | undefined;
  const caller = bedrockCaller(async (input) => {
    seen = input;
    return answered(input);
  }, PROFILES);
  await caller({ model: 'claude-sonnet-5-5', reasoningCap: 1024, maxOutputTokens: 500 }, prompt, false);
  assert.equal(seen?.modelId, 'profile-sonnet');
  assert.deepEqual(seen?.additionalModelRequestFields, { output_config: { effort: 'medium' }, thinking: { type: 'adaptive' } });
  assert.equal(JSON.stringify(seen).includes('budget'), false);
  assert.equal(seen?.inferenceConfig.maxTokens, 500 + THINKING_ROOM);
  await caller({ model: 'claude-haiku-5-5', maxOutputTokens: 200 }, prompt, false);
  assert.deepEqual(seen?.additionalModelRequestFields, { output_config: { effort: 'low' }, thinking: { type: 'disabled' } });
  assert.equal(tokensFor({ model: 'claude-sonnet-5-5', reasoningCap: 1024, maxOutputTokens: 500 }), 500 + THINKING_ROOM);
  assert.equal(tokensFor({ model: 'claude-haiku-5-5', maxOutputTokens: 200 }), 200 + THINKING_ROOM);
});

test('what fails, with a code and never a word', async () => {
  const caller = bedrockCaller(answered, PROFILES);
  const bad: [string, () => Promise<unknown>][] = [
    ['no-profile', () => bedrockCaller(answered)(choice, prompt, false)],
    ['no-profile', () => caller({ model: 'stand-in', maxOutputTokens: 5 }, prompt, false)],
    ['no-max', () => caller({ model: 'claude-opus-5-5' }, prompt, false)],
    ['no-caching', () => caller(choice, prompt, true)],
    ['no-words', () => caller(choice, { fixed: [], words: '' }, false)],
    ['no-text', () => bedrockCaller(async () => ({ usage: { inputTokens: 1, outputTokens: 1 } }), PROFILES)(choice, prompt, false)],
    ['no-usage', () => bedrockCaller(async () => ({ output: { message: { content: [{ text: 'x' }] } } }), PROFILES)(choice, prompt, false)],
    ['bad-usage', () => bedrockCaller(async () => ({ output: { message: { content: [{ text: 'x' }] } }, usage: { inputTokens: -1, outputTokens: 1 } }), PROFILES)(choice, prompt, false)],
  ];
  for (const [code, run] of bad) await assert.rejects(run, { message: code }, code);
});

test('missing cache counts read none; client failures show', async () => {
  const caller = bedrockCaller(async () => ({
    output: { message: { content: [{ text: '[x]' }] } },
    usage: { inputTokens: 3, outputTokens: 4 },
  }), PROFILES);
  assert.deepEqual((await caller(choice, prompt, false)).usage, { input: 3, output: 4, cacheRead: 0, cacheWrite: 0 });
  const failing = bedrockCaller(async () => {
    throw new Error('client');
  }, PROFILES);
  await assert.rejects(() => failing(choice, prompt, false), { message: 'client' });
});

const every = (c: ModelChoice) => Object.fromEntries(STEPS.map((step) => [step, c])) as CallDeps['setup'];

test('through the interface: a price costs it, none fails', async () => {
  const priced = { input: 5, output: 25, cacheRead: 0, cacheWrite: 0 };
  const deps = (price: typeof priced | undefined): CallDeps => ({
    setup: every(choice),
    callers: { 'claude-opus-5-5': bedrockCaller(answered, PROFILES) },
    caching: false,
    live: true,
    ...(price === undefined ? {} : { prices: { 'claude-opus-5-5': price } }),
  });
  const { text, call } = await callModel('readings', prompt, deps(priced));
  assert.equal(text, '[answer a][answer b]');
  assert.equal(call.cost, 11 * 5 + 7 * 25);
  await assert.rejects(() => callModel('readings', prompt, deps(undefined)), { message: 'no-price' });
});

test('a price is four finite numbers, none below zero', () => {
  const ok = { input: 5, output: 25, cacheRead: 0, cacheWrite: 0 };
  assert.equal(validPrice(ok), true);
  assert.equal(validPrice({ ...ok, output: 0 }), true);
  for (const bad of [
    undefined,
    null,
    {},
    { ...ok, input: -1 },
    { ...ok, output: NaN },
    { ...ok, cacheRead: Infinity },
    { ...ok, cacheWrite: '5' },
    { input: 1, output: 1, cacheRead: 0 },
  ]) {
    assert.equal(validPrice(bad), false, JSON.stringify(bad));
  }
  assert.equal(validPrice(PRICES['claude-opus-5-5']), false);
});

test('no price: the request is never sent', async () => {
  let sent = 0;
  const counting: Converse = async (input) => {
    sent++;
    return answered(input);
  };
  const base: CallDeps = {
    setup: every(choice),
    callers: { 'claude-opus-5-5': bedrockCaller(counting, PROFILES) },
    caching: false,
    live: true,
  };
  await assert.rejects(() => callModel('readings', prompt, base), { message: 'no-price' });
  await assert.rejects(
    () => callModel('readings', prompt, { ...base, prices: { 'claude-opus-5-5': { input: -1, output: 1, cacheRead: 0, cacheWrite: 0 } } }),
    { message: 'no-price' },
  );
  assert.equal(sent, 0);
});
