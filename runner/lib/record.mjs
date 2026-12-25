// The run record, the queue for the person, their questions and the track record.
// Shapes follow skills/run-the-line/references/run-record.md and verify-before-send's grader-format.md.
import fs from 'node:fs';
import path from 'node:path';
import { addDays, parse, same, sha, today } from './files.mjs';

const RUN = /^factory\/runs\/(RUN-(\d{4}-\d{2}-\d{2})-(\d+))\//;

// Every run folder, oldest first.
export function allRuns(ws) {
  const runs = new Map();
  for (const file of ws.files.keys()) {
    const m = file.match(RUN);
    if (m && !runs.has(m[1])) runs.set(m[1], { id: m[1], date: m[2], n: Number(m[3]), dir: `factory/runs/${m[1]}` });
  }
  return [...runs.values()].sort((a, b) => a.date.localeCompare(b.date) || a.n - b.n);
}
const textOf = (ws, file) => (ws.files.has(file) ? String(ws.files.get(file)) : '');

export function runsFor(ws, ideaId) {
  return allRuns(ws).map((r) => {
    const input = textOf(ws, `${r.dir}/input.md`);
    const data = parse(input).data ?? {};
    return { ...r, input, station: data.station, graded: data.graded, links: (data.links ?? []).map(String) };
  }).filter((r) => r.links.includes(ideaId));
}

const section = (text, title) => text.split(new RegExp(`^## ${title}\\s*$`, 'm'))[1]?.split(/^## /m)[0]?.trim() ?? '';

// Changes the runner queued that the person has neither applied nor turned down.
// Applied: the workspace file is no longer what it was. Turned down: the .proposed file is gone.
export function openChanges(ws, run) {
  const raw = textOf(ws, `${run.dir}/proposed/index.json`);
  if (!raw) return null;
  let list;
  try { list = JSON.parse(raw); } catch { return [{ path: `${run.dir}/proposed/index.json`, why: 'the queue index does not parse' }]; }
  return list.filter((c) => c.proposed && ws.files.has(c.proposed) && sha(ws.files.get(c.path) ?? null) === c.before);
}

// Is a change to this artifact still waiting? The newest run that names it says so.
// A run that only asked questions, all answered since, says nothing: the one before it does.
export function waiting(ws, artifactId) {
  const names = new RegExp(`\\b${artifactId}(?![\\w-])`);
  for (const run of allRuns(ws).reverse()) {
    if (!names.test(textOf(ws, `${run.dir}/outputs.md`))) continue;
    const queued = openChanges(ws, run);
    if (queued) return queued.length > 0;
    const asked = readQuestions(textOf(ws, `${run.dir}/questions.md`));
    if (asked.some((q) => !q.answer)) return true;
    if (asked.length) continue;
    const text = section(textOf(ws, `${run.dir}/outputs.md`), 'Waiting for you').replace(/~~[\s\S]*?~~/g, '').trim();
    return text !== '' && !/^nothing\b/i.test(text);
  }
  return false;
}

// Questions: one block each, answered by writing after "Answer:".
export function readQuestions(text) {
  return text.split(/^## (?=Q\d+)/m).slice(1).map((b) => ({
    key: b.match(/^Q\d+(?: \(([^)]+)\))?/)?.[1] ?? null,
    question: b.match(/^Question: (.*)$/m)?.[1]?.trim() ?? '',
    answer: b.split(/^Answer:/m)[1]?.trim() ?? '',
  }));
}
export function questionsFor(ws, ideaId, station) {
  const open = [];
  const answered = [];
  for (const r of runsFor(ws, ideaId).filter((x) => !station || x.station === station)) {
    const file = `${r.dir}/questions.md`;
    for (const q of readQuestions(textOf(ws, file))) (q.answer ? answered : open).push({ ...q, file, run: r.id });
  }
  return { open, answered };
}

export function openQueue(ws, ideaId) {
  return runsFor(ws, ideaId).flatMap((r) => (openChanges(ws, r) ?? []).map((c) => ({ ...c, file: `${r.dir}/queue.md` })));
}

const oneLine = (t) => String(t ?? '').replace(/\s+/g, ' ').trim();

