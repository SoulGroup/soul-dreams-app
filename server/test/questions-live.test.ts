// The reflective questions (head's messages 66, 72 and 73; steps.json V and V-check; V.md): one to three numbered
// questions on a read night, each read by the exact floors, then judged by V-check, composed again once, and nothing
// where they fail twice. No model: every answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { STEPS } from '../src/models.ts';
import { V_FAILURES, type QuestionsContext, parseQuestions, questionsLive } from '../src/questions-live.ts';
import type { QuestionsRequest } from '../src/questions-live.ts';
import { setSink } from '../src/safe-log.ts';
import { scripted } from './orchestrate.test.ts';

const ctx: QuestionsContext = {
  list: 'means, symbol of, session, sessions',
  labels: ['Jungian', 'Freudian', 'Gestalt'],
  banned: ['another reading', 'fit better', 'fits better', 'best', 'right', 'fits', 'series', 'pattern', 'patterns', 'predict', 'predicted'],
  firstPerson: { exact: ['I'], anyCase: ['me', 'my', 'mine'] },
  remembering: ['last time', 'you once', 'as you know'],
  rules: '[rules V]',
  recompose: { file: 'Again:\n{{broken_rules}}', rules: { V: { V2: 'opens fewer than two possibilities' } } },
};
const request = (over: Partial<QuestionsRequest> = {}): QuestionsRequest => ({
  lang: 'en',
  dreams: ['a door in the field. the bell rang'],
  readings: [{ lens: 0, text: 'A reading of the door.', kind: 'reading' }, { lens: 1, text: 'Another of the bell.', kind: 'reading' }],
  writes: ['it felt like the house I grew up in'],
  reflection: 'A reflection on the house.',
  turns: [],
  inventory: ['a door', 'the bell'],
  returning: [],
  groundingOffered: false,
  kept: [],
  ...over,
});
const pass = JSON.stringify({ pass: true, broken: [] });
const failed = (id: string) => JSON.stringify({ pass: false, broken: [{ id, question: 1, reason: 'r' }] });
const q = (n: number, question: string, over: Record<string, unknown> = {}) => ({ n, question, draws_on: ['dream'], reading: null, returning: null, grounding: false, ...over });
const THREE = [
  q(1, 'Was the door a way in, or a way out?'),
  q(2, 'Does the Jungian reading of the bell sit beside the house?', { draws_on: ['reading', 'said'], reading: 'Jungian' }),
  q(3, 'Is the house a place you still visit, or one left?', { draws_on: ['waking_life'] }),
];
const v = (questions: unknown[], kept_quotes: unknown[] = []): string => JSON.stringify({ kept_quotes, questions });
const KEPT = [{ text: 'My aunt died in September.', date: '3 December' }];
const KEPT_V = { instruction: '[V kept words]', floors: { never: ['as it was'] } };

test('questions, V-check passes: the strings, in order', async () => {
  const { ask, asked } = scripted({ V: [v(THREE)], 'V-check': [pass] });
  const got = await questionsLive(ask, request(), ctx);
  assert.deepEqual(got.questions, THREE.map((x) => x.question));
  assert.equal(got.usage.length, 2);
  assert.deepEqual(asked.map((a) => a.id), ['V', 'V-check']);
  const words = JSON.parse(asked[0]?.words ?? '{}');
  assert.deepEqual(Object.keys(words), ['account', 'readings', 'opening_answers', 'said', 'first_response', 'returning', 'plain_possibility_offered']);
  assert.deepEqual(words.readings, [{ label: 'Jungian', text: 'A reading of the door.', concepts: [] }, { label: 'Freudian', text: 'Another of the bell.', concepts: [] }]);
  assert.deepEqual(words.said, ['it felt like the house I grew up in']);
  assert.equal(words.first_response, 'A reflection on the house.');
  const check = JSON.parse(asked[1]?.words ?? '{}');
  assert.deepEqual(check.questions, THREE);
  assert.equal(check.rules, '[rules V]');
  assert.deepEqual(Object.keys(check), ['questions', 'account', 'readings', 'said', 'first_response', 'returning', 'plain_possibility_offered', 'rules']);
  assert.deepEqual(asked[0]?.more, {}, 'no kept words, no addition to the system');
});

