#!/usr/bin/env node
// Warns about every [[TODO: ...]] placeholder rendered into built HTML.
// Checks dist/ and the Cloudflare adapter output under .cloudflare/output/.
// Exits 1 only when STRICT_PLACEHOLDERS === "true" and hits were found.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOTS = ['dist', '.cloudflare/output'];
const SKIP_DIRS = new Set(['node_modules', '.git', '_astro']);
const PATTERN = /\[\[TODO:[^\]]*\]\]/g;

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      yield* walk(full);
    } else {
      yield full;
    }
  }
}

const roots = ROOTS.filter((root) => existsSync(root));
if (roots.length === 0) {
  console.error('check-dist-placeholders: no build output found (dist/ or .cloudflare/output/)');
  process.exit(1);
}

const hits = [];
let htmlFiles = 0;
for (const root of roots) {
  for (const file of walk(root)) {
    if (file.split(sep).pop()?.endsWith('.html') !== true) continue;
    htmlFiles += 1;
    const text = readFileSync(file, 'utf8');
    for (const match of text.matchAll(PATTERN)) {
      hits.push(`${relative('.', file)}: ${match[0]}`);
    }
  }
}

if (htmlFiles === 0) {
  console.error('check-dist-placeholders: no built HTML files found');
  process.exit(1);
}

for (const hit of hits) {
  console.warn(`warning: ${hit}`);
}

if (hits.length > 0) {
  console.warn(`check-dist-placeholders: found ${hits.length} placeholder(s)`);
}

if (process.env.STRICT_PLACEHOLDERS === 'true' && hits.length > 0) {
  process.exit(1);
}
