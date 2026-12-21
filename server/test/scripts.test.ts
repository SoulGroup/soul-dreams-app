// The two scripts for the day AWS opens (D170 item 4): the three-model test
// plan and the known-bad run of every model check (C156-I section 4; LP-23).
// Their logic is tested here against a fake `converse`, with invented
// placeholder text; they log numbers only (R3) and keep what the models say
// in a file of their own, never in a log. Nothing here reaches AWS.
import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { type AnthropicSend, anthropicCaller, anthropicPrices } from '../src/anthropic.ts';
import { type Converse, bedrockCaller } from '../src/bedrock.ts';
import { COPY, casesOf, entryText, quotesOf, runCases } from '../scripts/cases.ts';
import { splitsOf } from '../src/opening.ts';
import { setSink } from '../src/safe-log.ts';
import { markOf, parseTable } from '../src/steps-table.ts';
import { knownBad, type KnownBad, rejects } from '../scripts/known-bad.ts';
import { main, readNights } from '../scripts/run.ts';
import { modelsFor, threeModels } from '../scripts/three-models.ts';

const PROFILES = {
  'claude-opus-5-5': 'profile-opus',
  'claude-sonnet-5-5': 'profile-sonnet',
  'claude-haiku-5-5': 'profile-haiku',
} as const;
const price = { input: 2, output: 3, cacheRead: 0, cacheWrite: 0 };
const PRICES = { 'claude-opus-5-5': price, 'claude-sonnet-5-5': price, 'claude-haiku-5-5': price };

const entry = (id: string, role: string, over: Record<string, unknown> = {}) => ({
  id,
  role,
  system: `${id}.md`,
  check_step: null,
  setup_A: { model: 'claude-opus-5-5', effort: 'low' },
  setup_B: { model: 'claude-haiku-5-5', effort: 'low' },
  max_output_tokens: 100,
  cohort_0: true,
  ...over,
});
const table = parseTable(
  JSON.stringify({
    steps: [
      entry('A', 'data'),
      entry('D', 'compose', { check_step: 'D-check', inserts_at_build: ['[an insert]'] }),
      entry('D-check', 'check'),
      entry('E-check', 'check'),
      entry('X-check', 'check', { cohort_0: false }),
      entry('M', 'data', { cohort_0: false }),
      entry('J', 'compose', { cohort_0: false }),
      entry('K', 'data'),
    ],
  }),
);

// Each step's file marks where its preface goes, as Draft 2's files do; a check's file has no mark.
const instructions = (file: string): string =>
  file.startsWith('_') || file.includes('-check') ? `[placeholder for ${file}]` : `${markOf('_preface-data.md')}[placeholder for ${file}]`;
const nights = [
  { lang: 'en', dreams: ['[dream one]', '[dream two]'] },
  { lang: 'sv', dreams: ['[dröm ett]'] },
];

function recorder() {
  const requests: { modelId: string; system: string[]; words: string }[] = [];
  const converse: Converse = async (input) => {
    requests.push({
      modelId: input.modelId,
      system: input.system.map((s) => s.text),
      words: input.messages[0]?.content[0]?.text ?? '',
    });
    const says = input.messages[0]?.content[0]?.text.includes('[bad]')
      ? JSON.stringify({ pass: false, broken: ['[rule]'], W1: { pass: false, broken: ['[rule]'] } })
      : JSON.stringify({ pass: true, broken: [], W1: { pass: true, broken: [] } });
    return { output: { message: { content: [{ text: says }] } }, usage: { inputTokens: 10, outputTokens: 5 } };
  };
  return { requests, converse };
}

function logged(): { lines: string[]; restore: () => void } {
  const lines: string[] = [];
  return { lines, restore: setSink((l) => lines.push(l)) };
}