test('one to three questions stand; none or four do not', async () => {
  for (const n of [1, 2, 3]) {
    const { ask } = scripted({ V: [v(THREE.slice(0, n))], 'V-check': [pass] });
    assert.equal((await questionsLive(ask, request(), ctx)).questions?.length, n, String(n));
  }
  assert.equal(await bad(v([])), 'not_numbered_questions', 'none');
  assert.equal(await bad(v([...THREE, q(4, 'Was it the field, or the gate?')])), 'not_numbered_questions', 'four');
});

test('the plain possibility: returned as grounding, from the marked question', async () => {
  const marked = THREE.map((x, i) => ({ ...x, grounding: i === 1 }));
  const yes = scripted({ V: [v(marked)], 'V-check': [pass] });
  assert.equal((await questionsLive(yes.ask, request(), ctx)).grounding, true);
  assert.deepEqual(JSON.parse(yes.asked[1]?.words ?? '{}').questions.map((x: { grounding: boolean }) => x.grounding), [false, true, false], 'V-check sees the mark');
  const no = scripted({ V: [v(THREE)], 'V-check': [pass] });
  assert.equal((await questionsLive(no.ask, request(), ctx)).grounding, false);
  // Nothing shows, nothing is marked: no grounding comes back for a set left out.
  const left = scripted({ V: [v(marked), v(marked)], 'V-check': [failed('V2'), failed('V2')] });
  const out = await questionsLive(left.ask, request(), ctx);
  assert.deepEqual([out.questions, out.grounding], [null, undefined]);
});

test('plain_possibility_offered carries the request value to V and V-check', async () => {
  for (const offered of [true, false]) {
    const { ask, asked } = scripted({ V: [v(THREE)], 'V-check': [pass] });
    await questionsLive(ask, request({ groundingOffered: offered }), ctx);
    assert.equal(JSON.parse(asked[0]?.words ?? '{}').plain_possibility_offered, offered);
    assert.equal(JSON.parse(asked[1]?.words ?? '{}').plain_possibility_offered, offered);
  }
});

test('readings carry their hidden concepts; a decline never goes in', async () => {
  const rd = request({
    readings: [{ lens: 0, text: 'R.', kind: 'reading', concepts: ['shadow', 'threshold'] }, { lens: 1, text: 'D.', kind: 'decline' }],
    turns: [{ kind: 'round', questions: [{ n: 1, kind: 'figure', question: '[q]' }], acknowledgement: null, answer: 'an invented answer' }],
  });
  const { ask, asked } = scripted({ V: [v(THREE.slice(0, 1))], 'V-check': [pass] });
  await questionsLive(ask, rd, ctx);
  const words = JSON.parse(asked[0]?.words ?? '{}');
  assert.deepEqual(words.readings, [{ label: 'Jungian', text: 'R.', concepts: ['shadow', 'threshold'] }]);
  assert.deepEqual(words.opening_answers, [{ questions: [{ n: 1, kind: 'figure', question: '[q]' }], answer: 'an invented answer' }]);
});

test('V-check failing: composed again once with id and clause', async () => {
  const { ask, asked } = scripted({ V: [v(THREE), v(THREE)], 'V-check': [failed('V2'), pass] });
  const got = await questionsLive(ask, request(), ctx);
  assert.equal(got.questions?.length, 3);
  const second = asked.filter((a) => a.id === 'V')[1]?.words ?? '';
  assert.ok(second.endsWith('Again:\nV2: opens fewer than two possibilities'));
  assert.equal(second.includes('"r"'), false);
});

test('V-check unreadable: composed again once, then none', async () => {
  const unreadable = JSON.stringify({ pass: 'yes', broken: [] });
  const { ask, asked } = scripted({ V: [v(THREE), v(THREE)], 'V-check': [unreadable, unreadable] });
  const got = await questionsLive(ask, request(), ctx);
  assert.equal(got.questions, null);
  assert.equal(asked.filter((a) => a.id === 'V').length, 2);
  const once = scripted({ V: [v(THREE), v(THREE)], 'V-check': [unreadable, pass] });
  assert.equal((await questionsLive(once.ask, request(), ctx)).questions?.length, 3);
});

