---
id: DEC-021
type: decision
title: A guide is named only where their qualification fits the trip
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-014, DEC-017, DEC-036, DEC-039, DEC-040]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, prds/RISK-001-guide-calendar-sync.md, signals/2026-11-18-guide-interviews.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
evidence: 0.38
updated: 2026-12-22
graded: pass
light: amber
---

# A guide is named only where their qualification fits the trip

## Decision

On an outfitter account, a guide can be named on a departure only if their qualification, as Waypoint checks it at sign-up and every year, covers the trip's activity. An office that names a guide whose qualification does not cover it is refused with the reason, and the departure stays as it was. Whether Waypoint's sign-up records hold which activities each qualification covers is open (PRD-001 Q11); if they do not, the check cannot run and this comes back to Sam Rivera before the pilot.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G18, safety. Carried in PRD-001 D18, rule 15, row 9 of who may change it, Risks (Safety) and Q11. Grill session 4 widened it: a guide with no qualification on record is refused too (`decisions/DEC-039-no-qualification-on-record-is-refused.md`), so is an award that expires before the departure ends if the records hold expiry (`decisions/DEC-040-award-scope-and-expiry.md`), and no outfitter account joins the pilot until rule 15's check can run or D18 is decided again in writing (`decisions/DEC-036-q11-gates-outfitter-accounts-in-the-pilot.md`).

Status: held, open: Q11 · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- RISK-001 R2 rates the harm high: a departure can run with a guide not qualified for its activity, after a leaving closes it and the reminder presses the office to name someone. [E: prds/RISK-001-guide-calendar-sync.md]
- One office manager interviewed keeps qualification records for all 11 of the outfitter's guides. [E: signals/2026-11-18-guide-interviews.md]
- The strategy keeps a check of each guide's qualification and insurance at sign-up and every year, a line it labels as an assumption, so this file does not rest on it as evidence. [I]
- The office names the guide on a departure (PRD-001 D15, `decisions/DEC-017-office-names-the-guide.md`). [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Check, and refuse a mismatch with the reason | Covers every naming, not only after a leaving, a step calendar sync did not change; assumes the records hold the activities [A] |
| B | Check and warn; the office may confirm anyway | A mismatch still goes through under the pressure rule 11 adds [I] |
| C | No check; the risk accepted, dated, and offices' reassigning read in the pilot | RISK-001 R2 keeps no control [I] |

## The choice

Option A, adapted. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "A, refuse it. One thing: I don't know that our sign-up records say which activities each qualification covers. Make that an open question, mine, answered from the sign-up records before the pilot starts. If the records don't hold it, the check can't run and we come back to this." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G18, row 9's last cell read: "A guide on the account who tries sees "Only your office can change who leads this departure." and the departure stays as it was". [E: factory/runs/RUN-2026-12-20-25/questions.md] Nothing checked the named guide's qualification against the trip. [I] |
| Trade-off | The check covers every naming on an outfitter account, and rests on records no file describes (Q11). [I] |
| Confidence | Low (0.4), no higher than DEC-017 (0.4), whose action it limits, and Q11 (0.4), on which the check depends. The sign-up records' answer to Q11 would lower it, or raise it no higher than DEC-017 allows, or send it back. [I] |
| Check date | 2027-02-26, Q11's date since grill session 4 (PRD-001 D36): Q11 answered from the sign-up records, before any outfitter account joins the pilot. |

## Change log

- 2026-12-22: the Confidence says the sign-up records' answer to Q11 would lower it, or raise it no higher than DEC-017 allows (the sweep after Sam Rivera's mover changes); RUN-2026-12-22-3, round 2, on Sam Rivera's yes.
- 2026-12-22: the line of 2026-12-21 from grill session 4 reads as applied (from the sweep); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
- 2026-12-21: grill session 4, RUN-2026-12-21-15, on Sam Rivera's change to S4-39, applied in Sam Rivera's words: the check date moves from 2027-05-12 to 2027-02-26, Q11's new date (PRD-001 D36); the Decision names DEC-036, DEC-039 and DEC-040, which widen it, and they join links. Graded none until its re-grade.
- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G18, as a root decision of PRD-001 (D18). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
