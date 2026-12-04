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
  LINE_KEYS,
  type Night,
  NO_LINES,
  openLive,
  returned,
  type State,
  stateOf,
  STATE_LIMIT,
  stoodOutSet,
} from '../src/opening-live.ts';
import type { Turn } from '../src/turns.ts';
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
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full', anchors: ['door'], markers: 'failed', f: 'unjudged' };
  assert.deepEqual(stateOf(JSON.parse(JSON.stringify(s))), s);
  for (const bad of [{ ...s, extra: 1 }, { ...s, seed: 7 }, { ...s, shape: 'x' }, { ...s, images: [{ word: '', dream: 1 }] }, { ...s, stop: 'x' }]) {
    assert.equal(stateOf(bad), undefined);
  }
});

const night = (turns: Turn[] = [], dreams = ['a door in the field. the bell rang']): Night => ({ lang: 'en', dreams, turns, seed: 7 });
const ctx = { marks, rulesOf: (id: string) => `[rules ${id}]` };
const inv = (images: Image[], shape = 'full') => JSON.stringify({ images, shape });
const none = JSON.stringify({ missing: [] });
const t = (kind: Turn['kind'], answer: string, line: string | null = null, image: string | null = null): Turn => ({ kind, line, image, answer });
const q = (anchor: string, question: string, previous: unknown = null) =>
  JSON.stringify({ previous, next: { kind: 'frame', anchor, question } });
const judged = (over: Record<string, unknown> = {}) => ({
  new_images: [],
  new_association: false,
  association_image: null,
  asked_about_dream: null,
  thanked: false,
  asked_what_app_is: false,
  ...over,
});

test('the first call: the inventory, then what stood out', async () => {
  const missing = JSON.stringify({ missing: [{ word: 'the bell', dream: 1 }, { word: 'a cat', dream: 1 }] });
  const { ask } = scripted({ C: [inv([{ word: 'a door', dream: 1 }])], 'C-check': [missing] });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.deepEqual(opened.next, { kind: 'stoodOut', line: null, image: null });
  assert.deepEqual(opened.state.images, [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }]);
  assert.equal(opened.usage.length, 2);
});

test('no prompt holds a kept sentence', async () => {
  const sentence = 'an invented kept sentence';
  const { ask, asked } = scripted({
    C: [inv([{ word: 'a door', dream: 1 }], 'fragment')],
    'C-check': [none],
    E: [q('a door', 'Where was it?')],
    'E-check': [JSON.stringify(pass)],
  });
  await openLive(ask, { ...night(), kept: [sentence] } as Night, undefined, ctx);
  assert.ok(asked.length >= 4);
  assert.equal(asked.some((a) => JSON.stringify(a).includes(sentence)), false);
});

test('C naming an image not told: again once, then unknown', async () => {
  const { ask } = scripted({ C: [inv([{ word: 'a cat', dream: 1 }]), 'no'] });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.equal(opened.state.images, null);
  assert.equal(opened.next.kind, 'stoodOut');
});

test('one image: no stood-out, the first question at once', async () => {
  const { ask } = scripted({
    C: [inv([{ word: 'a door', dream: 1 }], 'fragment')],
    'C-check': [none],
    E: [q('a door', 'Where was it?')],
    'E-check': [JSON.stringify(pass)],
  });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.deepEqual(opened.next, { kind: 'question', line: 'Where was it?', image: null });
  assert.equal(opened.state.oneImage, true);
  assert.deepEqual(opened.state.anchors, ['a door']);
});

const asked = (over: Partial<State> = {}): State => ({
  ...freshState(),
  images: [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }],
  shape: 'full',
  ...over,
});

test('a question checked, composed again once; list words refused', async () => {
  const { ask } = scripted({
    E: [q('a door', 'What it means?'), q('a door', 'What colour was it?')],
    'E-check': [JSON.stringify(pass)],
  });
  const opened = await openLive(ask, night([t('stoodOut', 'the door')]), asked(), ctx);
  assert.equal(opened.next.line, 'What colour was it?');
  const two = scripted({ E: [q('a door', 'Where? When?'), q('a door', 'Where was it?')], 'E-check': [JSON.stringify(fail), JSON.stringify(pass)] });
  assert.equal((await openLive(two.ask, night([t('stoodOut', 'x')]), asked(), ctx)).next.kind, 'stance');
});

