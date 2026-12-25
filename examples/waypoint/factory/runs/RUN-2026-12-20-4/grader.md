---
id: RUN-2026-12-20-4-grade
type: run
title: Grade for PRD-001 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001, IDEA-002]
sources: [prds/PRD-001-guide-calendar-sync.md, ideas/IDEA-002-guide-calendar-sync.md, record/track-record.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/personas/README.md, factory/reversibility.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001 at station prd

A fresh grade of the rework. One major (rules 3 and 5 give opposite results for an outfitter's departure) and four minors.

## Inputs
- Output: `prds/PRD-001-guide-calendar-sync.md`; `ideas/IDEA-002-guide-calendar-sync.md` for its `links` entry and change log line only; the write-prd row in `record/track-record.md`.
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: skills/write-prd/SKILL.md, with references/prd-format.md and references/why-and-validation.md
- Sources read: every file in PRD-001's `sources` that it cites with `[E]` (the funnel CSV, the cause review, the guide interviews, the support export, the app store reviews, the competitor pricing summary, the strategy, the glossary, the persona README, DEC-002), and Sam Rivera's two answers of 2026-12-20 as given to the grader word for word. RES-002 and the product brief sit in `sources` and `links` with no `[E]` in the body; their existence was checked.
- Destination: the grill station (`grill-me`, a grill record in `prds/`), class `write-workspace-draft`, Green.
- Plan: about 60 numbers, 95 labelled claims, 9 links and paths; passes run in sequence by one agent.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, users, goals and success metrics, scope, non-scope, rules and open questions present; links to IDEA-002 and DEC-002 in frontmatter and Related |
| Definition of done | fail | Rules 3 and 5 conflict on an outfitter's departure, and the office has no refusal words (finding 1) |
| Numbers | pass | about 60 traced, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 0, L2 25, L3 43, L4 0, L5 0, L6 4; unsupported 0; three [E] lines rest on a summary or an [A] line (findings 3, 4) |
| Labels | pass | evidence share stated 0.76, recomputed 72 of 95 = 0.76 |
| Contract | pass | baseline (2.8 per 100, funnel CSV), trade-off, confidence 0.4 with what moves it, check date 30 June 2027; track record row matches |
| Frontmatter | pass | all fields valid; title 50 characters, sentence case; every source path exists |
| Links | pass | IDEA-002, DEC-002, RES-002, CTX-002 exist; Related paths resolve; IDEA-002 links back to PRD-001 |
| Voice | pass | no em dashes, no banned words, sentence case headings, no "the user" |
| Destination | pass | no personal or sensitive data beyond the anonymised signals; next action Green |

## Findings
1. Major. Definition of done ("every rule is testable"; "refusal words wherever someone can be turned away"). Rules, rules 3 and 5, and the who may change it table, rows 3 and 4. On an outfitter account the two rules give opposite results for the same test. Rule 3 and row 3 let the office choose, departure by departure, whether a busy time closes a departure, and Q4's recommended option A says the departure "closes until the office opens it". Rule 5 and row 4 say that while the time is busy "nobody can reopen it in Waypoint". A tester whose office switches a closed departure to open while the feed is still busy cannot tell which result is right. Row 4 also puts the office under "can view, not change" but gives refusal words only to the guide, and rule 5's words ("your connected calendar") are written for the guide, not the office. Evidence: PRD lines 117, 142, 144, 156, 157, 199. Fix: say whether the office's choice can open a departure that a busy time closed; then scope rule 5 to solo guides, or to outfitter departures the office has set to close, and give the office its own refusal words in row 4.
2. Minor. Definition of done ("The Why opens with one governing thought"). Why, line 49. The Why opens with the situation, and the governing thought is the fourth sentence, in bold. why-and-validation.md has a single sentence open the Why and the answer repeat it word for word. Its `[I]` also gives no reasoning in the sentence: the reasoning (55 of 100) sits in line 53. Fix: open the Why with the governing thought, keep the situation, complication, answer paragraph, and put "because 55 of the last 100 began where a read can see" inside the labelled sentence.
3. Minor. Labels ("cite the signal, not the summary"). Line 49 cites the strategy for "Most guides keep their real availability somewhere else and copy it to Waypoint by hand", a line the strategy itself labels `[E: signals/2026-11-18-guide-interviews.md]`. Line 87 cites the persona README for "they agree on four of five calibration questions", a line the README labels `[E: factory/runs/RUN-2026-12-02-1/calibration.md]`. Fix: cite the interviews (5 of 6) and the calibration file.
4. Minor. Labels. Risks, line 164. "Reading a guide's calendar means holding data about their other clients. [E: context/strategy.md]" The strategy's calendar data bullet ends `[A]`, so the `[E]` lifts an assumption to evidence. The interviews do hold it: one solo guide takes private days from past clients into her phone calendar, and one outfitter's freelance guides keep personal calendars because they work for other outfitters too. Fix: cite `signals/2026-11-18-guide-interviews.md`, or label the line `[A]`.
5. Minor. Definition of done (prd-format.md: "Each place a question holds up says so beside it"). Risks, the register row. Q2 and Q5 both list "the register row in Risks" under Blocks, but the row carries no `open: Q2` or `open: Q5`. Fix: add both markers to the row.

## Unverifiable
- None. Sam Rivera's two answers were given to the grader word for word, and both quotes in the PRD match them.

## Assumptions to state
- The 50 pilot guides are chosen by 26 February 2027, so their own baseline over "the 12 weeks before" can be measured by that date.
- The support lead keeps the 14 December method for the January review, including the rule for counting seat counts under their place.
- Feeds from the three sources keep publishing busy times without a login change through the pilot.
- A double-booked traveller moved to another date is recorded as a cancellation, so the per-guide count holds the same events as the funnel (the glossary assumes this).
- The data protection adviser answers before the pilot can start, not only before 26 February.

## Contract
- Baseline: about 60 numbers (about 60 traced, 0 wrong, 0 untraced); 95 claims (25 at level 2, 43 at level 3, 4 at level 6, 20 inferences, 3 assumptions, 0 unsupported); 9 of 10 rubric rows pass; findings: 0 blockers, 1 major, 4 minors.
- Trade-off: the cheapest fix for the major is one sentence deciding whether the office's choice can reopen a busy departure. Either answer changes a rule, so it may need Sam Rivera before the grill rather than at it.
- Confidence: high. Every figure recomputes from files I read in full, and the major rests on the PRD's own rules side by side. It would fall only if a source I did not open (the persona files, RES-002) changed a level.
- Check date: 2026-12-21, the re-grade after the doer's fix.

GRADE: fail LIGHT: red
