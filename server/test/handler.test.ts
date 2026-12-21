// The handler is the front door, wired (D71). What it decides is tested
// in door.test.ts; here, a request it must refuse reaches neither
// Parameter Store nor Soniox, and logs its one code.
import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import type { PutInput } from '../src/feedback-store.ts';
import { handler, wire } from '../src/handler.ts';
import { type Caller, COHORT0_MODELS, costOf, STAND_IN_SCENERY, STAND_IN_TEXT, standInSceneryCaller } from '../src/models.ts';
import { standInCorrectionCaller } from '../src/correction.ts';
import { standInMirrorCaller, standInOpeningCaller } from '../src/opening.ts';
import { standInReflectionCaller } from '../src/reflection.ts';
import { type BflSend, type Clock, promptOf } from '../src/painting.ts';
import { ANTHROPIC_KEY_PARAMETER, BFL_KEY_PARAMETER, COHORT0_BETA_KEY_PARAMETER } from '../src/parameter-names.ts';
import { type AnthropicSend, anthropicPrices } from '../src/anthropic.ts';
import { readInserts } from '../src/instructions.ts';
import { readRuleIds } from '../src/rule-ids.ts';
import { markOf, parseTable, readFloors } from '../src/steps-table.ts';
import { aiTagged } from '../src/jpeg.ts';
import { fakeJpeg } from './curated-fakes.ts';
import { STAND_IN_BAND, STAND_IN_READINGS } from '../src/reading.ts';
import { setSink } from '../src/safe-log.ts';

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

// The wiring of a reading (head's messages 33 and 34): the readings step's
// model, through the one interface, handed the instructions read from the
// folder beside the code, first, and the night last.
test("a reading goes to its step's model with the folder's instructions", async () => {
  const seen: unknown[] = [];
  const caller: Caller = async (choice, prompt, cache) => {
    seen.push([choice, prompt, cache]);
    const band = { press: null, series: { lens: 1, text: '[s]' } };
    return { text: JSON.stringify({ readings: [{ lens: 1, text: '[x]' }], band }), usage: { input: 3, output: 2, cacheRead: 0, cacheWrite: 0 } };
  };
  const door = wire(
    {},
    async () => {},
    async () => KEY,
    { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller },
    () => [
      { name: 'O.md', text: 'not the readings' },
      { name: 'R.md', text: 'b' },
      { name: 'R-check.md', text: 'the check' },
    ],
    undefined,
    undefined,
    { O: 'opening', R: 'readings' },
    () => 'draft',
  );
  const reply = await door({
    rawPath: '/reading',
    headers: { authorization: `Bearer ${KEY}` },
    body: JSON.stringify({ lang: 'en', dreams: ['A red door.'] }),
    requestContext: { http: { method: 'POST' } },
  });
  assert.deepEqual(reply.statusCode, 200);
  assert.deepEqual(JSON.parse(reply.body ?? ''), {
    readings: [{ lens: 1, text: '[x]' }],
    band: { press: null, series: { lens: 1, text: '[s]' } },
    usage: [{ step: 'readings', model: 'stand-in', input: 3, output: 2, cacheRead: 0, cacheWrite: 0, cost: 0 }],
  });
  const night = JSON.stringify({ lang: 'en', dreams: ['A red door.'], kept: [] });
  assert.deepEqual(seen, [[{ model: 'stand-in' }, { fixed: ['b'], words: night }, false]]);
  assert.deepEqual(lines, ['instructionsStatus 1', 'modelUsage 2 0 3 2 0 0 0', 'readingGiven 1']);
});

test('a table with two letters on one step is refused', () => {
  const callers = { 'stand-in': async () => ({ text: '', usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } }) };
  assert.throws(() => wire({}, async () => {}, async () => KEY, callers, () => [], undefined, undefined, { A: 'readings', B: 'readings' }), { message: 'letters' });
});

