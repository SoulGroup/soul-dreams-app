// The reflective questions (head's message 66; steps.json V and V-check; V.md): three numbered questions on a read night,
// each read by the exact rules, then judged by V-check, composed again once, and nothing where they fail twice. No model:
// every answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { STEPS } from '../src/models.ts';
import { V_BANNED, V_FAILURES, type QuestionsContext, parseQuestions, questionsLive } from '../src/questions-live.ts';
import type { QuestionsRequest } from '../src/questions-live.ts';
import { setSink } from '../src/safe-log.ts';
import { scripted } from './orchestrate.test.ts';

const ctx: QuestionsContext = {
  list: 'means, symbol of',
  labels: ['Jungian', 'Freudian', 'Gestalt'],
  firstPerson: { exact: ['I'], anyCase: ['me', 'my', 'mine'] },
  rules: '[rules V]',
  recompose: { file: 'Again:\n{{broken_rules}}', rules: { V: { V2: 'opens fewer than two possibilities' } } },
};
const request = (over: Partial<QuestionsRequest> = {}): QuestionsRequest => ({
  lang: 'en',
  dreams: ['a door in the field. the bell rang'],
  readings: [{ lens: 0, text: 'A reading of the door.', kind: 'reading' }, { lens: 1, text: 'Another of the bell.', kind: 'reading' }],
  series: null,
  writes: ['it felt like the house I grew up in'],
  reflection: 'A reflection on the house.',
  turns: [],
  inventory: ['a door', 'the bell'],
  returning: [],
  ...over,
});
const pass = JSON.stringify({ pass: true, broken: [] });
const failed = (id: string) => JSON.stringify({ pass: false, broken: [{ id, question: 1, reason: 'r' }] });
const q = (n: number, question: string, over: Record<string, unknown> = {}) => ({ n, question, draws_on: ['dream'], reading: null, returning: null, grounding: n === 1, ...over });
const THREE = [
  q(1, 'Was the door a way in, or a way out?'),
  q(2, 'Does the Jungian reading of the bell sit beside the house?', { draws_on: ['reading', 'said'], reading: 'Jungian' }),
  q(3, 'Is the house a place you still visit, or one left?', { draws_on: ['waking_life'] }),
];
const v = (questions: unknown[]): string => JSON.stringify({ questions });

test('three questions, V-check passes: the three strings, in order', async () => {
  const { ask, asked } = scripted({ V: [v(THREE)], 'V-check': [pass] });
  const got = await questionsLive(ask, request(), ctx);
  assert.deepEqual(got.questions, THREE.map((x) => x.question));
  assert.equal(got.usage.length, 2);
  assert.deepEqual(asked.map((a) => a.id), ['V', 'V-check']);
  const words = JSON.parse(asked[0]?.words ?? '{}');
  assert.deepEqual(Object.keys(words).sort(), ['account', 'arc', 'opening_answers', 'reflection', 'returning', 'said', 'readings'].sort());
  assert.deepEqual(words.readings, [{ label: 'Jungian', text: 'A reading of the door.' }, { label: 'Freudian', text: 'Another of the bell.' }]);
  assert.equal(words.arc, null);
  assert.deepEqual(words.said, ['it felt like the house I grew up in']);
  assert.equal(words.reflection, 'A reflection on the house.');
  const check = JSON.parse(asked[1]?.words ?? '{}');
  assert.deepEqual(check.questions, THREE);
  assert.equal(check.rules, '[rules V]');
  assert.deepEqual(Object.keys(check).sort(), ['account', 'arc', 'opening_answers', 'questions', 'readings', 'reflection', 'returning', 'rules', 'said']);
});

