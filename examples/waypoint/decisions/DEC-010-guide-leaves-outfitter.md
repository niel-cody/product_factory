---
id: DEC-010
type: decision
title: A guide leaving an outfitter takes their busy times with them
status: superseded
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-014]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md]
evidence: 0.36
updated: 2026-12-20
graded: pass
light: green
---

# A guide leaving an outfitter takes their busy times with them

Superseded at G12, 2026-12-20, by `decisions/DEC-014-departed-guide-departures-close.md`. G12 changed G9's answer, so a departure that still names a guide who has left closes, where it reopened. This file stays as decided at G9. DEC-014 carries the whole decision as it now stands.

## Decision

When a guide leaves an outfitter account, their feed is removed, any company feed tied to them is untied, and the busy times held for them are deleted, as rule 7 does. The office is shown the departures that reopen because they still name that guide, so it can reassign them the same day.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G9, who and where. Carried in PRD-001 D9 and rule 11.

Status: superseded by DEC-014 at G12 · confidence low (0.4) · check date 2027-02-26, now read in DEC-014

## Context

- DEC-002-C7 reads, word for word: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Rule 3 applies a guide's busy times only to departures they lead or are named on, so after they leave the busy times protect nothing. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Remove the feed, untie any company feed, delete the busy times | Departures still naming the guide reopen until the office reassigns them [I] |
| B | Feeds stay until the guide or office removes them | Holds data that protects nothing [I] |
| C | Busy times kept for 30 days, then deleted | Holds the same data for a month [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "G9: A. When a guide leaves an outfitter account, remove their feed, untie any company feed tied to them, and delete the busy times we hold for them, as rule 7 does. Show the office the departures that reopen because they still name that guide, so it can reassign them the same day." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G9, the Rules list ended at rule 10. [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] None of the ten rules said what happens when a guide leaves an outfitter account. [I] |
| Trade-off | Departures that still name the guide reopen at the next read until the office reassigns them. [I] |
| Confidence | Low (0.4), no higher than DEC-003 (0.4), which gives the guide their own feed, and DEC-005 (0.4), which ties a company feed to them; both rest on PRD-001 Q10 (0.4). The adviser's answer under Q2 (0.5) could also ask for more. [I] |
| Check date | 2027-02-26: the data protection adviser's answer under PRD-001 Q2, read against rule 11. |

## Change log

- 2026-12-20: superseded by DEC-014 in Sam Rivera's edits in RUN-2026-12-20-8, after the fail in RUN-2026-12-20-7. The G12 amendment was taken out, so this file stays as decided at G9; the note under the title and the link to DEC-014 added. The confidence stays at 0.4.
- 2026-12-20: amended in RUN-2026-12-20-7 after the fail in RUN-2026-12-20-6: departures that still name the guide close, not reopen (G12, DEC-014); confidence lowered from 0.5 to 0.4, no surer than DEC-003 and DEC-005, which it rests on.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G9, as a root decision of PRD-001 (D9).
