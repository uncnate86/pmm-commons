import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { strToU8 } from 'fflate';
import { bundleNotices } from './attribution.js';

export interface BundleInput {
  label: string;
  placeholder?: string;
}

export interface BundleConfig {
  id: string;
  title: string;
  summary?: string;
  workflow?: string;
  skills: string[];
  inputs?: BundleInput[];
  outputs?: string[];
}

const BUNDLES_DIR = 'bundles';

export function loadBundles(root: string): BundleConfig[] {
  const dir = path.join(root, BUNDLES_DIR);
  if (!fs.existsSync(dir)) return [];
  const bundles: BundleConfig[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    const file = path.join(dir, entry.name, 'bundle.yaml');
    if (!fs.existsSync(file)) continue;
    const raw = parseYaml(fs.readFileSync(file, 'utf8')) as Partial<BundleConfig> | null;
    if (!raw?.id || !Array.isArray(raw.skills) || raw.skills.length === 0) {
      throw new Error(`Invalid bundle.yaml in ${BUNDLES_DIR}/${entry.name}`);
    }
    bundles.push({
      id: raw.id,
      title: raw.title ?? raw.id,
      summary: raw.summary,
      workflow: raw.workflow,
      skills: raw.skills,
      inputs: Array.isArray(raw.inputs) ? raw.inputs : undefined,
      outputs: Array.isArray(raw.outputs) ? raw.outputs : undefined,
    });
  }
  return bundles;
}

function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trim();
}

function readRequired(root: string, relativePath: string): string {
  const full = path.join(root, relativePath);
  if (!fs.existsSync(full)) throw new Error(`Bundle source missing: ${relativePath}`);
  return fs.readFileSync(full, 'utf8');
}

/**
 * Build the zip entries for a one-install bundle.
 * Root folder <bundle.id>/ contains SKILL.md, README.md, and references/*.md
 * generated from the workflow and its skill folders.
 */
export function buildBundleEntries(root: string, bundle: BundleConfig): Record<string, Uint8Array> {
  const entries: Record<string, Uint8Array> = {};
  const addText = (relativePath: string, content: string) => {
    entries[`${bundle.id}/${relativePath}`] = strToU8(content);
  };

  addText('SKILL.md', readRequired(root, `${BUNDLES_DIR}/${bundle.id}/SKILL.md`).trim() + '\n');
  addText('README.md', readRequired(root, `${BUNDLES_DIR}/${bundle.id}/README.md`).trim() + '\n');

  const workflowPath = bundle.workflow
    ? `workflows/${bundle.workflow}/WORKFLOW.md`
    : `${BUNDLES_DIR}/${bundle.id}/WORKFLOW.md`;
  if (fs.existsSync(path.join(root, workflowPath))) {
    addText('references/workflow.md', stripFrontmatter(readRequired(root, workflowPath)) + '\n');
  }

  for (const skillId of bundle.skills) {
    addText(
      `references/${skillId}.md`,
      stripFrontmatter(readRequired(root, `skills/${skillId}/SKILL.md`)) + '\n'
    );
  }

  const bannedWords = path.join(root, 'skills', 'positioning-canvas', 'references', 'banned-words.md');
  if (fs.existsSync(bannedWords)) {
    addText('references/banned-words.md', fs.readFileSync(bannedWords, 'utf8').trim() + '\n');
  }

  const credits = bundle.skills.map((skillId) => {
    const metaPath = path.join(root, 'skills', skillId, 'meta.yaml');
    if (!fs.existsSync(metaPath)) return undefined;
    const meta = parseYaml(fs.readFileSync(metaPath, 'utf8')) as { credit?: string } | null;
    return meta?.credit;
  });
  addText('THIRD_PARTY_NOTICES.md', bundleNotices(credits));

  return entries;
}
