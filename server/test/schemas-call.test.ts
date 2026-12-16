// The schema test call (head's message 54, item 1): each schema is sent once, to the model its step's setting
// names, before any night relies on it; a request the API refuses (400) is reported by step and code, and the
// build adapts, never the schema. Invented placeholders only; a fake send, so nothing here reaches Anthropic.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type AnthropicSend, anthropicCaller } from '../src/anthropic.ts';
import { parseTable } from '../src/steps-table.ts';
import { callSchemas } from '../scripts/schemas-call.ts';
import { setSink } from '../src/safe-log.ts';
import { main } from '../scripts/run.ts';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const entry = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  role: 'data',
  system: `${id}.md`,
  check_step: null,
  setup_A: { model: 'claude-opus-5-5', effort: 'low' },
  setup_B: { model: 'claude-haiku-5-5', effort: 'low' },
  max_output_tokens: 100,
  cohort_0: true,
  output: { mode: 'json_schema', schema: `schemas.json#/schemas/${id}` },
  ...over,
});
const table = parseTable(
  JSON.stringify({
    steps: [entry('K'), entry('N'), entry('P', { cohort_0: false }), entry('Q', { output: undefined }), entry('R', { output: { mode: 'json_schema', schema: 'schemas.json#/schemas/K' } })],
  }),
);
const schemas = { K: { type: 'object', properties: { a: { type: 'string' } } }, N: { type: 'object', properties: { b: { type: 'string' } } } };

const reply = (status: number, stop = 'end_turn') => ({
  status,
  json: async () => ({ stop_reason: stop, content: [{ type: 'text', text: '{}' }], usage: { input_tokens: 1, output_tokens: 1 } }),
});
const caller = (answer: (body: Record<string, unknown>) => ReturnType<typeof reply>, sent: Record<string, unknown>[] = []) => {
  const send: AnthropicSend = async (_url, init) => {
    const body = JSON.parse(init.body) as Record<string, unknown>;
    sent.push(body);
    return answer(body);
  };
  return anthropicCaller(send, async () => 'invented-key');
};

test('each schema once, on its own step, in the setting named', async () => {
  const sent: Record<string, unknown>[] = [];
  const got = await callSchemas({ caller: caller(() => reply(200), sent), table, schemas, which: 'B' });
  // K and N only: P is not Cohort 0, Q names none, and R shares K's schema, already sent.
  assert.equal(sent.length, 2);
  assert.deepEqual(got.results.map((r) => [r.schema, r.steps, r.outcome]), [['K', ['K', 'R'], 'accepted'], ['N', ['N'], 'accepted']]);
  const formats = sent.map((b) => (b['output_config'] as { format: { schema: unknown } }).format.schema);
  assert.deepEqual(formats, [schemas.K, schemas.N]);
  assert.deepEqual(sent.map((b) => b['model']), ['claude-haiku-5-5', 'claude-haiku-5-5']);
  assert.equal(got.refused.length + got.unknown.length, 0);
});

test('a 400 is refused; a cut reply accepted; others unknown', async () => {
  let n = 0;
  const outcomes = [reply(400), reply(200, 'max_tokens')];
  const got = await callSchemas({ caller: caller(() => outcomes[n++] as ReturnType<typeof reply>), table, schemas, which: 'A' });
  assert.deepEqual(got.results.map((r) => [r.schema, r.outcome, r.code]), [['K', 'refused', 400], ['N', 'accepted', -3]]);
  assert.deepEqual(got.refused, ['K']);
  const down = await callSchemas({ caller: caller(() => reply(529)), table, schemas, which: 'B' });
  assert.deepEqual(down.unknown, ['K', 'N']);
  assert.deepEqual(down.refused, []);
});

// The reason a request was refused goes on the screen with its code, as a number (a 400 on every schema said nothing).
test('a refused schema is logged with the reason as a number', async () => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  const credit = { status: 400, json: async () => ({ type: 'error', error: { type: 'invalid_request_error', message: 'Your credit balance is too low' } }) };
  try {
    await callSchemas({ caller: caller(() => credit as unknown as ReturnType<typeof reply>), table, schemas, which: 'B' });
  } finally {
    restore();
  }
  assert.deepEqual(lines, ['schemaCalled 0 400 11', 'schemaCalled 1 400 11']);
});

test('a schema missing from the file is reported, not sent', async () => {
  const sent: Record<string, unknown>[] = [];
  const got = await callSchemas({ caller: caller(() => reply(200), sent), table, schemas: { K: schemas.K }, which: 'B' });
  assert.equal(sent.length, 1);
  assert.deepEqual(got.missing, ['N']);
});

test('the report holds codes and names only', async () => {
  const got = await callSchemas({ caller: caller(() => reply(200)), table, schemas, which: 'B' });
  assert.match(JSON.stringify(got), /^[\u0000-\u007f]*$/);
  assert.deepEqual(Object.keys(got.results[0] ?? {}), ['schema', 'steps', 'model', 'outcome', 'code']);
});

test('the runner sends each real schema once', async () => {
  const out = mkdtempSync(join(tmpdir(), 'schemas-'));
  const sent: Record<string, unknown>[] = [];
  const anthropicSend: AnthropicSend = async (_url, init) => {
    sent.push(JSON.parse(init.body) as Record<string, unknown>);
    return reply(sent.length === 1 ? 400 : 200);
  };
  const code = await main(['schemas', '--live', '--via', 'anthropic', '--out', out, '--setup', 'B'], { anthropicSend, readKey: async () => 'invented-key' });
  const report = JSON.parse(readFileSync(join(out, 'schemas-report.json'), 'utf8')) as { results: unknown[]; refused: string[] };
  assert.equal(sent.length, report.results.length);
  assert.ok(sent.length >= 10);
  assert.equal(report.refused.length, 1);
  assert.equal(code, 1);
  await assert.rejects(() => main(['schemas', '--live', '--via', 'anthropic', '--out', out, '--setup', 'C'], { anthropicSend, readKey: async () => 'k' }), { message: 'no-setup' });
});
