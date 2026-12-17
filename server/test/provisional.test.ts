// D197 (owner): N-check runs on Opus for Cohort 0, a build-side override of steps.json's setup B, provisional until
// Model Work's next table carries it. Logged when it changes an entry; the same table again changes nothing.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { STEPS } from '../src/models.ts';
import { PROVISIONAL, provisional } from '../src/provisional.ts';
import { setSink } from '../src/safe-log.ts';
import { parseTable, readTable, setupsFrom } from '../src/steps-table.ts';

const INSTRUCTIONS = new URL('../instructions/', import.meta.url);
const logged = (): { lines: string[]; restore: () => void } => {
  const lines: string[] = [];
  return { lines, restore: setSink((l) => lines.push(l)) };
};

test('the provisional entry is U-unread-check', () => {
  assert.deepEqual(PROVISIONAL, ['U-unread-check']);
});

test("each takes setup A's setting in B, the rest as filed", () => {
  const real = readTable(INSTRUCTIONS);
  const log = logged();
  const made = provisional(real);
  log.restore();
  // The zip carries Opus in B for N-check, P-check and U-check (message 63), and for E-check and V-check (message 66); U-unread-check is Haiku there, and the
  // build puts it on Opus until the next zip (message 64 item 2).
  for (const id of ['N-check', 'P-check', 'U-check', 'E-check', 'V-check']) {
    assert.equal(real.find((e) => e.id === id)?.setups.B.model, 'claude-opus-5-5', `the filed table holds Opus for ${id}`);
    assert.deepEqual(made.find((e) => e.id === id), real.find((e) => e.id === id), id);
  }
  const was = real.find((e) => e.id === 'U-unread-check');
  const now = made.find((e) => e.id === 'U-unread-check');
  assert.equal(was?.setups.B.model, 'claude-haiku-5-5', 'the filed table still has Haiku for U-unread-check');
  assert.deepEqual(now?.setups.B, was?.setups.A);
  assert.equal(now?.setups.B.model, 'claude-opus-5-5');
  assert.deepEqual(now?.setups.A, was?.setups.A);
  assert.equal(setupsFrom(made).B['U-unread-check']?.model, 'claude-opus-5-5');
  assert.equal(setupsFrom(real).B['U-unread-check']?.model, 'claude-haiku-5-5');
  const others = (t: typeof real) => t.filter((e) => e.id !== 'U-unread-check');
  assert.deepEqual(others(made), others(real));
  assert.deepEqual(log.lines, [`tableOverride ${STEPS.indexOf('U-unread-check')}`]);
});

test('a table carrying it is left alone', () => {
  const made = provisional(readTable(INSTRUCTIONS));
  const log = logged();
  assert.deepEqual(provisional(made), made);
  log.restore();
  assert.deepEqual(log.lines, []);
});

test('a table without the step is left alone', () => {
  const only = parseTable(
    JSON.stringify({
      steps: [{ id: 'A', role: 'data', system: 'A.md', check_step: null, setup_A: { model: 'claude-opus-5-5', effort: 'low' }, setup_B: { model: 'claude-haiku-5-5', effort: 'low' }, max_output_tokens: 10, cohort_0: true }],
    }),
  );
  assert.deepEqual(provisional(only), only);
});