test("the arc and opening answers go in; a decline never does", async () => {
  const rd = request({
    readings: [{ lens: 0, text: 'R.', kind: 'reading' }, { lens: 1, text: 'D.', kind: 'decline' }, { lens: 2, text: 'The arc.', kind: 'arc' }],
    turns: [{ kind: 'round', questions: [{ n: 1, kind: 'figure', question: '[q]' }], acknowledgement: null, answer: 'an invented answer' }],
  });
  const { ask, asked } = scripted({ V: [v(THREE)], 'V-check': [pass] });
  await questionsLive(ask, rd, ctx);
  const words = JSON.parse(asked[0]?.words ?? '{}');
  assert.deepEqual(words.readings, [{ label: 'Jungian', text: 'R.' }]);
  assert.deepEqual(words.arc, { label: 'Gestalt', text: 'The arc.' });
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

const bad = async (answer: string, over: Partial<QuestionsRequest> = {}): Promise<string> => {
  const { ask, asked } = scripted({ V: [answer, answer], 'V-check': [pass, pass] });
  const got = await questionsLive(ask, request(over), ctx);
  assert.equal(got.questions, null);
  assert.equal(asked.some((a) => a.id === 'V-check'), false, 'a set the exact rules refuse is never checked');
  return asked.find((a) => a.id === 'V' && a.words.includes('Again:'))?.words.split('Again:\n')[1] ?? '';
};
const with3 = (i: number, over: Record<string, unknown>) => THREE.map((x, k) => (k === i ? { ...x, ...over } : x));

test('refused: not exactly three, not numbered, keys not whole', async () => {
  assert.equal(await bad(JSON.stringify({ questions: THREE, more: 1 })), 'not_the_output');
  assert.equal(await bad(v(THREE.slice(0, 2))), 'not_three_numbered_questions');
  assert.equal(await bad(v([...THREE, q(4, 'Another one?')])), 'not_three_numbered_questions');
  assert.equal(await bad(v([THREE[1], THREE[0], THREE[2]])), 'not_three_numbered_questions');
  assert.equal(await bad(v(with3(0, { extra: 1 }))), 'not_three_numbered_questions');
  assert.equal(await bad(v(with3(0, { question: ' ' }))), 'not_three_numbered_questions');
  assert.equal(await bad(v(with3(0, { draws_on: [] }))), 'draws_on_missing_or_not_known');
  assert.equal(await bad(v(with3(0, { draws_on: ['dream', 'guess'] }))), 'draws_on_missing_or_not_known');
  assert.equal(await bad(v(with3(0, { draws_on: 'dream' }))), 'draws_on_missing_or_not_known');
});

test('refused: not short, not one question, not ending with its mark', async () => {
  assert.equal(await bad(v(with3(0, { question: 'Was it a way in? Or out?' }))), 'question_too_long_or_not_one_question');
  assert.equal(await bad(v(with3(0, { question: 'A door. A bell. Was it a way in, or out?' }))), 'question_too_long_or_not_one_question');
  assert.equal(await bad(v(with3(0, { question: 'Was the door a way in, or out.' }))), 'question_too_long_or_not_one_question');
  assert.equal(await bad(v(with3(0, { question: 'Was the door a way in? Or out' }))), 'question_too_long_or_not_one_question', 'one mark, not last');
  const thirty = ['A door stood in the field near the old gate.', 'Was a door a way in or a way out', 'when the bell rang there once more at night today?'].join(' ');
  assert.equal(thirty.split(' ').length, 30);
  const ok = scripted({ V: [v(with3(0, { question: thirty }))], 'V-check': [pass] });
  assert.equal((await questionsLive(ok.ask, request(), ctx)).questions?.length, 3);
  assert.equal(await bad(v(with3(0, { question: thirty.replace('today?', 'today then?') }))), 'question_too_long_or_not_one_question');
});

test("refused: a reading not shown, or a returning not the phone's", async () => {
  assert.equal(await bad(v(with3(1, { reading: 'Gestalt', question: 'Does the Gestalt reading of the bell sit beside the house?' }))), 'reading_not_shown_or_not_in_the_question', 'no such reading tonight');
  assert.equal(await bad(v(with3(1, { reading: 'Jungian', question: 'Does the reading of the bell sit beside the house?' }))), 'reading_not_shown_or_not_in_the_question');
  assert.equal(await bad(v(with3(1, { reading: 'Lacanian' }))), 'reading_not_shown_or_not_in_the_question');
  const returning = [{ word: 'red door', dates: ['4 March', '9 May'] }];
  const ret = (question: string, r: unknown = { word: 'red door', dates: ['4 March', '9 May'] }) =>
    v(with3(2, { draws_on: ['returning'], returning: r, question }));
  const good = scripted({ V: [ret('Did a red door come back on 9 May, or another?')], 'V-check': [pass] });
  assert.equal((await questionsLive(good.ask, request({ returning }), ctx)).questions?.length, 3);
  assert.deepEqual(JSON.parse(good.asked[0]?.words ?? '{}').returning, returning);
  assert.equal(await bad(ret('Did a red door come back, or was it another?'), { returning }), 'returning_not_the_phones_or_not_in_the_question', 'no date');
  assert.equal(await bad(ret('Did a door come back on ' + '9 May, or was it another?'), { returning }), 'returning_not_the_phones_or_not_in_the_question', 'no word');
  assert.equal(await bad(ret('Did a red door come back on 9 May, or another?', { word: 'red door', dates: ['9 May'] }), { returning }), 'returning_not_the_phones_or_not_in_the_question', 'not exactly the match');
  assert.equal(await bad(ret('Did a red door come back on 9 May, or another?', { word: 'blue door', dates: ['9 May'] }), { returning }), 'returning_not_the_phones_or_not_in_the_question');
  assert.equal(await bad(ret('Did a red door come back on 9 May, or another?'), { returning: [] }), 'returning_not_the_phones_or_not_in_the_question', 'the phone sent no match');
  assert.equal(await bad(ret('Did a red door come back on 4 March, or another?', { word: 'red door', dates: ['4 March'] }), { returning }), 'returning_not_the_phones_or_not_in_the_question', 'some of its dates only');
  assert.equal(await bad(ret('Did a red door come back on 9 May, or another?', { word: 'red door', dates: ['4 March', '9 May'], more: 1 }), { returning }), 'returning_not_the_phones_or_not_in_the_question', 'a key beside word and dates');
  // A series question's tradition counts as shown tonight, though no reading of it does.
  const series = scripted({ V: [v(with3(1, { reading: 'Gestalt', question: 'Does the Gestalt reading of the bell sit beside the house?' }))], 'V-check': [pass] });
  assert.equal((await questionsLive(series.ask, request({ series: { lens: 2, text: 'A series question.' } }), ctx)).questions?.length, 3, 'shown by the series question');
});

test('refused: a word outside quotation marks, the first person; inventory exempt', async () => {
  const word = (question: string) => v(with3(2, { question }));
  for (const question of ['Is the house a best place, or one you left?', 'Is the house right for you, or one you left?', 'Is it a pattern, or a house you left?',
    'Does the house fit, or is it a symbol of home?', 'Does it fits, or not?', 'Was the series a house, or a place you left?', 'Will it be predicted, or left?',
    'Is it what the house means, or what you left?']) {
    assert.equal(await bad(word(question)), 'word_outside_quotation_marks', question);
  }
  assert.equal(await bad(word('Is the house my place, or one you left?')), 'first_person_outside_quotation_marks');
  const mine = scripted({ V: [word('What was in the field of mine, or the door?')], 'V-check': [pass] });
  assert.equal((await questionsLive(mine.ask, request({ inventory: ['field of mine'] }), ctx)).questions?.length, 3, 'an inventory word holding a floor word');
  assert.equal(await bad(word('What was in the field of mine, or the door?')), 'first_person_outside_quotation_marks');
  const ok = scripted({ V: [word('Is the house "the right place", or one you left?')], 'V-check': [pass] });
  assert.equal((await questionsLive(ok.ask, request(), ctx)).questions?.length, 3, 'inside quotation marks');
  const inv = scripted({ V: [word('Was the right hand the one that held the bell?')], 'V-check': [pass] });
  assert.equal((await questionsLive(inv.ask, request({ inventory: ['a right hand'] }), ctx)).questions?.length, 3, 'a dream can hold a right hand');
  assert.equal(await bad(word('Was the right hand the one that held the bell?')), 'word_outside_quotation_marks');
  assert.deepEqual([...V_BANNED].sort(), ['best', 'fits', 'pattern', 'patterns', 'predict', 'predicted', 'right', 'series']);
});

test('a number logged per refusal, the questions left out, no words', async () => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  const { ask } = scripted({ V: [v(with3(0, { draws_on: [] })), v(THREE)], 'V-check': [failed('V2')] });
  const got = await questionsLive(ask, request(), ctx);
  restore();
  assert.equal(got.questions, null);
  assert.deepEqual(lines, [
    `answerRefused ${STEPS.indexOf('V')} 1 ${V_FAILURES.indexOf('draws_on_missing_or_not_known')}`,
    `answerRefused ${STEPS.indexOf('V-check')} 3`,
    'questionsLeftOut 2',
  ]);
});

test('every refusal has its own place, append-only', () => {
  assert.equal(new Set(V_FAILURES).size, V_FAILURES.length);
  assert.equal(V_FAILURES[0], 'not_the_output');
  assert.deepEqual([...V_FAILURES], [
    'not_the_output',
    'not_three_numbered_questions',
    'draws_on_missing_or_not_known',
    'question_too_long_or_not_one_question',
    'reading_not_shown_or_not_in_the_question',
    'returning_not_the_phones_or_not_in_the_question',
    'word_outside_quotation_marks',
    'first_person_outside_quotation_marks',
    'grounding_not_exactly_one',
    'iso_date_in_text',
  ]);
});

// Head's message 72: V carries one grounding question every read night; no ISO date anywhere.
test('refused: grounding not exactly one question, or not a boolean', async () => {
  for (const flags of [[false, false, false], [true, true, false], [true, true, true], [false, true, true]]) {
    const made = THREE.map((x, i) => ({ ...x, grounding: flags[i] }));
    assert.equal(await bad(v(made)), 'grounding_not_exactly_one', JSON.stringify(flags));
  }
  assert.equal(await bad(v(with3(0, { grounding: 'true' }))), 'not_three_numbered_questions');
  assert.equal(await bad(v(THREE.map(({ grounding, ...rest }) => rest))), 'not_three_numbered_questions', 'the key is required');
  const middle = THREE.map((x, i) => ({ ...x, grounding: i === 2 }));
  const ok = scripted({ V: [v(middle)], 'V-check': [pass] });
  assert.equal((await questionsLive(ok.ask, request(), ctx)).questions?.length, 3, 'any one of the three may ground');
});

test('refused: an ISO date anywhere in a question', async () => {
  assert.equal(await bad(v(with3(2, { question: 'Is the house a place you ' + 'left on 2026-03-04, or one still held?' }))), 'iso_date_in_text');
});

// ---------------------------------------------------------------- the request

const body = (over: Record<string, unknown> = {}): string =>
  JSON.stringify({
    lang: 'en',
    dreams: ['a'],
    readings: [{ lens: 0, text: 'A reading.', kind: 'reading' }],
    series: null,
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
});

test("a questions request: the whitelist and the returning match only", () => {
  const ok = parseQuestions(body());
  assert.ok('request' in ok);
  const r = 'request' in ok ? ok.request : null;
  assert.deepEqual(r, { lang: 'en', dreams: ['a'], readings: [{ lens: 0, text: 'A reading.', kind: 'reading' }], series: null, writes: ['w'], reflection: 'r', turns: [], inventory: [], returning: [] });
  const full = parseQuestions(body({
    reflection: null,
    series: { lens: 2, text: 'A series question.' },
    inventory: ['a door'],
    returning: [{ word: 'fox', dates: ['31 January'] }],
    turns: [{ kind: 'round', questions: [{ n: 1, kind: 'detail', question: '[q]' }], acknowledgement: null, answer: 'x' }],
  }));
  assert.ok('request' in full);
  for (const bad of [
    body({ extra: 1 }),
    body({ kept: [] }),
    body({ account: 'an earlier night' }),
    body({ earlier: ['x'] }),
    body({ answers: ['x'] }),
    body({ reflections: ['x'] }),
    body({ lang: 'de' }),
    body({ dreams: [] }),
    body({ readings: [] }),
    body({ readings: [{ lens: 0, text: 'D.', kind: 'decline' }] }),
    body({ readings: [{ lens: 0, text: 'R.', kind: 'reading', why: 'x' }] }),
    body({ writes: [] }),
    body({ writes: [' '] }),
    body({ reflection: '' }),
    body({ reflection: 3 }),
    body({ series: { lens: 'x', text: 'y' } }),
    body({ inventory: [3] }),
    body({ returning: [{ word: 'fox', dates: ['31 January'], account: 'x' }] }),
    body({ returning: [{ word: 'fox', dates: ['2026-01-31'] }] }),
    body({ turns: [{ kind: 'stoodOut', line: null, image: null, answer: 'x' }] }),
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