test('the handler reads with the stand-in, and the instructions once', async () => {
  let reads = 0;
  const door = wire({}, async () => {}, async () => KEY, undefined, () => {
    reads++;
    return [];
  });
  const send = () =>
    door({
      rawPath: '/reading',
      headers: { authorization: `Bearer ${KEY}` },
      body: JSON.stringify({ lang: 'sv', dreams: ['x'] }),
      requestContext: { http: { method: 'POST' } },
    });
  const first = await send();
  await send();
  assert.equal(reads, 1);
  assert.equal(lines.filter((l) => l.startsWith('instructionsStatus')).join(), 'instructionsStatus 0');
  assert.deepEqual(JSON.parse(first.body ?? '').readings, STAND_IN_READINGS);
  assert.deepEqual(JSON.parse(first.body ?? '').band, STAND_IN_BAND);
  assert.equal(JSON.parse(STAND_IN_TEXT).readings.length, 3);
});

// The wiring of a painting (D162): the scenery step's stand-in, its scene
// painted with BFL's key from Parameter Store, the JPEG tagged, as base64.
test("a painting: the scenery stand-in's scene, BFL's key, the tagged JPEG", async () => {
  const read: string[] = [];
  const posted: { url: string; key: string | undefined; prompt: unknown }[] = [];
  const send: BflSend = async (url, init) => {
    posted.push({ url, key: init.headers['x-key'], prompt: init.body === undefined ? undefined : JSON.parse(init.body).prompt });
    const json = url.includes('get_result')
      ? { status: 'Ready', result: { sample: 'https://delivery-eu1.bfl.ai/n.jpeg' } }
      : { polling_url: 'https://api.eu.bfl.ai/v1/get_result?id=n', cost: 1.4 };
    return { status: 200, json: async () => json, bytes: async () => fakeJpeg(1280, 960) };
  };
  const clock: Clock = { now: () => 0, sleep: async () => {} };
  const door = wire({}, async () => {}, async (name) => {
    read.push(name);
    return name === BFL_KEY_PARAMETER ? 'invented-bfl-key' : KEY;
  }, undefined, () => [], send, clock);
  const reply = await door({
    rawPath: '/painting',
    headers: { authorization: `Bearer ${KEY}` },
    body: '{}',
    requestContext: { http: { method: 'POST' } },
  });
  assert.equal(reply.statusCode, 200);
  assert.equal(reply.isBase64Encoded, true);
  assert.ok(aiTagged(Buffer.from(reply.body ?? '', 'base64')));
  assert.deepEqual(read, ['/souldreams/beta-key', BFL_KEY_PARAMETER]);
  assert.equal(posted[0]?.prompt, promptOf(STAND_IN_SCENERY));
  assert.deepEqual(posted.map((p) => p.key), ['invented-bfl-key', 'invented-bfl-key', undefined]);
  assert.deepEqual(lines, ['modelUsage 4 1 0 0 0 0 0', 'paintingGiven 14000']);
});

// The wiring of the mirror and the opening (D164): each its own step's
// stand-in, with its own letter's instructions.
const post = (door: ReturnType<typeof wire>, rawPath: string, body: unknown) =>
  door({
    rawPath,
    headers: { authorization: `Bearer ${KEY}` },
    body: JSON.stringify(body),
    requestContext: { http: { method: 'POST' } },
  });

test("the mirror: the mirror's stand-in hands the dreams back", async () => {
  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
  const reply = await post(door, '/mirror', { lang: 'en', dreams: ['Um, a red door.'] });
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(JSON.parse(reply.body ?? '').dreams, ['Um, a red door.']);
  assert.equal('splits' in JSON.parse(reply.body ?? ''), false);
  assert.deepEqual(lines, ['instructionsStatus 0', 'modelUsage 0 2 0 0 0 0 0', 'mirrorGiven 1']);
});

test("the opening: the opening's stand-in asks its first question", async () => {
  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
  const turns = [{ kind: 'round', questions: [{ n: 1, kind: 'detail', question: '[q]' }], acknowledgement: null, answer: 'The door.' }];
  const reply = await post(door, '/opening', { lang: 'en', dreams: ['A red door.'], turns });
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(JSON.parse(reply.body ?? '').next, { kind: 'round', questions: [1, 2, 3].map((n) => ({ kind: 'detail', question: `[STAND-IN · question ${n}]` })), acknowledgement: null });
  assert.deepEqual(lines, ['instructionsStatus 0', 'modelUsage 1 3 0 0 0 0 0', 'openingGiven 1 0']);
});

