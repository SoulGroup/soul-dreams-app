// The opening's rounds (head's messages 65 and 66; steps.json E and E-check): E reads the last reply and composes
// the next round in one answer; the exact rules read both; E-check judges the round; a failure is composed again once;
// a program, never E, decides whether a round is asked. No model: every answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type Call, ModelFailure, STEPS } from '../src/models.ts';
import { setSink } from '../src/safe-log.ts';
import type { Judged } from '../src/opening-live.ts';
import { DONT_KNOW, E_FAILURES, NOTHING_JUDGED, ROUND_BANNED, type RoundInput, type RoundsContext, composeRound, isNothing } from '../src/rounds-live.ts';
import type { RoundTurn, TurnQuestion } from '../src/turns.ts';
import { scripted } from './orchestrate.test.ts';

const FLOOR = { exact: ['I', "I'm"], anyCase: ['me', 'my', 'mine', 'we', 'our'] };
const ctx: RoundsContext = {
  list: 'means, symbol of',
  labels: ['Jungian', 'Freudian'],
  nothing: ['none'],
  firstPerson: FLOOR,
  rules: '[rules E]',
  recompose: { file: 'Again:\n{{broken_rules}}', rules: { E: { E4: 'asks what something means', E9: 'is why in other words' } } },
};
const DREAMS = ['a door in the field. the bell rang', 'a boat on the water'];
const IMAGES = [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }];
const pass = JSON.stringify({ pass: true, broken: [] });
const failed = (id: string, question = 1) => JSON.stringify({ pass: false, broken: [{ id, question, reason: 'r' }] });

const rq = (n: number, kind: string, word: string, question: string, source = 'account') => ({ n, kind, anchor: { word, source }, question });
const THREE = [
  rq(1, 'figure', 'a door', 'What was a door to you?'),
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
  shape: 'full',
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
  assert.equal(words.round_number, 1);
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
    asking: null,
  });
  assert.equal(got.round?.questions.length, 3);
  const words = JSON.parse(sent[0]?.words ?? '{}');
  assert.equal(words.round_number, 2);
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
  assert.equal(JSON.parse(sent[0]?.words ?? '{}').round_number, null);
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
const with3 = (i: number, over: Record<string, unknown>) => THREE.map((q, k) => (k === i ? { ...q, ...over } : q));

test('refused: the output not whole, the round not three numbered questions', async () => {
  assert.equal(await bad(JSON.stringify({ previous: null, round: { questions: THREE } })), 'not_the_output');
  assert.equal(await bad(JSON.stringify({ previous: null, acknowledgement: null, round: { questions: THREE }, more: 1 })), 'not_the_output');
  assert.equal(await bad(e(null, THREE.slice(0, 2))), 'not_three_numbered_questions');
  assert.equal(await bad(e(null, [...THREE, { ...THREE[0], n: 4 }])), 'not_three_numbered_questions');
  assert.equal(await bad(e(null, [THREE[1], THREE[0], THREE[2]])), 'not_three_numbered_questions');
  assert.equal(await bad(e(null, with3(0, { extra: 1 }))), 'not_three_numbered_questions');
  assert.equal(await bad(e(null, with3(0, { anchor: { word: 'a door' } }))), 'not_three_numbered_questions');
  assert.equal(await bad(e(null, with3(0, { anchor: { word: 'a door', source: 'dream' } }))), 'not_three_numbered_questions');
  assert.equal(await bad(e(null, with3(0, { question: ' ' }))), 'not_three_numbered_questions');
  assert.equal(await bad(JSON.stringify({ previous: null, acknowledgement: null, round: { questions: THREE, more: 1 } })), 'not_three_numbered_questions');
});

