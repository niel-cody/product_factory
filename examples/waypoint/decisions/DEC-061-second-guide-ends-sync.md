---
id: DEC-061
type: decision
title: A second guide on the account ends calendar sync
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, DEC-002, DEC-058]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2027-02-25-data-protection-adviser-note.md, context/glossary.md, decisions/DEC-058-release-1-is-solo-guides-only.md, factory/runs/RUN-2027-03-10-1/grill-transcript.md]
evidence: 0.36
updated: 2027-03-19
graded: pass
light: amber
---

# A second guide on the account ends calendar sync

## Decision

Before a connected guide adds a second guide, Waypoint says plainly that sync will stop, lists the departures that will reopen, and lets them back out. If they go on, their calendars are removed first.

Decided by Sam Rivera, 2027-03-10, in grill session 1, G5, who and where. Carried in PRD-002 D5 and rule 27.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- An outfitter is "A business with two or more guides, listing under one account." [E: context/glossary.md]
- The adviser wrote: "I have not advised on outfitter accounts, where an office might see a guide's personal calendar." [E: signals/2027-02-25-data-protection-adviser-note.md]
- So a second guide takes the account past what the adviser has cleared, and past release 1 (DEC-058). [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Warn, list what reopens, then remove the calendars | The guide loses sync [I] |
| B | Refuse the second guide until the calendars are removed | Blocks the guide's business [I] |
| C | Keep reading, shown to the first guide alone | Waits for the adviser [I] |

## The choice

Option A: "A. Say plainly that they lose sync, and let them back out before it happens." [E: Sam Rivera, 2027-03-10]

## Output contract

| Part | Value |
|---|---|
| Baseline | PRD-002 left it open as Q4. [I] |
| Trade-off | A pilot guide who takes on a second guide goes back to copying by hand, and still counts in the headline's 50. [I] |
| Confidence | Low (0.4), no higher than DEC-058 (0.4). No file says what a solo account does today when a second guide is added; the engineering lead's answer would lower it if the account cannot stop to warn. [I] |
| Check date | 2027-06-30: Sam Rivera asks each pilot guide who is no longer connected at week six whether a second guide was the reason. |

## Change log

- 2027-03-19: the confidence no longer names Q7, which is answered. RUN-2027-03-18-1.
- 2027-03-10: written in RUN-2027-03-10-1 from PRD-002's grill session 1, as a root decision of PRD-002. Graded none until it goes to a grader.
