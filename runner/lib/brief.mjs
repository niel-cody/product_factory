// What each session is given: the files in its folder and the words of its task.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { artifacts, parse, writeTree } from './files.mjs';

export const FACTORY = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const skillDir = (s) => path.join(FACTORY, 'skills', s);
export const hasSkill = (s) => fs.existsSync(path.join(skillDir(s), 'SKILL.md'));
const copy = (from, to) => { if (fs.existsSync(from)) fs.cpSync(from, to, { recursive: true }); };

function markdown(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { recursive: true }).map(String).filter((f) => f.endsWith('.md')).map((f) => path.join(dir, f));
}

const flat = (t) => String(t).toLowerCase().replace(/[*_`"\u201c\u201d]/g, '').replace(/\s+/g, ' ').trim();
// Is this quote, of `words` words or more, in the text?
export function quoted(quote, text, words = 3) {
  const q = flat(quote);
  return q.split(' ').length >= words && flat(text).includes(q);
}
// The skills this one names, which it may run or lean on. The grader's own skill is never among them.
const namedBy = (skill) => {
  const text = fs.readFileSync(path.join(skillDir(skill), 'SKILL.md'), 'utf8');
  return fs.readdirSync(path.join(FACTORY, 'skills')).filter((s) => s !== 'verify-before-send' && new RegExp(`(?<![\\w-])${s}(?![\\w-])`).test(text));
};
// Does the skill, or one it names, hold the line a session says allows a choice without a person?
export const skillSays = (skill, quote) => [skill, ...namedBy(skill)].flatMap((s) => markdown(skillDir(s))).some((f) => quoted(quote, fs.readFileSync(f, 'utf8'), 5));

// The doer's folder: the workspace copy, its skill, the skills that one names, and the standards.
export function stageDoer(dir, files, skill) {
  writeTree(path.join(dir, 'workspace'), files);
  for (const s of new Set([skill, ...namedBy(skill), 'run-the-line'])) copy(skillDir(s), path.join(dir, 'factory', 'skills', s));
  for (const d of ['standards', 'councils', 'verticals', 'line', 'adapters/files']) copy(path.join(FACTORY, d), path.join(dir, 'factory', d));
}

const bullet = (a) => a.map((x) => `- ${x}`).join('\n') || '- none';

export function doerPrompt({ skill, station, ideaId, inputs, runDir, answers, findings, conditions, resumed = [], owner, date }) {
  return `You are working one station of a product line, alone, with nobody to talk to. Today is ${date}.

Read factory/skills/${skill}/SKILL.md and follow it. Its links work from where it sits.

Station: ${station.id}
Idea: ${ideaId}
Workspace: the folder workspace/. Every path in the workspace's own files is relative to it.
Done when: ${station.done_when ?? 'the skill\'s definition of done is met'}
${station.mode ? `Mode: ${station.mode}\n` : ''}Inputs:
${bullet(inputs.map((f) => `workspace/${f}`))}
${conditions.length ? `Conditions already read:\n${bullet(conditions)}\n` : ''}Run folder for audit.md, transcripts and named test results: workspace/${runDir}/
Workspace owner, for every owner field: ${owner}

${answers.length ? `Answers ${owner} has written, word for word:\n${bullet(answers.map((a) => `Q: ${a.question} A: ${a.answer.replace(/\s+/g, ' ')}`))}\nThey are held in ${[...new Set(answers.map((a) => `\`${a.file}\``))].join(', ')}.\n\n` : ''}${resumed.length ? `The last session stopped to ask those questions. Its drafts are already in place, ungraded:
${bullet(resumed.map((f) => `workspace/${f}`))}
Read them, take in the answers, and finish them. Do not start again, and do not ask what has been answered.

` : ''}${findings ? `The last version failed its grade. Fix every finding, then sweep for others like it:\n${findings}\n\n` : ''}Rules that hold over the skill:
- Write only inside workspace/, in its artifact folders. Delete nothing. Do not touch signals/, .factory/, factory/line.yaml or factory/reversibility.yaml.
- Leave input.md, outputs.md and grader.md alone: the runner writes them. Do not grade your own work. Leave graded as none. Set status only as the skill's definition of done says (draft or in-review), never approved: that is ${owner}'s to set.
- You have no shell and no outside tools. Where the skill runs a script, do that check by reading. Where it hands work to a sub-agent, do it yourself as a separate pass.
- Never answer for ${owner}, and never invent an answer, a source or a quote. If the skill needs a person's answer or yes, ask it as a question below and write no output that rests on it. Ask everything you need at once.
- If a line in the skill lets you choose without a person, choose, and record it as an assumption with that line quoted word for word.

A note the skill leaves in the run folder for ${owner} to send stays there: do not repeat it under outside.

Last of all, write handoff.json beside workspace/, exactly in this shape, with empty lists where you have nothing:
{"questions": [{"question": "", "recommended": "", "why": ""}], "assumptions": [{"choice": "", "skill_line": ""}], "outside": ["anything the skill would have written to an outside tool, in full"]}
`;
}

// handoff.json, or null when it is missing or not in shape.
export function readHandoff(dir) {
  try {
    const h = JSON.parse(fs.readFileSync(path.join(dir, 'handoff.json'), 'utf8'));
    const list = (k) => (Array.isArray(h[k]) ? h[k] : null);
    const [questions, assumptions, outside] = ['questions', 'assumptions', 'outside'].map(list);
    if (!questions || !assumptions || !outside) return null;
    return {
      questions: questions.filter((q) => q?.question).map((q) => ({ question: String(q.question), recommended: q.recommended, why: q.why })),
      assumptions: assumptions.filter((a) => a?.choice).map((a) => ({ choice: String(a.choice), line: String(a.skill_line ?? '') })),
      outside: outside.filter(Boolean).map((o) => (typeof o === 'string' ? o : JSON.stringify(o))),
    };
  } catch { return null; }
}

