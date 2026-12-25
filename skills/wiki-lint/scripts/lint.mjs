#!/usr/bin/env node
// Checks a product brain by the rules in skills/wiki-ingest/references/page-format.md.
// Plain Node, no dependencies.
// Usage: node lint.mjs <workspace or brain folder> [--today YYYY-MM-DD] [--fix]
// FAULT  breaks a rule of the brain: broken link, orphan page, page not in the index, index line that
//        does not match its page, line with no source,
//        source woven into no page, page over the word limit, lists that do not match, a claim label citing the brain.
// NOTE   for a person to read, never a failure: old pages, files waiting to be read, a changed original, an open question.
// --fix  applies the three safe repairs only: a missing index line, a broken link whose file name matches
//        exactly one file in the brain, and a source note's missing link to a page that cites it.
//        Everything else is proposed and left alone.
// Exits 1 if a fault is left. A clean run is a floor, not a pass: it cannot see a contradiction.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const usage = (why) => { console.error(`${why}\nUsage: node lint.mjs <workspace or brain folder> [--today YYYY-MM-DD] [--fix]`); process.exit(2); };
let target, fix = false, today = new Date().toISOString().slice(0, 10);
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--fix') fix = true;
  else if (args[i] === '--today') today = args[++i] ?? '';
  else if (args[i].startsWith('--') || target) usage(`Unknown argument ${args[i]}`);
  else target = args[i];
}
if (!target) usage('No folder given');
const day = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(String(d)) ? Date.parse(`${d}T00:00:00Z`) : NaN);
if (Number.isNaN(day(today))) usage(`--today "${today}" is not a date`);
const brain = [path.join(target, 'brain'), target].map((p) => path.resolve(p)).find((p) => fs.existsSync(path.join(p, 'index.md')) && fs.existsSync(path.join(p, 'pages')));
if (!brain) usage(`No brain in ${target}: looked for index.md and pages/`);
const root = path.dirname(brain);

