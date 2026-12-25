---
id: DEC-049
type: decision
title: A closure two pilot guides make joins each guide's count
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-005, DEC-017, DEC-029, DEC-032]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts.md]
evidence: 0.46
updated: 2026-12-22
graded: pass
light: amber
---

# A closure two pilot guides make joins each guide's count

## Decision

When the busy times of two pilot guides close one outfitter departure that names both, the one closure joins the first count of each pilot guide whose time closed it. It carries one mark, so one guide's firm time marks it for both, and when it ends it joins the second count of each of those guides only if no firm time, from either, held it.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R11 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G58, knock-on effects. Carried in PRD-001 D51. No rule line changes: rule 14 already counts per pilot guide and keeps one mark on each closure, as Sam Rivera said.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- Rule 14 begins: "During the pilot, Waypoint keeps two counts for each pilot guide, and no times" [E: prds/PRD-001-guide-calendar-sync.md]
- Rule 14 knows a firm time held a closure "from one mark it keeps on each closure while the closure lasts, with no time" [E: prds/PRD-001-guide-calendar-sync.md]
- That a departure can name two guides rests on row 9's wording alone, as RISK-001 R28 notes. [E: prds/RISK-001-guide-calendar-sync.md]
- DEC-002 criterion 4, the hard floor, reads in part: "the option reads only busy and free times, never event titles or attendees" [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The one mark holds no time and nothing new is stored, so the floor and Q2's brief are as they were. [I]
- The Goals row sums the second count over the first across the pilot guides, so a closure two guides make counts once for each. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The closure joins the first count of each pilot guide whose busy time closed it, with one shared mark | A sum across guides that counts each departure once [I] |
| B | It joins the counts of the guide who leads it only | The other guide's times, which go uncounted [I] |
| C | A closure and a mark per guide, judged on that guide's times alone | Rule 14's open to new bookings, since the second guide's closure starts on a departure already closed [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: the closure joins each pilot guide's first count whose time closed it, with one shared mark". And, for grill session 5: "A closure made by two pilot guides' times joins the first count of each guide whose time closed it. It carries one mark, so one guide's firm time marks it for both." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G58, rule 14 counted per pilot guide and once per closure, and said nothing of a closure two pilot guides' times make. [E: prds/PRD-001-guide-calendar-sync.md] |
| Trade-off | The Goals row's sum across pilot guides counts a closure two guides make once for each. [I] |
| Confidence | Low (0.4), no higher than DEC-017 (0.4), whose row 9 lets a departure name two guides, or DEC-005 (0.4), whose D4 makes a named guide's busy time close it; DEC-029 (0.5), whose count per closure it reads for each guide, and DEC-032 (0.5), whose one mark it shares, hold above it. Sam Rivera gave D26 (DEC-029) as its floor at R11 and missed DEC-017 and DEC-005. Q11's read of the pilot outfitter accounts, then the offices' answers at the week-six read, would lower it, or raise it no higher than DEC-017 and DEC-005 allow. [I] |
| Check date | 2027-06-30: at the week-six read, Sam Rivera asks each pilot outfitter's office whether any of its departures named two pilot guides and was closed by their busy times; the counts hold no departure, so they cannot show the case. |

## Change log

- 2026-12-22: Status, Confidence and links: low (0.4), no higher than DEC-017 or DEC-005, each 0.4, on which its two-guide case rests, from RUN-2026-12-22-10, finding 1; DEC-005 and DEC-017 join links; round 2 of RUN-2026-12-22-9, on Sam Rivera's change to S5-15, applied in Sam Rivera's words.
- 2026-12-22: applied in RUN-2026-12-22-9 on Sam Rivera's yes, with the full stop in The choice on Sam Rivera's change to S5-2, applied in Sam Rivera's words; "To be carried in" now reads "Carried in".
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G58, as a root decision of PRD-001 (D51), from MOD-001 R11 and Sam Rivera's answer in RUN-2026-12-22-8.
