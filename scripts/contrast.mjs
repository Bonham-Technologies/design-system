// WCAG 2 contrast maths, and the checks built on it.

import { loadTokens } from './build.mjs';

function channel(v) {
  const x = v / 255;
  return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
}

export function luminance(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error(`not a six-digit hex color: ${hex}`);
  const n = parseInt(m[1], 16);
  return 0.2126 * channel(n >> 16) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

export function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// A color token's value in one theme ("light" or "dark"), following aliases.
export function resolve(tokens, name, theme) {
  const token = tokens.color.tokens.find((t) => t.name === name);
  if (!token) throw new Error(`no color token named ${name}`);
  const alias = typeof token.value === 'string' && /^\{([a-z0-9-]+)\}$/.exec(token.value);
  if (alias) return resolve(tokens, alias[1], theme);
  return typeof token.value === 'string' ? token.value : token.value[theme];
}

// The pairs the guidelines promise. Text needs 4.5:1; large text, control borders,
// focus rings and markers need 3:1. Add a pair here whenever a component puts a
// new color on a new ground.
const GROUNDS = ['bg-ground', 'bg-surface', 'bg-sunken', 'bg-raised', 'forest-tint'];
export const PAIRS = [
  ...['ink-primary', 'ink-muted', 'ink-subtle'].flatMap((ink) => GROUNDS.map((bg) => [ink, bg, 4.5])),
  ['ink-primary', 'signal-tint', 4.5],
  ['signal-on', 'signal-fill', 4.5],
  ['signal-text', 'bg-ground', 4.5],
  ['signal-text', 'bg-surface', 4.5],
  ['signal-text', 'bg-sunken', 4.5],
  ['signal-text', 'forest-tint', 4.5],
  ['bg-surface', 'signal-text', 4.5],
  ['terrain', 'bg-ground', 4.5],
  ['terrain', 'bg-surface', 4.5],
  ['terrain', 'forest-tint', 4.5],
  ['product-accent', 'bg-ground', 4.5],
  ['product-accent', 'bg-surface', 4.5],
  ['forest-on', 'forest-fill', 4.5],
  ...['status-ok', 'status-warn', 'status-danger', 'status-info'].flatMap((s) => [[s, 'bg-ground', 4.5], [s, 'bg-surface', 4.5]]),
  ['status-ok', 'bg-sunken', 4.5],
  ['line-strong', 'bg-ground', 3],
  ['line-strong', 'bg-surface', 3],
  ['focus-ring', 'bg-ground', 3],
  ['focus-ring', 'bg-surface', 3],
  ['signal-fill', 'bg-ground', 3],
  ['signal-fill', 'bg-surface', 3],
];

export function checkPairs(tokens = loadTokens()) {
  const failures = [];
  for (const [fg, bg, min] of PAIRS) {
    for (const theme of ['light', 'dark']) {
      const r = ratio(resolve(tokens, fg, theme), resolve(tokens, bg, theme));
      if (r < min) failures.push(`${fg} on ${bg} (${theme}): ${r.toFixed(2)}:1, needs ${min}:1`);
    }
  }
  return failures;
}

// The contrast half of the product-accent rule in GUIDELINES.md: an accent must
// pass 4.5:1 as text on bg-ground and bg-surface in both themes. The other half
// (not orange, red or the status-warn brown) is a judgement for a person.
export function checkAccent(light, dark, tokens = loadTokens()) {
  const results = [];
  for (const [theme, color] of [['light', light], ['dark', dark]]) {
    for (const bg of ['bg-ground', 'bg-surface']) {
      const r = ratio(color, resolve(tokens, bg, theme));
      results.push({ theme, bg, color, ratio: r, pass: r >= 4.5 });
    }
  }
  return results;
}
