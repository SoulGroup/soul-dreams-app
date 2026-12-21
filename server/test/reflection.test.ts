// The close's reflection (D171; the close; Q1): what a hand-over's request
// may hold, by a whitelist per kind of night, so nothing H8 excludes can
// arrive; the readings shuffled before the prompt; the stand-in, which
// numbers its placeholder and reads nothing else.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { READING_BODY_LIMIT } from '../src/reading.ts';
import {
  READ_KEYS,
  UNREAD_KEYS,
  marksOf,
  parseReflected,
  parseReflection,
  readingsOf,
  reflectNight,
  reflectionPrompt,
  shuffled,
  sitesOf,
  standInReflectionCaller,
} from '../src/reflection.ts';

const ZERO = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
const R = [
  { lens: 0, text: '[r0]', kind: 'reading' },
  { lens: 1, text: '[r1]', kind: 'reading' },
  { lens: 2, text: '[r2]', kind: 'reading' },
];
const site = (list: string, index: number, start = 0, end = 2) => ({ source: { list, index }, start, end });
const readNight = (over: Record<string, unknown> = {}) => ({
  lang: 'en',
  read: true,
  dreams: ['[d0]'],
  readings: R,
  marks: [],
  responses: ['[a0]'],
  writes: ['[w0]', '[w1]'],
  from: 1,
  quoted: [],
  inventory: [],
  ...over,
});
const unreadNight = (over: Record<string, unknown> = {}) => ({
  lang: 'sv',
  read: false,
  dreams: ['[d0]', '[d1]'],
  writes: ['[w0]'],
  from: 0,
  quoted: [],
  given: 2,
  inventory: [],
  ...over,
});
const body = (x: unknown): string => JSON.stringify(x);
const refused = (x: unknown, why = '') => assert.deepEqual(parseReflection(body(x)), { refused: 400 }, why || body(x));
const without = (x: Record<string, unknown>, key: string) => Object.fromEntries(Object.entries(x).filter(([k]) => k !== key));

test('a read night: each whitelisted key, parsed whole', () => {
  assert.deepEqual(READ_KEYS, ['dreams', 'from', 'inventory', 'lang', 'marks', 'quoted', 'read', 'readings', 'responses', 'writes']);
  assert.deepEqual(parseReflection(body(readNight())), { request: readNight() });
  const sv = readNight({ lang: 'sv', responses: [], from: 0 });
  assert.deepEqual(parseReflection(body(sv)), { request: sv });
});

test('an unread night: each whitelisted key, parsed whole', () => {
  assert.deepEqual(UNREAD_KEYS, ['dreams', 'from', 'given', 'inventory', 'lang', 'quoted', 'read', 'writes']);
  assert.deepEqual(parseReflection(body(unreadNight())), { request: unreadNight() });
});

// H8, H11, R4: what never reaches /reflection has no field to arrive by.
const FORBIDDEN = ['turns', 'stoodOut', 'waking', 'asked', 'press', 'band', 'before', 'name', 'date', 'id', 'close', 'series', 'given'];

test('a key outside the whitelist: 400, on either night', () => {
  for (const key of FORBIDDEN) {
    refused(readNight({ [key]: [] }), key);
    refused(unreadNight({ [key]: [] }), key);
    refused(readNight({ [key]: null }), key);
  }
});

test('an unread night carrying readings, marks or series: 400', () => {
  refused(unreadNight({ readings: R }));
  refused(unreadNight({ marks: [] }));
  refused(unreadNight({ series: null }));
  refused(unreadNight({ responses: [] }));
  refused(unreadNight({ returning: [] }));
  refused(unreadNight({ kept: [] }));
});

test('a whitelisted key missing: 400', () => {
  for (const key of READ_KEYS) refused(without(readNight(), key), key);
  for (const key of UNREAD_KEYS) refused(without(unreadNight(), key), key);
});

// Head's messages 66 and 73: a read night's write that answers the reflective questions carries them (one to three).
test('the questions a write answers: one to three, read night only', () => {
  const qs = ['Was it a way in, or out?', 'What was the bell to you?', 'Which room was it?'];
  const asked = readNight({ questions: qs });
  assert.deepEqual(parseReflection(body(asked)), { request: asked });
  for (const some of [qs.slice(0, 1), qs.slice(0, 2)]) assert.deepEqual(parseReflection(body(readNight({ questions: some }))), { request: readNight({ questions: some }) });
  assert.deepEqual(READ_KEYS.includes('questions' as never), false, 'optional: the keys every night sends stay as they were');
  for (const bad of [null, 'x', [], [...qs, 'a fourth?'], [1, 2, 3], ['a', ' ', 'c'], ['a', 'b', 3], ['a', 'b', 'c'.repeat(401)], { 0: 'a' }]) {
    refused(readNight({ questions: bad }), JSON.stringify(bad)?.slice(0, 30));
  }
  refused(unreadNight({ questions: qs }), 'an unread night has no reflective questions');
  refused(readNight({ questions: qs, extra: 1 }), 'no other key beside it');
  assert.equal('questions' in (parseReflection(body(readNight())) as { request: object }).request, false);
});

