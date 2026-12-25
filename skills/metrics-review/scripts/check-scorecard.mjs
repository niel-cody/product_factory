#!/usr/bin/env node
// Checks a metrics review against its PRD. Plain Node, no dependencies.
// Usage: node check-scorecard.mjs <record/MET-n.md> <prds/PRD-n.md>
// Fails: a target that is not in the PRD word for word, a PRD metric with no row, a verdict
// outside the set, a rate with no counts, an open target given a hit or a miss, a reading
// over six sentences, or a page over 600 words. Exits 1 on a failure, 2 on a missing file.
import fs from 'node:fs';

const MAX_WORDS = 600;
const MAX_SENTENCES = 6;
const VERDICTS = ['hit', 'missed', 'too early', 'cannot be measured'];
const KILL = ['tripped', 'not tripped', 'too early', 'cannot be measured'];
const KINDS = ['headline', 'guardrail', 'diagnostic', 'kill signal', 'decision trigger'];

const [met, prd] = process.argv.slice(2);
if (![met, prd].every((f) => f && fs.existsSync(f))) { console.error('Usage: node check-scorecard.mjs <MET file> <PRD file>'); process.exit(2); }
const load = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
const unlabel = (t) => t.replace(/`?\[(?:E:[^\]]*|I|A)\]`?/g, ' ');
const norm = (t) => unlabel(t).replace(/[*`]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const section = (t, name) => (t.match(new RegExp(`^## ${name}[ \\t]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'mi')) || [])[1] || '';
// The section's first table, as objects keyed by column.
function table(text) {
  const lines = text.split('\n').map((l) => l.trim());
  const at = lines.findIndex((l) => l.startsWith('|'));
  if (at < 0) return [];
  const cells = (l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const head = cells(lines[at]);
  const out = [];
  for (const l of lines.slice(at + 2)) {
    if (!l.startsWith('|')) break;
    const c = cells(l);
    out.push(Object.fromEntries(head.map((h, i) => [h, c[i] ?? ''])));
  }
  return out;
}

const body = load(met);
const source = load(prd);
const plain = norm(source);
const problems = [];

const words = unlabel(body).split(/[\s|]+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
console.log(`words: ${words} of ${MAX_WORDS}`);
if (words > MAX_WORDS) problems.push(`${words} words; the limit is ${MAX_WORDS}`);

const rows = table(section(body, 'Scorecard'));
console.log(`rows: ${rows.length}`);
if (!rows.length) problems.push('no table under "## Scorecard"');
for (const r of rows) {
  const name = `"${r.Metric ?? '?'}" (${r.Kind ?? 'no kind'})`;
  const kind = norm(r.Kind ?? '');
  const verdict = norm(r.Verdict ?? '');
  const target = norm(r.Target ?? '');
  if (!KINDS.includes(kind)) problems.push(`${name}: the kind is one of ${KINDS.join(', ')}`);
  // A trigger's line comes from its decision, not the PRD, so the row has to say which decision.
  if (kind === 'decision trigger') { if (!/\bDEC-\d+/.test(Object.values(r).join(' '))) problems.push(`${name}: name the decision that sets this trigger`); }
  else if (!target || !plain.includes(target)) problems.push(`${name}: target "${r.Target ?? ''}" is not in the PRD word for word`);
  const set = ['kill signal', 'decision trigger'].includes(kind) ? KILL : VERDICTS;
  if (!set.includes(verdict)) problems.push(`${name}: verdict "${r.Verdict ?? ''}" is not one of ${set.join(', ')}`);
  if (/\bopen: q\d+/.test(target) && ['hit', 'missed', 'tripped', 'not tripped'].includes(verdict)) problems.push(`${name}: the target is still open in the PRD, so it has no hit or miss`);
  const result = unlabel(r.Result ?? '');
  if (/\d/.test(result) && /%|per 1,?0+\b/.test(`${result} ${r.Metric ?? ''}`) && !/\d[\d,]* of \d/.test(result)) problems.push(`${name}: a rate with no counts; write it as "1.77 (11 of 620)"`);
}

const wanted = table(section(source, 'Goals and success metrics')).filter((r) => r.Target);
if (!wanted.length) problems.push('no metrics table under "## Goals and success metrics" in the PRD');
const have = rows.map((r) => norm(r.Target ?? ''));
for (const w of wanted) if (!have.includes(norm(w.Target))) problems.push(`the PRD's "${w.Metric}" has no row with its target`);

const reading = unlabel(section(body, 'Reading')).trim();
const sentences = reading.split(/[.!?]+["')]*(?:\s+|$)/).filter((s) => /[A-Za-z]/.test(s)).length;
console.log(`reading: ${sentences} of ${MAX_SENTENCES} sentences`);
if (!sentences) problems.push('no text under "## Reading"');
if (sentences > MAX_SENTENCES) problems.push(`the reading is ${sentences} sentences; the limit is ${MAX_SENTENCES}`);

for (const p of problems) console.log(`FAIL ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
