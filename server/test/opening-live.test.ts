// The opening composed at run time (the plan's Tasks 8 and 9): D's lines
// with the mirror, then each turn, each entry with its check, the brakes,
// the state the phone carries. No model: every answer is recorded here,
// placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ModelFailure } from '../src/models.ts';
import {
  askingPresent,
  chainOrder,
  composeLines,
  depthScore,
  freshState,
  jobOf,
  type Image,
  type Judged,
  LINE_KEYS,
  type Night,
  NO_LINES,
  openLive,
  returned,
  type State,
  stateOf,
  STATE_LIMIT,
} from '../src/opening-live.ts';
import type { RoundTurn, Turn } from '../src/turns.ts';
import { scripted } from './orchestrate.test.ts';

const marks = { 'TECH·3 English': 'means, symbol of', 'W1 Must': 'rule one' };
const dFile = ['P', ...LINE_KEYS.map((k) => ` ${k} — job of ${k}. ⟨x⟩`)].join('\n');
const pass = { pass: true, broken: [] };
const fail = { pass: false, broken: ['r'] };
const six = (over: Record<string, string> = {}) => JSON.stringify({ ...Object.fromEntries(LINE_KEYS.map((k) => [k, `[${k}]`])), ...over });
const verdicts = (failing: string[] = []) =>
  JSON.stringify(Object.fromEntries(LINE_KEYS.map((k) => [k, failing.includes(k) ? fail : pass])));

test("a line's job, as D's own file states it", () => {
  assert.equal(jobOf(dFile, 'MP21'), 'job of MP21.');
  assert.throws(() => jobOf('nothing', 'W1'), /no-job/);
});

test('the six lines: those D-check fails are null', async () => {
  const { ask, asked } = scripted({ D: [six()], 'D-check': [verdicts(['W3'])] });
  const { lines, usage } = await composeLines(ask, 'en', { marks, dFile });
  assert.equal(lines.W1, '[W1]');
  assert.equal(lines.W3, null);
  assert.equal(usage.length, 2);
  const sent = JSON.parse(asked[1]?.words ?? '{}');
  assert.deepEqual(sent.W1, { line: '[W1]', job: 'job of W1.', rules: ['rule one', '', '', ''] });
  assert.equal(sent.W1_tonight, '[W1]');
});

test('a line holding a list word is never shown', async () => {
  const { ask, asked } = scripted({ D: [six({ W4: 'What it means?' })], 'D-check': [verdicts()] });
  const { lines } = await composeLines(ask, 'en', { marks, dFile });
  assert.equal(lines.W4, null);
  assert.equal('W4' in JSON.parse(asked[1]?.words ?? '{}'), false);
});

test('D or its check unreadable: every line its stand-in', async () => {
  const cases: Record<string, (string | Error)[]>[] = [{ D: ['{"W1":"x"}'] }, { D: [new ModelFailure(529)] }, { D: [six()], 'D-check': ['no'] }];
  for (const answers of cases) {
    assert.deepEqual((await composeLines(scripted(answers).ask, 'en', { marks, dFile })).lines, NO_LINES);
  }
  const { ask, asked } = scripted({});
  assert.deepEqual((await composeLines(ask, 'sv', { marks, dFile })).lines, NO_LINES);
  assert.equal(asked.length, 0);
});

test('the state: as given back, or refused whole', () => {
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full', anchors: [['door']], markers: 'failed' };
  assert.deepEqual(stateOf(JSON.parse(JSON.stringify(s))), s);
  for (const bad of [{ ...s, extra: 1 }, { ...s, seed: 7 }, { ...s, shape: 'x' }, { ...s, images: [{ word: '', dream: 1 }] }, { ...s, stop: 'x' },
    { ...s, stop: 'no_yield' }, { ...s, f: null }, { ...s, oneImage: false }, { ...s, anchors: ['door'] }, { ...s, anchors: [[1]] }]) {
    assert.equal(stateOf(bad), undefined);
  }
});

