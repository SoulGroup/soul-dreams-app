// The handler is the front door, wired (D71). What it decides is tested
// in door.test.ts; here, a request it must refuse reaches neither
// Parameter Store nor Soniox, and logs its one code.
import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import type { AnthropicSend } from '../src/anthropic.ts';
import type { PutInput } from '../src/feedback-store.ts';
import { handler, wire } from '../src/handler.ts';
import { aiTagged } from '../src/jpeg.ts';
import { COHORT0_MODELS } from '../src/models.ts';
import { type BflSend, type Clock, DEFAULT_SCENE, promptOf } from '../src/painting.ts';
import { ANTHROPIC_KEY_PARAMETER, BFL_KEY_PARAMETER, COHORT0_BETA_KEY_PARAMETER } from '../src/parameter-names.ts';
import { setSink } from '../src/safe-log.ts';
import { readTexts } from '../src/texts.ts';
import { fakeJpeg } from './curated-fakes.ts';

const KEY = 'Ab0'.repeat(16);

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

test('another method: 404, no body, one code', async () => {
  const reply = await handler({ rawPath: '/', requestContext: { http: { method: 'GET' } } });
  assert.deepEqual(reply, { statusCode: 404 });
  assert.deepEqual(lines, ['notFound']);
});

test('a misshapen key: 401 before anything is read', async () => {
  const reply = await handler({
    rawPath: '/',
    headers: { authorization: 'Bearer short' },
    requestContext: { http: { method: 'POST' } },
  });
  assert.deepEqual(reply, { statusCode: 401 });
  assert.deepEqual(lines, ['keyRefused']);
});

test('feedback with a misshapen key: 401, nothing read or kept', async () => {
  const reply = await handler({
    rawPath: '/feedback',
    headers: { authorization: 'Bearer short' },
    body: JSON.stringify({ text: 'a' }),
    requestContext: { http: { method: 'POST' } },
  });
  assert.deepEqual(reply, { statusCode: 401 });
  assert.deepEqual(lines, ['keyRefused']);
});

// The wiring of feedback (D152 item 1): the bucket is the one the Lambda's
// variable names, and with none named nothing is sent.
const sendFeedback = (door: ReturnType<typeof wire>) =>
  door({
    rawPath: '/feedback',
    headers: { authorization: `Bearer ${KEY}` },
    body: JSON.stringify({ text: 'The app opens slowly.' }),
    requestContext: { http: { method: 'POST' } },
  });

test('feedback goes to the bucket the variable names', async () => {
  const puts: PutInput[] = [];
  const door = wire(
    { FEEDBACK_BUCKET: 'bucket-in-a-test' },
    async (input) => {
      puts.push(input);
    },
    async () => KEY,
  );
  assert.deepEqual(await sendFeedback(door), { statusCode: 204 });
  assert.equal(puts.length, 1);
  assert.equal(puts[0]?.Bucket, 'bucket-in-a-test');
  assert.equal(puts[0]?.Body, 'The app opens slowly.');
  assert.deepEqual(lines, ['feedbackKept']);
});

test('no bucket named: feedback fails with 502 and nothing is sent', async () => {
  const puts: PutInput[] = [];
  const door = wire(
    {},
    async (input) => {
      puts.push(input);
    },
    async () => KEY,
  );
  assert.deepEqual(await sendFeedback(door), { statusCode: 502 });
  assert.deepEqual(puts, []);
  assert.deepEqual(lines, ['feedbackFailed']);
});

const post = (door: ReturnType<typeof wire>, key: string, rawPath: string, body: unknown) =>
  door({
    rawPath,
    headers: { authorization: `Bearer ${key}` },
    body: JSON.stringify(body),
    requestContext: { http: { method: 'POST' } },
  });

test('a painting: the default scene, BFL’s key, the tagged JPEG', async () => {
  const read: string[] = [];
  const posted: { key: string | undefined; prompt: unknown }[] = [];
  const send: BflSend = async (url, init) => {
    posted.push({ key: init.headers['x-key'], prompt: init.body === undefined ? undefined : JSON.parse(init.body).prompt });
    const json = url.includes('get_result')
      ? { status: 'Ready', result: { sample: 'https://delivery-eu1.bfl.ai/n.jpeg' } }
      : { polling_url: 'https://api.eu.bfl.ai/v1/get_result?id=n', cost: 1.4 };
    return { status: 200, json: async () => json, bytes: async () => fakeJpeg(1280, 960) };
  };
  const clock: Clock = { now: () => 0, sleep: async () => {} };
  const door = wire({}, async () => {}, async (name) => {
    read.push(name);
    return name === BFL_KEY_PARAMETER ? 'invented-bfl-key' : KEY;
  }, send, clock, undefined, () => texts);
  const reply = await post(door, KEY, '/painting', {});
  assert.equal(reply.statusCode, 200);
  assert.ok(aiTagged(Buffer.from(reply.body ?? '', 'base64')));
  assert.deepEqual(read, ['/souldreams/beta-key', BFL_KEY_PARAMETER]);
  assert.equal(posted[0]?.prompt, promptOf(DEFAULT_SCENE));
  assert.deepEqual(posted.map((p) => p.key), ['invented-bfl-key', 'invented-bfl-key', undefined]);
  assert.deepEqual(lines, ['paintingGiven 14000']);
});

const COHORT0_KEY = 'Cd1'.repeat(16);
const ANTHROPIC = 'invented-anthropic-key';
const COHORT0_ENV = { SOULDREAMS_DEPLOYMENT: 'cohort0' };
const texts = readTexts(new URL('../instructions/', import.meta.url));

const night = { lang: 'en', dreams: ['A red door.'], returning: [], said: [], want: 'ask or read' };
const mirror = { lang: 'en', dreams: ['um a red door'] };
const correction = { lang: 'en', dreams: ['A red door.'], utterance: 'It was blue.' };

