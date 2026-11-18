#!/usr/bin/env node
// Checks a candidate product accent against the contrast rule in GUIDELINES.md.
//
//   node scripts/check-accent.mjs <Daylight hex> <Night hex>
//   node scripts/check-accent.mjs '#2a5a96' '#7aaef0'

import { checkAccent } from './contrast.mjs';

const [light, dark] = process.argv.slice(2);
if (!light || !dark) {
  console.error('usage: node scripts/check-accent.mjs <Daylight hex> <Night hex>');
  process.exit(2);
}
const results = checkAccent(light, dark);
for (const r of results) {
  const theme = r.theme === 'light' ? 'Daylight' : 'Night';
  console.log(`${r.pass ? 'pass' : 'FAIL'}  ${theme} ${r.color} on ${r.bg}: ${r.ratio.toFixed(2)}:1 (needs 4.5:1)`);
}
console.log('Also check by eye: the accent must not be orange, red or the status-warn brown.');
process.exit(results.every((r) => r.pass) ? 0 : 1);
