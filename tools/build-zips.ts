#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zipSync, strToU8 } from 'fflate';
import { parse as parseYaml } from 'yaml';
import { TYPES, TYPE_DIRS } from '../site/src/content/schema.js';
import { buildBundleEntries, loadBundles } from './bundles.js';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(REPO_ROOT, 'site', 'public', 'downloads');

function collectFiles(dir: string, base: string, out: Record<string, Uint8Array>): void {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, base, out);
    } else if (entry.isFile()) {
      const rel = path.relative(base, full).replaceAll(path.sep, '/');
      out[`${path.basename(base)}/${rel}`] = new Uint8Array(fs.readFileSync(full));
    }
  }
}

function main(): void {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  let count = 0;
  for (const type of TYPES) {
    const typeDir = path.join(REPO_ROOT, TYPE_DIRS[type]);
    if (!fs.existsSync(typeDir)) continue;
    for (const entry of fs.readdirSync(typeDir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      const itemDir = path.join(typeDir, entry.name);
      if (!fs.existsSync(path.join(itemDir, 'meta.yaml'))) continue;
      const meta = parseYaml(fs.readFileSync(path.join(itemDir, 'meta.yaml'), 'utf8')) as { id?: string; type?: string };
      if (meta.type !== type) {
        console.error(`Skipping ${itemDir}: meta type does not match folder type`);
        continue;
      }
      const files: Record<string, Uint8Array> = {};
      collectFiles(itemDir, itemDir, files);
      const zip = zipSync(files, { level: 6 });
      fs.writeFileSync(path.join(OUT_DIR, `${entry.name}.zip`), zip);
      count += 1;
    }
  }
  let bundleCount = 0;
  for (const bundle of loadBundles(REPO_ROOT)) {
    const entries = buildBundleEntries(REPO_ROOT, bundle);
    fs.writeFileSync(path.join(OUT_DIR, `${bundle.id}-bundle.zip`), zipSync(entries, { level: 6 }));
    bundleCount += 1;
  }
  console.log(
    `Generated ${count} zip file${count === 1 ? '' : 's'} and ${bundleCount} bundle zip${bundleCount === 1 ? '' : 's'} in site/public/downloads`
  );
}

main();
