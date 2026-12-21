// The whole-night script (D187): one invented night through the deployed
// server's routes, driven by the scripted answers in the fixtures. Tested here
// against a fake server; nothing here reaches a network.
import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { cut, keyFrom, makeSend, type NightDeps, type Reply, type Route, runNights, scriptedOf } from '../scripts/night.ts';
import { main } from '../scripts/run.ts';
import { setSink } from '../src/safe-log.ts';

const scripted = {
  'n-one': { answers: { rounds: ['first answer', 'second answer'], reflective: 'a reflective answer' }, writes: ['a write'] },
  'n-two': { answers: { rounds: ['qa'], reflective: 'ra' }, writes: ['wa'] },
};
const nights = [
  { key: 'n-one', lang: 'en' as const, dreams: ['alpha beta gamma delta'] },
  { key: 'n-two', lang: 'sv' as const, dreams: ['en', 'två'] },
];
const call = (step: string, model = 'claude-haiku-5-5') => ({ step, model, input: 10, output: 5, cacheRead: 0, cacheWrite: 0, cost: 70 });
const round = (...questions: string[]) => ({ kind: 'round', line: null, image: null, questions: questions.map((question) => ({ kind: 'detail', question })), acknowledgement: null });
const SEQUENCE = [
  round('a question', 'another question', 'a third question'),
  { ...round('a later question'), acknowledgement: 'an acknowledgement' },
  { kind: 'readings', line: null, image: null },
];
const QUESTIONS = ['first reflective?', 'second reflective?', 'third reflective?'];

interface Seen {
  route: Route;
  body: Record<string, unknown>;
}

/** A fake server: the routes as the real one answers them, every request kept. */
function fake(over: Partial<Record<Route, (body: Record<string, unknown>, n: number) => Reply>> = {}) {
  const seen: Seen[] = [];
  const send = async (route: Route, body: unknown): Promise<Reply> => {
    const b = JSON.parse(JSON.stringify(body)) as Record<string, unknown>;
    seen.push({ route, body: b });
    const n = seen.filter((s) => s.route === route).length;
    const custom = over[route]?.(b, n);
    if (custom !== undefined) return custom;
    const ok = (json: unknown): Reply => ({ status: 200, body: json, ms: 3 });
    if (route === 'mirror') return ok({ dreams: b['dreams'], usage: [call('mirror')] });
    if (route === 'opening') {
      const turns = b['turns'] as unknown[];
      return ok({ next: SEQUENCE[turns.length], usage: [call('opening')], state: { at: turns.length } });
    }
    if (route === 'reading') return ok({ readings: [{ lens: 1, text: 'a reading', kind: 'reading', why: 'a why' }], usage: [call('readings'), call('readings')] });
    if (route === 'questions') return ok({ questions: QUESTIONS, usage: [call('questions')] });
    return ok({ reflection: { text: 'a reflection', quotes: [] }, left_out: false, usage: [call('reflection')] });
  };
  return { seen, send };
}

function deps(send: NightDeps['send'], over: Partial<NightDeps> = {}) {
  const saved: [string, string, unknown][] = [];
  const d: NightDeps = {
    send,
    nights,
    scripted,
    setup: 'B',
    expected: () => 'claude-haiku-5-5',
    seed: 100,
    save: (night, name, value) => saved.push([night, name, value]),
    ...over,
  };
  return { d, saved };
}

function logged(): { lines: string[]; restore: () => void } {
  const lines: string[] = [];
  return { lines, restore: setSink((l) => lines.push(l)) };
}

test('a night: mirror, rounds, reading, reflection, questions, answer, saved', async () => {
  const server = fake();
  const { d, saved } = deps(server.send);
  const log = logged();
  const result = await runNights({ ...d, only: ['n-one'] });
  log.restore();
  assert.deepEqual(result, { nights: 1, failed: 0, mismatched: 0 });
  assert.deepEqual(server.seen.map((s) => s.route), ['mirror', ...Array<string>(3).fill('opening'), 'reading', 'reflection', 'questions', 'reflection']);
  assert.deepEqual(saved.map(([, name]) => name), ['mirror', 'opening-1', 'opening-2', 'opening-3', 'reading', 'reflection', 'questions', 'reflection-answer', 'summary']);
  assert.ok(saved.every(([night]) => night === 'n-one'));
});