test('failing twice: no questions, never an error', async () => {
  const { ask } = scripted({ V: [v(THREE), v(THREE)], 'V-check': [failed('V2'), failed('V2')] });
  const got = await questionsLive(ask, request(), ctx);
  assert.deepEqual(got.questions, null);
  assert.equal(got.usage.length, 4);
  const broken = scripted({ V: ['no', 'x'] });
  assert.equal((await questionsLive(broken.ask, request(), ctx)).questions, null);
});

const bad = async (answer: string, over: Partial<QuestionsRequest> = {}, context: QuestionsContext = ctx): Promise<string> => {
  const { ask, asked } = scripted({ V: [answer, answer], 'V-check': [pass, pass] });
  const got = await questionsLive(ask, request(over), context);
  assert.equal(got.questions, null);
  assert.equal(asked.some((a) => a.id === 'V-check'), false, 'a set the exact rules refuse is never checked');
  return asked.find((a) => a.id === 'V' && a.words.includes('Again:'))?.words.split('Again:\n')[1] ?? '';
};
const accepted = async (answer: string, over: Partial<QuestionsRequest> = {}, context: QuestionsContext = ctx): Promise<boolean> => {
  const { ask } = scripted({ V: [answer], 'V-check': [pass] });
  return (await questionsLive(ask, request(over), context)).questions !== null;
};
const with3 = (i: number, over: Record<string, unknown>) => THREE.map((x, k) => (k === i ? { ...x, ...over } : x));

test('refused: keys not whole, not numbered, grounding not a boolean', async () => {
  assert.equal(await bad(JSON.stringify({ kept_quotes: [], questions: THREE, more: 1 })), 'not_the_output');
  assert.equal(await bad(JSON.stringify({ questions: THREE })), 'not_the_output', 'kept_quotes is always sent');
  assert.equal(await bad(v([THREE[1], THREE[0], THREE[2]])), 'not_numbered_questions');
  assert.equal(await bad(v(with3(0, { extra: 1 }))), 'not_numbered_questions');
  assert.equal(await bad(v(with3(0, { question: ' ' }))), 'not_numbered_questions');
  assert.equal(await bad(v(with3(0, { grounding: 'true' }))), 'not_numbered_questions');
  assert.equal(await bad(v(THREE.map(({ grounding, ...rest }) => rest))), 'not_numbered_questions', 'the grounding key is required');
});

test('refused: draws_on not known, a reading not shown', async () => {
  assert.equal(await bad(v(with3(0, { draws_on: ['dream', 'guess'] }))), 'draws_on_not_known');
  assert.equal(await bad(v(with3(0, { draws_on: 'dream' }))), 'draws_on_not_known');
  assert.equal(await bad(v(with3(1, { reading: 'Gestalt' }))), 'reading_not_shown', 'no such reading tonight');
  assert.equal(await bad(v(with3(1, { reading: 'Lacanian' }))), 'reading_not_shown');
  const decline = request({ readings: [{ lens: 0, text: 'R.', kind: 'reading' }, { lens: 2, text: 'D.', kind: 'decline' }] });
  assert.equal(await bad(v(with3(1, { reading: 'Gestalt' })), decline), 'reading_not_shown', 'a decline shows no tradition');
  assert.equal(await accepted(v(with3(1, { reading: 'jungian' }))), true, 'the label as the model spells it');
});

