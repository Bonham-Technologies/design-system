#!/usr/bin/env node
// Records which files came from the design source, and their checksums, in export.json.
// Run it only after copying a new export into this repository:
//
//   node scripts/stamp-export.mjs <source version>
//
// tests/export.test.mjs then fails if an exported file is edited here by hand,
// so design changes are made in the design source and arrive as a new export.

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// The exported set: these paths, and nothing else, belong to the design source.
export const EXPORTED_FILES = ['tokens.json', 'GUIDELINES.md'];
export const EXPORTED_DIRS = ['fonts', 'licenses', 'components', 'assets'];
// Generated into an exported directory by scripts/build.mjs, so not part of the export.
export const GENERATED = ['fonts/fonts.css'];

export function exportedPaths() {
  const out = [...EXPORTED_FILES];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
      const rel = `${dir}/${entry.name}`;
      if (entry.isDirectory()) walk(rel);
      else if (!GENERATED.includes(rel)) out.push(rel);
    }
  };
  EXPORTED_DIRS.forEach(walk);
  return out.sort();
}

export const sha256 = (rel) => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex');

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const version = process.argv[2];
  if (!version) {
    console.error('usage: node scripts/stamp-export.mjs <source version>');
    process.exit(2);
  }
  const target = path.join(ROOT, 'export.json');
  const previous = fs.existsSync(target) ? JSON.parse(fs.readFileSync(target, 'utf8')) : {};
  const manifest = {
    source: 'The "Bonham Technologies" design system in Claude Design',
    sourceVersion: version,
    exportedAt: new Date().toISOString().slice(0, 10),
    note: 'These files are copied from the design source unchanged. Change them there, then export again.',
    renamed: { 'GUIDELINES.md': 'README.md' },
    assets: previous.assets ?? {},
    files: Object.fromEntries(exportedPaths().map((rel) => [rel, sha256(rel)])),
  };
  fs.writeFileSync(target, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`export.json: ${Object.keys(manifest.files).length} files from source version ${version}`);
}
