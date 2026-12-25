---
id: DEC-003
type: decision
title: The office connects its own feed, each guide their own
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-064]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, signals/2026-11-18-guide-interviews.md, context/glossary.md]
evidence: 0.45
updated: 2027-04-07
graded: pass
light: green
---

# The office connects its own feed, each guide their own

## Decision

On an outfitter account, the office connects the company's booking-system feed and makes the per-departure choice; each guide connects only their own calendar, from their own login.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G2, who and where. Carried in PRD-001 D2, Scope (connect a feed) and who may change it, rows 2, 3 and 6.

Status: held · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- At one outfitter, each freelance guide keeps a personal calendar because they work for other outfitters too. [E: signals/2026-11-18-guide-interviews.md]
- An outfitter is a business with two or more guides listing under one account. [E: context/glossary.md]
- No signal or context file says whether a guide on an outfitter account has a login of their own, so it is asked under PRD-001 Q10. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The office connects the company feed and makes the choice; each guide connects only their own calendar, from their own login | Guides without a login of their own wait for their personal calendars [I] |
| B | The office connects every feed, each guide's personal calendar included | Waypoint would hold other outfitters' busy times without the guide's say [I] |
| C | Only guides connect anything, the company feed included | The company feed is the office's own, so guides would connect a feed they do not keep [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "... G2: A. The office connects the company feed and makes the per-departure choice; each guide connects only their own calendar from their own login. Whether guides on an outfitter account have their own login is an open question I own: I'll ask the two pilot outfitters before the pilot starts, and if they don't, those guides' personal calendars wait." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before the grill, PRD-001 Q5 asked: "Is the office manager a role on an outfitter account, and may the office connect or remove a freelance guide's personal calendar?" [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | If guides on an outfitter account have no login of their own, their personal calendars wait, and the company feed is their only protection. [I] |
| Confidence | Low (0.4), no higher than PRD-001 Q10 (0.4), which it rests on. It rises if the guides at both pilot outfitters have logins of their own. [I] |
| Check date | 2027-02-26: the two pilot outfitters' answers under PRD-001 Q10, whether their guides have logins of their own. |

## Change log

- 2027-04-07: DEC-064 added to `links`, in RUN-2027-04-07-1. It says when guides' own calendars follow the company's feed. Nothing else here changes.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G2, as a root decision of PRD-001 (D2).
