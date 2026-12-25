---
id: RUN-2026-12-22-23-round-3
type: run
title: For Sam Rivera, round 3, PRD-001 grill session 8
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-23-drafts-3, RUN-2026-12-22-23-transcript, RUN-2026-12-22-25-grade, PRD-001, PRD-001-grill, DEC-055, DEC-057]
sources: [factory/runs/RUN-2026-12-22-23/sam-review-4.md, factory/runs/RUN-2026-12-22-23/drafts-3.md, factory/runs/RUN-2026-12-22-25/grader.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-23/sam-review.md, factory/runs/RUN-2026-12-22-23/sam-review-2.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md]
updated: 2026-12-22
graded: none
light: amber
---

# For Sam Rivera, round 3, PRD-001 grill session 8

The grade of session 8 failed it, red: one major, that G68 is in no PRD-001 decision, and four minors on the grill record, DEC-055 and DEC-057 (`factory/runs/RUN-2026-12-22-25/grader.md`, Findings). `drafts-3.md` in this folder holds every line the fixes change, with exact befores and afters: 20 edits, counted with a command. Nothing is applied until you answer. A yes to an item is a yes to exactly its lines. A change you make comes back to you before it is applied.

| Item | Finding | What it does | Your answer |
|---|---|---|---|
| S8-15 · **Amber** | 1, major | PRD-001: D57 records G68. G68 was answered and taken, but no entry in Decisions records it; D57's Who and when stops at G67. A sentence records G68 with your answer, as G66 is recorded in the same line. No rule changes: rule 14's tester line already carries G68. PRD-001 stays approved with exactly these lines if you say yes. | Yes. G68 belongs in D57, as G66 does. PRD-001 stays approved with exactly these lines. |
| S8-16 | 1, major | Grill record: G68 names PRD-001 D57. G68's row and its Decisions reached line end with D57, the decision S8-15 records it in. The workspace check now fails G68's row, which names no decision number; this clears it. | Yes. |
| S8-17 | 2 | Grill record: G69 and G70 read owner call. prd-to-stories put G69 and G70 to you as owner calls, with no recommendation, so their outcome is `owner call`, which the grill record's rules now allow. No line under the table and no log-correction entry are needed, as the rule now names the outcome. The workspace check now fails both rows for "decided"; this clears them. | Yes. Both were my own calls, put with no recommendation. |
| S8-18 | 3 | Grill record: session 8 names its second lens walk. The header names only the first walk, and Decisions reached lists only its cases. The second walk, over G69 and G70, settled four cases from sources, which go on the record; Not settled here gains the three things G69 and G70 hand on, as your review in `sam-review-2.md` names them. | Change, below: the first case reads as if the guide sends the alert. The rest is a yes. |
| S8-19 | 4 | DEC-055: G67's options in the table. The table holds only G64's options, so G67's "A" reads as the table's A, the opposite call. G67's two options are added as their own rows, with what each gives up as D57's Turned down and session 8's transcript have it, and The choice points at G67 A. DEC-055's call does not change, so it stays graded none for its re-grade, with no new track-record row. | Yes. |
| S8-20 | 5 | DEC-057: Context and Baseline rest on a file anyone may read. Both `[E]` labels cited RUN-2026-12-22-22's round file, which a grader may not read. Each now rests on your review in that run, which quotes both lines, and on the grill record for the S8-11 step; the re-cut's own reading stays as a pointer to the round, with no label. `sources` swaps the round file for the grill record. The call does not change, so DEC-057 stays graded none for its grade. | Yes. |
| S8-21 | all | Session 8's fresh confirmation. After S8-15 to S8-20 are applied, you read session 8 top to bottom on the real file again, and confirm it in your own words, below the first confirmation, which stays. | Left for the apply. |

S8-15 changes approved PRD-001 as an amend-approved-artifact, so it stays approved with exactly its lines. S8-16, S8-17, S8-18 and S8-21 change the grill record, so session 8 needs your fresh confirmation, S8-21, once the rest is applied; the first confirmation stays above it.

## Sam Rivera's answers, word for word

From `factory/runs/RUN-2026-12-22-23/sam-review-4.md`, recorded in the table above and here. [E: factory/runs/RUN-2026-12-22-23/sam-review-4.md]

> S8-15 to S8-17, S8-19 and S8-20 are a yes. S8-18 is a change, below. S8-21 waits for the apply. PRD-001 stays approved with exactly S8-15's lines.

The change, word for word:

> ### S8-18, the first case of the walk over G69 and G70
>
> Waypoint raises the alerts (D59), not the guide. The case is that no alert goes once a guide is named. [E: prds/PRD-001-guide-calendar-sync.md]
>
> Edit 2 of S8-18 (`prds/PRD-001-grill.md`). In the drafted after, this text, matched once:
>
> ```text
> a guide named before an alert falls due sends neither alert, as rule 17's steps run only while no guide is named (rule 17, PRD-001 D59);
> ```
>
> becomes:
>
> ```text
> when a guide is named before an alert falls due, neither alert goes, as rule 17's steps run only while no guide is named (rule 17, PRD-001 D59);
> ```

What Sam Rivera leaves open, word for word:

> **Not settled here**
>
> - Session 9's drafts in `factory/runs/RUN-2026-12-22-26/drafts.md` were made before this round, and two of them clash with it.
>   - S9-13 puts session 9 straight after session 8's first confirmation. S8-21 adds the fresh confirmation below that line, so session 9 would split session 8's two confirmations. S9-13's first before must become the fresh confirmation, once it is applied.
>   - S9-11's share line says 123 cited. With S8-15 in first, PRD-001 has 124 cited, 116 inferred and 11 assumed after session 9. That is still 0.49, but the line must say 124.
> - Both must be redrafted before session 9 is applied.

## Applied

S8-15 to S8-20 were applied to the real files on 2026-12-22: the yeses as drafted, and S8-18's second edit in Sam Rivera's words above, each before matched once first. 19 edits, as `drafts-3.md` counts them less S8-21's one. S8-21, the fresh confirmation, waits: it is put again as its own item in `factory/runs/RUN-2026-12-22-26/sam-round-2.md`, with S9-14 after it. [E: factory/runs/RUN-2026-12-22-23/audit.md]
