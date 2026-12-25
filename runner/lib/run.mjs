// The run loop: pick, do, check, grade, gate, record. One station at a time.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runSession } from './agents.mjs';
import {
  doerPrompt, FACTORY, graderPrompt, hasSkill, quoted, readAnswers, readerPrompt, readHandoff, skillSays, sourcesOf, stageDoer, stageGrader,
} from './brief.mjs';
import { artifacts, classLight, isStopped, loadWorkspace, parse, readTree, same, setFields, stricter, today, writeTree } from './files.mjs';
import { changesBetween, judge, linksOnly, neutralise } from './gate.mjs';
import { board, pick } from './pick.mjs';
import { addGradeRow, mergeRecord, graderFile, inputFile, openQueue, openRun, outputsFile, questionsFile, questionsFor, readDrafts, readGrade, runsFor, writeDrafts, writeQueue } from './record.mjs';

export const EXIT = { ok: 0, usage: 2, person: 3, failed: 4, budget: 5, stop: 6, agent: 7 };

const RECORD = 'record/track-record.md';
const temps = new Set();
function tempDir() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'product-factory-'));
  temps.add(d);
  return d;
}
function drop(d) { fs.rmSync(d, { recursive: true, force: true }); temps.delete(d); }
export function dropAll() { for (const d of [...temps]) drop(d); }

// The repo's own workspace check, on a set of files. Grades still to come are not faults.
export function checkFiles(files) {
  const script = path.join(FACTORY, 'scripts', 'check-workspace.mjs');
  if (!fs.existsSync(script)) return [];
  const dir = tempDir();
  try {
    writeTree(dir, files);
    const r = spawnSync(process.execPath, [script, dir], { cwd: dir, encoding: 'utf8', maxBuffer: 1 << 26 });
    const faults = r.stdout.split('\n').filter((l) => l.startsWith('FAIL')).map((l) => l.slice(4).trim());
    if (r.status !== 0 && !faults.length) return [`the workspace check did not run: ${r.stderr.trim().split('\n').at(-1)}`];
    return faults.filter((l) => !/must be graded pass|which is not graded pass|approved but not graded pass/.test(l));
  } finally { drop(dir); }
}
const newFaults = (before, after) => {
  const plain = (l) => l.replace(/line \d+/g, 'line');
  const old = new Set(before.map(plain));
  return after.filter((l) => !old.has(plain(l)));
};

export function targetStation(ws, to) {
  if (to && !ws.stations.some((s) => s.id === to)) throw new Error(`There is no station "${to}" in factory/line.yaml. It has: ${ws.stations.map((s) => s.id).join(', ')}.`);
  return to ?? (ws.stations.some((s) => s.id === 'ready') ? 'ready' : ws.stations.at(-1).id);
}

// The files a station starts from: the idea and the outputs of its needs.
function inputsOf(ws, rows, row, ideaId) {
  const arts = [ws.arts.find((a) => a.id === ideaId), ...(row.station.needs ?? []).flatMap((n) => rows.find((r) => r.station.id === n)?.artifacts ?? [])];
  // A grill record stands for the PRD it amended, so the PRD goes with it, and first.
  for (const g of arts.filter((a) => a?.type === 'grill')) arts.splice(arts.indexOf(g), 0, ...ws.arts.filter((a) => a.type === 'prd' && a.status !== 'superseded' && g.links.includes(a.id)));
  const seen = new Map(arts.filter(Boolean).map((a) => [a.id, a]));
  return [...seen.values()];
}
const extraSkills = (row) => (row.station.also ?? []);