const night = (turns: Turn[] = [], dreams = ['a door in the field. the bell rang'], over: Partial<Night> = {}): Night => ({ lang: 'en', dreams, turns, seed: 7, ...over });
const FLOOR = { exact: ['I'], anyCase: ['me', 'my'] };
const ctx = {
  marks,
  rulesOf: (id: string) => `[rules ${id}]`,
  nothing: ['none'],
  labels: ['Jungian'],
  firstPerson: FLOOR,
  recompose: { file: 'Again:\n{{broken_rules}}', rules: { E: { E4: 'asks what something means' } } },
};
const inv = (images: Image[], shape = 'full') => JSON.stringify({ images, shape });
const none = JSON.stringify({ missing: [] });
const rq = (n: number, kind: string, word: string, question: string, source = 'account') => ({ n, kind, anchor: { word, source }, question });
const THREE = [
  rq(1, 'figure', 'a door', 'What was a door to you?'),
  rq(2, 'feeling', 'the bell', 'Was the bell calm, sharp or something else?'),
  rq(3, 'detail', 'the field', 'What was in the field?'),
];
const prev = (over: Record<string, unknown> = {}) => ({
  answers: [{ n: 1, span: null }, { n: 2, span: null }, { n: 3, span: null }],
  new_images: [],
  new_association: false,
  association_image: null,
  asked_about_dream: null,
  brought_something_new: true,
  thanked: false,
  asked_what_app_is: false,
  ...over,
});
const e = (previous: unknown, round: unknown[] | null) => JSON.stringify({ previous, acknowledgement: null, round: round === null ? null : { questions: round } });
const passed = JSON.stringify({ pass: true, broken: [] });
const roundTurn = (answer: string, over: Partial<RoundTurn> = {}): RoundTurn => ({
  kind: 'round',
  questions: THREE.map((q) => ({ n: q.n, kind: q.kind as RoundTurn['questions'][number]['kind'], question: q.question })),
  acknowledgement: null,
  answer,
  ...over,
});
const bridgeTurn = (answer: string): Turn => ({ kind: 'bridge', line: null, image: 'a door', answer });

test('the first call: the inventory, then round one', async () => {
  const missing = JSON.stringify({ missing: [{ word: 'the bell', dream: 1 }, { word: 'a cat', dream: 1 }] });
  const { ask, asked: sent } = scripted({ C: [inv([{ word: 'a door', dream: 1 }])], 'C-check': [missing], E: [e(null, THREE)], 'E-check': [passed] });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.deepEqual(opened.next, {
    kind: 'round',
    line: null,
    image: null,
    questions: THREE.map((q) => ({ kind: q.kind, question: q.question })),
    acknowledgement: null,
  });
  assert.deepEqual(opened.state.images, [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }]);
  assert.deepEqual(opened.state.anchors, [['a door', 'the bell', 'the field']]);
  assert.deepEqual(opened.state.judged, []);
  assert.deepEqual(sent.map((a) => a.id), ['C', 'C-check', 'E', 'E-check']);
  assert.equal(JSON.parse(sent[2]?.words ?? '{}').shape, 'full');
  assert.equal(opened.usage.length, 4);
});

test('one image or a fragment: round one all the same', async () => {
  const { ask } = scripted({ C: [inv([{ word: 'a door', dream: 1 }], 'fragment')], 'C-check': [none], E: [e(null, THREE)], 'E-check': [passed] });
  assert.equal((await openLive(ask, night(), undefined, ctx)).next.kind, 'round');
});

test('C naming an image not told: again once, round one asked', async () => {
  const { ask } = scripted({ C: [inv([{ word: 'a cat', dream: 1 }]), 'no'], E: [e(null, THREE)], 'E-check': [passed] });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.equal(opened.state.images, null);
  assert.equal(opened.next.kind, 'round');
});

test('E failing twice at round one: no round, opening goes on', async () => {
  const { ask } = scripted({
    C: [inv([{ word: 'a door', dream: 1 }])],
    'C-check': [none],
    E: ['no', new ModelFailure(500)],
    G: [JSON.stringify({ dreams: [] })],
    I: [JSON.stringify({ W5: 'What does it touch?' })],
  });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.equal(opened.state.stop, 'composition_failed');
  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
  assert.equal(opened.next.kind, 'bridge');
});

