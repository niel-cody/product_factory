---
id: DEC-029
type: decision
title: The first count adds one per departure going from open to closed
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-008]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-008-tentative-and-all-day-times-close.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
evidence: 0.4
updated: 2026-12-21
graded: pass
light: amber
---

# The first count adds one per departure going from open to closed

## Decision

Rule 14's first count adds one each time a departure open to new bookings closes because a busy time now overlaps it, however many busy times close it at once. One read that brings two busy times over two departures adds two, not four.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G26, edges, overruling the recommended answer. The answer raised G30 to G32, settled in `decisions/DEC-031-moved-time-starts-no-new-closure.md` and `decisions/DEC-032-one-mark-on-each-closure.md`. Carried in PRD-001 D26 and rule 14.

Status: held · confidence medium (0.5) · check date 2027-06-30

## Context

- DEC-002-C7 reads, word for word: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-008 sets the pilot's one-in-ten trigger: "The pilot counts closures from tentative times that never firmed up, and above one in ten rule 2 is looked at again." [E: decisions/DEC-008-tentative-and-all-day-times-close.md]
- Counted per busy time, a guide with a standing busy time adds a closure with every tentative time on top of it, which pulls the share down. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | One per busy time on each departure | A standing busy time lowers the share with every tentative time on top of it [I] |
| B | One per departure going from open to closed | Rule 14's first sentence changes, and the second count needs a new meaning (G31) [I] |
| C | Leave it | Two builds compute different shares against the one-in-ten trigger [I] |

## The choice

Option B, overruling the recommended A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "B, not A. The one-in-ten share is about departures we close that didn't need closing. Count a departure once when it goes from open to closed. A standing busy time shouldn't pull the share down every time a tentative one lands on top of it." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G26, rule 14's first sentence read: "During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a busy time closes a departure; and the closures from tentative times that never firmed up." [E: factory/runs/RUN-2026-12-20-25/questions.md] |
| Trade-off | The count needs to know whether a departure was open before the read, and a busy time landing on a departure already closed, by hand or by a leaving, adds nothing. [I] |
| Confidence | Medium (0.5), no higher than DEC-008 (0.5), whose trigger is read on it. The two pilot counts at week six would raise or lower it. [I] |
| Check date | 2027-06-30: the week-six read of the two pilot counts (PRD-001 Goals, the tentative row). |

## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it (R7-22).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G26, as a root decision of PRD-001 (D26). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