test("each turn is answered from the script, a round as sent", async () => {
  const server = fake();
  await runNights({ ...deps(server.send).d, only: ['n-one'] });
  const last = server.seen.filter((s) => s.route === 'opening').at(-1)?.body['turns'] as Record<string, unknown>[];
  assert.deepEqual(last, [
    {
      kind: 'round',
      questions: [
        { n: 1, kind: 'detail', question: 'a question' },
        { n: 2, kind: 'detail', question: 'another question' },
        { n: 3, kind: 'detail', question: 'a third question' },
      ],
      acknowledgement: null,
      answer: 'first answer',
    },
    { kind: 'round', questions: [{ n: 1, kind: 'detail', question: 'a later question' }], acknowledgement: 'an acknowledgement', answer: 'second answer' },
  ]);
});

test('the last scripted round answers any more', async () => {
  const server = fake();
  await runNights({ ...deps(server.send).d, only: ['n-two'] });
  const last = server.seen.filter((s) => s.route === 'opening').at(-1)?.body['turns'] as { kind: string; answer: string }[];
  assert.deepEqual(last.filter((t) => t.kind === 'round').map((t) => t.answer), ['qa', 'qa']);
});

test('the state comes back as given; seed and keys stay', async () => {
  const server = fake();
  await runNights({ ...deps(server.send).d, only: ['n-one'] });
  const opening = server.seen.filter((s) => s.route === 'opening').map((s) => s.body);
  assert.equal('state' in (opening[0] ?? {}), false);
  assert.deepEqual(opening[2]?.['state'], { at: 1 });
  assert.deepEqual(Object.keys(opening[2] ?? {}).sort(), ['dreams', 'kept', 'lang', 'seed', 'state', 'turns']);
  const reading = server.seen.find((s) => s.route === 'reading')?.body ?? {};
  assert.deepEqual(Object.keys(reading).sort(), ['dreams', 'kept', 'lang', 'seed', 'state', 'turns']);
  assert.deepEqual(reading['state'], { at: 2 });
  const seeds = new Set(server.seen.filter((s) => s.route === 'opening' || s.route === 'reading').map((s) => s.body['seed']));
  assert.deepEqual([...seeds], [100]);
  assert.deepEqual(reading['kept'], []);
});

// D201 (question 31): the reflection's request carries the inventory words the opening's state kept.
test("the reflection's inventory: the state's images' words", async () => {
  const state = { images: [{ word: 'a door', dream: 1 }, { word: 'a boat', dream: 2 }, { word: '', dream: 1 }], at: 6 };
  const kept = fake({ reading: () => ({ status: 200, body: { readings: [], band: {}, usage: [] }, ms: 1 }) });
  await runNights({ ...deps(kept.send).d, only: ['n-one'] });
  assert.deepEqual(kept.seen.find((x) => x.route === 'reflection')?.body['inventory'], []);
  const server = fake({ opening: (b) => ((b['turns'] as unknown[]).length < 2 ? (undefined as never) : { status: 200, body: { next: { kind: 'readings' }, usage: [], state }, ms: 1 }) });
  await runNights({ ...deps(server.send).d, only: ['n-one'] });
  for (const route of ['reflection', 'questions'] as const) assert.deepEqual(server.seen.find((x) => x.route === route)?.body['inventory'], ['a door', 'a boat'], route);
});

test('the seed differs from one night to the next', async () => {
  const server = fake();
  await runNights({ ...deps(server.send).d });
  const seeds = server.seen.filter((s) => s.route === 'reading').map((s) => s.body['seed']);
  assert.deepEqual(seeds, [100, 101]);
});