test('an answer bringing a new image: kept, asked on', async () => {
  const prev = judged({ new_images: [{ word: 'a ladder', dream: 1 }] });
  const { ask } = scripted({ E: [q('a ladder', 'Where did it lead?', prev)], 'E-check': [JSON.stringify(pass)] });
  const turns = [t('stoodOut', 'the door'), t('question', 'there was a ladder too', 'What was there?')];
  const opened = await openLive(ask, night(turns), asked({ anchors: ['a door'] }), ctx);
  assert.equal(opened.next.kind, 'question');
  assert.deepEqual(opened.state.images?.at(-1), { word: 'a ladder', dream: 1 });
  assert.equal(opened.state.judged.length, 1);
});

test('two dry answers in a row: no_yield, then the stance', async () => {
  const { ask } = scripted({ E: [q('a door', 'Anything else?', judged())] });
  const turns = [t('stoodOut', 'x'), t('question', 'no', 'Q1?'), t('question', 'no', 'Q2?')];
  const state = asked({ anchors: ['a door', 'a door'], judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false }] });
  const opened = await openLive(ask, night(turns), state, ctx);
  assert.deepEqual(opened.next, { kind: 'stance', line: null, image: null });
  assert.equal(opened.state.stop, 'no_yield');
});

test('E failing twice: composition_failed, then the stance (N20)', async () => {
  const { ask } = scripted({ E: ['no', new ModelFailure(500)] });
  const opened = await openLive(ask, night([t('stoodOut', 'x')]), asked(), ctx);
  assert.equal(opened.state.stop, 'composition_failed');
  assert.equal(opened.next.kind, 'stance');
});

test('a night grown past one image: the late stood-out', async () => {
  const { ask } = scripted({ E: [q('a door', 'More?', judged())] });
  const state = asked({ oneImage: true, anchors: ['a door', 'a door'], judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false }] });
  const opened = await openLive(ask, night([t('question', 'no', 'Q1?'), t('question', 'no', 'Q2?')]), state, ctx);
  assert.equal(opened.next.kind, 'stoodOut');
});

test('after the stance: F, then the asking', async () => {
  const f = JSON.stringify({ answers: [{ kind: 'stance', asked_about_dream: 'why the bell?', thanked: true, asked_what_app_is: false }] });
  const turns = [t('stoodOut', 'x'), t('stance', 'why the bell? thanks')];
  const { ask } = scripted({ F: [f] });
  const opened = await openLive(ask, night(turns), asked({ stop: 'no_yield' }), ctx);
  assert.equal(opened.next.kind, 'asking');
  assert.deepEqual(opened.state.f, { asked: ['why the bell?'], thanked: true });
  assert.equal((await openLive(scripted({ F: ['x'] }).ask, night(turns), asked({ stop: 'no_yield' }), ctx)).state.f, 'unjudged');
});

const g = JSON.stringify({
  dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }, { marker: 'b', evidence: 'not said' }] }] }],
});
const atAsking = [t('stoodOut', 'a door, mostly'), t('stance', 'x'), t('asking', 'y')];

test('after the asking: markers, chain, bridge', async () => {
  const { ask, asked: sent } = scripted({
    G: [g],
    'G-check': [JSON.stringify({ fail: [] })],
    I: [JSON.stringify({ W5: 'What does a door touch?' })],
    'I-check': [JSON.stringify({ should_hold: false, pass: true, broken: [] })],
  });
  const opened = await openLive(ask, night(atAsking), asked({ stop: 'no_yield', f: 'unjudged' }), ctx);
  assert.deepEqual(opened.state.markers, [{ dream: 1, word: 'a door', marker: 'a', evidence: 'a door in the field' }]);
  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
  assert.deepEqual(opened.next, { kind: 'bridge', line: 'What does a door touch?', image: 'a door' });
  assert.equal(JSON.parse(sent.find((a) => a.id === 'I-check')?.words ?? '{}').rules, '[rules I]');
});

test('the bridge held back, or its stand-in with the word', async () => {
  const run = async (more: Record<string, string[]>) =>
    (await openLive(scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], ...more }).ask, night(atAsking), asked({ stop: 'no_yield' }), ctx)).next;
  assert.equal((await run({ I: [JSON.stringify({ held_back: true })] })).kind, 'readings');
  assert.equal(
    (await run({ I: [JSON.stringify({ W5: 'What does a door touch?' })], 'I-check': [JSON.stringify({ should_hold: true, pass: false, broken: [] })] })).kind,
    'readings',
  );
  assert.deepEqual(await run({ I: [JSON.stringify({ W5: 'What does it touch?' })] }), { kind: 'bridge', line: null, image: 'a door' });
});

