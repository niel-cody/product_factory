---
id: RUN-2026-12-22-24-review-2
type: run
title: Sam Rivera's answers on round 2 of MOD-001 after grill session 8
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-24-round-2, RUN-2026-12-22-24-drafts-2, RUN-2026-12-22-24-review, MOD-001, PRD-001, DEC-057]
sources: [factory/runs/RUN-2026-12-22-24/sam-round-2.md, factory/runs/RUN-2026-12-22-24/drafts-2.md, factory/runs/RUN-2026-12-22-24/sam-review.md, factory/runs/RUN-2026-12-22-16/sam-round-1.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on round 2 of MOD-001 after grill session 8

Question 1: no. DEC-057 waits for its grade before it joins links. Question 2: yes, keep the Events row. MV-10, MV-11, MV-13, MV-14 and MV-15 are a yes. MV-12 edit 1 is a no. MV-12 edit 2 and MV-16 are changes, below.

## How I checked

- **Befores.** All 11 match once in MOD-001 as it stands now.
- **Copy.** I applied all 11 edits to a copy, then my answers on a second copy. On both, the workspace check raises only the 4 grade problems the real tree has, for DEC-055 and DEC-057, and 9 links to folders outside the copy. With my answers, `--stale` lists nothing on MOD-001. MV-16's waiting line was the one it listed before. `--hedges` and `--movers` list nothing.
- **Share.** With or without my answers, MOD-001 is 322 cited, 120 inferred and 5 assumed, 0.72, as MV-16 says.
- **Pairs.** 132 items against 10 invariants make 1320 pairs. 368 checked and 952 left out make 1320. The 2 new pairs are INV-4 and INV-5 against D59. D43 and D46 are checked against those two as well.
- **D59.** The INV-4 and INV-5 rows and the Events row match D59 in PRD-001 as I said yes to it in S8-11: three working days before a balance falls due, and seven days before the start. An alert opens and closes nothing, so both rows hold and the Events row moves no invariant.
- **MV-16.** It keeps every word of my MV-8 line. Only the count at its end moves, from 319 and 116 to 322 and 120.

## The questions

| # | Answer |
|---|---|
| 1 | No. Cite D59 with DEC-057 in the rows, as now, and link DEC-057 once it passes its grade. On my copy the link raises no new problem today, since PRD-001 already holds DEC-057 to its grade. But this model has always waited. DEC-048 to DEC-056 were cited in rows and walks while at draft and joined links only once each passed (MW-20 of RUN-2026-12-22-16). I keep that course. The Links line must then say so plainly. See MV-12 below. |
| 2 | Yes, keep it. D59 makes the alert Waypoint's own. The table should name it, and the row says it moves nothing. |

## The items

| Item | Answer |
|---|---|
| MV-10 | Yes. |
| MV-11 | Yes. |
| MV-12 | Edit 1: no. `links` stay as they are. Edit 2: change, below. |
| MV-13 | Yes. |
| MV-14 | Yes, all 4 edits. |
| MV-15 | Yes. |
| MV-16 | Change, below: two edits, for question 1 and for my answer. |

## Changes, with full text

### MV-12, the Links line

DEC-057 stays out of `links` until its grade. The line must still be true, since the D59 rows cite DEC-057. [I]

Edit 2 of MV-12 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, DEC-055 before grill session 8 amended it, and DEC-057 waits for its grade, so every decision a row cites is in links, with RISK-001.
```

becomes:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, DEC-055 before grill session 8 amended it, and are in links, with RISK-001. DEC-057, behind D59, is at draft, graded none; it joins links once it passes its own grade, as DEC-048 to DEC-056 did.
```

### MV-16, the D59 lines

Edit 1 of MV-16 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
the Links line and links name DEC-057, waiting for its grade,
```

becomes:

```text
the Links line says DEC-057 joins links once it passes its own grade,
```

Edit 2 of MV-16 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
RUN-2026-12-22-24, second round, for Sam Rivera's yes.
```

becomes:

```text
RUN-2026-12-22-24, second round, on Sam Rivera's yes, with the Links line on Sam Rivera's change to MV-12, applied in Sam Rivera's words.
```

## Not settled here

- When DEC-057 passes its grade, `links` gain it, the Links line drops its waiting sentence, and a new line goes in the log. Bring that to me then.
- The header says session 8 was "applied on Sam Rivera's yes and not yet confirmed". Once my confirmation of session 8 is applied, that clause is no longer true. Please draft it after, with the Baseline if it needs the same.