test("the mirror's splits cut the recording as the phone does", async () => {
  const server = fake({ mirror: (b) => ({ status: 200, body: { dreams: b['dreams'], splits: [{ recording: 0, starts: ['gamma', 'nowhere'] }], usage: [] }, ms: 1 }) });
  await runNights({ ...deps(server.send).d, only: ['n-one'] });
  assert.deepEqual(server.seen.find((s) => s.route === 'opening')?.body['dreams'], ['alpha beta', 'gamma delta']);
  assert.deepEqual(cut('one two three', ['two', 'three']), ['one', 'two', 'three']);
  assert.deepEqual(cut('one two', ['zero']), ['one two']);
  assert.deepEqual(cut('one two', ['one']), ['one two']);
});

test('the reflection takes the readings, kind and no more', async () => {
  const server = fake({
    reading: () => ({ status: 200, body: { readings: [{ lens: 2, text: 'r', kind: 'reading', why: 'w' }, { lens: 9, text: 'a', kind: 'decline', why: 'v' }], usage: [] }, ms: 1 }),
  });
  await runNights({ ...deps(server.send).d, only: ['n-one'] });
  const body = server.seen.find((s) => s.route === 'reflection')?.body ?? {};
  assert.deepEqual(body, {
    read: true,
    lang: 'en',
    dreams: ['alpha beta gamma delta'],
    writes: ['a write'],
    from: 0,
    responses: [],
    inventory: [],
    readings: [{ lens: 2, text: 'r', kind: 'reading' }, { lens: 9, text: 'a', kind: 'decline' }],
    marks: [],
    quoted: [],
  });
});

test('the questions follow the reflection, nothing of an earlier night', async () => {
  const server = fake();
  await runNights({ ...deps(server.send).d, only: ['n-one'] });
  const body = server.seen.find((s) => s.route === 'questions')?.body ?? {};
  assert.deepEqual(body, {
    lang: 'en',
    dreams: ['alpha beta gamma delta'],
    readings: [{ lens: 1, text: 'a reading', kind: 'reading' }],
    writes: ['a write'],
    reflection: 'a reflection',
    inventory: [],
    grounding_offered: false,
  });
});

test('the plain possibility is due until a turn marks grounding', async () => {
  const due = async (first: boolean, asked: boolean): Promise<unknown> => {
    const server = fake({
      reflection: () => ({ status: 200, body: { reflection: { text: 'a reflection', quotes: [] }, left_out: false, grounding: first, usage: [] }, ms: 1 }),
      questions: () => ({ status: 200, body: { questions: QUESTIONS, grounding: asked, usage: [] }, ms: 1 }),
    });
    await runNights({ ...deps(server.send).d, only: ['n-one'] });
    return server.seen.filter((s) => s.route === 'reflection').at(-1)?.body?.['grounding_due'];
  };
  assert.equal(await due(false, false), true);
  assert.equal(await due(true, false), false, 'the first response marked it');
  assert.equal(await due(false, true), false, 'the questions marked it');
});

test('the readings go back with their hidden concepts', async () => {
  const server = fake({ reading: () => ({ status: 200, body: { readings: [{ lens: 1, text: 'a reading', kind: 'reading', concepts: ['a name'] }], usage: [] }, ms: 1 }) });
  await runNights({ ...deps(server.send).d, only: ['n-one'] });
  const body = server.seen.find((s) => s.route === 'questions')?.body ?? {};
  assert.deepEqual((body['readings'] as { concepts: string[] }[])[0]?.concepts, ['a name']);
});

test('the write answering them is answered with the conversation', async () => {
  const server = fake();
  await runNights({ ...deps(server.send).d, only: ['n-one'] });
  const body = server.seen.filter((s) => s.route === 'reflection').at(-1)?.body ?? {};
  assert.deepEqual([body['writes'], body['from'], body['responses'], body['questions']], [['a write', 'a reflective answer'], 1, ['a reflection'], QUESTIONS]);
  assert.equal(server.seen.filter((s) => s.route === 'reflection').length, 2);
});

