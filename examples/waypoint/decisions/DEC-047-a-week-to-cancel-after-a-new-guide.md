---
id: DEC-047
type: decision
title: A week to cancel in full after a new guide is named
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-014, DEC-043, DEC-045]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-15/sam-review.md, context/glossary.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, factory/runs/RUN-2026-12-21-15/sam-review-2.md, factory/runs/RUN-2026-12-21-15/drafts.md]
evidence: 0.45
updated: 2026-12-22
graded: pass
light: amber
---

# A week to cancel in full after a new guide is named

## Decision

Once the office names a new guide on a departure closed under rule 11, a booked traveller who cancels within seven days of being told of the new guide gets a full refund of what they paid Waypoint on request. The week is not cut short by the balance date. A balance support held or refunded under PRD-001 D43 is not charged again until the week ends or the traveller says they are going, and a balance charged inside the week is refunded on a cancellation in it. During the pilot it is support's guidance; after it, the refund logic, as D45. Two calls made for Sam Rivera set the week's bounds, and Sam Rivera kept both in `factory/runs/RUN-2026-12-21-15/sam-review-2.md`: it runs from the date on the office's told mark (D44), and ends at the departure's start if that comes sooner.

Decided by Sam Rivera, 2026-12-21, in grill session 4, G56, money, in Sam Rivera's own words. Carried in PRD-001 D49, rule 17, D43, D45, Risks (Money) and Dependencies.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The glossary's Weather cancellation row: "A guide cancelling for weather, conditions or safety, up to the start time. The traveller gets a full refund of what they paid Waypoint." [E: context/glossary.md]
- Sam Rivera's own question, put as GS4-17: "when the office names a new guide on a departure with bookings, may a booked traveller cancel for a full refund within a set time after being told? They chose the first guide, and GS4-13 covers only cancelling before a guide is named." [E: factory/runs/RUN-2026-12-21-14/sam-review-3.md]
- Before G56, D45 refunded in full a traveller who cancelled before a guide was named, and D43 had support hold or refund a balance due with no guide named; neither said what a traveller who cancels once a guide is named gets. [E: factory/runs/RUN-2026-12-21-15/drafts.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Yes, within seven days of being told of the new guide, or before the balance falls due if that is sooner; through support's guidance in the pilot, and the refund logic after it, as D45 | Refunds in full a booking the trip's policy refunds in part, for a week after each new naming [I] |
| B | Yes, at any time before the departure starts | A traveller can hold the choice open until the last day, and the departure's numbers stay unknown [I] |
| C | No: once a guide is named, the trip's cancellation policy applies | A traveller who chose a guide loses money if they do not want the new one [I] |

## The choice

Sam Rivera's own answer: option A's week, not cut short by the balance date. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-15/sam-review.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "My own answer. Yes: a full refund on request within seven days of being told of the new guide. It is not cut short by the balance date, because a traveller told two days before the balance still deserves the week. A balance that support held or refunded under D43 is not charged again until that week ends or the traveller says they are going, so D43's "once a guide is named" changes to match. If a balance falls due and is charged inside the week, a cancellation in the week refunds it too. During the pilot this is support's guidance; after it, the refund logic, as D45." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G56, a traveller who cancelled once a new guide was named got what the trip's cancellation policy sets, and a balance support held under D43 was charged again once a guide was named. [I] |
| Trade-off | Waypoint refunds in full, for a week after each new naming, a booking the policy would refund in part, and support holds a balance a week longer by hand in the pilot. [I] |
| Confidence | Low (0.4), no higher than DEC-045 (0.4), beside which it sits, or DEC-043 (0.4), whose charge it moves. Support's answers at the week-six read would lower it, or raise it no higher than DEC-045 and DEC-043 allow. [I] |
| Check date | 2027-06-30: Sam Rivera asks support, at the week-six read, how many travellers on a departure closed under rule 11 cancelled within seven days of being told of a new guide, what each got back, and whether any balance was charged again inside the week. |

## Change log

- 2026-12-22: the Context line says what D43 and D45 said before G56, citing the before text, which `sources` now names, and the evidence share is recounted, 5 cited, 6 inferred and 0 assumed, 0.45 (finding 2); the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-15, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it, in Sam Rivera's words, Sam Rivera's change to RG-15 (finding 5); `sources` names `factory/runs/RUN-2026-12-21-15/sam-review-2.md` (finding 11); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes to the rest.
- 2026-12-22: Decision, last sentence: Sam Rivera kept both calls on the week's bounds in `factory/runs/RUN-2026-12-21-15/sam-review-2.md`, so "veto welcome" goes; RUN-2026-12-21-15, on Sam Rivera's yes in `factory/runs/RUN-2026-12-21-15/sam-review-3.md`.
- 2026-12-22: written in RUN-2026-12-21-15, round 2, from grill session 4, G56, as a root decision of PRD-001 (D49), on Sam Rivera's yes. Graded none: it goes to a grader after session 4 is confirmed. It says "Carried in" from the start, since it goes in only with round 2's PRD items; if Sam Rivera says no to any of them, this line and the Decision's last line change to say so.
