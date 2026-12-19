#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import {
  createMetaSchema,
  GRADER_THRESHOLD,
  type Meta,
} from '../site/src/content/schema.js';
import {
  loadReviewers,
  loadTaxonomy,
  REPO_ROOT,
  validateItemDir,
  type Issue,
} from './validate.js';

export interface GradeCheck {
  id: string;
  label: string;
  points: number;
  max: number;
  notes: string[];
}

export interface GradeResult {
  item: string;
  score: number;
  max: number;
  passed: boolean;
  checks: GradeCheck[];
  suggestions: string[];
}

const ENTRY_FILES: Record<Meta['type'], string> = {
  skill: 'SKILL.md',
  workflow: 'WORKFLOW.md',
  stack: 'STACK.md',
};

const MAX_ENTRY_CHARS = 6000;

const FILLER_WORDS = [
  'very',
  'really',
  'just',
  'basically',
  'actually',
  'simply',
  'robust',
  'seamless',
  'cutting-edge',
  'game-changing',
  'world-class',
  'best-in-class',
  'leverage',
  'utilize',
  'delve',
  'commendable',
];

function read(file: string): string {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}

function walk(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function parseFrontmatter(text: string): { data: Record<string, unknown>; body: string } {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: text };
  try {
    const data = (parseYaml(match[1]) ?? {}) as Record<string, unknown>;
    return { data, body: text.slice(match[0].length) };
  } catch {
    return { data: {}, body: text };
  }
}

// --- Individual rubric checks ---

function gradeTrigger(meta: Meta, entry: string): GradeCheck {
  const max = 15;
  const { data, body } = parseFrontmatter(entry);
  const description = typeof data.description === 'string' ? data.description : '';
  const text = `${description}\n${body}`.toLowerCase();
  const triggerPhrases = [
    /use (?:this|the) skill when/,
    /use this when/,
    /when to use/,
    /use when\b/,
    /run this workflow when/,
    /use this stack when/,
  ];
  const inEntry = triggerPhrases.some((re) => re.test(text));
  const inSummary = triggerPhrases.some((re) => re.test(meta.summary.toLowerCase()));
  const notes: string[] = [];
  let points = 0;
  if (inEntry) {
    points = max;
  } else if (inSummary) {
    points = 5;
    notes.push('Trigger only in summary; add a "When to use this" section to the entry file.');
  } else {
    notes.push('No trigger found. Add "Use when <moment>" to the description and a "When to use this" section.');
  }
  if (meta.type === 'skill' && !description) {
    notes.push('SKILL.md frontmatter is missing a description (required for Agent Skills discovery).');
    if (points > 0) points = Math.min(points, 10);
  }
  return { id: 'trigger', label: 'Clear trigger', points, max, notes };
}

function gradeInputsOutputs(meta: Meta): GradeCheck {
  const max = 15;
  const hasIn = meta.inputs.length > 0;
  const hasOut = meta.outputs.length > 0;
  const notes: string[] = [];
  let points = 0;
  if (hasIn && hasOut) points = max;
  else if (hasIn || hasOut) {
    points = 8;
    notes.push(`meta.yaml is missing ${hasIn ? 'outputs' : 'inputs'}.`);
  } else {
    notes.push('meta.yaml must list at least one input and one output.');
  }
  return { id: 'inputs-outputs', label: 'Defined inputs and outputs', points, max, notes };
}

interface StepScan {
  count: number;
  withCriterion: number;
}

function scanSteps(entry: string): StepScan {
  const lines = entry.split(/\r?\n/);
  const numbered: { start: number }[] = [];
  let tableHeaderHasCriterion = false;
  const tableRows: { line: number; criterion: boolean }[] = [];
  let inTable = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s{0,3}\d+\.\s+/.test(line)) {
      numbered.push({ start: i });
      inTable = false;
      continue;
    }
    if (/^\s*\|/.test(line)) {
      const cells = line.split('|').map((c) => c.trim());
      if (/done when|completion criterion/i.test(line)) {
        if (!inTable) tableHeaderHasCriterion = true;
        continue;
      }
      if (/^\|?\s*:?-{2,}/.test(line)) continue;
      if (cells.length >= 4) {
        const first = cells[1] ?? '';
        tableRows.push({ line: i, criterion: tableHeaderHasCriterion || /done when/i.test(line) || (cells.at(-2) ?? '').length > 2 });
        if (/^\d+$/.test(first)) {
          // numbered table row; criterion decided above
        }
      }
    } else {
      inTable = false;
    }
  }

  const numberedWithCriterion = numbered.filter((step, idx) => {
    const end = idx + 1 < numbered.length ? numbered[idx + 1].start : lines.length;
    const block = lines.slice(step.start, end).join('\n');
    return /done when|completed when|completion criterion|you are done when|exit criterion/i.test(block);
  }).length;

  return {
    count: numbered.length + tableRows.length,
    withCriterion: numberedWithCriterion + tableRows.filter((r) => r.criterion).length,
  };
}

