// The night's personal painting (D143, D145, D146, D123; D162), against a
// fake of BFL's API: no key, no network. The key and every address are
// invented; the scene is the default one.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BFL_API_URL } from '../src/hosts.ts';
import { aiTagged, jpegSize } from '../src/jpeg.ts';
import {
  type BflReply,
  type BflSend,
  type Clock,
  DEFAULT_SCENE,
  fetchSend,
  FRAME,
  GIVE_UP_MS,
  MILLIONTHS_PER_CREDIT,
  PAINTING_BODY_LIMIT,
  PAINTING_BYTES_LIMIT,
  PAINTING_MODEL,
  PAINTING_SIZE,
  PaintingFailure,
  paint,
  paintNight,
  parsePainting,
  promptOf,
  sceneFor,
  STYLE,
} from '../src/painting.ts';
import { readTexts } from '../src/texts.ts';
import { STYLE as TRIAL_STYLE } from '../trial/measure.ts';
import { FRAME as TRIAL_FRAME, SCENES } from '../trial/scenes.ts';
import { fakeJpeg, segment } from './curated-fakes.ts';

const KEY = 'invented-key-0123456789';
const POLLING = 'https://api.eu.bfl.ai/v1/get_result?id=n';
const IMAGE = 'https://delivery-eu1.bfl.ai/n.jpeg';
const JPEG = fakeJpeg(PAINTING_SIZE.width, PAINTING_SIZE.height);

interface Seen {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: Record<string, unknown> | undefined;
}

interface Options {
  post?: number;
  statuses?: readonly string[];
  polling?: unknown;
  sample?: unknown;
  cost?: unknown;
  image?: Buffer;
  imageStatus?: number;
  throws?: 'post' | 'poll' | 'image';
  pollStatus?: number;
}

// Every request takes 500 ms; each poll answers the next status, the last
// one again and again.
function fake(options: Options = {}): { send: BflSend; seen: Seen[]; clock: Clock } {
  let t = 0;
  let polls = 0;
  const seen: Seen[] = [];
  const reply = (status: number, json: unknown, bytes?: Buffer): BflReply => ({
    status,
    json: async () => json,
    bytes: async () => bytes ?? Buffer.alloc(0),
  });
  const statuses = options.statuses ?? ['Pending', 'Ready'];
  const send: BflSend = async (url, init) => {
    t += 500;
    seen.push({
      method: init.method,
      url,
      headers: init.headers,
      body: init.body === undefined ? undefined : (JSON.parse(init.body) as Record<string, unknown>),
    });
    if (url.startsWith(BFL_API_URL) && init.method === 'POST') {
      if (options.throws === 'post') throw new Error('invented network failure');
      return reply(options.post ?? 200, {
        id: 'n',
        polling_url: 'polling' in options ? options.polling : POLLING,
        cost: 'cost' in options ? options.cost : 1.5,
      });
    }
    if (url === POLLING) {
      if (options.throws === 'poll') throw new Error('invented network failure');
      const status = statuses[Math.min(polls, statuses.length - 1)];
      polls += 1;
      return reply(options.pollStatus ?? 200, { status, result: { sample: 'sample' in options ? options.sample : IMAGE } });
    }
    if (options.throws === 'image') throw new Error('invented network failure');
    return reply(options.imageStatus ?? 200, null, options.image ?? JPEG);
  };
  return {
    send,
    seen,
    clock: {
      now: () => t,
      sleep: async (ms) => {
        t += ms;
      },
    },
  };
}

async function failsWith(promise: Promise<unknown>, code: number): Promise<void> {
  await assert.rejects(promise, (e) => e instanceof PaintingFailure && e.code === code);
}

test("style and framing are the set's, the default its first scene", () => {
  assert.equal(PAINTING_MODEL, 'flux-2-klein-4b');
  assert.equal(STYLE, TRIAL_STYLE);
  assert.equal(FRAME, TRIAL_FRAME);
  assert.equal(DEFAULT_SCENE, SCENES[0]);
  assert.equal(promptOf('a calm sea'), `a calm sea, ${FRAME}, ${STYLE}`);
  assert.deepEqual(PAINTING_SIZE, { width: 1280, height: 960 });
});

const lists = readTexts(new URL('../instructions/', import.meta.url)).lists;
const chosen = {
  landscape: lists.landscape[0] as string,
  light: lists.light[0] as string,
  weather: lists.weather[0] as string,
  colour: [lists.colour[0] as string, lists.colour[1] as string],
  mood: lists.mood[0] as string,
};

test('a request holds the setting or nothing, and no other key', () => {
  assert.deepEqual(parsePainting('{}'), { scenery: null });
  assert.deepEqual(parsePainting(JSON.stringify({ scenery: chosen })), { scenery: chosen });
  for (const body of ['', 'x', '[]', 'null', '1', '{"dreams":["a"]}', '{"a":1}']) {
    assert.deepEqual(parsePainting(body), { refused: 400 }, body);
  }
  assert.deepEqual(parsePainting(`{${' '.repeat(PAINTING_BODY_LIMIT)}}`), { refused: 413 });
});

test("the scene is the lists' own words, in order", () => {
  const words = [chosen.landscape, chosen.light, chosen.weather, ...chosen.colour, chosen.mood];
  assert.equal(sceneFor(chosen, lists), words.join(', '));
});

