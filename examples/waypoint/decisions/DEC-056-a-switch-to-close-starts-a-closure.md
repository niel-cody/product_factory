---
id: DEC-056
type: decision
title: A switch to close starts a closure in the pilot counts
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-029, DEC-051]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-051-switch-to-close-applies-at-once.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, factory/runs/RUN-2026-12-22-22/source-check.md]
evidence: 0.50
updated: 2026-12-22
graded: pass
light: amber
---

# A switch to close starts a closure in the pilot counts

## Decision

When the office switches a departure from keep open to close while a held busy time overlaps it, and it closes at once (D53), the close is a closure in rule 14's counts: the pilot guide's first count goes up by one, and the closure ends, and counts, as any other, so a tentative time that held it alone and then comes to nothing raises the second count by one.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R16 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in PRD-001's grill session 7, G65, words and measure. Carried in PRD-001 D58 and rule 14's first sentence, and in STORY-019 AC1 and E13 (the story re-cut, round 4 of RUN-2026-12-22-22). It counts the switch of `decisions/DEC-051-switch-to-close-applies-at-once.md` as `decisions/DEC-029-count-a-departure-once.md` counts a closure, and changes neither.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Rule 14 keeps two counts and one mark on each closure, with no times; this answer stores nothing new and touches no booking or payment step, so the floor holds, as Sam Rivera wrote. [I]
- Rule 14 counts "one each time a departure open to new bookings closes because a busy time now overlaps it". [E: prds/PRD-001-guide-calendar-sync.md]
- D53 reads: "When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does." [E: prds/PRD-001-guide-calendar-sync.md]
- MOD-001's walk of INV-10, step 21, found that rule 14 does not say whether a switch's close is a closure: "E's first count is 2 if so and 1 if not". [E: models/MOD-001-departure-availability.md]
- A departure kept open is open to new bookings, and the switch closes it with a busy time over it. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it | A count that measures only what the busy time did, since the office's choice closed it [I] |
| B | No, only a read or an edit starts a closure | A count of a departure a tentative time kept closed, which can still come to nothing [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: "My answer: A." And: "The switch's close is a closure. The departure goes from open to closed with a busy time over it, as D26 counts. If that time is tentative and comes to nothing, it closed the departure for nothing, which is what the second count is for." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G65, rule 14's first count was written before D53, and MOD-001's walk of step 21 found that "rule 14 does not say whether that close is a closure". [E: factory/runs/RUN-2026-12-22-13/drafts.md] |
| Trade-off | The first count holds closures the office's switch made over a held busy time, as well as those a busy time made on its own, so the week-six share reads them too; STORY-019 gains an example. [I] |
| Confidence | Low (0.4), no higher than DEC-051 (0.4), whose switch it counts; DEC-029 (0.5), whose one closure per departure it applies, sits above it. The week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows. [I] |
| Check date | 2027-06-30: at the week-six read, Sam Rivera asks each pilot outfitter's office how often it switched a departure from keep open to close while a busy time overlapped it; the counts hold no departure, so they cannot show the case. |

## Change log

- 2026-12-22: Decided by: "Carried in" names STORY-019 E13, the switch to close's example, in place of an E18 the story no longer holds, after round 4 of the story re-cut in RUN-2026-12-22-22; `sources` gains STORY-019 and that run's source check. Drafted in round 3 of PRD-001's grill session 10 (RUN-2026-12-22-30), on Sam Rivera's yes. No ruling changes, so Green under BUILD-STATUS's decision of 2026-12-22, and the grade stands.
- 2026-12-22: drafted in RUN-2026-12-22-15 from PRD-001's grill session 7, G65, as a root decision of PRD-001 (D58), from MOD-001 R16 and Sam Rivera's answer in RUN-2026-12-22-13; applied on Sam Rivera's yes, with the full stops on Sam Rivera's change to S7-2, applied in Sam Rivera's words.
