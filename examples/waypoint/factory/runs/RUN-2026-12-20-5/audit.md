---
id: RUN-2026-12-20-5-audit
type: run
title: Label and rule audit of the second PRD-001 rework
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-4/grader.md, context/strategy.md, context/segments.md, context/personas/README.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, decisions/DEC-002-guide-calendar-sync-verdict.md]
updated: 2026-12-20
graded: none
light: green
---

# Label and rule audit of the second PRD-001 rework

Every `[E]` line was checked against the label its cited line carries. The strategy labels all five of its constraints `[A]` (team, money, safety, season, calendar data), so no PRD line now cites the strategy for any of them. Rules the strategy or DEC-002 set are referred to as decisions, by id, with no label. The persona README is a summary of the persona files, so its lines are now cited to the file, the calibration run or the segments. Every pair of rules and every row of who may change it was then tested on the same cases: an office opening a closed busy departure, a booked departure the office set to stay open, a broken feed then removed, and a hand-closed departure. Evidence recounted: 61 evidence, 23 inference, 4 assumption, 0.69. `node scripts/check-workspace.mjs examples/waypoint` reports only "IDEA-002 builds on it, so it must be graded pass".

## Changed lines

| Source | Where | Change |
|---|---|---|
| Finding 1, Sam Rivera's ruling | Rules 3 and 5; who may change it rows 3 and 4; Scope, outfitter line; Q4 option A; What this PRD decides | Rule 5 holds for the office too; the office has its own words; Sam Rivera's ruling quoted |
| Finding 2 | Why | Opens with the governing thought, with its reason inside; the opening paragraph repeats it word for word |
| Finding 3 | Why, opening; Users, PER-001 and PER-002 | Cites the interviews and the calibration run |
| Finding 4 | Risks, personal data | The interviews for the fact; the consequence `[I]` |
| Finding 5 | Risks, register row | `open: Q2, Q5` added |
| Sweep, opposite results | Rule 4 and the Scope clash line | A booked departure closes only where rules 2 and 3 close it, so an office's "stay open" holds |
| Sweep, opposite results | Rule 6 | Applies while the feed stays connected; removal is rule 7 |
| Sweep, opposite results | Rule 2 | A non-overlapping departure "is not closed by it", not "stays open", so a hand close still holds |
| Sweep, `[A]` cited as `[E]` | Why line 4; Scope and Non-scope on titles, attendees and seat counts | Referred to DEC-002-C1 as a decision |
| Sweep, `[A]` cited as `[E]` | Trade-off, team size | Labelled `[A]` |
| Sweep, `[A]` cited as `[E]` | Order 1 and 3, the freeze | Referred to as the strategy's freeze, a date a decision sets |
| Sweep, summary or `[I]` cited as `[E]` | Stage table Rules row; Risks, regulation | "No signal or context file says" labelled `[I]` |
| Sweep, summary cited as `[E]` | Users, PER-007, PER-009, the first-time traveller, support agents | The interviews, the persona file, the segments and the support export |
| Sweep, unlabelled list cited as `[E]` | Non-scope, back office and hold expiry | Referred to the strategy's own lists, no label |
