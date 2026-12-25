---
id: DEC-027
type: decision
title: Rule 1's start and end keep the form the feed gives
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-012, DEC-019]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
evidence: 0.4
updated: 2026-12-21
graded: pass
light: amber
---

# Rule 1's start and end keep the form the feed gives

## Decision

Rule 1's start and end of each busy time are kept in the form the feed gives them: a moment, a clock time with no time zone, or a date for an all-day time. A time zone the feed names is used to fix the moment and is not kept. Rule 1 says so in a new second sentence, and its first sentence stays word for word.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G24, edges. Carried in PRD-001 D24 and rule 1.

Status: held · confidence medium (0.5) · check date 2027-02-26

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-002-C7 reads, word for word: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- One all-day time on one date covers different moments for departures in different time zones, so D11 and D17 cannot be applied unless the read keeps whether a start is a moment, a clock time with no zone, or a date. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Yes, recorded as a decision only; rule 1's words stay | A tester reads rule 1 alone and does not see it [I] |
| B | Yes, and rule 1 says so in a new second sentence; its first sentence stays word for word | Rule 1 grows a sentence [I] |
| C | Leave it | A strict tester could fail a build for keeping an all-day mark [I] |

## The choice

Option B. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "B." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G24, rule 1 read: "1. Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports." [E: factory/runs/RUN-2026-12-20-25/questions.md] |
| Trade-off | Rule 1 grows a sentence, and changes again if the adviser (Q2) reads a time zone as a location. [I] |
| Confidence | Medium (0.5), no higher than DEC-012 and DEC-019 (each 0.5), which need the form, or Q2 (0.5). The adviser's answer (Q2) would raise or lower it. [I] |
| Check date | 2027-02-26: the data protection adviser's review of the shape PRD-001 scopes (the register row and the Rules stage; Q2), read for whether rule 1's second sentence, the form each start and end is kept in, holds anything the law reads as a location. |

## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it, and the Check date names the adviser's review of rule 1's form (R7-17).
- 2026-12-21: Decision's last sentence and option B's What it means cell add that rule 1's first sentence stays word for word, in Sam Rivera's words from the review in RUN-2026-12-20-25: option B was chosen in full.
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G24, as a root decision of PRD-001 (D24). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