test('questions left out: night done; a refused route fails it', async () => {
  const none = fake({ questions: () => ({ status: 200, body: { questions: null, usage: [] }, ms: 1 }) });
  const { d, saved } = deps(none.send);
  const log = logged();
  assert.deepEqual(await runNights({ ...d, only: ['n-one'] }), { nights: 1, failed: 0, mismatched: 0 });
  log.restore();
  assert.equal(none.seen.filter((s) => s.route === 'reflection').length, 1);
  assert.equal((saved.find(([, name]) => name === 'summary')?.[2] as { done: boolean }).done, true);
  const bad = fake({ questions: () => ({ status: 502, body: null, ms: 1 }) });
  const l2 = logged();
  assert.equal((await runNights({ ...deps(bad.send).d, only: ['n-one'] })).failed, 1);
  l2.restore();
  assert.ok(l2.lines.includes('routeFailed 4 0 502'));
  // One to three questions are a set; none or four are not (message 73).
  for (const [questions, failed] of [[['one'], 0], [['one', 'two'], 0], [[], 1], [['a', 'b', 'c', 'd'], 1], [['one', ' '], 1]] as const) {
    const odd = fake({ questions: () => ({ status: 200, body: { questions, usage: [] }, ms: 1 }) });
    const l3 = logged();
    assert.equal((await runNights({ ...deps(odd.send).d, only: ['n-one'] })).failed, failed, JSON.stringify(questions));
    l3.restore();
  }
});

test('a night showing no reading asks no reflective questions', async () => {
  const server = fake({ reading: () => ({ status: 200, body: { readings: [{ lens: 1, text: 'a decline', kind: 'decline', why: 'w' }], band: {}, usage: [] }, ms: 1 }) });
  assert.equal((await runNights({ ...deps(server.send).d, only: ['n-one'] })).failed, 0);
  assert.deepEqual(server.seen.filter((s) => s.route === 'questions'), []);
  assert.equal(server.seen.filter((s) => s.route === 'reflection').length, 1);
});

test('no reflection shown: none sent on, none in the conversation', async () => {
  const server = fake({ reflection: () => ({ status: 200, body: { reflection: null, left_out: false, usage: [] }, ms: 1 }) });
  await runNights({ ...deps(server.send).d, only: ['n-one'] });
  assert.equal(server.seen.find((s) => s.route === 'questions')?.body['reflection'], null);
  assert.deepEqual(server.seen.filter((s) => s.route === 'reflection').at(-1)?.body['responses'], []);
});

test('a failed route stops its night; the next goes on', async () => {
  const server = fake({ opening: (_b, n) => (n === 2 ? { status: 502, body: null, ms: 9 } : (undefined as never)) });
  const { d, saved } = deps(server.send);
  const log = logged();
  const result = await runNights(d);
  log.restore();
  assert.deepEqual(result, { nights: 2, failed: 1, mismatched: 0 });
  assert.ok(!server.seen.some((s) => s.route === 'reading' && s.body['lang'] === 'en'));
  assert.ok(server.seen.some((s) => s.route === 'reflection' && s.body['lang'] === 'sv'));
  assert.ok(log.lines.some((l) => l === 'routeFailed 1 0 502'));
  const summary = saved.find(([night, name]) => night === 'n-one' && name === 'summary')?.[2] as { done: boolean };
  assert.equal(summary.done, false);
});

// The diagnosis files each route's server lines when the route is saved: the route's own lines come first.
test("a route's own lines are logged before it is saved", async () => {
  const server = fake({ reflection: () => ({ status: 502, body: null, ms: 1 }) });
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  const at: Record<string, string[]> = {};
  const { d } = deps(server.send, { save: (_night, name) => void (at[name] = [...lines]) });
  await runNights({ ...d, only: ['n-one'] });
  restore();
  assert.ok(at['reading']?.some((l) => l.startsWith('scriptStep ')));
  assert.ok(at['reflection']?.includes('routeFailed 3 0 502'), String(at['reflection']));
});