test("refused: a returning not the phone's own", async () => {
  const returning = [{ word: 'red door', dates: ['4 March', '9 May'] }];
  const ret = (r: unknown) => v(with3(2, { draws_on: ['returning'], returning: r }));
  assert.equal(await accepted(ret({ word: 'red door', dates: ['4 March', '9 May'] }), { returning }), true);
  // The match is found by its word: the second of two entries, its own dates.
  const two = [...returning, { word: 'blue door', dates: ['1 June'] }];
  assert.equal(await accepted(ret({ word: 'blue door', dates: ['1 June'] }), { returning: two }), true);
  const good = scripted({ V: [ret({ word: 'red door', dates: ['4 March', '9 May'] })], 'V-check': [pass] });
  await questionsLive(good.ask, request({ returning }), ctx);
  assert.deepEqual(JSON.parse(good.asked[0]?.words ?? '{}').returning, returning);
  assert.equal(await bad(ret({ word: 'red door', dates: ['9 May'] }), { returning }), 'returning_not_the_phones', 'not exactly the match');
  assert.equal(await bad(ret({ word: 'red door', dates: ['4 March'] }), { returning }), 'returning_not_the_phones', 'some of its dates only');
  assert.equal(await bad(ret({ word: 'red door', dates: ['9 May', '4 March'] }), { returning }), 'returning_not_the_phones', 'its dates in another order');
  assert.equal(await bad(ret({ word: 'blue door', dates: ['4 March', '9 May'] }), { returning }), 'returning_not_the_phones');
  assert.equal(await bad(ret({ word: 'red door', dates: ['4 March', '9 May'] }), { returning: [] }), 'returning_not_the_phones', 'the phone sent no match');
  assert.equal(await bad(ret({ word: 'red door', dates: ['4 March', '9 May'], more: 1 }), { returning }), 'returning_not_the_phones', 'a key beside word and dates');
});

// Message 73: the retired exact rules are gone; only the floors and the shape hold.
test('only the floors and the shape hold, no count or length', async () => {
  const long = 'A door stood in the field near the old gate. ' + 'The bell rang there once more at night. ' + 'Was it a way in, or a way out?';
  assert.equal(await accepted(v([q(1, long)])), true, 'long, two sentences');
  assert.equal(await accepted(v([q(1, 'A door and a bell.')])), true, 'no question mark');
  assert.equal(await accepted(v([q(1, 'Was it a way in?'), q(2, 'Was it a way out?', { grounding: true }), q(3, 'Was it neither?', { grounding: true })])), true, 'any number of grounding marks');
  assert.equal(await accepted(v([q(1, 'Is the house where it stood on 2026-03-04?')])), true, 'a date as written');
  assert.equal(await accepted(v(with3(1, { reading: 'Jungian', question: 'Does the bell sit beside the house?' }))), true, 'a reading need not be named in the question');
});

// The floors (steps.json, floors): each tripped by a question that holds no other floor's word.
test('floor TECH3: a list word outside quotation marks, never inside', async () => {
  const word = (question: string) => v(with3(2, { question }));
  assert.equal(await bad(word('Is it what the house means, or what you left?')), 'word_outside_quotation_marks');
  assert.equal(await bad(word('Is the house a symbol of home, or a place left?')), 'word_outside_quotation_marks');
  assert.equal(await bad(word('Was it a session of the bell, or of the field?')), 'word_outside_quotation_marks', "the table's plus words");
  assert.equal(await accepted(word('Is the house "a symbol of home", or a place left?')), true, 'inside quotation marks');
  assert.equal(await accepted(word('Is the house a place you still visit, or one left?')), true);
});

test('floor RANKING: the phrases and best, right, fits', async () => {
  const word = (question: string) => v(with3(2, { question }));
  for (const question of ['Does another reading sit beside the house?', 'Does it fit better, or the house?', 'Is the house a best place, or one you left?',
    'Is the house right for you, or one you left?', 'Does the house fit, or does it fits?', 'Does it fits the field, or not?']) {
    assert.equal(await bad(word(question)), 'word_outside_quotation_marks', question);
  }
  assert.equal(await accepted(word('Is the house "the right place", or one you left?')), true, 'inside quotation marks');
});

test('floor PATTERN: series, pattern, predict', async () => {
  const word = (question: string) => v(with3(2, { question }));
  for (const question of ['Was the series a house, or a place you left?', 'Is it a pattern, or a house you left?', 'Are those patterns of the house, or the field?',
    'Will it be predicted, or left?', 'Does it predict the house, or the field?']) {
    assert.equal(await bad(word(question)), 'word_outside_quotation_marks', question);
  }
});

