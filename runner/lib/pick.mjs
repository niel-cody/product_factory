// Picking the station, by the rules in skills/run-the-line/references/station-picking.md.
import { runsFor, waiting } from './record.mjs';

const isOutput = (a, s) => s.output?.type === a.type && a.file.startsWith(`${s.output.folder}/`)
  && (!s.output.suffix || a.id.endsWith(`-${s.output.suffix}`));
const PER_STORY = new Set(['test-basis', 'build', 'verify']);
const ONE_ONLY = new Set(['research', 'verdict', 'prd', 'grill', 'model']);

// The ideas an artifact was made for: the nearest ones up its own links.
function homes(byId, artifact, walkable) {
  const seen = new Set([artifact.id]);
  let ring = [artifact];
  while (ring.length) {
    const next = ring.flatMap((a) => a.links.map((l) => byId.get(l)).filter((b) => b && !seen.has(b.id) && seen.add(b.id)));
    const ideas = next.filter((b) => b.type === 'idea');
    const back = ideas.filter((b) => b.links.includes(artifact.id));
    if (ideas.length) return (back.length ? back : ideas).map((b) => b.id);
    ring = next.filter(walkable);
  }
  return [];
}

// Every artifact tied to one idea. The walk passes only through station outputs, never through
// another idea, a persona, a context file or a lone decision: those tie unrelated ideas together.
// An artifact made for another idea stays out even when this idea's file mentions it.
export function chain(ws, ideaId) {
  const byId = new Map(ws.arts.map((a) => [a.id, a]));
  const idea = byId.get(ideaId);
  if (!idea || idea.type !== 'idea') return null;
  const walkable = (a) => a.id === ideaId || (a.type !== 'idea' && ws.stations.some((s) => isOutput(a, s)));
  const others = (a) => {
    const h = homes(byId, a, (b) => ws.stations.some((s) => isOutput(b, s)));
    return h.length > 0 && !h.includes(ideaId);
  };
  const seen = new Set([ideaId]);
  const queue = [idea];
  while (queue.length) {
    const a = queue.shift();
    if (!walkable(a)) continue;
    const next = [...a.links.map((l) => byId.get(l)), ...ws.arts.filter((b) => b.links.includes(a.id))];
    for (const b of next) {
      if (!b || seen.has(b.id) || b.type === 'run' || b.type === 'idea' || b.status === 'retired' || others(b)) continue;
      seen.add(b.id);
      queue.push(b);
    }
  }
  return ws.arts.filter((a) => seen.has(a.id));
}

