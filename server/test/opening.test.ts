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
  STAND_IN_IMAGE,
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
const turn = (kind: Kind, over: Partial<Turn> = {}): Turn => ({
  kind,
  line: kind === 'question' ? '[q]' : null,
  image: kind === 'bridge' ? '[i]' : null,
  answer: 'A red door.',
  ...over,
});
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

test('a turn: its kind, line, image and a non-blank answer', () => {
  assert.deepEqual(turnsOf([turn('stoodOut'), turn('question')]), [turn('stoodOut'), turn('question')]);
  const walk = [turn('stance'), turn('asking'), turn('bridge', { line: '[b]' })];
  assert.deepEqual(turnsOf(walk), walk);
  const late = (t: Turn): Turn[] => [turn('stance'), turn('asking'), t];
  for (const bad of [
    'x',
    [null],
    [turn('stoodOut', { answer: ' ' })],
    [turn('stoodOut', { answer: 1 as unknown as string })],
    [turn('question', { line: null })],
    [turn('stance', { line: ' ' })],
    [turn('stance', { image: '[i]' })],
    late(turn('bridge', { image: null })),
    late(turn('bridge', { image: ' ' })),
    late(turn('asking')),
    [{ ...turn('stance'), more: 1 }],
    [{ kind: 'stance', line: null, image: null }],
    [turn('readings' as Kind)],
  ]) {
    assert.equal(turnsOf(bad), null, JSON.stringify(bad));
  }
});

test("an opening's request: the night, its turns in order, kept", () => {
  assert.deepEqual(parseOpening(opening()), { request: { lang: 'en', dreams: ['a'], turns: [], kept: [] } });
  const turns = [turn('stoodOut'), turn('question'), turn('stance')];
  assert.deepEqual(parseOpening(opening({ turns, kept: ['k'] })), {
    request: { lang: 'en', dreams: ['a'], turns, kept: ['k'] },
  });
  for (const body of ['', '[]', opening({ turns: undefined }), opening({ turns: [turn('asking')] }),
    opening({ turns: [turn('question', { answer: '' })] }), opening({ kept: 'k' }), opening({ dreams: [] }),
    opening({ lang: 'de' }), opening({ id: 'x' })]) {
    assert.deepEqual(parseOpening(body), { refused: 400 }, body);
  }
  assert.deepEqual(parseOpening(`${opening({ dreams: ['a'.repeat(MIRROR_LIMIT)] })}`), { refused: 413 });
});

const kinds = (...k: Kind[]): Turn[] => k.map((x) => turn(x));
const next = (kind: (typeof NEXT_KINDS)[number]) => ({ kind, line: null, image: null });

test('the order: what stood out, questions, stance, asking, bridge, readings', () => {
  assert.ok(follows([], next('stoodOut')));
  assert.ok(follows([], { kind: 'question', line: '[q]', image: null }));
  assert.ok(follows(kinds('stoodOut'), { kind: 'question', line: '[q]', image: null }));
  assert.ok(follows(kinds('question'), { kind: 'question', line: '[q]', image: null }));
  assert.ok(follows(kinds('stoodOut', 'question'), next('stance')));
  assert.ok(follows(kinds('stoodOut'), next('stance')));
  assert.ok(follows(kinds('stance'), next('asking')));
  assert.ok(follows(kinds('stance', 'asking'), { kind: 'bridge', line: null, image: '[i]' }));
  assert.ok(follows(kinds('stance', 'asking'), next('readings')));
  assert.ok(follows(kinds('stance', 'asking', 'bridge'), next('readings')));
});

test('what stood out: first, or once more when the questions end', () => {
  assert.ok(follows(kinds('stoodOut', 'question'), next('stoodOut')));
  assert.ok(follows(kinds('question'), next('stoodOut')));
  assert.ok(!follows(kinds('stoodOut'), next('stoodOut')));
  assert.ok(!follows(kinds('question', 'stoodOut', 'question'), next('stoodOut')));
  assert.ok(!follows(kinds('question', 'stoodOut'), { kind: 'question', line: '[q]', image: null }));
  assert.ok(follows(kinds('question', 'stoodOut'), next('stance')));
});

test('nothing out of order, and nothing twice', () => {
  for (const [before, kind] of [
    [[], 'asking'],
    [[], 'bridge'],
    [[], 'readings'],
    [['stance'], 'stance'],
    [['stance'], 'question'],
    [['stance'], 'readings'],
    [['stance', 'asking'], 'stance'],
    [['stance', 'asking', 'bridge'], 'bridge'],
    [['stoodOut'], 'asking'],
  ] as const) {
    const n = kind === 'bridge' ? { kind, line: null, image: '[i]' } : next(kind);
    assert.ok(!follows(kinds(...before), n), `${before.join()} ${kind}`);
  }
});

