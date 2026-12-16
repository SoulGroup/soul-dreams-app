// Head's message 60 item 2: the export for Model Work's worker. Invented nights only (R2): it reads the refusals
// files the diagnosis wrote, one in each night's folder, checks each against the fixtures, and writes one file.
// Placeholders here; no model, no network.
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { refusalsFile } from '../scripts/diagnose.ts';
import { exportRefusals } from '../scripts/export-model-work.ts';
import type { NightFixture } from '../scripts/night.ts';
import { main } from '../scripts/run.ts';

const fixtures: NightFixture[] = [
  { key: 'n-one', lang: 'en', dreams: ['alpha beta', 'gamma'] },
  { key: 'n-two', lang: 'sv', dreams: ['delta'] },
];
const refusal = {
  index: 1,
  attempt: 0,
  entry: { label: 'L1', fit: 'some', image: { word: 'w', dream: 1 }, evidence: ['e'], needs: [] },
  reading: 'a refused reading',
  cited: [{ id: 'N3', reason: 'a reason' }],
  clauses: [{ id: 'N3', text: 'a clause' }],
};
function folder(parts: Record<string, unknown>): string {
  const dir = mkdtempSync(join(tmpdir(), 'export-'));
  for (const [name, file] of Object.entries(parts)) {
    mkdirSync(join(dir, name), { recursive: true });
    writeFileSync(join(dir, name, 'refusals.json'), JSON.stringify(file));
  }
  return dir;
}
const made = (night: string, over: Partial<Parameters<typeof refusalsFile>[0]> = {}) => {
  const f = fixtures.find((x) => x.key === night);
  return refusalsFile({ night, dreams: f?.dreams ?? ['x'], model: 'claude-opus-5-5', checks: 'B', refusals: [refusal], ...over });
};

test('one file: each refused night, its account, its refusals', () => {
  const dir = folder({ 'n-one': made('n-one'), 'n-two': made('n-two', { refusals: [] }) });
  const out = exportRefusals(dir, fixtures);
  assert.equal(out.nCheckModel, 'claude-opus-5-5');
  assert.deepEqual(out.nights.map((n) => n.key), ['n-one']);
  assert.deepEqual(out.nights[0], { key: 'n-one', lang: 'en', account: ['alpha beta', 'gamma'], refused: [refusal] });
  assert.equal(out.nightsRun, 2);
  assert.deepEqual(out.skipped, []);
});

// Head's message 63 (item 7): a night with no refusals file (it stopped before its reading) is listed as skipped; the
// rest are exported and the file is still written.
test('a night with no refusals file is skipped and listed', () => {
  const dir = folder({ 'n-one': made('n-one') });
  mkdirSync(join(dir, 'n-two'));
  writeFileSync(join(dir, 'n-two', 'summary.json'), '{"done":false}');
  const out = exportRefusals(dir, fixtures);
  assert.deepEqual(out.nights.map((n) => n.key), ['n-one']);
  assert.deepEqual(out.skipped, ['n-two']);
  assert.equal(out.nightsRun, 1);
  const none = mkdtempSync(join(tmpdir(), 'export-'));
  mkdirSync(join(none, 'n-one'));
  assert.deepEqual(exportRefusals(none, fixtures), { nCheckModel: 'claude-opus-5-5', nightsRun: 0, skipped: ['n-one'], nights: [] });
});

test('a folder that is not a fixture night is refused whole', () => {
  assert.throws(() => exportRefusals(folder({ 'n-one': made('n-one'), 'a-real-one': made('n-one') }), fixtures), /^Error: not-invented$/);
});

test("a night whose account is not the fixture's is refused", () => {
  assert.throws(() => exportRefusals(folder({ 'n-one': made('n-one', { dreams: ['other words'] }) }), fixtures), /^Error: not-invented$/);
  assert.throws(() => exportRefusals(folder({ 'n-one': { ...made('n-two') } }), fixtures), /^Error: not-invented$/);
});

test('a refusals file not whole is refused', () => {
  assert.throws(() => exportRefusals(folder({ 'n-one': { ...made('n-one'), extra: 1 } }), fixtures), /^Error: no-refusals$/);
  assert.throws(() => exportRefusals(folder({ 'n-one': { ...made('n-one'), refusals: [{ ...refusal, reading: 7 }] } }), fixtures), /^Error: no-refusals$/);
});

test('only an Opus N-check is exported', () => {
  assert.throws(() => exportRefusals(folder({ 'n-one': made('n-one', { model: 'claude-haiku-5-5' }) }), fixtures), /^Error: not-opus$/);
});

test('nothing but the refusals file is read from a night', () => {
  const dir = folder({ 'n-one': made('n-one') });
  writeFileSync(join(dir, 'n-one', 'mirror.json'), JSON.stringify({ body: { dreams: ['words that must not travel'] } }));
  writeFileSync(join(dir, 'n-one', 'reading.json'), '{"words":"not read"}');
  assert.equal(JSON.stringify(exportRefusals(dir, fixtures)).includes('must not travel'), false);
});

test('the runner writes the file; night runs skipped', async () => {
  const dir = folder({ 'two-dreams-en': refusalsFile({ night: 'two-dreams-en', dreams: realDreams('two-dreams-en'), model: 'claude-opus-5-5', checks: 'B', refusals: [refusal] }) });
  const out = join(mkdtempSync(join(tmpdir(), 'export-')), 'for-model-work.json');
  assert.equal(await main(['export', '--from', dir, '--out', out]), 0);
  const file = JSON.parse(readFileSync(out, 'utf8')) as { nights: { key: string }[] };
  assert.deepEqual(file.nights.map((n) => n.key), ['two-dreams-en']);
  // A folder of night runs holds no refusals file: every night is skipped, and the file is still written.
  const live = mkdtempSync(join(tmpdir(), 'export-'));
  mkdirSync(join(live, 'two-dreams-en'));
  writeFileSync(join(live, 'two-dreams-en', 'summary.json'), '{}');
  assert.equal(await main(['export', '--from', live, '--out', out]), 0);
  const skipped = JSON.parse(readFileSync(out, 'utf8')) as { nights: unknown[]; skipped: string[] };
  assert.deepEqual([skipped.nights, skipped.skipped], [[], ['two-dreams-en']]);
  // A folder that is not a night of the fixtures is still refused.
  mkdirSync(join(live, 'a-real-one'));
  await assert.rejects(main(['export', '--from', live, '--out', out]), /not-invented/);
});

function realDreams(key: string): string[] {
  const raw = JSON.parse(readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8')) as { nights: { key: string; dreams: string[] }[] };
  return raw.nights.find((n) => n.key === key)?.dreams ?? [];
}
