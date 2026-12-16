// The clause ids of the checks (head's message 63): check-rule-ids.json, which the owner's intake copies beside the
// settings table, holds for each check a group of its rules, each an id and the clause as the check's own file states
// it. A second try is told, for each rule its check named, "<id>: <clause>" (the recomposition, _recompose.md): the
// id and the rule's own words, never the check's reason and never a word of the night (R3). Groups whose name
// begins with an underscore are Model Work's notes on what changed and are left. Loaded strictly: anything it does
// not say plainly is an error whose message is a code, never a word of the file.
import { readFileSync } from 'node:fs';

/** The file's name in the instructions folder. */
export const RULE_IDS_FILE = 'check-rule-ids.json';

/** Each group's rules: its id and its clause. */
export type RuleIds = Readonly<Record<string, Readonly<Record<string, string>>>>;

function bad(): never {
  throw new Error('rule-ids');
}

/** The groups of [text], checked whole. */
export function parseRuleIds(text: string): RuleIds {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return bad();
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return bad();
  const out: Record<string, Readonly<Record<string, string>>> = {};
  for (const [group, rules] of Object.entries(parsed)) {
    if (group.startsWith('_')) continue;
    if (typeof rules !== 'object' || rules === null || Array.isArray(rules)) return bad();
    const clauses = Object.entries(rules as Record<string, unknown>);
    if (clauses.length === 0 || clauses.some(([id, clause]) => id === '' || typeof clause !== 'string' || clause.trim() === '')) return bad();
    out[group] = Object.freeze(Object.fromEntries(clauses) as Record<string, string>);
  }
  if (Object.keys(out).length === 0) return bad();
  return Object.freeze(out);
}

/** The ids in [dir], the instructions folder; a missing file is an error. */
export function readRuleIds(dir: URL): RuleIds {
  return parseRuleIds(readFileSync(new URL(RULE_IDS_FILE, dir), 'utf8'));
}

/** "<id>: <clause>" for each of [ids] that [group] holds, in their order, once each; none for an id it does not hold. */
export function brokenLines(rules: RuleIds, group: string, ids: readonly string[]): string[] {
  const held = rules[group] ?? {};
  return [...new Set(ids)].filter((id) => Object.hasOwn(held, id)).map((id) => `${id}: ${held[id] as string}`);
}
