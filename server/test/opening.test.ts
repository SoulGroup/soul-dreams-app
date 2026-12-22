// The mirror and the opening (main-path.md, The Mirror and The Opening;
// D164): what a request may hold, the order the opening runs in (O12),
// and the stand-ins, which add nothing and imitate nothing (C4-T item 4).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ModelFailure, STEPS } from '../src/models.ts';
import { setSink } from '../src/safe-log.ts';
import {
  MIRROR_LIMIT,
  NEXT_KINDS,
  follows,
  mirrorNight,
  openNight,
  parseMirror,
  parseMirrored,
  parseNext,
  parseOpening,
  splitsOf,
  standInMirrorCaller,
  standInNext,
  standInOpeningCaller,
} from '../src/opening.ts';
import type { Kind, Turn } from '../src/turns.ts';
import { turnsOf } from '../src/turns.ts';

const ZERO = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
const QUESTIONS = [1, 2, 3].map((n) => ({ n, kind: 'detail', question: `[q${n}]` }));
const turn = (kind: Kind, over: Record<string, unknown> = {}): Turn =>
  ({ kind, questions: QUESTIONS, acknowledgement: null, answer: 'A red door.', ...over }) as Turn;
const mirror = (over: Record<string, unknown> = {}): string => JSON.stringify({ lang: 'en', dreams: ['a', 'b'], ...over });
const opening = (over: Record<string, unknown> = {}): string =>
  JSON.stringify({ lang: 'en', dreams: ['a'], turns: [], ...over });

test("a mirror's request: the language and the dreams, nothing else", () => {
  assert.deepEqual(parseMirror(mirror()), { request: { lang: 'en', dreams: ['a', 'b'] } });
  assert.deepEqual(parseMirror(mirror({ lang: 'sv' })), { request: { lang: 'sv', dreams: ['a', 'b'] } });
  for (const body of ['', 'x', '[]', 'null', mirror({ lang: 'de' }), mirror({ dreams: [] }), mirror({ dreams: [' '] }),
    mirror({ dreams: ['a', 2] }), mirror({ kept: [] }), mirror({ turns: [] }), JSON.stringify({ lang: 'en' })]) {
    assert.deepEqual(parseMirror(body), { refused: 400 }, body);
  }
});

test('a mirror request over the limit: 413, unread', () => {
  const at = mirror({ dreams: ['a'.repeat(MIRROR_LIMIT - mirror({ dreams: [''] }).length)] });
  assert.equal(at.length, MIRROR_LIMIT);
  assert.ok('request' in parseMirror(at));
  assert.deepEqual(parseMirror(`${at} `), { refused: 413 });
});

test("the mirror's answer: as many dreams, none blank, or null", () => {
  assert.deepEqual(parseMirrored(JSON.stringify({ dreams: ['x', 'y'] }), 2), ['x', 'y']);
  for (const text of ['x', '[]', JSON.stringify({ dreams: ['x'] }), JSON.stringify({ dreams: ['x', ' '] }),
    JSON.stringify({ dreams: ['x', 1] }), JSON.stringify({ dreams: ['x', 'y'], more: 1 }), JSON.stringify({ dreams: 'x' })]) {
    assert.equal(parseMirrored(text, 2), null, text);
  }
});

// Step A's splits (D174; head's message 39): each later dream's first
// words, verbatim, passed through when well shaped, every one dropped when
// any is not; never a failure. A counts its recordings from 1, in the order
// sent (head's message 47); the phone's are its list's places, from 0, so
// the server hands each split on one place lower.
const SPLIT = [{ recording: 2, starts: ['a red door', 'then a field of snow'] }];
const PHONE_SPLIT = [{ recording: 1, starts: ['a red door', 'then a field of snow'] }];
test("the mirror's splits: phrases passed through, the dreams kept", () => {
  const text = JSON.stringify({ dreams: ['x', 'y'], splits: SPLIT });
  assert.deepEqual(parseMirrored(text, 2), ['x', 'y']);
  assert.deepEqual(splitsOf(text, 2), PHONE_SPLIT);
  assert.deepEqual(splitsOf(JSON.stringify({ dreams: ['x', 'y'], splits: [] }), 2), []);
  assert.deepEqual(splitsOf(JSON.stringify({ dreams: ['x', 'y'] }), 2), []);
});