// What would happen, station by station. Reads only.
export function plan({ root, idea, to, agent, budget, maxStations }) {
  const ws = loadWorkspace(root);
  const rows = board(ws, idea);
  if (!rows) throw new Error(`${idea} is not an idea in ${ws.root}. Run feedback-to-idea to write one.`);
  const out = [];
  const end = targetStation(ws, to);
  if (isStopped(ws.root)) return { lines: ['factory/STOP exists, so nothing would run.'], code: EXIT.stop };
  const waits = openQueue(ws, idea);
  const asked = questionsFor(ws, idea).open;
  if (waits.length || asked.length) return { lines: waitLines(waits, asked), code: EXIT.person };
  let left = budget.sessions;
  for (let n = 1; ; n++) {
    const p = pick(rows, { to: end });
    if (p.finished) { out.push(`Then it stops: every station up to ${end} is done.`); break; }
    if (p.blocked) {
      if (p.simulated || !p.row.artifacts.length || !p.row.simulated) out.push(`It stops for you: ${p.blocked}`);
      break;
    }
    if (n > maxStations) { out.push(`Then it stops: --max-stations is ${maxStations}.`); break; }
    const { row } = p;
    const s = row.station;
    const names = (row.station.needs ?? []).flatMap((x) => rows.find((r) => r.station.id === x)?.artifacts.map((a) => a.file) ?? []);
    out.push(`${n}. ${s.id}: ${p.reason}.`);
    if (row.record) out.push('   Writes a run record. No session.');
    else {
      const skills = [s.skill, ...extraSkills(row)];
      const doers = row.todo === 'grade' ? 0 : skills.length;
      const reads = row.runIf || s.also_if ? 1 : 0;
      if (row.runIf) out.push(`   First a session reads whether "${row.runIf}". If not, the station is skipped.`);
      if (s.also_if) out.push(`   ${extraSkills(row).join(', ')} runs too if "${s.also_if}".`);
      if (!hasSkill(s.skill)) { out.push(`   It stops for you: the skill ${s.skill} is not installed.`); break; }
      out.push(doers ? `   Doer (${agent ?? 'no agent found'}): ${skills.join(', then ')}. Reads the idea${names.length ? `, ${names.join(', ')}` : (row.station.needs ?? []).length ? ` and the output of ${row.station.needs.join(', ')}` : ''}.` : '   No doer: the output exists.');
      out.push(`   Grader (${agent ?? 'no agent found'}), a separate session: done when "${s.done_when}".`);
      out.push(`   Pass and Green: drafts are copied into ${s.output?.folder ? `${s.output.folder}/` : 'the workspace'}. Anything else waits for you.`);
      left -= doers + reads + 1;
      if (left < 0) { out.push(`   The budget of ${budget.sessions} sessions would run out here.`); break; }
      if (s.proceed_if) out.push(`   The line goes on only if ${s.proceed_if}.`);
    }
    Object.assign(row, { mark: 'done', artifacts: [], record: false, simulated: true, why: '' });
    for (const r of rows) if (r.station.skill === 'none' && r.mark === 'missing' && (r.station.needs ?? []).every((x) => ['done', 'skipped'].includes(rows.find((q) => q.station.id === x)?.mark))) r.record = true;
    if (ws.level === 1 && s.skill !== 'none') { out.push('Then it stops: autonomy_level is 1, so one station at a time. Set it to 2 in .factory/config.yaml to keep going.'); break; }
  }
  return { lines: out, code: EXIT.ok };
}

function waitLines(waits, asked) {
  return [
    ...asked.map((q) => `Waiting for your answer in ${q.file}: ${q.question}`),
    ...waits.map((c) => `Waiting for your yes or no in ${c.file}: ${c.path}`),
  ];
}

