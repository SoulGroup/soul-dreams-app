// The night's conversation (D213): what a request may hold, the one message and
// the schema the model gets, and what counts as an answer. Placeholder words
// only (R2, R3).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  converse,
  messageOf,
  NIGHT_BODY_LIMIT,
  type NightRequest,
  parseAnswer,
  parseNight,
  sceneryOf,
  schemaOf,
  standInNight,
  WANTS,
} from '../src/night.ts';
import type { Prompt, Step } from '../src/models.ts';
import { BODY_LIMIT } from '../src/request.ts';
import { readTexts, TRADITIONS } from '../src/texts.ts';

const texts = readTexts(new URL('../instructions/', import.meta.url));
const { lists } = texts;

const READINGS = { readings: [{ lens: 0, text: '[r0]' }], across: '[a]', back: ['[b1]', '[b2]', '[b3]'] };
const SAID = [{ questions: ['[q1]', '[q2]'], answer: '[answer]' }, { questions: ['[q3]'], answer: '' }, READINGS, { write: '[w]' }, { reply: '[re]' }];
const request = (over: Record<string, unknown> = {}): string =>
  JSON.stringify({ lang: 'sv', dreams: ['[d1]', '[d2]'], returning: [{ word: '[fox]', dates: ['3 december'] }], said: SAID, want: 'reply', ...over });
const parsed = (over: Record<string, unknown> = {}): NightRequest => {
  const out = parseNight(request(over));
  assert.ok('request' in out, JSON.stringify(out));
  return out.request;
};

test('what comes next, in the words the frame uses', () => {
  assert.deepEqual(WANTS, ['ask or read', 'read', 'reply']);
  for (const want of WANTS) assert.ok(texts.night.join('\n').includes(`"${want}"`), want);
});

test('a request: language, account, returned words, said, and want', () => {
  assert.deepEqual(parsed(), {
    lang: 'sv',
    dreams: ['[d1]', '[d2]'],
    returning: [{ word: '[fox]', dates: ['3 december'] }],
    said: SAID,
    want: 'reply',
  });
  assert.deepEqual(parsed({ returning: [], said: [], want: 'ask or read' }).said, []);
});

test('any other shape is refused', () => {
  const bad = [
    { lang: 'de' },
    { dreams: [] },
    { dreams: [' '] },
    { want: 'answer' },
    { want: undefined },
    { returning: undefined },
    { said: undefined },
    { seed: 1 },
    { returning: [{ word: '[w]', dates: ['2026-12-03'] }] },
    { returning: [{ word: '[w]', dates: ['1 May'], id: 'x' }] },
    { returning: Array.from({ length: 11 }, () => ({ word: '[w]', dates: ['1 May'] })) },
    { said: [{ questions: [] }] },
    { said: [{ questions: [' '], answer: 'x' }] },
    { said: [{ write: ' ' }] },
    { said: [{ reply: 3 }] },
    { said: [{ ...READINGS, readings: [{ lens: 12, text: '[x]' }] }] },
    { said: [{ ...READINGS, readings: [{ lens: 0, text: '[x]', id: 'x' }] }] },
    { said: [{ write: '[w]', at: '2026-12-03' }] },
    { said: ['x'] },
  ];
  for (const over of bad) assert.deepEqual(parseNight(request(over)), { refused: 400 }, JSON.stringify(over));
  for (const body of ['', 'x', '[]', 'null']) assert.deepEqual(parseNight(body), { refused: 400 }, body);
});

test('the limit is ten times the other requests', () => {
  assert.equal(NIGHT_BODY_LIMIT, 10 * BODY_LIMIT);
  const long = (n: number): string => request({ said: [{ write: 'a'.repeat(n) }] });
  const room = NIGHT_BODY_LIMIT - long(1).length + 1;
  assert.ok('request' in parseNight(long(room)));
  assert.deepEqual(parseNight(long(room + 1)), { refused: 413 });
});

test('one message: the night as JSON, the want last', () => {
  const message = messageOf(parsed());
  const lines = message.split('\n');
  assert.equal(lines.at(-1), 'reply');
  assert.deepEqual(JSON.parse(lines[0] ?? ''), {
    account: [{ dream: 1, text: '[d1]' }, { dream: 2, text: '[d2]' }],
    returned: [{ word: '[fox]', dates: ['3 december'] }],
    said: [SAID[0], SAID[1], { ...READINGS, readings: [{ tradition: TRADITIONS[0], text: '[r0]' }] }, SAID[3], SAID[4]],
  });
});

type Schema = { properties: Record<string, Schema>; required: string[]; additionalProperties: boolean; items: Schema; enum: string[] };
const schema = (want: (typeof WANTS)[number]): Schema => schemaOf(want, lists) as unknown as Schema;

test('the schema holds the twelve traditions and the lists, closed', () => {
  const read = schema('read');
  assert.deepEqual(read.required, ['kind', 'readings', 'across', 'back', 'images', 'scenery']);
  assert.equal(read.additionalProperties, false);
  assert.deepEqual(read.properties['readings']?.items.properties['tradition']?.enum, [...TRADITIONS]);
  const scenery = read.properties['scenery'] as Schema;
  assert.deepEqual(scenery.required, ['landscape', 'light', 'weather', 'colour', 'mood']);
  assert.deepEqual(scenery.properties['landscape']?.enum, lists.landscape);
  assert.deepEqual(scenery.properties['colour']?.items.enum, lists.colour);
  assert.deepEqual(read.properties['kind']?.enum, ['readings']);
});

