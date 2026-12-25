---
id: DEC-065
type: decision
title: A tentative time warns the guide and the date stays on sale
status: draft
station: read-back
owner: Sam Rivera
links: [PRD-002, DEC-004, DEC-008, DEC-058]
sources: [factory/runs/RUN-2027-07-01-1/sam-answers.md, record/MET-001-calendar-sync-pilot-review.md, record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv, record/metrics/pilot-double-bookings-2027-05-12-to-2027-06-22.csv, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-004-undecided-departures-close.md, prds/PRD-002-calendar-sync-for-solo-guides.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md]
evidence: 0.50
updated: 2027-07-01
graded: pass
light: amber
---

# A tentative time warns the guide and the date stays on sale

## Decision

A tentative time in a guide's calendar no longer closes a departure. It warns the guide, and the date stays on sale.

This reverses `decisions/DEC-008-tentative-and-all-day-times-close.md`. Two parts of DEC-008 still hold and live here now: a firm all-day time closes a departure, and times that only touch do not overlap.

Decided by Sam Rivera, 2027-07-01, on the pilot's results in MET-001. The confidence began at 0.4. After the grade: "Lower it. Until I know what we tell the guide, 0.3 is the truth." [E: Sam Rivera, 2027-07-01]

It goes live on 2027-08-04 at the earliest: "4 August, the day after the second six weeks." [E: Sam Rivera, 2027-07-01] Until then a tentative time still closes a departure.

PRD-002 holds only the open question, Q9, until then. Its rules, MOD-002 and RISK-002 change together, once Q9 is answered and the change ships, from `factory/runs/RUN-2027-07-01-1/pending-changes.md`.

Status: held · confidence low (0.3) · check date 2027-09-14

## Context

- DEC-008 set the line for looking again: "above one in ten rule 2 is looked at again". [E: decisions/DEC-008-tentative-and-all-day-times-close.md] That rule is rule 10 in PRD-002. [I]
- The pilot counted 398 closes, and 61 of them (15.3%) rested only on tentative times that never became firm. [E: record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv]
- All 61 sat with 14 guides, who had 121 closes between them. [E: record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv]
- The grill recommended closing, because "A tentative time is often a seat held elsewhere". [E: factory/runs/RUN-2026-12-20-6/grill-transcript.md] No source backed that. [I]
- The grill also leaned on "D3's rule that a wrong open costs more than a wrong close". [E: factory/runs/RUN-2026-12-20-6/grill-transcript.md] D3 is DEC-004, which closes an outfitter's undecided departures. [E: decisions/DEC-004-undecided-departures-close.md] DEC-004 still stands. For a solo guide's tentative times, this decision weighs the two the other way. [I]
- Nobody counted the tentative times that did become firm. Under this decision those dates can be sold twice. [I]
- No outfitter was in the pilot, so the outfitter spec should ask this again. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Tentative times stay open for everyone, and the guide is warned | A seat held elsewhere can be sold twice [I] |
| B | Keep closing | The 14 guides go on losing dates for nothing [I] |
| C | Each guide chooses, with closing as the default | A setting to build and explain, with no price yet [I] |

## The choice

Option A. C was recommended. Sam Rivera answered: "No, reverse it. Fourteen guides lost half their closes to things that never happened. A setting is one more thing to get wrong. Tentative warns the guide, and the date stays on sale." [E: Sam Rivera, 2027-07-01]

What the guide is told is still open: "I do not know yet. I want to settle it by 14 July, so it is built before the second six weeks are over." [E: Sam Rivera, 2027-07-01]

## Output contract

| Part | Value |
|---|---|
| Baseline | A tentative time closes a departure as any other busy time does. [E: prds/PRD-002-calendar-sync-for-solo-guides.md] In the pilot, 61 of 398 closes were for nothing. [E: record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv] |
| Trade-off | Some held seats will be sold twice, and a traveller who booked one has their trip cancelled. [I] The pilot met its target by one double-booking. [I] Guides go on losing some dates for nothing until it goes live. [I] |
| Confidence | Low (0.3), no higher than PRD-002's Q9 (0.3), what the guide is told. An answer to Q9, and asking the 14 guides what tentative means to them, would raise or lower it. It can go no higher than PRD-002's headline and DEC-058 (each 0.4). [I] |
| Check date | 2027-09-14, the last day of six weeks from 4 August: how many pilot double-bookings began in a time the guide had marked tentative. Support asks the guide each time, as no record holds it today. |

## Change log

- 2027-07-01: confidence down from 0.4 to 0.3, live from 4 August, DEC-004 and the traveller named, after the grade in RUN-2027-07-01-2. RUN-2027-07-01-1.
- 2027-07-01: Sam Rivera's yes and the earliest day it goes live. RUN-2027-07-01-1.
- 2027-07-01: written in RUN-2027-07-01-1. Reverses DEC-008.