// D201, question 31: the night's inventory words arrive in the request, strings only.
test('the inventory: filled strings, empty where none was kept', () => {
  const words = readNight({ inventory: ['a door', 'a boat'] });
  assert.deepEqual(parseReflection(body(words)), { request: words });
  for (const bad of [null, 'a door', [1], [''], ['  '], [['a']], Array.from({ length: 201 }, () => 'x')]) {
    refused(readNight({ inventory: bad }), JSON.stringify(bad).slice(0, 20));
    refused(unreadNight({ inventory: bad }), JSON.stringify(bad).slice(0, 20));
  }
});

// Head's message 72: every write is answered, no cap and no count. The app's responses so far are the conversation.
test('responses: filled strings, at most as many as the writes', () => {
  const ok = readNight({ responses: ['[a0]', '[a1]'], writes: ['[w0]', '[w1]', '[w2]'], from: 2 });
  assert.deepEqual(parseReflection(body(ok)), { request: ok });
  const many = readNight({ responses: Array.from({ length: 9 }, (_, i) => `[a${i}]`), writes: Array.from({ length: 10 }, (_, i) => `[w${i}]`), from: 9 });
  assert.ok('request' in parseReflection(body(many)), 'no cap of three');
  for (const bad of [null, 'x', [1], [''], [' '], ['[a0]', '[a1]', '[a2]'], ['x'.repeat(4001)]]) refused(readNight({ responses: bad }), JSON.stringify(bad)?.slice(0, 20));
  refused(readNight({ given: 0 }), 'no count of reflections on a read night');
  refused(readNight({ series: null }), 'the series question retires');
});

// Head's message 72: the phone's match for what returns, and the kept sentences with Life Context on: optional keys.
test('returning and kept: optional keys, spoken dates, never ISO', () => {
  const returning = [{ word: 'a door', dates: ['4 March'] }];
  const kept = [{ text: 'My aunt died in September.', date: '3 December' }];
  const both = readNight({ returning, kept });
  assert.deepEqual(parseReflection(body(both)), { request: both });
  assert.deepEqual(parseReflection(body(readNight({ kept: [] }))), { request: readNight({ kept: [] }) });
  for (const key of ['returning', 'kept']) assert.equal(key in (parseReflection(body(readNight())) as { request: object }).request, false, key);
  for (const bad of [
    { returning: [{ word: 'a door', dates: ['2026-03-04'] }] },
    { returning: [{ word: 'a door' }] },
    { returning: 'x' },
    { kept: [{ text: 'x', date: '2026-12-03' }] },
    { kept: ['x'] },
    { kept: null },
  ]) refused(readNight(bad), JSON.stringify(bad));
});

test('read not true or false: 400', () => {
  for (const read of [undefined, null, 1, 'true']) refused(readNight({ read }));
  refused(readNight({ read: false }));
  refused(unreadNight({ read: true }));
});

test('a forbidden key nested inside: 400', () => {
  refused(readNight({ readings: [{ ...R[0], press: '[p]' }] }));
  refused(readNight({ quoted: [{ ...site('writes', 0), turns: [] }] }));
  refused(readNight({ quoted: [{ ...site('writes', 0), source: { list: 'writes', index: 0, kept: [] } }] }));
  refused(readNight({ marks: [{ reading: 0, start: 0, end: 1, before: [] }] }));
});

test('the body: JSON, an object, a language, dreams', () => {
  for (const b of ['', 'x', '[]', 'null', '7']) assert.deepEqual(parseReflection(b), { refused: 400 }, b);
  refused(readNight({ lang: 'de' }));
  for (const dreams of [[], ['[d]', ' '], ['[d]', 1], 'x']) refused(unreadNight({ dreams }));
});

test('given, an unread night only: 0, 1 or 2', () => {
  for (const given of [3, -1, 1.5, '1', null]) refused(unreadNight({ given }));
  for (const given of [0, 1, 2]) assert.ok('request' in parseReflection(body(unreadNight({ given }))));
});

