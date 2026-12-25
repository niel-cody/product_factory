#!/usr/bin/env node
// Counts a CSV export the same way every time. Plain Node, no dependencies. Changes nothing.
// Usage: node read-export.mjs <file.csv> [--where col=value]... [--by col] [--sum col] [--distinct col] [--date col]
// Prints rows, columns, blanks and exact repeats, then what was asked for.
// Exits 1 when a row has the wrong number of cells, 2 on a bad file, option or column.
import fs from 'node:fs';

const usage = 'Usage: node read-export.mjs <file.csv> [--where col=value] [--by col] [--sum col] [--distinct col] [--date col]';
const stop = (m) => { console.error(m); process.exit(2); };
const [file, ...rest] = process.argv.slice(2);
if (!file || !fs.existsSync(file)) stop(usage);
const opt = { where: [] };
for (let i = 0; i < rest.length; i += 2) {
  const k = rest[i].replace(/^--/, '');
  if (!['where', 'by', 'sum', 'distinct', 'date'].includes(k) || rest[i + 1] === undefined) stop(usage);
  if (k === 'where') opt.where.push(rest[i + 1]); else opt[k] = rest[i + 1];
}

// Quoted cells may hold commas, line breaks and doubled quotes.
function parse(text) {
  const out = [];
  let row = [], cell = '', quoted = false;
  const endRow = () => { row.push(cell); cell = ''; if (row.length > 1 || row[0].trim()) out.push(row); row = []; };
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i += 1; } else if (c === '"') quoted = false; else cell += c;
    } else if (c === '"' && cell === '') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n') endRow(); else cell += c;
  }
  if (quoted) stop(`${file}: a quoted cell is never closed`);
  if (cell || row.length) endRow();
  return out;
}

const all = parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'));
if (!all.length) stop(`${file} is empty`);
const head = all[0].map((h) => h.trim());
const col = (name) => { const i = head.indexOf(name); if (i < 0) stop(`no column "${name}"; the columns are: ${head.join(', ')}`); return i; };
const ragged = all.slice(1).filter((r) => r.length !== head.length).length;
let rows = all.slice(1).map((r) => head.map((_, i) => (r[i] ?? '').trim()));

const note = file.replace(/\.csv$/i, '.note.md');
console.log(`note: ${note !== file && fs.existsSync(note) ? note : 'MISSING; ask who exported this before you trust it'}`);
console.log(`rows: ${rows.length}`);
console.log(`columns: ${head.join(', ')}`);
if (ragged) console.log(`FAIL ${ragged} rows have more or fewer cells than the header; the counts below cannot be trusted`);

for (const w of opt.where) {
  const m = w.match(/^(.+?)(!=|=)(.*)$/);
  if (!m) stop(`--where needs col=value or col!=value, not "${w}"`);
  const i = col(m[1]);
  rows = rows.filter((r) => (r[i] === m[3]) === (m[2] === '='));
  console.log(`where ${w}: ${rows.length} rows left`);
}
const repeats = rows.length - new Set(rows.map((r) => JSON.stringify(r))).size;
console.log(`exact repeats: ${repeats}`);
head.forEach((h, i) => { const n = rows.filter((r) => !r[i]).length; if (n) console.log(`blank ${h}: ${n}`); });

const isNum = (v) => /^-?\d+(\.\d+)?$/.test(v);
// Adding decimals leaves noise in the last places (0.1 + 0.2), so round it away.
const total = (rs, i) => Number(rs.reduce((t, r) => t + (isNum(r[i]) ? Number(r[i]) : 0), 0).toFixed(6));
const s = opt.sum ? col(opt.sum) : -1;
if (opt.sum) {
  const bad = rows.filter((r) => !isNum(r[s]));
  console.log(`sum ${opt.sum}: ${total(rows, s)} over ${rows.length - bad.length} rows`);
  if (bad.length) console.log(`not a plain number, left out: ${bad.length} (${[...new Set(bad.map((r) => r[s] || 'blank'))].slice(0, 5).join('; ')})`);
}
if (opt.distinct) { const i = col(opt.distinct); console.log(`distinct ${opt.distinct}: ${new Set(rows.map((r) => r[i]).filter(Boolean)).size}`); }
if (opt.date) {
  const i = col(opt.date);
  const good = rows.map((r) => r[i]).filter((v) => /^\d{4}-\d{2}-\d{2}/.test(v)).sort();
  console.log(`${opt.date}: ${good[0] ?? 'none'} to ${good[good.length - 1] ?? 'none'}`);
  if (good.length !== rows.length) console.log(`not a YYYY-MM-DD date: ${rows.length - good.length}`);
}
if (opt.by) {
  const i = col(opt.by);
  const groups = new Map();
  for (const r of rows) { if (!groups.has(r[i])) groups.set(r[i], []); groups.get(r[i]).push(r); }
  for (const [k, rs] of [...groups].sort((a, b) => b[1].length - a[1].length)) console.log(`${opt.by} ${k || 'blank'}: ${rs.length} rows${opt.sum ? `, sum ${total(rs, s)}` : ''}`);
}
process.exit(ragged ? 1 : 0);
