// Draft 2's settings table (head's messages 35 and 36): the intake copies
// steps.json beside the instruction files; the server loads it strictly,
// each step with its file, its check step, its two setups' models and
// reasoning budgets, and its output cap. Made-up tables only here; the last
// test reads the copied one. No model is called (MODELS_LIVE stays false).
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { CLAUDE_MODELS, TABLE, parseTable, readTable } from '../src/steps-table.ts';

const setup = (model = 'claude-opus-5-5', budget = 0) => ({ model, thinking_budget: budget });
const step = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  role: 'compose',
  system: `${id}.md`,
  check_step: null,
  setup_A: setup(),
  setup_B: setup('claude-haiku-5-5', 1024),
  max_output_tokens: 200,
  cohort_0: true,
  ...over,
});
const table = (...steps: unknown[]) => JSON.stringify({ steps });

test('a step with its check step, both setups and its cap', () => {
  const steps = parseTable(table(step('A', { check_step: 'A-check' }), step('A-check', { role: 'check' })));
  assert.deepEqual(steps[0], {
    id: 'A',
    role: 'compose',
    system: 'A.md',
    checkStep: 'A-check',
    setups: {
      A: { model: 'claude-opus-5-5', thinkingBudget: 0 },
      B: { model: 'claude-haiku-5-5', thinkingBudget: 1024 },
    },
    maxOutputTokens: 200,
    cohort0: true,
  });
  assert.equal(steps[1]?.checkStep, null);
  assert.deepEqual(CLAUDE_MODELS, ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5']);
});

test('what is refused: a code, never a word of the table', () => {
  const bad: Record<string, string> = {
    'not JSON': '{',
    'no steps': '{}',
    'a model not known': table(step('A', { setup_A: setup('gpt') })),
    'a budget below zero': table(step('A', { setup_B: setup('claude-haiku-5-5', -1) })),
    'a budget not whole': table(step('A', { setup_B: setup('claude-haiku-5-5', 1.5) })),
    'a cap of zero': table(step('A', { max_output_tokens: 0 })),
    'a role not known': table(step('A', { role: 'x' })),
    'a file in a folder': table(step('A', { system: 'a/A.md' })),
    'an id not a step': table(step('a')),
    'two of an id': table(step('A'), step('A')),
    'a check step not there': table(step('A', { check_step: 'Z-check' })),
    'a check step not a check': table(step('A', { check_step: 'B' }), step('B')),
    'a check with a check': table(step('A-check', { role: 'check', check_step: 'A-check' })),
    'no flag': table(step('A', { cohort_0: undefined })),
  };
  for (const [what, text] of Object.entries(bad)) {
    assert.throws(() => parseTable(text), { message: 'steps-table' }, what);
  }
});

test('a folder gives its table; a missing one errors', () => {
  const dir = mkdtempSync(join(tmpdir(), 'steps-table-'));
  assert.throws(() => readTable(pathToFileURL(`${dir}/`)));
  writeFileSync(join(dir, TABLE), table(step('A')));
  assert.equal(readTable(pathToFileURL(`${dir}/`)).length, 1);
});

// The copied table (Draft 2): every step shipped has its file, no file is
// without a step but the named extras, and the one not run in Cohort 0 is
// not shipped (head's message 36).
test("Draft 2's table and its folder agree", () => {
  const here = new URL('../instructions/', import.meta.url);
  const steps = readTable(here);
  const files = readdirSync(here).filter((f) => f.endsWith('.md'));
  const systems = steps.filter((s) => s.cohort0).map((s) => s.system);
  for (const s of steps) assert.equal(existsSync(new URL(s.system, here)), s.cohort0, s.id);
  assert.deepEqual(
    files.filter((f) => !systems.includes(f)),
    ['Q-vectors.md', '_limits.md', '_preface-composing.md', '_preface-data.md'],
  );
  assert.ok(steps.some((s) => s.id === 'M' && !s.cohort0));
  assert.ok(steps.every((s) => s.checkStep === null || steps.some((c) => c.id === s.checkStep)));
});