test("the opening stand-in: readings after two rounds", async () => {
  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
  const round = { kind: 'round', questions: [{ n: 1, kind: 'detail', question: '[q]' }], acknowledgement: null, answer: 'The door.' };
  const reply = await post(door, '/opening', { lang: 'en', dreams: ['A red door.'], turns: [round, round] });
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(JSON.parse(reply.body ?? '').next, { kind: 'readings' });
  // A bridge turn is no turn: the request is refused.
  const bridge = { kind: 'bridge', line: null, image: '[i]', answer: 'x' };
  assert.equal((await post(door, '/opening', { lang: 'en', dreams: ['A red door.'], turns: [round, bridge] })).statusCode, 400);
});

test('the mirror and the opening each get their letter only', async () => {
  const seen: unknown[] = [];
  const caller: Caller = async (choice, prompt) => {
    seen.push(prompt.fixed);
    return choice.model === 'stand-in-mirror'
      ? standInMirrorCaller(choice, prompt, false)
      : standInOpeningCaller(choice, prompt, false);
  };
  const callers = { 'stand-in-mirror': caller, 'stand-in-opening': caller };
  const files = () => [
    { name: 'M.md', text: 'mirror' },
    { name: 'O.md', text: 'opening' },
  ];
  const door = wire({}, async () => {}, async () => KEY, callers, files, undefined, undefined, { M: 'mirror', O: 'opening' });
  await post(door, '/mirror', { lang: 'en', dreams: ['a'] });
  await post(door, '/opening', { lang: 'en', dreams: ['a'], turns: [] });
  assert.deepEqual(seen, [['mirror'], ['opening']]);
});

test("the correction: the stand-in places nothing and hands the words back", async () => {
  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
  const reply = await post(door, '/correction', { lang: 'en', dreams: ['A red door.'], utterance: ' It was a fox. ' });
  assert.equal(reply.statusCode, 200);
  const body = JSON.parse(reply.body ?? '');
  assert.deepEqual(body.ops, []);
  assert.equal(body.unapplied, ' It was a fox. ');
  assert.deepEqual(body.usage, [{ step: 'correction', model: 'stand-in-correction', input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 }]);
  assert.deepEqual(lines, ['instructionsStatus 0', 'modelUsage 7 5 0 0 0 0 0', 'correctionGiven 0 0']);
});

test("the correction and the mirror each keep their own stand-in", async () => {
  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
  const mirrored = await post(door, '/mirror', { lang: 'en', dreams: ['A red door.'] });
  const corrected = await post(door, '/correction', { lang: 'en', dreams: ['A red door.'], utterance: 'x' });
  assert.deepEqual(JSON.parse(mirrored.body ?? '').dreams, ['A red door.']);
  assert.deepEqual(JSON.parse(corrected.body ?? '').unapplied, 'x');
});

test("the correction gets B.md, the mirror A.md, each its own", async () => {
  const seen: unknown[] = [];
  const caller: Caller = async (choice, prompt) => {
    seen.push(prompt.fixed);
    return choice.model === 'stand-in-correction'
      ? standInCorrectionCaller(choice, prompt, false)
      : standInMirrorCaller(choice, prompt, false);
  };
  const files = () => [
    { name: 'A.md', text: 'a' },
    { name: 'B.md', text: 'b' },
    { name: 'C.md', text: 'c' },
  ];
  const callers = { 'stand-in-mirror': caller, 'stand-in-correction': caller };
  const door = wire({}, async () => {}, async () => KEY, callers, files, undefined, undefined, { A: 'mirror', B: 'correction' });
  await post(door, '/correction', { lang: 'en', dreams: ['a'], utterance: 'x' });
  await post(door, '/mirror', { lang: 'en', dreams: ['a'] });
  assert.deepEqual(seen, [['b'], ['a']]);
});

test("the correction with no B file: no instruction, still an answer", async () => {
  const seen: unknown[] = [];
  const caller: Caller = async (choice, prompt) => {
    seen.push(prompt.fixed);
    return standInCorrectionCaller(choice, prompt, false);
  };
  const files = () => [{ name: 'A.md', text: 'a' }];
  const door = wire({}, async () => {}, async () => KEY, { 'stand-in-correction': caller }, files, undefined, undefined, {
    A: 'mirror',
    B: 'correction',
  });
  const reply = await post(door, '/correction', { lang: 'en', dreams: ['a'], utterance: 'x' });
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(seen, [[]]);
});

