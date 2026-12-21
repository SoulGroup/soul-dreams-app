// Every model call goes through one interface (head's message 34): the
// step names its model in one setting, so swapping a step's model is one
// line in SETUP; each model has one caller, the stand-in's included. Every
// call's tokens (input, output, read from and written to the cache) and its
// cost are counted and logged as numbers only, never a word (R3). A prompt is
// fixed text first (the instructions) and the dreamer's words last, so only
// fixed text could ever be cached; prompt caching stays off until AWS's own
// pages say it fits retention mode none (C3-T 2d). Two setups, A and B,
// each naming every step's model (head's message 35: Draft 2's settings
// table, filled at the intake); one names the setup in force. The models
// stay switched off (D164 item 3, one setting) until AWS grants access and
// their caller exists: while off, every step calls its stand-in.
import type { Effort } from './effort.ts';
import { safeLog } from './safe-log.ts';

/**
 * One step for each of Draft 2's other letters, its id the table's own (head's
 * message 44, item 65): the opening's, the readings', the recurrence's, the
 * reflection's and every check's, so a call is given only its own files. A
 * and B are the mirror's and the correction's. They come after the others, so
 * no logged place moves; the names above them stay the places the routes call
 * until the orchestration calls the letters. At the pruned set (head's messages 73 and 74) F, G, I, L, O, P, Q and
 * their checks left the list with their code: the places after them moved once, and a log from before that cannot be
 * read against the places now (the places are the table's own order).
 */
export const LETTER_STEPS = [
  'C', 'D', 'E', 'J',
  'K', 'N',
  'W',
  'U-read', 'U-unread',
  'C-check', 'D-check', 'E-check', 'N-check', 'U-check',
  // Added last, so no logged place moves (head's message 54).
  'K-check',
  // The unread night's reflection check (head's message 63).
  'U-unread-check',
  // The three reflective questions and their check (head's message 66), last so no logged place moves.
  'V', 'V-check',
  // The kept-longer choice and the scenery, each with its check (head's message 72); X and X-check retired (message 34).
  'Y', 'Y-check', 'Z', 'Z-check',
] as const;

/**
 * The steps that call a model: the mirror, the opening, the readings, the
 * checks, the scenery, recurrence, the reflection (D171, Q1: last, so no
 * logged place moves), the correction (step B, head's message 43: after
 * them, so no logged place moves).
 */
export const STEPS = [
  'mirror',
  'opening',
  'readings',
  'checks',
  'scenery',
  'recurrence',
  'reflection',
  'correction',
  ...LETTER_STEPS,
] as const;
export type Step = (typeof STEPS)[number];

/** The Claude models of Draft 2's settings table, through Bedrock (D170 item 4). */
export const CLAUDE_NAMES = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'] as const;
export type ClaudeName = (typeof CLAUDE_NAMES)[number];

/** The models: the stand-ins first (their places are logged), then Claude's. */
export const MODELS = [
  'stand-in',
  'stand-in-scenery',
  'stand-in-mirror',
  'stand-in-opening',
  'stand-in-reflection',
  'stand-in-correction',
  ...CLAUDE_NAMES,
] as const;
export type ModelName = (typeof MODELS)[number];

/** A step's model, its effort (the settings table's) and its output cap. */
export interface ModelChoice {
  readonly model: ModelName;
  readonly effort?: Effort;
  readonly maxOutputTokens?: number;
}

export type Setup = Readonly<Record<Step, ModelChoice>>;

/** Each step's stand-in: what every step calls while the models are off. */
export const STAND_INS: Readonly<Record<Step, ModelName>> = Object.freeze({
  mirror: 'stand-in-mirror',
  opening: 'stand-in-opening',
  readings: 'stand-in',
  checks: 'stand-in',
  scenery: 'stand-in-scenery',
  recurrence: 'stand-in',
  reflection: 'stand-in-reflection',
  correction: 'stand-in-correction',
  ...(Object.fromEntries(LETTER_STEPS.map((l) => [l, 'stand-in'])) as Record<(typeof LETTER_STEPS)[number], ModelName>),
});

const standIns = (): Setup =>
  Object.freeze(Object.fromEntries(STEPS.map((step) => [step, Object.freeze({ model: STAND_INS[step] })])) as Setup);

