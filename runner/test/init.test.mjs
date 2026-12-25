import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { FACTORY } from '../lib/brief.mjs';
import { main } from '../lib/cli.mjs';

const base = fs.mkdtempSync(path.join(os.tmpdir(), 'runner-init-'));
process.on('exit', () => fs.rmSync(base, { recursive: true, force: true }));
async function init(name, ...flags) {
  const ws = path.join(base, name);
  let text = '';
  const add = (l) => { text += `${l}\n`; };
  const code = await main(['init', '--workspace', ws, ...flags], { out: add, err: add });
  return { ws, code, text };
}

test('init is a dry run until --write', async () => {
  const r = await init('dry');
  assert.equal(r.code, 0);
  assert.match(r.text, /Nothing is written[\s\S]*factory\/line\.yaml[\s\S]*say "Run start-here"/);
  assert.equal(fs.existsSync(r.ws), false);
});

test('init makes a workspace the check passes, with every folder start-here names', async () => {
  const r = await init('new', '--write');
  assert.equal(r.code, 0, r.text);
  assert.match(r.text, /open your agent there and say "Run start-here"\.\n$/);
  const check = spawnSync(process.execPath, [path.join(FACTORY, 'scripts', 'check-workspace.mjs'), r.ws], { encoding: 'utf8' });
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const tree = fs.readFileSync(path.join(FACTORY, 'skills/start-here/references/workspace.md'), 'utf8').match(/<workspace>\/\n([\s\S]*?)```/)[1];
  const under = [];
  for (const l of tree.split('\n').filter(Boolean)) {
    const m = l.match(/^([\u2502 ]*)[\u251c\u2514]\u2500\u2500 (\S+)/);
    if (!m) continue;
    const depth = m[1].length / 4;
    under.length = depth;
    under[depth] = m[2].replace(/\/$/, '');
    if (m[2].endsWith('/')) assert.ok(fs.statSync(path.join(r.ws, ...under)).isDirectory(), under.join('/'));
  }
  assert.ok(under.length);
});

test('init overwrites nothing, and writes nothing if a file is in the way', async () => {
  const ws = path.join(base, 'old');
  fs.mkdirSync(path.join(ws, 'factory'), { recursive: true });
  fs.writeFileSync(path.join(ws, 'factory', 'line.yaml'), 'mine\n');
  const r = await init('old', '--write');
  assert.equal(r.code, 2);
  assert.match(r.text, /already has factory\/line\.yaml/);
  assert.deepEqual(fs.readdirSync(ws, { recursive: true }).map(String).sort(), ['factory', path.join('factory', 'line.yaml')]);
  assert.equal(fs.readFileSync(path.join(ws, 'factory', 'line.yaml'), 'utf8'), 'mine\n');
});

test('init keeps the signals already in the folder', async () => {
  const ws = path.join(base, 'notes');
  fs.mkdirSync(path.join(ws, 'signals'), { recursive: true });
  fs.writeFileSync(path.join(ws, 'signals', 'call.md'), 'notes\n');
  assert.equal((await init('notes', '--write')).code, 0);
  assert.deepEqual(fs.readdirSync(path.join(ws, 'signals')), ['call.md']);
});
