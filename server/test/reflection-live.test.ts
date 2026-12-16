// The close's reflection composed at run time (the plan's Task 10): U, its
// quotations found letter for letter in what the phone sent, then U-check.
// No model: every answer is recorded here, placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Lens } from '../src/instructions.ts';
import { ModelFailure } from '../src/models.ts';
import { reflectLive } from '../src/reflection-live.ts';
import type { ReflectionRequest } from '../src/reflection.ts';
import { setSink } from '../src/safe-log.ts';
import { scripted } from './orchestrate.test.ts';
import { noWith, RECOMPOSE, RULES, toldOf } from './readings-fake.ts';

const lenses: Lens[] = Array.from({ length: 12 }, (_, i) => ({ label: `L${i}`, file: 'x.md', night: false, waking: null }));
const ctx = {
  lenses,
  rulesOf: (id: string) => `[rules ${id}]`,
  firstPerson: { read: { exact: ['I', "I'm"], anyCase: ['me', 'my'] }, unread: { exact: ['I', "I'm"], anyCase: ['me', 'my', 'we'] } },
  recompose: { file: RECOMPOSE, rules: RULES },
};
const read: ReflectionRequest = {
  lang: 'en',
  read: true,
  dreams: ['a door in the field'],
  readings: [
    { lens: 2, text: 'the door stands open', kind: 'reading' },
    { lens: 4, text: 'a decline here', kind: 'decline' },
  ],
  marks: [],
  series: null,
  writes: ['I keep walking'],
  from: 0,
  quoted: [],
  given: 0,
};
const unread: ReflectionRequest = { lang: 'en', read: false, dreams: ['a door in the field'], writes: ['I keep walking'], from: 0, quoted: [], given: 0 };
const pass = JSON.stringify({ pass: true, broken: [] });
const answer = (quotes: unknown[], reflection = ['You wrote "I keep walking."', 'In the dream: "a door in the field".'].join(' ')) =>
  // The contract's own shape (schemas.json): all five keys always, a reading's quotes carrying label and sentence_id.
  JSON.stringify({ nothing_connected: false, reflection, quotes, thanked: false, asked_what_app_is: false });
const response = { text: 'I keep walking', from: 'response' };

test('a reflection: each quotation sited where it stands, checked', async () => {
  const { ask, asked } = scripted({ 'U-read': [answer([response, { text: 'a door in the field', from: 'dream' }])], 'U-check': [pass] });
  const r = await reflectLive(ask, read, ctx, 1);
  assert.deepEqual(r.reflection?.quotes, [
    { source: { list: 'writes', index: 0 }, start: 0, end: 14 },
    { source: { list: 'dreams', index: 0 }, start: 0, end: 19 },
  ]);
  assert.equal(r.usage.length, 2);
  const sent = JSON.parse(asked[0]?.words ?? '{}');
  assert.deepEqual(sent.readings, [{ label: 'L2', text: 'the door stands open' }]);
  assert.equal(JSON.stringify(sent).includes('a decline here'), false);
  assert.equal(JSON.parse(asked[1]?.words ?? '{}').rules, '[rules U-read]');
});

test("a reading quoted by its tradition's label", async () => {
  const q = { text: 'stands open', from: 'reading', label: 'L2' };
  const { ask } = scripted({ 'U-read': [answer([response, q], 'You wrote "I keep walking." Under L2: "stands open".')], 'U-check': [pass] });
  assert.deepEqual((await reflectLive(ask, read, ctx, 1)).reflection?.quotes[1], { source: { list: 'readings', index: 0 }, start: 9, end: 20 });
});