test('G failing twice: the chain stands on what was pointed at', async () => {
  const { ask } = scripted({ G: ['x', 'y'], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night(atAsking), asked({ stop: 'no_yield' }), ctx);
  assert.equal(opened.state.markers, 'failed');
  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
});

test('a night with no image: no bridge', async () => {
  const { ask } = scripted({ G: [JSON.stringify({ dreams: [] })] });
  const opened = await openLive(ask, night([t('stance', 'x'), t('asking', 'y')]), asked({ images: [], stop: 'no_yield' }), ctx);
  assert.equal(opened.next.kind, 'readings');
});

test('a Swedish night: no question, the stand-in bridge', async () => {
  const { ask, asked: sent } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })] });
  const sv = { ...night(atAsking), lang: 'sv' as const };
  assert.deepEqual((await openLive(ask, sv, asked({ stop: null }), ctx)).next, { kind: 'bridge', line: null, image: 'a door' });
  assert.equal(sent.some((a) => a.id === 'E' || a.id === 'I'), false);
  assert.equal((await openLive(scripted({}).ask, { ...night([t('stoodOut', 'x')]), lang: 'sv' }, asked(), ctx)).next.kind, 'stance');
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

test('stood out, came back, and the depth score', () => {
  const images = [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }];
  const turns = [t('stoodOut', 'A door, yes'), t('question', 'then the bell rang', 'What was it like?'), t('asking', 'nothing')];
  assert.deepEqual(stoodOutSet(images, turns), [images[0]]);
  assert.deepEqual(returned(images, turns, ['a door']), [images[1]]);
  assert.deepEqual(returned(images, turns, ['the bell']), []);
  const state = asked({ markers: [{ dream: 1, word: 'a door', marker: 'a', evidence: 'x' }, { dream: 1, word: 'a door', marker: 'b', evidence: 'y' }] });
  assert.equal(depthScore(turns, state), 3);
  assert.equal(depthScore(turns.slice(0, 2), state), 2);
  assert.equal(depthScore([], { ...state, markers: 'failed' }), 1);
});

// Head's message 52 (question 30): an asking answer the filed list calls none is no asking for K's purchase; the score follows it (head's message 54, item 4).
test('an asking answer on the nothing list is not an asking', () => {
  const turns = [t('asking', 'Nothing.')];
  assert.equal(askingPresent(turns, asked()), true);
  assert.equal(askingPresent(turns, asked(), ['nothing', 'inga']), false);
  assert.equal(askingPresent([t('asking', 'the bell')], asked(), ['nothing']), true);
  assert.equal(askingPresent(turns, asked({ f: { asked: ['was it a bell'], thanked: false } }), ['nothing']), true);
  // Head's message 54, item 4: an asking of "nothing" adds 0 to the score, by the same test.
  assert.equal(depthScore(turns, asked({ markers: [] }), ['nothing']), 1);
  assert.equal(depthScore([t('asking', ' NOTHING!! ')], asked({ markers: [] }), ['nothing']), 1);
  assert.equal(depthScore([t('asking', 'nothing at all')], asked({ markers: [] }), ['nothing']), 2);
  assert.equal(depthScore([], asked({ markers: [] }), ['nothing']), 1);
  assert.equal(depthScore(turns, asked({ markers: [] })), 2, 'until the list is filed, only no answer is none');
});

test('G-check drops the markers it fails', async () => {
  const two = JSON.stringify({
    dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }, { marker: 'b', evidence: 'the bell rang' }] }] }],
  });
  const fails = JSON.stringify({ fail: [{ dream: 1, word: 'a door', marker: 'b', why: 'x' }] });
  const { ask } = scripted({ G: [two], 'G-check': [fails], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night(atAsking), asked({ stop: 'no_yield' }), ctx);
  assert.deepEqual(opened.state.markers, [{ dream: 1, word: 'a door', marker: 'a', evidence: 'a door in the field' }]);
});

// The Opus review of the opening (D91): the state read whole, E's stop independent of its next question,
// the bridge's rule about other images, and what G and E may name.
test('the state: a bad judgement, marker, F or chosen is refused', () => {
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full' };
  const one = { newImages: [], association: false, associationImage: null, asked: null, thanked: false };
  const bad = [
    { ...s, judged: [{ ...one, thanked: 'yes' }] },
    { ...s, judged: [{ ...one, extra: 1 }] },
    { ...s, markers: [{ dream: 1, word: 'door', marker: 'z', evidence: 'x' }] },
    { ...s, markers: 'maybe' },
    { ...s, f: { asked: [1], thanked: true } },
    { ...s, f: 'judged' },
    { ...s, chosen: { word: '', dream: 1 } },
    { ...s, chosen: 'door' },
  ];
  for (const x of bad) assert.equal(stateOf(JSON.parse(JSON.stringify(x))), undefined);
  assert.deepEqual(stateOf(JSON.parse(JSON.stringify({ ...s, judged: [one] })))?.judged, [one]);
});

