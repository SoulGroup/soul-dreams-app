// The Anthropic adapter (D179): the request as Anthropic's pages give it,
// with no identifier and nothing cached (R4); the answer's text blocks
// only; every failure a code (R3); the prices as read.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ANTHROPIC_PRICES,
  ANTHROPIC_VERSION,
  type AnthropicSend,
  anthropicCaller,
  anthropicPrices,
  GEO,
  GEOS,
  REQUEST_BYTES_LIMIT,
  REQUEST_MS,
  requestOf,
} from '../src/anthropic.ts';
import { EFFORTS, THINKING_ROOM, thinkingFor } from '../src/effort.ts';
import { ANTHROPIC_MESSAGES_URL } from '../src/hosts.ts';
import { CLAUDE_NAMES, ModelFailure } from '../src/models.ts';

const KEY = 'invented-anthropic-key';
const prompt = { fixed: ['first fixed', 'second fixed'], words: '{"dreams":["the words"]}' };
const opus = { model: 'claude-opus-5-5', maxOutputTokens: 300 } as const;

interface Sent {
  url: string;
  headers: Record<string, string>;
  body: Record<string, unknown>;
  signal: AbortSignal;
}

function fake(status: number, answer: unknown): { send: AnthropicSend; sent: Sent[] } {
  const sent: Sent[] = [];
  const send: AnthropicSend = async (url, init) => {
    sent.push({ url, headers: init.headers, body: JSON.parse(init.body) as Record<string, unknown>, signal: init.signal });
    return {
      status,
      json: async () => {
        if (answer instanceof Error) throw answer;
        return answer;
      },
    };
  };
  return { send, sent };
}

const message = (over: Record<string, unknown> = {}): Record<string, unknown> => ({
  id: 'msg_invented',
  type: 'message',
  role: 'assistant',
  content: [
    { type: 'thinking', thinking: '', signature: 'sig' },
    { type: 'text', text: '{"splits":' },
    { type: 'text', text: '[]}' },
  ],
  stop_reason: 'end_turn',
  usage: { input_tokens: 120, output_tokens: 30, cache_read_input_tokens: 0, cache_creation_input_tokens: 0, inference_geo: 'us' },
  ...over,
});

const code = async (run: Promise<unknown>, expected: number): Promise<void> => {
  await assert.rejects(run, (e: unknown) => e instanceof ModelFailure && e.code === expected && e.message === 'model');
};

test('US-only inference, the API version, Anthropic offers two geos', () => {
  assert.equal(GEO, 'us');
  assert.deepEqual(GEOS, ['us', 'global']);
  assert.equal(ANTHROPIC_VERSION, '2026-10-21');
  assert.equal(REQUEST_MS, 50000);
  assert.equal(REQUEST_BYTES_LIMIT, 90000);
  assert.equal(THINKING_ROOM, 8000);
});

test('the request: system blocks first, the words last, nothing else', async () => {
  const f = fake(200, message());
  const answer = await anthropicCaller(f.send, async () => KEY)(opus, prompt, false);
  assert.equal(f.sent.length, 1);
  const [s] = f.sent;
  assert.equal(s?.url, ANTHROPIC_MESSAGES_URL);
  assert.deepEqual(s?.headers, { 'x-api-key': KEY, 'anthropic-version': '2026-10-21', 'content-type': 'application/json' });
  assert.deepEqual(s?.body, {
    model: 'claude-opus-5-5',
    max_tokens: 300 + THINKING_ROOM,
    system: [
      { type: 'text', text: 'first fixed' },
      { type: 'text', text: 'second fixed' },
    ],
    messages: [{ role: 'user', content: prompt.words }],
    output_config: { effort: 'low' },
    inference_geo: 'us',
  });
  assert.ok(s?.signal instanceof AbortSignal);
  assert.deepEqual(answer, { text: '{"splits":[]}', usage: { input: 120, output: 30, cacheRead: 0, cacheWrite: 0 } });
});

