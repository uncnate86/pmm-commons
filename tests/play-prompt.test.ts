import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildPlayPrompt } from '../site/src/lib/play-prompt.js';

const data = {
  id: 'sample-play',
  title: 'Sample Play',
  summary: 'Sample summary.',
  body: '## Steps\n\n1. Do the work.',
  workflowBody: '## Workflow\n\nCheckpoint after step 1.',
  skills: [{ id: 'sample-skill', title: 'Sample Skill', body: 'Produce one artifact.' }],
  inputs: [{ label: '1. What are you doing?' }, { label: '2. Who is it for?' }, { label: '3. What proof do you have?' }],
  outputs: ['Artifact one', 'Artifact two'],
};

test('buildPlayPrompt embeds answers, play instructions, skills, and outputs', () => {
  const prompt = buildPlayPrompt(data, ['Weekly NRR digest', 'VP Finance', 'Nine days to two']);
  assert.match(prompt, /^# Sample Play — prompt pack/);
  assert.match(prompt, /Weekly NRR digest/);
  assert.match(prompt, /VP Finance/);
  assert.match(prompt, /Nine days to two/);
  assert.match(prompt, /## Play instructions: Sample Play/);
  assert.match(prompt, /## Workflow reference/);
  assert.match(prompt, /## Skill: Sample Skill \(`sample-skill`\)/);
  assert.match(prompt, /1\. Artifact one\n2\. Artifact two/);
  assert.match(prompt, /\[to verify\]/);
});
