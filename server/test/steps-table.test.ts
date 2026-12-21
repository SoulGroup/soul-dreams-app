// Draft 2's settings table (head's messages 35 and 36): the intake copies
// steps.json beside the instruction files; the server loads it strictly,
// each step with its file, its check step, its two setups' models and
// reasoning budgets, and its output cap. Made-up tables only here; the last
// test reads the copied one. No model is called (MODELS_LIVE stays false).
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { readInserts } from '../src/instructions.ts';
import { LETTER_STEPS, STAND_INS, type Step, STEPS } from '../src/models.ts';
import {
  CLAUDE_MODELS,
  parseFloors,
  readFloors,
  PREFACES,
  STEP_RUNS,
  TABLE,
  filesFor,
  liveEntry,
  markOf,
  parseTable,
  readTable,
  setupsFrom,
  systemOf,
  takesInstructions,
} from '../src/steps-table.ts';

const setup = (model = 'claude-opus-5-5', effort = 'low') => ({ model, effort });
const step = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  role: 'compose',
  system: `${id}.md`,
  check_step: null,
  setup_A: setup(),
  setup_B: setup('claude-haiku-5-5', 'medium'),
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
      A: { model: 'claude-opus-5-5', effort: 'low' },
      B: { model: 'claude-haiku-5-5', effort: 'medium' },
    },
    maxOutputTokens: 200,
    cohort0: true,
    inserts: 0,
    schema: null,
    exactCheck: null,
    lifeContextCheck: null,
  });
  assert.equal(steps[1]?.checkStep, null);
  assert.deepEqual(CLAUDE_MODELS, ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5']);
});

// Head's message 54: N's `system` carries a note after its file (what was folded into it), and each step
// names its structured-output schema in schemas.json.
test('a system file may carry a note; steps name schemas', () => {
  const steps = parseTable(
    table(
      step('N', { system: 'N.md (with a block, N-extra.md, folded in before THE END)', output: { mode: 'json_schema', schema: 'schemas.json#/schemas/N' } }),
      step('M'),
    ),
  );
  assert.equal(steps[0]?.system, 'N.md');
  assert.equal(steps[0]?.schema, 'N');
  assert.equal(steps[1]?.schema, null);
});

// Head's message 63: the exact check of an entry is kept whole.
test('an entry keeps its exact check whole', () => {
  const text = 'floors: TECH3, FIRST_PERSON';
  const entry = parseTable(table(step('D', { exact_check: text })))[0];
  assert.equal(entry?.exactCheck, text);
  assert.equal(parseTable(table(step('D')))[0]?.exactCheck, null);
  assert.throws(() => parseTable(table(step('N', { exact_check: 1 }))), /steps-table/);
});

// Head's message 73: the floors are read once from the table's top-level `floors`, each as the table words it (R1:
// the build writes none of them).
const FLOORS = {
  FIRST_PERSON: { words: "'I', 'I'm' (case-sensitive); 'me', 'my', 'let's'" },
  PICTURE: { words: 'perhaps you, you seem' },
  RANKING: { words: "TECH·7 but 'first'; and 'another reading', 'fit better'" },
  PATTERN: { words: "'series', 'pattern'" },
  BEFORE_READINGS: { words: "every admitted tradition label; 'symbol', 'concept'" },
  UNREAD: { words: "every admitted tradition label; 'concept', 'tradition'" },
  TECH3: { words: "TECH·3 less five time words; " + "plus 'session' and 'sessions', " + "and their Swedish forms " + "(the dreamer reads 'night')" },
  REMEMBERING: { words: 'I remember, last time; ' + 'in N also: you told me, you said' },
} as const;
const floorsText = (over: Record<string, unknown> = {}): string => JSON.stringify({ steps: [], floors: { ...FLOORS, ...over } });

