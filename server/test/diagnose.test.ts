// The Dev diagnosis (head's message 58 item 3; message 63): which of N-check's rules, by id, each rejected reading broke, and
// whether the exact check or the model check refused it, as counts. Invented placeholders only (R2); a fake door.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { main } from '../scripts/run.ts';
import { readingObserver } from '../src/reading-live.ts';
import { setSink } from '../src/safe-log.ts';
import { localFetch, mixedTable, refusalsFile, retrying, Tally } from '../scripts/diagnose.ts';
import { readTable } from '../src/steps-table.ts';

const CLAUSES = { N1: 'first clause', N2: 'second clause here', N3: 'praises the dream' };

test('the tally holds counts by id and code, no words', () => {
  const t = new Tally(CLAUSES);
  t.hear({ check: 'exact', broken: ['grounding_span_not_in_its_dream'] });
  t.hear({ check: 'exact', broken: ['grounding_span_not_in_its_dream'] });
  t.hear({ check: 'N-check', broken: ['N3', 'N9'] });
  t.hear({ check: 'N-check', broken: [] });
  t.hear({ check: 'P-exact', broken: ['grounding_in_one_dream'] });
  t.hear({ check: 'P-check', broken: ['P7', 'P1'] });
  t.hear({ check: 'P-check', broken: ['P7'] });
  const out = t.flush();
  assert.deepEqual(out, {
    exact: 2,
    exactBy: { grounding_span_not_in_its_dream: 2 },
    nCheck: 2,
    nCheckBy: { N3: 1, N9: 1, unnamed: 1 },
    pExact: 1,
    pExactBy: { grounding_in_one_dream: 1 },
    pCheck: 2,
    pCheckBy: { P7: 2, P1: 1 },
  });
  assert.deepEqual(t.flush(), { exact: 0, exactBy: {}, nCheck: 0, nCheckBy: {}, pExact: 0, pExactBy: {}, pCheck: 0, pCheckBy: {} }, 'flushed: it starts again');
  assert.match(JSON.stringify(out), /^[\u0000-\u007f]*$/);
});

test('the door is reached by a fetch of its own', async () => {
  const seen: unknown[] = [];
  const door = async (event: { rawPath: string; headers: Record<string, string>; body?: string; requestContext: { http: { method: string } } }) => {
    seen.push([event.rawPath, event.headers['authorization'], event.body, event.requestContext.http.method]);
    return { statusCode: 200, body: '{"ok":1}' };
  };
  const reply = await localFetch(door)('https://door.invalid/reading', { method: 'POST', headers: { authorization: 'Bearer k' }, body: '{"a":1}' });
  assert.deepEqual(seen, [['/reading', 'Bearer k', '{"a":1}', 'POST']]);
  assert.equal(reply.status, 200);
  assert.equal(await reply.text(), '{"ok":1}');
});

test("setup A's checks on B's composers: only checks change", () => {
  const real = readTable(new URL('../instructions/', import.meta.url));
  const mixed = mixedTable(real, 'A');
  assert.equal(mixed.length, real.length);
  for (const [i, e] of real.entries()) {
    const m = mixed[i]!;
    assert.deepEqual(m.setups.A, e.setups.A);
    assert.deepEqual(m.setups.B, e.role === 'check' ? e.setups.A : e.setups.B, e.id);
  }
  assert.ok(real.some((e) => e.role === 'check' && JSON.stringify(e.setups.A) !== JSON.stringify(e.setups.B)), 'the two setups differ for a check');
  // B alone is the table as deployed: N-check (Opus as filed), the provisional U-check and P-check on Opus (D198,
  // message 63), every other check as filed.
  const deployed = mixedTable(real, 'B');
  assert.equal(deployed.find((e) => e.id === 'N-check')?.setups.B.model, 'claude-opus-5-5');
  assert.equal(deployed.find((e) => e.id === 'U-check')?.setups.B.model, 'claude-opus-5-5');
  assert.equal(deployed.find((e) => e.id === 'P-check')?.setups.B.model, 'claude-opus-5-5');
  assert.equal(deployed.find((e) => e.id === 'U-unread-check')?.setups.B.model, 'claude-haiku-5-5');
  const others = (t: typeof real) => t.filter((e) => !['U-check', 'P-check'].includes(e.id));
  assert.deepEqual(others(deployed), others(real));
  assert.equal(deployed.find((e) => e.id === 'K-check')?.setups.B.model, 'claude-haiku-5-5');
});