test('a second dry answer stops the questions, whatever E asks next', async () => {
  const { ask } = scripted({ E: [q('a door', 'Anything else? Or not?', judged())] });
  const turns = [t('stoodOut', 'x'), t('question', 'no', 'Q1?'), t('question', 'no', 'Q2?')];
  const state = asked({ anchors: ['a door', 'a door'], judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false }] });
  const opened = await openLive(ask, night(turns), state, ctx);
  assert.equal(opened.state.stop, 'no_yield');
  assert.equal(opened.next.kind, 'stance');
});

test('the bridge: another image of the same word is no echo', async () => {
  const twice = night(atAsking, ['a door in the field', 'a door in the hall']);
  const two = asked({ stop: 'no_yield', images: [{ word: 'a door', dream: 1 }, { word: 'a door', dream: 2 }] });
  const { ask } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ W5: 'What does a door touch?' })], 'I-check': [JSON.stringify({ should_hold: false, pass: true, broken: [] })] });
  assert.equal((await openLive(ask, twice, two, ctx)).next.line, 'What does a door touch?');
});

test('the bridge: an image inside the chosen words is no echo', async () => {
  const wide = asked({ stop: 'no_yield', images: [{ word: 'a door in the field', dream: 1 }, { word: 'a door', dream: 1 }] });
  const marks = JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door in the field', markers: [{ marker: 'a', evidence: 'a door in the field' }] }] }] });
  const { ask } = scripted({ G: [marks], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ W5: 'What was a door in the field?' })], 'I-check': [JSON.stringify({ should_hold: false, pass: true, broken: [] })] });
  const opened = await openLive(ask, night([t('stoodOut', 'x'), t('stance', 'x'), t('asking', 'y')]), wide, ctx);
  assert.equal(opened.state.chosen?.word, 'a door in the field');
  assert.equal(opened.next.line, 'What was a door in the field?');
});

test('a marker on an image the inventory lacks is dropped', async () => {
  const ghost = JSON.stringify({
    dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }] }, { word: 'a ghost', markers: [{ marker: 'a', evidence: 'the bell rang' }] }] }],
  });
  const { ask } = scripted({ G: [ghost], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night(atAsking), asked({ stop: 'no_yield' }), ctx);
  assert.deepEqual(opened.state.markers, [{ dream: 1, word: 'a door', marker: 'a', evidence: 'a door in the field' }]);
});

test('E anchors on an inventory or a new image only', async () => {
  const turns = [t('stoodOut', 'the glass, mostly'), t('question', 'a ladder too', 'What was there?')];
  const prev = judged({ new_images: [{ word: 'a ladder', dream: 1 }] });
  const run = async (anchor: string) =>
    openLive(scripted({ E: [q(anchor, 'Where?', prev), q(anchor, 'Where to?', prev)], 'E-check': [JSON.stringify(pass), JSON.stringify(pass)] }).ask, night(turns), asked({ anchors: ['a door'] }), ctx);
  assert.equal((await run('a ladder')).next.kind, 'question');
  assert.equal((await run('the bell')).next.kind, 'question');
  assert.equal((await run('the glass')).state.stop, 'composition_failed');
});

// D186 (question 9): the state the phone keeps is bounded, so its next request is never too long.
test('a state past its bound is refused, or loses its markers', async () => {
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full' };
  assert.equal(stateOf({ ...s, anchors: ['x'.repeat(STATE_LIMIT)] }), undefined);
  const long = `a door ${'in the field '.repeat(6000)}`.trim();
  const marks = JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: long }] }] }] });
  const { ask } = scripted({ G: [marks], 'G-check': [JSON.stringify({ fail: [] })], I: [JSON.stringify({ held_back: true })] });
  const opened = await openLive(ask, night(atAsking, [long]), asked({ stop: 'no_yield' }), ctx);
  assert.equal(opened.state.markers, null);
  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
  assert.ok(JSON.stringify(opened.state).length <= STATE_LIMIT);
  assert.equal(opened.next.kind, 'readings');
});
