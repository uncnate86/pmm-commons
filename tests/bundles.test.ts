import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildBundleEntries, loadBundles } from '../tools/bundles.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('every bundle builds a zip with its entry, README, and skill references', () => {
  const bundles = loadBundles(root);
  assert.ok(bundles.length >= 4);
  for (const bundle of bundles) {
    const entries = buildBundleEntries(root, bundle);
    const names = Object.keys(entries);
    assert.ok(names.includes(`${bundle.id}/SKILL.md`), `${bundle.id} SKILL.md`);
    assert.ok(names.includes(`${bundle.id}/README.md`), `${bundle.id} README.md`);
    for (const skillId of bundle.skills) {
      assert.ok(names.includes(`${bundle.id}/references/${skillId}.md`), `${bundle.id} ${skillId}`);
    }
    assert.ok(names.includes(`${bundle.id}/references/banned-words.md`), `${bundle.id} banned words`);
  }
});

test('launch-in-a-box bundle includes entry, workflow, and three skill references', () => {
  const bundles = loadBundles(root);
  const bundle = bundles.find((b) => b.id === 'launch-in-a-box');
  assert.ok(bundle, 'bundle config exists');
  assert.deepEqual(bundle!.skills, ['positioning-canvas', 'launch-brief', 'messaging-house-check']);

  const entries = buildBundleEntries(root, bundle!);
  const names = Object.keys(entries).sort();
  assert.ok(names.includes('launch-in-a-box/SKILL.md'));
  assert.ok(names.includes('launch-in-a-box/README.md'));
  assert.ok(names.includes('launch-in-a-box/references/workflow.md'));
  assert.ok(names.includes('launch-in-a-box/references/positioning-canvas.md'));
  assert.ok(names.includes('launch-in-a-box/references/launch-brief.md'));
  assert.ok(names.includes('launch-in-a-box/references/messaging-house-check.md'));
  assert.ok(names.includes('launch-in-a-box/references/banned-words.md'));
  assert.ok(!names.some((name) => name.startsWith('/')));

  const skill = new TextDecoder().decode(entries['launch-in-a-box/SKILL.md']);
  assert.match(skill, /^---\nname: launch-in-a-box\ndescription:/);
  const workflow = new TextDecoder().decode(entries['launch-in-a-box/references/workflow.md']);
  assert.doesNotMatch(workflow, /^---/);
  assert.match(workflow, /# Launch in a Box/);
  const positioning = new TextDecoder().decode(entries['launch-in-a-box/references/positioning-canvas.md']);
  assert.doesNotMatch(positioning, /^---/);
  assert.match(positioning, /every field carries evidence/i);

  // Reference files exist on disk for the builder to copy.
  assert.ok(fs.existsSync(path.join(root, 'skills/positioning-canvas/references/banned-words.md')));
});
