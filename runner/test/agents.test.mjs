import assert from 'node:assert/strict';
import { test } from 'node:test';
import { AGENTS, sessionEnv } from '../lib/agents.mjs';
import { readBudget } from '../lib/cli.mjs';

test('no agent is ever told to skip all permission checks', () => {
  const banned = /dangerous|bypass|yolo|danger-full-access|full-auto|allow-all|^-y$|^--auto$|^--trust$|^--approve-for-me$/i;
  for (const [name, a] of Object.entries(AGENTS)) for (const role of ['doer', 'grader', 'reader']) {
    for (const flag of a.args(role, '/tmp/x')) assert.doesNotMatch(flag, banned, name);
  }
});

test('no agent is given a shell where its tool lets us say so', () => {
  assert.doesNotMatch(AGENTS.claude.args('doer', '/x').join(' '), /Bash|WebFetch/);
  const p = JSON.parse(AGENTS.opencode.env.OPENCODE_CONFIG_CONTENT).permission;
  assert.equal(p['*'], 'deny');
  assert.equal(p.external_directory, 'deny');
});

test('budgets read as minutes, sessions or both', () => {
  assert.deepEqual(readBudget(''), { minutes: 60, sessions: 12 });
  assert.deepEqual(readBudget('90'), { minutes: 90, sessions: 12 });
  assert.deepEqual(readBudget('20m,8s'), { minutes: 20, sessions: 8 });
  for (const bad of ['0m', 'lots', '1.5s', '-3m']) assert.throws(() => readBudget(bad));
});

test('no agent is passed cloud logins, tokens or another tool\'s key', () => {
  const own = Object.values(AGENTS).flatMap((a) => a.keys);
  const others = ['AWS_ACCESS_KEY_ID', 'AWS_SECRET_ACCESS_KEY', 'AWS_PROFILE', 'AWS_BEARER_TOKEN_BEDROCK', 'GOOGLE_APPLICATION_CREDENTIALS', 'AZURE_OPENAI_API_KEY', 'GH_TOKEN', 'NPM_TOKEN', 'CLAUDE_CODE_USE_BEDROCK', 'SSH_AUTH_SOCK', 'ANYTHING_NEW'];
  const from = Object.fromEntries([...own, ...others, 'PATH'].map((k) => [k, 'x']));
  for (const [name, a] of Object.entries(AGENTS)) {
    const env = sessionEnv(name, from);
    assert.deepEqual(Object.keys(env).filter((k) => k in from).sort(), ['PATH', ...a.keys].sort(), name);
  }
  assert.equal(sessionEnv('opencode', from).AWS_SHARED_CREDENTIALS_FILE, '/dev/null');
});
