// The front door (head's message 14; D71; D152; head's message 33): POST /
// with the beta key gets a short-lived Soniox key; POST /feedback with it
// keeps one feedback; POST /reading with it reads one night; POST /painting
// with it paints one night's picture from nothing of the night (D162);
// anything else gets nothing, with one code. It never touches the caller's
// address or another header, and reads a body only for feedback, a reading
// and a painting, after the key (R3, R4).
import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { type DoorDeps, type DoorEvent, makeDoor } from '../src/door.ts';
import { BUILD_FAILURES, UNLISTED_FAILURE } from '../src/failure-code.ts';
import { ModelFailure } from '../src/models.ts';
import { PaintingFailure } from '../src/painting.ts';
import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from '../src/parameter-names.ts';
import type { CorrectionRequest } from '../src/correction.ts';
import type { MirrorRequest, OpeningRequest } from '../src/opening.ts';
import type { KeptLongerRequest } from '../src/kept-longer.ts';
import type { QuestionsRequest } from '../src/questions-live.ts';
import type { ReflectionRequest } from '../src/reflection.ts';
import { type ReadingRequest, STAND_IN_BAND, STAND_IN_READINGS } from '../src/reading.ts';

// The stand-in's one call, as the readings step reports it.
const USAGE = [{ step: 'readings', model: 'stand-in', input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 }] as const;
import { setSink } from '../src/safe-log.ts';
import { SonioxFailure } from '../src/soniox.ts';

const KEY = 'Ab0'.repeat(16);
const ZERO = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 };
const CORRECTION_USAGE = [{ step: 'correction', model: 'stand-in-correction', ...ZERO }] as const;
const MIRROR_USAGE = [{ step: 'mirror', model: 'stand-in-mirror', ...ZERO }] as const;
const SPLITS = [{ recording: 1, starts: ['A field'] }];
const OPENING_USAGE = [{ step: 'opening', model: 'stand-in-opening', ...ZERO }] as const;
const NEXT = { kind: 'round', line: null, image: null, questions: [{ kind: 'detail', question: '[STAND-IN · question 1]' }], acknowledgement: null } as const;
const CORRECTION = { ops: [{ op: 'move', dream: 2, to: 1 }], unapplied: 'left over' } as const;
const REFLECTION_USAGE = [{ step: 'reflection', model: 'stand-in-reflection', ...ZERO }] as const;
const REFLECTION = { text: '[STAND-IN · reflection 2]', quotes: [] };
const QUESTIONS = ['[q1]', '[q2]', '[q3]'] as const;
const QUESTIONS_USAGE = [{ step: 'V', model: 'claude-sonnet-5-5', ...ZERO }] as const;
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
  nights: ReadingRequest[];
  painted: string[];
  mirrored: MirrorRequest[];
  opened: OpeningRequest[];
  reflected: ReflectionRequest[];
  questioned: QuestionsRequest[];
  judged: KeptLongerRequest[];
  corrected: CorrectionRequest[];
}