// Mark every station for one idea: done, in progress, skipped or missing.
export function board(ws, ideaId) {
  const arts = chain(ws, ideaId);
  if (!arts) return null;
  const live = arts.filter((a) => a.status !== 'superseded');
  const order = new Map(ws.stations.map((s, i) => [s.id, i]));
  const stories = live.filter((a) => a.type === 'story' && a.file.startsWith('stories/'));
  const runs = runsFor(ws, ideaId);
  const rows = [];
  const markOf = new Map();

  for (const s of ws.stations) {
    const at = order.get(s.id);
    const mark = (m, artifacts = [], why = '', extra = {}) => { rows.push({ station: s, mark: m, artifacts, why, ...extra }); markOf.set(s.id, m); };
    const read = runs.filter((r) => r.station === s.id).map((r) => r.input.match(/`?run_if`? read as (yes|no)/)?.[1]).filter(Boolean).at(-1);
    if (s.enabled === false) { mark('skipped', [], 'switched off in factory/line.yaml'); continue; }
    if (!s.output?.type || s.output.type === 'none') {
      if (s.skill === 'none') {
        const met = (s.needs ?? []).every((n) => ['done', 'skipped'].includes(markOf.get(n)));
        const recorded = runs.some((r) => r.station === s.id) || live.some((a) => order.get(a.station) > at);
        mark(met ? 'done' : 'missing', [], met ? 'every need is graded pass' : '', { record: met && !recorded });
      } else mark(runs.some((r) => r.station === s.id && r.graded === 'pass') ? 'done' : 'missing');
      continue;
    }
    let mine = live.filter((a) => isOutput(a, s));
    if (s.id === 'signal') mine = live.filter((a) => a.id === ideaId);
    if (s.output.type === 'story' && at > order.get('stories')) mine = mine.filter((a) => order.get(a.station) >= at);
    if (!mine.length) {
      if (s.optional && read === 'no') mark('skipped', [], 'run_if was read as no in an earlier run');
      else mark('missing', [], '', { runIf: s.optional && s.run_if && !read ? s.run_if : null });
      continue;
    }
    const shared = mine.find((a) => a.type !== 'idea' && a.links.filter((l) => l !== ideaId && /^IDEA-/.test(l)).length && a.links.includes(ideaId)
      && !live.find((i) => i.id === ideaId).links.includes(a.id));
    if (shared) { mark('in progress', mine, `${shared.id} links to more than one idea. Which one does it serve?`, { ask: true }); continue; }
    if (ONE_ONLY.has(s.output.type) && mine.length > 1) {
      mark('in progress', mine, `${mine.map((a) => a.id).join(' and ')} both claim this station. Which one stands? Mark the other superseded.`, { ask: true });
      continue;
    }
    const held = mine.find((a) => a.light === 'amber' && a.status !== 'approved' && waiting(ws, a.id));
    const failed = mine.filter((a) => a.graded === 'fail');
    const ungraded = mine.filter((a) => a.graded !== 'pass' && a.graded !== 'fail');
    const early = mine.filter((a) => (order.get(a.station) ?? -1) < at);
    if (failed.length) mark('in progress', mine, `${failed.map((a) => a.id).join(', ')} failed its grade`, { todo: 'rework' });
    else if (ungraded.length) mark('in progress', mine, `${ungraded.map((a) => a.id).join(', ')} is not graded yet`, { todo: 'grade' });
    else if (held) mark('in progress', mine, `${held.id} has an Amber change waiting for you`, { ask: true });
    else if (early.length) mark('missing', mine, `${early[0].id} has not reached this station`);
    else if (PER_STORY.has(s.id) && s.output.type !== 'story' && stories.some((t) => !mine.some((a) => a.id.startsWith(`${t.id}-`)))) {
      mark('missing', mine, `no file yet for ${stories.filter((t) => !mine.some((a) => a.id.startsWith(`${t.id}-`))).map((t) => t.id).join(', ')}`);
    } else if (s.id === 'build' && mine.length < stories.length) mark('missing', mine, 'some stories have not been built');
    else mark('done', mine);
  }
  return rows;
}

// The verdict line of a decision: "**Go, confidence medium (0.55).**" or "Verdict: Not yet".
export function readVerdict(body) {
  const part = body.split(/^## Recommendation\s*$/m)[1]?.split(/^## /m)[0] ?? body;
  const m = part.match(/^\s*(?:\*\*)?(?:Verdict:\s*)?(?:\*\*)?(Not yet|Go|No)\b/m);
  return m?.[1] ?? null;
}

// The first station not done or skipped whose needs are all done.
// { row, reason } to work, { blocked } to stop with a reason, or { finished }.
export function pick(rows, { to } = {}) {
  const marks = new Map(rows.map((r) => [r.station.id, r.mark]));
  const end = to ? rows.findIndex((r) => r.station.id === to) : rows.length - 1;
  let held;
  for (const row of rows.slice(0, end + 1)) {
    const s = row.station;
    if (row.record) return { row, reason: 'every need is graded pass, so the runner records it' };
    if (row.mark === 'skipped') continue;
    if (row.mark === 'done') {
      const want = String(s.proceed_if ?? '').match(/^verdict is (Go|Not yet|No)$/)?.[1];
      if (s.proceed_if && row.artifacts.length) {
        const got = want ? readVerdict(row.artifacts[0].body) : null;
        if (!got) return { blocked: `${row.artifacts[0].id} does not say plainly whether "${s.proceed_if}" holds. Start its Recommendation with the verdict in bold, then run again.`, row };
        if (got !== want) return { blocked: `the verdict is ${got} (${row.artifacts[0].file}), so the line stops for this idea. A later Go that supersedes it reopens the line.`, row };
      }
      continue;
    }
    const unmet = (s.needs ?? []).filter((n) => marks.has(n) && !['done', 'skipped'].includes(marks.get(n)));
    if (unmet.length) { held ??= { row, unmet }; continue; }
    if (row.ask) return { blocked: row.why, row };
    return { row, reason: row.why || 'it is the first station with no output, and everything it needs is done' };
  }
  if (held) return { blocked: `${held.row.station.id} needs ${held.unmet.join(', ')} first`, row: held.row };
  return { finished: true };
}
