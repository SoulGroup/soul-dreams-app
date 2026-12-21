// The opening composed at run time (the plan's Tasks 8 and 9; head's message 73, the pruned set): D's one line
// with the mirror, then each turn, each entry with its check, the brakes, the state the phone carries, and the
// readings after the rounds, standing in front of the image chosen. No model: every answer is recorded here,
// placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ModelFailure } from '../src/models.ts';
import { seeded } from '../src/orchestrate.ts';
import {
  chosenImage,
  composeLines,
  freshState,
  type Image,
  type Judged,
  jobOf,
  LINE_KEYS,
  LINE_RULES,
  LIST_MARK,
  type Night,
  NO_LINES,
  openLive,
  type State,
  stateOf,
  STATE_LIMIT,
} from '../src/opening-live.ts';
import type { RoundTurn, Turn } from '../src/turns.ts';
import { scripted } from './orchestrate.test.ts';

const marks = { [LIST_MARK]: 'means, symbol of', 'MP·21 Must': 'rule one' };
const dFile = `TASK. Compose ${LINE_KEYS.map((k) => `${k}, job of ${k}. \u27e8x\u27e9`).join('')}`;
const pass = { pass: true, broken: [] };
const fail = { pass: false, broken: ['r'] };
const FLOOR = { exact: ['I'], anyCase: ['me', 'my'] };
const one = (line = '[MP21]') => JSON.stringify({ MP21: line });
const verdict = (ok: boolean) => JSON.stringify({ MP21: ok ? pass : fail });

test("a line's job, as D's own file states it", () => {
  assert.equal(jobOf(dFile, 'MP21'), 'job of MP21.');
  assert.throws(() => jobOf('nothing', 'MP21'), /no-job/);
});

test('D composes the one line, MP·21, and no other', () => {
  assert.deepEqual([...LINE_KEYS], ['MP21']);
  assert.deepEqual(Object.keys(NO_LINES), ['MP21']);
  assert.deepEqual(LINE_RULES.MP21, ['MP·21 Must', 'MP·21 Never', 'Close item 8 Must', 'Close item 8 Fails if']);
});

test('the line passes D-check: shown, with its job and its rules', async () => {
  const { ask, asked } = scripted({ D: [one()], 'D-check': [verdict(true)] });
  const { lines, usage } = await composeLines(ask, 'en', { marks, dFile });
  assert.deepEqual(lines, { MP21: '[MP21]' });
  assert.equal(usage.length, 2);
  assert.deepEqual(JSON.parse(asked[0]?.words ?? '{}'), { language: 'en' });
  assert.deepEqual(JSON.parse(asked[1]?.words ?? '{}'), { MP21: { line: '[MP21]', job: 'job of MP21.', rules: ['rule one', '', '', ''] } });
});

test('the line D-check fails is null', async () => {
  const { ask, asked } = scripted({ D: [one()], 'D-check': [verdict(false)] });
  const { lines, usage } = await composeLines(ask, 'en', { marks, dFile });
  assert.equal(lines.MP21, null);
  assert.equal(usage.length, 2);
  assert.equal(asked.length, 2);
});

test('a line holding a list word is never shown, nor checked', async () => {
  const { ask, asked } = scripted({ D: [one('What it means?')], 'D-check': [verdict(true)] });
  const { lines, usage } = await composeLines(ask, 'en', { marks, dFile });
  assert.equal(lines.MP21, null);
  assert.deepEqual(asked.map((a) => a.id), ['D']);
  assert.equal(usage.length, 1);
});

test("the list is the mark's, TECH·3 itself unread", async () => {
  const whole = { 'TECH·3 English': 'means, symbol of', 'MP·21 Must': 'rule one' };
  const { ask } = scripted({ D: [one('What it means?')], 'D-check': [verdict(true)] });
  assert.equal((await composeLines(ask, 'en', { marks: whole, dFile })).lines.MP21, 'What it means?');
});

