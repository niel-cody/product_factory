---
id: DEC-004
type: decision
title: Undecided outfitter departures close on a busy time
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md]
evidence: 0.33
updated: 2026-12-20
graded: pass
light: green
---

# Undecided outfitter departures close on a busy time

## Decision

An outfitter departure the office has not chosen for closes when a busy time lands, and stays closed while the feed reads busy. The office is shown its undecided departures before the first read, so it can mark shared ones "keep open".

Decided by Sam Rivera, 2026-12-20, in grill session 1, G3, states and timing. Carried in PRD-001 D3, rule 3 and Scope (choose per departure for an outfitter).

Status: held · confidence medium (0.5) · check date 2027-06-30

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- A wrong open leaves a traveller booked on a seat the guide has already sold, while a wrong close loses a sale the office can win back by marking the departure "keep open". [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | It closes, and stays closed while the feed reads busy | A shared departure the office meant to keep open closes until the busy time clears [I] |
| B | It stays open, and the office sees the clash until it chooses | The double-booking stays possible until someone looks [I] |
| C | The office must choose for every departure before any read | Connecting is blocked until every departure is marked [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "... G3: A. An undecided outfitter departure closes when a busy time lands and stays closed while the feed reads busy, the same as a solo guide's. When the office first connects the feed, show it the departures it hasn't chosen for, so it can mark the shared ones 'keep open' before the first read." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before the grill, rule 3 left the default for an undecided departure open: "(default open: Q4)". [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | A shared departure the office has not yet marked closes when a busy time lands, and sells nothing until the busy time clears or the office marks it. [I] |
| Confidence | Medium (0.5): it rests on offices marking shared departures before the first read, which no office has been asked to do. The pilot's office records would raise or lower it. [I] |
| Check date | 2027-06-30: the pilot's working days from first feed to the office seeing its undecided departures, and support's record of every pilot double-booking (DEC-002-C9). |

## Change log

- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G3, as a root decision of PRD-001 (D3).
