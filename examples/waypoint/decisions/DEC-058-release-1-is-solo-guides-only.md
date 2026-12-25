---
id: DEC-058
type: decision
title: Release 1 of calendar sync is for solo guides only
status: draft
station: prd
owner: Sam Rivera
links: [IDEA-002, DEC-002, DEC-009, PRD-001, PRD-002, DEC-061, DEC-062, DEC-064]
sources: [decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-009-pilot-starts-by-12-may.md, prds/PRD-001-guide-calendar-sync.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-03-04-engineering-estimate.md, context/strategy.md]
evidence: 0.50
updated: 2027-04-07
graded: pass
light: amber
---

# Release 1 of calendar sync is for solo guides only

## Decision

Release 1 reads the calendars of solo guides and closes their own departures. Outfitter accounts, and guides who leave them, wait for a second release. Release 1 gets its own short PRD, PRD-002, which replaces PRD-001. PRD-001 and its 25 stories stay in the workspace as the notes the second release starts from.

Decided by Sam Rivera, 2027-03-08.

Decision status: held · confidence low to medium (0.4) · check date 2027-06-30

## Context

- Ten grill sessions took PRD-001 past 30,000 words. Most of what they settled is about outfitters and guides who leave them. [I]
- The latest cause review found 61 of 100 double-bookings on solo guides' own departures, and 42 of those 61 began in a calendar a read can reach. [E: signals/2027-02-22-second-cause-review.md]
- The adviser has answered for guides who connect their own calendar, and wrote: "I have not advised on outfitter accounts". [E: signals/2027-02-25-data-protection-adviser-note.md]
- Solo guides' departures are about five weeks for one engineer. Outfitter accounts are another seven to nine. [E: signals/2027-03-04-engineering-estimate.md]
- DEC-002-C1 asked that "the outfitter's office chooses, departure by departure, whether a busy time closes it". [E: decisions/DEC-002-guide-calendar-sync-verdict.md] That choice waits for the second release. [I]
- The pilot has to start in May to be read before the strategy's goal date of 30 June 2027. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Solo guides first, outfitters second | Outfitters wait at least a season [I] |
| B | Everything in PRD-001 at once | The pilot misses the summer, and nothing is learned before July [I] |
| C | Outfitters first | The largest reachable group waits, and the adviser has not cleared it [I] |

## The choice

Option A. Sam Rivera answered: "A. I would rather learn from fifty solo guides in May than argue about outfitters until August. Keep the old PRD, we will need it." [E: Sam Rivera, 2027-03-08]

## Output contract

| Part | Value |
|---|---|
| Baseline | One PRD covers solo guides, outfitters and leavers, and nothing is built. [E: prds/PRD-001-guide-calendar-sync.md] |
| Trade-off | The 17 of 100 double-bookings that began in an outfitter's booking system are untouched by release 1. [E: signals/2027-02-22-second-cause-review.md] |
| Confidence | Low to medium (0.4), no higher than PRD-002's headline (0.4) and the May start it depends on (DEC-009, 0.5). It would rise if the pilot halves double-bookings for solo guides, and fall if the pilot guides turn out to work mostly for outfitters. [I] |
| Check date | 2027-06-30, when `metrics-review` reads the pilot against PRD-002's headline. |

## Change log

- 2027-04-07: DEC-064 added to `links`, in RUN-2027-04-07-1. It rests on this decision. Nothing else here changes.
- 2027-03-10: DEC-061 and DEC-062 added to `links`, from PRD-002's grill session 1 in RUN-2027-03-10-1. Both rest on release 1 being for solo guides. Nothing else here changes.
- 2027-03-08: confidence down from 0.6 to 0.4, DEC-002-C1's waiting part named, and links to DEC-009 and PRD-002 added, after the grade in RUN-2027-03-08-1.
- 2027-03-08: written after the four answers of February and March came in. Settles which release PRD-001's bet starts with.