// The real thing.
export async function runLine({ root, idea, to, agent, budget, maxStations, say = () => {} }) {
  const real = path.resolve(root);
  const started = Date.now();
  const spend = { sessions: 0 };
  const msLeft = () => budget.minutes * 60000 - (Date.now() - started);
  const over = (need) => (spend.sessions + need > budget.sessions ? `the budget of ${budget.sessions} sessions leaves ${budget.sessions - spend.sessions}, and ${need} ${need === 1 ? 'is' : 'are'} needed`
    : msLeft() <= 0 ? `the budget of ${budget.minutes} minutes is spent` : null);

  // One session. STOP and the budget are checked first, every time.
  async function session(role, dir, prompt) {
    if (isStopped(real)) return { ok: false, why: 'stop' };
    if (over(1)) return { ok: false, why: 'budget', note: over(1) };
    spend.sessions++;
    const r = await runSession({ agent, role, dir, prompt, timeoutMs: msLeft(), stopped: () => isStopped(real) });
    // A session that ended as STOP arrived counts as stopped, so nothing it made is used.
    if (isStopped(real)) return { ok: false, why: 'stop' };
    return r;
  }

  async function station(ws, rows, row, reason) {
    const s = row.station;
    const at = `${s.id} for ${idea}`;
    const owner = String(ws.config.owner ?? '').trim();
    const cls = 'write-workspace-draft';
    const inputs = inputsOf(ws, rows, row, idea);
    const conditions = [];
    const { answered } = questionsFor(ws, idea, s.id);
    let run = openRun(real);
    let links = inputs.map((a) => a.id);
    let assumptions = [];
    let notes = ws.skipped.length ? [`Not copied for the session (links or secrets files): ${ws.skipped.join(', ')}`] : [];

    const input = (graded, applied) => fs.writeFileSync(path.join(real, run.dir, 'input.md'), inputFile({
      run, ideaId: idea, station: s, owner, inputs: inputs.map((a) => a.file).filter((f) => fs.existsSync(path.join(real, f))), links,
      asked: `Run the line on ${idea} (the runner, ${today()}). Picked because: ${reason}.`, conditions, level: ws.level, cls, light: classLight(ws, cls), graded, applied,
    }));
    const close = ({ grade = 'Not graded yet', graded = 'none', applied = 'amber', lightNote, outputs = [], happened, waitingFor = [] }) => {
      input(graded, applied);
      fs.writeFileSync(path.join(real, run.dir, 'outputs.md'), outputsFile({ run, outputs, grade, applied: lightNote ?? `Applied ${applied}.`, happened, assumptions, notes, waitingFor }));
    };
    const halt = (r, what) => {
      const why = r.why === 'stop' ? 'factory/STOP exists' : r.why === 'budget' ? r.note : r.why === 'time' ? `the budget of ${budget.minutes} minutes ran out` : r.why;
      return { code: r.why === 'stop' ? EXIT.stop : ['budget', 'time'].includes(r.why) ? EXIT.budget : EXIT.agent, why, text: `Stopped at ${at}, ${what}: ${why}.${r.tail && r.code !== EXIT.stop && !['stop', 'budget', 'time'].includes(r.why) ? `\nThe agent's last words:\n${r.tail.slice(-500)}` : ''}` };
    };
    const ask = (questions, what, drafts = []) => {
      const file = `${run.dir}/questions.md`;
      fs.writeFileSync(path.join(real, file), questionsFile(run, idea, s.id, owner, questions, drafts));
      close({ happened: `Stopped ${what}. ${questions.length} question${questions.length > 1 ? 's need' : ' needs'} an answer. Nothing was copied back${drafts.length ? `; the drafts so far are in \`${run.dir}/drafts/\`` : ''}.`, waitingFor: questions.map((q) => `An answer in \`${file}\`: ${q.question.replace(/\s+/g, ' ')}`) });
      return { stop: { code: EXIT.person, text: [`Stopped at ${at}: it needs your answer. Write it in ${file}, then run again.`, ...(drafts.length ? [`  Read the drafts first, in ${run.dir}/drafts/`] : []), ...questions.map((q) => `  ${q.question}`)].join('\n') } };
    };
    input('none', 'green');

    // The conditions, each read once and quoted in the run record.
    let skills = [s.skill];
    const first = inputs.find((a) => a.id !== idea);
    const wanted = [];
    if (row.runIf) wanted.push({ key: 'run_if', text: row.runIf });
    if (s.also?.length && s.also_if) wanted.push({ key: 'also_if', text: s.also_if });
    const verdicts = { also_if: s.also_if ? 'no' : 'yes', run_if: 'yes' };
    const unread = [];
    for (const q of wanted) {
      const said = answered.find((a) => a.key === q.key)?.answer.match(/^(yes|no)\b/i)?.[1]?.toLowerCase();
      const before = runsFor(ws, idea).filter((r) => r.station === s.id).map((r) => r.input.match(new RegExp(`\`${q.key}\` read as (yes|no).*`))).filter(Boolean).at(-1);
      if (said) { verdicts[q.key] = said; conditions.push(`\`${q.key}\` read as ${said}, on ${owner}'s answer.`); }
      else if (before) { verdicts[q.key] = before[1]; conditions.push(before[0]); }
      else unread.push(q);
    }
    if (unread.length) {
      const dir = tempDir();
      const file = 'artifact.md';
      fs.writeFileSync(path.join(dir, file), first ? ws.files.get(first.file) : '');
      say(`  reading ${unread.map((q) => q.key).join(' and ')}`);
      const r = await session('reader', dir, readerPrompt({ file, questions: unread }));
      const read = readAnswers(dir);
      drop(dir);
      if (!r.ok) { const h = halt(r, 'reading its conditions'); close({ happened: h.text.split('\n')[0] }); return { stop: h }; }
      const unclear = [];
      for (const q of unread) {
        const a = read[q.key];
        if (['yes', 'no'].includes(a?.answer) && first && quoted(a.quote, first.body)) {
          verdicts[q.key] = a.answer;
          conditions.push(`\`${q.key}\` read as ${a.answer}, from ${first.id}: "${String(a.quote).replace(/\s+/g, ' ').trim()}"`);
        } else unclear.push({ key: q.key, question: `Is this true for ${idea}: "${q.text}"? Start your answer with yes or no.`, why: `${q.key} decides what this station runs, and no sentence in ${first?.id ?? 'its input'} settles it.` });
      }
      if (unclear.length) return ask(unclear, 'reading its conditions');
    }
    if (verdicts.run_if === 'no') {
      close({ applied: 'green', happened: `Skipped: \`run_if\` read as no. ${conditions.find((c) => c.startsWith('`run_if`')) ?? ''}` });
      say(`  skipped: ${row.runIf} was read as no`);
      return { moved: true };
    }
    if (s.also?.length && verdicts.also_if === 'yes') {
      for (const a of s.also) if (hasSkill(a)) skills.push(a); else notes.push(`${a} is not installed, so it did not run.`);
    }

    let files = new Map(ws.files);
    let work = new Map(files);
    let mode = row.todo === 'grade' ? 'grade' : 'do';
    let findings = '';
    let tries = 0;
    if (row.todo === 'rework') {
      const last = runsFor(ws, idea).filter((r) => r.station === s.id && r.graded === 'fail').at(-1);
      findings = last && files.has(`${last.dir}/grader.md`) ? readGrade(files.get(`${last.dir}/grader.md`)).findings : 'The findings are not on file. Check the output against the done-when.';
      tries = 1; // that fail was the first try
    }
    const baseline = checkFiles(files);
    const drafts = mode === 'do' ? readDrafts(ws, idea, s.id, run) : [];
    for (const d of drafts) work.set(d.path, d.bytes);
    let resumed = drafts.map((d) => d.path);

    for (;;) {
      tries++;
      let outputs;
      let changes = [];
      let extra = [];
      if (mode === 'grade') {
        const mine = row.artifacts.filter((a) => a.graded !== 'pass');
        const beside = (f) => f.split('/').slice(0, -1).join('/');
        outputs = [...mine.map((a) => a.file), ...[...files.keys()].filter((f) => !f.endsWith('.md') && !f.endsWith('.gitkeep') && mine.some((a) => beside(a.file).includes('/') && f.startsWith(`${beside(a.file)}/`)))];
      } else {
        const need = over(skills.length + 1);
        if (need || isStopped(real)) {
          const h = halt(isStopped(real) ? { why: 'stop' } : { why: 'budget', note: need }, 'before the doer');
          close({ happened: h.text.split('\n')[0] });
          return { stop: h };
        }
        const questions = [];
        let fault = '';
        for (const skill of skills) {
          const dir = tempDir();
          stageDoer(dir, work, skill);
          const factoryBefore = readTree(path.join(dir, 'factory')).files;
          say(`  doer: ${skill}${findings ? ' (rework)' : ''}`);
          const r = await session('doer', dir, doerPrompt({ skill, station: s, ideaId: idea, inputs: inputs.map((a) => a.file), runDir: run.dir, answers: answered.filter((a) => !a.key), findings, conditions, resumed, owner, date: today() }));
          const handoff = readHandoff(dir);
          const after = r.ok ? readTree(path.join(dir, 'workspace')) : null;
          if (r.ok) {
            for (const c of changesBetween(factoryBefore, readTree(path.join(dir, 'factory')).files)) extra.push({ ...c, path: `outside/factory/${c.path}` });
            const stray = readTree(dir).files;
            for (const [f, bytes] of stray) if (!/^(workspace|factory)\//.test(f) && f !== 'handoff.json') extra.push({ path: `outside/${f}`, before: null, after: bytes });
            for (const f of after.skipped.filter((x) => !ws.skipped.includes(x))) notes.push(`${skill} made ${f}, a link or a secrets file. It was not copied back.`);
          }
          drop(dir);
          if (!r.ok) { const h = halt(r, `in the doer session (${skill})`); close({ happened: `${h.text.split('\n')[0]} Nothing was copied back.` }); return { stop: h }; }
          if (!handoff) { fault = `${skill} ended without a readable handoff.json`; break; }
          for (const a of handoff.assumptions) {
            if (skillSays(skill, a.line)) assumptions.push(`${a.choice} (allowed by ${skill}: "${a.line.replace(/\s+/g, ' ')}")`);
            else questions.push({ question: `${skill} chose this without you: ${a.choice.replace(/[.\s]+$/, '')}. Is that right?`, recommended: a.choice, why: 'The skill has no line that allows the choice without a person.' });
          }
          handoff.outside.forEach((text, i) => extra.push({ path: `outside/${skill}-${i + 1}.txt`, before: null, after: Buffer.from(`${text}\n`), tool: true }));
          questions.push(...handoff.questions);
          work = after.files;
          if (questions.length) break; // the next skill would build on what is not settled
        }
        const said = neutralise(work, files, run.dir);
        if (questions.length) {
          const made = changesBetween(files, work).map((c) => judge({ ...ws, files }, c, run.dir));
          return ask(questions, 'in the doer session', writeDrafts(real, run, made.filter((c) => c.after && c.kind !== 'drop' && (!c.path.startsWith('factory/') || c.path.startsWith(`${run.dir}/`)))));
        }
        notes.push(...said);
        changes = changesBetween(files, work).map((c) => judge({ ...ws, files }, c, run.dir));
        // What may not change at all is put back, so the grader never judges against a doctored source.
        for (const c of changes) {
          const amended = c.kind === 'queue' && c.before && c.after && parse(c.before).data?.id && !/^(factory|signals|\.)/.test(c.path);
          const heldDraft = c.kind === 'queue' && c.cls === 'write-workspace-draft';
          if (c.kind === 'apply' || amended || heldDraft) continue;
          c.held = true;
          if (c.before) work.set(c.path, c.before); else work.delete(c.path);
        }
        for (const c of extra) changes.push({ ...c, kind: 'queue', cls: c.tool ? 'write-external-tool' : 'amend-approved-artifact', light: c.tool ? stricter('amber', classLight(ws, 'write-external-tool')) : 'amber', why: c.tool ? 'it is a write to an outside tool' : 'it is outside the workspace' });
        changes = changes.filter((c) => c.kind !== 'drop');
        outputs = changes.filter((c) => c.after && work.has(c.path) && !c.path.startsWith('factory/') && !linksOnly(c.before, work.get(c.path))).map((c) => c.path);

        if (!fault) {
          const faults = newFaults(baseline, checkFiles(work));
          // Would the station count as done if this passed? If not, a pass would loop for ever.
          const trial = new Map(work);
          for (const f of outputs) if (f.endsWith('.md')) trial.set(f, Buffer.from(setFields(trial.get(f), { graded: 'pass', light: 'green' })));
          if (s.output?.type !== 'none') {
            const mark = board({ ...ws, files: trial, arts: artifacts(trial) }, idea)?.find((r) => r.station.id === s.id);
            if (mark?.mark !== 'done') faults.push(`no finished ${s.output.type}${s.output.suffix ? ` (-${s.output.suffix})` : ''} for ${idea} in ${s.output.folder}/ at station ${s.id}${mark?.why ? `: ${mark.why}` : '. Check its type, its folder, its station field and its link to the idea or to an input'}`);
          }
          if (!outputs.length) faults.push('the session changed nothing the grader could read');
          if (faults.length) fault = `Before any grade, the workspace check found:\n${faults.slice(0, 40).map((x) => `- Major. ${x}`).join('\n')}`;
        }
        if (fault) {
          say(`  sent back before grading: ${fault.split('\n').length > 1 ? `${fault.split('\n').length - 1} faults in the workspace check` : fault}`);
          if (tries < 2) {
            keepNotes(changes, false);
            close({ graded: 'fail', applied: 'red', grade: 'Not graded: sent back before the grader.', happened: `${fault}\n\nOne retry follows in a new run folder.` });
            retry(fault);
            continue;
          }
          return giveUp(changes, 'Not graded: sent back before the grader.', fault, 'failed the workspace check twice');
        }
      }

      // The grader: a fresh folder, a fresh session, and none of the doer's words.
      const sources = sourcesOf(work, outputs);
      const dir = tempDir();
      const answers = answered.filter((a) => !a.key);
      stageGrader(dir, work, { outputs, sources, skills, answers, owner });
      say(`  grader: ${outputs.length} file${outputs.length === 1 ? '' : 's'}, ${sources.length} source${sources.length === 1 ? '' : 's'}`);
      const r = await session('grader', dir, graderPrompt({ station: s, outputs, sources, skills, run, owner, answers, cls, light: classLight(ws, cls), date: today() }));
      const gradeFile = path.join(dir, 'grader.md');
      const text = r.ok && fs.existsSync(gradeFile) && fs.lstatSync(gradeFile).isFile() ? fs.readFileSync(gradeFile, 'utf8') : '';
      drop(dir);
      if (!r.ok) {
        const h = halt(r, 'before its grade');
        if (changes.length) return giveUp(changes, 'Not graded yet', h.text.split('\n')[0], h.text, h.code);
        close({ happened: h.text.split('\n')[0] });
        return { stop: h };
      }
      const result = readGrade(text);
      const mdOutputs = outputs.filter((f) => f.endsWith('.md') && f !== RECORD);
      const ids = mdOutputs.map((f) => parse(work.get(f)).data?.id).filter(Boolean).map(String);
      const line = `GRADE: ${result.grade} LIGHT: ${result.light}`;
      const queued = changes.filter((c) => c.kind === 'queue');
      const applied = stricter(result.light, queued.length ? stricter('amber', ...queued.map((c) => (c.light === 'red' ? 'amber' : c.light))) : 'green', classLight(ws, cls));
      say(`  ${line}${result.why ? ` (${result.why})` : ''}`);
      const saveGrade = () => {
        const there = (f) => fs.existsSync(path.join(real, f));
        const known = new Set(artifacts(readTree(real).files).map((a) => a.id));
        const body = result.why ? `${text.trim() || 'The grader wrote nothing.'}\n\n## The runner's reading\nCounted as fail and Red: ${result.why}.\n\n${line}\n` : text;
        fs.writeFileSync(path.join(real, run.dir, 'grader.md'), graderFile(body, { run, station: s.id, owner, ideaId: idea, links: ids.filter((i) => known.has(i)), sources: [...mdOutputs, ...sources].filter(there), subject: ids.length > 1 ? `${ids[0]} and ${ids.length - 1} more` : ids[0] ?? s.id }));
        addGradeRow(real, { run, station: s.id, ids: ids.length ? ids : [idea], result, graderText: text });
      };

      if (result.grade === 'fail') {
        if (mode === 'grade') {
          for (const f of mdOutputs) if (parse(files.get(f)).data?.status === 'draft') put(f, files.get(f), Buffer.from(setFields(files.get(f), { graded: 'fail', light: 'red' })));
        }
        if (tries < 2) {
          keepNotes(changes, false);
          saveGrade();
          close({ graded: 'fail', applied: 'red', grade: line, outputs: mode === 'grade' ? mdOutputs.map((f) => `\`${f}\``) : [], happened: 'Failed. One retry follows in a new run folder.' });
          if (mode === 'grade') { files = readTree(real).files; work = new Map(files); mode = 'do'; }
          retry(result.findings || result.why);
          continue;
        }
        return giveUp(changes, line, result.findings || result.why, 'failed its grade twice', EXIT.failed, saveGrade);
      }
      if (applied === 'red') return giveUp(changes, line, 'The grade passed, but the light is Red.', 'passed, but the light is Red', EXIT.person, saveGrade);

      // Passed. Copy back the drafts, queue the rest.
      const mark = (f, bytes) => (mdOutputs.includes(f) ? Buffer.from(setFields(bytes, { graded: 'pass', light: applied })) : bytes);
      const list = mode === 'grade'
        ? mdOutputs.map((f) => ({ path: f, before: files.get(f), after: files.get(f), ...(parse(files.get(f)).data?.status === 'draft' ? { kind: 'apply' } : { kind: 'queue', cls: 'amend-approved-artifact', light: 'amber', why: 'it is not a draft, so its grade is yours to set' }) }))
        : changes;
      const queue = [];
      const wrote = [];
      for (const c of list) {
        const next = { ...c, after: c.after && (work.has(c.path) && !c.held ? mark(c.path, work.get(c.path)) : c.after) };
        if (c.kind !== 'apply') { queue.push(next); continue; }
        const fault = put(c.path, c.before, next.after);
        if (fault) queue.push({ ...next, before: fault.now, kind: 'queue', cls: 'amend-approved-artifact', light: 'amber', why: fault.why }); else wrote.push(c.path);
      }
      const final = queue.length ? stricter('amber', applied) : applied;
      saveGrade();
      if (queue.length) writeQueue(real, run, { ideaId: idea, station: s.id, owner, changes: freshRecord(queue) });
      const level1 = ws.level === 1;
      const waitingFor = [...queue.map((c) => `Your yes or no on \`${c.path}\` in \`${run.dir}/queue.md\``)];
      if (final === 'amber' && !queue.length) waitingFor.push(`The grader set Amber. Read the Destination row in \`${run.dir}/grader.md\`, then set \`light: green\` on the output if you are content.`);
      close({
        graded: 'pass', applied: final, grade: line, lightNote: `Grader ${result.light}; class ${cls} ${classLight(ws, cls)}${queue.length ? `; ${queue.length} change${queue.length > 1 ? 's' : ''} for you` : ''}; applied ${final}.`,
        outputs: wrote.filter((f) => !f.startsWith(run.dir)).map((f) => (parse(work.get(f)).data?.id ? `${parse(work.get(f)).data.id}: \`${f}\`` : `\`${f}\``)),
        happened: final === 'amber' ? 'Passed. Paused for you.' : level1 ? 'Passed. Level 1: stopped after one station.' : 'Passed. Moved on.', waitingFor,
      });
      const late = newFaults(baseline, checkFiles(readTree(real).files));
      if (late.length) say(`  the workspace check now finds: ${late.join('; ')}`);
      if (final === 'amber') return { stop: { code: EXIT.person, text: [`${at} passed, and waits for you:`, ...waitingFor.map((w) => `  ${w}`)].join('\n') } };
      return { moved: true, worked: true };

      // Write one file into the real workspace, if it is still as it was when the run copied it.
      function put(rel, before, bytes) {
        const file = path.join(real, rel);
        let dirThere = path.dirname(file);
        while (!fs.existsSync(dirThere)) dirThere = path.dirname(dirThere);
        const home = fs.realpathSync(real);
        const lands = fs.realpathSync(dirThere);
        const inside = lands === home || lands.startsWith(`${home}${path.sep}`);
        const stat = fs.lstatSync(file, { throwIfNoEntry: false });
        if (!inside || (stat && !stat.isFile())) return { why: 'the path leads outside the workspace', now: null };
        const now = stat ? fs.readFileSync(file) : null;
        if (!same(now, before)) return { why: 'the file changed while the session ran', now };
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, bytes);
        return null;
      }
      // A failed try keeps its audit and test notes in its own run folder.
      function keepNotes(list) {
        for (const c of list.filter((x) => x.kind === 'apply' && x.path.startsWith(`${run.dir}/`))) {
          const name = parse(c.after).data?.id ? `${run.dir}/proposed/${c.path}.proposed` : c.path;
          put(name, null, c.after);
          work.delete(c.path);
        }
      }
      // The grade's own row changes the track record, so a session's rows are laid over the new one.
      function freshRecord(list) {
        const file = path.join(real, RECORD);
        const now = fs.existsSync(file) ? fs.readFileSync(file) : null;
        return list.map((c) => (c.path === RECORD && c.kind !== 'conflict' && c.after && !c.held ? { ...c, before: now, after: mergeRecord(c.before, c.after, now) } : c));
      }
      function retry(why) {
        resumed = [];
        const [record] = freshRecord([{ path: RECORD, before: files.get(RECORD), after: work.get(RECORD) ?? files.get(RECORD) ?? Buffer.from('') }]);
        if (record.before) { files.set(RECORD, record.before); work.set(RECORD, record.after); }
        findings = why;
        const last = run.id;
        run = openRun(real);
        links = [...new Set([...links, last])];
        input('none', 'green');
        assumptions = [];
        notes = [];
      }
      // Nothing is copied back. The drafts wait beside the record, so the work is not lost.
      function giveUp(list, grade, why, short, code = EXIT.failed, save = () => {}) {
        keepNotes(list);
        const drafts = list.filter((c) => !c.path.startsWith(`${run.dir}/`)).map((c) => ({ ...c, after: c.after && ((!c.held && work.get(c.path)) || c.after), light: c.kind === 'apply' ? 'red' : c.light, why: c.why || short }));
        const red = grade !== 'Not graded yet';
        save();
        if (drafts.length) writeQueue(real, run, { ideaId: idea, station: s.id, owner, changes: freshRecord(drafts) });
        close({
          graded: red && !/^GRADE: pass/.test(grade) ? 'fail' : red ? 'pass' : 'none', applied: red ? 'red' : 'amber', grade, happened: `${why}\n\nNothing was copied back. The run stopped.`,
          waitingFor: drafts.length ? [`The drafts, in \`${run.dir}/queue.md\`: take them and edit, or delete the proposed files to start afresh`] : ['Rework the output yourself, or switch the station off in `factory/line.yaml`'],
        });
        const head = short.startsWith('Stopped') ? short : `Stopped at ${at}: it ${short}.`;
        return { stop: { code, text: `${head}\n${red ? `${String(why).trim().slice(0, 1500)}\n` : ''}See ${run.dir}/${drafts.length ? 'queue.md' : 'outputs.md'}.` } };
      }
    }
  }

  let worked = 0;
  for (;;) {
    if (isStopped(real)) return { code: EXIT.stop, text: 'factory/STOP exists, so nothing runs. Delete it to start again.', sessions: spend.sessions };
    const ws = loadWorkspace(real);
    const rows = board(ws, idea);
    if (!rows) throw new Error(`${idea} is not an idea in ${ws.root}. Run feedback-to-idea to write one.`);
    const end = targetStation(ws, to);
    const owner = String(ws.config.owner ?? '').trim();
    if (!owner) return { code: EXIT.person, text: 'Set `owner` in .factory/config.yaml to a person first. A person owns every artifact.', sessions: spend.sessions };
    const waits = openQueue(ws, idea);
    const asked = questionsFor(ws, idea).open;
    if (waits.length || asked.length) return { code: EXIT.person, text: waitLines(waits, asked).join('\n'), sessions: spend.sessions };
    const p = pick(rows, { to: end });
    if (p.finished) return { code: EXIT.ok, text: `Every station up to ${end} is done for ${idea}.`, sessions: spend.sessions };
    if (p.blocked) return { code: EXIT.person, text: `Stopped: ${p.blocked}`, sessions: spend.sessions };
    const s = p.row.station;
    if (p.row.record) {
      const run = openRun(real);
      const inputs = inputsOf(ws, rows, p.row, idea);
      fs.writeFileSync(path.join(real, run.dir, 'input.md'), inputFile({ run, ideaId: idea, station: s, owner, inputs: inputs.map((a) => a.file), links: inputs.map((a) => a.id), asked: `Run the line on ${idea} (the runner, ${today()}).`, conditions: [], level: ws.level, cls: 'write-workspace-draft', light: 'green', graded: 'pass', applied: 'green' }));
      fs.writeFileSync(path.join(real, run.dir, 'outputs.md'), outputsFile({ run, outputs: [], grade: 'No output to grade. Every output this station needs is graded pass.', applied: 'Applied green.', happened: `${s.id} is done.`, assumptions: [], notes: [], waitingFor: [] }));
      say(`${s.id}: recorded in ${run.dir}`);
      continue;
    }
    if (worked >= maxStations) return { code: EXIT.ok, text: `Stopped after ${worked} station${worked === 1 ? '' : 's'}, as --max-stations asks. Next: ${s.id}.`, sessions: spend.sessions };
    if (s.skill === 'none' || !hasSkill(s.skill)) return { code: EXIT.person, text: `Stopped: ${s.id} needs the skill ${s.skill}, which is not installed. Install it, or switch the station off in factory/line.yaml.`, sessions: spend.sessions };
    say(`${s.id}: ${p.reason}`);
    const r = await station(ws, rows, p.row, p.reason);
    if (r.stop) return { ...r.stop, sessions: spend.sessions };
    if (r.worked) worked++;
    if (r.worked && ws.level === 1) return { code: EXIT.ok, text: `${s.id} passed. autonomy_level is 1, so it stops here for you to look. Set it to 2 in .factory/config.yaml to keep going.`, sessions: spend.sessions };
  }
}
