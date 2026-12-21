// The structured-output schemas (head's message 54): schemas.json, which the owner's intake copies beside the
// settings table, holds one JSON schema for each step that names one ("output" in steps.json). Each is sent as
// the API's JSON-schema output; the exact checks stay the build's. Loaded strictly: anything it does not say
// plainly is an error whose message is a code, never a word of the file (R3).
import { readFileSync } from 'node:fs';

/** The file's name in the instructions folder. */
export const SCHEMAS_FILE = 'schemas.json';

export type Schema = Readonly<Record<string, unknown>>;
export type Schemas = Readonly<Record<string, Schema>>;

function bad(): never {
  throw new Error('schemas');
}

/** [value] without any `$comment` (Model Work's notes to the build, which the API does not accept), at every depth. */
function withoutComments(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(withoutComments);
  if (typeof value !== 'object' || value === null) return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => key !== '$comment').map(([key, v]) => [key, withoutComments(v)]));
}

/** The schemas of [text], by step id, each an object schema. */
export function parseSchemas(text: string): Schemas {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return bad();
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return bad();
  const list = (parsed as Record<string, unknown>)['schemas'];
  if (typeof list !== 'object' || list === null || Array.isArray(list)) return bad();
  const out: Record<string, Schema> = {};
  for (const [id, schema] of Object.entries(list)) {
    if (typeof schema !== 'object' || schema === null || Array.isArray(schema)) return bad();
    if ((schema as Record<string, unknown>)['type'] !== 'object') return bad();
    out[id] = Object.freeze(withoutComments(schema) as Schema);
  }
  return Object.freeze(out);
}

/** The schemas in [dir], the instructions folder; a missing file is an error. */
export function readSchemas(dir: URL): Schemas {
  return parseSchemas(readFileSync(new URL(SCHEMAS_FILE, dir), 'utf8'));
}
