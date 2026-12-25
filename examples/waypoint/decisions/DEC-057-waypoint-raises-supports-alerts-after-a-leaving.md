---
id: DEC-057
type: decision
title: Waypoint raises support's alerts after a leaving
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-043, DEC-044, DEC-046]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-043-balance-after-a-leaving.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md, factory/runs/RUN-2026-12-22-22/sam-review.md, prds/PRD-001-grill.md]
evidence: 0.62
updated: 2026-12-22
graded: pass
light: amber
---

# Waypoint raises support's alerts after a leaving

## Decision

When rule 11 closes a departure and no guide is named, Waypoint raises both of support's alerts: three working days before a balance on the departure falls due (D43), and seven days before the departure starts (D46). Support's guidance covers what support does with each alert, not the alert itself.

Decided by Sam Rivera, 2026-12-22, in writing on STORY-024 OQ1 (`factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-5), recorded in PRD-001's grill session 8, G69, who and where. Carried in PRD-001 D59 and the Dependencies line, and in STORY-024. It says who raises the alert of `decisions/DEC-043-balance-after-a-leaving.md` and the seven-day step of `decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md`, and the alert shows the told mark of `decisions/DEC-044-booked-travellers-told-of-a-leaving.md`; it changes none of them.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- An alert reads what Waypoint already holds, whether a guide is named, a balance date and a start date, so it stores nothing new from a calendar and changes no booking or payment step; the floor holds. [I]
- Rule 17 reads: "If no guide is named three working days before a balance on such a departure falls due, support is alerted". [E: prds/PRD-001-guide-calendar-sync.md]
- D46 reads: "Seven days before a departure still closed under rule 11 starts, support asks the office to name a guide or cancel with a full refund". [E: prds/PRD-001-guide-calendar-sync.md]
- Sam Rivera's review of the story re-cut quotes the Dependencies line as it stood before G69: "the alert before a balance date and seven days before a start". [E: factory/runs/RUN-2026-12-22-22/sam-review.md] The re-cut read that line and rule 17 as two answers to who raises the alerts, so the fix was put to Sam Rivera as S8-11. [E: prds/PRD-001-grill.md] The re-cut's own reading is in `factory/runs/RUN-2026-12-22-22/sam-round-1.md`.
- Sam Rivera's answer notes that "the told mark is built in Waypoint too (STORY-023)". [E: factory/runs/RUN-2026-12-22-22/sam-review.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Waypoint raises both alerts, and STORY-024 stays in the build | A smaller build: one more story to build and run before the pilot [I] |
| B | Support's own process raises them, and STORY-024 drops to a line in support's guidance | Alerts support can act on: support cannot see that a departure has no guide named unless Waypoint tells it [I] |

## The choice

Option A. The round put it as an owner call, with no recommended answer. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-5: "Waypoint raises both alerts. Support cannot see that a departure has no guide named unless Waypoint tells it, and a traveller should not pay a balance, or turn up, for a trip nobody leads. The Dependencies line covers what support does with an alert, its guidance, not the alert itself." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before R1-5, rule 17 said "support is alerted" without saying by whom, and the Dependencies line listed "the alert before a balance date and seven days before a start" among support's guidance and alerts; STORY-024 OQ1 asked which. [E: factory/runs/RUN-2026-12-22-22/sam-review.md] |
| Trade-off | Waypoint builds and runs both alerts, so STORY-024 stays in the build; support's guidance covers only what it does with each. [I] |
| Confidence | Low (0.4), no higher than DEC-043 (0.4), whose alert it raises, DEC-046 (0.4), whose seven-day step it raises, or DEC-044 (0.4), whose told mark it shows. Support's answers at the week-six read would lower it, or raise it no higher than those allow. [I] |
| Check date | 2027-06-30: at the week-six read, Sam Rivera asks support whether each departure a leaving closed with no guide named raised its alert three working days before a balance date and seven days before its start, and whether support acted on each. |

## Change log

- 2026-12-22: Context and Baseline: each `[E]` label rests on Sam Rivera's review in RUN-2026-12-22-22 and the grill record, not on that run's round file, which a grade may not read; the re-cut's reading stays as a pointer. From the grade of session 8 in RUN-2026-12-22-25, finding 5, drafted in RUN-2026-12-22-23, round 3, on Sam Rivera's yes. The call is unchanged.
- 2026-12-22: written in RUN-2026-12-22-23 from PRD-001's grill session 8, G69, as a root decision of PRD-001 (D59), from STORY-024 OQ1 and Sam Rivera's ruling R1-5 in RUN-2026-12-22-22, on Sam Rivera's yes.