test("A's recording 1 is the first sent, 2 the second", () => {
  const at = (recording: number) => JSON.stringify({ splits: [{ recording, starts: ['a b'] }] });
  assert.deepEqual(splitsOf(at(1), 2), [{ recording: 0, starts: ['a b'] }]);
  assert.deepEqual(splitsOf(at(2), 2), [{ recording: 1, starts: ['a b'] }]);
  assert.deepEqual(splitsOf(at(0), 2), []);
  assert.deepEqual(splitsOf(at(3), 2), []);
  assert.deepEqual(splitsOf(at(1), 1), [{ recording: 0, starts: ['a b'] }]);
});

test('a malformed split is dropped alone, never the mirror', () => {
  const at = (s: unknown): string => JSON.stringify({ dreams: ['x', 'y'], splits: s });
  const good = { recording: 2, starts: ['a red door'] };
  const handed = { recording: 1, starts: ['a red door'] };
  for (const bad of ['x', null, {}, 1]) {
    assert.deepEqual(splitsOf(at(bad), 2), [], JSON.stringify(bad));
    assert.deepEqual(parseMirrored(at(bad), 2), ['x', 'y'], JSON.stringify(bad));
  }
  for (const bad of [null, 1, 'x', [], { recording: 3, starts: ['a b'] }, { recording: 0, starts: ['a b'] },
    { recording: -1, starts: ['a b'] }, { recording: 1.5, starts: ['a b'] }, { recording: '1', starts: ['a b'] },
    { recording: 1 }, { starts: ['a b'] }, { recording: 1, starts: 'a b' }, { recording: 1, starts: [3] },
    { recording: 1, starts: [null] }, { recording: 1, after_char: [3] }, { recording: 1, starts: ['a b'], after_char: [3] },
    { recording: 1, starts: ['a b'], text: 'x' }]) {
    assert.deepEqual(splitsOf(at([bad, good]), 2), [handed], JSON.stringify(bad));
    assert.deepEqual(splitsOf(at([good, bad]), 2), [handed], JSON.stringify(bad));
    assert.deepEqual(parseMirrored(at([bad, good]), 2), ['x', 'y'], JSON.stringify(bad));
  }
  assert.deepEqual(splitsOf('x', 2), []);
});

// Head's message 41: a failing start is the phone's to ignore, and a
// recording with no starts is no split; the server keeps both as given.
test('blank starts and an empty list are passed on', () => {
  const given = [{ recording: 1, starts: [] }, { recording: 2, starts: ['', ' ', 'a field'] }];
  assert.deepEqual(splitsOf(JSON.stringify({ dreams: ['x', 'y'], splits: given }), 2), [
    { recording: 0, starts: [] },
    { recording: 1, starts: ['', ' ', 'a field'] },
  ]);
});

test("the mirror's stand-in hands each dream back word for word", async () => {
  const words = JSON.stringify({ lang: 'en', dreams: ['Um, a red door.', 'A field.'] });
  const one = await standInMirrorCaller({ model: 'stand-in-mirror' }, { fixed: ['x'], words }, false);
  const text = JSON.stringify({ dreams: ['Um, a red door.', 'A field.'], splits: [] });
  assert.deepEqual(one, { text, usage: ZERO });
  await assert.rejects(standInMirrorCaller({ model: 'stand-in-mirror' }, { fixed: [], words: 'x' }, false));
});

test('a night mirrored: the mirror step, its prompt, one call', async () => {
  const request = { lang: 'en' as const, dreams: ['A red door.'] };
  const seen: unknown[] = [];
  const got = await mirrorNight([{ name: 'A.md', text: 'one' }], request, async (step, p) => {
    seen.push([step, p]);
    return { text: JSON.stringify({ dreams: ['x'] }), call: { step, model: 'stand-in-mirror', cost: 0, ...ZERO } };
  });
  assert.deepEqual(seen, [['mirror', { fixed: ['one'], words: JSON.stringify(request) }]]);
  assert.deepEqual(got, { dreams: ['x'], splits: [], usage: [{ step: 'mirror', model: 'stand-in-mirror', cost: 0, ...ZERO }] });
});

