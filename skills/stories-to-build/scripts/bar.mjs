#!/usr/bin/env node
// Keeps the bar still while a release is built. Plain Node, no dependencies.
//   node bar.mjs set <workspace> <bar.json> STORY-001 [STORY-002 ...]
//     fails unless each story and its test basis exist and are graded pass; then records
//     every criterion, example row and scenario, the setup lines around the two tables, and the
//     story's build brief. Never overwrites an existing record.
//   node bar.mjs check <workspace> <bar.json>   lists what changed since, and build notes beside the
//     record that deny it. Exits 1 if anything changed.
//   node bar.mjs brief <brief.md> <bar.json>    500 words at most, every story in the order table after
//     the stories its basis waits on, and every held scenario in its story's row.
// Exits 1 on a problem, 2 when it cannot read what it was given.
import fs from 'node:fs';
import path from 'node:path';

const MAX_WORDS = 500;

const stop = (msg) => { console.error(msg); process.exit(2); };
const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const front = (src) => (src.match(/^---\n([\s\S]*?)\n---/) || [])[1] || '';
const bodyOf = (src) => src.replace(/^---\n[\s\S]*?\n---\n/, '');
const field = (src, name) => ((front(src).match(new RegExp(`^${name}:\\s*(.*?)\\s*(?:#.*)?$`, 'm')) || [])[1] || '').replace(/^["']|["']$/g, '');
const section = (src, name) => (bodyOf(src).match(new RegExp(`^## ${name}[ \\t]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'mi')) || [])[1] || '';
const squash = (s) => s.replace(/\s+/g, ' ').trim();
// The lines outside a table: a scenario's given often sits here ("Each departure has six seats").
const prose = (s) => squash(s.split('\n').filter((l) => !/^\s*\|/.test(l)).join(' '));
const isHeld = (l) => /^\|\s*\**S\d+/.test(l) && /Ask owner:/i.test(l);
const isRetired = (l) => /^\|\s*\**S\d+/.test(l) && /\|\s*retired\s*\|/i.test(l);

function findFile(ws, dir, id) {
  const d = path.join(ws, dir);
  const hit = fs.existsSync(d) && fs.readdirSync(d).filter((f) => f.endsWith('.md')).find((f) => field(read(path.join(d, f)), 'id') === id);
  return hit ? path.join(d, hit) : null;
}

// Every line of the bar, keyed by its id. A ticked box is not a change.
function lines(ws, story) {
  const out = {};
  const s = findFile(ws, 'stories', story);
  const b = findFile(ws, 'tests', `${story}-basis`);
  if (s) {
    const src = read(s);
    for (const l of section(src, 'Acceptance criteria').split('\n')) {
      const m = l.match(/@(AC\d+)\b/);
      if (m) out[m[1]] = squash(l.replace(/^\s*[-*]\s*\[[ xX]\]\s*/, ''));
    }
    for (const l of section(src, 'Examples').split('\n')) {
      const m = l.match(/^\s*\|\s*\**(E\d+)\**\s*\|/);
      if (m) out[m[1]] = squash(l);
    }
    out['examples setup'] = prose(section(src, 'Examples'));
    out['build brief'] = squash(section(src, 'Build brief'));
  }
  if (b) out['scenarios setup'] = prose(section(read(b), 'Scenarios'));
  if (b) for (const l of section(read(b), 'Scenarios').split('\n')) {
    const m = l.match(/^\s*\|\s*\**(S\d+)\**\s*\|/);
    if (m) out[m[1]] = squash(l);
  }
  return out;
}

const [cmd, a, b, ...ids] = process.argv.slice(2);
if (!['set', 'check', 'brief'].includes(cmd) || !a || !b || (cmd === 'set' && !ids.length)) stop('Usage: node bar.mjs set <workspace> <bar.json> STORY-n ... | check <workspace> <bar.json> | brief <brief.md> <bar.json>');
if (!fs.existsSync(a)) stop(`${a} does not exist`);
if (cmd !== 'set' && !fs.existsSync(b)) stop(`${b} does not exist`);

const problems = [];
const undeclared = [];
const added = [];
if (cmd === 'set') {
  if (fs.existsSync(b)) stop(`${b} already holds a record; a new one would hide what changed. Use a new run folder.`);
  const bar = {};
  for (const id of ids) {
    if (!/^STORY-\d{3,}$/.test(id)) stop(`${id} is not a story id`);
    for (const [what, dir, want] of [['story', 'stories', id], ['test basis', 'tests', `${id}-basis`]]) {
      const f = findFile(a, dir, want);
      if (!f) { problems.push(`${id}: no ${what} in ${dir}/`); continue; }
      const src = read(f);
      if (field(src, 'graded') !== 'pass') problems.push(`${id}: its ${what} is graded ${field(src, 'graded') || 'nothing'}, not pass`);
      if (['superseded', 'retired'].includes(field(src, 'status'))) problems.push(`${id}: its ${what} is ${field(src, 'status')}`);
    }
    bar[id] = lines(a, id);
    const keys = Object.keys(bar[id]);
    if (findFile(a, 'stories', id) && !keys.some((k) => k.startsWith('AC'))) problems.push(`${id}: no tagged criteria (@AC1 and on)`);
    if (findFile(a, 'tests', `${id}-basis`) && !keys.some((k) => /^S\d/.test(k) && !isRetired(bar[id][k]))) problems.push(`${id}: no scenario rows (S01 and on)`);
  }
  if (!problems.length) {
    fs.mkdirSync(path.dirname(path.resolve(b)), { recursive: true });
    fs.writeFileSync(b, `${JSON.stringify(bar, null, 2)}\n`);
    for (const id of ids) {
      const k = Object.keys(bar[id]);
      const n = (p) => k.filter((x) => x.startsWith(p) && !isRetired(bar[id][x])).length;
      const held = Object.values(bar[id]).filter(isHeld).length;
      const retired = Object.values(bar[id]).filter(isRetired).length;
      console.log(`${id}: ${n('AC')} criteria, ${n('E')} example rows, ${n('S')} live scenarios, ${held} held, ${retired} retired`);
    }
  }
} else {
  let bar;
  try { bar = JSON.parse(read(b)); } catch { stop(`${b} is not a record this script wrote`); }
  if (cmd === 'check') {
    for (const [id, was] of Object.entries(bar)) {
      const now = lines(a, id);
      const before = problems.length;
      for (const k of new Set([...Object.keys(was), ...Object.keys(now)])) {
        if (was[k] === now[k]) continue;
        // A scenario written for a bug found on the build is an addition, not a moved bar.
        if (!was[k] && /\bBUG-\d+\b/.test(now[k])) { added.push(`${id} ${k}`); continue; }
        problems.push(!now[k] ? `${id} ${k} is gone. Was: ${was[k]}` : !was[k] ? `${id} ${k} is new: ${now[k]}` : `${id} ${k} changed.\n  Was: ${was[k]}\n  Now: ${now[k]}`);
      }
      // The build notes beside the record must not say "no changes" when there is one.
      const notes = path.join(path.dirname(path.resolve(b)), `build-${id}.md`);
      if (problems.length > before && fs.existsSync(notes) && /\*\*Bar:\*\*\s*no changes/i.test(read(notes))) undeclared.push(`${id}: its build notes say "no changes" to the bar`);
    }
  } else {
    const src = read(a);
    const words = bodyOf(src).split(/[\s|]+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
    console.log(`words: ${words} of ${MAX_WORDS}`);
    if (words > MAX_WORDS) problems.push(`${words} words; the limit is ${MAX_WORDS}: cut what a story already says`);
    if (!/\bbranch `[^`]+`/.test(src)) problems.push('no branch is named: write it as branch `name`, so the builder does not pick main');
    // The order table: | # | STORY-n | waits on | ...
    const rows = [...bodyOf(src).matchAll(/^\s*\|\s*\d+\s*\|\s*(STORY-\d+)\s*\|([^|]*)\|.*$/gm)].map((m) => ({ id: m[1], waits: m[2], text: m[0] }));
    const at = (id) => rows.findIndex((r) => r.id === id);
    for (const id of Object.keys(bar)) {
      if (at(id) < 0) problems.push(`${id} has no row in the order table`);
      else {
        const row = rows[at(id)];
        const basis = ((bar[id]['scenarios setup'] || '').match(/Waits on:(.*?)(?:\.\s|$)/i) || [])[1] || '';
        for (const w of new Set(`${basis} ${row.waits}`.match(/STORY-\d+/g) || [])) {
          if (!row.waits.includes(w)) problems.push(`${id} waits on ${w} in its basis, and its row does not say so`);
          if (at(w) > at(id)) problems.push(`${id} comes before ${w}, which it waits on`);
        }
        for (const [k, l] of Object.entries(bar[id])) if (isHeld(l) && !new RegExp(`\\b${k}\\b`).test(row.text)) problems.push(`${id} ${k} is held, and its row does not say so`);
      }
      if (!new RegExp(`\\b${id}\\b`).test(bodyOf(src))) problems.push(`${id} is not in the brief`);
      if (!new RegExp(`\\b${id}\\b`).test(front(src))) problems.push(`${id} is not in the brief's links`);
    }
  }
}
for (const p of problems) console.log(`${cmd === 'check' ? 'CHANGED' : 'FAIL'} ${p}`);
if (added.length) console.log(`Added for bugs: ${added.join(', ')}`);
for (const p of undeclared) console.log(`UNDECLARED ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