function deps(over: Partial<DoorDeps> = {}): { deps: DoorDeps; calls: Calls } {
  const calls: Calls = { read: [], soniox: [], kept: [], nights: [], painted: [], mirrored: [], opened: [], reflected: [], questioned: [], judged: [], corrected: [] };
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
      readNight: async (request) => {
        calls.nights.push(request);
        return { readings: STAND_IN_READINGS, band: STAND_IN_BAND, usage: USAGE };
      },
      paintNight: async (bflKey) => {
        calls.painted.push(bflKey);
        return { jpeg: PAINTED, cost: 14000 };
      },
      mirrorNight: async (request) => {
        calls.mirrored.push(request);
        return { dreams: request.dreams, splits: SPLITS, usage: MIRROR_USAGE };
      },
      openNight: async (request) => {
        calls.opened.push(request);
        return { next: NEXT, usage: OPENING_USAGE };
      },
      correctNight: async (request) => {
        calls.corrected.push(request);
        return { ...CORRECTION, invalid: false, usage: CORRECTION_USAGE };
      },
      reflectNight: async (request) => {
        calls.reflected.push(request);
        return { reflection: REFLECTION, usage: REFLECTION_USAGE };
      },
      questionNight: async (request) => {
        calls.questioned.push(request);
        return { questions: QUESTIONS, usage: QUESTIONS_USAGE };
      },
      keptNight: async (request) => {
        calls.judged.push(request);
        return { ids: ['s1'], usage: QUESTIONS_USAGE };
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
    ['GET', '/reading'],
    ['POST', '/reading/'],
    ['POST', '/readings'],
    ['GET', '/painting'],
    ['POST', '/painting/'],
    ['POST', '/paintings'],
    ['GET', '/reflection'],
    ['POST', '/reflection/'],
    ['POST', '/reflections'],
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

const night = JSON.stringify({ lang: 'sv', dreams: ['Ett hus vid vattnet.'], kept: [] });

test('a reading: 200, the readings and band, the night as sent', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/reading', `Bearer ${KEY}`, night));
  assert.deepEqual(reply, {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ readings: STAND_IN_READINGS, band: STAND_IN_BAND, usage: USAGE }),
  });
  assert.deepEqual(d.calls.nights, [{ lang: 'sv', dreams: ['Ett hus vid vattnet.'], kept: [] }]);
  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
  assert.deepEqual(d.calls.soniox, []);
  assert.deepEqual(d.calls.kept, []);
  assert.deepEqual(lines, ['readingGiven 3']);
});

test('a reading: a base64 body is read as its text', async () => {
  const d = deps();
  const body = Buffer.from(night, 'utf8').toString('base64');
  assert.equal((await makeDoor(d.deps)(event('POST', '/reading', `Bearer ${KEY}`, body, true))).statusCode, 200);
  assert.deepEqual(d.calls.nights[0]?.dreams, ['Ett hus vid vattnet.']);
});

test('a reading: a bad key refused before the body is read', async () => {
  for (const authorization of [`Bearer ${KEY.slice(0, 47)}1`, undefined, 'Bearer short']) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/reading', authorization)), { statusCode: 401 });
    assert.deepEqual(d.calls.nights, []);
    assert.deepEqual(lines, ['keyRefused']);
  }
});

test('a reading: refused, nothing read, its status logged', async () => {
  for (const [body, status] of [
    ['', 400],
    [JSON.stringify({ lang: 'en', dreams: [] }), 400],
    [JSON.stringify({ lang: 'en', dreams: ['a'], id: 'x' }), 400],
    [JSON.stringify({ lang: 'en', dreams: ['a'.repeat(262144)] }), 413],
  ] as const) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/reading', `Bearer ${KEY}`, body)), { statusCode: status });
    assert.deepEqual(d.calls.nights, []);
    assert.deepEqual(lines, [`readingRefused ${status}`]);
  }
});