test('no prompt holds kept lines or an earlier night', async () => {
  const sentence = 'an invented kept sentence';
  const returning = [{ word: 'red door', dates: ['2026-03-04'] }];
  const { ask, asked: sent } = scripted({
    C: [inv([{ word: 'a door', dream: 1 }], 'fragment')],
    'C-check': [none],
    E: [e(null, THREE)],
    'E-check': [passed],
  });
  await openLive(ask, { ...night([], undefined, { returning }), kept: [sentence] } as Night, undefined, ctx);
  assert.ok(sent.length >= 4);
  assert.equal(sent.some((a) => JSON.stringify(a).includes(sentence)), false);
  const e0 = JSON.parse(sent.find((a) => a.id === 'E')?.words ?? '{}');
  assert.deepEqual(e0.returning, returning);
  assert.deepEqual(Object.keys(e0).sort(), ['account', 'earlier_rounds', 'inventory', 'last_reply', 'returning', 'round_number', 'shape']);
});

const asked = (over: Partial<State> = {}): State => ({
  ...freshState(),
  images: [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }],
  shape: 'full',
  anchors: [['a door', 'the bell', 'the field']],
  ...over,
});
const reply = 'the bell was sharp, and a ladder';
const sharp = prev({ answers: [{ n: 1, span: null }, { n: 2, span: 'the bell was sharp' }, { n: 3, span: null }], new_images: [{ word: 'a ladder', dream: 1 }] });

test('a reply read: new image kept, second round asked, anchors kept', async () => {
  const next = [rq(1, 'follow_up', 'a ladder', 'What was a ladder for?', 'answer'), rq(2, 'detail', 'the bell', 'What was the bell like when it rang?'), rq(3, 'image', 'the field', 'What was in the field at night?')];
  const { ask } = scripted({ E: [e(sharp, next)], 'E-check': [passed] });
  const opened = await openLive(ask, night([roundTurn(reply)]), asked(), ctx);
  assert.equal(opened.next.kind, 'round');
  assert.deepEqual(opened.state.images?.at(-1), { word: 'a ladder', dream: 1 });
  assert.equal(opened.state.judged.length, 1);
  assert.equal(opened.state.judged[0]?.brought, true);
  assert.deepEqual(opened.state.anchors, [['a door', 'the bell', 'the field'], ['a ladder', 'the bell', 'the field']]);
});

test('a reply brought nothing new: rounds end, markers and bridge follow', async () => {
  const { ask, asked: sent } = scripted({
    E: [e(prev({ brought_something_new: false, answers: [{ n: 1, span: 'the bell was sharp' }, { n: 2, span: null }, { n: 3, span: null }] }), THREE)],
    G: [JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }] }] }] })],
    'G-check': [JSON.stringify({ fail: [] })],
    I: [JSON.stringify({ W5: 'What does a door touch?' })],
    'I-check': [JSON.stringify({ should_hold: false, pass: true, broken: [] })],
  });
  const opened = await openLive(ask, night([roundTurn('the bell was sharp')]), asked(), ctx);
  assert.deepEqual(opened.next, { kind: 'bridge', line: 'What does a door touch?', image: 'a door' });
  assert.deepEqual(sent.map((a) => a.id), ['E', 'G', 'G-check', 'I', 'I-check']);
  assert.equal(opened.state.judged.length, 1);
  assert.equal(opened.state.stop, null);
  assert.equal(JSON.parse(sent.find((a) => a.id === 'I-check')?.words ?? '{}').rules, '[rules I]');
});

