#!/usr/bin/env node
// Checks release copy against its facts table. Plain Node, no dependencies.
// Usage: node check-copy.mjs <launch/REL-n>          checks every piece in the folder
//        node check-copy.mjs --clean <file>          prints the words a reader would see
// A line of copy names its row in a hidden marker: <!-- F2 --> or <!-- F2, K1 -->.
// F, K and G rows (groups) live in facts.md, C rows (launch-pack's claims) in pack.md.
// Fails: a piece over its word limit, a marker with no row, a known fault missing from what the
// team or support reads, or a line that names something
// not live outside a heading that says so. Lists unmarked lines for a person to read.
// Exits 1 on a failure, 2 when it cannot read the files.
import fs from 'node:fs';
import path from 'node:path';

const NOTES = { 'For customers': 200, 'For the team': 120, 'For support': 250 };
const PIECES = { 'announcement.md': 200, 'one-pager.md': 350, 'enablement.md': 400, 'pack.md': 500 };
const STATES = ['shipped', 'shipped, not visible', 'not shipped', 'withdrawn', 'changed'];
const HIDDEN = ['shipped, not visible', 'not shipped'];
const SAYS_NOT = /\bnot\b|\bfaults?\b|\bfails?\b|\blimits?\b/i;

const load = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
const strip = (t) => t.replace(/[ \t]*<!--[\s\S]*?-->/g, '');
const count = (t) => strip(t).split(/[\s|]+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
const isRule = (l) => /^\|[\s:|-]+\|$/.test((l ?? '').trim());

const args = process.argv.slice(2);
if (args[0] === '--clean') {
  if (!args[1] || !fs.existsSync(args[1])) { console.error('Usage: node check-copy.mjs --clean <file>'); process.exit(2); }
  console.log(strip(load(args[1])).trim());
  process.exit(0);
}
const dir = args[0];
if (!dir || !fs.existsSync(path.join(dir, 'facts.md'))) { console.error('Usage: node check-copy.mjs <launch/REL-n>, a folder holding facts.md'); process.exit(2); }

const problems = [];
// Every table row whose first cell is an id, as { id: { Column: value } }.
function rows(text) {
  const out = new Map();
  let head = [];
  text.split('\n').forEach((l, i, all) => {
    if (!l.trim().startsWith('|') || isRule(l)) return;
    if (isRule(all[i + 1])) { head = cells(l); return; }
    const c = cells(l);
    if (!/^[FKGC]\d+$/.test(c[0])) return;
    if (out.has(c[0])) problems.push(`${c[0]} is used by two rows`);
    out.set(c[0], Object.fromEntries(head.map((h, k) => [h, c[k] ?? ''])));
  });
  return out;
}

const facts = rows(load(path.join(dir, 'facts.md')));
const packFile = path.join(dir, 'pack.md');
const claims = fs.existsSync(packFile) ? rows(load(packFile)) : new Map();
const known = new Map([...facts, ...claims]);
if (![...facts.keys()].some((k) => k.startsWith('F'))) problems.push('facts.md has no F rows');
for (const [id, r] of facts) if (id.startsWith('F') && !STATES.includes(r.State)) problems.push(`${id} has the state "${r.State ?? ''}"; use one of: ${STATES.join('; ')}`);
for (const [id, r] of known) if (/^[GC]/.test(id) && !r.Source) problems.push(`${id} has no source`);

// The rows an id rests on that are not live. A claim rests on the F rows its Source names, a group on those in its Rows.
function notLive(id) {
  if (id.startsWith('G')) return ((known.get(id).Rows ?? '').match(/\bF\d+\b/g) ?? []).filter((x) => HIDDEN.includes(facts.get(x)?.State));
  const ids = id.startsWith('C') && !/limit/i.test(known.get(id).Kind ?? '') ? (known.get(id).Source ?? '').match(/\bF\d+\b/g) ?? [] : [id];
  return ids.filter((x) => HIDDEN.includes(facts.get(x)?.State));
}

// Whoever answers for the release meets every known fault, so none may be missing from what they read.
const FAULTS = [...facts.keys()].filter((id) => id.startsWith('K'));
function allFaults(name, text) {
  const named = new Set([...text.matchAll(/<!--([\s\S]*?)-->/g)].flatMap((m) => m[1].match(/\bK\d+\b/g) ?? []));
  for (const id of FAULTS) if (!named.has(id)) problems.push(`${name} leaves out the known fault ${id}`);
}

function readCopy(name, text) {
  let heading = 'opening lines';
  text.split('\n').forEach((l, i, all) => {
    const t = l.trim();
    if (/^#+ /.test(t)) { heading = t.replace(/^#+ /, ''); return; }
    if (!t || isRule(t) || isRule(all[i + 1])) return;
    const ids = [...t.matchAll(/<!--([\s\S]*?)-->/g)].flatMap((m) => m[1].match(/\b[FKGC]\d+\b/g) ?? []);
    if (!ids.length) { if (count(t) > 5) console.log(`READ ${name}, "${heading}": no row for: ${t.slice(0, 90)}`); return; }
    for (const id of ids) {
      if (!known.has(id)) problems.push(`${name}: ${id} has no row`);
      else for (const x of notLive(id)) if (!SAYS_NOT.test(heading)) problems.push(`${name}, "${heading}": names ${x}, which is ${facts.get(x).State}`);
    }
  });
}
function limit(name, text, max) {
  const n = count(text);
  console.log(`${name}: ${n} of ${max} words`);
  if (n > max) problems.push(`${name} is ${n} words; the limit is ${max}`);
}

const notes = path.join(dir, 'notes.md');
if (fs.existsSync(notes)) {
  const parts = load(notes).split(/^(?=## )/m);
  const withdrawal = [...facts.values()].some((r) => r.State === 'withdrawn');
  for (const [h, max] of Object.entries(NOTES)) {
    const part = parts.find((p) => p.split('\n')[0].trim() === `## ${h}`);
    if (!part) { problems.push(`notes.md has no "## ${h}"`); continue; }
    const body = part.split('\n').slice(1).join('\n');
    limit(`notes.md, ${h}`, body, withdrawal && h === 'For customers' ? 120 : max);
    readCopy(`notes.md, ${h}`, body);
    if (h !== 'For customers' && !withdrawal) allFaults(`notes.md, ${h}`, body);
  }
}
for (const [f, max] of Object.entries(PIECES)) {
  const file = path.join(dir, f);
  if (!fs.existsSync(file)) continue;
  const text = load(file);
  limit(f, text, max);
  if (f !== 'pack.md') readCopy(f, text);
  if (f === 'enablement.md') allFaults(f, text);
}

for (const p of problems) console.log(`FAIL ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
