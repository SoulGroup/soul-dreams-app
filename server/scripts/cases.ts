// Draft 2's invented cases against a real model (D179): N21 (step A, one
// recording of three dreams), N23 and N25 (step B, an utterance at the
// mirror), and, from the revised copy (head's messages 48 and 49), N27 (step
// A, two recordings, numbered from 1), N28 and N29 (step B; N29 a read case
// with its known limit: no exact check catches an "old" that takes in a
// neighbouring word, so its answer is read, not judged), each asked of Opus
// 5.5, Sonnet 5.5 and Haiku 5.5 through the
// app's own routes (mirrorNight, correctNight) with the system prompt the
// route composes. The cases' words are read from the one checked copy in
// scripts/draft2/, never written here (R2); what each model answered is
// saved in a file of the owner's choosing and judged by the phone's own code
// (app/test/readings/live_cases_test.dart), never logged (R3). N22, N24 and
// N26 give their outputs, not a model's, and are tests already. Run through
// run.ts with --live.
import { readFileSync } from 'node:fs';
import { correctNight } from '../src/correction.ts';
import {
  type Caller,
  callModel,
  CLAUDE_NAMES,
  type ClaudeName,
  type Price,
  type Step,
  validPrice,
} from '../src/models.ts';
import { mirrorNight } from '../src/opening.ts';
import type { Ask } from '../src/reading.ts';
import { safeLog } from '../src/safe-log.ts';
import { setupsFrom, systemOf, type TableStep, takesInstructions } from '../src/steps-table.ts';

/** The checked copy the cases are read from. */
export const COPY = new URL('draft2/model-work-opening-draft-2.fixtures.md', import.meta.url);

const QUOTED = /"([^"]*)"/g;

/** The text of entry [name] in [copy], whole: from its bold name to the next entry or a blank line. */
export function entryText(copy: string, name: string): string {
  const lines = copy.split('\n');
  const start = lines.findIndex((l) => l.startsWith(`- **${name} `));
  if (start < 0) throw new Error('no-entry');
  const out: string[] = [];
  for (const l of lines.slice(start)) {
    if (out.length > 0 && (l.trim() === '' || l.startsWith('- **') || l.startsWith('**'))) break;
    out.push(l);
  }
  return out.join(' ').replace(/\s+/g, ' ');
}

/** The quoted parts of entry [name], exactly [count] of them, as the app's tests read them. */
export function quotesOf(copy: string, name: string, count: number): string[] {
  const all = [...entryText(copy, name).matchAll(QUOTED)].map((m) => m[1] ?? '');
  if (all.length !== count) throw new Error('quotes-changed');
  return all;
}

export interface Case {
  readonly name: 'N21' | 'N23' | 'N25' | 'N27' | 'N28' | 'N29';
  readonly step: 'mirror' | 'correction';
  readonly entry: 'A' | 'B';
  readonly dreams: readonly string[];
  readonly utterance?: string;
}

/**
 * The three cases from [copy]: N21's kept text is its raw transcript with its
 * filler taken out (the case's second quote), as the app's test builds it.
 */
export function casesOf(copy: string): Case[] {
  const n21 = quotesOf(copy, 'N21', 5);
  const n23 = quotesOf(copy, 'N23', 7);
  const n25 = quotesOf(copy, 'N25', 13);
  const n27 = quotesOf(copy, 'N27', 3);
  const n28 = quotesOf(copy, 'N28', 8);
  const n29 = quotesOf(copy, 'N29', 11);
  const kept = (n21[0] ?? '').replace(` ${n21[1] ?? ''} `, ' ');
  return [
    { name: 'N21', step: 'mirror', entry: 'A', dreams: [kept] },
    { name: 'N23', step: 'correction', entry: 'B', dreams: n23.slice(0, 2), utterance: n23[2] ?? '' },
    { name: 'N25', step: 'correction', entry: 'B', dreams: n25.slice(0, 2), utterance: n25[2] ?? '' },
    { name: 'N27', step: 'mirror', entry: 'A', dreams: n27.slice(0, 2) },
    { name: 'N28', step: 'correction', entry: 'B', dreams: [n28[0] ?? ''], utterance: n28[1] ?? '' },
    { name: 'N29', step: 'correction', entry: 'B', dreams: [n29[1] ?? ''], utterance: n29[2] ?? '' },
  ];
}

export interface CasesDeps {
  readonly caller: Caller;
  readonly prices: Readonly<Partial<Record<ClaudeName, Price>>>;
  readonly table: readonly TableStep[];
  readonly instructions: (file: string) => string;
  readonly save: (name: string, value: unknown) => void;
  /** The checked copy's text; the copy itself unless a test gives one. */
  readonly copy?: string;
}

/** Runs each case on each model; returns how many answered and how many failed. */
export async function runCases(deps: CasesDeps): Promise<{ answered: number; failed: number }> {
  const copy = deps.copy ?? readFileSync(COPY, 'utf8');
  let answered = 0;
  let failed = 0;
  for (const [caseIndex, c] of casesOf(copy).entries()) {
    const entry = deps.table.find((t) => t.id === c.entry);
    if (entry === undefined) throw new Error('no-entry');
    const instructions = [{ name: entry.system, text: systemOf(entry, deps.instructions) }];
    for (const [modelIndex, model] of CLAUDE_NAMES.entries()) {
      const price = deps.prices[model];
      if (!validPrice(price)) throw new Error('no-price');
      const choice = { model, effort: entry.setups.A.effort, maxOutputTokens: entry.maxOutputTokens };
      const ask: Ask = (step: Step, prompt) =>
        callModel(step, prompt, {
          setup: { ...setupsFrom(deps.table).A, [c.step]: choice },
          callers: { [model]: deps.caller },
          caching: false,
          live: true,
          prices: { [model]: price },
          instructed: takesInstructions,
        });
      const request = { lang: 'en' as const, dreams: [...c.dreams] };
      const name = `case-${c.name}-${model}`;
      try {
        const answer =
          c.step === 'mirror'
            ? await mirrorNight(instructions, request, ask)
            : await correctNight(instructions, { ...request, utterance: c.utterance ?? '' }, ask);
        deps.save(name, { case: c.name, model, request: { ...request, utterance: c.utterance }, answer });
        const [call] = answer.usage;
        safeLog('scriptStep', [caseIndex, modelIndex, 0, call?.input ?? 0, call?.output ?? 0, call?.cost ?? 0]);
        answered++;
      } catch {
        deps.save(name, { case: c.name, model, failed: true });
        failed++;
      }
    }
  }
  safeLog('scriptEnd', [answered, failed]);
  return { answered, failed };
}