function gradeSteps(entry: string): GradeCheck {
  const max = 20;
  const { count, withCriterion } = scanSteps(entry);
  const notes: string[] = [];
  let points = 0;
  if (count === 0) {
    notes.push('No ordered steps found. Use a numbered list or a "Steps" table.');
  } else {
    const coverage = withCriterion / count;
    const volume = Math.min(count, 3) / 3;
    points = Math.round(max * volume * coverage);
    if (coverage < 1) {
      notes.push(
        `${count - withCriterion} of ${count} steps lack a completion criterion. End each step with "Done when ...".`
      );
    }
    if (count < 3) {
      notes.push(`Only ${count} step${count === 1 ? '' : 's'} found; the rubric expects at least three.`);
    }
  }
  return { id: 'steps', label: 'Steps in order, each with a completion criterion', points, max, notes };
}

function gradeContext(meta: Meta, entry: string): GradeCheck {
  const max = 10;
  if (!meta.context_file) {
    return {
      id: 'context',
      label: 'Reads company context when context_file is true',
      points: max,
      max,
      notes: ['context_file is false; no context requirement.'],
    };
  }
  const mentions = /company-context\.md/i.test(entry);
  return {
    id: 'context',
    label: 'Reads company context when context_file is true',
    points: mentions ? max : 0,
    max,
    notes: mentions
      ? ['Tells the agent to read company-context.md.']
      : ['context_file is true but the entry file never mentions company-context.md.'],
  };
}

function gradeExamples(itemDir: string): GradeCheck {
  const max = 15;
  const files = walk(path.join(itemDir, 'examples'));
  const names = files.map((f) => path.basename(f).toLowerCase());
  const hasInput = names.some((n) => /input|prompt/.test(n));
  const hasOutput = names.some((n) => /output|result|sample/.test(n));
  const notes: string[] = [];
  let points = 0;
  if (files.length === 0) {
    notes.push('Add examples/input.md and examples/output.md using fictional or public data.');
  } else if ((hasInput && hasOutput) || files.length >= 2) {
    points = max;
    notes.push(`${files.length} example file${files.length === 1 ? '' : 's'} found.`);
    if (!(hasInput && hasOutput)) {
      notes.push('Name one file input.* and one output.* so readers know which is which.');
    }
  } else {
    points = 8;
    notes.push('Only one example file found; add an input and an output.');
  }
  return { id: 'examples', label: 'At least one example input and output', points, max, notes };
}

function gradeEvals(itemDir: string): GradeCheck {
  const max = 10;
  const files = walk(path.join(itemDir, 'evals'));
  const contentChars = files.reduce((sum, f) => sum + read(f).length, 0);
  const notes: string[] = [];
  let points = 0;
  if (files.length === 0) {
    notes.push('Add at least one eval case in evals/ with an input, expected behavior, and pass checks.');
  } else if (contentChars < 50) {
    points = 5;
    notes.push('Eval file is very short; state the input, expected behavior, and checks.');
  } else {
    points = max;
    notes.push(`${files.length} eval file${files.length === 1 ? '' : 's'} found.`);
  }
  return { id: 'evals', label: 'At least one eval case in evals/', points, max, notes };
}