// The wiring of the reflection (D171; Q1): its own step's stand-in, with
// its own letter's instructions, the readings shuffled on every call.
const handOver = { lang: 'en', read: false, dreams: ['[d0]'], writes: ['[w0]'], from: 0, quoted: [], given: 1, inventory: [] };
const R = [0, 1, 2].map((lens) => ({ lens, text: `[r${lens}]`, kind: 'reading' }));
const { given: _given, ...readBase } = handOver;
const readHandOver = { ...readBase, read: true, readings: R, marks: [], responses: [] };

test("the reflection: the stand-in's placeholder, numbered", async () => {
  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
  const reply = await post(door, '/reflection', handOver);
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(JSON.parse(reply.body ?? ''), {
    reflection: { text: '[STAND-IN · reflection 2]', quotes: [] },
    left_out: false,
    usage: [{ step: 'reflection', model: 'stand-in-reflection', input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 }],
  });
  assert.deepEqual(lines, ['instructionsStatus 0', 'modelUsage 6 4 0 0 0 0 0', 'reflectionGiven 1']);
});

test('the reflection gets its letter only, readings shuffled each call', async () => {
  const fixed: unknown[] = [];
  const orders = new Set<string>();
  const caller: Caller = async (choice, prompt) => {
    fixed.push(prompt.fixed);
    orders.add(JSON.parse(prompt.words).readings.map((r: { text: string }) => r.text).join());
    return standInReflectionCaller(choice, prompt, false);
  };
  const files = () => [
    { name: 'R.md', text: 'readings' },
    { name: 'U.md', text: 'reflection' },
    { name: 'U-check.md', text: 'the check' },
  ];
  const door = wire({}, async () => {}, async () => KEY, { 'stand-in-reflection': caller }, files, undefined, undefined, {
    R: 'readings',
    U: 'reflection',
  });
  for (let i = 0; i < 40; i++) assert.equal((await post(door, '/reflection', readHandOver)).statusCode, 200);
  assert.deepEqual(fixed[0], ['reflection']);
  assert.ok(orders.size > 1);
});

// The two deployments (D180): the Cohort 0 server answers to its own beta
// key and, with the one setting on, calls Claude for the mirror and the
// correction; the testers' server never reaches Anthropic.
const COHORT0_KEY = 'Cd1'.repeat(16);
const ANTHROPIC = 'invented-anthropic-key';
const keys = async (name: string): Promise<string> =>
  name === COHORT0_BETA_KEY_PARAMETER ? COHORT0_KEY : name === ANTHROPIC_KEY_PARAMETER ? ANTHROPIC : KEY;
const postAs = (door: ReturnType<typeof wire>, key: string, rawPath: string, body: unknown) =>
  door({ rawPath, headers: { authorization: `Bearer ${key}` }, body: JSON.stringify(body), requestContext: { http: { method: 'POST' } } });
const PREFACE = 'PREFACE.';
const COMPOSING = 'COMPOSING.';
// D's file, as the table's pruned set lays it out: a TASK line naming the one line and its job (placeholders).
const D_FILE = [markOf('_preface-composing.md'), 'TASK. Compose MP21, job MP21.', 'TASK D.'].join('\n');
const instructionFiles = () => [
  { name: '_preface-data.md', text: PREFACE },
  { name: '_preface-composing.md', text: COMPOSING },
  { name: 'A.md', text: `${markOf('_preface-data.md')}\n\nTASK A.` },
  { name: 'B.md', text: `${markOf('_preface-data.md')}\n\nTASK B.` },
  { name: 'D.md', text: D_FILE },
  { name: 'D-check.md', text: 'TASK D-check.' },
  { name: 'C.md', text: `${markOf('_preface-data.md')}\n\nTASK C.` },
];
const entry = (id: string, role = 'data', check: string | null = null) => ({
  id,
  role,
  system: `${id}.md`,
  check_step: check,
  setup_A: { model: 'claude-haiku-5-5', effort: 'low' },
  setup_B: { model: 'claude-opus-5-5', effort: 'low' },
  max_output_tokens: 300,
  cohort_0: true,
});
const draftTable = () =>
  parseTable(JSON.stringify({ steps: [entry('A'), entry('B'), entry('C'), entry('D', 'compose', 'D-check'), entry('D-check', 'check')] }));

