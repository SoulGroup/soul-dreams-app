// The readings' request and the stand-in model (head's message 33; D134):
// what a request may hold, and the fixed placeholder readings the stand-in
// gives for every night, reading nothing of it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { STAND_IN_TEXT } from '../src/models.ts';
import {
  READING_BODY_LIMIT,
  STAND_IN_BAND,
  STAND_IN_READINGS,
  parseReading,
  parseReadings,
  promptFor,
  readNight,
} from '../src/reading.ts';

const night = (over: Record<string, unknown> = {}): string => JSON.stringify({ lang: 'en', dreams: ['a', 'b'], ...over });

test('a night: its language, dreams, and kept sentences when sent', () => {
  assert.deepEqual(parseReading(night()), { request: { lang: 'en', dreams: ['a', 'b'], kept: [] } });
  const kept = [{ text: 'c', date: '3 December' }];
  assert.deepEqual(parseReading(night({ lang: 'sv', kept })), {
    request: { lang: 'sv', dreams: ['a', 'b'], kept },
  });
  // Head's message 72: the phone's match for what returns comes with the night, as on the opening.
  const returning = [{ word: 'fox', dates: ['31 January'] }];
  assert.deepEqual(parseReading(night({ returning })), { request: { lang: 'en', dreams: ['a', 'b'], kept: [], returning } });
  assert.deepEqual(parseReading(night({ kept: [] })), { request: { lang: 'en', dreams: ['a', 'b'], kept: [] } });
});

test('anything else: 400', () => {
  for (const body of [
    '',
    'not json',
    '[]',
    'null',
    JSON.stringify({ dreams: ['a'] }),
    JSON.stringify({ lang: 'en' }),
    night({ lang: 'de' }),
    night({ dreams: [] }),
    night({ dreams: 'a' }),
    night({ dreams: ['a', 1] }),
    night({ dreams: ['a', ' \n '] }),
    night({ kept: 'c' }),
    night({ kept: ['c', 2] }),
    night({ kept: ['c'] }),
    night({ kept: [{ text: 'c', date: '2026-12-03' }] }),
    night({ kept: [{ text: 'c' }] }),
    night({ kept: null }),
    night({ returning: [{ word: 'fox', dates: ['2026-01-31'] }] }),
    night({ returning: [{ word: 'fox' }] }),
    night({ returning: 'x' }),
    night({ id: 'x' }),
  ]) {
    assert.deepEqual(parseReading(body), { refused: 400 }, body);
  }
});

test('a body over the limit: 413, unread', () => {
  const at = night({ dreams: ['a'.repeat(READING_BODY_LIMIT - night({ dreams: [''] }).length)] });
  assert.equal(at.length, READING_BODY_LIMIT);
  assert.ok('request' in parseReading(at));
  assert.deepEqual(parseReading(`${at} `), { refused: 413 });
});

test('the limit counts characters, not bytes', () => {
  const at = night({ dreams: ['å'.repeat(READING_BODY_LIMIT - night({ dreams: [''] }).length)] });
  assert.equal(at.length, READING_BODY_LIMIT);
  assert.ok(Buffer.byteLength(at) > READING_BODY_LIMIT);
  assert.ok('request' in parseReading(at));
});

test("the prompt: the instructions first, in their order; the night last", () => {
  const request = { lang: 'sv' as const, dreams: ['Ett hus.'], kept: [{ text: 'En mening.', date: '3 december' }] };
  const p = promptFor([{ name: 'a.md', text: 'one' }, { name: 'b.md', text: 'two' }], request);
  assert.deepEqual(p.fixed, ['one', 'two']);
  assert.equal(p.words, JSON.stringify(request));
  // Nothing of the night in the fixed, cacheable part.
  assert.ok(p.fixed.every((f) => !f.includes('Ett hus') && !f.includes('En mening')));
});

// The band (D171; the close): the press and the series question, fixed
// with the readings in one answer; each may be absent (null).
const BAND = { press: '[p]', series: { lens: 1, text: '[s]' } };

test("the model's answer: one to three whole readings, or null", () => {
  const r = (n: number) => Array.from({ length: n }, (_, i) => ({ lens: i, text: '[x]' }));
  const a = (readings: unknown, band: unknown = BAND) => JSON.stringify({ readings, band });
  assert.deepEqual(parseReadings(a(r(1))), { readings: r(1), band: BAND });
  assert.deepEqual(parseReadings(a(r(3))), { readings: r(3), band: BAND });
  for (const text of [
    'not json',
    '[]',
    a([]),
    a(r(4)),
    a([{ lens: -1, text: '[x]' }]),
    a([{ lens: 1.5, text: '[x]' }]),
    a([{ lens: 1, text: '' }]),
    a([{ lens: 1, text: 7 }]),
    a([null]),
    a('x'),
    a([{ lens: 1, text: '[x]', more: 1 }]),
    JSON.stringify({ readings: r(1), band: BAND, more: 1 }),
  ]) {
    assert.equal(parseReadings(text), null, text);
  }
});

