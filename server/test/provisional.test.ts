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

test('the provisional entries are N-check, U-check and P-check', () => {
  assert.deepEqual(PROVISIONAL, ['N-check', 'U-check', 'P-check']);
});

test("each takes setup A's setting in B, the rest as filed", () => {
  const real = readTable(INSTRUCTIONS);
  const log = logged();
  const made = provisional(real);
  log.restore();
  // U-check and P-check are Haiku in the filed table; N-check is Opus there already (D197a), so it is left alone.
  for (const id of ['U-check', 'P-check']) {
    const was = real.find((e) => e.id === id);
    const now = made.find((e) => e.id === id);
    assert.equal(was?.setups.B.model, 'claude-haiku-5-5', `the filed table still has Haiku for ${id}`);
    assert.deepEqual(now?.setups.B, was?.setups.A, id);
    assert.equal(now?.setups.B.model, 'claude-opus-5-5', id);
    assert.deepEqual(now?.setups.A, was?.setups.A, id);
    assert.equal(setupsFrom(made).B[id as 'N-check']?.model, 'claude-opus-5-5', id);
    assert.equal(setupsFrom(real).B[id as 'N-check']?.model, 'claude-haiku-5-5', id);
  }
  assert.equal(real.find((e) => e.id === 'N-check')?.setups.B.model, 'claude-opus-5-5');
  assert.deepEqual(made.find((e) => e.id === 'N-check'), real.find((e) => e.id === 'N-check'));
  // U-unread-check is not provisional: it stays as filed, Haiku in B.
  assert.equal(made.find((e) => e.id === 'U-unread-check')?.setups.B.model, 'claude-haiku-5-5');
  const others = (t: typeof real) => t.filter((e) => !['U-check', 'P-check'].includes(e.id));
  assert.deepEqual(others(made), others(real));
  assert.deepEqual(log.lines, [`tableOverride ${STEPS.indexOf('P-check')}`, `tableOverride ${STEPS.indexOf('U-check')}`]);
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