test('refused: unknown kind; question too long, not one, or no mark', async () => {
  assert.equal(await bad(e(null, with3(0, { kind: 'why' }))), 'question_kind_not_known');
  assert.equal(await bad(e(null, with3(0, { question: 'What was a door? Or a wall? Or a gate?' }))), 'question_too_long_or_not_one_question');
  assert.equal(await bad(e(null, with3(0, { question: 'What was a door? Why?' }))), 'question_too_long_or_not_one_question');
  assert.equal(await bad(e(null, with3(0, { question: 'What was a door.' }))), 'question_too_long_or_not_one_question');
  assert.equal(await bad(e(null, with3(0, { question: 'What was a door? To you' }))), 'question_too_long_or_not_one_question', 'one mark, not last');
  assert.equal(await bad(e(null, with3(0, { question: ['What was a door to you, in the field, at night,', 'with the bell, in the mist, as it rang, and then', 'when it stopped, and the water came, and the long', 'grey light fell over all of it?'].join(' ') }))), 'question_too_long_or_not_one_question');
  assert.equal(await bad(e(null, with3(0, { question: 'A door. A bell. What was a door to you?' }))), 'question_too_long_or_not_one_question');
});

test('a question of thirty words and two sentences stands', async () => {
  const thirty = ['A door stood in the field near the old gate.', 'What was a door to you in the field', 'when the bell rang there once more at night today then?'].join(' ');
  assert.equal(thirty.split(' ').length, 30);
  const { ask } = scripted({ E: [e(null, with3(0, { question: thirty }))], 'E-check': [pass] });
  assert.equal((await composeRound(ask, input(), ctx, [])).failed, false);
  const over = thirty.replace('today then?', 'today then now?');
  assert.equal(await bad(e(null, with3(0, { question: over }))), 'question_too_long_or_not_one_question');
});

test('refused: anchor not in its source; kind not naming it', async () => {
  assert.equal(await bad(e(null, with3(0, { anchor: { word: 'a cat', source: 'account' }, question: 'What was a cat to you?' }))), 'anchor_not_in_its_source');
  assert.equal(await bad(e(null, with3(0, { anchor: { word: 'a door', source: 'answer' } })), []), 'anchor_not_in_its_source');
  assert.equal(await bad(e(null, with3(0, { anchor: { word: 'a door', source: 'returning' } }))), 'anchor_not_in_its_source');
  for (const kind of ['figure', 'detail', 'image', 'bridge']) {
    assert.equal(await bad(e(null, with3(0, { kind, question: 'What was it to you?' }))), 'question_does_not_name_its_anchor', kind);
  }
  assert.equal(await bad(e(null, with3(0, { question: 'What was an doorway to you?' }))), 'question_does_not_name_its_anchor', 'a whole word');
});

test('an anchor in any case; an earlier reply stands for "answer"', async () => {
  const q = with3(0, { question: 'What was A DOOR to you?' });
  const one = scripted({ E: [e(null, q)], 'E-check': [pass] });
  assert.equal((await composeRound(one.ask, input(), ctx, [])).failed, false);
  const prev = previous({ answers: spanned('the ladder', null, null) });
  const next = with3(0, { kind: 'follow_up', anchor: { word: 'the ladder', source: 'answer' }, question: 'What was the ladder for?' });
  const two = scripted({ E: [e(prev, next)], 'E-check': [pass] });
  assert.equal((await composeRound(two.ask, input([round('the ladder')]), ctx, [])).failed, false);
});

test('refused: a feeling question without "or something else"', async () => {
  assert.equal(await bad(e(null, with3(1, { question: 'Was the bell calm or sharp?' }))), 'feeling_question_without_or_something_else');
  const ok = scripted({ E: [e(null, with3(1, { question: 'Was the bell calm or sharp, or SOMETHING ELSE?' }))], 'E-check': [pass] });
  assert.equal((await composeRound(ok.ask, input(), ctx, [])).failed, false);
});

