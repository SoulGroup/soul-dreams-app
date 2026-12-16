// The request each step really sends, checked here against what Anthropic's API accepts, so a shape it refuses is
// found before a deploy and not by a dreamer's night (the second look of 2026-12-16: a 400 on every step). The filed
// table and schemas are read as they stand; both setups; nothing is sent. The limits are the pages' as the build holds
// them (structured outputs: objects closed, no numeric or string constraints, no references).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { REQUEST_BYTES_LIMIT, requestOf } from '../src/anthropic.ts';
import { EFFORTS } from '../src/effort.ts';
import { CLAUDE_NAMES } from '../src/models.ts';
import { readSchemas } from '../src/schemas.ts';
import { readTable } from '../src/steps-table.ts';

const INSTRUCTIONS = new URL('../instructions/', import.meta.url);
const SCHEMAS = readSchemas(INSTRUCTIONS);
const TABLE = readTable(INSTRUCTIONS);

/** The keywords of a schema the structured output accepts. */
const ALLOWED = new Set(['type', 'properties', 'required', 'additionalProperties', 'items', 'enum', 'anyOf', 'description']);

/** Every way [schema] departs from what structured outputs accept, as places (never words of a night). */
function faults(schema: unknown, at: string): string[] {
  if (typeof schema !== 'object' || schema === null) return [`${at}: not an object`];
  const s = schema as Record<string, unknown>;
  const found: string[] = [];
  for (const key of Object.keys(s)) if (!ALLOWED.has(key)) found.push(`${at}: ${key}`);
  if (s['type'] === 'object') {
    if (s['additionalProperties'] !== false) found.push(`${at}: object not closed`);
    const props = s['properties'];
    if (typeof props !== 'object' || props === null) return [...found, `${at}: no properties`];
    const names = Object.keys(props);
    const required = s['required'];
    if (!Array.isArray(required) || names.some((n) => !required.includes(n)) || required.some((n) => !names.includes(n as string))) {
      found.push(`${at}: required is not every property`);
    }
    for (const [name, sub] of Object.entries(props)) found.push(...faults(sub, `${at}.${name}`));
  }
  if (s['type'] === 'array') found.push(...faults(s['items'], `${at}[]`));
  if (Array.isArray(s['anyOf'])) s['anyOf'].forEach((sub, i) => found.push(...faults(sub, `${at}|${i}`)));
  return found;
}

test('every schema holds only what structured outputs accept', () => {
  for (const [name, schema] of Object.entries(SCHEMAS)) assert.deepEqual(faults(schema, name), [], name);
});

test('every step names a schema the file holds, or none', () => {
  for (const step of TABLE) assert.equal(step.schema === null || SCHEMAS[step.schema] !== undefined, true, step.id);
});

test("each step's real request, in each setup, is shaped as accepted", () => {
  for (const step of TABLE) {
    for (const which of ['A', 'B'] as const) {
      const setting = step.setups[which];
      const place = `${step.id} ${which}`;
      const prompt = { fixed: ['placeholder'], words: 'placeholder', ...(step.schema === null ? {} : { schema: SCHEMAS[step.schema] }) };
      const body = requestOf({ model: setting.model, effort: setting.effort, maxOutputTokens: step.maxOutputTokens }, prompt, 'us') as Record<string, unknown>;
      assert.equal((CLAUDE_NAMES as readonly string[]).includes(body['model'] as string), true, place);
      const config = body['output_config'] as Record<string, unknown>;
      assert.equal((EFFORTS as readonly string[]).includes(config['effort'] as string), true, place);
      assert.equal(Number.isInteger(body['max_tokens']) && (body['max_tokens'] as number) > 0 && (body['max_tokens'] as number) <= 64000, true, place);
      assert.deepEqual(Object.keys(body).sort(), ['inference_geo', 'max_tokens', 'messages', 'model', 'output_config', 'system'], place);
      assert.equal(step.schema === null ? config['format'] === undefined : (config['format'] as { type: string }).type === 'json_schema', true, place);
      assert.equal(Buffer.byteLength(JSON.stringify(body), 'utf8') < REQUEST_BYTES_LIMIT, true, place);
    }
  }
});
