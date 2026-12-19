#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { gradeItemDir, type GradeResult } from './grade.js';
import { REPO_ROOT } from './validate.js';

const MARKER = '<!-- pmm-commons-grader -->';

/** Extract unique item folders (skills/x, workflows/x, stacks/x) from git-changed paths. */
export function itemDirsFromPaths(paths: string[]): string[] {
  const dirs = new Set<string>();
  for (const raw of paths) {
    const clean = raw.replaceAll('\\', '/');
    const match = clean.match(/^(skills|workflows|stacks)\/([^/]+)(?:\/|$)/);
    if (match) dirs.add(`${match[1]}/${match[2]}`);
  }
  return [...dirs].sort();
}

function changedPaths(root: string, base: string): string[] {
  const output = execFileSync('git', ['diff', '--name-only', '--diff-filter=ACMR', `${base}...HEAD`], {
    cwd: root,
    encoding: 'utf8',
  });
  return output.split(/\r?\n/).filter((line) => line.trim().length > 0);
}

export function formatComment(results: GradeResult[], dirs: string[]): string {
  const lines: string[] = [MARKER, '## Grader report', ''];
  if (dirs.length === 0) {
    lines.push('No skill, workflow, or stack folders changed in this pull request. Nothing to grade.');
    lines.push('');
    lines.push('See the [quality ladder](https://github.com/uncnate86/pmm-commons/blob/main/GOVERNANCE.md) for status rules.');
    return lines.join('\n');
  }

  lines.push(`Pass mark: 80/100. Graded ${results.length} item${results.length === 1 ? '' : 's'}.`);
  lines.push('');
  lines.push('| Item | Score | Result |');
  lines.push('|---|---|---|');
  for (const result of results) {
    lines.push(
      `| \`${result.item}\` | ${result.score}/100 | ${result.score >= 80 ? 'pass' : 'below pass mark'} |`
    );
  }
  lines.push('');

  for (const result of results) {
    lines.push('<details>');
    lines.push(`<summary><code>${result.item}</code>: ${result.score}/100</summary>`);
    lines.push('');
    for (const check of result.checks) {
      const mark = check.points === check.max ? '[ok]' : check.points === 0 ? '[!!]' : '[~]';
      lines.push(`- ${mark} ${check.label}: ${check.points}/${check.max}`);
      for (const note of check.notes) lines.push(`  - ${note}`);
    }
    if (result.suggestions.length > 0) {
      lines.push('');
      lines.push('Suggestions:');
      for (const suggestion of result.suggestions) lines.push(`- ${suggestion}`);
    }
    lines.push('');
    lines.push('</details>');
    lines.push('');
  }
  lines.push('_Static checks only unless `GRADER_API_KEY` is set on same-repo pull requests._');
  return lines.join('\n') + '\n';
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let root = REPO_ROOT;
  let base = 'origin/main';
  let out = path.join(root, 'grade-comment.md');
  let dirsArg: string | undefined;
  let noLlm = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--root') root = path.resolve(args[++i] ?? root);
    else if (arg === '--base') base = args[++i] ?? base;
    else if (arg === '--out') out = path.resolve(root, args[++i] ?? out);
    else if (arg === '--dirs') dirsArg = args[++i];
    else if (arg === '--no-llm') noLlm = true;
    else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }

  if (noLlm) process.env.GRADER_API_KEY = '';

  const candidates = dirsArg
    ? itemDirsFromPaths(dirsArg.split(',').map((d) => d.trim()))
    : itemDirsFromPaths(changedPaths(root, base));

  const dirs = candidates.filter((dir) => fs.existsSync(path.join(root, dir, 'meta.yaml')));

  const results: GradeResult[] = [];
  for (const dir of dirs) {
    results.push(await gradeItemDir(path.join(root, dir), { root }));
  }

  const markdown = formatComment(results, dirs);
  fs.writeFileSync(out, markdown);
  console.log(`Wrote ${path.relative(root, out)} (${results.length} graded, ${dirs.length} changed item folder(s))`);
}

const isEntryPoint =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntryPoint) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
