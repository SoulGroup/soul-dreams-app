// The front door (head's message 14; D71; D152; D213): POST / with the beta key
// gets a short-lived Soniox key; /feedback keeps one feedback; /painting paints
// from the setting's words; /mirror, /correction and /night carry a night;
// anything else gets nothing, with one code. It never touches the caller's
// address or another header, and reads a body only after the key (R3, R4).
import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { type DoorDeps, type DoorEvent, makeDoor } from '../src/door.ts';
import { UNLISTED_FAILURE } from '../src/failure-code.ts';
import { ModelFailure } from '../src/models.ts';
import { PaintingFailure } from '../src/painting.ts';
import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from '../src/parameter-names.ts';
import type { CorrectionRequest } from '../src/correction.ts';
import type { MirrorRequest } from '../src/mirror.ts';
import { type NightRequest, standInNight } from '../src/night.ts';
import { setSink } from '../src/safe-log.ts';
import { SonioxFailure } from '../src/soniox.ts';

const KEY = 'Ab0'.repeat(16);
const ZERO = { model: 'claude-opus-5-5', input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 } as const;
const CORRECTION_USAGE = [{ step: 'correction', ...ZERO }] as const;
const MIRROR_USAGE = [{ step: 'mirror', ...ZERO }] as const;
const CORRECTION = { ops: [{ op: 'move', dream: 2, to: 1 }], unapplied: 'left over' } as const;
const PROJECT = 'project-key-in-a-test';
const PAINTED = Buffer.from([0xff, 0xd8, 1, 2, 0xff, 0xd9]);
const BFL = 'invented-bfl-key';
const ISSUED = { key: 'snx_temp_test', expiresAt: '2026-11-13T12:00:00Z' };

let lines: string[] = [];
let restore = (): void => {};
beforeEach(() => {
  lines = [];
  restore = setSink((line) => {
    lines.push(line);
  });
});
afterEach(() => {
  restore();
});

// Not today's date, so a door that took the clock's own day is caught.
const NOW = new Date('2025-12-31T23:30:00Z');

interface Calls {
  read: string[];
  soniox: string[];
  kept: [string, string][];
  painted: [string, unknown][];
  mirrored: MirrorRequest[];
  conversed: NightRequest[];
  corrected: CorrectionRequest[];
}

function deps(over: Partial<DoorDeps> = {}): { deps: DoorDeps; calls: Calls } {
  const calls: Calls = { read: [], soniox: [], kept: [], painted: [], mirrored: [], conversed: [], corrected: [] };
  return {
    calls,
    deps: {
      readParameter: async (name) => {
        calls.read.push(name);
        return name === BETA_KEY_PARAMETER ? KEY : name === BFL_KEY_PARAMETER ? BFL : PROJECT;
      },
      temporaryKey: async (project) => {
        calls.soniox.push(project);
        return ISSUED;
      },
      keepFeedback: async (day, text) => {
        calls.kept.push([day, text]);
      },
      paintNight: async (bflKey, scenery) => {
        calls.painted.push([bflKey, scenery]);
        return { jpeg: PAINTED, cost: 14000 };
      },
      mirrorNight: async (request) => {
        calls.mirrored.push(request);
        return { dreams: request.dreams, spoken: 0, dropped: 2, usage: MIRROR_USAGE };
      },
      correctNight: async (request) => {
        calls.corrected.push(request);
        return { ...CORRECTION, invalid: false, usage: CORRECTION_USAGE };
      },
      converse: async (request) => {
        calls.conversed.push(request);
        return standInNight(request);
      },
      now: () => NOW,
      ...over,
    },
  };
}

// A function URL's event in which everything but the method, the path
// and the authorization header throws when touched; with [body], the body
// and whether it is base64 may be read too.
function event(method: string, path: string, authorization?: string, body?: string, base64 = false): DoorEvent {
  const guard = <T extends object>(target: T, allowed: string[]): T =>
    new Proxy(target, {
      get(t, p) {
        if (typeof p === 'string' && !allowed.includes(p)) throw new Error(`touched ${p}`);
        return Reflect.get(t, p);
      },
    });
  const headers: Record<string, string> = { 'user-agent': 'x', 'x-forwarded-for': '192.0.2.1' };
  if (authorization !== undefined) headers['authorization'] = authorization;
  return guard(
    {
      rawPath: path,
      headers: guard(headers, ['authorization']),
      body: body ?? 'a body',
      isBase64Encoded: base64,
      requestContext: guard({ http: guard({ method, sourceIp: '192.0.2.1' }, ['method']) }, ['http']),
    },
    body === undefined ? ['rawPath', 'headers', 'requestContext'] : ['rawPath', 'headers', 'requestContext', 'body', 'isBase64Encoded'],
  );
}

