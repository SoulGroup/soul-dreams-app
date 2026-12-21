// The opening's rounds (head's messages 65 and 66; steps.json E and E-check): E reads the last reply and composes
// the next round in one answer; the exact rules read both; E-check judges the round; a failure is composed again once;
// a program, never E, decides whether a round is asked. No model: every answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type Call, ModelFailure, STEPS } from '../src/models.ts';
import { setSink } from '../src/safe-log.ts';
import { ANCHOR_SOURCES, DONT_KNOW, E_FAILURES, NOTHING_JUDGED, type RoundInput, type RoundsContext, composeRound, isNothing } from '../src/rounds-live.ts';
import type { RoundTurn, TurnQuestion } from '../src/turns.ts';
import { scripted } from './orchestrate.test.ts';

const FLOOR = { exact: ['I', "I'm"], anyCase: ['me', 'my', 'mine', 'we', 'our'] };
const ctx: RoundsContext = {
  list: 'means, symbol of',
  labels: ['Jungian', 'Freudian'],
  nothing: ['none'],
  banned: ['why', 'predicted', 'pattern'],
  firstPerson: FLOOR,
  rules: '[rules E]',
  recompose: { file: 'Again:\n{{broken_rules}}', rules: { E: { E4: 'asks what something means', E9: 'is why in other words' } } },
};
const DREAMS = ['a door in the field. the bell rang', 'a boat on the water'];
const IMAGES = [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }];
const pass = JSON.stringify({ pass: true, broken: [] });
const failed = (id: string, question = 1) => JSON.stringify({ pass: false, broken: [{ id, question, reason: 'r' }] });

