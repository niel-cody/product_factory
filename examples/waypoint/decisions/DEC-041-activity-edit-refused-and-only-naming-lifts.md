---
id: DEC-041
type: decision
title: Activity edits are refused; only naming a guide lifts a close
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-014, DEC-020, DEC-021]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review.md, decisions/DEC-020-prd-001-story-rulings.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, factory/runs/RUN-2026-12-21-15/drafts.md, prds/RISK-001-guide-calendar-sync.md]
evidence: 0.50
updated: 2026-12-22
graded: pass
light: amber
---

# Activity edits are refused; only naming a guide lifts a close

## Decision

On an outfitter account, a trip's activity cannot be edited while any of its departures that has not ended names a guide (G54); the editor is refused and the trip stays as it was. A departure rule 11 closes stays closed until the office names another guide in the leaver's place, and only that lifts the close: taking the leaver off a departure that names another guide does not. The second sentence reverses DEC-020 call 18, as Sam Rivera confirmed at G51, for safety: the guide still named may not cover the group (RISK-001 R28).

Decided by Sam Rivera, 2026-12-21, in grill session 4, G41, safety. Carried in PRD-001 D41, D18, rules 11 and 15 and Risks (Safety).

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-020 call 18 accepted: "it lifts once guide A is no longer named, whether the office takes A off or names another guide" [E: decisions/DEC-020-prd-001-story-rulings.md]
- Round 11's example: "A trip changes from walking to scrambling after its guide is named; or one of two guides on a glacier departure leaves and the office removes them without naming another." [E: factory/runs/RUN-2026-12-21-14/sam-round-11.md]
- An activity edit after naming would let a guide lead an activity rule 15 never checked. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Refuse an edit to a trip's activity while any of its departures names a guide; only naming a guide in the leaver's place lifts the close | An office that changes a trip's activity takes each named guide off first [I] |
| B | Judge rule 15 again on each activity edit, as D20 does for overlap, and have the remaining guide confirm the group size | More to build [I] |
| C | Leave both silent | Both gaps stay open [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "A. Refuse an edit to a trip's activity while any of its departures names a guide, and say in rule 11 that only naming a guide in the leaver's place lifts the close. Each is the cheaper of the safety lens's two controls, and each is safe both ways." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G41, rule 11's second sentence began: "A departure that still names that guide closes to new bookings until the office names another guide;" [E: factory/runs/RUN-2026-12-21-15/drafts.md] DEC-020 call 18 lifted the close once the leaver was no longer named. [E: decisions/DEC-020-prd-001-story-rulings.md] |
| Trade-off | An office that takes a leaver off a departure with another guide named must still name someone in the leaver's place to reopen it. [I] |
| Confidence | Low (0.4), no higher than DEC-014 (0.4), whose close it keeps, or DEC-021 (0.4), whose check it protects. The offices' answers at the week-six read would lower it, or raise it no higher than DEC-014 and DEC-021 allow. [I] |
| Check date | 2027-06-30: Sam Rivera asks each pilot outfitter's office, at the week-six read, whether an activity edit was refused, and whether a departure stayed closed after a leaver was taken off it. |

## Change log

- 2026-12-22: `sources` names RISK-001, which the Decision cites (finding 3); the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-9, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Baseline's second sentence cites DEC-020 (finding 4); the Confidence names what would move it, in Sam Rivera's words, Sam Rivera's change to RG-9 (finding 5); the evidence share is recounted, 6 cited, 6 inferred and 0 assumed, 0.50; RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes to the rest.
- 2026-12-22: Decision, Carried in, Status and Confidence, from grill session 4: Sam Rivera confirmed at G51 that the second sentence reverses DEC-020 call 18, and at G54 that only departures that have not ended count; RUN-2026-12-21-15, round 2, on Sam Rivera's yes.
- 2026-12-22: on Sam Rivera's yes in RUN-2026-12-21-15: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G41, as a root decision of PRD-001 (D41).