const feedback = (text: unknown): string => JSON.stringify({ text });

test('the right key: 200 and a short-lived key, one code', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/', `Bearer ${KEY}`));
  assert.deepEqual(reply, {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(ISSUED),
  });
  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER, SONIOX_KEY_PARAMETER]);
  assert.deepEqual(d.calls.soniox, [PROJECT]);
  assert.deepEqual(lines, ['keyIssued']);
});

test('a wrong, missing or misshapen key: 401, Soniox never asked', async () => {
  for (const authorization of [
    `Bearer ${KEY.slice(0, 47)}1`,
    undefined,
    KEY,
    `bearer ${KEY}`,
    `Bearer ${KEY} `,
    'Bearer ',
  ]) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/', authorization)), { statusCode: 401 });
    assert.deepEqual(d.calls.soniox, []);
    assert.deepEqual(lines, ['keyRefused']);
  }
});

test('a misshapen key is refused before anything is read', async () => {
  for (const authorization of [undefined, 'Bearer short', `Bearer ${KEY}-`, KEY]) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/', authorization)), { statusCode: 401 });
    assert.deepEqual(d.calls.read, []);
    assert.deepEqual(lines, ['keyRefused']);
  }
});

test('another method or path: 404, nothing read', async () => {
  for (const [method, path] of [
    ['GET', '/'],
    ['POST', '/x'],
    ['PUT', '/'],
    ['POST', ''],
    ['GET', '/feedback'],
    ['POST', '/feedback/'],
    ['POST', '/Feedback'],
    ['GET', '/painting'],
    ['POST', '/painting/'],
    ['POST', '/paintings'],
    ['GET', '/night'],
    ['POST', '/night/'],
    ['POST', '/nights'],
    ['POST', '/reading'],
    ['POST', '/opening'],
    ['POST', '/reflection'],
    ['POST', '/questions'],
    ['POST', '/kept'],
  ] as const) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event(method, path, `Bearer ${KEY}`)), { statusCode: 404 });
    assert.deepEqual(d.calls.read, []);
    assert.deepEqual(lines, ['notFound']);
  }
});

