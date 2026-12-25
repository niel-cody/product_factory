---
id: DEC-026
type: decision
title: A feed with zone-less times tells the guide how they are read
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-019]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-019-zone-less-busy-times.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
evidence: 0.45
updated: 2026-12-21
graded: pass
light: amber
---

# A feed with zone-less times tells the guide how they are read

## Decision

A feed whose last read that worked held busy times with no time zone of their own says, on the guide calendar, that they are read in each departure's own local time, the time zone where it meets. PRD-001 D17 stands. The engineering estimate (Q3) counts how many feeds carry such times; if they are common, a per-feed zone setting comes back to Sam Rivera.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G23, edges. Carried in PRD-001 D23, Scope (Show the read's state) and Q3.

Status: held · confidence low (0.4) · check date 2027-03-05

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-019 reads a busy time with no time zone of its own in the departure's local time, the time zone of its meeting point. [E: decisions/DEC-019-zone-less-busy-times.md]
- RISK-001 R3 rates the harm high: a guide whose calendar keeps zone-less times in another zone has the wrong hours closed and the real ones left open. [E: prds/RISK-001-guide-calendar-sync.md]
- The harm comes from the guide not knowing which zone was used, and one line on the guide calendar removes that. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Show the zone, and let the guide set a zone for each feed | A setting that overrides D17 feed by feed, which support cannot see [I] |
| B | Show only; D17 stands; the setting comes back if Q3 finds such times common | A guide whose calendar cannot add a zone closes the right hours by hand [I] |
| C | No control until Q3 reads the feed formats | The guide is not told meanwhile [I] |

## The choice

Option B. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "B. If Q3 says zone-less times are common, bring the setting back to me." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G23, Show the read's state read: "On the guide calendar, each feed shows when it was last read and whether that read worked. Closed dates read "Busy (connected calendar)"." [E: factory/runs/RUN-2026-12-20-25/questions.md] |
| Trade-off | A guide whose calendar cannot add a zone closes the right hours by hand. [I] |
| Confidence | Low (0.4): no file shows how many feeds carry zone-less times, and it is no higher than DEC-019 (0.5). The engineering estimate's count of such feeds (Q3, by 2027-03-05) would raise or lower it. [I] |
| Check date | 2027-03-05: the engineering estimate (PRD-001 Q3), read for how many feeds carry busy times with no time zone. |

## Change log

- 2026-12-21: Confidence names what would move it, the engineering estimate's count of feeds with zone-less times (Q3), as Sam Rivera noted in the round 7 review in RUN-2026-12-21-11; on Sam Rivera's yes.
- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G23, as a root decision of PRD-001 (D23). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
