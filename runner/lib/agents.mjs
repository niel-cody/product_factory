// The agent table: how each tool is started headless, with the least permission that works.
// This is the only file that knows a tool's flags. No entry may skip all permission checks
// (test/agents.test.mjs fails if one does).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

// What a session may see of the environment. Everything else is left out: cloud logins, GitHub
// tokens, database addresses. An agent gets its own key variables (`keys`) and no other tool's.
const BASE_ENV = new Set([
  'PATH', 'HOME', 'USER', 'LOGNAME', 'SHELL', 'LANG', 'LANGUAGE', 'TERM', 'TZ', 'TMPDIR', 'TMP', 'TEMP', 'NO_COLOR',
  'XDG_CONFIG_HOME', 'XDG_DATA_HOME', 'XDG_STATE_HOME', 'XDG_CACHE_HOME',
  'HTTP_PROXY', 'HTTPS_PROXY', 'NO_PROXY', 'ALL_PROXY', 'http_proxy', 'https_proxy', 'no_proxy', 'all_proxy',
  'NODE_EXTRA_CA_CERTS', 'SSL_CERT_FILE', 'SSL_CERT_DIR',
  'SYSTEMROOT', 'COMSPEC', 'PATHEXT', 'USERPROFILE', 'APPDATA', 'LOCALAPPDATA',
]);
export function sessionEnv(agent, from = process.env) {
  const spec = AGENTS[agent];
  const kept = Object.entries(from).filter(([k]) => BASE_ENV.has(k) || k.startsWith('LC_') || spec.keys.includes(k));
  return { ...Object.fromEntries(kept), ...spec.env };
}

export const AGENTS = {
  // https://code.claude.com/docs/en/cli-reference
  // Restricted: no shell, no web, file tools held to the session folder, no settings files.
  claude: {
    bin: 'claude',
    // https://code.claude.com/docs/en/env-vars
    keys: ['ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'ANTHROPIC_BASE_URL', 'CLAUDE_CODE_OAUTH_TOKEN', 'CLAUDE_CONFIG_DIR'],
    prompt: 'stdin',
    args: (role) => [
      '-p', '--restricted', '--safe-mode', '--strict-mcp-config', '--no-session-persistence',
      '--permission-mode', 'acceptEdits', '--permission-prompts', 'none', '--output-format', 'text',
      '--tools', role === 'doer' ? 'Read,Glob,Grep,Write,Edit' : 'Read,Glob,Grep,Write',
    ],
  },
  // https://developers.openai.com/codex/cli/reference
  // The scratch folder is not a git repo, so the repo check is off. The sandbox stays on.
  codex: {
    bin: 'codex',
    keys: ['CODEX_API_KEY', 'OPENAI_API_KEY', 'CODEX_HOME'],
    prompt: 'stdin',
    args: (role, dir) => ['exec', '--sandbox', 'workspace-write', '--cd', dir, '--skip-git-repo-check', '--ephemeral', '--ignore-user-config', '-'],
  },
  // https://geminicli.com/docs/cli/cli-reference
  // skip-trust answers one prompt, "do you trust this folder?", for this session: without it Gemini
  // drops auto_edit in a new folder and can write nothing. It approves no tool.
  // auto_edit approves file edits only; anything else that would ask is refused when headless.
  gemini: {
    bin: 'gemini',
    keys: ['GEMINI_API_KEY'],
    prompt: 'stdin',
    args: () => ['--skip-trust', '--approval-mode', 'auto_edit', '--extensions', 'none', '--allowed-mcp-server-names', 'none', '--output-format', 'text', '-p', 'Do the task above.'],
  },
  // https://opencode.ai/docs/cli and https://opencode.ai/docs/permissions
  // Permissions come from config: deny everything, then allow the file tools inside the folder.
  opencode: {
    bin: 'opencode',
    keys: ['OPENCODE_API_KEY'],
    prompt: 'argument',
    args: (role, dir) => ['run', '--pure', '--dir', dir],
    env: {
      // It looks for cloud logins by itself, so the usual places are closed to it.
      AWS_SHARED_CREDENTIALS_FILE: '/dev/null',
      AWS_CONFIG_FILE: '/dev/null',
      AWS_EC2_METADATA_DISABLED: 'true',
      OPENCODE_CONFIG_CONTENT: JSON.stringify({
        permission: { '*': 'deny', read: 'allow', glob: 'allow', grep: 'allow', list: 'allow', edit: 'allow', external_directory: 'deny' },
      }),
    },
  },
};

export function onPath(bin) {
  return (process.env.PATH ?? '').split(path.delimiter).filter(Boolean).some((d) => {
    try { fs.accessSync(path.join(d, bin), fs.constants.X_OK); return true; } catch { return false; }
  });
}

// The agent asked for, or the first in the table that is installed.
export function chooseAgent(name) {
  if (name && !Object.hasOwn(AGENTS, name)) throw new Error(`Unknown agent "${name}". Choose one of: ${Object.keys(AGENTS).join(', ')}.`);
  if (name) return onPath(AGENTS[name].bin) ? name : null;
  return Object.keys(AGENTS).find((n) => onPath(AGENTS[n].bin)) ?? null;
}

const running = new Set();
const kill = (child, signal) => { try { process.kill(-child.pid, signal); } catch { try { child.kill(signal); } catch { /* already gone */ } } };
export function killAll() { for (const c of running) kill(c, 'SIGKILL'); }

// Run one session in `dir`. Resolves, never rejects: { ok, why, tail }.
// It ends early when the time runs out or `stopped()` turns true (someone dropped factory/STOP).
export function runSession({ agent, role, dir, prompt, timeoutMs, stopped = () => false }) {
  const spec = AGENTS[agent];
  const args = spec.args(role, dir);
  if (spec.prompt === 'argument') args.push(prompt);
  const env = { ...sessionEnv(agent), PWD: dir };
  return new Promise((resolve) => {
    let tail = '';
    let why = '';
    const child = spawn(spec.bin, args, { cwd: dir, env, detached: true, stdio: [spec.prompt === 'stdin' ? 'pipe' : 'ignore', 'pipe', 'pipe'] });
    running.add(child);
    const keep = (b) => { tail = (tail + b).slice(-2000); };
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    if (child.stdin) { child.stdin.on('error', () => {}); child.stdin.end(prompt); }
    let hard;
    const end = (reason) => {
      if (why) return;
      why = reason;
      kill(child, 'SIGTERM');
      hard = setTimeout(() => kill(child, 'SIGKILL'), 3000);
    };
    const timer = setTimeout(() => end('time'), Math.max(1, timeoutMs));
    const watch = setInterval(() => { if (stopped()) end('stop'); }, 500);
    let over = false;
    const done = (ok, reason) => {
      if (over) return;
      over = true;
      clearTimeout(timer); clearTimeout(hard); clearInterval(watch);
      kill(child, 'SIGKILL'); // anything it left running
      running.delete(child);
      resolve({ ok, why: reason, tail: tail.trim() });
    };
    child.on('error', (e) => done(false, `could not start ${spec.bin}: ${e.message}`));
    child.on('close', (code) => done(!why && code === 0, why || (code === 0 ? '' : `${spec.bin} ended with code ${code}`)));
  });
}
