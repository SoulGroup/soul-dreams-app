// The known-bad fixtures made from Draft 2's tables (D187; head's message 45:
// the tables are used, not rewritten). A table row is a shorthand, not a
// tail: only what the tables and the code's own tail give whole is made.
// D-check's tail is each line's own words, its job from D's file and its
// rules from the marks, as `composeLines` builds it, so each quoted line of
// its rows becomes one tail; D composes MP·21 alone now (head's message 73),
// so the rows' other lines are retired and are neither made nor counted.
// Every other check's tail needs context the tables do not give (an anchor
// and its source, an inventory, the quotations): no fixture is made for it and it is reported left,
// for Interpretation's tails (interpretation-flow question 78). Nothing is
// written here that a table does not say (R7); no word is logged (R3).
import { LINE_KEYS, LINE_RULES, type LineKey, jobOf } from '../src/opening-live.ts';
import type { KnownBad } from './known-bad.ts';

export interface Left {
  readonly check: string;
  /** How many outputs of its rows no tail was made for. */
  readonly outputs: number;
  /** `tail` the check's tail is not given by the tables; `description` the output is described, not quoted. */
  readonly why: 'tail' | 'description';
}

export interface Generated {
  readonly fixtures: Readonly<Record<string, KnownBad>>;
  readonly left: readonly Left[];
}

const QUOTED = new RegExp(`(?:^|[\\s;])(${LINE_KEYS.join('|')})\\s+"([^"]+)"`, 'g');
const items = (row: string): number => row.split(';').filter((part) => part.trim() !== '').length;
/** The items of a D-check row that are of a line D still composes. */
const ownItems = (row: string): number => row.split(';').filter((part) => LINE_KEYS.some((k) => part.trim().startsWith(`${k} `))).length;

/** The fixtures the tables give whole, by check id, and what they leave. */
export function fixturesFrom(tables: ReadonlyMap<string, readonly string[]>, dFile: string, marks: Readonly<Record<string, string>>): Generated {
  const fixtures: Record<string, KnownBad> = {};
  const left: Left[] = [];
  for (const [check, rows] of tables) {
    if (check !== 'D-check') {
      left.push({ check, outputs: rows.reduce((n, row) => n + items(row), 0), why: 'tail' });
      continue;
    }
    const inputs: string[] = [];
    let described = 0;
    for (const row of rows) {
      const quoted = [...row.matchAll(QUOTED)];
      for (const [, key, line] of quoted) {
        const k = key as LineKey;
        inputs.push(JSON.stringify({ [k]: { line, job: jobOf(dFile, k), rules: LINE_RULES[k].map((m) => marks[m] ?? '') } }));
      }
      described += Math.max(0, ownItems(row) - quoted.length);
    }
    if (inputs.length > 0) fixtures[check] = { inputs };
    if (described > 0) left.push({ check, outputs: described, why: 'description' });
  }
  return { fixtures, left };
}
