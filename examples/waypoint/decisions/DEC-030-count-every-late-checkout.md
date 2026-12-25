---
id: DEC-030
type: decision
title: Booking records count every checkout completed after a close
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-007, DEC-024, DEC-034, DEC-035, DEC-052]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, context/glossary.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-034-checkout-completes-at-an-edits-close.md, decisions/DEC-035-late-booking-shown-on-the-office-list.md, decisions/DEC-052-checkout-completes-at-a-switchs-close.md]
evidence: 0.45
updated: 2026-12-22
graded: pass
light: amber
---

# Booking records count every checkout completed after a close

## Decision

A clash is rule 4's meaning: a booking or a held seat on a departure that a busy time from a connected feed overlaps; after a guide leaves, a held seat on a departure rule 11 closes is a clash too (`decisions/DEC-024-held-seat-refused-at-close.md`), and so is a booking a checkout under way completes after that close, marked as made after it (`decisions/DEC-035-late-booking-shown-on-the-office-list.md`). A clash is counted as a double-booking only if the guide cancels the booking for the reason "already booked elsewhere". Waypoint's own booking records count every checkout that completed after its departure closed on a read, an edit or the office's switch to close (`decisions/DEC-034-checkout-completes-at-an-edits-close.md`, `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`), whether or not it became a double-booking; support's record keeps those that did. The glossary gains a Clash row, and "clash" leaves the Double-booking row's heard words.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G28, words and measure. Carried in PRD-001 D28, Dependencies and the glossary.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002-C9 reads, word for word: "In the pilot, record where the other sale was made for every double-booking among pilot guides, so a miss on the stop signal can be told apart from a read that works on the reach it has". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-007 counts mid-checkout clashes in support's pilot record, to show how often the window bites. [E: decisions/DEC-007-checkout-under-way-completes.md]
- The funnel counts a double-booking only when a guide cancels for the reason "already booked elsewhere". [E: context/glossary.md]
- So support's record misses a mid-checkout clash a guide settles without cancelling. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Clash is rule 4's meaning; the glossary gains a Clash row; D6's count stays support's record | The count misses clashes a guide settles without cancelling [I] |
| B | As A, and booking records count every checkout that completed after a read closed its departure | Assumes booking records keep when a read closed each departure [A] |
| C | Leave it | A shown clash and a counted double-booking share a word [I] |

## The choice

Option B. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "B." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G28, Dependencies' line on where the other sale was made ended: "Makes the diagnostic row measurable and counts overruns and mid-checkout clashes." [E: factory/runs/RUN-2026-12-20-25/questions.md] |
| Trade-off | It assumes booking records keep when a read, an edit or the office's switch to close closed each departure, which PRD-001 Q12 asks. [A] |
| Confidence | Low (0.4), no higher than PRD-001 Q12 (0.4), which asks the booking records assumption it rests on, DEC-024 (0.4), whose held-seat clash its Decision carries, or DEC-035 (0.4), whose late-booking clash its Decision carries; DEC-034 (0.4) and DEC-052 (0.4), whose edit and switch closes its count takes, name this decision as their own cap, so they add no cap here; DEC-007's own reason holds at 0.6. Q12's answer by 2027-02-26 would lower it, or raise it no higher than DEC-024 and DEC-035 allow, or, if the records must be built first, leave it until they are. [I] |
| Check date | 2027-06-30: the pilot's count of checkouts completed after a read, an edit or the office's switch to close closed their departure, read against support's count of mid-checkout double-bookings. |

## Change log

- 2026-12-22: Trade-off and Check date name a read's, an edit's or the office's switch's close, as the Decision and PRD-001 Q12 do (finding 3); `sources` lists the four decisions the Decision cites; the track record gains a row of this date for the call G61 widened (finding 1); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.
- 2026-12-22: Decision and Confidence: the count takes the office's switch to close too (PRD-001 D54), from grill session 5, G61, round 2 of RUN-2026-12-22-9, on Sam Rivera's yes; DEC-052 joins links. Graded none until its re-grade.
- 2026-12-22: the Confidence names DEC-035 beside DEC-024, says why DEC-034, which names this decision as its cap, adds no cap here, and Q12's answer would lower it, or raise it no higher than DEC-024 and DEC-035 allow (finding 1); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-7, on Sam Rivera's change to RF-17, applied in Sam Rivera's words.
- 2026-12-22: the line of 2026-12-21 from grill session 4 reads as applied (from the sweep; this file is in neither set); RUN-2026-12-22-3, after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes.
- 2026-12-21: Decision: the count takes an edit's close too (PRD-001 D34), and a booking completed after a leaving's close is a clash, marked as made after it (PRD-001 D35), from grill session 4, G34 and G35, RUN-2026-12-21-15, on Sam Rivera's yes; DEC-034 and DEC-035 join links. Graded none until its re-grade.
- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence and status line go to low (0.4), no higher than PRD-001 Q12 and DEC-024 (R7-24).
- 2026-12-21: Trade-off: the assumption about booking records cites PRD-001 Q12, which asks it, as Sam Rivera decided in the second review in RUN-2026-12-20-25.
- 2026-12-21: Decision's first two sentences in Sam Rivera's words from the review in RUN-2026-12-20-25: a held seat on a departure rule 11 closes is a clash too, and a clash is counted as a double-booking only if the guide cancels the booking for that reason. DEC-024 joins links.
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G28, as a root decision of PRD-001 (D28). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
