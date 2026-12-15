// The Dev diagnosis (head's message 58 item 3): which of N-check's clauses each rejected reading broke, and
// whether the exact check or the model check refused it, as counts. Invented placeholders only (R2); a fake door.
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { main } from '../scripts/run.ts';
import { setSink } from '../src/safe-log.ts';
import { clauseOf, clausesOf, localFetch, mixedTable, refusalsFile, Tally } from '../scripts/diagnose.ts';
import { readTable } from '../src/steps-table.ts';

const text = [
  'You check. Answer whether it:',
  ' asks the dreamer anything, with or without a mark;',
  ' speaks in hypotheticals; praises the dream.',
  ' It also fails if it states its own fit;',
  ' or says more than one paragraph.',
  ' It also fails if it apologises.\n\nOUTPUT. {}',
].join('');

test('the clauses of N-check, in the order the file lists them', () => {
  assert.deepEqual(clausesOf(text), [
    'asks the dreamer anything, with or without a mark',
    'speaks in hypotheticals',
    'praises the dream',
    'states its own fit',
    'or says more than one paragraph',
    'apologises',
  ]);
  assert.deepEqual(clausesOf('nothing here'), []);
});

test('a named rule is found by its words, else none', () => {
  const clauses = clausesOf(text);
  assert.equal(clauseOf(clauses, 'speaks in hypotheticals'), 1);
  assert.equal(clauseOf(clauses, 'It speaks in hypotheticals or rests on what was not told'), 1);
  assert.equal(clauseOf(clauses, 'praises the dream'), 2);
  assert.equal(clauseOf(clauses, 'a rule that is not there'), -1);
  assert.equal(clauseOf(clauses, ''), -1);
});

test('the tally holds counts, never a rule or a word', () => {
  const t = new Tally(clausesOf(text));
  t.hear({ check: 'exact', broken: ['paragraph_without_its_span'] });
  t.hear({ check: 'exact', broken: ['paragraph_without_its_span'] });
  t.hear({ check: 'N-check', broken: ['praises the dream', 'a rule that is not there'] });
  t.hear({ check: 'N-check', broken: [] });
  const out = t.flush();
  assert.deepEqual(out, { exact: 2, exactBy: { paragraph_without_its_span: 2 }, nCheck: 2, nCheckBy: { '2': 1, none: 1, unnamed: 1 } });
  assert.deepEqual(t.flush(), { exact: 0, exactBy: {}, nCheck: 0, nCheckBy: {} }, 'flushed: it starts again');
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
  // B alone is the table as deployed: the provisional N-check on Opus (D197), every other check as filed.
  const deployed = mixedTable(real, 'B');
  assert.equal(deployed.find((e) => e.id === 'N-check')?.setups.B.model, 'claude-opus-5-5');
  assert.equal(deployed.find((e) => e.id === 'U-check')?.setups.B.model, 'claude-opus-5-5');
  const others = (t: typeof real) => t.filter((e) => e.id !== 'N-check' && e.id !== 'U-check');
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

// Head's message 60 item 2: the refusals of N-check kept apart from the counts, for the Model Work export.
const at = { index: 2, attempt: 1, entry: { label: 'L1', fit: 'some', image: { word: 'w', dream: 1 }, evidence: ['e'], needs: [] }, reading: 'r text' };

test('an N-check refusal is kept with its clause', () => {
  const t = new Tally(['first clause', 'second clause here']);
  t.hear({ check: 'exact', broken: ['code'], at });
  t.hear({ check: 'N-check', broken: ['second clause here', 'a rule not in the list'] });
  t.hear({ check: 'N-check', broken: ['second clause here', 'a rule not in the list'], at });
  t.hear({ check: 'N-check', broken: [], at: { ...at, attempt: 0 } });
  const kept = t.flushRefusals();
  assert.equal(kept.length, 2);
  assert.deepEqual(kept[0], {
    index: 2,
    attempt: 1,
    entry: at.entry,
    reading: 'r text',
    cited: ['second clause here', 'a rule not in the list'],
    clauses: [{ place: 1, text: 'second clause here' }, { place: null, text: null }],
  });
  assert.deepEqual(kept[1]?.cited, []);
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
