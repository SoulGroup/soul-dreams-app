// The runner (D170 item 4; D179): wires a real model to the scripts:
// Anthropic's API (--via anthropic, the Cohort 0 builds' way, D179), its key
// read from Parameter Store with the owner's own AWS profile and never
// written anywhere, its prices as read (anthropic.ts); or, for the day AWS
// opens, the real Bedrock client, in eu-north-1. It is run by the owner only,
// with --live, and refuses without it; Claude Code never runs it (R13: no
// aws). Anthropic's way needs no package and no config file, only the folder
// for what the models say (--out). Bedrock's SDK is loaded by name when it
// runs, so the server carries no new package: the owner installs
// @aws-sdk/client-bedrock-runtime for it (a question, Part 4). Its config
// file gives each model's EU inference profile id and price, read from
// AWS's own pages (never assumed here), and the folder for what the models
// say. Usage:
//   node scripts/run.ts three-models --live --via anthropic --out <folder>
//   node scripts/run.ts setup --setup A --live --via anthropic --out <folder>
//   node scripts/run.ts cases --live --via anthropic --out <folder>
//   node scripts/run.ts schemas --live --via anthropic --out <folder> [--setup A|B]
//   node scripts/run.ts three-models --live --config <file>
//   node scripts/run.ts known-bad --live --config <file> [--fixtures <folder>]
//   node scripts/run.ts known-bad --live --via anthropic --out <folder> [--fixtures <folder>]
//   node scripts/run.ts night --live --server <url> --defines <file> --out <folder> [--setup A|B] [--nights k1,k2] [--seed N]
//   node scripts/run.ts diagnose --live --defines <file> --out <folder> [--checks A|B] [--nights k1,k2] [--seed N]
//   node scripts/run.ts export --from <diagnosis folder> --out <file>
// night drives the deployed server's routes for each invented night (night.ts);
// the key is the define file's BETA_KEY, and nothing is sent to Anthropic by it.
// A known-bad fixture is <folder>/<check id>.json: {"inputs": [<the check's tail>, ...]}; the run
// makes those it can from Draft 2's tables (known-bad-fixtures.ts) and a --fixtures folder overrides them.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend, GEO } from '../src/anthropic.ts';
import { bedrockCaller, type Converse } from '../src/bedrock.ts';
import type { Caller, ClaudeName, Price } from '../src/models.ts';
import { ANTHROPIC_KEY_PARAMETER, COHORT0_BETA_KEY_PARAMETER, DEPLOYMENT_VARIABLE } from '../src/parameter-names.ts';
import { instructionsStatus, readInserts, readInstructions, readLens } from '../src/instructions.ts';
import { wire } from '../src/handler.ts';
import { readingObserver } from '../src/reading-live.ts';
import { provisional } from '../src/provisional.ts';
import { type LogEvent, safeLog, setSink } from '../src/safe-log.ts';
import { readRuleIds } from '../src/rule-ids.ts';
import { readSchemas } from '../src/schemas.ts';
import { readFloors, readTable, setupsFrom } from '../src/steps-table.ts';
import { runCases } from './cases.ts';
import { localFetch, mixedTable, refusalsFile, retrying, Tally } from './diagnose.ts';
import { exportRefusals } from './export-model-work.ts';
import { type KnownBad, knownBad } from './known-bad.ts';
import { fixturesFrom } from './known-bad-fixtures.ts';
import { knownBadTables } from './known-bad-table.ts';
import { keyFrom, makeSend, type NightFixture, runNights, scriptedOf } from './night.ts';
import { callSchemas } from './schemas-call.ts';
import { type Night, type Pick, threeModels } from './three-models.ts';

const INSTRUCTIONS = new URL('../instructions/', import.meta.url);
/** The diagnosis reaches its door in this process, not over a network: a base for the routes' paths, no host. */
const LOCAL_DOOR = 'local:///';
const SDK = '@aws-sdk/client-bedrock-runtime';

