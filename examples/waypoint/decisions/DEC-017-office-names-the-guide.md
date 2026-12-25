---
id: DEC-017
type: decision
title: The office changes the guide named on a departure
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-7/pending-changes.md]
evidence: 0.30
updated: 2026-12-20
graded: pass
light: green
---

# The office changes the guide named on a departure

## Decision

The outfitter account, by whoever holds its login, changes the guide named on a departure, as rows 3, 6 and 7 of who may change it do; a guide on the account who tries is refused.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G15, who and where. Carried in PRD-001 D15 and who may change it, the row for changing the guide named on a departure.

Status: held · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- D2 added no new role, and the office already makes the per-departure choice and ties feeds to guides. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The outfitter account, by whoever holds its login; a guide who tries is refused | A guide cannot hand a departure to a colleague themselves [I] |
| B | The office, or the named guide handing it to a colleague | A guide could move a departure the office has planned [I] |
| C | Any guide on the account | The same, for every guide [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-7/grill-transcript.md`: "G15: A. The outfitter account, by whoever holds its login, changes the guide named on a departure, as rows 3, 6 and 7 do; a guide on the account who tries is refused. Queue the changes, before and after, with the next question; don't apply them until I've seen them." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G15, the who may change it table ended with the row "Record that a guide has left an outfitter account". [E: factory/runs/RUN-2026-12-20-7/pending-changes.md] None of its rows covered the guide named on a departure. [I] |
| Trade-off | A guide cannot hand a departure to a colleague; the office does it. [I] |
| Confidence | Low (0.4), no higher than DEC-003 (0.4), whose no-new-role rule it follows. [I] |
| Check date | 2027-02-26: the two pilot outfitters' answers under PRD-001 Q10, whether their guides have logins, which decides who meets the refusal. |

## Change log

- 2026-12-20: written in RUN-2026-12-20-7 from grill session 1, G15, as a root decision of PRD-001 (D15).