const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const show = (f) => path.relative(brain, f).split(path.sep).join('/');
const list = (dir) => (fs.existsSync(path.join(brain, dir)) ? fs.readdirSync(path.join(brain, dir)).filter((f) => f.endsWith('.md')).sort().map((f) => path.join(brain, dir, f)) : []);
const unquote = (s) => s.trim().replace(/^(["'])(.*)\1$/, '$2');
// Flat frontmatter only: "key: value", "key: [a, b]", or a "- item" list under a key.
function parse(file) {
  const text = fs.existsSync(file) ? read(file) : '';
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  const data = {};
  let key;
  for (const line of (m ? m[1] : '').split('\n')) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    const item = line.match(/^\s*-\s+(.*)$/);
    if (kv) {
      key = kv[1];
      const v = kv[2].replace(/\s+#.*$/, '').trim();
      data[key] = v.startsWith('[') ? v.replace(/^\[|\]$/g, '').split(',').map(unquote).filter(Boolean) : unquote(v);
    } else if (item && key) data[key] = [].concat(data[key] || [], unquote(item[1]));
  }
  return { file, slug: path.basename(file, '.md'), text, data, body: m ? text.slice(m[0].length) : text, has: !!m };
}
const arr = (v) => (v === undefined || v === '' ? [] : [].concat(v));
// Code is an example, not a link; blanked at the same length so positions hold.
const noCode = (t) => t.replace(/```[\s\S]*?```|`[^`\n]*`/g, (s) => s.replace(/[^\n]/g, ' '));
const LINK = /\[([^\]]*)\]\((<[^>]+>|[^)\s]+)\)/g;
const links = (t) => [...noCode(t).matchAll(LINK)].map((m) => ({ all: m[0], label: m[1], to: m[2].replace(/^<|>$/g, '') })).filter((l) => !/^([a-z][a-z0-9+.-]*:|#)/i.test(l.to));
const decode = (s) => { try { return decodeURI(s); } catch { return s; } };
const resolve = (file, to) => path.resolve(path.dirname(file), decode(to.split('#')[0]));

const faults = [], notes = [], fixed = [];
const fault = (f, m) => faults.push(`FAULT  ${typeof f === 'string' ? f : show(f.file)}: ${m}`);
const note = (f, m) => notes.push(`NOTE   ${typeof f === 'string' ? f : show(f.file)}: ${m}`);

// Rules the person can edit, read from README.md.
const readme = parse(path.join(brain, 'README.md'));
if (!readme.text) fault('README.md', 'missing, so the default types and limits are used');
const setting = (k, d) => (Number(readme.data[k]) > 0 ? Number(readme.data[k]) : d);
const maxWords = setting('page_words', 400);
const maxAge = setting('age_days', 90);
const table = (readme.body.split(/^## Page types\s*$/m)[1] || '').split(/^## /m)[0];
let types = [...table.matchAll(/^\|\s*`?([a-z][a-z0-9-]*)`?\s*\|/gm)].map((m) => m[1]);
if (!types.length) types = ['concept', 'customer-group', 'competitor', 'product-area', 'question'];

// Safe repair one: a broken link whose file name matches exactly one file in the brain.
const named = new Map();
for (const f of [...list('pages'), ...list('sources')]) named.set(path.basename(f), [...(named.get(path.basename(f)) || []), f]);
const oneTarget = (name) => { const hit = named.get(name.endsWith('.md') ? name : `${name}.md`) || []; return hit.length === 1 ? hit[0] : null; };
const all = () => ['README.md', 'index.md', 'log.md'].map((f) => path.join(brain, f)).filter((f) => fs.existsSync(f)).concat(list('pages'), list('sources'));
for (const file of all()) {
  let text = read(file);
  const before = text;
  const swap = (from, to) => { const plain = noCode(text); let out = '', at = 0, i; while ((i = plain.indexOf(from, at)) >= 0) { out += text.slice(at, i) + to; at = i + from.length; } text = out + text.slice(at); };
  const seen = new Set();
  for (const l of links(before)) {
    if (seen.has(l.all) || fs.existsSync(resolve(file, l.to))) continue;
    seen.add(l.all);
    const hit = oneTarget(path.basename(decode(l.to.split('#')[0])));
    const to = hit && path.relative(path.dirname(file), hit).split(path.sep).join('/');
    if (hit && fix) { swap(l.all, `[${l.label}](${to})`); fixed.push(`FIXED  ${show(file)}: link ${l.to} now points at ${to}`); }
    else fault(show(file), `link ${l.to} points at nothing${hit ? `; safe repair: ${to}` : '; no single clear target, so a person picks'}`);
  }
  for (const m of new Set([...noCode(before).matchAll(/\[\[([^\]|#]+)[^\]]*\]\]/g)].map((x) => `${x[0]}\n${x[1].trim()}`))) {
    const [raw, slug] = m.split('\n');
    const hit = oneTarget(path.basename(slug));
    const to = hit && path.relative(path.dirname(file), hit).split(path.sep).join('/');
    if (hit && fix) { swap(raw, `[${parse(hit).data.title || slug}](${to})`); fixed.push(`FIXED  ${show(file)}: ${raw} is now a plain markdown link`); }
    else fault(show(file), `${raw} is not a plain markdown link${hit ? `; safe repair: ${to}` : ', and it names no single page'}`);
  }
  if (fix && text !== before) fs.writeFileSync(file, text);
}

const pages = list('pages').map(parse);
const sources = list('sources').map(parse);
const bySource = new Map(sources.map((s) => [path.resolve(s.file), s]));
const byPage = new Map(pages.map((p) => [path.resolve(p.file), p]));

// Safe repair two: a page with no index line gets one, under its type's heading.
const indexFile = path.join(brain, 'index.md');
const heading = (t) => t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, ' ');
const summaryOf = (p) => (p.body.replace(/^\s*# .*\n/, '').split(/^## /m)[0].trim().replace(/\s+/g, ' '));
{
  let index = read(indexFile);
  const linked = new Set(links(index).map((l) => resolve(indexFile, l.to)));
  for (const p of [...pages].sort((a, b) => types.indexOf(a.data.type) - types.indexOf(b.data.type))) {
    if (linked.has(path.resolve(p.file))) continue;
    const line = `- [${p.data.title || p.slug}](pages/${p.slug}.md): ${summaryOf(p) || 'no summary yet.'}`;
    if (!fix || !types.includes(p.data.type)) { fault(p, `not in index.md; ${types.includes(p.data.type) ? `safe repair: ${line}` : 'give it a type from README.md first'}`); continue; }
    const h = `## ${heading(p.data.type)}`;
    const lines = index.replace(/\n+$/, '').split('\n');
    const at = lines.findIndex((l) => l.trim().toLowerCase() === h.toLowerCase());
    if (at < 0) lines.push('', h, '', line);
    else {
      let end = at + 1;
      while (end < lines.length && !lines[end].startsWith('## ')) end++;
      while (end > at + 1 && !lines[end - 1].trim()) end--;
      lines.splice(end, 0, ...(end === at + 1 ? ['', line] : [line]));
    }
    index = `${lines.join('\n')}\n`;
    fixed.push(`FIXED  index.md: added ${p.slug}`);
  }
  if (fix && index !== read(indexFile)) fs.writeFileSync(indexFile, index);
  // An index line carries its page's whole summary. A stale one is proposed, since either side may be the right one.
  for (const line of index.split('\n')) {
    const m = line.match(/^\s*[-*+]\s+\[[^\]]*\]\(([^)\s]+)\):?\s*(.*)$/);
    const p = m && pages.find((x) => path.resolve(x.file) === resolve(indexFile, m[1]));
    if (p && summaryOf(p) && m[2].trim().replace(/\s+/g, ' ') !== summaryOf(p)) fault('index.md', `line for ${p.slug} does not match its page's summary: "${summaryOf(p)}"`);
  }
}

