// The correction (step B; head's message 42): what a request may hold, the
// shape of each operation the model may answer with (the phone checks the
// rest), the answer that fails whole, and the stand-in.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  type Op,
  correctNight,
  parseCorrected,
  parseCorrection,
  standInCorrectionCaller,
} from '../src/correction.ts';
import { MIRROR_LIMIT } from '../src/opening.ts';
import type { Prompt } from '../src/models.ts';

const UTTERANCE = 'It was a fox, and the corridor was wet.';
const request = (over: Record<string, unknown> = {}): string =>
  JSON.stringify({ lang: 'en', dreams: ['a', 'b'], utterance: UTTERANCE, ...over });
const answer = (ops: unknown, unapplied: unknown = ''): string => JSON.stringify({ ops, unapplied });

const GOOD: Op[] = [
  { op: 'split', dream: 1, before: 'the garden' },
  { op: 'merge', first: 1, second: 2 },
  { op: 'move', dream: 2, to: 1 },
  { op: 'replace', dream: 1, old: 'dog', new: 'fox' },
  { op: 'insert', dream: 1, after: 'the door', text: 'the corridor was wet' },
  { op: 'add', dream: 1, text: 'more' },
  { op: 'add', dream: null, text: 'more' },
];

test("a correction's request: the language, dreams and utterance only", () => {
  assert.deepEqual(parseCorrection(request()), { request: { lang: 'en', dreams: ['a', 'b'], utterance: UTTERANCE } });
  assert.deepEqual(parseCorrection(request({ lang: 'sv' })), {
    request: { lang: 'sv', dreams: ['a', 'b'], utterance: UTTERANCE },
  });
  const missing = JSON.stringify({ lang: 'en', dreams: ['a'] });
  for (const body of ['', 'x', '[]', 'null', missing, request({ lang: 'de' }), request({ dreams: [] }),
    request({ dreams: [' '] }), request({ dreams: ['a', 2] }), request({ utterance: ' ' }), request({ utterance: '' }),
    request({ utterance: 3 }), request({ utterance: ['x'] }), request({ turns: [] }), request({ kept: [] })]) {
    assert.deepEqual(parseCorrection(body), { refused: 400 }, body);
  }
});

test('a correction request over the limit: 413, unread', () => {
  const base = request({ utterance: '' }).length;
  const at = request({ utterance: 'a'.repeat(MIRROR_LIMIT - base) });
  assert.equal(at.length, MIRROR_LIMIT);
  assert.ok('request' in parseCorrection(at));
  assert.deepEqual(parseCorrection(`${at} `), { refused: 413 });
});

test('every operation of the right shape is passed on as given', () => {
  assert.deepEqual(parseCorrected(answer(GOOD, 'left over'), UTTERANCE), { ops: GOOD, unapplied: 'left over', invalid: false });
  assert.deepEqual(parseCorrected(answer([]), UTTERANCE), { ops: [], unapplied: '', invalid: false });
});

test("an operation's key order does not matter", () => {
  const text = '{"ops":[{"to":1,"dream":2,"op":"move"}],"unapplied":""}';
  assert.deepEqual(parseCorrected(text, UTTERANCE), { ops: [{ op: 'move', dream: 2, to: 1 }], unapplied: '', invalid: false });
});

test("the answer's order of keys does not matter", () => {
  assert.deepEqual(parseCorrected('{"unapplied":"x","ops":[]}', UTTERANCE), { ops: [], unapplied: 'x', invalid: false });
});

const INVALID = { ops: [], unapplied: UTTERANCE, invalid: true };

test("an answer not JSON or not the shape fails whole, unplaced", () => {
  for (const text of ['', 'x', '[]', 'null', '3', '"x"', '{}', answer([]).replace('ops', 'op'),
    JSON.stringify({ ops: [] }), JSON.stringify({ unapplied: '' }), answer({}), answer('x'), answer(null),
    answer([], 3), answer([], null), answer([], ['x']), JSON.stringify({ ops: [], unapplied: '', more: 1 })]) {
    assert.deepEqual(parseCorrected(text, UTTERANCE), INVALID, text);
  }
});

