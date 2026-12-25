---
id: RUN-2026-12-20-13-grade
type: run
title: Grade for PRD-001 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, context/glossary.md, context/strategy.md, context/segments.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-009-pilot-starts-by-12-may.md, decisions/DEC-020-prd-001-story-rulings.md, prds/PRD-001-grill.md]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001 at station prd

## Inputs
- Output: prds/PRD-001-guide-calendar-sync.md, graded whole as it now stands after RUN-2026-12-20-13; no write-prd row in record/track-record.md for this run (none needed: the call and its 0.4 row from RUN-2026-12-20-3 stand).
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: skills/write-prd/SKILL.md, its Definition of done section only
- Sources read: the six signals the PRD cites; context/glossary.md, context/strategy.md, context/segments.md, context/personas/anti-operator-wants-a-back-office.md; factory/runs/RUN-2026-12-02-1/calibration.md; decisions/DEC-002, DEC-008, DEC-009 and DEC-020; prds/PRD-001-grill.md as a test-result file; factory/reversibility.yaml; .factory/config.yaml for the owner; the unlabelled-line listing and the workspace check
- Destination: Sam Rivera's approval of PRD-001 again, an approved artifact changed (`amend-approved-artifact`, Amber); the PRD stays in the team's workspace
- Plan: about 75 numbers, 135 labelled claims, 22 frontmatter links, 15 source paths, 5 related links; passes run in sequence, with Rule 1 read against every rule, scope line, goal row, risk and open question

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, users, goals and success metrics, scope, non-scope, rules and open questions present; IDEA-002 and DEC-002 in links and Related |
| Definition of done | pass | Every required section present; Why opens with its governing thought and has the stage table; every metric has a baseline or a measured-by date; every open question has owner, date, what it blocks, confidence; Risks stands in for risk-register with a register row; one minor on rule 14 (finding 1) |
| Numbers | pass | about 75 traced, 0 wrong, 0 untraced with [E]; funnel recomputed: 656 of 24,975 = 2.63%, 203 of 8,408 = 2.41%, 230 of 8,337 = 2.76%, 656 of 921 = 71%, 45% of 2.76 = 1.24; 251 of 702 = 35.8%; 61 - 6 = 55; 17 + 9 + 8 = 34; 12 May + 42 days = 23 June, a week before 30 June |
| Claims | pass | by level: L1 7, L2 18, L3 42, L4 0, L5 2, L6 1 (the calibration file, cited for what the calibration found); unsupported 0; three body quotes and four change log quotes unverifiable (finding 2) |
| Labels | pass | evidence share stated 0.52, recomputed 70 of 135 (70 [E], 57 [I], 8 [A]) = 0.52; every line the unlabelled listing returned is a lead-in, scope, rule, row, order, decision or link line |
| Contract | pass | baseline 2.8 per 100 platform-wide and the headline's measured-by date; trade-off named; confidence 0.4 with what moves it; check date 30 June 2027 with what is read |
| Frontmatter | pass | all fields valid; title 50 characters, sentence case; owner Sam Rivera matches config; status in-review with graded fail and light red from the last grade, for the caller to update |
| Links | pass | every link id and source path resolves; the workspace check reports only the expected "must be graded pass" line |
| Voice | pass | no em dash, no banned word, sentence case headings |
| Destination | pass | no sensitive data beyond the workspace's own; the next action is Amber and waits on Sam Rivera |

Rule 1 read against the rest. Every rule, scope line, goal row, risk and open question agrees with Rule 1 as amended. Scope (Read busy and free times only) keeps the same three things and the rule 14 counts. Rule 2 closes on busy or tentative times, which Rule 1 now keeps the mark for. Rule 5 holds a tentative time as busy. Rules 7, 11 and 12 delete times but not the counts, as rule 14 says. What this PRD decides, Why line 4, the Rules stage, Risks (Personal data, Regulation, the register row), Q2 and Q3 all name the tentative mark and the rule 14 counts. Each goal row's data is something a rule or scope line lets the product keep: booking data by guide, support's record of where the other sale was made, feed status, the office list's timing (rule 10, D5), and the two counts (rule 14) for the tentative row, read at week six before rule 14 deletes them.

