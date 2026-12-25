---
id: RUN-2026-12-22-24-round-2
type: run
title: For Sam Rivera, round 2, MOD-001 and D59
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-24-drafts-2, RUN-2026-12-22-24-round-1, RUN-2026-12-22-24-review-2, RUN-2026-12-22-24-review, MOD-001, PRD-001, PRD-001-grill, DEC-057, RUN-2026-12-22-23-review-2, RUN-2026-12-22-23-drafts-2]
sources: [factory/runs/RUN-2026-12-22-24/drafts-2.md, factory/runs/RUN-2026-12-22-24/sam-review-2.md, factory/runs/RUN-2026-12-22-24/sam-round-1.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md, factory/runs/RUN-2026-12-22-24/sam-review.md, factory/runs/RUN-2026-12-22-23/sam-review-2.md]
updated: 2026-12-22
graded: none
light: green
---

# For Sam Rivera, round 2, MOD-001 and D59

The first round is applied, every item with Sam Rivera's changes to MV-2, MV-7 and MV-8 in Sam Rivera's words. This round drafts what Sam Rivera asked for after it. **D59 touches no invariant**, since an alert opens and closes nothing, and the Walks line says so. INV-4 and INV-5 against D59 hold. **G70 changes nothing in the model**: the model cites D48 for the office's message, never for its words. `drafts-2.md` holds 7 items and 11 edits, every before and after. Nothing is applied.

On a copy with every item applied, the workspace check raises only the four problems the real tree has now: PRD-001 cites DEC-055 and DEC-057 before their grades, and each decision fails as one PRD-001 builds on. `--stale` lists one line, MV-16's change log line, which waits on a yes; on the real file it lists only the Baseline, which MV-10 fixes. `--hedges` and `--movers` list nothing on MOD-001; `--unlabelled` lists 55 lines, one fewer than the real file's 56, as the Walks line gains a label. The share stays 0.72: 322 cited, 120 inferred and 5 assumed.

**Two items go past the Baseline and header Sam Rivera named**: MV-12 links a decision not yet graded, and MV-15 adds an Events row. Questions 1 and 2 ask about each.

| Item | What it changes | Sam Rivera's words? | Figure? | Sam Rivera's answer |
|---|---|---|---|---|
| MV-10 | The Baseline names D1 to D59 and DEC-057 | No | No | Yes. |
| MV-11 | The header names G1 to G70, and DEC-057 behind D1 to D59 | No | No | Yes. |
| MV-12 | Links and the Links line name DEC-057, waiting for its grade | No | No | Edit 1: no. `links` stay as they are. Edit 2: change, below. |
| MV-13 | The Walks line says D59 touches no invariant | No | No | Yes. |
| MV-14 | INV-4 and INV-5 against D59, both hold; the pair line and intro | No | Yes: 131 items and 1310 pairs become 132 and 1320; 366 and 944 become 368 and 952 | Yes, all 4 edits. |
| MV-15 | Events: a row for Waypoint's alert to support | No | No | Yes. |
| MV-16 | Change log: the first round's line names these lines too | Yes: it adds to the line MV-8 added on Sam Rivera's changes; every word of that line stays | No: evidence still 0.72 | Change, below: two edits, for question 1 and for my answer. |
| MV-17 | The header: session 8 joins the sessions each confirmed by Sam Rivera, once S8-8 is applied; a change log line. Drafted after Sam Rivera's answers, not applied | No | No | |

## Questions

| # | Question | Recommended | Sam Rivera's answer |
|---|---|---|---|
| 1 | **DEC-057 in links before its grade.** MV-14's rows cite D59 with its root decision, DEC-057, and the Links line says every decision a row cites is in links. Earlier rounds linked a decision only once graded (MW-20 of RUN-2026-12-22-16). Link DEC-057 now, with the Links line saying it waits for its grade (MV-12)? Or cite D59 alone and link DEC-057 after its grade? | Link it now: MOD-001 is at draft, so the link raises no gate, and the Links line says plainly that it waits | No. Cite D59 with DEC-057 in the rows, as now, and link DEC-057 once it passes its grade. On my copy the link raises no new problem today, since PRD-001 already holds DEC-057 to its grade. But this model has always waited. DEC-048 to DEC-056 were cited in rows and walks while at draft and joined links only once each passed (MW-20 of RUN-2026-12-22-16). I keep that course. The Links line must then say so plainly. See MV-12 below. |
| 2 | **An Events row for the alert.** D59 makes the alert Waypoint's, where rule 17 said only that support is alerted. The Events table names who raises each event, so MV-15 adds a row, moving no invariant. Keep it? | Yes: without it, the table names no event for what Waypoint now does | Yes, keep it. D59 makes the alert Waypoint's own. The table should name it, and the row says it moves nothing. |

## Drafted after Sam Rivera's answers

MV-17 is in `drafts-2.md`, as Sam Rivera asked: the header's "applied on Sam Rivera's yes and not yet confirmed" becomes session 8 among the sessions each confirmed by Sam Rivera, with a change log line. The Baseline makes no claim about confirmation and does not change. It is to be applied only once the confirmation is in session 8 of the grill record. Nothing of it is applied.