/** The invented nights (R2), from the one file that holds them, in its order. */
export function readNights(): Night[] {
  return (JSON.parse(readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8')) as {
    nights: Night[];
  }).nights;
}

function flag(argv: readonly string[], name: string): string {
  const i = argv.indexOf(name);
  const value = i < 0 ? undefined : argv[i + 1];
  if (value === undefined) throw new Error('no-flag');
  return value;
}

/** How the runner reaches a model, given in place of the real ones by a test. */
export interface Reach {
  readonly anthropicSend: AnthropicSend;
  readonly readKey: (name: string) => Promise<string>;
  /** The network, for the night script: a test's in place of the real one. */
  readonly fetch?: typeof fetch;
}

const realReach = async (): Promise<Reach> => ({
  anthropicSend: fetchSend,
  readKey: (await import('../src/parameters.ts')).readParameter,
});

export async function main(argv: readonly string[], reach?: Reach): Promise<number> {
  const [what] = argv;
  // The export reaches no model and no network: it needs no --live.
  if (what === 'export') return exportFile(argv);
  if (!argv.includes('--live')) throw new Error('not-live');
  if (what === 'night') return night(argv, reach);
  if (what === 'diagnose') return diagnose(argv, reach);
  let caller: Caller;
  let prices: Readonly<Partial<Record<ClaudeName, Price>>>;
  let out: string;
  if (argv.includes('--via') && flag(argv, '--via') === 'anthropic') {
    const r = reach ?? (await realReach());
    caller = anthropicCaller(r.anthropicSend, () => r.readKey(ANTHROPIC_KEY_PARAMETER), GEO);
    prices = anthropicPrices(GEO);
    out = flag(argv, '--out');
  } else {
    if (argv.includes('--via') && flag(argv, '--via') !== 'bedrock') throw new Error('no-via');
    const config = JSON.parse(readFileSync(flag(argv, '--config'), 'utf8')) as {
      profiles: Record<string, string>;
      prices: Record<string, { input: number; output: number; cacheRead: number; cacheWrite: number }>;
      out: string;
    };
    const sdk = await import(SDK);
    const client = new sdk.BedrockRuntimeClient({ region: 'eu-north-1' });
    const converse: Converse = (input) => client.send(new sdk.ConverseCommand(input));
    caller = bedrockCaller(converse, config.profiles);
    prices = config.prices;
    out = config.out;
  }
  mkdirSync(out, { recursive: true });
  const common = {
    caller,
    prices,
    table: readTable(INSTRUCTIONS),
    instructions: (file: string) => readFileSync(new URL(file, INSTRUCTIONS), 'utf8'),
    save: (name: string, value: unknown) => writeFileSync(join(out, `${name}.json`), JSON.stringify(value, null, 1)),
  };
  if (what === 'three-models' || what === 'setup') {
    const pick: Pick = what === 'three-models' ? 'three' : flag(argv, '--setup') === 'B' ? 'B' : flag(argv, '--setup') === 'A' ? 'A' : bad();
    await threeModels({ ...common, nights: readNights(), pick });
    return 0;
  }
  if (what === 'schemas') {
    const which = argv.includes('--setup') ? flag(argv, '--setup') : 'B';
    if (which !== 'A' && which !== 'B') bad();
    const report = await callSchemas({ caller, table: common.table, schemas: readSchemas(INSTRUCTIONS), which });
    common.save('schemas-report', report);
    return report.refused.length === 0 && report.unknown.length === 0 && report.missing.length === 0 ? 0 : 1;
  }
  if (what === 'cases') {
    const result = await runCases(common);
    return result.failed === 0 ? 0 : 1;
  }
  if (what === 'known-bad') {
    // The folder of <check id>.json is made from Draft 2's tables as a step of
    // the run (D187), and kept in the out folder; a --fixtures folder given
    // overrides it, check by check.
    const marks = readInserts(INSTRUCTIONS).marks;
    const made = fixturesFrom(knownBadTables(new URL('./draft2/', import.meta.url)), common.instructions('D.md'), marks);
    const own = argv.includes('--fixtures') ? flag(argv, '--fixtures') : undefined;
    const kept = join(out, 'known-bad-fixtures');
    mkdirSync(kept, { recursive: true });
    for (const [id, fixture] of Object.entries(made.fixtures)) writeFileSync(join(kept, `${id}.json`), JSON.stringify(fixture, null, 1));
    const result = await knownBad({
      ...common,
      marks,
      fixture: (id) => {
        const path = own === undefined ? undefined : join(own, `${id}.json`);
        return path !== undefined && existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as KnownBad) : made.fixtures[id];
      },
    });
    common.save('known-bad-report', { ...result, left: made.left });
    return result.missing.length === 0 && result.notShown.length === 0 ? 0 : 1;
  }
  throw new Error('no-script');
}