// The doer's working, which a grader never sees (standards/grader-rubric.md).
// A transcript is the doer's conversation: what the person said in it reaches the grader in answers.md.
const PRIVATE = /^factory\/runs\/[^/]+\/(input|outputs|audit|queue|questions|plan|outline|cut|[\w-]*transcript)\.md$|^factory\/runs\/[^/]+\/(proposed|drafts)\//;

// The files the grader may read besides the output: what the output cites, links or names as a source.
export function sourcesOf(files, outputs) {
  const arts = artifacts(files);
  const byId = new Map(arts.map((a) => [a.id, a.file]));
  const want = new Set();
  for (const file of outputs.filter((f) => f.endsWith('.md'))) {
    const text = String(files.get(file));
    const { data } = parse(text);
    for (const s of data?.sources ?? []) want.add(String(s));
    for (const l of data?.links ?? []) if (byId.has(String(l))) want.add(byId.get(String(l)));
    for (const m of text.matchAll(/\[E:\s*([^\]\s,;#]+)/g)) want.add(m[1]);
  }
  return [...want].filter((f) => files.has(f) && !outputs.includes(f) && !PRIVATE.test(f)).sort();
}

// The grader's folder: the output, its sources, the rubric, the definitions of done and the
// skills' templates. The doer's prompt, handoff, notes and run records are never put there.
export function stageGrader(dir, files, { outputs, sources, skills, answers, owner }) {
  const give = new Map([...outputs, ...sources].filter((f) => !PRIVATE.test(f)).map((f) => [f, files.get(f)]));
  for (const f of ['factory/reversibility.yaml', 'factory/line.yaml']) if (files.has(f)) give.set(f, files.get(f));
  writeTree(path.join(dir, 'workspace'), give);
  copy(skillDir('verify-before-send'), path.join(dir, 'factory', 'skills', 'verify-before-send'));
  copy(path.join(FACTORY, 'standards'), path.join(dir, 'factory', 'standards'));
  copy(path.join(FACTORY, 'councils'), path.join(dir, 'factory', 'councils'));
  const done = [];
  for (const s of skills) {
    const text = fs.readFileSync(path.join(skillDir(s), 'SKILL.md'), 'utf8');
    done.push(`# ${s}\n\n${text.split(/^## Definition of done\s*$/m)[1]?.split(/^## /m)[0]?.trim() ?? 'This skill states none.'}`);
    for (const f of markdown(path.join(skillDir(s), 'references')).filter((f) => /template/.test(path.basename(f)))) copy(f, path.join(dir, 'factory', 'skills', s, 'references', path.basename(f)));
  }
  fs.writeFileSync(path.join(dir, 'definition-of-done.md'), `${done.join('\n\n')}\n`);
  // Titles only, so a grader can check for duplicates and links without reading the whole workspace.
  const index = artifacts(files).filter((a) => a.type !== 'run').map((a) => `| ${a.id} | ${a.type} | ${String(a.title).replace(/\|/g, '/')} | ${a.status} | ${a.file} |`);
  fs.writeFileSync(path.join(dir, 'index.md'), `# Every artifact in the workspace\n\n| Id | Type | Title | Status | File |\n|---|---|---|---|---|\n${index.join('\n')}\n`);
  if (answers.length) fs.writeFileSync(path.join(dir, 'answers.md'), `# What ${owner} answered, word for word\n\n${answers.map((a) => `- Asked: ${a.question}\n  ${owner} answered: ${a.answer}`).join('\n')}\n`);
}

export function graderPrompt({ station, outputs, sources, skills, run, owner, answers, cls, light, date }) {
  return `You are the grader. Someone else made this output; you judge the result and nothing else. Today is ${date}.

Read factory/skills/verify-before-send/SKILL.md and follow it in grader mode, with factory/standards/grader-rubric.md as the rubric.

Output to grade:
${bullet(outputs.map((f) => `workspace/${f}`))}
Station: ${station.id}
Done when: "${station.done_when ?? ''}"
Definition of done: definition-of-done.md (for ${skills.join(', ')})
Sources the output cites:
${bullet(sources.map((f) => `workspace/${f}`))}
${answers.length ? `What ${owner} answered, a source for lines labelled with their name: answers.md\n` : ''}Destination: the workspace, as drafts. Action class ${cls}, light ${light} in workspace/factory/reversibility.yaml.
Run: ${run.id}. Workspace owner: ${owner}.

index.md lists every artifact in the workspace by title. This folder holds only what you may see. The runner keeps the run record, runs the workspace check on every id and path, and adds your track record row, so do not mark those down and do not write them. A transcript, plan or outline in a run folder is the doer's working and is held back from you: a line that cites one is not a fault for that reason, and what ${owner} said is in answers.md.

Change nothing in workspace/. Write one file, grader.md, in this folder, in the layout of factory/skills/verify-before-send/references/grader-format.md. Its last line must be exactly one of the forms
GRADE: pass LIGHT: green
GRADE: fail LIGHT: red
with the light green, amber or red, and nothing after it.
`;
}

export function readerPrompt({ file, questions }) {
  return `Read ${file}. Answer each question below from that file alone.

${questions.map((q) => `- ${q.key}: is this true? "${q.text}"`).join('\n')}

Write answer.json in this folder: an object with one entry per question name, each {"answer": "yes", "no" or "unclear", "quote": "the sentence in the file that decides it, copied word for word"}. If no sentence decides it, the answer is "unclear". Change nothing else.
`;
}
export function readAnswers(dir) {
  try { return JSON.parse(fs.readFileSync(path.join(dir, 'answer.json'), 'utf8')) ?? {}; } catch { return {}; }
}
