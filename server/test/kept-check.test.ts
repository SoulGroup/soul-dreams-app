// The kept-words exact checks N and U-read share (steps.json: N's exact_check_with_life_context, U-read's WITH LIFE CONTEXT
// ON): what the model lists in kept_quotes is the dreamer's own kept sentence, word for word, quoted in the text with
// in the text (its date need not stand near it: the table's message 36); nothing is spoken as if the app remembered. Invented sentences only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { KeptSentence } from '../src/kept.ts';
import { KEPT_FAILURES, keptFailure } from '../src/kept-check.ts';

const kept: KeptSentence[] = [
  { text: 'My aunt died in September.', date: '3 December' },
  { text: 'We moved to the coast.', date: '9 May' },
];
const never = ['i remember', 'as you know', 'last time', 'you once']; // U's list; N's holds the other three too
const floors = { never };
const one = { text: 'My aunt died in September.', date: '3 December' };

test('no kept words given: the list ' + 'is empty and nothing is checked', () => {
  assert.equal(keptFailure(['A reading of the door.'], [], [], floors), null);
  assert.equal(keptFailure(['A reading.'], [one], [], floors), 'kept_quotes_not_the_kept_sentences');
});

test('a kept sentence quoted passes, its date beside it or nowhere', () => {
  assert.equal(keptFailure(['On 3 December, "My aunt died ' + 'in September." sits beside the door.'], [one], kept, floors), null);
  assert.equal(keptFailure(['The door stays. "My aunt died in September." (3 December)'], [one], kept, floors), null, 'the date after');
  assert.equal(keptFailure(['The door stays. "My aunt died in September." Nothing more.'], [one], kept, floors), null, 'no date in the text');
  const far = `"My aunt died in September." ${'word '.repeat(30)}3 December.`;
  assert.equal(keptFailure([far], [one], kept, floors), null, 'its date far away');
  assert.equal(keptFailure(['A reading of the door alone.'], [], kept, floors), null, 'quoting is never required');
});

test('refused: a quote that is not a kept sentence, ' + 'a date that is not its own, a bad shape', () => {
  const text = ['On 3 December, "My aunt died ' + 'in September." sits beside the door.'];
  assert.equal(keptFailure(text, [{ text: 'My aunt died.', date: '3 December' }], kept, floors), 'kept_quotes_not_the_kept_sentences', 'a paraphrase');
  assert.equal(keptFailure(text, [{ text: 'My aunt died in September.', date: '9 May' }], kept, floors), 'kept_quotes_not_the_kept_sentences', 'the date of another');
  assert.equal(keptFailure(text, [{ ...one, extra: 1 }] as never, kept, floors), 'kept_quotes_not_the_kept_sentences');
  assert.equal(keptFailure(text, 'x' as never, kept, floors), 'kept_quotes_not_the_kept_sentences');
});

test('refused: a listed quote not set in quotation marks', () => {
  assert.equal(keptFailure(['On 3 December, My aunt died ' + 'in September. sits beside the door.'], [one], kept, floors), 'kept_quote_not_quoted');
  assert.equal(keptFailure(['A reading of the door, on 3 December.'], [one], kept, floors), 'kept_quote_not_quoted', 'listed, said nowhere');
  assert.equal(keptFailure(['"My aunt died" in September.'], [one], kept, floors), 'kept_quote_not_quoted', 'only part of it quoted');
});

test('refused: a kept sentence quoted but not listed', () => {
  assert.equal(keptFailure(['On 3 December, "My aunt died ' + 'in September." sits beside the door.'], [], kept, floors), 'kept_sentence_quoted_unlisted');
});

test('refused: speaking as if the app remembers, outside a quotation', () => {
  const ok = 'On 3 December, "My aunt died ' + 'in September." sits beside the door';
  assert.equal(keptFailure([`${ok}. As you know, doors close.`], [one], kept, floors), 'remembering_outside_a_quotation');
  assert.equal(keptFailure([`${ok}. LAST TIME it was open.`], [one], kept, floors), 'remembering_outside_a_quotation', 'any case');
  assert.equal(keptFailure([`${ok}, and "last time" is quoted.`], [one], kept, floors), null, 'inside a quotation it stands');
  assert.equal(keptFailure([ok, 'As you know, doors close.'], [one], kept, floors), 'remembering_outside_a_quotation', 'a later text');
});

test('"you wrote" before a kept quotation stands', () => {
  assert.equal(keptFailure(['You wrote, on 3 December, "My ' + 'aunt died in September." beside the door.'], [one], kept, floors), null);
  assert.equal(keptFailure(['You said "My aunt died ' + 'in September." beside the door.'], [one], kept, floors), null);
});

test('every refusal has its own place, append-only', () => {
  assert.equal(new Set(KEPT_FAILURES).size, KEPT_FAILURES.length);
  assert.deepEqual([...KEPT_FAILURES], [
    'kept_quotes_not_the_kept_sentences',
    'kept_quote_not_quoted',
    'kept_sentence_quoted_unlisted',
    'remembering_outside_a_quotation',
  ]);
});
