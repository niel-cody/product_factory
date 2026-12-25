#!/usr/bin/env node
// Check one workspace: frontmatter, links, graded stations and quotes.
// Usage: node scripts/check-workspace.mjs <path-to-workspace> [--unlabelled <file> ...] [--hedges <file> ...] [--movers <file> ...] [--stale <file> ...]
// With --hedges, it lists each line in the named files that sizes or counts with a hedge word
// ("usually", "often", "a little") and has no evidence label or figure behind it.
// With --movers, it lists each decision's Confidence cell that names nothing that would move it.
// With --stale, it lists each line naming another artifact as "updated <date>" when that is no
// longer its date, and each change log line still waiting on a yes.
// With --unlabelled, it also lists each line in the named files that carries no label,
// or a sentence after its last label, for the self-audit to read: a line that makes a claim
// gets a label, a lead-in does not.
// The same check `npm run check` runs on every example, for a person's own folder.
import path from 'node:path';
import { Report } from './lib/util.mjs';
import fs from 'node:fs';
import { isWorkspace, checkWorkspace, unlabelledLines, hedgeLines, moverless, staleLines } from './lib/workspace.mjs';
import { readFrontmatter } from './lib/util.mjs';

const target = process.argv[2];
if (!target) {
  console.error('Usage: node scripts/check-workspace.mjs <path-to-workspace> [--unlabelled <file> ...] [--hedges <file> ...] [--movers <file> ...] [--stale <file> ...]');
  process.exit(2);
}
const ws = path.resolve(target);
if (!isWorkspace(ws)) {
  console.error(`${ws}: no .factory/config.yaml, so this is not a workspace`);
  process.exit(2);
}
const report = new Report('Workspace');
checkWorkspace(ws, report);
for (const w of report.warnings) console.log(`warn  ${w}`);
for (const e of report.errors) console.log(`FAIL  ${e}`);
const args = process.argv.slice(3);
// A flag may be given more than once; every list after it counts.
const listed = (name) => {
  const out = [];
  args.forEach((a, at) => {
    if (a !== name) return;
    const rest = args.slice(at + 1);
    const end = rest.findIndex((r) => r.startsWith('--'));
    out.push(...(end < 0 ? rest : rest.slice(0, end)));
  });
  return out;
};
const open = (f) => {
  // A file is named from the workspace, or from where the command runs.
  const file = [path.resolve(ws, f), path.resolve(f)].find((p) => fs.existsSync(p));
  if (!file) console.log(`FAIL  ${f} does not exist in ${ws} or here`);
  return file;
};
for (const f of listed('--stale')) {
  const file = open(f);
  if (!file) continue;
  const { body } = readFrontmatter(file);
  for (const m of staleLines(body ?? '', ws)) console.log(`stale ${f}:${m.line}: ${m.why}: ${m.text.slice(0, 100)}`);
}
for (const f of listed('--movers')) {
  const file = open(f);
  if (!file) continue;
  const { data, body } = readFrontmatter(file);
  for (const m of moverless(body ?? '', ws, String(data?.id ?? ''))) console.log(`mover ${f}:${m.line}: ${m.text.slice(0, 100)}`);
}
for (const f of listed('--hedges')) {
  const file = open(f);
  if (!file) continue;
  const { body } = readFrontmatter(file);
  for (const h of hedgeLines(body ?? '')) console.log(`hedge ${f}:${h.line}: "${h.word}": ${h.text.slice(0, 100)}`);
}
{
  for (const f of listed('--unlabelled')) {
    const file = open(f);
    if (!file) continue;
    const { body } = readFrontmatter(file);
    for (const u of unlabelledLines(body ?? '')) console.log(`read  ${f}:${u.line}: ${u.text.slice(0, 100)}`);
  }
}
console.log(report.ok ? `pass  ${ws}` : `${report.errors.length} problem(s) in ${ws}`);
process.exit(report.ok ? 0 : 1);
