// The practice test (D212): two ways of telling an invented night to the same Opus model, read by the owner and not by
// any check. Invented nights only (R2); a fake Anthropic answers by the schema it is asked for (R13: nothing real
// is reached). What is held here: X sends only the owner's file and the night's words in order; Y asks no check and
// composes each step once, K's top three; every call is Opus; the cap stops the run; compare.md tells nothing of
// which is which; and no deployed code can reach the script.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import type { AnthropicSend } from '../src/anthropic.ts';
import { readInserts } from '../src/instructions.ts';
import { scriptedOf } from '../scripts/night.ts';
import { CAP_MICRODOLLARS, type Context, capOf, NIGHTS, practice, Spend } from '../scripts/practice-test.ts';

const INSTRUCTIONS = new URL('../instructions/', import.meta.url);
const raw = JSON.parse(readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8')) as { nights: { key: string; lang: 'en' | 'sv'; dreams: string[] }[]; scripted: unknown };
const labels = readInserts(INSTRUCTIONS).lenses.map((l) => l.label);
const FILE = 'THE ONE INSTRUCTION';

interface Seen {
  readonly body: Record<string, unknown>;
  readonly shape: string;
}

/** A fake Anthropic: answers by the schema asked for, remembers every request; each call costs 15,400 millionths. */
function fake(): { send: AnthropicSend; seen: Seen[] } {
  const seen: Seen[] = [];
  let e = 0;
  let u = 0;
  const send: AnthropicSend = async (_url, init) => {
    const body = JSON.parse(init.body) as Record<string, unknown>;
    const format = (body['output_config'] as { format?: { schema: { properties: Record<string, unknown> } } }).format;
    const shape = format === undefined ? 'free' : Object.keys(format.schema.properties).join();
    seen.push({ body, shape });
    const answer: Record<string, unknown> = {
      splits: { splits: [] },
      'images,shape': { images: [{ word: 'door', dream: 1 }], shape: 'full' },
      MP21: { MP21: 'an invitation' },
      'previous,acknowledgement,round': {
        previous: e++ === 0 ? null : { answers: [{ n: 1, span: 'a span' }], new_images: [], new_association: false, association_image: null, asked_about_dream: null, brought_something_new: true, stood_out_image: null, thanked: false, asked_what_app_is: false },
        acknowledgement: null,
        round: { questions: [{ n: 1, kind: 'stood_out', anchor: null, question: 'a round question' }] },
      },
      ranking: { ranking: labels.map((label, i) => ({ label, fit: i >= 3 && i < 6 ? 'strong' : 'none', image: i >= 3 && i < 6 ? { word: 'door', dream: 1 } : null, evidence: ['x'], needs_not_told: [] })) },
      'grounding,concepts,returning,kept_quotes,sources,paragraphs': { grounding: { dream: 1, span: 's' }, concepts: [{ tradition: 't', name: 'a concept' }], returning: [], kept_quotes: [], sources: [], paragraphs: [{ text: 'a reading paragraph' }] },
      'reflection,quotes,concepts,returning,kept_quotes,grounding,thanked,asked_what_app_is': { reflection: `response ${++u}`, quotes: [], concepts: [], returning: [], kept_quotes: [], grounding: false, thanked: false, asked_what_app_is: false },
      'questions,kept_quotes': { questions: [{ n: 1, question: 'a reflective question', draws_on: ['dream'], reading: null, returning: null, grounding: false }], kept_quotes: [] },
    }[shape] ?? { never: 1 };
    const text = shape === 'free' ? `the model's reply ${seen.length}` : JSON.stringify(answer);
    return { status: 200, json: async () => ({ stop_reason: 'end_turn', content: [{ type: 'text', text }], usage: { input_tokens: 1000, output_tokens: 500, inference_geo: 'us' } }) };
  };
  return { send, seen };
}

function run(options: { cap?: number; ready?: string | null; xFirst?: boolean; nights?: string[] } = {}) {
  const { send, seen } = fake();
  const written: Record<string, string> = {};
  let tick = 0;
  const context: Context = { spend: new Spend(options.cap ?? CAP_MICRODOLLARS), send, key: async () => 'a-key', xInstruction: FILE, ready: options.ready ?? null, clock: () => (tick += 1000) };
  const done = practice({
    nights: raw.nights,
    scripted: scriptedOf(raw.scripted),
    only: options.nights ?? ['two-dreams-en'],
    context,
    coin: () => options.xFirst ?? true,
    write: (name, text) => void (written[name] = text),
  });
  return { done, seen, written, context };
}

const isX = (s: Seen): boolean => s.shape === 'free';
const nCalls = (seen: Seen[]): Seen[] => seen.filter((s) => s.shape.startsWith('grounding,concepts'));

test('X: the one instruction and the night in order, nothing else', async () => {
  const { done, seen } = run({ nights: ['two-dreams-en'] });
  assert.equal(await done, true);
  const xs = seen.filter(isX);
  const script = scriptedOf(raw.scripted)['two-dreams-en']!;
  const night = raw.nights.find((n) => n.key === 'two-dreams-en')!;
  const said = [...night.dreams, ...script.answers.rounds, ...script.writes, script.answers.reflective];
  assert.equal(xs.length, said.length, 'one model call for each thing the dreamer says');
  for (const [i, x] of xs.entries()) {
    assert.deepEqual(x.body['system'], [{ type: 'text', text: FILE }], 'the one instruction, word for word');
    const messages = x.body['messages'] as { role: string; content: string }[];
    assert.equal(messages.length, 2 * i + 1);
    assert.deepEqual(messages.filter((m) => m.role === 'user').map((m) => m.content), said.slice(0, i + 1));
    assert.ok(messages.every((m, k) => m.role === (k % 2 === 0 ? 'user' : 'assistant')));
    assert.equal((x.body['output_config'] as Record<string, unknown>)['format'], undefined, 'no schema: free words');
  }
});

test("X holds the owner's readiness words, none of ours", async () => {
  const { done, seen } = run({ ready: 'MY READY WORDS' });
  await done;
  const last = (seen.filter(isX).at(-1)?.body['messages'] as { role: string; content: string }[]).filter((m) => m.role === 'user').map((m) => m.content);
  const night = raw.nights.find((n) => n.key === 'two-dreams-en')!;
  assert.equal(last[night.dreams.length], 'MY READY WORDS');
  const without = run();
  await without.done;
  const plain = (without.seen.filter(isX).at(-1)?.body['messages'] as { role: string; content: string }[]).filter((m) => m.role === 'user').map((m) => m.content);
  assert.ok(!plain.includes('MY READY WORDS'));
});

test("Y: each step once, K's top three, no check asked", async () => {
  const { done, seen } = run();
  await done;
  const ys = seen.filter((s) => !isX(s));
  const count = (shape: string): number => ys.filter((s) => s.shape === shape).length;
  assert.equal(count('splits'), 1);
  assert.equal(count('images,shape'), 1);
  assert.equal(count('MP21'), 1);
  assert.equal(count('previous,acknowledgement,round'), 4, 'three rounds, then the last reply read once');
  assert.equal(count('ranking'), 1);
  assert.equal(nCalls(ys).length, 3, 'N once for each of the three');
  assert.equal(count('reflection,quotes,concepts,returning,kept_quotes,grounding,thanked,asked_what_app_is'), 2);
  assert.equal(count('questions,kept_quotes'), 1);
  // A check's answer is `pass`, `fail` or `missing`: none was asked for, and nothing else is.
  assert.deepEqual(ys.filter((s) => /^(pass|fail|missing)/.test(s.shape)), []);
  assert.equal(ys.length, 14);
  // The three composed are the three K put first, and each system prompt is the step's own file.
  const composed = nCalls(ys).map((s) => ((s.body['system'] as { text: string }[]).at(-1) as { text: string }).text.split('\n')[0]).sort();
  assert.deepEqual(composed, [labels[3], labels[4], labels[5]].sort());
});

test('every call, X and Y, is the same Opus model', async () => {
  const { done, seen } = run();
  await done;
  assert.ok(seen.length > 14);
  assert.deepEqual([...new Set(seen.map((s) => s.body['model']))], ['claude-opus-5-5']);
  assert.deepEqual([...new Set(seen.map((s) => s.body['inference_geo']))], ['us']);
});

test('compare.md says nothing of which is which; key.md does', async () => {
  for (const xFirst of [true, false]) {
    const { done, written } = run({ xFirst });
    await done;
    assert.doesNotMatch(written['compare.md'] ?? '', /\b[XY]\b/);
    assert.match(written['compare.md'] ?? '', /### two-dreams-en A/);
    assert.match(written['compare.md'] ?? '', /### two-dreams-en B/);
    assert.match(written['key.md'] ?? '', new RegExp('two-dreams-en \\| ' + (xFirst ? 'X' : 'Y') + ' \\| ' + (xFirst ? 'Y' : 'X') + ' \\|'));
    assert.match(written['key.md'] ?? '', /\$\d+\.\d{3} \| \d+ \| \d+\.\d/, 'cost, calls and seconds');
    // A is the first told: where X is first, A holds the model's free replies; else the readings of Y.
    const a = (written['compare.md'] ?? '').split('### two-dreams-en B')[0] ?? '';
    assert.equal(a.includes("the model's reply"), xFirst);
  }
});

test('the run stops when its cost passes the cap', async () => {
  // Each fake call costs 15,400: a cap of 20,000 lets two calls be made and refuses the third.
  const { done, seen, written, context } = run({ cap: 20_000, nights: ['two-dreams-en', 'framed-opening-en'] });
  assert.equal(await done, false);
  assert.equal(seen.length, 2, 'two calls only: the cap was passed by the second');
  assert.equal(context.spend.total, 30_800);
  assert.match(written['key.md'] ?? '', /Stopped by the cap/);
  assert.match(written['compare.md'] ?? '', /stopped: the cost cap was reached/);
  assert.doesNotMatch(written['compare.md'] ?? '', /framed-opening-en/, 'no later night is begun');
});

test('only the two files are written, a night at a time', async () => {
  const { done, written } = run({ nights: [...NIGHTS] });
  await done;
  assert.deepEqual(Object.keys(written).sort(), ['compare.md', 'key.md']);
  for (const n of NIGHTS) assert.match(written['compare.md'] ?? '', new RegExp(`### ${n} A`));
});

test('the cap may be lowered and never raised', () => {
  assert.equal(CAP_MICRODOLLARS, 3_000_000);
  assert.equal(capOf(undefined), 3_000_000);
  assert.equal(capOf('1.5'), 1_500_000);
  assert.equal(capOf('10'), 3_000_000);
  assert.throws(() => capOf('-1'));
  assert.throws(() => capOf('lots'));
});

test('no deployed code reaches the script; the build leaves it out', () => {
  const files = readdirSync(new URL('../src/', import.meta.url), { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.ts'));
  assert.ok(files.length > 20);
  for (const f of files) {
    assert.doesNotMatch(readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8'), /(from|import\()\s*'[^']*(practice-test|scripts\/)/, f);
  }
  const build = JSON.parse(readFileSync(new URL('../tsconfig.build.json', import.meta.url), 'utf8')) as { include: string[] };
  assert.deepEqual(build.include, ['src']);
  const script = readFileSync(new URL('../scripts/practice-test.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(script, /from '\.\.\/src\/(handler|door)\.ts'/, 'it never builds the door');
  assert.doesNotMatch(script, /writeFileSync\([^)]*instructions/, 'it never writes an instruction file');
});
