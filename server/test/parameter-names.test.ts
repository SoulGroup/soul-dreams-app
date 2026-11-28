// The deployments and their keys (D180): only the Cohort 0 server may read
// Anthropic's key, and each answers to its own beta key.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ANTHROPIC_KEY_PARAMETER,
  BETA_KEY_OF,
  BETA_KEY_PARAMETER,
  BFL_KEY_PARAMETER,
  COHORT0_BETA_KEY_PARAMETER,
  DEPLOYMENT_VARIABLE,
  DEPLOYMENTS,
  PARAMETERS_OF,
  SONIOX_KEY_PARAMETER,
  deploymentOf,
} from '../src/parameter-names.ts';

test('two deployments; the Cohort 0 one only when named exactly', () => {
  assert.deepEqual(DEPLOYMENTS, ['testers', 'cohort0']);
  assert.equal(DEPLOYMENT_VARIABLE, 'SOULDREAMS_DEPLOYMENT');
  assert.equal(deploymentOf({ SOULDREAMS_DEPLOYMENT: 'cohort0' }), 'cohort0');
  for (const env of [{}, { SOULDREAMS_DEPLOYMENT: 'Cohort0' }, { SOULDREAMS_DEPLOYMENT: '' }, { OTHER: 'cohort0' }]) {
    assert.equal(deploymentOf(env), 'testers', JSON.stringify(env));
  }
});

test("each deployment's beta key; only Cohort 0 reads Anthropic's", () => {
  assert.equal(COHORT0_BETA_KEY_PARAMETER, '/souldreams/cohort0/beta-key');
  assert.equal(ANTHROPIC_KEY_PARAMETER, '/souldreams/anthropic-key');
  assert.deepEqual(BETA_KEY_OF, { testers: BETA_KEY_PARAMETER, cohort0: COHORT0_BETA_KEY_PARAMETER });
  assert.deepEqual(PARAMETERS_OF.testers, [BETA_KEY_PARAMETER, SONIOX_KEY_PARAMETER, BFL_KEY_PARAMETER]);
  assert.deepEqual(PARAMETERS_OF.cohort0, [COHORT0_BETA_KEY_PARAMETER, SONIOX_KEY_PARAMETER, BFL_KEY_PARAMETER, ANTHROPIC_KEY_PARAMETER]);
  assert.equal(PARAMETERS_OF.testers.includes(ANTHROPIC_KEY_PARAMETER), false);
});
