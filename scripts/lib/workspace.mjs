// The workspace check: frontmatter valid, links resolve, done stations graded pass.
// Applies to every folder under examples/ that holds .factory/config.yaml.
import fs from 'node:fs';
import path from 'node:path';
import { readFrontmatter, readYaml, walk, relativeLinks, rel, ROOT } from './util.mjs';

// A cited path resolves in the workspace first. A path under councils/ or verticals/ that the workspace
// does not hold resolves to the factory's own folder, because a workspace file of the same
// name overrides the factory's and the factory's is what the skills read otherwise.
export function resolveCited(ws, p) {
  const own = path.join(ws, p);
  if (fs.existsSync(own) || !/^(councils|verticals)\//.test(p)) return own;
  return path.join(ROOT, p);
}

export const TYPES = {
  idea: 'IDEA', research: 'RES', verdict: 'DEC', prd: 'PRD', grill: 'PRD', model: 'MOD', design: 'DES',
  review: 'REV', story: 'STORY', test: 'STORY', bug: 'BUG', release: 'REL', decision: 'DEC', metric: 'MET',
  persona: 'PER', context: 'CTX', risk: 'RISK', run: 'RUN',
};
const PERSONA_SECTIONS = ['Snapshot and grid position', 'Why we do not build for them', 'Jobs to be done', 'A day in the life under pressure', 'Goals', 'Frustrations', 'The measures they are judged on', 'What makes them switch or quit', 'How they talk', 'Power over the decision', 'Evidence and gaps', 'Validation plan', 'Change log'];
const CLAIM_TYPES = new Set(['idea', 'research', 'verdict', 'prd', 'model', 'review', 'decision', 'metric', 'persona', 'context', 'risk']);
const STATUS = ['draft', 'in-review', 'approved', 'superseded', 'retired'];
const REQUIRED = ['id', 'type', 'title', 'status', 'station', 'owner', 'links', 'sources', 'updated', 'graded', 'light'];
const ARTIFACT_DIRS = ['context', 'ideas', 'research', 'prds', 'models', 'designs', 'stories', 'tests', 'launch', 'decisions', 'record', 'factory/runs'];

export function isWorkspace(dir) {
  return fs.existsSync(path.join(dir, '.factory', 'config.yaml'));
}

export function loadArtifacts(ws) {
  const files = ARTIFACT_DIRS.flatMap((d) => walk(path.join(ws, d), (f) => f.endsWith('.md')));
  return files.map((file) => ({ file, ...readFrontmatter(file) })).filter((a) => a.data && a.data.id);
}

// A label inside backticks is a mention, not a claim, so it is not counted.
export function countClaims(text) {
  const body = text.replace(/`[^`\n]*`/g, '');
  const e = (body.match(/\[E:[^\]]+\]/g) || []).length;
  const i = (body.match(/\[I\]/g) || []).length;
  const a = (body.match(/\[A\]/g) || []).length;
  return { e, i, a, total: e + i + a };
}

// Lines that may be claims but carry no label, for the doer's self-audit to read one by one.
// Not a gate: a lead-in or a plan can be rightly unlabelled. Skips what the frontmatter
// standard says is not a claim: headings, change log and validation plan sections, questions.
// It also lists a sentence left with no label after a line's last label.
export function unlabelledLines(body) {
  const out = [];
  let fence = false;
  let exempt = false;
  const lines = body.split('\n');
  const sep = (s) => /^\|[-| :]+\|$/.test((s ?? '').trim());
  lines.forEach((line, i) => {
    const t = line.trim();
    if (t.startsWith('|') && sep(lines[i + 1])) return; // a table's header row
    if (t.startsWith('```')) { fence = !fence; return; }
    if (fence || !t) return;
    if (t.startsWith('#')) { exempt = /change log|validation plan|open question/i.test(t); return; }
    if (exempt || t.endsWith('?') || t.endsWith(':') || sep(t)) return;
    const plain = t.replace(/`[^`\n]*`/g, '');
    if (/\[(E:[^\]]+|I|A)\]/.test(plain)) {
      // Words left after a cell's or a line's last label: reasoning there is hidden from the count.
      const cells = t.startsWith('|') ? plain.split('|') : [plain];
      const tail = cells.map((c) => c.split(/\[(?:E:[^\]]+|I|A)\]/)).filter((c) => c.length > 1).map((c) => c.at(-1).trim())
        .find((c) => /^[A-Z"\u201c]/.test(c) && !c.endsWith('?') && c.split(/\s+/).length >= 4);
      if (tail) out.push({ line: i + 1, text: `after the last label: ${tail}` });
      return;
    }
    if (/\((council|review) transcript\)/i.test(plain)) return; // a member's words, unlabelled by rule
    if (t.startsWith('|') && /[\w-]+\/[\w./-]+\.(md|csv|ya?ml|json|txt)\b/.test(t)) return; // a row with its source cell
    if (plain.split(/\s+/).length < 6) return;
    out.push({ line: i + 1, text: t });
  });
  return out;
}

// Lines that size or count something with a hedge word ("usually", "often", "a little")
// but carry no evidence label and no figure: the word needs a source, or it goes.
// Quoted words and change log sections are skipped.
const HEDGES = /\b(usually|often|a little|mostly|rarely|seldom|generally|typically|frequently|normally|most of the time|a lot)\b/i;
export function hedgeLines(body) {
  const out = [];
  let fence = false;
  let exempt = false;
  body.split('\n').forEach((line, i) => {
    const t = line.trim();
    if (t.startsWith('```')) { fence = !fence; return; }
    if (fence || !t) return;
    if (t.startsWith('#')) { exempt = /change log/i.test(t); return; }
    if (exempt) return;
    const plain = t.replace(/`[^`\n]*`/g, '').replace(/"[^"\n]*"/g, '').replace(/\u201c[^\u201d\n]*\u201d/g, '');
    if (!HEDGES.test(plain.replace(/\bhow often\b/gi, '')) || /\[E:[^\]]+\]/.test(plain) || /\d/.test(plain.replace(/\b[A-Z]+-?\d+\b/g, ''))) return;
    out.push({ line: i + 1, text: t, word: plain.match(HEDGES)[0] });
  });
  return out;
}

// A decision's Confidence cell names what would move it: "would raise or lower it",
// "rises if", "settles it". Lists each cell that names nothing, for the writer to read.
const MOVER = /\bwould\b[^|.]*\b(raise|lower|move|rise|fall|drop|lift|change|settle|make it)|\b(rises|falls) if\b|\bsettles it\b/i;
// With the workspace given, it also lists a cell whose mover says "would raise" (with no
// "no higher than ... allows") while the decision cites another decision whose confidence is
// no higher than its own: that decision may cap it, so the writer reads which one does.
// The decision's own figure comes first, after its word ("Medium, 0.55" or "Low (0.4)"), not a bar named later.
const figure = (cell) => { const m = cell.match(/^\s*(?:low|medium|high)?[\s,(]*(0\.\d+|1(?:\.0)?)\b/i) || cell.match(/\((0\.\d+|1(?:\.0)?)\)/); return m ? Number(m[1]) : null; };
export function moverless(body, ws, self) {
  const out = [];
  const conf = new Map();
  if (ws) {
    for (const a of loadArtifacts(ws)) {
      const cell = fs.readFileSync(a.file, 'utf8').match(/^\|\s*Confidence\s*\|(.*)\|\s*$/im);
      const f = cell && figure(cell[1]);
      if (f !== null && f !== undefined) conf.set(String(a.data.id), f);
    }
  }
  const cited = new Set();
  let log = false;
  for (const line of body.split('\n')) {
    const t = line.trim();
    if (t.startsWith('#')) { log = /change log/i.test(t); continue; }
    if (!log) for (const m of t.matchAll(/\bDEC-\d+\b/g)) if (m[0] !== self) cited.add(m[0]);
  }
  body.split('\n').forEach((line, i) => {
    const m = line.match(/^\|\s*Confidence\s*\|(.*)\|\s*$/i);
    if (!m) return;
    if (!MOVER.test(m[1])) { out.push({ line: i + 1, text: line.trim() }); return; }
    const own = figure(m[1]);
    if (own === null || !/\braise\b/i.test(m[1]) || /no higher than [^|.]*\ballows?\b/i.test(m[1])) return;
    const caps = [...cited].filter((id) => conf.has(id) && conf.get(id) <= own);
    if (caps.length) out.push({ line: i + 1, text: `may raise past ${caps.map((id) => `${id} (${conf.get(id)})`).join(', ')}: ${line.trim()}` });
  });
  return out;
}

// A line that names another artifact as "updated <date>" goes stale when that artifact
// changes. Lists each sentence whose date is not the artifact's own `updated` now, unless
// the sentence says it is an earlier version, and each change log line still waiting on
// a yes ("for Sam Rivera's yes"), for the writer to bring up to date once it is applied.
export function staleLines(body, ws) {
  const arts = loadArtifacts(ws);
  const updated = new Map(arts.map((a) => [String(a.data.id), String(a.data.updated ?? '')]));
  // A PRD's last decision is its highest "**PRD-001 D56 ·" heading; a line naming "D18 to D53"
  // of it is stale once a later decision is added.
  const lastD = new Map(arts.map((a) => {
    const ds = [...fs.readFileSync(a.file, 'utf8').matchAll(new RegExp(`\\*\\*${a.data.id} D(\\d+) `, 'g'))].map((m) => Number(m[1]));
    return [String(a.data.id), ds.length ? Math.max(...ds) : null];
  }));
  const out = [];
  let log = false;
  let lastLog = null;
  // The last line of a change log that still says a change "becomes" so "once applied" waits on an apply.
  const pending = () => { if (lastLog && /\bonce (?:it is|they are|this is) applied\b|\bbecomes\b[^.]*\bonce\b/i.test(lastLog.text)) out.push({ ...lastLog, why: 'last change log line waits on an apply' }); lastLog = null; };
  body.split('\n').forEach((line, i) => {
    const t = line.trim();
    if (t.startsWith('#')) { if (log) pending(); log = /change log/i.test(t); return; }
    if (log) {
      if (t.startsWith('- ')) lastLog = { line: i + 1, text: t };
      if (/\bfor [A-Z][\w-]*(?: [A-Z][\w-]*)*'s (?:yes|answer)\b/.test(t)) out.push({ line: i + 1, why: 'waits on a yes', text: t });
      return;
    }
    // A grill session's header ("Mode: ... Subject: X at ..., updated <date>") records what the
    // session started from, so it never goes stale.
    if (t.startsWith('Mode:')) return;
    for (const s of t.split(/(?<=\.)\s+/)) {
      if (/\b(first draft|was|were|earlier|before)\b/i.test(s)) continue;
      for (const m of s.matchAll(/\b([A-Z]+-\d+)\b[^.|]{0,160}?\bupdated (\d{4}-\d{2}-\d{2})/g)) {
        const now = updated.get(m[1]);
        if (now && now !== m[2]) out.push({ line: i + 1, why: `${m[1]} is updated ${now}, not ${m[2]}`, text: s });
      }
      for (const m of s.matchAll(/\b([A-Z]+-\d+)\b[^.|]{0,120}?\bD\d+ to D(\d+)\b/g)) {
        const last = lastD.get(m[1]);
        if (last && last > Number(m[2])) out.push({ line: i + 1, why: `${m[1]} now runs to D${last}, not D${m[2]}`, text: s });
      }
    }
  });
  if (log) pending();
  return out;
}

export function checkWorkspace(ws, report) {
  const where = (f) => rel(f);
  const lineFile = path.join(ws, 'factory', 'line.yaml');
  let stations = new Set(['context']);
  if (fs.existsSync(lineFile)) {
    const line = readYaml(lineFile);
    for (const s of line.stations ?? []) stations.add(s.id);
  } else report.error(`${rel(ws)}: factory/line.yaml missing`);

  // A frontmatter block that does not parse would drop the file from every other check,
  // and the site build fails on it, so it fails here first.
  for (const file of ARTIFACT_DIRS.flatMap((d) => walk(path.join(ws, d), (f) => f.endsWith('.md')))) {
    const r = readFrontmatter(file);
    if (r.error && r.error !== 'no frontmatter block') report.error(`${where(file)}: ${r.error}`);
  }
  const arts = loadArtifacts(ws);
  const ids = new Map();
  for (const a of arts) {
    if (ids.has(a.data.id)) report.error(`${where(a.file)}: id ${a.data.id} also used by ${where(ids.get(a.data.id).file)}`);
    ids.set(a.data.id, a);
  }
  const linkedFrom = new Map();
  for (const a of arts) for (const l of a.data.links ?? []) {
    if (!linkedFrom.has(l)) linkedFrom.set(l, []);
    linkedFrom.get(l).push(a);
  }

  for (const a of arts) {
    const d = a.data;
    const f = where(a.file);
    for (const k of REQUIRED) if (d[k] === undefined || d[k] === null) report.error(`${f}: frontmatter field ${k} missing`);
    if (d.type && !TYPES[d.type]) report.error(`${f}: unknown type ${d.type}`);
    else if (d.type && !String(d.id).startsWith(TYPES[d.type] + '-')) report.error(`${f}: id ${d.id} should start ${TYPES[d.type]}-`);
    if (!/^[A-Z]+-\d{3,}(-[a-z0-9-]+)?$/.test(String(d.id))) report.error(`${f}: id ${d.id} is not PREFIX-000 form`);
    if (d.status && !STATUS.includes(d.status)) report.error(`${f}: status ${d.status} not allowed`);
    if (d.station && !stations.has(d.station) && !(d.type === 'run' && d.station === 'none')) report.error(`${f}: station ${d.station} is not in line.yaml`);
    if (d.graded && !['pass', 'fail', 'none'].includes(d.graded)) report.error(`${f}: graded must be pass, fail or none`);
    if (d.light && !['green', 'amber', 'red'].includes(d.light)) report.error(`${f}: light must be green, amber or red`);
    if (typeof d.title === 'string' && d.title.length > 65) report.error(`${f}: title over 65 characters`);
    if (d.owner && /agent|claude|gpt|gemini|bot/i.test(String(d.owner))) report.error(`${f}: owner must be a person`);
    if (d.updated && !/^\d{4}-\d{2}-\d{2}$/.test(String(d.updated))) report.error(`${f}: updated must be YYYY-MM-DD`);
    for (const l of d.links ?? []) if (!ids.has(l)) report.error(`${f}: links to ${l}, which is not in the workspace`);
    for (const s of d.sources ?? []) {
      if (/^https?:\/\//.test(s)) continue;
      if (!fs.existsSync(resolveCited(ws, s))) report.error(`${f}: source ${s} does not exist`);
    }
    if (d.status === 'approved' && d.graded !== 'pass') report.error(`${f}: approved but not graded pass`);
    // An approved artifact rests on every decision it cites, by link or in its text, so each
    // must be graded pass; a decision cited only in the text is no exception.
    if (d.status === 'approved') {
      const cited = new Set(fs.readFileSync(a.file, 'utf8').match(/\b[A-Z]+-\d{3}\b/g) ?? []);
      for (const id of cited) {
        const t = ids.get(id);
        if (t && t !== a && t.data.type === 'decision' && t.data.graded !== 'pass' && t.data.status !== 'superseded')
          report.error(`${f}: approved, and cites ${id}, which is not graded pass`);
      }
    }
    // A grill record's question rows: the outcome is one of the record's set, and the Decision cell
    // names where the answer landed, "PRD-001 D57" or a DEC file, or for a deferred row its open question.
    // An answer taken with no decision number is not in the PRD's Decisions section.
    if (d.type === 'grill') {
      for (const m of a.body.matchAll(/^\|\s*(G\d+)\s*\|(.*)\|\s*$/gm)) {
        const cells = m[2].split('|').map((c) => c.trim());
        if (cells.length < 6) continue;
        const outcome = cells[4], decision = cells[5];
        if (!['taken', 'adapted', 'overruled', 'deferred', 'owner call'].includes(outcome))
          report.error(`${f}: ${m[1]}'s outcome "${outcome}" is not taken, adapted, overruled, deferred or owner call`);
        else if (outcome === 'deferred' ? !/\bQ\d+\b/.test(decision) : !/\b[A-Z]+-\d{3} D\d+\b|\bDEC-\d{3}\b/.test(decision))
          report.error(`${f}: ${m[1]} is ${outcome} but its Decision cell names no ${outcome === 'deferred' ? 'open question' : 'decision number'}`);
      }
      // A session changed after its last confirmation needs a fresh one: the newest confirmation (the
      // person's quoted words, labelled with their name and date; a note between does not count) names
      // the latest change, by item ("after S10-23") or by round ("after round 4"), or it predates it.
      for (const block of a.body.split(/^## Session /m).slice(1)) {
        const id = (block.match(/^(\d+)/) || [])[1];
        const conf = block.split(/^### Confirmation\s*$/m)[1];
        if (!id || !conf) continue;
        const before = block.split(/^### Confirmation\s*$/m)[0];
        const items = [...before.matchAll(new RegExp(`\\bS${id}-(\\d+)\\b`, 'g'))].map((x) => Number(x[1]));
        const rounds = [...before.matchAll(/\bdrafts-(\d+)\.md\b/g)].map((x) => Number(x[1]));
        if (!items.length) continue;
        const lines = conf.split(/^## /m)[0].split('\n').filter((l) => /"[^"]{20,}"/.test(l) && /\[E: [A-Z][\w'-]*(?: [A-Z][\w'-]*)+, \d{4}-\d{2}-\d{2}\]\s*$/.test(l));
        const last = lines[lines.length - 1] || '';
        const namedItems = [...last.matchAll(new RegExp(`\\bS${id}-(\\d+)\\b`, 'g'))].map((x) => Number(x[1]));
        const namedRound = Math.max(0, ...[...last.matchAll(/\brounds? ((?:\d+(?:, | and | to )?)+)/g)].flatMap((x) => x[1].match(/\d+/g).map(Number)));
        const maxItem = Math.max(...items), maxRound = Math.max(1, ...rounds);
        if (!(namedItems.some((n) => n >= maxItem) || namedRound >= maxRound))
          report.error(`${f}: session ${id} changed after its last confirmation (S${id}-${maxItem}, round ${maxRound}), and no later confirmation names it`);
      }
    }
    // A decision amended by a later question ("Widened by ..., G71") holds that question's options
    // as their own rows ("| G71 A |"), so a reader does not take the new answer's letter for the old table's.
    if (d.type === 'decision') {
      const options = a.body.split(/^## Options\s*$/m)[1]?.split(/^## /m)[0];
      if (options) for (const m of a.body.matchAll(/\b(?:Widened|Narrowed|Amended|Changed|Reworded) by [^.]*?\bG(\d+)\b/g))
        if (!new RegExp(`^\\| G${m[1]} `, 'm').test(options)) report.error(`${f}: amended at G${m[1]}, but Options holds no G${m[1]} rows`);
    }
    // A decision is a call, and every call has a row in the track record that names it. A grade's row does not count.
    if (d.type === 'decision' && fs.existsSync(path.join(ws, 'record/track-record.md'))) {
      const rows = fs.readFileSync(path.join(ws, 'record/track-record.md'), 'utf8').split('\n').map((l) => l.split('|')).filter((c) => (c[2] ?? '').trim() !== 'verify-before-send').map((c) => c[3] ?? '');
      if (!rows.some((c) => new RegExp(`\\b${d.id}\\b`).test(c))) report.error(`${f}: no row in record/track-record.md names ${d.id}`);
    }
    if (d.status === 'superseded' && !(d.links ?? []).length) report.error(`${f}: superseded without a link to its replacement`);
    // A station is done when a later artifact builds on this one. Done means graded pass.
    // A run record points at what it worked on or graded; it does not build on it.
    const users = (linkedFrom.get(d.id) ?? []).filter((u) => u.data.type !== d.type && u.data.type !== 'run' && u.data.status !== 'superseded');
    if (users.length && d.graded !== 'pass' && d.status !== 'superseded' && d.type !== 'run')
      report.error(`${f}: ${users[0].data.id} builds on it, so it must be graded pass (this clears when its own grade passes)`);
    if (CLAIM_TYPES.has(d.type)) {
      const c = countClaims(a.body);
      // Every [E: path] must point at a file in the workspace. [E: Name, YYYY-MM-DD] cites a person's answer.
      for (const m of a.body.matchAll(/\[E:\s*([^\]]+)\]/g)) {
        const src = m[1].trim().split(/[\s,;#]/)[0];
        if (/^https?:\/\//.test(src) || !/[/.]/.test(src)) continue;
        if (!fs.existsSync(resolveCited(ws, src))) report.error(`${f}: [E: ${src}] does not exist`);
      }
      checkQuotes(ws, a.body, f, report);
      // A change log line that names a label writes it in backticks, so the share does not count it.
      const log = a.body.split(/^## Change log\s*$/m)[1]?.split(/^## /m)[0];
      const bare = log?.replace(/`[^`\n]*`/g, '').match(/\[(E:[^\]]+|I|A)\]/);
      if (bare) report.error(`${f}: change log names ${bare[0]} outside backticks, so the share counts it`);
      // A council roster names each persona by id and marks and links its file; it copies no share or date,
      // because the file changes and the copy does not.
      const roster = a.body.split(/^## Who sat\s*$/m)[1]?.split(/^## /m)[0];
      if (roster) {
        const plain = roster.replace(/\[[^\]]*\]|\([^)]*\)|`[^`]*`|RUN-\d{4}-\d{2}-\d{2}|[\w./-]*\/[\w.-]*/g, ' ');
        const copied = plain.match(/\b\d{4}-\d{2}-\d{2}\b|\b(?:evidence|share)\b[^|\n]{0,20}\b0\.\d+/i);
        const column = roster.match(/^\|.*\|\s*(Evidence|Share|Validated|Last validated)\s*\|/im);
        if (d.status !== 'superseded' && (copied || column))
          report.error(`${f}: Who sat copies ${copied ? `"${copied[0]}"` : `a ${column[1]} column`}; name the persona and link its file instead`);
      }
      // Every file an [E] label cites is listed in sources, so a reader sees all the evidence at the top.
      const listed = new Set(d.sources ?? []);
      for (const m of a.body.replace(/`[^`\n]*`/g, '').matchAll(/\[E:\s*([^\]\s,;#]+)/g)) {
        if (/^https?:\/\//.test(m[1]) || !/[/.]/.test(m[1]) || listed.has(m[1])) continue;
        report.error(`${f}: cites [E: ${m[1]}] but sources does not list it`);
        listed.add(m[1]);
      }
      if (c.total > 0) {
        const share = Math.round((c.e / c.total) * 100) / 100;
        if (typeof d.evidence !== 'number') report.error(`${f}: evidence share missing (counted ${share})`);
        // Any rounding of the exact ratio to two places passes (0.125 may be 0.12 or 0.13); a miscount does not.
        else if (Math.abs(d.evidence * 100 - (c.e / c.total) * 100) > 0.501) report.error(`${f}: evidence ${d.evidence} but labels give ${share}`);
      }
    }
    // A panel, seat or anti persona keeps the template's sections, in order, so councils and graders find each one.
    if (d.type === 'persona' && ['panel', 'seat', 'anti'].includes(d.set)) {
      const want = PERSONA_SECTIONS.filter((h) => (h !== 'Why we do not build for them' || d.set === 'anti') && (h !== 'Validation plan' || d.proto === true));
      const have = [...a.body.matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1]).filter((h) => PERSONA_SECTIONS.includes(h));
      const missing = want.filter((h) => !have.includes(h));
      if (missing.length) report.error(`${f}: persona lacks the template's "${missing[0]}" section`);
      else if (have.join('|') !== PERSONA_SECTIONS.filter((h) => have.includes(h)).join('|')) report.error(`${f}: persona sections are out of the template's order`);
    }
    for (const link of relativeLinks(a.text)) {
      if (!fs.existsSync(path.resolve(path.dirname(a.file), decodeURI(link)))) report.error(`${f}: link ${link} does not resolve`);
    }
  }
  // A decision, model or PRD that names a story's criterion or example row ("STORY-019 AC4 and E19")
  // must name one the story still holds; a re-cut moves rows, and a stale pointer sends a reader nowhere.
  // A grill record is history and is not read, nor is any change log or superseded file.
  const storyText = new Map(arts.filter((s) => s.data.type === 'story').map((s) => [String(s.data.id).slice(0, 9), s.body]));
  for (const a of arts) {
    if (!['decision', 'model', 'prd'].includes(a.data.type) || a.data.status === 'superseded') continue;
    const body = a.body.split(/^## Change log\s*$/m)[0];
    for (const m of body.matchAll(/(STORY-\d{3})((?:(?:,| and| to)? (?:AC|E)\d+\b)+)/g)) {
      const s = storyText.get(m[1]);
      if (!s) continue;
      for (const r of m[2].matchAll(/(AC|E)(\d+)/g)) {
        const held = r[1] === 'AC' ? new RegExp(`@AC${r[2]}\\b`).test(s) : new RegExp(`^\\| E${r[2]} \\|`, 'm').test(s);
        if (!held) report.error(`${where(a.file)}: names ${m[1]} ${r[1]}${r[2]}, which the story does not hold`);
      }
    }
  }
  checkPronouns(ws, report);
  report.note(`${rel(ws)}: ${arts.length} artifacts`);
  return arts;
}

// A pronoun only where a file states it (standards/house-style.md, Names). Reads every .md under
// PRONOUN_DIRS, so not factory/runs/ (past records), signals/ (raw sources) or the workspace root. Lets through a word in backticks or in
// double quotes, a word on a line whose [E: path] cites a file holding it, and a word on a line that
// names someone whose pronouns the workspace config states (`pronouns: { "Name": "she, her" }`).
const PRONOUN = /\b(he|him|his|himself|she|her|hers|herself)\b/gi;
const PRONOUN_DIRS = ['context', 'ideas', 'research', 'prds', 'models', 'designs', 'stories', 'tests', 'launch', 'decisions', 'record'];
export function checkPronouns(ws, report) {
  const cfg = readYaml(path.join(ws, '.factory', 'config.yaml')) ?? {};
  const stated = Object.entries(cfg.pronouns ?? {}).map(([name, words]) => ({ name, words: String(words).toLowerCase().split(/[\s,/]+/) }));
  const holds = new Map();
  const fileHolds = (p, w) => {
    if (!holds.has(p)) holds.set(p, fs.existsSync(p) ? fs.readFileSync(p, 'utf8').toLowerCase() : '');
    return new RegExp(`\\b${w}\\b`).test(holds.get(p));
  };
  const files = PRONOUN_DIRS.flatMap((d) => walk(path.join(ws, d), (f) => f.endsWith('.md')));
  for (const file of files) {
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      const plain = line.replace(/`[^`\n]*`/g, ' ').replace(/["\u201C][^"\u201D\n]*["\u201D]/g, ' ');
      const cites = [...line.matchAll(/\[E:\s*([^\]\s,;#]+)/g)].map((m) => resolveCited(ws, m[1]));
      for (const m of plain.matchAll(PRONOUN)) {
        const w = m[1].toLowerCase();
        if (cites.some((c) => fileHolds(c, w))) continue;
        if (stated.some((p) => line.includes(p.name) && p.words.includes(w))) continue;
        report.error(`${rel(file)}: line ${i + 1} gives "${m[1]}", a pronoun no cited file states; write the person's name, or they`);
        break;
      }
    });
  }
}

// A quote of three words or more on a line that cites one text or CSV file must appear in that file.
const norm = (t) => t.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9'£%]+/g, ' ').trim();
export function checkQuotes(ws, body, f, report) {
  const cache = new Map();
  for (const line of body.split('\n')) {
    const cites = [...line.matchAll(/\[E:\s*([^\]\s,;#]+)[^\]]*\]/g)].map((m) => m[1]);
    if (cites.length !== 1 || !/\.(md|txt|csv)$/.test(cites[0])) continue;
    const file = resolveCited(ws, cites[0]);
    if (!fs.existsSync(file)) continue;
    if (!cache.has(file)) {
      const raw = fs.readFileSync(file, 'utf8');
      cache.set(file, { text: norm(raw), lines: raw.split('\n').map((l) => ({ n: norm(l), weak: /\[(A|I)\]/.test(l.replace(/`[^`\n]*`/g, '')) && !/\[E:/.test(l) })) });
    }
    const { text, lines } = cache.get(file);
    for (const m of line.matchAll(/["\u201C]([^"\u201D]+)["\u201D]/g)) {
      const q = norm(m[1].replace(/\.\.\.|\u2026/g, ' '));
      if (q.split(' ').length < 3) continue;
      const parts = m[1].split(/\.\.\.|\u2026/).map(norm).filter((x) => x.split(' ').length >= 2);
      if (parts.some((part) => !text.includes(part))) report.error(`${f}: quote "${m[1].slice(0, 60)}" is not in ${cites[0]}`);
      // An [E] cannot rest on a line its own file labels [A] or [I] (standards/output-contract.md).
      else if (q.split(' ').length >= 4 && lines.some((l) => l.weak && l.n.includes(q)) && !lines.some((l) => !l.weak && l.n.includes(q)))
        report.error(`${f}: [E: ${cites[0]}] rests on "${m[1].slice(0, 60)}", which that file labels [A] or [I]; cite the evidence or relabel the line`);
    }
  }
}
