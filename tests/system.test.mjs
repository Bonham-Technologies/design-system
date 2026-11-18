import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { buildAll, flatten, loadTokens } from '../scripts/build.mjs';
import { checkAccent, checkPairs, ratio } from '../scripts/contrast.mjs';
import { exportedPaths, sha256 } from '../scripts/stamp-export.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const tokens = loadTokens();

// The declarations inside the first rule whose selector matches.
function declarations(css, selector) {
  const start = css.indexOf(selector + ' {');
  assert.notEqual(start, -1, `tokens.css has no "${selector}" block`);
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
  return Object.fromEntries([...body.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}

test('tokens.css, fonts/fonts.css and index.html are built from the current sources', () => {
  for (const [file, content] of Object.entries(buildAll())) {
    assert.equal(read(file), content, `${file} is out of date. Run: node scripts/build.mjs`);
  }
});

test('tokens.css and tokens.json agree, token by token', () => {
  const css = read('tokens.css');
  const day = declarations(css, ':root');
  const flat = flatten(tokens);
  assert.deepEqual(Object.keys(day), flat.map((t) => t.name));
  for (const t of flat) assert.equal(day[t.name], t.light, `--${t.name} in Daylight`);
});

test('the two Night blocks are identical and cover every token with a Night value', () => {
  const css = read('tokens.css');
  const followsSystem = declarations(css, ':root:not([data-theme="light"])');
  const chosen = declarations(css, ':root[data-theme="dark"]');
  assert.deepEqual(followsSystem, chosen);
  const themed = flatten(tokens).filter((t) => t.dark !== null);
  assert.deepEqual(Object.keys(chosen), themed.map((t) => t.name));
  for (const t of themed) assert.equal(chosen[t.name], t.dark, `--${t.name} in Night`);
});

test('every color has a value in both themes, or is an alias of one that does', () => {
  const names = new Set(tokens.color.tokens.map((t) => t.name));
  for (const t of tokens.color.tokens) {
    if (typeof t.value === 'string') {
      const alias = /^\{([a-z0-9-]+)\}$/.exec(t.value);
      assert.ok(alias && names.has(alias[1]), `${t.name} should alias an existing color token`);
    } else {
      for (const theme of ['light', 'dark']) assert.match(t.value[theme], /^#[0-9a-f]{6}$/, `${t.name} ${theme}`);
    }
  }
});

test('text and control colors meet WCAG AA on their grounds in both themes', () => {
  assert.deepEqual(checkPairs(tokens), []);
});

test('the contrast maths matches known values', () => {
  assert.equal(ratio('#000000', '#ffffff').toFixed(2), '21.00');
  assert.equal(ratio('#767676', '#ffffff').toFixed(2), '4.54');
});

test('the default product accent passes the product-accent rule', () => {
  const terrain = tokens.color.tokens.find((t) => t.name === 'terrain').value;
  assert.ok(checkAccent(terrain.light, terrain.dark, tokens).every((r) => r.pass));
});

test('components use only tokens that exist', () => {
  const defined = new Set(flatten(tokens).map((t) => t.name));
  const files = ['components/bundle.css', 'scripts/preview.template.html'];
  for (const name of fs.readdirSync(path.join(ROOT, 'components'))) {
    if (fs.existsSync(path.join(ROOT, 'components', name, 'preview.html'))) files.push(`components/${name}/preview.html`);
  }
  for (const file of files) {
    for (const m of read(file).matchAll(/var\(--([a-z0-9-]+)/g)) {
      assert.ok(defined.has(m[1]), `${file} uses --${m[1]}, which tokens.json does not define`);
    }
  }
});

test('every font in tokens.json is in fonts/, with its licence, and nothing else is', () => {
  const listed = tokens.type.fonts.map((f) => f.file).sort();
  const onDisk = fs.readdirSync(path.join(ROOT, 'fonts')).filter((f) => f.endsWith('.woff2')).map((f) => `fonts/${f}`).sort();
  assert.deepEqual(onDisk, listed);
  for (const licence of ['licenses/OFL-Archivo.txt', 'licenses/OFL-IBM-Plex-Mono.txt']) {
    assert.match(read(licence), /SIL OPEN FONT LICENSE Version 1\.1/);
  }
});

test('files exported from the design source are unchanged since the export', () => {
  const manifest = JSON.parse(read('export.json'));
  assert.deepEqual(Object.keys(manifest.files).sort(), exportedPaths(), 'export.json should list exactly the exported files');
  for (const [file, hash] of Object.entries(manifest.files)) {
    assert.equal(sha256(file), hash, `${file} differs from the export. Change it in the design source and export again.`);
  }
  for (const target of Object.values(manifest.assets)) {
    assert.ok(target in manifest.files, `export.json points an image at ${target}, which is not an exported file`);
  }
});

test('VERSION is a release number and CHANGELOG.md has an entry for it', () => {
  const version = read('VERSION').trim();
  assert.match(version, /^\d+\.\d+\.\d+$/);
  const changelog = read('CHANGELOG.md');
  assert.equal((changelog.match(/^## Unreleased$/gm) ?? []).length, 1, 'CHANGELOG.md needs one "## Unreleased" section');
  assert.ok(changelog.includes(`\n## ${version} `), `CHANGELOG.md needs a "## ${version}" entry`);
});
