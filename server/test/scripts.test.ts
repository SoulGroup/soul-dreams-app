// The two scripts for the day AWS opens (D170 item 4): the three-model test
// plan and the known-bad run of every model check (C156-I section 4; LP-23).
// Their logic is tested here against a fake `converse`, with invented
// placeholder text; they log numbers only (R3) and keep what the models say
// in a file of their own, never in a log. Nothing here reaches AWS.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type Converse, bedrockCaller } from '../src/bedrock.ts';
import { setSink } from '../src/safe-log.ts';
import { parseTable } from '../src/steps-table.ts';
import { knownBad, type KnownBad } from '../scripts/known-bad.ts';
import { main } from '../scripts/run.ts';
import { threeModels } from '../scripts/three-models.ts';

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
  setup_A: { model: 'claude-opus-5-5', thinking_budget: 0 },
  setup_B: { model: 'claude-haiku-5-5', thinking_budget: 0 },
  max_output_tokens: 100,
  cohort_0: true,
  ...over,
});
const table = parseTable(
  JSON.stringify({
    steps: [
      entry('A', 'data'),
      entry('D', 'compose', { check_step: 'D-check' }),
      entry('D-check', 'check'),
      entry('E-check', 'check'),
      entry('X-check', 'check', { cohort_0: false }),
      entry('M', 'data', { cohort_0: false }),
      entry('J', 'compose', { cohort_0: false }),
      entry('K', 'data'),
    ],
  }),
);

const instructions = (file: string): string => `[placeholder for ${file}]`;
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
    const says = input.messages[0]?.content[0]?.text.includes('[bad]') ? '[FAILS the check]' : '[passes]';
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
    // A and D need only the night; J is not run in Cohort 0; K (not in the plan), the checks and M do not run.
    const steps = new Set(runs.map((r) => r.step));
    assert.deepEqual([...steps].sort(), ['A', 'D']);
    assert.equal(runs.length, 2 * 3 * nights.length);
    assert.deepEqual([...new Set(runs.map((r) => r.model))].sort(), ['claude-haiku-5-5', 'claude-opus-5-5', 'claude-sonnet-5-5']);
    assert.ok(runs.every((r) => r.cost === 10 * 2 + 5 * 3));
    // The fixed text first: the role's preface, then the step's file; the night's words last.
    const a = requests.find((r) => r.words.includes('[dream one]'));
    assert.deepEqual(a?.system, ['[placeholder for _preface-data.md]', '[placeholder for A.md]']);
    assert.ok(requests.some((r) => r.system[0] === '[placeholder for _preface-composing.md]'));
    // What the models said is saved, and only numbers are logged.
    assert.equal(saved.length, runs.length);
    assert.ok(log.lines.every((l) => /^scriptStep( \d+)+$/.test(l)), log.lines.join('|'));
    assert.equal(log.lines.length, runs.length);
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

const fixtures: Record<string, KnownBad> = {
  'D-check': { input: '[bad] output for the check', failMarker: 'FAILS' },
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
      fixture: (id) => fixtures[id],
      save: () => {},
    });
    assert.deepEqual(result, { shown: ['D-check'], missing: ['E-check'], notShown: [] });
    assert.deepEqual(requests.map((r) => r.words), ['[bad] output for the check']);
    assert.deepEqual(requests[0]?.system, ['[placeholder for _preface-data.md]', '[placeholder for D-check.md]']);
    assert.deepEqual(log.lines, ['scriptStep 2 0 0 10 5 35', 'scriptEnd 1 1 0']);
  } finally {
    log.restore();
  }
});

test('known-bad: a check that passes bad output is not shown', async () => {
  const { converse } = recorder();
  const log = logged();
  try {
    const result = await knownBad({
      caller: bedrockCaller(converse, PROFILES),
      prices: PRICES,
      table,
      instructions,
      fixture: (id) => (id === 'D-check' ? { input: 'fine output', failMarker: 'FAILS' } : undefined),
      save: () => {},
    });
    assert.deepEqual(result.notShown, ['D-check']);
    assert.deepEqual(result.shown, []);
  } finally {
    log.restore();
  }
});

test('no price read: either script fails with a code', async () => {
  const { converse } = recorder();
  const base = { caller: bedrockCaller(converse, PROFILES), prices: {}, table, instructions, save: () => {} };
  await assert.rejects(() => threeModels({ ...base, nights }), { message: 'no-price' });
  await assert.rejects(() => knownBad({ ...base, fixture: (id) => fixtures[id] }), { message: 'no-price' });
});

test('the runner refuses without --live, and without its config', async () => {
  await assert.rejects(() => main(['three-models']), { message: 'not-live' });
  await assert.rejects(() => main(['known-bad', '--config', 'x']), { message: 'not-live' });
  await assert.rejects(() => main(['three-models', '--live']), { message: 'no-flag' });
});
