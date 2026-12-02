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
//   node scripts/run.ts three-models --live --config <file>
//   node scripts/run.ts known-bad --live --config <file> --fixtures <folder>
// A known-bad fixture is <folder>/<check id>.json: {"inputs": [<the check's tail>, ...]}.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend, GEO } from '../src/anthropic.ts';
import { bedrockCaller, type Converse } from '../src/bedrock.ts';
import type { Caller, ClaudeName, Price } from '../src/models.ts';
import { ANTHROPIC_KEY_PARAMETER } from '../src/parameter-names.ts';
import { readInserts } from '../src/instructions.ts';
import { readTable } from '../src/steps-table.ts';
import { runCases } from './cases.ts';
import { type KnownBad, knownBad } from './known-bad.ts';
import { type Night, type Pick, threeModels } from './three-models.ts';

const INSTRUCTIONS = new URL('../instructions/', import.meta.url);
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
}

const realReach = async (): Promise<Reach> => ({
  anthropicSend: fetchSend,
  readKey: (await import('../src/parameters.ts')).readParameter,
});

export async function main(argv: readonly string[], reach?: Reach): Promise<number> {
  const [what] = argv;
  if (!argv.includes('--live')) throw new Error('not-live');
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
  if (what === 'cases') {
    const result = await runCases(common);
    return result.failed === 0 ? 0 : 1;
  }
  if (what === 'known-bad') {
    const folder = flag(argv, '--fixtures');
    const result = await knownBad({
      ...common,
      marks: readInserts(INSTRUCTIONS).marks,
      fixture: (id) => {
        const path = join(folder, `${id}.json`);
        return existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as KnownBad) : undefined;
      },
    });
    common.save('known-bad-report', result);
    return result.missing.length === 0 && result.notShown.length === 0 ? 0 : 1;
  }
  throw new Error('no-script');
}

function bad(): never {
  throw new Error('no-setup');
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  process.exitCode = await main(process.argv.slice(2));
}
