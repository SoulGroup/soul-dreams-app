// The three-model test plan (head's message 36 item 5; D170 item 4; D179):
// every step whose dynamic tail is only the night (its dreams or its
// language) is asked of Opus 5.5, Sonnet 5.5 and Haiku 5.5 on each invented
// night, or of its own model in setup A or B; each with its system prompt
// composed as the app's route composes it (steps-table.ts systemOf) and, for
// the dreams, the very tail the app's route sends (opening.ts promptOf). What a model says is saved in
// a file of the owner's choosing (for the founder's comparison), never
// logged; the log gets numbers only (R3). The other steps need the
// orchestration for their tails (part four). Run through run.ts with --live.
import type { Effort } from '../src/effort.ts';
import { type Caller, CLAUDE_NAMES, type ClaudeName, costOf, type Price, validPrice } from '../src/models.ts';
import { promptOf } from '../src/opening.ts';
import type { Lang } from '../src/reading.ts';
import { safeLog } from '../src/safe-log.ts';
import { systemOf, type TableStep } from '../src/steps-table.ts';

/** Which models each step is asked of: all three, or its own in setup A or B. */
export type Pick = 'three' | 'A' | 'B';

/** [step]'s models and efforts for [pick]: all three at setup A's effort, or the setup's own. */
export function modelsFor(step: TableStep, pick: Pick): { model: ClaudeName; effort: Effort }[] {
  if (pick !== 'three') return [{ model: step.setups[pick].model, effort: step.setups[pick].effort }];
  return CLAUDE_NAMES.map((model) => ({ model, effort: step.setups.A.effort }));
}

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
  /** Which models: all three unless a setup is named. */
  readonly pick?: Pick;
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
  let skipped = 0;
  for (const [index, step] of deps.table.entries()) {
    const part = NIGHT_ONLY[step.id];
    if (part === undefined || !step.cohort0) continue;
    // A step with build-time inserts is skipped until they are built: run
    // without them its answers would mislead (plan Part 7, question 38).
    if (step.inserts > 0) {
      skipped++;
      continue;
    }
    const system = [{ name: step.system, text: systemOf(step, deps.instructions) }];
    for (const { model, effort } of modelsFor(step, deps.pick ?? 'three')) {
      const modelIndex = CLAUDE_NAMES.indexOf(model);
      // The price is read before the request goes out, never after.
      const price = deps.prices[model];
      if (!validPrice(price)) throw new Error('no-price');
      for (const [night, n] of deps.nights.entries()) {
        const prompt = part === 'dreams' ? promptOf(system, { lang: n.lang as Lang, dreams: n.dreams }) : { fixed: [system[0]!.text], words: n.lang };
        const answer = await deps.caller({ model, effort, maxOutputTokens: step.maxOutputTokens }, prompt, false);
        const cost = costOf(price, answer.usage);
        deps.save(`three-models-${step.id}-${model}-${night}`, { step: step.id, model, night, text: answer.text, usage: answer.usage, cost });
        safeLog('scriptStep', [index, modelIndex, night, answer.usage.input, answer.usage.output, cost]);
        runs.push({ step: step.id, model, night, input: answer.usage.input, output: answer.usage.output, cost });
      }
    }
  }
  safeLog('scriptEnd', [runs.length, skipped]);
  return runs;
}
