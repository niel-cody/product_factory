// Shared helpers for the repo scripts. Standard library plus the yaml parser only.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

// A path inside the repo reads from the repo root; one outside it (a person's own
// workspace) reads from where the command ran, so it never shows as ../../..
export function rel(p) {
  const r = path.relative(ROOT, p);
  if (r && (r.startsWith('..') || path.isAbsolute(r))) return path.relative(process.cwd(), p) || '.';
  return r || '.';
}

// Split a markdown file into frontmatter (parsed) and body.
export function readFrontmatter(file) {
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: null, body: text, text, error: 'no frontmatter block' };
  try {
    const data = YAML.parse(m[1]) ?? {};
    return { data, body: text.slice(m[0].length), text, fmLines: m[0].split('\n').length - 1 };
  } catch (e) {
    return { data: null, body: text.slice(m[0].length), text, error: `frontmatter does not parse: ${e.message.split('\n')[0]}` };
  }
}

export function readYaml(file) {
  return YAML.parse(fs.readFileSync(file, 'utf8'));
}

export function listDirs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !d.name.startsWith('_'))
    .map((d) => path.join(dir, d.name))
    .sort();
}

export function walk(dir, filter = () => true, skip = new Set(['.git', 'node_modules', '_private', '.next', 'out'])) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p, filter, skip));
    else if (filter(p)) out.push(p);
  }
  return out.sort();
}

// Files the repo holds: tracked plus untracked-but-not-ignored. Falls back to a walk outside git.
export function repoFiles() {
  try {
    const list = execSync('git ls-files -co --exclude-standard -z', { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    return list.split('\0').filter(Boolean)
      .filter((f) => !f.startsWith('_private/') && !f.includes('node_modules/'))
      .map((f) => path.join(ROOT, f))
      .filter((f) => fs.existsSync(f) && fs.statSync(f).isFile());
  } catch {
    return walk(ROOT);
  }
}

export function isText(file) {
  const buf = fs.readFileSync(file);
  const n = Math.min(buf.length, 8000);
  for (let i = 0; i < n; i++) if (buf[i] === 0) return false;
  return true;
}

// Relative markdown links in a text: [label](target). Ignores URLs, anchors and mail.
export function relativeLinks(text) {
  const links = [];
  // Links inside fenced or inline code are examples, not links.
  text = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  const re = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = re.exec(text))) {
    const t = m[1];
    if (/^[a-z][a-z0-9+.-]*:/i.test(t) || t.startsWith('#') || t.startsWith('/')) continue;
    links.push(t.split('#')[0]);
  }
  return links.filter(Boolean);
}

export function lineCount(text) {
  return text.replace(/\n$/, '').split('\n').length;
}

export class Report {
  constructor(name) { this.name = name; this.errors = []; this.warnings = []; this.notes = []; }
  error(msg) { this.errors.push(msg); }
  warn(msg) { this.warnings.push(msg); }
  note(msg) { this.notes.push(msg); }
  get ok() { return this.errors.length === 0; }
}