test('floor REMEMBERING: the app never speaks as if it remembers', async () => {
  const word = (question: string) => v(with3(2, { question }));
  assert.equal(await bad(word('Did the bell ring last time, or only now?')), 'word_outside_quotation_marks');
  assert.equal(await bad(word('Was the house a place left, or as you know it?')), 'word_outside_quotation_marks');
  const none: QuestionsContext = { ...ctx, remembering: [] };
  assert.equal(await accepted(word('Did the bell ring last time, or only now?'), {}, none), true, 'the floor is the table list');
});

test('floor FIRST_PERSON: outside quotation marks; inventory words exempt', async () => {
  const word = (question: string) => v(with3(2, { question }));
  assert.equal(await bad(word('Is the house my place, or one you left?')), 'first_person_outside_quotation_marks');
  assert.equal(await bad(word('I wonder, is the house a place or a home?')), 'first_person_outside_quotation_marks');
  assert.equal(await bad(word('What was in the field of mine, or the door?')), 'first_person_outside_quotation_marks');
  assert.equal(await accepted(word('What was in the field of mine, or the door?'), { inventory: ['field of mine'] }), true, 'an inventory word holding a floor word');
  assert.equal(await accepted(word('Is the house "my place", or one you left?')), true, 'inside quotation marks');
  assert.equal(await accepted(word('Was the right hand the one that held the bell?'), { inventory: ['a right hand'] }), true, 'a dream can hold a right hand');
  assert.equal(await bad(word('Was the right hand the one that held the bell?')), 'word_outside_quotation_marks');
});

test('floor YOUR_CONCEPT: a reading\'s concept directly after "your"', async () => {
  const concepts = request({ readings: [{ lens: 0, text: 'A reading.', kind: 'reading', concepts: ['shadow', 'golden threshold'] }, { lens: 1, text: 'Another.', kind: 'reading' }] });
  const word = (question: string) => v(with3(2, { question }));
  assert.equal(await bad(word('Is the door your shadow, or only a door?'), concepts), 'concept_after_your');
  assert.equal(await bad(word('Is the door your Golden Threshold, or only a door?'), concepts), 'concept_after_your', 'any case, a name of two words');
  assert.equal(await accepted(word('Is the shadow by the door, or only a door?'), concepts), true, 'the name without "your"');
  assert.equal(await accepted(word('Is the door "your shadow", or only a door?'), concepts), true, 'inside quotation marks');
  assert.equal(await accepted(word('Is the door your shadow, or only a door?')), true, 'no concept listed, no floor');
});

test('a number logged per refusal, the questions left out, no words', async () => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  const { ask } = scripted({ V: [v(with3(0, { draws_on: ['guess'] })), v(THREE)], 'V-check': [failed('V2')] });
  const got = await questionsLive(ask, request(), ctx);
  restore();
  assert.equal(got.questions, null);
  assert.deepEqual(lines, [
    `answerRefused ${STEPS.indexOf('V')} 1 ${V_FAILURES.indexOf('draws_on_not_known')}`,
    `answerRefused ${STEPS.indexOf('V-check')} 3`,
    'questionsLeftOut 2',
  ]);
});

test('every refusal has its own place, append-only', () => {
  assert.equal(new Set(V_FAILURES).size, V_FAILURES.length);
  assert.equal(V_FAILURES[0], 'not_the_output');
  assert.deepEqual([...V_FAILURES], [
    'not_the_output',
    'not_numbered_questions',
    'draws_on_not_known',
    'reading_not_shown',
    'returning_not_the_phones',
    'word_outside_quotation_marks',
    'first_person_outside_quotation_marks',
    'concept_after_your',
    'kept_quotes_not_the_kept_sentences',
    'kept_quote_not_quoted',
    'kept_sentence_quoted_unlisted',
    'remembering_outside_a_quotation',
  ]);
});

// ---------------------------------------------------------------- kept words (message 72, 73)

const keptQuestion = 'On 3 December, "My aunt died in September." ' + 'sits beside the door. Is it a way in, or out?';
const withKept = (over: Partial<QuestionsContext> = {}): QuestionsContext => ({ ...ctx, kept: KEPT_V, ...over });