// The runner, end to end in this process with a fake Anthropic: the build's own files are found (a first run
// failed at once on every night, the mirror reading a folder that is not there) and the model is reached.
test('the diagnosis reaches the model for a night', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'diagnose-'));
  const defines = join(dir, 'defines.json');
  writeFileSync(defines, JSON.stringify({ BETA_KEY: 'A'.repeat(48) }));
  const lines: string[] = [];
  const restore = setSink((line) => lines.push(line));
  let sent = 0;
  const reply = { status: 200, json: async () => ({ stop_reason: 'end_turn', content: [{ type: 'text', text: '{}' }], usage: { input_tokens: 1, output_tokens: 1 } }) };
  try {
    await main(['diagnose', '--live', '--defines', defines, '--out', join(dir, 'out'), '--nights', 'two-dreams-en'], {
      anthropicSend: async () => {
        sent++;
        return reply as never;
      },
      readKey: async () => 'invented-key',
    });
  } finally {
    restore();
  }
  assert.ok(sent > 0, 'the model was reached');
  assert.equal(lines.some((l) => l === 'mirrorFailed 9999'), false, lines.join('|'));
});

// A diagnosis that stopped printed only "exit 1": its own lines went into the night's files and none to the screen.
test('the diagnosis says why it stops', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'diagnose-'));
  const defines = join(dir, 'defines.json');
  writeFileSync(defines, JSON.stringify({ BETA_KEY: 'A'.repeat(48) }));
  const lines: string[] = [];
  const restore = setSink((line) => lines.push(line));
  const reply = { status: 200, json: async () => ({ stop_reason: 'end_turn', content: [{ type: 'text', text: '{}' }], usage: { input_tokens: 1, output_tokens: 1 } }) };
  let code: number;
  try {
    code = await main(['diagnose', '--live', '--defines', defines, '--out', join(dir, 'out'), '--nights', 'two-dreams-en'], {
      anthropicSend: async () => reply as never,
      readKey: async () => 'invented-key',
    });
  } finally {
    restore();
  }
  assert.equal(code, 1);
  assert.ok(lines.some((l) => /^routeFailed \d+ \d+ 502$/.test(l)), lines.join('|'));
  assert.ok(lines.includes('scriptEnd 1 1'), lines.join('|'));
  assert.equal(lines.some((l) => l.startsWith('scriptStep') || l.startsWith('modelUsage')), false, 'the night files hold the rest');
});

// Head's message 63 (item 7): the diagnosis's own connection to the model. A run of six nights once failed five at the
// mirror within a second, and the night files held nothing to say why: a night that stops now keeps its lines and
// counts, and a connection error on the way to the model is tried once more, its kind counted.
test('a night that stops keeps its lines and counts', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'diagnose-'));
  const defines = join(dir, 'defines.json');
  writeFileSync(defines, JSON.stringify({ BETA_KEY: 'A'.repeat(48) }));
  const restore = setSink(() => undefined);
  const reply = { status: 200, json: async () => ({ stop_reason: 'end_turn', content: [{ type: 'text', text: '{}' }], usage: { input_tokens: 1, output_tokens: 1 } }) };
  try {
    await main(['diagnose', '--live', '--defines', defines, '--out', join(dir, 'out'), '--nights', 'two-dreams-en,one-dream-sv'], { anthropicSend: async () => reply as never, readKey: async () => 'invented-key' });
  } finally {
    restore();
  }
  for (const night of ['two-dreams-en', 'one-dream-sv']) {
    const read = (name: string) => JSON.parse(readFileSync(join(dir, 'out', night, `${name}.json`), 'utf8')) as Record<string, unknown>;
    const diagnosis = read('diagnosis');
    const log = diagnosis['log'] as string[];
    assert.ok(log.some((l) => /^mirrorFailed -?\d+$/.test(l)), `${night}: ${log.join('|')}`);
    assert.deepEqual(read('refusals')['refusals'], []);
    assert.deepEqual(diagnosis['connectionErrors'], {});
  }
  // Each night's lines are its own: the second night's file does not hold the first's.
  const second = (JSON.parse(readFileSync(join(dir, 'out', 'one-dream-sv', 'diagnosis.json'), 'utf8')) as { log: string[] }).log;
  assert.equal(second.filter((l) => l.startsWith('mirrorFailed')).length, 1);
});

const CONNECT = () => Object.assign(new TypeError('fetch failed'), { cause: { code: 'UND_ERR_CONNECT_TIMEOUT' } });
const init = { method: 'POST' as const, headers: {}, body: '{}', signal: new AbortController().signal };
const answered = { status: 200, json: async () => ({}) };

