---
id: RUN-2026-12-20-4-audit
type: run
title: Label audit of the PRD-001 rework before handover
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-3/grader.md, signals/2026-11-18-guide-interviews.md, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-30-booking-funnel.csv, context/strategy.md, decisions/DEC-002-guide-calendar-sync-verdict.md]
updated: 2026-12-20
graded: none
light: green
---

# Label audit of the PRD-001 rework before handover

Every line the grade named was fixed, and every other `[E]` line citing DEC-002 or RES-002 was checked against the label its source gives it. Two more lines cited DEC-002 for a fact DEC-002 labels as inference (PER-008, Safety); both are now `[I]` with their reasoning. The 1.24% was recomputed: 230 of 8,337 is 2.76%, times 45 of 100 is 1.24%. The evidence share was recounted afterwards: 72 evidence, 20 inference, 3 assumption, 0.76. `node scripts/check-workspace.mjs examples/waypoint` reports only "IDEA-002 builds on it, so it must be graded pass".

## Changed lines

| Finding | Where | Change |
|---|---|---|
| 1 | Problem, first line | Cites the guide interviews, not IDEA-002 |
| 1 | Why, "What a read cannot do" | The sum is shown (2.76% of 230 of 8,337 to about 1.24%) and labelled `[I]` |
| 1 | Stage table, Rules row | Cites DEC-002's evidence item 15, which is `[E]` there |
| 1 | Non-scope, seat counts | The strategy's rule cited to the strategy; the step past it `[I]` |
| 2 | Problem, "The count may be low" | Labelled `[I]` with its reason |
| 2 | Risks, refunds line | Labelled `[I]` with its reason |
| 3 | Headline row, Outcome row, track record row | Every pilot guide counted, whether or not their feed is still read |
| 4 | Three baselines | "measured by 2027-02-26" |
| 5 | Non-scope, places with no feed | Phone sales added to the list; 34 split as 17, nine and eight |
| 6 | Scope and Non-scope, the strategy lines | The strategy cited for titles and attendees only; descriptions and locations are the PRD's own call |
| 6 | Q8 | `[A]` removed from the question row |
| 6 | What this PRD decides | "Sam Rivera answered on the risk register" |
| 7 | Stage table, metrics table, Order | `open: Qn` beside each place a question holds up |
| Own check | Users, PER-008; Risks, Safety | `[E]` on DEC-002 replaced by `[I]` with reasoning |
| Own check | Change log | One line for this rework |
