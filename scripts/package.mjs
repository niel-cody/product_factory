#!/usr/bin/env node
// Build the release packages into dist/. Nothing is published: a person does that.
// Usage: node scripts/package.mjs [--out <folder>] [--date YYYY-MM-DD]
//
//   dist/product-factory-agents.zip     .agents/ with everything, for Codex, Gemini CLI and others
//   dist/skills/<name>.zip              one skill that stands alone, for Claude.ai and Claude Desktop
//   dist/product-factory-starter.zip    the first 14 skills, one zip each
//   dist/product-factory-workspace.zip  an empty workspace with the default line
//   dist/skills-tree/                   the standalone skills as folders, for `npx skills add <folder>`
//
// In the repo, skills share files (standards/, councils/, each other's references). The .agents/
// package keeps that layout, so the links work as they are. A standalone skill gets its own copy
// of each file it links to, in shared/, and its links are rewritten.
import fs from 'node:fs';
import path from 'node:path';
import { deflateRawSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, fallback) => {
  const at = process.argv.indexOf(name);
  return at > 0 ? process.argv[at + 1] : fallback;
};
const OUT = path.resolve(ROOT, arg('--out', 'dist'));
const DATE = arg('--date', new Date().toISOString().slice(0, 10));

const STARTER = ['start-here', 'factory-compass', 'drive', 'run-the-line', 'feedback-to-idea', 'research-brief',
  'idea-to-verdict', 'convene-council', 'write-prd', 'grill-me', 'prd-to-stories', 'verify-before-send',
  'decision-log', 'build-personas'];
const SHARED = ['standards', 'councils', 'line', 'adapters', 'verticals'];
const read = (file) => fs.readFileSync(path.join(ROOT, file));

// Only files git knows, so nothing private or half-made is packed.
const tracked = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 })
  .split('\0').filter((file) => file && fs.existsSync(path.join(ROOT, file)));
const under = (folder) => tracked.filter((file) => file.startsWith(`${folder}/`));

// A small zip writer: deflate, UTF-8 names, one fixed date, so the same files give the same zip.
const TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (data) => {
  let c = 0xffffffff;
  for (const byte of data) c = TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function zip(entries) {
  const [year, month, day] = DATE.split('-').map(Number);
  const date = ((year - 1980) << 9) | (month << 5) | day;
  const parts = [];
  const central = [];
  let offset = 0;
  for (const [name, data] of [...entries].sort(([a], [b]) => (a < b ? -1 : 1))) {
    const file = Buffer.from(name, 'utf8');
    const packed = deflateRawSync(data, { level: 9 });
    const head = Buffer.alloc(26);
    head.writeUInt16LE(20, 0);
    head.writeUInt16LE(0x0800, 2);
    head.writeUInt16LE(8, 4);
    head.writeUInt16LE(date, 8);
    head.writeUInt32LE(crc32(data), 10);
    head.writeUInt32LE(packed.length, 14);
    head.writeUInt32LE(data.length, 18);
    head.writeUInt16LE(file.length, 22);
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE((0o100644 << 16) >>> 0, 6);
    tail.writeUInt32LE(offset, 10);
    parts.push(Buffer.from('PK\x03\x04', 'latin1'), head, file, packed);
    central.push(Buffer.from('PK\x01\x02\x14\x03', 'latin1'), head, tail, file);
    offset += 30 + file.length + packed.length;
  }
  const list = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.write('PK\x05\x06', 0, 'latin1');
  end.writeUInt16LE(entries.size, 8);
  end.writeUInt16LE(entries.size, 10);
  end.writeUInt32LE(list.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, list, end]);
}

