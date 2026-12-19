import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildPrompt, type PlayData } from '../site/src/lib/launch-play.js';

const data: PlayData = {
  workflow: {
    id: 'launch-in-a-box',
    title: 'Launch in a Box',
    body: '1. Run `positioning-canvas`.\n2. Human checkpoint: approve the positioning.',
  },
  skills: [
    { id: 'positioning-canvas', title: 'Positioning Canvas', body: 'Produce one positioning canvas.' },
    { id: 'launch-brief', title: 'Launch Brief', body: 'Produce one launch brief.' },
    { id: 'messaging-house-check', title: 'Messaging House Check', body: 'Audit the announcement.' },
  ],
};

test('buildPrompt embeds the three answers, workflow, and skill instructions in order', () => {
  const prompt = buildPrompt(
    data,
    'Weekly NRR digest, launching 2027-02-10.',
    'VP Finance at B2B SaaS companies; Acme Insights is the alternative.',
    'Public case study: nine days to two on monthly close.'
  );
  assert.match(prompt, /^# Launch in a Box — prompt pack/);
  assert.match(prompt, /Weekly NRR digest, launching 2027-02-10\./);
  assert.match(prompt, /VP Finance at B2B SaaS companies; Acme Insights is the alternative\./);
  assert.match(prompt, /Public case study: nine days to two on monthly close\./);
  assert.match(prompt, /## Workflow: Launch in a Box/);
  assert.match(prompt, /^## Skill: Positioning Canvas \(`positioning-canvas`\)$/m);
  assert.match(prompt, /^## Skill: Launch Brief \(`launch-brief`\)$/m);
  assert.match(prompt, /^## Skill: Messaging House Check \(`messaging-house-check`\)$/m);
  assert.match(prompt, /Stop at both human checkpoints/);
  assert.match(prompt, /`\[to verify\]`/);
  assert.match(prompt, /`launch-pack-<id>\.md`/);

  const workflowAt = prompt.indexOf('## Workflow: Launch in a Box');
  const skillAt = prompt.indexOf('## Skill: Positioning Canvas');
  const outputAt = prompt.indexOf('## Required final output');
  assert.ok(workflowAt > 0 && skillAt > workflowAt && outputAt > skillAt);
});

test('buildPrompt keeps the five required final sections', () => {
  const prompt = buildPrompt(data, 'p', 'a', 'proof');
  for (const heading of [
    '## Positioning canvas',
    '## Launch brief',
    '## Announcement copy',
    '## Messaging audit',
    '## Readiness checklist',
  ]) {
    assert.match(prompt, new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
});
