import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { stringify as toYaml } from 'yaml';
import {
  extractLinks,
  findPhone,
  REPO_ROOT,
  validateRepo,
  type ValidationResult,
} from '../tools/validate.js';

const TAXONOMY = `jobs:
  - id: positioning-messaging
    label: Positioning & messaging
  - id: competitive-intel
    label: Competitive intelligence
`;

const REVIEWERS = `reviewers:
  - alice
  - bob
maintainers:
  - carol
`;

function baseMeta(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    id: 'sample-item',
    type: 'skill',
    title: 'Sample Item',
    summary: 'A short summary that describes the item and when to use it.',
    version: '1.0.0',
    status: 'draft',
    roles: ['pmm'],
    jobs: ['positioning-messaging'],
    tools: ['claude'],
    inputs: ['Product description'],
    outputs: ['Positioning canvas'],
    context_file: true,
    authors: [{ github: 'alice', name: 'Alice Example' }],
    depends_on: [],
    license: 'CC-BY-4.0',
    created: '2026-12-19',
    updated: '2026-12-19',
    reviews: [],
    ...overrides,
  };
}

const MAIN_FILES: Record<string, string> = {
  skill: 'SKILL.md',
  workflow: 'WORKFLOW.md',
  stack: 'STACK.md',
};

interface WriteOptions {
  type?: 'skill' | 'workflow' | 'stack';
  folder?: string;
  meta?: Record<string, unknown>;
  files?: Record<string, string>;
  skipFiles?: string[];
}

function makeRepo(t: { after: (fn: () => void) => void }): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pmm-commons-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, 'taxonomy.yaml'), TAXONOMY);
  fs.writeFileSync(path.join(root, 'REVIEWERS.yaml'), REVIEWERS);
  for (const dir of ['skills', 'workflows', 'stacks']) {
    fs.mkdirSync(path.join(root, dir), { recursive: true });
  }
  return root;
}

function writeItem(root: string, options: WriteOptions = {}): string {
  const type = options.type ?? 'skill';
  const dirName = type === 'skill' ? 'skills' : type === 'workflow' ? 'workflows' : 'stacks';
  const id = (options.meta?.id as string) ?? 'sample-item';
  const folder = options.folder ?? id;
  const dir = path.join(root, dirName, folder);
  fs.mkdirSync(dir, { recursive: true });
  const meta = baseMeta({ type, id, ...options.meta });
  fs.writeFileSync(path.join(dir, 'meta.yaml'), toYaml(meta));
  const main = MAIN_FILES[type];
  const files: Record<string, string> = {
    [main]: '# Sample\n\n## Steps\n\n1. Do the thing.\n',
    'README.md': '# Sample\n\nReadme text.\n',
    ...options.files,
  };
  for (const [name, content] of Object.entries(files)) {
    if (options.skipFiles?.includes(name)) continue;
    const file = path.join(dir, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
  return dir;
}

function messages(result: ValidationResult): string[] {
  return result.issues.map((issue) => `${issue.file}: ${issue.message}`);
}

function expectClean(result: ValidationResult): void {
  assert.deepEqual(messages(result), []);
}

function expectIssue(result: ValidationResult, pattern: RegExp): void {
  const all = messages(result);
  assert.ok(
    all.some((line) => pattern.test(line)),
    `expected an issue matching ${pattern}, got:\n${all.join('\n') || '(none)'}`
  );
}

test('templates in the repo validate cleanly', () => {
  const result = validateRepo(REPO_ROOT);
  expectClean(result);
  assert.equal(result.templates.length, 3);
});

test('a valid item passes', (t) => {
  const root = makeRepo(t);
  writeItem(root);
  expectClean(validateRepo(root));
});

test('author linkedin URL is optional and must be a LinkedIn profile URL', (t) => {
  const good = makeRepo(t);
  writeItem(good, {
    meta: { authors: [{ github: 'alice', name: 'Alice', linkedin: 'https://www.linkedin.com/in/alice/' }] },
  });
  expectClean(validateRepo(good));

  const bad = makeRepo(t);
  writeItem(bad, {
    meta: { authors: [{ github: 'alice', name: 'Alice', linkedin: 'https://example.com/alice' }] },
  });
  expectIssue(validateRepo(bad), /authors\.0\.linkedin:/);
});

test('missing required field fails with the field name', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { title: undefined } });
  expectIssue(validateRepo(root), /meta\.yaml: title:/);
});

