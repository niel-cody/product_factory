---
id: DEC-014
type: decision
title: Departures naming a guide who has left close until reassigned
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-010]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-7/pending-changes.md]
evidence: 0.40
updated: 2026-12-20
graded: pass
light: green
---

# Departures naming a guide who has left close until reassigned

## Decision

A departure that still names a guide who has left an outfitter account closes to new bookings until the office names another guide. The office's list shows it as closed for that reason, and the reminder after two working days covers it.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G12, knock-on effects. Carried in PRD-001 D12, rule 11 and D9.

It supersedes `decisions/DEC-010-guide-leaves-outfitter.md`, decided at G9, and carries the rest of it unchanged: when a guide leaves an outfitter account, their feed is removed, any company feed tied to them is untied, and the busy times held for them are deleted, as rule 7 does.

Status: held · confidence low (0.4) · check date 2027-02-26, then 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- A departure with no guide should not sell, and a wrong open costs a cancelled traveller (PRD-001 D3). [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | They close until the office names another guide; bookings already made stand | Those departures sell nothing until the office acts [I] |
| B | They reopen, and the office reassigns them the same day | Seats sell on a departure with no guide [I] |
| C | They stay as they were until the office acts | An open departure keeps selling with no guide [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-7/grill-transcript.md`: "G12: A. A departure still naming a guide who has left closes until the office names another guide; the office's list shows it as closed for that reason, and the reminder after two working days covers it too. That changes my G9 answer: rule 11 and D9 say 'close' where they now say 'reopen'." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G12, rule 11 ended: "The office is shown the departures that reopen because they still name that guide, so it can reassign them the same day (PRD-001 D9)." [E: factory/runs/RUN-2026-12-20-7/pending-changes.md] |
| Trade-off | Departures that named the guide sell nothing until the office names another guide. [I] |
| Confidence | Low (0.4), no higher than DEC-003 (0.4) and DEC-005 (0.4), which the parts it carries from DEC-010 rest on. How long pilot offices take to name another guide would raise or lower it. [I] |
| Check date | 2027-02-26: the data protection adviser's answer under PRD-001 Q2, read against rule 11, carried from DEC-010. 2027-06-30: in each pilot outfitter account's list, the departures closed because their guide left, and how long each stayed closed before another guide was named. |

## Change log

- 2026-12-20: status line names DEC-010's carried check date first, in Sam Rivera's edits in RUN-2026-12-20-8.
- 2026-12-20: supersedes DEC-010 and carries the rest of it, with DEC-010's check date, in Sam Rivera's edits in RUN-2026-12-20-8, after the fail in RUN-2026-12-20-7.
- 2026-12-20: written in RUN-2026-12-20-7 from grill session 1, G12, as a root decision of PRD-001 (D12).
