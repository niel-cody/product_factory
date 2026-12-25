// Reading a workspace: files, frontmatter, settings and the lights.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const SKIP = new Set(['.git', 'node_modules', '.DS_Store']);
const secret = (name) => /^\.env(\.|$)/.test(name);

// A workspace as a map of relative path to bytes. Links are never followed or copied, because
// a link in a copy still points at the real file. Secrets files are never copied.
export function readTree(root) {
  const files = new Map();
  const skipped = [];
  const visit = (dir, rel) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (SKIP.has(e.name)) continue;
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (secret(e.name) || (!e.isDirectory() && !e.isFile())) skipped.push(r);
      else if (e.isDirectory()) visit(path.join(dir, e.name), r);
      else files.set(r, fs.readFileSync(path.join(dir, e.name)));
    }
  };
  visit(root, '');
  return { files, skipped };
}

export function writeTree(root, files) {
  for (const [rel, bytes] of files) {
    const p = path.join(root, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, bytes);
  }
}

export const sha = (bytes) => (bytes == null ? null : crypto.createHash('sha256').update(bytes).digest('hex'));
export const same = (a, b) => (a == null || b == null ? a == b : Buffer.compare(Buffer.from(a), Buffer.from(b)) === 0);

export function parse(text) {
  text = String(text);
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: null, body: text };
  try {
    const data = YAML.parse(m[1]);
    return { data: data && typeof data === 'object' ? data : null, body: text.slice(m[0].length) };
  } catch {
    return { data: null, body: text.slice(m[0].length) };
  }
}

// Set simple fields in the frontmatter and leave every other byte alone.
export function setFields(text, fields) {
  text = String(text);
  const m = text.match(/^---\r?\n[\s\S]*?\r?\n(?=---)/);
  if (!m) return text;
  let head = m[0];
  for (const [k, v] of Object.entries(fields)) {
    const re = new RegExp(`^${k}:.*$`, 'm');
    head = re.test(head) ? head.replace(re, () => `${k}: ${v}`) : `${head}${k}: ${v}\n`;
  }
  return head + text.slice(m[0].length);
}

const DIRS = ['context', 'ideas', 'research', 'prds', 'models', 'designs', 'stories', 'tests', 'launch', 'decisions', 'record', 'factory/runs'];
export const inArtifactFolder = (rel) => DIRS.some((d) => rel.startsWith(`${d}/`));

export function artifacts(files) {
  const out = [];
  for (const [file, bytes] of files) {
    if (!file.endsWith('.md') || !inArtifactFolder(file)) continue;
    const { data, body } = parse(bytes);
    if (data?.id) out.push({ file, body, ...data, id: String(data.id), links: (data.links ?? []).map(String), sources: (data.sources ?? []).map(String) });
  }
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

const yaml = (files, rel) => (files.has(rel) ? YAML.parse(String(files.get(rel))) ?? {} : null);

export function loadWorkspace(root) {
  root = path.resolve(root);
  if (!fs.existsSync(path.join(root, '.factory', 'config.yaml'))) throw new Error(`${root} is not a workspace: it has no .factory/config.yaml. Run start-here first.`);
  const { files, skipped } = readTree(root);
  const config = yaml(files, '.factory/config.yaml');
  const line = yaml(files, 'factory/line.yaml');
  if (!line?.stations?.length) throw new Error(`${root} has no factory/line.yaml with stations in it.`);
  const gate = yaml(files, 'factory/reversibility.yaml') ?? {};
  // A missing or unknown level counts as 1, because the gate fails safe.
  const level = [1, 2, 3, 4].includes(config.autonomy_level) ? config.autonomy_level : 1;
  return { root, files, skipped, config, stations: line.stations, gate, level, arts: artifacts(files) };
}

const RANK = { green: 0, amber: 1, red: 2 };
export const stricter = (...lights) => lights.reduce((a, b) => ((RANK[b] ?? 2) > (RANK[a] ?? 2) ? b : a));

// The light of an action class, by the rules in run-the-line's run-record.md.
export function classLight(ws, cls) {
  const promoted = (ws.gate.promotions ?? []).some((p) => p?.class === cls && (p.light ?? 'green') === 'green');
  if (promoted && ws.level >= 3) return 'green';
  const light = ws.gate.classes?.[cls]?.light ?? ws.gate.default ?? 'amber';
  return light in RANK ? light : 'red';
}

export const stopFile = (root) => path.join(root, 'factory', 'STOP');
// lstat, so a STOP that is a broken link still stops.
export const isStopped = (root) => { try { fs.lstatSync(stopFile(root)); return true; } catch { return false; } };

export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function addDays(date, n) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
