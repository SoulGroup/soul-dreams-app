// The model's texts (D213): the practice followed by the frame, its marks
// filled from the lists and the twelve labels; the mirror's; the correction's.
// The texts are the owner's (R7): nothing here quotes them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fillFrame, LIST_NAMES, parseLists, readTexts, TRADITIONS } from '../src/texts.ts';

const dir = new URL('../instructions/', import.meta.url);
const file = (name: string): string => readFileSync(new URL(name, dir), 'utf8');
const texts = readTexts(dir);

test("the night's instruction: the practice, then the frame filled", () => {
  assert.equal(texts.night.length, 2);
  assert.equal(texts.night[0], file('practice.md'));
  assert.equal(texts.night[1], fillFrame(file('frame.md'), texts.lists));
  assert.equal(/⟨[^⟩]*⟩/.test(texts.night.join('')), false);
  assert.ok(texts.night[1]?.includes(TRADITIONS.join(', ')));
  for (const name of LIST_NAMES) assert.ok(texts.night[1]?.includes(texts.lists[name].join(', ')), name);
  assert.match(texts.print, /^[0-9a-f]{8}$/);
});

test('the twelve traditions, as the app counts them', () => {
  assert.equal(new Set(TRADITIONS).size, 12);
  const app = readFileSync(new URL('../../app/lib/words/lines.g.dart', import.meta.url), 'utf8');
  assert.ok(app.includes(`Line('W13', [${TRADITIONS.map((l) => `'${l}'`).join(', ')}]`));
});

test('the lists are the five, as filed', () => {
  assert.deepEqual(texts.lists, parseLists(file('scenery-lists.json')));
  assert.throws(() => parseLists('{"landscape":[]}'), { message: 'lists' });
  assert.throws(() => parseLists('x'), { message: 'lists' });
});

test('a mark left unfilled is refused', () => {
  assert.throws(() => fillFrame('a ⟨OTHER⟩', texts.lists), { message: 'marks' });
});

test('mirror and correction: their own files, preface put in', () => {
  assert.equal(texts.mirror, file('mirror.md'));
  assert.equal(/⟨[^⟩]*⟩/.test(texts.correction), false);
  assert.ok(texts.correction.includes(file('_preface-data.md')));
});