const rq = (n: number, kind: string, word: string, question: string, source = 'account') => ({ n, kind, anchor: { word, source }, question });
// Round one holds the question of what stood out; its anchor may be none.
const STOOD = { n: 1, kind: 'stood_out', anchor: null, question: 'What stood out to you most?' };
const THREE = [
  STOOD,
  rq(2, 'feeling', 'the bell', 'Was the bell calm, sharp or something else?'),
  rq(3, 'detail', 'the field', 'What was in the field?'),
];
const previous = (over: Record<string, unknown> = {}) => ({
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
const e = (prev: unknown, round: unknown[] | null, acknowledgement: string | null = null): string =>
  JSON.stringify({ previous: prev, acknowledgement, round: round === null ? null : { questions: round } });
const asked = (kind = 'figure', question = '[q]'): TurnQuestion[] => [1, 2, 3].map((n) => ({ n, kind: kind as TurnQuestion['kind'], question: `${question}${n}` }));
const round = (answer: string, questions: TurnQuestion[] = asked()): RoundTurn => ({ kind: 'round', questions, acknowledgement: null, answer });
const input = (rounds: RoundTurn[] = [], over: Partial<RoundInput> = {}): RoundInput => ({
  dreams: DREAMS,
  rounds,
  images: IMAGES,
  returning: [],
  ...over,
});
const spanned = (...spans: (string | null)[]) => spans.map((span, i) => ({ n: i + 1, span }));

test('round one: E composes three, E-check passes, no reply to read', async () => {
  const { ask, asked: sent } = scripted({ E: [e(null, THREE)], 'E-check': [pass] });
  const usage: Call[] = [];
  const got = await composeRound(ask, input(), ctx, usage);
  assert.equal(usage.length, 2);
  assert.equal(got.failed, false);
  assert.equal(got.judged, null);
  assert.deepEqual(got.round?.questions, THREE);
  assert.equal(got.round?.acknowledgement, null);
  assert.deepEqual(sent.map((s) => s.id), ['E', 'E-check']);
  const words = JSON.parse(sent[0]?.words ?? '{}');
  assert.deepEqual(Object.keys(words).sort(), ['account', 'earlier_rounds', 'inventory', 'last_reply', 'returning'], 'no round number, no shape');
  assert.deepEqual(words.inventory, IMAGES);
  assert.equal(words.last_reply, null);
  assert.deepEqual(words.earlier_rounds, []);
  const check = JSON.parse(sent[1]?.words ?? '{}');
  assert.deepEqual(check.round.questions, THREE);
  assert.equal(check.rules, '[rules E]');
});

test('round one with an acknowledgement, said with it', async () => {
  const { ask } = scripted({ E: [e(null, THREE, 'That was plainly told.')], 'E-check': [pass] });
  const got = await composeRound(ask, input(), ctx, []);
  assert.equal(got.round?.acknowledgement, 'That was plainly told.');
});

test('round one is always asked: an answer with none is refused', async () => {
  const { ask, asked: sent } = scripted({ E: [e(null, null), e(null, THREE)], 'E-check': [pass] });
  const got = await composeRound(ask, input(), ctx, []);
  assert.equal(got.round?.questions.length, 3);
  assert.equal(sent.length, 3);
  assert.match(sent[1]?.words ?? '', /round_missing_or_not_allowed/);
});

test('round two: reply read, new images kept, a second round asked', async () => {
  const reply = 'a ladder too, and the bell was sharp';
  const prev = previous({ answers: spanned(null, 'the bell was sharp', null), new_images: [{ word: 'a ladder', dream: 1 }] });
  const next = [rq(1, 'follow_up', 'sharp', 'What was sharp about the bell?', 'answer'), THREE[0], THREE[2]].map((q, i) => ({ ...q, n: i + 1 }));
  const { ask, asked: sent } = scripted({ E: [e(prev, next)], 'E-check': [pass] });
  const got = await composeRound(ask, input([round(reply)]), ctx, []);
  assert.equal(got.failed, false);
  assert.deepEqual(got.judged, {
    newImages: [{ word: 'a ladder', dream: 1 }],
    association: false,
    associationImage: null,
    asked: null,
    thanked: false,
    brought: true,
    standOut: null,
  });
  assert.equal(got.round?.questions.length, 3);
  const words = JSON.parse(sent[0]?.words ?? '{}');
  assert.equal(words.last_reply, reply);
  assert.equal(words.earlier_rounds[0].answer, reply);
});

test('a reply of only a "nothing" word: no call, no round', async () => {
  for (const reply of ['No.', 'nothing', "I don't know", "  I DON'T KNOW!  ", 'None', 'not sure', 'no idea', 'Don’t know']) {
    const { ask, asked: sent } = scripted({});
    const got = await composeRound(ask, input([round(reply)]), ctx, []);
    assert.deepEqual(got, { judged: NOTHING_JUDGED, round: null, failed: false }, reply);
    assert.equal(sent.length, 0, reply);
  }
  assert.equal(NOTHING_JUDGED.brought, false);
});

test("the program's list: the table's words, the founder's beside them", () => {
  assert.deepEqual([...DONT_KNOW], ["i don't know", "don't know", 'not sure', 'no', 'nothing', 'no idea']);
  assert.equal(isNothing('none', []), false, "the founder's words are the build's to give");
  assert.equal(isNothing('none', ['none']), true);
  assert.equal(isNothing('Nothing.', []), true);
  assert.equal(isNothing('i dont know', []), false);
  assert.equal(isNothing('I don\'t know about the door', []), false, 'a whole reply, not a part');
  assert.equal(isNothing('', []), false);
});

test('a partial reply beyond "nothing": E asked, a round may follow', async () => {
  const prev = previous({ answers: spanned('no', 'the bell was sharp', "I don't know") });
  const { ask } = scripted({ E: [e(prev, THREE.map((q, i) => ({ ...q, n: i + 1 })))], 'E-check': [pass] });
  const got = await composeRound(ask, input([round("no, the bell was sharp, I don't know about the rest")]), ctx, []);
  assert.equal(got.round?.questions.length, 3);
});

test('no round where every span is null or "nothing"', async () => {
  for (const spans of [spanned(null, null, null), spanned('no', 'nothing', "I don't know"), spanned(null, "I don't know", null)]) {
    const prev = previous({ answers: spans });
    const { ask, asked: sent } = scripted({ E: [e(prev, THREE)] });
    const reply = "no, nothing, I don't know, the bell";
    const got = await composeRound(ask, input([round(reply)]), ctx, []);
    assert.equal(got.round, null);
    assert.equal(got.failed, false);
    assert.equal(got.judged?.brought, true);
    assert.deepEqual(sent.map((s) => s.id), ['E']);
  }
});

test('no round where E says the reply brought nothing new', async () => {
  const prev = previous({ answers: spanned('the bell was sharp', null, null), brought_something_new: false });
  const { ask, asked: sent } = scripted({ E: [e(prev, THREE)] });
  const got = await composeRound(ask, input([round('the bell was sharp')]), ctx, []);
  assert.equal(got.round, null);
  assert.equal(got.judged?.brought, false);
  assert.equal(sent.length, 1);
});

test('no round where E returns none after round one', async () => {
  const prev = previous({ answers: spanned('the bell was sharp', null, null) });
  const { ask } = scripted({ E: [e(prev, null)] });
  const got = await composeRound(ask, input([round('the bell was sharp')]), ctx, []);
  assert.equal(got.round, null);
  assert.equal(got.failed, false);
  assert.equal(got.judged?.brought, true);
});

test('after round three, E reads the reply alone, asks none', async () => {
  const prev = previous({ answers: spanned('the bell was sharp', null, null) });
  const { ask, asked: sent } = scripted({ E: [e(prev, THREE)] });
  const rounds = [round('a'), round('b'), round('the bell was sharp')];
  const got = await composeRound(ask, input(rounds), ctx, []);
  assert.equal(got.round, null);
  assert.equal(got.failed, false);
  assert.equal(got.judged?.brought, true);
  assert.deepEqual(sent.map((s) => s.id), ['E']);
});

test('after round three only `previous` is read', async () => {
  const prev = previous({ answers: spanned('the bell was sharp', null, null), stood_out_image: { word: 'the bell', dream: 1 } });
  const rubbish = [{ n: 1, kind: 'detail', anchor: null, question: 'Why was it there, for me?' }];
  const { ask, asked: sent } = scripted({ E: [e(prev, rubbish, 'That was told to me.')] });
  const rounds = [round('a'), round('b'), round('the bell was sharp')];
  const got = await composeRound(ask, input(rounds), ctx, []);
  assert.equal(got.failed, false);
  assert.equal(got.round, null);
  assert.deepEqual(got.judged?.standOut, { word: 'the bell', dream: 1 }, 'the last reply still names what stood out');
  assert.deepEqual(sent.map((s) => s.id), ['E']);
  const none = scripted({ E: [e(prev, null)] });
  assert.equal((await composeRound(none.ask, input(rounds), ctx, [])).failed, false, 'a null round is as good');
});

test('a round not to be asked is never read', async () => {
  const rubbish = [{ n: 1, kind: 'detail', anchor: null, question: 'Why was it there, for me?' }];
  const prev = previous({ answers: spanned('the bell was sharp', null, null), brought_something_new: false });
  const { ask, asked: sent } = scripted({ E: [e(prev, rubbish, 'That was told to me.')] });
  const got = await composeRound(ask, input([round('the bell was sharp')]), ctx, []);
  assert.equal(got.failed, false);
  assert.equal(got.round, null);
  assert.equal(sent.length, 1);
});

test('E-check failing: composed again once, told the id and its clause', async () => {
  const { ask, asked: sent } = scripted({ E: [e(null, THREE), e(null, THREE)], 'E-check': [failed('E4', 2), pass] });
  const got = await composeRound(ask, input(), ctx, []);
  assert.equal(got.round?.questions.length, 3);
  assert.equal(sent.filter((s) => s.id === 'E').length, 2);
  const second = sent.filter((s) => s.id === 'E')[1]?.words ?? '';
  assert.ok(second.endsWith('Again:\nE4: asks what something means'));
  assert.equal(second.includes('"r"'), false, 'never the check\'s reason');
  assert.equal((sent.find((s) => s.id === 'E')?.words ?? '').includes('Again:'), false);
});

test('an id the table lacks tells nothing: same words again', async () => {
  const { ask, asked: sent } = scripted({ E: [e(null, THREE), e(null, THREE)], 'E-check': [failed('E99'), pass] });
  await composeRound(ask, input(), ctx, []);
  const es = sent.filter((s) => s.id === 'E');
  assert.equal(es[0]?.words, es[1]?.words);
});

test('failing twice: round one ends the questions', async () => {
  const { ask } = scripted({ E: [e(null, THREE), e(null, THREE)], 'E-check': [failed('E9'), failed('E9')] });
  const got = await composeRound(ask, input(), ctx, []);
  assert.deepEqual(got, { judged: null, round: null, failed: true });
});

test('failing twice: a later round ends the rounds, reply kept', async () => {
  const prev = previous({ answers: spanned('the bell was sharp', null, null), new_images: [{ word: 'a ladder', dream: 1 }] });
  const reply = 'the bell was sharp and a ladder';
  const { ask } = scripted({ E: [e(prev, THREE), e(prev, THREE)], 'E-check': [failed('E9'), failed('E9')] });
  const got = await composeRound(ask, input([round(reply)]), ctx, []);
  assert.equal(got.failed, true);
  assert.equal(got.round, null);
  assert.deepEqual(got.judged?.newImages, [{ word: 'a ladder', dream: 1 }]);
});

test('E unreadable or model failing: one failed try, then again', async () => {
  const { ask } = scripted({ E: ['no', new ModelFailure(500)] });
  assert.equal((await composeRound(ask, input(), ctx, [])).failed, true);
  const second = scripted({ E: [new ModelFailure(500), e(null, THREE)], 'E-check': [pass] });
  assert.equal((await composeRound(second.ask, input(), ctx, [])).round?.questions.length, 3);
  const unread = scripted({ E: [e(null, THREE), e(null, THREE)], 'E-check': ['no', 'no'] });
  assert.equal((await composeRound(unread.ask, input(), ctx, [])).failed, true, 'E-check unreadable twice');
});

// ---------------------------------------------------------------- the exact rules, each refused alone

const bad = async (answer: string, rounds: RoundTurn[] = [], over: Partial<RoundInput> = {}): Promise<string> => {
  const { ask, asked: sent } = scripted({ E: [answer, answer], 'E-check': [pass, pass] });
  const got = await composeRound(ask, input(rounds, over), ctx, []);
  assert.equal(got.failed, true);
  assert.equal(sent.some((s) => s.id === 'E-check'), false, 'a round the exact rules refuse is never checked');
  return sent.find((s) => s.id === 'E' && s.words.includes('Again:'))?.words.split('Again:\n')[1] ?? '';
};
const stands = async (answer: string, rounds: RoundTurn[] = [], over: Partial<RoundInput> = {}): Promise<boolean> => {
  const { ask } = scripted({ E: [answer], 'E-check': [pass] });
  const got = await composeRound(ask, input(rounds, over), ctx, []);
  return !got.failed && got.round !== null;
};
const with3 = (i: number, over: Record<string, unknown>) => THREE.map((q, k) => (k === i ? { ...q, ...over } : q));

test('refused: the output not whole, the round not numbered questions', async () => {
  assert.equal(await bad(JSON.stringify({ previous: null, round: { questions: THREE } })), 'not_the_output');
  assert.equal(await bad(JSON.stringify({ previous: null, acknowledgement: null, round: { questions: THREE }, more: 1 })), 'not_the_output');
  assert.equal(await bad(e(null, [])), 'not_numbered_questions', 'none');
  assert.equal(await bad(e(null, [...THREE, { ...THREE[1], n: 4 }])), 'not_numbered_questions', 'four');
  assert.equal(await bad(e(null, [THREE[1], THREE[0], THREE[2]])), 'not_numbered_questions');
  assert.equal(await bad(e(null, with3(0, { extra: 1 }))), 'not_numbered_questions');
  assert.equal(await bad(e(null, with3(1, { anchor: { word: 'a door' } }))), 'not_numbered_questions');
  assert.equal(await bad(e(null, with3(1, { anchor: { word: 'a door', source: 'dream' } }))), 'not_numbered_questions');
  assert.equal(await bad(e(null, with3(1, { anchor: { word: ' ', source: 'account' } }))), 'not_numbered_questions');
  assert.equal(await bad(e(null, with3(1, { question: ' ' }))), 'not_numbered_questions');
  assert.equal(await bad(JSON.stringify({ previous: null, acknowledgement: null, round: { questions: THREE, more: 1 } })), 'not_numbered_questions');
  assert.equal(await bad(JSON.stringify({ previous: null, acknowledgement: null, round: { questions: 'THREE' } })), 'not_numbered_questions');
});

test('a round of one, two or three questions stands', async () => {
  assert.equal(await stands(e(null, [STOOD])), true);
  assert.equal(await stands(e(null, [STOOD, THREE[1]])), true);
  assert.equal(await stands(e(null, THREE)), true);
});

test('refused: an unknown kind', async () => {
  assert.equal(await bad(e(null, with3(1, { kind: 'why' }))), 'question_kind_not_known');
  for (const kind of ['stood_out', 'session_asking', 'asking', 'bridge', 'follow_up', 'stance']) {
    assert.equal(await stands(e(null, with3(1, { kind }))), true, kind);
  }
});

test("the anchors' sources are the schema's five", () => {
  assert.deepEqual([...ANCHOR_SOURCES], ['account', 'correction', 'addition', 'answer', 'returning']);
});

test('refused: an anchor not in its source, letter for letter', async () => {
  const anchored = (word: string, source: string) => e(null, with3(1, { kind: 'detail', anchor: { word, source }, question: 'What was it to you?' }));
  assert.equal(await bad(anchored('a cat', 'account')), 'anchor_not_in_its_source');
  assert.equal(await bad(anchored('A door', 'account')), 'anchor_not_in_its_source', 'case is the dreamer\'s own');
  assert.equal(await bad(anchored('a door', 'answer')), 'anchor_not_in_its_source', 'no reply yet');
  assert.equal(await bad(anchored('a door', 'returning')), 'anchor_not_in_its_source', 'no match from the phone');
  assert.equal(await stands(anchored('a door', 'account')), true);
  // The correction and the addition are of the night's own words, read as its dreams are.
  assert.equal(await stands(anchored('a door', 'correction')), true);
  assert.equal(await stands(anchored('a door', 'addition')), true);
});

test('an anchor may be none; an earlier reply stands for "answer"', async () => {
  assert.equal(await stands(e(null, [STOOD, { ...THREE[1], anchor: null }, { ...THREE[2], anchor: null }])), true);
  const prev = previous({ answers: spanned('the ladder', null, null) });
  const next = with3(1, { kind: 'follow_up', anchor: { word: 'the ladder', source: 'answer' }, question: 'What was the ladder for?' });
  const two = scripted({ E: [e(prev, next)], 'E-check': [pass] });
  assert.equal((await composeRound(two.ask, input([round('the ladder')]), ctx, [])).failed, false);
  const later = [{ ...THREE[0], kind: 'detail', anchor: null }, THREE[1], THREE[2]];
  const nulls = scripted({ E: [e(prev, later)], 'E-check': [pass] });
  assert.equal((await composeRound(nulls.ask, input([round('the ladder')]), ctx, [])).failed, false, 'no anchor on a later round');
});

test("a returning anchor: the phone's match, in any case", async () => {
  const returning = [{ word: 'red door', dates: ['4 March', '9 May'] }];
  const ret = (word: string) => with3(2, { kind: 'returning', anchor: { word, source: 'returning' }, question: 'Did it come back on 9 May?' });
  const good = scripted({ E: [e(null, ret('Red Door'))], 'E-check': [pass] });
  const got = await composeRound(good.ask, input([], { returning }), ctx, []);
  assert.equal(got.failed, false);
  assert.deepEqual(JSON.parse(good.asked[0]?.words ?? '{}').returning, returning);
  assert.deepEqual(JSON.parse(good.asked[1]?.words ?? '{}').returning, returning);
  assert.equal(await bad(e(null, ret('blue door')), [], { returning }), 'anchor_not_in_its_source');
  assert.equal(await bad(e(null, ret('red door')), [], { returning: [] }), 'anchor_not_in_its_source');
});

test('refused: a feeling question without "or something else"', async () => {
  assert.equal(await bad(e(null, with3(1, { question: 'Was the bell calm or sharp?' }))), 'feeling_question_without_or_something_else');
  assert.equal(await stands(e(null, with3(1, { question: 'Was the bell calm or sharp, or SOMETHING ELSE?' }))), true);
  // Only a feeling question holds the open door: another kind needs none.
  assert.equal(await stands(e(null, with3(1, { kind: 'detail', question: 'Was the bell calm or sharp?' }))), true);
  // And in a later round as in the first.
  const prev = previous({ answers: spanned('the bell was sharp', null, null) });
  const { ask } = scripted({ E: [e(prev, with3(1, { question: 'Was the bell calm or sharp?' })), e(prev, with3(1, { question: 'Was the bell calm or sharp?' }))] });
  assert.equal((await composeRound(ask, input([round('the bell was sharp')]), ctx, [])).failed, true);
});

test('refused: round one without a question of what stood out', async () => {
  const none = THREE.map((q, i) => (i === 0 ? { ...q, kind: 'figure', anchor: { word: 'a door', source: 'account' }, question: 'What was a door to you?' } : q));
  assert.equal(await bad(e(null, none)), 'round_one_without_stood_out');
  assert.equal(await bad(e(null, [none[0]])), 'round_one_without_stood_out', 'a round of one');
  // The question may stand anywhere in the round.
  assert.equal(await stands(e(null, [none[0], none[1], { ...THREE[0], n: 3 }])), true);
  // A later round needs none.
  const prev = previous({ answers: spanned('the bell was sharp', null, null) });
  assert.equal(await stands(e(prev, none), [round('the bell was sharp')]), true);
});

test('refused: a word outside quotes, the first person; quoted words stand', async () => {
  const word = (question: string, kind = 'detail') => with3(2, { kind, question });
  // TECH·3 (the list), a tradition's label, the words of PATTERN and BEFORE_READINGS (`banned`).
  for (const question of ['What was in the field, if it means?', 'What was the field, a symbol of what?', 'What did the Jungian say of the field?',
    'Why was the field there?', 'Was the field a pattern?', 'Did the field predicted it?']) {
    assert.equal(await bad(e(null, word(question))), 'word_outside_quotation_marks', question);
  }
  assert.equal(await bad(e(null, word('What was in the field, for me?'))), 'first_person_outside_quotation_marks');
  assert.equal(await bad(e(null, word('What was in the field, a "symbol" of me?'))), 'first_person_outside_quotation_marks');
  assert.equal(await stands(e(null, word('What was in the field you called "a symbol of mine"?'))), true, 'inside quotation marks');
  assert.equal(await stands(e(null, word('What was in the field you called "why"?'))), true, 'a banned word, quoted');
});

test("the floors read a later round's question too", async () => {
  const prev = previous({ answers: spanned('the bell was sharp', null, null) });
  const worded = with3(2, { kind: 'detail', question: 'Why was the field there, for me?' });
  const { ask } = scripted({ E: [e(prev, worded), e(prev, worded)] });
  assert.equal((await composeRound(ask, input([round('the bell was sharp')]), ctx, [])).failed, true);
});

test('the floors come from the context\'s own list', async () => {
  const plus: RoundsContext = { ...ctx, list: 'means, symbol of, session', banned: ['hunch'] };
  const run = async (question: string): Promise<boolean> => {
    const { ask } = scripted({ E: [e(null, with3(2, { kind: 'detail', question })), e(null, with3(2, { kind: 'detail', question }))], 'E-check': [pass, pass] });
    return (await composeRound(ask, input(), plus, [])).failed;
  };
  assert.equal(await run('What was the session like?'), true);
  assert.equal(await run('Was there a hunch in the field?'), true);
  assert.equal(await run('Was there a pattern in the field?'), false, 'this context bans other words');
});

test('an inventory word holding a floor word is exempt', async () => {
  const q = with3(2, { kind: 'detail', question: 'What was in the field of mine?' });
  const mine = [{ word: 'field of mine', dream: 1 }];
  const { ask } = scripted({ E: [e(null, q)], 'E-check': [pass] });
  assert.equal((await composeRound(ask, input([], { images: [...IMAGES, ...mine] }), ctx, [])).failed, false);
  assert.equal(await bad(e(null, q)), 'first_person_outside_quotation_marks');
});

test('the acknowledgement: null or a sentence, under the same floors', async () => {
  for (const [ack, why] of [
    ['', 'not_the_output'],
    ['That was told, and it means much.', 'word_outside_quotation_marks'],
    ['Was that why it rang?', 'word_outside_quotation_marks'],
    ['That was told to me.', 'first_person_outside_quotation_marks'],
  ] as const) {
    assert.equal(await bad(e(null, THREE, ack)), why, ack);
  }
  const plain = scripted({ E: [e(null, THREE, 'That was plainly told.')], 'E-check': [pass] });
  assert.equal((await composeRound(plain.ask, input(), ctx, [])).round?.acknowledgement, 'That was plainly told.');
});

test('the retired form rules refuse nothing', async () => {
  const long = ['A door stood in the field near the old gate,', 'and the bell rang there.', 'What was a door to you in the field', 'when the bell rang there once more at night today then?', 'And what else?'].join(' ');
  const dated = with3(2, { kind: 'detail', question: 'What was a door to you on 2026-03-04?' });
  const round1 = [STOOD, { ...THREE[1], kind: 'detail', question: long }, dated[2]];
  const { ask } = scripted({ E: [e(null, round1, 'Was that told? And more.')], 'E-check': [pass] });
  const got = await composeRound(ask, input(), ctx, []);
  assert.equal(got.failed, false);
  assert.equal(got.round?.acknowledgement, 'Was that told? And more.');
  // A question asked before, and one that names no anchor.
  const prior = [round('x', [{ n: 1, kind: 'figure', question: 'What was a door to you?' }])];
  const prev = previous({ answers: spanned('x') });
  const again = [{ n: 1, kind: 'figure', anchor: { word: 'a door', source: 'account' }, question: 'What was a door to you?' }, { ...THREE[2], n: 2, question: 'What was it to you?' }];
  const two = scripted({ E: [e(prev, again)], 'E-check': [pass] });
  assert.equal((await composeRound(two.ask, input(prior), ctx, [])).failed, false);
});

test("E's reading of the reply: its spans and new images", async () => {
  const reply = 'the bell was sharp';
  const run = (prev: unknown) => bad(e(prev, THREE), [round(reply)]);
  assert.equal(await run(null), 'previous_not_whole');
  assert.equal(await run({ ...previous(), extra: 1 }), 'previous_not_whole');
  assert.equal(await run(previous({ answers: spanned(null, null) })), 'previous_not_whole');
  assert.equal(await run(previous({ answers: [{ n: 2, span: null }, { n: 1, span: null }, { n: 3, span: null }] })), 'previous_not_whole');
  assert.equal(await run(previous({ answers: spanned('', null, null) })), 'previous_not_whole');
  assert.equal(await run(previous({ answers: spanned('the bell was quiet', null, null) })), 'span_not_in_the_reply');
  assert.equal(await run(previous({ new_images: [{ word: 'a ladder', dream: 1 }] })), 'new_image_not_in_the_reply');
  assert.equal(await run(previous({ new_images: [{ word: 'bell', dream: 3 }] })), 'new_image_not_in_the_reply');
  assert.equal(await run(previous({ new_images: [{ word: 'bell', dream: 0 }] })), 'new_image_not_in_the_reply');
  assert.equal(await run(previous({ asked_about_dream: 'was it a bell?' })), 'previous_not_whole');
  assert.equal(await run(previous({ thanked: 'yes' })), 'previous_not_whole');
  assert.equal(await run(previous({ association_image: '' })), 'previous_not_whole');
  assert.equal(await run(previous({ brought_something_new: null })), 'previous_not_whole');
  // And a first call that holds a reading of nothing.
  assert.equal(await bad(e(previous(), THREE)), 'previous_not_whole');
});

test('the stood-out image: an inventory word of its dream, or none', async () => {
  const reply = 'the bell was sharp';
  const run = (stood: unknown) => bad(e(previous({ answers: spanned(reply, null, null), stood_out_image: stood }), THREE), [round(reply)]);
  assert.equal(await run({ word: 'the harbour', dream: 1 }), 'stood_out_image_not_in_the_inventory');
  assert.equal(await run({ word: 'the bell', dream: 2 }), 'stood_out_image_not_in_the_inventory', 'a word of the other dream');
  assert.equal(await run({ word: 'the bell', dream: 9 }), 'stood_out_image_not_in_the_inventory');
  assert.equal(await run({ word: 'the bell' }), 'previous_not_whole');
  assert.equal(await run({ word: 'the bell', dream: 1.5 }), 'previous_not_whole');
  assert.equal(await run({ word: '', dream: 1 }), 'previous_not_whole');
  assert.equal(await run('the bell'), 'previous_not_whole');
  // The key is part of `previous`.
  const { stood_out_image: _gone, ...without } = previous({ answers: spanned(reply, null, null) });
  assert.equal(await bad(e(without, THREE), [round(reply)]), 'previous_not_whole');
});

test("the stood-out image: the inventory's spelling, or newly added", async () => {
  const reply = 'the bell was sharp';
  const held = previous({ answers: spanned(reply, null, null), stood_out_image: { word: 'THE BELL', dream: 1 } });
  const one = scripted({ E: [e(held, THREE)], 'E-check': [pass] });
  const got = await composeRound(one.ask, input([round(reply)]), ctx, []);
  assert.deepEqual(got.judged?.standOut, { word: 'the bell', dream: 1 }, "the inventory's own spelling");
  const said = 'a ladder, the ladder stood out';
  const added = previous({ answers: spanned(said, null, null), new_images: [{ word: 'a ladder', dream: 1 }], stood_out_image: { word: 'a ladder', dream: 1 } });
  const two = scripted({ E: [e(added, THREE)], 'E-check': [pass] });
  assert.deepEqual((await composeRound(two.ask, input([round(said)]), ctx, [])).judged?.standOut, { word: 'a ladder', dream: 1 });
  const none = scripted({ E: [e(previous({ answers: spanned(reply, null, null) }), THREE)], 'E-check': [pass] });
  assert.equal((await composeRound(none.ask, input([round(reply)]), ctx, [])).judged?.standOut, null);
});

test("a span with other whitespace stands; a dreamer's question is kept", async () => {
  const reply = 'the  bell\nwas sharp. was it a bell?';
  const prev = previous({ answers: spanned('the bell was sharp', null, null), asked_about_dream: 'was it a bell?', thanked: true });
  const { ask } = scripted({ E: [e(prev, THREE)], 'E-check': [pass] });
  const got = await composeRound(ask, input([round(reply)]), ctx, []);
  assert.equal(got.judged?.asked, 'was it a bell?');
  assert.equal(got.judged?.thanked, true);
});

test('a number logged for each refusal, never a word', async () => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  const { ask } = scripted({ E: [e(null, with3(1, { kind: 'why' })), e(null, THREE)], 'E-check': [failed('E4', 2)] });
  const got = await composeRound(ask, input(), ctx, []);
  restore();
  assert.equal(got.failed, true);
  const place = STEPS.indexOf('E');
  assert.deepEqual(lines, [`answerRefused ${place} 1 ${E_FAILURES.indexOf('question_kind_not_known')}`, `answerRefused ${STEPS.indexOf('E-check')} 3`]);
});

test('every refusal has its own place in the list, append-only', () => {
  assert.equal(new Set(E_FAILURES).size, E_FAILURES.length);
  assert.equal(E_FAILURES[0], 'not_the_output');
  assert.equal(E_FAILURES.length, 13);
  // The order is the log's own: a place that moves changes what an old line means.
  assert.deepEqual(E_FAILURES.slice(0, 6), ['not_the_output', 'previous_not_whole', 'span_not_in_the_reply', 'new_image_not_in_the_reply', 'stood_out_image_not_in_the_inventory', 'round_missing_or_not_allowed']);
  assert.deepEqual(E_FAILURES.slice(-5), ['anchor_not_in_its_source', 'round_one_without_stood_out', 'feeling_question_without_or_something_else', 'word_outside_quotation_marks', 'first_person_outside_quotation_marks']);
});