Change log quotes. The RUN-2026-12-20-11 reversal ("I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended.") is word for word against DEC-020 call 1. Its nested Scope quote matches the Scope line as it stands. The other RUN-2026-12-20-11 answers, the RUN-2026-12-20-12 answer and the RUN-2026-12-20-13 answer sit only in run files I may not read (finding 2).

## Findings
1. Minor. Definition of done (every rule is testable). Rules 5 and 14. Rule 5 ends a tentative time's hold "until it leaves the feed or a read shows it free"; rule 14 raises the second count only "When a time still marked tentative leaves the feed at a read that works", and its test covers only a deletion. A tentative time a read shows free, still in the feed, is neither counted as never firmed up nor named in the Goals note's list of ways the share reads high or low. Evidence: Rule 5 and rule 14 as written; Goals and success metrics, the paragraph on the tentative row's assumptions. Fix: say in rule 14 whether a tentative time a read shows free counts as never firmed up, and if not, add it to the Goals note.
2. Minor. Claims (unverifiable). What this PRD decides, three [E: Sam Rivera, 2026-12-20] quotes; Change log, the RUN-2026-12-20-11 answers on the Rule 1 text and the Scope line, the RUN-2026-12-20-12 answer and the RUN-2026-12-20-13 answer. Each is held only in a run file outside what the grader may read, so word for word cannot be checked. Evidence: DEC-009 confirms the D8 quote and DEC-020 the RUN-2026-12-20-11 reversal; no readable file holds the rest. Fix: none needed in the PRD; a decision file or the grill record that holds the answers word for word would make them checkable.

## Unverifiable
- What this PRD decides, three Sam Rivera quotes ("Confirm the outline...", "Rule 5 wins...", "Yes, go without risk-register..."): held in run files.
- Change log, RUN-2026-12-20-11 (the Rule 1 and Scope answers), RUN-2026-12-20-12 and RUN-2026-12-20-13 answers: held in run files.
- Change log, RUN-2026-12-20-13: which lines changed in that run, against which the seven changes A to G are named, cannot be read without the run's own files.

## Assumptions to state
- A feed keeps a tentative time in the feed until it firms up or is cancelled; a feed that drops past times from a rolling window would raise the never-firmed-up count for times that simply passed.
- Rule 14's first count includes closures made by times marked tentative, since Rule 1 calls every stored time a busy time, though rule 14 also uses "busy" for a time no longer tentative.
- The two rule 14 counts can be read at week six by some route outside Waypoint's screens (rule 14 says nothing in Waypoint shows them), and that route is in place before the pilot.
- Rule 1's "start and end" are kept in the form the feed gives them (a date, a time with no zone, or a real moment), so rule 2 can read all-day and zone-less times in each departure's local time (D11, D17).
- Reading a feed, which handles titles and attendees for a moment before they are dropped, sits inside the adviser's review although Why line 4 says the legal question covers only what is held.

## Contract
- Baseline: about 75 numbers (about 75 traced, 0 wrong, 0 untraced); 135 labelled claims (70 evidence: L1 7, L2 18, L3 42, L5 2, L6 1; 57 inference; 8 assumption; 0 unsupported); 10 of 10 rubric rows pass; 2 minors.
- Trade-off: none needed; fixing finding 1 adds one clause to rule 14 and perhaps one to the Goals note.
- Confidence: medium. Every figure and [E] line was read against its file in full, but seven quotes of Sam Rivera sit in run files I may not read; a readable record of those answers would raise it to high.
- Check date: 2027-01-19, when `check-factory` asks whether anything this grade passed, above all the tentative row and rule 14, turned out wrong.

GRADE: pass LIGHT: amber
