---
id: RUN-2026-12-20-6-audit
type: run
title: Label audit and confidence check of the PRD-001 grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-002-guide-calendar-sync-verdict.md, context/glossary.md, context/strategy.md, signals/2026-11-18-guide-interviews.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, record/track-record.md]
updated: 2026-12-20
graded: none
light: green
---

# Label audit and confidence check of the PRD-001 grill

grill-me step 8, before the grade. Every label the grill added or changed, in PRD-001 and in DEC-003 to DEC-012, was checked against its cited file, with that file open. The grill record makes no claims and carries no evidence share; its four `[A]` lines each name their test.

## Shared-bet confidence check

| Bet | Whole | Parts it depends on | Holds |
|---|---|---|---|
| PRD-001 headline | 0.4 | Q1 0.55, Q2 0.5, Q3 0.5, Q6 0.5, Q8 0.4, Q9 0.6, Q10 0.4; DEC-003 to DEC-012, 0.4 to 0.6 | yes: no part is below 0.4 |
| The outfitter design | DEC-003 0.4, DEC-005 0.4 | Q10 0.4 | yes |
| D3 and its extension D5 | DEC-004 0.5, DEC-006 0.5 | each other | yes |
| Tentative and all-day times, read on real moments | DEC-008 0.5, DEC-012 0.5 | DEC-008 for DEC-012's all-day clause | yes, after DEC-012 was lowered from 0.6 to 0.5 |
| The pilot's start date | DEC-009 0.5 | Q3 0.5 | yes |
| Busy times of a guide who leaves | DEC-010 0.5 | Q2 0.5 | yes |
| Broken company feed notice | DEC-011 0.5 | Q3 0.5 | yes |
| Checkout under way | DEC-007 0.6 | none open: it rests on the payment flow staying as it is, which the decision itself sets | yes |
| Sharpest remaining risk in the record | 0.4 | Q10, DEC-003, DEC-005, each 0.4 | yes |
| DEC-002 Go | 0.55 | Q1 0.55 (the January reach line); RES-002 0.6 | yes. PRD-001's headline (0.4) is not a part DEC-002 rests on: the Go is read on 2027-02-26 against the reach line, before any pilot, so the pilot's outcome comes after it |

Every track record row written today matches its decision file's confidence and check date.

## Labels in PRD-001 the grill added or changed

| Line | Label | Backing words in the cited file |
|---|---|---|
| D1 Why, first sentence | `[E: context/glossary.md]` | Trip: "an activity, a place, a length, a price and a description"; Departure: "One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point." "Only a date and a start time" speaks of the time fields; the meeting point is not a time |
| D1 Why, second sentence | `[E: signals/2026-11-18-guide-interviews.md]` | "Blocks the whole of each week in Waypoint until the roster comes out ... I'm losing bookings to protect myself from double-bookings." "Her": "How bookings reach her" |
| D2 Why, first sentence | `[E: signals/2026-11-18-guide-interviews.md]` | "Each guide also keeps a personal calendar, because they are freelance and work for other outfitters too." |
| D2 Why, second and third | `[I]` | Reasoning in the sentence: the guide hands the link over; no new role keeps Waypoint short of a booking system |
| D3 to D7, D9, D11 Why | `[I]` | Each gives its reasoning in the sentence |
| D8 Why, first sentence | `[I]` | Reasoning: the stop signal and goal date are the strategy's |
| D8 Why, second sentence | `[E: Sam Rivera, 2026-12-20]` | Sam Rivera: "Engineering gives Q3's estimate by 5 March, a week after the reach line". His own team's commitment, so first-hand |
| D10 Why, first sentence | `[I]` | Reasoning from who may change it, row 6 |
| D10 Why, second sentence | `[E: context/glossary.md]` | Guide calendar: "where a guide opens departures and blocks dates. Today it is set by hand." Block: "A date or time a guide marks as unavailable in the guide calendar." |
| Metrics, working-days row baseline | `[E: context/glossary.md]` | Calendar sync: "Not built." "So no office has been asked" follows from it, in the same shape as the week-six row the RUN-2026-12-20-5 grade passed |
| Metrics, tentative-closures row baseline | `[E: context/glossary.md]` | Calendar sync: "Not built." |
| Users, roles line (RUN-2026-12-20-5 minor) | `[E: context/glossary.md]` | Outfitter: "A business with two or more guides, listing under one account. Often has an office manager who handles bookings." |
| Metrics, week-six baseline (RUN-2026-12-20-5 minor) | `[E: context/glossary.md]` | Calendar sync: "Not built." |
| Risks, regulation, the G2 sentence | `[I]` | Reasoning: only the guide connects that calendar (D2), so Waypoint holds those busy times only where a guide hands them over |

