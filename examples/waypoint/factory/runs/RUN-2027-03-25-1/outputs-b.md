---
id: RUN-2027-03-25-1-outputs-b
type: run
title: Test bases for STORY-029 to STORY-031, outputs
status: draft
station: test-basis
owner: Sam Rivera
links: [PRD-002, STORY-029, STORY-030, STORY-031]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-03-25
graded: none
light: green
---

# Test bases for STORY-029 to STORY-031, outputs

| Story | Claims | Scenarios | Held rows | Gaps |
|---|---|---|---|---|
| STORY-029 | 23 | 16 | 0 | 2, both answered |
| STORY-030 | 19 | 15 | 0 | 0 |
| STORY-031 | 20 | 16 | 0 | 1, answered |

- **Files:** `tests/STORY-029-basis.md`, `tests/STORY-030-basis.md`, `tests/STORY-031-basis.md`, and here three check reports for each.
- **Answers:** Sam Rivera answered all three gaps on 25 March 2027, in `sam-answers.md`. The story words that carry them are in `story-changes-b.md`. Sam Rivera said yes to all ten.
- **The check:** the first two checks were second readings by the worker who wrote the bases. A fresh, independent reader then checked all three on 2027-03-25 and found no wrong expected value and 13 faults. Each was fixed once, and the fixes have not been read again.
- **Neighbour check:** done across all six test files. No contradictions.
- **Size:** all three pass `check-size.mjs`. STORY-029 and STORY-031 are at the 16 scenario limit.

## Text for the track record

`| 2027-03-25 | story-to-tests | STORY-029-basis, STORY-030-basis, STORY-031-basis | STORY-029: 23 claims, 2 gaps, 0 held rows, 16 scenarios, 16 with real values; STORY-030: 19 claims, 0 gaps, 0 held rows, 15 scenarios, 15 with real values; STORY-031: 20 claims, 1 gap, 0 held rows, 16 scenarios, 16 with real values | medium (0.5) | 2027-05-02 | open | RUN-2027-03-25-1; independent check by a fresh reader, fixes made once; read then: bugs that trace to the story or PRD, by lens |`
