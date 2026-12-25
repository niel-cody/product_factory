#!/usr/bin/env node
// The routing eval. `packet` writes what the judges see; `score` takes the two-of-three majority.
// See evals/README.md. The judges must be fresh sessions that see only the packet.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ROOT } from './lib/util.mjs';
import { loadSkills, listing } from './lib/skills.mjs';

const EV = path.join(ROOT, 'evals', 'routing-eval.json');
const RUNS = path.join(ROOT, 'evals', 'runs');
const hash = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
const cmd = process.argv[2];
const ev = JSON.parse(fs.readFileSync(EV, 'utf8'));
const lines = listing(loadSkills());

if (cmd === 'packet') {
  const out = [
    '# Routing judge packet',
    '',
    'You are judging which skill an AI agent should pick for each request. You see only the listing below.',
    'For each request, answer with the one skill name from the listing that fits best. Answer as JSON:',
    '`{ "R01": "skill-name", "R02": "skill-name", ... }`. Answer every request. Use only names from the listing.',
    '',
    '## The skill listing',
    '',
    ...lines.map((l) => `- ${l}`),
    '',
    '## The requests',
    '',
    ...ev.requests.map((r) => `- ${r.id}: ${r.request}`),
    '',
  ].join('\n');
  fs.mkdirSync(RUNS, { recursive: true });
  fs.writeFileSync(path.join(RUNS, 'packet.md'), out);
  console.log(`Wrote evals/runs/packet.md: ${lines.length} skills, ${ev.requests.length} requests`);
} else if (cmd === 'score') {
  const judges = [1, 2, 3].map((n) => path.join(RUNS, `judge-${n}.json`))
    .filter((f) => fs.existsSync(f)).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
  if (judges.length < 3) { console.error('Three judges are needed: evals/runs/judge-1.json to judge-3.json'); process.exit(1); }
  let correct = 0;
  const splits = [];
  const misses = [];
  const results = ev.requests.map((r) => {
    const picks = judges.map((j) => j[r.id]);
    const counts = picks.reduce((m, p) => m.set(p, (m.get(p) ?? 0) + 1), new Map());
    const [top, n] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    const majority = n >= 2 ? top : null;
    const expect = [].concat(r.expect);
    const ok = majority !== null && expect.includes(majority);
    if (ok) correct++;
    if (majority === null) splits.push(r.id);
    else if (!ok) misses.push(`${r.id}: expected ${expect.join(' or ')}, got ${majority}`);
    return { id: r.id, expect, picks, majority, ok };
  });
  const date = new Date().toISOString().slice(0, 10);
  const run = {
    date, judges: judges.length, correct, total: ev.requests.length,
    score: Math.round((correct / ev.requests.length) * 1000) / 1000,
    listing_hash: hash(lines.join('\n')), requests_hash: hash(JSON.stringify(ev.requests)),
    skills: lines.length, splits, misses, results,
  };
  const name = `routing-${date}-${run.listing_hash}.json`;
  fs.writeFileSync(path.join(RUNS, name), JSON.stringify(run, null, 2) + '\n');
  const { results: _r, ...summary } = run;
  fs.writeFileSync(path.join(RUNS, 'latest.json'), JSON.stringify({ ...summary, run: name }, null, 2) + '\n');
  console.log(`${correct} of ${run.total} (${(run.score * 100).toFixed(1)}%), pass mark ${ev.pass_mark * 100}%`);
  for (const m of misses) console.log(`  miss ${m}`);
  for (const s of splits) console.log(`  split ${s}`);
  for (const n of [1, 2, 3]) fs.rmSync(path.join(RUNS, `judge-${n}.json`), { force: true });
} else {
  console.log('Usage: node scripts/eval-routing.mjs packet|score');
}
