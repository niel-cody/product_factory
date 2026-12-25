#!/usr/bin/env node
// Checks that a test basis is still short enough to read before a build. Plain Node, no dependencies.
// Usage: node check-size.mjs <tests/STORY-n-basis.md>
// Prints the words and the live scenarios. Exits 1 over a limit, 2 when it cannot read the file.
import fs from 'node:fs';

const MAX_WORDS = 2000;
const MAX_SCENARIOS = 16;

const file = process.argv[2];
if (!file || !fs.existsSync(file)) { console.error('Usage: node check-size.mjs <tests/STORY-n-basis.md>'); process.exit(2); }

const body = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
// A row that names a bug was added after the build, so it counts towards neither limit.
const fromBug = (l) => /^\s*\|\s*\**S\d+\**\s*\|/.test(l) && /\bBUG-\d+\b/.test(l);
const words = body.split('\n').filter((l) => !fromBug(l)).join('\n').split(/[\s|]+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;

const section = (body.match(/^## Scenarios[ \t]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m) || [])[1] || '';
const rows = section.split('\n').filter((l) => /^\s*\|\s*\**S\d+\**\s*\|/.test(l));
const live = rows.filter((l) => !/\bretired\b/.test(l) && !fromBug(l)).length;
const bugs = rows.filter(fromBug).length;

const problems = [];
if (words > MAX_WORDS) problems.push(`${words} words; the limit is ${MAX_WORDS}`);
if (!live) problems.push('no live scenario rows (S01 and on) under "## Scenarios"');
if (live > MAX_SCENARIOS) problems.push(`${live} scenarios; the limit is ${MAX_SCENARIOS}: drop repeats, or tell the owner the story is too big`);

console.log(`words: ${words} of ${MAX_WORDS}`);
console.log(`scenarios: ${live} of ${MAX_SCENARIOS}${bugs ? `, and ${bugs} from bugs` : ''}`);
for (const p of problems) console.log(`FAIL ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