test('three models: night-only steps, each model, each night', async () => {
  const { requests, converse } = recorder();
  const saved: [string, unknown][] = [];
  const log = logged();
  try {
    const runs = await threeModels({
      caller: bedrockCaller(converse, PROFILES),
      prices: PRICES,
      table,
      instructions,
      nights,
      save: (name, value) => saved.push([name, value]),
    });
    // A needs only the night; D has build-time inserts, not built, so it is skipped; J is not run in
    // Cohort 0; K (not in the plan), the checks and M do not run.
    const steps = new Set(runs.map((r) => r.step));
    assert.deepEqual([...steps].sort(), ['A']);
    assert.equal(runs.length, 3 * nights.length);
    assert.deepEqual([...new Set(runs.map((r) => r.model))].sort(), ['claude-haiku-5-5', 'claude-opus-5-5', 'claude-sonnet-5-5']);
    assert.ok(runs.every((r) => r.cost === 10 * 2 + 5 * 3));
    // The fixed text first, composed as the route composes it; the night's words last, as the route sends them.
    const a = requests.find((r) => r.words.includes('[dream one]'));
    assert.deepEqual(a?.system, ['[placeholder for _preface-data.md][placeholder for A.md]']);
    assert.equal(a?.words, JSON.stringify({ lang: 'en', dreams: ['[dream one]', '[dream two]'] }));
    assert.ok(requests.every((r) => r.system.length === 1));
    // What the models said is saved, and only numbers are logged.
    assert.equal(saved.length, runs.length);
    assert.ok(log.lines.slice(0, -1).every((l) => /^scriptStep( \d+)+$/.test(l)), log.lines.join('|'));
    // The end: the runs made, the entries skipped for their inserts.
    assert.equal(log.lines.at(-1), `scriptEnd ${runs.length} 1`);
    assert.equal(log.lines.length, runs.length + 1);
    assert.ok(!log.lines.join('').includes('dream'));
  } finally {
    log.restore();
  }
});

test('three models: no profile fails the plan', async () => {
  const { converse } = recorder();
  await assert.rejects(
    () =>
      threeModels({
        caller: bedrockCaller(converse),
        prices: PRICES,
        table,
        instructions,
        nights,
        save: () => {},
      }),
    { message: 'no-profile' },
  );
});

// D174: the founder's way of telling, three dreams in one recording, as an
// invented night (R2), the fixture file's last: step A is asked with the
// whole telling as one recording's words.
const FIXTURE = new URL('../../fixtures/invented-nights.json', import.meta.url);
const invented = (JSON.parse(readFileSync(FIXTURE, 'utf8')) as { nights: { key: string; lang: string; dreams: string[] }[] })
  .nights;
const telling = invented.at(-1)!;

test('three dreams told in one recording: step A gets it whole', async () => {
  assert.equal(telling.key, 'one-telling-three-dreams-en');
  assert.equal(telling.dreams.length, 1);
  assert.equal(telling.dreams[0]!.split('and then I had another dream').length, 3);
  const { requests, converse } = recorder();
  const log = logged();
  try {
    await threeModels({
      caller: bedrockCaller(converse, PROFILES),
      prices: PRICES,
      table,
      instructions,
      nights: [telling],
      save: () => {},
    });
  } finally {
    log.restore();
  }
  const a = requests.filter((r) => r.system[0]?.endsWith('[placeholder for A.md]'));
  assert.equal(a.length, 3);
  assert.ok(a.every((r) => r.words === JSON.stringify({ lang: telling.lang, dreams: telling.dreams })));
});

// D176 (head's message 39): what step A should answer for that telling, the
// first words of the second and third dreams, verbatim: each found once,
// after a space, in order, never at the start (the phone's own rule).
const TELLING_STARTS = ['a fox in a green coat sold umbrellas', 'a kitchen where every cup'];

test("the telling's expected phrases: each once, after a space, in order", () => {
  const told = telling.dreams[0]!;
  let from = 0;
  for (const phrase of TELLING_STARTS) {
    const at = told.indexOf(phrase);
    assert.ok(at > from, phrase);
    assert.equal(told.indexOf(phrase, at + 1), -1, phrase);
    assert.match(told[at - 1]!, /\s/);
    from = at;
  }
  // A names the one recording 1; the phone takes it as its first, place 0 (head's message 47).
  assert.deepEqual(splitsOf(JSON.stringify({ dreams: [told], splits: [{ recording: 1, starts: TELLING_STARTS }] }), 1), [
    { recording: 0, starts: TELLING_STARTS },
  ]);
});