test('a reading: the model failing: 502 and a code', async () => {
  const d = deps({
    readNight: async () => {
      throw new Error('invented failure text');
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/reading', `Bearer ${KEY}`, night)), { statusCode: 502 });
  assert.deepEqual(lines, ['readingFailed ' + UNLISTED_FAILURE]);
});

test('a failing route says why, by code', async () => {
  const routes: [string, string, keyof DoorDeps][] = [
    ['/mirror', 'mirrorFailed', 'mirrorNight'],
    ['/opening', 'openingFailed', 'openNight'],
    ['/reading', 'readingFailed', 'readNight'],
    ['/reflection', 'reflectionFailed', 'reflectNight'],
  ];
  const bodies: Record<string, string> = { '/mirror': dreams, '/opening': asked, '/reading': night, '/reflection': JSON.stringify(handOver) };
  for (const [path, line, dep] of routes) {
    for (const [failure, code] of [
      [new ModelFailure(-3), -3],
      [new Error(BUILD_FAILURES[2]), 10002],
    ] as const) {
      lines.length = 0;
      const d = deps({
        [dep]: async () => {
          throw failure;
        },
      } as Partial<DoorDeps>);
      const reply = await makeDoor(d.deps)(event('POST', path, `Bearer ${KEY}`, bodies[path] as string));
      assert.equal(reply.statusCode, 502, path);
      assert.deepEqual(lines, [`${line} ${code}`], path);
    }
  }
});

test('a reading: Parameter Store failing: 500, nothing read', async () => {
  const d = deps({
    readParameter: async () => {
      throw new Error('invented failure text');
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/reading', `Bearer ${KEY}`, night)), { statusCode: 500 });
  assert.deepEqual(d.calls.nights, []);
  assert.deepEqual(lines, ['parameterFailed']);
});

test('a painting: 200, the JPEG as base64, its cost, nothing sent', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/painting', `Bearer ${KEY}`, '{}'));
  assert.deepEqual(reply, {
    statusCode: 200,
    headers: { 'content-type': 'image/jpeg' },
    body: PAINTED.toString('base64'),
    isBase64Encoded: true,
  });
  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER, BFL_KEY_PARAMETER]);
  assert.deepEqual(d.calls.painted, [BFL]);
  assert.deepEqual(lines, ['paintingGiven 14000']);
});

test('a painting: a bad key refused before the body is read', async () => {
  for (const authorization of [undefined, `Bearer ${KEY.slice(0, 47)}1`]) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/painting', authorization)), { statusCode: 401 });
    assert.deepEqual(d.calls.painted, []);
  }
});

test('a painting: a body that holds anything is refused', async () => {
  for (const [body, status] of [
    ['{"dreams":["a"]}', 400],
    ['', 400],
    [`{${' '.repeat(80)}}`, 413],
  ] as const) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/painting', `Bearer ${KEY}`, body)), { statusCode: status });
    assert.deepEqual(d.calls.painted, []);
    assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
    assert.deepEqual(lines, [`paintingRefused ${status}`]);
  }
});

test('a painting failing: 502 and its code, never its message', async () => {
  for (const [failure, code] of [
    [new PaintingFailure(-2), -2],
    [new PaintingFailure(402), 402],
    [new Error('invented failure text'), -7],
  ] as const) {
    const d = deps({
      paintNight: async () => {
        throw failure;
      },
    });
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/painting', `Bearer ${KEY}`, '{}')), { statusCode: 502 });
    assert.deepEqual(lines, [`paintingFailed ${code}`]);
  }
});

test("a painting: Parameter Store failing: 500, nothing painted", async () => {
  const d = deps({
    readParameter: async (name) => {
      if (name === BFL_KEY_PARAMETER) throw new Error('invented failure text');
      return KEY;
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/painting', `Bearer ${KEY}`, '{}')), { statusCode: 500 });
  assert.deepEqual(d.calls.painted, []);
  assert.deepEqual(lines, ['parameterFailed']);
});

// The mirror and the opening (D164): the night as sent, to their steps;
// 200 with the answer and its calls; numbers alone logged (R3).
const dreams = JSON.stringify({ lang: 'en', dreams: ['A red door.', 'A field.'] });
const turns = [{ kind: 'round', questions: [{ n: 1, kind: 'detail', question: '[q]' }], acknowledgement: null, answer: 'The door.' }];
const asked = JSON.stringify({ lang: 'en', dreams: ['A red door.'], turns });

test('a mirror: 200, the dreams, the splits, its calls, its count', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, dreams));
  assert.deepEqual(reply, {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ dreams: ['A red door.', 'A field.'], splits: SPLITS, usage: MIRROR_USAGE }),
  });
  assert.deepEqual(d.calls.mirrored, [{ lang: 'en', dreams: ['A red door.', 'A field.'] }]);
  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
  assert.deepEqual([d.calls.nights, d.calls.opened, d.calls.painted], [[], [], []]);
  assert.deepEqual(lines, ['mirrorGiven 2']);
});