test('a connection error is tried once more, by kind', async () => {
  const kinds: string[] = [];
  const waited: number[] = [];
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  let calls = 0;
  try {
    const send = retrying(
      async () => {
        calls++;
        if (calls === 1) throw CONNECT();
        return answered;
      },
      async (ms) => void waited.push(ms),
      (k) => kinds.push(k),
    );
    assert.equal((await send('https://x.invalid', init)).status, 200);
  } finally {
    restore();
  }
  assert.equal(calls, 2);
  assert.deepEqual(waited, [5000]);
  assert.deepEqual(kinds, ['TypeError UND_ERR_CONNECT_TIMEOUT']);
  assert.deepEqual(lines, ['connectionRetry 4']);
});

test('a second error, an answer or another error: no retry', async () => {
  const kinds: string[] = [];
  const nothing = async (): Promise<void> => undefined;
  let calls = 0;
  const twice = retrying(async () => (calls++, Promise.reject(CONNECT())), nothing, (k) => kinds.push(k));
  await assert.rejects(twice('u', init), /fetch failed/);
  assert.equal(calls, 2, 'one more try, no more');
  assert.deepEqual(kinds, ['TypeError UND_ERR_CONNECT_TIMEOUT', 'TypeError UND_ERR_CONNECT_TIMEOUT']);
  let refused = 0;
  const status = retrying(async () => (refused++, { status: 400, json: async () => ({}) }), nothing, (k) => kinds.push(k));
  assert.equal((await status('u', init)).status, 400);
  assert.equal(refused, 1);
  let other = 0;
  const unknown = retrying(async () => (other++, Promise.reject(new Error('invented'))), nothing, (k) => kinds.push(k));
  await assert.rejects(unknown('u', init), /invented/);
  assert.equal(other, 1);
  assert.equal(kinds.at(-1), 'Error');
});

// Head's message 60 item 2: the refusals of N-check kept apart from the counts, for the Model Work export.
const at = { index: 2, attempt: 1, entry: { label: 'L1', fit: 'some', image: { word: 'w', dream: 1 }, evidence: ['e'], needs: [] }, reading: 'r text' };

test('an N-check refusal is kept with its ids, reasons and clauses', () => {
  const t = new Tally(CLAUSES);
  t.hear({ check: 'exact', broken: ['code'], at });
  t.hear({ check: 'N-check', broken: ['N2', 'N9'] });
  t.hear({ check: 'N-check', broken: ['N2', 'N9'], cited: [{ id: 'N2', reason: 'a reason' }, { id: 'N9', reason: 'another' }], at });
  t.hear({ check: 'N-check', broken: [], at: { ...at, attempt: 0 } });
  const kept = t.flushRefusals();
  assert.equal(kept.length, 2);
  assert.deepEqual(kept[0], {
    index: 2,
    attempt: 1,
    entry: at.entry,
    reading: 'r text',
    cited: [{ id: 'N2', reason: 'a reason' }, { id: 'N9', reason: 'another' }],
    clauses: [{ id: 'N2', text: 'second clause here' }, { id: 'N9', text: null }],
  });
  assert.deepEqual(kept[1]?.cited, []);
  assert.deepEqual(kept[1]?.clauses, []);
  assert.deepEqual(t.flushRefusals(), []);
  assert.equal(t.flush().nCheck, 3, 'the counts are as before');
});

test('the refusals file names the night and the model', () => {
  const file = refusalsFile({ night: 'two-dreams-en', dreams: ['a', 'b'], model: 'claude-opus-5-5', checks: 'B', refusals: [] });
  assert.deepEqual(Object.keys(file).sort(), ['checks', 'dreamsDigest', 'model', 'night', 'refusals']);
  assert.equal(file.night, 'two-dreams-en');
  assert.match(file.dreamsDigest, /^[0-9a-f]{64}$/);
  assert.notEqual(file.dreamsDigest, refusalsFile({ night: 'two-dreams-en', dreams: ['a', 'c'], model: 'claude-opus-5-5', checks: 'B', refusals: [] }).dreamsDigest);
});

// The runner on one invented night end to end, against a fake model that answers every request with the smallest
// answer its schema allows: the night goes through every route, and the diagnosis's own glue writes its three files
// (a first run crashed at once, and the export then found no folder).
type Schema = Record<string, unknown>;
const smallest = (s: Schema): unknown => {
  if (Array.isArray(s['anyOf'])) return smallest((s['anyOf'] as Schema[])[0] as Schema);
  if (Array.isArray(s['enum'])) return (s['enum'] as unknown[])[0];
  switch (s['type']) {
    case 'object':
      return Object.fromEntries(Object.entries(s['properties'] as Record<string, Schema>).map(([k, v]) => [k, smallest(v)]));
    case 'array':
      return [];
    case 'string':
      return 'x';
    case 'integer':
      return 0;
    case 'boolean':
      return false;
    default:
      return null;
  }
};

