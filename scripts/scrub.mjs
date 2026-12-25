#!/usr/bin/env node
// The scrub check. Fails on any term from _private/scrub-terms.txt (locally) or the
// SCRUB_TERMS environment variable (in CI, from the repository secret). Terms are never committed.
// Contributors have no list, so for them the scrub is skipped with a warning. Every push to this
// repo sets SCRUB_REQUIRED, and there a missing list is a failure.
// Matching is case-insensitive and at word boundaries. A term ending in a hyphen or underscore
// matches as a prefix, such as a ticket key.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, repoFiles, isText, rel, Report } from './lib/util.mjs';

export function loadTerms() {
  let raw = null;
  let from = null;
  const file = path.join(ROOT, '_private', 'scrub-terms.txt');
  if (process.env.SCRUB_TERMS && process.env.SCRUB_TERMS.trim()) { raw = process.env.SCRUB_TERMS; from = 'SCRUB_TERMS'; }
  else if (fs.existsSync(file)) { raw = fs.readFileSync(file, 'utf8'); from = '_private/scrub-terms.txt'; }
  if (raw === null) return { terms: null, from: null };
  const terms = raw.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  return { terms, from };
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function termPattern(term) {
  const t = term.toLowerCase();
  const lead = /^[a-z0-9]/.test(t) ? '(?<![a-z0-9])' : '';
  const trail = /[a-z0-9]$/.test(t) ? '(?![a-z0-9])' : '';
  return new RegExp(`${lead}${esc(t)}${trail}`, 'i');
}

export function scrub({ files = repoFiles(), terms } = {}) {
  const report = new Report('Scrub');
  let list = terms;
  if (!list) {
    const loaded = loadTerms();
    if (!loaded.terms) {
      if (process.env.SCRUB_REQUIRED === '1') report.error('no scrub terms: set the SCRUB_TERMS secret');
      else report.warn('skipped: the list of private terms is the maintainer\'s. CI runs it on every push to the repo');
      return report;
    }
    list = loaded.terms;
    report.note(`${list.length} terms from ${loaded.from}`);
  }
  const patterns = list.map((t) => ({ t, re: termPattern(t) }));
  let scanned = 0;
  for (const f of files) {
    if (!isText(f)) continue;
    scanned++;
    const lines = fs.readFileSync(f, 'utf8').split('\n');
    lines.forEach((line, i) => {
      for (const { re } of patterns) {
        if (re.test(line)) report.error(`${rel(f)}:${i + 1} holds a scrub term`);
      }
    });
    // The path itself must be clean too.
    for (const { re } of patterns) if (re.test(rel(f))) report.error(`${rel(f)}: the path holds a scrub term`);
  }
  report.note(`${scanned} text files scanned`);
  return report;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = scrub();
  for (const n of [...r.notes, ...r.warnings]) console.log(`  ${n}`);
  for (const e of r.errors) console.log(`  FAIL ${e}`);
  console.log(r.ok ? (r.warnings.length ? 'Scrub: not run' : 'Scrub: clean') : `Scrub: ${r.errors.length} hit(s)`);
  process.exit(r.ok ? 0 : 1);
}
