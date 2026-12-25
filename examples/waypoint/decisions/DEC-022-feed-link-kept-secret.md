---
id: DEC-022
type: decision
title: Each feed's link is kept as a secret
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
evidence: 0.42
updated: 2026-12-21
graded: pass
light: amber
---

# Each feed's link is kept as a secret

## Decision

Waypoint keeps each feed's link encrypted, shows only the site it points to once it is saved, to the guide, the office and support alike, never writes it to a log or an error record, and deletes it when the feed is removed. A link is changed by removing the feed and connecting it again.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G19, personal data. Deleting the link with the feed follows from PRD-001 rule 7, found in the lens walk. Carried in PRD-001 D19, rule 16, Scope (Connect a feed), the last row of who may change it and Risks (Personal data).

Status: held · confidence medium (0.5) · check date 2027-02-26

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-002-C7 reads, word for word: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- RISK-001 R1 rates the impact high on an assumption: that a feed link opens titles and attendees to whoever holds it. [E: prds/RISK-001-guide-calendar-sync.md]
- Rule 1 keeps titles and attendees out of what Waypoint stores, but a link that leaks hands them to whoever holds it, which would undo rule 1. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | A secret: encrypted, never shown in full once saved, never logged | To change a link, the feed is removed and connected again [I] |
| B | As A, but the person who pasted it may see it in full again | The full link one stolen login away [I] |
| C | No rule until the adviser (Q2) and the estimate (Q3) say what a link carries | The link stays open meanwhile [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "A. Nobody needs the link once it's saved." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G19, Scope's Connect a feed line ended: "A link that cannot be read is refused at once, with the reason, and nothing is saved." [E: factory/runs/RUN-2026-12-20-25/questions.md] No rule or row said who may see a saved link or how it is kept. [I] |
| Trade-off | A guide or office that wants to change a link removes the feed and connects it again; connecting the new link first leaves no gap, since a guide may connect more than one feed. [I] |
| Confidence | Medium (0.5): it rests on rule 1 and DEC-002-C1, not on who connects which feed, and is no higher than Q2 (0.5), whose answer may ask more of how a link is kept. [I] |
| Check date | 2027-02-26: the data protection adviser's review of every touch point in PRD-001's Risks (the register row; Q2), Personal data among them, which names the feed's link, read for what it asks of a stored feed link. |

## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Check date names the adviser's review of every touch point in PRD-001's Risks, which names the feed's link (R7-10).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G19, as a root decision of PRD-001 (D19). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
