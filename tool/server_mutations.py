# The server's mutation checks (D43 Q3; S17 to S30, D71; S31 to S85, D135, D138, D139, D141, D144; S86 to S109, D147; S110 to S138, D152; S139 to S161, head's message 33; S162 to S178, head's message 34; S179 and S180, the review, D91; S181 to S206, D162; S207, the review, D91; S208 to S222, head's message 35; S223 to S276, D164; S325 on, D171), run by hand from the repository
# root: python3 -I -B tool/server_mutations.py
# First the unbroken server, copied, must pass its type check and tests.
# Then each row breaks one thing in a copy of server/ in the temporary
# folder (node_modules linked, never the repository), runs the type
# check or the tests there, and the named test must fail. Options: --rows
# (row codes, comma-separated, or a file of them) and --jobs N. check_all.sh
# does not call it. It reports row codes and test names only, through
# the checks' own writer. Exit 0 when every row is caught, 1 otherwise.
import concurrent.futures
import math
import os
import shutil
import signal
import subprocess
import sys
import tempfile
import time

TOOL = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(TOOL, 'checks'))

from guardlib import report  # noqa: E402

SERVER = os.path.join(os.path.dirname(TOOL), 'server')

# (code, file, old, new, 'check' or 'test', the test that must fail)
ROWS = [
    ('S1', 'src/safe-log.ts',
     "    throw new TypeError('safe-log-code');\n", '',
     'test', 'an unknown code is refused'),
    ('S2', 'src/safe-log.ts', '!Number.isFinite(n)', 'Number.isNaN(n)',
     'test', 'a number that is not finite is refused'),
    ('S3', 'src/safe-log.ts', 'numbers: readonly number[] = []',
     'numbers: readonly unknown[] = []', 'check', 'test/safe-log.test.ts'),
    ('S4', 'src/door.ts', "      safeLog('handlerFailed');\n      return { statusCode: 500 };",
     '      return { statusCode: 404 };',
     'test', 'a failure anywhere else: 500 and a code'),
    ('S5', 'package.json', ' && node infra/dist.ts mark', '',
     'test', 'the marker makes the code a module'),
    ('S6', 'infra/stack.ts', '      analyticsReporting: false,\n', '',
     'test', 'no version reporting'),
    ('S7', 'infra/stack.ts', 'RetentionDays.ONE_WEEK', 'RetentionDays.ONE_MONTH',
     'test', 'logs: 7 days, JSON, application INFO, system WARN'),
    ('S8', 'infra/stack.ts', '      role,\n', '',
     'test', 'the role: its log group, the three keys, putting feedback'),
    ('S9', 'infra/account.ts', '  if (wanted !== resolved) {',
     '  if (wanted !== resolved && wanted !== undefined) {',
     'test', 'none passed, or another: refused'),
    ('S10', 'infra/app.ts', "process.env['CDK_DEFAULT_ACCOUNT']", 'undefined',
     'test', 'the app refuses a resolved account not passed'),
    ('S11', 'cdk.json', '"notices": false', '"notices": true',
     'test', 'cdk.json switches off the three reports'),
    ('S12', 'package.json', '"aws-cdk-lib": "2.275.0"', '"aws-cdk-lib": "^2.275.0"',
     'test', 'the seven packages, exact, for development only'),
    ('S13', 'infra/stack.ts', '    const url = fn.addFunctionUrl(',
     "    new logs.LogGroup(this, 'Extra');\n    const url = fn.addFunctionUrl(",
     'test', 'these resources and no others'),
    ('S14', 'infra/stack.ts',
     "      assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),\n",
     "      assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),\n"
     "      inlinePolicies: { x: new iam.PolicyDocument({ statements: ["
     "new iam.PolicyStatement({ actions: ['logs:*'], resources: ['*'] })] }) },\n",
     'test', 'the role: its log group, the three keys, putting feedback'),
    ('S15', 'infra/stack.ts', '      logGroup,\n',
     "      logGroup: logs.LogGroup.fromLogGroupName(this, 'Old', 'kept'),\n",
     'test', 'logs: 7 days, JSON, application INFO, system WARN'),
    ('S16', 'infra/stack.ts', 'RemovalPolicy.DESTROY', 'RemovalPolicy.RETAIN',
     'test', 'logs: 7 days, JSON, application INFO, system WARN'),
    ('S17', 'infra/stack.ts', 'FunctionUrlAuthType.NONE', 'FunctionUrlAuthType.AWS_IAM',
     'test', 'one function URL: no authentication of its own, no CORS'),
    ('S18', 'infra/stack.ts', 'authType: lambda.FunctionUrlAuthType.NONE }',
     "authType: lambda.FunctionUrlAuthType.NONE, cors: { allowedOrigins: ['*'] } }",
     'test', 'one function URL: no authentication of its own, no CORS'),
    ('S19', 'infra/stack.ts',
     "      timeout: Duration.seconds(props.deployment === 'cohort0' ? COHORT0_SECONDS : 60),\n",
     "      timeout: Duration.seconds(props.deployment === 'cohort0' ? COHORT0_SECONDS : 60),\n      reservedConcurrentExecutions: 5,\n",
     'test', 'no reserved concurrency yet (D71 Q12)'),
    ('S20', 'infra/stack.ts',
     'COHORT0_SECONDS : 60)',
     'COHORT0_SECONDS : 30)',
     'test', 'Node 24 on arm64, its own handler, 60 seconds'),
    ('S21', 'infra/stack.ts',
     "        conditions: { StringEquals: { 'kms:ViaService': `ssm.${REGION}.amazonaws.com` } },\n", '',
     'test', 'the role: its log group, the three keys, putting feedback'),
    ('S22', 'infra/stack.ts', "    new CfnOutput(this, 'Url', { value: url.url });", '    void url;',
     'test', "two outputs: the URL and the feedback bucket"),
    ('S23', 'src/soniox.ts', '  max_session_duration_seconds: 1800,\n',
     "  max_session_duration_seconds: 1800,\n  context: 'x',\n",
     'test', 'exactly these four fields and no other (R4)'),
    ('S24', 'src/soniox.ts', '  if (reply.status !== 201) {', '  if (reply.status >= 500) {',
     'test', "Soniox's refusal carries its status"),
    ('S25', 'src/beta-key.ts', '  return timingSafeEqual(a, b);', '  return timingSafeEqual(a, b) && given === kept;',
     'test', 'the comparison hashes both keys and takes the same time'),
    ('S26', 'src/door.ts', '  if (!isBetaKeyShape(given)) {', "  if (!isBetaKeyShape(given) && given === '') {",
     'test', 'a misshapen key is refused before anything is read'),
    ('S27', 'src/door.ts', "  const post = event.requestContext?.http?.method === 'POST';",
     "  const post = JSON.stringify(event) !== '' && event.requestContext?.http?.method === 'POST';",
     'test', 'the right key: 200 and a short-lived key, one code'),
    ('S28', 'src/door.ts', '  if (!sameKey(given, betaKey)) {', '  if (!sameKey(given, betaKey) && false) {',
     'test', 'a wrong, missing or misshapen key: 401, Soniox never asked'),
    ('S29', 'src/hosts.ts', 'api.eu.soniox.com/v1', 'api.soniox.com/v1',
     'test', 'the temporary-key address is on that host, over https'),
    ('S30', 'src/soniox.ts', "  if (typeof key !== 'string' || key === '' ||", "  if (typeof key !== 'string' ||",
     'test', 'no answer is 0; an unreadable answer is -1'),
    ('S31', 'infra/image-trial.ts',
     's3.BlockPublicAccess.BLOCK_ALL', 's3.BlockPublicAccess.BLOCK_ACLS',
     'test', 'the bucket: private, encrypted, TLS only, no logging or versions'),
    ('S32', 'infra/image-trial.ts',
     '      enforceSSL: true,\n', '',
     'test', 'the bucket: private, encrypted, TLS only, no logging or versions'),
    ('S33', 'infra/image-trial.ts',
     '({ prefix, expiration: Duration.days(1) })', '({ prefix, expiration: Duration.days(2) })',
     'test', 'requests and results deleted within a day; the weights kept'),
    ('S34', 'infra/image-trial.ts',
     '        enableNetworkIsolation: true,\n', '',
     'test', 'each model: the pinned container, its weights, no network'),
    ('S35', 'infra/image-trial.ts',
     '        maxCapacity: 1,', '        maxCapacity: 2,',
     'test', 'scaling: from none to one on a waiting request'),
    ('S36', 'infra/image-trial.ts',
     '        minCapacity: 0,', '        minCapacity: 1,',
     'test', 'scaling: from none to one on a waiting request'),
    ('S37', 'infra/image-trial.ts',
     'cloudwatch.TreatMissingData.BREACHING', 'cloudwatch.TreatMissingData.NOT_BREACHING',
     'test', 'scaling: to none after 10 idle minutes'),
    ('S38', 'infra/image-trial.ts',
     'idleRaw === undefined ? 10 :', 'idleRaw === undefined ? 15 :',
     'test', 'scaling: to none after 10 idle minutes'),
    ('S39', 'infra/image-trial.ts',
     'logs.RetentionDays.ONE_DAY', 'logs.RetentionDays.THREE_DAYS',
     'test', 'the logs: made first, kept 1 day, gone with the stack'),
    ('S40', 'infra/image-trial.ts',
     '      endpoint.node.addDependency(logGroup);\n', '',
     'test', 'the logs: made first, kept 1 day, gone with the stack'),
    ('S41', 'infra/image-trial.ts',
     "bucket.arnForObjects('models/*'), bucket.arnForObjects('in/*')", "bucket.arnForObjects('models/*'), bucket.arnForObjects('in/*'), bucket.arnForObjects('out/*')",
     'test', "the models' role: its prefixes, its logs, the container, nothing else"),
    ('S43', 'infra/image-trial.ts',
     '      terminationProtection: false,', '      terminationProtection: true,',
     'test', 'the trial: eu-north-1, destroyable, no version reporting'),
    ('S44', 'infra/app.ts',
     "if (app.node.tryGetContext('imageTrial') !== undefined) {", 'if (true) {',
     'test', 'the app makes the trial only when asked'),
    ('S45', 'infra/image-trial.ts',
     "eightBit ? 'ml.g6.xlarge' : 'ml.g6e.xlarge'", "'ml.g6e.xlarge'",
     'test', "D136's fallback: FLUX in 8 bits on g6.xlarge, alone"),
    ('S46', 'infra/image-trial.ts',
     "        : which === 'bucket'\n          ? []", "        : which === 'bucket'\n          ? ['sdxl']",
     'test', 'the first stage: the bucket and both log groups, no endpoint'),
    ('S47', 'trial/code/inference.py',
     ", torch_dtype=torch.bfloat16, device_map='cuda')", ', torch_dtype=torch.bfloat16)',
     'test', 'serving: full precision, straight onto the GPU'),
    ('S48', 'trial/code/inference.py',
     "    if not set(settings) <= set(SETTINGS) | {'seed'}:", '    if False:',
     'test', 'serving: refusals are codes, never the words'),
    ('S49', 'trial/code/inference.py',
     "'install', '--no-index', ", "'install', ",
     'test', 'serving: 8 bits from the pinned wheel, offline'),
    ('S50', 'trial/code/inference.py',
     '.manual_seed(seed)', '.manual_seed(0)',
     'test', 'serving: seeded on the GPU, answered as PNG'),
    ('S51', 'trial/measure.ts',
     'const shorter = (run.idleMinutes - 2) * 60;', 'const shorter = (run.idleMinutes - 3) * 60;',
     'test', 'the costs, from what was measured'),
    ('S52', 'trial/measure.ts',
     '/ (run.batch.paintings - 1);', '/ run.batch.paintings;',
     'test', 'the costs, from what was measured'),
    ('S53', 'trial/measure.ts',
     "  'ml.g6e.xlarge': 2.7636,", "  'ml.g6e.xlarge': 2.6054,",
     'test', 'the costs, from what was measured'),
    ('S54', 'trial/measure.ts',
     'seed: 1000 + index', 'seed: 1000',
     'test', "a request: the prompt, the model's settings, the prompt's seed"),
    ('S55', 'trial/run.ts',
     "      '--accept',\n      'image/png',", "      '--accept',\n      'application/json',",
     'test', 'a round: requests through S3, PNG asked, times from S3'),
    ('S56', 'trial/run.ts',
     '      rmSync(file, { force: true });\n', '',
     'test', 'a round: requests through S3, PNG asked, times from S3'),
    ('S57', 'trial/run.ts',
     ' || out.end > (r.done[0] ?? NaN)', '',
     'test', 'a round with no scaling found is refused, not guessed'),
    ('S58', 'trial/run.ts',
     "      throw new Error('trial-failed');\n", '',
     'test', 'a failed painting stops the run with a code'),
    ('S59', 'trial/run.ts',
     "      throw new Error('trial-not-png');\n", '',
     'test', 'a result that is not a PNG stops the run'),
    ('S60', 'trial/fetch-weights.sh',
     '    *.fp16.*) continue ;;\n', '',
     'test', "weights: only the parts' files, checked, kept on a rerun"),
    ('S61', 'trial/fetch-weights.sh',
     '      aws s3 rm "s3://$bucket/$staged" --region eu-north-1 --only-show-errors\n', '',
     'test', 'weights: a large file read back wrong is removed; a stop'),
    ('S62', 'trial/fetch-weights.sh',
     '    [ "$got" = "$oid" ] || fail "fetch-hash $path" 3\n', '',
     'test', 'weights: a small file unlike the hub is never uploaded'),
    ('S63', 'trial/fetch-weights.sh',
     '[ "${#rev}" -eq 40 ] || fail fetch-revision 2\n', '',
     'test', 'weights: the arguments are refused unless exact'),
    ('S64', 'infra/image-trial.ts',
     '      MODEL_KEYS.map((key) => [',
     '      MODEL_KEYS.filter(() => models.length > 0).map((key) => [',
     'test', 'the first stage: the bucket and both log groups, no endpoint'),
    ('S65', 'infra/image-trial.ts',
     '    const logGroups = new Map<ModelKey, logs.LogGroup>(\n      MODEL_KEYS.map((key) => [',
     '    const logGroups = new Map<ModelKey, logs.LogGroup>(\n      models.map(({ key }) => [',
     'test', "a failed endpoint leaves its logs, made with the bucket"),
    ('S66', 'infra/image-trial.ts',
     "SAGEMAKER_MODEL_SERVER_TIMEOUT: '3600'", "SAGEMAKER_MODEL_SERVER_TIMEOUT: '60'",
     'test', 'each model: the pinned container, its weights, no network'),
    ('S67', 'trial/run.ts',
     "for (const prefix of prefixes)", "for (const prefix of prefixes.slice(0, 2))",
     'test', 'the run deletes its requests, results and failures when it ends'),
    ('S68', 'trial/run.ts',
     "    await cleanup(t, held ? ['out'] : ['in', 'out']).catch(() => undefined);\n", '',
     'test', 'a stopped run keeps fail/, deletes in/ and out/'),
    ('S69', 'trial/run.ts',
     "    await cleanup(t, held ? ['out'] : ['in', 'out']).catch(() => undefined);", "    await cleanup(t, held ? ['out'] : ['in', 'out']);",
     'test', 'a stopped run keeps fail/, deletes in/ and out/'),
    ('S70', 'trial/run.ts',
     "    throw new Error('trial-cleanup');", '    return run;',
     'test', 'a deletion failing after a good run stops with a code'),
    ('S73', 'trial/run.ts',
     "    await cleanup(t, held ? ['out'] : ['in', 'out']).catch(() => undefined);", "    await cleanup(t, held ? ['out'] : ['in', 'out', 'fail']).catch(() => undefined);",
     'test', 'a stopped run keeps fail/, deletes in/ and out/'),
    ('S71', 'trial/fetch-weights.sh',
     '    staged="$key.unchecked"', '    staged="$key"',
     'test', 'weights: a check cut short leaves nothing a rerun would keep'),
    ('S72', 'trial/fetch-weights.sh',
     '    aws s3 rm "s3://$bucket/$key.unchecked" --region eu-north-1 --only-show-errors\n', '',
     'test', 'weights: a staging copy left beside a kept file is removed'),
    ('S74', 'trial/run.ts',
     'const WAIT_RESULT_MS = 20 * 60 * 1000;', 'const WAIT_RESULT_MS = 10 * 60 * 1000;',
     'test', 'a wake of eighteen minutes still gets its result'),
    ('S75', 'trial/run.ts',
     'const WAIT_RESULT_MS = 20 * 60 * 1000;', 'const WAIT_RESULT_MS = 60 * 60 * 1000;',
     'test', 'a result after twenty minutes is not waited for'),
    ('S76', 'trial/run.ts',
     "held ? ['out'] : ['in', 'out']", "['in', 'out']",
     'test', 'a stop with no result keeps in/ and fail/, deletes out/'),
    ('S77', 'trial/bfl.ts',
     "headers: { ...headers, 'Content-Type': 'application/json' },", "headers: { 'Content-Type': 'application/json' },",
     'test', 'each model paints six prompts; images, times, credits saved'),
    ('S78', 'trial/bfl.ts',
     "if (!made.png.subarray(0, 4).equals(PNG))", "if (false)",
     'test', 'an image that is not a PNG stops the test'),
    ('S79', 'trial/bfl.ts',
     "throw new Error(`bfl-http-${made.status}`);", "throw new Error(`bfl-http-${made.status} ${key}`);",
     'test', 'an error stops with a code, nothing of the reply'),
    ('S80', 'trial/bfl.ts',
     "url.protocol !== 'https:' || !url.hostname.endsWith(BFL_HOST_SUFFIX)", "false",
     'test', 'a polling address off the API host gets no request'),
    ('S81', 'trial/bfl.ts',
     "const GIVE_UP_MS = 120000;", "const GIVE_UP_MS = 1200000;",
     'test', 'a result not in two minutes stops the test'),
    ('S86', 'src/jpeg.ts',
     '(s.data.includes(SRGB_ASCII) || s.data.includes(SRGB_UTF16))', '(s.data.includes(SRGB_ASCII) && s.data.includes(SRGB_UTF16))',
     'test', 'sRGB: an ICC profile naming it, in either encoding'),
    ('S87', 'src/jpeg.ts',
     'if (xmpSegments(jpeg).length > 0) {', 'if (false) {',
     'test', 'a JPEG already holding XMP is refused'),
    ('S88', 'src/jpeg.ts',
     'first.marker === 0xe0 ? first.at + 4 + first.data.length : 2', 'false ? 0 : 2',
     'test', 'the tag goes in after JFIF and is read back'),
    ('S89', 'src/jpeg.ts',
     '.toString(\'utf8\', XMP_ID.length).includes(named))', '.toString(\'utf8\', XMP_ID.length).includes(named) || s.data.length > 0)',
     'test', 'an untagged JPEG, or another packet, is not tagged'),
    ('S90', 'src/jpeg.ts',
     '{ width: frame.data.readUInt16BE(3), height: frame.data.readUInt16BE(1) }',
     '{ width: frame.data.readUInt16BE(1), height: frame.data.readUInt16BE(3) }',
     'test', "a JPEG's size from its frame header"),
    ('S91', 'trial/curated.ts',
     'if (state.credits + RESERVE_CREDITS > CAP_CREDITS) {', 'if (state.credits > CAP_CREDITS) {',
     'test', 'the cap: no request that could pass USD 3'),
    ('S92', 'trial/curated.ts',
     '  state.credits = counted(state.credits + RESERVE_CREDITS);\n', '',
     'test', 'a stopped run goes on from where it stopped'),
    ('S93', 'trial/curated.ts',
     'if (made.credits > RESERVE_CREDITS) {', 'if (false) {',
     'test', 'a reply naming no cost, or too much, stops'),
    ('S94', 'trial/curated.ts',
     ": 20000 + item * 100) + attempt;", ": 20000 + item * 100) + 1;",
     'test', 'a repaint takes the next seed and keeps the earlier image'),
    ('S95', 'trial/curated.ts',
     'if (!aiTagged(jpeg)) {', 'if (false) {',
     'test', 'a finished JPEG is checked for size, sRGB and the tag'),
    ('S96', 'trial/curated.ts',
     'const tagged = withAiTag(readFileSync(raw));', 'const tagged = readFileSync(raw);',
     'test', 'each finished painting is a tagged sRGB JPEG of its size'),
    ('S97', 'trial/curated.ts',
     'if (extra.length > 0) {', 'if (false) {',
     'test', 'ship refuses a set not finished, or a folder holding more'),
    ('S98', 'trial/curated.ts',
     'export const QUALITY = 75;', 'export const QUALITY = 90;',
     'test', 'sips makes quality 75 with the sRGB profile'),
    ('S99', 'trial/curated.ts',
     'if (state.items[itemName(item)] === undefined) {\n        await', 'if (true) {\n        await',
     'test', 'a stopped run goes on from where it stopped'),
    ('S100', 'trial/bfl.ts',
     "JSON.stringify({ ...fields, output_format: 'png' })", 'JSON.stringify({ ...fields })',
     'test', 'the set: sixty paintings and the sky, sizes, seeds, the model'),
    ('S101', 'trial/curated.ts',
     'const src = escape(fileOf(item, p.attempt));', 'const src = escape(fileOf(item, 1));',
     'test', 'the contact sheet shows each last attempt with its crops'),
    ('S102', 'trial/curated.ts',
     'const from = join(folder, fileOf(item, painted.attempt));', 'const from = join(folder, fileOf(item, 1));',
     'test', 'ship: the last attempts, renamed, with their fingerprints'),
    ('S103', 'src/jpeg.ts',
     " || profile.toString('latin1', 36, 40) !== 'acsp'", '',
     'test', 'a false or too big profile is refused with a code'),
    ('S104', 'src/jpeg.ts',
     'profile.length > MAX_PROFILE', 'profile.length > MAX_PROFILE * 256',
     'test', 'a false or too big profile is refused with a code'),
    ('S105', 'src/jpeg.ts',
     'if (!(s.marker === 0xe2 && s.data.subarray(0, ICC.length).equals(ICC))) {', 'if (true) {',
     'test', 'another profile is replaced, never doubled'),
    ('S106', 'src/jpeg.ts',
     'if (leading && s.marker !== 0xe0 && s.marker !== 0xe1) {', 'if (leading && s.marker !== 0xe0) {',
     'test', 'a profile is embedded after the leading APP0 and APP1'),
    ('S107', 'src/jpeg.ts',
     '  pieces.push(jpeg.subarray(end));\n', '',
     'test', 'a profile is embedded after the leading APP0 and APP1'),
    ('S108', 'trial/curated.ts',
     'writeFileSync(jpg, withProfile(readFileSync(jpg), icc));', 'writeFileSync(jpg, readFileSync(jpg));',
     'test', 'sipsConvert: sips leaves no profile, so ours is embedded'),
    ('S109', 'trial/curated.ts',
     "  } catch {\n    throw new Error('curated-profile');\n  }\n  await run(", '  } catch {\n    icc = Buffer.alloc(0);\n  }\n  await run(',
     'test', 'sipsConvert: a missing or false profile stops early'),
    ('S110', 'src/feedback.ts', 'export const FEEDBACK_LIMIT = 2000;', 'export const FEEDBACK_LIMIT = 2001;',
     'test', 'exactly 2,000 characters kept; one more refused'),
    ('S111', 'src/feedback.ts', "granularity: 'grapheme'", "granularity: 'word'",
     'test', 'at most 2,000 characters, as a person counts them'),
    ('S112', 'src/feedback.ts', "text.trim() === ''", "text === ''",
     'test', 'empty, blank, not JSON or not one text: refused'),
    ('S113', 'src/feedback.ts', 'Object.keys(parsed).length !== 1 || ', '',
     'test', 'empty, blank, not JSON or not one text: refused'),
    ('S114', 'src/feedback.ts', '  if (body.length > BODY_LIMIT) return { refused: 413 };\n', '',
     'test', 'a body too long is refused before it is read'),
    ('S115', 'src/feedback.ts', 'now.toISOString().slice(0, 10)', 'now.toISOString().slice(0, 13)',
     'test', 'the UTC day, whatever the hour'),
    ('S116', 'src/feedback-store.ts', "    if (bucket === '') throw new Error('feedback-bucket');\n", '',
     'test', 'no bucket named: nothing put, a bare failure'),
    ('S117', 'src/feedback-store.ts', 'Body: text,', 'Body: `${day} ${text}`,',
     'test', 'the store puts the text alone, as text, under its day'),
    ('S118', 'src/feedback-store.ts', 'randomBytes(16)', 'randomBytes(4)',
     'test', 'each feedback its own random name'),
    ('S119', 'src/door.ts', 'if (refused !== undefined) return refused;',
     "if (refused && path === '/') return refused;",
     'test', 'feedback: a bad key refused before the body is read'),
    ('S120', 'src/door.ts', 'event.isBase64Encoded === true ?', 'false ?',
     'test', 'feedback: a base64 body is read as its text'),
    ('S121', 'src/door.ts', "    safeLog('feedbackFailed');\n    return { statusCode: 502 };",
     "    safeLog('feedbackKept');\n    return { statusCode: 204 };",
     'test', 'feedback: the store failing: 502 and a code'),
    ('S122', 'src/door.ts', "safeLog('feedbackRefused', [parsed.refused]);", "safeLog('feedbackRefused');",
     'test', 'feedback: refused, nothing kept, its status logged'),
    ('S123', 'src/door.ts', '!PATHS.has(path)', '!PATHS.has(path.toLowerCase())',
     'test', 'another method or path: 404, nothing read'),
    ('S124', 'src/door.ts', 'utcDay(deps.now())', 'utcDay(new Date())',
     'test', 'feedback: kept under its UTC day, 204, one code'),
    ('S125', 'infra/stack.ts', 'expiration: Duration.days(90)', 'expiration: Duration.days(30)',
     'test', 'the feedback bucket: private, encrypted, unversioned, 90 days, kept'),
    ('S126', 'infra/stack.ts', '      versioned: false,', '      versioned: true,',
     'test', 'the feedback bucket: private, encrypted, unversioned, 90 days, kept'),
    ('S127', 'infra/stack.ts', '      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,\n', '',
     'test', 'the feedback bucket: private, encrypted, unversioned, 90 days, kept'),
    ('S128', 'infra/stack.ts', '      removalPolicy: RemovalPolicy.RETAIN,', '      removalPolicy: RemovalPolicy.DESTROY,',
     'test', 'the feedback bucket: private, encrypted, unversioned, 90 days, kept'),
    ('S129', 'infra/stack.ts', 's3.BucketEncryption.S3_MANAGED', 's3.BucketEncryption.KMS_MANAGED',
     'test', 'the feedback bucket: private, encrypted, unversioned, 90 days, kept'),
    ('S130', 'infra/stack.ts', '      enforceSSL: true,\n', '',
     'test', 'the feedback bucket refuses any request not over TLS'),
    ('S131', 'infra/stack.ts', "actions: ['s3:PutObject']", "actions: ['s3:PutObject', 's3:GetObject']",
     'test', 'the role: its log group, the three keys, putting feedback'),
    ('S132', 'infra/stack.ts', "resources: [feedback.arnForObjects('*')]",
     "resources: [feedback.bucketArn, feedback.arnForObjects('*')]",
     'test', 'the role: its log group, the three keys, putting feedback'),
    ('S133', 'infra/stack.ts', '        [FEEDBACK_BUCKET_VARIABLE]: feedback.bucketName,\n', '',
     'test', "one variable, the feedback bucket's name; no tracing"),
    ('S134', 'infra/stack.ts', "    new CfnOutput(this, 'FeedbackBucket', { value: feedback.bucketName });\n", '',
     'test', 'two outputs: the URL and the feedback bucket'),
    ('S135', 'infra/stack.ts', '      objectOwnership: s3.ObjectOwnership.BUCKET_OWNER_ENFORCED,\n', '',
     'test', 'the feedback bucket: private, encrypted, unversioned, 90 days, kept'),
    ('S136', 'src/feedback.ts', 'if (body.length > BODY_LIMIT)', 'if (body.length >= BODY_LIMIT)',
     'test', 'a body too long is refused before it is read'),
    ('S137', 'src/handler.ts', 'env[FEEDBACK_BUCKET_VARIABLE]', 'env[`${FEEDBACK_BUCKET_VARIABLE}_X`]',
     'test', 'feedback goes to the bucket the variable names'),
    ('S138', 'src/handler.ts', "?? ''", "?? 'a-bucket'",
     'test', 'no bucket named: feedback fails with 502 and nothing is sent'),
    ('S161', 'infra/dist.ts', "  cpSync(new URL('../instructions/', import.meta.url), new URL('instructions/', CODE), { recursive: true });\n",
     '',
     'test', 'the compiled files, the marker and the instructions, nothing else'),
    ('S165', 'src/models.ts', 'usage.output * price.output +',
     'usage.output * price.input +',
     'test', 'the cost: each count at its price, in millionths'),
    ('S166', 'src/models.ts', 'usage.cacheRead * price.cacheRead +',
     'usage.cacheRead * price.cacheWrite +',
     'test', 'the cost: each count at its price, in millionths'),
    ('S185', 'src/painting.ts', "if (url.protocol !== 'https:' || ", 'if (',
     'test', "the key goes only to BFL's hosts, over https"),
    ('S186', 'src/painting.ts', '!url.hostname.endsWith(BFL_HOST_SUFFIX)', '!url.hostname.endsWith(BFL_HOST_SUFFIX.slice(BFL_HOST_SUFFIX.length))',
     'test', "the key goes only to BFL's hosts, over https"),
    ('S187', 'src/painting.ts', 'credits < 0) throw', 'credits < -2) throw',
     'test', 'a cost that is no number: fails before polling'),
    ('S188', 'src/painting.ts', 'if (clock.now() >= until)', 'if (clock.now() >= until + GIVE_UP_MS)',
     'test', 'no image within its time: it gives up, and stops polling'),
    ('S189', 'src/painting.ts', 'MODERATED.includes(status)) throw new PaintingFailure(-2);',
     'MODERATED.includes(status)) throw new PaintingFailure(-3);',
     'test', "BFL's statuses: refused, moderated, failed, no answer"),
    ('S190', 'src/painting.ts',
     'if (size.width !== PAINTING_SIZE.width || size.height !== PAINTING_SIZE.height)', 'if (size.width < 0)',
     'test', 'an image not as asked fails: size, kind, weight, a packet'),
    ('S191', 'src/painting.ts', ' || tagged.length > PAINTING_BYTES_LIMIT', '',
     'test', 'an image not as asked fails: size, kind, weight, a packet'),
    ('S192', 'src/painting.ts', 'tagged = withAiTag(jpeg);', 'tagged = jpeg.length > 0 ? jpeg : withAiTag(jpeg);',
     'test', 'a painting: the request, the polling, the tagged JPEG, the credits'),
    ('S193', 'src/painting.ts', "output_format: 'jpeg'", "output_format: 'png'",
     'test', 'a painting: the request, the polling, the tagged JPEG, the credits'),
    ('S198', 'src/door.ts', 'failure instanceof PaintingFailure ? failure.code : -7', 'failure instanceof PaintingFailure ? -7 : -7',
     'test', 'a painting failing: 502 and its code, never its message'),
    ('S204', 'src/hosts.ts', "'api.eu.soniox.com', 'api.eu.bfl.ai', 'api.anthropic.com']", "'api.eu.soniox.com', 'api.anthropic.com']",
     'test', "Soniox's, Black Forest Labs' and Anthropic's hosts only"),
    ('S205', 'src/parameter-names.ts', ', BFL_KEY_PARAMETER]);', ']);',
     'test', 'the role: its log group, the three keys, putting feedback'),
    ('S206', 'src/parameter-names.ts', "'/souldreams/bfl-key'", "'/souldreams/trial/bfl-key'",
     'test', 'the role: its log group, the three keys, putting feedback'),
    ('S207', 'src/painting.ts', "redirect: 'error'", "redirect: 'follow'",
     'test', 'a redirect is never followed, so the key stays put'),
    ('S404', 'src/correction.ts', "typeof utterance !== 'string' || utterance.trim() === ''",
     "typeof utterance !== 'string'",
     'test', "a correction's request: the language, dreams and utterance only"),
    ('S405', 'src/correction.ts', "['lang', 'dreams', 'utterance']",
     "['lang', 'dreams', 'utterance', 'turns']",
     'test', "a correction's request: the language, dreams and utterance only"),
    ('S406', 'src/correction.ts', 'Number.isSafeInteger(x) ||',
     "typeof x === 'number' ||",
     'test', 'one malformed operation fails the whole answer, the good ones too'),
    ('S407', 'src/correction.ts', " || (kind === 'integer-or-null' && x === null)",
     '',
     'test', 'every operation of the right shape is passed on as given'),
    ('S408', 'src/correction.ts', "(kind === 'integer-or-null' && x === null)",
     '(x === null)',
     'test', 'one malformed operation fails the whole answer, the good ones too'),
    ('S409', 'src/correction.ts', "    Object.keys(json).sort().join() === ['op', ...Object.keys(shape)].sort().join() &&\n",
     '',
     'test', 'one malformed operation fails the whole answer, the good ones too'),
    ('S410', 'src/correction.ts', "name !== 'string' || !Object.hasOwn(SHAPES, name)",
     "name !== 'string' || !(name in SHAPES)",
     'test', 'one malformed operation fails the whole answer, the good ones too'),
    ('S411', 'src/correction.ts', "Object.keys(json).sort().join() !== 'ops,unapplied' || ",
     '',
     'test', 'an answer not JSON or not the shape fails whole, unplaced'),
    ('S412', 'src/correction.ts', "typeof unapplied !== 'string'",
     'false',
     'check', 'src/correction.ts'),
    ('S413', 'src/correction.ts', 'ops.every(opOf)',
     'ops.every((x) => opOf(x) || true)',
     'test', 'one malformed operation fails the whole answer, the good ones too'),
    ('S414', 'src/correction.ts', 'Array.isArray(ops) && ops.every',
     'ops.every',
     'check', 'src/correction.ts'),
    ('S415', 'src/correction.ts', '{ ops: [], unapplied: utterance, invalid: true }',
     '{ ops: [], unapplied: utterance, invalid: false }',
     'test', 'an answer not JSON or not the shape fails whole, unplaced'),
    ('S416', 'src/correction.ts', '{ ops, unapplied, invalid: false }',
     '{ ops, unapplied, invalid: true }',
     'test', 'every operation of the right shape is passed on as given'),
    ('S417', 'src/correction.ts', '{ ops, unapplied, invalid: false }',
     '{ ops: [], unapplied, invalid: false }',
     'test', 'every operation of the right shape is passed on as given'),
    ('S418', 'src/correction.ts', "await ask('correction',",
     "await ask('mirror',",
     'test', "the correction: the correction step's call, its answer and its usage"),
    ('S419', 'src/correction.ts', 'usage: [call] }',
     'usage: [] }',
     'check', 'src/correction.ts'),
    ('S421', 'src/correction.ts', '...parseCorrected(text, request.utterance)',
     "...parseCorrected(text, '')",
     'test', "the correction: an invalid answer still gives the call's usage"),
    ('S425', 'src/correction.ts', "Object.keys(json).sort().join() !== 'ops,unapplied'",
     "Object.keys(json).join() !== 'ops,unapplied'",
     'test', "the answer's order of keys does not matter"),
    ('S440', 'src/safe-log.ts', "  'correctionGiven',\n  'correctionRefused',\n",
     "  'correctionRefused',\n  'correctionGiven',\n",
     'test', 'the events are these'),
    ('S441', 'src/correction.ts', "Number.isSafeInteger(x) ||", "Number.isInteger(x) ||",
     'test', 'one malformed operation fails the whole answer, the good ones too'),
    ('S467', 'src/hosts.ts', ", 'api.anthropic.com']);", ']);',
     'test', "Soniox's, Black Forest Labs' and Anthropic's hosts only"),
    ('S468', 'src/parameter-names.ts', "return env[DEPLOYMENT_VARIABLE] === 'cohort0' ?", 'return env[DEPLOYMENT_VARIABLE] !== undefined ?',
     'test', 'two deployments; the Cohort 0 one only when named exactly'),
    ('S469', 'src/parameter-names.ts', '  ANTHROPIC_KEY_PARAMETER,\n]);', ']);',
     'test', "each deployment's beta key; only Cohort 0 reads Anthropic's"),
    ('S470', 'infra/stack.ts', 'resources: PARAMETERS_OF[props.deployment].map(', 'resources: PARAMETERS_OF.cohort0.map(',
     'test', "the Cohort 0 server's keys: its own beta key, and Anthropic's"),
    ('S471', 'infra/stack.ts', "...(props.deployment === 'cohort0' ? { [DEPLOYMENT_VARIABLE]: 'cohort0' } : {}),", '[DEPLOYMENT_VARIABLE]: props.deployment,',
     'test', 'the Cohort 0 server names itself; the testers one sets nothing'),
    ('S472', 'src/anthropic.ts', "'anthropic-version': ANTHROPIC_VERSION", "'anthropic-version': '2023-06-01'",
     'test', 'the request: system blocks first, the words last, nothing else'),
    ('S473', 'src/anthropic.ts', '    inference_geo: geo,\n', "    inference_geo: geo === 'global' ? 'us' : geo,\n",
     'test', 'global inference when asked, and the answer must say so'),
    ('S474', 'src/anthropic.ts', "if (usage['inference_geo'] !== geo) throw", "if (usage['inference_geo'] === 'x') throw",
     'test', 'inference anywhere but where asked, or not said, fails'),
    ('S475', 'src/anthropic.ts', "if (stop === 'refusal') throw", "if (stop === 'refusals') throw",
     'test', 'the stop reasons: refusal, cut, any other, each a code'),
    ('S476', 'src/anthropic.ts', "if (stop !== 'end_turn') throw", "if (stop === 'tool_use') throw",
     'test', 'the stop reasons: refusal, cut, any other, each a code'),
    ('S477', 'src/anthropic.ts', ".filter((block) => block['type'] === 'text')", ".filter((block) => block['type'] !== 'image')",
     'test', 'no text block, or an empty one, is -5'),
    ('S479', 'src/anthropic.ts', '> REQUEST_BYTES_LIMIT) throw', '> REQUEST_BYTES_LIMIT * 256) throw',
     'test', 'a request over the byte limit: never sent, key unread'),
    ('S481', 'src/anthropic.ts',
     '    max_tokens: choice.maxOutputTokens + room,',
     '    max_tokens: choice.maxOutputTokens + 0 * room,',
     'test', 'the request: system blocks first, the words last, nothing else'),
    ('S483', 'src/anthropic.ts', "const m = geo === 'us' ? US_MULTIPLIER : 1;", "const m = geo === 'us' ? 1 : US_MULTIPLIER;",
     'test', 'the prices as read, per million tokens, in millionths per token'),
    ('S498', 'src/handler.ts', 'betaKeyParameter: BETA_KEY_OF[deployment],', 'betaKeyParameter: BETA_KEY_OF.testers,',
     'test', 'the Cohort 0 server answers its own key, not the testers'),
    ('S502', 'src/models.ts', "export const COHORT0_MODELS: Cohort0Models = 'anthropic';", "export const COHORT0_MODELS: Cohort0Models = 'stand-in';",
     'test', 'Cohort 0, Anthropic off: the stand-ins, nothing sent'),
    ('S511', 'src/anthropic.ts',
     'prompt.schema === undefined ? { effort: choice.effort } ' ':',
     "prompt.schema === undefined ? { effort: 'low' } " ':',
     'test', "the table's effort alone; its room for thinking"),
    ('S512', 'src/effort.ts', '  low: 2000,', '  low: 8000,', 'test', "the table's effort alone; its room for thinking"),
    ('S566', 'infra/stack.ts', 'export const COHORT0_SECONDS = 300;', 'export const COHORT0_SECONDS = 60;', 'test', 'the Cohort 0 server names itself; the testers one sets nothing'),
    ('S625', 'src/models.ts', 'failure.call = counted(step, choice.model, failure.usage, price);', 'counted(step, choice.model, failure.usage, price);',
     'test', 'a failure that carries its tokens is counted, with its cost'),
    ('S627', 'src/anthropic.ts', 'throw new ModelFailure(-3, used);', 'throw new ModelFailure(-3);',
     'test', 'a refusal, a cut or another stop carries its tokens'),
    ('S628', 'src/anthropic.ts', 'throw new ModelFailure(-2, used);', 'throw new ModelFailure(-2);',
     'test', 'a refusal, a cut or another stop carries its tokens'),
    ('S629', 'src/anthropic.ts', 'throw new ModelFailure(-4, used);', 'throw new ModelFailure(-4);',
     'test', 'a refusal, a cut or another stop carries its tokens'),
    ('S696', 'src/failure-code.ts',
     'if (failure instanceof ModelFailure) return failure.code;',
     'if (failure instanceof ModelFailure) return 0;',
     'test', 'a failed model call: its own code'),
    ('S697', 'src/failure-code.ts',
     'return 10000 + place;',
     'return 10001 + place;',
     'test', 'a listed build failure: ten thousand and its place'),
    ('S698', 'src/failure-code.ts',
     '  return UNLISTED_FAILURE;',
     '  return -1;',
     'test', 'any other failure: one code, and its message never read'),
    ('S699', 'src/failure-code.ts',
     'export const UNLISTED_FAILURE = 9999;',
     'export const UNLISTED_FAILURE = 10000;',
     'test', 'any other failure: one code, and its message never read'),
    # D213: one conversation a night.
    ('S1500', 'src/request.ts', 'if (body.length > limit) return 413;', 'if (body.length > limit * 100) return 413;', 'test', 'the limit is ten times the other requests'),
    ('S1501', 'src/request.ts', '!Object.keys(json).every((k) => keys.includes(k))', '!Object.keys(json).every((k) => keys.includes(k) || k.length > 0)', 'test', 'a request: the language and the recordings, nothing else'),
    ('S1502', 'src/night.ts', 'export const NIGHT_BODY_LIMIT = 2621440;', 'export const NIGHT_BODY_LIMIT = 262144;', 'test', 'the limit is ten times the other requests'),
    ('S1503', 'src/night.ts', ' && !/\\d{4}-\\d{2}-\\d{2}/.test(x)', '', 'test', 'any other shape is refused'),
    ('S1504', 'src/night.ts', "keysOf(r) === 'dates,word' && ", '', 'test', 'any other shape is refused'),
    ('S1505', 'src/night.ts', 'return `${JSON.stringify({ account, returned: request.returning, said })}\\n\\n${request.want}`;', 'return `${request.want}\\n\\n${JSON.stringify({ account, returned: request.returning, said })}`;', 'test', 'one message: the night as JSON, the want last'),
    ('S1506', 'src/night.ts', 'tradition: TRADITIONS[r.lens], text', 'lens: r.lens, text', 'test', 'one message: the night as JSON, the want last'),
    ('S1507', 'src/night.ts', 'tradition: kind(...TRADITIONS)', 'tradition: STRING', 'test', 'the schema holds the twelve traditions and the lists, closed'),
    ('S1508', 'src/night.ts', '  additionalProperties: false,\n});', '  additionalProperties: true,\n});', 'test', 'the schema holds the twelve traditions and the lists, closed'),
    ('S1509', 'src/night.ts', "if (want === 'ask or read' && json['kind'] === 'questions') {", "if (json['kind'] === 'questions') {", 'test', 'questions: kept as they came, only when it may ask'),
    ('S1510', 'src/night.ts', 'return place < 0 || !filled', 'return !filled', 'test', 'at most three readings, never a thirteenth tradition, never none'),
    ('S1511', 'src/night.ts', '    .slice(0, READINGS);', ';', 'test', 'at most three readings, never a thirteenth tradition, never none'),
    ('S1512', 'src/night.ts', 'if (readings.length === 0) return null;', '', 'test', 'at most three readings, never a thirteenth tradition, never none'),
    ('S1513', 'src/night.ts', 'colour.length <= 2 &&', '', 'test', 'a word off the lists, or half a shape: default'),
    ('S1514', 'src/night.ts', "request.want === 'ask or read' && rounds < 2", "rounds < 2", 'test', "testers' stand-in: two rounds, readings, then replies"),
    ('S1515', 'src/night.ts', "if (answer === null) throw new Error('night-unreadable');", "if (answer === null) throw new Error('mirror-unreadable');", 'test', 'an answer not the shape fails'),
    ('S1520', 'src/mirror.ts', 'export const DROPPED_LIMIT = 0.3;', 'export const DROPPED_LIMIT = 0.5;', 'test', 'more than three words in ten gone: not a cleaning'),
    ('S1521', 'src/mirror.ts', '    if (at === from.length) return false;\n', '    if (at === from.length) break;\n', 'test', 'every word left is the dreamer’s, in the order told'),
    ('S1522', 'src/mirror.ts', '    at++;\n  }', '    at = 0;\n  }', 'test', 'every word left is the dreamer’s, in the order told'),
    ('S1523', 'src/mirror.ts', '    .toLowerCase()\n', '', 'test', 'words are compared without capitals or punctuation'),
    ('S1524', 'src/mirror.ts', '      dreams.push(told);\n', '', 'test', 'each recording: its dreams, or itself as spoken'),
    ('S1525', 'src/mirror.ts', 'd.recording === i + 1', 'd.recording === i', 'test', 'each recording: its dreams, or itself as spoken'),
    ('S1530', 'src/texts.ts', "  if (MARK.test(text)) throw new Error('marks');\n", "  if (MARK.test(text) && text === '') throw new Error('marks');\n", 'test', 'a mark left unfilled is refused'),
    ('S1531', 'src/texts.ts', "const night = [read('practice.md'), fillFrame(read('frame.md'), lists)];", "const night = [fillFrame(read('frame.md'), lists), read('practice.md')];", 'test', "the night's instruction: the practice, then the frame filled"),
    ('S1532', 'src/texts.ts', "correction: parts.join(read(preface)),", "correction: parts.join(''),", 'test', 'mirror and correction: their own files, preface put in'),
    ('S1540', 'src/door.ts', "'/correction', '/night']);", "'/correction']);", 'test', 'a night: 200 with the answer, numbers logged'),
    ('S1541', 'src/door.ts', "safeLog('mirrorGiven', [mirrored.dreams.length, mirrored.spoken, mirrored.dropped]);", "safeLog('mirrorGiven', [mirrored.dreams.length]);", 'test', 'a mirror: 200 with the dreams and the call alone'),
    ('S1542', 'src/door.ts', 'return json({ dreams: mirrored.dreams, usage: mirrored.usage });', 'return json(mirrored);', 'test', 'a mirror: 200 with the dreams and the call alone'),
    ('S1543', 'src/door.ts', "safeLog('nightFailed', [failureCode(failure)]);", "safeLog('nightFailed');", 'test', 'a failure: 502 to retry, 422 where hopeless, a code'),
    ('S1544', 'src/door.ts', "safeLog('correctionGiven', [corrected.ops.length, corrected.invalid ? 1 : 0]);", "safeLog('correctionGiven', [corrected.ops.length]);", 'test', 'a correction: 200 with the operations and the words left'),
    ('S1545', 'src/door.ts', "safeLog('nightRefused', [parsed.refused]);", '', 'test', 'a bad request: its status, logged, nothing asked'),
    ('S1580', 'src/mirror.ts', "dropped += wordsIn(told).length - wordsIn(own.join(' ')).length;", 'dropped += 0;', 'test', 'each recording: its dreams, or itself as spoken'),
    ('S1546', 'src/failure-code.ts', 'LASTING.includes(failure.code) ? 422 : 502', 'LASTING.includes(failure.code) ? 502 : 502', 'test', 'what trying again cannot help is 422, anything else 502'),
    ('S1550', 'src/handler.ts', "const live = deployment === 'cohort0' && cohort0.models === 'anthropic';", "const live = cohort0.models === 'anthropic';", 'test', "the testers' server never reaches Anthropic, whatever the setting"),
    ('S1551', 'src/handler.ts', "const live = deployment === 'cohort0' && cohort0.models === 'anthropic';", "const live = deployment === 'cohort0';", 'test', 'Cohort 0, Anthropic off: the stand-ins, nothing sent'),
    ('S1552', 'src/handler.ts', 'mirrorNight(all().mirror, request, ask)', 'mirrorNight(all().correction, request, ask)', 'test', 'Cohort 0: mirror and correction each get their own text'),
    ('S1553', 'src/handler.ts', 'sceneFor(scenery, all().lists)', 'sceneFor(scenery, all().lists) + String(scenery)', 'test', 'a painting: the default scene, BFL’s key, the tagged JPEG'),
    ('S1554', 'src/anthropic.ts', 'export const REQUEST_MS = 240000;', 'export const REQUEST_MS = 50000;', 'test', 'US-only inference, the API version, Anthropic offers two geos'),
    ('S1555', 'src/anthropic.ts', 'export const REQUEST_BYTES_LIMIT = 900000;', 'export const REQUEST_BYTES_LIMIT = 90000;', 'test', 'US-only inference, the API version, Anthropic offers two geos'),
    ('S1560', 'src/models.ts', "night: Object.freeze({ model: 'claude-opus-5-5', effort: 'medium'", "night: Object.freeze({ model: 'claude-sonnet-5-5', effort: 'medium'", 'test', 'the steps and their models: Opus for each (D213)'),
    ('S1561', 'src/models.ts', "if (!validPrice(price)) throw new Error('no-price');", '', 'test', 'no price: the call fails before any request'),
    ('S1562', 'src/models.ts', 'const cost = Math.round(costOf(price, usage));', 'const cost = costOf(price, usage);', 'test', 'a cost is a whole number of millionths'),
    ('S1563', 'src/models.ts', 'if (failure.usage !== undefined) failure.call', 'if (failure.usage !== undefined && failure.code === 0) failure.call', 'test', 'a failure that carries its tokens is counted, with its cost'),
    ('S1570', 'src/painting.ts', "!Object.keys(json).every((k) => k === 'scenery')", 'false', 'test', 'a request holds the setting or nothing, and no other key'),
    ('S1571', 'src/painting.ts', "if (body.length > PAINTING_BODY_LIMIT) return { refused: 413 };", '', 'test', 'a request holds the setting or nothing, and no other key'),
    ('S1572', 'src/painting.ts', 'if (chosen === null) return DEFAULT_SCENE;', "if (chosen === null) return String(sent);", 'test', 'a word off the lists, or half a shape: default'),
    ('S1573', 'src/painting.ts', '`${scene}, ${FRAME}, ${STYLE}`', '`${scene}, ${STYLE}`', 'test', "style and framing are the set's, the default its first scene"),
]


