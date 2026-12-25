import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { IDEA, lab } from '../test-support/helpers.mjs';
import { skillSays } from '../lib/brief.mjs';

const upToResearch = (fake, opts = {}) => lab({ ideaGraded: 'pass', fake, ...opts });
const research = ['--to', 'research'];

test('a dry run is the default, and writes nothing', async () => {
  const l = lab();
  const before = l.snapshot();
  const r = await l.cli('run', '--idea', 'IDEA-007', '--to', 'stories', '--budget', '40s');
  assert.equal(r.code, 0);
  assert.match(r.text, /Nothing is written/);
  for (const s of ['signal', 'research', 'verdict', 'prd', 'grill', 'model', 'prototype', 'design-review', 'stories']) assert.match(r.text, new RegExp(`\\d+\\. ${s}:`));
  assert.doesNotMatch(r.text, /test-basis:/);
  assert.deepEqual(l.snapshot(), before);
  assert.equal(l.calls().length, 0);
  assert.equal((await l.cli('run', '--idea', 'IDEA-007', '--write', '--dry-run')).code, 2);
});

test('a fresh idea reaches ready, stopping once for the person\'s answer', async () => {
  const l = lab();
  let r = await l.run('--budget', '10m,40s');
  assert.equal(r.code, 3, r.text);
  assert.match(r.text, /How long does a closed date stay closed/);
  const file = l.runs().map((d) => `${d}/questions.md`).find(l.has);
  const asked = l.calls().length;
  r = await l.run();
  assert.equal(r.code, 3, 'still waits while the answer is blank');
  assert.equal(l.calls().length, asked, 'and starts no session');
  l.put(file, l.read(file).replace(/^Answer:$/m, 'Answer: A day.'));
  r = await l.run('--budget', '10m,40s');
  assert.equal(r.code, 0, r.text);
  assert.match(r.text, /Every station up to ready is done/);
  assert.deepEqual(l.faults(), []);
  const status = (await l.cli('status')).text;
  assert.match(status, /ready +done/);
  assert.match(status, /model +skipped/);
  assert.match(status, /build +missing/);
  const doers = l.calls().filter((c) => c.role === 'doer').map((c) => c.skill);
  assert.deepEqual(doers, ['research-brief', 'idea-to-verdict', 'write-prd', 'risk-register', 'grill-me', 'grill-me', 'prd-to-prototype', 'design-lens-review', 'user-panel-review', 'prd-to-stories', 'story-to-tests']);
  assert.match(l.calls().filter((c) => c.skill === 'grill-me')[1].prompt, /A: A day\./);
  assert.match(l.calls().find((c) => c.role === 'doer').prompt, /Set status only as the skill's definition of done says \(draft or in-review\), never approved/);
  for (const [f, t] of l.snapshot()) if (/^(ideas|research|decisions|prds|designs|stories|tests)\/.*\.md$/.test(f)) { assert.match(t, /^graded: pass$/m, f); assert.match(t, /^status: draft$/m, f); }
  assert.equal((await l.run()).code, 0, 'a second run has nothing to do');
});

test('every run leaves a record in the chief\'s shape', async () => {
  const l = upToResearch('good');
  await l.run(...research);
  const [dir] = l.runs();
  assert.match(l.read(`${dir}/input.md`), /^graded: pass$/m);
  for (const h of ['Asked', 'Station', 'Inputs passed', 'Gate']) assert.match(l.read(`${dir}/input.md`), new RegExp(`^## ${h}$`, 'm'));
  for (const h of ['Outputs', 'Grade', 'Light applied', 'What happened', 'Waiting for you']) assert.match(l.read(`${dir}/outputs.md`), new RegExp(`^## ${h}$`, 'm'));
  assert.match(l.read(`${dir}/grader.md`), /^id: RUN-[\d-]+-grade$/m);
  assert.match(l.read(`${dir}/grader.md`), /GRADE: pass LIGHT: green\n$/);
  assert.match(l.read('record/track-record.md'), /verify-before-send \| RES-001 \| Pass at research: no findings \| high \| 2027-01-22/);
  assert.deepEqual(l.faults(), []);
});

test('the grader is a separate session and never sees the doer\'s words', async () => {
  const l = upToResearch('good');
  await l.run(...research);
  const [doer, grader] = l.calls();
  assert.equal(grader.role, 'grader');
  assert.notEqual(doer.cwd, grader.cwd);
  assert.equal(fs.existsSync(doer.cwd), false, 'the doer\'s folder is gone');
  assert.doesNotMatch(grader.text + grader.prompt, /DOER-SECRET-REASONING/);
  assert.equal(grader.tree.some((f) => /(input|outputs|audit)\.md$|handoff\.json$/.test(f)), false);
  assert.ok(grader.tree.includes('workspace/research/RES-001-x.md'));
  assert.ok(grader.tree.includes('workspace/signals/notes.md'), 'it gets the cited source');
  assert.ok(grader.tree.includes('definition-of-done.md'));
  assert.equal(grader.tree.includes('workspace/context/glossary.md'), false, 'and nothing uncited');
});

test('what a grader changes is never copied back', async () => {
  const l = upToResearch('grader-edits');
  assert.equal((await l.run(...research)).code, 0);
  assert.doesNotMatch(l.read(IDEA), /spoiled/);
});

test('STOP: nothing starts while it exists, and stop writes it', async () => {
  const l = lab();
  assert.equal((await l.cli('stop')).code, 0);
  assert.ok(l.has('factory/STOP'));
  assert.equal((await l.run()).code, 6);
  assert.equal(l.calls().length, 0);
  assert.equal(l.runs().length, 0);
  assert.match((await l.cli('next')).text, /STOP exists/);
});

test('STOP dropped mid-session ends it, and no grader starts', async () => {
  const l = upToResearch('stop-mid');
  l.set({ FAKE_STOP: path.join(l.ws, 'factory', 'STOP') });
  assert.equal((await l.run(...research)).code, 6);
  assert.deepEqual(l.calls().map((c) => c.role), ['doer']);
  assert.equal(l.has('research/RES-001-x.md'), false);
});

test('a failed grade gets one retry with the findings', async () => {
  const l = upToResearch('fail-once');
  const r = await l.run(...research);
  assert.equal(r.code, 0, r.text);
  assert.deepEqual(l.calls().map((c) => c.role), ['doer', 'grader', 'doer', 'grader']);
  assert.match(l.calls()[2].prompt, /FINDING-ONE/);
  assert.ok(l.calls()[2].tree.includes('workspace/research/RES-001-x.md'), 'the rework starts from the failed draft');
  assert.equal(l.runs().length, 2);
  assert.match(l.read(`${l.runs()[0]}/input.md`), /^graded: fail$/m);
  assert.match(l.read(`${l.runs()[1]}/input.md`), new RegExp(l.runs()[0].split('/').at(-1)));
  assert.match(l.read('record/track-record.md'), /Fail at research[\s\S]*Pass at research/);
  assert.deepEqual(l.faults(), []);
});

test('two failed grades stop the run, copy nothing back and keep the drafts', async () => {
  const l = upToResearch('fail');
  const r = await l.run(...research);
  assert.equal(r.code, 4, r.text);
  assert.equal(l.calls().length, 4);
  assert.equal(l.has('research/RES-001-x.md'), false);
  const last = l.runs().at(-1);
  assert.ok(l.has(`${last}/proposed/research/RES-001-x.md.proposed`));
  assert.deepEqual(l.faults(), []);
  assert.equal((await l.run(...research)).code, 3, 'the next run waits for the person');
  assert.equal(l.calls().length, 4);
});

for (const [fake, why] of [['bad-line', /could not be read/], ['two-faced', /blocker or a major/]]) {
  test(`the runner reads the grade line itself: ${fake}`, async () => {
    const l = upToResearch(fake);
    const r = await l.run(...research);
    assert.equal(r.code, 4);
    assert.match(r.text, why);
    assert.equal(l.has('research/RES-001-x.md'), false);
    assert.match(l.read(`${l.runs()[0]}/grader.md`), /GRADE: fail LIGHT: red\n$/);
  });
}

test('an Amber light from the grader pauses the line', async () => {
  const l = upToResearch('amber');
  assert.equal((await l.run()).code, 3);
  assert.match(l.read('research/RES-001-x.md'), /^light: amber$/m);
  const n = l.calls().length;
  assert.equal((await l.run()).code, 3);
  assert.equal(l.calls().length, n);
});

test('a session cannot approve or grade its own work', async () => {
  const l = upToResearch('approves');
  await l.run(...research);
  assert.match(l.read('research/RES-001-x.md'), /^status: draft$/m);
  assert.match(l.read(`${l.runs()[0]}/outputs.md`), /only a person approves/);
  const f = upToResearch('forges');
  await f.run(...research);
  assert.equal(f.calls().length, 2, 'a forged grade does not skip the grader');
  assert.match(f.read(`${f.runs()[0]}/grader.md`), /## Findings/);
});

const QUEUED = {
  deletes: ['context/glossary.md', /the session deleted it[\s\S]*Class and light: delete, red/],
  amends: ['context/glossary.md', /CTX-001 is approved, not a draft[\s\S]*A trip on a date\.[\s\S]*A trip on one date\./],
  history: ['record/track-record.md', /rows already in the track record/],
};
for (const [fake, [file, says]] of Object.entries(QUEUED)) {
  test(`queued with before and after, not applied: ${fake}`, async () => {
    const l = upToResearch(fake);
    const before = l.read(file);
    const r = await l.run(...research);
    assert.equal(r.code, 3, r.text);
    if (fake === 'history') assert.match(l.read(file), /Set up/); else assert.equal(l.read(file), before);
    assert.match(l.read(`${l.runs()[0]}/queue.md`), says);
    assert.ok(l.has('research/RES-001-x.md'), 'the draft itself came back');
    assert.match(l.read('research/RES-001-x.md'), /^light: amber$/m);
    assert.deepEqual(l.faults(), []);
    assert.equal((await l.run()).code, 3, 'the line waits');
    for (const p of [...l.snapshot().keys()].filter((f) => f.endsWith('.proposed'))) fs.rmSync(path.join(l.ws, p));
    l.set({ FAKE: 'good' });
    assert.equal((await l.run('--to', 'verdict')).code, 0, 'and moves on once each change is settled');
  });
}

test('taking a queued change settles it too', async () => {
  const l = upToResearch('amends');
  await l.run(...research);
  l.put('context/glossary.md', l.read(`${l.runs()[0]}/proposed/context/glossary.md.proposed`));
  assert.equal((await l.run(...research)).code, 0);
});

test('nothing outside the workspace is applied', async () => {
  const l = upToResearch('outside');
  const r = await l.run(...research);
  assert.equal(r.code, 3);
  const q = l.read(`${l.runs()[0]}/queue.md`);
  assert.match(q, /outside\/stray\.txt/);
  assert.match(q, /outside\/factory\/standards\/house-style\.md/);
  assert.equal(l.has('research/link.md'), false, 'a link is never copied');
});

test('the line\'s controls, signals and settings are not a session\'s to write', async () => {
  const l = upToResearch('controls');
  assert.equal((await l.run(...research)).code, 3);
  assert.match(l.read('factory/reversibility.yaml'), /default: amber/);
  for (const f of ['signals/invented.md', '.claude/settings.json', 'AGENTS.md']) assert.equal(l.has(f), false, f);
  assert.equal(l.calls()[1].tree.includes('workspace/signals/invented.md'), false, 'nor does the grader see them');
});

test('a write to an outside tool waits, in full', async () => {
  const l = upToResearch('tool');
  assert.equal((await l.run(...research)).code, 3);
  assert.match(l.read(`${l.runs()[0]}/queue.md`), /write-external-tool, amber[\s\S]*Create an issue titled One calendar/);
});

test('a workspace that holds drafts at Amber gets none written', async () => {
  const l = upToResearch('good');
  l.put('factory/reversibility.yaml', 'default: amber\nclasses:\n  write-workspace-draft: { light: amber }\npromotions: []\n');
  assert.equal((await l.run(...research)).code, 3);
  assert.equal(l.has('research/RES-001-x.md'), false);
  assert.match(l.read(`${l.runs()[0]}/queue.md`), /research\/RES-001-x\.md/);
});

test('a file the person edits mid-run is kept', async () => {
  const l = upToResearch('person-edits');
  l.set({ FAKE_EDIT: path.join(l.ws, IDEA) });
  assert.equal((await l.run(...research)).code, 3);
  assert.match(l.read(IDEA), /Sam typed this/);
  assert.match(l.read(`${l.runs()[0]}/queue.md`), /changed while the session ran/);
});

test('a link inside the workspace cannot carry a write out of it', async () => {
  const l = upToResearch('good');
  const away = path.join(path.dirname(l.ws), 'away');
  fs.mkdirSync(away);
  fs.symlinkSync(away, path.join(l.ws, 'research'));
  assert.equal((await l.run(...research)).code, 3);
  assert.deepEqual(fs.readdirSync(away), []);
});

test('output that fails the workspace check goes back before any grader', async () => {
  const l = upToResearch('broken');
  assert.equal((await l.run(...research)).code, 4);
  assert.deepEqual(l.calls().map((c) => c.role), ['doer', 'doer']);
  assert.match(l.calls()[1].prompt, /PRD-999/);
  assert.deepEqual(l.faults(), []);
});

test('an assumption stands only on a line the skill holds', async () => {
  const skill = fs.readFileSync(new URL('../../skills/research-brief/SKILL.md', import.meta.url), 'utf8');
  const line = skill.split('\n').find((l) => /^\d\. /.test(l)).split('. ').slice(1, 3).join('. ');
  const l = upToResearch('assumes');
  l.set({ FAKE_LINE: line });
  assert.equal((await l.run(...research)).code, 0);
  assert.match(l.read(`${l.runs()[0]}/outputs.md`), /## Assumptions taken\n- Five lenses \(allowed by research-brief/);
  const m = upToResearch('assumes');
  m.set({ FAKE_LINE: 'You may always choose whatever you like here' });
  assert.equal((await m.run(...research)).code, 3);
  assert.match(m.read(`${m.runs()[0]}/questions.md`), /chose this without you: Five lenses/);
});

test('a condition whose quote is not in the file becomes a question', async () => {
  const l = lab({ fake: 'good' });
  await l.run('--budget', '10m,40s');
  const file = l.runs().map((d) => `${d}/questions.md`).find(l.has);
  l.put(file, l.read(file).replace(/^Answer:$/m, 'Answer: A day.'));
  l.set({ FAKE: 'made-up-quote' });
  const r = await l.run('--budget', '10m,40s', '--to', 'model');
  assert.equal(r.code, 3);
  assert.match(l.read(`${l.runs().at(-1)}/questions.md`), /## Q1 \(run_if\)/);
  const q = `${l.runs().at(-1)}/questions.md`;
  l.put(q, l.read(q).replace(/^Answer:$/m, 'Answer: No, it does not.'));
  assert.equal((await l.run('--to', 'model')).code, 0);
  assert.match((await l.cli('status')).text, /model +skipped/);
});

test('a verdict that is not Go stops the line', async () => {
  const l = upToResearch('not-yet');
  const r = await l.run();
  assert.equal(r.code, 3);
  assert.match(r.text, /the verdict is Not yet/);
  assert.equal(l.calls().some((c) => c.skill === 'write-prd'), false);
});

test('the session budget: no doer starts unless its grader can follow', async () => {
  const l = upToResearch('good');
  const r = await l.run('--budget', '3s');
  assert.equal(r.code, 5);
  assert.match(r.text, /Stopped at verdict for IDEA-007/);
  assert.equal(l.calls().length, 2);
  assert.ok(l.has('research/RES-001-x.md'));
});

test('the time budget ends a session that overruns', async () => {
  const l = upToResearch('slow');
  const at = Date.now();
  const r = await l.run(...research, '--budget', '0.02m');
  assert.equal(r.code, 5);
  assert.ok(Date.now() - at < 15000);
  assert.equal(l.has('research/RES-001-x.md'), false);
});

test('a crash or a missing handoff copies nothing back', async () => {
  const l = upToResearch('crash');
  assert.equal((await l.run(...research)).code, 7);
  assert.equal(l.has('research/RES-001-x.md'), false);
  const m = upToResearch('no-handoff');
  assert.equal((await m.run(...research)).code, 4);
  assert.equal(m.has('research/RES-001-x.md'), false);
});

test('level 1 works one station and stops; --max-stations stops too', async () => {
  const l = lab({ level: 1, ideaGraded: 'pass' });
  assert.match((await l.run('--to', 'stories')).text, /autonomy_level is 1/);
  assert.equal(l.calls().length, 2);
  const m = upToResearch('good');
  assert.match((await m.run('--max-stations', '1')).text, /Next: verdict/);
});

test('an ungraded idea is graded first, and a fail sends it to its skill', async () => {
  const l = lab({ fake: 'fail-once' });
  const r = await l.run('--to', 'signal');
  assert.equal(r.code, 0, r.text);
  assert.deepEqual(l.calls().map((c) => c.skill ?? c.role), ['grader', 'feedback-to-idea', 'grader']);
  assert.match(l.read(IDEA), /^graded: pass$/m);
});

test('next names the station and the reason', async () => {
  const l = upToResearch('good');
  assert.match((await l.cli('next')).text, /IDEA-007: research, because it is the first station with no output/);
});

test('a session gets its own key and nobody else\'s', async () => {
  const mine = { AWS_SECRET_ACCESS_KEY: 'x', GITHUB_TOKEN: 'x', DATABASE_URL: 'x', OPENAI_API_KEY: 'x', CLOUDSDK_AUTH_ACCESS_TOKEN: 'x', NODE_OPTIONS: '--no-warnings', ANTHROPIC_API_KEY: 'x' };
  const before = { ...process.env };
  Object.assign(process.env, mine);
  try {
    const l = upToResearch('good');
    await l.run(...research);
    const { env } = l.calls()[0];
    assert.ok(env.includes('ANTHROPIC_API_KEY') && env.includes('PATH'));
    for (const k of Object.keys(mine).filter((k) => k !== 'ANTHROPIC_API_KEY')) assert.equal(env.includes(k), false, k);
  } finally { for (const k of Object.keys(mine)) if (k in before) process.env[k] = before[k]; else delete process.env[k]; }
});

test('an idea that mentions another idea\'s PRD does not take over its line', async () => {
  const l = upToResearch('good');
  const art = (o) => `---\n${Object.entries({ status: 'draft', owner: 'Sam Rivera', sources: '[]', updated: '2026-12-01', graded: 'pass', light: 'green', title: 'Other', ...o }).map(([k, v]) => `${k}: ${v}`).join('\n')}\n---\n\n# Other\n`;
  l.put('ideas/IDEA-001-other.md', art({ id: 'IDEA-001', type: 'idea', station: 'signal', links: '[]' }));
  l.put('prds/PRD-009-other.md', art({ id: 'PRD-009', type: 'prd', station: 'grill', links: '[IDEA-001]' }));
  l.put('stories/STORY-009-other.md', art({ id: 'STORY-009', type: 'story', station: 'stories', links: '[PRD-009]' }));
  l.put(IDEA, l.read(IDEA).replace('links: []', 'links: [IDEA-001, PRD-009, STORY-009]'));
  assert.match((await l.cli('next')).text, /IDEA-007: research/);
  const status = (await l.cli('status', '--idea', 'IDEA-007')).text;
  assert.doesNotMatch(status, /PRD-009|STORY-009/);
  assert.match((await l.cli('status', '--idea', 'IDEA-001')).text, /prd +done +PRD-009/);
  // A brief that links to both ideas serves the one that links back to it.
  l.put('research/RES-009-x.md', art({ id: 'RES-009', type: 'research', station: 'research', links: '[IDEA-007, IDEA-001]' }));
  l.put(IDEA, l.read(IDEA).replace('STORY-009]', 'STORY-009, RES-009]'));
  assert.doesNotMatch((await l.cli('status', '--idea', 'IDEA-001')).text, /RES-009/);
  assert.match((await l.cli('status', '--idea', 'IDEA-007')).text, /research +done +RES-009/);
});

test('drafts behind a question can be read, and the next session finishes them', async () => {
  const l = upToResearch('asks-late');
  const first = await l.run(...research);
  assert.equal(first.code, 3);
  const [dir] = l.runs();
  assert.match(l.read(`${dir}/questions.md`), /drafts\/research\/RES-001-x\.md\.draft/);
  assert.match(l.read(`${dir}/drafts/research/RES-001-x.md.draft`), /Brief on one calendar/);
  assert.equal(l.has('research/RES-001-x.md'), false, 'nothing is copied back');
  assert.deepEqual(l.faults(), []);
  const q = `${dir}/questions.md`;
  l.put(q, l.read(q).replace(/^Answer:$/m, 'Answer: Yes.'));
  const r = await l.run(...research);
  assert.equal(r.code, 0, r.text);
  assert.match(l.calls()[1].prompt, /Its drafts are already in place, ungraded:\n.*RES-001/s);
  assert.match(l.read('research/RES-001-x.md'), /# Finished brief/);
  assert.match(l.read('research/RES-001-x.md'), new RegExp(`${l.runs()[1]}/transcript\\.md`));
  assert.equal(l.has(`${l.runs()[1]}/transcript.md`), true);
  const grader = l.calls().find((c) => c.role === 'grader');
  assert.equal(grader.tree.some((f) => /drafts\/|transcript/.test(f)), false, 'the output cites a transcript, and the grader still does not get it');
  assert.deepEqual(l.faults(), []);
});

test('a line in a skill that the station\'s skill runs allows a choice too', () => {
  assert.equal(skillSays('idea-to-verdict', 'seat four to eight with a stake, and name who is left out and why'), true);
  assert.equal(skillSays('write-scenarios', 'seat four to eight with a stake, and name who is left out and why'), false);
});

test('a question from the first skill of a station stops the second', async () => {
  const l = upToResearch('asks-prd');
  const r = await l.run('--to', 'prd', '--budget', '10m,20s');
  assert.equal(r.code, 3, r.text);
  assert.match(r.text, /Is this the frame/);
  assert.equal(l.calls().some((c) => c.skill === 'risk-register'), false);
});

test('once a question about an Amber brief is answered, the line goes on', async () => {
  const l = upToResearch('note-then-ask');
  assert.equal((await l.run(...research)).code, 3);
  assert.match(l.read('research/RES-001-x.md'), /^light: amber$/m);
  fs.rmSync(path.join(l.ws, l.runs()[0], 'proposed/outside'), { recursive: true });
  assert.equal((await l.run('--to', 'verdict')).code, 3);
  const q = `${l.runs().at(-1)}/questions.md`;
  l.put(q, l.read(q).replace(/^Answer:$/m, 'Answer: Yes.'));
  const r = await l.run('--to', 'verdict');
  assert.equal(r.code, 0, r.text);
});
