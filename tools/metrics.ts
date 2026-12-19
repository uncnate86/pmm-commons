#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadTaxonomy, validateRepo } from './validate.js';
import type { Meta } from '../site/src/content/schema.js';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export interface Metrics {
  items: {
    total: number;
    byStatus: Record<string, number>;
    byType: Record<string, number>;
  };
  contributors: {
    total: number;
    withPublishedItem: number;
  };
  approved: number;
  /** Only present when --stars is passed and gh is available. */
  stars?: number;
  generatedAt: string;
}

export function summarize(
  metas: Pick<Meta, 'status' | 'type' | 'authors'>[]
): Omit<Metrics, 'stars' | 'generatedAt'> {
  const byStatus: Record<string, number> = {};
  const byType: Record<string, number> = {};
  const allContributors = new Set<string>();
  const publishedContributors = new Set<string>();

  for (const meta of metas) {
    byStatus[meta.status] = (byStatus[meta.status] ?? 0) + 1;
    byType[meta.type] = (byType[meta.type] ?? 0) + 1;
    for (const author of meta.authors) {
      const handle = author.github.toLowerCase();
      allContributors.add(handle);
      if (meta.status !== 'draft' && meta.status !== 'deprecated') {
        publishedContributors.add(handle);
      }
    }
  }

  return {
    items: {
      total: metas.length,
      byStatus,
      byType,
    },
    contributors: {
      total: allContributors.size,
      withPublishedItem: publishedContributors.size,
    },
    approved: byStatus.approved ?? 0,
  };
}

function fetchStars(repo: string): number | undefined {
  try {
    const output = execFileSync('gh', ['api', `repos/${repo}`, '--jq', '.stargazers_count'], {
      encoding: 'utf8',
    }).trim();
    const value = Number(output);
    return Number.isFinite(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

function main(): void {
  const args = process.argv.slice(2);
  let root = REPO_ROOT;
  let repo = process.env.GITHUB_REPOSITORY ?? 'uncnate86/pmm-commons';
  let json = false;
  let stars = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--root') root = path.resolve(args[++i] ?? root);
    else if (arg === '--repo') repo = args[++i] ?? repo;
    else if (arg === '--json') json = true;
    else if (arg === '--stars') stars = true;
    else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }

  // loadTaxonomy validates taxonomy.yaml; validateRepo surfaces item errors first.
  const taxonomyIssues: Parameters<typeof loadTaxonomy>[1] = [];
  loadTaxonomy(root, taxonomyIssues);
  if (taxonomyIssues.length > 0) {
    for (const issue of taxonomyIssues) console.error(`${issue.file}: ${issue.message}`);
    process.exit(1);
  }

  const result = validateRepo(root, { includeTemplates: false });
  if (result.issues.length > 0) {
    for (const issue of result.issues) console.error(`${issue.file}: ${issue.message}`);
    console.error('Fix validation errors before reporting metrics.');
    process.exit(1);
  }

  const metrics: Metrics = {
    ...summarize(result.items.map((item) => item.meta)),
    generatedAt: new Date().toISOString(),
  };
  if (stars) {
    const count = fetchStars(repo);
    if (count !== undefined) metrics.stars = count;
  }

  if (json) {
    console.log(JSON.stringify(metrics, null, 2));
    return;
  }

  console.log(`pmm-commons metrics (${metrics.generatedAt.slice(0, 10)})`);
  console.log(`Items: ${metrics.items.total} (${Object.entries(metrics.items.byType).map(([k, v]) => `${k} ${v}`).join(', ')})`);
  console.log(`Status: ${Object.entries(metrics.items.byStatus).map(([k, v]) => `${k} ${v}`).join(', ') || 'none'}`);
  console.log(`Approved: ${metrics.approved}`);
  console.log(`Contributors: ${metrics.contributors.total} total, ${metrics.contributors.withPublishedItem} with published items`);
  if (metrics.stars !== undefined) console.log(`GitHub stars: ${metrics.stars}`);
  else if (stars) console.log('GitHub stars: unavailable (repo not reachable or gh not authenticated)');

  const targets = [
    { label: 'Items (90d target 30)', current: metrics.items.total, target: 30 },
    { label: 'Contributors (90d target 15)', current: metrics.contributors.total, target: 15 },
    { label: 'Approved items (90d target 5)', current: metrics.approved, target: 5 },
  ];
  console.log('\nAgainst 90-day targets:');
  for (const t of targets) console.log(`- ${t.label}: ${t.current}/${t.target}`);
  if (metrics.stars !== undefined) console.log(`- GitHub stars (90d target 300): ${metrics.stars}/300`);
  else console.log('- GitHub stars (90d target 300): not measured (pass --stars once the repo exists)');
  console.log('- Newsletter subscribers (90d target 500): read from the Buttondown dashboard');
}

const isEntryPoint =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntryPoint) main();