function save(name, data) {
  const file = path.join(OUT, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
  return data;
}

// One skill that stands alone: its own files, plus a copy of every shared file its text reaches.
function standalone(name) {
  const files = new Map();
  const home = `skills/${name}`;
  const queue = under(home).map((file) => [file, path.posix.relative(home, file)]);
  const placed = new Map(queue);
  const place = (file) => {
    if (!placed.has(file)) {
      placed.set(file, `shared/${file}`);
      queue.push([file, `shared/${file}`]);
    }
    return placed.get(file);
  };
  while (queue.length) {
    const [source, target] = queue.shift();
    let data = read(source);
    if (source.endsWith('.md')) {
      let text = data.toString('utf8');
      text = text.replace(/\]\(([^)\s#]+)(#[^)]*)?\)/g, (whole, link, anchor = '') => {
        if (/^[a-z]+:/.test(link) || link.startsWith('/')) return whole;
        const goal = path.posix.normalize(path.posix.join(path.posix.dirname(source), link));
        // Another skill's front page is a hand-off, not a file this one needs to read.
        if (!tracked.includes(goal) || goal.startsWith('examples/')) return whole;
        if (/^skills\/[^/]+\/SKILL\.md$/.test(goal) && !goal.startsWith(`${home}/`)) return whole;
        return `](${path.posix.relative(path.posix.dirname(target), place(goal))}${anchor})`;
      });
      // Folders and files named in code marks, such as `councils/seats/` or `../../line/line.yaml`.
      // Only the skill's own text pulls whole folders in; a shared file's text does not.
      if (source.startsWith(`${home}/`)) {
        for (const [, named] of text.matchAll(/`(?:\.\.\/)*((?:standards|councils|line|adapters|verticals)\/[^`\s]*)`/g)) {
          for (const file of tracked) {
            if (file === named || (named.endsWith('/') && file.startsWith(named))) place(file);
          }
        }
      }
      data = Buffer.from(text, 'utf8');
    }
    files.set(target, data);
  }
  if (placed.size > under(home).length) {
    const note = '> This copy of the skill stands alone. Where it names a factory folder such as `standards/` or `councils/`, look in `shared/`. '
      + 'Where it runs a script or hands off to a skill you do not have, do the step by hand and say so.\n';
    const text = files.get('SKILL.md').toString('utf8');
    files.set('SKILL.md', Buffer.from(text.replace(/^(---\n[\s\S]*?\n---\n[\s\S]*?^# .*\n)/m, `$1\n${note}`), 'utf8'));
  }
  files.set('LICENSE', read('LICENSE'));
  return files;
}

const prefixed = (folder, files) => new Map([...files].map(([name, data]) => [`${folder}/${name}`, data]));

fs.rmSync(OUT, { recursive: true, force: true });
const names = under('skills').filter((file) => /^skills\/[^/]+\/SKILL\.md$/.test(file)).map((file) => file.split('/')[1]).sort();
const starter = new Map();
for (const name of names) {
  const files = standalone(name);
  for (const [file, data] of files) save(`skills-tree/skills/${name}/${file}`, data);
  const packed = save(`skills/${name}.zip`, zip(prefixed(name, files)));
  if (STARTER.includes(name)) starter.set(`${name}.zip`, packed);
}
const missing = STARTER.filter((name) => !names.includes(name));
if (missing.length) throw new Error(`the starter names skills that do not exist: ${missing.join(', ')}`);
starter.set('README.md', Buffer.from('# The starter skills\n\nUpload each zip as a skill in your chat app, `start-here` first. Then say "start here".\n'));
save('product-factory-starter.zip', zip(starter));

const agents = new Map();
for (const folder of ['skills', ...SHARED, 'examples', 'runner']) for (const file of under(folder)) agents.set(`.agents/${file}`, read(file));
for (const file of ['scripts/check-workspace.mjs', ...under('scripts/lib')]) agents.set(`.agents/${file}`, read(file));
for (const file of fs.readdirSync(path.join(ROOT, 'node_modules/yaml'), { recursive: true })) {
  const full = path.join(ROOT, 'node_modules/yaml', file);
  if (fs.statSync(full).isFile()) agents.set(`.agents/node_modules/yaml/${file}`, fs.readFileSync(full));
}
agents.set('AGENTS.md', Buffer.from(`# The Product Factory

You are helping someone do product work with the skills in \`.agents/skills/\`. The factory folder is \`.agents/\`.

- New here, or no workspace yet: follow \`.agents/skills/start-here/SKILL.md\`.
- Not sure which skill fits: \`.agents/skills/factory-compass/SKILL.md\`.
- Moving an idea forward: \`.agents/skills/run-the-line/SKILL.md\`.
- Commands in a skill that start with \`node scripts/\` or \`node skills/\` run from \`.agents/\`.
- Never edit the worked examples or the skills to do someone's own work. Their work goes in their own workspace folder.
- Never send, publish, delete or change something a person approved without showing them exactly what will happen and getting a yes.
`));
for (const file of ['LICENSE', 'NOTICE']) agents.set(`.agents/${file}`, read(file));
save('product-factory-agents.zip', zip(agents));

const workspace = new Map([
  ['.factory/config.yaml', read('line/config.yaml')],
  ['factory/line.yaml', read('line/line.yaml')],
  ['factory/reversibility.yaml', read('line/reversibility.yaml')],
  ['README.md', Buffer.from('# Your workspace\n\nOpen your agent here and say "start here". It fills in the settings and makes the folders it needs.\n')],
]);
save('product-factory-workspace.zip', zip(prefixed('my-product', workspace)));

console.log(`Packed ${names.length} skills, dated ${DATE}, into ${path.relative(process.cwd(), OUT) || '.'}`);
for (const name of fs.readdirSync(OUT).filter((file) => file.endsWith('.zip'))) {
  console.log(`  ${name}: ${(fs.statSync(path.join(OUT, name)).size / 1024).toFixed(0)} KB`);
}