test('an opening that never reaches the readings stops at twelve turns', async () => {
  const server = fake({ opening: () => ({ status: 200, body: { next: round('q'), usage: [] }, ms: 1 }) });
  const log = logged();
  const result = await runNights({ ...deps(server.send).d, only: ['n-one'] });
  log.restore();
  assert.equal(result.failed, 1);
  assert.equal(server.seen.filter((s) => s.route === 'opening').length, 12);
  assert.ok(!server.seen.some((s) => s.route === 'reading'));
});

test('the calls are counted in the summary and the log', async () => {
  const server = fake();
  const { d, saved } = deps(server.send);
  const log = logged();
  await runNights({ ...d, only: ['n-one'] });
  log.restore();
  const summary = saved.find(([, name]) => name === 'summary')?.[2] as { calls: number; input: number; output: number; cost: number; done: boolean; setup: string };
  assert.deepEqual([summary.calls, summary.input, summary.output, summary.cost, summary.done, summary.setup], [9, 90, 45, 630, true, 'B']);
  assert.ok(log.lines.every((l) => /^[A-Za-z]+( -?\d+)*$/.test(l)), log.lines.join('|'));
  assert.ok(log.lines.some((l) => l.startsWith('scriptStep ')));
  assert.ok(log.lines.some((l) => l === 'scriptEnd 1 0'));
  const text = JSON.stringify(log.lines);
  for (const word of ['alpha', 'lamp', 'write']) assert.equal(text.includes(word), false);
});

test("a call by a model the setup lacks is reported", async () => {
  const server = fake({ mirror: (b) => ({ status: 200, body: { dreams: b['dreams'], usage: [call('mirror', 'claude-opus-5-5')] }, ms: 1 }) });
  const { d, saved } = deps(server.send);
  const log = logged();
  const result = await runNights({ ...d, only: ['n-one'] });
  log.restore();
  assert.deepEqual(result, { nights: 1, failed: 0, mismatched: 1 });
  const summary = saved.find(([, name]) => name === 'summary')?.[2] as { mismatched: { step: string; model: string; expected: string }[] };
  assert.deepEqual(summary.mismatched, [{ step: 'mirror', model: 'claude-opus-5-5', expected: 'claude-haiku-5-5' }]);
});

test('a night with no script is refused before any request', async () => {
  const server = fake();
  await assert.rejects(runNights({ ...deps(server.send).d, scripted: { 'n-one': scripted['n-one'] } }), /no-script/);
  assert.deepEqual(server.seen, []);
});

