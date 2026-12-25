// Every model call goes through one interface (head's message 34): the step
// names its model, effort and output cap in one table, so swapping a step's
// model is one line. Every call's tokens and its cost are counted and logged
// as numbers only, never a word (R3). Nothing is cached (D213, question 142).
import type { Effort } from './effort.ts';
import { safeLog } from './safe-log.ts';

/** The steps that call a model. Their places are logged. */
export const STEPS = ['mirror', 'correction', 'night'] as const;
export type Step = (typeof STEPS)[number];

/** The Claude models with a price read (anthropic.ts). */
export const CLAUDE_NAMES = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'] as const;
export type ClaudeName = (typeof CLAUDE_NAMES)[number];
export type ModelName = ClaudeName;

/** A step's model, its effort and its output cap. */
export interface ModelChoice {
  readonly model: ModelName;
  readonly effort?: Effort;
  readonly maxOutputTokens?: number;
}

/** Each step's model (D213, question 133: one model, Opus). */
export const CHOICES: Readonly<Record<Step, ModelChoice>> = Object.freeze({
  mirror: Object.freeze({ model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 8000 }),
  correction: Object.freeze({ model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 1000 }),
  night: Object.freeze({ model: 'claude-opus-5-5', effort: 'medium', maxOutputTokens: 8000 }),
});

/** What the Cohort 0 server's model steps call (D179, D180): their stand-ins, or Claude through Anthropic's API. */
export type Cohort0Models = 'stand-in' | 'anthropic';

/**
 * The one setting that turns the real model on in the Cohort 0 server
 * (D179, D180), for SoulDreams Dev and the founder's app: the owner's word
 * only. The testers' server never reads it. On by the owner's word of
 * 2026-11-30; back to 'stand-in' in one line.
 */
export const COHORT0_MODELS: Cohort0Models = 'anthropic';

/** Fixed text first, in order; the night last. */
export interface Prompt {
  readonly fixed: readonly string[];
  readonly words: string;
  /** The answer's JSON schema, sent as the structured output. */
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
export type Caller = (choice: ModelChoice, prompt: Prompt) => Promise<Answer>;

/** Millionths of a US dollar per token. */
export type Price = Usage;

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

/** Asks [step]'s model; logs the call's counts and cost, numbers only. */
export async function callModel(step: Step, prompt: Prompt, caller: Caller, price: Price): Promise<{ text: string; call: Call }> {
  const choice = CHOICES[step];
  // A model with no price cannot be costed: the call fails before any request is sent.
  if (!validPrice(price)) throw new Error('no-price');
  let answer: Answer;
  try {
    answer = await caller(choice, prompt);
  } catch (failure) {
    // Its code alone, with the step's and the model's places (R3).
    if (failure instanceof ModelFailure) {
      safeLog('modelFailed', [STEPS.indexOf(step), CLAUDE_NAMES.indexOf(choice.model), failure.code, ...(failure.why === undefined ? [] : [failure.why])]);
      // A refused or cut reply is billed: its tokens are counted and logged like any call's.
      if (failure.usage !== undefined) failure.call = counted(step, choice.model, failure.usage, price);
    }
    throw failure;
  }
  return { text: answer.text, call: counted(step, choice.model, answer.usage, price) };
}

/** A call's counts and cost, logged as numbers only. */
function counted(step: Step, model: ModelName, usage: Usage, price: Price): Call {
  const { input, output, cacheRead, cacheWrite } = usage;
  // A whole number of millionths: the phone keeps a call's cost as an
  // integer and refuses a usage that is not whole.
  const cost = Math.round(costOf(price, usage));
  safeLog('modelUsage', [STEPS.indexOf(step), CLAUDE_NAMES.indexOf(model), input, output, cacheRead, cacheWrite, cost]);
  return { step, model, input, output, cacheRead, cacheWrite, cost };
}