test("a returning question: its word, a date, only the phone's match", async () => {
  const returning = [{ word: 'red door', dates: ['4 March', '9 May'] }];
  const ret = (question: string, over: Record<string, unknown> = {}) =>
    with3(2, { kind: 'returning', anchor: { word: 'red door', source: 'returning' }, question, ...over });
  const good = scripted({ E: [e(null, ret('Did a red door come back on 9 May?'))], 'E-check': [pass] });
  const got = await composeRound(good.ask, input([], { returning }), ctx, []);
  assert.equal(got.failed, false);
  assert.deepEqual(JSON.parse(good.asked[0]?.words ?? '{}').returning, returning);
  assert.deepEqual(JSON.parse(good.asked[1]?.words ?? '{}').returning, returning);
  for (const [answer, over] of [
    [e(null, ret('Did a red door come back?')), { returning }],
    [e(null, ret('Did a red door come back on 1 June?')), { returning }],
    [e(null, ret('Did a door come back on 9 May?', { anchor: { word: 'a door', source: 'account' } })), { returning }],
    [e(null, with3(2, { anchor: { word: 'red door', source: 'returning' }, question: 'What was the red door in the field?' })), { returning }],
    // The word is the phone's match, but the question says it came from the account: a returning question is sourced there.
    [e(null, ret('Did a red door come back on 9 May?', { anchor: { word: 'red door', source: 'account' } })), { returning, dreams: [...DREAMS, 'a red door in the field'] }],
  ] as const) {
    assert.equal(await bad(answer, [], over), 'returning_question_wrong', answer);
  }
});

test('a returning question that leaves out its word names no anchor', async () => {
  const returning = [{ word: 'red door', dates: ['4 March'] }];
  const q = with3(2, { kind: 'returning', anchor: { word: 'red door', source: 'returning' }, question: 'Did a door come back on 4 March?' });
  assert.equal(await bad(e(null, q), [], { returning }), 'question_does_not_name_its_anchor');
  const none = with3(2, { kind: 'returning', anchor: { word: 'red door', source: 'returning' }, question: 'Did a red door come back on 4 March?' });
  assert.equal(await bad(e(null, none), [], { returning: [] }), 'anchor_not_in_its_source', 'no match from the phone, no returning question');
});

test('refused: two danger rooms; a question asked before, or twice', async () => {
  assert.equal(await bad(e(null, [with3(0, { kind: 'danger_room' })[0], with3(1, { kind: 'danger_room' })[1], THREE[2]])), 'more_than_one_danger_room');
  const one = scripted({ E: [e(null, with3(0, { kind: 'danger_room' }))], 'E-check': [pass] });
  assert.equal((await composeRound(one.ask, input(), ctx, [])).failed, false);
  assert.equal(await bad(e(null, [{ ...THREE[2], n: 1 }, THREE[1], { ...THREE[2], question: 'WHAT was in the field' + '?' }])), 'question_asked_before');
  const prior = [round('x', [{ n: 1, kind: 'figure', question: 'What was a door to you?' }])];
  const prev = previous({ answers: spanned('x') });
  const again = { ...THREE[0] };
  const { ask } = scripted({ E: [e({ ...prev }, [again, THREE[1], THREE[2]]), e({ ...prev }, [again, THREE[1], THREE[2]])] });
  assert.equal((await composeRound(ask, input(prior), ctx, [])).failed, true);
});

test('refused: a word outside quotes, the first person; quoted words stand', async () => {
  const word = (question: string, kind = 'detail') => with3(2, { kind, question });
  for (const question of ['What does the field symbolise?', 'What was in the field, if it means?', 'Why was the field there?', 'Was the field a pattern?',
    'Does the field represents it?', 'What was the field, a symbol of what?', 'What did the Jungian say of the field?']) {
    assert.equal(await bad(e(null, word(question))), 'word_outside_quotation_marks', question);
  }
  assert.equal(await bad(e(null, word('What was in the field, for me?'))), 'first_person_outside_quotation_marks');
  assert.equal(await bad(e(null, word('What was in the field, a "symbol" of me?'))), 'first_person_outside_quotation_marks');
  const ok = scripted({ E: [e(null, word('What was in the field you called "a symbol of mine"?'))], 'E-check': [pass] });
  assert.equal((await composeRound(ok.ask, input(), ctx, [])).failed, false, 'inside quotation marks');
  assert.ok(ROUND_BANNED.includes('why') && ROUND_BANNED.includes('predicted'));
});

