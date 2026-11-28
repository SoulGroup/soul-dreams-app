// The keys the server reads from Parameter Store, as SecureStrings the
// owner makes outside the stack (CloudFormation cannot make one). Each
// deployment's stack grants reading its own keys and no other (D69; D180):
// the testers' server its three; the Cohort 0 server its own beta key,
// Soniox's and BFL's, and Anthropic's, which no other deployment may read.

/** The shared beta key: 48 characters of A-Z, a-z and 0-9 (D18). */
export const BETA_KEY_PARAMETER = '/souldreams/beta-key';

/** Soniox's project key, which may create temporary keys. */
export const SONIOX_KEY_PARAMETER = '/souldreams/soniox-key';

/** Black Forest Labs' key, for the night's painting (D162 item 4: its permanent name). */
export const BFL_KEY_PARAMETER = '/souldreams/bfl-key';

/** The Cohort 0 server's own beta key (D180), of the beta key's shape: SoulDreams Dev's and the founder's builds. */
export const COHORT0_BETA_KEY_PARAMETER = '/souldreams/cohort0/beta-key';

/** Anthropic's API key (D179): the Cohort 0 server's alone (D180). */
export const ANTHROPIC_KEY_PARAMETER = '/souldreams/anthropic-key';

/** The testers' server's keys. */
export const PARAMETERS: readonly string[] = Object.freeze([BETA_KEY_PARAMETER, SONIOX_KEY_PARAMETER, BFL_KEY_PARAMETER]);

/** The Cohort 0 server's keys: the only deployment that may read Anthropic's (D180). */
export const COHORT0_PARAMETERS: readonly string[] = Object.freeze([
  COHORT0_BETA_KEY_PARAMETER,
  SONIOX_KEY_PARAMETER,
  BFL_KEY_PARAMETER,
  ANTHROPIC_KEY_PARAMETER,
]);

/**
 * The two deployments of the one code (D180): the testers' server
 * (`SoulDreamsServer`) and the Cohort 0 server (`SoulDreamsCohort0`), which
 * SoulDreams Dev and the founder's app call. The Cohort 0 stack names itself
 * in one Lambda variable; the testers' stack sets none.
 */
export const DEPLOYMENTS = ['testers', 'cohort0'] as const;
export type Deployment = (typeof DEPLOYMENTS)[number];

/** The variable the Cohort 0 stack sets to `cohort0`. */
export const DEPLOYMENT_VARIABLE = 'SOULDREAMS_DEPLOYMENT';

/** The deployment [env] names: the Cohort 0 server only when it says exactly so; anything else the testers'. */
export function deploymentOf(env: Readonly<Record<string, string | undefined>>): Deployment {
  return env[DEPLOYMENT_VARIABLE] === 'cohort0' ? 'cohort0' : 'testers';
}

/** Each deployment's beta key and the keys its role may read. */
export const BETA_KEY_OF: Readonly<Record<Deployment, string>> = Object.freeze({
  testers: BETA_KEY_PARAMETER,
  cohort0: COHORT0_BETA_KEY_PARAMETER,
});
export const PARAMETERS_OF: Readonly<Record<Deployment, readonly string[]>> = Object.freeze({
  testers: PARAMETERS,
  cohort0: COHORT0_PARAMETERS,
});
