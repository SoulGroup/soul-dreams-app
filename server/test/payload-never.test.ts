// What may never cross the wire (steps.json, top-level `payload_never`; head's messages 65 and 66): of an earlier night
// only the phone's own match for a returning element may arrive: the dreamer's word as spelled then and its dates. Kept
// lines, an earlier night's account, answers, writes, readings, reflections or any line composed then, any identifier of
// the dreamer or the install, the restricted folder or a real dream: none has a key to arrive by, and none is in a prompt.
// Placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseCorrection } from '../src/correction.ts';
import { parseMirror, parseOpening } from '../src/opening.ts';
import { openLive } from '../src/opening-live.ts';
import { parseQuestions, questionsLive } from '../src/questions-live.ts';
import { parseReading } from '../src/reading.ts';
import { parseReflection } from '../src/reflection.ts';
import { parsePayloadNever, readPayloadNever } from '../src/steps-table.ts';
import { scripted } from './orchestrate.test.ts';

const INSTRUCTIONS = new URL('../instructions/', import.meta.url);

test("the table's list is read strictly, the filed one holds six", () => {
  const list = readPayloadNever(INSTRUCTIONS);
  assert.equal(list.length, 6);
  assert.ok(list.some((x) => x.includes('kept words') && x.includes('only N, U-read and V') && x.includes('only with Life Context on')));
  assert.ok(list.some((x) => x.includes("never tonight's own night")));
  assert.ok(list[0]?.startsWith('kept lines'));
  assert.ok(list.some((x) => x.includes('an earlier night') && x.includes('reflections')));
  assert.ok(list.some((x) => x.includes('the phone\'s match')));
  assert.ok(list.some((x) => x.includes('identifier')));
  assert.ok(list.some((x) => x.includes('restricted')));
  const one = (x: unknown) => JSON.stringify({ payload_never: x });
  assert.deepEqual(parsePayloadNever(one(['a', 'b'])), ['a', 'b']);
  for (const bad of [undefined, null, 'x', [], [''], [' '], [1], ['a', 'a'], {}, [['a']]]) {
    assert.throws(() => parsePayloadNever(one(bad)), /steps-table/, JSON.stringify(bad));
  }
  assert.throws(() => parsePayloadNever('{}'), /steps-table/);
  assert.throws(() => parsePayloadNever('x'), /steps-table/);
});

// A valid body for each route that takes a night's words, and a key of an earlier night to try on each.
const night = { lang: 'en', dreams: ['a door'] };
const reading = { lens: 0, text: 'A reading.', kind: 'reading' };
const read = { ...night, read: true, writes: ['w'], from: 0, quoted: [], responses: [], inventory: [], readings: [reading], marks: [] };
const unread = { ...night, read: false, writes: ['w'], from: 0, quoted: [], given: 0, inventory: [] };
const questions = { ...night, readings: [reading], writes: ['w'], reflection: null };
const ROUTES: Record<string, { body: Record<string, unknown>; parse: (b: string) => object }> = {
  mirror: { body: night, parse: parseMirror },
  opening: { body: { ...night, turns: [] }, parse: parseOpening },
  reading: { body: { ...night, seed: 3 }, parse: parseReading },
  'reflection (read)': { body: read, parse: parseReflection },
  'reflection (unread)': { body: unread, parse: parseReflection },
  questions: { body: questions, parse: parseQuestions },
  correction: { body: { ...night, utterance: 'x' }, parse: parseCorrection },
};
const EARLIER = ['earlier', 'earlier_nights', 'previous_night', 'previous_nights', 'history', 'nights', 'account', 'answers', 'earlier_answers', 'earlier_writes',
  'earlier_readings', 'earlier_reflections', 'reflections', 'composed', 'lines', 'recurrence', 'series_nights', 'dates', 'word', 'returns', 'install', 'installId', 'deviceId', 'restricted'];

