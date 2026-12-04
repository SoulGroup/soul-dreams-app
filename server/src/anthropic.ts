// The Anthropic adapter (D179): Claude through Anthropic's own Messages API,
// for the Cohort 0 builds only (SoulDreams Dev and the founder's app; the
// testers' never: door.ts routes by the key). One caller behind the one
// interface (models.ts), beside the Bedrock adapter, with no package: it
// posts with the runtime's fetch, as painting.ts does. Fixed text goes first
// as the system and the dreamer's words last as the only user turn; nothing
// is cached (no cache_control), no beta feature is asked for, and the request
// carries no identifier: no metadata, no user id, only the key (R4). The
// answer's text is read from its text blocks alone (a thinking block is never
// read); anything else in it is never logged, and an error's body is never
// read at all (R3). Every failure is a code. [READ, platform.claude.com,
// 2026-11-28: Models overview, API versions, Data residency, Effort, Errors,
// Handling stop reasons, Pricing, Prompt caching, API and data retention.]
import { ANTHROPIC_MESSAGES_URL } from './hosts.ts';
import { roomFor } from './effort.ts';
import { type Answer, type Caller, CLAUDE_NAMES, type ClaudeName, type ModelChoice, ModelFailure, type Price, type Prompt, type Usage } from './models.ts';

/** The API version sent with every request [READ, API versions]. */
export const ANTHROPIC_VERSION = '2026-10-21';

/** Where inference may run: Anthropic offers these two only [READ, Data residency]. */
export const GEOS = ['us', 'global'] as const;
export type Geo = (typeof GEOS)[number];

/** The one setting: US-only inference (the plan's question 3). */
export const GEO: Geo = 'us';

/** Each request waits this long at most, inside the Lambda's 60 seconds. */
export const REQUEST_MS = 50000;

/**
 * The longest request sent, in UTF-8 bytes: a token is at least one byte, so
 * no prompt reaches Claude Haiku 5.5's dearer prices above 100,000 tokens
 * [READ, Pricing, long context] (an assumption; the plan's question 6).
 */
export const REQUEST_BYTES_LIMIT = 90000;

/** The request's body for [choice] and [prompt], in [geo]. */
export function requestOf(choice: ModelChoice, prompt: Prompt, geo: Geo): Record<string, unknown> {
  if (!(CLAUDE_NAMES as readonly string[]).includes(choice.model)) throw new Error('no-model');
  if (choice.maxOutputTokens === undefined) throw new Error('no-max');
  if (prompt.words === '') throw new Error('no-words');
  const room = roomFor(choice.effort);
  return {
    model: choice.model,
    max_tokens: choice.maxOutputTokens + room,
    system: prompt.fixed.map((text) => ({ type: 'text', text })),
    messages: [{ role: 'user', content: prompt.words }],
    output_config: prompt.schema === undefined ? { effort: choice.effort } : { effort: choice.effort, format: { type: 'json_schema', schema: prompt.schema } },
    inference_geo: geo,
  };
}

export interface AnthropicReply {
  readonly status: number;
  json(): Promise<unknown>;
}

export type AnthropicSend = (
  url: string,
  init: { method: 'POST'; headers: Record<string, string>; body: string; signal: AbortSignal },
) => Promise<AnthropicReply>;

/** The runtime's own fetch. */
export const fetchSend: AnthropicSend = (url, init) => fetch(url, init);

// Failure codes (ModelFailure): an HTTP status other than 200 as itself;
// 0 no answer in time; -1 an answer not as the pages give it; -2 refused
// (stop_reason refusal); -3 cut at max_tokens or the context window; -4 any
// other stop reason; -5 no text; -6 inference not where asked; -7 a request
// too long to send.
const record = (v: unknown): Record<string, unknown> => {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) throw new ModelFailure(-1);
  return v as Record<string, unknown>;
};

function count(n: unknown, required: boolean): number {
  if (n === undefined || n === null) {
    if (required) throw new ModelFailure(-1);
    return 0;
  }
  if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) throw new ModelFailure(-1);
  return n;
}