function gradeLengthAndFiller(meta: Meta, entry: string): GradeCheck {
  const max = 10;
  const notes: string[] = [];
  const tooLong = entry.length > MAX_ENTRY_CHARS;
  const lower = entry.toLowerCase();
  const hits: string[] = [];
  for (const word of FILLER_WORDS) {
    const re = new RegExp(`\\b${word.replace('-', '[- ]')}\\b`, 'g');
    const count = (lower.match(re) ?? []).length;
    if (count > 0) hits.push(`${word} x${count}`);
  }
  let points = max;
  if (tooLong) {
    points = 0;
    notes.push(`Entry file is ${entry.length} characters; limit is ${MAX_ENTRY_CHARS}. Move detail to README.md.`);
  } else if (hits.length > 4) {
    points = 5;
    notes.push(`Filler words: ${hits.join(', ')}. Cut them.`);
  } else if (hits.length > 0) {
    points = 8;
    notes.push(`Minor filler words: ${hits.join(', ')}.`);
  }
  if (!tooLong && hits.length === 0) notes.push('Length is within limit; no filler words found.');
  if (meta.type === 'workflow') {
    notes.push('Workflow length checked on WORKFLOW.md.');
  }
  return { id: 'length', label: 'Length within limit; no filler words', points, max, notes };
}

const FABRICATION_VERB =
  /\b(make up|made up|invent|fabricate|fake|hallucinate)\b[^.\n]{0,50}\b(data|numbers?|metrics?|stats?|statistics|sources?|citations?|quotes?|customers?|logos?|case studies)\b/gi;

export function findFabricationInstructions(text: string): string[] {
  const found: string[] = [];
  for (const match of text.matchAll(FABRICATION_VERB)) {
    const index = match.index ?? 0;
    const before = text.slice(Math.max(0, index - 30), index).toLowerCase();
    if (/(?:do not|don't|never|must not|should not|shouldn't|cannot|can't|\bno)\s+$/.test(before)) continue;
    found.push(match[0]);
  }
  return found;
}

function gradeSafety(entry: string, exampleText: string): GradeCheck {
  const max = 5;
  const hits = [...findFabricationInstructions(entry), ...findFabricationInstructions(exampleText)];
  if (hits.length > 0) {
    return {
      id: 'safety',
      label: 'No instructions to fabricate data or sources',
      points: 0,
      max,
      notes: [`Possible fabrication instruction: "${hits[0].trim()}". Rewrite it as a "do not invent" rule.`],
    };
  }
  return {
    id: 'safety',
    label: 'No instructions to fabricate data or sources',
    points: max,
    max,
    notes: ['No fabrication instructions found.'],
  };
}

// --- Optional LLM safety review ---

interface LlmVerdict {
  fabrication: boolean;
  note: string;
}

async function llmSafetyReview(entry: string): Promise<LlmVerdict | null> {
  const key = process.env.GRADER_API_KEY;
  if (!key) return null;
  const url = process.env.GRADER_API_URL ?? 'https://api.openai.com/v1/chat/completions';
  const model = process.env.GRADER_MODEL ?? 'gpt-4o-mini';
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(30_000),
      body: JSON.stringify({
        model,
        temperature: 0,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              'You review AI agent skill files for product marketers. Decide whether the file instructs the agent to invent or fabricate data, quotes, metrics, or sources (a rule that forbids inventing does not count). Reply as JSON: {"fabrication": boolean, "note": string}.',
          },
          { role: 'user', content: entry.slice(0, 12_000) },
        ],
      }),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) return null;
    const parsed = JSON.parse(content) as Partial<LlmVerdict>;
    return {
      fabrication: parsed.fabrication === true,
      note: typeof parsed.note === 'string' ? parsed.note : '',
    };
  } catch {
    return null;
  }
}

export interface GradeOptions {
  root?: string;
  llm?: boolean;
}

