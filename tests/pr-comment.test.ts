import { test } from 'node:test';
import assert from 'node:assert/strict';
import { itemDirsFromPaths } from '../tools/pr-comment.js';
import { formatComment } from '../tools/pr-comment.js';

test('itemDirsFromPaths finds item folders and ignores other files', () => {
  const dirs = itemDirsFromPaths([
    'skills/positioning-canvas/meta.yaml',
    'skills/positioning-canvas/examples/input.md',
    'workflows/launch-in-a-box/WORKFLOW.md',
    'stacks/competitive-intel-autopilot/STACK.md',
    'README.md',
    'site/src/pages/index.astro',
    'skills/positioning-canvas-extra/meta.yaml',
  ]);
  assert.deepEqual(dirs, [
    'skills/positioning-canvas',
    'skills/positioning-canvas-extra',
    'stacks/competitive-intel-autopilot',
    'workflows/launch-in-a-box',
  ]);
});

test('formatComment handles a PR with no item changes', () => {
  const markdown = formatComment([], []);
  assert.match(markdown, /<!-- pmm-commons-grader -->/);
  assert.match(markdown, /Nothing to grade/);
});

test('formatComment renders scores and checks', () => {
  const markdown = formatComment(
    [
      {
        item: 'sample-item',
        score: 85,
        max: 100,
        passed: true,
        checks: [
          { id: 'trigger', label: 'Clear trigger', points: 15, max: 15, notes: [] },
          {
            id: 'evals',
            label: 'At least one eval case in evals/',
            points: 0,
            max: 10,
            notes: ['Add at least one eval case in evals/.'],
          },
        ],
        suggestions: ['At least one eval case in evals/: Add at least one eval case in evals/.'],
      },
    ],
    ['skills/sample-item']
  );
  assert.match(markdown, /\| `sample-item` \| 85\/100 \| pass \|/);
  assert.match(markdown, /\[ok\] Clear trigger: 15\/15/);
  assert.match(markdown, /\[!!\] At least one eval case/);
  assert.match(markdown, /Suggestions:/);
});
