#!/usr/bin/env node
// Checks an impact list (impact.md) against the workspace, by step 6 of decision-log.
// Plain Node, no dependencies.
// Usage: node check-impact.mjs <workspace> <impact.md> [--words "phrase one,phrase two"]
// 1. Each row naming one line ("Line 108") must find the words it quotes under "Says now" on that line.
// 2. With --words, each line outside factory/runs/ and record/ that holds one of the phrases (a state a change
//    ends, such as "awaiting sign-off" or "unsigned") must appear in some row, by file and line.
// Prints one line per problem and exits 1 if there is any. A clean run is a floor, not a pass.
import fs from 'node:fs';
import path from 'node:path';

const [ws, impact, ...rest] = process.argv.slice(2);
if (!ws || !impact || !fs.existsSync(ws) || !fs.existsSync(impact)) {
  console.error('Usage: node check-impact.mjs <workspace> <impact.md> [--words "a,b"]');
  process.exit(2);
}
const wi = rest.indexOf('--words');
const words = wi >= 0 ? (rest[wi + 1] || '').split(',').map((w) => w.trim().toLowerCase()).filter(Boolean) : [];

const src = fs.readFileSync(impact, 'utf8');
const rows = [];
let inList = false;
for (const line of src.split('\n')) {
  if (/^##\s/.test(line)) inList = /^##\s+the list/i.test(line);
  if (!inList || !/^\s*\|/.test(line) || /^\s*\|\s*-/.test(line) || /^\s*\|\s*#\s*\|/.test(line)) continue;
  rows.push(line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()));
}

const problems = [];
const listed = new Map(); // file -> set of line numbers
for (const r of rows) {
  const file = ((r[1] || '').match(/`([^`]+)`/) || [])[1];
  if (!file) continue;
  const nums = [...(r[2] || '').matchAll(/\b[Ll]ines?\s+(\d+)(?:\s*(?:to|-|and)\s*(\d+))?/g)];
  const set = listed.get(file) || new Set();
  for (const m of nums) {
    const a = Number(m[1]); const b = m[2] ? Number(m[2]) : a;
    for (let i = a; i <= b; i++) set.add(i);
  }
  for (const m of (r[2] || '').matchAll(/\b(\d+)\b/g)) set.add(Number(m[1]));
  listed.set(file, set);
  if (nums.length !== 1 || nums[0][2]) continue;
  const p = path.join(ws, file);
  if (!fs.existsSync(p)) { problems.push(`row ${r[0]}: ${file} does not exist`); continue; }
  const text = fs.readFileSync(p, 'utf8').split('\n')[Number(nums[0][1]) - 1] || '';
  const quote = ((r[3] || '').match(/"([^"]{12,})"/) || [])[1];
  if (quote && !text.includes(quote.replace(/\.\.\.$/, '').slice(0, 40))) {
    problems.push(`row ${r[0]}: ${file} line ${nums[0][1]} does not hold "${quote.slice(0, 50)}"; recheck the line number`);
  }
}

if (words.length) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(d, e.name);
    const rel = path.relative(ws, full);
    if (e.isDirectory()) return /^(factory[\\/]runs|record|node_modules|\.)/.test(rel) ? [] : walk(full);
    return /\.md$/.test(e.name) ? [rel] : [];
  });
  for (const rel of walk(ws)) {
    const lines = fs.readFileSync(path.join(ws, rel), 'utf8').split('\n');
    lines.forEach((l, i) => {
      const low = l.toLowerCase();
      const hit = words.find((w) => low.includes(w));
      if (!hit || /^- \d{4}-\d{2}-\d{2}/.test(l.trim())) return; // change log lines record the day
      const set = listed.get(rel.split(path.sep).join('/'));
      if (!set || !set.has(i + 1)) problems.push(`${rel}: line ${i + 1} holds "${hit}" but no row lists it`);
    });
  }
}

console.log(problems.length ? problems.join('\n') : 'clean');
process.exit(problems.length ? 1 : 0);
