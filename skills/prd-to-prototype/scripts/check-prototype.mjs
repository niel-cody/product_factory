#!/usr/bin/env node
// Checks a prototype folder against the verify checklist in references/screen-rules.md.
// Plain Node, no dependencies. Usage: node check-prototype.mjs <designs/PRD-n folder>
// Prints one line per problem. Exits 1 if there is any, 2 when it cannot read the folder.
// It cannot judge contrast, tab order or whether the words are right: a person or a browser does.
import fs from 'node:fs';
import path from 'node:path';

const MAX_SCREENS = 24;
const dir = process.argv[2];
if (!dir || !fs.existsSync(path.join(dir, 'index.html'))) {
  console.error('Usage: node check-prototype.mjs <prototype folder holding index.html>');
  process.exit(2);
}
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const files = fs.readdirSync(dir);
const pages = files.filter((f) => f.endsWith('.html'));
const screens = pages.filter((f) => f !== 'index.html');
const front = files.find((f) => /^DES-\d+-.*\.md$/.test(f));
const problems = [];
const bad = (f, why) => problems.push(`${f}: ${why}`);

const attrs = (html) => [...html.matchAll(/\b(?:href|src|action)\s*=\s*["']([^"']*)["']/gi)].map((m) => m[1]);
const noTags = (html) => html
  .replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(style|script)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ');
const PLACEHOLDER = /\b(lorem|ipsum|todo|tbc|tbd|xxx+|text here|name here|click here)\b/i;

const frontText = front ? read(front) : '';
if (!front) bad(dir, 'no front file named DES-<n>-<slug>.md');
const onMap = new Set(attrs(read('index.html')).map((h) => h.split('#')[0]));

for (const s of screens) {
  if (!onMap.has(s)) bad(s, 'not linked from index.html');
  if (front && !frontText.includes(s)) bad(s, 'not named in the front file');
}
for (const f of pages) {
  const html = read(f);
  if (!/<html[^>]*\blang=["'][a-z]/i.test(html)) bad(f, 'no lang on <html>');
  if (!/<title>[^<]+<\/title>/i.test(html)) bad(f, 'no title');
  const h1 = (html.match(/<h1\b/gi) || []).length;
  if (h1 !== 1) bad(f, `${h1} h1 headings; it needs one`);
  const text = noTags(html);
  const hit = text.match(PLACEHOLDER);
  if (hit) bad(f, `placeholder text "${hit[0]}"`);
  for (const h of attrs(html)) {
    if (/^(https?:|\/\/|\/|file:|data:text)/i.test(h)) bad(f, `reaches outside the folder: ${h}`);
    else if (h && !/^(#|mailto:|tel:|data:)/i.test(h) && !fs.existsSync(path.join(dir, decodeURI(h.split(/[#?]/)[0])))) bad(f, `link to a file that is not there: ${h}`);
    else if (h.startsWith('#') && h.length > 1 && !new RegExp(`\\bid=["']${h.slice(1).replace(/[^\w-]/g, '')}["']`).test(html)) bad(f, `link to an id that is not there: ${h}`);
  }
  // Every form control has a label: one that points at it, one around it, or an aria name.
  const wrapped = [...html.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/gi)].map((m) => m[1]).join('\n');
  for (const m of html.matchAll(/<(input|select|textarea)\b[^>]*>/gi)) {
    if (/type=["'](hidden|submit|button)["']/i.test(m[0]) || /aria-label(ledby)?=/i.test(m[0]) || wrapped.includes(m[0])) continue;
    const id = (m[0].match(/\bid=["']([^"']+)["']/i) || [])[1];
    if (!id || !html.includes(`for="${id}"`)) bad(f, `a ${m[1]} with no label`);
  }
  for (const m of html.matchAll(/<(button|a)\b([^>]*)>([\s\S]*?)<\/\1>/gi))
    if (!noTags(m[3]).trim() && !/aria-label=/i.test(m[2])) bad(f, `a ${m[1]} with no words`);
  if (f === 'index.html') continue;
  if (!/<meta name=["']design["'] content=["']DES-\d+["']/i.test(html)) bad(f, 'no design meta tag');
  if (!/<meta name=["']state["'] content=["'][^"']+["']/i.test(html)) bad(f, 'no state meta tag');
  if (!/<main\b/i.test(html)) bad(f, 'no <main>');
  if (!/class=["'][^"']*\bnote\b/.test(html)) bad(f, 'no note saying what the screen shows');
  if (!attrs(html).some((h) => h.split('#')[0] === 'index.html')) bad(f, 'no link back to index.html');
}
for (const f of files.filter((n) => n.endsWith('.css'))) {
  const css = read(f);
  if (/@import|url\(\s*["']?(https?:|\/\/|\/)/i.test(css)) bad(f, 'reaches outside the folder');
  if (!/:focus/.test(css)) bad(f, 'no focus style');
}
if (!screens.length) bad(dir, 'no screens');
if (screens.length > MAX_SCREENS) bad(dir, `${screens.length} screens; past ${MAX_SCREENS}, build in parts by actor, each complete`);

console.log(`screens: ${screens.length} of ${MAX_SCREENS}`);
for (const p of problems) console.log(`FAIL ${p}`);
if (!problems.length) console.log('ok');
process.exit(problems.length ? 1 : 0);