test("TECH·3's added words stand beside the list", async () => {
  const line = 'How was the session?';
  const plain = scripted({ D: [one(line)], 'D-check': [verdict(true)] });
  assert.equal((await composeLines(plain.ask, 'en', { marks, dFile })).lines.MP21, line, 'not on the list without the table words');
  const plus = scripted({ D: [one(line)], 'D-check': [verdict(true)] });
  const got = await composeLines(plus.ask, 'en', { marks, dFile, listPlus: ['session', 'sessions'] });
  assert.equal(got.lines.MP21, null);
  assert.deepEqual(plus.asked.map((a) => a.id), ['D']);
  const sessions = scripted({ D: [one('Were the sessions long?')] });
  assert.equal((await composeLines(sessions.ask, 'en', { marks, dFile, listPlus: ['session', 'sessions'] })).lines.MP21, null);
  // The founder's own list is read too, and the words added to it do not replace it.
  const both = scripted({ D: [one('What it means?')] });
  assert.equal((await composeLines(both.ask, 'en', { marks, dFile, listPlus: ['session'] })).lines.MP21, null);
});

test('FIRST_PERSON: a line saying I or me is dropped', async () => {
  for (const line of ['Say what I heard?', 'What did that give me?', 'Tell ME more?']) {
    const { ask, asked } = scripted({ D: [one(line)], 'D-check': [verdict(true)] });
    const got = await composeLines(ask, 'en', { marks, dFile, firstPerson: FLOOR });
    assert.equal(got.lines.MP21, null, line);
    assert.deepEqual(asked.map((a) => a.id), ['D'], line);
  }
  const plain = scripted({ D: [one('Say what you heard?')], 'D-check': [verdict(true)] });
  assert.equal((await composeLines(plain.ask, 'en', { marks, dFile, firstPerson: FLOOR })).lines.MP21, 'Say what you heard?');
  // A quotation of the dreamer's own is not the app's voice.
  const quoted = scripted({ D: [one('You said "my door": what was it?')], 'D-check': [verdict(true)] });
  assert.equal((await composeLines(quoted.ask, 'en', { marks, dFile, firstPerson: FLOOR })).lines.MP21, 'You said "my door": what was it?');
});

test('D or its check unreadable: the line its stand-in', async () => {
  const cases: Record<string, (string | Error)[]>[] = [
    { D: ['{"W1":"x"}'] },
    { D: [JSON.stringify({ MP21: '[MP21]', W1: '[W1]' })] },
    { D: [JSON.stringify({ MP21: ' ' })] },
    { D: [JSON.stringify({ MP21: 7 })] },
    { D: ['no'] },
    { D: [new ModelFailure(529)] },
    { D: [one()], 'D-check': ['no'] },
    { D: [one()], 'D-check': [JSON.stringify({ W1: pass })] },
    { D: [one()], 'D-check': [JSON.stringify({ MP21: { pass: 'yes', broken: [] } })] },
  ];
  for (const answers of cases) {
    assert.deepEqual((await composeLines(scripted(answers).ask, 'en', { marks, dFile })).lines, NO_LINES, JSON.stringify(Object.keys(answers)));
  }
  const { ask, asked } = scripted({});
  assert.deepEqual((await composeLines(ask, 'sv', { marks, dFile })).lines, NO_LINES);
  assert.equal(asked.length, 0);
});

test('the state: as given back, or refused whole', () => {
  const stood: Judged = { newImages: [], association: false, associationImage: null, asked: null, thanked: false, brought: true, standOut: { word: 'door', dream: 1 } };
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full', judged: [stood], chosen: { word: 'door', dream: 1 } };
  assert.deepEqual(stateOf(JSON.parse(JSON.stringify(s))), s);
  assert.deepEqual(stateOf(JSON.parse(JSON.stringify(freshState()))), freshState());
  for (const bad of [{ ...s, extra: 1 }, { ...s, seed: 7 }, { ...s, shape: 'x' }, { ...s, images: [{ word: '', dream: 1 }] }, { ...s, stop: 'x' },
    { ...s, stop: 'no_yield' }, { ...s, f: null }, { ...s, oneImage: false }, { ...s, chosen: 'door' }, { ...s, chosen: { word: '', dream: 1 } }]) {
    assert.equal(stateOf(bad), undefined);
  }
});

// The retired markers and anchors (head's message 73): a state of the old shape is never read, however much of it is right.
test('the state: one that carries markers or anchors is refused', () => {
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full' };
  assert.notEqual(stateOf(JSON.parse(JSON.stringify(s))), undefined);
  assert.equal(stateOf({ ...s, markers: [] }), undefined);
  assert.equal(stateOf({ ...s, markers: 'failed' }), undefined);
  assert.equal(stateOf({ ...s, markers: null }), undefined);
  assert.equal(stateOf({ ...s, anchors: [['door']] }), undefined);
  assert.equal(stateOf({ ...s, anchors: [] }), undefined);
  assert.equal(stateOf({ ...s, markers: [], anchors: [] }), undefined);
  const { chosen: _chosen, ...without } = s;
  assert.equal(stateOf(JSON.parse(JSON.stringify(without))), undefined, 'the chosen image is part of the state');
});

