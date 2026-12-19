import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { strToU8 } from 'fflate';

export interface BundleConfig {
  id: string;
  title: string;
  workflow: string;
  skills: string[];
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
    if (!raw?.id || !raw.workflow || !Array.isArray(raw.skills) || raw.skills.length === 0) {
      throw new Error(`Invalid bundle.yaml in ${BUNDLES_DIR}/${entry.name}`);
    }
    bundles.push({
      id: raw.id,
      title: raw.title ?? raw.id,
      workflow: raw.workflow,
      skills: raw.skills,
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
  addText(
    'references/workflow.md',
    stripFrontmatter(readRequired(root, `workflows/${bundle.workflow}/WORKFLOW.md`)) + '\n'
  );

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

  return entries;
}