test('every route refuses an earlier night key or the install: 400', () => {
  for (const [route, { body, parse }] of Object.entries(ROUTES)) {
    assert.ok('request' in parse(JSON.stringify(body)), `${route}: the body as it is stands`);
    for (const key of EARLIER) {
      assert.deepEqual(parse(JSON.stringify({ ...body, [key]: [] })), { refused: 400 }, `${route} ${key}`);
      assert.deepEqual(parse(JSON.stringify({ ...body, [key]: 'x' })), { refused: 400 }, `${route} ${key}`);
    }
  }
});

// Head's message 72: the reading and a read night's reflection take the phone's match too (N and U-read may say a word
// came back, with its date); an unread night, the mirror and the correction never.
test('four routes take a returning match, no other does', () => {
  const match = [{ word: 'fox', dates: ['31 January'] }];
  for (const [route, { body, parse }] of Object.entries(ROUTES)) {
    const got = parse(JSON.stringify({ ...body, returning: match }));
    const takes = ['opening', 'questions', 'reading', 'reflection (read)'].includes(route);
    assert.equal('request' in got, takes, route);
    if (!takes) assert.deepEqual(got, { refused: 400 }, route);
  }
});

test('the match is one word and its dates, nothing more', () => {
  for (const route of ['opening', 'questions']) {
    const { body, parse } = ROUTES[route] as (typeof ROUTES)[string];
    const refused = (returning: unknown) => assert.deepEqual(parse(JSON.stringify({ ...body, returning })), { refused: 400 }, `${route} ${JSON.stringify(returning)}`);
    refused([{ word: 'fox', dates: ['31 January'], account: 'an earlier night' }]);
    refused([{ word: 'fox', dates: ['31 January'], answers: ['x'] }]);
    refused([{ word: 'fox', dates: ['31 January'], writes: ['x'] }]);
    refused([{ word: 'fox', dates: ['31 January'], reading: 'x' }]);
    refused([{ word: 'fox', dates: ['31 January'], reflection: 'x' }]);
    refused([{ word: 'fox', dates: ['31 January'], line: 'x' }]);
    refused([{ word: 'fox\ntwo lines of an earlier night', dates: ['31 January'] }]);
    refused([{ word: 'fox', dates: ['31 January', '2026-02-01', '2026-02-02', '2026-02-03'] }]);
    refused(Array.from({ length: 11 }, () => ({ word: 'fox', dates: ['31 January'] })));
  }
});

// Outgoing: of what a request carried, a prompt holds the returning match as it came and nothing else of any earlier night.
const CANARY = 'an invented earlier line';
const MATCH = [{ word: 'red door', dates: ['4 March'] }];

