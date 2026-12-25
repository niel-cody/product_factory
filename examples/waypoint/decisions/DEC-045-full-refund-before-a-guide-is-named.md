---
id: DEC-045
type: decision
title: A full refund for cancelling before a guide is named
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-014, DEC-047]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, context/glossary.md, signals/2026-11-24-support-thread-export.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md]
evidence: 0.45
updated: 2026-12-22
graded: pass
light: amber
---

# A full refund for cancelling before a guide is named

## Decision

A traveller who cancels a booking on a departure closed under rule 11 before a guide is named gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation. During the pilot it is a line in support's guidance; after it, a rule in the refund logic. A full refund within seven days of being told of a new guide is decided at G56, in `decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md`.

Decided by Sam Rivera, 2026-12-21, in grill session 4, G46, money. Carried in PRD-001 D45, rule 17 and Risks (Money).

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The glossary's weather cancellation: "The traveller gets a full refund of what they paid Waypoint." [E: context/glossary.md]
- The glossary's cancellation policy is "One of three presets (flexible, moderate, strict) the guide picks for each trip." [E: context/glossary.md]
- In ticket 48377 a couple who cancelled 10 days before a strict trip got nothing back under its policy, and then half as the guide's goodwill. [E: signals/2026-11-24-support-thread-export.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | A full refund on request, whoever cancels, as a weather cancellation is: a line in support's guidance for the pilot, then a rule in the refund logic | Waypoint refunds in full bookings the trip's policy refunds in part [I] |
| B | Support's guidance only, with no rule | Refunds stay case by case [I] |
| C | The trip's cancellation policy, as today | A traveller loses money because the outfitter lost its guide [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "A. A full refund on request, whoever cancels, as a weather cancellation is. For the pilot that is one line in support's guidance; later, it is a rule in the refund logic. A traveller should not lose money because the outfitter lost its guide." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G46, a traveller who cancelled got what the trip's cancellation policy sets, whether a guide was named or not. [I] |
| Trade-off | Waypoint refunds in full where the policy refunds in part, and support applies the line by hand in the pilot. [I] |
| Confidence | Low (0.4), no higher than DEC-014 (0.4), the leaving close it follows. Support's answers at the week-six read would lower it, or raise it no higher than DEC-014 allows. [I] |
| Check date | 2027-06-30: Sam Rivera asks support, at the week-six read, how many travellers cancelled a booking on a departure closed under rule 11 before a guide was named, and what each got back. |

## Change log

- 2026-12-22: `sources` lists DEC-047, which the Decision cites by path (the sweep of findings 5 and 6); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.
- 2026-12-22: the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-13, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it, in Sam Rivera's words, Sam Rivera's change to RG-13 (finding 5); `links` names DEC-047, which the Decision cites (finding 10); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes to the rest.
- 2026-12-22: Decision and Status, from grill session 4, G56: a full refund after a new guide is named is decided in DEC-047; RUN-2026-12-21-15, round 2, on Sam Rivera's yes.
- 2026-12-22: on Sam Rivera's yes in RUN-2026-12-21-15: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G46, as a root decision of PRD-001 (D45).