// What a session had made when it stopped to ask: kept to be read, and for the next session to finish.
export function writeDrafts(root, run, changes) {
  const index = changes.map((c) => ({ path: c.path, before: sha(c.before), draft: `${run.dir}/drafts/${c.path}.draft` }));
  if (!index.length) return [];
  changes.forEach((c, i) => {
    fs.mkdirSync(path.dirname(path.join(root, index[i].draft)), { recursive: true });
    fs.writeFileSync(path.join(root, index[i].draft), c.after);
  });
  fs.writeFileSync(path.join(root, run.dir, 'drafts', 'index.json'), `${JSON.stringify(index, null, 2)}\n`);
  return index.map((d) => d.draft);
}

// The drafts to carry on from: the station's newest, unless a version was graded since.
// A draft of a file that has changed since is left out, and so is one the person deleted.
// The new run takes over the old one's transcripts and notes, so every mention of the old run is renamed.
export function readDrafts(ws, ideaId, station, next) {
  const run = runsFor(ws, ideaId).filter((r) => r.station === station && (ws.files.has(`${r.dir}/drafts/index.json`) || ['pass', 'fail'].includes(r.graded))).at(-1);
  if (!run) return [];
  const rename = (t) => String(t).replace(new RegExp(`${run.id}(?!\\d)`, 'g'), next.id);
  try {
    return JSON.parse(textOf(ws, `${run.dir}/drafts/index.json`))
      .filter((d) => ws.files.has(d.draft) && sha(ws.files.get(d.path) ?? null) === d.before)
      .map((d) => ({ path: rename(d.path), bytes: binary(ws.files.get(d.draft)) ? ws.files.get(d.draft) : Buffer.from(rename(ws.files.get(d.draft))) }));
  } catch { return []; }
}

export function questionsFile(run, ideaId, station, owner, questions, drafts = []) {
  return `---
id: ${run.id}-questions
type: run
title: Questions on ${ideaId} at station ${station}
status: draft
station: ${station}
owner: ${JSON.stringify(owner)}
links: [${ideaId}]
sources: []
updated: ${today()}
graded: none
light: amber
---

# Questions on ${ideaId} at station ${station}

Write your answer after each "Answer:", then run the same command again.
${drafts.length ? `
Read these first. They are the unfinished drafts the questions are about, not graded, and the next session carries on from them:
${drafts.map((d) => `- \`${d}\``).join('\n')}
` : ''}
${questions.map((q, i) => `## Q${i + 1}${q.key ? ` (${q.key})` : ''}

Question: ${oneLine(q.question)}
Recommended: ${oneLine(q.recommended) || 'none given'}
Why it matters: ${oneLine(q.why) || 'not said'}
Answer:
`).join('\n')}`;
}

// A new run folder. mkdir fails if it exists, so two runs never share one.
export function openRun(root) {
  const base = path.join(root, 'factory', 'runs');
  fs.mkdirSync(base, { recursive: true });
  const date = today();
  const used = fs.readdirSync(base).map((d) => d.match(new RegExp(`^RUN-${date}-(\\d+)$`))?.[1]).filter(Boolean).map(Number);
  for (let n = Math.max(0, ...used) + 1; ; n++) {
    const id = `RUN-${date}-${n}`;
    try {
      fs.mkdirSync(path.join(base, id));
      return { id, dir: `factory/runs/${id}` };
    } catch (e) { if (e.code !== 'EEXIST') throw e; }
  }
}

export function inputFile({ run, ideaId, station, owner, inputs, links, asked, conditions, level, cls, light, graded, applied }) {
  const list = (a) => `[${a.join(', ')}]`;
  return `---
id: ${run.id}
type: run
title: ${ideaId} at station ${station.id}
status: draft
station: ${station.id}
owner: ${JSON.stringify(owner)}
links: ${list([...new Set([ideaId, ...links])])}
sources: ${list(inputs)}
updated: ${today()}
graded: ${graded}
light: ${applied}
---

# ${ideaId} at station ${station.id}

## Asked
${asked}

## Station
${station.id} (stage ${station.stage ?? 'none'}), skill ${station.skill}. ${conditions.length ? conditions.join(' ') : 'No condition to read.'}

## Inputs passed
${inputs.map((f) => `- \`${f}\``).join('\n') || '- none'}
- done_when: as in \`factory/line.yaml\`
- workspace: a scratch copy of the workspace

## Gate
- Action class of the station's write: ${cls} (${light})
- Autonomy level: ${level}
`;
}

