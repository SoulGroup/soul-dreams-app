// The kept sentences as the phone sends them (head's message 72 item 2): text and a spoken date, nothing more.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { KEPT_ITEMS, KEPT_TEXT, keptOf } from '../src/kept.ts';

const one = { text: 'An invented kept sentence.', date: '3 December' };

test('a kept list: each item a text and a date', () => {
  assert.deepEqual(keptOf([]), []);
  assert.deepEqual(keptOf([one, { text: 'En påhittad mening.', date: 'den 4 december' }]), [one, { text: 'En påhittad mening.', date: 'den 4 december' }]);
  assert.equal(keptOf(Array.from({ length: KEPT_ITEMS }, () => one))?.length, KEPT_ITEMS);
  assert.equal(keptOf([{ text: 'x'.repeat(KEPT_TEXT), date: '3 December' }])?.length, 1);
});

test('refused: not a list, a stray key, a ' + 'missing key, a bad text, a bad date', () => {
  for (const bad of [
    'x',
    null,
    {},
    [one, 'x'],
    [{ text: 'a' }],
    [{ date: '3 December' }],
    [{ ...one, id: 'k1' }],
    [{ ...one, night: 'n1' }],
    [{ text: ' ', date: '3 December' }],
    [{ text: 'a\nb', date: '3 December' }],
    [{ text: 'x'.repeat(KEPT_TEXT + 1), date: '3 December' }],
    [{ text: 3, date: '3 December' }],
    [{ text: 'a', date: '2026-12-03' }],
    [{ text: 'a', date: 'on 2026-12-03' }],
    [{ text: 'a', date: '' }],
    [{ text: 'a', date: 3 }],
    Array.from({ length: KEPT_ITEMS + 1 }, () => one),
  ]) {
    assert.equal(keptOf(bad), null, JSON.stringify(bad));
  }
});
