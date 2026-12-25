#!/usr/bin/env node
// Counts coded win-loss deals the same way every time. Plain Node, no dependencies. Changes nothing.
// Usage: node count-deals.mjs <deals.csv> <coded.csv> [--by column] [--min 5]
// deals.csv needs id, outcome (won or lost), recorded_reason. coded.csv needs id, driver, backing, because.
// coded.csv may also have cause and cause_from (said or our reading), to count a cause inside a driver.
// Exits 1 when the files do not agree or there are no wins, 2 on a bad file or option.
import fs from 'node:fs';

const DRIVERS = ['product fit', 'sales experience', 'price or packaging', 'competitor', 'unclassified'];
const BACKING = ['backed', 'recorded only'];
const stop = (m) => { console.error(m); process.exit(2); };
const [dealsFile, codedFile, ...rest] = process.argv.slice(2);
const usage = 'Usage: node count-deals.mjs <deals.csv> <coded.csv> [--by column] [--min 5]';
if (!dealsFile || !codedFile) stop(usage);
const opt = { min: '5' };
for (let i = 0; i < rest.length; i += 2) {
  if (!['--by', '--min'].includes(rest[i]) || rest[i + 1] === undefined) stop(usage);
  opt[rest[i].slice(2)] = rest[i + 1];
}
const min = Number(opt.min);
if (!Number.isInteger(min) || min < 1) stop('--min needs a whole number of 1 or more');

// Quoted cells may hold commas, line breaks and doubled quotes.
function read(file, needs) {
  if (!fs.existsSync(file)) stop(`${file}: not found`);
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const rows = [];
  let row = [], cell = '', quoted = false;
  const end = () => { row.push(cell); cell = ''; if (row.length > 1 || row[0].trim()) rows.push(row); row = []; };
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i += 1; } else if (c === '"') quoted = false; else cell += c;
    } else if (c === '"' && cell === '') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n') end(); else cell += c;
  }
  if (quoted) stop(`${file}: a quoted cell is never closed`);
  if (cell || row.length) end();
  if (!rows.length) stop(`${file} is empty`);
  const head = rows[0].map((h) => h.trim());
  for (const n of needs) if (!head.includes(n)) stop(`${file}: no column "${n}"; the columns are ${head.join(', ')}`);
  rows.slice(1).forEach((r, i) => { if (r.length !== head.length) stop(`${file}: row ${i + 2} has ${r.length} cells, the header has ${head.length}`); });
  return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i].trim()])));
}

const deals = read(dealsFile, ['id', 'outcome', 'recorded_reason']);
const coded = read(codedFile, ['id', 'driver', 'backing', 'because']);
if (opt.by && deals.length && !(opt.by in deals[0])) stop(`${dealsFile}: no column "${opt.by}"`);

const faults = [];
const byId = new Map();
for (const c of coded) {
  if (byId.has(c.id)) faults.push(`${c.id} is coded twice`);
  byId.set(c.id, c);
  if (!DRIVERS.includes(c.driver)) faults.push(`${c.id}: driver "${c.driver}" is not one of ${DRIVERS.join(', ')}`);
  if (!BACKING.includes(c.backing)) faults.push(`${c.id}: backing "${c.backing}" is not backed or recorded only`);
  if (c.cause && !['said', 'our reading'].includes(c.cause_from)) faults.push(`${c.id}: cause_from "${c.cause_from ?? ''}" is not said or our reading`);
  if (c.driver !== 'unclassified' && !c.because) faults.push(`${c.id}: no deciding words`);
}
const seen = new Set();
for (const d of deals) {
  if (seen.has(d.id)) faults.push(`${d.id} is in the deals twice`);
  seen.add(d.id);
  if (!['won', 'lost'].includes(d.outcome)) faults.push(`${d.id}: outcome "${d.outcome}" is not won or lost`);
  if (!byId.has(d.id)) faults.push(`${d.id} is not coded`);
}
for (const id of byId.keys()) if (!seen.has(id)) faults.push(`${id} is coded but is not in the deals`);
const won = deals.filter((d) => d.outcome === 'won');
const lost = deals.filter((d) => d.outcome === 'lost');
if (!won.length) faults.push('no wins in the file: ask for a sample of wins before reading the losses');
if (faults.length) { faults.forEach((f) => console.log(`FAIL ${f}`)); process.exit(1); }

const code = (d) => byId.get(d.id);
const tally = (list, key) => {
  const m = new Map();
  for (const d of list) m.set(key(d), (m.get(key(d)) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k || '(blank)'} ${n}`).join(', ') || 'none';
};
console.log(`deals: ${deals.length}, won ${won.length}, lost ${lost.length}`);
if (Math.min(won.length, lost.length) < 10) console.log('THIN: fewer than 10 won or lost; say so at the top');
console.log(`recorded reasons, lost: ${tally(lost, (d) => d.recorded_reason)}`);
console.log(`recorded reasons, won: ${tally(won, (d) => d.recorded_reason)}`);
console.log('\nwhat each recorded reason became, lost:');
for (const v of [...new Set(lost.map((d) => d.recorded_reason))].sort()) console.log(`${v || '(blank)'} -> ${tally(lost.filter((d) => d.recorded_reason === v), (d) => code(d).driver)}`);
console.log(`\ndriver | lost | of which backed | won | ${min} or more losses?`);
for (const k of DRIVERS) {
  const l = lost.filter((d) => code(d).driver === k);
  const w = won.filter((d) => code(d).driver === k).length;
  const mark = k === 'unclassified' ? (l.length * 4 >= lost.length && l.length ? 'FINDING: a quarter or more' : '') : l.length >= min ? 'pattern' : l.length ? 'watch' : '';
  console.log(`${k} | ${l.length} | ${l.filter((d) => code(d).backing === 'backed').length} | ${w} | ${mark}`);
}
const causes = [...new Set(deals.map((d) => code(d).cause).filter(Boolean))].sort();
if (causes.length) console.log(`\ncause | lost | said | our reading | won | ${min} or more losses?`);
for (const k of causes) {
  const l = lost.filter((d) => code(d).cause === k);
  const said = l.filter((d) => code(d).cause_from === 'said').length;
  const mark = said >= min ? 'pattern' : l.length >= min ? 'pattern on our reading' : l.length ? 'watch' : '';
  console.log(`${k} | ${l.length} | ${said} | ${l.length - said} | ${won.filter((d) => code(d).cause === k).length} | ${mark}`);
}
if (opt.by) {
  console.log(`\nby ${opt.by}:`);
  for (const v of [...new Set(deals.map((d) => d[opt.by]))].sort()) {
    const of = (list) => list.filter((d) => d[opt.by] === v);
    console.log(`${v || '(blank)'}: won ${of(won).length}, lost ${of(lost).length}; lost on: ${tally(of(lost), (d) => code(d).driver)}`);
  }
}