const night = (turns: Turn[] = [], dreams = ['a door in the field. the bell rang'], over: Partial<Night> = {}): Night => ({ lang: 'en', dreams, turns, seed: 7, ...over });
const ctx = {
  marks,
  rulesOf: (id: string) => `[rules ${id}]`,
  nothing: ['none'],
  labels: ['Jungian'],
  banned: ['why', 'pattern'],
  firstPerson: FLOOR,
  recompose: { file: 'Again:\n{{broken_rules}}', rules: { E: { E4: 'asks what something means' } } },
};
const inv = (images: Image[], shape = 'full') => JSON.stringify({ images, shape });
const none = JSON.stringify({ missing: [] });
const rq = (n: number, kind: string, word: string | null, question: string, source = 'account') => ({ n, kind, anchor: word === null ? null : { word, source }, question });
const THREE = [
  rq(1, 'stood_out', null, 'What stood out to you most?'),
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
  stood_out_image: null,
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
const DOOR: Image = { word: 'a door', dream: 1 };
const BELL: Image = { word: 'the bell', dream: 1 };

test('the first call: the inventory, then round one', async () => {
  const missing = JSON.stringify({ missing: [{ word: 'the bell', dream: 1 }, { word: 'a cat', dream: 1 }] });
  const { ask, asked: sent } = scripted({ C: [inv([DOOR])], 'C-check': [missing], E: [e(null, THREE)], 'E-check': [passed] });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.deepEqual(opened.next, {
    kind: 'round',
    questions: THREE.map((q) => ({ kind: q.kind, question: q.question })),
    acknowledgement: null,
  });
  assert.deepEqual(opened.state.images, [DOOR, BELL]);
  assert.deepEqual(opened.state.judged, []);
  assert.equal(opened.state.chosen, null, 'the rounds are not over');
  assert.deepEqual(sent.map((a) => a.id), ['C', 'C-check', 'E', 'E-check']);
  assert.equal(JSON.parse(sent[2]?.words ?? '{}').shape, undefined, "the shape is no longer E's");
  assert.equal(JSON.parse(sent[3]?.words ?? '{}').rules, '[rules E]');
  assert.equal(opened.usage.length, 4);
});

test('one image or a fragment: round one all the same', async () => {
  const { ask } = scripted({ C: [inv([DOOR], 'fragment')], 'C-check': [none], E: [e(null, THREE)], 'E-check': [passed] });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.equal(opened.next.kind, 'round');
  assert.equal(opened.state.shape, 'fragment');
});

test('C naming an image not told: again once, round one asked', async () => {
  const { ask } = scripted({ C: [inv([{ word: 'a cat', dream: 1 }]), 'no'], E: [e(null, THREE)], 'E-check': [passed] });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.equal(opened.state.images, null);
  assert.equal(opened.next.kind, 'round');
});

test('E failing twice at round one: the readings', async () => {
  const { ask, asked: sent } = scripted({ C: [inv([DOOR])], 'C-check': [none], E: ['no', new ModelFailure(500)] });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.equal(opened.state.stop, 'composition_failed');
  assert.deepEqual(opened.state.chosen, DOOR);
  assert.deepEqual(opened.next, { kind: 'readings' });
  assert.deepEqual(sent.map((a) => a.id), ['C', 'C-check', 'E', 'E']);
});

test('no inventory and no round: the readings, no image chosen', async () => {
  const { ask } = scripted({ C: ['no', 'no'], E: ['no', 'no'] });
  const opened = await openLive(ask, night(), undefined, ctx);
  assert.equal(opened.state.images, null);
  assert.equal(opened.state.chosen, null);
  assert.deepEqual(opened.next, { kind: 'readings' });
});

test('no prompt holds kept lines or an earlier night', async () => {
  const sentence = 'an invented kept sentence';
  const returning = [{ word: 'red door', dates: ['4 March'] }];
  const { ask, asked: sent } = scripted({
    C: [inv([DOOR], 'fragment')],
    'C-check': [none],
    E: [e(null, THREE)],
    'E-check': [passed],
  });
  await openLive(ask, { ...night([], undefined, { returning }), kept: [sentence] } as Night, undefined, ctx);
  assert.ok(sent.length >= 4);
  assert.equal(sent.some((a) => JSON.stringify(a).includes(sentence)), false);
  const e0 = JSON.parse(sent.find((a) => a.id === 'E')?.words ?? '{}');
  assert.deepEqual(e0.returning, returning);
  assert.deepEqual(Object.keys(e0).sort(), ['account', 'earlier_rounds', 'inventory', 'last_reply', 'returning']);
});

const asked = (over: Partial<State> = {}): State => ({
  ...freshState(),
  images: [DOOR, BELL],
  shape: 'full',
  ...over,
});
const reply = 'the bell was sharp, and a ladder';
const sharp = prev({ answers: [{ n: 1, span: null }, { n: 2, span: 'the bell was sharp' }, { n: 3, span: null }], new_images: [{ word: 'a ladder', dream: 1 }] });

test('a reply read: image kept, round two, none chosen', async () => {
  const next = [rq(1, 'follow_up', 'a ladder', 'What was a ladder for?', 'answer'), rq(2, 'detail', 'the bell', 'What was the bell like when it rang?'), rq(3, 'image', null, 'What was in the field at night?')];
  const { ask } = scripted({ E: [e(sharp, next)], 'E-check': [passed] });
  const opened = await openLive(ask, night([roundTurn(reply)]), asked(), ctx);
  assert.equal(opened.next.kind, 'round');
  assert.deepEqual(opened.state.images?.at(-1), { word: 'a ladder', dream: 1 });
  assert.equal(opened.state.judged.length, 1);
  assert.equal(opened.state.judged[0]?.brought, true);
  assert.equal(opened.state.chosen, null);
});

test('a reply brought nothing new: readings, no other call', async () => {
  const { ask, asked: sent } = scripted({
    E: [e(prev({ brought_something_new: false, answers: [{ n: 1, span: 'the bell was sharp' }, { n: 2, span: null }, { n: 3, span: null }] }), THREE)],
  });
  const opened = await openLive(ask, night([roundTurn('the bell was sharp')]), asked(), ctx);
  assert.deepEqual(opened.next, { kind: 'readings' });
  assert.deepEqual(sent.map((a) => a.id), ['E']);
  assert.equal(opened.state.judged.length, 1);
  assert.equal(opened.state.stop, null);
  assert.ok(opened.state.chosen !== null);
});

test('a reply of only "nothing": no E call; the rounds end', async () => {
  const { ask, asked: sent } = scripted({});
  const opened = await openLive(ask, night([roundTurn('Nothing.')]), asked(), ctx);
  assert.equal(sent.length, 0);
  assert.equal(opened.state.judged[0]?.brought, false);
  assert.deepEqual(opened.next, { kind: 'readings' });
});

// The pick among the inventory's images where none stood out: the seed's, which is not the first by default.
const pick = seeded([DOOR, BELL], 7)[0] as Image;
const other = pick === DOOR ? BELL : DOOR;

test('three rounds: E reads alone, the stood-out image is chosen', async () => {
  const last = prev({ answers: [{ n: 1, span: 'the bell was sharp' }, { n: 2, span: null }, { n: 3, span: null }], stood_out_image: other });
  const { ask, asked: sent } = scripted({ E: [e(last, THREE)] });
  const turns = [roundTurn('a'), roundTurn('b'), roundTurn('the bell was sharp')];
  const opened = await openLive(ask, night(turns), asked(), ctx);
  assert.deepEqual(sent.map((a) => a.id), ['E']);
  assert.deepEqual(opened.next, { kind: 'readings' });
  assert.equal(opened.state.judged.length, 1);
  assert.deepEqual(opened.state.chosen, other, "the one that stood out, not the seed's pick");
});

test("no image stood out: the seed's pick is chosen", async () => {
  const last = prev({ answers: [{ n: 1, span: 'the bell was sharp' }, { n: 2, span: null }, { n: 3, span: null }] });
  const { ask } = scripted({ E: [e(last, null)] });
  const turns = [roundTurn('a'), roundTurn('b'), roundTurn('the bell was sharp')];
  const opened = await openLive(ask, night(turns), asked(), ctx);
  assert.deepEqual(opened.state.chosen, pick);
  const again = scripted({ E: [e(last, null)] });
  assert.deepEqual((await openLive(again.ask, night(turns), asked(), ctx)).state.chosen, pick, 'the same seed, the same pick');
});

test("an earlier round's stood-out image is kept", async () => {
  const early: Judged = { newImages: [], association: false, associationImage: null, asked: null, thanked: false, brought: true, standOut: other };
  const { ask } = scripted({ E: ['no', new ModelFailure(500)] });
  const opened = await openLive(ask, night([roundTurn('the bell was sharp')]), asked({ judged: [early] }), ctx);
  assert.equal(opened.state.stop, 'composition_failed');
  assert.deepEqual(opened.state.chosen, other);
});

test('E failing twice at a later round: composition_failed, the rounds end', async () => {
  const { ask } = scripted({ E: ['no', new ModelFailure(500)] });
  const opened = await openLive(ask, night([roundTurn('the bell was sharp')]), asked(), ctx);
  assert.equal(opened.state.stop, 'composition_failed');
  assert.deepEqual(opened.next, { kind: 'readings' });
  assert.deepEqual(opened.state.chosen, pick);
});

test('a stopped opening asks no more rounds', async () => {
  const { ask, asked: sent } = scripted({});
  const opened = await openLive(ask, night([roundTurn('x')]), asked({ stop: 'composition_failed' }), ctx);
  assert.equal(sent.length, 0);
  assert.deepEqual(opened.next, { kind: 'readings' });
  assert.deepEqual(opened.state.chosen, pick);
});

test('a Swedish night: no round, the readings', async () => {
  const { ask, asked: sent } = scripted({ C: [inv([DOOR])], 'C-check': [none] });
  const sv = { ...night(), lang: 'sv' as const };
  const opened = await openLive(ask, sv, undefined, ctx);
  assert.deepEqual(opened.next, { kind: 'readings' });
  assert.deepEqual(sent.map((a) => a.id), ['C', 'C-check']);
  assert.deepEqual(opened.state.chosen, DOOR);
});

test('a night with no image: the readings, nothing chosen', async () => {
  const { ask } = scripted({});
  const opened = await openLive(ask, night([roundTurn('x')]), asked({ images: [], stop: 'composition_failed' }), ctx);
  assert.deepEqual(opened.next, { kind: 'readings' });
  assert.equal(opened.state.chosen, null);
});

// ---------------------------------------------------------------- the image chosen

test('the image chosen: the stood-out one, if inventoried', () => {
  const j = (standOut: Image | null): Judged => ({ newImages: [], association: false, associationImage: null, asked: null, thanked: false, brought: true, standOut });
  const images = [DOOR, BELL, { word: 'the field', dream: 1 }];
  assert.deepEqual(chosenImage(images, [j(null), j(BELL)], 1), BELL);
  assert.deepEqual(chosenImage(images, [j(DOOR), j(BELL)], 1), DOOR, 'the first said');
  assert.deepEqual(chosenImage(images, [j({ word: 'THE BELL', dream: 1 })], 1)?.word, 'THE BELL', 'in any case');
  // One the inventory lacks stands for nothing: the seed picks.
  const ghost = { word: 'a ghost', dream: 1 };
  assert.deepEqual(chosenImage(images, [j(ghost)], 3), chosenImage(images, [], 3));
  assert.deepEqual(chosenImage(images, [j({ word: 'a door', dream: 2 })], 3), chosenImage(images, [], 3), 'the same word of another dream');
  assert.equal(chosenImage([], [j(BELL)], 3), null);
  assert.equal(chosenImage([], [], 3), null);
});

test('no stood-out image: the seed picks, not the first', () => {
  const images = [DOOR, BELL, { word: 'the field', dream: 1 }];
  const picks = new Set<string>();
  for (let seed = 0; seed < 60; seed++) {
    const got = chosenImage(images, [], seed) as Image;
    assert.ok(images.some((i) => i.word === got.word));
    assert.deepEqual(chosenImage(images, [], seed), got);
    picks.add(got.word);
  }
  assert.equal(picks.size, 3, 'every image can be the one');
  assert.deepEqual(chosenImage([DOOR], [], 9), DOOR);
});

// ---------------------------------------------------------------- the floors the rounds are composed under

test("the rounds' floors: the list and the table's words", async () => {
  const run = async (question: string, over: Partial<typeof ctx> & { listPlus?: string[] } = {}) => {
    const round = [THREE[0], THREE[1], { ...THREE[2], question }];
    const { ask } = scripted({ C: [inv([DOOR, BELL])], 'C-check': [none], E: [e(null, round), e(null, round)], 'E-check': [passed, passed] });
    return (await openLive(ask, night(), undefined, { ...ctx, ...over })).state.stop;
  };
  assert.equal(await run('What was in the field?'), null, 'the control');
  assert.equal(await run('What was the session like?'), null, 'not on the list without the table words');
  assert.equal(await run('What was the session like?', { listPlus: ['session', 'sessions'] }), 'composition_failed', 'TECH3 adds its words');
  assert.equal(await run('What did the field mean, or means?'), 'composition_failed', "the founder's list");
  assert.equal(await run('Why was the field there?'), 'composition_failed', 'the banned words');
  assert.equal(await run('What was the field to me?'), 'composition_failed', 'FIRST_PERSON');
  assert.equal(await run('What did the Jungian say?'), 'composition_failed', "the traditions' labels");
});

// D186 (question 9): the state the phone keeps is bounded, so its next request is never too long.
test('a state past its bound is refused', () => {
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full' };
  assert.notEqual(stateOf(JSON.parse(JSON.stringify(s))), undefined);
  assert.equal(stateOf({ ...s, images: [{ word: 'x'.repeat(STATE_LIMIT), dream: 1 }] }), undefined);
});

// The Opus review of the opening (D91): the state read whole.
test('the state: a bad judgement or stood-out image is refused', () => {
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full' };
  const ok = { newImages: [], association: false, associationImage: null, asked: null, thanked: false, brought: true, standOut: null };
  const bad = [
    { ...s, judged: [{ ...ok, thanked: 'yes' }] },
    { ...s, judged: [{ ...ok, extra: 1 }] },
    { ...s, judged: [{ ...ok, brought: 1 }] },
    { ...s, judged: [{ ...ok, asking: null }] },
    { ...s, judged: [{ ...ok, standOut: { word: '', dream: 1 } }] },
    { ...s, judged: [{ ...ok, standOut: 'door' }] },
    { ...s, judged: [{ ...ok, standOut: { word: 'door', dream: 0 } }] },
    { ...s, judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false, brought: true }] },
    { ...s, judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false }] },
  ];
  for (const x of bad) assert.equal(stateOf(JSON.parse(JSON.stringify(x))), undefined);
  assert.deepEqual(stateOf(JSON.parse(JSON.stringify({ ...s, judged: [ok] })))?.judged, [ok]);
  const stood = { ...ok, standOut: { word: 'door', dream: 1 } };
  assert.deepEqual(stateOf(JSON.parse(JSON.stringify({ ...s, judged: [stood] })))?.judged, [stood]);
});