/** The two setups of Draft 2's settings table (head's message 35); the stand-ins until the intake fills them. */
export const SETUPS: Readonly<Record<'A' | 'B', Setup>> = Object.freeze({ A: standIns(), B: standIns() });

/** The setup in force: B (head's message 48; the plan's question 8); A by the scripts only. */
export const ACTIVE: 'A' | 'B' = 'B';

/** The one setting: the model for each step. */
export const SETUP: Setup = SETUPS[ACTIVE];

/** Off until AWS grants access and the models' caller exists (D164 item 3). */
export const MODELS_LIVE = false;

/** What the Cohort 0 server's model steps call (D179, D180): their stand-ins, or Claude through Anthropic's API. */
export type Cohort0Models = 'stand-in' | 'anthropic';

/**
 * The one setting that turns the real model on in the Cohort 0 server
 * (D179, D180), for SoulDreams Dev and the founder's app: the owner's word
 * only, after Anthropic's key is in Parameter Store (the plan's Task 11).
 * The testers' server never reads it. On by the owner's word of 2026-11-30
 * (the plan's Task 12); back to 'stand-in' in one line.
 */
export const COHORT0_MODELS: Cohort0Models = 'anthropic';

/** Off until AWS's pages confirm caching fits retention mode none. */
export const PROMPT_CACHING = false;

/** Fixed text first, in order (the cacheable part); the dreamer's words last. */
export interface Prompt {
  readonly fixed: readonly string[];
  readonly words: string;
  /** The step's JSON schema (schemas.json, head's message 54), sent as the structured output where the caller supports it. */
  readonly schema?: Readonly<Record<string, unknown>>;
}

export interface Usage {
  readonly input: number;
  readonly output: number;
  readonly cacheRead: number;
  readonly cacheWrite: number;
}

/** A model's answer: its text and what it counted. */
export interface Answer {
  readonly text: string;
  readonly usage: Usage;
}

/**
 * A model call that failed, by its code only, never a word (R3): an HTTP
 * status as itself, or one of its adapter's own negative codes.
 */
export class ModelFailure extends Error {
  readonly code: number;
  /** What a billed failure counted, where its reply carried the counts (a refusal, a cut): numbers only. */
  readonly usage: Usage | undefined;
  /** That usage as a counted call, put here by [callModel], so a failed try is still counted. */
  call: Call | undefined;
  /** Why a refused request was refused, as the adapter reads it from the reply: one number, never a word. */
  readonly why: number | undefined;

  constructor(code: number, usage?: Usage, why?: number) {
    super('model');
    this.code = code;
    this.usage = usage;
    this.why = why;
  }
}

/** One model's way of answering a prompt. */
export type Caller = (choice: ModelChoice, prompt: Prompt, cache: boolean) => Promise<Answer>;

/** Millionths of a US dollar per token. */
export type Price = Usage;

// A Claude model's price is read from AWS's own page at activation, never
// assumed: unset (not a number) until then, so a live call costed with it
// fails (callModel).
const UNSET: Price = Object.freeze({ input: NaN, output: NaN, cacheRead: NaN, cacheWrite: NaN });

export const PRICES: Readonly<Record<ModelName, Price>> = Object.freeze({
  'claude-opus-5-5': UNSET,
  'claude-sonnet-5-5': UNSET,
  'claude-haiku-5-5': UNSET,
  'stand-in': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
  'stand-in-scenery': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
  'stand-in-mirror': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
  'stand-in-opening': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
  'stand-in-reflection': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
  'stand-in-correction': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
});

/** One call's counts and cost (millionths of a dollar), as the phone keeps them. */
export interface Call extends Usage {
  readonly step: Step;
  readonly model: ModelName;
  readonly cost: number;
}

/** A price is four finite numbers, none below zero; anything else is no price. */
export function validPrice(price: unknown): price is Price {
  if (typeof price !== 'object' || price === null) return false;
  const p = price as Record<string, unknown>;
  return ['input', 'output', 'cacheRead', 'cacheWrite'].every(
    (k) => typeof p[k] === 'number' && Number.isFinite(p[k]) && (p[k] as number) >= 0,
  );
}

export function costOf(price: Price, usage: Usage): number {
  return (
    usage.input * price.input +
    usage.output * price.output +
    usage.cacheRead * price.cacheRead +
    usage.cacheWrite * price.cacheWrite
  );
}