test('the scripts of the real nights are whole', () => {
  const json = JSON.parse(readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8')) as { nights: { key: string }[]; scripted: unknown };
  const all = scriptedOf(json.scripted);
  assert.deepEqual(Object.keys(all).sort(), json.nights.map((n) => n.key).sort());
});

test('a script with a blank answer is refused', () => {
  const blank = { x: { answers: { ...scripted['n-one'].answers, reflective: ' ' }, writes: ['w'] } };
  assert.throws(() => scriptedOf(blank), /no-script/);
  assert.deepEqual(Object.keys(scriptedOf({ x: { answers: scripted['n-one'].answers, writes: ['w'] } })['x']?.answers ?? {}), ['rounds', 'reflective'], 'no bridge answer');
  assert.throws(() => scriptedOf({ x: { answers: scripted['n-one'].answers, writes: [] } }), /no-script/);
  assert.throws(() => scriptedOf({ x: { answers: { ...scripted['n-one'].answers, rounds: [] }, writes: ['w'] } }), /no-script/);
  assert.throws(() => scriptedOf({ x: { answers: { ...scripted['n-one'].answers, reflective: '' }, writes: ['w'] } }), /no-script/);
});

test("the key is the define file's, sent only as a bearer", async () => {
  assert.equal(keyFrom('{"BETA_KEY": "k-1", "OTHER": "x"}'), 'k-1');
  assert.throws(() => keyFrom('{"OTHER": "x"}'), /^Error: no-key$/);
  assert.throws(() => keyFrom('not json'), /^Error: no-key$/);
  const sent: { url: string; init: RequestInit }[] = [];
  const fakeFetch = (async (url: string, init: RequestInit) => {
    sent.push({ url, init });
    return new Response(JSON.stringify({ ok: 1 }), { status: 200 });
  }) as unknown as typeof fetch;
  const send = makeSend('https://example.test/', 'k-1', fakeFetch);
  const reply = await send('opening', { lang: 'en' });
  assert.deepEqual([reply.status, reply.body], [200, { ok: 1 }]);
  assert.equal(sent[0]?.url, 'https://example.test/opening');
  assert.equal(sent[0]?.init.method, 'POST');
  assert.deepEqual(Object.keys(sent[0]?.init.headers as object).sort(), ['authorization', 'content-type']);
  assert.equal((sent[0]?.init.headers as Record<string, string>)['authorization'], 'Bearer k-1');
  assert.equal(sent[0]?.init.body, '{"lang":"en"}');
});

test('a reply that is not json is a failed route', async () => {
  const fakeFetch = (async () => new Response('<html>words</html>', { status: 502 })) as unknown as typeof fetch;
  const reply = await makeSend('https://example.test/', 'k', fakeFetch)('reading', {});
  assert.deepEqual([reply.status, reply.body], [502, null]);
});

test('no answer: the error named by kind and code', async () => {
  const refused = Object.assign(new TypeError('fetch failed with words'), { cause: Object.assign(new Error('inner words'), { code: 'UND_ERR_SOCKET' }) });
  const failing = (async () => {
    throw refused;
  }) as unknown as typeof fetch;
  const reply = await makeSend('https://example.test/', 'k', failing)('reading', {});
  assert.deepEqual([reply.status, reply.body, reply.error], [0, null, 'TypeError UND_ERR_SOCKET']);
  const timed = (async () => {
    throw new DOMException('too long', 'TimeoutError');
  }) as unknown as typeof fetch;
  assert.equal((await makeSend('https://example.test/', 'k', timed)('reading', {})).error, 'TimeoutError');
  const bare = (async () => {
    throw 'a string';
  }) as unknown as typeof fetch;
  assert.equal((await makeSend('https://example.test/', 'k', bare)('reading', {})).error, 'unknown');
});

// D199 (owner): a connection error alone (never a server answer) is tried once more after 5 s and logged, so a flaky
// network does not spoil a run.
const failWith = (name: string, code?: string): Error =>
  Object.assign(new (name === 'TypeError' ? TypeError : Error)('words that must not travel'), code === undefined ? {} : { cause: Object.assign(new Error('inner'), { code }) });
function flaky(steps: (Error | Response)[]) {
  const urls: string[] = [];
  const pauses: number[] = [];
  const fetchFn = (async (url: string) => {
    urls.push(url);
    const next = steps.shift();
    if (next === undefined) throw new Error('unscripted');
    if (next instanceof Error) throw next;
    return next;
  }) as unknown as typeof fetch;
  return { urls, pauses, send: makeSend('https://example.test/', 'k', fetchFn, async (ms) => void pauses.push(ms)) };
}

test('a connection error is tried once more, and logged', async () => {
  for (const code of ['UND_ERR_CONNECT_TIMEOUT', 'ECONNRESET', 'UND_ERR_SOCKET']) {
    const f = flaky([failWith('TypeError', code), new Response('{"ok":1}', { status: 200 })]);
    const log = logged();
    const reply = await f.send('opening', { lang: 'en' });
    log.restore();
    assert.deepEqual([reply.status, reply.body], [200, { ok: 1 }], code);
    assert.deepEqual(f.pauses, [5000], code);
    assert.equal(f.urls.length, 2, code);
    assert.deepEqual(log.lines, ['connectionRetry 1'], code);
  }
});

test('a second connection error fails the route', async () => {
  const f = flaky([failWith('TypeError', 'UND_ERR_CONNECT_TIMEOUT'), failWith('TypeError', 'UND_ERR_CONNECT_TIMEOUT')]);
  const log = logged();
  const reply = await f.send('mirror', {});
  log.restore();
  assert.deepEqual([reply.status, reply.error], [0, 'TypeError UND_ERR_CONNECT_TIMEOUT']);
  assert.equal(f.urls.length, 2);
  assert.deepEqual(log.lines, ['connectionRetry 0']);
});

test('an answer or a timeout is never retried', async () => {
  for (const status of [400, 429, 502, 504]) {
    const f = flaky([new Response('{}', { status })]);
    assert.equal((await f.send('reading', {})).status, status);
    assert.equal(f.urls.length, 1, String(status));
  }
  const other: Error[] = [new DOMException('too long', 'TimeoutError') as unknown as Error, failWith('Error'), failWith('TypeError', 'ENOTAKNOWNCODE'), failWith('TypeError')];
  for (const failure of other) {
    const f = flaky([failure]);
    const log = logged();
    assert.equal((await f.send('reading', {})).status, 0);
    log.restore();
    assert.equal(f.urls.length, 1);
    assert.deepEqual([f.pauses, log.lines], [[], []]);
  }
});

test('the retry sends the same request', async () => {
  const bodies: string[] = [];
  const fetchFn = (async (_url: string, init: RequestInit) => {
    bodies.push(String(init.body));
    if (bodies.length === 1) throw failWith('TypeError', 'ECONNRESET');
    return new Response('{}', { status: 200 });
  }) as unknown as typeof fetch;
  const log = logged();
  await makeSend('https://example.test/', 'k', fetchFn, async () => {})('opening', { lang: 'en', x: [1] });
  log.restore();
  assert.deepEqual(bodies, ['{"lang":"en","x":[1]}', '{"lang":"en","x":[1]}']);
});

test('a route with no answer saves its error beside the status', async () => {
  const server = fake();
  const send = async (route: Route, body: unknown): Promise<Reply> =>
    route === 'reading' ? { status: 0, body: null, ms: 71000, error: 'TimeoutError' } : server.send(route, body);
  const { d, saved } = deps(send);
  const log = logged();
  await runNights({ ...d, only: ['n-one'] });
  log.restore();
  assert.deepEqual(saved.find(([, name]) => name === 'reading')?.[2], { status: 0, ms: 71000, body: null, error: 'TimeoutError' });
  assert.deepEqual(saved.find(([, name]) => name === 'mirror')?.[2], { status: 200, ms: 3, body: { dreams: ['alpha beta gamma delta'], usage: [call('mirror')] } });
});

test('the runner reads the key file; one folder to a night', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'night-'));
  const defines = join(dir, 'defines.json');
  writeFileSync(defines, '{"BETA_KEY": "k-9"}');
  const server = fake();
  const requests: string[] = [];
  const reach = {
    anthropicSend: async () => ({ status: 200, body: '' }),
    readKey: async () => 'x',
    fetch: (async (url: string, init: RequestInit) => {
      requests.push(url);
      const route = new URL(url).pathname.slice(1) as Route;
      const reply = await server.send(route, JSON.parse(init.body as string));
      // No usage: the real table's models are not the fake's.
      return new Response(JSON.stringify({ ...(reply.body as object), usage: [] }), { status: reply.status });
    }) as unknown as typeof fetch,
  };
  const out = join(dir, 'out');
  const log = logged();
  const code = await main(['night', '--live', '--server', 'https://example.test/', '--defines', defines, '--setup', 'B', '--nights', 'one-dream-sv', '--out', out], reach as never);
  log.restore();
  assert.equal(code, 0);
  assert.deepEqual(readdirSync(out), ['one-dream-sv']);
  assert.ok(readdirSync(join(out, 'one-dream-sv')).includes('summary.json'));
  assert.ok(requests[0]?.endsWith('/mirror'));
});