def failed_names(output):
    # The names node:test marks as failed, and the files tsc names.
    names = set()
    for line in output.splitlines():
        if line.startswith('✖ '):
            names.add(line[2:].rsplit(' (', 1)[0])
        elif ': error TS' in line:
            names.add(line.split('(', 1)[0])
    return names


def copy_server():
    # The copy is server/ beside the invented nights, as in the repository:
    # a test reads the app's generated labels beside it.
    parent = tempfile.mkdtemp(prefix='server-mutation-')
    copy = os.path.join(parent, 'server')
    try:
        shutil.copytree(SERVER, copy, dirs_exist_ok=True,
                        ignore=shutil.ignore_patterns('node_modules', 'dist', 'cdk.out'))
        os.symlink(os.path.join(SERVER, 'node_modules'), os.path.join(copy, 'node_modules'))
        os.symlink(os.path.join(os.path.dirname(SERVER), 'fixtures'), os.path.join(parent, 'fixtures'))
        # A test holds the twelve labels to the app's own (the generated words).
        os.makedirs(os.path.join(parent, 'app', 'lib'))
        os.symlink(os.path.join(os.path.dirname(SERVER), 'app', 'lib', 'words'), os.path.join(parent, 'app', 'lib', 'words'))
    except BaseException:
        shutil.rmtree(parent, ignore_errors=True)
        raise
    return copy


