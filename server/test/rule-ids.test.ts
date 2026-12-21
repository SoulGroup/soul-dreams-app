// The clause ids of the checks (head's message 63): check-rule-ids.json, each group's id and clause, loaded strictly;
// what a second try is told is "<id>: <clause>" for each rule broken, never the check's reason. Placeholders only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { brokenLines, parseRuleIds, readRuleIds } from '../src/rule-ids.ts';

const GROUPS = { N: { N1: 'asks the dreamer anything', N2: 'speaks in hypotheticals', N3: 'characterises a living person' }, P: { P1: 'asks' } };

test('the groups of a file; underscore notes left', () => {
  const ids = parseRuleIds(JSON.stringify({ ...GROUPS, _changes_N: { N2: 'a note about a change' }, 'U-unread': { U2: 'says what it means' } }));
  assert.deepEqual(Object.keys(ids).sort(), ['N', 'P', 'U-unread']);
  assert.equal(ids['N']?.['N2'], 'speaks in hypotheticals');
  assert.ok(Object.isFrozen(ids));
});

test('a file not whole is refused, by a code', () => {
  for (const bad of ['{', '[]', '"x"', JSON.stringify({ N: [] }), JSON.stringify({ N: { N1: '' } }), JSON.stringify({ N: { N1: 1 } }), JSON.stringify({ N: 'x' }), '{}']) {
    assert.throws(() => parseRuleIds(bad), /rule-ids/, bad);
  }
});

test('the lines told: id, a colon, the clause', () => {
  const ids = parseRuleIds(JSON.stringify(GROUPS));
  assert.deepEqual(brokenLines(ids, 'N', ['N3', 'N1']), ['N3: characterises a living person', 'N1: asks the dreamer anything']);
  assert.deepEqual(brokenLines(ids, 'N', ['N1', 'N1']), ['N1: asks the dreamer anything']);
  assert.deepEqual(brokenLines(ids, 'N', ['N9', 'P1', '']), [], 'an id the group does not hold is left out');
  assert.deepEqual(brokenLines(ids, 'Z', ['N1']), []);
});

test('the copied file holds the groups and ids', () => {
  const real = readRuleIds(new URL('../instructions/', import.meta.url));
  for (const group of ['N', 'P', 'U', 'U-unread', 'E', 'Q', 'V']) assert.ok(real[group] !== undefined, group);
  assert.equal(Object.keys(real['N'] ?? {}).length, 30);
  assert.equal(real['N']?.['N1']?.startsWith('asks the dreamer'), true);
  assert.equal(Object.keys(real).some((g) => g.startsWith('_')), false);
});
