// Z, the kept-longer choice (head's messages 71 and 72): the sentences not yet judged go to Z, whose ids go to Z-check; an id
// that fails is dropped; twice failing, nothing is picked. Invented sentences only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { keptLonger, parseKeptLonger } from '../src/kept-longer.ts';
import { scripted } from './orchestrate.test.ts';

const sentences = [
  { id: 's1', date: '3 December', text: 'My aunt died in September.' },
  { id: 's2', date: '9 May', text: 'I was so tired of everything.' },
];
const body = (x: unknown) => JSON.stringify(x);
const refused = (x: unknown, status = 400) => assert.deepEqual(parseKeptLonger(body(x)), { refused: status }, body(x).slice(0, 60));

test('the request: sentences with an id, a date as ' + 'the phone writes it and the words; nothing else', () => {
  assert.deepEqual(parseKeptLonger(body({ sentences })), { request: { sentences } });
  assert.deepEqual(parseKeptLonger(body({ sentences: [] })), { request: { sentences: [] } });
  for (const bad of [
    {},
    { sentences: 'x' },
    { sentences, lang: 'en' },
    { sentences, dreams: ['a'] },
    { sentences: [{ id: 's1', date: '3 December' }] },
    { sentences: [{ ...sentences[0], night: 1 }] },
    { sentences: [{ ...sentences[0], date: '2026-12-03' }] },
    { sentences: [{ ...sentences[0], id: '' }] },
    { sentences: [{ ...sentences[0], id: 'has a space' }] },
    { sentences: [{ ...sentences[0], id: 'x'.repeat(25) }] },
    { sentences: [{ ...sentences[0], text: ' ' }] },
    { sentences: [{ ...sentences[0], text: 'two\nlines' }] },
    { sentences: [{ ...sentences[0], text: 'x'.repeat(601) }] },
    { sentences: [sentences[0], { ...sentences[1], id: 's1' }] },
    { sentences: Array.from({ length: 201 }, (_, i) => ({ id: `s${i}`, date: '3 May', text: 'A line.' })) },
  ]) refused(bad);
  for (const text of ['', 'x', '[]', 'null']) assert.deepEqual(parseKeptLonger(text), { refused: 400 }, text);
  assert.deepEqual(parseKeptLonger(' '.repeat(262145)), { refused: 413 });
});

test('Z then Z-check: the ids that pass, in the order asked', async () => {
  const { ask, asked } = scripted({ Z: [body({ ids: ['s1'] })], 'Z-check': [body({ fail: [] })] });
  const got = await keptLonger(ask, { sentences });
  assert.deepEqual(got.ids, ['s1']);
  assert.equal(got.usage.length, 2);
  assert.deepEqual(JSON.parse(asked[0]?.words ?? '{}'), { sentences });
  assert.deepEqual(JSON.parse(asked[1]?.words ?? '{}'), { sentences: [sentences[0]] }, 'the picked sentences with ids');
});

test('an id the check fails is dropped from the pick', async () => {
  const { ask } = scripted({ Z: [body({ ids: ['s1', 's2'] })], 'Z-check': [body({ fail: ['s2'] })] });
  assert.deepEqual((await keptLonger(ask, { sentences })).ids, ['s1']);
});

test('an id not in the request, a repeated id or ' + 'text in the output: refused, composed again, then nothing picked', async () => {
  for (const bad of [body({ ids: ['s9'] }), body({ ids: ['s1', 's1'] }), body({ ids: ['s1'], text: 'x' }), body({ ids: 'x' }), body({}), 'x']) {
    const { ask, asked } = scripted({ Z: [bad, bad] });
    assert.deepEqual((await keptLonger(ask, { sentences })).ids, [], bad);
    assert.equal(asked.length, 2, bad);
  }
  const { ask } = scripted({ Z: ['x', body({ ids: ['s1'] })], 'Z-check': [body({ fail: [] })] });
  assert.deepEqual((await keptLonger(ask, { sentences })).ids, ['s1'], 'the second try stands');
});

test('Z-check unreadable, or failing an id ' + 'it was not given: nothing picked', async () => {
  for (const verdict of ['x', body({}), body({ fail: ['s7'] }), body({ fail: 'x' })]) {
    const { ask } = scripted({ Z: [body({ ids: ['s1'] }), body({ ids: ['s1'] })], 'Z-check': [verdict, verdict] });
    assert.deepEqual((await keptLonger(ask, { sentences })).ids, [], verdict);
  }
});

test('none to judge: no call at all', async () => {
  const { ask, asked } = scripted({});
  assert.deepEqual(await keptLonger(ask, { sentences: [] }), { ids: [], usage: [] });
  assert.equal(asked.length, 0);
});

test('a nothing-picked answer is no call to the check', async () => {
  const { ask, asked } = scripted({ Z: [body({ ids: [] })] });
  const got = await keptLonger(ask, { sentences });
  assert.deepEqual(got.ids, []);
  assert.deepEqual(asked.map((a) => a.id), ['Z']);
});