test('writes: none, a blank one or not text: 400', () => {
  for (const writes of [[], ['[w]', ' \n '], ['[w]', 2], '[w]', null]) {
    refused(readNight({ writes, from: 0 }));
    refused(unreadNight({ writes, from: 0 }));
  }
});

test('from: a place inside the writes, or 400', () => {
  for (const from of [-1, 2, 1.5, '0', null]) refused(readNight({ from }));
  refused(unreadNight({ from: 1 }));
  assert.ok('request' in parseReflection(body(readNight({ from: 0 }))));
});

test('readings: none to three, never an arc', () => {
  const r = (kind: string) => ({ lens: 0, text: '[r]', kind });
  for (const ok of [[r('reading')], [r('decline')], [r('decline'), r('decline')], [r('reading'), r('decline'), r('reading')], []]) {
    assert.deepEqual(readingsOf(ok), ok, body(ok));
  }
  for (const bad of [
    [r('reading'), r('reading'), r('reading'), r('reading')],
    [r('arc')],
    [r('reading'), r('arc')],
    [r('other')],
    [{ lens: -1, text: '[r]', kind: 'reading' }],
    [{ lens: 0.5, text: '[r]', kind: 'reading' }],
    [{ lens: 0, text: ' ', kind: 'reading' }],
    [{ lens: 0, text: '[r]' }],
    [null],
    'x',
  ]) {
    assert.equal(readingsOf(bad), null, body(bad));
    refused(readNight({ readings: bad }));
  }
});

// Message 73: a reading may carry the names of the concepts it listed (hidden), for V's YOUR_CONCEPT floor.
test('a reading may carry its hidden concept names, filled and few', () => {
  const withNames = { lens: 0, text: '[r]', kind: 'reading', concepts: ['shadow', 'threshold'] };
  assert.deepEqual(readingsOf([withNames]), [withNames]);
  assert.deepEqual(readingsOf([{ ...withNames, concepts: [] }]), [{ ...withNames, concepts: [] }]);
  for (const bad of ['shadow', [1], [''], [' '], ['x'.repeat(201)], Array.from({ length: 41 }, () => 'x'), null]) {
    assert.equal(readingsOf([{ ...withNames, concepts: bad }]), null, body(bad).slice(0, 20));
  }
  assert.equal(readingsOf([{ ...withNames, why: 'x' }]), null, 'no other key beside concepts');
  const night = readNight({ readings: [withNames] });
  assert.deepEqual(parseReflection(body(night)), { request: night });
});

// Message 73: whether the plain possibility is due, an optional boolean of a read night.
test('grounding_due: an optional boolean, read night only', () => {
  for (const due of [true, false]) {
    const night = readNight({ grounding_due: due });
    assert.deepEqual(parseReflection(body(night)), { request: { ...readNight(), groundingDue: due } });
  }
  assert.equal('groundingDue' in (parseReflection(body(readNight())) as { request: object }).request, false);
  for (const bad of ['true', 1, null, [], {}]) refused(readNight({ grounding_due: bad }), JSON.stringify(bad));
  refused(unreadNight({ grounding_due: true }), 'an unread night has none');
  assert.equal(READ_KEYS.includes('grounding_due' as never), false, 'optional: the keys every night sends stay as they were');
});

test('marks: kept as a key, empty for now (Q10)', () => {
  refused(readNight({ marks: [{ reading: 0, start: 0, end: 2 }] }));
  refused(readNight({ marks: 'x' }));
  refused(readNight({ marks: null }));
});

test("a mark outside its reading's text, or on a decline: null", () => {
  const rs = [{ lens: 0, text: '[r0]', kind: 'reading' as const }, { lens: 1, text: '[dc]', kind: 'decline' as const }];
  assert.deepEqual(marksOf([{ reading: 0, start: 0, end: 4 }], rs), [{ reading: 0, start: 0, end: 4 }]);
  for (const m of [
    { reading: 0, start: 0, end: 5 },
    { reading: 0, start: -1, end: 2 },
    { reading: 0, start: 2, end: 2 },
    { reading: 0, start: 0.5, end: 2 },
    { reading: 2, start: 0, end: 1 },
    { reading: 1, start: 0, end: 1 },
    { reading: 0, start: 0, end: 1, more: 1 },
  ]) {
    assert.equal(marksOf([m], rs), null, body(m));
  }
});

