#!/usr/bin/env node
// Builds the files that are derived from the exported design system:
//   tokens.css       every token in tokens.json as a CSS variable
//   fonts/fonts.css  @font-face rules for the fonts tokens.json lists
//   index.html       a preview of every token and component, in both themes
//
//   node scripts/build.mjs          write the three files
//   node scripts/build.mjs --check  fail if any of them is out of date
//
// Nothing here decides a value. tokens.json and components/ come from the design
// source (see export.json); this script only changes their shape.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

export function loadTokens() {
  return JSON.parse(read('tokens.json'));
}

// Every token as { name, light, dark } (dark is null when the token has one value).
export function flatten(tokens) {
  const out = [];
  const add = (name, value) => {
    if (value && typeof value === 'object') out.push({ name, light: cssValue(value.light), dark: cssValue(value.dark) });
    else out.push({ name, light: cssValue(value), dark: null });
  };
  for (const t of tokens.color.tokens) add(t.name, t.value);
  for (const group of ['spacing', 'radius', 'stroke', 'shadow']) {
    for (const t of tokens[group].tokens) add(t.name, t.value);
  }
  for (const [key, stack] of Object.entries(tokens.type.families)) add(`font-${key}`, stack);
  return out;
}

// "{terrain}" in tokens.json is an alias: it becomes var(--terrain).
function cssValue(value) {
  const alias = /^\{([a-z0-9-]+)\}$/.exec(String(value));
  return alias ? `var(--${alias[1]})` : String(value);
}

export function buildTokensCss(tokens) {
  const flat = flatten(tokens);
  const day = flat.map((t) => `  --${t.name}: ${t.light};`);
  const night = flat.filter((t) => t.dark !== null).map((t) => `--${t.name}: ${t.dark};`);
  const block = (indent) => night.map((line) => indent + line).join('\n');
  return `/* Bonham Technologies design system: tokens.
   Generated from tokens.json by scripts/build.mjs. Do not edit by hand.
   Daylight is the default. Night follows the operating system unless the page
   sets data-theme="light" or data-theme="dark" on <html>. */

:root {
${day.join('\n')}
  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${block('    ')}
    color-scheme: dark;
  }
}

:root[data-theme="dark"] {
${block('  ')}
  color-scheme: dark;
}
`;
}