test('a mirror with no splits: the answer leaves the key out', async () => {
  const d = deps({ mirrorNight: async (request) => ({ dreams: request.dreams, splits: [], usage: MIRROR_USAGE }) });
  const reply = await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, dreams));
  assert.equal(reply.body, JSON.stringify({ dreams: ['A red door.', 'A field.'], usage: MIRROR_USAGE }));
});

test('a mirror: a bad key refused before the body is read', async () => {
  const d = deps();
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/mirror', 'Bearer short')), { statusCode: 401 });
  assert.deepEqual(d.calls.mirrored, []);
  assert.deepEqual(lines, ['keyRefused']);
});

test('a mirror: refused, nothing mirrored, its status logged', async () => {
  for (const [body, status] of [['', 400], [JSON.stringify({ lang: 'en', dreams: ['a'.repeat(262144)] }), 413]] as const) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, body)), { statusCode: status });
    assert.deepEqual(d.calls.mirrored, []);
    assert.deepEqual(lines, [`mirrorRefused ${status}`]);
  }
});

test('a mirror: the model failing: 502 and a code', async () => {
  const d = deps({
    mirrorNight: async () => {
      throw new Error('invented failure text');
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, dreams)), { statusCode: 502 });
  assert.deepEqual(lines, ['mirrorFailed ' + UNLISTED_FAILURE]);
});

test('an opening: 200, the next turn, its calls, two numbers', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/opening', `Bearer ${KEY}`, asked));
  assert.deepEqual(reply, {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ next: NEXT, usage: OPENING_USAGE }),
  });
  assert.deepEqual(d.calls.opened, [{ lang: 'en', dreams: ['A red door.'], turns, kept: [] }]);
  assert.deepEqual([d.calls.nights, d.calls.mirrored], [[], []]);
  assert.deepEqual(lines, ['openingGiven 1 0']);
});

test('an opening: a bad key refused before the body is read', async () => {
  const d = deps();
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/opening', undefined)), { statusCode: 401 });
  assert.deepEqual(d.calls.opened, []);
  assert.deepEqual(lines, ['keyRefused']);
});

test('an opening: refused, nothing asked, its status logged', async () => {
  const late = JSON.stringify({ lang: 'en', dreams: ['a'], turns: [{ ...turns[0], kind: 'asking' }] });
  for (const [body, status] of [[late, 400], [JSON.stringify({ lang: 'en', dreams: ['a'.repeat(262144)], turns: [] }), 413]] as const) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/opening', `Bearer ${KEY}`, body)), { statusCode: status });
    assert.deepEqual(d.calls.opened, []);
    assert.deepEqual(lines, [`openingRefused ${status}`]);
  }
});

test('an opening: the model failing: 502 and a code', async () => {
  const d = deps({
    openNight: async () => {
      throw new Error('invented failure text');
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/opening', `Bearer ${KEY}`, asked)), { statusCode: 502 });
  assert.deepEqual(lines, ['openingFailed ' + UNLISTED_FAILURE]);
});

// The close's reflection (D171; Q1): one hand-over, its whitelist alone,
// to the reflection step; 200 with the reflection or null and its calls;
// the count already given logged, never a word (R3).
const handOver = { lang: 'en', read: false, dreams: ['[d0]'], writes: ['[w0]'], from: 0, quoted: [], given: 1, inventory: [] };

test('a reflection: 200, the reflection, its calls, given logged', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/reflection', `Bearer ${KEY}`, JSON.stringify(handOver)));
  assert.deepEqual(reply, {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ reflection: REFLECTION, left_out: false, usage: REFLECTION_USAGE }),
  });
  assert.deepEqual(d.calls.reflected, [handOver]);
  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
  assert.deepEqual([d.calls.nights, d.calls.opened, d.calls.mirrored], [[], [], []]);
  assert.deepEqual(lines, ['reflectionGiven 1']);
});

