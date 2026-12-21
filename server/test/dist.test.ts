// The Lambda's code folder (D42 Q5): the compiled code, with the module
// marker and the model's instructions folder beside it (head's message 33).
// `npm test` builds it first.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

const CODE = new URL('../dist/src/', import.meta.url);
const SOURCE = new URL('../instructions/', import.meta.url);

test('the compiled files, the marker and the instructions, nothing else', () => {
  const files = readdirSync(CODE, { recursive: true }).map(String).sort();
  const shipped = readdirSync(SOURCE, { recursive: true }).map((name) => `instructions/${String(name)}`);
  assert.deepEqual(files, [
    'anthropic.js',
    'bedrock.js',
    'beta-key.js',
      'correction.js',
    'door.js',
    'effort.js',
    'exact.js',
    'failure-code.js',
    'feedback-store.js',
    'feedback.js',
    'handler.js',
    'hosts.js',
    'instructions',
    'instructions.js',
    'jpeg.js',
    'kept-check.js',
    'kept-longer.js',
    'kept.js',
    'models.js',
    'opening-live.js',
    'opening.js',
    'orchestrate.js',
    'package.json',
    'painting.js',
    'parameter-names.js',
    'parameters.js',
    'provisional.js',
    'questions-live.js',
    'reading-live.js',
    'reading.js',
    'returning.js',
    'reflection-live.js',
    'reflection.js',
    'rounds-live.js',
    'rule-ids.js',
    'safe-log.js',
    'schemas.js',
    'selection.js',
    'soniox.js',
    'steps-table.js',
    'steps.js',
    'turns.js',
    ...shipped,
  ].sort());
});

test('the marker makes the code a module', () => {
  assert.equal(readFileSync(new URL('package.json', CODE), 'utf8'), '{"type":"module"}\n');
});

test('imports end in .js', () => {
  assert.match(readFileSync(new URL('handler.js', CODE), 'utf8'), /from "\.\/door\.js";/);
});

test("imports: its own, Node's, and the two AWS clients", () => {
  const files = readdirSync(CODE).filter((f) => f.endsWith('.js'));
  const outside = new Set<string>();
  for (const file of files) {
    const text = readFileSync(new URL(file, CODE), 'utf8');
    for (const m of text.matchAll(/from ["']([^"']+)["']/g)) {
      const from = m[1] ?? '';
      if (!from.startsWith('./')) outside.add(from);
    }
  }
  assert.deepEqual([...outside].sort(), ['@aws-sdk/client-s3', '@aws-sdk/client-ssm', 'node:crypto', 'node:fs']);
});

// Its subfolders too: the lens files and the inserts made from the checked
// copies (D182; tool/checks/modelgen.py).
test('the instructions folder is copied whole, byte for byte', () => {
  for (const name of readdirSync(SOURCE, { recursive: true }).map(String)) {
    if (statSync(new URL(name, SOURCE)).isDirectory()) continue;
    assert.deepEqual(readFileSync(new URL(`instructions/${name}`, CODE)), readFileSync(new URL(name, SOURCE)), name);
  }
});