test('the floors are read as the table words them', () => {
  const f = parseFloors(floorsText());
  assert.deepEqual(f.firstPerson, { exact: ['I', "I'm"], anyCase: ['me', 'my', "let's"] });
  assert.deepEqual(f.picture, ['perhaps you', 'you seem']);
  assert.deepEqual(f.ranking, ['another reading', 'fit better']);
  assert.deepEqual(f.pattern, ['series', 'pattern']);
  assert.deepEqual(f.beforeReadings, ['symbol', 'concept']);
  assert.deepEqual(f.unread, ['concept', 'tradition']);
  assert.deepEqual(f.tech3Plus, ['session', 'sessions']);
  assert.deepEqual(f.remembering, ['i remember', 'last time']);
  assert.deepEqual(f.rememberingN, ['you told me', 'you said']);
});

test('a floor the table does not state plainly is refused', () => {
  assert.throws(() => parseFloors('{'), /steps-table/);
  assert.throws(() => parseFloors(JSON.stringify({ steps: [] })), /steps-table/);
  for (const name of Object.keys(FLOORS)) {
    const { [name as keyof typeof FLOORS]: _gone, ...rest } = FLOORS;
    assert.throws(() => parseFloors(JSON.stringify({ steps: [], floors: rest })), /steps-table/, name);
  }
  assert.throws(() => parseFloors(floorsText({ FIRST_PERSON: { words: "'I'" } })), /steps-table/);
  assert.throws(() => parseFloors(floorsText({ REMEMBERING: { words: 'I remember, last time' } })), /steps-table/);
  assert.throws(() => parseFloors(floorsText({ PATTERN: { words: 'series' } })), /steps-table/);
  // A list the words name but leave empty is no floor.
  assert.throws(() => parseFloors(floorsText({ UNREAD: { words: 'every admitted tradition label; ' } })), /steps-table/);
});

test('a floor with no words is refused', () => {
  for (const name of Object.keys(FLOORS)) {
    assert.throws(() => parseFloors(floorsText({ [name]: { words: '' } })), /steps-table/, name);
    assert.throws(() => parseFloors(floorsText({ [name]: { words: 5 } })), /steps-table/, name);
  }
});

test('the copied table: its floors whole', () => {
  const f = readFloors(new URL('../instructions/', import.meta.url));
  assert.deepEqual(f.firstPerson.exact, ['I', "I'm", "I've", "I'd", "I'll"]);
  assert.equal(f.firstPerson.anyCase.length, 14);
  assert.ok(f.firstPerson.anyCase.includes("let's") && f.firstPerson.anyCase.includes('ourselves') && f.firstPerson.anyCase.includes('mine'));
  assert.equal(f.picture.length, 12);
  assert.equal(f.ranking.length, 5);
  assert.equal(f.pattern.length, 5);
  assert.equal(f.beforeReadings.length, 7);
  assert.equal(f.unread.length, 4);
  assert.deepEqual(f.tech3Plus, ['session', 'sessions']);
  assert.equal(f.remembering.length, 7);
  assert.equal(f.rememberingN.length, 8);
  for (const list of [f.picture, f.ranking, f.pattern, f.beforeReadings, f.unread, f.remembering, f.rememberingN]) {
    assert.ok(list.every((p) => p.trim() === p && p !== '' && p === p.toLowerCase()));
  }
});

test('what is refused: a code, never a word of the table', () => {
  const bad: Record<string, string> = {
    'not JSON': '{',
    'no steps': '{}',
    'a model not known': table(step('A', { setup_A: setup('gpt') })),
    'an effort not known': table(step('A', { setup_B: setup('claude-haiku-5-5', 'none') })),
    'a budget in place of an effort': table(step('A', { setup_B: { model: 'claude-haiku-5-5', thinking_budget: 0 } })),
    'a cap of zero': table(step('A', { max_output_tokens: 0 })),
    'a cap not whole': table(step('A', { max_output_tokens: 1.5 })),
    'a role not known': table(step('A', { role: 'x' })),
    'a file in a folder': table(step('A', { system: 'a/A.md' })),
    'a note not in brackets': table(step('A', { system: 'A.md and more' })),
    'a note with no file': table(step('A', { system: '(A.md)' })),
    'a schema in another place': table(step('A', { output: { mode: 'json_schema', schema: 'other.json#/schemas/A' } })),
    'a schema mode not known': table(step('A', { output: { mode: 'text', schema: 'schemas.json#/schemas/A' } })),
    'a schema named another': table(step('A', { output: { mode: 'json_schema', schema: 'schemas.json#/schemas/' } })),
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
    ['N-check-kept-words.md', 'N-kept-words.md', 'U-kept-words.md', '_limits.md', '_preface-composing.md', '_preface-data.md', '_recompose.md'],
  );
  assert.ok(steps.some((s) => s.id === 'M' && !s.cohort0));
  assert.ok(steps.every((s) => s.checkStep === null || steps.some((c) => c.id === s.checkStep)));
});