test('quoted: sites inside what was sent', () => {
  const quoted = [site('dreams', 0, 0, 4), site('readings', 2, 1, 3), site('writes', 1)];
  assert.deepEqual(parseReflection(body(readNight({ quoted }))), { request: readNight({ quoted }) });
  const unread = [site('dreams', 1), site('writes', 0, 0, 4)];
  assert.deepEqual(parseReflection(body(unreadNight({ quoted: unread }))), { request: unreadNight({ quoted: unread }) });
});

test('a quoted site outside what was sent: 400', () => {
  for (const q of [
    site('dreams', 1),
    site('writes', 2),
    site('readings', 3),
    site('dreams', 0, 0, 5),
    site('dreams', 0, -1, 2),
    site('dreams', 0, 2, 1),
    site('dreams', 0, 0, 1.5),
    site('series', 0),
    site('turns', 0),
    { source: 'dreams', start: 0, end: 1 },
    'x',
  ]) {
    refused(readNight({ quoted: [q] }), body(q));
  }
  refused(unreadNight({ quoted: [site('readings', 0)] }));
  refused(readNight({ quoted: 'x' }));
});

test('a decline is never quotable', () => {
  const readings = [R[0], { lens: 1, text: '[dc]', kind: 'decline' }];
  refused(readNight({ readings, quoted: [site('readings', 1)] }));
  assert.deepEqual(sitesOf([site('readings', 1)], { readings: ['[r0]', null] }), null);
});

test('a body over the limit: 413, unread', () => {
  const at = body(unreadNight({ dreams: ['x'.repeat(READING_BODY_LIMIT - body(unreadNight({ dreams: [''] })).length)] }));
  assert.equal(at.length, READING_BODY_LIMIT);
  assert.ok('request' in parseReflection(at));
  assert.deepEqual(parseReflection(`${at} `), { refused: 413 });
});

const request = (x: unknown) => {
  const parsed = parseReflection(body(x));
  assert.ok('request' in parsed);
  return parsed.request;
};

test('the prompt: instructions first, the night last, whitelisted only', () => {
  const files = [{ name: 'U.md', text: 'one' }, { name: 'V.md', text: 'two' }];
  const unread = reflectionPrompt(files, request(unreadNight()), 0);
  // The inventory words stay with the server's floor: the prompt's tail never holds them.
  assert.deepEqual(unread.prompt, { fixed: ['one', 'two'], words: body(without(unreadNight(), 'inventory')) });
  const read = reflectionPrompt(files, request(readNight()), 0);
  assert.deepEqual(read.prompt.fixed, ['one', 'two']);
  assert.deepEqual(Object.keys(JSON.parse(read.prompt.words)), ['lang', 'read', 'dreams', 'readings', 'marks', 'writes', 'responses', 'from', 'quoted']);
  assert.ok(read.prompt.fixed.every((f) => !f.includes('[d0]') && !f.includes('[w0]')));
});

test("a decline never reaches the prompt's tail", () => {
  const readings = [R[0], { lens: 1, text: '[dc]', kind: 'decline' }, R[2]];
  for (let seed = 0; seed < 20; seed++) {
    const { prompt, order } = reflectionPrompt([], request(readNight({ readings })), seed);
    assert.ok(!prompt.words.includes('[dc]') && !prompt.words.includes('decline'));
    assert.deepEqual([...order].sort(), [0, 2]);
  }
  const none = reflectionPrompt([], request(readNight({ readings: [readings[1]] })), 0);
  assert.deepEqual(JSON.parse(none.prompt.words).readings, []);
});

test('the readings shuffled per seed, every order reachable', () => {
  const orders = new Set<string>();
  for (let seed = 0; seed < 200; seed++) {
    const { prompt, order } = reflectionPrompt([], request(readNight()), seed);
    assert.deepEqual(JSON.parse(prompt.words).readings, order.map((i) => R[i]));
    assert.deepEqual(reflectionPrompt([], request(readNight()), seed).order, order);
    orders.add(order.join());
  }
  assert.equal(orders.size, 6);
  assert.deepEqual(shuffled([], 3), []);
  assert.deepEqual([...shuffled([5, 6, 7, 8], 9)].sort(), [5, 6, 7, 8]);
});

test('a quoted reading points at its shuffled place', () => {
  const quoted = [site('readings', 0), site('writes', 0)];
  for (let seed = 0; seed < 20; seed++) {
    const { prompt, order } = reflectionPrompt([], request(readNight({ quoted })), seed);
    const sent = JSON.parse(prompt.words).quoted;
    assert.deepEqual(sent, [site('readings', order.indexOf(0)), site('writes', 0)]);
  }
});

