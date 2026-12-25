// The rehearsal (D213): invented nights through the new night on the DEPLOYED
// Cohort 0 server, as the phone sends them: the mirror, then turns until the
// readings (each round answered from the night's script in
// fixtures/invented-nights.json), then each written line and its reply. Each
// night goes to its own file, to be read like a conversation, with every
// call's seconds, tokens and cost. The file is never a log: the log gets
// numbers only (R3). The key is only a bearer (R4). The owner runs it (R13):
//   node scripts/rehearsal.ts --server <url> --defines <file> --out <folder> [--nights k1,k2]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { safeLog } from '../src/safe-log.ts';
import { TRADITIONS } from '../src/texts.ts';

/** The two nights run unless others are named: one English, one Swedish. */
export const NIGHTS = ['two-dreams-en', 'one-dream-sv'] as const;
/** As the phone: after this many answered rounds it asks for the readings. */
export const MAX_ROUNDS = 3;
/** A little over the function's own five minutes. */
const WAIT_MS = 310_000;

export type Route = 'mirror' | 'night';
export interface Answered {
  readonly status: number;
  /** The answer's JSON, or null where it was none. */
  readonly body: unknown;
  readonly ms: number;
}
export type Send = (route: Route, body: unknown) => Promise<Answered>;

export interface Night {
  readonly key: string;
  readonly lang: 'en' | 'sv';
  readonly dreams: readonly string[];
}
export interface Script {
  readonly rounds: readonly string[];
  readonly writes: readonly string[];
}

const record = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const list = (x: unknown): unknown[] => (Array.isArray(x) ? x : []);
const strings = (x: unknown): string[] => list(x).filter((s): s is string => typeof s === 'string');
const dollars = (millionths: number): string => `$${(millionths / 1e6).toFixed(4)}`;

/** The chosen nights with their scripts, from the fixtures; a key without both refuses (`no-night`). */
export function nightsFrom(text: string, keys: readonly string[]): { night: Night; script: Script }[] {
  const json = JSON.parse(text) as { nights: Night[]; scripted: Record<string, { answers: { rounds: string[] }; writes: string[] }> };
  return keys.map((key) => {
    const night = json.nights.find((n) => n.key === key);
    const script = json.scripted[key];
    if (night === undefined || script === undefined) throw new Error('no-night');
    return { night, script: { rounds: script.answers.rounds, writes: script.writes } };
  });
}

interface Row {
  readonly route: Route;
  readonly want: string;
  readonly status: number;
  readonly ms: number;
  readonly tokens: readonly number[];
  readonly cost: number;
}