test("a night mirrored: the model's splits passed through, unread", async () => {
  const request = { lang: 'en' as const, dreams: ['A red door.', 'A field.'] };
  const got = await mirrorNight([], request, async (step) => ({
    text: JSON.stringify({ dreams: request.dreams, splits: SPLIT }),
    call: { step, model: 'stand-in-mirror', cost: 0, ...ZERO },
  }));
  assert.deepEqual(got.splits, PHONE_SPLIT);
  assert.deepEqual(got.dreams, request.dreams);
});

test("step A's answer, splits alone: the dreams are those sent", async () => {
  const request = { lang: 'en' as const, dreams: ['A red door.', 'A field.'] };
  const answer = (text: string) => async () => ({ text, call: { step: 'mirror' as const, model: 'claude-opus-5-5' as const, cost: 0, ...ZERO } });
  const got = await mirrorNight([], request, answer(JSON.stringify({ splits: SPLIT })));
  assert.deepEqual(got.dreams, request.dreams);
  assert.notEqual(got.dreams, request.dreams);
  assert.deepEqual(got.splits, PHONE_SPLIT);
  const none = await mirrorNight([], request, answer(JSON.stringify({ splits: [] })));
  assert.deepEqual(none.dreams, request.dreams);
  assert.deepEqual(none.splits, []);
});

// Step A's table row: invalid JSON gives no split and shows nothing (steps.json, A's on_failure);
// the dreams are those the phone sent, which A never rewrites.
test('step A not read: no split, dreams as sent', async () => {
  const request = { lang: 'en' as const, dreams: ['a', 'b'] };
  const fenced = '```json\n' + JSON.stringify({ splits: [] }) + '\n```';
  const texts = ['{}', JSON.stringify({ splits: [], more: 1 }), JSON.stringify({ starts: [] }), 'splits', fenced, '', JSON.stringify({ dreams: ['x'] })];
  for (const text of texts) {
    const ask = async () => ({ text, call: { step: 'mirror' as const, model: 'stand-in' as const, cost: 0, ...ZERO } });
    const got = await mirrorNight([], request, ask);
    assert.deepEqual(got.dreams, request.dreams, text);
    assert.deepEqual(got.splits, [], text);
    assert.equal(got.usage.length, 1, text);
  }
});

test('a model failing at step A still fails the mirror', async () => {
  const ask = async () => {
    throw new ModelFailure(529);
  };
  await assert.rejects(mirrorNight([], { lang: 'en', dreams: ['a'] }, ask), ModelFailure);
});

test('step A not read: a number logged, never its words', async () => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  const request = { lang: 'en' as const, dreams: ['a'] };
  const answer = (text: string) => async () => ({ text, call: { step: 'mirror' as const, model: 'stand-in' as const, cost: 0, ...ZERO } });
  await mirrorNight([], request, answer('```json\n{}\n```'));
  await mirrorNight([], request, answer(JSON.stringify({ splits: [], more: 1 })));
  await mirrorNight([], request, answer('{}'));
  await mirrorNight([], request, answer(JSON.stringify({ dreams: ['x', 'y'] })));
  await mirrorNight([], request, answer(JSON.stringify({ splits: [] })));
  restore();
  const place = STEPS.indexOf('mirror');
  assert.deepEqual(lines, [`answerRefused ${place} 0 14 96 96`, `answerRefused ${place} 1`, `answerRefused ${place} 1`, `answerRefused ${place} 2`]);
});

test('a turn: a round with numbered questions and one answer', () => {
  const walk = [turn('round'), turn('round', { acknowledgement: '[a]', questions: [QUESTIONS[0]] })];
  assert.deepEqual(turnsOf(walk), walk);
  assert.deepEqual(turnsOf([]), []);
  for (const bad of [
    'x',
    [null],
    [turn('round', { answer: ' ' })],
    [turn('round', { answer: 1 })],
    [turn('round', { questions: [] })],
    [turn('round', { questions: [...QUESTIONS, { n: 4, kind: 'detail', question: '[q4]' }] })],
    [turn('round', { questions: [{ n: 2, kind: 'detail', question: '[q]' }] })],
    [turn('round', { questions: [{ n: 1, kind: 'other', question: '[q]' }] })],
    [turn('round', { questions: [{ n: 1, kind: 'detail', question: ' ' }] })],
    [turn('round', { questions: [{ n: 1, kind: 'detail', question: '[q]', more: 1 }] })],
    [turn('round', { acknowledgement: ' ' })],
    [turn('round', { more: 1 })],
    [turn('round', { line: null, image: null })],
    [{ kind: 'round', questions: QUESTIONS, answer: 'x' }],
    [turn('stoodOut' as Kind)],
    [turn('question' as Kind)],
    [turn('readings' as Kind)],
  ]) {
    assert.equal(turnsOf(bad), null, JSON.stringify(bad));
  }
});