def drop_copy(copy):
    shutil.rmtree(os.path.dirname(copy), ignore_errors=True)


# D193 (extends D185): no job relies on anyone watching it. Every row has its
# own limit, three times the unbroken server's test time and never under
# ROW_FLOOR seconds; a row that passes it is a "timeout", counted apart from
# caught and missed, and its whole process group is killed. The job has its
# own, twice its expected time (never under JOB_FLOOR seconds), at which it
# stops itself and says which rows it was on.
ROW_FLOOR = 60
JOB_FLOOR = 120
UNBROKEN_SECONDS = 900
# A row that runs long on its own has its own limit, never under the common one.
ROW_LIMITS = {}


def row_limit(normal):
    return max(ROW_FLOOR, int(math.ceil(3 * normal)))


def run_limited(cmd, cwd, limit):
    # (return code, output), or (None, '') when [limit] seconds pass: the
    # command and everything it started are killed.
    p = subprocess.Popen(cmd, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
                         start_new_session=True)
    try:
        out, _ = p.communicate(timeout=max(limit, 0.1))
        return p.returncode, out
    except subprocess.TimeoutExpired:
        try:
            os.killpg(p.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        p.communicate()
        return None, ''


def unbroken():
    # Seconds the unbroken server's tests took, or None when it fails.
    copy = copy_server()
    try:
        took = 0.0
        for cmd in (['npm', 'run', 'check'], ['npm', 'test']):
            began = time.monotonic()
            code, _ = run_limited(cmd, copy, UNBROKEN_SECONDS)
            if code != 0:
                return None
            took = time.monotonic() - began
        return took
    finally:
        drop_copy(copy)


def unbroken_passes():
    return unbroken() is not None


def run_row(code, path, old, new, what, name, limit=None, deadline=None):
    # 'caught', 'missed', 'timeout' (the row's limit), 'stopped' (the job's
    # deadline came first) or 'not-applied'.
    copy = copy_server()
    try:
        target = os.path.join(copy, path)
        with open(target, encoding='utf-8') as f:
            text = f.read()
        if text.count(old) != 1:
            return 'not-applied'
        with open(target, 'w', encoding='utf-8') as f:
            f.write(text.replace(old, new))
        cmd = ['npm', 'run', 'check'] if what == 'check' else ['npm', 'test']
        allowed = row_limit(0.0) if limit is None else limit
        if deadline is not None:
            allowed = min(allowed, deadline - time.monotonic())
        returned, output = run_limited(cmd, copy, allowed)
        if returned is None:
            return 'stopped' if deadline is not None and time.monotonic() >= deadline - 0.5 else 'timeout'
        caught = returned != 0 and name in failed_names(output)
        return 'caught' if caught else 'missed'
    finally:
        drop_copy(copy)


def chosen(argv):
    # (rows, jobs), or None for a usage the runner refuses.
    rows, jobs, args = ROWS, 1, list(argv)
    while args:
        a = args.pop(0)
        if a == '--rows' and args:
            given = args.pop(0)
            ids = open(given).read().split() if os.path.isfile(given) else given.split(',')
            if any(i not in {r[0] for r in ROWS} for i in ids):
                report('server mutations: refused usage (a row that does not exist)')
                return None
            rows = [r for r in ROWS if r[0] in ids]
        elif a == '--jobs' and args and args[0].isdigit() and int(args[0]) > 0:
            jobs = int(args.pop(0))
        else:
            report('server mutations: refused usage')
            return None
    return rows, jobs


def main(argv=()):
    if not os.path.isdir(os.path.join(SERVER, 'node_modules')):
        report('server mutations: no server/node_modules (the owner installs them)')
        return 2
    picked = chosen(argv)
    if picked is None:
        return 2
    rows, jobs = picked
    normal = unbroken()
    if normal is None:
        report('server mutations: FAILED (the unbroken server fails)')
        return 1
    limit = row_limit(normal)
    deadline = time.monotonic() + max(JOB_FLOOR, 2 * math.ceil(len(rows) / jobs) * normal)

    def work(row):
        if time.monotonic() >= deadline:
            return 'not-run'
        return run_row(*row, limit=max(limit, ROW_LIMITS.get(row[0], 0)), deadline=deadline)

    counts = {}
    stopped = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=jobs) as pool:
        for row, result in zip(rows, pool.map(work, rows)):
            counts[result] = counts.get(result, 0) + 1
            if result == 'stopped':
                stopped.append(row[0])
            report('%s %s: %s' % (row[0], result.replace('-', ' '), row[5]))
    run = sum(n for k, n in counts.items() if k not in ('stopped', 'not-run'))
    caught, timeout = counts.get('caught', 0), counts.get('timeout', 0)
    if stopped or counts.get('not-run'):
        report('server mutations: STOPPED on %s (twice the expected time): ' '%d run, %d caught, %d timeout, %d not run'
               % (', '.join(stopped), run, caught, timeout, counts.get('not-run', 0)))
        return 1
    report('server mutations: %d run, %d caught%s' % (run, caught, ', %d timeout' % timeout if timeout else ''))
    return 0 if caught == len(rows) else 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
