---
id: DEC-023
type: decision
title: Overlap is judged again at once when a departure is edited
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-012, DEC-013, DEC-019, DEC-034]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
evidence: 0.36
updated: 2026-12-22
graded: pass
light: amber
---

# Overlap is judged again at once when a departure is edited

## Decision

When a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps; on an outfitter departure, as the office has chosen. Nothing new is read.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G20, states and timing. Carried in PRD-001 D20 and rule 2.

Status: held · confidence medium (0.5) · check date 2027-03-05

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- PRD-001 rule 2 opens: "A busy time on a solo guide's feed closes a departure if and only if their times overlap." [E: prds/PRD-001-guide-calendar-sync.md]
- That holds at every moment only if overlap is judged when either side changes, and the busy times are already held. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | At once on the edit, against the busy times already held | An edit can close a departure at once [I] |
| B | At the next read | A seat can sell in between on a departure a busy time overlaps [I] |
| C | Closed on the edit until the next read judges it | Sales on an edited departure that overlaps nothing, until that read [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "A." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G20, rule 2 said when a busy time closes a departure but not when overlap is judged again after an edit; its third sentence read: "A departure that ends before the busy time starts, or starts after it ends, is not closed by it." [E: factory/runs/RUN-2026-12-20-25/questions.md] |
| Trade-off | An edit can close a departure at once, and on a pilot guide that close counts once in rule 14's first count, while a close an edit lifts ends its closure with nothing added to the second count (PRD-001 D33). A checkout under way when an edit closes the departure completes, and its booking is a clash under rule 4 (PRD-001 D34, `decisions/DEC-034-checkout-completes-at-an-edits-close.md`). [I] A checkout under way at a hand close is left to today's behaviour. [A] |
| Confidence | Medium (0.5), no higher than DEC-012 and DEC-019 (each 0.5), whose way of judging overlap it applies at the edit; DEC-013's span (0.6) holds above it. The engineering estimate (Q3) would lower it if judging on an edit proves costly. [I] |
| Check date | 2027-03-05: the engineering estimate (PRD-001 Q3), read for what judging overlap on an edit costs. |

## Change log

- 2026-12-22: the Confidence names DEC-013, whose span an edit to the start or the length changes, at 0.6, above it (finding 2); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-7, on Sam Rivera's yes.
- 2026-12-22: the line of 2026-12-21 from grill session 4 reads as applied (from the sweep; this file is in neither set); RUN-2026-12-22-3, after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes.
- 2026-12-21: Trade-off says a checkout under way at an edit's close completes and is a clash (PRD-001 D34), from grill session 4, G34, RUN-2026-12-21-15, on Sam Rivera's yes; DEC-034 joins links. Graded none until its re-grade.
- 2026-12-21: Trade-off says a close an edit lifts ends its closure with nothing added to the second count (PRD-001 D33), from grill session 3, G33, in RUN-2026-12-21-11; on Sam Rivera's yes.
- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Check date stands, now that PRD-001 Q3 asks what judging overlap on an edit costs (R7-6).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G20, as a root decision of PRD-001 (D20). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