test("the state: a judgement's other fields are read whole", () => {
  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full' };
  const ok = { newImages: [], association: false, associationImage: null, asked: null, thanked: false, brought: true, standOut: null };
  for (const over of [{ association: 'no' }, { associationImage: '' }, { asked: '' }, { newImages: 'door' }, { newImages: [{ word: '', dream: 1 }] }]) {
    assert.equal(stateOf(JSON.parse(JSON.stringify({ ...s, judged: [{ ...ok, ...over }] }))), undefined, JSON.stringify(over));
  }
  const full = { ...ok, associationImage: 'door', asked: 'the door', newImages: [{ word: 'a ladder', dream: 1 }] };
  assert.deepEqual(stateOf(JSON.parse(JSON.stringify({ ...s, judged: [full] })))?.judged, [full]);
});

test('C: an unknown shape or key is read again', async () => {
  const wrong = [inv([DOOR], 'unknown'), JSON.stringify({ images: [DOOR], shape: 'full', extra: 1 })];
  const { ask } = scripted({ C: [...wrong, inv([DOOR], 'fragment')], 'C-check': [none], E: [e(null, THREE)], 'E-check': [passed] });
  assert.equal((await openLive(ask, night(), undefined, ctx)).state.shape, null, 'twice unread: no inventory');
  const again = scripted({ C: [wrong[0] as string, inv([DOOR], 'fragment')], 'C-check': [none], E: [e(null, THREE)], 'E-check': [passed] });
  assert.equal((await openLive(again.ask, night(), undefined, ctx)).state.shape, 'fragment');
  const extra = scripted({ C: [inv([DOOR])], 'C-check': [JSON.stringify({ missing: [BELL], extra: 1 })], E: [e(null, THREE)], 'E-check': [passed] });
  assert.deepEqual((await openLive(extra.ask, night(), undefined, ctx)).state.images, [DOOR]);
  assert.throws(() => jobOf('TASK. MP21, \u27e8x\u27e9', 'MP21'), /no-job/);
});
