---
id: DEC-064
type: decision
title: The first outfitter pilot reads the company's feed only
status: draft
station: prd
owner: Sam Rivera
links: [DEC-002, DEC-003, DEC-005, DEC-058]
sources: [signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, factory/runs/RUN-2027-04-07-1/sam-answers.md]
evidence: 0.36
updated: 2027-04-07
graded: pass
light: green
---

# The first outfitter pilot reads the company's feed only

## Decision

When outfitters join, the first pilot reads only the company's booking-system feed. Guides on those accounts do not connect their own calendars until that pilot has been read. This narrows when DEC-003's second half applies; who connects what does not change.

Decided by Sam Rivera, 2027-04-07, from question 1 of the [outfitter map](../ideas/maps/outfitter-calendars/map.md).

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- 17 of the last 100 double-bookings began in an outfitter's booking system, nine of them seat counts. [E: signals/2027-02-22-second-cause-review.md]
- So the company's feed could reach eight. [I]
- Of the 49 cases that began in a guide's own calendar or another marketplace's, 42 were on solo guides' departures. [E: signals/2027-02-22-second-cause-review.md]
- So guides' own calendars on outfitter accounts could reach about seven more. [I]
- The adviser has not advised on an office seeing a guide's personal calendar. [E: signals/2027-02-25-data-protection-adviser-note.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The company's feed only | About seven cases in 100 stay out of reach [I] |
| B | Both at once | Waits on every guide to connect, and on the adviser's harder question [I] |

## The choice

Option A. Sam Rivera answered: "The company's feed only. One office, one feed, and I can see if it works. The guides' own calendars come after, once the adviser has said what an office may see." [E: Sam Rivera, 2027-04-07]

## Output contract

| Part | Value |
|---|---|
| Baseline | No outfitter's feed or guide's calendar is read today. [I] |
| Trade-off | A guide who works for two companies can still be double-booked. [I] |
| Confidence | Low (0.4), no higher than DEC-003 or DEC-005 (both 0.4). It would fall if neither pilot outfitter can publish a feed for each guide. [I] |
| Check date | 2027-06-30: whether the two pilot outfitters can publish a feed for each guide. |

## Change log

- 2027-04-07: written in RUN-2027-04-07-1.