test('a night the fixtures do not hold is refused', async () => {
  const server = fake();
  await assert.rejects(runNights({ ...deps(server.send).d, only: ['n-three'] }), /no-night/);
  assert.deepEqual(server.seen, []);
});

test('any status but 200 fails the route, body or none', async () => {
  const server = fake({ mirror: () => ({ status: 500, body: { dreams: ['x'], usage: [] }, ms: 1 }) });
  const log = logged();
  const result = await runNights({ ...deps(server.send).d, only: ['n-one'] });
  log.restore();
  assert.equal(result.failed, 1);
  assert.deepEqual(server.seen.map((s) => s.route), ['mirror']);
});

test('a blank key in the define file is none', () => {
  assert.throws(() => keyFrom('{"BETA_KEY": " "}'), /^Error: no-key$/);
  assert.throws(() => keyFrom('{"BETA_KEY": 7}'), /^Error: no-key$/);
});

async function runner(extra: string[], usage: unknown[] = []): Promise<{ code: number | Error; out: string }> {
  const dir = mkdtempSync(join(tmpdir(), 'night-'));
  const defines = join(dir, 'defines.json');
  writeFileSync(defines, '{"BETA_KEY": "k-9"}');
  const server = fake();
  const reach = {
    anthropicSend: async () => ({ status: 200, body: '' }),
    readKey: async () => 'x',
    fetch: (async (url: string, init: RequestInit) => {
      const reply = await server.send(new URL(url).pathname.slice(1) as Route, JSON.parse(init.body as string));
      return new Response(JSON.stringify({ ...(reply.body as object), usage }), { status: reply.status });
    }) as unknown as typeof fetch,
  };
  const out = join(dir, 'out');
  const log = logged();
  try {
    const code = await main(['night', '--live', '--server', 'https://example.test/', '--defines', defines, '--out', out, '--nights', 'one-dream-sv', ...extra], reach as never);
    return { code, out };
  } catch (failure) {
    return { code: failure as Error, out };
  } finally {
    log.restore();
  }
}

