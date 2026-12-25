---
id: RUN-2027-03-11-1-outputs
type: run
title: Outputs of RUN-2027-03-11-1
status: draft
station: model
owner: Sam Rivera
links: [MOD-002, PRD-002]
sources: [models/MOD-002-calendar-closes-for-solo-guides.md, prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-03-11
graded: none
light: green
---

# Outputs of RUN-2027-03-11-1

## Written

- MOD-002: `models/MOD-002-calendar-closes-for-solo-guides.md`, seven invariants and seven open rows.
- Track record: one row for each break, R1 to R7.

## Grade

None. The model goes to a grader once every row cites a decision.

## Waiting for Sam Rivera, by 17 March 2027

R1 to R7, before the engineering lead prices rules 24 to 28 on 19 March. PRD-002 should not be approved while they are open. `grill-me` can put them one at a time.

Three of them met Sam Rivera before, under PRD-001. Those answers do not bind release 1:

- R1: DEC-048 kept a moved departure closed until a read works. The recommendation is the same.
- R5 and R7: DEC-029 counted each close once, and DEC-032 called a close needless only if no firm time held it. R7's recommendation is the same; neither met copied bookings.

## Seen and not raised

- Rule 5 keeps a start and an end. To follow rule 12, an all-day time must be kept as a date, not turned into a moment. Rule 12 already asks for that, so it is a note for the build.
- Two checkouts for one last seat are today's payment flow, which this release leaves alone.

## Not done

PRD-002 does not link MOD-002 yet, because it was being graded during this run.
