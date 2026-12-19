#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml, stringify as toYaml } from 'yaml';
import { TYPE_DIRS, TYPES, ID_RE, type ItemType } from '../site/src/content/schema.js';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY_FILES: Record<ItemType, string> = {
  skill: 'SKILL.md',
  workflow: 'WORKFLOW.md',
  stack: 'STACK.md',
};

function humanize(id: string): string {
  return id
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function main(): void {
  const args = process.argv.slice(2);
  const [typeArg, id, ...rest] = args;
  let github = 'your-handle';
  let root = REPO_ROOT;

  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '--github') github = rest[++i] ?? github;
    else if (rest[i] === '--root') root = path.resolve(rest[++i] ?? root);
    else {
      console.error(`Unknown argument: ${rest[i]}`);
      process.exit(2);
    }
  }

  if (!typeArg || !id || !TYPES.includes(typeArg as ItemType)) {
    console.error('Usage: npm run new -- <skill|workflow|stack> <id> [--github handle]');
    process.exit(2);
  }
  if (!ID_RE.test(id)) {
    console.error(`Invalid id "${id}": use kebab-case (lowercase letters, digits, single hyphens).`);
    process.exit(1);
  }

  const type = typeArg as ItemType;
  const templateDir = path.join(root, 'templates', type);
  const targetDir = path.join(root, TYPE_DIRS[type], id);

  if (!fs.existsSync(templateDir)) {
    console.error(`Template missing: ${templateDir}`);
    process.exit(1);
  }
  if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length > 0) {
    console.error(`Item already exists: ${path.relative(root, targetDir)}`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });
  const title = humanize(id);

  const copyRecursive = (from: string, to: string): void => {
    for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
      const src = path.join(from, entry.name);
      const dst = path.join(to, entry.name);
      if (entry.isDirectory()) {
        fs.mkdirSync(dst, { recursive: true });
        copyRecursive(src, dst);
      } else {
        fs.copyFileSync(src, dst);
      }
    }
  };
  copyRecursive(templateDir, targetDir);

  const metaFile = path.join(targetDir, 'meta.yaml');
  const meta = parseYaml(fs.readFileSync(metaFile, 'utf8')) as Record<string, unknown>;
  meta.id = id;
  meta.type = type;
  meta.title = title;
  meta.created = today();
  meta.updated = today();
  meta.authors = [{ github, name: 'Your Name', role: 'Product Marketing Manager' }];
  fs.writeFileSync(metaFile, toYaml(meta));

  const entryFile = path.join(targetDir, ENTRY_FILES[type]);
  if (fs.existsSync(entryFile)) {
    const text = fs.readFileSync(entryFile, 'utf8')
      .replace(/^name: .*$/m, `name: ${id}`)
      .replace(/^# .*$/m, `# ${title}`);
    fs.writeFileSync(entryFile, text);
  }

  console.log(`Created ${path.relative(root, targetDir)}`);
  console.log('Next: edit meta.yaml and ' + ENTRY_FILES[type] + ', add examples/ and evals/, then run:');
  console.log(`  npm run validate && npm run grade -- ${path.relative(root, targetDir)}`);
  console.log('Set id/folder name only; title and author placeholders still need your details.');
}

main();
