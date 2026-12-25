---
id: RUN-2026-12-21-6-grade
type: run
title: Grade for REV-002 at station signal, after rework
status: draft
station: signal
owner: Sam Rivera
links: [REV-002]
sources: [ideas/REV-002-leadership-review-of-the-support-test.md, factory/runs/RUN-2026-12-21-5/seat-returns.md, ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-010-guide-leaves-outfitter.md, signals/2026-11-30-group-requests.csv, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/product-brief.md, context/personas/README.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-21
graded: none
light: green
---

# Grade for REV-002 at station signal, after rework

## Inputs
- Output: ideas/REV-002-leadership-review-of-the-support-test.md, as reworked in RUN-2026-12-21-6, graded fresh.
- Done when: "idea has problem, hypothesis, success metric and at least one source, and is de-duplicated against every other idea"
- Definition of done: skills/leadership-review/SKILL.md, with its references review-format.md and seat-picking.md for shape and method.
- Sources read: every path in the output's `sources` field and every `[E: ...]` label; factory/runs/RUN-2026-12-21-5/seat-returns.md, all eight briefs and answers; the eight files in that run's `briefs/` and `answers/`, matched to seat-returns.md; every status line in `decisions/`; DEC-010's frontmatter; the seat files in councils/seats/ as copied into the briefs. No `input.md`, `outputs.md`, `audit.md` or earlier `grader.md` was read.
- Destination: the next action is putting the review's eight questions to its owner, Sam Rivera, inside the workspace. Its class is `write-workspace-draft`, Green: the questions sit in a workspace draft read by the workspace owner, nothing leaves the workspace and nothing approved changes.
- Plan: 83 figures and dates; 23 evidence claims, 41 inferences, 2 assumptions and 45 seat-return pointers; 50 seat changes mapped to 23 ranked changes; 8 clashes; 4 links and 11 source paths. Passes run in sequence in one fresh pass, section by section, because this client gave the grader no sub-agents.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Read against a review at station signal. Problem: the question names the subject, the cost and who decides (Convened). Hypothesis and success metric: carried by the subject, REV-001; the review's check date names what is read on 2 March 2027. At least one source: 11 listed, all present. De-duplicated: REV-001 and REV-002 are the only reviews in the workspace, and no other answers this question |
| Definition of done | pass | Every item met; see the findings for two minors on how a quote and a floor ground are written |
| Numbers | pass | 83 traced, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 3, L2 12, L3 8, L4 0, L5 0, L6 0; unsupported 0. L2 counts 4 claims about what DEC-001 and REV-001 themselves say, checked in those files. All 45 seat-return pointers carry what the answers say |
| Labels | pass | evidence share stated 0.35, recomputed 23 of 66 = 0.35 |
| Contract | pass | Baseline, trade-off, confidence (low, 0.35) and check date (2027-03-02) all present |
| Frontmatter | pass | All fields present; title 58 characters, sentence case; status in-review; owner a person |
| Links | pass | REV-001, IDEA-001, DEC-001 and DEC-002 exist; all 11 source paths exist; seat file links resolve to councils/seats/ |
| Voice | pass | No em dash, no banned word, headings in sentence case. Dates in prose are written in words; the only YYYY-MM-DD forms are the check date cell, which review-format.md sets as data, and the change log. One quote is not word for word (finding 1) |
| Destination | pass | No personal contact details or named customer's figures. Nothing Amber or Red is set to run without a person: the test's start waits on a go or no-go Sam Rivera holds, DEC-001's signature is Sam Rivera's, and each change goes to its owning skill |

Detail behind the table, for the checks the caller asked for:

- Every seat's answer is carried as the review says: all eight judgements, one-line calls, confidences and evidence types match the answers. Each brief and answer file in RUN-2026-12-21-5 appears word for word in seat-returns.md.
- Every seat's required changes: all 50 (product 5, chief executive 6, finance 3, engineering 6, support 6, legal and risk 7, security and privacy 6, data 10) are in the 23 ranked changes, each with its seat in Asked by.
- Conditions kept whole: C2 keeps the check before payment, the weekly named checker, the same-day word to the organiser, Sam Rivera's weekly read and the named owner, and leaves which arm pauses to clash 3. C4 keeps the stricter check until clash 8 is ruled. C7 keeps DEC-001 signed, product's answer on the research slot and legal and risk's named owner, and leaves written acceptance to clash 7. C8, C11 and C19 leave clashes 1, 2 and 4 to the owner. C9 holds every field engineering, support, data, product and finance asked for. No change settles an open clash.
- Figures recomputed from their sources. Requests log: 175 requests, 41 converted (23.4%); monthly four-week sums 54, 53 and 68 give 13.5, 13.25 and 17 a week; of 220 three-week sets the lowest is 6 of 38 (15.8%, weeks of 28 September, 26 October, 9 November) and the highest 13 of 44 (29.5%, weeks of 7 September, 5 October, 16 November); 14 of 49 (28.6%) is a real set (5 October, 19 October, 16 November); consecutive weeks run 7 of 39 to 11 of 42; alternate weeks 7 of 41 to 11 of 40; the seven six-week stretches differ by 5.6 to 9.8 points. Money: November net revenue £232,661 is 12.00% of £1,938,840 GMV; GMV over 15,402 seats is £125.88; nine seats give £135.95 in commission; 12% of £540 is £64.80; the 41 groups give £2,657 to £5,576 over 12 weeks, £886 to £1,859 a month on the seat's three months and £959 to £2,014 by calendar months on a 52-week year, so "about £960 to £2,010" is traced; £2,010 is 0.86% of £232,661. Support: 1,148 tickets in October is about 259 a week, and 15 group requests are 5.8% of that.
- Dates checked against a calendar: 6 January 2027 is a Wednesday; 7 January 2027 a Thursday; 17 February 2027 a Wednesday, six weeks after the start; 18 February a Thursday and 24 February a Wednesday; 25 February a Thursday; 2 March 2027 a Tuesday and 3 March a Wednesday. Thursday 25 February, Friday 26 February and Monday 1 March are the three working days before the read. DEC-002 is signed "Sam Rivera, 2026-12-20" and DEC-002-C6 is read by 2027-02-26.
- Ranking follows step 6: floors first (C2 with three seats; C5, C4, C6 with two; C1, C3 with one), then evidence (C9, C7, C8, C12, C13, C23), inference (C11, C10, C17, then the one-seat changes) and assumption (C21, C18), with seat count and then cost breaking ties. The label each change rests on matches the asking seats' labels in their answers. The floor ground behind C4 and C6 is finding 2.
- Verdict and confidence: every seat passed with changes and none failed, so no floor blocks and "proceed with changes" follows review-format.md. No core seat is context thin and the seats ran on their own briefs, so no band cap applies; the 0.35 cap at DEC-001's confidence follows the rule that a review's confidence is never above a decision its verdict rests on.
- Clashes: seven are real, each with both sides in the seats' terms, and each is a numbered question for Sam Rivera (clashes 1 to 5, 7 and 8, questions 2 to 8). Clash 6 is cosmetic and closed, and both sides' conditions sit in C6 and C14. Clash 5 is raised by the review, as the skill asks when every seat agrees. None goes to convene-council, and the review says why.

## Findings
1. Minor. Voice. Convened, roster, Legal and risk's "Why seated" cell. The cell quotes "the named yes states only what the guide or office said" as the subject's line. Evidence: REV-001's Ethics check row reads "the named yes states only what the guide or the office said"; the shorter wording is legal and risk's own answer in seat-returns.md, not the subject. Fix: quote REV-001 word for word, with "the office".
2. Minor. Definition of done. Clashes table, row 8, and Ranked changes, ranks 3 and 4 (REV-002-C4, REV-002-C6), with the line under the clashes table. The review names "personal data" as a floor ground. Evidence: step 5 of skills/leadership-review/SKILL.md marks as floors safety, the law and someone losing money only. The asking seats' lines support a ground under the law: legal and risk, who asked both changes, says no where a step "breaks a law or a signed contract in a region the product serves", and raised "consumer and data protection rules" in finding 5. Fix: name the ground as the law (data protection), quoting the line it rests on, or rank C4 and C6 as inference changes asked by two seats. The order the owner reads would move; nothing a seat asked for is lost.

## Unverifiable
- The working for restated figures, which step 6 puts in RUN-2026-12-21-6/audit.md: not read, by rule. Every figure was recomputed from its source instead.
- How each seat was started: the review and seat-returns.md both record the coordinating session's report that each seat read only its own brief. The files show matching briefs and answers, but cannot show how the seats ran.

## Assumptions to state
- Sam Rivera can sign DEC-001 and rule on seven clashes and one open question by Wednesday 6 January 2027, across the holidays.
- An adviser on consumer and data protection in the UK, Ireland, the Alps and Norway can answer before 7 January 2027.
- The ticket system records arrival, ask, answer and relay times per ticket in a form C9 can read.
- The support lead is one of the three agents, so the sizing, the January cause review and the weekly relay read fall on the same person.
- January and February group requests stay near the autumn log's 9 to 21 a week.
- A guide's one-off listing still takes about a day to set up, as in ticket 48412, which sits inside the booking windows C19 sets.

## Contract
- Baseline: 83 figures and dates (83 traced, 0 wrong, 0 untraced); 66 labelled claims (3 at level 1, 12 at level 2, 8 at level 3, 41 inferences, 2 assumptions, 0 unsupported) and 45 seat-return pointers checked; 50 of 50 seat changes mapped; 10 of 10 rubric rows pass.
- Trade-off: none needed. The two minors cost minutes: one word in a quote, and one floor ground renamed or two changes re-ranked.
- Confidence: high. Every source is a workspace file read at the cited line or in full, and every figure and date was recomputed. It would fall if the audit's working showed a figure taken from a different file or date than the one the review cites.
- Check date: 2027-01-20, 30 days on, when check-factory asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green
