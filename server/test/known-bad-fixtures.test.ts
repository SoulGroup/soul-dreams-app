// The known-bad fixtures made from Draft 2's tables (D187): only what the
// tables and the code's own tail give whole; the rest is left, and said so.
// Invented placeholder text throughout; nothing here reaches a network.
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import type { AnthropicSend } from '../src/anthropic.ts';
import { readInserts } from '../src/instructions.ts';
import { LINE_RULES } from '../src/opening-live.ts';
import { setSink } from '../src/safe-log.ts';
import { fixturesFrom } from '../scripts/known-bad-fixtures.ts';
import { knownBadTables } from '../scripts/known-bad-table.ts';
import { rejects } from '../scripts/known-bad.ts';
import { main } from '../scripts/run.ts';

const DRAFT2 = new URL('../scripts/draft2/', import.meta.url);
const INSTRUCTIONS = new URL('../instructions/', import.meta.url);
const dFile = 'TASK. Compose MP21, a close job. \u27e8a\u27e9';
const marks = Object.fromEntries(Object.values(LINE_RULES).flat().map((m) => [m, `[${m}]`]));

const tail = (input: string | undefined): Record<string, unknown> => JSON.parse(input ?? 'null') as Record<string, unknown>;

test('a D-check row: one tail per quoted MP·21 line', () => {
  const row = 'MP21 "one line" (steers); MP21 "another line"; MP21 same, reworded';
  const made = fixturesFrom(new Map([['D-check', [row]]]), dFile, marks);
  const inputs = made.fixtures['D-check']?.inputs ?? [];
  assert.equal(inputs.length, 2);
  assert.deepEqual(tail(inputs[0]), { MP21: { line: 'one line', job: 'a close job.', rules: LINE_RULES.MP21.map((m) => `[${m}]`) } });
  assert.deepEqual(tail(inputs[1]), { MP21: { line: 'another line', job: 'a close job.', rules: LINE_RULES.MP21.map((m) => `[${m}]`) } });
});

test("D-check's tail is composeLines': MP·21 alone", () => {
  const made = fixturesFrom(new Map([['D-check', ['MP21 "a close line"']]]), dFile, marks);
  assert.deepEqual(Object.keys(tail(made.fixtures['D-check']?.inputs[0])), ['MP21']);
});

test('the retired lines of a row are neither made nor counted', () => {
  const row = ['W1 "a first line" (steers)', 'W3 "a third line"', 'W17 "a last line"', 'MP21 "a close line"'].join('; ');
  const made = fixturesFrom(new Map([['D-check', [row]]]), dFile, marks);
  assert.equal(made.fixtures['D-check']?.inputs.length, 1);
  assert.deepEqual(made.left, []);
  const only = fixturesFrom(new Map([['D-check', ['W1 "a first line"; W4 described only']]]), dFile, marks);
  assert.deepEqual(only.fixtures, {});
  assert.deepEqual(only.left, []);
});

test('an output that is a description is left, and counted', () => {
  const made = fixturesFrom(new Map([['D-check', ['W3 "a line"; MP21 identical in sense, reworded']]]), dFile, marks);
  assert.deepEqual(made.fixtures, {});
  assert.deepEqual(made.left, [{ check: 'D-check', outputs: 1, why: 'description' }]);
  const some = fixturesFrom(new Map([['D-check', ['MP21 "a line"; MP21 identical in sense, reworded']]]), dFile, marks);
  assert.equal(some.fixtures['D-check']?.inputs.length, 1);
  assert.deepEqual(some.left, [{ check: 'D-check', outputs: 1, why: 'description' }]);
});

test('a check without its tail in the tables is left', () => {
  const made = fixturesFrom(new Map([['E-check', ['"a question" (meaning); "another" (present)']], ['D-check', ['MP21 "x"']]]), dFile, marks);
  assert.deepEqual(Object.keys(made.fixtures), ['D-check']);
  assert.deepEqual(made.left, [{ check: 'E-check', outputs: 2, why: 'tail' }]);
});

test('a D-check row with no quoted line makes no fixture', () => {
  const made = fixturesFrom(new Map([['D-check', ['MP21 only a description']]]), dFile, marks);
  assert.deepEqual(made.fixtures, {});
  assert.deepEqual(made.left, [{ check: 'D-check', outputs: 1, why: 'description' }]);
});

