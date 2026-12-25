#!/usr/bin/env node
// Works out the release verdict from a verdict file's tables and checks the file against it. Plain Node.
// Usage: node check-verdict.mjs <tests/REL-n-verdict.md> [<tests/STORY-n-basis.md> ...]
// With basis files, it also fails when a live scenario has no row. Exits 1 on a problem, 2 when it cannot read a file.
import fs from 'node:fs';
import path from 'node:path';

const MAX_WORDS = 700;
const MAX_BUG_WORDS = 200;
const [file, ...bases] = process.argv.slice(2);
const missing = [file, ...bases].find((f) => !f || !fs.existsSync(f));
if (!file || missing) { console.error(`${missing ? `Cannot read ${missing}. ` : ''}Usage: node check-verdict.mjs <verdict file> [<basis file> ...]`); process.exit(2); }

const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
const section = (text, name) => (text.match(new RegExp(`^## ${name}[ \\t]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm')) || [])[1] || '';
const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/^`(.*)`$/, '$1'));
const words = (t) => t.split(/[\s|]+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
const blank = (c) => !c || /^(-|none|n\/a)$/i.test(c);

const problems = [];
const body = read(file);
// Rows as objects keyed by the header, so a missing column is named.
const table = (name, want) => {
  const lines = section(body, name).split('\n').filter((l) => l.trim().startsWith('|'));
  if (!lines.length) { problems.push(`no table under "## ${name}"`); return []; }
  const head = cells(lines[0]).map((h) => h.toLowerCase());
  for (const w of want) if (!head.includes(w)) problems.push(`"## ${name}" has no "${w}" column`);
  return lines.slice(2).map((l) => { const c = cells(l); return Object.fromEntries(head.map((h, i) => [h, c[i] ?? ''])); });
};
const rows = table('Rows', ['row', 'harm', 'result', 'build', 'evidence', 'looked at by', 'finding']);
const finds = table('Findings', ['id', 'oracle', 'sort', 'from', 'severity', 'seen', 'blocks', 'state', 'goes to']);
const accepted = /^## Known faults accepted/m.test(body) ? table('Known faults accepted', ['finding', "the owner's words", 'name', 'date']) : [];
const said = ((body.match(/^Verdict:\s*(.+)$/m) || [])[1] || '').trim().replace(/\.$/, '');
const build = ((body.match(/^Build:\s*([^,\n]+)/m) || [])[1] || '').trim();
if (!build) problems.push('no "Build:" line');
const decided = ((body.match(/^Release decision:\s*(.+)$/m) || [])[1] || '').trim();
if (decided && !/^none yet\b/i.test(decided) && !/\bDEC-\d+\b/.test(decided)) problems.push('the release decision names no DEC file: record it with decision-log, or write "none yet"');
if (!rows.length) problems.push('no rows, so there is nothing to give a verdict on');

const RESULTS = ['pass', 'fail', 'blocked', 'not run'];
const HARMS = ['money', 'permission', 'safety', 'personal data', 'none'];
const SORTS = ['bug', 'improvement', 'question', 'idea', 'scenario'];
const STATES = ['open', 'unconfirmed', 'fixed', 'accepted', 'closed'];
const SEVERITIES = ['critical', 'high', 'medium', 'low'];
const ids = (c) => c.match(/\bF\d+\b/g) || [];
const harmful = (r) => r.harm.split(/\s*,\s*/).some((h) => h !== 'none' && HARMS.includes(h));
const byId = new Map();
const red = [];
const amber = [];

for (const f of finds) {
  const is = f.id || '(no id)';
  if (byId.has(f.id)) problems.push(`${is} is used twice`);
  byId.set(f.id, f);
  if (!SORTS.includes(f.sort)) problems.push(`${is}: sort "${f.sort}" is not one of ${SORTS.join(', ')}`);
  if (!STATES.includes(f.state)) problems.push(`${is}: state "${f.state}" is not one of ${STATES.join(', ')}`);
  const blocks = /^B[1-4]\b/.test(f.blocks);
  if (f.sort !== 'bug') {
    if (blocks) problems.push(`${is}: only a bug can block`);
    if (f.sort === 'question' && f.state !== 'closed') amber.push(`${is} is an open question`);
    continue;
  }
  const [n, m] = (f.seen.match(/^(\d+) of (\d+)/) || []).slice(1).map(Number);
  if (blank(f.oracle)) problems.push(`${is}: a bug with no oracle is a question`);
  if (blank(f.from)) problems.push(`${is}: where it came from is blank`);
  if (!SEVERITIES.includes(f.severity)) problems.push(`${is}: severity "${f.severity}" is not one of ${SEVERITIES.join(', ')}`);
  if (!n || n > m) problems.push(`${is}: Seen should read like "2 of 3"`);
  if (!blocks && f.blocks !== 'no') problems.push(`${is}: Blocks should be B1 to B4, or no`);
  if (/^B[14]\b/.test(f.blocks) && n < 2) problems.push(`${is}: ${f.blocks} needs it seen at least twice`);
  if (f.severity === 'critical' && !blocks && n >= 2) problems.push(`${is}: critical and confirmed, so it blocks (B4)`);
  if (f.severity === 'critical' && !blocks && n === 1 && f.state === 'open') problems.push(`${is}: critical and seen once, so its state is unconfirmed`);
  if (f.state === 'unconfirmed' && blocks) problems.push(`${is}: it blocks, so it is open, not unconfirmed`);
  if (f.state === 'unconfirmed') amber.push(`${is} is unconfirmed`);
  else if (blocks && f.state !== 'closed') red.push(`${is} blocks by ${f.blocks.slice(0, 2)}`);
  else if (f.state === 'open' || f.state === 'fixed') amber.push(`${is} is a known fault, not closed or accepted`);
  if (f.state === 'accepted') {
    const a = accepted.find((x) => ids(x.finding).includes(f.id));
    if (!a || blank(a["the owner's words"]) || blank(a.name) || !/^\d{4}-\d{2}-\d{2}$/.test(a.date)) problems.push(`${is}: accepted, but Known faults accepted has no words, name and date for it`);
  }
  if (f.state === 'closed' && !rows.some((r) => ids(r.finding).includes(f.id) && r.result === 'pass' && r.build === build)) problems.push(`${is}: closed, but no row that names it passes on ${build}`);
  if (f.state !== 'unconfirmed') {
    const bug = (f['goes to'].match(/BUG-\d{3,}/) || [])[0];
    const dir = path.join(path.dirname(file), 'bugs');
    const name = bug && fs.existsSync(dir) && fs.readdirSync(dir).find((x) => x.startsWith(`${bug}-`) && x.endsWith('.md'));
    if (!name) problems.push(`${is}: no file for ${bug ?? 'this bug'} in bugs/`);
  }
}

// Every bug file keeps to its size, the closed ones and the ones sorted again included.
const bugDir = path.join(path.dirname(file), 'bugs');
for (const name of fs.existsSync(bugDir) ? fs.readdirSync(bugDir).filter((x) => /^BUG-\d+.*\.md$/.test(x)) : []) {
  const w = words(read(path.join(bugDir, name)));
  if (w > MAX_BUG_WORDS) problems.push(`${name}: ${w} words; the limit is ${MAX_BUG_WORDS}`);
}

const seenRows = new Set();
const count = Object.fromEntries(RESULTS.map((r) => [r, 0]));
for (const r of rows) {
  if (seenRows.has(r.row)) problems.push(`${r.row} is listed twice`);
  seenRows.add(r.row);
  if (!RESULTS.includes(r.result)) { problems.push(`${r.row}: result "${r.result}" is not one of ${RESULTS.join(', ')}`); continue; }
  count[r.result]++;
  if (!r.harm.split(/\s*,\s*/).every((h) => HARMS.includes(h))) problems.push(`${r.row}: harm "${r.harm}" is not one of ${HARMS.join(', ')}`);
  for (const id of ids(r.finding)) if (!byId.has(id)) problems.push(`${r.row} names ${id}, which is not in Findings`);
  if (blank(r.evidence)) problems.push(`${r.row}: no evidence; a result without it is not run, with the reason`);
  if (r.result !== 'pass') amber.push(`${r.row}: ${r.result}`);
  else if (r.build !== build) amber.push(`${r.row} passed on ${r.build || 'no named build'}, not ${build}`);
  else if (harmful(r) && blank(r['looked at by'])) amber.push(`${r.row} (${r.harm}) passed, but no person has looked at it`);
  if (r.result === 'fail' && !ids(r.finding).length) problems.push(`${r.row}: fail, but names no finding`);
  if (r.result === 'fail') for (const f of ids(r.finding).map((id) => byId.get(id)).filter(Boolean)) {
    if (f.state === 'closed' && f.sort === 'bug') problems.push(`${r.row} fails on ${f.id}, which is closed`);
    if (harmful(r) && f.sort === 'bug' && f.blocks === 'no') problems.push(`${r.row} (${r.harm}) fails on ${f.id}, so it blocks (B3)`);
  }
}

for (const b of bases) {
  const story = (path.basename(b).match(/^STORY-\d+/) || [])[0];
  if (!story) { problems.push(`${b}: a basis file is named STORY-n-basis.md`); continue; }
  const live = section(read(b), 'Scenarios').split('\n').filter((l) => /^\s*\|\s*\**S\d+\**\s*\|/.test(l) && !/\bretired\b/.test(l)).map((l) => l.match(/S\d+/)[0]);
  if (!live.length) problems.push(`${b}: no live scenarios found`);
  for (const s of live) if (![...seenRows].some((r) => new RegExp(`^${story} ${s}[a-z]?$`).test(r))) problems.push(`${story} ${s} is in the basis but has no row here`);
}

const verdict = red.length ? 'Red' : amber.length ? 'Amber' : 'Green';
if (said !== verdict) problems.push(`the file says "${said || 'no verdict'}"; the tables give ${verdict}`);
const total = words(body.replace(section(body, 'Rows'), '').replace(section(body, 'Findings'), ''));
if (total > MAX_WORDS) problems.push(`${total} words outside the rows and findings; the limit is ${MAX_WORDS}`);

console.log(`rows: ${RESULTS.map((r) => `${count[r]} ${r}`).join(', ')}`);
console.log(`words outside the rows and findings: ${total} of ${MAX_WORDS}`);
console.log(`verdict from the tables: ${verdict}`);
for (const w of red.length ? red : amber) console.log(`  ${w}`);
for (const p of problems) console.log(`FAIL ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
