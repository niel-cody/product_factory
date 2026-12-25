---
id: RUN-2026-12-20-14-grade
type: run
title: Grade for PRD-001 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml, prds/PRD-001-grill.md, ideas/IDEA-002-guide-calendar-sync.md, research/RES-002-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-003-outfitter-feed-roles.md, decisions/DEC-004-undecided-departures-close.md, decisions/DEC-005-company-feed-per-guide.md, decisions/DEC-006-no-read-before-office-list.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-009-pilot-starts-by-12-may.md, decisions/DEC-010-guide-leaves-outfitter.md, decisions/DEC-011-broken-company-feed-notice.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-013-departure-end.md, decisions/DEC-014-departed-guide-departures-close.md, decisions/DEC-015-who-records-a-leaver.md, decisions/DEC-016-untied-company-feed.md, decisions/DEC-017-office-names-the-guide.md, decisions/DEC-018-guide-closes-by-hand.md, decisions/DEC-019-zone-less-busy-times.md, decisions/DEC-020-prd-001-story-rulings.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001 at station prd

## Inputs
- Output: `prds/PRD-001-guide-calendar-sync.md` (about 11,500 words), graded whole and fresh, not only the lines RUN-2026-12-20-14 changed
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: `skills/write-prd/SKILL.md`, its Definition of done section
- Sources read: every source in the PRD's `sources` field; DEC-003 to DEC-020 in `decisions/`; `prds/PRD-001-grill.md` as a test-result file; `factory/runs/RUN-2026-12-02-1/calibration.md` as the cited test result; `factory/line.yaml`; `factory/reversibility.yaml`; `.factory/config.yaml` for the owner; the earlier rows of `record/track-record.md`; the standards and this skill's references. The unlabelled-line list from `scripts/check-workspace.mjs --unlabelled` was read line by line. The workspace check passes.
- Destination: the next action is Sam Rivera approving PRD-001 again, which changes an artifact he approved before (`amend-approved-artifact`, Amber). It waits for him; nothing is set to run without a person. The PRD stays in the team's own workspace.
- Plan: about 95 numbers, 135 labelled claims (70 `[E]`, 57 `[I]`, 8 `[A]`), 11 quotes of Sam Rivera, about 60 internal citations (PRD-001 Dn, rule n, row n, DEC-002-Cn, Qn), 22 links and 15 source paths. Passes run in sequence by one agent, because no sub-agent tool was available. Special checks asked for: every rule, scope line, goal, risk and open question against Rule 1 and rule 14; every citation against the section it names; every measure's data against what a rule lets the product keep; every amendment line in the change log for a word-for-word quote of Sam Rivera.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, users, goals and success metrics, scope, non-scope, rules and open questions present; links to IDEA-002 and DEC-002 |
| Definition of done | pass | All eleven items met; minor 1 on the tentative row's name |
| Numbers | pass | about 95 traced or set by a cited decision, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 7, L2 16, L3 42, L4 0, L5 2, L6 3; unsupported 0 |
| Labels | pass | evidence share stated 0.52, recomputed 70 of 135 = 0.52 |
| Contract | pass | baseline 2.8 per 100 sourced, trade-off, confidence 0.4 with what moves it, check date 2027-06-30 |
| Frontmatter | pass | all fields valid; title 50 characters |
| Links | pass | every linked id and source path exists; minor 2 on one citation |
| Voice | pass | no em dashes, no banned words, sentence case headings |
| Destination | pass | next action Amber and waits for Sam Rivera; no contact details or named party's figures |

What was checked and held:

