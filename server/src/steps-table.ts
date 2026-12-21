// Draft 2's settings table (head's messages 35 and 36): steps.json, which the
// owner's intake copies beside the instruction files. One entry per step of
// the practice: its instruction file, its check step, the model and the
// reasoning budget it has in each of the two setups, and its output cap. The
// table is loaded strictly: anything it does not say plainly is an error,
// whose message is a code and never a word of the table (R3). Nothing here
// calls a model (MODELS_LIVE is false) or hands a file to one: which of the
// interface's steps each entry belongs to waits for the orchestration (the
// plan's question 30).
import { readFileSync } from 'node:fs';
import { EFFORTS, type Effort } from './effort.ts';
import { LETTER_STEPS, type ModelChoice, type Setup, STAND_INS, STEPS, type Step } from './models.ts';

/** The table's file name in the instructions folder. */
export const TABLE = 'steps.json';

/** The models the table may name; each gets its caller in part three. */
export const CLAUDE_MODELS = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'] as const;
export type ClaudeModel = (typeof CLAUDE_MODELS)[number];

const ROLES = ['data', 'compose', 'check'] as const;
export type Role = (typeof ROLES)[number];

export interface StepSetting {
  readonly model: ClaudeModel;
  readonly effort: Effort;
}

export interface TableStep {
  readonly id: string;
  readonly role: Role;
  readonly system: string;
  readonly checkStep: string | null;
  readonly setups: Readonly<{ A: StepSetting; B: StepSetting }>;
  readonly maxOutputTokens: number;
  readonly cohort0: boolean;
  /** The name of the step's structured-output schema in schemas.json (head's message 54), or null where it has none. */
  readonly schema: string | null;
  /** The entry's exact check as Model Work words it (steps.json, "exact_check"), kept whole for the floors read from it; null where none. */
  readonly exactCheck: string | null;
  /** What the entry's exact check adds with Life Context on (steps.json, "exact_check_with_life_context"); null where none. */
  readonly lifeContextCheck: string | null;
  /** How many build-time inserts the step's system prompt takes (the founder's lists, the register's Must/Never): none are built yet. */
  readonly inserts: number;
}

const ID = /^[A-Z](-[a-z]+)*$/;
/** A step's file: its name, and where the head's table adds a note after it, the note in brackets (N's). */
const FILE = /^([A-Za-z0-9_-]+\.md)(?: \(.*\))?$/;
const SCHEMA = /^schemas\.json#\/schemas\/([A-Za-z0-9-]+)$/;

function bad(): never {
  throw new Error('steps-table');
}

const record = (v: unknown): Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : bad();

const whole = (v: unknown, least: number): number => (Number.isInteger(v) && (v as number) >= least ? (v as number) : bad());

function settingOf(v: unknown): StepSetting {
  const s = record(v);
  const model = (CLAUDE_MODELS as readonly unknown[]).includes(s['model']) ? (s['model'] as ClaudeModel) : bad();
  const effort = (EFFORTS as readonly unknown[]).includes(s['effort']) ? (s['effort'] as Effort) : bad();
  return { model, effort };
}

/** The steps of [text], checked whole. */
export function parseTable(text: string): readonly TableStep[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return bad();
  }
  const list = record(parsed)['steps'];
  if (!Array.isArray(list)) return bad();
  const steps = list.map((v): TableStep => {
    const s = record(v);
    const id = typeof s['id'] === 'string' && ID.test(s['id']) ? s['id'] : bad();
    const role = (ROLES as readonly unknown[]).includes(s['role']) ? (s['role'] as Role) : bad();
    const system = typeof s['system'] === 'string' ? (FILE.exec(s['system'])?.[1] ?? bad()) : bad();
    const check = s['check_step'];
    const checkStep = check === null ? null : typeof check === 'string' ? check : bad();
    if (typeof s['cohort_0'] !== 'boolean') return bad();
    const inserts = s['inserts_at_build'] ?? [];
    if (!Array.isArray(inserts) || inserts.some((i) => typeof i !== 'string' || i === '')) return bad();
    const output = s['output'];
    let schema: string | null = null;
    if (output !== undefined) {
      const o = record(output);
      if (o['mode'] !== 'json_schema' || typeof o['schema'] !== 'string') return bad();
      schema = SCHEMA.exec(o['schema'])?.[1] ?? bad();
    }
    const exact = s['exact_check'];
    if (exact !== undefined && typeof exact !== 'string') return bad();
    const withLife = s['exact_check_with_life_context'];
    if (withLife !== undefined && typeof withLife !== 'string') return bad();
    return {
      id,
      role,
      system,
      checkStep,
      setups: { A: settingOf(s['setup_A']), B: settingOf(s['setup_B']) },
      maxOutputTokens: whole(s['max_output_tokens'], 1),
      cohort0: s['cohort_0'],
      schema,
      exactCheck: exact ?? null,
      lifeContextCheck: withLife ?? null,
      inserts: inserts.length,
    };
  });
  const roles = new Map(steps.map((s) => [s.id, s.role]));
  if (roles.size !== steps.length) return bad();
  for (const s of steps) {
    if (s.checkStep !== null && (s.role === 'check' || roles.get(s.checkStep) !== 'check')) return bad();
  }
  return Object.freeze(steps);
}

