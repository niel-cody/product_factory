---
id: RUN-2026-12-20-12-grade
type: run
title: Grade for PRD-001 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-020-prd-001-story-rulings.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md, factory/line.yaml, factory/reversibility.yaml, record/track-record.md]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001 at station prd

## Inputs
- Output: `prds/PRD-001-guide-calendar-sync.md`, graded whole as it stands after the RUN-2026-12-20-12 rework; its track record row (2026-12-20, write-prd, RUN-2026-12-20-3) still matches the PRD's call, 0.4 and 2027-06-30, so the rework needed no new row.
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: skills/write-prd/SKILL.md, the Definition of done section only
- Sources read: the PRD's cited sources (the six signals, the strategy, the glossary, the segments, the anti-persona file, DEC-002, the calibration test result), the grill record as a test-result file, DEC-008 (root of D7) and DEC-020 (the reversed ruling the RUN-2026-12-20-11 change log quotes), the id and status lines of every linked file, `factory/line.yaml`, `factory/reversibility.yaml`, the owner field of `.factory/config.yaml`; the workspace check's unlabelled list, each line read
- Destination: Sam Rivera's approval of the amended PRD, `amend-approved-artifact` (Amber), inside the workspace; no send or publish is lined up
- Plan: 76 numbers, 135 labelled claims (70 evidence, 57 inference, 8 assumption), 22 links and 15 source paths; passes run in sequence

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, users, goals and success metrics, scope, non-scope, rules and open questions present; links to IDEA-002 and DEC-002 |
| Definition of done | pass | Every item met except two minors: Q3 does not name the tentative row it holds up (finding 2); rule 5 reads two ways for a tentative time (finding 3) |
| Numbers | pass | 76 traced, 0 wrong, 0 untraced |
| Claims | fail | by level: L1 8, L2 16, L3 42, L4 0, L5 2, L6 2; unsupported 0; one inference the PRD's own rules now contradict (finding 1) |
| Labels | pass | evidence share stated 0.52, recomputed 70 of 135 = 0.52; no guess labelled evidence; every unlabelled line is a rule, scope, non-scope, decision, order or question line |
| Contract | pass | Baseline 2.8 per 100 with source; trade-off; confidence 0.4 with what moves it; check date 2027-06-30 with what is read; no part of the bet below 0.4 |
| Frontmatter | pass | status in-review, station prd, graded fail and light red until this grade, evidence matches, title 50 characters, owner matches config |
| Links | pass | all 22 ids resolve; all 15 source paths exist; every `[E]` path is in sources |
| Voice | pass | no em dashes, no banned words, sentence case headings |
| Destination | pass | nothing Amber or Red is set to run without Sam Rivera; no named party's figures or contact details |

## Findings
1. Major. Claims. Why, the fourth line that holds it up (line 60): "So the scope is narrow before the build starts, and the legal question is about busy times alone. [I]" The PRD's own rules now make it wrong. Evidence: Q2 (line 215) asks what the law asks of holding "a guide's busy times, whether each is marked tentative, and counts of the departures they closed (rule 14)"; the register row (line 189) reviews the tentative mark and "the pilot counts kept for each guide (rule 14)"; rule 14 (line 161) keeps counts that are not busy times; Risks (line 182) says those counts "are data about each pilot guide too". The second line of "It does not decide" (line 27) also still frames the adviser's question as "holding a guide's busy times" only. Fix: rewrite the Why line so the legal question covers busy times, whether each is marked tentative, and the rule 14 counts, and widen line 27 to match Q2.
2. Minor. Definition of done (every open question names what it holds up). Q3 (line 216). The tentative row's second assumption (line 116) says whether the three kinds of feed mark tentative times in a form the read can use is settled "with the feed formats (Q3) [A]", and the grill record says the same (PRD-001-grill, line 88: "Tested by the engineering estimate (Q3), which reads the feed formats"). Q3 asks only about refresh, broken-feed notice and cost, and its Blocks cell names Order 3, the Build stage and the broken feed line, not the tentative row. If no feed marks tentative times, the row has nothing to read and no question is set to find out. Fix: add the tentative mark to Q3's question and name the tentative row in its Blocks cell.
3. Minor. Definition of done (every rule is testable). Rule 5 (line 152), rule 3's last sentence, Scope "Choose per departure" and row 4 of who may change it keep a departure closed while it is "still busy in a connected feed" or "the feed still reads busy". Rule 14 now sets busy against tentative ("firms up when a later read shows it busy ... and is then stored as busy"), while rule 2 says "A time marked busy or tentative closes a departure". A tester whose tentative time closed a departure cannot tell whether anyone may reopen it while the time is still tentative. Fix: say "busy or tentative" in rule 5 and the lines that echo it, or define once that a busy time includes a tentative one.
4. Minor. Unverifiable. Change log, the RUN-2026-12-20-11 and RUN-2026-12-20-12 lines. Three of Sam Rivera's four quoted answers could not be checked word for word (see Unverifiable). The fourth, "I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended.", matches DEC-020 call 1 word for word. The quoted Rule 1 and Scope texts agree with the lines as they now stand, once the RUN-2026-12-20-12 changes the change log lists are applied. Fix: none needed from the doer if the quotes are exact; a copy of each yes in a file the grader may read, such as a decision file like DEC-020, would let the next grade check them.

## Unverifiable
- Change log, RUN-2026-12-20-11: "I say yes to this after text, exactly: ..." and "Yes to the Scope line exactly as you drafted it in RUN-11's outputs.md: ..." are held only in that run's own files, which the grader may not read.
- Change log, RUN-2026-12-20-12: "Yes to changes 1 to 9, exactly as drafted in RUN-2026-12-20-12. Your option is better than mine: count closures, not times." is held in the same place, and so are the drafts of changes 1 to 9 it approves.
- The four `[E: Sam Rivera, 2026-12-20]` lines (lines 31, 33, 35 and D8) have no file outside the PRD; each is a decision about Sam Rivera's own work, so it is the right label.

## Assumptions to state
- Support's record of where each pilot double-booking's other sale was made is kept outside the feed data rule 1 limits, so the diagnostic row's data is not caught by rule 1.
- Sam Rivera can read the rule 14 counts at week six although "Nothing in Waypoint shows the counts", which means an export or a data request outside the product.
- Two tentative times with the same start and end on one feed are rare enough that matching on start and end alone does not skew the second count.

## Contract
- Baseline: 76 numbers (76 traced, 0 wrong, 0 untraced); 135 claims (70 evidence: L1 8, L2 16, L3 42, L5 2, L6 2; 57 inference; 8 assumption; 0 unsupported); 9 of 10 rubric rows pass. Every goal row's data is something a rule lets the product keep: booking data, feed status, office records, support's record and the rule 14 counts. Apart from finding 1, no rule, scope line, goal, risk or open question disagrees with Rule 1.
- Trade-off: the cheapest fix is one rewritten line in the Why and one in "It does not decide", plus a clause in Q3; it costs the Why its claim that the legal question is narrow.
- Confidence: medium. Three of the four change log quotes sit only in run files the grader may not read; a readable copy of each would make it high.
- Check date: 2026-12-21, the re-grade after the doer's fix.

GRADE: fail LIGHT: red