test('ask or read: either kind; reply: a reply alone', () => {
  const either = schema('ask or read');
  assert.deepEqual(either.properties['kind']?.enum, ['questions', 'readings']);
  assert.deepEqual(either.required, ['kind']);
  assert.ok('questions' in either.properties && 'readings' in either.properties);
  assert.deepEqual(Object.keys(schema('reply').properties), ['kind', 'reply']);
});

const scenery = {
  landscape: lists.landscape[0] as string,
  light: lists.light[0] as string,
  weather: lists.weather[0] as string,
  colour: [lists.colour[0] as string],
  mood: lists.mood[0] as string,
};
const answer = (json: unknown): string => JSON.stringify(json);
const full = {
  kind: 'readings',
  readings: [{ tradition: 'Biblical', text: '[r]', stands_on: ['[s]', ' '] }],
  across: ' [a] ',
  back: ['[b1]', '[b2]', '[b3]'],
  images: ['[fox]'],
  scenery,
};

test('questions: kept as they came, only when it may ask', () => {
  const json = answer({ kind: 'questions', questions: ['[q1]', ' ', '[q2]', '[q3]', '[q4]'] });
  assert.deepEqual(parseAnswer(json, 'ask or read', lists), { kind: 'questions', questions: ['[q1]', '[q2]', '[q3]', '[q4]'] });
  assert.equal(parseAnswer(json, 'read', lists), null);
  assert.equal(parseAnswer(json, 'reply', lists), null);
  assert.equal(parseAnswer(answer({ kind: 'questions', questions: [] }), 'ask or read', lists), null);
});

test('readings: the tradition by its place, what goes with them', () => {
  for (const want of ['ask or read', 'read'] as const) {
    assert.deepEqual(parseAnswer(answer(full), want, lists), {
      kind: 'readings',
      readings: [{ lens: 7, text: '[r]', standsOn: ['[s]'] }],
      across: '[a]',
      back: ['[b1]', '[b2]', '[b3]'],
      images: ['[fox]'],
      scenery,
    });
  }
});

test('what goes with a reading may be missing', () => {
  const bare = { kind: 'readings', readings: [{ tradition: 'Jungian', text: '[r]' }] };
  assert.deepEqual(parseAnswer(answer(bare), 'read', lists), {
    kind: 'readings',
    readings: [{ lens: 0, text: '[r]', standsOn: [] }],
    across: '',
    back: [],
    images: [],
    scenery: null,
  });
});

test('at most three readings, never a thirteenth tradition, never none', () => {
  const many = { ...full, readings: [{ tradition: 'Freudian', text: '[x]' }, ...[1, 2, 3, 4].map((n) => ({ tradition: 'Jungian', text: `[${n}]` }))] };
  const read = parseAnswer(answer(many), 'read', lists);
  assert.ok(read?.kind === 'readings');
  assert.deepEqual(read.readings.map((r) => r.text), ['[1]', '[2]', '[3]']);
  for (const readings of [[], [{ tradition: 'Freudian', text: '[x]' }], [{ tradition: 'Jungian', text: ' ' }], ['x']]) {
    assert.equal(parseAnswer(answer({ ...full, readings }), 'read', lists), null, answer(readings));
  }
});

test('a reply: its words, nothing refuses it for what it says', () => {
  assert.deepEqual(parseAnswer(answer({ kind: 'reply', reply: '[re]' }), 'reply', lists), { kind: 'reply', reply: '[re]' });
  for (const text of ['', 'x', '[]', answer({ kind: 'reply', reply: ' ' }), answer({ reply: '[re]' }), answer(full)]) {
    assert.equal(parseAnswer(text, 'reply', lists), null, text);
  }
});

test("a setting is the lists' own words, one or two colours", () => {
  assert.deepEqual(sceneryOf(scenery, lists), scenery);
  assert.equal(sceneryOf({ ...scenery, colour: [] }, lists), null);
  assert.equal(sceneryOf({ ...scenery, mood: '[m]' }, lists), null);
  assert.equal(sceneryOf(null, lists), null);
});

const CALL = { step: 'night', model: 'claude-opus-5-5', input: 1, output: 2, cacheRead: 0, cacheWrite: 0, cost: 3 } as const;

test('one turn: texts, message, schema, one call', async () => {
  const seen: [Step, Prompt][] = [];
  const given = await converse(texts, parsed({ want: 'read' }), async (step, prompt) => {
    seen.push([step, prompt]);
    return { text: answer(full), call: CALL };
  });
  assert.deepEqual(seen, [['night', { fixed: texts.night, words: messageOf(parsed({ want: 'read' })), schema: schemaOf('read', lists) }]]);
  assert.equal(given.instruction, texts.print);
  assert.deepEqual(given.usage, [CALL]);
  assert.equal(given.answer.kind, 'readings');
});

test('an answer not the shape fails', async () => {
  await assert.rejects(
    converse(texts, parsed(), async () => ({ text: 'x', call: CALL })),
    { message: 'night-unreadable' },
  );
});

test("testers' stand-in: two rounds, readings, then replies", () => {
  const night = (want: string, rounds: number) =>
    standInNight(parsed({ want, said: Array.from({ length: rounds }, () => SAID[0]) })).answer;
  assert.equal(night('ask or read', 0).kind, 'questions');
  assert.equal(night('ask or read', 1).kind, 'questions');
  assert.equal(night('ask or read', 2).kind, 'readings');
  assert.equal(night('read', 0).kind, 'readings');
  assert.deepEqual(night('reply', 0), { kind: 'reply', reply: '[STAND-IN · reply]' });
  const given = standInNight(parsed());
  assert.deepEqual([given.instruction, given.usage], ['', []]);
});