export function buildFontsCss(tokens) {
  const faces = tokens.type.fonts.map((f) => {
    const file = path.posix.basename(f.file);
    return `@font-face { font-family: "${f.family}"; font-style: ${f.style}; font-weight: ${f.weight}; font-display: swap; src: url("./${file}") format("woff2"); }`;
  });
  return `/* Bonham Technologies design system: self-hosted fonts.
   Generated from tokens.json by scripts/build.mjs. Do not edit by hand.
   Both families are under the SIL Open Font License 1.1 (see ../licenses/). */

${faces.join('\n')}
`;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function colorRows(tokens) {
  return tokens.color.tokens.map((t) => {
    const alias = typeof t.value === 'string';
    const values = alias
      ? `<span class="pv-mono pv-alias">same as ${esc(t.value.slice(1, -1))}</span>`
      : `<span class="pv-mono">${esc(t.value.light)}</span><span class="pv-mono pv-dim">${esc(t.value.dark)}</span>`;
    return `      <li class="pv-swatch">
        <span class="pv-chip" style="background: var(--${t.name});"></span>
        <span class="pv-name">${esc(t.name)}</span>
        ${values}
        <span class="pv-usage">${esc(t.usage)}</span>
      </li>`;
  }).join('\n');
}

function typeRows(tokens) {
  return tokens.type.groups.map((group) => group.styles.map((s) => {
    const style = [
      `font-family: var(--font-${group.family})`,
      `font-size: ${s.fontSize}`,
      `line-height: ${s.lineHeight}`,
      `font-weight: ${s.fontWeight}`,
      s.letterSpacing ? `letter-spacing: ${s.letterSpacing}` : '',
      s.name === 'meta' ? 'text-transform: uppercase' : '',
    ].filter(Boolean).join('; ');
    return `      <li class="pv-type">
        <span class="pv-name">${esc(s.name)}</span>
        <span class="pv-mono pv-dim">${esc(s.fontSize)} / ${esc(s.lineHeight)} · ${esc(s.fontWeight)}</span>
        <span class="pv-sample" style="${esc(style)}">${esc(s.sample)}</span>
        <span class="pv-usage">${esc(s.usage)}</span>
      </li>`;
  }).join('\n')).join('\n');
}

function scaleRows(tokens, group, draw) {
  return tokens[group].tokens.map((t) => {
    const value = typeof t.value === 'object' ? 'one value per theme' : t.value;
    return `      <li class="pv-scale">
        <span class="pv-name">${esc(t.name)}</span>
        <span class="pv-mono pv-dim">${esc(value)}</span>
        <span class="pv-draw">${draw(t)}</span>
        <span class="pv-usage">${esc(t.usage)}</span>
      </li>`;
  }).join('\n');
}

// A component preview is a fragment written for the design tool. For this page:
// drop its card comment and its script, and point uploaded images at assets/.
function componentSections(manifest) {
  const dir = path.join(ROOT, 'components');
  const names = fs.readdirSync(dir).filter((n) => fs.existsSync(path.join(dir, n, 'preview.html'))).sort();
  return names.map((name) => {
    let html = fs.readFileSync(path.join(dir, name, 'preview.html'), 'utf8');
    html = html.replace(/^<!--\s*@dsCard[^>]*-->\s*/, '').replace(/<script>[\s\S]*?<\/script>\s*$/, '').trimEnd();
    html = html.replace(/\/_blob\/([0-9a-f]{32})/g, (whole, id) => {
      if (!manifest.assets[id]) throw new Error(`components/${name}/preview.html uses an image that export.json does not list: ${id}`);
      return manifest.assets[id];
    });
    const readme = fs.existsSync(path.join(dir, name, 'README.md')) ? ` <a href="components/${name}/README.md">Guidelines</a>` : '';
    return `    <section class="pv-component" id="component-${name.toLowerCase()}">
      <h3>${esc(name)}${readme}</h3>
      <div class="pv-frame">
${html}
      </div>
    </section>`;
  }).join('\n');
}

export function buildIndexHtml(tokens) {
  const version = read('VERSION').trim();
  const manifest = JSON.parse(read('export.json'));
  const template = read('scripts/preview.template.html');
  const parts = {
    VERSION: esc(version),
    COLORS: colorRows(tokens),
    TYPE: typeRows(tokens),
    SPACING: scaleRows(tokens, 'spacing', (t) => `<span class="pv-bar" style="width: var(--${t.name});"></span>`),
    RADIUS: scaleRows(tokens, 'radius', (t) => `<span class="pv-corner" style="border-radius: var(--${t.name});"></span>`),
    STROKE: scaleRows(tokens, 'stroke', (t) => `<span class="pv-rule" style="border-top-width: var(--${t.name});"></span>`),
    SHADOW: scaleRows(tokens, 'shadow', (t) => `<span class="pv-float" style="box-shadow: var(--${t.name});">Menu</span>`),
    COMPONENTS: componentSections(manifest),
  };
  return template.replace(/<!-- BUILD:([A-Z]+) -->/g, (whole, key) => {
    if (!(key in parts)) throw new Error(`scripts/preview.template.html has an unknown slot: ${key}`);
    return parts[key];
  });
}

export function buildAll() {
  const tokens = loadTokens();
  return {
    'tokens.css': buildTokensCss(tokens),
    'fonts/fonts.css': buildFontsCss(tokens),
    'index.html': buildIndexHtml(tokens),
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  const stale = [];
  for (const [file, content] of Object.entries(buildAll())) {
    const target = path.join(ROOT, file);
    const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : null;
    if (current === content) continue;
    if (check) stale.push(file);
    else {
      fs.writeFileSync(target, content);
      console.log(`wrote ${file}`);
    }
  }
  if (stale.length) {
    console.error(`Out of date: ${stale.join(', ')}. Run: node scripts/build.mjs`);
    process.exit(1);
  }
  if (check) console.log('Generated files are up to date.');
}