test('every answer carries all five keys, as the schema makes it', async () => {
  const quote = (text: string, from: string) => ({ text, from, label: null, sentence_id: null });
  const { ask } = scripted({ 'U-read': [answer([quote('I keep walking', 'response'), quote('a door in the field', 'dream')])], 'U-check': [pass] });
  const r = await reflectLive(ask, read, ctx, 1);
  assert.equal(r.reflection?.quotes.length, 2);
  // Nothing connected holds a reflection or a quotation: refused, never half taken.
  const half = JSON.stringify({ nothing_connected: true, reflection: 'x.', quotes: [], thanked: false, asked_what_app_is: false });
  const stray = JSON.stringify({ nothing_connected: true, reflection: null, quotes: [response], thanked: false, asked_what_app_is: false });
  const notFlag = JSON.stringify({ nothing_connected: 'yes', reflection: null, quotes: [], thanked: false, asked_what_app_is: false });
  for (const u of [half, stray, notFlag, JSON.stringify({ reflection: 'x.', quotes: [response], thanked: false, asked_what_app_is: false })]) {
    const { ask: again } = scripted({ 'U-read': [u, u] });
    assert.equal((await reflectLive(again, read, ctx, 1)).reflection, null, u);
  }
});

test('a read night with no reading: the close still reflects', async () => {
  const bare: ReflectionRequest = { ...read, readings: [] };
  const { ask, asked } = scripted({ 'U-read': [answer([response, { text: 'a door in the field', from: 'dream' }])], 'U-check': [pass] });
  const r = await reflectLive(ask, bare, ctx, 1);
  assert.equal(r.reflection?.quotes.length, 2);
  assert.deepEqual(JSON.parse(asked[0]?.words ?? '{}').readings, []);
});

test('nothing connected: the empty case, nothing checked', async () => {
  const { ask, asked } = scripted({ 'U-unread': [JSON.stringify({ nothing_connected: true, reflection: null, quotes: [], thanked: false, asked_what_app_is: false })] });
  const empty = await reflectLive(ask, unread, ctx, 1);
  assert.deepEqual([empty.reflection, empty.leftOut], [null, false]);
  assert.equal(asked.length, 1);
});

test('what U may not give is left out, whole', async () => {
  const cases: [ReflectionRequest, string, string[]][] = [
    [read, answer([response, { text: 'a cat', from: 'dream' }]), []],
    [read, answer([response, { text: 'a decline here', from: 'reading', label: 'L4' }], 'You wrote "I keep walking." "a decline here".'), []],
    [read, answer([{ text: 'a door in the field', from: 'dream' }, response]), []],
    [read, answer([response], `"I keep walking" ${'word '.repeat(120)}.`), []],
    [read, answer([response], 'You wrote "I keep walking"?'), []],
    [unread, answer([{ text: 'I keep walking', from: 'written_before_read' }], 'You wrote "I keep walking".'), [noWith('U23')]],
  ];
  for (const [request, u, check] of cases) {
    const { ask } = scripted({ [request.read ? 'U-read' : 'U-unread']: [u, u], [request.read ? 'U-check' : 'U-unread-check']: [...check, ...check] });
    assert.equal((await reflectLive(ask, request, ctx, 1)).reflection, null, u);
  }
});

test('a site already quoted in this budget is never quoted again', async () => {
  const again = { ...read, quoted: [{ source: { list: 'writes' as const, index: 0 }, start: 0, end: 6 }] };
  const { ask } = scripted({ 'U-read': [answer([response]), answer([response])] });
  assert.equal((await reflectLive(ask, again, ctx, 1)).reflection, null);
});

// D196 (owner): a paragraph that fails a rule is composed again once; failing again, the reflection alone is left out
// and the rest of the close stands. The close never fails the night.
const noStop = answer([response], 'You wrote "I keep walking"');
const good = answer([response, { text: 'a door in the field', from: 'dream' }]);
const refused = noWith('U2', 'U9');
const heard = async <T>(work: () => Promise<T>): Promise<{ done: T; lines: string[] }> => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  try {
    return { done: await work(), lines };
  } finally {
    restore();
  }
};