// The reflective questions (messages 66 and 73): one read night's whitelisted request, to V; 200 with the questions or null, and the calls.
const askedFor = {
  lang: 'en',
  dreams: ['[d0]'],
  readings: [{ lens: 0, text: '[r0]', kind: 'reading' }],
  writes: ['[w0]'],
  reflection: '[reflection]',
};
const QUESTIONS_REQUEST = { ...askedFor, turns: [], inventory: [], returning: [], groundingOffered: false, kept: [] };

test('questions: 200, the questions, its calls, a count logged', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/questions', `Bearer ${KEY}`, JSON.stringify(askedFor)));
  assert.deepEqual(reply, {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ questions: QUESTIONS, usage: QUESTIONS_USAGE }),
  });
  assert.deepEqual(d.calls.questioned, [QUESTIONS_REQUEST]);
  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
  assert.deepEqual([d.calls.nights, d.calls.opened, d.calls.mirrored, d.calls.reflected], [[], [], [], []]);
  assert.deepEqual(lines, ['questionsGiven 1']);
});

test('questions: grounding, kept words and what was offered pass through', async () => {
  const kept = [{ text: 'An invented kept line.', date: '3 December' }];
  const seen: unknown[] = [];
  const d = deps({ questionNight: async (request) => (seen.push(request), { questions: QUESTIONS, grounding: true, usage: QUESTIONS_USAGE }) });
  const body = { ...askedFor, grounding_offered: true, kept };
  const reply = await makeDoor(d.deps)(event('POST', '/questions', `Bearer ${KEY}`, JSON.stringify(body)));
  assert.equal(reply.body, JSON.stringify({ questions: QUESTIONS, grounding: true, usage: QUESTIONS_USAGE }), 'grounding returned');
  assert.deepEqual(seen, [{ ...QUESTIONS_REQUEST, groundingOffered: true, kept }]);
  const none = deps({ questionNight: async () => ({ questions: QUESTIONS, grounding: false, usage: QUESTIONS_USAGE }) });
  const unmarked = await makeDoor(none.deps)(event('POST', '/questions', `Bearer ${KEY}`, JSON.stringify(askedFor)));
  assert.equal(JSON.parse(unmarked.body ?? '').grounding, false, 'false is returned too');
});

test('a reflection: the grounding flag returned on a read night', async () => {
  const read = { lang: 'en', read: true, dreams: ['[d0]'], readings: [{ lens: 0, text: '[r0]', kind: 'reading' }], marks: [], responses: [], writes: ['[w0]'], from: 0, quoted: [], inventory: [], grounding_due: true };
  for (const flag of [true, false]) {
    const seen: { groundingDue?: boolean }[] = [];
    const d = deps({ reflectNight: async (request) => (seen.push(request as { groundingDue?: boolean }), { reflection: REFLECTION, grounding: flag, usage: REFLECTION_USAGE }) });
    const reply = await makeDoor(d.deps)(event('POST', '/reflection', `Bearer ${KEY}`, JSON.stringify(read)));
    assert.deepEqual(JSON.parse(reply.body ?? ''), { reflection: REFLECTION, left_out: false, grounding: flag, usage: REFLECTION_USAGE });
    assert.equal(seen[0]?.groundingDue, true, 'grounding_due reaches the reflection');
  }
});

test('questions: none after two tries: 200 with null', async () => {
  const d = deps({ questionNight: async () => ({ questions: null, usage: QUESTIONS_USAGE }) });
  const reply = await makeDoor(d.deps)(event('POST', '/questions', `Bearer ${KEY}`, JSON.stringify(askedFor)));
  assert.equal(reply.statusCode, 200);
  assert.equal(reply.body, JSON.stringify({ questions: null, usage: QUESTIONS_USAGE }));
  assert.deepEqual(lines, ['questionsGiven 0']);
});