test('a reply of only "nothing": no E call; the rounds end', async () => {
  const { ask, asked: sent } = scripted({ G: [JSON.stringify({ dreams: [] })], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night([roundTurn('Nothing.')]), asked(), ctx);
  assert.equal(sent.some((a) => a.id === 'E'), false);
  assert.equal(opened.state.judged[0]?.brought, false);
  assert.equal(opened.next.kind, 'readings');
});

test('three rounds answered: E reads the last reply alone, then markers', async () => {
  const { ask, asked: sent } = scripted({
    E: [e(prev({ answers: [{ n: 1, span: 'the bell was sharp' }, { n: 2, span: null }, { n: 3, span: null }] }), THREE)],
    G: [JSON.stringify({ dreams: [] })],
    I: [JSON.stringify({ held_back: true })],
  });
  const turns = [roundTurn('a'), roundTurn('b'), roundTurn('the bell was sharp')];
  const opened = await openLive(ask, night(turns), asked({ anchors: [['a'], ['b'], ['c']] }), ctx);
  assert.equal(JSON.parse(sent[0]?.words ?? '{}').round_number, null);
  assert.equal(opened.next.kind, 'readings', 'no marker, two images: the reading chooses');
  assert.equal(opened.state.judged.length, 1);
});

test('E failing twice at a later round: composition_failed, rounds end', async () => {
  const { ask } = scripted({ E: ['no', new ModelFailure(500)], G: [JSON.stringify({ dreams: [] })], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night([roundTurn('the bell was sharp')]), asked(), ctx);
  assert.equal(opened.state.stop, 'composition_failed');
  assert.equal(opened.next.kind, 'readings');
});

test('a stopped opening asks no more rounds', async () => {
  const { ask, asked: sent } = scripted({ G: [JSON.stringify({ dreams: [] })], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night([roundTurn('x')]), asked({ stop: 'composition_failed' }), ctx);
  assert.equal(sent.some((a) => a.id === 'E'), false);
  assert.equal(opened.next.kind, 'readings');
});

test('the bridge answered: the readings, no call', async () => {
  const { ask, asked: sent } = scripted({});
  const opened = await openLive(ask, night([roundTurn('x'), bridgeTurn('y')]), asked(), ctx);
  assert.deepEqual(opened.next, { kind: 'readings', line: null, image: null });
  assert.equal(sent.length, 0);
});

const g = JSON.stringify({
  dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }, { marker: 'b', evidence: 'not said' }] }] }],
});
const atEnd = [roundTurn('a door, mostly. nothing more')];
const finished = (over: Partial<State> = {}): State => asked({ stop: 'composition_failed', ...over });

test('the rounds over: markers, chain, bridge', async () => {
  const { ask, asked: sent } = scripted({
    G: [g],
    'G-check': [JSON.stringify({ fail: [] })],
    I: [JSON.stringify({ W5: 'What does a door touch?' })],
    'I-check': [JSON.stringify({ should_hold: false, pass: true, broken: [] })],
  });
  const opened = await openLive(ask, night(atEnd), finished(), ctx);
  assert.deepEqual(opened.state.markers, [{ dream: 1, word: 'a door', marker: 'a', evidence: 'a door in the field' }]);
  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
  assert.deepEqual(opened.next, { kind: 'bridge', line: 'What does a door touch?', image: 'a door' });
  const gWords = JSON.parse(sent.find((a) => a.id === 'G')?.words ?? '{}');
  assert.equal(gWords.answers[0].answer, 'a door, mostly. nothing more');
  assert.equal(gWords.answers[0].questions.length, 3);
  assert.deepEqual(gWords.answers[0].anchors, ['a door', 'the bell', 'the field']);
  assert.equal(gWords.stood_out, null);
});

test('a round asking a bridge: markers and chain, no bridge', async () => {
  const asksBridge = roundTurn('a door, mostly', { questions: [{ n: 1, kind: 'bridge', question: 'What does a door touch?' }] });
  const { ask, asked: sent } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })] });
  const opened = await openLive(ask, night([asksBridge]), finished(), ctx);
  assert.equal(opened.next.kind, 'readings');
  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
  assert.equal(sent.some((a) => a.id === 'I' || a.id === 'I-check'), false);
});

test('the bridge held back, or its stand-in with the word', async () => {
  const run = async (more: Record<string, string[]>) =>
    (await openLive(scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], ...more }).ask, night(atEnd), finished(), ctx)).next;
  assert.equal((await run({ I: [JSON.stringify({ held_back: true })] })).kind, 'readings');
  assert.equal(
    (await run({ I: [JSON.stringify({ W5: 'What does a door touch?' })], 'I-check': [JSON.stringify({ should_hold: true, pass: false, broken: [] })] })).kind,
    'readings',
  );
  assert.deepEqual(await run({ I: [JSON.stringify({ W5: 'What does it touch?' })] }), { kind: 'bridge', line: null, image: 'a door' });
});