test('bad enums fail for status, role, tool, and job', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'published',
      roles: ['wizard'],
      tools: ['unknown-agent'],
      jobs: ['not-a-job'],
    },
  });
  const result = validateRepo(root);
  expectIssue(result, /status:/);
  expectIssue(result, /roles\.0:/);
  expectIssue(result, /tools\.0:/);
  expectIssue(result, /jobs\.0:/);
});

test('summary longer than 140 characters fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { summary: 'x'.repeat(141) } });
  expectIssue(validateRepo(root), /summary:.*140/);
});

test('non-semver version fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { version: 'v1' } });
  expectIssue(validateRepo(root), /version:.*semver/);
});

test('updated before created fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { created: '2026-12-19', updated: '2026-12-01' } });
  expectIssue(validateRepo(root), /updated.*must not be earlier than created/);
});

test('id must equal folder name', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { id: 'positioning-canvas' }, folder: 'other-folder' });
  expectIssue(validateRepo(root), /must equal the folder name "other-folder"/);
});

test('duplicate id across two folders fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { id: 'same-id' }, folder: 'same-id' });
  writeItem(root, { meta: { id: 'same-id' }, folder: 'same-id-2' });
  expectIssue(validateRepo(root), /already used by/);
});

test('type must match the folder it lives in', (t) => {
  const root = makeRepo(t);
  writeItem(root, { type: 'skill', meta: { id: 'wrong-type', type: 'stack' } });
  expectIssue(validateRepo(root), /does not match the "skills\/" folder/);
});

test('missing required entry file fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, { skipFiles: ['SKILL.md'] });
  expectIssue(validateRepo(root), /missing required file SKILL\.md/);
});

test('missing meta.yaml fails', (t) => {
  const root = makeRepo(t);
  const dir = path.join(root, 'skills', 'empty-folder');
  fs.mkdirSync(dir, { recursive: true });
  expectIssue(validateRepo(root), /empty-folder: missing meta\.yaml/);
});

test('invalid YAML fails with a readable error', (t) => {
  const root = makeRepo(t);
  const dir = writeItem(root);
  fs.writeFileSync(path.join(dir, 'meta.yaml'), 'id: [unclosed\n');
  expectIssue(validateRepo(root), /meta\.yaml: invalid YAML/);
});

test('id must be kebab-case', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { id: 'Bad_Id' }, folder: 'Bad_Id' });
  expectIssue(validateRepo(root), /id:.*kebab-case/);
});

test('unknown job not in taxonomy fails', (t) => {
  const root = makeRepo(t);
  fs.writeFileSync(
    path.join(root, 'taxonomy.yaml'),
    'jobs:\n  - id: positioning-messaging\n'
  );
  writeItem(root, { meta: { jobs: ['competitive-intel'] } });
  expectIssue(validateRepo(root), /jobs\.0:/);
});

test('depends_on must reference an existing item', (t) => {
  const root = makeRepo(t);
  writeItem(root);
  writeItem(root, {
    type: 'workflow',
    meta: { id: 'launch-flow', depends_on: ['missing-skill'] },
  });
  expectIssue(validateRepo(root), /depends_on: "missing-skill" does not match any item id/);
});

test('depends_on that exists passes', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { id: 'sample-skill' } });
  writeItem(root, {
    type: 'workflow',
    meta: { id: 'launch-flow', depends_on: ['sample-skill'] },
  });
  expectClean(validateRepo(root));
});

test('item cannot depend on itself', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { id: 'loop-item', depends_on: ['loop-item'] } });
  expectIssue(validateRepo(root), /depends_on: must not list the item itself/);
});

// --- Status evidence (the quality ladder) ---

test('peer-tested with fewer than two reviews fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'peer-tested',
      reviews: [{ github: 'alice', date: '2026-12-19', verdict: 'pass' }],
    },
  });
  expectIssue(validateRepo(root), /requires at least two passing peer reviews/);
});

test('peer-tested with two distinct passing reviewers passes', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'peer-tested',
      reviews: [
        { github: 'alice', date: '2026-12-19', verdict: 'pass' },
        { github: 'bob', date: '2026-12-19', verdict: 'pass' },
      ],
    },
  });
  expectClean(validateRepo(root));
});

test('two reviews from the same reviewer do not count twice', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'peer-tested',
      reviews: [
        { github: 'alice', date: '2026-12-18', verdict: 'pass' },
        { github: 'alice', date: '2026-12-19', verdict: 'pass' },
      ],
    },
  });
  expectIssue(validateRepo(root), /distinct reviewers \(got 1\)/);
});

