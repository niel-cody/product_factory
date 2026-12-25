---
id: RUN-2026-12-21-10-audit
type: run
title: What the rework changed, and the label audit of the drafted text
status: draft
station: signal
owner: Sam Rivera
links: [RUN-2026-12-21-10, DEC-033, RUN-2026-12-21-7-grade]
sources: [factory/runs/RUN-2026-12-21-7/grader.md, factory/runs/RUN-2026-12-21-7/sam-review-4.md, factory/runs/RUN-2026-12-21-7/impact.md, factory/runs/RUN-2026-12-21-7/pending-changes.md, decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-020-prd-001-story-rulings.md, ideas/REV-001-group-booking-behavioural-read.md, ideas/REV-002-leadership-review-of-the-support-test.md, ideas/IDEA-001-private-group-departures.md]
updated: 2026-12-21
graded: none
light: green
---

# What the rework changed, and the label audit of the drafted text

Nothing outside the run folders changed in this run. DEC-033, REV-001, REV-002, DEC-001, DEC-002 and IDEA-001 are as they were.

## Edits to RUN-2026-12-21-7's files

| # | File | Before | After | Reason |
|---|---|---|---|---|
| 1 | `pending-changes.md`, P8 lead-in | "Not yet seen by Sam Rivera." and "It waits for Sam Rivera's yes and DEC-033's grade." | names Sam Rivera's answers in `sam-review-4.md`; P8a, P8b and P8c made together once DEC-033's grade passes, which failed and is reworked here | `sam-review-4.md` |
| 2 | `pending-changes.md`, P8a and P8b headings | no answer | Sam Rivera's yes, in `sam-review-4.md` | the same |
| 3 | `pending-changes.md`, P8c | the line as first drafted, "as the review recommended them on the day" | the line in Sam Rivera's words, "as the review set them out on the day", with the first draft kept below it as "Was" | Sam Rivera's Change to P8c |
| 4 | `pending-changes.md`, Answers | rounds 1 to 3 | adds round 4: the four answers word for word, and the two lines under "Noted, not answered here" | coordinator's item 1; copied by script and checked present word for word |
| 5 | `impact.md`, rows 10b, 11b, 12e, 18b, 18c | no row | REV-001 lines 25, 88 and 126, REV-002 lines 53 and 213 | grade finding 1, the five missed lines |
| 6 | `impact.md`, rows 1b, 5b, 12c, 12d, 20b | no row | DEC-001 line 30 and lines 320 and 321; IDEA-001 line 108; REV-002 lines 20, 207, 212 and 194; REV-001 lines 20, 106, 155 and 162 | the sweep: lines the signing or DEC-033 touches. Rows 12 and 20 lost the lines moved to 12c and 20b, because their reason named the signing only |
| 7 | `impact.md`, rows 3 and 16, How the search ran | IDEA-001 line 108; REV-001 line 101; IDEA-001 change log lines 100 and 109 | line 109; line 103; lines 100, 103 and 110 | grade finding 5 |
| 8 | `impact.md`, rows 1 and 3 | Says now quoted the words before P1 and P2 | quotes the current words, marked applied, with the old words after them | the coordinator's rule for applied rows |
| 9 | `impact.md`, row 11 | its example quote was line 206 while its first line is 54 | quotes line 54 first, then line 206 | the check reads a row's quote against its first line |
| 10 | `impact.md`, rows 13 and 14 | waiting for Sam Rivera's yes; row 14 carried its own change log line | Sam Rivera's yes to P8a and P8b and the P8c words in row 13; row 14 points to it | `sam-review-4.md`; the grade's note |
| 11 | `impact.md`, How the search ran and How the reviews are treated | the RUN-2026-12-21-7 search; "until Sam Rivera's yes to row 14" | the search after the grade, the phrases and the check run; both pointers have Sam Rivera's yes and wait for the grade | the same |

`node skills/decision-log/scripts/check-impact.mjs examples/waypoint examples/waypoint/factory/runs/RUN-2026-12-21-7/impact.md --words "awaiting sam rivera's sign-off,awaiting sign-off,unsigned"` first gave five problems: rows 3, 11 and 16, REV-001 line 25, and REV-002 line 53. After the edits it prints "clean".

## The sweep of DEC-033 for the same faults

