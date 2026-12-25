#!/usr/bin/env node
// Checks a PRD against the size rules in references/prd-format.md.
// Plain Node, no dependencies. Usage: node check-prd-size.mjs <PRD file>
// Prints the body words, the number of rules, the longest rule and the longest decision.
// Exits 1 when any is over its limit, 2 when it cannot read a PRD.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const BODY_MAX = 2500;
export const RULE_MAX = 60;
const NOT_BODY = /^(decisions|change log)\b/i;

// Every word a reader reads. Claim labels, "[E: path]", "[I]" and "[A]", are not counted,
// so nobody drops one to fit.
export function words(text) {
  return text.replace(/\[(?:E:[^\]]*|I|A)\]/g, ' ').split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

// The level-two sections of a PRD; "" holds what sits above the first.
export function sections(src) {
  const out = [{ name: '', lines: [] }];
  for (const line of src.replace(/\r/g, '').replace(/^---\n[\s\S]*?\n---\n/, '').split('\n')) {
    const h = line.match(/^##\s+(.*)$/);
    if (h) out.push({ name: h[1].trim(), lines: [] });
    else out[out.length - 1].lines.push(line);
  }
  return out;
}

// The numbered rules under "## Rules", each with its follow-on lines, up to the first sub-heading.
export function rules(src) {
  const sec = sections(src).find((s) => /^rules\b/i.test(s.name));
  const out = [];
  for (const line of sec?.lines ?? []) {
    if (/^#{3,}\s/.test(line)) break;
    const m = line.match(/^(\d+)\.\s+(.*)$/);
    if (m) out.push({ n: Number(m[1]), text: m[2] });
    else if (out.length && line.trim()) out[out.length - 1].text += ` ${line.trim()}`;
  }
  return out;
}

export function checkPrd(src) {
  const all = sections(src);
  const body = all.filter((s) => !NOT_BODY.test(s.name))
    .reduce((n, s) => n + words(s.name) + words(s.lines.join('\n')), 0);
  const rs = rules(src).map((r) => ({ ...r, words: words(r.text) }));
  const problems = [];
  if (body > BODY_MAX) problems.push(`body is ${body} words, over ${BODY_MAX}: cut the release, do not trim words`);
  if (!rs.length) problems.push('no numbered rules under "## Rules"');
  for (const r of rs) if (r.words > RULE_MAX) problems.push(`rule ${r.n} is ${r.words} words, over ${RULE_MAX}: split it, one behaviour each`);
  // A decision is one line that opens with its number: "- **PRD-001 D1 · ...".
  let longest = 0;
  let count = 0;
  for (const line of all.filter((s) => /^decisions\b/i.test(s.name)).flatMap((s) => s.lines)) {
    const t = line.trim();
    if (!t || /^(none|empty)\b/i.test(t)) continue;
    const id = t.match(/^(?:[-*]\s+)?(?:\*\*)?(?:PRD-\d+\s+)?(D\d+)\b/);
    if (!id) { problems.push(`Decisions holds a line that is not a one-line decision: "${t.slice(0, 50)}"`); continue; }
    count += 1;
    const n = words(t);
    longest = Math.max(longest, n);
    if (n > RULE_MAX) problems.push(`decision ${id[1]} is ${n} words, over ${RULE_MAX}: keep the call, and leave the reasons in the grill record`);
  }
  const top = rs.reduce((a, b) => (b.words > (a?.words ?? -1) ? b : a), null);
  return { body, rules: rs.length, top, decisions: count, longest, problems };
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const file = process.argv[2];
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    console.error('Usage: node check-prd-size.mjs <PRD file>');
    process.exit(2);
  }
  const r = checkPrd(fs.readFileSync(file, 'utf8'));
  console.log(`Body: ${r.body} words (limit ${BODY_MAX})`);
  console.log(`Rules: ${r.rules}`);
  console.log(`Longest rule: ${r.top ? `rule ${r.top.n}, ${r.top.words} words` : 'none'} (limit ${RULE_MAX})`);
  console.log(`Decisions: ${r.decisions}, longest ${r.longest} words (limit ${RULE_MAX})`);
  const max = 10;
  for (const p of r.problems.slice(0, max)) console.log(`FAIL ${p}`);
  if (r.problems.length > max) console.log(`FAIL and ${r.problems.length - max} more`);
  console.log(r.problems.length ? 'Over the limit.' : 'ok');
  process.exit(r.problems.length ? 1 : 0);
}