test('no identifier, no cache mark, no beta, no sampling field', async () => {
  const f = fake(200, message());
  await anthropicCaller(f.send, async () => KEY)(opus, prompt, false);
  const text = JSON.stringify(f.sent[0]?.body);
  for (const word of ['metadata', 'user_id', 'cache_control', 'temperature', 'top_p', 'top_k', 'service_tier', 'fallbacks']) {
    assert.equal(text.includes(word), false, word);
  }
  assert.equal(Object.keys(f.sent[0]?.headers ?? {}).includes('anthropic-beta'), false);
});

test('global inference when asked, and the answer must say so', async () => {
  const f = fake(200, message({ usage: { input_tokens: 1, output_tokens: 1, inference_geo: 'global' } }));
  await anthropicCaller(f.send, async () => KEY, 'global')(opus, prompt, false);
  assert.equal(f.sent[0]?.body['inference_geo'], 'global');
  await code(anthropicCaller(fake(200, message()).send, async () => KEY, 'global')(opus, prompt, false), -6);
});

test('inference anywhere but where asked, or not said, fails', async () => {
  const elsewhere = message({ usage: { input_tokens: 1, output_tokens: 1, inference_geo: 'global' } });
  await code(anthropicCaller(fake(200, elsewhere).send, async () => KEY)(opus, prompt, false), -6);
  const unsaid = message({ usage: { input_tokens: 1, output_tokens: 1 } });
  await code(anthropicCaller(fake(200, unsaid).send, async () => KEY)(opus, prompt, false), -6);
});

test('the thinking budget as effort: each model its least thinking', () => {
  assert.deepEqual(EFFORTS, { 0: 'low', 1024: 'medium', 2048: 'high' });
  assert.deepEqual(thinkingFor('claude-opus-5-5', 0), { effort: 'low' });
  assert.deepEqual(thinkingFor('claude-sonnet-5-5', 0), { effort: 'low', thinking: { type: 'between_tools' } });
  assert.deepEqual(thinkingFor('claude-haiku-5-5', 0), { effort: 'low', thinking: { type: 'disabled' } });
  for (const model of CLAUDE_NAMES) {
    assert.deepEqual(thinkingFor(model, 1024), { effort: 'medium', thinking: { type: 'adaptive' } });
    assert.deepEqual(thinkingFor(model, 2048), { effort: 'high', thinking: { type: 'adaptive' } });
    assert.throws(() => thinkingFor(model, 512), /no-effort/);
  }
});

test('a budget goes as effort, never as budget_tokens', () => {
  const body = requestOf({ model: 'claude-sonnet-5-5', reasoningCap: 2048, maxOutputTokens: 700 }, prompt, 'us');
  assert.deepEqual(body['output_config'], { effort: 'high' });
  assert.deepEqual(body['thinking'], { type: 'adaptive' });
  assert.equal(body['max_tokens'], 700 + THINKING_ROOM);
  assert.equal(JSON.stringify(body).includes('budget'), false);
});

test('refused before sending: no cap, no words, caching, not Claude', async () => {
  const f = fake(200, message());
  const call = anthropicCaller(f.send, async () => KEY);
  await assert.rejects(call({ model: 'claude-opus-5-5' }, prompt, false), /no-max/);
  await assert.rejects(call(opus, { fixed: ['x'], words: '' }, false), /no-words/);
  await assert.rejects(call(opus, prompt, true), /no-caching/);
  await assert.rejects(call({ model: 'stand-in', maxOutputTokens: 1 }, prompt, false), /no-model/);
  assert.equal(f.sent.length, 0);
});

test('a request over the byte limit: never sent, key unread', async () => {
  const f = fake(200, message());
  let read = 0;
  const call = anthropicCaller(f.send, async () => {
    read++;
    return KEY;
  });
  await code(call(opus, { fixed: ['x'.repeat(REQUEST_BYTES_LIMIT)], words: 'w' }, false), -7);
  assert.equal(f.sent.length, 0);
  assert.equal(read, 0);
});