test('kept words: last in V and V-check, instruction appended', async () => {
  const { ask, asked } = scripted({ V: [v(with3(0, { question: keptQuestion }).slice(0, 1), KEPT)], 'V-check': [pass] });
  const got = await questionsLive(ask, request({ kept: KEPT }), withKept());
  assert.equal(got.questions?.length, 1);
  const sent = JSON.parse(asked[0]?.words ?? '{}');
  assert.equal(Object.keys(sent).at(-1), 'kept', 'the last block of the words');
  assert.deepEqual(sent.kept, KEPT);
  assert.deepEqual(asked[0]?.more?.system, ['[V kept words]']);
  assert.deepEqual(JSON.parse(asked[1]?.words ?? '{}').kept, KEPT, 'V-check is given them with their dates');
  assert.equal(Object.keys(JSON.parse(asked[1]?.words ?? '{}')).at(-1), 'kept', 'the last block of V-check too');
});

test('kept words: none sent, no instruction, where Life Context is off', async () => {
  // The request carried none: nothing in the words, nothing appended, and nothing quoted may be listed.
  const none = scripted({ V: [v(THREE)], 'V-check': [pass] });
  await questionsLive(none.ask, request(), withKept());
  for (const a of none.asked) {
    assert.equal(a.more?.system, undefined);
    assert.equal(a.words.includes('"kept"'), false);
  }
  // The request carried kept sentences but the build was given no instruction for them: they are never sent.
  const off = scripted({ V: [v(THREE)], 'V-check': [pass] });
  await questionsLive(off.ask, request({ kept: KEPT }), ctx);
  for (const a of off.asked) {
    assert.equal(a.more?.system, undefined);
    assert.equal(a.words.includes('My aunt'), false);
  }
  assert.equal(await bad(v(THREE, KEPT), {}, withKept()), 'kept_quotes_not_the_kept_sentences', 'listed with none sent');
  assert.equal(await bad(v([q(1, keptQuestion)], KEPT), { kept: KEPT }), 'kept_quotes_not_the_kept_sentences', 'sent, but the build had no instruction');
});

test('kept words refused: each with its own code', async () => {
  const quote = (question: string) => v([q(1, question)], KEPT);
  const open = request({ kept: KEPT });
  assert.equal(await accepted(quote(keptQuestion), open, withKept()), true);
  assert.equal(await bad(v([q(1, keptQuestion)], [{ text: 'My aunt died.', date: '3 December' }]), open, withKept()), 'kept_quotes_not_the_kept_sentences', 'not a kept sentence');
  assert.equal(await bad(v([q(1, keptQuestion)], [{ text: 'My aunt died in September.', date: '9 May' }]), open, withKept()), 'kept_quotes_not_the_kept_sentences', 'not its date');
  assert.equal(await bad(quote('Is the aunt "a way in", or a way out?'), open, withKept()), 'kept_quote_not_quoted', 'listed, not quoted');
  assert.equal(await accepted(quote('A quiet field, "My aunt died in September." ' + 'and then more words fill ' + 'the gap, 3 December.'), open, withKept()), true, 'its date need not be near');
  assert.equal(await bad(v([q(1, keptQuestion)], []), open, withKept()), 'kept_sentence_quoted_unlisted', 'quoted, not listed');
  assert.equal(await bad(quote(keptQuestion + ' As it was, or not?'), open, withKept()), 'remembering_outside_a_quotation', 'the kept floor');
  // The kept floor is for kept words: without kept sentences the same words stand.
  assert.equal(await accepted(v([q(1, 'Is it as it was, or a way in, or out?')])), true);
});

// ---------------------------------------------------------------- the request

const body = (over: Record<string, unknown> = {}): string =>
  JSON.stringify({
    lang: 'en',
    dreams: ['a'],
    readings: [{ lens: 0, text: 'A reading.', kind: 'reading' }],
    writes: ['w'],
    reflection: 'r',
    ...over,
  });