test('G failing twice: the chain stands on the inventory', async () => {
  const { ask } = scripted({ G: ['x', 'y'], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night(atEnd), finished({ images: [{ word: 'a door', dream: 1 }] }), ctx);
  assert.equal(opened.state.markers, 'failed');
  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
});

test('a night with no image: no bridge', async () => {
  const { ask } = scripted({ G: [JSON.stringify({ dreams: [] })] });
  const opened = await openLive(ask, night(atEnd), finished({ images: [] }), ctx);
  assert.equal(opened.next.kind, 'readings');
});

test('a Swedish night: no round, the stand-in bridge', async () => {
  const { ask, asked: sent } = scripted({ C: [inv([{ word: 'a door', dream: 1 }])], 'C-check': [none], G: [g], 'G-check': [JSON.stringify({ fail: [] })] });
  const sv = { ...night(), lang: 'sv' as const };
  const opened = await openLive(ask, sv, undefined, ctx);
  assert.deepEqual(opened.next, { kind: 'bridge', line: null, image: 'a door' });
  assert.equal(sent.some((a) => a.id === 'E' || a.id === 'I'), false);
});

test('the chain: pointed, came back, the seed; then the spill', () => {
  const door = { word: 'a door', dream: 1 };
  const bell = { word: 'the bell', dream: 1 };
  const boat = { word: 'a boat', dream: 2 };
  const m = (i: Image) => ({ ...i, marker: 'a' as const, evidence: 'x' });
  assert.deepEqual(chainOrder([m(door), m(bell)], [bell], [], 1)[0], bell);
  assert.deepEqual(chainOrder([m(door), m(bell), m(boat)], [], [boat], 1)[0], boat);
  assert.deepEqual(chainOrder([m(door), m(bell)], [door, bell], [bell], 1)[0], bell);
  const tie = chainOrder([m(door), m(bell), m(boat)], [], [], 5);
  assert.deepEqual(tie, chainOrder([m(door), m(bell), m(boat)], [], [], 5));
  assert.equal(tie.length, 3);
});

test('what came back, and the depth score', () => {
  const images = [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }];
  const turns = [roundTurn('then the bell rang, a door too')];
  assert.deepEqual(returned(images, turns, [['a door', 'the bell', 'the field']]), [], 'both anchored');
  const only = [roundTurn('then the bell rang', { questions: [{ n: 1, kind: 'detail', question: 'What was it?' }] })];
  assert.deepEqual(returned(images, only, [['a door']]), [images[1]]);
  assert.deepEqual(returned(images, only, [['the bell']]), []);
  const named = [roundTurn('then the bell rang', { questions: [{ n: 1, kind: 'detail', question: 'What was the bell like?' }] })];
  assert.deepEqual(returned(images, named, [[]]), [], 'asked about by name');
  const state = asked({ markers: [{ dream: 1, word: 'a door', marker: 'a', evidence: 'x' }, { dream: 1, word: 'a door', marker: 'b', evidence: 'y' }] });
  assert.equal(depthScore(state), 2);
  assert.equal(depthScore({ ...state, markers: 'failed' }), 1);
  assert.equal(depthScore({ ...state, markers: null }), 1);
});

// Head's message 52 (question 30): an asking answer the filed list calls none is no asking for K's purchase; the score follows it (head's message 54, item 4).
const judgedWith = (over: Partial<Judged>): Judged => ({ newImages: [], association: false, associationImage: null, asked: null, thanked: false, brought: true, asking: null, ...over });
test('a reply on the nothing list is not an asking', () => {
  const answered = asked({ judged: [judgedWith({ asking: 'Nothing.' })], markers: [] });
  assert.equal(askingPresent(answered), true);
  assert.equal(askingPresent(answered, ['nothing', 'inga']), false);
  assert.equal(askingPresent(asked({ judged: [judgedWith({ asking: 'the bell' })] }), ['nothing']), true);
  assert.equal(askingPresent(asked({ judged: [judgedWith({ asking: 'Nothing.', asked: 'was it a bell' })] }), ['nothing']), true, 'a question about the dream is an asking');
  assert.equal(depthScore(answered, ['nothing']), 1);
  assert.equal(depthScore(asked({ judged: [judgedWith({ asking: ' NOTHING!! ' })], markers: [] }), ['nothing']), 1);
  assert.equal(depthScore(asked({ judged: [judgedWith({ asking: 'nothing at all' })], markers: [] }), ['nothing']), 2);
  assert.equal(depthScore(asked({ markers: [] }), ['nothing']), 1);
  assert.equal(depthScore(answered), 2, 'until the list is filed, only no answer is none');
});

test('G-check drops the markers it fails', async () => {
  const two = JSON.stringify({
    dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }, { marker: 'b', evidence: 'the bell rang' }] }] }],
  });
  const fails = JSON.stringify({ fail: [{ dream: 1, word: 'a door', marker: 'b', why: 'x' }] });
  const { ask } = scripted({ G: [two], 'G-check': [fails], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night(atEnd), finished(), ctx);
  assert.deepEqual(opened.state.markers, [{ dream: 1, word: 'a door', marker: 'a', evidence: 'a door in the field' }]);
});