// Head's message 44, item 65: one step for each letter, everywhere, so each
// call is given only its own files. Every Cohort 0 entry is run by exactly one
// step; M by none; scenery by none (the painting stays curated); the groups
// the routes call today (opening, readings, checks, recurrence, reflection)
// run none: the orchestration will call the letters.
test('each Cohort 0 entry runs in one step; M in none', () => {
  const steps = readTable(new URL('../instructions/', import.meta.url));
  assert.deepEqual(Object.keys(STEP_RUNS), [...STEPS]);
  const run = Object.values(STEP_RUNS).flat();
  assert.equal(new Set(run).size, run.length);
  assert.deepEqual([...run].sort(), steps.filter((s) => s.cohort0).map((s) => s.id).sort());
  assert.ok(!run.includes('M'));
  for (const runs of Object.values(STEP_RUNS)) assert.ok(runs.length <= 1);
  assert.deepEqual(STEP_RUNS.scenery, []);
  for (const group of ['opening', 'readings', 'checks', 'recurrence', 'reflection'] as const) {
    assert.deepEqual(STEP_RUNS[group], [], group);
  }
});

test('a letter step runs the entry of its own id', () => {
  const steps = readTable(new URL('../instructions/', import.meta.url));
  assert.deepEqual([...LETTER_STEPS].sort(), steps.filter((s) => s.cohort0 && s.id !== 'A' && s.id !== 'B').map((s) => s.id).sort());
  for (const id of LETTER_STEPS) assert.deepEqual(STEP_RUNS[id], [id]);
  for (const id of ['U-read', 'U-unread', 'K', 'W', 'Y', 'Z']) assert.ok(LETTER_STEPS.includes(id as never), id);
  assert.ok(LETTER_STEPS.includes('U-check'));
  assert.equal(steps.find((s) => s.id === 'U-check')?.role, 'check');
});

// Head's message 43, item 58: A and B are steps of their own, so each call
// is given only its own letter's files.
test("the mirror runs A alone, the correction B alone", () => {
  assert.deepEqual(STEP_RUNS.mirror, ['A']);
  assert.deepEqual(STEP_RUNS.correction, ['B']);
  const steps = readTable(new URL('../instructions/', import.meta.url));
  for (const id of [...STEP_RUNS.mirror, ...STEP_RUNS.correction]) {
    assert.equal(steps.find((s) => s.id === id)?.cohort0, true, id);
  }
});

test('every step takes instruction files but the curated scenery', () => {
  for (const step of STEPS) assert.equal(takesInstructions(step), step !== 'scenery', step);
});

test("an entry's files: its role's preface, then its own", () => {
  const here = new URL('../instructions/', import.meta.url);
  const steps = readTable(here);
  assert.deepEqual(PREFACES, { data: '_preface-data.md', compose: '_preface-composing.md', check: '_preface-data.md' });
  const v = steps.find((s) => s.id === 'V');
  assert.deepEqual(filesFor(v!), ['_preface-composing.md', 'V.md']);
  const y = steps.find((s) => s.id === 'Y');
  assert.deepEqual(filesFor(y!), ['_preface-data.md', 'Y.md']);
  for (const s of steps.filter((e) => e.cohort0)) for (const f of filesFor(s)) assert.ok(existsSync(new URL(f, here)), f);
});

test("build-time inserts are counted; none when the field is absent", () => {
  const [a] = parseTable(table(step('A', { inserts_at_build: ['[one]', '[two]'] })));
  assert.equal(a?.inserts, 2);
  assert.equal(parseTable(table(step('A')))[0]?.inserts, 0);
  for (const bad of ['x', [1], [''], {}]) {
    assert.throws(() => parseTable(table(step('A', { inserts_at_build: bad }))), { message: 'steps-table' });
  }
  const real = readTable(new URL('../instructions/', import.meta.url));
  assert.ok(real.find((s) => s.id === 'D')!.inserts > 0);
  assert.equal(real.find((s) => s.id === 'A')!.inserts, 0);
});