/** Which entry a request was sent to: its system prompt's TASK line. */
const taskOf = (body: Record<string, unknown>): string =>
  /TASK ([A-Z](-[a-z]+)?)\./.exec(JSON.stringify(body['system']))?.[1] ?? '';

/** D's one line and D-check passing it (placeholders). */
const D_ANSWERS = {
  D: JSON.stringify({ MP21: '[line MP21]' }),
  'D-check': JSON.stringify({ MP21: { pass: true, broken: [] } }),
};

function anthropicFake(
  status = 200,
  text = '{"splits":[]}',
  tokens = { input_tokens: 100, output_tokens: 10 },
  byTask: Record<string, string> = D_ANSWERS,
) {
  const sent: { headers: Record<string, string>; body: Record<string, unknown> }[] = [];
  const send: AnthropicSend = async (_url, init) => {
    const body = JSON.parse(init.body) as Record<string, unknown>;
    sent.push({ headers: init.headers, body });
    const answer = byTask[taskOf(body)] ?? text;
    return {
      status,
      json: async () => ({ content: [{ type: 'text', text: answer }], stop_reason: 'end_turn', usage: { ...tokens, inference_geo: 'us' } }),
    };
  };
  return { send, sent };
}

/** The one request sent to [task]. */
const sentTo = (sent: { body: Record<string, unknown> }[], task: string) => {
  const found = sent.filter((x) => taskOf(x.body) === task);
  assert.equal(found.length, 1, task);
  return found[0] as { headers?: Record<string, string>; body: Record<string, unknown> };
};

const COHORT0_ENV = { SOULDREAMS_DEPLOYMENT: 'cohort0' };
const ruleIds = () => readRuleIds(new URL('../instructions/', import.meta.url));
const floors = () => readFloors(new URL('../instructions/', import.meta.url));
const serverDoor = (env: Record<string, string>, models: 'stand-in' | 'anthropic', send: AnthropicSend, table = draftTable) =>
  wire(env, async () => {}, keys, undefined, instructionFiles, undefined, undefined, { A: 'mirror', B: 'correction' }, undefined, {
    models,
    ruleIds,
    send,
    table,
    floors,
    inserts: () => readInserts(new URL('../instructions/', import.meta.url)),
    lens: () => '## 5. Q\n\nquestion\n',
  });

test("the testers' server never reaches Anthropic, whatever the setting", async () => {
  const f = anthropicFake();
  const door = serverDoor({}, 'anthropic', f.send);
  for (const [path, body] of [
    ['/mirror', { lang: 'en', dreams: ['a'] }],
    ['/correction', { lang: 'en', dreams: ['a'], utterance: 'x' }],
  ] as const) {
    assert.equal((await postAs(door, KEY, path, body)).statusCode, 200);
  }
  assert.equal((await postAs(door, COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] })).statusCode, 401);
  assert.deepEqual(f.sent, []);
});

test('the Cohort 0 server answers its own key, not the testers', async () => {
  const f = anthropicFake();
  const door = serverDoor(COHORT0_ENV, 'stand-in', f.send);
  assert.equal((await postAs(door, KEY, '/mirror', { lang: 'en', dreams: ['a'] })).statusCode, 401);
  assert.equal((await postAs(door, COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] })).statusCode, 200);
});

