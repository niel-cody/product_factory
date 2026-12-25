---
id: DEC-015
type: decision
title: The guide or the office records that a guide has left
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-7/pending-changes.md]
evidence: 0.40
updated: 2026-12-20
graded: pass
light: green
---

# The guide or the office records that a guide has left

## Decision

Either the guide, from their own login, or the office records that a guide has left an outfitter account. When the office records it, the guide is sent a message saying so and who recorded it. Row 2 of who may change it takes this one exception.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G13, who and where. Carried in PRD-001 D13, rule 11 and who may change it, row 2 and the row for recording a leaver.

Status: held · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002-C7 reads, word for word: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The office decides who is on its account, and a guide can already remove their own feed at any time (who may change it, row 2). [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The office records it; leaving removes the feed as a result | A guide cannot end the tie themselves [I] |
| B | Only the guide, from their own login | A guide who walks away is never recorded, and their departures never close [I] |
| C | Either the guide or the office | The office can end the read of a guide's calendar, which row 2 otherwise leaves to the guide [I] |

## The choice

Option C. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-7/grill-transcript.md`: "G13: C, either. When the office records it, the guide gets a message saying so and who recorded it, so nobody's read ends without them knowing. Row 2 needs an exception for this one case; queue that change and the rule 11 wording, before and after, with the next question. Don't apply them until I've seen them." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G13, row 2 of who may change it ended: "Anyone else trying, the office included, sees "Only the guide can connect or remove this calendar." and the feed stays as it was". [E: factory/runs/RUN-2026-12-20-7/pending-changes.md] |
| Trade-off | The office can end the read of a guide's calendar by recording them as left, which row 2 otherwise leaves to the guide alone. [I] |
| Confidence | Low (0.4), no higher than DEC-003 (0.4) and PRD-001 Q10 (0.4): if guides have no login of their own, only the office can record it. [I] |
| Check date | 2027-02-26: the two pilot outfitters' answers under PRD-001 Q10, and the data protection adviser's answer under Q2. |

## Change log

- 2026-12-20: written in RUN-2026-12-20-7 from grill session 1, G13, as a root decision of PRD-001 (D13).
