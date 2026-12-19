import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildItemFromIssue, parseIssueForm } from '../tools/issue-to-pr.js';
import { validateRepo } from '../tools/validate.js';

const SAMPLE_BODY = `### Type

skill

### Item id

issue-skill

### Title

Issue Skill

### Summary

Turn a short brief into three testable messages for a launch page.

### Roles

pmm, content

### Jobs

positioning-messaging

### Tools

claude, codex

### Inputs

- A product description
- One proof point

### Outputs

- Three message options

### Context file

true

### Entry file content

# Issue Skill

## When to use this

Use this skill when a launch page needs three message options.

## Steps

1. **Read the brief.** Done when the brief is summarized in one sentence.
2. **Draft three messages.** Done when each message has a proof point or [to verify].
3. **Rank the options.** Done when each option has a reason.

### README content

# Issue Skill

Turns a short brief into three message options.

### Example input

Product: Harbor Metrics. Proof: nine days to two.

### Example output

1. Weekly NRR without the spreadsheet. Proof: nine days to two.

### Eval case

# Eval 1

Check that three options are returned and no metrics are invented.

### Author GitHub handle

octocat

### Author LinkedIn URL (optional)

https://www.linkedin.com/in/octocat/

### License

CC-BY-4.0

### Confirmation

- [X] This item uses fictional or public data only and contains no customer data, secrets, emails, or phone numbers.
- [X] This item does not tell the agent to invent data, quotes, or sources.
`;

function makeRepo(): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pmm-issue-test-'));
  fs.writeFileSync(
    path.join(root, 'taxonomy.yaml'),
    'jobs:\n  - id: positioning-messaging\n    label: Positioning & messaging\n'
  );
  fs.writeFileSync(path.join(root, 'REVIEWERS.yaml'), 'reviewers:\n  - alice\nmaintainers:\n  - alice\n');
  return root;
}

test('parseIssueForm maps headings to fields', () => {
  const fields = parseIssueForm(SAMPLE_BODY);
  assert.equal(fields['Type'], 'skill');
  assert.equal(fields['Item id'], 'issue-skill');
  assert.match(fields['Entry file content'], /When to use this/);
  assert.equal(fields['Author LinkedIn URL (optional)'], 'https://www.linkedin.com/in/octocat/');
  assert.equal(fields['License'], 'CC-BY-4.0');
});

test('buildItemFromIssue creates a valid item folder', (t) => {
  const root = makeRepo();
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const fields = parseIssueForm(SAMPLE_BODY);
  const result = buildItemFromIssue(root, fields, 'octocat');
  assert.equal(result.relDir, 'skills/issue-skill');

  const entry = fs.readFileSync(path.join(root, result.relDir, 'SKILL.md'), 'utf8');
  assert.match(entry, /^---\nname: issue-skill\ndescription:/);
  const meta = fs.readFileSync(path.join(root, result.relDir, 'meta.yaml'), 'utf8');
  assert.match(meta, /linkedin: https:\/\/www\.linkedin\.com\/in\/octocat\//);

  const validation = validateRepo(root);
  assert.deepEqual(validation.issues, []);
  assert.equal(validation.items.length, 1);
});

test('buildItemFromIssue rejects a bad id and an existing folder', (t) => {
  const root = makeRepo();
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const fields = parseIssueForm(SAMPLE_BODY);
  assert.throws(
    () => buildItemFromIssue(root, { ...fields, 'Item id': 'Bad Id' }, 'octocat'),
    /kebab-case/
  );
  buildItemFromIssue(root, fields, 'octocat');
  assert.throws(() => buildItemFromIssue(root, fields, 'octocat'), /already exists/);
});

test('buildItemFromIssue rejects missing required content', (t) => {
  const root = makeRepo();
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const fields = parseIssueForm(SAMPLE_BODY);
  assert.throws(
    () => buildItemFromIssue(root, { ...fields, 'Example input': '' }, 'octocat'),
    /Example input and example output are required/
  );
});