test("one malformed operation fails the whole answer, the good ones too", () => {
  const bad: unknown[] = [
    null, 'split', [], 3,
    {},
    { op: 'other', dream: 1 },
    { op: 'constructor' },
    { op: 'toString' },
    { op: 'split', dream: 1 },
    { op: 'split', dream: '1', before: 'x' },
    { op: 'split', dream: 1.5, before: 'x' },
    { op: 'move', dream: 1e21, to: 1 },
    { op: 'move', dream: 1, to: 2 ** 53 },
    { op: 'add', dream: 2 ** 63, text: 'x' },
    { op: 'split', dream: 1, before: 2 },
    { op: 'split', dream: 1, before: null },
    { op: 'split', dream: 1, before: 'x', more: 1 },
    { op: 'split', dream: null, before: 'x' },
    { op: 'merge', first: 1 },
    { op: 'merge', first: 1, second: '2' },
    { op: 'merge', first: 1, second: 2, third: 3 },
    { op: 'merge', first: null, second: 2 },
    { op: 'move', dream: 1 },
    { op: 'move', dream: 1, to: 'x' },
    { op: 'move', dream: 1, to: null },
    { op: 'move', dream: 1, to: 2, extra: 1 },
    { op: 'replace', dream: 1, old: 'a' },
    { op: 'replace', dream: 1, old: 'a', new: 2 },
    { op: 'replace', dream: 1, old: 1, new: 'b' },
    { op: 'replace', dream: 1, old: 'a', new: 'b', more: 1 },
    { op: 'insert', dream: 1, after: 'a' },
    { op: 'insert', dream: 1, after: 'a', text: 5 },
    { op: 'insert', dream: null, after: 'a', text: 'b' },
    { op: 'insert', dream: 1, after: 'a', text: 'b', more: 1 },
    { op: 'add', dream: 1 },
    { op: 'add', text: 'x' },
    { op: 'add', dream: '1', text: 'x' },
    { op: 'add', dream: 1, text: { x: 'y' } },
    { op: 'add', dream: 1, text: 'x', more: 1 },
    { op: { nested: 'split' }, dream: 1, before: 'x' },
    { op: 'split', dream: { n: 1 }, before: 'x' },
    { op: 'split', dream: 1, before: { text: 'x' } },
    { op: 'replace', dream: 1, old: ['a'], new: 'b' },
  ];
  for (const op of bad) {
    assert.deepEqual(parseCorrected(answer([GOOD[0], op]), UTTERANCE), INVALID, JSON.stringify(op));
  }
});

test('an operation is checked in shape only, never in meaning', () => {
  const odd: Op[] = [
    { op: 'split', dream: 99, before: '' },
    { op: 'move', dream: -1, to: 0 },
    { op: 'replace', dream: 1, old: 'a', new: '' },
    { op: 'insert', dream: 1, after: 'not there', text: 'not in the utterance' },
  ];
  assert.deepEqual(parseCorrected(answer(odd), UTTERANCE), { ops: odd, unapplied: '', invalid: false });
});

test("the utterance goes through whole when the answer fails, as sent", () => {
  const long = ' spaced  words\n and the rest ';
  assert.deepEqual(parseCorrected('not json', long), { ops: [], unapplied: long, invalid: true });
});

test("the correction: the correction step's call, its answer and its usage", async () => {
  const seen: { step: string; prompt: Prompt }[] = [];
  const call = { step: 'correction', model: 'stand-in-correction', input: 1, output: 2, cacheRead: 0, cacheWrite: 0, cost: 0 } as const;
  const corrected = await correctNight(
    [{ name: 'B.md', text: 'instruction b' }],
    { lang: 'en', dreams: ['a', 'b'], utterance: UTTERANCE },
    async (step, prompt) => {
      seen.push({ step, prompt });
      return { text: answer(GOOD.slice(0, 1), 'left'), call };
    },
  );
  assert.deepEqual(corrected, { ops: GOOD.slice(0, 1), unapplied: 'left', invalid: false, usage: [call] });
  assert.equal(seen.length, 1);
  assert.equal(seen[0]?.step, 'correction');
  assert.deepEqual(seen[0]?.prompt.fixed, ['instruction b']);
  assert.deepEqual(JSON.parse(seen[0]?.prompt.words ?? ''), { lang: 'en', dreams: ['a', 'b'], utterance: UTTERANCE });
});

test("the correction: an invalid answer still gives the call's usage", async () => {
  const call = { step: 'correction', model: 'stand-in-correction', input: 1, output: 2, cacheRead: 0, cacheWrite: 0, cost: 0 } as const;
  const corrected = await correctNight([], { lang: 'sv', dreams: ['a'], utterance: UTTERANCE }, async () => ({
    text: 'not json',
    call,
  }));
  assert.deepEqual(corrected, { ops: [], unapplied: UTTERANCE, invalid: true, usage: [call] });
});

test("the correction: a model that fails fails the correction", async () => {
  await assert.rejects(
    correctNight([], { lang: 'en', dreams: ['a'], utterance: UTTERANCE }, async () => {
      throw new Error('invented failure text');
    }),
    { message: 'invented failure text' },
  );
});

test("the stand-in: no operation, the utterance whole unplaced, nothing counted", async () => {
  const prompt: Prompt = { fixed: [], words: JSON.stringify({ lang: 'en', dreams: ['a'], utterance: ' as  said ' }) };
  const answered = await standInCorrectionCaller({ model: 'stand-in-correction' }, prompt, false);
  assert.deepEqual(JSON.parse(answered.text), { ops: [], unapplied: ' as  said ' });
  assert.deepEqual(answered.usage, { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
  assert.deepEqual(parseCorrected(answered.text, 'x'), { ops: [], unapplied: ' as  said ', invalid: false });
});

test("the stand-in: a prompt with no utterance fails", async () => {
  const prompt: Prompt = { fixed: [], words: JSON.stringify({ lang: 'en', dreams: ['a'] }) };
  await assert.rejects(standInCorrectionCaller({ model: 'stand-in-correction' }, prompt, false), { message: 'stand-in-unreadable' });
});
