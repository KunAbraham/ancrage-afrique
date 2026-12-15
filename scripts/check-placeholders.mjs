#!/usr/bin/env node
// Warns about every [[TODO: ...]] placeholder under src/.
// Exits 1 only when STRICT_PLACEHOLDERS === "true" and hits were found.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = 'src';
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', '.astro']);
const EXTENSIONS = new Set(['.astro', '.ts', '.tsx', '.js', '.jsx', '.json', '.md', '.mdx']);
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

const hits = [];
for (const file of walk(ROOT)) {
  if (file.split(sep).pop() === 'placeholders.ts') continue;
  const dot = file.lastIndexOf('.');
  if (dot === -1 || !EXTENSIONS.has(file.slice(dot))) continue;
  const text = readFileSync(file, 'utf8');
  for (const match of text.matchAll(PATTERN)) {
    hits.push(`${relative('.', file)}: ${match[0]}`);
  }
}

for (const hit of hits) {
  console.warn(`warning: ${hit}`);
}

if (hits.length > 0) {
  console.warn(`check-placeholders: found ${hits.length} placeholder(s)`);
}

if (process.env.STRICT_PLACEHOLDERS === 'true' && hits.length > 0) {
  process.exit(1);
}
