import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { loadBundles, type BundleConfig, type BundleInput } from '../../../tools/bundles.js';

const root = process.cwd();

export interface PlaySkill {
  id: string;
  title: string;
  body: string;
}

export interface Play extends BundleConfig {
  summary: string;
  inputs: BundleInput[];
  outputs: string[];
  entryBody: string;
  readme: string;
  bundleUrl: string;
  workflowBody?: string;
}

function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trim();
}

function read(file: string): string {
  return fs.readFileSync(file, 'utf8');
}

function skillTitle(id: string): string {
  const metaPath = path.join(root, 'skills', id, 'meta.yaml');
  if (!fs.existsSync(metaPath)) return id;
  const meta = parseYaml(read(metaPath)) as { title?: string } | null;
  return meta?.title ?? id;
}

export interface PlayPromptData {
  id: string;
  title: string;
  summary: string;
  body: string;
  workflowBody?: string;
  skills: { id: string; title: string; body: string }[];
  inputs: { label: string }[];
  outputs: string[];
}

export function getPlayPromptData(play: Play): PlayPromptData {
  return {
    id: play.id,
    title: play.title,
    summary: play.summary,
    body: play.entryBody,
    workflowBody: play.workflowBody,
    skills: play.skills.map((id) => ({
      id,
      title: skillTitle(id),
      body: stripFrontmatter(read(path.join(root, 'skills', id, 'SKILL.md'))),
    })),
    inputs: play.inputs.map((input) => ({ label: input.label })),
    outputs: play.outputs,
  };
}

export function loadPlays(): Play[] {
  return loadBundles(root).map((bundle) => {
    const bundleDir = path.join(root, 'bundles', bundle.id);
    const workflowPath = bundle.workflow
      ? path.join(root, 'workflows', bundle.workflow, 'WORKFLOW.md')
      : path.join(bundleDir, 'WORKFLOW.md');
    return {
      ...bundle,
      title: bundle.title,
      summary: bundle.summary ?? '',
      inputs: bundle.inputs ?? [],
      outputs: bundle.outputs ?? [],
      entryBody: stripFrontmatter(read(path.join(bundleDir, 'SKILL.md'))),
      readme: read(path.join(bundleDir, 'README.md')),
      workflowBody: fs.existsSync(workflowPath) ? stripFrontmatter(read(workflowPath)) : undefined,
      bundleUrl: `/downloads/${bundle.id}-bundle.zip`,
      skills: bundle.skills,
    };
  });
}