test('questions: a bad key refused before the body is read', async () => {
  const d = deps();
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/questions', 'Bearer short')), { statusCode: 401 });
  assert.deepEqual(d.calls.questioned, []);
  assert.deepEqual(lines, ['keyRefused']);
});

test('questions: refused, nothing composed, its status logged', async () => {
  for (const [body, status] of [
    [JSON.stringify({ ...askedFor, series: null }), 400],
    [JSON.stringify({ ...askedFor, grounding_offered: 'yes' }), 400],
    [JSON.stringify({ ...askedFor, readings: [] }), 400],
    [JSON.stringify({ ...askedFor, account: 'an earlier night' }), 400],
    ['', 400],
    [JSON.stringify({ ...askedFor, writes: ['x'.repeat(262144)] }), 413],
  ] as const) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/questions', `Bearer ${KEY}`, body)), { statusCode: status });
    assert.deepEqual(d.calls.questioned, []);
    assert.deepEqual(lines, [`questionsRefused ${status}`]);
  }
});

test('questions: the model failing: 502 and a code', async () => {
  const d = deps({
    questionNight: async () => {
      throw new Error('invented failure text');
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/questions', `Bearer ${KEY}`, JSON.stringify(askedFor))), { statusCode: 502 });
  assert.deepEqual(lines, ['questionsFailed ' + UNLISTED_FAILURE]);
});

// Z, the kept-longer choice (head's message 72): the sentences not yet judged, to Z; the ids to keep, and the calls.
const JUDGE = { sentences: [{ id: 's1', date: '3 December', text: 'An invented lasting fact.' }] };

test('kept: 200, the ids, the calls, how many came logged', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/kept', `Bearer ${KEY}`, JSON.stringify(JUDGE)));
  assert.deepEqual(reply, { statusCode: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ids: ['s1'], usage: QUESTIONS_USAGE }) });
  assert.deepEqual(d.calls.judged, [JUDGE]);
  assert.deepEqual(lines, ['keptGiven 1']);
});

test('kept: a bad key, a bad ' + 'body and a failing model are refused', async () => {
  const d = deps();
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/kept', 'Bearer short')), { statusCode: 401 });
  for (const [body, status] of [['', 400], [JSON.stringify({ ...JUDGE, lang: 'en' }), 400], [JSON.stringify({ sentences: [{ ...JUDGE.sentences[0], text: 'x'.repeat(262144) }] }), 413]] as const) {
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/kept', `Bearer ${KEY}`, body)), { statusCode: status });
    assert.deepEqual(lines, [`keptRefused ${status}`]);
  }
  assert.deepEqual(d.calls.judged, []);
  const failing = deps({ keptNight: async () => { throw new Error('invented failure text'); } });
  lines = [];
  assert.deepEqual(await makeDoor(failing.deps)(event('POST', '/kept', `Bearer ${KEY}`, JSON.stringify(JUDGE))), { statusCode: 502 });
  assert.deepEqual(lines, ['keptFailed ' + UNLISTED_FAILURE]);
});

test('a reflection: the empty case is null', async () => {
  const d = deps({ reflectNight: async () => ({ reflection: null, usage: REFLECTION_USAGE }) });
  const reply = await makeDoor(d.deps)(event('POST', '/reflection', `Bearer ${KEY}`, JSON.stringify(handOver)));
  assert.equal(reply.body, JSON.stringify({ reflection: null, left_out: false, usage: REFLECTION_USAGE }));
});

// D197: a reflection left out after its second try is told from the empty case, so the phone shows nothing for it.
test('a reflection: one left out says so', async () => {
  const d = deps({ reflectNight: async () => ({ reflection: null, leftOut: true, usage: REFLECTION_USAGE }) });
  const reply = await makeDoor(d.deps)(event('POST', '/reflection', `Bearer ${KEY}`, JSON.stringify(handOver)));
  assert.equal(reply.body, JSON.stringify({ reflection: null, left_out: true, usage: REFLECTION_USAGE }));
});