test('Cohort 0, Anthropic off: the stand-ins, nothing sent', async () => {
  const f = anthropicFake();
  let tableRead = 0;
  const door = serverDoor(COHORT0_ENV, 'stand-in', f.send, () => {
    tableRead++;
    return draftTable();
  });
  const reply = await postAs(door, COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
  assert.equal(reply.statusCode, 200);
  assert.equal(JSON.parse(reply.body ?? '').usage[0].model, 'stand-in-mirror');
  assert.deepEqual(f.sent, []);
  assert.equal(tableRead, 0);
  assert.equal(COHORT0_MODELS, 'anthropic');
});

test('Cohort 0: the mirror calls Opus for A, D beside it', async () => {
  const f = anthropicFake();
  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(f.sent.map((x) => taskOf(x.body)).sort(), ['A', 'D', 'D-check']);
  const a = sentTo(f.sent, 'A');
  assert.equal(a.headers?.['x-api-key'], ANTHROPIC);
  assert.equal(a.body['model'], 'claude-opus-5-5');
  assert.deepEqual(a.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK A.` }]);
  assert.deepEqual(a.body['messages'], [{ role: 'user', content: JSON.stringify({ lang: 'en', dreams: ['a'] }) }]);
  const answer = JSON.parse(reply.body ?? '');
  assert.deepEqual(answer.lines, { MP21: '[line MP21]' });
  assert.deepEqual(answer.usage.map((c: { step: string }) => c.step), ['mirror', 'D', 'D-check']);
  const [call] = answer.usage;
  const usage = { input: 100, output: 10, cacheRead: 0, cacheWrite: 0 };
  assert.deepEqual(call, { step: 'mirror', model: 'claude-opus-5-5', ...usage, cost: costOf(anthropicPrices('us')['claude-opus-5-5'], usage) });
  assert.equal(Math.round(call.cost), 660);
});

// The first real mirror (Task 18): Opus's 736 tokens in and 166 out cost
// 6890.4 millionths at the US prices, and the phone keeps a cost as a whole
// number only, so the answer must carry one (its usage is read whole, or the
// mirror fails). The log says the same number.
test('Cohort 0, Anthropic on: a fractional cost goes out whole', async () => {
  const text = '{"splits":[{"recording":1,"starts":["then a second"]}]}';
  const f = anthropicFake(200, text, { input_tokens: 736, output_tokens: 166 }, {});
  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['one then a second'] });
  assert.equal(reply.statusCode, 200);
  const answer = JSON.parse(reply.body ?? '');
  assert.deepEqual(answer.dreams, ['one then a second']);
  assert.deepEqual(answer.splits, [{ recording: 0, starts: ['then a second'] }]);
  const [call] = answer.usage;
  assert.equal(Number.isInteger(call.cost), true, String(call.cost));
  assert.equal(call.cost, 6890);
  // D answers A's words, not its line: no line, nothing checked, the mirror stands.
  assert.deepEqual(answer.lines, { MP21: null });
  assert.deepEqual(lines.filter((l) => !l.startsWith('modelUsage 9 ')), ['instructionsStatus 0', 'modelUsage 0 6 736 166 0 0 6890', 'mirrorGiven 1']);
});

// Head's message 54: the step's schema goes with each call its entry runs, as the API's output format.
test("Cohort 0: the mirror carries A's schema, another step none", async () => {
  const schema = { type: 'object', properties: { splits: { type: 'array' } }, required: ['splits'], additionalProperties: false };
  const withSchema = () =>
    parseTable(
      JSON.stringify({
        steps: [
          { ...entry('A'), output: { mode: 'json_schema', schema: 'schemas.json#/schemas/A' } },
          entry('B'),
          entry('C'),
          entry('D', 'compose', 'D-check'),
          entry('D-check', 'check'),
        ],
      }),
    );
  const f = anthropicFake();
  const door = wire(COHORT0_ENV, async () => {}, keys, undefined, instructionFiles, undefined, undefined, { A: 'mirror', B: 'correction' }, undefined, {
    models: 'anthropic',
    ruleIds,
    send: f.send,
    table: withSchema,
    floors,
    inserts: () => readInserts(new URL('../instructions/', import.meta.url)),
    schemas: () => ({ A: schema }),
    lens: () => '## 5. Q\n\nquestion\n',
  });
  assert.equal((await postAs(door, COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] })).statusCode, 200);
  const a = sentTo(f.sent, 'A');
  assert.deepEqual((a.body['output_config'] as Record<string, unknown>)['format'], { type: 'json_schema', schema });
  assert.equal('format' in ((sentTo(f.sent, 'D').body['output_config'] as Record<string, unknown>) ?? {}), false);
});

// D197: a step the wiring names provisional is called on setup A's model in setup B; the others as the table says.
test('Cohort 0: a provisional check runs on its setup A model', async () => {
  const f = anthropicFake();
  const door = wire(COHORT0_ENV, async () => {}, keys, undefined, instructionFiles, undefined, undefined, { A: 'mirror', B: 'correction' }, undefined, {
    models: 'anthropic',
    ruleIds,
    send: f.send,
    table: draftTable,
    overrides: ['D-check'],
    floors,
    inserts: () => readInserts(new URL('../instructions/', import.meta.url)),
    lens: () => '## 5. Q\n\nquestion\n',
  });
  assert.equal((await postAs(door, COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] })).statusCode, 200);
  const models = new Map(f.sent.map((x) => [taskOf(x.body), x.body['model']]));
  assert.equal(models.get('A'), draftTable().find((e) => e.id === 'A')?.setups.B.model);
  assert.equal(models.get('D-check'), draftTable().find((e) => e.id === 'D-check')?.setups.A.model);
});

test('Cohort 0, Anthropic on: the correction gets B composed, alone', async () => {
  const f = anthropicFake(200, '{"ops":[],"unapplied":""}');
  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/correction', { lang: 'en', dreams: ['a'], utterance: 'x' });
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(f.sent.map((x) => taskOf(x.body)), ['B']);
  assert.deepEqual(f.sent[0]?.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK B.` }]);
});

