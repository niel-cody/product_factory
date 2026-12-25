// The command line: flags in, plain words out.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { AGENTS, chooseAgent, killAll } from './agents.mjs';
import { isStopped, loadWorkspace, stopFile, today } from './files.mjs';
import { planInit, writeInit } from './init.mjs';
import { board, pick } from './pick.mjs';
import { openQueue, questionsFor } from './record.mjs';
import { dropAll, EXIT, plan, runLine, targetStation } from './run.mjs';

const HELP = `product-factory: works the line without a chat window.

  product-factory init                          list the files of a new workspace; with --write, make them
  product-factory run --idea IDEA-007 [flags]   say what it would do; with --write, do it
  product-factory next [--idea IDEA-007]        the station it would pick, and why
  product-factory status [--idea IDEA-007]      where each idea is and what waits for you
  product-factory stop                          write factory/STOP: nothing runs until you delete it

Flags for run and init:
  --write               do the work. Without it, nothing is written
  --dry-run             the default: say what would happen

Flags for run:
  --to <station>        the last station to work (default: ready)
  --agent <name>        ${Object.keys(AGENTS).join(', ')} (default: the first one installed)
  --budget <limit>      minutes, sessions or both: 60m, 8s, 60m,8s (default: 60m,12s)
  --max-stations <n>    stop after n stations

Flags for every command:
  --workspace <path>    the workspace folder (default: this folder)
  --to <station>        also read by next
  --help                this page
`;

export function readBudget(text = '') {
  const budget = { minutes: 60, sessions: 12 };
  for (const part of String(text).split(',').map((p) => p.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+(?:\.\d+)?)\s*(m|min|minutes|s|sessions)?$/);
    if (!m || Number(m[1]) <= 0 || (m[2]?.startsWith('s') && !Number.isInteger(Number(m[1])))) throw new Error(`Cannot read the budget "${part}". Use minutes (60m), sessions (8s) or both (60m,8s).`);
    budget[m[2]?.startsWith('s') ? 'sessions' : 'minutes'] = Number(m[1]);
  }
  return budget;
}

function nextLine(ws, idea, to) {
  const rows = board(ws, idea);
  if (!rows) throw new Error(`${idea} is not an idea in ${ws.root}.`);
  const waits = openQueue(ws, idea);
  const asked = questionsFor(ws, idea).open;
  if (asked.length) return `${idea}: waiting for your answer in ${asked[0].file}`;
  if (waits.length) return `${idea}: waiting for your yes or no in ${waits[0].file}`;
  const p = pick(rows, { to });
  if (p.finished) return `${idea}: every station${to ? ` up to ${to}` : ''} is done`;
  if (p.blocked) return `${idea}: stopped, because ${p.blocked}`;
  return `${idea}: ${p.row.station.id}, because ${p.reason}`;
}

