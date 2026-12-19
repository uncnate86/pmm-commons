#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { unzipSync } from 'fflate';

const VERSION = '0.1.0';
const DEFAULT_SOURCE = process.env.PMM_COMMONS_SOURCE || 'https://pmm-commons.pages.dev/downloads';
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const TOOL_TARGETS = {
  claude: (id, home) => path.join(home, '.claude', 'skills', id),
  codex: (id, home) => path.join(home, '.codex', 'skills', id),
  hermes: (id, home) => path.join(home, '.hermes', 'skills', id),
};

const CHAT_TOOLS = new Set(['chatgpt', 'gemini', 'generic']);
const ENTRY_FILES = ['SKILL.md', 'WORKFLOW.md', 'STACK.md'];

function usage() {
  console.log(`pmm-commons ${VERSION}

Usage:
  pmm-commons add <id> --tool <claude|codex|hermes|chatgpt|gemini|generic> [options]

Options:
  --tool <name>     Target tool (default: claude)
  --dir <path>      Install directory (overrides the tool default)
  --source <value>  Item zip base URL or local folder (default: ${DEFAULT_SOURCE})
  --force           Overwrite an existing item folder
  --help, --version

Examples:
  npx pmm-commons add positioning-canvas --tool claude
  npx pmm-commons add launch-in-a-box --tool codex --dir ./skills
  npx pmm-commons add competitive-teardown --tool chatgpt
`);
}

function parseArgs(argv) {
  const [command, id, ...rest] = argv;
  const options = { tool: 'claude', dir: '', source: DEFAULT_SOURCE, force: false };
  for (let i = 0; i < rest.length; i++) {
    const arg = rest[i];
    if (arg === '--tool') options.tool = rest[++i] ?? '';
    else if (arg === '--dir') options.dir = rest[++i] ?? '';
    else if (arg === '--source') options.source = rest[++i] ?? '';
    else if (arg === '--force') options.force = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else throw new Error(`Unknown option: ${arg}`);
  }
  return { command, id, options };
}

async function loadZip(id, source) {
  if (/^https?:\/\//i.test(source)) {
    const url = `${source.replace(/\/+$/, '')}/${id}.zip`;
    const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!response.ok) {
      throw new Error(`Could not download ${url} (HTTP ${response.status})`);
    }
    return new Uint8Array(await response.arrayBuffer());
  }
  const file = path.join(path.resolve(source), `${id}.zip`);
  if (!fs.existsSync(file)) {
    throw new Error(`Zip not found: ${file}. Pass --source with the downloads folder or site URL.`);
  }
  return new Uint8Array(fs.readFileSync(file));
}

function stripFrontmatter(markdown) {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
}

async function addItem(id, options) {
  if (!ID_RE.test(id)) {
    throw new Error(`Invalid id "${id}": use kebab-case (lowercase letters, digits, single hyphens)`);
  }
  const tool = options.tool;
  if (!TOOL_TARGETS[tool] && !CHAT_TOOLS.has(tool)) {
    throw new Error(`Unknown tool "${tool}". Use one of: ${[...Object.keys(TOOL_TARGETS), ...CHAT_TOOLS].join(', ')}`);
  }

  const zipBytes = await loadZip(id, options.source);
  let entries;
  try {
    entries = unzipSync(zipBytes);
  } catch (error) {
    throw new Error(`Could not unzip ${id}.zip: ${error.message}`);
  }

  // Strip the leading "<id>/" folder so files install directly into the target.
  const files = new Map();
  for (const [name, data] of Object.entries(entries)) {
    if (name.endsWith('/')) continue;
    const relative = name.includes('/') ? name.slice(name.indexOf('/') + 1) : name;
    if (relative) files.set(relative, data);
  }
  if (files.size === 0) {
    throw new Error(`Zip for ${id} is empty`);
  }

  if (CHAT_TOOLS.has(tool)) {
    const entry = ENTRY_FILES.map((name) => [name, files.get(name)]).find(([, data]) => data);
    if (!entry) throw new Error(`Zip for ${id} has no entry file (${ENTRY_FILES.join(', ')})`);
    const [entryName, data] = entry;
    const body = stripFrontmatter(new TextDecoder().decode(data)).trim();
    console.log(`# ${id} (${entryName}) — copy this prompt into ${tool} with your company context:\n`);
    console.log(body);
    return;
  }

  const home = os.homedir();
  const target = options.dir ? path.resolve(options.dir) : TOOL_TARGETS[tool](id, home);

  if (fs.existsSync(target) && fs.readdirSync(target).length > 0) {
    if (!options.force) {
      throw new Error(`${target} already exists. Re-run with --force to overwrite.`);
    }
  }

  for (const [relative, data] of files) {
    const destination = path.join(target, relative);
    if (!destination.startsWith(target + path.sep)) {
      throw new Error(`Refusing to write outside the target folder: ${relative}`);
    }
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, data);
  }

  console.log(`Installed ${id} to ${target}`);
  console.log(`Files: ${[...files.keys()].join(', ')}`);
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.length === 0 || argv.includes('--help') || argv.includes('-h')) {
    usage();
    return;
  }
  if (argv[0] === '--version' || argv[0] === '-v') {
    console.log(VERSION);
    return;
  }
  const { command, id, options } = parseArgs(argv);
  if (command !== 'add') {
    throw new Error(`Unknown command "${command}". Try: pmm-commons add <id> --tool claude`);
  }
  if (!id) {
    throw new Error('Missing item id. Example: pmm-commons add positioning-canvas --tool claude');
  }
  await addItem(id, options);
}

main().catch((error) => {
  console.error(`error: ${error.message}`);
  process.exit(1);
});