- **Rule 1 and rule 14 against the rest.** Scope (read busy and free times only, remove a feed), rules 2, 5, 6, 7, 11 and 12, the Goals note, Risks (personal data, regulation, the register row), Why line 4, the Rules stage, What this PRD decides, Q2 and Q3 all agree with Rule 1 and rule 14. Rule 5's tentative clause and rule 14's "gone from the feed or shown free, whichever comes first" now end a tentative time at the same read, and the Goals note says the same.
- **The changed citation.** Rule 14's fifth sentence cites PRD-001 D8 for "by 30 June 2027 at the latest". D8 holds that date ("leaves a week to read it before 30 June"), and DEC-009 carries it. 12 May 2027 plus six weeks is 23 June, a week before 30 June. DEC-020 call 25 also reads rule 14's fifth sentence beside D8.
- **Every other citation.** All PRD-001 D1 to D17, rule n, row n, Order n, Qn and DEC-002-C1 to C9 citations point to a section that holds what they are cited for, apart from minor 2. Q10's "rows 2, 8 and 10", D10's "row 6", D13's "row 2", D15's "rows 3, 6 and 7" and the register row's "second row" each name the right row.
- **Measures' data.** The headline, the platform-wide rate and the departure-days guardrail use booking data; the diagnostic row uses support's record (DEC-002-C9, Dependencies); the week-six feed guardrail uses the read state Scope keeps; the tentative row uses rule 14's two counts, read at week six before rule 14 deletes them. The working-days row's dates sit outside Rule 1, which governs what comes from a feed (see Assumptions).
- **Change log quotes.** Every line for a change made after Sam Rivera's approval in RUN-2026-12-20-10 (RUN-11, RUN-12, RUN-13 and both RUN-14 lines) quotes his answer, and the RUN-12 frontmatter line changes status only. Two of the 11 quotes were checked word for word in other files: the D8 quote against DEC-009 and the RUN-11 reversal against DEC-020. The other nine are his own record, labelled or logged with name and date, and no readable source contradicts them.

## Findings
1. Minor. Definition of done (success metrics). Goals and success metrics, the tentative row's Metric cell. It reads "as a share of all closures among pilot guides", but rule 14's first count holds only "the closures their busy times make"; closures by hand (rule 13) and for a departed guide (rule 11) are in no count. The Source cell ("the second over the first") gives the intended reading, so the row can be read, but the name says more than a rule keeps. Evidence: rule 14, first sentence; the row's Source cell. Fix: "as a share of all closures made by busy times among pilot guides".
2. Minor. Links (citations). Scope, Read busy and free times only, second sentence. The closing "(DEC-002-C1)" covers "titles, descriptions, locations and attendees", where DEC-002-C1 rules out only "seat counts, event titles or attendees"; the same sentence says descriptions and locations are this PRD's own exclusion. Evidence: `decisions/DEC-002-guide-calendar-sync-verdict.md`, the DEC-002-C1 row. Fix: drop the trailing citation, or move it to sit after "attendees" in the first clause.

## Unverifiable
- Nine of the 11 quotes of Sam Rivera (the three answers under What this PRD decides; the RUN-11 yes to the Rule 1 and Scope text; the RUN-12, RUN-13 and both RUN-14 answers): the words appear in no file a grader may read. Each is his own record, about his own decision, and nothing readable contradicts them. Not a finding.

## Assumptions to state
- The prototype station, switched off in `factory/line.yaml` until `prd-to-prototype` ships, runs (or a prototype is made another way) before build, so the Value test in the stage table and Order 1 can happen.
- The working-days row's dates (the first feed connected on a pilot outfitter account, and the office seeing its list) are kept under D5, and rule 14's "and no times" means no busy times, so the two do not clash. No line says so.
- A tentative time whose end passes while still tentative, and which then drops off a feed that does not publish past events, counts as never firmed up under rule 14 and pushes the tentative share up. The Goals note names the other ways the share reads high or low but not this one.
- Support's record of where the other sale was made holds the kind of place only, not the guide's other client, so it needs no line in the adviser's review.
- The week-six counts reach Sam Rivera by a route rule 14's "Nothing in Waypoint shows the counts" allows. DEC-020 call 25 sets a one-off export; the PRD does not name it.

## Contract
- Baseline: about 95 numbers (all traced or set by a cited decision, 0 wrong, 0 untraced); 135 labelled claims (70 evidence: L1 7, L2 16, L3 42, L5 2, L6 3 where each L6 line is a claim about its own file; 57 inference; 8 assumption; 0 unsupported); 10 of 10 rubric rows pass; 2 minors.
- Trade-off: none needed. The two fixes are a few words each and change no rule, scope line or target.
- Confidence: medium. Every `[E]` line was read against its source and the share recounted, but nine quotes of Sam Rivera cannot be checked against another file, and one agent read 11,500 words in sequence. A second reader on rules 1 to 14 against Goals would raise it.
- Check date: 2027-01-19, when `check-factory` asks whether anything this pass let through turned out wrong.

GRADE: pass LIGHT: amber