test('a status other than 200 is its code; the body unread', async () => {
  for (const status of [400, 401, 429, 500, 529]) {
    let opened = false;
    const send: AnthropicSend = async () => ({
      status,
      json: async () => {
        opened = true;
        return {};
      },
    });
    await code(anthropicCaller(send, async () => KEY)(opus, prompt, false), status);
    assert.equal(opened, false);
  }
});

test('no answer is code 0; an answer not JSON is -1', async () => {
  const lost: AnthropicSend = async () => {
    throw new Error('invented network text');
  };
  await code(anthropicCaller(lost, async () => KEY)(opus, prompt, false), 0);
  await code(anthropicCaller(fake(200, new Error('x')).send, async () => KEY)(opus, prompt, false), -1);
});

test('the stop reasons: refusal, cut, any other, each a code', async () => {
  const run = (stop: unknown): Promise<unknown> =>
    anthropicCaller(fake(200, message({ stop_reason: stop })).send, async () => KEY)(opus, prompt, false);
  await code(run('refusal'), -2);
  await code(run('max_tokens'), -3);
  await code(run('model_context_window_exceeded'), -3);
  await code(run('tool_use'), -4);
  await code(run('pause_turn'), -4);
  await code(run(undefined), -4);
});

test('no text block, or an empty one, is -5', async () => {
  const run = (content: unknown): Promise<unknown> =>
    anthropicCaller(fake(200, message({ content })).send, async () => KEY)(opus, prompt, false);
  await code(run([{ type: 'thinking', thinking: 'never read', signature: 's' }]), -5);
  await code(run([{ type: 'text', text: '' }]), -5);
  await code(run([]), -5);
});

test('an answer not as the pages give it is -1', async () => {
  const run = (over: Record<string, unknown>): Promise<unknown> =>
    anthropicCaller(fake(200, message(over)).send, async () => KEY)(opus, prompt, false);
  await code(run({ content: 'text' }), -1);
  await code(run({ content: [null] }), -1);
  await code(run({ content: [{ type: 'text', text: 7 }] }), -1);
  await code(run({ usage: null }), -1);
  await code(run({ usage: { output_tokens: 1, inference_geo: 'us' } }), -1);
  await code(run({ usage: { input_tokens: -1, output_tokens: 1, inference_geo: 'us' } }), -1);
  await code(run({ usage: { input_tokens: 1.5, output_tokens: 1, inference_geo: 'us' } }), -1);
  await code(run({ usage: { input_tokens: 1, output_tokens: 1, cache_read_input_tokens: 'x', inference_geo: 'us' } }), -1);
  await code(anthropicCaller(fake(200, [1]).send, async () => KEY)(opus, prompt, false), -1);
});

test('cache counts read when given, zero when null or absent', async () => {
  const usage = { input_tokens: 5, output_tokens: 6, cache_read_input_tokens: 7, cache_creation_input_tokens: null, inference_geo: 'us' };
  const answer = await anthropicCaller(fake(200, message({ usage })).send, async () => KEY)(opus, prompt, false);
  assert.deepEqual(answer.usage, { input: 5, output: 6, cacheRead: 7, cacheWrite: 0 });
});

test('the prices as read, per million tokens, in millionths per token', () => {
  assert.deepEqual(ANTHROPIC_PRICES, {
    'claude-opus-5-5': { input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 },
    'claude-sonnet-5-5': { input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 },
    'claude-haiku-5-5': { input: 0.1, output: 0.5, cacheRead: 0.01, cacheWrite: 0.125 },
  });
  assert.deepEqual(anthropicPrices('global'), ANTHROPIC_PRICES);
  const us = anthropicPrices('us');
  for (const model of CLAUDE_NAMES) {
    for (const k of ['input', 'output', 'cacheRead', 'cacheWrite'] as const) {
      assert.equal(us[model][k], ANTHROPIC_PRICES[model][k] * 1.1);
    }
  }
});