const ANSWERS: Record<string, unknown> = {
  night: { kind: 'questions', questions: ['[q]'] },
  mirror: { dreams: [{ recording: 1, text: 'a red door' }] },
  correction: { ops: [], unapplied: '[u]' },
};

/** A fake of Anthropic's API answering by the request's system prompt; what was sent. */
function anthropicFake(status = 200): { send: AnthropicSend; sent: Record<string, unknown>[] } {
  const sent: Record<string, unknown>[] = [];
  const send: AnthropicSend = async (_url, init) => {
    const body = JSON.parse(init.body) as { system: { text: string }[] };
    sent.push(body);
    const step = body.system[0]?.text === texts.mirror ? 'mirror' : body.system[0]?.text === texts.correction ? 'correction' : 'night';
    return {
      status,
      json: async () => ({
        content: [{ type: 'text', text: JSON.stringify(ANSWERS[step]) }],
        stop_reason: 'end_turn',
        usage: { input_tokens: 736, output_tokens: 166, inference_geo: 'us' },
      }),
    };
  };
  return { send, sent };
}

function serverDoor(env: Record<string, string>, models: 'stand-in' | 'anthropic', send: AnthropicSend) {
  const read: string[] = [];
  const door = wire(env, async () => {}, async (name) => {
    read.push(name);
    return name === ANTHROPIC_KEY_PARAMETER ? ANTHROPIC : name === COHORT0_BETA_KEY_PARAMETER ? COHORT0_KEY : KEY;
  }, undefined, undefined, { models, send }, () => texts);
  return { door, read };
}

test("the testers' server never reaches Anthropic, whatever the setting", async () => {
  const f = anthropicFake();
  const s = serverDoor({}, 'anthropic', f.send);
  for (const [path, body] of [['/night', night], ['/mirror', mirror], ['/correction', correction]] as const) {
    assert.equal((await post(s.door, KEY, path, body)).statusCode, 200, path);
  }
  assert.deepEqual(f.sent, []);
  assert.equal(s.read.includes(ANTHROPIC_KEY_PARAMETER), false);
});

test("testers' server: the telling back as spoken, nothing placed", async () => {
  const s = serverDoor({}, 'anthropic', anthropicFake().send);
  const mirrored = JSON.parse((await post(s.door, KEY, '/mirror', mirror)).body ?? '');
  assert.deepEqual(mirrored, { dreams: mirror.dreams, usage: [] });
  const corrected = JSON.parse((await post(s.door, KEY, '/correction', correction)).body ?? '');
  assert.deepEqual(corrected, { ops: [], unapplied: correction.utterance, usage: [] });
  const asked = JSON.parse((await post(s.door, KEY, '/night', night)).body ?? '');
  assert.equal(asked.answer.kind, 'questions');
});

test('the Cohort 0 server answers its own key, not the testers', async () => {
  const s = serverDoor(COHORT0_ENV, 'stand-in', anthropicFake().send);
  assert.equal((await post(s.door, KEY, '/night', night)).statusCode, 401);
  assert.equal((await post(s.door, COHORT0_KEY, '/night', night)).statusCode, 200);
});

test('Cohort 0, Anthropic off: the stand-ins, nothing sent', async () => {
  const f = anthropicFake();
  const s = serverDoor(COHORT0_ENV, 'stand-in', f.send);
  await post(s.door, COHORT0_KEY, '/night', night);
  assert.deepEqual(f.sent, []);
  assert.equal(COHORT0_MODELS, 'anthropic');
});

test('Cohort 0: a night goes to Opus, texts given, costed', async () => {
  const f = anthropicFake();
  const s = serverDoor(COHORT0_ENV, 'anthropic', f.send);
  const reply = JSON.parse((await post(s.door, COHORT0_KEY, '/night', night)).body ?? '');
  assert.deepEqual(reply.answer, { kind: 'questions', questions: ['[q]'] });
  assert.equal(reply.instruction, texts.print);
  assert.deepEqual(reply.usage, [{ step: 'night', model: 'claude-opus-5-5', input: 736, output: 166, cacheRead: 0, cacheWrite: 0, cost: 6890 }]);
  assert.deepEqual(f.sent[0]?.['system'], texts.night.map((text) => ({ type: 'text', text })));
  assert.equal(f.sent[0]?.['model'], 'claude-opus-5-5');
  assert.equal(f.sent[0]?.['max_tokens'], 16000);
  assert.ok(s.read.includes(ANTHROPIC_KEY_PARAMETER));
});

test('Cohort 0: mirror and correction each get their own text', async () => {
  const f = anthropicFake();
  const s = serverDoor(COHORT0_ENV, 'anthropic', f.send);
  assert.deepEqual(JSON.parse((await post(s.door, COHORT0_KEY, '/mirror', mirror)).body ?? '').dreams, ['a red door']);
  assert.equal(JSON.parse((await post(s.door, COHORT0_KEY, '/correction', correction)).body ?? '').unapplied, '[u]');
  assert.deepEqual(f.sent.map((b) => b['system']), [[{ type: 'text', text: texts.mirror }], [{ type: 'text', text: texts.correction }]]);
});

test('Cohort 0, Anthropic failing: 502, its code logged, no words', async () => {
  const s = serverDoor(COHORT0_ENV, 'anthropic', anthropicFake(529).send);
  assert.equal((await post(s.door, COHORT0_KEY, '/night', night)).statusCode, 502);
  assert.ok(lines.includes('nightFailed 529'), lines.join('|'));
  assert.ok(lines.every((l) => /^[A-Za-z]+( -?\d+)*$/.test(l)), lines.join('|'));
});
