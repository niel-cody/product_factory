---
id: RUN-2027-07-01-1-impact
type: run
title: Impact of DEC-065
status: draft
station: read-back
owner: Sam Rivera
links: [DEC-065, DEC-008, PRD-002]
sources: [decisions/DEC-065-tentative-times-stay-on-sale.md, decisions/DEC-008-tentative-and-all-day-times-close.md, prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-07-01
graded: none
light: amber
---

# Impact of DEC-065

DEC-065 reverses DEC-008: a tentative time no longer closes a departure.

## Which release

The story work belongs to the next release after release 1, not to release 1's own stories. It is a small change for the same 50 solo guides, to go live on 4 August 2027 at the earliest: "4 August, the day after the second six weeks." (Sam Rivera, 2027-07-01) This list calls it REL-002, the next free number. The outfitter release, which DEC-058 calls the second, would come after it. `prd-to-stories` cuts new stories once Q9 is answered. The approved files change when the release ships. STORY-026 and STORY-029 stay as built.

## How the search ran

Every Markdown file outside `factory/runs/` and `record/` was searched for `DEC-008`, `tentative` and `rule 10`. The screens in `designs/` and the code in `build/` were searched for `tentative`. Change log lines are left out. `brain/`, `context/` and `ideas/` name none of these. `record/` was handled with the track record.

## Questions for Sam Rivera

1. **Answered.** DEC-029, DEC-031, DEC-032, DEC-055 and DEC-056 say how to count closes on a tentative time, for the first spec. Now or later? "Wait. Ask me when we write the outfitter spec."
2. **Answered.** DEC-012 down to 0.4? "Yes." After the grade it went to 0.3, with DEC-065: "DEC-012 goes with it." It needs a new grade.
3. **Answered.** DEC-019, DEC-023 and DEC-027 are at 0.5 and say they are no surer than DEC-012, now 0.3. Do they go down too? "Those are outfitter rules. They wait for that spec, with the other five."

## The list

| # | File | Line or section | Says now | Should say | Status | Class | Owner skill | State |
|---|---|---|---|---|---|---|---|---|
| 1 | `decisions/DEC-008-tentative-and-all-day-times-close.md` | Status, links, note | held | superseded, reversed by DEC-065 | superseded | write-workspace-draft | decision-log | made |
| 2 | `prds/PRD-002-calendar-sync-for-solo-guides.md` | Line 106 | "5. From each calendar" | unchanged: the mark is still kept, to tell the two apart | approved | amend-approved-artifact | write-prd | no change |
| 3 | `prds/PRD-002-calendar-sync-for-solo-guides.md` | Line 110 | "9. A busy time closes every departure" | pending-changes.md, change 1 | approved | amend-approved-artifact | write-prd | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 4 | `prds/PRD-002-calendar-sync-for-solo-guides.md` | Line 111 | "10. A tentative time and an all-day" | pending-changes.md, change 2 | approved | amend-approved-artifact | write-prd | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 5 | `prds/PRD-002-calendar-sync-for-solo-guides.md` | Line 112 | "11. Times that only touch do not" | pending-changes.md, change 3 | approved | amend-approved-artifact | write-prd | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 6 | `prds/PRD-002-calendar-sync-for-solo-guides.md` | Line 124 | "23. During the pilot, Waypoint counts" | pending-changes.md, change 4 | approved | amend-approved-artifact | write-prd | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 7 | `prds/PRD-002-calendar-sync-for-solo-guides.md` | Line 138 | "Connect screen (rule 4)" | unchanged for now: see Not proposed | approved | amend-approved-artifact | write-prd | no change |
| 8 | `prds/PRD-002-calendar-sync-for-solo-guides.md` | Line 189 | "**PRD-002 D17 ·" | unchanged: how the pilot counted | approved | amend-approved-artifact | write-prd | no change |
| 9 | `prds/PRD-002-calendar-sync-for-solo-guides.md` | Lines 8, 169 and Open questions, Decisions, Change log | Q9 and DEC-065, no D30 | the question, the link and their change log line are in (changes 5 and 8); D30 and the rest are changes 6, 7, 9 and 10 | approved | amend-approved-artifact | write-prd | Q9 made; the rest waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 10 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 8 | "links: [PRD-002, PRD-002-grill" | DEC-065 added | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 11 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 30 | "One calendar entry" | a firm time closes, a tentative one warns | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 12 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 102 | "### INV-6: the pilot count shows" | retired: the count has ended. A new invariant: a tentative time never closes a departure | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 13 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 104 | "Always true: share = closes resting" | retired with INV-6 | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 14 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 109 | "Tentative and firm times close one departure together" | nothing: the case goes with INV-6 (change 11) | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 15 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 132 | "Tentative and firm times close" | options read "Ended with INV-6" (change 19) | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 16 | `stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md` | Line 26 | "@STORY-026 @AC2 Given an invited guide" | unchanged until rule 4 changes | approved | amend-approved-artifact | prd-to-stories | no change |
| 17 | `stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md` | Line 29 | "@STORY-026 @AC5 Given a guide" | only firm times close | approved | amend-approved-artifact | prd-to-stories | waiting: REL-002 |
| 18 | `stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md` | Line 43 | "Busy 12:59" | stays open, guide warned | approved | amend-approved-artifact | prd-to-stories | waiting: REL-002 |
| 19 | `stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md` | Line 8 | "links: [PRD-002, STORY-026" | DEC-065 added | approved | amend-approved-artifact | prd-to-stories | waiting: REL-002 |
| 20 | `stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md` | Line 29 | "@STORY-029 @AC5 Given the pilot" | retired: the counts ended on 30 June | approved | amend-approved-artifact | prd-to-stories | waiting: REL-002 |
| 21 | `stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md` | Line 30 | "@STORY-029 @AC6 Given a counted" | retired: the counts ended on 30 June | approved | amend-approved-artifact | prd-to-stories | waiting: REL-002 |
| 22 | `stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md` | Line 31 | "@STORY-029 @AC7 Given the pilot" | retired: the counts ended on 30 June | approved | amend-approved-artifact | prd-to-stories | waiting: REL-002 |
| 23 | `stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md` | Line 45 | "A tentative and a firm" | retired: the counts ended on 30 June | approved | amend-approved-artifact | prd-to-stories | waiting: REL-002 |
| 24 | `tests/STORY-026-basis.md` | Line 43 | "- C03 ·" | unchanged until rule 4 changes | draft | write-workspace-draft | story-to-tests | no change |
| 25 | `tests/STORY-026-basis.md` | Line 45 | "- C05 ·" | unchanged until rule 4 changes | draft | write-workspace-draft | story-to-tests | no change |
| 26 | `tests/STORY-026-basis.md` | Line 50 | "- C10 ·" | only firm times close | draft | write-workspace-draft | story-to-tests | waiting: REL-002 |
| 27 | `tests/STORY-026-basis.md` | Line 78 | "- C38 ·" | unchanged | draft | write-workspace-draft | story-to-tests | no change |
| 28 | `tests/STORY-026-basis.md` | Line 130 | "The departure open; its calendar read at 18:35" | the departure stays open | draft | write-workspace-draft | story-to-tests | waiting: REL-002 |
| 29 | `tests/STORY-026-basis.md` | Line 143 | "A calendar with one entry, 10:00 to 11:00, tentative" | unchanged | draft | write-workspace-draft | story-to-tests | no change |
| 30 | `tests/STORY-029-basis.md` | Line 8 | "links: [STORY-029" | DEC-065 added | draft | write-workspace-draft | story-to-tests | waiting: REL-002 |
| 31 | `tests/STORY-029-basis.md` | Line 9 | "sources: [stories/STORY-029" | DEC-065 added | draft | write-workspace-draft | story-to-tests | waiting: REL-002 |
| 32 | `tests/STORY-029-basis.md` | Line 32 | "`decisions/DEC-008" | DEC-065, with its date | draft | write-workspace-draft | story-to-tests | waiting: REL-002 |
| 33 | `tests/STORY-029-basis.md` | Line 54 | "- C10 ·" | retired with AC5 | draft | write-workspace-draft | story-to-tests | waiting: REL-002 |
| 34 | `tests/STORY-029-basis.md` | Line 97 | "Edges" | unchanged: an answer given on the day | draft | write-workspace-draft | story-to-tests | no change |
| 35 | `tests/STORY-029-basis.md` | Line 115 | "S09" | retired: no close is counted | draft | write-workspace-draft | story-to-tests | waiting: REL-002 |
| 36 | `tests/STORY-029-basis.md` | Line 117 | "S11" | retired: no close is counted | draft | write-workspace-draft | story-to-tests | waiting: REL-002 |
| 37 | `tests/STORY-029-basis.md` | Line 124 | "S18" | a tentative time leaves D open, marked or not | draft | write-workspace-draft | story-to-tests | waiting: REL-002 |
| 38 | `tests/STORY-026-coverage.md` | Line 56 | "026 AC8" | unchanged | draft | write-workspace-draft | code-qa | no change |
| 39 | `tests/STORY-026-coverage.md` | Line 93 | "**T08, 026 AC8" | unchanged | draft | write-workspace-draft | code-qa | no change |
| 40 | `tests/STORY-026-results.md` | Line 69 | "- Expected: only start, end, tentative" | unchanged: a result from the day | draft | write-workspace-draft | exploratory-qa | no change |
| 41 | `tests/bugs/BUG-008-code-kept-that-guides-are-not-told-of.md` | Line 21 | "**Should happen:** each busy time keeps" | unchanged | draft | write-workspace-draft | tests-to-bugs | no change |
| 42 | `tests/bugs/BUG-009-one-close-counted-twice.md` | Line 23 | "**Who it hurts:** Sam Rivera" | unchanged: the harm as it was | draft | write-workspace-draft | tests-to-bugs | no change |
| 43 | `designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md` | Line 8 | "links: [PRD-002, PRD-002-grill" | DEC-065 added | draft | write-workspace-draft | prd-to-prototype | waiting: REL-002 |
| 44 | `designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md` | Line 9 | "sources: [prds/PRD-002" | DEC-065 added | draft | write-workspace-draft | prd-to-prototype | waiting: REL-002 |
| 45 | `designs/PRD-002/calendar-closed.html` | the departure closed by a tentative time | closed by "09:00 to 12:00, tentative" | open, with the warning Q9 settles | draft | write-workspace-draft | prd-to-prototype | waiting: REL-002 |
| 46 | `designs/PRD-002/calendar-failed.html` | the departure closed by a tentative time | closed by "09:00 to 12:00, tentative" | open, with the warning Q9 settles | draft | write-workspace-draft | prd-to-prototype | waiting: REL-002 |
| 47 | `designs/PRD-002/calendar-remove.html` | the departure closed by a tentative time | closed by "09:00 to 12:00, tentative" | open, with the warning Q9 settles | draft | write-workspace-draft | prd-to-prototype | waiting: REL-002 |
| 48 | `designs/PRD-002/calendar-reopened.html` | the departure closed by a tentative time | closed by "09:00 to 12:00, tentative" | open, with the warning Q9 settles | draft | write-workspace-draft | prd-to-prototype | waiting: REL-002 |
| 49 | `designs/PRD-002/departure-changed.html` | the departure closed by a tentative time | closed by "09:00 to 12:00, tentative" | open, with the warning Q9 settles | draft | write-workspace-draft | prd-to-prototype | waiting: REL-002 |
| 50 | `designs/PRD-002/second-guide.html` | the departure closed by a tentative time | closed by "09:00 to 12:00, tentative" | open, with the warning Q9 settles | draft | write-workspace-draft | prd-to-prototype | waiting: REL-002 |
| 51 | `designs/PRD-002/connect-form.html` | the connect screen words | counts until 30 June 2027 | unchanged until rule 4 changes | draft | write-workspace-draft | prd-to-prototype | no change |
| 52 | `designs/PRD-002/connect-refused.html` | the connect screen words | counts until 30 June 2027 | unchanged until rule 4 changes | draft | write-workspace-draft | prd-to-prototype | no change |
| 53 | `prds/RISK-002-calendar-sync-for-solo-guides.md` | Line 38 | "An all-day or tentative" | only an all-day entry can close a date for nothing. The count has ended | draft | write-workspace-draft | risk-register | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 54 | `prds/RISK-002-calendar-sync-for-solo-guides.md` | Register | no such row | a seat held under a tentative time is sold twice, held in R12 because the register is full | draft | write-workspace-draft | risk-register | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 55 | `prds/RISK-002-calendar-sync-for-solo-guides.md` | Line 30 | "R7" | unchanged | draft | write-workspace-draft | risk-register | no change |
| 56 | `prds/RISK-002-calendar-sync-for-solo-guides.md` | Line 33 | "R6" | unchanged | draft | write-workspace-draft | risk-register | no change |
| 57 | `decisions/DEC-012-overlap-on-real-moments.md` | Line 50 | "no higher than DEC-065 (0.3)" | as it says now: lowered from 0.5 to 0.3; it named DEC-008 before | draft | write-workspace-draft | decision-log | made |
| 58 | `decisions/DEC-029-count-a-departure-once.md` | Lines 8, 9, 29, 30, 36, 42, 48, 50, 51 | how PRD-001's tentative closes are counted | unchanged for now: question 1 | draft | write-workspace-draft | decision-log | waiting: the outfitter spec, on Sam Rivera's word |
| 59 | `decisions/DEC-031-moved-time-starts-no-new-closure.md` | Lines 8, 20, 29, 37, 47 | how PRD-001's tentative closes are counted | unchanged for now: question 1 | draft | write-workspace-draft | decision-log | waiting: the outfitter spec, on Sam Rivera's word |
| 60 | `decisions/DEC-032-one-mark-on-each-closure.md` | Lines 8, 9, 20, 22, 29, 31, 37, 39, 49, 51 | how PRD-001's tentative closes are counted | unchanged for now: question 1 | draft | write-workspace-draft | decision-log | waiting: the outfitter spec, on Sam Rivera's word |
| 61 | `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md` | Lines 9, 22, 34, 40, 41, 48, 55 | how PRD-001's tentative closes are counted | unchanged for now: question 1 | draft | write-workspace-draft | decision-log | waiting: the outfitter spec, on Sam Rivera's word |
| 62 | `decisions/DEC-056-a-switch-to-close-starts-a-closure.md` | Lines 20, 40, 44 | how PRD-001's tentative closes are counted | unchanged for now: question 1 | draft | write-workspace-draft | decision-log | waiting: the outfitter spec, on Sam Rivera's word |
| 63 | `decisions/DEC-006-no-read-before-office-list.md` | Lines 22, 39 | PRD-001 rules, quoted | unchanged: record of the day, or another rule 10 | draft | none | none | no change |
| 64 | `decisions/DEC-020-prd-001-story-rulings.md` | Lines 28, 40, 64, 67 | PRD-001 rules, quoted | unchanged: record of the day, or another rule 10 | draft | none | none | no change |
| 65 | `decisions/DEC-027-start-and-end-keep-their-form.md` | Lines 48 | PRD-001 rules, quoted | unchanged: record of the day, or another rule 10 | draft | none | none | no change |
| 66 | `decisions/DEC-065-tentative-times-stay-on-sale.md` | Lines 4, 8, 9, 16, 20, 22, 26, 34, 35, 37, 38, 39, 46, 52, 60, 62, 63 | the new decision | itself | draft | none | decision-log | made |
| 67 | `decisions/DEC-008-tentative-and-all-day-times-close.md` | Lines 2, 4, 16, 18, 22, 31, 37, 38, 43, 50, 51, 52 | the decision as made | unchanged below the note | superseded | none | none | no change |
| 68 | `signals/2027-02-25-data-protection-adviser-note.md` | Lines 6 | evidence | unchanged | source | none | none | no change |
| 69 | `signals/2027-03-04-engineering-estimate.md` | Lines 7 | evidence | unchanged | source | none | none | no change |
| 70 | `decisions/DEC-010-guide-leaves-outfitter.md` | Lines 50 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 71 | `models/MOD-001-departure-availability.md` | Lines 8, 9, 29, 39, 40, 41, 52, 59, 61, 78, 108, 114, 131, 158, 169, 210, 286, 307, 350, 351, 363, 366, 369, 370, 372, 373, 376, 377, 378, 381, 382, 383, 388, 391, 393, 415, 420, 423, 426, 434, 438, 466, 481, 483, 485, 499, 501, 503, 509, 521, 525, 531, 532 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 72 | `prds/PRD-001-grill.md` | Lines 45, 64, 87, 90, 134, 177, 186, 193, 200, 220, 407, 408, 417, 427, 431, 455, 495, 502 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 73 | `prds/PRD-001-guide-calendar-sync.md` | Lines 8, 29, 62, 73, 114, 118, 124, 125, 150, 151, 154, 163, 191, 197, 227, 228, 271, 281, 282, 283, 284, 285, 396, 398, 401, 425, 426, 428, 431, 434, 438, 439, 440, 581, 586, 588 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 74 | `prds/RISK-001-guide-calendar-sync.md` | Lines 8, 25, 28, 66, 74, 98, 103, 106, 108, 119 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 75 | `stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md` | Lines 34, 48, 52, 87, 88, 90, 91, 102, 112, 159 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 76 | `stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md` | Lines 21, 32, 44, 71, 123 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 77 | `stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md` | Lines 37, 51, 69, 79, 80, 139 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 78 | `stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md` | Lines 71, 72 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 79 | `stories/STORY-005-show-the-guide-when-each-calendar-was-last-read.md` | Lines 61, 151 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 80 | `stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md` | Lines 70, 74, 85 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 81 | `stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md` | Lines 85 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 82 | `stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md` | Lines 32, 33, 34, 37, 44, 45, 46, 47, 51, 52, 53, 85, 88, 90, 93, 101, 103, 127, 133, 134, 135, 156 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 83 | `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md` | Lines 36, 50, 59, 60, 84, 92, 94, 162, 179 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 84 | `stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md` | Lines 31, 33, 44, 46, 63, 81, 89, 136, 138, 179 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 85 | `stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md` | Lines 62, 70, 156 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 86 | `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md` | Lines 33, 43, 79, 129, 170 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 87 | `stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md` | Lines 37, 53, 76, 77, 154 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 88 | `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md` | Lines 31, 75, 80, 118 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 89 | `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` | Lines 21, 23, 27, 32, 33, 44, 45, 46, 47, 48, 52, 53, 54, 55, 56, 57, 59, 61, 74, 77, 83, 84, 85, 86, 88, 90, 91, 110, 128, 152, 154 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 90 | `stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md` | Lines 4, 15, 21, 27, 31, 32, 33, 34, 40, 41, 42, 43, 44, 46, 49, 51, 67, 68, 73, 86, 100, 108, 122, 125 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 91 | `stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md` | Lines 71, 81 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 92 | `stories/STORY-023-show-the-office-whom-to-tell-after-a-guide-leaves.md` | Lines 60, 149 | the first spec, or a file it replaced | unchanged: kept as written | superseded | none | none | no change |
| 93 | `build/lib/entries.mjs`, `build/lib/departures.mjs` | code | today's rule | a tentative time warns and closes nothing | built | amend-approved-artifact | stories-to-build | waiting: REL-002 |
| 94 | `build/lib/counts.mjs`, `build/pages/manager.mjs` | code | today's rule | the counts and their page come out | built | amend-approved-artifact | stories-to-build | waiting: REL-002 |
| 95 | `build/pages/guide.mjs`, `build/pages/removal.mjs` | code | today's rule | words that promise counts to 30 June 2027 | built | amend-approved-artifact | stories-to-build | waiting: REL-002 |
| 96 | `build/test/STORY-026.test.mjs`, `build/test/STORY-029.test.mjs`, `build/test/calendar-files.test.mjs` | code | today's rule | follow the new scenarios | built | amend-approved-artifact | stories-to-build | waiting: REL-002 |
| 97 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 49 | "INV-1: from the next read, an unmarked busy time" | a firm time | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 98 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 62 | "a held, unmarked busy time adds a closer" | a firm time | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 99 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 72 | "entries still closing it = entries over it" | firm entries | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 100 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 21 | "Pairs: 96 share a term, and all hold" | two break, R12 and R13 | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 101 | `models/MOD-002-calendar-closes-for-solo-guides.md` | Line 42 | "Open or closed, the pilot count" | no pilot count | approved | amend-approved-artifact | domain-model | waiting: Q9 answered and the change shipped, from 2027-08-04 |
| 102 | `decisions/DEC-019-zone-less-busy-times.md` | Line 49 | "no higher than DEC-012" | unchanged for now: question 3 | draft | write-workspace-draft | decision-log | waiting: the outfitter spec, on Sam Rivera's word |
| 103 | `decisions/DEC-023-overlap-judged-again-on-edit.md` | Line 50 | "no higher than DEC-012" | unchanged for now: question 3 | draft | write-workspace-draft | decision-log | waiting: the outfitter spec, on Sam Rivera's word |
| 104 | `decisions/DEC-027-start-and-end-keep-their-form.md` | Line 50 | "no higher than DEC-012" | unchanged for now: question 3 | draft | write-workspace-draft | decision-log | waiting: the outfitter spec, on Sam Rivera's word |
| 105 | `build/lib/ics.mjs`, `build/calendars/calendar.example.com/robin.ics` | code | reads the tentative mark; a test calendar with one | unchanged: the mark is still kept, to tell the two apart | built | none | stories-to-build | no change |
| 106 | `tests/STORY-026-results.md` | Line 44 | "Personal data: Stored: start, end, tentative" | unchanged: a result from the day | draft | write-workspace-draft | exploratory-qa | no change |
| 107 | `tests/REL-001-verdict.md` | Line 43 | "Stored: start, end, tentative" | unchanged: a result from the day | draft | write-workspace-draft | tests-to-bugs | no change |
| 108 | `TOUR.md` | Lines 39, 41, 43, 47, 61, 93 | the story of this reversal | unchanged: written after it, being edited elsewhere | draft | none | none | no change |
