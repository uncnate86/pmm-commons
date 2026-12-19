#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import {
  createMetaSchema,
  GRADER_THRESHOLD,
  REQUIRED_FILES,
  TYPE_DIRS,
  TYPES,
  type ItemType,
  type Meta,
} from '../site/src/content/schema.js';

export interface Issue {
  file: string;
  message: string;
}

export interface Taxonomy {
  jobs: string[];
}

export interface Reviewers {
  reviewers: string[];
  maintainers: string[];
}

export interface LoadedItem {
  dir: string;
  relDir: string;
  isTemplate: boolean;
  meta: Meta;
}

export interface ValidationResult {
  items: LoadedItem[];
  templates: LoadedItem[];
  issues: Issue[];
}

const THIS_DIR = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(THIS_DIR, '..');

function rel(root: string, file: string): string {
  return path.relative(root, file) || '.';
}

function readText(file: string): string {
  return fs.readFileSync(file, 'utf8');
}

function parseYamlFile(root: string, file: string, issues: Issue[]): unknown | undefined {
  try {
    return parseYaml(readText(file));
  } catch (error) {
    issues.push({ file: rel(root, file), message: `invalid YAML: ${(error as Error).message}` });
    return undefined;
  }
}

export function loadTaxonomy(root: string, issues: Issue[] = []): Taxonomy {
  const file = path.join(root, 'taxonomy.yaml');
  if (!fs.existsSync(file)) {
    issues.push({ file: 'taxonomy.yaml', message: 'missing taxonomy file' });
    return { jobs: [] };
  }
  const raw = parseYamlFile(root, file, issues);
  if (raw === undefined) return { jobs: [] };
  const list = (raw as { jobs?: unknown }).jobs;
  if (!Array.isArray(list) || list.length === 0) {
    issues.push({ file: 'taxonomy.yaml', message: 'jobs: must list at least one job' });
    return { jobs: [] };
  }
  const jobs: string[] = [];
  for (const entry of list) {
    const id =
      typeof entry === 'string'
        ? entry
        : entry && typeof entry === 'object'
          ? (entry as { id?: unknown }).id
          : undefined;
    if (typeof id !== 'string' || id.length === 0) {
      issues.push({ file: 'taxonomy.yaml', message: 'jobs: every job needs an id' });
      continue;
    }
    if (jobs.includes(id)) {
      issues.push({ file: 'taxonomy.yaml', message: `jobs: duplicate job id "${id}"` });
      continue;
    }
    jobs.push(id);
  }
  return { jobs };
}

export function loadReviewers(root: string, issues: Issue[] = []): Reviewers {
  const file = path.join(root, 'REVIEWERS.yaml');
  if (!fs.existsSync(file)) {
    return { reviewers: [], maintainers: [] };
  }
  const raw = parseYamlFile(root, file, issues);
  if (!raw || typeof raw !== 'object') return { reviewers: [], maintainers: [] };
  const obj = raw as { reviewers?: unknown; maintainers?: unknown };
  const toList = (value: unknown, field: string): string[] => {
    if (value === undefined) return [];
    if (!Array.isArray(value)) {
      issues.push({ file: 'REVIEWERS.yaml', message: `${field}: must be a list of GitHub handles` });
      return [];
    }
    return value.filter((v): v is string => typeof v === 'string');
  };
  return {
    reviewers: toList(obj.reviewers, 'reviewers').map((h) => h.toLowerCase()),
    maintainers: toList(obj.maintainers, 'maintainers').map((h) => h.toLowerCase()),
  };
}

/** Evidence rules for status values above draft. */
export function checkStatusEvidence(meta: Meta, reviewers: Reviewers): string[] {
  const messages: string[] = [];
  const needsGraded = meta.status === 'graded' || meta.status === 'approved';
  const needsPeer = meta.status === 'peer-tested' || meta.status === 'approved';

  if (needsGraded) {
    if (meta.grader_score === undefined) {
      messages.push(
        `status "${meta.status}" requires grader_score of at least ${GRADER_THRESHOLD}`
      );
    } else if (meta.grader_score < GRADER_THRESHOLD) {
      messages.push(
        `status "${meta.status}" requires grader_score of at least ${GRADER_THRESHOLD} (got ${meta.grader_score})`
      );
    }
  }

  for (const review of meta.reviews) {
    if (
      reviewers.reviewers.length > 0 &&
      !reviewers.reviewers.includes(review.github.toLowerCase())
    ) {
      messages.push(
        `reviews: "${review.github}" is not listed under reviewers in REVIEWERS.yaml`
      );
    }
  }

  if (needsPeer) {
    const passing = new Set(
      meta.reviews
        .filter((r) => r.verdict === 'pass')
        .filter(
          (r) =>
            reviewers.reviewers.length === 0 ||
            reviewers.reviewers.includes(r.github.toLowerCase())
        )
        .map((r) => r.github.toLowerCase())
    );
    if (passing.size < 2) {
      messages.push(
        `status "${meta.status}" requires at least two passing peer reviews from distinct reviewers (got ${passing.size})`
      );
    }
  }

  if (meta.status === 'approved') {
    const signers = new Set(meta.approved_by.map((h) => h.toLowerCase()));
    const valid = [...signers].filter(
      (h) => reviewers.maintainers.length === 0 || reviewers.maintainers.includes(h)
    );
    if (valid.length < 1) {
      messages.push(
        'status "approved" requires approved_by with at least one maintainer handle from REVIEWERS.yaml'
      );
    }
  }

  return messages;
}

