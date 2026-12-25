---
id: RUN-2026-12-20-7-audit
type: run
title: Label audit and confidence check of the PRD-001 grill rework
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-002-guide-calendar-sync-verdict.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, factory/runs/RUN-2026-12-20-7/pending-changes.md, record/track-record.md]
updated: 2026-12-20
graded: none
light: green
---

# Label audit and confidence check of the PRD-001 grill rework

grill-me step 8, before the fresh grade. Every label the rework added or changed, in PRD-001 and in DEC-003 to DEC-019, checked against its cited file with that file open. The audit of RUN-2026-12-20-6, `factory/runs/RUN-2026-12-20-6/audit.md`, still holds for the labels it covered and not changed since.

## Confidence check, decision on decision and across the bet

Each row is taken from the decision file's own Confidence row; "rests on" names only what that row names.

| Decision or bet | Confidence | Rests on, as its Confidence row names | Holds |
|---|---|---|---|
| PRD-001 headline | 0.4 | The register: Q1 0.55, Q2 0.5, Q3 0.5, Q6 0.5, Q7 0.4, Q8 0.4, Q9 0.6, Q10 0.4 | yes |
| DEC-003 | 0.4 | PRD-001 Q10 (0.4) | yes |
| DEC-005 | 0.4 | PRD-001 Q10 (0.4) | yes |
| DEC-010 | 0.4, was 0.5 | DEC-003 (0.4), DEC-005 (0.4); Q2 (0.5) | yes, after lowering |
| DEC-011 | 0.4, was 0.5 | DEC-003 (0.4), DEC-005 (0.4); Q3 (0.5) | yes, after lowering |
| DEC-014 | 0.4 | DEC-010 (0.4) | yes |
| DEC-015 | 0.4 | DEC-003 (0.4), Q10 (0.4) | yes |
| DEC-016 | 0.4 | DEC-005 (0.4) | yes |
| DEC-017 | 0.4 | DEC-003 (0.4) | yes |
| DEC-018 | 0.4 | DEC-011 (0.4), Q10 (0.4) | yes |
| DEC-004 | 0.5 | offices marking shared departures, which no office has been asked to do | yes |
| DEC-006 | 0.5 | no decision named | yes |
| DEC-008 | 0.5 | no decision named; DEC-013 (0.6) sits above it | yes |
| DEC-009 | 0.5 | PRD-001 Q3 (0.5) | yes |
| DEC-012 | 0.5 | DEC-008 (0.5) | yes |
| DEC-019 | 0.5 | DEC-012 (0.5) | yes |
| DEC-013 | 0.6 | none open; D7 and D11 rest on it at 0.5 | yes |
| DEC-007 | 0.6 | none named: it governs any read that closes a departure, whichever rule closed it | yes |
| Record, sharpest remaining risk | 0.4 | Q10 and the decisions on it, each 0.4 | yes |

The nine new track record rows match their decision files. The earlier rows for DEC-010 and DEC-011 stay as called.

## Labels the rework added or changed

| Where | Label | Backing words |
|---|---|---|
| PRD-001 D2 Why | `[E: signals/2026-11-18-guide-interviews.md]` | Priya N.'s outfitter: "Each guide also keeps a personal calendar, because they are freelance and work for other outfitters too." The line now says "at one outfitter" |
| PRD-001 D8 Why | `[E: Sam Rivera, 2026-12-20]` | His G8 answer: "I'll put that date on Q3." His own decision on Q3's date |
| PRD-001 D8 Why | `[A]` | Engineering's delivery by 5 March 2027 is another team's future work, so an assumption |
| PRD-001 D12 to D16 Why | `[I]` | Each gives its reasoning in the sentence |
| PRD-001 D17 Why | `[I]`, then `[E: context/glossary.md]` | Departure: "with a start time and a meeting point" |
| DEC-013 Context | `[E: context/glossary.md]` twice | Trip: "a length"; Departure: "One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point." |
| DEC-013 Context | `[E: signals/2026-11-18-guide-interviews.md]` | "Blocks the whole of each week in Waypoint until the roster comes out ... I'm losing bookings to protect myself from double-bookings." "Her": "How bookings reach her" |
| DEC-018 Context | `[E: context/glossary.md]` | Guide calendar: "Today it is set by hand." Block: "A date or time a guide marks as unavailable in the guide calendar." |
| DEC-019 Context | `[E: context/glossary.md]` | Departure, as above |
| DEC-013 to DEC-019, change lines and the floor | `[E: decisions/DEC-002-guide-calendar-sync-verdict.md]` | Checked by script: each quote is in DEC-002 word for word |
| DEC-013 to DEC-019, The choice | `[E: Sam Rivera, 2026-12-20]` | Checked by script: each quote is in its transcript word for word; a cut is marked with an ellipsis |
| DEC-013 to DEC-019, Baseline | `[E: factory/runs/RUN-2026-12-20-6/pending-changes.md]` or `RUN-2026-12-20-7` | Checked by script: each quoted "Before" text is in the cited file. DEC-017's "none of its rows covered the guide named" is split off as `[I]` |
| DEC-010 and DEC-011, Confidence | `[I]` | Reasoning names the decisions they rest on |
| Every "What it gives up" cell | `[I]` | Reasoning in the cell; DEC-010 row A as Sam Rivera worded it |

`--unlabelled` on PRD-001 lists rules, scope and non-scope lines, the ten rows of who may change it, decision headings, "Who and when" and "Turned down" lines, the register row and Related. None says something is true about people, the product or the world without a label elsewhere on its line.

## Changed lines

| File | Before | After | Reason |
|---|---|---|---|
| DEC-017 baseline (staged, before Sam Rivera saw it) | "no row of who may change it covered the guide named on a departure" inside an `[E]` line | Split: the quoted last row `[E]`, and "None of its rows covered the guide named on a departure." `[I]` | The cited file holds the row, not the absence |
| DEC-019 baseline (staged) | "with no word on zone-less times" inside an `[E]` line | Quotes rule 2's D11 sentence | The cited file holds the quote, not the description |

DEC-005's baseline, written in RUN-2026-12-20-6, was rechecked: its quote is RUN-2026-12-20-6 change 21's Before, word for word, with the cut marked by an ellipsis. No change is needed.

Evidence recounted: PRD-001 70 evidence, 50 inference, 5 assumption, 0.56. Every decision file's share matches its labels; the workspace check confirms them.

## After Sam Rivera's yes to change 98

Re-run on the one line change 98 touched, PRD-001 D15's Why line, with the PRD open:

| Where | Label | Backing words |
|---|---|---|
| PRD-001 D15 Why | `[I]` | Reasoning from the PRD's own rows 3, 6 and 7 and from D2, both decided before D15; "added" puts D2 in the past, as DEC-017's Context does. No quote, no file cited |

The label did not change, so the counts stay at 70 evidence, 50 inference and 5 assumption, 0.56. The new Confirmation line in the grill record quotes Sam Rivera's confirmation with its cut marked. Change 99, the change log line for 98, is shown and not applied. The workspace check after applying 98 is recorded in the hand-back.