test('the runner reads its nights from the fixtures file', () => {
  const nights = readNights();
  assert.deepEqual(nights, invented);
  assert.deepEqual(nights.at(-1), telling);
});

const fixtures: Record<string, KnownBad> = {
  'D-check': { inputs: ['[bad] one', '[bad] two'] },
};

test('known-bad: checks shown failing; a missing fixture reported', async () => {
  const { requests, converse } = recorder();
  const log = logged();
  try {
    const result = await knownBad({
      caller: bedrockCaller(converse, PROFILES),
      prices: PRICES,
      table,
      instructions,
      marks: {},
      fixture: (id) => fixtures[id],
      save: () => {},
    });
    assert.deepEqual(result, { shown: ['D-check'], missing: ['E-check'], notShown: [], haikuMissed: [] });
    // Every fixture, on each setup's model: setup A's Opus and setup B's Haiku.
    assert.deepEqual(requests.map((r) => r.words), ['[bad] one', '[bad] two', '[bad] one', '[bad] two']);
    assert.deepEqual(requests.map((r) => r.modelId), ['profile-opus', 'profile-opus', 'profile-haiku', 'profile-haiku']);
    // Its system as the server builds it: the check's preface, then its file.
    assert.deepEqual(requests[0]?.system, ['[placeholder for _preface-data.md]\n\n[placeholder for D-check.md]']);
    assert.deepEqual(log.lines, ['scriptStep 2 0 0 10 5 35', 'scriptStep 2 0 1 10 5 35', 'scriptStep 2 2 0 10 5 35', 'scriptStep 2 2 1 10 5 35', 'scriptEnd 1 1 0']);
  } finally {
    log.restore();
  }
});

test('known-bad: one bad output passed; Haiku named', async () => {
  const { converse } = recorder();
  const log = logged();
  try {
    const result = await knownBad({
      caller: bedrockCaller(converse, PROFILES),
      prices: PRICES,
      table,
      instructions,
      marks: {},
      fixture: (id) => (id === 'D-check' ? { inputs: ['[bad] one', 'fine output'] } : undefined),
      save: () => {},
    });
    assert.deepEqual(result.notShown, ['D-check']);
    assert.deepEqual(result.shown, []);
    assert.deepEqual(result.haikuMissed, ['D-check']);
  } finally {
    log.restore();
  }
});

test('no price read: either script fails with a code', async () => {
  const { converse } = recorder();
  const base = { caller: bedrockCaller(converse, PROFILES), prices: {}, table, instructions, save: () => {} };
  await assert.rejects(() => threeModels({ ...base, nights }), { message: 'no-price' });
  await assert.rejects(() => knownBad({ ...base, marks: {}, fixture: (id) => fixtures[id] }), { message: 'no-price' });
});

test('the runner refuses without --live, and without its config', async () => {
  await assert.rejects(() => main(['three-models']), { message: 'not-live' });
  await assert.rejects(() => main(['known-bad', '--config', 'x']), { message: 'not-live' });
  await assert.rejects(() => main(['three-models', '--live']), { message: 'no-flag' });
});

test('no price read: no request goes out, in either script', async () => {
  const { requests, converse } = recorder();
  const base = { caller: bedrockCaller(converse, PROFILES), prices: {}, table, instructions, save: () => {} };
  await assert.rejects(() => threeModels({ ...base, nights }), { message: 'no-price' });
  await assert.rejects(() => knownBad({ ...base, marks: {}, fixture: (id) => fixtures[id] }), { message: 'no-price' });
  const negative = { prices: { ...PRICES, 'claude-opus-5-5': { ...price, input: -1 } } };
  await assert.rejects(() => threeModels({ ...base, ...negative, nights }), { message: 'no-price' });
  assert.equal(requests.length, 0);
});

