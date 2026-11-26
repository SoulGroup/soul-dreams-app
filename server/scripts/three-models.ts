// The three-model test plan (head's message 36 item 5; D170 item 4), for
// the day AWS opens: every step whose dynamic tail is only the night (its
// dreams or its language) is asked of Opus 5.5, Sonnet 5.5 and Haiku 5.5 on
// each invented night, each with its own instruction files, the role's
// preface first and the night's words last. What a model says is saved in
// a file of the owner's choosing (for the founder's comparison), never
// logged; the log gets numbers only (R3). The other steps need the
// orchestration for their tails (part four). Run through run.ts with --live.
import { type Caller, CLAUDE_NAMES, type ClaudeName, costOf, type Price } from '../src/models.ts';
import { safeLog } from '../src/safe-log.ts';
import { filesFor, type TableStep } from '../src/steps-table.ts';

/** The entries whose tail is only the night, and which part of it. */
export const NIGHT_ONLY: Readonly<Record<string, 'dreams' | 'language'>> = Object.freeze({
  A: 'dreams',
  D: 'language',
  J: 'language',
});

export interface Night {
  readonly lang: string;
  readonly dreams: readonly string[];
}

export interface ThreeModelsDeps {
  readonly caller: Caller;
  readonly prices: Readonly<Partial<Record<ClaudeName, Price>>>;
  readonly table: readonly TableStep[];
  /** An instruction file's text, by its name in server/instructions/. */
  readonly instructions: (file: string) => string;
  /** Invented nights only (R2): fixtures/invented-nights.json. */
  readonly nights: readonly Night[];
  /** Where what a model said goes: a file, never the log. */
  readonly save: (name: string, value: unknown) => void;
}

export interface Run {
  readonly step: string;
  readonly model: ClaudeName;
  readonly night: number;
  readonly input: number;
  readonly output: number;
  readonly cost: number;
}

export async function threeModels(deps: ThreeModelsDeps): Promise<Run[]> {
  const runs: Run[] = [];
  for (const [index, step] of deps.table.entries()) {
    const part = NIGHT_ONLY[step.id];
    if (part === undefined || !step.cohort0) continue;
    for (const [modelIndex, model] of CLAUDE_NAMES.entries()) {
      for (const [night, n] of deps.nights.entries()) {
        const words = part === 'dreams' ? n.dreams.join('\n\n') : n.lang;
        const answer = await deps.caller(
          { model, reasoningCap: step.setups.A.thinkingBudget, maxOutputTokens: step.maxOutputTokens },
          { fixed: filesFor(step).map(deps.instructions), words },
          false,
        );
        const price = deps.prices[model];
        const cost = price === undefined ? NaN : costOf(price, answer.usage);
        if (!Number.isFinite(cost)) throw new Error('no-price');
        deps.save(`three-models-${step.id}-${model}-${night}`, { step: step.id, model, night, text: answer.text, usage: answer.usage, cost });
        safeLog('scriptStep', [index, modelIndex, night, answer.usage.input, answer.usage.output, cost]);
        runs.push({ step: step.id, model, night, input: answer.usage.input, output: answer.usage.output, cost });
      }
    }
  }
  return runs;
}