test('Parameter Store failing: 500 and a code', async () => {
  const d = deps({
    readParameter: async () => {
      throw new Error('invented failure text');
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/', `Bearer ${KEY}`)), { statusCode: 500 });
  assert.deepEqual(lines, ['parameterFailed']);
  const later = deps({
    readParameter: async (name) => {
      if (name === SONIOX_KEY_PARAMETER) throw new Error('invented failure text');
      return KEY;
    },
  });
  lines = [];
  assert.deepEqual(await makeDoor(later.deps)(event('POST', '/', `Bearer ${KEY}`)), { statusCode: 500 });
  assert.deepEqual(lines, ['parameterFailed']);
});

test("Soniox failing: 502 and its status, never its message", async () => {
  for (const [thrown, logged] of [
    [new SonioxFailure(402), 'sonioxKeyFailed 402'],
    [new SonioxFailure(-1), 'sonioxKeyFailed -1'],
    [new Error('invented failure text'), 'sonioxKeyFailed 0'],
  ] as const) {
    const d = deps({
      temporaryKey: async () => {
        throw thrown;
      },
    });
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/', `Bearer ${KEY}`)), { statusCode: 502 });
    assert.deepEqual(lines, [logged]);
  }
});

test('a failure anywhere else: 500 and a code', async () => {
  let first = true;
  restore();
  restore = setSink((line) => {
    if (first) {
      first = false;
      throw new Error('invented failure text');
    }
    lines.push(line);
  });
  assert.deepEqual(await makeDoor(deps().deps)(event('POST', '/', `Bearer ${KEY}`)), { statusCode: 500 });
  assert.deepEqual(lines, ['handlerFailed']);
});

test('feedback: kept under its UTC day, 204, one code', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/feedback', `Bearer ${KEY}`, feedback('The app opens slowly.')));
  assert.deepEqual(reply, { statusCode: 204 });
  assert.deepEqual(d.calls.kept, [['2025-12-31', 'The app opens slowly.']]);
  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
  assert.deepEqual(d.calls.soniox, []);
  assert.deepEqual(lines, ['feedbackKept']);
});

test('feedback: a base64 body is read as its text', async () => {
  const d = deps();
  const body = Buffer.from(feedback('Två rader.'), 'utf8').toString('base64');
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/feedback', `Bearer ${KEY}`, body, true)), { statusCode: 204 });
  assert.deepEqual(d.calls.kept, [['2025-12-31', 'Två rader.']]);
});

test('feedback: a bad key refused before the body is read', async () => {
  for (const authorization of [`Bearer ${KEY.slice(0, 47)}1`, undefined, 'Bearer short']) {
    const d = deps();
    lines = [];
    // A body that throws when read: the key is checked first.
    const e = event('POST', '/feedback', authorization);
    assert.deepEqual(await makeDoor(d.deps)(e), { statusCode: 401 });
    assert.deepEqual(d.calls.kept, []);
    assert.deepEqual(lines, ['keyRefused']);
  }
});

test('feedback: refused, nothing kept, its status logged', async () => {
  for (const [body, status] of [
    ['', 400],
    [feedback(' \n '), 400],
    ['not json', 400],
    [JSON.stringify({ text: 'a', day: '2026-11-24' }), 400],
    [feedback('a'.repeat(2001)), 413],
  ] as const) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/feedback', `Bearer ${KEY}`, body)), { statusCode: status });
    assert.deepEqual(d.calls.kept, []);
    assert.deepEqual(lines, [`feedbackRefused ${status}`]);
  }
});

test('feedback: the store failing: 502 and a code', async () => {
  const d = deps({
    keepFeedback: async () => {
      throw new Error('invented failure text');
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/feedback', `Bearer ${KEY}`, feedback('The app opens slowly.'))), {
    statusCode: 502,
  });
  assert.deepEqual(lines, ['feedbackFailed']);
});

test('feedback: Parameter Store failing: 500, nothing kept', async () => {
  const d = deps({
    readParameter: async () => {
      throw new Error('invented failure text');
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/feedback', `Bearer ${KEY}`, feedback('a'))), { statusCode: 500 });
  assert.deepEqual(d.calls.kept, []);
  assert.deepEqual(lines, ['parameterFailed']);
});

const post = (d: ReturnType<typeof deps>, path: string, body: string, base64 = false) =>
  makeDoor(d.deps)(event('POST', path, `Bearer ${KEY}`, body, base64));
const ok = (body: unknown) => ({ statusCode: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

const NIGHT = JSON.stringify({ lang: 'sv', dreams: ['Ett hus vid vattnet.'], returning: [], said: [], want: 'ask or read' });
const MIRROR = JSON.stringify({ lang: 'sv', dreams: ['Ett hus vid vattnet.'] });
const CORRECT = JSON.stringify({ lang: 'sv', dreams: ['Ett hus vid vattnet.'], utterance: 'Det var rött.' });

test('a night: 200 with the answer, numbers logged', async () => {
  const d = deps();
  const reply = await post(d, '/night', NIGHT);
  assert.deepEqual(reply, ok(standInNight(d.calls.conversed[0] as NightRequest)));
  assert.equal(d.calls.conversed[0]?.want, 'ask or read');
  assert.deepEqual(lines, ['nightGiven 0 0 3']);
});

test('a mirror: 200 with the dreams and the call alone', async () => {
  const d = deps();
  assert.deepEqual(await post(d, '/mirror', MIRROR), ok({ dreams: ['Ett hus vid vattnet.'], usage: MIRROR_USAGE }));
  assert.deepEqual(lines, ['mirrorGiven 1 0 2']);
});

test('a correction: 200 with the operations and the words left', async () => {
  const d = deps();
  assert.deepEqual(await post(d, '/correction', CORRECT), ok({ ops: CORRECTION.ops, unapplied: CORRECTION.unapplied, usage: CORRECTION_USAGE }));
  assert.equal(d.calls.corrected[0]?.utterance, 'Det var rött.');
  assert.deepEqual(lines, ['correctionGiven 1 0']);
});

const ROUTES = [
  ['/night', NIGHT, 'converse', 'nightRefused', 'nightFailed'],
  ['/mirror', MIRROR, 'mirrorNight', 'mirrorRefused', 'mirrorFailed'],
  ['/correction', CORRECT, 'correctNight', 'correctionRefused', 'correctionFailed'],
] as const;

test('a base64 body is read as its text', async () => {
  for (const [path, body] of ROUTES) {
    assert.equal((await post(deps(), path, Buffer.from(body, 'utf8').toString('base64'), true)).statusCode, 200, path);
  }
});

test('a bad key: refused before the body is read, nothing asked', async () => {
  for (const [path] of ROUTES) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', path, 'Bearer short')), { statusCode: 401 });
    assert.deepEqual([d.calls.conversed, d.calls.mirrored, d.calls.corrected], [[], [], []]);
    assert.deepEqual(lines, ['keyRefused']);
  }
});

test('a bad request: its status, logged, nothing asked', async () => {
  for (const [path, , , refused] of ROUTES) {
    const d = deps();
    lines = [];
    assert.deepEqual(await post(d, path, '{}'), { statusCode: 400 });
    assert.deepEqual([d.calls.conversed, d.calls.mirrored, d.calls.corrected], [[], [], []]);
    assert.deepEqual(lines, [`${refused} 400`]);
  }
});

test('a failure: 502 to retry, 422 where hopeless, a code', async () => {
  for (const [path, body, dep, , failed] of ROUTES) {
    for (const [thrown, status, code] of [
      [new ModelFailure(529), 502, 529],
      [new ModelFailure(-2), 502, -2],
      [new ModelFailure(401), 422, 401],
      [new Error('invented failure text'), 502, UNLISTED_FAILURE],
    ] as const) {
      const d = deps({
        [dep]: async () => {
          throw thrown;
        },
      });
      lines = [];
      assert.deepEqual(await post(d, path, body), { statusCode: status });
      assert.deepEqual(lines, [`${failed} ${code}`]);
    }
  }
});

test('a painting: the JPEG as base64, its cost, the setting', async () => {
  const d = deps();
  const reply = await post(d, '/painting', JSON.stringify({ scenery: { mood: '[m]' } }));
  assert.deepEqual(reply, {
    statusCode: 200,
    headers: { 'content-type': 'image/jpeg' },
    body: PAINTED.toString('base64'),
    isBase64Encoded: true,
  });
  assert.deepEqual(d.calls.painted, [[BFL, { mood: '[m]' }]]);
  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER, BFL_KEY_PARAMETER]);
  assert.deepEqual(lines, ['paintingGiven 14000']);
});

test('a painting: a bad key refused before the body is read', async () => {
  const d = deps();
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/painting', 'Bearer short')), { statusCode: 401 });
  assert.deepEqual(d.calls.painted, []);
});

test('a painting: a body with anything else is refused', async () => {
  const d = deps();
  assert.deepEqual(await post(d, '/painting', '{"dreams":[]}'), { statusCode: 400 });
  assert.deepEqual(d.calls.painted, []);
  assert.deepEqual(lines, ['paintingRefused 400']);
});

test('a painting failing: 502 and its code, never its message', async () => {
  for (const [thrown, logged] of [
    [new PaintingFailure(-4), 'paintingFailed -4'],
    [new Error('invented failure text'), 'paintingFailed -7'],
  ] as const) {
    const d = deps({
      paintNight: async () => {
        throw thrown;
      },
    });
    lines = [];
    assert.deepEqual(await post(d, '/painting', '{}'), { statusCode: 502 });
    assert.deepEqual(lines, [logged]);
  }
});

test('a painting: Parameter Store failing: 500, nothing painted', async () => {
  const d = deps({
    readParameter: async (name) => {
      if (name === BFL_KEY_PARAMETER) throw new Error('invented failure text');
      return KEY;
    },
  });
  assert.deepEqual(await post(d, '/painting', '{}'), { statusCode: 500 });
  assert.deepEqual(d.calls.painted, []);
  assert.deepEqual(lines, ['parameterFailed']);
});