// The bridge retired (head's message 73): it is a kind of question in a round, never a turn.
test('a bridge turn is refused, however it is shaped', () => {
  for (const bad of [
    [{ kind: 'bridge', line: null, image: '[i]', answer: 'x' }],
    [{ kind: 'bridge', line: '[b]', image: '[i]', answer: 'x' }],
    [turn('round'), { kind: 'bridge', line: null, image: null, answer: 'x' }],
    [turn('round'), turn('bridge' as Kind)],
    [{ ...turn('round'), kind: 'bridge' }],
  ]) {
    assert.equal(turnsOf(bad), null, JSON.stringify(bad));
  }
});

test('the question kinds of a turn, stood_out among them', () => {
  for (const kind of ['stood_out', 'session_asking', 'asking', 'bridge', 'follow_up', 'returning', 'stance']) {
    const asked = turn('round', { questions: [{ n: 1, kind, question: '[q]' }] });
    assert.deepEqual(turnsOf([asked]), [asked], kind);
  }
});

test('at most three rounds', () => {
  const rounds = (n: number): Turn[] => Array.from({ length: n }, () => turn('round'));
  assert.equal(turnsOf(rounds(3))?.length, 3);
  assert.equal(turnsOf(rounds(4)), null);
  assert.equal(turnsOf(rounds(1))?.length, 1);
});

test("an opening's request: night and turns, never kept words", () => {
  assert.deepEqual(parseOpening(opening()), { request: { lang: 'en', dreams: ['a'], turns: [], kept: [] } });
  const turns = [turn('round'), turn('round')];
  assert.deepEqual(parseOpening(opening({ turns })), { request: { lang: 'en', dreams: ['a'], turns, kept: [] } });
  // Kept words never reach an opening call (steps.json payload_never): the key is refused, whatever it holds.
  for (const kept of [['k'], [], [{ text: 'k', date: '3 December' }]]) {
    assert.deepEqual(parseOpening(opening({ turns, kept })), { refused: 400 });
  }
  for (const body of ['', '[]', opening({ turns: undefined }), opening({ turns: [turn('round'), turn('bridge' as Kind)] }),
    opening({ turns: [turn('round', { answer: '' })] }), opening({ kept: 'k' }), opening({ dreams: [] }),
    opening({ lang: 'de' }), opening({ id: 'x' })]) {
    assert.deepEqual(parseOpening(body), { refused: 400 }, body);
  }
  assert.deepEqual(parseOpening(`${opening({ dreams: ['a'.repeat(MIRROR_LIMIT)] })}`), { refused: 413 });
});

test("an opening's state: new shape read, markers refused", () => {
  const state = { images: [{ word: 'a door', dream: 1 }], shape: 'full', judged: [], stop: null, chosen: null };
  assert.deepEqual(parseOpening(opening({ state })), { request: { lang: 'en', dreams: ['a'], turns: [], kept: [], state } });
  assert.deepEqual(parseOpening(opening({ state: { ...state, markers: null } })), { refused: 400 });
  assert.deepEqual(parseOpening(opening({ state: { ...state, anchors: [] } })), { refused: 400 });
  assert.deepEqual(parseOpening(opening({ state: { images: state.images, shape: 'full', judged: [], stop: null, markers: null, anchors: [], chosen: null } })), { refused: 400 });
});

