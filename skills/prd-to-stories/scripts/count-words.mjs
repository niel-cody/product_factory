#!/usr/bin/env node
// Checks each story's length, number of criteria and size, by references/story-contract.md.
// Plain Node, no dependencies.
// Usage: node count-words.mjs <story file or folder> ... [--release n]
// Skips a story that is superseded or, with --release n, held for a later release.
// Prints one line per story and exits 1 if any is over, 2 if there is no live story to read.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const WORDS_MAX = 700;
const AC_MIN = 3;
const AC_MAX = 8;
const SIZE_DAYS = { S: [0, 2], M: [3, 5] };
const NUM = { half: 0.5, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };

export function field(src, name) {
  const fm = (src.match(/^---\n([\s\S]*?)\n---/) || [])[1] || '';
  return ((fm.match(new RegExp(`^${name}:\\s*(.*?)\\s*(?:#.*)?$`, 'm')) || [])[1] || '').replace(/^["']|["']$/g, '');
}

export function bodyOf(src) {
  return src.replace(/^---\n[\s\S]*?\n---\n/, '');
}

// The criteria: tagged lines under Acceptance criteria.
export function criteria(src) {
  const m = bodyOf(src).match(/^## Acceptance criteria\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  return (m ? m[1].split('\n') : []).filter((l) => /@AC\d+/.test(l));
}

// Everything under the frontmatter counts: tables, tags, citations and the build brief.
export function countStory(src) {
  // The Build lines arrive after the story is approved, and its boxes are ticked, so neither counts towards its limit.
  return bodyOf(src).replace(/^## Build\s*\n[\s\S]*?(?=^## |(?![\s\S]))/m, '').replace(/^- \[x\]/gim, '-').split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

// "Size: M, about four days." Returns a problem, or '' when the size fits the days.
export function sizeProblem(src) {
  const line = (bodyOf(src).match(/^Size:\s*(.*)$/m) || [])[1];
  if (!line) return 'no Size line';
  const size = (line.match(/^(S|M)\b/) || [])[1];
  if (!size) return 'size is not S or M';
  const m = line.match(/about\s+(\w+)(?:\s+(?:to|or)\s+(\w+))?/i);
  const nums = [m?.[1], m?.[2]].filter(Boolean).map((w) => (/^\d+$/.test(w) ? Number(w) : NUM[w.toLowerCase()])).filter((x) => x !== undefined);
  if (!nums.length) return 'Size line gives no days: write "about two days"';
  const top = Math.max(...nums);
  const [lo, hi] = SIZE_DAYS[size];
  if (top > 5) return `about ${top} days is above M: slice it`;
  return top < lo || top > hi ? `size ${size} but about ${top} days` : '';
}

// Reads the arguments both story scripts take, and sorts live stories from skipped ones.
export function readArgs(argv) {
  const opts = { release: null, prd: null };
  const paths = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--release' || argv[i] === '--prd') { opts[argv[i].slice(2)] = argv[i + 1]; i += 1; } else paths.push(argv[i]);
  }
  if (opts.release !== null && !/^\d+$/.test(opts.release ?? '')) throw new Error('--release takes a whole number');
  if (opts.prd !== null && !fs.existsSync(opts.prd ?? '')) throw new Error('--prd takes a PRD file');
  const files = paths.flatMap((p) => {
    if (!fs.existsSync(p)) throw new Error(`${p} does not exist`);
    return fs.statSync(p).isDirectory()
      ? fs.readdirSync(p).filter((f) => /^STORY-\d+.*\.md$/.test(f)).sort().map((f) => path.join(p, f))
      : [p];
  });
  const live = [];
  const skipped = [];
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8').replace(/\r/g, '');
    const rel = Number(field(src, 'release'));
    let why = '';
    if (field(src, 'status') === 'superseded') why = 'superseded';
    else if (opts.release !== null && rel > Number(opts.release)) why = `held for release ${rel}`;
    if (why) skipped.push({ file, why }); else live.push({ file, src });
  }
  return { ...opts, live, skipped, whole: paths.some((p) => fs.statSync(p).isDirectory()) };
}

export function isMain(url) {
  return Boolean(process.argv[1]) && url === pathToFileURL(fs.realpathSync(process.argv[1])).href;
}

export function start(name) {
  try {
    const args = readArgs(process.argv.slice(2));
    for (const s of args.skipped) console.log(`${path.basename(s.file)}\tskipped: ${s.why}`);
    if (!args.live.length) throw new Error('no live story to read');
    return args;
  } catch (e) {
    console.error(`${e.message}\nUsage: node ${name} <story file or folder> ... [--release n]`);
    return process.exit(2);
  }
}

if (isMain(import.meta.url)) {
  let bad = 0;
  for (const { file, src } of start('count-words.mjs').live) {
    const n = countStory(src);
    const acs = criteria(src).length;
    const problems = [];
    if (n > WORDS_MAX) problems.push(`over ${WORDS_MAX} words: split it or cut what repeats the PRD`);
    if (acs < AC_MIN || acs > AC_MAX) problems.push(`${acs} criteria, not ${AC_MIN} to ${AC_MAX}`);
    const sp = sizeProblem(src);
    if (sp) problems.push(sp);
    if (problems.length) bad += 1;
    console.log(`${path.basename(file)}\t${n} words\t${acs} AC\t${problems.length ? problems.join('; ') : 'ok'}`);
  }
  process.exit(bad ? 1 : 0);
}
