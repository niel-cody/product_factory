#!/usr/bin/env node
// Checks that a domain model is still one page. Plain Node, no dependencies.
// Usage: node check-size.mjs <model file>
// Prints the words, the invariants and each invariant's worked cases.
// Exits 1 over a limit, 2 when it cannot read the file.
import fs from 'node:fs';

const MAX_WORDS = 1500;
const MAX_INVARIANTS = 8;
const MIN_CASES = 3;
const MAX_CASES = 6;

const file = process.argv[2];
if (!file || !fs.existsSync(file)) { console.error('Usage: node check-size.mjs <model file>'); process.exit(2); }

const body = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');

// Every word a reader sees counts, tables and change log included. Only the evidence
// labels are left out, so nobody drops a label to save words.
const words = body
  .replace(/\[(?:E:[^\]]*|I|A)\]/g, ' ')
  .split(/[\s|]+/)
  .filter((w) => /[A-Za-z0-9]/.test(w)).length;

const problems = [];
if (words > MAX_WORDS) problems.push(`${words} words; the limit is ${MAX_WORDS}`);

const section = (body.match(/^## Invariants[ \t]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m) || [])[1] || '';
const invariants = section.split(/^(?=### )/m).filter((p) => /^### INV-\d+/.test(p));
console.log(`words: ${words} of ${MAX_WORDS}`);
console.log(`invariants: ${invariants.length} of ${MAX_INVARIANTS}`);
if (!invariants.length) problems.push('no "### INV-n" heading under "## Invariants"');
if (invariants.length > MAX_INVARIANTS) problems.push(`${invariants.length} invariants; the limit is ${MAX_INVARIANTS}`);

for (const inv of invariants) {
  const id = inv.match(/^### (INV-\d+)/)[1];
  const lines = inv.split('\n').map((l) => l.trim());
  const tables = lines.filter((l) => /^\|[\s:|-]+\|$/.test(l) && l.includes('-')).length;
  const rows = lines.filter((l) => l.startsWith('|')).length - tables * 2;
  const hardest = lines.filter((l) => /^\|\s*\**Hardest:/i.test(l)).length;
  console.log(`${id}: ${rows} cases`);
  if (tables !== 1) problems.push(`${id} has ${tables} tables; it needs one`);
  else if (rows < MIN_CASES || rows > MAX_CASES) problems.push(`${id} has ${rows} cases; it needs ${MIN_CASES} to ${MAX_CASES}`);
  if (hardest !== 1) problems.push(`${id} marks ${hardest} cases "Hardest:"; it needs one`);
}

for (const p of problems) console.log(`FAIL ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
