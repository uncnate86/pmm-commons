#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml, stringify as toYaml } from 'yaml';
import {
  createMetaSchema,
  ID_RE,
  LICENSES,
  TYPES,
  TYPE_DIRS,
  type ItemType,
} from '../site/src/content/schema.js';
import { loadTaxonomy } from './validate.js';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY_FILES: Record<ItemType, string> = {
  skill: 'SKILL.md',
  workflow: 'WORKFLOW.md',
  stack: 'STACK.md',
};

export function parseIssueForm(body: string): Record<string, string> {
  const fields: Record<string, string> = {};
  let current: string | null = null;
  let buffer: string[] = [];

  const flush = () => {
    if (current === null) return;
    const value = buffer.join('\n').trim();
    fields[current] = value === '_No response_' ? '' : value;
  };

  for (const line of body.split(/\r?\n/)) {
    if (line.startsWith('### ')) {
      flush();
      current = line.slice(4).trim();
      buffer = [];
    } else if (current !== null) {
      buffer.push(line);
    }
  }
  flush();
  return fields;
}

function toList(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(/[,\n]/)
    .map((part) => part.replace(/^\s*[-*]\s*/, '').trim())
    .filter((part) => part.length > 0);
}

function toLines(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-*]\s*/, '').trim())
    .filter((line) => line.length > 0);
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export interface BuildResult {
  relDir: string;
  itemId: string;
  type: ItemType;
}

/**
 * Create an item folder from parsed issue-form fields.
 * Throws with a readable message when required fields are missing or invalid.
 */
export function buildItemFromIssue(
  root: string,
  fields: Record<string, string>,
  fallbackAuthor?: string
): BuildResult {
  const rawType = (fields['Type'] ?? '').trim();
  if (!TYPES.includes(rawType as ItemType)) {
    throw new Error(`Type must be one of ${TYPES.join(', ')} (got "${rawType}")`);
  }
  const type = rawType as ItemType;

  const id = (fields['Item id'] ?? '').trim();
  if (!ID_RE.test(id)) {
    throw new Error(`Item id "${id}" must be kebab-case (lowercase letters, digits, single hyphens)`);
  }

  const target = path.join(root, TYPE_DIRS[type], id);
  if (fs.existsSync(target) && fs.readdirSync(target).length > 0) {
    throw new Error(`Item already exists: ${TYPE_DIRS[type]}/${id}`);
  }

  const authorGithub = (fields['Author GitHub handle'] ?? '').trim() || fallbackAuthor || '';
  if (!authorGithub) {
    throw new Error('Author GitHub handle is required');
  }
  const authorLinkedin = (fields['Author LinkedIn URL (optional)'] ?? '').trim();

  const licenseRaw = (fields['License'] ?? '').trim();
  const license = (LICENSES as readonly string[]).includes(licenseRaw) ? licenseRaw : 'CC-BY-4.0';
  const date = today();

  const metaInput = {
    id,
    type,
    title: (fields['Title'] ?? '').trim(),
    summary: (fields['Summary'] ?? '').trim(),
    version: '1.0.0',
    status: 'draft',
    roles: toList(fields['Roles']),
    jobs: toList(fields['Jobs']),
    tools: toList(fields['Tools']),
    inputs: toLines(fields['Inputs']),
    outputs: toLines(fields['Outputs']),
    context_file: (fields['Context file'] ?? '').trim() === 'true',
    authors: [{ github: authorGithub, ...(authorLinkedin ? { linkedin: authorLinkedin } : {}) }],
    depends_on: [],
    license,
    created: date,
    updated: date,
    reviews: [],
  };

  const taxonomy = loadTaxonomy(root);
  const schema = createMetaSchema({ jobs: taxonomy.jobs });
  const parsed = schema.safeParse(metaInput);
  if (!parsed.success) {
    const details = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`meta.yaml fields are invalid: ${details}`);
  }

  const entry = (fields['Entry file content'] ?? '').trim();
  const readme = (fields['README content'] ?? '').trim();
  const exampleInput = (fields['Example input'] ?? '').trim();
  const exampleOutput = (fields['Example output'] ?? '').trim();
  const evalCase = (fields['Eval case'] ?? '').trim();

  if (!entry) throw new Error('Entry file content is required');
  if (!readme) throw new Error('README content is required');
  if (!exampleInput || !exampleOutput) throw new Error('Example input and example output are required');

  const entryFile = ENTRY_FILES[type];
  let entryContent = entry;
  if (type === 'skill' && !entry.startsWith('---')) {
    const description = parsed.data.summary.replace(/"/g, '\\"');
    entryContent = `---\nname: ${id}\ndescription: "${description}"\n---\n\n${entry}`;
  }

  fs.mkdirSync(path.join(target, 'examples'), { recursive: true });
  fs.writeFileSync(path.join(target, 'meta.yaml'), toYaml(parsed.data));
  fs.writeFileSync(path.join(target, entryFile), entryContent + '\n');
  fs.writeFileSync(path.join(target, 'README.md'), readme + '\n');
  fs.writeFileSync(path.join(target, 'examples', 'input.md'), exampleInput + '\n');
  fs.writeFileSync(path.join(target, 'examples', 'output.md'), exampleOutput + '\n');
  if (evalCase) {
    fs.mkdirSync(path.join(target, 'evals'), { recursive: true });
    fs.writeFileSync(path.join(target, 'evals', 'eval-01.md'), evalCase + '\n');
  }

  return { relDir: `${TYPE_DIRS[type]}/${id}`, itemId: id, type };
}

function main(): void {
  const args = process.argv.slice(2);
  let eventPath: string | undefined;
  let bodyFile: string | undefined;
  let root = REPO_ROOT;
  let author: string | undefined;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--event') eventPath = args[++i];
    else if (arg === '--body-file') bodyFile = args[++i];
    else if (arg === '--root') root = path.resolve(args[++i] ?? root);
    else if (arg === '--author') author = args[++i];
    else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }

  let body = '';
  if (eventPath) {
    const event = JSON.parse(fs.readFileSync(eventPath, 'utf8')) as {
      issue?: { body?: string; user?: { login?: string } };
    };
    body = event.issue?.body ?? '';
    author = author ?? event.issue?.user?.login;
  } else if (bodyFile) {
    body = fs.readFileSync(bodyFile, 'utf8');
  } else {
    console.error('Usage: tsx tools/issue-to-pr.ts --event <event.json> | --body-file <issue-body.md> [--author handle] [--root dir]');
    process.exit(2);
  }

  const fields = parseIssueForm(body);
  const result = buildItemFromIssue(root, fields, author);
  console.log(`Created ${result.relDir}`);
}

const isEntryPoint =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntryPoint) {
  try {
    main();
  } catch (error) {
    console.error(`error: ${(error as Error).message}`);
    process.exit(1);
  }
}