## Not drafted here

- The story line in the header counts 18 in review, 5 at draft and 1 approved. Another agent is applying story edits now, to STORY-018 and STORY-024 among others. If a status moves, the model station's next walk recounts that line.
- MOD-001 goes back to the grader once this round is in, and once DEC-055's re-grade and DEC-057's grade are done.

## Sam Rivera's answers, word for word

From `sam-review-2.md`, every word as Sam Rivera wrote it. MV-10, MV-11, MV-13, MV-14 and MV-15 are applied as drafted, and MV-12 edit 2 and MV-16 with Sam Rivera's changes, in Sam Rivera's words, each before matched once first. MV-12 edit 1 is not applied: `links` stay as they are.

> # Sam Rivera's answers on round 2 of MOD-001 after grill session 8
>
> Question 1: no. DEC-057 waits for its grade before it joins links. Question 2: yes, keep the Events row. MV-10, MV-11, MV-13, MV-14 and MV-15 are a yes. MV-12 edit 1 is a no. MV-12 edit 2 and MV-16 are changes, below.
>
> ## How I checked
>
> - **Befores.** All 11 match once in MOD-001 as it stands now.
> - **Copy.** I applied all 11 edits to a copy, then my answers on a second copy. On both, the workspace check raises only the 4 grade problems the real tree has, for DEC-055 and DEC-057, and 9 links to folders outside the copy. With my answers, `--stale` lists nothing on MOD-001. MV-16's waiting line was the one it listed before. `--hedges` and `--movers` list nothing.
> - **Share.** With or without my answers, MOD-001 is 322 cited, 120 inferred and 5 assumed, 0.72, as MV-16 says.
> - **Pairs.** 132 items against 10 invariants make 1320 pairs. 368 checked and 952 left out make 1320. The 2 new pairs are INV-4 and INV-5 against D59. D43 and D46 are checked against those two as well.
> - **D59.** The INV-4 and INV-5 rows and the Events row match D59 in PRD-001 as I said yes to it in S8-11: three working days before a balance falls due, and seven days before the start. An alert opens and closes nothing, so both rows hold and the Events row moves no invariant.
> - **MV-16.** It keeps every word of my MV-8 line. Only the count at its end moves, from 319 and 116 to 322 and 120.
>
> ## The questions
>
> | # | Answer |
> |---|---|
> | 1 | No. Cite D59 with DEC-057 in the rows, as now, and link DEC-057 once it passes its grade. On my copy the link raises no new problem today, since PRD-001 already holds DEC-057 to its grade. But this model has always waited. DEC-048 to DEC-056 were cited in rows and walks while at draft and joined links only once each passed (MW-20 of RUN-2026-12-22-16). I keep that course. The Links line must then say so plainly. See MV-12 below. |
> | 2 | Yes, keep it. D59 makes the alert Waypoint's own. The table should name it, and the row says it moves nothing. |
>
> ## The items
>
> | Item | Answer |
> |---|---|
> | MV-10 | Yes. |
> | MV-11 | Yes. |
> | MV-12 | Edit 1: no. `links` stay as they are. Edit 2: change, below. |
> | MV-13 | Yes. |
> | MV-14 | Yes, all 4 edits. |
> | MV-15 | Yes. |
> | MV-16 | Change, below: two edits, for question 1 and for my answer. |
>
> ## Changes, with full text
>
> ### MV-12, the Links line
>
> DEC-057 stays out of `links` until its grade. The line must still be true, since the D59 rows cite DEC-057. [I]
>
> Edit 2 of MV-12 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:
>
> ```text
> Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, DEC-055 before grill session 8 amended it, and DEC-057 waits for its grade, so every decision a row cites is in links, with RISK-001.
> ```
>
> becomes:
>
> ```text
> Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, DEC-055 before grill session 8 amended it, and are in links, with RISK-001. DEC-057, behind D59, is at draft, graded none; it joins links once it passes its own grade, as DEC-048 to DEC-056 did.
> ```
>
> ### MV-16, the D59 lines
>
> Edit 1 of MV-16 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:
>
> ```text
> the Links line and links name DEC-057, waiting for its grade,
> ```
>
> becomes:
>
> ```text
> the Links line says DEC-057 joins links once it passes its own grade,
> ```
>
> Edit 2 of MV-16 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:
>
> ```text
> RUN-2026-12-22-24, second round, for Sam Rivera's yes.
> ```
>
> becomes:
>
> ```text
> RUN-2026-12-22-24, second round, on Sam Rivera's yes, with the Links line on Sam Rivera's change to MV-12, applied in Sam Rivera's words.
> ```
>
> ## Not settled here
>
> - When DEC-057 passes its grade, `links` gain it, the Links line drops its waiting sentence, and a new line goes in the log. Bring that to me then.
> - The header says session 8 was "applied on Sam Rivera's yes and not yet confirmed". Once my confirmation of session 8 is applied, that clause is no longer true. Please draft it after, with the Baseline if it needs the same.
