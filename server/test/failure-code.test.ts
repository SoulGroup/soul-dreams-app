// A route that answers 502 says why, as one number (D190): the model's code,
// or the place of a build failure in its closed list; never a message. Placeholders only (R2, R3).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BUILD_FAILURES, failureCode, failureStatus, LASTING, UNLISTED_FAILURE } from '../src/failure-code.ts';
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

test('the mirror and the night are listed', () => {
  assert.deepEqual(BUILD_FAILURES, ['mirror-unreadable', 'night-unreadable', 'no-price']);
});

// 422 tells the phone not to try again; anything else it tries twice more.
test('what trying again cannot help is 422, anything else 502', () => {
  assert.deepEqual(LASTING, [-7, 400, 401, 403, 404, 413]);
  for (const code of LASTING) assert.equal(failureStatus(new ModelFailure(code)), 422, String(code));
  for (const code of [0, -1, -2, -3, -4, -5, -6, 429, 500, 529]) assert.equal(failureStatus(new ModelFailure(code)), 502, String(code));
  assert.equal(failureStatus(new Error('night-unreadable')), 502);
});

test('any other failure: one code, and its message never read', () => {
  assert.equal(failureCode(new Error('invented failure text')), UNLISTED_FAILURE);
  assert.equal(failureCode('a string thrown'), UNLISTED_FAILURE);
  assert.equal(failureCode(undefined), UNLISTED_FAILURE);
  assert.ok(UNLISTED_FAILURE < 10000);
});
