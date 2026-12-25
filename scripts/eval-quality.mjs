#!/usr/bin/env node
// The quality eval: does a skill's advice carry a baseline, a trade-off, a confidence and a check date?
// Two layers. The skill's own Output contract section must ask for all four. Where a situation names a
// proof, an output the skill really made in an example, that output must carry all four as well.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/util.mjs';
import { loadSkills } from './lib/skills.mjs';

const PARTS = {
  baseline: /\b(baseline|current approach|doing nothing|do nothing|if nobody decides)\b/i,
  'trade-off': /\btrade-?offs?\b|\bgives? up\b|\bcosts? us\b|\bwhat it costs\b/i,
  confidence: /\bconfidence\b/i,
  'check date': /\b(check(ed)?( it)? (date|on|by)|check_date|check date|next scan|read back on)\b|\bcheck[^.\n]{0,40}\d{4}-\d{2}-\d{2}/i,
};
export const missingParts = (text) => Object.keys(PARTS).filter((p) => !PARTS[p].test(text));

export function scoreQuality() {
  const { situations } = JSON.parse(fs.readFileSync(path.join(ROOT, 'evals/quality-eval.json'), 'utf8'));
  const skills = new Map(loadSkills().map((s) => [s.name, s]));
  const errors = [];
  let score = 0, of = 0, proofs = 0;
  const seen = new Set();
  for (const s of situations) {
    const skill = skills.get(s.skill);
    if (!skill) { errors.push(`${s.id}: no skill called ${s.skill}`); continue; }
    seen.add(s.skill);
    const contract = (skill.body ?? '').match(/\n## Output contract\n([\s\S]*?)(?=\n## |$)/)?.[1] ?? '';
    const layers = [['SKILL.md', contract]];
    if (s.proof) {
      const f = path.join(ROOT, s.proof);
      if (!fs.existsSync(f)) { errors.push(`${s.id}: the proof ${s.proof} is not there`); continue; }
      proofs++;
      layers.push([s.proof, fs.readFileSync(f, 'utf8')]);
    }
    for (const [where, text] of layers) {
      const missing = missingParts(text);
      of += 4; score += 4 - missing.length;
      if (missing.length) errors.push(`${s.id} ${s.skill}: ${where} lacks ${missing.join(', ')}`);
    }
  }
  for (const [name, s] of skills) {
    const contract = (s.body ?? '').match(/\n## Output contract\n([\s\S]*?)(?=\n## |$)/)?.[1] ?? '';
    if (!/\bmakes no call\b/i.test(contract) && !seen.has(name)) errors.push(`${name} makes calls and has no situation`);
  }
  return { situations: situations.length, proofs, score, of, errors };
}

if (process.argv[1]?.endsWith('eval-quality.mjs')) {
  const r = scoreQuality();
  console.log(`${r.score} of ${r.of} over ${r.situations} situations, ${r.proofs} with an output from an example`);
  for (const e of r.errors) console.log(`  ${e}`);
  process.exit(r.errors.length ? 1 : 0);
}