test("the model's next turn: kind, line or null, image", () => {
  const n = (x: unknown) => JSON.stringify({ next: x });
  assert.deepEqual(parseNext(n(next('stance'))), next('stance'));
  assert.deepEqual(parseNext(n({ kind: 'question', line: '[q]', image: null })), { kind: 'question', line: '[q]', image: null });
  assert.deepEqual(parseNext(n(next('readings'))), next('readings'));
  assert.deepEqual(parseNext(n({ kind: 'bridge', line: null, image: '[i]' })), { kind: 'bridge', line: null, image: '[i]' });
  for (const text of ['x', '[]', n(null), n({ kind: 'question', line: null, image: null }),
    n({ kind: 'bridge', line: null, image: null }), n({ kind: 'readings', line: '[x]', image: null }),
    n({ kind: 'other', line: null, image: null }), n({ ...next('stance'), more: 1 }),
    JSON.stringify({ next: next('stance'), more: 1 }), n({ kind: 'stance', line: '', image: null })]) {
    assert.equal(parseNext(text), null, text);
  }
});

test("the opening's stand-in: two placeholder questions, the rest stand-in lines", () => {
  assert.deepEqual(standInNext([]), next('stoodOut'));
  assert.deepEqual(standInNext(['stoodOut']), { kind: 'question', line: '[STAND-IN · question 1]', image: null });
  assert.deepEqual(standInNext(['stoodOut', 'question']), { kind: 'question', line: '[STAND-IN · question 2]', image: null });
  assert.deepEqual(standInNext(['stoodOut', 'question', 'question']), next('stance'));
  assert.deepEqual(standInNext(['stance']), next('asking'));
  assert.deepEqual(standInNext(['stance', 'asking']), { kind: 'bridge', line: null, image: STAND_IN_IMAGE });
  assert.deepEqual(standInNext(['stance', 'asking', 'bridge']), next('readings'));
  assert.equal(STAND_IN_IMAGE, '[STAND-IN · image]');
});

test("the stand-in's whole walk follows the order", () => {
  const done: Turn[] = [];
  for (;;) {
    const n = standInNext(done.map((t) => t.kind));
    assert.ok(follows(done, n), n.kind);
    if (n.kind === 'readings') break;
    done.push({ ...n, kind: n.kind, answer: 'x' });
  }
  assert.deepEqual(done.map((t) => t.kind), ['stoodOut', 'question', 'question', 'stance', 'asking', 'bridge']);
});

test("the opening's stand-in reads the turns' kinds, never a word", async () => {
  const request = { lang: 'en', dreams: ['A red door.'], turns: kinds('stoodOut'), kept: [] };
  const one = await standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: JSON.stringify(request) }, false);
  assert.deepEqual(one, { text: JSON.stringify({ next: standInNext(['stoodOut']) }), usage: ZERO });
  const other = { ...request, dreams: ['Another.'], turns: kinds('stoodOut').map((t) => ({ ...t, answer: 'b' })) };
  const two = await standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: JSON.stringify(other) }, false);
  assert.deepEqual(two, one);
  await assert.rejects(standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: 'x' }, false));
});

test('a turn asked: the opening step, its prompt, one call', async () => {
  const request = { lang: 'en' as const, dreams: ['A red door.'], turns: kinds('stoodOut'), kept: [] };
  const seen: unknown[] = [];
  const got = await openNight([{ name: 'B.md', text: 'two' }], request, async (step, p) => {
    seen.push([step, p]);
    return { text: JSON.stringify({ next: next('stance') }), call: { step, model: 'stand-in-opening', cost: 0, ...ZERO } };
  });
  assert.deepEqual(seen, [['opening', { fixed: ['two'], words: JSON.stringify(request) }]]);
  assert.deepEqual(got, { next: next('stance'), usage: [{ step: 'opening', model: 'stand-in-opening', cost: 0, ...ZERO }] });
});

test('a next turn out of order or unreadable fails it', async () => {
  const request = { lang: 'en' as const, dreams: ['a'], turns: kinds('stoodOut'), kept: [] };
  for (const text of ['x', JSON.stringify({ next: next('asking') })]) {
    const ask = async () => ({ text, call: { step: 'opening' as const, model: 'stand-in' as const, cost: 0, ...ZERO } });
    await assert.rejects(openNight([], request, ask), text);
  }
});