export async function main(argv, { out = console.log, err = console.error } = {}) {
  try {
    const { values: v, positionals } = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        idea: { type: 'string' }, to: { type: 'string' }, workspace: { type: 'string' }, agent: { type: 'string' }, budget: { type: 'string' },
        'max-stations': { type: 'string' }, write: { type: 'boolean' }, 'dry-run': { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
      },
    });
    const [command, ...rest] = positionals;
    if (v.help || !command) { out(HELP); return v.help ? EXIT.ok : EXIT.usage; }
    if (rest.length) throw new Error(`Too many words: ${rest.join(' ')}.`);
    if (!['init', 'run', 'next', 'status', 'stop'].includes(command)) throw new Error(`Unknown command "${command}". Use init, run, next, status or stop.`);
    const root = path.resolve(v.workspace ?? '.');

    if (v.write && v['dry-run']) throw new Error('Choose --write or --dry-run, not both.');

    if (command === 'init') {
      const { files, clash } = planInit(root);
      if (clash.length) {
        err(`${root} already has ${clash.join(', ')}. Nothing was written, because init never overwrites a file. If this is a workspace already, open your agent there and say "Run start-here" to fill what is missing.`);
        return EXIT.usage;
      }
      if (v.write) writeInit(root, files); else out('Dry run. Nothing is written. Add --write to do it.\n');
      out(`${v.write ? 'Made' : 'Would make'} a workspace in ${root}:`);
      for (const [f] of files) out(`  ${f}`);
      out(`\n${v.write ? 'Next' : 'After that'}: open your agent there and say "Run start-here".`);
      return EXIT.ok;
    }

    if (command === 'stop') {
      if (!fs.existsSync(path.join(root, '.factory', 'config.yaml'))) throw new Error(`${root} is not a workspace: it has no .factory/config.yaml.`);
      if (!isStopped(root)) {
        fs.mkdirSync(path.join(root, 'factory'), { recursive: true });
        fs.writeFileSync(stopFile(root), `Stopped on ${today()} by product-factory stop. Delete this file to start again.\n`);
      }
      out(`Stopped. Nothing runs while ${stopFile(root)} exists. Delete it to start again.`);
      return EXIT.ok;
    }

    const ws = loadWorkspace(root);
    if (v.to) targetStation(ws, v.to);
    const ideas = v.idea ? [v.idea] : ws.arts.filter((a) => a.type === 'idea' && !['retired', 'superseded'].includes(a.status)).map((a) => a.id);

    if (command === 'next') {
      if (isStopped(root)) out('factory/STOP exists, so nothing would run.');
      if (!ideas.length) out('There is no idea yet. Start at the signal station, with feedback-to-idea.');
      for (const i of ideas) out(nextLine(ws, i, v.to));
      return EXIT.ok;
    }
    if (command === 'status') {
      out(`${ws.config.product || 'Workspace'}: autonomy level ${ws.level}, ${isStopped(root) ? 'STOPPED (factory/STOP exists)' : 'not stopped'}`);
      for (const i of ideas) {
        const rows = board(ws, i);
        if (!rows) throw new Error(`${i} is not an idea in ${ws.root}.`);
        out(`\n${i}: ${ws.arts.find((a) => a.id === i).title}`);
        for (const r of rows) out(`  ${r.station.id.padEnd(14)} ${r.mark.padEnd(12)} ${r.artifacts.map((a) => a.id).join(', ')}${r.why ? `${r.artifacts.length ? ': ' : ''}${r.why}` : ''}`.trimEnd());
        for (const q of questionsFor(ws, i).open) out(`  Waiting for your answer in ${q.file}: ${q.question}`);
        for (const c of openQueue(ws, i)) out(`  Waiting for your yes or no in ${c.file}: ${c.path}`);
        out(`  Next: ${nextLine(ws, i).slice(i.length + 2)}`);
      }
      return EXIT.ok;
    }

    if (!v.idea) throw new Error(`Name an idea with --idea.${ideas.length ? ` Open ideas: ${ideas.join(', ')}.` : ''}`);
    const budget = readBudget(v.budget);
    const maxStations = v['max-stations'] === undefined ? Infinity : Number(v['max-stations']);
    if (!(maxStations >= 1) || (maxStations !== Infinity && !Number.isInteger(maxStations))) throw new Error('--max-stations takes a whole number of 1 or more.');
    const agent = chooseAgent(v.agent);
    const options = { root, idea: v.idea, to: v.to, agent, budget, maxStations };

    if (!v.write) {
      out(`Dry run on ${v.idea}. Nothing is written. Add --write to do it.\n`);
      const p = plan(options);
      for (const l of p.lines) out(l);
      return p.code;
    }
    if (!agent) { err(v.agent ? `${v.agent} is not installed here.` : `No agent found. Install one of: ${Object.keys(AGENTS).join(', ')}.`); return EXIT.agent; }
    out(`Running ${v.idea} with ${agent}: at most ${budget.minutes} minutes and ${budget.sessions} sessions.`);
    const quit = () => { killAll(); dropAll(); process.exit(130); };
    process.once('SIGINT', quit);
    process.once('SIGTERM', quit);
    try {
      const r = await runLine({ ...options, say: out });
      out(`\n${r.text}\nSessions used: ${r.sessions}.`);
      return r.code;
    } finally {
      process.removeListener('SIGINT', quit);
      process.removeListener('SIGTERM', quit);
      dropAll();
    }
  } catch (e) {
    err(e.message);
    return EXIT.usage;
  }
}