export interface CallDeps {
  readonly setup: Setup;
  /** Each model's caller; a model with none fails its call. */
  readonly callers: Readonly<Partial<Record<ModelName, Caller>>>;
  readonly caching: boolean;
  /** Whether the setup's models are called; else each step's stand-in. */
  readonly live: boolean;
  /** Prices in place of PRICES (the tests'; AWS's, once read). */
  readonly prices?: Readonly<Partial<Record<ModelName, Price>>>;
  /**
   * Whether a step is run by instruction files. A live call of such a step
   * that was given none fails before any request: never a model with no
   * instructions.
   */
  readonly instructed?: (step: Step) => boolean;
}

/** Asks [step]'s model; logs the call's counts and cost, numbers only. */
export async function callModel(step: Step, prompt: Prompt, deps: CallDeps): Promise<{ text: string; call: Call }> {
  if (deps.live && deps.instructed?.(step) === true && prompt.fixed.length === 0) throw new Error('no-instructions');
  const choice: ModelChoice = deps.live ? deps.setup[step] : { model: STAND_INS[step] };
  const caller = deps.callers[choice.model];
  if (caller === undefined) throw new Error('no-caller');
  // A model with no price read yet cannot be costed: the call fails before
  // any request is sent.
  const price = deps.prices?.[choice.model] ?? PRICES[choice.model];
  if (!validPrice(price)) throw new Error('no-price');
  let answer: Answer;
  try {
    answer = await caller(choice, prompt, deps.caching);
  } catch (failure) {
    // Its code alone, with the step's and the model's places (R3).
    if (failure instanceof ModelFailure) {
      safeLog('modelFailed', [STEPS.indexOf(step), MODELS.indexOf(choice.model), failure.code, ...(failure.why === undefined ? [] : [failure.why])]);
      // A refused or cut reply is billed: its tokens are counted and logged like any call's.
      if (failure.usage !== undefined) failure.call = counted(step, choice.model, failure.usage, price);
    }
    throw failure;
  }
  return { text: answer.text, call: counted(step, choice.model, answer.usage, price) };
}

/** A call's counts and cost, logged as numbers only. */
function counted(step: Step, model: ModelChoice['model'], usage: Usage, price: Price): Call {
  const { input, output, cacheRead, cacheWrite } = usage;
  // A whole number of millionths: the phone keeps a call's cost as an
  // integer and refuses a usage that is not whole, which failed the first
  // real mirror (US prices give fractions: 736 in and 166 out cost 6890.4).
  const cost = Math.round(costOf(price, usage));
  safeLog('modelUsage', [STEPS.indexOf(step), MODELS.indexOf(model), input, output, cacheRead, cacheWrite, cost]);
  return { step, model, input, output, cacheRead, cacheWrite, cost };
}

/**
 * The stand-in (head's message 33): fixed placeholder readings, marked as
 * such, the same whatever it is asked; it reads nothing of the prompt, writes
 * nothing that imitates the practice (C4-T item 4) and counts no tokens.
 */
export const STAND_IN_READINGS = Object.freeze(
  [1, 2, 3].map((n) => Object.freeze({ lens: n - 1, text: `[STAND-IN · ${n}]` })),
);
/**
 * The band's stand-in (D171; the close, Q2): the press and the series
 * question as fixed marked slots, so the by-eye check sees each; never a
 * line of the practice.
 */
export const STAND_IN_BAND = Object.freeze({
  press: '[STAND-IN · press]',
  series: Object.freeze({ lens: 0, text: '[STAND-IN · series question]' }),
});
export const STAND_IN_TEXT = JSON.stringify({ readings: STAND_IN_READINGS, band: STAND_IN_BAND });

export const standInCaller: Caller = async () => ({
  text: STAND_IN_TEXT,
  usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
});

/**
 * The scenery step's stand-in (D143; D162): one fixed placeholder scene,
 * the curated set's first (`trial/scenes.ts`, read by the owner), the same
 * whatever it is asked; it reads nothing of the prompt and counts no tokens.
 */
// not-dreamer-facing: a scenery prompt for the image model, never shown.
export const STAND_IN_SCENERY = 'a wheat field at dawn under a pale gold sky';

export const standInSceneryCaller: Caller = async () => ({
  text: STAND_IN_SCENERY,
  usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
});