test("an opening may carry the returning match and nothing more", () => {
  const returning = [{ word: 'red door', dates: ['4 March', '9 May'] }, { word: 'fox', dates: ['31 January'] }];
  assert.deepEqual(parseOpening(opening({ returning })), { request: { lang: 'en', dreams: ['a'], turns: [], kept: [], returning } });
  assert.deepEqual(parseOpening(opening({ returning: [] })), { request: { lang: 'en', dreams: ['a'], turns: [], kept: [], returning: [] } });
  const one = { word: 'fox', dates: ['31 January'] };
  for (const bad of [
    'x',
    null,
    {},
    [{ word: 'fox' }],
    [{ dates: ['31 January'] }],
    [{ ...one, account: 'an earlier night' }],
    [{ ...one, answers: ['x'] }],
    [{ ...one, reading: 'x' }],
    [{ word: ' ', dates: ['31 January'] }],
    [{ word: 'fox\nbear', dates: ['31 January'] }],
    [{ word: 'x'.repeat(81), dates: ['31 January'] }],
    [{ word: 'fox', dates: [] }],
    [{ word: 'fox', dates: ['1 February', '2 February', '3 February', '4 February'] }],
    [{ word: 'fox', dates: ['31 January', '31 January'] }],
    // An ISO date in any form is never a date the phone wrote for people (message 72 item 5).
    [{ word: 'fox', dates: ['2026-01-31'] }],
    [{ word: 'fox', dates: ['on 2026-01-31'] }],
    [{ word: 'fox', dates: ['2026-01-31T10:00:00Z'] }],
    [{ word: 'fox', dates: ['3 January 2026-01-31'] }],
    [{ word: 'fox', dates: [''] }],
    [{ word: 'fox', dates: [' 3 January'] }],
    [{ word: 'fox', dates: ['3 January '] }],
    [{ word: 'fox', dates: ['3 January\n4 May'] }],
    [{ word: 'fox', dates: ['x'.repeat(41)] }],
    [{ word: 'fox', dates: [20260131] }],
    [{ word: 'fox', dates: 'x' }],
    [{ word: 3, dates: ['31 January'] }],
    Array.from({ length: 11 }, () => one),
  ]) {
    assert.deepEqual(parseOpening(opening({ returning: bad })), { refused: 400 }, JSON.stringify(bad));
  }
  assert.ok('request' in parseOpening(opening({ returning: Array.from({ length: 10 }, () => one) })));
  assert.ok('request' in parseOpening(opening({ returning: [{ word: 'x'.repeat(80), dates: ['29 February 2024'] }] })));
  assert.ok('request' in parseOpening(opening({ returning: [{ word: 'fox', dates: ['den 3 december', 'x'.repeat(40)] }] })));
});

const kinds = (...k: Kind[]): Turn[] => k.map((x) => turn(x));
const next = (kind: (typeof NEXT_KINDS)[number]) => ({ kind });
const roundNext = { kind: 'round' as const, questions: [{ kind: 'detail' as const, question: '[q]' }], acknowledgement: null };

test('the order: up to three rounds, then the readings', () => {
  assert.deepEqual([...NEXT_KINDS], ['round', 'readings']);
  assert.ok(follows([], roundNext));
  assert.ok(follows(kinds('round'), roundNext));
  assert.ok(follows(kinds('round', 'round'), roundNext));
  assert.ok(follows([], next('readings')));
  assert.ok(follows(kinds('round'), next('readings')));
  assert.ok(follows(kinds('round', 'round', 'round'), next('readings')));
});

test('nothing past its number', () => {
  assert.ok(!follows(kinds('round', 'round', 'round'), roundNext));
});