/** What a reply counted, or undefined where it gives no whole counts. */
function usageOf(message: Record<string, unknown>): Usage | undefined {
  try {
    const usage = record(message['usage']);
    return {
      input: count(usage['input_tokens'], true),
      output: count(usage['output_tokens'], true),
      cacheRead: count(usage['cache_read_input_tokens'], false),
      cacheWrite: count(usage['cache_creation_input_tokens'], false),
    };
  } catch {
    return undefined;
  }
}

/** The one caller for every Claude model on Anthropic's API, given the way to send and the key. */
export function anthropicCaller(send: AnthropicSend, key: () => Promise<string>, geo: Geo = GEO): Caller {
  return async (choice: ModelChoice, prompt: Prompt, cache: boolean): Promise<Answer> => {
    if (cache) throw new Error('no-caching');
    const body = JSON.stringify(requestOf(choice, prompt, geo));
    if (Buffer.byteLength(body, 'utf8') > REQUEST_BYTES_LIMIT) throw new ModelFailure(-7);
    const apiKey = await key();
    let reply: AnthropicReply;
    try {
      reply = await send(ANTHROPIC_MESSAGES_URL, {
        method: 'POST',
        headers: { 'x-api-key': apiKey, 'anthropic-version': ANTHROPIC_VERSION, 'content-type': 'application/json' },
        body,
        signal: AbortSignal.timeout(REQUEST_MS),
      });
    } catch {
      throw new ModelFailure(0);
    }
    if (reply.status !== 200) throw new ModelFailure(reply.status);
    let json: unknown;
    try {
      json = await reply.json();
    } catch {
      throw new ModelFailure(-1);
    }
    const message = record(json);
    // A reply that came is billed whatever it says: its counts go with a failure after it.
    const used = usageOf(message);
    const stop = message['stop_reason'];
    if (stop === 'refusal') throw new ModelFailure(-2, used);
    if (stop === 'max_tokens' || stop === 'model_context_window_exceeded') throw new ModelFailure(-3, used);
    if (stop !== 'end_turn') throw new ModelFailure(-4, used);
    const content = message['content'];
    if (!Array.isArray(content)) throw new ModelFailure(-1, used);
    const text = content
      .map(record)
      .filter((block) => block['type'] === 'text')
      .map((block) => {
        if (typeof block['text'] !== 'string') throw new ModelFailure(-1, used);
        return block['text'];
      })
      .join('');
    if (text === '') throw new ModelFailure(-5, used);
    const usage = record(message['usage']);
    if (usage['inference_geo'] !== geo) throw new ModelFailure(-6, used);
    return {
      text,
      usage: {
        input: count(usage['input_tokens'], true),
        output: count(usage['output_tokens'], true),
        cacheRead: count(usage['cache_read_input_tokens'], false),
        cacheWrite: count(usage['cache_creation_input_tokens'], false),
      },
    };
  };
}

/**
 * Each Claude model's standard price on Anthropic's API, in millionths of a
 * dollar per token (dollars per million tokens): base input, output, cache
 * hits and 5-minute cache writes [READ, Pricing, 2026-11-28]; Claude Haiku
 * 5.5's are its prices for prompts up to 100,000 tokens. Never Bedrock's.
 */
export const ANTHROPIC_PRICES: Readonly<Record<ClaudeName, Price>> = Object.freeze({
  'claude-opus-5-5': Object.freeze({ input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 }),
  'claude-sonnet-5-5': Object.freeze({ input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 }),
  'claude-haiku-5-5': Object.freeze({ input: 0.1, output: 0.5, cacheRead: 0.01, cacheWrite: 0.125 }),
});

/** US-only inference costs 1.1 times every price [READ, Data residency, Pricing]. */
export const US_MULTIPLIER = 1.1;

/** The prices in [geo]. */
export function anthropicPrices(geo: Geo): Readonly<Record<ClaudeName, Price>> {
  const m = geo === 'us' ? US_MULTIPLIER : 1;
  return Object.freeze(
    Object.fromEntries(
      CLAUDE_NAMES.map((name) => {
        const p = ANTHROPIC_PRICES[name];
        return [name, Object.freeze({ input: p.input * m, output: p.output * m, cacheRead: p.cacheRead * m, cacheWrite: p.cacheWrite * m })];
      }),
    ) as Record<ClaudeName, Price>,
  );
}
