#!/usr/bin/env node
// Checks a results file against its test basis. Plain Node, no dependencies.
// Usage: node check-results.mjs <tests/STORY-n-basis.md> <tests/STORY-n-results.md>
// Every live scenario has a result; every result is one of four; fails and sensitive passes
// have evidence that exists; blocked and not run say why; the counts match; 900 words at most.
// Exits 1 on a problem, 2 when it cannot read the files.
import fs from 'node:fs';
import path from 'node:path';

const MAX_WORDS = 900;
const RESULTS = ['pass', 'fail', 'blocked', 'not run'];
const SENSITIVE = /\b(money|permission|safety|personal data)\b/i;

const [basisFile, resultsFile] = process.argv.slice(2);
if (!basisFile || !resultsFile || !fs.existsSync(basisFile) || !fs.existsSync(resultsFile)) {
  console.error('Usage: node check-results.mjs <tests/STORY-n-basis.md> <tests/STORY-n-results.md>');
  process.exit(2);
}
const body = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
const section = (src, name) => (src.match(new RegExp(`^## ${name}[ \\t]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'mi')) || [])[1] || '';
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());

// Reads the first table in a section as rows keyed by lower-case column name.
function table(text) {
  const lines = text.split('\n').filter((l) => /^\s*\|/.test(l));
  if (lines.length < 3) return [];
  const head = cells(lines[0]).map((c) => c.toLowerCase());
  return lines.slice(2).map((l) => Object.fromEntries(cells(l).map((c, i) => [head[i], c])));
}

const basis = table(section(body(basisFile), 'Scenarios')).filter((r) => /^S\d+$/.test((r.id ?? '').replace(/\*/g, '')));
if (!basis.length) { console.error('no scenario rows (S01 and on) in the basis'); process.exit(2); }
const src = body(resultsFile);
const rows = table(section(src, 'Results')).map((r) => ({ ...r, row: (r.row ?? '').replace(/\*/g, '') }));
const problems = [];
const live = new Map();
for (const r of basis) if (!/\bretired\b/.test(r.marks ?? '')) live.set(r.id.replace(/\*/g, ''), r);

const count = Object.fromEntries(RESULTS.map((r) => [r, 0]));
const seen = new Set();
for (const r of rows) {
  const id = (r.row.match(/^S\d+/) || [])[0];
  if (!/^S\d+[a-z]?$/.test(r.row) || !live.has(id)) { problems.push(`${r.row || 'a row with no id'}: not a live scenario in the basis`); continue; }
  if (seen.has(r.row)) problems.push(`${r.row}: has two results`);
  seen.add(r.row);
  const result = (r.result ?? '').replace(/\*/g, '').toLowerCase();
  if (!RESULTS.includes(result)) { problems.push(`${r.row}: result "${r.result ?? ''}" is not pass, fail, blocked or not run`); continue; }
  count[result] += 1;
  const what = r.seen ?? '';
  const proof = r.evidence ?? '';
  if (!/[A-Za-z0-9]/.test(what)) problems.push(`${r.row}: the Seen cell is empty`);
  else if (['pass', 'fail'].includes(result) && /^(as expected|works|ok|correct|fine)\.?$/i.test(what)) problems.push(`${r.row}: "${what}" does not say what was seen`);
  const basisRow = live.get(id);
  if (/\bheld\b/.test(basisRow.marks ?? '') && /Ask owner:/i.test(basisRow.then ?? '') && ['pass', 'fail'].includes(result)) problems.push(`${r.row}: is held for its owner, so it cannot ${result}`);
  if (result === 'fail' && !/\bF\d+\b/.test(what)) problems.push(`${r.row}: a fail names its finding (F01)`);
  if (result === 'fail' || (result === 'pass' && (SENSITIVE.test(basisRow.marks ?? '') || /^(safety|personal data)\b/i.test(what)))) {
    const link = (proof.match(/\]\(([^)\s]+)\)/) || [])[1];
    if (!link) problems.push(`${r.row}: a ${result} here needs evidence, as a link`);
    else if (!/^https?:/.test(link) && !fs.existsSync(path.resolve(path.dirname(resultsFile), decodeURI(link)))) problems.push(`${r.row}: evidence ${link} does not exist`);
  }
}
for (const id of live.keys()) if (![...seen].some((s) => s === id || s.replace(/[a-z]$/, '') === id)) problems.push(`${id}: no result; write "not run" and why`);
for (const id of live.keys()) if (seen.has(id) && [...seen].some((s) => s !== id && s.replace(/[a-z]$/, '') === id)) problems.push(`${id}: is split and whole at once; keep only the split rows`);

const top = src.split(/^## /m)[0];
for (const l of ['Build', 'Run by', 'Data', 'Counts']) if (!new RegExp(`^${l}:[ \\t]*\\S`, 'm').test(top)) problems.push(`no "${l}:" line at the top`);
const said = (top.match(/^Counts:(.*)$/m) || [])[1];
if (said) for (const r of RESULTS) {
  const n = Number((said.match(new RegExp(`(\\d+) ${r}\\b`)) || [])[1] ?? 0);
  if (n !== count[r]) problems.push(`Counts says ${n} ${r}; the table has ${count[r]}`);
}
for (const f of new Set((section(src, 'Results').match(/\bF\d+\b/g) ?? []))) if (!new RegExp(`^### ${f}\\b`, 'm').test(src)) problems.push(`${f} is named but has no finding block`);
const words = src.split(/[\s|]+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
if (words > MAX_WORDS) problems.push(`${words} words; the limit is ${MAX_WORDS}`);

console.log(`words: ${words} of ${MAX_WORDS}`);
console.log(`results: ${RESULTS.map((r) => `${count[r]} ${r}`).join(', ')}`);
for (const p of problems) console.log(`FAIL ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
