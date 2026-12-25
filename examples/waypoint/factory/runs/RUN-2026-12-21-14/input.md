---
id: RUN-2026-12-21-14
type: run
title: Rework of RISK-001 after a failed set grade
status: draft
station: grill
owner: Sam Rivera
links: [RISK-001, PRD-001, PRD-001-grill, CTX-003, RUN-2026-12-21-13-grade, RUN-2026-12-20-22-grade]
sources: [factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-13/grader.md, factory/runs/RUN-2026-12-21-14/lens-returns.md, factory/runs/RUN-2026-12-20-22/grader.md, prds/RISK-001-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2026-12-21
graded: none
light: amber
---

# Rework of RISK-001 after a failed set grade

## Asked
Rework RISK-001 after the set grade RUN-2026-12-21-13 failed it, red. Draft the major and the two minors, each with its full before and after and its change log line. Sweep every row R1 to R19 and every flow F1 to F16 against PRD-001 as it stands, for every class of fault the grade named, and list the new behaviour from grill sessions 2 and 3 that no flow or risk covers. Write a lens brief for any new flow a lens must read and hand it back, rather than judge it here. Draft every hit of the old wording outside `factory/runs/` and `record/`. Draft the glossary lines the hedge check flags. Recount the evidence share, and run the hedge, unlabelled and workspace checks on the drafts. Apply nothing. Through the coordinator of the line.

Then, once the four lens returns came in: gather them word for word into `lens-returns.md`; merge, swap-test, rate and cover them, and draft any set reply (risk-register steps 5 to 7), appending new rows as R20 and on; put each gap they find in PRD-001 to its owner as a question for grill session 4, without changing PRD-001; draft PRD-001 D6, DEC-007 and the product brief's line 30, which the sweep flagged; recount and check again.

Then, once Sam Rivera answered round 11 in `sam-review.md`: record every answer word for word in `sam-round-11.md`; apply every yes as drafted and each change in Sam Rivera's exact words, R11-59 and R11-60 with clean fences; change neither PRD-001 nor the grill record, since grill session 4 is a separate run; draft, not apply, the rows `record/track-record.md` owes, as round 12; write the money and legal and risk lens briefs on F7 and hand them back; recount RISK-001 and run the hedge, unlabelled and workspace checks. `record/track-record.md` is in this brief for the round 12 drafts only.

Then, once the F7 returns came in: gather them word for word into `lens-returns.md`; follow risk-register steps 5 to 7 on them, appending new rows as R38 and on, drafted as round 13 in `sam-round-13.md` with full before and after in `drafts.md`; list each PRD-001 gap they find as a question for grill session 4 from GS4-11; draft the track-record rows the new high-impact risks owe, not applied; recount and check on a scratch copy. PRD-001, the grill record and the track record are not changed in this step.

## Why
- `factory/runs/RUN-2026-12-21-13/grader.md`: PRD-001 and four more, fail, red. One major on RISK-001: its header, baseline and trade-off name PRD-001 at approved, updated 2026-12-20, and the trade-off calls R1 to R3 open and Amber, though Sam Rivera chose their controls on 2026-12-21. Two minors: R3's control drops "that worked", and R1's risk cell and flow cell and F9 do not match PRD-001 as it stands. Assumptions to state: R4 to R19 and F1 to F16 were rated on the approved version; D20, D21, D22 and D33 have not been through the lenses; RISK-001's `links` lack DEC-021, DEC-022 and DEC-026.
- `factory/runs/RUN-2026-12-20-22/grader.md`: RISK-001's last pass, amber, on PRD-001 at approved, updated 2026-12-20, graded pass.
- `node scripts/check-workspace.mjs examples/waypoint --hedges` flags two lines in `context/glossary.md` that size or count with a hedge word and no source.

## Stop switch
`factory/STOP` is absent. Checked before this run.

## Station
grill (stage define): risk-register's rework of RISK-001 under grill-me step 7, which drafts every file a session's changes reach, and step 8's checks on the drafts. No question is asked of Sam Rivera beyond the items; nothing is applied. Lens sub-agents are not started here: their four briefs are handed back to the session that started this run.

## Outputs
- `drafts.md`: 65 items, R11-1 to R11-65, each with its full before and after: R11-1 to R11-37 from the grade and the sweep, R11-38 to R11-61 from the lens returns (R20 to R37 among them), R11-62 to R11-65 from what the sweep flagged.
- `sam-round-11.md`: the items for Sam Rivera, with an empty answer column, and ten questions for grill session 4, GS4-1 to GS4-10.
- `lens-returns.md`: the four returns, word for word.
- `audit.md`: part 1, the sweep row by row, the new behaviour mapped to flows, the old-wording search, the confidence check and labels; part 2, the merge, swap test, ratings, policy replies, questions for grill session 4, the evidence recount and every check run.
- `lens-brief-money.md`, `lens-brief-legal-and-risk.md`, `lens-brief-operations.md` and `lens-brief-safety.md`: handed back and run by the session that started this run, each apart from the others.
- After Sam Rivera's answers: `sam-round-11.md` now holds every answer, the grill session 4 answers and the three rulings word for word; 62 items applied to the real files, R11-26, R11-27 and R11-62 held (PRD-001); `sam-round-12.md`, 14 track-record items, drafted, not applied; `lens-brief-money-f7.md` and `lens-brief-legal-f7.md`, handed back; `audit.md`, part 3.
- After the F7 returns: `lens-returns.md` holds them; `drafts.md` and `sam-round-13.md` hold round 13, R13-1 to R13-19, and GS4-11 to GS4-16; `audit.md`, part 5.

## Not touched
- Every file outside this run folder, until Sam Rivera's answers. Since then the approved items are applied to RISK-001, the glossary, the product brief, DEC-007 and eight stories (see `audit.md`, part 3). The drafts reach `prds/RISK-001-guide-calendar-sync.md`, `prds/PRD-001-guide-calendar-sync.md`, `context/glossary.md`, `context/product-brief.md`, `decisions/DEC-007-checkout-under-way-completes.md` and eight stories, and each waits for Sam Rivera's yes.
- The four `lens-return-*.md` files, written by the lenses and gathered, not edited.
- `record/track-record.md`, by the brief: its RISK-001 rows still read "no control" for three high-impact risks (see `audit.md`).
  - Still untouched after Sam Rivera's answers: its rows are drafted in `sam-round-12.md`, not applied.
  - Since changed, on Sam Rivera's answers to round 12 (`sam-review-2.md`): ten rows appended and four notes extended; see `audit.md`, part 4.
- `prds/PRD-001-guide-calendar-sync.md` and `prds/PRD-001-grill.md`, after Sam Rivera's answers too: R11-26, R11-27 and R11-62 are approved but held, since grill session 4 is a separate run.
- `models/MOD-001-departure-availability.md`, which names the PRD-001 version it modelled; the model station's re-model rewrites it.
- Earlier grill sessions in `prds/PRD-001-grill.md`, which are never rewritten.