/** One night through [send]: its file's text, whether it reached its end, and its whole cost. */
export async function rehearse(night: Night, script: Script, send: Send): Promise<{ text: string; failed: boolean; cost: number }> {
  const out: string[] = [`# ${night.key} (${night.lang})`];
  const rows: Row[] = [];
  const say = (heading: string, body: string): void => {
    out.push(`\n## ${heading}\n\n${body}`);
  };
  const numbered = (items: readonly string[]): string => items.map((s, i) => `${i + 1}. ${s}`).join('\n');

  const call = async (route: Route, want: string, body: unknown): Promise<Record<string, unknown> | null> => {
    const { status, body: json, ms } = await send(route, body);
    const usage = record(json) ? list(json['usage']).filter(record) : [];
    const sum = (k: string): number => usage.reduce((n, u) => n + (typeof u[k] === 'number' ? (u[k] as number) : 0), 0);
    rows.push({ route, want, status, ms, tokens: ['input', 'output', 'cacheRead', 'cacheWrite'].map(sum), cost: sum('cost') });
    return status === 200 && record(json) ? json : null;
  };

  const end = (failed: boolean): { text: string; failed: boolean; cost: number } => {
    const table = rows.map((r, i) => {
      const cells = [i + 1, r.route, r.want, r.status, (r.ms / 1000).toFixed(1), ...r.tokens, dollars(r.cost)];
      return `| ${cells.join(' | ')} |`;
    });
    const ms = rows.reduce((n, r) => n + r.ms, 0);
    const cost = rows.reduce((n, r) => n + r.cost, 0);
    const columns = ['#', 'route', 'want', 'status', 'seconds', 'in', 'out', 'cache read', 'cache write', 'cost'];
    const head = [`| ${columns.join(' | ')} |`, `|${'---|'.repeat(columns.length)}`];
    say('Calls', [...head, ...table].join('\n'));
    out.push(`\nTotal: ${rows.length} calls, ${(ms / 1000).toFixed(1)} s, ${dollars(cost)}.`);
    if (failed) out.push('\n**The night stopped at its last call.**');
    return { text: `${out.join('\n')}\n`, failed, cost };
  };

  say('Told', numbered(night.dreams));
  const mirrored = await call('mirror', '', { lang: night.lang, dreams: night.dreams });
  if (mirrored === null) return end(true);
  const dreams = strings(mirrored['dreams']);
  say('The mirror', numbered(dreams));

  const said: unknown[] = [];
  const turn = async (want: string): Promise<Record<string, unknown> | null> => {
    const json = await call('night', want, { lang: night.lang, dreams, returning: [], said, want });
    return json !== null && record(json['answer']) ? json['answer'] : null;
  };

  let rounds = 0;
  for (;;) {
    const want = rounds >= MAX_ROUNDS ? 'read' : 'ask or read';
    const answer = await turn(want);
    if (answer === null) return end(true);
    if (answer['kind'] === 'questions' && want === 'ask or read') {
      const questions = strings(answer['questions']);
      const reply = script.rounds[Math.min(rounds, script.rounds.length - 1)] ?? '';
      rounds += 1;
      say(`Round ${rounds}`, `${numbered(questions)}\n\n**Answered:** ${reply}`);
      said.push({ questions, answer: reply });
      continue;
    }
    if (answer['kind'] !== 'readings') return end(true);
    const readings = list(answer['readings']).filter(record);
    for (const r of readings) {
      const stands = strings(r['standsOn']);
      say(TRADITIONS[r['lens'] as number] ?? '?', `${String(r['text'])}\n\n*Stands on:* ${stands.join(' · ')}`);
    }
    const across = typeof answer['across'] === 'string' ? answer['across'] : '';
    const back = strings(answer['back']);
    say('Across the readings', across);
    say('Questions back', numbered(back));
    say('Kept for later nights', strings(answer['images']).join(' · '));
    say('The painting', JSON.stringify(answer['scenery']));
    said.push({ readings: readings.map((r) => ({ lens: r['lens'], text: r['text'] })), across, back });
    break;
  }

  for (const write of script.writes) {
    said.push({ write });
    say('Written', write);
    const answer = await turn('reply');
    if (answer === null || typeof answer['reply'] !== 'string') return end(true);
    say('Reply', answer['reply']);
    said.push({ reply: answer['reply'] });
  }
  return end(false);
}

/** The server's route as the phone calls it: a POST with the key as a bearer and nothing else of the caller. */
export function makeSend(server: string, key: string, fetchFn: typeof fetch): Send {
  return async (route, body) => {
    const started = Date.now();
    try {
      const response = await fetchFn(new URL(route, server).toString(), {
        method: 'POST',
        headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(WAIT_MS),
      });
      let json: unknown = null;
      try {
        json = JSON.parse(await response.text());
      } catch {
        json = null;
      }
      return { status: response.status, body: json, ms: Date.now() - started };
    } catch {
      return { status: 0, body: null, ms: Date.now() - started };
    }
  };
}

/** `BETA_KEY` in a define file's JSON, as the app's builds read it; never named in an error. */
export function keyFrom(text: string): string {
  let json: unknown = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  const key = record(json) ? json['BETA_KEY'] : undefined;
  if (typeof key !== 'string' || key === '') throw new Error('no-key');
  return key;
}

/** Runs the named nights and writes each one's file; 0 when every night reached its end, 1 when one stopped, 2 on a refused usage. */
export async function main(argv: readonly string[], fetchFn: typeof fetch = fetch): Promise<number> {
  const given = new Map<string, string>();
  for (let i = 0; i + 1 < argv.length; i += 2) given.set(argv[i] as string, argv[i + 1] as string);
  const server = given.get('--server');
  const defines = given.get('--defines');
  const folder = given.get('--out');
  const known = ['--server', '--defines', '--out', '--nights'];
  if (argv.length % 2 !== 0 || [...given.keys()].some((k) => !known.includes(k)) || !server || !defines || !folder) return 2;
  const fixtures = readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8');
  const nights = nightsFrom(fixtures, given.get('--nights')?.split(',') ?? NIGHTS);
  const send = makeSend(server, keyFrom(readFileSync(defines, 'utf8')), fetchFn);
  mkdirSync(folder, { recursive: true });
  let stopped = 0;
  for (const [place, { night, script }] of nights.entries()) {
    const done = await rehearse(night, script, send);
    writeFileSync(join(folder, `${night.key}.md`), done.text);
    if (done.failed) {
      stopped += 1;
      safeLog('routeFailed', [place]);
    }
  }
  safeLog('scriptEnd', [nights.length, stopped]);
  return stopped === 0 ? 0 : 1;
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main(process.argv.slice(2));
}