test('a word off the lists, or half a shape: default', () => {
  for (const sent of [
    null,
    'a calm sea',
    { ...chosen, landscape: 'a house on fire' },
    { ...chosen, mood: 3 },
    { ...chosen, colour: [] },
    { ...chosen, colour: [...chosen.colour, chosen.colour[0]] },
    { ...chosen, colour: 'blue' },
    { ...chosen, extra: 'x' },
  ]) {
    assert.equal(sceneFor(sent, lists), DEFAULT_SCENE, JSON.stringify(sent));
  }
});

test('a painting: the request, the polling, the tagged JPEG, the credits', async () => {
  const f = fake();
  const made = await paint(f.send, KEY, f.clock, 'a calm sea');
  assert.equal(made.credits, 1.5);
  assert.deepEqual(jpegSize(made.jpeg), PAINTING_SIZE);
  assert.ok(aiTagged(made.jpeg));
  assert.equal(aiTagged(JPEG), false);
  assert.deepEqual(f.seen, [
    {
      method: 'POST',
      url: `${BFL_API_URL}/flux-2-klein-4b`,
      headers: { 'x-key': KEY, 'Content-Type': 'application/json' },
      body: { prompt: promptOf('a calm sea'), width: 1280, height: 960, output_format: 'jpeg' },
    },
    { method: 'GET', url: POLLING, headers: { 'x-key': KEY }, body: undefined },
    { method: 'GET', url: POLLING, headers: { 'x-key': KEY }, body: undefined },
    { method: 'GET', url: IMAGE, headers: {}, body: undefined },
  ]);
});

test("BFL's statuses: refused, moderated, failed, no answer", async () => {
  let f = fake({ post: 402 });
  await failsWith(paint(f.send, KEY, f.clock, 'a'), 402);
  f = fake({ pollStatus: 500 });
  await failsWith(paint(f.send, KEY, f.clock, 'a'), 500);
  f = fake({ imageStatus: 404 });
  await failsWith(paint(f.send, KEY, f.clock, 'a'), 404);
  for (const status of ['Request Moderated', 'Content Moderated']) {
    f = fake({ statuses: [status] });
    await failsWith(paint(f.send, KEY, f.clock, 'a'), -2);
  }
  for (const status of ['Error', 'Task not found', undefined]) {
    f = fake({ statuses: [status as string] });
    await failsWith(paint(f.send, KEY, f.clock, 'a'), -3);
  }
  for (const where of ['post', 'poll', 'image'] as const) {
    f = fake({ throws: where });
    await failsWith(paint(f.send, KEY, f.clock, 'a'), 0);
  }
});

test('no image within its time: it gives up, and stops polling', async () => {
  const f = fake({ statuses: ['Pending'] });
  await failsWith(paint(f.send, KEY, f.clock, 'a'), -4);
  assert.ok(f.clock.now() <= GIVE_UP_MS + 1500);
  assert.ok(f.seen.length > 10);
});

test("the key goes only to BFL's hosts, over https", async () => {
  for (const polling of ['http://api.eu.bfl.ai/x', 'https://bfl.ai.example/x', 'not a url', 7, undefined]) {
    const f = fake({ polling });
    await failsWith(paint(f.send, KEY, f.clock, 'a'), -1);
    assert.equal(f.seen.length, 1);
  }
  for (const sample of ['http://delivery-eu1.bfl.ai/n', 'https://example.com/n', 7]) {
    const f = fake({ sample });
    await failsWith(paint(f.send, KEY, f.clock, 'a'), -1);
    assert.equal(f.seen.at(-1)?.url, POLLING);
  }
});

test("a cost that is no number: fails before polling", async () => {
  for (const cost of ['1.5', -1, Number.NaN, undefined]) {
    const f = fake({ cost });
    await failsWith(paint(f.send, KEY, f.clock, 'a'), -1);
    assert.equal(f.seen.length, 1);
  }
});

test('an image not as asked fails: size, kind, weight, a packet', async () => {
  const xmp = segment(0xe1, Buffer.from('http://ns.adobe.com/xap/1.0/\0<x/>', 'latin1'));
  const heavy = Buffer.concat([JPEG.subarray(0, JPEG.length - 2), Buffer.alloc(PAINTING_BYTES_LIMIT), JPEG.subarray(-2)]);
  for (const image of [
    fakeJpeg(1024, 1024),
    Buffer.from([0x89, 0x50, 0x4e, 0x47]),
    heavy,
    fakeJpeg(1280, 960, { extra: [xmp] }),
  ]) {
    const f = fake({ image });
    await failsWith(paint(f.send, KEY, f.clock, 'a'), -5);
  }
});

test('a night: its scene painted, the cost in millionths', async () => {
  const painted: string[] = [];
  const made = await paintNight('a calm sea', async (scene) => {
    painted.push(scene);
    return { jpeg: JPEG, credits: 1.4 };
  });
  assert.deepEqual(painted, ['a calm sea']);
  assert.deepEqual(made, { jpeg: JPEG, cost: 14000 });
  assert.equal(MILLIONTHS_PER_CREDIT, 10000);
});

test('a redirect is never followed, so the key stays put', async () => {
  const real = globalThis.fetch;
  const seen: (RequestInit | undefined)[] = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    seen.push(init);
    return new Response('{}', { status: 200 });
  }) as typeof fetch;
  try {
    await fetchSend(POLLING, { method: 'GET', headers: { 'x-key': KEY } });
  } finally {
    globalThis.fetch = real;
  }
  assert.equal(seen.length, 1);
  assert.equal(seen[0]?.redirect, 'error');
});