test('the diagnosis writes its three files, and the export reads them', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'diagnose-'));
  const defines = join(dir, 'defines.json');
  writeFileSync(defines, JSON.stringify({ BETA_KEY: 'A'.repeat(48) }));
  const out = join(dir, 'diag');
  const restore = setSink(() => undefined);
  let asked = 0;
  let code: number;
  try {
    code = await main(['diagnose', '--live', '--defines', defines, '--out', out, '--nights', 'two-dreams-en'], {
      anthropicSend: async (_url, init) => {
        // The reading chain's own refusals are held by its tests; here one is heard by the glue's own observer.
        if (asked++ === 0) {
          readingObserver.current?.({
            check: 'N-check',
            broken: ['N1'],
            cited: [{ id: 'N1', reason: 'a reason' }],
            at: { index: 1, attempt: 0, entry: { label: 'L1', fit: 'some', image: null, evidence: ['e'], needs: [] }, reading: 'a refused reading' },
          });
        }
        const schema = (JSON.parse(init.body) as { output_config: { format?: { schema: Schema } } }).output_config.format?.schema;
        const text = JSON.stringify(schema === undefined ? {} : smallest(schema));
        const usage = { input_tokens: 1, output_tokens: 1, inference_geo: 'us' };
        return { status: 200, json: async () => ({ stop_reason: 'end_turn', content: [{ type: 'text', text }], usage }) };
      },
      readKey: async () => 'invented-key',
    });
  } finally {
    restore();
  }
  assert.equal(code, 0);
  const night = join(out, 'two-dreams-en');
  const read = (name: string) => JSON.parse(readFileSync(join(night, `${name}.json`), 'utf8')) as Record<string, unknown>;
  const diagnosis = read('diagnosis');
  assert.equal(diagnosis['checks'], 'B');
  assert.equal(diagnosis['nCheck'], 1, 'the refusal heard is counted');
  assert.ok(Array.isArray(diagnosis['log']) && diagnosis['log'].length > 0, 'the reading route\'s log lines');
  const close = read('close-log');
  assert.ok(Array.isArray(close['log']) && close['log'].some((l) => /^reflection/.test(String(l))), 'the close route\'s log lines');
  const refusals = read('refusals');
  assert.equal(refusals['night'], 'two-dreams-en');
  assert.equal(refusals['model'], 'claude-opus-5-5');
  assert.deepEqual((refusals['refusals'] as { reading: string }[]).map((r) => r.reading), ['a refused reading']);
  // The export reads that folder and carries the refusal with its night's account.
  const file = join(dir, 'for-model-work.json');
  assert.equal(await main(['export', '--from', out, '--out', file]), 0);
  const exported = JSON.parse(readFileSync(file, 'utf8')) as { nightsRun: number; nights: { key: string; refused: { reading: string }[] }[] };
  assert.equal(exported.nightsRun, 1);
  assert.deepEqual(exported.nights.map((n) => [n.key, n.refused.map((r) => r.reading)]), [['two-dreams-en', ['a refused reading']]]);
});

// Run as a program, as the owner runs it: the entry point starts the run while the file is still being read, so a
// constant declared below it is not yet there. The network is cut, so the night stops at its first route.
test('the script run as a program says why it stops', () => {
  const dir = mkdtempSync(join(tmpdir(), 'diagnose-'));
  const defines = join(dir, 'defines.json');
  writeFileSync(defines, JSON.stringify({ BETA_KEY: 'A'.repeat(48) }));
  const cut = 'data:text/javascript,globalThis.fetch=async()=>{throw new Error("cut")}';
  const run = spawnSync(
    process.execPath,
    ['--import', cut, new URL('../scripts/run.ts', import.meta.url).pathname, 'diagnose', '--live', '--defines', defines, '--out', join(dir, 'out'), '--nights', 'two-dreams-en'],
    { encoding: 'utf8', timeout: 60000, env: { PATH: process.env['PATH'] ?? '', HOME: dir } },
  );
  const said = `${run.stdout}${run.stderr}`;
  assert.doesNotMatch(said, /ReferenceError/, said);
  assert.equal(run.status, 1, said);
  assert.match(said, /^routeFailed \d+ \d+ \d+$/m, said);
  assert.match(said, /^scriptEnd 1 1$/m, said);
});
