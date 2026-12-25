#!/usr/bin/env node
// Checks a set of stories against their PRD, by references/story-contract.md.
// Plain Node, no dependencies.
// Usage: node check-set.mjs <story file or folder> ... [--release n] [--prd <file>]
// The PRD is the one each story links, found in ../prds/ beside the stories, unless --prd names it.
// Prints one line per problem and exits 1 if there is any, 2 if there is no live story to read.
// It cannot tell whether a criterion says what its rule says: the source check reads that.
import fs from 'node:fs';
import path from 'node:path';
import { bodyOf, criteria, field, isMain, start } from './count-words.mjs';

function section(src, name) {
  const lines = bodyOf(src).split('\n');
  const from = lines.findIndex((l) => l.toLowerCase().startsWith(`## ${name}`));
  if (from < 0) return null;
  const rest = lines.slice(from + 1);
  const to = rest.findIndex((l) => /^## /.test(l));
  return to < 0 ? rest : rest.slice(0, to);
}

function rows(lines) {
  return (lines ?? []).filter((l) => /^\s*\|/.test(l)).slice(2)
    .map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
}

// The numbers after a word: "Rules 1, 3 and 5 to 7" gives 1, 3, 5, 6 and 7.
function numbers(text, word) {
  const out = new Set();
  for (const m of text.matchAll(new RegExp(`\\b${word}s?\\s+(\\d+(?:(?:,\\s*|\\s+and\\s+|,\\s+and\\s+|\\s+to\\s+)\\d+)*)\\b`, 'gi'))) {
    for (const r of m[1].matchAll(/(\d+)(?:\s+to\s+(\d+))?/g)) {
      for (let i = Number(r[1]); i <= Number(r[2] ?? r[1]); i++) out.add(i);
    }
  }
  return out;
}

// The ids a PRD holds: numbered rules, rows of the who may change it table, D and Q numbers.
export function readPrd(file) {
  const src = fs.readFileSync(file, 'utf8').replace(/\r/g, '');
  const sec = section(src, 'rules') ?? [];
  const sub = sec.findIndex((l) => /^###/.test(l));
  const ruleLines = sub < 0 ? sec : sec.slice(0, sub);
  const table = sec.slice(sec.findIndex((l) => /^###\s+who may change it/i.test(l)) + 1);
  const all = (re) => new Set([...bodyOf(src).matchAll(re)].map((m) => Number(m[1])));
  return {
    name: path.basename(file),
    id: (path.basename(file).match(/^PRD-\d+/) || [])[0],
    rules: new Set(ruleLines.map((l) => l.match(/^(\d+)\.\s/)).filter(Boolean).map((m) => Number(m[1]))),
    rows: rows(table).length,
    // A row nobody can change has nothing to allow or refuse, so no criterion has to prove it.
    changeable: rows(table).map((r, k) => [k + 1, r[1] ?? '']).filter(([, who]) => !/^nobody\b/i.test(who)).map(([n]) => n),
    decisions: all(/\bD(\d+)\b/g),
    questions: all(/\bQ(\d+)\b/g),
  };
}

function findPrd(story, given) {
  if (given) return given;
  const id = (field(story.src, 'links').match(/\bPRD-\d+\b/) || [])[0];
  const dir = path.join(path.dirname(path.resolve(story.file)), '..', 'prds');
  if (!id || !fs.existsSync(dir)) return null;
  const hits = fs.readdirSync(dir).filter((f) => new RegExp(`^${id}(?:-(?!grill\\.md$).*)?\\.md$`).test(f));
  return hits.length === 1 ? path.join(dir, hits[0]) : null;
}

const oqLines = (src) => (section(src, 'open questions') ?? []).filter((l) => /^\s*(?:[-|]\s*)?(?:\*\*)?OQ\d+/.test(l));
const oqIds = (src) => new Set(oqLines(src).map((l) => Number(l.match(/OQ(\d+)/)[1])));

export function checkSet({ live, whole, prd: given }) {
  const problems = [];
  const prds = new Map();
  const covered = new Map();
  const coveredRows = new Map();

  for (const story of live) {
    const { src, file } = story;
    const id = field(src, 'id');
    const say = (msg) => problems.push(`${id || path.basename(file)}: ${msg}`);
    const body = bodyOf(src);
    const dir = path.dirname(path.resolve(file));
    const sibling = (n) => fs.readdirSync(dir).find((f) => new RegExp(`^STORY-0*${n}(?:\\D.*)?\\.md$`).test(f));

    const prdFile = findPrd(story, given);
    if (!prdFile) say('no single PRD found from its links; pass --prd <file>');
    else if (!prds.has(prdFile)) {
      prds.set(prdFile, readPrd(prdFile));
      covered.set(prdFile, new Set());
      coveredRows.set(prdFile, new Set());
    }
    const prd = prds.get(prdFile);

    // 1. Criteria are tagged with this story's id, from AC1 upward, and read Given, When, Then.
    const acs = criteria(src);
    if (!acs.length) say('no tagged acceptance criteria');
    acs.forEach((l, i) => {
      const n = Number(l.match(/@AC(\d+)/)[1]);
      if (n !== i + 1) say(`criterion ${i + 1} is tagged AC${n}`);
      if (!l.includes(`@${id} `)) say(`AC${n} is not tagged @${id}`);
      if (!/\bGiven\b[\s\S]*\bWhen\b[\s\S]*\bThen\b/.test(l)) say(`AC${n} is not Given, When, Then`);
      // 2. Each criterion closes with the rule, row, decision or scope line it rests on.
      const cites = [...l.matchAll(/\(([^()]*)\)/g)].map((m) => m[1]).filter((c) => /\brules?\s+\d|\brows?\s+\d|\bD\d+\b|\bDEC-\d+|\bScope\b/i.test(c));
      if (!cites.length) say(`AC${n} cites no PRD rule, row, scope line or decision`);
      if (prd) for (const r of numbers(cites.join('; '), 'rule')) covered.get(prdFile).add(r);
      if (prd) for (const r of numbers(cites.join('; '), 'row')) coveredRows.get(prdFile).add(r);
    });

    // 3. Every example row names a criterion that exists, and gives its source.
    const examples = rows(section(src, 'examples'));
    if (!examples.length) say('no examples table');
    const seen = new Set();
    for (const r of examples) {
      if (!/^E\d+$/.test(r[0]) || seen.has(r[0])) say(`example row "${r[0]}" has no id of its own`);
      seen.add(r[0]);
      const named = [...(r[1] ?? '').matchAll(/AC(\d+)/g)].map((m) => Number(m[1]));
      if (!named.length) say(`${r[0]} names no criterion`);
      for (const n of named) if (n < 1 || n > acs.length) say(`${r[0]} names AC${n}, which the story does not hold`);
      if (r.length < 6 || !r[r.length - 1]) say(`${r[0]} gives no source`);
    }

    // 4. Every id cited exists in the PRD. A bracket that opens with another PRD is not this one's.
    if (prd) {
      const text = body.replace(/\(PRD-\d+[^()]*\)/g, (m) => (m.startsWith(`(${prd.id}`) ? m : ' '));
      for (const n of numbers(text, 'rule')) if (!prd.rules.has(n)) say(`cites Rule ${n}, which ${prd.name} does not hold`);
      for (const n of numbers(text, 'row')) if (n < 1 || n > prd.rows) say(`cites row ${n}, which ${prd.name} does not hold`);
      for (const m of new Set([...text.matchAll(/\bD(\d+)\b/g)].map((x) => Number(x[1])))) if (!prd.decisions.has(m)) say(`cites D${m}, which ${prd.name} does not hold`);
      for (const m of new Set([...text.matchAll(/\bQ(\d+)\b/g)].map((x) => Number(x[1])))) if (!prd.questions.has(m)) say(`cites Q${m}, which ${prd.name} does not hold`);
    }

    // 5. Open questions have an owner and a date, and every OQ named is one some story holds.
    for (const l of oqLines(src)) {
      if (!/Owner:\s*[A-Z][^,|]*,\s*by\s+\d{4}-\d{2}-\d{2}/.test(l)) say(`OQ${l.match(/OQ(\d+)/)[1]} has no "Owner: <name>, by <date>"`);
    }
    for (const m of body.matchAll(/(?:STORY-(\d+)\s+)?\bOQ(\d+)\b/g)) {
      const other = m[1] && `STORY-${m[1]}` !== id ? sibling(Number(m[1])) : null;
      if (m[1] && `STORY-${m[1]}` !== id && !other) continue; // reported in 6
      const held = oqIds(other ? fs.readFileSync(path.join(dir, other), 'utf8').replace(/\r/g, '') : src);
      if (!held.has(Number(m[2]))) say(`${m[0]} names a question that story does not hold`);
    }

    // Each test asked for says which example row would show it failing.
    const brief = (section(src, 'build brief') ?? []).join('\n').split(/\*\*Tests to write first\.?\*\*/i)[1];
    for (const l of (brief ?? '').split(/\n\*\*/)[0].split('\n').filter((x) => /^\s*- /.test(x))) {
      if (!/Fails if[^\n]*\bE\d+/.test(l)) say(`test line "${l.trim().slice(2, 42)}" has no "Fails if" with an example row`);
    }

    // 6. Every other story named exists, and every out-of-scope line says where the thing went.
    for (const n of new Set([...src.matchAll(/\bSTORY-(\d+)\b/g)].map((m) => Number(m[1])))) {
      if (`STORY-${String(n).padStart(3, '0')}` !== id && !sibling(n)) say(`names STORY-${String(n).padStart(3, '0')}, which is not in the folder`);
    }
    const out = section(src, 'out of scope');
    if (!out) say('no Out of scope part');
    for (const l of (out ?? []).filter((x) => /^\s*- /.test(x))) {
      if (!/STORY-\d+|PRD-\d+|later release|later PRD|not planned/i.test(l)) say(`Out of scope line "${l.trim().slice(2, 42)}" does not say where it went`);
    }
    for (const part of ['open questions', 'build brief']) if (!section(src, part)) say(`no ${part[0].toUpperCase()}${part.slice(1)} part`);
  }

  // 7. Every PRD rule, and every row of who may change it, is cited by a criterion of a live story. One story alone is not a set.
  for (const [file, prd] of prds) {
    if (!prd.rules.size) { problems.push(`${prd.name}: no numbered rules under "## Rules"`); continue; }
    if (!whole && live.length === 1) { console.log('coverage not checked: one story is not a set'); continue; }
    for (const n of prd.rules) if (!covered.get(file).has(n)) problems.push(`${prd.name}: Rule ${n} is in no live story's criteria`);
    for (const n of prd.changeable) if (!coveredRows.get(file).has(n)) problems.push(`${prd.name}: Who may change it, row ${n} is in no live story's criteria`);
  }
  return [...new Set(problems)];
}

if (isMain(import.meta.url)) {
  const args = start('check-set.mjs');
  const problems = checkSet(args);
  console.log(problems.length ? problems.join('\n') : 'clean');
  process.exit(problems.length ? 1 : 0);
}
