import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { marked } from 'marked';
import {
  createMetaSchema,
  TYPE_DIRS,
  TYPES,
  type ItemType,
  type Meta,
} from '../content/schema';
import { GITHUB_BASE, githubBlob, githubEdit, withBase } from '../data/site';

export const REPO_ROOT = process.env.PMM_ROOT
  ? path.resolve(process.env.PMM_ROOT)
  : process.cwd();

export interface TaxonomyEntry {
  id: string;
  label: string;
}

export interface ToolInfo {
  id: string;
  name: string;
  heading: string;
  install: string;
  path: string;
  note: string;
}

export interface ItemDoc {
  name: string;
  html: string;
}

export interface LibraryItem extends Meta {
  folder: string;
  entryFile: string;
  entryBody: string;
  entryHtml: string;
  readmeSource: string;
  readmeHtml: string;
  changelogHtml: string;
  examples: ItemDoc[];
  evals: ItemDoc[];
  githubUrl: string;
  editUrl: string;
  zipUrl: string;
  cliCommand: string;
  jobLabels: string[];
}

export interface Contributor {
  github: string;
  name?: string;
  role?: string;
  company?: string;
  linkedin?: string;
  avatar: string;
  founding: boolean;
  items: { id: string; title: string; type: ItemType; summary: string }[];
}

const ENTRY_FILES: Record<ItemType, string> = {
  skill: 'SKILL.md',
  workflow: 'WORKFLOW.md',
  stack: 'STACK.md',
};

function readText(file: string): string {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}

function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
}

function renderMarkdown(markdown: string): string {
  return marked.parse(markdown, { async: false }) as string;
}

function listDirFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && !e.name.startsWith('.'))
    .map((e) => e.name)
    .sort();
}

let cache: LibraryItem[] | null = null;

export function loadLibrary(): LibraryItem[] {
  if (cache) return cache;

  const taxonomy = loadTaxonomy();
  const labels = new Map(taxonomy.map((t) => [t.id, t.label]));
  const schema = createMetaSchema({ jobs: taxonomy.map((t) => t.id) });
  const items: LibraryItem[] = [];

  for (const type of TYPES) {
    const typeDir = path.join(REPO_ROOT, TYPE_DIRS[type]);
    if (!fs.existsSync(typeDir)) continue;
    for (const entry of fs.readdirSync(typeDir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      const dir = path.join(typeDir, entry.name);
      const metaFile = path.join(dir, 'meta.yaml');
      if (!fs.existsSync(metaFile)) continue;
      const raw = parseYaml(readText(metaFile));
      const parsed = schema.safeParse(raw);
      if (!parsed.success) {
        const details = parsed.error.issues
          .map((i) => `${i.path.join('.')}: ${i.message}`)
          .join('; ');
        throw new Error(`Invalid meta.yaml in ${TYPE_DIRS[type]}/${entry.name}: ${details}`);
      }
      const meta = parsed.data;
      const folder = `${TYPE_DIRS[type]}/${entry.name}`;
      const entryFile = ENTRY_FILES[meta.type];
      const entryRaw = readText(path.join(dir, entryFile));
      const entryBody = stripFrontmatter(entryRaw).trim();
      const readmeSource = readText(path.join(dir, 'README.md'));
      const changelogMatch = readmeSource.match(/## Changelog\s*\n([\s\S]*?)(?:\n## |\s*$)/);
      const examples = listDirFiles(path.join(dir, 'examples')).map((name) => ({
        name,
        html: renderMarkdown(readText(path.join(dir, 'examples', name))),
      }));
      const evals = listDirFiles(path.join(dir, 'evals')).map((name) => ({
        name,
        html: renderMarkdown(readText(path.join(dir, 'evals', name))),
      }));

      items.push({
        ...meta,
        folder,
        entryFile,
        entryBody,
        entryHtml: renderMarkdown(entryBody),
        readmeSource,
        readmeHtml: renderMarkdown(readmeSource),
        changelogHtml: changelogMatch ? renderMarkdown(changelogMatch[1].trim()) : '',
        examples,
        evals,
        githubUrl: githubBlob(`${folder}/${entryFile}`),
        editUrl: githubEdit(`${folder}/${entryFile}`),
        zipUrl: withBase(`/downloads/${meta.id}.zip`),
        cliCommand: `npx pmm-commons add ${meta.id} --tool claude`,
        jobLabels: meta.jobs.map((job) => labels.get(job) ?? job),
      });
    }
  }

  items.sort((a, b) => {
    if (a.updated !== b.updated) return b.updated.localeCompare(a.updated);
    return a.title.localeCompare(b.title);
  });
  cache = items;
  return items;
}

export function loadTaxonomy(): TaxonomyEntry[] {
  const raw = parseYaml(readText(path.join(REPO_ROOT, 'taxonomy.yaml'))) as {
    jobs?: { id: string; label?: string }[];
  };
  if (!raw?.jobs) return [];
  return raw.jobs.map((job) => ({ id: job.id, label: job.label ?? job.id }));
}

export function loadTools(): ToolInfo[] {
  const raw = parseYaml(readText(path.join(REPO_ROOT, 'site', 'src', 'data', 'tools.yaml'))) as ToolInfo[];
  return Array.isArray(raw) ? raw : [];
}

export function loadFoundingContributors(): string[] {
  const file = path.join(REPO_ROOT, 'site', 'src', 'data', 'founding-contributors.yaml');
  if (!fs.existsSync(file)) return [];
  const raw = parseYaml(readText(file)) as { handles?: unknown } | null;
  if (!raw || !Array.isArray(raw.handles)) return [];
  return raw.handles
    .filter((handle): handle is string => typeof handle === 'string')
    .map((handle) => handle.toLowerCase());
}

export function loadContributors(): Contributor[] {
  const founding = new Set(loadFoundingContributors());
  const byHandle = new Map<string, Contributor>();
  for (const item of loadLibrary()) {
    for (const author of item.authors) {
      const github = author.github.toLowerCase();
      const existing = byHandle.get(github) ?? {
        github: author.github,
        name: author.name,
        role: author.role,
        company: author.company,
        linkedin: author.linkedin,
        avatar: `https://github.com/${author.github}.png?size=160`,
        founding: founding.has(github),
        items: [],
      };
      if (!existing.name && author.name) existing.name = author.name;
      if (!existing.role && author.role) existing.role = author.role;
      if (!existing.company && author.company) existing.company = author.company;
      if (!existing.linkedin && author.linkedin) existing.linkedin = author.linkedin;
      if (!existing.items.some((i) => i.id === item.id)) {
        existing.items.push({
          id: item.id,
          title: item.title,
          type: item.type,
          summary: item.summary,
        });
      }
      byHandle.set(github, existing);
    }
  }
  return [...byHandle.values()].sort((a, b) => a.github.localeCompare(b.github));
}

export function findItem(id: string): LibraryItem | undefined {
  return loadLibrary().find((item) => item.id === id);
}

export function itemUrl(item: Pick<LibraryItem, 'id'>): string {
  return `/library/${item.id}`;
}

export const REPO_URL = GITHUB_BASE;