test("the band: a press or null, a series question or null", () => {
  const a = (band: unknown) => JSON.stringify({ readings: [{ lens: 0, text: '[x]' }], band });
  const one = [{ lens: 0, text: '[x]' }];
  for (const band of [
    BAND,
    { press: null, series: null },
    { press: '[p]', series: null },
    { press: null, series: { lens: 0, text: '[s]' } },
  ]) {
    assert.deepEqual(parseReadings(a(band)), { readings: one, band }, JSON.stringify(band));
  }
});

test('a band of the wrong shape: null', () => {
  const a = (band: unknown) => JSON.stringify({ readings: [{ lens: 0, text: '[x]' }], band });
  for (const text of [
    JSON.stringify({ readings: [{ lens: 0, text: '[x]' }] }),
    a(null),
    a('x'),
    a([]),
    a({ press: '[p]' }),
    a({ series: null }),
    a({ ...BAND, more: 1 }),
    a({ ...BAND, press: 7 }),
    a({ ...BAND, series: 'x' }),
    a({ ...BAND, series: [] }),
    a({ ...BAND, series: { lens: -1, text: '[s]' } }),
    a({ ...BAND, series: { lens: 0.5, text: '[s]' } }),
    a({ ...BAND, series: { lens: '0', text: '[s]' } }),
    a({ ...BAND, series: { lens: 0, text: ' \n ' } }),
    a({ ...BAND, series: { lens: 0, text: 7 } }),
    a({ ...BAND, series: { lens: 0 } }),
    a({ ...BAND, series: { lens: 0, text: '[s]', more: 1 } }),
  ]) {
    assert.equal(parseReadings(text), null, text);
  }
});

test('the stand-in: three placeholder readings, marked, the same for every night', async () => {
  assert.deepEqual(STAND_IN_READINGS, [
    { lens: 0, text: '[STAND-IN · 1]' },
    { lens: 1, text: '[STAND-IN · 2]' },
    { lens: 2, text: '[STAND-IN · 3]' },
  ]);
  assert.equal(STAND_IN_TEXT, JSON.stringify({ readings: STAND_IN_READINGS, band: STAND_IN_BAND }));
  assert.deepEqual(parseReadings(STAND_IN_TEXT), { readings: STAND_IN_READINGS, band: STAND_IN_BAND });
  assert.ok(Object.isFrozen(STAND_IN_READINGS) && STAND_IN_READINGS.every((r) => Object.isFrozen(r)));
});

test("the stand-in's band: the press and series question, marked", () => {
  assert.deepEqual(STAND_IN_BAND, {
    press: '[STAND-IN · press]',
    series: { lens: 0, text: '[STAND-IN · series question]' },
  });
  assert.ok(Object.isFrozen(STAND_IN_BAND) && Object.isFrozen(STAND_IN_BAND.series));
});

test('a night read: the readings step, prompt, readings, one call', async () => {
  const request = { lang: 'en' as const, dreams: ['A red door.'], kept: [] };
  const seen: unknown[] = [];
  const read = await readNight([{ name: 'a.md', text: 'one' }], request, async (step, p) => {
    seen.push([step, p]);
    return { text: STAND_IN_TEXT, call: { step, model: 'stand-in', input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 } };
  });
  assert.deepEqual(seen, [['readings', { fixed: ['one'], words: JSON.stringify(request) }]]);
  assert.deepEqual(read, {
    readings: STAND_IN_READINGS,
    band: STAND_IN_BAND,
    usage: [{ step: 'readings', model: 'stand-in', input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 }],
  });
});

test('an answer that is not readings fails the night', async () => {
  const unbanded = JSON.stringify({ readings: STAND_IN_READINGS });
  const misbanded = JSON.stringify({ readings: STAND_IN_READINGS, band: { press: 1, series: null } });
  for (const text of ['not readings', unbanded, misbanded]) {
    await assert.rejects(
      readNight([], { lang: 'en', dreams: ['a'], kept: [] }, async (step) => ({
        text,
        call: { step, model: 'stand-in', input: 1, output: 1, cacheRead: 0, cacheWrite: 0, cost: 0 },
      })),
      { message: 'reading-unreadable' },
      text,
    );
  }
});

// The opening's turns reach the readings (D164): passed in the prompt's
// words, last; in order and whole, or the request is refused.
test("a night's turns go with it, in order and whole", () => {
  const round = (answer = 'A red door.') => ({ kind: 'round', questions: [{ n: 1, kind: 'detail', question: '[q]' }], acknowledgement: null, answer });
  // The bridge is a kind of question in a round, no longer a turn of its own (message 73): such a turn is refused.
  const bridge = { kind: 'bridge', line: null, image: '[i]', answer: 'A red door.' };
  const turns = [round(), round(), round()];
  assert.deepEqual(parseReading(night({ turns })), { request: { lang: 'en', dreams: ['a', 'b'], kept: [], turns } });
  assert.deepEqual(parseReading(night({ turns: [] })), { request: { lang: 'en', dreams: ['a', 'b'], kept: [], turns: [] } });
  for (const bad of [null, 'x', [round(), bridge], [bridge], [{ ...round(), answer: '' }], [{ ...round(), kind: 'asking' }], [round(), round(), round(), round()]]) {
    assert.deepEqual(parseReading(night({ turns: bad })), { refused: 400 }, JSON.stringify(bad));
  }
});
