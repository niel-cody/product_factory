// The gate on what a session changed: which files may be copied back, and which wait for the person.
import { artifacts, classLight, inArtifactFolder, parse, same, setFields } from './files.mjs';
import { onlyAdds } from './record.mjs';

const OPEN = new Set(['draft', 'in-review']);
const RECORD = 'record/track-record.md';

// Compare the files before and after a session.
export function changesBetween(before, after) {
  const out = [];
  for (const [path, bytes] of after) if (!before.has(path)) out.push({ path, before: null, after: bytes }); else if (!same(before.get(path), bytes)) out.push({ path, before: before.get(path), after: bytes });
  for (const [path, bytes] of before) if (!after.has(path)) out.push({ path, before: bytes, after: null });
  return out.sort((a, b) => a.path.localeCompare(b.path));
}

// A file with no frontmatter (a prototype page, a style sheet) takes the status of the artifacts beside it.
function folderStatus(path, arts) {
  for (let dir = path.split('/').slice(0, -1); dir.length > 1; dir = dir.slice(0, -1)) {
    const here = arts.filter((a) => a.file.split('/').slice(0, -1).join('/') === dir.join('/'));
    if (here.length) return here.every((a) => a.status === 'draft') ? 'draft' : 'approved';
  }
  return null;
}

// kind: apply (copy back), queue (wait for the person) or drop (the runner's own files).
export function judge(ws, change, runDir) {
  const { path, before, after } = change;
  const cls = (name, kind, why) => {
    const light = classLight(ws, name);
    // The runner never applies these two classes, even when promoted: only drafts come back.
    return { ...change, kind, cls: name, light: light === 'green' && name !== 'write-workspace-draft' ? 'amber' : light, why };
  };
  if (path.startsWith(`${runDir}/`) && /^(input|outputs|grader|queue|questions)\.md$|^(proposed|drafts)\//.test(path.slice(runDir.length + 1))) return { ...change, kind: 'drop', why: 'the runner writes this file itself' };
  if (after === null) return cls('delete', 'queue', 'the session deleted it');
  if (path.split('/').some((p) => p.startsWith('.'))) return cls('amend-approved-artifact', 'queue', 'it is a hidden or settings file');
  if (path.startsWith('factory/') && !path.startsWith(`${runDir}/`)) return cls('amend-approved-artifact', 'queue', 'it is one of the line\'s own controls or an earlier run\'s record');
  if (path.startsWith('signals/')) return cls('amend-approved-artifact', 'queue', 'signals are evidence, and a session may not write its own');
  if (!inArtifactFolder(path)) return cls('amend-approved-artifact', 'queue', 'it is outside the workspace\'s artifact folders');
  const draft = () => (classLight(ws, 'write-workspace-draft') === 'green'
    ? cls('write-workspace-draft', 'apply', '')
    : cls('write-workspace-draft', 'queue', 'factory/reversibility.yaml holds draft writes for you'));
  if (before === null) return draft();
  if (path === RECORD) return onlyAdds(before, after) ? draft() : cls('amend-approved-artifact', 'queue', 'it changes rows already in the track record');
  const data = parse(before).data;
  const status = data?.id ? data.status : folderStatus(path, ws.arts);
  if (status === 'draft') return draft();
  return cls('amend-approved-artifact', 'queue', data?.id ? `${data.id} is ${status ?? 'without a status'}, not a draft` : 'nothing beside it says it is a draft');
}

// Did only the links change? Then the artifact keeps the grade it had.
export function linksOnly(before, after) {
  if (before == null || after == null) return false;
  const a = parse(before);
  const b = parse(after);
  if (!a.data?.id || !b.data || a.body !== b.body) return false;
  const rest = (d) => { const { links, updated, graded, light, ...r } = d; return JSON.stringify(r, Object.keys(r).sort()) + JSON.stringify(r.sources ?? []); };
  return rest(a.data) === rest(b.data);
}

// A session may not grade or approve anything. Put those fields back before the grader looks.
export function neutralise(files, before, runDir) {
  const notes = [];
  for (const a of artifacts(files)) {
    if (a.type === 'run' || a.file.startsWith(`${runDir}/`)) continue;
    const old = before.get(a.file);
    const now = files.get(a.file);
    if (same(old, now)) continue;
    const was = old ? parse(old).data : null;
    if (linksOnly(old, now)) { files.set(a.file, Buffer.from(setFields(now, { graded: was.graded, light: was.light }))); continue; }
    const fields = { graded: 'none', light: 'green' };
    const newStatus = !OPEN.has(a.status) && a.status !== was?.status;
    if (newStatus && (a.status === 'approved' || !was)) {
      fields.status = OPEN.has(was?.status) ? was.status : 'draft';
      notes.push(`${a.id} came back marked ${a.status}; only a person approves, so the runner set it to ${fields.status}.`);
    }
    files.set(a.file, Buffer.from(setFields(now, fields)));
  }
  return notes;
}