test("known-bad: each check's verdict, read strictly", () => {
  assert.equal(rejects('D-check', JSON.stringify({ W1: { pass: false, broken: ['r'] } })), true);
  assert.equal(rejects('D-check', JSON.stringify({ W1: { pass: true, broken: [] } })), false);
  assert.equal(rejects('D-check', 'not json'), false);
  assert.equal(rejects('C-check', JSON.stringify({ missing: [{ word: 'w', dream: 1 }] })), true);
  assert.equal(rejects('C-check', JSON.stringify({ missing: [] })), false);
  // G-check and I-check retired with their steps (head's message 73): no verdict is read for them.
  assert.equal(rejects('G-check', JSON.stringify({ fail: [{}] })), false);
  assert.equal(rejects('I-check', JSON.stringify({ should_hold: true, pass: true, broken: [] })), false);
});

// D179: the setups, Draft 2's cases and the runner's Anthropic way, against
// a fake send; nothing here reaches Anthropic or AWS.
test('a setup asks each step of its own model and effort', () => {
  const [a] = parseTable(JSON.stringify({ steps: [entry('A', 'data', { setup_B: { model: 'claude-sonnet-5-5', effort: 'medium' } })] }));
  assert.ok(a !== undefined);
  assert.deepEqual(modelsFor(a, 'A'), [{ model: 'claude-opus-5-5', effort: 'low' }]);
  assert.deepEqual(modelsFor(a, 'B'), [{ model: 'claude-sonnet-5-5', effort: 'medium' }]);
  assert.deepEqual(modelsFor(a, 'three').map((m) => m.model), ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5']);
});

const copy = readFileSync(COPY, 'utf8');

test('the cases from the checked copy, N21 to N29', () => {
  const [n21, n23, n25] = casesOf(copy);
  const q21 = quotesOf(copy, 'N21', 5);
  assert.deepEqual(n21?.dreams, [q21[0]?.replace(` ${q21[1]} `, ' ')]);
  assert.equal(n21?.dreams[0]?.includes(` ${q21[1]} `), false);
  assert.equal(n21?.step, 'mirror');
  assert.deepEqual([n23?.dreams.length, n23?.step, n23?.entry], [2, 'correction', 'B']);
  assert.equal(n23?.utterance, quotesOf(copy, 'N23', 7)[2]);
  assert.equal(n25?.utterance, quotesOf(copy, 'N25', 13)[2]);
  // The revised copy's cases (head's messages 48 and 49): N27's two
  // recordings; N28's and N29's dream and utterance, N29 read, not judged.
  const [, , , n27, n28, n29] = casesOf(copy);
  assert.deepEqual(n27?.dreams, quotesOf(copy, 'N27', 3).slice(0, 2));
  assert.deepEqual([n28?.entry, n28?.dreams, n28?.utterance], ['B', [quotesOf(copy, 'N28', 8)[0]], quotesOf(copy, 'N28', 8)[1]]);
  assert.deepEqual([n29?.entry, n29?.dreams, n29?.utterance], ['B', [quotesOf(copy, 'N29', 11)[1]], quotesOf(copy, 'N29', 11)[2]]);
  assert.throws(() => quotesOf(copy, 'N21', 4), /quotes-changed/);
  assert.throws(() => entryText(copy, 'N99'), /no-entry/);
});

// A fake Anthropic answering each case with words taken from the case itself.
function caseSend(status = 200) {
  const asked: Record<string, unknown>[] = [];
  const q21 = quotesOf(copy, 'N21', 5);
  const q23 = quotesOf(copy, 'N23', 7);
  const send: AnthropicSend = async (_url, init) => {
    const body = JSON.parse(init.body) as Record<string, unknown>;
    asked.push(body);
    const words = String((body['messages'] as { content: string }[])[0]?.content);
    const text = words.includes('utterance')
      ? words.includes(q23[2] ?? 'x')
        ? JSON.stringify({ ops: [{ op: 'insert', dream: 2, after: q23[3], text: q23[4] }], unapplied: '' })
        : 'not json'
      : JSON.stringify({ splits: [{ recording: 1, starts: [q21[2], q21[3]] }] });
    return {
      status,
      json: async () => ({ content: [{ type: 'text', text }], stop_reason: 'end_turn', usage: { input_tokens: 10, output_tokens: 5, inference_geo: 'us' } }),
    };
  };
  return { send, asked };
}

const draftInstructions = (file: string): string =>
  file.startsWith('_') ? `[placeholder for ${file}]` : `${markOf('_preface-data.md')}[placeholder for ${file}]`;
const draftTable = parseTable(JSON.stringify({ steps: [entry('A', 'data'), entry('B', 'data')] }));

test('the cases: each on three models, through the routes, numbers logged', async () => {
  const { send, asked } = caseSend();
  const saved: [string, unknown][] = [];
  const log = logged();
  let result;
  try {
    result = await runCases({
      caller: anthropicCaller(send, async () => 'invented-anthropic-key'),
      prices: anthropicPrices('us'),
      table: draftTable,
      instructions: draftInstructions,
      save: (name, value) => saved.push([name, value]),
      copy,
    });
  } finally {
    log.restore();
  }
  assert.deepEqual(result, { answered: 18, failed: 0 });
  assert.equal(asked.length, 18);
  assert.deepEqual(saved.map(([n]) => n).slice(0, 3), ['case-N21-claude-opus-5-5', 'case-N21-claude-sonnet-5-5', 'case-N21-claude-haiku-5-5']);
  const n21 = saved[0]?.[1] as { answer: { dreams: string[]; splits: unknown[] } };
  assert.deepEqual(n21.answer.dreams, casesOf(copy)[0]?.dreams);
  assert.equal(n21.answer.splits.length, 1);
  assert.equal((n21.answer.splits[0] as { recording: number }).recording, 0);
  const n23 = saved[3]?.[1] as { answer: { ops: unknown[]; invalid: boolean } };
  assert.deepEqual([n23.answer.ops.length, n23.answer.invalid], [1, false]);
  const n25 = saved[6]?.[1] as { answer: { invalid: boolean } };
  assert.equal(n25.answer.invalid, true);
  assert.deepEqual(asked[0]?.['system'], [{ type: 'text', text: '[placeholder for _preface-data.md][placeholder for A.md]' }]);
  assert.ok(log.lines.slice(0, -1).every((l) => /^(scriptStep|modelUsage)( -?[\d.]+)+$/.test(l)), log.lines.join('|'));
  assert.equal(log.lines.at(-1), 'scriptEnd 18 0');
});

test('a case whose call fails is saved as failed, nothing more', async () => {
  const { send } = caseSend(529);
  const saved: [string, unknown][] = [];
  const log = logged();
  try {
    const result = await runCases({
      caller: anthropicCaller(send, async () => 'k'),
      prices: anthropicPrices('us'),
      table: draftTable,
      instructions: draftInstructions,
      save: (name, value) => saved.push([name, value]),
      copy,
    });
    assert.deepEqual(result, { answered: 0, failed: 18 });
  } finally {
    log.restore();
  }
  assert.deepEqual(saved[0]?.[1], { case: 'N21', model: 'claude-opus-5-5', failed: true });
  assert.equal(log.lines.at(-1), 'scriptEnd 0 18');
});

test("the runner's Anthropic way: the key by name, no config", async () => {
  const { send, asked } = caseSend();
  const out = mkdtempSync(join(tmpdir(), 'runner-'));
  const keysRead: string[] = [];
  const reach = {
    anthropicSend: send,
    readKey: async (name: string) => {
      keysRead.push(name);
      return 'invented-anthropic-key';
    },
  };
  const log = logged();
  try {
    assert.equal(await main(['cases', '--live', '--via', 'anthropic', '--out', out], reach), 0);
    await assert.rejects(() => main(['setup', '--setup', 'C', '--live', '--via', 'anthropic', '--out', out], reach), { message: 'no-setup' });
    await assert.rejects(() => main(['cases', '--live', '--via', 'elsewhere', '--out', out], reach), { message: 'no-via' });
    await assert.rejects(() => main(['cases', '--live', '--via', 'anthropic'], reach), { message: 'no-flag' });
  } finally {
    log.restore();
  }
  assert.ok(keysRead.length > 0 && keysRead.every((k) => k === '/souldreams/anthropic-key'));
  assert.equal(readdirSync(out).filter((f) => f.startsWith('case-')).length, 18);
  assert.ok(asked.every((b) => b['inference_geo'] === 'us'));
});