test('a refused paragraph is composed again once', async () => {
  const { ask, asked } = scripted({ 'U-read': [noStop, good], 'U-check': [pass] });
  const { done, lines } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 2);
  assert.equal(done.leftOut, false);
  assert.deepEqual(asked.map((a) => a.id), ['U-read', 'U-read', 'U-check']);
  // The second try is the first's words and then, last, the code of the rule the build's own check refused.
  assert.equal(toldOf(asked[0]?.words ?? ''), null);
  assert.equal(asked[1]?.words.startsWith(asked[0]?.words ?? 'x'), true);
  assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['paragraph_not_ending_on_a_full_stop']);
  assert.equal(done.usage.length, 3);
  assert.equal(lines.filter((l) => l.startsWith('reflectionLeftOut')).length, 0);
});

test('a check that says no composes again once too', async () => {
  const { ask, asked } = scripted({ 'U-read': [good, good], 'U-check': [refused, pass] });
  const { done } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 2);
  assert.deepEqual(asked.map((a) => a.id), ['U-read', 'U-check', 'U-read', 'U-check']);
  // The second try is told each rule the check named, by id and clause, never the check's reason.
  assert.deepEqual(toldOf(asked[2]?.words ?? ''), ['U2: u clause two', 'U9: u clause nine']);
  assert.equal(asked[2]?.words.includes('invented reason'), false);
});

// Head's message 63: an unread night is checked by U-unread-check, its rules those of U-unread, its ids that group's.
test('an unread night: U-unread, U-unread-check, its own rules and ids', async () => {
  const text = answer([{ text: 'I keep walking', from: 'written_before_read' }], 'You wrote "I keep walking".');
  const { ask, asked } = scripted({ 'U-unread': [text, text], 'U-unread-check': [noWith('U23'), pass] });
  const { done } = await heard(() => reflectLive(ask, unread, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 1);
  assert.deepEqual(asked.map((a) => a.id), ['U-unread', 'U-unread-check', 'U-unread', 'U-unread-check']);
  assert.equal(JSON.parse(asked[1]?.words ?? '{}').rules, '[rules U-unread]');
  assert.deepEqual(toldOf(asked[2]?.words ?? ''), ['U23: unread clause']);
});

test('no rule named: the same words again', async () => {
  const { ask, asked } = scripted({ 'U-read': [good, good], 'U-check': [JSON.stringify({ pass: false, broken: [] }), pass] });
  const { done } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection?.quotes.length, 2);
  assert.equal(asked[2]?.words, asked[0]?.words);
});

// Head's message 63: no first-person word outside quotation marks (the table's floor for U); the dreamer's own words,
// quoted, may hold them. The request carries no inventory words, so no word is exempt here.
// The opus review of message 63: every quoted segment is one of the listed quotes; a question mark inside a quotation
// is the dreamer's; a Swedish closing mark may follow the full stop.
test('quoted words must be listed; a quoted question stands', async () => {
  const hidden = answer([response], 'You wrote "I keep walking". ' + 'The lamp stays \u201cwhere I left it\u201d.');
  const a = scripted({ 'U-read': [hidden, hidden] });
  const r = await reflectLive(a.ask, read, ctx, 1);
  assert.equal(r.leftOut, true);
  assert.deepEqual(toldOf(a.asked[1]?.words ?? ''), ['quoted_words_not_listed']);
  const asked = { ...read, writes: ['where did it go?'] };
  const asking = answer([{ text: 'where did it go?', from: 'response' }], 'You asked "where did it go?" and the door stays.');
  const fine = scripted({ 'U-read': [asking], 'U-check': [pass] });
  assert.equal((await reflectLive(fine.ask, asked, ctx, 1)).leftOut, false);
  const bare = answer([response], 'Is the door where it was? "I keep walking".');
  assert.equal((await reflectLive(scripted({ 'U-read': [bare, bare] }).ask, read, ctx, 1)).leftOut, true);
  const swedish = answer([response], 'You wrote \u00bbI keep walking\u00ab vid d\u00f6rren.\u00ab');
  const ends = scripted({ 'U-read': [swedish], 'U-check': [pass] });
  assert.equal((await reflectLive(ends.ask, read, ctx, 1)).leftOut, false);
});

