---
id: RUN-2027-07-01-2-grade-measure
type: run
title: Grade for MET-001 at station measure
status: draft
station: measure
owner: Sam Rivera
links: [MET-001, PRD-002]
sources: [record/MET-001-calendar-sync-pilot-review.md, factory/runs/RUN-2027-06-30-1/numbers.md, factory/runs/RUN-2027-07-01-1/sam-answers.md, prds/PRD-002-calendar-sync-for-solo-guides.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-06-30-late-payer-totals.md, record/metrics/pilot-weeks-by-guide-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-double-bookings-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-calendars-by-guide-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.note.md, record/metrics/other-solo-guides-2027-05-12-to-2027-06-22.csv, ideas/REV-005-leadership-review-pack.md, decisions/DEC-008-tentative-and-all-day-times-close.md]
updated: 2027-07-01
graded: none
light: green
---

# Grade for MET-001 at station measure

The page is good. Every figure recomputes, the targets were not moved, and it says in its first line how thin the win is.

## Inputs

- Output: `record/MET-001-calendar-sync-pilot-review.md`
- Done when: "a scorecard against the PRD's success metrics is recorded with its outcome"
- Definition of done: skills/metrics-review/SKILL.md, with its scorecard template and its page on reading data
- Sources read: those in the frontmatter, the exports' other notes, and the check dates of DEC-007, DEC-009, DEC-058, DEC-060, DEC-062 and DEC-063
- Destination: the workspace. Next action: a workspace draft (`write-workspace-draft`, Green)
- Plan: every figure recounted from the exports with my own script, then each quote and each due call. Passes run in sequence, with no sub-agents

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | Four metrics, three kill signals and one trigger, each with a verdict, and the owner's answer |
| Definition of done | pass | Two bullets are short in places: findings 1 and 2 |
| Numbers | pass | 0 wrong, 0 untraced. Recount below |
| Claims | pass | The fall is not claimed as caused by sync, and season is named as a rival |
| Labels | pass | Evidence share stated 0.67, recomputed 16 of 24 = 0.67 |
| Contract | pass | Low (0.4) is no higher than PRD-002's 0.4, and says one case turns it |
| Frontmatter | pass | `graded: none` is right until this grade is copied in |
| Links | pass | Every id and path exists |
| Voice | pass | Nothing found |
| Destination | pass | 592 of 600 words, and the reading is six sentences |

## The recount

| Figure | From the exports | On the page |
|---|---|---|
| Headline | 15 cases and 912 bookings, over 50 guides and 300 rows: 1.645. A 16th gives 1.754 | 1.64 |
| Diagnostic | 6 of 912: 0.658 | 0.66 |
| Out of a read's reach | 9 of 912: 0.987. Baseline 14 of 1,240: 1.129 | 0.99 and 1.1 |
| Days open | 1,004, against 968 (2,150 halved, less one in ten: 967.5) | 1,004 |
| Connected | 44, with 3 removed, 2 never connected, 1 not read for 24 hours | 44 of 50 |
| Tentative closes | 61 of 398: 15.3% | 15.3% |
| Other solo guides | 159 of 4,599: 3.457 | 3.46 |
| Test account G99 | 12 bookings, 42 open days | the same |

Sums by week and by calendar status give 15, 912 and 1,004 again.

## Findings

1. Minor. Definition of done. "Calls that were due". REV-005's two calls were due on 2027-06-30 on this pilot's rate, and the row reads "none yet", with "Sam Rivera's next call" and no date. DEC-008's reads "reversed by DEC-065". Rule: "Each due call on these metrics has a drafted outcome", and step 6 allows `held` or `missed`. The new date for the 0.5% goal was to be set "when the pilot is read", so that question is now live. Fix: draft an outcome for each REV-005 call, ask Sam Rivera, and give the date by which they will answer.
2. Minor. Definition of done. Reading, second sentence. "the rest only from 1.1 to 0.99" shows no counts, here or elsewhere on the page. Rule: "Every rate shows its counts". Fix: "from 1.1 (14 of 1,240) to 0.99 (9 of 912)".
3. Minor. Claims. Reading. The page does not say whether anything else changed in the six weeks. `numbers.md` does: "`launch/` was not read, so other changes in the window are not ruled out". Rule: reading-data.md says of more than one change, "Name it in the reading". Fix: add that one line to the data notes, and cut words elsewhere.
4. Minor. Destination. Data notes and change log. The page says close counts "now come from totals", but not that the counts for each guide were kept a day longer than guides were told. Sam Rivera asked: "Write that down where people will see it." It is only in the notes beside two exports. Fix: say it in one line on this page.

## Unverifiable

- The five close totals (398, 61, 14, 121 and 37). The counts for each guide are deleted, so they cannot be added up again. Only 398 and 61 are on the page.
- The two late-payer totals, for the same reason.
- That the pilot was live on 12 May. The exports start that day, and Sam Rivera says it did.

## Assumptions to state

- "The same exports" on 2027-08-10 cannot include close counts. Rule 29 ended them on 30 June.
- DEC-012 was due on 2027-06-30 and is still open. `numbers.md` leaves it to `check-factory`, as no export holds what it reads.

## Contract

- Baseline: every figure on the page recounted, 0 wrong; 24 labels; 10 of 10 rubric rows pass, with four minors
- Trade-off: none needed. The four fixes need about 40 words, and the page has eight spare
- Confidence: high. The exports are small and I counted them all. A late double-booking ticket would change the page, not this grade
- Check date: 2027-08-10, whether the next six weeks' review finds any of these figures wrong

GRADE: pass LIGHT: green