Lines in `--unlabelled`: rules, scope lines, non-scope lines, metric rows whose claims carry labels in other cells, the who may change it rows, lead-ins, decision headings, "Who and when" and "Turned down" lines (the shape `write-prd` sets, which carries no label on them). None says something is true about people, the product or the world without a label elsewhere on its line.

## Labels in DEC-003 to DEC-012

| Label | Where | Backing words |
|---|---|---|
| `[E: decisions/DEC-002-guide-calendar-sync-verdict.md]` | Every quote of C1, C6, C7, C8 and criterion 4 | Checked by script against DEC-002: each quote is in it word for word |
| `[E: Sam Rivera, 2026-12-20]` | The choice, in each file | Checked by script against the transcript: each quote is in it word for word; a cut is marked with an ellipsis |
| `[E: factory/runs/RUN-2026-12-20-6/pending-changes.md]` | Each baseline | Each quotes the "Before" text of the change named: Q5's row (change 13), rule 3's "(default open: Q4)" (16), the Scope line (21), "When the office first connects the company feed" (29), rule 4 (34), rule 2's opening (1 and 40), Order 4 (44), "the Rules list ends at rule 10" (48), the Scope line on a broken feed (52) |
| `[E: signals/2026-11-18-guide-interviews.md]` | DEC-003 context | "Each guide also keeps a personal calendar, because they are freelance and work for other outfitters too." (the office manager's outfitter, so "at one outfitter") |
| `[E: context/glossary.md]` | DEC-003, DEC-011, DEC-012 context | Outfitter, Guide calendar and Block, and Departure, as above |
| `[E: context/strategy.md]` | DEC-009 context | "Stop signal: double-bookings among pilot guides do not fall by at least half in six weeks." |
| `[I]` | Every "What it gives up" cell, trade-off and confidence | Each gives its reasoning in the cell |

## Changed lines

| File | Before | After | Reason |
|---|---|---|---|
| DEC-003 to DEC-012 baselines | Five baselines described the earlier text ("had no word on", "said only", "tied to no guide", "no latest start", "said nothing of") | Each quotes the earlier text from `pending-changes.md` | The cited file holds the quote, not the description |
| DEC-010 baseline | One sentence | Split: the quote `[E]`, and "none of the ten rules said what happens when a guide leaves" `[I]` | One claim per label |
| DEC-012 confidence | 0.6 | 0.5 | No higher than DEC-008, a part it reads |

Evidence recounted: PRD-001 69 evidence, 41 inference, 4 assumption, 0.61. DEC-003 0.45, DEC-004 0.33, DEC-005 0.30, DEC-006 0.33, DEC-007 0.33, DEC-008 0.33, DEC-009 0.45, DEC-010 0.36, DEC-011 0.40, DEC-012 0.40.

## A slip found, owned here

Changes 38, 42 and 49 were shown to Sam Rivera with a closing sentence on each status line that the PRD did not get. Change 58 puts the decision file id there; it waits for his yes with changes 57 and 59.

## After changes 57 to 59

Changes 57 to 59 and their change log line added no label: PRD-001 still counts 69 evidence, 41 inference, 4 assumption, 0.61. Once the PRD linked them, the workspace check could not read DEC-003's frontmatter, because its title held a colon. DEC-003's title and heading changed from "Outfitter feeds: the office connects its own, guides theirs" to "The office connects its own feed, each guide their own". The 11 problems left in the check are all "PRD-001 builds on it, so it must be graded pass", for the record and DEC-003 to DEC-012, and clear on a pass.
