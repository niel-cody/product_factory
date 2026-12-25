---
id: DEC-008
type: decision
title: Busy, tentative and all-day times close a departure
status: superseded
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-065]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md]
evidence: 0.33
updated: 2027-07-01
graded: pass
light: amber
---

# Busy, tentative and all-day times close a departure

Reversed on 2027-07-01 by `decisions/DEC-065-tentative-times-stay-on-sale.md`. In the pilot, 61 of 398 closes rested on tentative times that never became firm, so a tentative time now warns the guide and the date stays on sale. This file stays as decided on 2026-12-20.

## Decision

Busy and tentative times close a departure, all-day ones included; times that only touch do not overlap. The pilot counts closures from tentative times that never firmed up, and above one in ten rule 2 is looked at again.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G7, edges. Carried in PRD-001 D7, rule 2 and the last row of Goals and success metrics.

Status: reversed by DEC-065 · confidence medium (0.5) · check date 2027-06-30

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- A tentative time can be a seat held elsewhere, and a wrong open costs a cancelled traveller (PRD-001 D3). [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Busy and tentative times close, all-day included; touching times do not overlap | Tentative times that never firm up close departures for nothing [I] |
| B | As A, but tentative times stay open | A held seat can be sold twice [I] |
| C | As A, but touching times overlap | Closes back-to-back departures the guide can run [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "... G7: A. Busy and tentative times close a departure, all-day ones included, and times that only touch don't overlap. Count in the pilot how many closures came from tentative times that never firmed up; if it's more than one in ten, we look again." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G7, rule 2 opened: "A busy time on a solo guide's feed closes a departure if and only if their times overlap." [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | Tentative times that never firm up close departures for nothing. [I] |
| Confidence | Medium (0.5): no file says how often a guide's tentative times firm up. The pilot's count of closures from tentative times would raise or lower it. [I] |
| Check date | 2027-06-30: the pilot row "Closures from tentative times that never firmed up, as a share of all closures made by busy times among pilot guides", against one in ten. |

## Change log

- 2027-07-01: reversed by DEC-065, on Sam Rivera's answer in RUN-2027-07-01-1. Status, links, the date, the note under the title and this line are the only changes.
- 2026-12-21: Context: "often" becomes "can be", as no file counts how often a tentative time is a seat held elsewhere, found in the sweep after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9; on Sam Rivera's yes in RUN-2026-12-21-11. Graded none until it is graded again.
- 2026-12-20: Check date line: the pilot row's name follows PRD-001's tentative row, which now reads "as a share of all closures made by busy times among pilot guides" (RUN-2026-12-20-14, change M). Shown before and after as R, Sam Rivera answered: "Yes to P, Q and R exactly as drafted." RUN-2026-12-20-14.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G7, as a root decision of PRD-001 (D7).