test('the first-person floor: refused outside quotation marks, never inside', async () => {
  const said = answer([response], 'I read "I keep walking." as it stands.');
  const mine = answer([response], 'The door is MY door. "I keep walking."');
  const { ask, asked } = scripted({ 'U-read': [said, mine] });
  const r = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(r.done.leftOut, true);
  assert.deepEqual(toldOf(asked[1]?.words ?? ''), ['first_person_outside_a_quotation']);
  const fine = scripted({ 'U-read': [answer([response], 'The door stays, and "I keep walking." with it.')], 'U-check': [pass] });
  assert.equal((await reflectLive(fine.ask, read, ctx, 1)).leftOut, false);
  const wee = scripted({ 'U-unread': [answer([{ text: 'I keep walking', from: 'written_before_read' }], 'We stay with "I keep walking".'), answer([{ text: 'I keep walking', from: 'written_before_read' }], 'We stay with "I keep walking".')] });
  assert.equal((await reflectLive(wee.ask, unread, ctx, 1)).leftOut, true);
});

test('refused twice: left out, counted, logged', async () => {
  const { ask, asked } = scripted({ 'U-read': [noStop, noStop] });
  const { done, lines } = await heard(() => reflectLive(ask, read, ctx, 1));
  assert.equal(done.reflection, null);
  assert.equal(done.leftOut, true);
  assert.equal(asked.length, 2);
  assert.equal(done.usage.length, 2);
  assert.equal(lines.filter((l) => l.startsWith('answerRefused')).length, 2);
  assert.equal(lines.at(-1), 'reflectionLeftOut 2');
  const checked = scripted({ 'U-read': [good, good], 'U-check': [refused, refused] });
  const again = await heard(() => reflectLive(checked.ask, read, ctx, 1));
  assert.equal(again.done.reflection, null);
  assert.equal(again.done.leftOut, true);
  assert.equal(again.done.usage.length, 4);
  assert.equal(again.lines.at(-1), 'reflectionLeftOut 2');
});

test('a model failing twice leaves it out', async () => {
  const down = scripted({ 'U-read': [new ModelFailure(529), new ModelFailure(529)] });
  const gone = await reflectLive(down.ask, read, ctx, 1);
  assert.deepEqual([gone.reflection, gone.leftOut], [null, true]);
  const broken = scripted({ 'U-read': [new Error('build')] });
  await assert.rejects(reflectLive(broken.ask, read, ctx, 1), /build/);
});

// D197 (owner, Q26): a paragraph ends in a full stop when the stop is followed only by closing quotation marks or
// brackets; the live runs' closes ended on a quotation mark, code 34.
test('a full stop inside closing marks ends a paragraph', async () => {
  const endings = ['You wrote "I keep walking."', 'You wrote \u201cI keep walking.\u201d', 'You wrote (\u201cI keep walking.\u201d)', "You wrote 'I keep walking.'", 'You wrote \u00abI keep walking.\u00bb', 'You wrote "I keep walking."]'];
  // The first-person floor has its own test: here none, so a single-quoted "I" is not what is tried.
  const noFloor = { ...ctx, firstPerson: { read: { exact: [], anyCase: [] }, unread: { exact: [], anyCase: [] } } };
  for (const text of endings) {
    const { ask } = scripted({ 'U-read': [answer([response], text)], 'U-check': [pass] });
    const r = await reflectLive(ask, read, noFloor, 1);
    assert.equal(r.leftOut, false, text);
  }
  const bad = ['You wrote "I keep walking"', 'You wrote "I keep walking.", then more', 'You wrote "I keep walking."!', 'You wrote "I keep walking".,'];
  for (const text of bad) {
    const { ask } = scripted({ 'U-read': [answer([response], text), answer([response], text)] });
    assert.equal((await reflectLive(ask, read, ctx, 1)).leftOut, true, text);
  }
});
