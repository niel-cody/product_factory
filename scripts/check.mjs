#!/usr/bin/env node
// npm run check: every check on the factory. A failing check is fixed, never skipped.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ROOT, Report, repoFiles, isText, rel, listDirs, readFrontmatter } from './lib/util.mjs';
import { loadSkills, validateSkill, listing } from './lib/skills.mjs';
import { isWorkspace, checkWorkspace } from './lib/workspace.mjs';
import { scrub } from './scrub.mjs';
import { scoreQuality } from './eval-quality.mjs';

const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));

// 1 and 2. Spec validation and the standard check, plus a self-test on fixtures.
function checkSkills() {
  const report = new Report('Skills');
  const skills = loadSkills();
  const known = new Set(skills.map((s) => s.name));
  for (const s of skills) validateSkill(s, known, report);
  report.note(`${skills.length} skills`);

  const fx = path.join(ROOT, 'scripts', 'fixtures');
  const good = new Report('fixture');
  validateSkill(loadSkills(fx).find((s) => s.name === 'empty-skill'), new Set(['empty-skill']), good);
  if (!good.ok) report.error(`self-test: the empty fixture skill should pass: ${good.errors.join('; ')}`);
  const bad = new Report('fixture');
  validateSkill(loadSkills(fx).find((s) => s.name === 'broken-skill'), new Set(['broken-skill']), bad);
  if (bad.ok) report.error('self-test: the broken fixture skill should fail');
  else report.note(`self-test: empty skill passes, broken skill fails on ${bad.errors.length} counts`);
  return report;
}

// House voice: no em dashes in anything the repo holds; no banned words in written content.
const BANNED = ['leverage', 'seamless', 'seamlessly', 'empower', 'unlock', 'supercharge', 'game-changing', '10x', 'ai-powered', 'revolutionary', 'cutting-edge', 'best-in-class', 'world-class', 'synergy'];
const VOICE_EXEMPT = new Set(['LICENSE', 'package-lock.json']);
// These pages quote the banned words on purpose, to name them or show the rewrite.
const BANNED_EXEMPT = new Set(['standards/house-style.md']);
function checkVoice() {
  const report = new Report('Voice');
  const bannedRe = new RegExp(`(?<![a-z0-9-])(${BANNED.map((b) => b.replace(/[-]/g, '\\-')).join('|')})(?![a-z0-9-])`, 'i');
  let n = 0;
  for (const f of repoFiles()) {
    const r = rel(f);
    if (VOICE_EXEMPT.has(r) || r.startsWith('scripts/fixtures/') || !isText(f)) continue;
    n++;
    const text = fs.readFileSync(f, 'utf8');
    text.split('\n').forEach((line, i) => {
      if (line.includes('\u2014')) report.error(`${r}:${i + 1} has an em dash`);
      if (/\.(md|mdx|tsx|html|yaml|json)$/.test(r) && !r.startsWith('scripts/') && !BANNED_EXEMPT.has(r) && bannedRe.test(line)) report.error(`${r}:${i + 1} uses a banned word: ${line.match(bannedRe)[1]}`);
    });
  }
  report.note(`${n} files read`);
  return report;
}

// 4. Every example workspace.
function checkWorkspaces() {
  const report = new Report('Workspaces');
  const dirs = listDirs(path.join(ROOT, 'examples')).flatMap((d) => (isWorkspace(d) ? [d] : listDirs(d).filter(isWorkspace)));
  for (const ws of dirs) checkWorkspace(ws, report);
  if (!dirs.length) report.note('no example workspaces yet');
  return report;
}

// Quality eval: every skill that makes a call asks for the four parts, and its example output carries them.
function checkQuality() {
  const report = new Report('Quality eval');
  const r = scoreQuality();
  r.errors.forEach((e) => report.error(e));
  report.note(`${r.score} of ${r.of} over ${r.situations} situations, ${r.proofs} with an output from an example`);
  return report;
}

// 5. Routing eval: the recorded run must match the current listing and clear the pass mark.
export function listingHash() {
  return crypto.createHash('sha256').update(listing(loadSkills()).join('\n')).digest('hex').slice(0, 16);
}
function checkRouting() {
  const report = new Report('Routing eval');
  const skills = loadSkills().filter((s) => s.data);
  if (!skills.length) { report.note('no skills yet'); return report; }
  const evalFile = path.join(ROOT, 'evals', 'routing-eval.json');
  const ev = JSON.parse(fs.readFileSync(evalFile, 'utf8'));
  const names = new Set(skills.map((s) => s.name));
  for (const r of ev.requests) {
    for (const e of [].concat(r.expect)) if (!names.has(e)) report.error(`request ${r.id} expects ${e}, which is not a skill`);
  }
  for (const n of names) if (!ev.requests.some((r) => [].concat(r.expect).includes(n))) report.error(`no routing request expects ${n}`);
  const latestFile = path.join(ROOT, 'evals', 'runs', 'latest.json');
  if (!fs.existsSync(latestFile)) { report.error('no recorded routing run: run the routing eval (evals/README.md)'); return report; }
  const latest = JSON.parse(fs.readFileSync(latestFile, 'utf8'));
  const hash = listingHash();
  if (latest.listing_hash !== hash) report.error(`the skill listing changed since the last routing run (${latest.listing_hash} → ${hash}): run the routing eval`);
  if ((latest.judges ?? 0) < 3) report.error('the last routing run had fewer than three judges');
  if (latest.requests_hash !== crypto.createHash('sha256').update(JSON.stringify(ev.requests)).digest('hex').slice(0, 16)) report.error('the routing requests changed since the last run: run the routing eval');
  const score = latest.correct / latest.total;
  if (!(score >= ev.pass_mark)) report.error(`routing score ${latest.correct} of ${latest.total} is under the pass mark ${ev.pass_mark}`);
  else report.note(`${latest.correct} of ${latest.total} on ${latest.date}, three-judge majority`);
  return report;
}

const CHECKS = {
  skills: checkSkills, scrub: () => { const r = scrub(); r.name = 'Scrub'; return r; }, voice: checkVoice,
  workspaces: checkWorkspaces, routing: checkRouting, quality: checkQuality,
};

let failed = 0;
for (const [key, fn] of Object.entries(CHECKS)) {
  if (only.length && !only.includes(key)) continue;
  const r = fn();
  const mark = r.ok ? 'pass' : 'FAIL';
  console.log(`\n${mark}  ${r.name}`);
  for (const n of r.notes) console.log(`      ${n}`);
  for (const w of r.warnings) console.log(`      warn ${w}`);
  for (const e of r.errors.slice(0, 60)) console.log(`      FAIL ${e}`);
  if (r.errors.length > 60) console.log(`      ... and ${r.errors.length - 60} more`);
  if (!r.ok) failed++;
}
console.log(failed ? `\n${failed} check(s) failed.` : '\nAll checks pass.');
process.exit(failed ? 1 : 0);