function bad(): never {
  throw new Error('no-setup');
}

/** The whole-night script: the deployed server's routes for each invented night, the setup it must be running named. */
async function night(argv: readonly string[], reach?: Reach): Promise<number> {
  const out = flag(argv, '--out');
  const which = argv.includes('--setup') ? flag(argv, '--setup') : 'B';
  if (which !== 'A' && which !== 'B') throw new Error('no-setup');
  const raw = JSON.parse(readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8')) as { nights: NightFixture[]; scripted: unknown };
  const setup = setupsFrom(provisional(readTable(INSTRUCTIONS)))[which];
  const seed = argv.includes('--seed') ? Number(flag(argv, '--seed')) : 1;
  if (!Number.isInteger(seed) || seed < 0 || seed >= 2 ** 32) throw new Error('no-seed');
  const result = await runNights({
    send: makeSend(flag(argv, '--server'), keyFrom(readFileSync(flag(argv, '--defines'), 'utf8')), reach?.fetch ?? fetch),
    nights: raw.nights,
    scripted: scriptedOf(raw.scripted),
    setup: which,
    expected: (step) => setup[step]?.model,
    seed,
    save: (name, file, value) => {
      mkdirSync(join(out, name), { recursive: true });
      writeFileSync(join(out, name, `${file}.json`), JSON.stringify(value, null, 1));
    },
    ...(argv.includes('--nights') ? { only: flag(argv, '--nights').split(',') } : {}),
  });
  return result.failed === 0 && result.mismatched === 0 ? 0 : 1;
}

/** The export for Model Work (head's message 60 item 2): `export --from <diagnosis folder> --out <file>`; invented nights only. */
function exportFile(argv: readonly string[]): number {
  const raw = JSON.parse(readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8')) as { nights: NightFixture[] };
  const made = exportRefusals(flag(argv, '--from'), raw.nights);
  writeFileSync(flag(argv, '--out'), JSON.stringify(made, null, 1));
  return 0;
}

/** The server's lines a diagnosis says on the screen: a route that failed, a model that failed, the run's end. */
const SAID = /^(routeFailed|scriptEnd|mirrorFailed|modelFailed)( |$)/;

/**
 * The Dev diagnosis (head's message 58 item 3): each invented night through the server's code in this process, the
 * reading's rejections counted by check and by N-check's clause (diagnosis.json beside each night's saves), with
 * --checks A the check steps on setup A's models. Counts only; the key is only a bearer.
 */
async function diagnose(argv: readonly string[], reach?: Reach): Promise<number> {
  const out = flag(argv, '--out');
  const checks = argv.includes('--checks') ? flag(argv, '--checks') : 'B';
  if (checks !== 'A' && checks !== 'B') throw new Error('no-setup');
  const r = reach ?? (await realReach());
  const key = keyFrom(readFileSync(flag(argv, '--defines'), 'utf8'));
  const raw = JSON.parse(readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8')) as { nights: NightFixture[]; scripted: unknown };
  const table = mixedTable(readTable(INSTRUCTIONS), checks);
  const seed = argv.includes('--seed') ? Number(flag(argv, '--seed')) : 1;
  if (!Number.isInteger(seed) || seed < 0 || seed >= 2 ** 32) throw new Error('no-seed');
  // Every error on the way to the model, by kind (an error's name and its cause's code, never a message), per night.
  const connection: Record<string, number> = {};
  const written = new Set<string>();
  const door = wire(
    { [DEPLOYMENT_VARIABLE]: 'cohort0' },
    async () => undefined,
    async (name) => (name === COHORT0_BETA_KEY_PARAMETER ? key : r.readKey(name)),
    undefined,
    // The instruction files where they are in the repository, not where the deployed bundle keeps them.
    () => readInstructions(INSTRUCTIONS),
    undefined,
    undefined,
    undefined,
    () => instructionsStatus(INSTRUCTIONS),
    {
      models: 'anthropic',
      send: retrying(r.anthropicSend, undefined, (kind) => void (connection[kind] = (connection[kind] ?? 0) + 1)),
      table: () => table,
      floors: () => readFloors(INSTRUCTIONS),
      inserts: () => readInserts(INSTRUCTIONS),
      schemas: () => readSchemas(INSTRUCTIONS),
      ruleIds: () => readRuleIds(INSTRUCTIONS),
      lens: (file) => readLens(INSTRUCTIONS, file),
    },
  );
  const tally = new Tally(readRuleIds(INSTRUCTIONS)['N'] ?? {});
  readingObserver.current = (event) => tally.hear(event);
  // The server's own log lines (codes and numbers only, R3), kept per route beside the counts.
  const lines: string[] = [];
  // Kept for the night's files; the lines that say a route or the run failed are also said on the screen at the end
  // (a diagnosis that stopped once printed only its exit code: its own lines had all gone into the files).
  const said: string[] = [];
  const restoreLog = setSink((line) => {
    lines.push(line);
    if (SAID.test(line)) said.push(line);
  });
  const setup = setupsFrom(table)['B'];
  try {
    const result = await runNights({
      send: makeSend(LOCAL_DOOR, key, localFetch(door)),
      nights: raw.nights,
      scripted: scriptedOf(raw.scripted),
      setup: 'B',
      expected: (step) => setup[step]?.model,
      seed,
      save: (name, file, value) => {
        mkdirSync(join(out, name), { recursive: true });
        writeFileSync(join(out, name, `${file}.json`), JSON.stringify(value, null, 1));
        // The reading's save, or else the night's last save when it stopped before one (a mirror that failed): the counts,
        // the refusals file and the lines, so a night that stopped says why.
        if (file === 'reading' || (file === 'summary' && !written.has(name))) {
          written.add(name);
          const errors = { ...connection };
          for (const kind of Object.keys(connection)) delete connection[kind];
          writeFileSync(join(out, name, 'diagnosis.json'), JSON.stringify({ checks, ...tally.flush(), connectionErrors: errors, log: lines.splice(0) }, null, 1));
          // The N-check refusals whole, for the Model Work export: invented nights only, tied to their fixture by its digest.
          const dreams = raw.nights.find((n) => n.key === name)?.dreams ?? [];
          const model = setup['N-check']?.model ?? '';
          writeFileSync(join(out, name, 'refusals.json'), JSON.stringify(refusalsFile({ night: name, dreams, model, checks, refusals: tally.flushRefusals() }), null, 1));
        }
        if (file === 'reflection') writeFileSync(join(out, name, 'close-log.json'), JSON.stringify({ log: lines.splice(0) }, null, 1));
      },
      ...(argv.includes('--nights') ? { only: flag(argv, '--nights').split(',') } : {}),
    });
    return result.failed === 0 && result.mismatched === 0 ? 0 : 1;
  } finally {
    readingObserver.current = null;
    restoreLog();
    for (const line of said) {
      const [code, ...numbers] = line.split(' ');
      safeLog(code as LogEvent, numbers.map(Number));
    }
  }
}

// Last in the file: the run starts while the file is still being read, so every constant above must already be set.
if (process.argv[1] === new URL(import.meta.url).pathname) {
  process.exitCode = await main(process.argv.slice(2));
}