test('an inventory word holding a floor word is exempt', async () => {
  const q = with3(2, { kind: 'detail', question: 'What was in the field of mine?' });
  const mine = [{ word: 'field of mine', dream: 1 }];
  const { ask } = scripted({ E: [e(null, q)], 'E-check': [pass] });
  assert.equal((await composeRound(ask, input([], { images: [...IMAGES, ...mine] }), ctx, [])).failed, false);
  assert.equal(await bad(e(null, q)), 'first_person_outside_quotation_marks');
});

test('the acknowledgement: one plain sentence, no question mark, same floors', async () => {
  for (const [ack, why] of [
    ['That was told. And more.', 'acknowledgement_not_one_plain_sentence'],
    ['Was that told?', 'acknowledgement_not_one_plain_sentence'],
    ['', 'acknowledgement_not_one_plain_sentence'],
    ['That was told, and it means much.', 'word_outside_quotation_marks'],
    ['That was told to me.', 'first_person_outside_quotation_marks'],
  ] as const) {
    assert.equal(await bad(e(null, THREE, ack)), why, ack);
  }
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

test("a span with other whitespace stands; a dreamer's question is kept", async () => {
  const reply = 'the  bell\nwas sharp. was it a bell?';
  const prev = previous({ answers: spanned('the bell was sharp', null, null), asked_about_dream: 'was it a bell?', thanked: true });
  const { ask } = scripted({ E: [e(prev, THREE)], 'E-check': [pass] });
  const got = await composeRound(ask, input([round(reply)]), ctx, []);
  assert.equal(got.judged?.asked, 'was it a bell?');
  assert.equal(got.judged?.thanked, true);
});

test('the answer to an asking question is kept as the asking', async () => {
  const qs = [{ n: 1, kind: 'figure' as const, question: '[a]' }, { n: 2, kind: 'asking' as const, question: '[b]' }, { n: 3, kind: 'detail' as const, question: '[c]' }];
  const prev = previous({ answers: spanned('a bell', 'a worry about work', null), brought_something_new: true });
  const reply = 'a bell. a worry about work';
  const { ask } = scripted({ E: [e(prev, THREE)], 'E-check': [pass] });
  const got = await composeRound(ask, input([round(reply, qs)]), ctx, []);
  assert.equal((got.judged as Judged).asking, 'a worry about work');
  const none = scripted({ E: [e(previous({ answers: spanned('a bell', 'no', null) }), THREE)], 'E-check': [pass] });
  assert.equal(((await composeRound(none.ask, input([round('a bell. no', qs)]), ctx, [])).judged as Judged).asking, null);
});

test('a number logged for each refusal, never a word', async () => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  const { ask } = scripted({ E: [e(null, with3(0, { kind: 'why' })), e(null, THREE)], 'E-check': [failed('E4', 2)] });
  const got = await composeRound(ask, input(), ctx, []);
  restore();
  assert.equal(got.failed, true);
  const place = STEPS.indexOf('E');
  assert.deepEqual(lines, [`answerRefused ${place} 1 ${E_FAILURES.indexOf('question_kind_not_known')}`, `answerRefused ${STEPS.indexOf('E-check')} 3`]);
});

test('every refusal has its own place in the list, append-only', () => {
  assert.equal(new Set(E_FAILURES).size, E_FAILURES.length);
  assert.equal(E_FAILURES[0], 'not_the_output');
  assert.equal(E_FAILURES.length, 19);
  // The order is the log's own: a place that moves changes what an old line means.
  assert.deepEqual(E_FAILURES.slice(0, 6), ['not_the_output', 'previous_not_whole', 'span_not_in_the_reply', 'new_image_not_in_the_reply', 'round_missing_or_not_allowed', 'not_three_numbered_questions']);
  assert.deepEqual(E_FAILURES.slice(-5), ['word_outside_quotation_marks', 'first_person_outside_quotation_marks', 'acknowledgement_not_one_plain_sentence', 'iso_date_in_text', 'question_echoes_the_telling']);
});

// Head's message 72 item 5: dates only as the phone writes them; an ISO date fails; a question never echoes the telling.
test('refused: an ISO date anywhere in the round or its acknowledgement', async () => {
  const returning = [{ word: 'red door', dates: ['4 March'] }];
  const ret = (question: string) => with3(2, { kind: 'returning', anchor: { word: 'red door', source: 'returning' }, question });
  assert.equal(await bad(e(null, ret('Did a red door come back ' + 'on 4 March, or on 2026-03-04?')), [], { returning }), 'iso_date_in_text');
  assert.equal(await bad(e(null, with3(0, { question: 'What was a door to you on 2026-03-04?' }))), 'iso_date_in_text');
  assert.equal(await bad(e(null, THREE, 'That was on 2026-03-04.')), 'iso_date_in_text');
});

test('refused: a question that carries a returning word without its date', async () => {
  const returning = [{ word: 'red door', dates: ['4 March'] }];
  const carried = with3(0, { question: 'What was a red door to you?', anchor: { word: 'red door', source: 'account' } });
  assert.equal(await bad(e(null, carried), [], { returning, dreams: [...DREAMS, 'a red door in the field'] }), 'returning_question_wrong');
  const dated = with3(0, { question: 'What was a red door to you, as on 4 March?', anchor: { word: 'red door', source: 'account' } });
  const ok = scripted({ E: [e(null, dated)], 'E-check': [pass] });
  assert.equal((await composeRound(ok.ask, input([], { returning, dreams: [...DREAMS, 'a red door in the field'] }), ctx, [])).failed, false);
});

test('refused: a first sentence echoing the telling; one sentence is free', async () => {
  const echo = 'A door in the field, you ' + 'said. What was the bell to you?';
  assert.equal(await bad(e(null, with3(1, { kind: 'detail', anchor: { word: 'the bell', source: 'account' }, question: echo }))), 'question_echoes_the_telling');
  const answered = round('the water was grey and still');
  const echoReply = 'The water was grey and still. ' + 'What was the boat to you?';
  // After a reply the reply stays read, and a round the rules refuse leaves no round, never an echoing one.
  const twice = e(previous(), with3(1, { kind: 'figure', anchor: { word: 'a boat', source: 'account' }, question: echoReply }));
  const sentTwice = scripted({ E: [twice, twice], 'E-check': [pass, pass] });
  const got = await composeRound(sentTwice.ask, input([answered]), ctx, []);
  assert.equal(got.round, null);
  assert.equal(got.judged?.brought, true);
  assert.equal(sentTwice.asked.some((x) => x.id === 'E-check'), false);
  const fresh = with3(1, { kind: 'figure', anchor: { word: 'the bell', source: 'account' }, question: 'A bell, you say. What was the bell to you?' });
  const ok = scripted({ E: [e(null, fresh)], 'E-check': [pass] });
  assert.equal((await composeRound(ok.ask, input(), ctx, [])).failed, false);
  const single = with3(1, { kind: 'detail', anchor: { word: 'the bell', source: 'account' }, question: 'A door in the field, you said, ' + 'but what was the bell to you?' });
  const one = scripted({ E: [e(null, single)], 'E-check': [pass] });
  assert.equal((await composeRound(one.ask, input(), ctx, [])).failed, false, 'one sentence: the rule reads the first of two');
});
