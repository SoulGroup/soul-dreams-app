// A route that answers 502 says why, as one number (D190): the model's code,
// or the place of a build failure in its closed list; never a message. Placeholders only (R2, R3).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BUILD_FAILURES, failureCode, UNLISTED_FAILURE } from '../src/failure-code.ts';
import { ModelFailure } from '../src/models.ts';

test('a failed model call: its own code', () => {
  assert.equal(failureCode(new ModelFailure(-3)), -3);
  assert.equal(failureCode(new ModelFailure(529)), 529);
});

test('a listed build failure: ten thousand and its place', () => {
  for (const [place, message] of BUILD_FAILURES.entries()) {
    assert.equal(failureCode(new Error(message)), 10000 + place);
  }
});

test('the readings and the mirror are listed, with the seed', () => {
  for (const message of ['mirror-unreadable', 'opening-unreadable', 'reading-unreadable', 'reflection-unreadable', 'no-seed']) {
    assert.ok((BUILD_FAILURES as readonly string[]).includes(message), message);
  }
});

test('any other failure: one code, and its message never read', () => {
  assert.equal(failureCode(new Error('invented failure text')), UNLISTED_FAILURE);
  assert.equal(failureCode('a string thrown'), UNLISTED_FAILURE);
  assert.equal(failureCode(undefined), UNLISTED_FAILURE);
  assert.ok(UNLISTED_FAILURE < 10000);
});