export function outputsFile({ run, outputs, grade, applied, happened, assumptions, notes, waitingFor }) {
  const lines = (a) => a.map((x) => `- ${x}`).join('\n');
  return `# Outputs of ${run.id}

## Outputs
${outputs.length ? lines(outputs) : 'None.'}

## Grade
${grade}

## Light applied
${applied}

## What happened
${happened}

## Assumptions taken
${assumptions.length ? lines(assumptions) : 'None.'}

## Notes
${notes.length ? lines(notes) : 'None.'}

## Waiting for you
${waitingFor.length ? lines(waitingFor) : 'Nothing.'}
`;
}

// The changed block of a text file: line number, before and after, with the equal ends cut off.
export function changedBlock(before, after) {
  const a = before == null ? [] : String(before).split('\n');
  const b = after == null ? [] : String(after).split('\n');
  let s = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let e = 0;
  while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++;
  return { line: s + 1, before: a.slice(s, a.length - e).join('\n'), after: b.slice(s, b.length - e).join('\n') };
}
const binary = (b) => b != null && Buffer.from(b).subarray(0, 8000).includes(0);
const fence = (t) => {
  const ticks = '`'.repeat(Math.max(3, ...[...t.matchAll(/`{3,}/g)].map((m) => m[0].length + 1)));
  return `${ticks}text\n${t}\n${ticks}`;
};

// Write the queue: queue.md to read, and a full copy of each proposed file beside it.
// A copy ends in .proposed so nothing reads it as a live artifact.
export function writeQueue(root, run, { ideaId, station, owner, changes }) {
  const dir = path.join(root, run.dir, 'proposed');
  const index = changes.map((c) => {
    const proposed = `${run.dir}/proposed/${c.path}${c.after == null ? '.delete' : ''}.proposed`;
    fs.mkdirSync(path.dirname(path.join(root, proposed)), { recursive: true });
    fs.writeFileSync(path.join(root, proposed), c.after ?? `Delete ${c.path}\n`);
    return { path: c.path, kind: c.kind, class: c.cls, light: c.light, before: sha(c.before), proposed };
  });
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.json'), `${JSON.stringify(index, null, 2)}\n`);
  const blocks = changes.map((c, i) => {
    const head = `## ${i + 1}. \`${c.path}\`

- Why it waits: ${c.why}
- Class and light: ${c.cls}, ${c.light}
- Proposed: \`${index[i].proposed}\``;
    if (binary(c.before) || binary(c.after)) return `${head}\n\nNot a text file: ${c.before?.length ?? 0} bytes before, ${c.after?.length ?? 0} after.`;
    const d = changedBlock(c.before, c.after);
    return `${head}\n\nBefore${c.before == null ? ' (no such file)' : `, from line ${d.line}`}:\n\n${fence(d.before)}\n\nAfter${c.after == null ? ' (deleted)' : ''}:\n\n${fence(d.after)}`;
  });
  const text = `---
id: ${run.id}-queue
type: run
title: Changes waiting on ${ideaId} at station ${station}
status: draft
station: ${station}
owner: ${JSON.stringify(owner)}
links: [${ideaId}]
sources: []
updated: ${today()}
graded: none
light: ${changes.some((c) => c.light === 'red') ? 'red' : 'amber'}
---

# Changes waiting on ${ideaId} at station ${station}

None of these has been made. To take one, copy its proposed file over the real one (or delete the file, where that is the change). To turn one down, delete its proposed file. Where the path starts with outside/, the change is not to a workspace file: do it yourself if you want it, then delete the proposed file. The line moves on once each is settled.

${blocks.join('\n\n')}
`;
  fs.writeFileSync(path.join(root, run.dir, 'queue.md'), text);
}

// The grader's last line, read exactly. Anything else is a fail and Red, and so is a pass
// whose own findings hold a blocker or a major.
export function readGrade(text) {
  const last = String(text ?? '').split(/\r?\n/).filter((l) => l.trim()).at(-1) ?? '';
  const m = last.match(/^GRADE: (pass|fail) LIGHT: (green|amber|red)$/);
  const findings = section(String(text ?? ''), 'Findings').replace(/\n*GRADE:.*$/s, '');
  if (!m) return { grade: 'fail', light: 'red', findings, why: 'the grade line could not be read' };
  if (m[1] === 'pass' && /^\s*(?:\d+\.|-)\s*\**(?:blocker|major)\b/im.test(findings)) return { grade: 'fail', light: 'red', findings, why: 'the grader wrote pass over a blocker or a major' };
  return { grade: m[1], light: m[1] === 'fail' ? 'red' : m[2], findings, why: '' };
}

// Give grader.md the frontmatter the standard asks for, whatever the grader wrote there.
export function graderFile(text, { run, station, owner, ideaId, links, sources, subject }) {
  const body = String(text).replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').replace(/^\s+/, '');
  return `---
id: ${run.id}-grade
type: run
title: ${`Grade for ${subject} at station ${station}`.slice(0, 65)}
status: draft
station: ${station}
owner: ${JSON.stringify(owner)}
links: [${[...new Set([ideaId, ...links])].join(', ')}]
sources: [${sources.join(', ')}]
updated: ${today()}
graded: none
light: green
---

${body}`;
}

const HEADER = `# Track record

| Date | Skill | Artifact | Call | Confidence | Check date | Outcome | Note |
|---|---|---|---|---|---|---|---|
`;

// The grade's own row, placed after the last row dated on or before it.
export function addGradeRow(root, { run, station, ids, result, graderText }) {
  const file = path.join(root, 'record', 'track-record.md');
  const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : HEADER;
  const contract = section(String(graderText ?? ''), 'Contract');
  const date = today();
  const confidence = contract.match(/Confidence:\**\s*(high|medium|low|0?\.\d+|1(?:\.0)?)\b/i)?.[1]?.toLowerCase() ?? 'low';
  const check = contract.match(/Check date:\**\s*(\d{4}-\d{2}-\d{2})/i)?.[1] ?? addDays(date, result.grade === 'pass' ? 30 : 1);
  const count = (w) => (result.findings.match(new RegExp(`^\\s*(?:\\d+\\.|-)\\s*\\**${w}\\b`, 'gim')) ?? []).length;
  const found = ['blocker', 'major', 'minor'].map((w) => [count(w), w]).filter(([n]) => n).map(([n, w]) => `${n} ${w}${n > 1 ? 's' : ''}`).join(', ');
  const call = `${result.grade === 'pass' ? 'Pass' : 'Fail'} at ${station}: ${result.why || found || 'no findings'}`;
  const row = `| ${date} | verify-before-send | ${ids.join(', ')} | ${call} | ${confidence} | ${check} | open | ${run.id} |`;
  const lines = text.replace(/\n*$/, '\n').split('\n');
  let at = -1;
  lines.forEach((l, i) => {
    const d = l.match(/^\|\s*(\d{4}-\d{2}-\d{2})\s*\|/)?.[1];
    if (/^\|[-| :]+\|\s*$/.test(l) && at < 0) at = i;
    if (d && d <= date) at = i;
  });
  if (at < 0) lines.splice(-1, 0, row); else lines.splice(at + 1, 0, row);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, lines.join('\n'));
}

// The lines a session added to the track record, put into the record as it stands now.
export function mergeRecord(before, after, now) {
  const old = new Set(String(before ?? HEADER).split('\n'));
  const added = String(after).split('\n').filter((l) => l.trim() && !old.has(l));
  return Buffer.from(`${String(now ?? HEADER).replace(/\n*$/, '\n')}${added.map((l) => `${l}\n`).join('')}`);
}

// Did the new text only add lines? Then nothing already recorded was changed.
export function onlyAdds(before, after) {
  const b = String(after).split('\n');
  let i = 0;
  for (const l of String(before).replace(/\n$/, '').split('\n')) {
    while (i < b.length && b[i] !== l) i++;
    if (i++ >= b.length) return false;
  }
  return !same(before, after);
}