test("the model's next turn: a round or the readings", () => {
  const n = (x: unknown) => JSON.stringify({ next: x });
  assert.deepEqual(parseNext(n(roundNext)), roundNext);
  assert.deepEqual(parseNext(n({ ...roundNext, acknowledgement: '[a]' })), { ...roundNext, acknowledgement: '[a]' });
  assert.deepEqual(parseNext(n(next('readings'))), next('readings'));
  const kind = (k: string) => n({ ...roundNext, questions: [{ kind: k, question: '[q]' }] });
  for (const k of ['stood_out', 'session_asking', 'asking', 'bridge']) assert.equal(parseNext(kind(k))?.kind, 'round', k);
  for (const text of ['x', '[]', n(null), n({ ...roundNext, questions: [] }), n({ ...roundNext, questions: [{ kind: 'x', question: '[q]' }] }),
    n({ ...roundNext, questions: Array.from({ length: 4 }, () => roundNext.questions[0]) }),
    n({ ...roundNext, acknowledgement: ' ' }), n({ ...roundNext, more: 1 }), n({ ...roundNext, questions: [{ kind: 'detail', question: '[q]', more: 1 }] }),
    // A line or an image is the retired bridge's: no turn carries one now.
    n({ ...roundNext, line: '[x]' }), n({ ...roundNext, image: '[i]' }), n({ ...roundNext, line: null, image: null }),
    n({ kind: 'round' }), n({ ...next('readings'), questions: roundNext.questions }),
    n({ kind: 'bridge' }), n({ kind: 'bridge', line: null, image: '[i]' }), n({ kind: 'readings', line: '[x]', image: null }),
    n({ kind: 'readings', line: null, image: null }), n({ kind: 'other' }), n({ ...next('readings'), more: 1 }),
    JSON.stringify({ next: next('readings'), more: 1 }), n({ kind: 'question', line: '[q]', image: null })]) {
    assert.equal(parseNext(text), null, text);
  }
});

test("the opening's stand-in: two rounds of placeholders, then the readings", () => {
  const stand = (n: number) => ({ kind: 'detail', question: `[STAND-IN · question ${n}]` });
  const round = { kind: 'round', questions: [stand(1), stand(2), stand(3)], acknowledgement: null };
  assert.deepEqual(standInNext([]), round);
  assert.deepEqual(standInNext(['round']), round);
  assert.deepEqual(standInNext(['round', 'round']), next('readings'));
  assert.deepEqual(standInNext(['round', 'round', 'round']), next('readings'));
});

test("the stand-in's whole walk follows the order", () => {
  const done: Turn[] = [];
  for (;;) {
    const n = standInNext(done.map((t) => t.kind));
    assert.ok(follows(done, n), n.kind);
    if (n.kind === 'readings') break;
    done.push({ kind: 'round', questions: (n.questions ?? []).map((q, i) => ({ n: i + 1, ...q })), acknowledgement: null, answer: 'x' });
  }
  assert.deepEqual(done.map((t) => t.kind), ['round', 'round']);
  assert.deepEqual(turnsOf(JSON.parse(JSON.stringify(done))), done);
});

test("the opening's stand-in reads the turns' kinds, never a word", async () => {
  const request = { lang: 'en', dreams: ['A red door.'], turns: kinds('round'), kept: [] };
  const one = await standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: JSON.stringify(request) }, false);
  assert.deepEqual(one, { text: JSON.stringify({ next: standInNext(['round']) }), usage: ZERO });
  const other = { ...request, dreams: ['Another.'], turns: kinds('round').map((t) => ({ ...t, answer: 'b' })) };
  const two = await standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: JSON.stringify(other) }, false);
  assert.deepEqual(two, one);
  const both = { ...request, turns: kinds('round', 'round') };
  const last = await standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: JSON.stringify(both) }, false);
  assert.deepEqual(last, { text: JSON.stringify({ next: next('readings') }), usage: ZERO });
  await assert.rejects(standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: 'x' }, false));
});

test('a turn asked: the opening step, its prompt, one call', async () => {
  const request = { lang: 'en' as const, dreams: ['A red door.'], turns: kinds('round'), kept: [] };
  const seen: unknown[] = [];
  const got = await openNight([{ name: 'B.md', text: 'two' }], request, async (step, p) => {
    seen.push([step, p]);
    return { text: JSON.stringify({ next: next('readings') }), call: { step, model: 'stand-in-opening', cost: 0, ...ZERO } };
  });
  assert.deepEqual(seen, [['opening', { fixed: ['two'], words: JSON.stringify(request) }]]);
  assert.deepEqual(got, { next: next('readings'), usage: [{ step: 'opening', model: 'stand-in-opening', cost: 0, ...ZERO }] });
});

test('a next turn out of order or unreadable fails it', async () => {
  const request = { lang: 'en' as const, dreams: ['a'], turns: kinds('round', 'round', 'round'), kept: [] };
  for (const text of ['x', JSON.stringify({ next: roundNext })]) {
    const ask = async () => ({ text, call: { step: 'opening' as const, model: 'stand-in' as const, cost: 0, ...ZERO } });
    await assert.rejects(openNight([], request, ask), text);
  }
});