test("the model's answer: a reflection, the empty case, or unreadable", () => {
  const req = request(readNight());
  const a = (reflection: unknown) => body({ reflection });
  assert.deepEqual(parseReflected(a({ text: '[t]', quotes: [] }), req, [0, 1, 2]), { text: '[t]', quotes: [] });
  assert.equal(parseReflected(a(null), req, [0, 1, 2]), null);
  const q = [site('writes', 1), site('dreams', 0)];
  assert.deepEqual(parseReflected(a({ text: '[t]', quotes: q }), req, [0, 1, 2]), { text: '[t]', quotes: q });
  for (const text of [
    'x',
    '[]',
    body({ reflection: null, more: 1 }),
    a('x'),
    a({ text: ' ', quotes: [] }),
    a({ text: '[t]' }),
    a({ text: '[t]', quotes: 'x' }),
    a({ text: '[t]', quotes: [], more: 1 }),
    a({ text: '[t]', quotes: [site('writes', 2)] }),
    a({ text: '[t]', quotes: [site('readings', 3)] }),
  ]) {
    assert.equal(parseReflected(text, req, [0, 1, 2]), undefined, text);
  }
});

test("a quoted reading in the answer returns in request order", () => {
  const req = request(readNight());
  const a = body({ reflection: { text: '[t]', quotes: [site('readings', 0)] } });
  assert.deepEqual(parseReflected(a, req, [2, 0, 1])?.quotes, [site('readings', 2)]);
  assert.deepEqual(parseReflected(a, req, [1, 2, 0])?.quotes, [site('readings', 1)]);
  assert.equal(parseReflected(body({ reflection: { text: '[t]', quotes: [site('readings', 2)] } }), req, [1, 0]), undefined);
});

const reflectionCall = { step: 'reflection' as const, model: 'stand-in-reflection' as const, cost: 0, ...ZERO };

test('a hand-over reflected: the reflection step, its prompt, one call', async () => {
  const seen: unknown[] = [];
  const req = request(readNight());
  const got = await reflectNight([{ name: 'U.md', text: 'one' }], req, async (step, p) => {
    seen.push([step, p]);
    return { text: body({ reflection: { text: '[t]', quotes: [] } }), call: reflectionCall };
  }, 7);
  assert.deepEqual(seen, [['reflection', reflectionPrompt([{ name: 'U.md', text: 'one' }], req, 7).prompt]]);
  assert.deepEqual(got, { reflection: { text: '[t]', quotes: [] }, usage: [reflectionCall] });
});

test('an answer not of the shape fails the hand-over', async () => {
  for (const text of ['x', body({ reflection: { text: '' , quotes: [] } })]) {
    const ask = async () => ({ text, call: reflectionCall });
    await assert.rejects(reflectNight([], request(unreadNight()), ask), { message: 'reflection-unreadable' }, text);
  }
});

test('each call shuffles with a seed of its own', async () => {
  const orders = new Set<string>();
  for (let i = 0; i < 40; i++) {
    await reflectNight([], request(readNight()), async (_step, p) => {
      orders.add(JSON.parse(p.words).readings.map((r: { text: string }) => r.text).join());
      return { text: body({ reflection: null }), call: reflectionCall };
    });
  }
  assert.ok(orders.size > 1);
});

test('the stand-in: reflection n, marked, nothing else read', async () => {
  const choice = { model: 'stand-in-reflection' } as const;
  for (const given of [0, 1, 2] as const) {
    const one = await standInReflectionCaller(choice, { fixed: ['x'], words: body(readNight({ responses: Array.from({ length: given }, () => '[a]') })) }, false);
    const text = body({ reflection: { text: `[STAND-IN · reflection ${given + 1}]`, quotes: [] } });
    assert.deepEqual(one, { text, usage: ZERO });
    const other = unreadNight({ given, dreams: ['[other]'], writes: ['[other]'] });
    assert.deepEqual(await standInReflectionCaller(choice, { fixed: [], words: body(other) }, true), one);
  }
  // An unread night counts its reflections given; a read night counts the responses, with no cap (message 72).
  const many = await standInReflectionCaller(choice, { fixed: [], words: body(readNight({ responses: Array.from({ length: 7 }, () => '[a]') })) }, false);
  assert.deepEqual(JSON.parse(many.text), { reflection: { text: '[STAND-IN · reflection 8]', quotes: [] } });
  for (const words of ['x', '[]', body({ given: -1 }), body({ given: 'x' }), body({})]) {
    await assert.rejects(standInReflectionCaller(choice, { fixed: [], words }, false), words);
  }
});