test('a reflection: a bad key refused before the body is read', async () => {
  const d = deps();
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/reflection', 'Bearer short')), { statusCode: 401 });
  assert.deepEqual(d.calls.reflected, []);
  assert.deepEqual(lines, ['keyRefused']);
});

test('a reflection: refused, nothing reflected, its status logged', async () => {
  for (const [body, status] of [
    [JSON.stringify({ ...handOver, waking: '[w]' }), 400],
    [JSON.stringify({ ...handOver, given: 3 }), 400],
    [JSON.stringify({ ...handOver, writes: ['x'.repeat(262144)] }), 413],
  ] as const) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/reflection', `Bearer ${KEY}`, body)), { statusCode: status });
    assert.deepEqual(d.calls.reflected, []);
    assert.deepEqual(lines, [`reflectionRefused ${status}`]);
  }
});

test('a reflection: the model failing: 502 and a code', async () => {
  const d = deps({
    reflectNight: async () => {
      throw new Error('invented failure text');
    },
  });
  const reply = await makeDoor(d.deps)(event('POST', '/reflection', `Bearer ${KEY}`, JSON.stringify(handOver)));
  assert.deepEqual(reply, { statusCode: 502 });
  assert.deepEqual(lines, ['reflectionFailed ' + UNLISTED_FAILURE]);
});

// The correction (step B; head's message 42): the dreams as shown and what
// the dreamer said, to the mirror's step; 200 with the operations, what was
// not placed and the call; numbers alone logged (R3).
const said = JSON.stringify({ lang: 'en', dreams: ['A red door.', 'A field.'], utterance: 'It was a fox.' });

test('a correction: 200, its operations, what is left, its call', async () => {
  const d = deps();
  const reply = await makeDoor(d.deps)(event('POST', '/correction', `Bearer ${KEY}`, said));
  assert.deepEqual(reply, {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ops: CORRECTION.ops, unapplied: 'left over', usage: CORRECTION_USAGE }),
  });
  assert.deepEqual(d.calls.corrected, [{ lang: 'en', dreams: ['A red door.', 'A field.'], utterance: 'It was a fox.' }]);
  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
  assert.deepEqual([d.calls.nights, d.calls.opened, d.calls.mirrored, d.calls.painted], [[], [], [], []]);
  assert.deepEqual(lines, ['correctionGiven 1 0']);
});

test('a correction that failed whole: no ops, a one', async () => {
  const d = deps({ correctNight: async (request) => ({ ops: [], unapplied: request.utterance, invalid: true, usage: CORRECTION_USAGE }) });
  const reply = await makeDoor(d.deps)(event('POST', '/correction', `Bearer ${KEY}`, said));
  assert.equal(reply.body, JSON.stringify({ ops: [], unapplied: 'It was a fox.', usage: CORRECTION_USAGE }));
  assert.deepEqual(lines, ['correctionGiven 0 1']);
});

test('a correction: a bad key refused before the body is read', async () => {
  const d = deps();
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/correction', 'Bearer short')), { statusCode: 401 });
  assert.deepEqual(d.calls.corrected, []);
  assert.deepEqual(lines, ['keyRefused']);
});

test('a correction: a wrong key refused too', async () => {
  const d = deps();
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/correction', `Bearer ${'Cd1'.repeat(16)}`, said)), {
    statusCode: 401,
  });
  assert.deepEqual(d.calls.corrected, []);
  assert.deepEqual(lines, ['keyRefused']);
});

test('a correction: refused, nothing corrected, its status logged', async () => {
  const over = JSON.stringify({ lang: 'en', dreams: ['a'], utterance: 'a'.repeat(262144) });
  for (const [body, status] of [['', 400], [JSON.stringify({ lang: 'en', dreams: ['a'] }), 400], [over, 413]] as const) {
    const d = deps();
    lines = [];
    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/correction', `Bearer ${KEY}`, body)), { statusCode: status });
    assert.deepEqual(d.calls.corrected, []);
    assert.deepEqual(lines, [`correctionRefused ${status}`]);
  }
});

