import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { main } from '../lib/cli.mjs';
import { readTree } from '../lib/files.mjs';
import { checkFiles } from '../lib/run.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..', '..');
const made = [];
process.on('exit', () => { for (const d of made) fs.rmSync(d, { recursive: true, force: true }); });

export const IDEA = 'ideas/IDEA-007-one-calendar.md';
const front = (o) => `---\n${Object.entries(o).map(([k, v]) => `${k}: ${v}`).join('\n')}\n---\n\n`;

// A small workspace with one fresh idea, and a folder on PATH where `claude` is the fake agent.
export function lab({ level = 2, ideaGraded = 'none', fake = 'good' } = {}) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'runner-test-'));
  made.push(base);
  const ws = path.join(base, 'ws');
  const bin = path.join(base, 'bin');
  fs.mkdirSync(bin);
  fs.copyFileSync(path.join(here, 'fake-agent.mjs'), path.join(bin, 'claude'));
  fs.chmodSync(path.join(bin, 'claude'), 0o755);
  // An extensionless script is read as a module because of this file beside it.
  fs.writeFileSync(path.join(bin, 'package.json'), '{"type":"module"}');
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(ws, f)), { recursive: true }); fs.writeFileSync(path.join(ws, f), t); };
  put('.factory/config.yaml', `product: Test\nowner: Sam Rivera\nautonomy_level: ${level}\n`);
  for (const f of ['line.yaml', 'reversibility.yaml']) put(`factory/${f}`, fs.readFileSync(path.join(repo, 'line', f)));
  put('signals/notes.md', 'Guides copy dates by hand.\n');
  put('record/track-record.md', '# Track record\n\n| Date | Skill | Artifact | Call | Confidence | Check date | Outcome | Note |\n|---|---|---|---|---|---|---|---|\n| 2026-12-01 | start-here | CTX-001 | Set up | 0.5 | 2027-01-01 | open | |\n');
  put('context/glossary.md', `${front({ id: 'CTX-001', type: 'context', title: 'Glossary', status: 'approved', station: 'context', owner: 'Sam Rivera', links: '[]', sources: '[signals/notes.md]', evidence: 1, updated: '2026-12-01', graded: 'pass', light: 'green' })}# Glossary\n\n- Departure: A trip on a date. [E: signals/notes.md]\n`);
  put(IDEA, `${front({ id: 'IDEA-007', type: 'idea', title: 'One calendar', status: 'draft', station: 'signal', owner: 'Sam Rivera', links: '[]', sources: '[signals/notes.md]', evidence: 1, updated: '2026-12-01', graded: ideaGraded, light: 'green' })}# One calendar\n\n## Problem\n\n- Guides copy dates by hand. [E: signals/notes.md]\n`);
  const log = path.join(base, 'log.jsonl');
  process.env.PATH = `${bin}${path.delimiter}${process.env.PATH.split(path.delimiter).filter((p) => !p.includes('runner-test-')).join(path.delimiter)}`;
  const settings = { FAKE_LOG: log };
  const set = (o) => fs.writeFileSync(path.join(bin, 'fake.json'), JSON.stringify(Object.assign(settings, o)));
  set({ FAKE: fake });
  const lab = {
    ws, put, set,
    read: (f) => fs.readFileSync(path.join(ws, f), 'utf8'),
    has: (f) => fs.existsSync(path.join(ws, f)),
    snapshot: () => new Map([...readTree(ws).files].map(([k, v]) => [k, String(v)])),
    calls: () => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []),
    faults: () => checkFiles(readTree(ws).files),
    runs: () => (fs.existsSync(path.join(ws, 'factory/runs')) ? fs.readdirSync(path.join(ws, 'factory/runs')).sort((a, b) => a.split('-').at(-1) - b.split('-').at(-1)).map((r) => `factory/runs/${r}`) : []),
    cli: async (...args) => {
      let text = '';
      const add = (l) => { text += `${l}\n`; };
      const code = await main([...args, '--workspace', ws], { out: add, err: add });
      return { code, text };
    },
  };
  lab.run = (...args) => lab.cli('run', '--idea', 'IDEA-007', '--write', '--agent', 'claude', ...args);
  return lab;
}