test("a line whose job D's file does not give is refused", () => {
  assert.throws(() => fixturesFrom(new Map([['D-check', ['MP21 "a line"']]]), 'TASK. Compose W1, only the first', marks), /no-job/);
});

test("Draft 2's tables give D-check fixtures, and no other", () => {
  const dReal = readFileSync(new URL('D.md', INSTRUCTIONS), 'utf8');
  const made = fixturesFrom(knownBadTables(DRAFT2), dReal, readInserts(INSTRUCTIONS).marks);
  assert.deepEqual(Object.keys(made.fixtures), ['D-check']);
  const inputs = made.fixtures['D-check']?.inputs ?? [];
  assert.ok(inputs.length >= 1, `${inputs.length} inputs`); // W1, W3, W4 and W17 retired (messages 70 to 73)
  for (const input of inputs) assert.deepEqual(Object.keys(tail(input)), ['MP21']);
  assert.ok(made.left.some((l) => l.check === 'E-check' && l.why === 'tail'));
  assert.ok(made.left.some((l) => l.check === 'D-check' && l.why === 'description'));
});

test("D-check's verdict is read line by line", () => {
  assert.equal(rejects('D-check', JSON.stringify({ MP21: { pass: false, broken: ['a rule'] } })), true);
  assert.equal(rejects('D-check', JSON.stringify({ MP21: { pass: true, broken: [] } })), false);
  assert.equal(rejects('D-check', JSON.stringify({ MP21: { pass: true, broken: [] }, X: { pass: false, broken: [] } })), true, 'any line');
  assert.equal(rejects('D-check', JSON.stringify({ pass: false, broken: ['a rule'] })), false);
  assert.equal(rejects('D-check', 'not json'), false);
});

test('the known-bad run makes its folder and says what was left', async () => {
  const sent: string[] = [];
  const send: AnthropicSend = async (_url, init) => {
    const body = JSON.parse(init.body) as { messages: { content: string }[] };
    sent.push(String(body.messages[0]?.content));
    const text = JSON.stringify({ MP21: { pass: false, broken: ['x'] } });
    return { status: 200, json: async () => ({ content: [{ type: 'text', text }], stop_reason: 'end_turn', usage: { input_tokens: 10, output_tokens: 5, inference_geo: 'us' } }) };
  };
  const out = mkdtempSync(join(tmpdir(), 'kb-'));
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  try {
    const code = await main(['known-bad', '--live', '--via', 'anthropic', '--out', out], { anthropicSend: send, readKey: async () => 'invented-key' });
    assert.equal(code, 1);
  } finally {
    restore();
  }
  assert.deepEqual(readdirSync(join(out, 'known-bad-fixtures')), ['D-check.json']);
  assert.ok(sent.length >= 2);
  assert.ok(sent.every((s) => s.includes('MP21')));
  const report = JSON.parse(readFileSync(join(out, 'known-bad-report.json'), 'utf8')) as { shown: string[]; missing: string[]; left: { check: string; why: string }[] };
  assert.deepEqual(report.shown, ['D-check']);
  assert.ok(report.missing.includes('E-check'));
  assert.ok(report.left.some((l) => l.check === 'E-check' && l.why === 'tail'));
});

test('a fixtures folder given overrides the made one, check by check', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'kb-own-'));
  const own = join(folder, 'E-check.json');
  assert.equal(existsSync(own), false);
  writeFileSync(own, JSON.stringify({ inputs: ['an own tail'] }));
  const sent: string[] = [];
  const send: AnthropicSend = async (_url, init) => {
    sent.push(String((JSON.parse(init.body) as { messages: { content: string }[] }).messages[0]?.content));
    const text = JSON.stringify({ pass: false, broken: ['x'], MP21: { pass: false, broken: ['x'] } });
    return { status: 200, json: async () => ({ content: [{ type: 'text', text }], stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1, inference_geo: 'us' } }) };
  };
  const out = mkdtempSync(join(tmpdir(), 'kb-'));
  const restore = setSink(() => {});
  try {
    await main(['known-bad', '--live', '--via', 'anthropic', '--out', out, '--fixtures', folder], { anthropicSend: send, readKey: async () => 'invented-key' });
  } finally {
    restore();
  }
  assert.ok(sent.includes('an own tail'));
  assert.ok(sent.some((s) => s.includes('MP21')));
});
