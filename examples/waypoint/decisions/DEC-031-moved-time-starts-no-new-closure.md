---
id: DEC-031
type: decision
title: A busy time that moves within its departure starts no new closure
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-008, DEC-020, DEC-029]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-020-prd-001-story-rulings.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions-2.md]
evidence: 0.44
updated: 2026-12-21
graded: pass
light: amber
---

# A busy time that moves within its departure starts no new closure

## Decision

A busy time that moves but still overlaps a departure it closed starts no new closure in rule 14's first count. DEC-020 call 28 is narrowed, not reversed: a moved tentative time counts again only where it closes a departure that was open.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G30, states and timing, after the G26 answer (`decisions/DEC-029-count-a-departure-once.md`) clashed with call 28. Carried in PRD-001 D30, rule 14 and a note on call 28's row in DEC-020.

Status: held · confidence medium (0.5) · check date 2027-06-30

## Context

- DEC-002-C7 reads, word for word: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-020 call 28, Sam Rivera's answer: "Yes, a moved tentative time that closes a departure counts again." [E: decisions/DEC-020-prd-001-story-rulings.md]
- Under the G26 answer, a time that moves but stays over the departure it closed never takes that departure from open to closed. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | G26 stands; call 28 holds only where the moved time closes a departure that was open | STORY-019 E7 and the Goals note on a moved time change [I] |
| B | Call 28 stands as an exception; a moved tentative time counts again even where the departure stays closed | Puts back the per-time count G26 removed [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "A. A hold that shifts half an hour is the same hold." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G30, STORY-019 E7 counted a tentative time moved from 10:00 to 11:00 to 10:30 to 11:30 on a 09:00 to 13:00 departure once in each count, by call 28. [E: factory/runs/RUN-2026-12-20-25/questions-2.md] |
| Trade-off | A time that moves off a departure and onto another that was open still counts in both, so the share can read high. [I] |
| Confidence | Medium (0.5), no higher than DEC-029 (0.5), on which it rests, or DEC-020 (0.5), which it narrows. The two pilot counts at week six would raise or lower it. [I] |
| Check date | 2027-06-30: the week-six read of the two pilot counts. |

## Change log

- 2026-12-21: graded pass, amber, in RUN-2026-12-21-12 with one minor here: the trade-off's "a little high" had no source for its size, so "a little" is dropped, matching PRD-001's Goals note. Evidence share unchanged. No claim or label changed.
- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it (R7-26).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G30, as a root decision of PRD-001 (D30). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
