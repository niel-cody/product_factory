---
id: RUN-2026-12-03-2
type: run
title: Rework the persona panel with the grader's findings
status: draft
station: context
owner: Sam Rivera
links: [CTX-001, CTX-002]
sources: [factory/runs/RUN-2026-12-02-1/grader.md, factory/runs/RUN-2026-12-02-1/calibration.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/listing-funnel.csv, record/metrics/marketplace-monthly.csv, context/strategy.md]
updated: 2026-12-03
graded: none
light: green
---

# Rework the persona panel with the grader's findings

This run reworks RUN-2026-12-02-1, which the grader failed (GRADE: fail, LIGHT: red), using every finding in `factory/runs/RUN-2026-12-02-1/grader.md`. It is a simulated session: Waypoint, Sam Rivera and every signal are invented, and an agent played Sam Rivera.

## Asked

Sam Rivera answered: "Rework it with the findings." 3 December 2026.

## Station

context, skill build-personas. Action class write-workspace-draft (Green). The files of RUN-2026-12-02-1 are left as they were; its `grader.md` and `outputs.md` were not touched.

## Gate

- Action class of the writes: write-workspace-draft, Green.
- Autonomy level: 1.
- Every changed file: `graded: none`, `light: green`, `updated: 2026-12-03`, and a change log line naming this run.

## Findings and fixes

| # | Severity | Finding | Fix |
|---|---|---|---|
| 1 | Major | Segments said every interviewed guide called 12% fair | Now three of six, with the other three silent on commission. Rechecked the drop: no guide named commission as a reason to list elsewhere (the reasons named were sync and full fare up front), so the signals still never split on price and the axis stays dropped. The case is stated as weaker, and price-led guides join lapsed guides on the blind-spot list in the README. PER-001's price line corrected to two of its three solo guides |
| 2 | Major | "Team requests ended in email quotes and bank transfers off Waypoint" was cited to the support export, which holds one email quote with an unknown outcome | Rewritten in segments and PER-006 as separate lines, each cited to its own file: outfitters take team days off Waypoint (interviews); one email quote, outcome unknown (support); counter-example, a team of 11 set up on Waypoint (reviews). PER-006 stays in "one route of several", now labelled an inference, and question 5 of its plan tests it |
| 3 | Major | Outfitters "four to 15 guides"; team "10 to 20"; README "outfitters with five or more guides" | Outfitters now "four and 11 in the two interviewed" in segments, PER-002 and PER-007, cited to the interviews. PER-006 scale now "outfitters quote team days for 12 to 20" (interviews) with "teams of 14 and 11" (support, reviews). PER-002's day line now a team of 12 to 20. README's "what would change it" names the two outfitters with four and 11 guides |
| 4 | Major | PER-005's "what makes them leave is a ruined day" was labelled evidence | Relabelled `[I]` with its reasoning; the traced one-star line stays `[E]`. A validation plan added to PER-005, question 1 tests it. README seats row no longer says "no rebooking" |
| 5 | Major | PER-009's Channels line was labelled evidence | Relabelled `[I]`: no interviewee said it. PER-009 fell to 0.41, so it is now `proto: true`, its heading reads "Proto-persona:", and it has a validation plan. The README names it with "(proto)" |
| 6 | Minor | Split citations | Segments axes table now has a guide-side and a traveller-side reason per axis, each with its own label; the Side bullet split in two. PER-005's work-round line split (support, reviews). PER-008 Power split (strategy for whether a trip runs, interviews for group size and who is safe), and its weather-rule frustration split (competitors, support). PER-007 "Can block" now says the strategy's measure is not yet tracked. Also split, found on the same sweep: PER-001's sync and commission line, PER-002's full-fare line, PER-003's experience and listing-funnel lines, PER-004's double-booking line |
| 7 | Minor | One cell marked "gap" (low stakes) | Outfitter on Waypoint alone is now "not a target", linked to the strategy's "will not become a booking system for outfitters". Every cell is now covered, gap that matters, or not a target |
| 8 | Minor | README seats table said PER-004 and PER-005 can say no | Now "no, not formally", matching their Power sections. PER-006 gained "Pays" and "Can say no" lines so the budget-holder row matches its file |
| 9 | Minor | PER-007 said "Waypoint caused five clashes" | Now "several clashes on Waypoint, each a seat sold somewhere else first" |
| 10 | Minor | "five in one October" kept a figure unique to one interviewee | Banded to "several in one month" in PER-002 and PER-007. Safety scan re-run, recorded in `factory/runs/RUN-2026-12-03-2/safety-scan.md` |
| 11 | Minor | 19 labels cited `factory/runs/RUN-2026-12-02-1/input.md` | Change log lines in every file are now unlabelled metadata, said so under each heading, and leave the evidence counts. README calibration and realism lines cite `calibration.md`; the safety-scan line cites the new `safety-scan.md`. The segments "Agreed" section became a change log |

## Effect on the shares

| File | Before | After |
|---|---|---|
| PER-001 | 0.85 | 0.82 |
| PER-002 | 0.87 | 0.87 |
| PER-003 | 0.80 | 0.78 |
| PER-004 | 0.84 | 0.82 |
| PER-005 | 0.86 | 0.70 |
| PER-006 | 0.29 | 0.28 |
| PER-007 | 0.81 | 0.81 |
| PER-008 | 0.79 | 0.77 |
| PER-009 | 0.60 | 0.41, now proto |
| PER-010 to PER-014 | 0.13, 0.43, 0.10, 0.19, 0.19 | 0.09, 0.41, 0.05, 0.15, 0.15 |
| CTX-004 segments | 0.84 | 0.80 |
| CTX-005 README | 0.33 | 0.35 |

The panel's share is now 0.71 (it was 0.75); the five synthesis personas average 0.80 (were 0.84).

## The call

Unchanged: the first-time traveller is still the gap that matters most, with the same confidence (0.6) and check date (2027-03-02). The track record row stands as written.

## Sam Rivera's answers in this run

- On the whole rework: "Rework it with the findings."
- No other question needed a decision. The PER-006 cell was kept on the evidence above, and the new outfitter cell mark follows the strategy, which Sam Rivera owns and approved on 1 December 2026.