/** The words a composed text may not hold outside quotation marks as whole words (head's message 63). */
export interface FirstPerson {
  /** Matched as written ('I', "I'm"). */
  readonly exact: readonly string[];
  /** Matched in any case ('me', "let's"). */
  readonly anyCase: readonly string[];
}

const FIRST_PERSON = /the first-person floor: none of (.+?) \(case-sensitive\), nor of (.+?) \(any case\)/;

/** A list of words each between single quotation marks, the marks and the commas between them taken off; null if not so. */
const quoted = (list: string): string[] | null =>
  list.length > 2 && list.startsWith("'") && list.endsWith("'") ? list.slice(1, -1).split("', '") : null;

/** The first-person floor [entry]'s exact check holds; none where it holds none. */
export function firstPersonFloor(entry: TableStep): FirstPerson {
  const m = entry.exactCheck === null ? null : FIRST_PERSON.exec(entry.exactCheck);
  if (m === null) return { exact: [], anyCase: [] };
  const exact = quoted(m[1] as string);
  const anyCase = quoted(m[2] as string);
  if (exact === null || anyCase === null) return bad();
  return { exact, anyCase };
}

const SINGLE_QUOTED = /'([^']+)'/g;
const DISCLAIMER_FLOOR = /DISCLAIMER FLOOR[^:]*: outside quotations, none of ((?:'[^']+', )*'[^']+') \(any case\)/;
/** N's own kept-words sentence: the phrases it never holds outside a quotation, with Life Context on. */
const N_KEPT_NEVER = /outside quotations, none of: ([^;]+);/;
/** U-read's: the phrases never held outside a quotation, and those never within ten words before a kept quotation. */
const U_KEPT = /WITH LIFE CONTEXT ON:.*?outside quotations, none of: ([^;]+); none of ([^;]+?) within the ten words before a kept quotation/s;

const phrases = (list: string): string[] => list.split(', ').map((p) => p.trim().toLowerCase()).filter((p) => p !== '');

/** The phrases N's exact check forbids as a closing disclaimer, lower case; none where the entry holds none. */
export function disclaimerFloor(entry: TableStep): readonly string[] {
  const m = entry.exactCheck === null ? null : DISCLAIMER_FLOOR.exec(entry.exactCheck);
  return m === null ? [] : [...(m[1] as string).matchAll(SINGLE_QUOTED)].map((x) => (x[1] as string).toLowerCase());
}

/**
 * What the kept-words checks hold for [entry] (steps.json; head's message 72): the phrases never outside a quotation
 * (`never`), and those never within ten words before a kept quotation (`before`). N's table words one list in its
 * Life Context addition; U-read's two in its exact check. None for any other entry.
 */
export function keptFloors(entry: TableStep): { readonly never: readonly string[]; readonly before: readonly string[] } {
  if (entry.lifeContextCheck !== null) {
    const m = N_KEPT_NEVER.exec(entry.lifeContextCheck);
    return { never: m === null ? [] : phrases(m[1] as string), before: [] };
  }
  const m = entry.exactCheck === null ? null : U_KEPT.exec(entry.exactCheck);
  return m === null ? { never: [], before: [] } : { never: phrases(m[1] as string), before: phrases(m[2] as string) };
}

const PHRASES = /never ((?:"[^"]+", )+"[^"]+")/;

/**
 * The phrases a composing file lists as speculation about the dreamer ("never "perhaps you", "it may be that you", ..."),
 * lower case: the filed table does not list them, so they are read from the sentence of N's or P's own file.
 */
export const phraseFloor = (fileText: string): readonly string[] =>
  (PHRASES.exec(fileText)?.[1] ?? '')
    .split('", "')
    .map((p) => p.replace(/"/g, '').trim().toLowerCase())
    .filter((p) => p !== '');

/**
 * What may never cross the wire (steps.json, top-level `payload_never`; head's message 66): the table's own list of the
 * things no request or prompt holds, loaded strictly: a list of non-blank strings, none twice, at least one. The build
 * enforces it where the requests are read and the prompts made (test/payload-never.test.ts); this only reads the list.
 */
export function parsePayloadNever(text: string): readonly string[] {
  let parsed: unknown = null;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = null;
  }
  const list = record(parsed)['payload_never'];
  if (!Array.isArray(list) || list.length === 0 || list.some((x) => typeof x !== 'string' || x.trim() === '')) return bad();
  if (new Set(list).size !== list.length) return bad();
  return Object.freeze([...(list as string[])]);
}

/** The payload-never list in [dir], the instructions folder; a missing file or list is an error. */
export function readPayloadNever(dir: URL): readonly string[] {
  return parsePayloadNever(readFileSync(new URL(TABLE, dir), 'utf8'));
}

/** The table in [dir], the instructions folder; a missing file is an error. */
export function readTable(dir: URL): readonly TableStep[] {
  return parseTable(readFileSync(new URL(TABLE, dir), 'utf8'));
}

/**
 * The table entries each of the interface's steps runs (Q30; D170 item 4;
 * head's messages 43 and 44): one step for each letter, so a call is given
 * only its own letter's files. A is the mirror's and B the correction's; every
 * other entry run in Cohort 0 is a step of its own id. M is run by none (not
 * run in Cohort 0); scenery runs none (the painting stays curated); the groups
 * the routes call today (opening, readings, checks, recurrence, reflection)
 * run none, as the orchestration will call the letters (part four).
 */
export const STEP_RUNS = Object.freeze({
  mirror: ['A'],
  opening: [],
  readings: [],
  checks: [],
  scenery: [],
  recurrence: [],
  reflection: [],
  correction: ['B'],
  ...(Object.fromEntries(LETTER_STEPS.map((l) => [l, [l]])) as unknown as { [L in (typeof LETTER_STEPS)[number]]: readonly [L] }),
} satisfies Record<Step, readonly string[]>);

/** Whether [step] is given instruction files: every step but the curated scenery. */
export const takesInstructions = (step: Step): boolean => step !== 'scenery';

/**
 * The preface each role's calls begin with: a composing preface for every
 * call whose words a dreamer reads (C156-I section 4), the data preface for
 * the others; a check's is the data preface (to be confirmed, question 34).
 */
export const PREFACES: Readonly<Record<Role, string>> = Object.freeze({
  data: '_preface-data.md',
  compose: '_preface-composing.md',
  check: '_preface-data.md',
});

/** [step]'s instruction files, in the order its system prompt is made of them. */
export function filesFor(step: TableStep): readonly string[] {
  return [PREFACES[step.role], step.system];
}

/** The mark in an instruction file where its preface goes: the preface's file name in angle brackets. */
export const markOf = (file: string): string => `\u27e8${file}\u27e9`;

/** Any mark of a build-time insert, the preface's included. */
const MARK = /\u27e8([^\u27e9]*)\u27e9/g;

const LEFT = /\u27e8[^\u27e9]*\u27e9/;

/** A mark naming a file of the instructions folder (`_limits.md`, which the composing preface carries). */
const FILE_MARK = /\u27e8(_[a-z-]+\.md)\u27e9/g;

/**
 * [step]'s system prompt as one text (D179; the plan's questions 2 and 4):
 * its instruction file with its role's preface put where the file marks it,
 * exactly once, then each file the preface itself marks (the limits), then
 * each build-time mark filled from [marks], the inserts the build makes word
 * for word from the checked copies (D182). A check's file carries no preface
 * mark: its preface comes first, then the file (question 4, the lean). A
 * file of another role with no mark, or any mark left unfilled, is refused:
 * never a model given half its instructions. Nothing is written here; only
 * the copied files and the copies' words are joined.
 */
export function systemOf(
  step: TableStep,
  read: (file: string) => string,
  marks: Readonly<Record<string, string>> = {},
): string {
  const preface = PREFACES[step.role];
  const own = read(step.system);
  const parts = own.split(markOf(preface));
  let text: string;
  if (parts.length === 2) text = parts.join(read(preface));
  else if (parts.length === 1 && step.role === 'check') text = `${read(preface)}\n\n${own}`;
  else throw new Error('no-preface-mark');
  text = text.replace(FILE_MARK, (_mark, file: string) => read(file));
  text = text.replace(MARK, (mark, name: string) => marks[name] ?? mark);
  if (LEFT.test(text)) throw new Error('inserts');
  return text;
}

/** The one table entry [step] runs live, or undefined: one entry, run in Cohort 0. */
export function liveEntry(step: Step, table: readonly TableStep[]): TableStep | undefined {
  const runs: readonly string[] = STEP_RUNS[step];
  if (runs.length !== 1) return undefined;
  const entry = table.find((t) => t.id === runs[0]);
  return entry !== undefined && entry.cohort0 ? entry : undefined;
}

/**
 * The two setups of [table] (head's message 35; D179): each step that runs
 * one entry live takes that entry's model, effort and output cap in the
 * setup; every other step keeps its stand-in.
 */
export function setupsFrom(table: readonly TableStep[]): Readonly<Record<'A' | 'B', Setup>> {
  const setup = (which: 'A' | 'B'): Setup =>
    Object.freeze(
      Object.fromEntries(
        STEPS.map((step): [Step, ModelChoice] => {
          const entry = liveEntry(step, table);
          if (entry === undefined) return [step, Object.freeze({ model: STAND_INS[step] })];
          const s = entry.setups[which];
          return [step, Object.freeze({ model: s.model, effort: s.effort, maxOutputTokens: entry.maxOutputTokens })];
        }),
      ) as Record<Step, ModelChoice>,
    );
  return Object.freeze({ A: setup('A'), B: setup('B') });
}
