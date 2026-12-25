// Spec validation and the skill standard check (standards/skill-standard.md).
import fs from 'node:fs';
import path from 'node:path';
import { readFrontmatter, relativeLinks, lineCount, listDirs, rel, ROOT } from './util.mjs';

export const TIERS = ['way-in', 'workflow', 'job', 'step', 'scheduled'];
export const STAGES = ['discover', 'define', 'design', 'deliver', 'build', 'verify', 'launch', 'learn', 'all', 'context'];
export const STATUSES = ['in-progress', 'new', 'stable', 'archived'];
export const SECTIONS = ['What it is', 'The map', 'Mode', 'Workflow', 'Definition of done', 'Output contract', 'Teach notes'];
const ALLOWED_KEYS = new Set(['name', 'description', 'license', 'metadata', 'user-invocable', 'compatibility', 'allowed-tools']);
const MAX_LINES = 150;

export function loadSkills(skillsDir = path.join(ROOT, 'skills')) {
  return listDirs(skillsDir).map((dir) => {
    const file = path.join(dir, 'SKILL.md');
    if (!fs.existsSync(file)) return { dir, name: path.basename(dir), missing: true };
    const fm = readFrontmatter(file);
    return { dir, file, name: path.basename(dir), ...fm };
  });
}

// Validate one skill folder. `known` is the set of skill names in the catalogue.
export function validateSkill(skill, known = new Set(), report) {
  const where = rel(skill.dir);
  const err = (m) => report.error(`${where}: ${m}`);
  const warn = (m) => report.warn(`${where}: ${m}`);
  if (skill.missing) return err('no SKILL.md');
  if (skill.error) return err(skill.error);
  const d = skill.data;

  // 1. Spec validation.
  if (d.name !== skill.name) err(`name "${d.name}" does not match folder "${skill.name}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(d.name ?? ''))) err('name must be lowercase letters, digits and single hyphens');
  if (String(d.name ?? '').length > 64) err('name longer than 64 characters');
  for (const k of Object.keys(d)) if (!ALLOWED_KEYS.has(k)) err(`frontmatter field "${k}" is not allowed (put it under metadata)`);
  if (typeof d.description !== 'string' || !d.description.trim()) err('description missing');
  else {
    const n = d.description.length;
    if (n > 500) err(`description is ${n} characters; the cap is 500`);
    else if (n > 450 || n < 300) warn(`description is ${n} characters; aim for 300 to 450`);
    if (!/do not/i.test(d.description)) err('description has no do-NOT case');
    else if (known.size > 1) {
      const named = [...known].filter((s) => s !== d.name && new RegExp(`\\b${s}\\b`).test(d.description));
      if (!named.length) err('description do-NOT cases name no other skill in the catalogue');
    }
    if (/\u2014/.test(d.description)) err('description contains an em dash');
  }
  if (d.license !== 'Apache-2.0') err('license must be Apache-2.0');
  const md = d.metadata ?? {};
  if (!TIERS.includes(md.tier)) err(`metadata.tier must be one of ${TIERS.join(', ')}`);
  if (!STAGES.includes(md.stage)) err(`metadata.stage must be one of ${STAGES.join(', ')}`);
  if (md.station === undefined || md.station === '') err('metadata.station missing');
  if (!STATUSES.includes(md.status)) err(`metadata.status must be one of ${STATUSES.join(', ')}`);
  if (!md['tested-on']) err('metadata.tested-on missing');
  const hidden = d['user-invocable'] === false;
  if (['step', 'scheduled'].includes(md.tier) && !hidden) err(`a ${md.tier} sets user-invocable: false`);
  if (['way-in', 'workflow', 'job'].includes(md.tier) && hidden) err(`a ${md.tier} must not be hidden`);

  // 2. Standard check.
  const lines = lineCount(skill.text);
  if (lines > MAX_LINES) err(`SKILL.md is ${lines} lines; the limit is ${MAX_LINES}`);
  const headings = [...skill.body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  let at = -1;
  // Any call carries the four parts of standards/output-contract.md, or the section says it makes none.
  const contract = (skill.body ?? '').match(/\n## Output contract\n([\s\S]*?)(?=\n## |$)/)?.[1] ?? '';
  if (contract && !/\bmakes no call\b/i.test(contract)) {
    const missing = ['baseline', 'trade-off', 'confidence', 'check date'].filter((part) => !contract.toLowerCase().includes(part));
    if (missing.length) err(`Output contract does not name: ${missing.join(', ')}`);
  }

  for (const s of SECTIONS) {
    const i = headings.findIndex((h) => h.toLowerCase().startsWith(s.toLowerCase()));
    if (i === -1) err(`missing section "## ${s}"`);
    else if (i < at) err(`section "## ${s}" is out of order`);
    else at = i;
  }
  if (/\u2014/.test(skill.body)) err('SKILL.md contains an em dash');
  checkLinks(skill.file, skill.text, err);

  const refs = path.join(skill.dir, 'references');
  if (!fs.existsSync(path.join(refs, 'teach.md'))) err('references/teach.md missing');
  if (fs.existsSync(refs)) {
    for (const entry of fs.readdirSync(refs, { withFileTypes: true })) {
      const p = path.join(refs, entry.name);
      if (entry.isDirectory()) { err(`references/${entry.name}/ is nested; references are one level deep`); continue; }
      if (!entry.name.endsWith('.md')) continue;
      const text = fs.readFileSync(p, 'utf8');
      const n = lineCount(text);
      if (n > MAX_LINES) err(`references/${entry.name} is ${n} lines; the limit is ${MAX_LINES}`);
      checkLinks(p, text, err);
    }
  }
}

function checkLinks(file, text, err) {
  for (const link of relativeLinks(text)) {
    const target = path.resolve(path.dirname(file), decodeURI(link));
    if (!fs.existsSync(target)) err(`${path.basename(file)} links to ${link}, which does not exist`);
  }
}

export function listing(skills) {
  return skills.filter((s) => s.data)
    .map((s) => `${s.data.name}: ${String(s.data.description).replace(/\s+/g, ' ').trim()}`)
    .sort();
}