test('the runner takes setup A, and refuses another', async () => {
  assert.equal((await runner(['--setup', 'A'])).code, 0);
  assert.match(String(((await runner(['--setup', 'C'])).code as Error).message), /no-setup/);
});

test('the runner refuses a seed that is not whole', async () => {
  for (const seed of ['x', '-1', '4294967296', '1.5']) assert.match(String(((await runner(['--seed', seed])).code as Error).message), /no-seed/);
  assert.equal((await runner(['--seed', '4294967295'])).code, 0);
});

test('the runner exits 1 on a model the setup lacks', async () => {
  const wrong = [{ step: 'mirror', model: 'stand-in', input: 1, output: 1, cacheRead: 0, cacheWrite: 0, cost: 1 }];
  const { code, out } = await runner([], wrong);
  assert.equal(code, 1);
  const summary = JSON.parse(readFileSync(join(out, 'one-dream-sv', 'summary.json'), 'utf8')) as { mismatched: unknown[] };
  assert.ok(summary.mismatched.length > 0);
});

// D197: N-check runs on Opus in Cohort 0 (provisional.ts), so the runner expects it there.
test('the runner expects N-check and U-check on Opus, not Haiku', async () => {
  for (const step of ['N-check', 'U-check']) {
    const use = (model: string) => [{ step, model, input: 1, output: 1, cacheRead: 0, cacheWrite: 0, cost: 1 }];
    assert.equal((await runner([], use('claude-opus-5-5'))).code, 0, step);
    assert.equal((await runner([], use('claude-haiku-5-5'))).code, 1, step);
  }
});

test('a fetch that throws is a failed route with no status', async () => {
  const thrown = (async () => {
    throw new Error('words that must not travel');
  }) as unknown as typeof fetch;
  const reply = await makeSend('https://example.test/', 'k', thrown)('opening', {});
  assert.deepEqual([reply.status, reply.body], [0, null]);
});