test('the questions request: missing keys, a blank reflection, too much inventory', () => {
  for (const key of ['lang', 'dreams', 'readings', 'writes', 'reflection']) {
    const whole = JSON.parse(body()) as Record<string, unknown>;
    delete whole[key];
    assert.deepEqual(parseQuestions(JSON.stringify(whole)), { refused: 400 }, key);
  }
  assert.deepEqual(parseQuestions(body({ reflection: ' ' })), { refused: 400 });
  assert.ok('request' in parseQuestions(body({ inventory: Array.from({ length: 200 }, () => 'a door') })));
  assert.deepEqual(parseQuestions(body({ inventory: Array.from({ length: 201 }, () => 'a door') })), { refused: 400 });
  assert.ok('request' in parseQuestions(body({ inventory: ['a'.repeat(200)] })));
  assert.deepEqual(parseQuestions(body({ inventory: ['a'.repeat(201)] })), { refused: 400 });
});

test('a questions request: the whitelist, the defaults, the match only', () => {
  const ok = parseQuestions(body());
  assert.ok('request' in ok);
  const r = 'request' in ok ? ok.request : null;
  assert.deepEqual(r, { lang: 'en', dreams: ['a'], readings: [{ lens: 0, text: 'A reading.', kind: 'reading' }], writes: ['w'], reflection: 'r', turns: [], inventory: [], returning: [], groundingOffered: false, kept: [] });
  const full = parseQuestions(body({
    reflection: null,
    writes: [],
    inventory: ['a door'],
    returning: [{ word: 'fox', dates: ['31 January'] }],
    grounding_offered: true,
    kept: [{ text: 'An invented kept line.', date: '3 December' }],
    readings: [{ lens: 0, text: 'A reading.', kind: 'reading', concepts: ['shadow'] }],
    turns: [{ kind: 'round', questions: [{ n: 1, kind: 'detail', question: '[q]' }], acknowledgement: null, answer: 'x' }],
  }));
  assert.ok('request' in full);
  if ('request' in full) {
    assert.equal(full.request.groundingOffered, true);
    assert.deepEqual(full.request.kept, [{ text: 'An invented kept line.', date: '3 December' }]);
    assert.deepEqual(full.request.readings[0]?.concepts, ['shadow']);
    assert.deepEqual(full.request.writes, [], 'the dreamer may write nothing');
  }
  for (const bad of [
    body({ extra: 1 }),
    body({ series: null }),
    body({ account: 'an earlier night' }),
    body({ earlier: ['x'] }),
    body({ answers: ['x'] }),
    body({ reflections: ['x'] }),
    body({ lang: 'de' }),
    body({ dreams: [] }),
    body({ readings: [] }),
    body({ readings: [{ lens: 0, text: 'D.', kind: 'decline' }] }),
    body({ readings: [{ lens: 0, text: 'A.', kind: 'arc' }] }),
    body({ readings: [{ lens: 0, text: 'R.', kind: 'reading', why: 'x' }] }),
    body({ readings: [{ lens: 0, text: 'R.', kind: 'reading', concepts: 'shadow' }] }),
    body({ writes: [' '] }),
    body({ writes: 'w' }),
    body({ reflection: '' }),
    body({ reflection: 3 }),
    body({ inventory: [3] }),
    body({ grounding_offered: 'yes' }),
    body({ grounding_offered: null }),
    body({ kept: [{ text: 'x', date: '2026-12-03' }] }),
    body({ kept: ['x'] }),
    body({ returning: [{ word: 'fox', dates: ['31 January'], account: 'x' }] }),
    body({ returning: [{ word: 'fox', dates: ['2026-01-31'] }] }),
    body({ turns: [{ kind: 'stoodOut', line: null, image: null, answer: 'x' }] }),
    body({ turns: [{ kind: 'bridge', line: null, image: null, answer: 'x' }] }),
    '',
    '[]',
    'x',
  ]) {
    assert.deepEqual(parseQuestions(bad), { refused: 400 }, bad);
  }
  assert.deepEqual(parseQuestions(body({ dreams: ['a'.repeat(262144)] })), { refused: 413 });
  const missing = JSON.parse(body());
  delete missing.reflection;
  assert.deepEqual(parseQuestions(JSON.stringify(missing)), { refused: 400 }, 'the reflection key is always sent, null where none shows');
});
