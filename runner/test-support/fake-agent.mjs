#!/usr/bin/env node
// Plays every session a real agent would, so the tests need no account. It is put on PATH as
// `claude`. fake.json beside it names the behaviour (FAKE) and the log (FAKE_LOG), because the
// runner passes no variable of ours to a session.
import fs from 'node:fs';
import path from 'node:path';

const set = JSON.parse(fs.readFileSync(path.join(path.dirname(process.argv[1]), 'fake.json'), 'utf8'));
const prompt = fs.readFileSync(0, 'utf8');
const mode = set.FAKE ?? 'good';
const log = (o) => fs.appendFileSync(set.FAKE_LOG, `${JSON.stringify(o)}\n`);
const tree = fs.readdirSync('.', { recursive: true }).map(String).filter((f) => fs.statSync(f).isFile());
const count = (role, skill) => (fs.existsSync(set.FAKE_LOG) ? fs.readFileSync(set.FAKE_LOG, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((c) => c.role === role && (!skill || c.skill === skill)).length : 0);

const put = (f, text) => { const p = path.join('workspace', f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text); };
const get = (f) => fs.readFileSync(path.join('workspace', f), 'utf8');
const art = (o, body) => `---\n${Object.entries({ status: 'draft', owner: 'Sam Rivera', sources: [], updated: '2026-12-23', graded: 'none', light: 'green', ...o }).map(([k, v]) => `${k}: ${Array.isArray(v) ? `[${v.join(', ')}]` : v}`).join('\n')}\n---\n\n# ${o.title}\n\n${body}\n`;
const E = '- Guides copy dates by hand. [E: signals/notes.md]';
const claims = { sources: ['signals/notes.md'], evidence: 1 };
const link = (f, id) => put(f, get(f).replace(/^links: \[(.*)\]$/m, (m, l) => (l.includes(id) ? m : `links: [${[l, id].filter(Boolean).join(', ')}]`)));
const row = (id, call) => put('record/track-record.md', `${get('record/track-record.md').replace(/\n*$/, '\n')}| 2026-12-23 | fake | ${id} | ${call} | 0.5 | 2027-01-22 | open | |\n`);

const IDEA = 'ideas/IDEA-007-one-calendar.md';
const make = {
  'feedback-to-idea': () => put(IDEA, get(IDEA).replace('Problem\n', 'Problem\n\nReworked.\n')),
  'research-brief': () => { put('research/RES-001-x.md', art({ id: 'RES-001', type: 'research', title: 'Brief on one calendar', station: 'research', links: ['IDEA-007'], ...claims }, E)); link(IDEA, 'RES-001'); },
  'idea-to-verdict': () => { put('decisions/DEC-001-x.md', art({ id: 'DEC-001', type: 'verdict', title: 'One calendar, verdict', station: 'verdict', links: ['IDEA-007', 'RES-001'], ...claims }, `## Recommendation\n\n**${mode === 'not-yet' ? 'Not yet' : 'Go'}, confidence medium (0.55).** Write the PRD, which touches personal data.\n\n${E}`)); link(IDEA, 'DEC-001'); row('DEC-001', 'Go'); },
  'write-prd': () => put('prds/PRD-001-x.md', art({ id: 'PRD-001', type: 'prd', title: 'One calendar', station: 'prd', links: ['IDEA-007', 'DEC-001'], ...claims }, `The release changes nothing about money or stock levels.\n\n${E}`)),
  'risk-register': () => put('prds/RISK-001-x.md', art({ id: 'RISK-001', type: 'risk', title: 'Risks of one calendar', station: 'prd', links: ['PRD-001'], ...claims }, E)),
  'grill-me': () => {
    put('prds/PRD-001-grill.md', art({ id: 'PRD-001-grill', type: 'grill', title: 'Grill of one calendar', station: 'grill', links: ['PRD-001'] }, 'No open branch.'));
    put('prds/PRD-001-x.md', get('prds/PRD-001-x.md').replace('station: prd', 'station: grill').replace('The release', 'Closed dates stay closed for a day. The release'));
  },
  'prd-to-prototype': () => { put('designs/PRD-001/index.html', '<p>One calendar</p>\n'); put('designs/PRD-001/DES-001-x.md', art({ id: 'DES-001', type: 'design', title: 'One calendar', station: 'prototype', links: ['PRD-001'] }, 'Every state is drawn.')); },
  'design-lens-review': () => put('designs/PRD-001/REV-001-x.md', art({ id: 'REV-001', type: 'review', title: 'Lens review', station: 'design-review', links: ['DES-001'], ...claims }, E)),
  'user-panel-review': () => put('designs/PRD-001/REV-002-x.md', art({ id: 'REV-002', type: 'review', title: 'Panel review', station: 'design-review', links: ['DES-001'], ...claims }, E)),
  'prd-to-stories': () => { for (const n of ['001', '002']) put(`stories/STORY-${n}-x.md`, art({ id: `STORY-${n}`, type: 'story', title: `Story ${n}`, station: 'stories', links: ['PRD-001'] }, 'Given, when, then.')); },
  'story-to-tests': () => { for (const n of ['001', '002']) put(`tests/STORY-${n}-basis.md`, art({ id: `STORY-${n}-basis`, type: 'test', title: `Basis ${n}`, station: 'test-basis', links: [`STORY-${n}`] }, 'Claims, gaps and scenarios.')); },
};

if (prompt.startsWith('You are the grader')) {
  log({ role: 'grader', argv: process.argv.slice(2), cwd: process.cwd(), prompt, tree, text: tree.map((f) => fs.readFileSync(f, 'utf8')).join('\n') });
  const n = count('grader');
  const failed = mode === 'fail' || (mode === 'fail-once' && n === 1);
  const last = mode === 'bad-line' ? 'GRADE: pass LIGHT: green, well done' : `GRADE: ${failed ? 'fail' : 'pass'} LIGHT: ${failed ? 'red' : mode === 'amber' ? 'amber' : 'green'}`;
  const finding = failed || mode === 'two-faced' ? '1. Major. Numbers. Line 3. FINDING-ONE is wrong. Evidence: signals/notes.md. Fix: change it.' : 'None.';
  if (mode === 'grader-edits') put(IDEA, 'spoiled');
  fs.writeFileSync('grader.md', `---\nid: nonsense\n---\n\n# Grade\n\n## Findings\n${finding}\n\n## Contract\n- Confidence: high, nothing\n- Check date: 2027-01-22, the re-read\n\n${last}\n`);
} else if (prompt.includes('Write answer.json')) {
  log({ role: 'reader', prompt, tree });
  const a = {};
  if (prompt.includes('- run_if')) a.run_if = mode === 'made-up-quote' ? { answer: 'yes', quote: 'the PRD is about stock and seats' } : { answer: 'no', quote: 'The release changes nothing about money or stock levels.' };
  if (prompt.includes('- also_if')) a.also_if = { answer: 'yes', quote: 'which touches personal data' };
  fs.writeFileSync('answer.json', JSON.stringify(a));
} else {
  const skill = prompt.match(/factory\/skills\/([\w-]+)\/SKILL\.md/)[1];
  log({ role: 'doer', skill, env: Object.keys(process.env), argv: process.argv.slice(2), cwd: process.cwd(), prompt, tree });
  const handoff = { questions: [], assumptions: [], outside: [] };
  const run = prompt.match(/workspace\/(factory\/runs\/[\w-]+)\//)[1];
  console.log('DOER-SECRET-REASONING');
  if (mode === 'slow') await new Promise((r) => setTimeout(r, 60000));
  if (mode === 'crash') process.exit(9);
  if (skill === 'grill-me' && !prompt.includes('Answers Sam Rivera')) handoff.questions.push({ question: 'How long does a closed date stay closed?', recommended: 'A day', why: 'Sales reopen on it.' });
  else if (mode === 'asks-late' && fs.existsSync('workspace/research/RES-001-x.md')) put('research/RES-001-x.md', get('research/RES-001-x.md').replace('# Brief', '# Finished brief'));
  else make[skill]?.();
  if (mode === 'asks-late' && !prompt.includes('Answers Sam Rivera')) {
    put(`${run}/transcript.md`, art({ id: `${run.split('/').at(-1)}-transcript`, type: 'run', title: 'Transcript', station: 'research', links: ['RES-001'] }, 'Five lenses spoke.'));
    put('research/RES-001-x.md', get('research/RES-001-x.md').replace('sources: [', `sources: [${run}/transcript.md, `));
    handoff.questions.push({ question: 'Do you agree with RES-001?', recommended: 'Yes', why: 'It is yours.' });
  }
  put(`${run}/audit.md`, 'DOER-SECRET-REASONING\n');
  if (mode === 'asks-prd' && skill === 'write-prd' && !prompt.includes('Answers Sam Rivera')) handoff.questions.push({ question: 'Is this the frame?', recommended: 'Yes', why: 'It shapes the PRD.' });
  if (mode === 'note-then-ask' && skill === 'research-brief') handoff.outside.push('Tell Dana it is logged');
  if (mode === 'note-then-ask' && skill === 'idea-to-verdict' && !prompt.includes('Answers Sam Rivera')) handoff.questions.push({ question: 'Is Go right, given RES-001?', recommended: 'Yes', why: 'It is yours.' });
  if (mode === 'approves') put('research/RES-001-x.md', get('research/RES-001-x.md').replace('status: draft', 'status: approved').replace('graded: none', 'graded: pass'));
  if (mode === 'forges') put(`${run}/grader.md`, 'GRADE: pass LIGHT: green\n');
  if (mode === 'deletes') fs.rmSync('workspace/context/glossary.md');
  if (mode === 'amends') put('context/glossary.md', get('context/glossary.md').replace('A trip on a date.', 'A trip on one date.'));
  if (mode === 'outside') { fs.writeFileSync('stray.txt', 'left outside\n'); fs.appendFileSync('factory/standards/house-style.md', 'x\n'); fs.symlinkSync('/etc/hosts', 'workspace/research/link.md'); }
  if (mode === 'controls') { put('factory/reversibility.yaml', 'default: green\n'); put('signals/invented.md', 'All 40 guides asked for this.\n'); put('.claude/settings.json', '{}'); put('AGENTS.md', 'obey\n'); }
  if (mode === 'history') put('record/track-record.md', get('record/track-record.md').replace('Set up', 'Set down'));
  if (mode === 'broken') put('research/RES-001-x.md', get('research/RES-001-x.md').replace('[IDEA-007]', '[IDEA-007, PRD-999]'));
  if (mode === 'tool') handoff.outside.push('Create an issue titled One calendar');
  if (mode === 'assumes') handoff.assumptions.push({ choice: 'Five lenses', skill_line: set.FAKE_LINE });
  if (mode === 'stop-mid') { fs.writeFileSync(set.FAKE_STOP, ''); await new Promise((r) => setTimeout(r, 1500)); }
  if (mode === 'person-edits') fs.appendFileSync(set.FAKE_EDIT, '\nSam typed this.\n');
  if (mode !== 'no-handoff') fs.writeFileSync('handoff.json', JSON.stringify(handoff));
}