test('a correction: the model failing: 502 and a code', async () => {
  const d = deps({
    correctNight: async () => {
      throw new Error('invented failure text');
    },
  });
  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/correction', `Bearer ${KEY}`, said)), { statusCode: 502 });
  assert.deepEqual(lines, ['correctionFailed ' + UNLISTED_FAILURE]);
});

test('a correction: only a POST is answered', async () => {
  const d = deps();
  assert.deepEqual(await makeDoor(d.deps)(event('GET', '/correction', `Bearer ${KEY}`, said)), { statusCode: 404 });
  assert.deepEqual(lines, ['notFound']);
});

// D180: each deployment answers to its own beta key.
test("the door reads its own deployment's beta key", async () => {
  const d = deps({
    betaKeyParameter: '/souldreams/cohort0/beta-key',
    readParameter: async (name) => {
      d.calls.read.push(name);
      return name === '/souldreams/cohort0/beta-key' ? KEY : PROJECT;
    },
  });
  assert.equal((await makeDoor(d.deps)(event('POST', '/', `Bearer ${KEY}`))).statusCode, 200);
  assert.deepEqual(d.calls.read, ['/souldreams/cohort0/beta-key', SONIOX_KEY_PARAMETER]);
});

// The orchestration (Tasks 8, 9, 11): the mirror's lines and the opening's
// state go out only where composed; a state comes back as given or is refused.
test('composed: lines, state, kind and why-line go out as made', async () => {
  const lines6 = { MP21: '[MP21]' };
  const state = { images: null, shape: null, judged: [], stop: null, chosen: null };
  const reading = { lens: 2, text: '[text]', kind: 'decline' as const, why: '[why]' };
  const given: unknown[] = [];
  const d = deps({
    mirrorNight: async () => ({ dreams: ['a'], splits: [], usage: [], lines: lines6 }),
    openNight: async (request) => {
      given.push(request.state);
      return { next: { kind: 'readings' }, usage: [], state };
    },
    readNight: async (request) => {
      given.push(request.state);
      return { readings: [reading], band: { press: null, series: null }, usage: [] };
    },
  });
  const door = makeDoor(d.deps);
  const mirror = await door(event('POST', '/mirror', `Bearer ${KEY}`, JSON.stringify({ lang: 'en', dreams: ['a'] })));
  assert.deepEqual(JSON.parse(mirror.body ?? '').lines, lines6);
  const opened = await door(event('POST', '/opening', `Bearer ${KEY}`, JSON.stringify({ lang: 'en', dreams: ['a'], turns: [], state })));
  assert.deepEqual(JSON.parse(opened.body ?? '').state, state);

  const read = await door(event('POST', '/reading', `Bearer ${KEY}`, JSON.stringify({ lang: 'en', dreams: ['a'], state, seed: 7 })));
  assert.deepEqual(JSON.parse(read.body ?? '').readings, [reading]);
  assert.deepEqual(given, [state, state]);
});

test('a state or a seed not whole: 400, nothing asked', async () => {
  const d = deps();
  const door = makeDoor(d.deps);
  for (const path of ['/opening', '/reading']) {
    const body = { lang: 'en', dreams: ['a'], turns: [], state: { images: 1 } };
    assert.equal((await door(event('POST', path, `Bearer ${KEY}`, JSON.stringify(body)))).statusCode, 400);
  }
  for (const path of ['/opening', '/reading']) {
    for (const seed of [-1, 2 ** 32, 1.5, '7']) {
      const body = { lang: 'en', dreams: ['a'], turns: [], seed };
      assert.equal((await door(event('POST', path, `Bearer ${KEY}`, JSON.stringify(body)))).statusCode, 400, `${path} ${seed}`);
    }
  }
  assert.deepEqual([d.calls.opened, d.calls.nights], [[], []]);
});
