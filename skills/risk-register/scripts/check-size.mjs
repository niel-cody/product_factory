#!/usr/bin/env node
// Checks that a risk register is still a three-minute read. Plain Node, no dependencies.
// Usage: node check-size.mjs <register file>
// Prints the words and the risks. Exits 1 over a limit, 2 when it cannot read the file.
import fs from 'node:fs';

const MAX_WORDS = 1200;
const MAX_RISKS = 12;

const file = process.argv[2];
if (!file || !fs.existsSync(file)) { console.error('Usage: node check-size.mjs <register file>'); process.exit(2); }

const body = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');

// Every word a reader sees counts, tables and change log included. Only the evidence
// labels are left out, so nobody drops a label to save words.
const words = body
  .replace(/\[(?:E:[^\]]*|I|A)\]/g, ' ')
  .split(/[\s|]+/)
  .filter((w) => /[A-Za-z0-9]/.test(w)).length;

const section = (body.match(/^## Register[ \t]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m) || [])[1] || '';
const risks = section.split('\n').filter((l) => /^\s*\|\s*\**R\d+\**\s*\|/.test(l)).length;

const problems = [];
if (words > MAX_WORDS) problems.push(`${words} words; the limit is ${MAX_WORDS}`);
if (!risks) problems.push('no risk rows (R1, R2 and on) under "## Register"');
if (risks > MAX_RISKS) problems.push(`${risks} risks; the limit is ${MAX_RISKS}: merge rows, or tell the PRD owner the release is too big`);

console.log(`words: ${words} of ${MAX_WORDS}`);
console.log(`risks: ${risks} of ${MAX_RISKS}`);
for (const p of problems) console.log(`FAIL ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
