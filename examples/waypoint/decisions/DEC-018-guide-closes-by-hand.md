---
id: DEC-018
type: decision
title: A named guide may close a departure by hand
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, context/glossary.md, factory/runs/RUN-2026-12-20-7/pending-changes.md]
evidence: 0.40
updated: 2026-12-20
graded: pass
light: green
---

# A named guide may close a departure by hand

## Decision

On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G16, who and where. Carried in PRD-001 D16, rule 13 and who may change it, the row for closing or reopening by hand.

Status: held · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- A guide blocks dates in the guide calendar, which today is set by hand. [E: context/glossary.md]
- A wrong close costs less than a wrong open (PRD-001 D3). [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The named guide may close by hand; only the office reopens | A guide's close can lose a sale until the office reopens it [I] |
| B | Only the office closes or reopens by hand | The guide waits on the office while a feed is broken [I] |
| C | The named guide closes and reopens | A guide could reopen what the office chose to close [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-7/grill-transcript.md`: "G16: A. The named guide may close a departure by hand; only the office reopens it. Queue the changes, before and after, with the last gap question; don't apply them until I've seen them." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G16, the Rules list ended at rule 12, as the change that added rule 13 shows. [E: factory/runs/RUN-2026-12-20-7/pending-changes.md] |
| Trade-off | A guide's close can lose a sale until the office reopens it, and a guide with no login of their own cannot close. [I] |
| Confidence | Low (0.4), no higher than DEC-011 (0.4), whose message it backs, and PRD-001 Q10 (0.4). [I] |
| Check date | 2027-02-26: the two pilot outfitters' answers under PRD-001 Q10, whether their guides have logins to close from. |

## Change log

- 2026-12-20: written in RUN-2026-12-20-7 from grill session 1, G16, as a root decision of PRD-001 (D16).
