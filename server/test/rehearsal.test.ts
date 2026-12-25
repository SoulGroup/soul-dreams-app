// The rehearsal script (scripts/rehearsal.ts): an invented night through a
// faked server, written as a conversation with its calls. Placeholders and
// invented nights only (R2).
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { keyFrom, main, MAX_ROUNDS, NIGHTS, nightsFrom, rehearse, type Send } from '../scripts/rehearsal.ts';
import { parseMirror } from '../src/mirror.ts';
import { parseNight } from '../src/night.ts';
import { setSink } from '../src/safe-log.ts';

const fixtures = readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8');
const usage = [{ step: 'night', model: 'stand-in', input: 10, output: 20, cacheRead: 30, cacheWrite: 40, cost: 1500 }];
const reads = { kind: 'readings', readings: [{ lens: 3, text: '[r]', standsOn: ['[w]'] }], across: '[across]', back: ['[back]'], images: ['[image]'], scenery: null };

/** A server that asks every time it may, and whose every body our own routes would take. */
function faked(seen: string[]): Send {
  return async (route, body) => {
    const sent = JSON.stringify(body);
    const parsed = route === 'mirror' ? parseMirror(sent) : parseNight(sent);
    assert.ok('request' in parsed, sent);
    const want = (body as { want?: string }).want;
    seen.push(want ?? route);
    const answer = want === 'reply' ? { kind: 'reply', reply: '[reply]' } : want === 'read' ? reads : { kind: 'questions', questions: ['[q]'] };
    const json = route === 'mirror' ? { dreams: (body as { dreams: string[] }).dreams, usage } : { answer, instruction: '', usage };
    return { status: 200, body: json, ms: 2000 };
  };
}

test('the two nights run by default have a script each', () => {
  assert.equal(nightsFrom(fixtures, NIGHTS).length, 2);
  assert.throws(() => nightsFrom(fixtures, ['no-such-night']), { message: 'no-night' });
});

test('a night: the mirror, three rounds, readings, each write replied to', async () => {
  const [one] = nightsFrom(fixtures, ['two-dreams-en']);
  assert.ok(one);
  const seen: string[] = [];
  const done = await rehearse(one.night, one.script, faked(seen));
  assert.equal(MAX_ROUNDS, 3);
  assert.deepEqual(seen, ['mirror', 'ask or read', 'ask or read', 'ask or read', 'read', ...one.script.writes.map(() => 'reply')]);
  assert.equal(done.failed, false);
  assert.equal(done.cost, 1500 * seen.length);
  for (const part of ['## Round 3', '## Artemidorus', '[across]', '1. [back]', '## Reply', '| 2.0 | 10 | 20 |', '| 40 | $0.0015 |']) {
    assert.ok(done.text.includes(part), part);
  }
});

test('a route that fails ends the night, said in its file', async () => {
  const [one] = nightsFrom(fixtures, ['two-dreams-en']);
  assert.ok(one);
  const done = await rehearse(one.night, one.script, async () => ({ status: 502, body: null, ms: 1 }));
  assert.equal(done.failed, true);
  assert.ok(done.text.includes('**The night stopped at its last call.**'));
  assert.ok(done.text.includes('| 1 | mirror |  | 502 |'));
});

test('run whole: the key as a bearer, a file a night', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'rehearsal-'));
  const lines: string[] = [];
  const back = setSink((line) => lines.push(line));
  try {
    const defines = join(folder, 'defines.json');
    writeFileSync(defines, JSON.stringify({ BETA_KEY: 'invented' }));
    const headers: unknown[] = [];
    const fetchFn = (async (_url: string, init: { headers: unknown }) => {
      headers.push(init.headers);
      return new Response('', { status: 502 });
    }) as unknown as typeof fetch;
    const args = ['--server', 'https://example.invalid/', '--defines', defines, '--out', folder];
    assert.equal(await main(args, fetchFn), 1);
    for (const key of NIGHTS) assert.ok(readFileSync(join(folder, `${key}.md`), 'utf8').startsWith(`# ${key}`));
    assert.deepEqual(headers[0], { authorization: 'Bearer invented', 'content-type': 'application/json' });
    assert.deepEqual(lines, ['routeFailed 0', 'routeFailed 1', 'scriptEnd 2 2']);
    assert.equal(await main(['--server', 'x'], fetchFn), 2);
  } finally {
    back();
    rmSync(folder, { recursive: true });
  }
});

test('the key: the define file’s BETA_KEY or nothing', () => {
  assert.equal(keyFrom('{"BETA_KEY":"invented"}'), 'invented');
  for (const text of ['', '{}', '[]', '{"BETA_KEY":""}']) assert.throws(() => keyFrom(text), { message: 'no-key' });
});
