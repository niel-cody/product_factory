---
id: DEC-009
type: decision
title: The pilot starts by 12 May 2027 or goes back to the verdict
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, PRD-002, DEC-058, DEC-062]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, context/strategy.md]
evidence: 0.45
updated: 2027-03-10
graded: pass
light: green
---

# The pilot starts by 12 May 2027 or goes back to the verdict

## Decision

The pilot starts by 12 May 2027 at the latest, which leaves a week to read it before 30 June; past 12 May the bet goes back to the verdict, not a shorter pilot. Engineering gives PRD-001 Q3's estimate by 5 March 2027.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G8, delivery and measurement. Carried in PRD-001 D8, Order 4 and Q3.

Status: held · confidence medium (0.5) · check date 2027-05-12

## Context

- DEC-002-C6 reads, word for word: "Ask the support lead to repeat the cause review on the 100 most recent double-booking tickets opened in January 2027, with the 14 December method, and read it against the January reach line by 2027-02-26". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-002-C8 reads, word for word: "Get an engineering estimate of building and running the read: refresh interval, broken feeds and support load". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The strategy's stop signal for bet 1: "Stop signal: double-bookings among pilot guides do not fall by at least half in six weeks." [E: context/strategy.md]
- From 26 February to 12 May 2027 is 75 days, about ten weeks for the build. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The pilot starts by 12 May at the latest; past that, back to the verdict | A slow estimate can leave nothing learned by June [I] |
| B | Shorten the pilot to four weeks | Changes the strategy's stop signal [I] |
| C | Six weeks whenever it starts, read after 30 June | Misses the strategy's goal date [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "... G8: A. The pilot starts by 12 May at the latest, which leaves a week to read it before 30 June; past 12 May the bet goes back to the verdict, not a shorter pilot. Engineering gives Q3's estimate by 5 March, a week after the reach line, and I'll put that date on Q3." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G8, Order 4 read: "4. Pilot with 50 guides, six weeks, only once the data protection answer is written in (open: Q2)." [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | If the build cannot fit in about ten weeks, the bet goes back to the verdict with nothing learned from a pilot by June. [I] |
| Confidence | Medium (0.5), no higher than PRD-001 Q3 (0.5), the estimate it rests on. The estimate due on 5 March 2027 would raise or lower it. [I] |
| Check date | 2027-05-12: whether the pilot has started; if not, the bet goes back to the verdict. |

## Change log

- 2027-03-10: DEC-062 added to `links`, from PRD-002's grill session 1 in RUN-2027-03-10-1. DEC-062 says what happens to calendars after the pilot this decision dates. Nothing else here changes.
- 2027-03-09: PRD-002 and DEC-058 added to `links`. Nothing else changed.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G8, as a root decision of PRD-001 (D8).
