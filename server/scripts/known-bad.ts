// Every model check shown failing (C156-I section 4; LP-23), before Cohort 0:
// each check entry of Draft 2's table is given its known-bad outputs, each
// as the check's tail the orchestration builds, and must reject every one,
// on each model the setups name for it. Its system prompt is built as the
// server builds it (steps-table.ts systemOf, the inserts filled). A check's
// answer is read as its verdict (D182, the plan's question 21): `pass`
// false, or C-check's `missing` and G-check's `fail` not empty, or
// I-check's `should_hold` true, is a rejection; no fail marker. Head's
// message 49: a check stays on Haiku in setup B only if Haiku rejects every
// one of its fixtures; the report names each that did not (haikuMissed).
// The fixtures are Interpretation's (`<check id>.json`: {"inputs": [...]}),
// this script writes none (R7); a check with none is reported missing. What
// a check said is saved in a file, never logged; the log gets numbers only.
// Run through run.ts with --live.
import { type Caller, CLAUDE_NAMES, type ClaudeName, costOf, type Price, validPrice } from '../src/models.ts';
import { objectIn, passOf } from '../src/orchestrate.ts';
import { safeLog } from '../src/safe-log.ts';
import { systemOf, type TableStep } from '../src/steps-table.ts';

export interface KnownBad {
  readonly inputs: readonly string[];
}

export interface KnownBadDeps {
  readonly caller: Caller;
  readonly prices: Readonly<Partial<Record<ClaudeName, Price>>>;
  readonly table: readonly TableStep[];
  readonly instructions: (file: string) => string;
  readonly marks: Readonly<Record<string, string>>;
  /** The check's known-bad fixture, or undefined when Interpretation has not given one. */
  readonly fixture: (id: string) => KnownBad | undefined;
  readonly save: (name: string, value: unknown) => void;
}

export interface KnownBadResult {
  readonly shown: string[];
  readonly missing: string[];
  readonly notShown: string[];
  /** The checks on Haiku in setup B that let a known-bad output through: each moves to Sonnet (head's message 49). */
  readonly haikuMissed: string[];
}

/** Whether [id]'s answer rejects what it was given: its verdict, read strictly; an unreadable answer rejects nothing. */
export function rejects(id: string, text: string): boolean {
  const a = objectIn(text);
  if (a === null) return false;
  // D-check answers one verdict to each line it was given, not one of its own.
  if (id === 'D-check') return Object.values(a).some((v) => typeof v === 'object' && v !== null && !Array.isArray(v) && passOf(v as Record<string, unknown>) === false);
  if (id === 'C-check') return Array.isArray(a['missing']) && a['missing'].length > 0;
  if (id === 'G-check') return Array.isArray(a['fail']) && a['fail'].length > 0;
  if (id === 'I-check' && a['should_hold'] === true) return true;
  return passOf(a) === false;
}

export async function knownBad(deps: KnownBadDeps): Promise<KnownBadResult> {
  const result: KnownBadResult = { shown: [], missing: [], notShown: [], haikuMissed: [] };
  for (const [index, step] of deps.table.entries()) {
    if (step.role !== 'check' || !step.cohort0) continue;
    const fixture = deps.fixture(step.id);
    if (fixture === undefined || fixture.inputs.length === 0) {
      result.missing.push(step.id);
      continue;
    }
    const system = systemOf(step, deps.instructions, deps.marks);
    let all = true;
    for (const setup of [step.setups.A, step.setups.B].filter((s, i, list) => list.findIndex((x) => x.model === s.model) === i)) {
      const price = deps.prices[setup.model];
      if (!validPrice(price)) throw new Error('no-price');
      let rejected = 0;
      for (const [n, input] of fixture.inputs.entries()) {
        const answer = await deps.caller({ model: setup.model, effort: setup.effort, maxOutputTokens: step.maxOutputTokens }, { fixed: [system], words: input }, false);
        const cost = costOf(price, answer.usage);
        deps.save(`known-bad-${step.id}-${setup.model}-${n}`, { step: step.id, model: setup.model, text: answer.text, usage: answer.usage, cost });
        safeLog('scriptStep', [index, CLAUDE_NAMES.indexOf(setup.model), n, answer.usage.input, answer.usage.output, cost]);
        if (rejects(step.id, answer.text)) rejected++;
      }
      if (rejected < fixture.inputs.length) {
        all = false;
        if (setup.model === 'claude-haiku-5-5' && step.setups.B.model === setup.model) result.haikuMissed.push(step.id);
      }
    }
    (all ? result.shown : result.notShown).push(step.id);
  }
  safeLog('scriptEnd', [result.shown.length, result.missing.length, result.notShown.length]);
  return result;
}
