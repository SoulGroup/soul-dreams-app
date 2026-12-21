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

// Head's message 72: the zip's table carries every check on Opus in B but U-unread-check, which it puts on Haiku on
// purpose (its note: "move it to Opus if the head prefers"); the build overrides nothing now, as the table says.
test('the build overrides no entry of the table', () => {
  assert.deepEqual(PROVISIONAL, []);
  const real = readTable(INSTRUCTIONS);
  const log = logged();
  assert.deepEqual(provisional(real), real);
  log.restore();
  assert.deepEqual(log.lines, []);
  for (const id of ['N-check', 'P-check', 'U-check', 'E-check', 'V-check']) {
    assert.equal(real.find((e) => e.id === id)?.setups.B.model, 'claude-opus-5-5', `the filed table holds Opus for ${id}`);
  }
  assert.equal(real.find((e) => e.id === 'U-unread-check')?.setups.B.model, 'claude-haiku-5-5');
});

// The mechanism stays for the next ruling that needs it: tested on U-unread-check, named here.
test("a named entry takes setup A's setting in B", () => {
  const real = readTable(INSTRUCTIONS);
  const log = logged();
  const made = provisional(real, ['U-unread-check']);
  log.restore();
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
  const made = provisional(readTable(INSTRUCTIONS), ['U-unread-check']);
  const log = logged();
  assert.deepEqual(provisional(made, ['U-unread-check']), made);
  log.restore();
  assert.deepEqual(log.lines, []);
});

test('a table without the step is left alone', () => {
  const only = parseTable(
    JSON.stringify({
      steps: [{ id: 'A', role: 'data', system: 'A.md', check_step: null, setup_A: { model: 'claude-opus-5-5', effort: 'low' }, setup_B: { model: 'claude-haiku-5-5', effort: 'low' }, max_output_tokens: 10, cohort_0: true }],
    }),
  );
  assert.deepEqual(provisional(only, ['U-unread-check']), only);
});