test('the match is sent as it came, the kept lines never', async () => {
  const words = ['one', 'two', 'three'];
  const nth = (n: number): string => words[n - 1] as string;
  const round = words.map((w, i) => ({ n: i + 1, kind: i === 0 ? 'stood_out' : 'detail', anchor: { word: 'a door', source: 'account' }, question: `What was a door like, number ${w}?` }));
  const opening = scripted({
    C: [JSON.stringify({ images: [{ word: 'a door', dream: 1 }], shape: 'fragment' })],
    'C-check': [JSON.stringify({ missing: [] })],
    E: [JSON.stringify({ previous: null, acknowledgement: null, round: { questions: round } })],
    'E-check': [JSON.stringify({ pass: true, broken: [] })],
  });
  const ctx = {
    marks: { 'TECH·3 English': 'means' },
    rulesOf: (id: string) => `[rules ${id}]`,
    nothing: [],
    labels: ['Jungian'],
    banned: [],
    firstPerson: { exact: ['I'], anyCase: ['me'] },
    recompose: { file: '{{broken_rules}}', rules: {} },
  };
  await openLive(opening.ask, { lang: 'en', dreams: ['a door in the field'], turns: [], seed: 1, returning: MATCH, ...{ kept: [CANARY] } } as never, undefined, ctx);
  const q = scripted({
    V: [JSON.stringify({ kept_quotes: [], questions: [1, 2, 3].map((n) => ({ n, question: `Was the red door in, or out, on 4 March ${nth(n)}?`, draws_on: ['returning'], reading: null, grounding: n === 1, returning: n === 1 ? { word: 'red door', dates: ['4 March'] } : null })) })],
    'V-check': [JSON.stringify({ pass: true, broken: [] })],
  });
  const asked = await questionsLive(
    q.ask,
    { lang: 'en', dreams: ['a door'], readings: [{ lens: 0, text: 'A reading.', kind: 'reading' }], writes: ['w'], reflection: null, turns: [], inventory: [], returning: MATCH, groundingOffered: false, kept: [] },
    { list: 'means', labels: ['Jungian'], banned: [], remembering: [], firstPerson: { exact: ['I'], anyCase: ['me'] }, rules: '[rules V]', recompose: { file: '{{broken_rules}}', rules: {} } },
  );
  assert.equal(asked.questions?.length, 3);
  for (const sent of [...opening.asked, ...q.asked]) {
    const text = JSON.stringify(sent);
    assert.equal(text.includes(CANARY), false, sent.id);
    for (const step of ['E', 'V']) if (sent.id === step) assert.deepEqual(JSON.parse(sent.words).returning, MATCH, step);
    if (sent.id === 'E-check' || sent.id === 'V-check') assert.deepEqual(JSON.parse(sent.words).returning, MATCH, sent.id);
  }
  assert.ok(opening.asked.some((a) => a.id === 'E-check') && q.asked.some((a) => a.id === 'V-check'));
});

// Head's messages 72 and 73: the dreamer's kept sentences, with their dates as people say them, arrive on exactly three
// routes (N's reading, U-read's read night, V's questions): no other route, and never an unread night, has a key for them.
test('kept sentences go to three routes only', () => {
  const kept = [{ text: 'An invented kept line.', date: '3 December' }];
  for (const [route, { body, parse }] of Object.entries(ROUTES)) {
    const got = parse(JSON.stringify({ ...body, kept }));
    const takes = route === 'reading' || route === 'reflection (read)' || route === 'questions';
    assert.equal('request' in got, takes, route);
    if (!takes) assert.deepEqual(got, { refused: 400 }, route);
  }
});

// V receives them only with Life Context on (the instruction given beside them), as the last block of its words.
test('the questions hold kept sentences only with Life Context on', async () => {
  const kept = [{ text: CANARY, date: '3 December' }];
  const answer = JSON.stringify({ kept_quotes: [], questions: [{ n: 1, question: 'Was it a way in, or out?', draws_on: ['dream'], reading: null, returning: null, grounding: false }] });
  const request = { lang: 'en' as const, dreams: ['a door'], readings: [{ lens: 0, text: 'A reading.', kind: 'reading' as const }], writes: ['w'], reflection: null, turns: [], inventory: [], returning: [], groundingOffered: false, kept };
  const base = { list: 'means', labels: ['Jungian'], banned: [], remembering: [], firstPerson: { exact: ['I'], anyCase: ['me'] }, rules: '[rules V]', recompose: { file: '{{broken_rules}}', rules: {} } };
  const on = scripted({ V: [answer], 'V-check': [JSON.stringify({ pass: true, broken: [] })] });
  await questionsLive(on.ask, request, { ...base, kept: { instruction: '[kept]', floors: { never: [] } } });
  assert.deepEqual(Object.keys(JSON.parse(on.asked[0]?.words ?? '{}')).at(-1), 'kept');
  assert.equal(on.asked[0]?.words.includes(CANARY), true);
  const off = scripted({ V: [answer], 'V-check': [JSON.stringify({ pass: true, broken: [] })] });
  await questionsLive(off.ask, request, base);
  for (const sent of off.asked) assert.equal(JSON.stringify(sent).includes(CANARY), false, sent.id);
});