test('Cohort 0: a Swedish night, D never asked', async () => {
  const f = anthropicFake();
  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'sv', dreams: ['a'] });
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(f.sent.map((x) => taskOf(x.body)), ['A']);
  assert.deepEqual(JSON.parse(reply.body ?? '').lines, { MP21: null });
});

// Head's message 73: the floors are the table's own (steps.json, floors), read once and given to D and to E.
const door0 = (f: ReturnType<typeof anthropicFake>, files = instructionFiles, table = draftTable) =>
  wire(COHORT0_ENV, async () => {}, keys, undefined, files, undefined, undefined, { A: 'mirror', B: 'correction' }, undefined, {
    models: 'anthropic',
    ruleIds,
    send: f.send,
    table,
    floors,
    inserts: () => readInserts(new URL('../instructions/', import.meta.url)),
    lens: () => '## 5. Q\n\nquestion\n',
  });

test("Cohort 0: D's line under the table's floors", async () => {
  const run = async (line: string) => {
    const f = anthropicFake(200, '{"splits":[]}', { input_tokens: 100, output_tokens: 10 }, { ...D_ANSWERS, D: JSON.stringify({ MP21: line }) });
    const reply = await postAs(door0(f), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
    assert.equal(reply.statusCode, 200);
    return { lines: JSON.parse(reply.body ?? '').lines, tasks: f.sent.map((x) => taskOf(x.body)).sort() };
  };
  const plain = await run('Did anything stay with you?');
  assert.deepEqual(plain.lines, { MP21: 'Did anything stay with you?' });
  assert.deepEqual(plain.tasks, ['A', 'D', 'D-check']);
  for (const line of ['How was the session?', 'Say what I noticed?', 'What did it show us?', 'Say what it means?']) {
    const held = await run(line);
    assert.deepEqual(held.lines, { MP21: null }, line);
    assert.deepEqual(held.tasks, ['A', 'D'], `${line}: never checked`);
  }
});

test("Cohort 0: E's rounds are composed under the table's floors", async () => {
  const files = () => [
    ...instructionFiles(),
    { name: '_recompose.md', text: 'again: {{broken_rules}}' },
    { name: 'C-check.md', text: 'TASK C-check.' },
    { name: 'E.md', text: `${markOf('_preface-composing.md')}\n\nTASK E.` },
    { name: 'E-check.md', text: 'TASK E-check.' },
  ];
  const table = () =>
    parseTable(
      JSON.stringify({
        steps: [entry('A'), entry('B'), entry('C', 'data', 'C-check'), entry('C-check', 'check'), entry('D', 'compose', 'D-check'), entry('D-check', 'check'), entry('E', 'compose', 'E-check'), entry('E-check', 'check')],
      }),
    );
  const round = (question: string) =>
    JSON.stringify({
      previous: null,
      acknowledgement: null,
      round: { questions: [{ n: 1, kind: 'stood_out', anchor: null, question: 'What stood out to you most?' }, { n: 2, kind: 'detail', anchor: null, question }] },
    });
  const run = async (question: string) => {
    const f = anthropicFake(200, '{}', { input_tokens: 100, output_tokens: 10 }, {
      ...D_ANSWERS,
      C: JSON.stringify({ images: [{ word: 'a door', dream: 1 }], shape: 'full' }),
      'C-check': JSON.stringify({ missing: [] }),
      E: round(question),
      'E-check': JSON.stringify({ pass: true, broken: [] }),
    });
    const reply = await postAs(door0(f, files, table), COHORT0_KEY, '/opening', { lang: 'en', dreams: ['a door in the field'], turns: [], seed: 5 });
    assert.equal(reply.statusCode, 200, question);
    return JSON.parse(reply.body ?? '');
  };
  const control = await run('What was in the field?');
  assert.equal(control.next.kind, 'round');
  assert.equal(control.state.stop, null);
  // Each floor, one word apiece: TECH3's added words, BEFORE_READINGS, PATTERN, FIRST_PERSON, and a tradition's label.
  for (const question of ['What was the session like?', 'Was the field a symbol?', 'Was the field a pattern?', 'What was the field to me?', 'What would a Jungian ask of the field?']) {
    const held = await run(question);
    assert.deepEqual(held.next, { kind: 'readings' }, question);
    assert.equal(held.state.stop, 'composition_failed', question);
    assert.deepEqual(held.state.chosen, { word: 'a door', dream: 1 }, question);
  }
});

test('Cohort 0, Anthropic failing: 502, its code logged, no words', async () => {
  const f = anthropicFake(529);
  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
  assert.equal(reply.statusCode, 502);
  assert.ok(lines.includes('modelFailed 0 6 529'));
  assert.equal(lines.at(-1), 'mirrorFailed 529');
  assert.equal(lines.some((l) => l.startsWith('modelUsage')), false);
});

// Head's message 50, item 5: the night's seed comes from the phone; an opening without one asks nothing.
test('Cohort 0: an opening with no seed fails, nothing sent', async () => {
  const f = anthropicFake();
  // Everything the opening's context needs is in the stand-in files and table, so the seed alone is what refuses it.
  const files = () => [...instructionFiles(), { name: '_recompose.md', text: 'again: {{broken_rules}}' }, { name: 'N.md', text: `${markOf('_preface-data.md')}\n\nTASK N.` }];
  const table = () => parseTable(JSON.stringify({ steps: [entry('A'), entry('B'), entry('C'), entry('N'), entry('D', 'compose', 'D-check'), entry('D-check', 'check')] }));
  const door = wire(COHORT0_ENV, async () => {}, keys, undefined, files, undefined, undefined, { A: 'mirror', B: 'correction' }, undefined, {
    models: 'anthropic',
    ruleIds,
    send: f.send,
    table,
    floors,
    inserts: () => readInserts(new URL('../instructions/', import.meta.url)),
    lens: () => '## 5. Q\n\nquestion\n',
  });
  const reply = await postAs(door, COHORT0_KEY, '/opening', { lang: 'en', dreams: ['a'], turns: [] });
  assert.equal(reply.statusCode, 502);
  assert.deepEqual(f.sent, []);
});

// Head's message 66: the testers' server composes no question; the route answers marked placeholders and counts nothing.
test('questions: the stand-in answers three marked placeholders, no model called', async () => {
  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
  const body = { lang: 'en', dreams: ['A red door.'], readings: [{ lens: 0, text: 'A reading.', kind: 'reading' }], writes: ['w'], reflection: null };
  const reply = await post(door, '/questions', body);
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(JSON.parse(reply.body ?? ''), { questions: ['[STAND-IN · question 1]', '[STAND-IN · question 2]', '[STAND-IN · question 3]'], usage: [] });
  assert.deepEqual(lines, ['questionsGiven 1'], 'no instruction read, no model called');
  assert.equal((await post(door, '/questions', { ...body, readings: [] })).statusCode, 400);
});