// Each item of a section: a bullet with its wrapped lines, a table row, or a paragraph.
function items(body, name) {
  const part = body.split(new RegExp(`^## ${name}\\s*$`, 'm'))[1];
  if (part === undefined) return null;
  const out = [];
  let open = false;
  const lines = part.split(/^## /m)[0].split('\n');
  lines.forEach((line, i) => {
    const t = line.trim();
    if (!t || t.startsWith('#')) { open = false; return; }
    if (t.startsWith('|')) { open = false; if (!/^\|[-| :]+\|$/.test(t) && !/^\|[-| :]+\|$/.test((lines[i + 1] || '').trim())) out.push(t); return; }
    if (/^([-*+]|\d+\.)\s/.test(t)) { out.push(t); open = true; } else if (open) out[out.length - 1] += ` ${t}`; else { out.push(t); open = true; }
  });
  return out;
}
// Words a reader reads: a source link in brackets and link targets are not counted.
const words = (body) => noCode(body).replace(/\(\[[^\]]*\]\([^)]*\)[^()]*\)/g, ' ').replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;

const inbound = new Map(pages.map((p) => [p.slug, new Set()]));
const citedBy = new Map(sources.map((s) => [s.slug, new Set()]));
for (const p of pages) {
  const targets = links(p.body).map((l) => resolve(p.file, l.to));
  for (const t of targets) {
    if (byPage.has(t) && t !== path.resolve(p.file)) inbound.get(byPage.get(t).slug).add(p.slug);
    if (bySource.has(t)) citedBy.get(bySource.get(t).slug).add(p.slug);
  }
}
const same = (a, b) => { const x = new Set(a), y = new Set(b); return { missing: [...y].filter((v) => !x.has(v)), extra: [...x].filter((v) => !y.has(v)) }; };
for (const p of pages) {
  if (!p.has) fault(p, 'no frontmatter');
  for (const k of ['id', 'type', 'title', 'updated', 'sources']) if (p.has && p.data[k] === undefined) fault(p, `frontmatter field ${k} missing`);
  if (p.data.id && p.data.id !== p.slug) fault(p, `id ${p.data.id} does not match the file name`);
  if (p.data.type && !types.includes(p.data.type)) fault(p, `type ${p.data.type} is not in README.md (${types.join(', ')})`);
  if (p.data.updated && Number.isNaN(day(p.data.updated))) fault(p, 'updated is not YYYY-MM-DD');
  if (!summaryOf(p)) fault(p, 'no summary under the title');
  if (!inbound.get(p.slug).size) fault(p, 'orphan: no other page links to it');
  const n = words(p.body);
  if (n > maxWords) fault(p, `${n} words, over ${maxWords}: split it`);
  const known = items(p.body, 'What we know');
  if (known === null) fault(p, 'no "## What we know" section');
  else if (!known.length && p.data.type !== 'question') fault(p, '"What we know" is empty');
  for (const item of [...(known || []), ...(items(p.body, 'Disagrees') || [])]) {
    if (!links(item).some((l) => bySource.has(resolve(p.file, l.to)))) fault(p, `line with no source: "${item.slice(0, 70)}"`);
  }
  const cited = [...citedBy].filter(([, by]) => by.has(p.slug)).map(([s]) => s);
  const d = same(arr(p.data.sources), cited);
  if (d.missing.length) fault(p, `sources does not list ${d.missing.join(', ')}, which it cites`);
  if (d.extra.length) fault(p, `sources lists ${d.extra.join(', ')}, which no line cites`);
  const notesCited = cited.map((s) => sources.find((x) => x.slug === s));
  const newest = notesCited.map((s) => s.data.date).filter((x) => !Number.isNaN(day(x))).sort().pop();
  if (newest) {
    const age = Math.round((day(today) - day(newest)) / 864e5);
    if (age > maxAge) note(p, `newest source is ${age} days old (${newest}), over ${maxAge}`);
  }
  const late = notesCited.filter((s) => day(s.data.ingested) > day(p.data.updated));
  if (late.length) fault(p, `updated ${p.data.updated}, but it cites ${late.map((s) => s.slug).join(', ')}, read later`);
  if (p.data.type === 'question') {
    if (!['open', 'part', 'answered'].includes(p.data.state)) fault(p, 'a question needs state: open, part or answered');
    else if (p.data.state !== 'answered') note(p, `question is ${p.data.state}: see whether a newer source answers it`);
  }
}