const SECRET_PATTERNS: { name: string; re: RegExp }[] = [
  { name: 'AWS access key', re: /AKIA[0-9A-Z]{16}/ },
  { name: 'GitHub token', re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,}\b/ },
  { name: 'API key (sk-)', re: /\bsk-[A-Za-z0-9_-]{20,}\b/ },
  { name: 'Slack token', re: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { name: 'private key block', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  {
    name: 'secret assignment',
    re: /(?:api[_-]?key|secret|password|token)\s*[:=]\s*['"][A-Za-z0-9_\-]{12,}['"]/i,
  },
];

const EMAIL_RE = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/;
const PHONE_RE = /\+?\(?\d[\d \t().-]{7,}\d/g;

export function findPhone(text: string): string | null {
  for (const match of text.matchAll(PHONE_RE)) {
    const digits = match[0].replace(/\D/g, '');
    if (digits.length >= 10 && digits.length <= 15) return match[0].trim();
  }
  return null;
}

const TEXT_EXTENSIONS = new Set(['.md', '.yaml', '.yml', '.txt', '.json', '.csv', '.tsv', '.toml']);

function walkFiles(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

/** Scan an item folder for secrets (all files) and emails/phones (examples only). */
export function scanSafety(root: string, itemDir: string): Issue[] {
  const issues: Issue[] = [];
  const examplesDir = path.join(itemDir, 'examples') + path.sep;

  for (const file of walkFiles(itemDir)) {
    if (!TEXT_EXTENSIONS.has(path.extname(file).toLowerCase())) continue;
    const content = readText(file);
    for (const { name, re } of SECRET_PATTERNS) {
      if (re.test(content)) {
        issues.push({ file: rel(root, file), message: `possible secret (${name}) found; remove it` });
      }
    }
    if (file.startsWith(examplesDir)) {
      const email = content.match(EMAIL_RE);
      if (email) {
        issues.push({
          file: rel(root, file),
          message: `email address "${email[0]}" in examples; use fictional names and example.com or remove it`,
        });
      }
      const phone = findPhone(content);
      if (phone) {
        issues.push({
          file: rel(root, file),
          message: `phone number "${phone}" in examples; use a clearly fictional number or remove it`,
        });
      }
    }
  }
  return issues;
}

export interface ItemContext {
  root: string;
  taxonomy: Taxonomy;
  reviewers: Reviewers;
  isTemplate: boolean;
  expectedType?: ItemType;
}

export function validateItemDir(dir: string, ctx: ItemContext): { meta?: Meta; issues: Issue[] } {
  const { root } = ctx;
  const issues: Issue[] = [];
  const relDir = rel(root, dir);
  const metaFile = path.join(dir, 'meta.yaml');

  if (!fs.existsSync(metaFile)) {
    issues.push({ file: relDir, message: 'missing meta.yaml' });
    return { issues };
  }

  const raw = parseYamlFile(root, metaFile, issues);
  if (raw === undefined) return { issues };

  const schema = createMetaSchema(ctx.taxonomy);
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const where = issue.path.length > 0 ? `${issue.path.join('.')}: ` : '';
      issues.push({ file: rel(root, metaFile), message: `${where}${issue.message}` });
    }
    return { issues };
  }

  const meta = parsed.data;

  if (!ctx.isTemplate) {
    const folderName = path.basename(dir);
    if (meta.id !== folderName) {
      issues.push({
        file: rel(root, metaFile),
        message: `id: "${meta.id}" must equal the folder name "${folderName}"`,
      });
    }
  }

  if (ctx.expectedType && meta.type !== ctx.expectedType) {
    issues.push({
      file: rel(root, metaFile),
      message: `type: "${meta.type}" does not match the "${TYPE_DIRS[ctx.expectedType]}/" folder (expected "${ctx.expectedType}")`,
    });
  }

  for (const required of REQUIRED_FILES[meta.type]) {
    if (!fs.existsSync(path.join(dir, required))) {
      issues.push({ file: relDir, message: `missing required file ${required} for type "${meta.type}"` });
    }
  }

  for (const message of checkStatusEvidence(meta, ctx.reviewers)) {
    issues.push({ file: rel(root, metaFile), message });
  }

  issues.push(...scanSafety(root, dir));

  return { meta, issues };
}

function listDirs(parent: string): string[] {
  if (!fs.existsSync(parent)) return [];
  return fs
    .readdirSync(parent, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules')
    .map((e) => path.join(parent, e.name))
    .sort();
}

export function validateRepo(
  root: string,
  opts: { includeTemplates?: boolean } = {}
): ValidationResult {
  const issues: Issue[] = [];
  const taxonomy = loadTaxonomy(root, issues);
  const reviewers = loadReviewers(root, issues);
  const items: LoadedItem[] = [];
  const templates: LoadedItem[] = [];

  if (taxonomy.jobs.length === 0) {
    issues.push({ file: 'taxonomy.yaml', message: 'no jobs available; cannot validate items' });
    return { items, templates, issues };
  }

  for (const type of TYPES) {
    for (const dir of listDirs(path.join(root, TYPE_DIRS[type]))) {
      const { meta, issues: itemIssues } = validateItemDir(dir, {
        root,
        taxonomy,
        reviewers,
        isTemplate: false,
        expectedType: type,
      });
      issues.push(...itemIssues);
      if (meta) items.push({ dir, relDir: rel(root, dir), isTemplate: false, meta });
    }
  }

  if (opts.includeTemplates !== false) {
    for (const type of TYPES) {
      const dir = path.join(root, 'templates', type);
      if (!fs.existsSync(dir)) continue;
      const { meta, issues: itemIssues } = validateItemDir(dir, {
        root,
        taxonomy,
        reviewers,
        isTemplate: true,
        expectedType: type,
      });
      issues.push(...itemIssues);
      if (meta) templates.push({ dir, relDir: rel(root, dir), isTemplate: true, meta });
    }
  }

  const seen = new Map<string, string>();
  for (const item of [...items, ...templates]) {
    const previous = seen.get(item.meta.id);
    if (previous) {
      issues.push({
        file: `${item.relDir}/meta.yaml`,
        message: `id: "${item.meta.id}" is already used by ${previous}`,
      });
    } else {
      seen.set(item.meta.id, item.relDir);
    }
  }

  const itemIds = new Set(items.map((item) => item.meta.id));
  for (const item of items) {
    for (const dep of item.meta.depends_on) {
      if (!itemIds.has(dep)) {
        issues.push({
          file: `${item.relDir}/meta.yaml`,
          message: `depends_on: "${dep}" does not match any item id in the repo`,
        });
      }
    }
  }

  return { items, templates, issues };
}

const LINK_RE =
  /(?<!!)\[[^\]]*\]\((https?:\/\/[^)\s]+)\)|(?<!\]\()(https?:\/\/[^\s<>)"']+)/g;

export function extractLinks(markdown: string): string[] {
  const links = new Set<string>();
  for (const match of markdown.matchAll(LINK_RE)) {
    const url = (match[1] ?? match[2] ?? '').replace(/[.,;:]+$/, '');
    if (url) links.add(url);
  }
  return [...links];
}

export async function checkLinks(
  root: string,
  items: LoadedItem[]
): Promise<Issue[]> {
  const issues: Issue[] = [];
  const urls = new Map<string, string[]>();
  for (const item of items) {
    for (const file of walkFiles(item.dir)) {
      if (path.extname(file).toLowerCase() !== '.md') continue;
      for (const url of extractLinks(readText(file))) {
        const list = urls.get(url) ?? [];
        list.push(rel(root, file));
        urls.set(url, list);
      }
    }
  }

  const entries = [...urls.entries()];
  let index = 0;
  const workers = Array.from({ length: Math.min(5, entries.length) }, async () => {
    while (index < entries.length) {
      const [url, files] = entries[index++];
      let ok = false;
      let reason = '';
      for (const method of ['HEAD', 'GET'] as const) {
        try {
          const response = await fetch(url, {
            method,
            redirect: 'follow',
            signal: AbortSignal.timeout(10_000),
            headers: { 'user-agent': 'pmm-commons-link-check' },
          });
          if (response.status >= 200 && response.status < 400) {
            ok = true;
            break;
          }
          reason = `HTTP ${response.status}`;
        } catch (error) {
          reason = (error as Error).message;
        }
      }
      if (!ok) {
        for (const file of files) {
          issues.push({ file, message: `link does not resolve (${reason}): ${url}` });
        }
      }
    }
  });
  await Promise.all(workers);
  return issues;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let root = REPO_ROOT;
  let links = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--root') {
      root = path.resolve(args[++i] ?? root);
    } else if (args[i] === '--links') {
      links = true;
    } else {
      console.error(`Unknown argument: ${args[i]}`);
      process.exit(2);
    }
  }

  const result = validateRepo(root);
  if (links) {
    result.issues.push(...(await checkLinks(root, result.items)));
  }

  for (const issue of result.issues) {
    console.error(`ERROR ${issue.file}: ${issue.message}`);
  }

  const itemCount = result.items.length;
  const templateCount = result.templates.length;
  const summary = `Validated ${itemCount} item${itemCount === 1 ? '' : 's'} and ${templateCount} template${templateCount === 1 ? '' : 's'}.`;
  if (result.issues.length > 0) {
    console.error(`${summary} ${result.issues.length} error${result.issues.length === 1 ? '' : 's'} found.`);
    process.exit(1);
  }
  console.log(`${summary} No errors.`);
}

const isEntryPoint =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntryPoint) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