const files = (map: Record<string, string>) => (name: string): string => {
  const text = map[name];
  if (text === undefined) throw new Error('no-file');
  return text;
};

test("a system prompt: the preface put where its mark stands", () => {
  const [a] = parseTable(table(step('A', { role: 'data' })));
  assert.ok(a !== undefined);
  assert.equal(markOf('_preface-data.md'), '\u27e8_preface-data.md\u27e9');
  const read = files({ 'A.md': `${markOf('_preface-data.md')}\n\nTASK one.`, '_preface-data.md': 'PREFACE.' });
  assert.equal(systemOf(a, read), 'PREFACE.\n\nTASK one.');
});

test('no preface mark, two marks, or another mark left: refused', () => {
  const [a] = parseTable(table(step('A', { role: 'data' })));
  assert.ok(a !== undefined);
  const mark = markOf('_preface-data.md');
  const run = (text: string) => () => systemOf(a, files({ 'A.md': text, '_preface-data.md': 'P' }));
  assert.throws(run('TASK.'), /no-preface-mark/);
  assert.throws(run(`${mark} ${mark}`), /no-preface-mark/);
  assert.throws(run(`${markOf('_preface-composing.md')} TASK.`), /no-preface-mark/);
  assert.throws(run(`${mark} TASK ${markOf('W1 Must')}`), /inserts/);
});

// D182: the limits the composing preface marks, the inserts the build
// makes from the checked copies, and a check's preface before its file.
test('a system prompt: the limits inside the preface, then each insert', () => {
  const [d, c] = parseTable(table(step('D', { role: 'compose' }), step('D-check', { role: 'check' })));
  assert.ok(d !== undefined && c !== undefined);
  const read = files({
    'D.md': `${markOf('_preface-composing.md')}\n\nTASK ${markOf('W1 Must')} and ${markOf('TECH·3 English')}.`,
    '_preface-composing.md': `PRE ${markOf('_limits.md')} FACE`,
    '_limits.md': 'LIMITS',
    'D-check.md': 'CHECK.',
    '_preface-data.md': 'DATA',
  });
  assert.equal(systemOf(d, read, { 'W1 Must': 'must one', 'TECH·3 English': 'a, b' }), 'PRE LIMITS FACE\n\nTASK must one and a, b.');
  assert.throws(() => systemOf(d, read, { 'W1 Must': 'must one' }), /inserts/);
  assert.equal(systemOf(c, read), 'DATA\n\nCHECK.');
});

test('every Cohort 0 entry builds from the copies but Y', () => {
  const here = new URL('../instructions/', import.meta.url);
  const real = readTable(here);
  const read = (f: string) => readFileSync(new URL(f, here), 'utf8');
  const { marks } = readInserts(here);
  const refused: string[] = [];
  for (const entry of real.filter((e) => e.cohort0)) {
    try {
      const text = systemOf(entry, read, marks);
      assert.equal(/\u27e8/.test(text), false, entry.id);
      const preface = read(PREFACES[entry.role]).split('\u27e8')[0] ?? 'x';
      assert.ok(text.startsWith(preface), entry.id);
    } catch {
      refused.push(entry.id);
    }
  }
  // Y waits for the TECH·9 lists, which are the owner's to write (pending-lists.csv); until then it is refused and the cover is calm.
  assert.deepEqual(refused, ['Y']);
});