- Check date (grade finding 2): the Confidence moves on each unconverted request's kind tag and on January's requests against the autumn's. P9a names both in the Check date.
- Context lines that sum up a source and drop its test (grade finding 3): DEC-001's change line (P9b), DEC-001's change line to No, which the tagging also reads (P9b), DEC-001-C2, which dropped the three tags that finding 2 turns on (P9d), DEC-002-C6, which dropped the 100 tickets, the method and the reach line it is read against (P9e), and REV-002-C13, which dropped the 2 March read (P9f).
- Checked and left: the REV-002-C17 line drops C17's reporting by arm, which belongs to the test that DEC-033 defers, so the line says what runs now. The DEC-001 line under Context matches DEC-001's Recommendation in all but "bookings" and "on IDEA-001", and drops no test.
- The log reading (grade finding 4): DEC-020's status line now reads "held, except call 1, superseded, and call 28, narrowed by PRD-001 D30". Call 28 was narrowed today by the grill run, so it is in P9c too. DEC-020 was read as it stands on 21 December 2026 and not edited.

## Label audit of the drafted text

Applied to a copy of the workspace outside the repo, P9a to P9h make DEC-033 pass the workspace check, apart from the two PRD-001 gates and links that resolve only inside the repo.

| Item | Label | Checked against |
|---|---|---|
| P9b, both lines | `[E: decisions/DEC-001-private-group-departures-verdict.md]` | DEC-001 lines 288 and 290, copied by script, word for word |
| P9c | `[E: decisions/DEC-020-prd-001-story-rulings.md]` | DEC-020's status line (line 24), its Decided line (line 22, "Call 1 was reversed the same day") and call 1's row ("Superseded by Rule 1 as amended") |
| P9c | three `[I]` | DEC-010's status line, "superseded by DEC-014"; every status line in `decisions/`, read on 21 December 2026, and none reads reversed |
| P9d | `[E: decisions/DEC-001-private-group-departures-verdict.md]` | DEC-001-C2's row, copied by script |
| P9e | `[E: decisions/DEC-002-guide-calendar-sync-verdict.md]` | DEC-002-C6's row, copied by script |
| P9f | `[E: ideas/REV-002-leadership-review-of-the-support-test.md]` | REV-002-C13's row, copied by script |

Labels with every item made: 41 evidence, of 62 in all; 41 / 62 = 0.661, written 0.66. Before: 39 of 58, 0.67.

## Applied on Sam Rivera's answers

Sam Rivera answered in `factory/runs/RUN-2026-12-21-10/sam-review.md`: yes to P9a to P9g, and P9h in Sam Rivera's words. All eight were applied together on 21 December 2026, by script, from the befores and afters in this folder's `pending-changes.md`. Each before was found exactly once.

| # | File | Before | After | Reason |
|---|---|---|---|---|
| 12 | DEC-033, Output contract, Check date | the line in P9a's before | P9a's after | Sam Rivera: yes |
| 13 | DEC-033, Context, line on DEC-001's change line | the line in P9b's before | DEC-001's two change lines, each quoted word for word | Sam Rivera: yes |
| 14 | DEC-033, Context, log reading, first two sentences | P9c's before | P9c's after; the rest of the paragraph unchanged | Sam Rivera: yes |
| 15 | DEC-033, Context, DEC-001-C2, DEC-002-C6 and REV-002-C13 lines | P9d, P9e and P9f's befores | each quoted word for word | Sam Rivera: yes |
| 16 | DEC-033, frontmatter | `sources` ending with `sam-review-3.md`; `evidence: 0.67` | `decisions/DEC-020-prd-001-story-rulings.md` added; `evidence: 0.66` | P9g, Sam Rivera: yes |
| 17 | DEC-033, Change log | the newest line was the 2026-12-21 line on Sam Rivera's yes | a new newest line, in Sam Rivera's words from `sam-review.md`, copied by script | P9h, Sam Rivera's Change |
| 18 | this folder's `pending-changes.md` | no answers | Sam Rivera's answers word for word, P9h's line, the words on rows 10b and 11b, and the noted lines; checked by script | the coordinator's item 1 |

