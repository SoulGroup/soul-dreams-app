// The CDK app, run by cdk.json. `npm run build` first: the stacks take
// their code from dist/src. The image trial's stack exists only when the
// owner passes `-c imageTrial=...` (docs/plans/image-trial.md).
import { fileURLToPath } from 'node:url';
import { App } from 'aws-cdk-lib';
import { pickAccount } from './account.ts';
import { ImageTrialStack, trialSettings } from './image-trial.ts';
import { ServerStack } from './stack.ts';

const app = new App();
const account = pickAccount(app.node.tryGetContext('account'), process.env['CDK_DEFAULT_ACCOUNT']);
const codeDir = fileURLToPath(new URL('../dist/src/', import.meta.url));
new ServerStack(app, 'SoulDreamsServer', { account, codeDir, deployment: 'testers' });
// The Cohort 0 server (D180): SoulDreams Dev and the founder's app; the
// only deployment that may reach Anthropic's API.
new ServerStack(app, 'SoulDreamsCohort0', { account, codeDir, deployment: 'cohort0' });
if (app.node.tryGetContext('imageTrial') !== undefined) {
  new ImageTrialStack(app, 'SoulDreamsImageTrial', {
    account,
    settings: trialSettings((key) => app.node.tryGetContext(key)),
  });
}