test("Draft 2's A and B compose; each letter runs live", () => {
  const here = new URL('../instructions/', import.meta.url);
  const real = readTable(here);
  const read = (f: string) => readFileSync(new URL(f, here), 'utf8');
  for (const step of ['mirror', 'correction'] as const) {
    const entry = liveEntry(step, real);
    assert.ok(entry !== undefined);
    const text = systemOf(entry, read);
    assert.ok(text.startsWith(read('_preface-data.md')));
    assert.ok(text.endsWith(read(entry.system).split('\u27e9')[1] ?? 'x'));
  }
  assert.equal(liveEntry('mirror', real)?.id, 'A');
  assert.equal(liveEntry('correction', real)?.id, 'B');
  for (const step of ['opening', 'readings', 'checks', 'scenery', 'recurrence', 'reflection'] as const) {
    assert.equal(liveEntry(step, real), undefined);
  }
  for (const id of ['C', 'D', 'E', 'N', 'U-check']) assert.equal(liveEntry(id as Step, real)?.id, id);
});

test("each setup's effort is one of the five", () => {
  for (const effort of ['low', 'medium', 'high', 'xhigh', 'max']) {
    assert.equal(parseTable(table(step('A', { setup_A: setup('claude-opus-5-5', effort) })))[0]?.setups.A.effort, effort);
  }
  for (const bad of [{ model: 'claude-opus-5-5', thinking_budget: 0 }, { model: 'claude-opus-5-5' }, setup('claude-opus-5-5', 'none')]) {
    assert.throws(() => parseTable(table(step('A', { setup_B: bad }))), /steps-table/);
  }
});

test("the copied table: setup B is head's message 48's", () => {
  const real = readTable(new URL('../instructions/', import.meta.url));
  const model = (id: string): string | undefined => real.find((e) => e.id === id)?.setups.B.model;
  for (const id of ['A', 'B']) assert.equal(model(id), 'claude-sonnet-5-5', id);
  for (const id of ['C', 'W', 'Y']) assert.equal(model(id), 'claude-haiku-5-5', id);
  // The checks that judge the readings, the close, the rounds and the reflective questions are Opus in the filed table (D197a, messages 63 and 66); the rest Haiku.
  const opus = ['N-check', 'U-check', 'E-check', 'V-check'];
  for (const e of real.filter((e) => e.role === 'check')) {
    assert.equal(e.setups.B.model, opus.includes(e.id) ? 'claude-opus-5-5' : 'claude-haiku-5-5', e.id);
  }
  for (const e of real.filter((e) => e.role !== 'check' && !['A', 'B', 'C', 'W', 'Y'].includes(e.id))) {
    assert.equal(e.setups.B.model, 'claude-sonnet-5-5', e.id);
  }
  assert.equal(real.length, 25);
  assert.deepEqual(real.filter((e) => !e.cohort0).map((e) => e.id), ['M']);
});

test('live: one Cohort 0 entry', () => {
  const steps = parseTable(
    table(step('A', { role: 'data' }), step('B', { role: 'data', cohort_0: false }), step('C', { role: 'data', inserts_at_build: ['x'] })),
  );
  assert.equal(liveEntry('mirror', steps)?.id, 'A');
  assert.equal(liveEntry('correction', steps), undefined);
  assert.equal(liveEntry('C', steps)?.id, 'C');
  assert.equal(liveEntry('D', steps), undefined);
  assert.equal(liveEntry('readings', steps), undefined);
});

test("Draft 2's setups: A all Opus, B its own", () => {
  const real = readTable(new URL('../instructions/', import.meta.url));
  const { A, B } = setupsFrom(real);
  // Head's message 48: setup B runs A and B on Sonnet 5.5 at low effort.
  assert.deepEqual(A.mirror, { model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 300 });
  assert.deepEqual(B.mirror, { model: 'claude-sonnet-5-5', effort: 'low', maxOutputTokens: 300 });
  assert.deepEqual(A.correction, { model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 500 });
  assert.deepEqual(B.correction, { model: 'claude-sonnet-5-5', effort: 'low', maxOutputTokens: 500 });
  for (const s of STEPS) {
    const entry = liveEntry(s, real);
    if (entry === undefined) {
      assert.deepEqual(A[s], { model: STAND_INS[s] });
      assert.deepEqual(B[s], { model: STAND_INS[s] });
    } else {
      assert.equal(A[s].model, 'claude-opus-5-5');
      assert.equal(B[s].model, entry.setups.B.model);
      assert.equal(B[s].effort, entry.setups.B.effort);
    }
  }
  assert.ok(Object.isFrozen(A) && Object.isFrozen(A.mirror));
});
