import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { zipSync, strToU8 } from 'fflate';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli = path.join(root, 'cli', 'bin', 'pmm-commons.mjs');

function fixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pmm-cli-test-'));
  const downloads = path.join(dir, 'downloads');
  fs.mkdirSync(downloads);
  const entries = {
    'launch-in-a-box/SKILL.md': strToU8('---\nname: launch-in-a-box\ndescription: test\n---\n# Launch in a Box\n'),
    'launch-in-a-box/references/workflow.md': strToU8('# Workflow\n'),
    'launch-in-a-box/THIRD_PARTY_NOTICES.md': strToU8('# Third-party notices\n'),
  };
  fs.writeFileSync(path.join(downloads, 'launch-in-a-box-bundle.zip'), zipSync(entries));
  return { dir, downloads };
}

test('add-play installs one bundle folder from a local downloads directory', (t) => {
  const { dir, downloads } = fixture();
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const target = path.join(dir, 'installed');
  const result = spawnSync(
    process.execPath,
    [cli, 'add-play', 'launch-in-a-box', '--tool', 'claude', '--source', downloads, '--dir', target],
    { encoding: 'utf8' }
  );
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Installed play launch-in-a-box/);
  assert.ok(fs.existsSync(path.join(target, 'SKILL.md')));
  assert.ok(fs.existsSync(path.join(target, 'references', 'workflow.md')));
  assert.ok(fs.existsSync(path.join(target, 'THIRD_PARTY_NOTICES.md')));
});

test('add-play rejects chat tools and points to the play page', (t) => {
  const { dir, downloads } = fixture();
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const result = spawnSync(
    process.execPath,
    [cli, 'add-play', 'launch-in-a-box', '--tool', 'chatgpt', '--source', downloads],
    { encoding: 'utf8' }
  );
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /plays\/launch-in-a-box/);
});
