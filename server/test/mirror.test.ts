// The mirror (D213): the model cleans and splits a telling by leaving words
// out; the code checks that every word left is the dreamer's, in order.
// Placeholder words only (R2, R3).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleaned, DROPPED_LIMIT, MIRROR_SCHEMA, mirrorNight, parseMirror, parseMirrored, wordsIn } from '../src/mirror.ts';
import type { Prompt, Step } from '../src/models.ts';
import { BODY_LIMIT } from '../src/request.ts';

const TOLD = 'um so, there was a red door. Um, a cat.';
const REQUEST = { lang: 'en', dreams: [TOLD] } as const;
const answer = (...dreams: [number, string][]): string => JSON.stringify({ dreams: dreams.map(([recording, text]) => ({ recording, text })) });

test('a request: the language and the recordings, nothing else', () => {
  assert.deepEqual(parseMirror(JSON.stringify(REQUEST)), { request: REQUEST });
  for (const body of ['', '[]', JSON.stringify({ lang: 'en' }), JSON.stringify({ ...REQUEST, turns: [] }), JSON.stringify({ lang: 'en', dreams: [' '] })]) {
    assert.deepEqual(parseMirror(body), { refused: 400 }, body);
  }
  assert.deepEqual(parseMirror('x'.repeat(BODY_LIMIT + 1)), { refused: 413 });
});

test('words are compared without capitals or punctuation', () => {
  assert.deepEqual(wordsIn('Um, so — THERE was: a “red” door…'), ['um', 'so', 'there', 'was', 'a', 'red', 'door']);
  assert.deepEqual(wordsIn("I don't—know"), ['i', 'dont', 'know']);
});

test('every word left is the dreamer’s, in the order told', () => {
  assert.equal(cleaned(TOLD, 'So there was a red door. A cat.'), true);
  assert.equal(cleaned(TOLD, 'So there was a blue door. A cat.'), false);
  assert.equal(cleaned(TOLD, 'So there was a door red. A cat.'), false);
  assert.equal(cleaned(TOLD, `${TOLD} water`), false);
  assert.equal(cleaned(TOLD, ''), false);
});

test('more than three words in ten gone: not a cleaning', () => {
  assert.equal(DROPPED_LIMIT, 0.3);
  const ten = 'a b c d e f g h i j';
  assert.equal(cleaned(ten, 'a b c d e f g'), true);
  assert.equal(cleaned(ten, 'a b c d e f'), false);
});

test('each recording: its dreams, or itself as spoken', () => {
  const request = { lang: 'en', dreams: [TOLD, 'a long field. a jar', '[third]'] } as const;
  const text = answer([1, 'so there was a red door.'], [1, 'A cat.'], [2, 'a wide field'], [9, '[x]']);
  assert.deepEqual(parseMirrored(text, request), {
    dreams: ['so there was a red door.', 'A cat.', 'a long field. a jar', '[third]'],
    spoken: 2,
    dropped: 2,
  });
});

test('an answer not the shape is none', () => {
  for (const text of ['', 'x', '[]', '{}', '{"dreams":"x"}', '{"dreams":["x"]}', '{"dreams":[{"recording":"1","text":"x"}]}', '{"dreams":[{"recording":1,"text":" "}]}']) {
    assert.equal(parseMirrored(text, REQUEST), null, text);
  }
});

const CALL = { step: 'mirror', model: 'claude-opus-5-5', input: 1, output: 2, cacheRead: 0, cacheWrite: 0, cost: 3 } as const;

test('one call: the instruction, the recordings numbered, the schema', async () => {
  const seen: [Step, Prompt][] = [];
  const out = await mirrorNight('the mirror text', REQUEST, async (step, prompt) => {
    seen.push([step, prompt]);
    return { text: answer([1, TOLD]), call: CALL };
  });
  assert.deepEqual(out, { dreams: [TOLD], spoken: 0, dropped: 0, usage: [CALL] });
  assert.deepEqual(seen, [['mirror', { fixed: ['the mirror text'], words: JSON.stringify({ recordings: [{ recording: 1, text: TOLD }] }), schema: MIRROR_SCHEMA }]]);
  await assert.rejects(
    mirrorNight('m', REQUEST, async () => ({ text: 'x', call: CALL })),
    { message: 'mirror-unreadable' },
  );
});