const readOriginals = new Set();
for (const s of sources) {
  for (const k of ['id', 'type', 'title', 'date', 'made_by', 'original', 'ingested']) if (s.data[k] === undefined) fault(s, `frontmatter field ${k} missing`);
  if (s.data.id && s.data.id !== s.slug) fault(s, `id ${s.data.id} does not match the file name`);
  for (const k of ['date', 'ingested']) if (s.data[k] && Number.isNaN(day(s.data[k]))) fault(s, `${k} is not YYYY-MM-DD`);
  const o = String(s.data.original || '');
  if (o && !/^[a-z][a-z0-9+.-]*:/i.test(o)) {
    const f = path.resolve(root, o);
    readOriginals.add(f);
    if (!fs.existsSync(f)) fault(s, `original ${o} is not in the workspace`);
    else if (s.data.checksum && crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 12) !== s.data.checksum) note(s, 'the original has changed since it was read: read it again');
  }
  const by = [...citedBy.get(s.slug)];
  if (!by.length) fault(s, 'never woven in: no page cites it');
  // Safe repair three: the list of pages follows from the pages' own links, so nothing is decided by adding to it.
  const listed = links(s.body).map((l) => byPage.get(resolve(s.file, l.to))).filter(Boolean).map((p) => p.slug);
  const d = same(listed, by);
  const add = d.missing.map((slug) => `- [${pages.find((p) => p.slug === slug).data.title || slug}](../pages/${slug}.md)`);
  const spot = /^## Pages it touched[ \t]*$/m;
  if (add.length && fix && spot.test(s.text)) {
    const [head, tail] = s.text.split(/^(?=## Pages it touched[ \t]*$)/m);
    const next = tail.slice(2).search(/^## /m);
    const section = next < 0 ? tail : tail.slice(0, next + 2);
    const rest = next < 0 ? '' : `\n${tail.slice(next + 2)}`;
    const body = section.trimEnd();
    fs.writeFileSync(s.file, `${head}${body}${/\n- /.test(body) ? '\n' : '\n\n'}${add.join('\n')}\n${rest}`);
    fixed.push(`FIXED  ${show(s.file)}: now links to ${d.missing.join(', ')}`);
  } else if (add.length) fault(s, `does not link to ${d.missing.join(', ')}, which cite it${spot.test(s.text) ? '; safe repair: add the link' : ', and has no "## Pages it touched" section'}`);
  if (d.extra.length) fault(s, `links to ${d.extra.join(', ')}, which do not cite it`);
}

const walk = (dir) => (!fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true }).filter((e) => !e.name.startsWith('.') && e.name !== 'node_modules').flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])));
for (const folder of arr(readme.data.source_folders)) {
  const dir = path.resolve(root, folder);
  if (!fs.existsSync(dir)) { fault('README.md', `source folder ${folder} does not exist`); continue; }
  for (const f of walk(dir)) if (!readOriginals.has(f)) note(path.relative(root, f), 'waiting: not read into the brain yet');
}
// A claim label cites the original. The brain is a reading of it, so it cannot stand as evidence.
for (const f of walk(root).filter((f) => f.endsWith('.md') && !f.startsWith(brain + path.sep))) {
  noCode(read(f)).split('\n').forEach((l, i) => { if (/\[E:\s*(\.?\/)?brain\//.test(l)) fault(path.relative(root, f), `line ${i + 1} cites the brain as evidence: cite the original`); });
}

for (const l of [...fixed, ...faults, ...notes]) console.log(l);
console.log(`${pages.length} pages, ${sources.length} sources: ${fixed.length} fixed, ${faults.length} faults, ${notes.length} notes`);
process.exit(faults.length ? 1 : 0);
