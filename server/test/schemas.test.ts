// The structured-output schemas (head's message 54): loaded strictly, and the copy agrees with the table.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseSchemas, readSchemas } from '../src/schemas.ts';
import { readTable } from '../src/steps-table.ts';

const dir = new URL('../instructions/', import.meta.url);
const one = (schema: unknown): string => JSON.stringify({ schemas: { K: schema } });

test('a schema for each step, each an object', () => {
  const got = parseSchemas(one({ type: 'object', properties: {} }));
  assert.deepEqual(Object.keys(got), ['K']);
  assert.ok(Object.isFrozen(got));
});

test('what is refused: a code, never a word of the file', () => {
  const bad = ['{', '[]', '{}', '{"schemas":[]}', one(null), one([]), one({ type: 'array' }), one({})];
  for (const text of bad) assert.throws(() => parseSchemas(text), (e: Error) => e.message === 'schemas', text);
});

test('the copy: each table step names a schema; each is used', () => {
  const table = readTable(dir);
  const schemas = readSchemas(dir);
  const named = table.filter((s) => s.schema !== null).map((s) => s.schema as string);
  assert.deepEqual([...named].sort(), Object.keys(schemas).sort());
  assert.deepEqual(table.filter((s) => s.schema === null).map((s) => s.id), ['M']);
  for (const s of table.filter((x) => x.schema !== null)) assert.equal(s.schema, s.id);
});