test('failing review does not count as peer evidence', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'peer-tested',
      reviews: [
        { github: 'alice', date: '2026-12-19', verdict: 'pass' },
        { github: 'bob', date: '2026-12-19', verdict: 'fail' },
      ],
    },
  });
  expectIssue(validateRepo(root), /requires at least two passing peer reviews/);
});

test('review from a handle not in REVIEWERS.yaml fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'peer-tested',
      reviews: [
        { github: 'alice', date: '2026-12-19', verdict: 'pass' },
        { github: 'bob', date: '2026-12-19', verdict: 'pass' },
        { github: 'mallory', date: '2026-12-19', verdict: 'pass' },
      ],
    },
  });
  expectIssue(validateRepo(root), /"mallory" is not listed under reviewers/);
});

test('graded without a passing grader_score fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { status: 'graded' } });
  expectIssue(validateRepo(root), /requires grader_score of at least 80/);
});

test('graded with a low grader_score fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { status: 'graded', grader_score: 79 } });
  expectIssue(validateRepo(root), /requires grader_score of at least 80 \(got 79\)/);
});

test('graded with a passing grader_score passes', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { status: 'graded', grader_score: 85 } });
  expectClean(validateRepo(root));
});

test('approved with full evidence passes', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'approved',
      grader_score: 92,
      reviews: [
        { github: 'alice', date: '2026-12-19', verdict: 'pass' },
        { github: 'bob', date: '2026-12-19', verdict: 'pass' },
      ],
      approved_by: ['carol'],
    },
  });
  expectClean(validateRepo(root));
});

test('approved without maintainer sign-off fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'approved',
      grader_score: 92,
      reviews: [
        { github: 'alice', date: '2026-12-19', verdict: 'pass' },
        { github: 'bob', date: '2026-12-19', verdict: 'pass' },
      ],
    },
  });
  expectIssue(validateRepo(root), /requires approved_by/);
});

test('approved with a non-maintainer signer fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'approved',
      grader_score: 92,
      reviews: [
        { github: 'alice', date: '2026-12-19', verdict: 'pass' },
        { github: 'bob', date: '2026-12-19', verdict: 'pass' },
      ],
      approved_by: ['alice'],
    },
  });
  expectIssue(validateRepo(root), /approved_by with at least one maintainer/);
});

test('approved without grader score fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    meta: {
      status: 'approved',
      reviews: [
        { github: 'alice', date: '2026-12-19', verdict: 'pass' },
        { github: 'bob', date: '2026-12-19', verdict: 'pass' },
      ],
      approved_by: ['carol'],
    },
  });
  expectIssue(validateRepo(root), /requires grader_score/);
});

test('draft and deprecated need no evidence', (t) => {
  const root = makeRepo(t);
  writeItem(root, { meta: { id: 'draft-item', status: 'draft' } });
  writeItem(root, { meta: { id: 'old-item', status: 'deprecated' } });
  expectClean(validateRepo(root));
});

// --- Safety checks ---

test('secret in README fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    files: {
      'README.md': '# Sample\n\nUse key AKIAIOSFODNN7EXAMPLE to connect.\n',
    },
  });
  expectIssue(validateRepo(root), /possible secret \(AWS access key\)/);
});

test('email in examples fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    files: {
      'examples/input.md': 'Contact jane.doe@realcompany.com about the launch.\n',
    },
  });
  expectIssue(validateRepo(root), /email address "jane\.doe@realcompany\.com" in examples/);
});

test('phone number in examples fails', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    files: {
      'examples/input.md': 'Call the customer at (415) 555-2671 after the demo.\n',
    },
  });
  expectIssue(validateRepo(root), /phone number "\(415\) 555-2671" in examples/);
});

test('email in README is allowed (examples-only PII rule)', (t) => {
  const root = makeRepo(t);
  writeItem(root, {
    files: { 'README.md': '# Sample\n\nQuestions: maintainer@example.com\n' },
  });
  expectClean(validateRepo(root));
});

test('findPhone ignores short numbers and counts digits', () => {
  assert.equal(findPhone('Release 1.0.0 shipped on 2026-12-19.'), null);
  assert.equal(findPhone('+1 415 555 2671'), '+1 415 555 2671');
  assert.equal(findPhone('1234567890'), '1234567890');
});

test('extractLinks finds markdown and bare URLs', () => {
  const links = extractLinks(
    'See [docs](https://example.com/docs) and https://example.org/page. Also (https://example.net/x).'
  );
  assert.deepEqual(links.sort(), [
    'https://example.com/docs',
    'https://example.net/x',
    'https://example.org/page',
  ]);
});