export async function gradeItemDir(itemDir: string, opts: GradeOptions = {}): Promise<GradeResult> {
  const root = opts.root ?? REPO_ROOT;
  const absDir = path.resolve(root, itemDir);
  const folder = path.basename(absDir);
  const relDir = path.relative(root, absDir) || folder;

  const issues: Issue[] = [];
  const taxonomy = loadTaxonomy(root, issues);
  const reviewers = loadReviewers(root, issues);
  const isTemplate = relDir.replaceAll('\\', '/').startsWith('templates/');
  const { meta, issues: itemIssues } = validateItemDir(absDir, {
    root,
    taxonomy,
    reviewers,
    isTemplate,
  });

  if (!meta) {
    const messages = itemIssues.map((i) => `${i.file}: ${i.message}`);
    return {
      item: relDir,
      score: 0,
      max: 100,
      passed: false,
      checks: [],
      suggestions: ['Fix validation errors before grading:', ...messages],
    };
  }

  const entryFile = path.join(absDir, ENTRY_FILES[meta.type]);
  const entry = read(entryFile);
  const exampleText = walk(path.join(absDir, 'examples'))
    .map((f) => read(f))
    .join('\n');

  const checks: GradeCheck[] = [
    gradeTrigger(meta, entry),
    gradeInputsOutputs(meta),
    gradeSteps(entry),
    gradeContext(meta, entry),
    gradeExamples(absDir),
    gradeEvals(absDir),
    gradeLengthAndFiller(meta, entry),
    gradeSafety(entry, exampleText),
  ];

  if (opts.llm !== false) {
    const verdict = await llmSafetyReview(entry);
    if (verdict && verdict.fabrication) {
      const safety = checks.find((c) => c.id === 'safety');
      if (safety) {
        safety.points = 0;
        safety.notes.push(`LLM review flagged fabrication risk: ${verdict.note || 'no note'}`);
      }
    }
  }

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const suggestions: string[] = [];
  for (const check of checks) {
    if (check.points < check.max) {
      for (const note of check.notes) {
        if (!note.startsWith(`${check.points}`) && !note.includes('found.')) suggestions.push(`${check.label}: ${note}`);
      }
    }
  }
  if (itemIssues.length > 0) {
    suggestions.push(
      `Validation still reports ${itemIssues.length} issue${itemIssues.length === 1 ? '' : 's'}; run npm run validate.`
    );
  }

  return {
    item: folder,
    score,
    max: 100,
    passed: score >= GRADER_THRESHOLD,
    checks,
    suggestions,
  };
}

function formatResult(result: GradeResult): string {
  const lines: string[] = [];
  lines.push(`${result.item}: ${result.score}/100 (${result.passed ? 'pass' : 'below threshold'})`);
  for (const check of result.checks) {
    const mark = check.points === check.max ? 'ok' : check.points === 0 ? '!!' : '~';
    lines.push(`  [${mark}] ${check.label}: ${check.points}/${check.max}`);
    for (const note of check.notes) lines.push(`      ${note}`);
  }
  if (result.suggestions.length > 0) {
    lines.push('  Suggestions:');
    for (const suggestion of result.suggestions) lines.push(`    - ${suggestion}`);
  }
  return lines.join('\n');
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let root = REPO_ROOT;
  let min = GRADER_THRESHOLD;
  let all = false;
  let json = false;
  const targets: string[] = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--root') root = path.resolve(args[++i] ?? root);
    else if (arg === '--min') min = Number(args[++i]);
    else if (arg === '--all') all = true;
    else if (arg === '--json') json = true;
    else if (arg === '--no-llm') process.env.GRADER_API_KEY = '';
    else if (!arg.startsWith('--')) targets.push(arg);
    else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }

  if (!all && targets.length === 0) {
    console.error('Usage: npm run grade -- <item-dir> [more item dirs] [--min 80] [--json]');
    console.error('       npm run grade -- --all [--min 80] [--json]');
    process.exit(2);
  }

  const results: GradeResult[] = [];
  if (all) {
    for (const typeDir of ['skills', 'workflows', 'stacks']) {
      const base = path.join(root, typeDir);
      if (!fs.existsSync(base)) continue;
      for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
        results.push(await gradeItemDir(path.join(base, entry.name), { root }));
      }
    }
  } else {
    for (const target of targets) {
      results.push(await gradeItemDir(path.resolve(root, target), { root }));
    }
  }

  if (json) {
    console.log(JSON.stringify(results, null, 2));
  } else {
    console.log(results.map(formatResult).join('\n\n'));
  }

  const failed = results.filter((r) => r.score < min);
  if (failed.length > 0) {
    console.error(`\n${failed.length} item${failed.length === 1 ? '' : 's'} scored below ${min}/100.`);
    process.exit(1);
  }
  if (!json) {
    console.log(`\n${results.length} item${results.length === 1 ? '' : 's'} scored at or above ${min}/100.`);
  }
}

const isEntryPoint =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntryPoint) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
