#!/usr/bin/env node
// Checks an industry starter's shape and size. Plain Node, no dependencies.
// Usage: node check-starter.mjs <verticals/name folder>
// It cannot tell whether a rule is true: that is the fresh checker's job.
// Exits 1 on a problem, 2 when it cannot read the folder.
import fs from 'node:fs';
import path from 'node:path';

const MAX_LINES = 60;
const MAX_WORDS = 600;
const HEADINGS = {
  'README.md': ['Who this covers', 'Typical products', 'Who buys and who uses', 'Where the line needs care'],
  'segments.md': ['Axes', 'Empty cells worth checking'],
  'risks.md': ['Rules that set off a risk review', 'Questions to ask early'],
  'metrics.md': ['Metrics'],
  'vocabulary.md': ['Terms'],
};
// Files whose tables have a Source column, where every row must link to one.
const SOURCED = new Set(['risks.md', 'metrics.md']);

const dir = process.argv[2];
if (!dir || !fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) { console.error('Usage: node check-starter.mjs <verticals/name folder>'); process.exit(2); }

const problems = [];
for (const [name, want] of Object.entries(HEADINGS)) {
  const file = path.join(dir, name);
  if (!fs.existsSync(file)) { problems.push(`${name}: missing`); continue; }
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').trimEnd();
  const lines = text.split('\n');
  // A link counts as its visible words; the address is not something anyone reads.
  const words = text.replace(/\]\([^)]*\)/g, ']').split(/[\s|]+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
  console.log(`${name}: ${lines.length} lines, ${words} words`);
  if (lines.length > MAX_LINES) problems.push(`${name}: ${lines.length} lines; the limit is ${MAX_LINES}`);
  if (words > MAX_WORDS) problems.push(`${name}: ${words} words; the limit is ${MAX_WORDS}`);
  const got = lines.filter((l) => l.startsWith('## ')).map((l) => l.slice(3).trim());
  if (got.join('|') !== want.join('|')) problems.push(`${name}: headings are "${got.join('", "')}"; expected "${want.join('", "')}"`);
  if (name !== 'README.md' && !/^Checked: \d{4}-\d{2}-\d{2}\b/m.test(text)) problems.push(`${name}: no "Checked: YYYY-MM-DD" line`);
  if (SOURCED.has(name)) {
    let sourced = false;
    lines.forEach((l, i) => {
      if (!l.startsWith('|')) { sourced = false; return; }
      if (/^\|[\s:|-]+\|$/.test(l)) return;
      if (/^\|[\s:|-]+\|$/.test(lines[i + 1] ?? '')) { sourced = /\|\s*Source\s*\|\s*$/.test(l); return; }
      if (sourced && !/\]\(https?:\/\//.test(l)) problems.push(`${name}:${i + 1}: no source link: ${l.slice(0, 60)}`);
    });
    if (!/\|\s*Source\s*\|/.test(text)) problems.push(`${name}: no table with a Source column`);
  }
}
for (const p of problems) console.log(`FAIL ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
