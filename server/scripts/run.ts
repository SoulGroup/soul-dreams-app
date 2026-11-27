// The runner for the day AWS opens (D170 item 4): wires the real Bedrock
// client, in eu-north-1, to the two scripts. It is run by the owner only,
// with --live, after AWS grants access, and refuses without it; Claude Code
// never runs it (R13: no aws). The SDK is loaded by name when it runs, so
// the server carries no new package: the owner installs
// @aws-sdk/client-bedrock-runtime for it (a question, Part 4). Its config
// file gives each model's EU inference profile id and price, read from
// AWS's own pages (never assumed here), and the folder for what the models
// say. Usage:
//   node scripts/run.ts three-models --live --config <file>
//   node scripts/run.ts known-bad --live --config <file> --fixtures <folder>
// A known-bad fixture is <folder>/<check id>.json: {"input", "failMarker"}.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { bedrockCaller, type Converse } from '../src/bedrock.ts';
import { readTable } from '../src/steps-table.ts';
import { type KnownBad, knownBad } from './known-bad.ts';
import { type Night, threeModels } from './three-models.ts';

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

export async function main(argv: readonly string[]): Promise<number> {
  const [what] = argv;
  if (!argv.includes('--live')) throw new Error('not-live');
  const config = JSON.parse(readFileSync(flag(argv, '--config'), 'utf8')) as {
    profiles: Record<string, string>;
    prices: Record<string, { input: number; output: number; cacheRead: number; cacheWrite: number }>;
    out: string;
  };
  const sdk = await import(SDK);
  const client = new sdk.BedrockRuntimeClient({ region: 'eu-north-1' });
  const converse: Converse = (input) => client.send(new sdk.ConverseCommand(input));
  mkdirSync(config.out, { recursive: true });
  const common = {
    caller: bedrockCaller(converse, config.profiles),
    prices: config.prices,
    table: readTable(INSTRUCTIONS),
    instructions: (file: string) => readFileSync(new URL(file, INSTRUCTIONS), 'utf8'),
    save: (name: string, value: unknown) => writeFileSync(join(config.out, `${name}.json`), JSON.stringify(value, null, 1)),
  };
  if (what === 'three-models') {
    await threeModels({ ...common, nights: readNights() });
    return 0;
  }
  if (what === 'known-bad') {
    const folder = flag(argv, '--fixtures');
    const result = await knownBad({
      ...common,
      fixture: (id) => {
        const path = join(folder, `${id}.json`);
        return existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as KnownBad) : undefined;
      },
    });
    return result.missing.length === 0 && result.notShown.length === 0 ? 0 : 1;
  }
  throw new Error('no-script');
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  process.exitCode = await main(process.argv.slice(2));
}