test('G evidence may stand on a reply to a round', async () => {
  const said = JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'nothing more' }] }] }] });
  const { ask } = scripted({ G: [said], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night(atEnd), finished(), ctx);
  assert.equal((opened.state.markers as unknown[]).length, 1);
});

// The Opus review of the opening (D91): the state read whole, the bridge's rule about other images, and what G may name.
test('the state: a bad judgement, marker or chosen is refused', () => {
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full' };
  const one = { newImages: [], association: false, associationImage: null, asked: null, thanked: false, brought: true, asking: null };
  const bad = [
    { ...s, judged: [{ ...one, thanked: 'yes' }] },
    { ...s, judged: [{ ...one, extra: 1 }] },
    { ...s, judged: [{ ...one, brought: 1 }] },
    { ...s, judged: [{ ...one, asking: '' }] },
    { ...s, judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false }] },
    { ...s, markers: [{ dream: 1, word: 'door', marker: 'z', evidence: 'x' }] },
    { ...s, markers: 'maybe' },
    { ...s, chosen: { word: '', dream: 1 } },
    { ...s, chosen: 'door' },
  ];
  for (const x of bad) assert.equal(stateOf(JSON.parse(JSON.stringify(x))), undefined);
  assert.deepEqual(stateOf(JSON.parse(JSON.stringify({ ...s, judged: [one] })))?.judged, [one]);
});

test('the bridge: another image of the same word is no echo', async () => {
  const twice = night(atEnd, ['a door in the field', 'a door in the hall']);
  const two = finished({ images: [{ word: 'a door', dream: 1 }, { word: 'a door', dream: 2 }] });
  const { ask } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ W5: 'What does a door touch?' })], 'I-check': [JSON.stringify({ should_hold: false, pass: true, broken: [] })] });
  assert.equal((await openLive(ask, twice, two, ctx)).next.line, 'What does a door touch?');
});

test('the bridge: an image inside the chosen words is no echo', async () => {
  const wide = finished({ images: [{ word: 'a door in the field', dream: 1 }, { word: 'a door', dream: 1 }] });
  const marks = JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door in the field', markers: [{ marker: 'a', evidence: 'a door in the field' }] }] }] });
  const { ask } = scripted({ G: [marks], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ W5: 'What was a door in the field?' })], 'I-check': [JSON.stringify({ should_hold: false, pass: true, broken: [] })] });
  const opened = await openLive(ask, night(atEnd), wide, ctx);
  assert.equal(opened.state.chosen?.word, 'a door in the field');
  assert.equal(opened.next.line, 'What was a door in the field?');
});

test("the bridge gets the reply to a round anchored on it", async () => {
  const { ask, asked: sent } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ held_back: true })] });
  await openLive(ask, night([roundTurn('it had a latch')]), finished(), ctx);
  const words = JSON.parse(sent.find((a) => a.id === 'I')?.words ?? '{}');
  assert.ok(words.sentences.includes('it had a latch'));
  assert.ok(words.sentences.includes('a door in the field.'));
});

test('a marker on an image the inventory lacks is dropped', async () => {
  const ghost = JSON.stringify({
    dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }] }, { word: 'a ghost', markers: [{ marker: 'a', evidence: 'the bell rang' }] }] }],
  });
  const { ask } = scripted({ G: [ghost], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night(atEnd), finished(), ctx);
  assert.deepEqual(opened.state.markers, [{ dream: 1, word: 'a door', marker: 'a', evidence: 'a door in the field' }]);
});

// D186 (question 9): the state the phone keeps is bounded, so its next request is never too long.
test('a state past its bound is refused, or loses its markers', async () => {
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full' };
  assert.equal(stateOf({ ...s, anchors: [['x'.repeat(STATE_LIMIT)]] }), undefined);
  const long = `a door ${'in the field '.repeat(6000)}`.trim();
  const marks = JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: long }] }] }] });
  const { ask } = scripted({ G: [marks], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night(atEnd, [long]), finished(), ctx);
  assert.equal(opened.state.markers, null);
  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
  assert.ok(JSON.stringify(opened.state).length <= STATE_LIMIT);
  assert.equal(opened.next.kind, 'readings');
});