Nothing else in DEC-033 changed. The applied file matches the scratch copy behind the label audit above, except for the P9h line, which is now Sam Rivera's. Labels recounted on the applied file: 41 evidence, 19 inference, 2 assumption, 62 in all; 41 / 62 = 0.661, written 0.66. P9h adds no label. The status line, the call, 0.35 and the check date of 2027-03-02 are unchanged, so DEC-033's track-record row stays as Sam Rivera wrote it. Sam Rivera accepts impact rows 10b and 11b as they stand. DEC-033's `graded` stays `none` until the fresh grade.

## After the grade passed

DEC-033 and RUN-2026-12-21-7's `impact.md` graded pass, amber, in this folder's `grader.md`. Each change below was made by script on 21 December 2026, exactly as approved, after its before was found exactly once in the file. The "(date applied)" mark in each approved change log line became the date, 2026-12-21, as "(date of signing)" did for P1 and P2.

| # | File | Before | After | Reason |
|---|---|---|---|---|
| 19 | DEC-033, frontmatter | `graded: none`, `light: green` | `graded: pass`, `light: amber` | the grade, copied as run-record sets for a pass |
| 20 | RUN-2026-12-21-7's `impact.md`, frontmatter | `graded: none`, `light: green` | `graded: pass`, `light: amber` | the same; `impact.md` is the run's other graded output |
| 21 | `decisions/DEC-001-private-group-departures-verdict.md` | `links: [IDEA-001, CTX-002]`; last change log line the signing line | `links: [IDEA-001, CTX-002, DEC-033]`; P3b's line, in Sam Rivera's words, added last | P3, Amber, Sam Rivera's yes in `sam-review-2.md` |
| 22 | `decisions/DEC-002-guide-calendar-sync-verdict.md` | `links: [IDEA-002, RES-002, CTX-002]`, `updated: 2026-12-20`; last change log line the 2026-12-20 grade and sign-off line | `DEC-033` added to `links`, `updated: 2026-12-21`; P4b's line added last | P4, Amber, Sam Rivera's yes in `sam-review-2.md` |
| 23 | `ideas/IDEA-001-private-group-departures.md` | the 2026-12-10 change log line at the end of the Verdict section | the same words in the Change log after the 2026-12-09 line; P5b's line added last in the Change log | P5, Green, Sam Rivera's yes in `sam-review-2.md` |
| 24 | `ideas/REV-002-leadership-review-of-the-support-test.md` | `links` without DEC-033; Next step without the pointer; last change log line the RUN-2026-12-21-6 grade line | DEC-033 in `links` (P7c); the pointer after the line on Sam Rivera's decision, now line 212 (P7a); P7b's line, in Sam Rivera's words, added last | P7, Green, Sam Rivera's yes and words in `sam-review.md` and `sam-review-3.md` |
| 25 | `ideas/REV-001-group-booking-behavioural-read.md` | `links: [IDEA-001, DEC-001]`; Next step without the pointer; last change log line the RUN-2026-12-21-4 grade line | DEC-033 in `links` (P8a); the pointer after the line on who runs the test, now line 162 (P8b); P8c's line, in Sam Rivera's words, added last | P8, Green, Sam Rivera's yes and words in `sam-review-4.md`; made together, as Sam Rivera asked |
| 26 | RUN-2026-12-21-7's `impact.md` | rows 2, 4, 6, 7, 13, 14, 21 and 23 waiting; line numbers before the edits | those rows marked applied, row 4 pointed to P10; rows 3, 5, 5b, 12b, 12c, 12e, 20b and the change log lines in How the search ran renumbered for the inserted lines; the id search rerun and its note updated | step 9: rerun the id search once every approved change is applied |
| 27 | this folder's `pending-changes.md` and `input.md` | no P10; no grade | P10a and P10b, with an empty answer column; the grade, what was made and what waits | impact row 4's change log line was never shown |

Not made: impact row 4, IDEA-001's link to DEC-033, which waits for Sam Rivera's answer to P10. `node skills/decision-log/scripts/check-impact.mjs` with the same words prints "clean" after the edits.
| 28 | `ideas/IDEA-001-private-group-departures.md` | P10a and P10b not made | DEC-033 in `links`; Sam Rivera's P10b line added last in the Change log, "(date applied)" dropped | P10, Green, Sam Rivera's answers in `sam-review-2.md`; the dropped words accepted there |
| 29 | `decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md` | no line for the pass | P11's line, in Sam Rivera's words, first in the Change log | P11, Green, Sam Rivera's change in `sam-review-2.md` |
