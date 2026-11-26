// Every model check shown failing (C156-I section 4; LP-23), for the day AWS
// opens: before Cohort 0 each check entry of Draft 2's table is given a
// known-bad output and must fail it. The fixtures are Interpretation's, one
// per check (`input`: the check's tail as the orchestration will give it,
// `failMarker`: the words by which its answer says it failed); this script
// writes none (R7). A check with no fixture is reported missing. What a
// check said is saved in a file, never logged; the log gets numbers only.
// Run through run.ts with --live.
import { type Caller, CLAUDE_NAMES, type ClaudeName, costOf, type Price, validPrice } from '../src/models.ts';
import { safeLog } from '../src/safe-log.ts';
import { filesFor, type TableStep } from '../src/steps-table.ts';

export interface KnownBad {
  readonly input: string;
  readonly failMarker: string;
}

export interface KnownBadDeps {
  readonly caller: Caller;
  readonly prices: Readonly<Partial<Record<ClaudeName, Price>>>;
  readonly table: readonly TableStep[];
  readonly instructions: (file: string) => string;
  /** The check's known-bad fixture, or undefined when Interpretation has not given one. */
  readonly fixture: (id: string) => KnownBad | undefined;
  readonly save: (name: string, value: unknown) => void;
}

export interface KnownBadResult {
  readonly shown: string[];
  readonly missing: string[];
  readonly notShown: string[];
}

export async function knownBad(deps: KnownBadDeps): Promise<KnownBadResult> {
  const result: KnownBadResult = { shown: [], missing: [], notShown: [] };
  for (const [index, step] of deps.table.entries()) {
    if (step.role !== 'check' || !step.cohort0) continue;
    const fixture = deps.fixture(step.id);
    if (fixture === undefined) {
      result.missing.push(step.id);
      continue;
    }
    // A marker found in the input itself (an empty one is found in every
    // input) would show any check failing: refused before any call.
    if (fixture.input.includes(fixture.failMarker)) throw new Error('bad-fixture');
    // The check is shown failing on each setup's model for it, not on A's alone.
    let failedOnAll = true;
    for (const setup of [step.setups.A, step.setups.B].filter((s, i, all) => all.findIndex((x) => x.model === s.model) === i)) {
      const price = deps.prices[setup.model];
      if (!validPrice(price)) throw new Error('no-price');
      const answer = await deps.caller(
        { model: setup.model, reasoningCap: setup.thinkingBudget, maxOutputTokens: step.maxOutputTokens },
        { fixed: filesFor(step).map(deps.instructions), words: fixture.input },
        false,
      );
      const cost = costOf(price, answer.usage);
      deps.save(`known-bad-${step.id}-${setup.model}`, { step: step.id, model: setup.model, text: answer.text, usage: answer.usage, cost });
      safeLog('scriptStep', [index, CLAUDE_NAMES.indexOf(setup.model), 0, answer.usage.input, answer.usage.output, cost]);
      if (!answer.text.includes(fixture.failMarker)) failedOnAll = false;
    }
    (failedOnAll ? result.shown : result.notShown).push(step.id);
  }
  safeLog('scriptEnd', [result.shown.length, result.missing.length, result.notShown.length]);
  return result;
}
