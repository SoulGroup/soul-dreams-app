// Head's message 60 item 2: the export for Model Work's worker. For each reading refused by Opus's N-check, the rules
// it cited, with the K entry and the reading refused, and that night's account from the invented fixtures, in one
// file. INVENTED NIGHTS ONLY (R2): it reads nothing but the refusals file the diagnosis wrote in each night's folder
// and the fixtures file; a folder that is not a fixture night, a file not whole, an account that is not the fixture's
// or a check that was not Opus is refused whole, by a code. A night with no refusals file at all is skipped and
// listed (message 63). It writes one file and reaches no network.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { dreamsDigest, type Refusal } from './diagnose.ts';
import type { NightFixture } from './night.ts';

/** The model whose N-check refusals are exported. */
export const OPUS = 'claude-opus-5-5';

export interface Exported {
  readonly nCheckModel: string;
  /** How many nights' folders held a refusals file, those without a refusal among them. */
  readonly nightsRun: number;
  /** The nights whose folder held no refusals file (a night that stopped before its reading): listed, not exported. */
  readonly skipped: readonly string[];
  readonly nights: readonly { readonly key: string; readonly lang: 'en' | 'sv'; readonly account: readonly string[]; readonly refused: readonly Refusal[] }[];
}

const KEYS = ['checks', 'dreamsDigest', 'model', 'night', 'refusals'];
const refusalKeys = ['attempt', 'cited', 'clauses', 'entry', 'index', 'reading'];

const record = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');

function refusalOf(x: unknown): x is Refusal {
  if (!record(x) || Object.keys(x).sort().join() !== refusalKeys.join()) return false;
  const entry = x['entry'];
  if (!Number.isInteger(x['index']) || !Number.isInteger(x['attempt']) || typeof x['reading'] !== 'string' || !Array.isArray(x['cited'])) return false;
  if (!(x['cited'] as unknown[]).every((c) => record(c) && typeof c['id'] === 'string' && typeof c['reason'] === 'string')) return false;
  if (!record(entry) || typeof entry['label'] !== 'string' || typeof entry['fit'] !== 'string' || !strings(entry['evidence']) || !strings(entry['needs'])) return false;
  const clauses = x['clauses'];
  return (
    Array.isArray(clauses) &&
    clauses.every((c) => record(c) && typeof c['id'] === 'string' && (c['text'] === null || typeof c['text'] === 'string'))
  );
}

/** The export from [from], a folder of night folders each holding the diagnosis's refusals file, checked against [fixtures]. */
export function exportRefusals(from: string, fixtures: readonly NightFixture[]): Exported {
  const names = readdirSync(from).filter((n) => statSync(join(from, n)).isDirectory()).sort();
  const nights: Exported['nights'][number][] = [];
  const skipped: string[] = [];
  for (const name of names) {
    const fixture = fixtures.find((f) => f.key === name);
    if (fixture === undefined) throw new Error('not-invented');
    const path = join(from, name, 'refusals.json');
    if (!existsSync(path)) {
      skipped.push(name);
      continue;
    }
    let file: unknown;
    try {
      file = JSON.parse(readFileSync(path, 'utf8'));
    } catch {
      throw new Error('no-refusals');
    }
    if (!record(file) || Object.keys(file).sort().join() !== KEYS.join() || !Array.isArray(file['refusals']) || !file['refusals'].every(refusalOf)) throw new Error('no-refusals');
    if (file['night'] !== name || file['dreamsDigest'] !== dreamsDigest(fixture.dreams)) throw new Error('not-invented');
    if (file['model'] !== OPUS) throw new Error('not-opus');
    if (file['refusals'].length > 0) nights.push({ key: name, lang: fixture.lang, account: fixture.dreams, refused: file['refusals'] as Refusal[] });
  }
  return { nCheckModel: OPUS, nightsRun: names.length - skipped.length, skipped, nights };
}
