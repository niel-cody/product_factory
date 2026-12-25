---
id: RUN-2027-03-22-1-grade
type: run
title: Grade for PRD-002 and 9 more at stations grill and model
status: draft
station: model
owner: Sam Rivera
links: [PRD-002, MOD-002, RISK-002, DEC-059, DEC-060, DEC-061, DEC-062, DEC-063, DEC-007, DEC-024]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-059-guide-marks-own-booking.md, decisions/DEC-060-held-seat-can-be-paid.md, decisions/DEC-061-second-guide-ends-sync.md, decisions/DEC-062-sync-goes-on-until-14-july.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-024-held-seat-refused-at-close.md, prds/PRD-002-grill.md, factory/runs/RUN-2027-03-18-1/sam-answers.md, factory/runs/RUN-2027-03-18-1/grader.md, factory/runs/RUN-2027-03-22-1/sam-review.md, factory/runs/RUN-2027-03-10-1/grill-transcript.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-03-04-engineering-estimate.md, signals/2027-03-17-data-protection-adviser-second-note.md, signals/2027-03-18-engineering-price-for-the-new-rules.md, signals/2027-03-22-engineering-price-after-design-review.md, context/glossary.md, context/strategy.md]
updated: 2027-03-23
graded: none
light: green
---

# Grade for PRD-002 and 9 more at stations grill and model

## Inputs
- Outputs: PRD-002, MOD-002, RISK-002 and DEC-059 to DEC-063, read in full; the link and check-date edits in DEC-007 and DEC-024.
- Done when, grill: "grill record has no open branches and every answer is reflected in the amended PRD"
- Done when, model: "every invariant tested with worked numbers; every break answered by a decision"
- Definitions of done: grill-me, write-prd, domain-model, risk-register and decision-log, with their format templates.
- Sources read: the files under `sources` above.
- Destination: the workspace, then the next station (`write-workspace-draft`, Green).
- Plan: every figure and date, 72 `[E]` labels, each answer and each before and after against the PRD, all 24 invariant cases, then each changed rule against the other rules, the screen words, the decisions and the model. One pass, no sub-agents. REV-003, REV-004 and DES-001 were not opened, and their absence is not counted.

## Grade for each output

| Output | Grade alone | Findings |
|---|---|---|
| PRD-002 | fail | majors 1, 2; minors 4, 5 |
| MOD-002 | fail | major 3; minor 6 |
| RISK-002 | pass | minor 7 |
| DEC-063 | pass | minors 8, 9, 10 |
| DEC-059 | pass | minor 11 |
| DEC-007, edit | pass | minor 12 |
| DEC-060, DEC-061, DEC-062 | pass | none |
| DEC-024, edit | pass | none |

## The nine findings of the last grade
All nine are closed: the connect screen names the tentative count and says what outlasts a removal (1), rule 28 covers a calendar that cannot be read (2), the Build row has its start date (3), rule 29 says "During the pilot only" (4), DEC-059's check and source are fixed (5, 6), RISK-002's R4 and R9 say a departure is listed once (7), DEC-024 gives one check date (8), and the grill's edit note names the two corrected lines (9).

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | fail | Grill: met; every answer of 18 and 22 March is in the PRD. Model: all 24 cases have worked numbers, but INV-2 breaks with no row (finding 3) |
| Definition of done | fail | Findings 1 to 3. Size scripts exit 0: PRD-002 2,500 of 2,500 words, 30 rules; MOD-002 1,472 of 1,500; RISK-002 829 of 1,200 |
| Numbers | pass | 0 wrong, 0 untraced. 3.5, 2.3, 1.1, 22 of 29 and 57 of 100 recompute |
| Claims | pass | 72 `[E]` labels supported: L1 7, L2 26, L3 39, by the source they cite |
| Labels | pass | Evidence shares recomputed and equal: PRD-002 0.72, MOD-002 1.00, RISK-002 0.62, DEC-059 0.48, DEC-060 0.45, DEC-061 0.36, DEC-062 0.31, DEC-063 0.30 |
| Contract | pass | Every call has its four parts. Two of DEC-063's are weak (findings 9, 10) |
| Frontmatter | fail | Two `updated` dates are behind their files (findings 11, 12). Minor |
| Links | pass | All resolve, REV-003 and REV-004 aside |
| Voice | pass | The voice check passes |
| Destination | pass | Nothing is set to run without a person |

## The invariant cases, worked again
All 24 cases come out as the model says when worked from the PRD's rules. The break is in INV-2's own line of arithmetic, which cannot give the answers two of those cases give.

| Case, hardest first | My working | Result |
|---|---|---|
| INV-1 hardest: listed over a held busy time, reads failing | Rule 28: held times still close it. Closed | Agrees with the case, not with INV-2's line |
| INV-2, second case: moved clear while reads fail | Rule 17: closed until a read works. Closed to 11:00, then open | Agrees with the case; see finding 3 |
| INV-2 hardest: two calendars busy, one cleared | 2 - 1 = 1. Closed | Agrees |
| INV-2, first case: closed by hand and busy | 2 - 1 = 1, then 1 - 1 = 0 | Agrees |
| INV-3 hardest: a private sale at the marked hours | 2 - 1 = 1. Closed (D12) | Agrees |
| INV-3, second case: one copy over two departures | 14:00 is after 13:30, so the second is closed; the first is open | Agrees |
| INV-4 hardest: closed by hand first, then found busy | 1 sold, 1 warned (rule 30, D24) | Agrees |
| INV-4, first case: a hold and a checkout for the last two seats | 4 + 2 = 6 of 6, 2 warned | Agrees |
| INV-5 hardest: a listed held seat is paid for | 1 message (D16) | Agrees; see finding 1 |
| INV-6 hardest: 60 of 100 closes marked, 8 for nothing | 8 / 40 = 0.20, above 0.10 | Agrees |
| INV-7 hardest: removed on 1 June after 3 closes | 3 closing times kept to 30 June (rule 29) | Agrees |
| INV-1, first case: 12:00 to 14:00 in London | 13:00 to 15:00 in Chamonix only touches 13:00. Open | Agrees |

## Findings
1. Major. Definition of done. PRD-002, rule 30 against rules 24 and 25. The traveller is told "Please do not book travel until you hear from them", but no rule has anyone tell the guide that a traveller is waiting, or tell the traveller once it is settled. Evidence: D16 sends no second message when a listed held seat is paid for, and Sam Rivera chose that on 18 March, before rule 30 existed. When the guide marks the entry as their own booking, the clash clears and the traveller still waits. grill-me asks that every contradiction between answers be raised and settled. Fix: ask Sam Rivera. The cheapest answer is a line on the guide's clash, "This traveller is waiting to hear from you", that stays until the guide has answered, after a mark too.
2. Major. Definition of done. PRD-002, rule 30 against rule 22 and the who may change it table. Rule 22 says a traveller sees a departure closed by a busy time "exactly as one closed by hand". Rule 30 shows different words when a busy time overlaps. The Busy times row says only support agents see anything, yet rule 30 tells a traveller the guide "may have another booking". Evidence: the adviser says busy times are personal data "because they say when a named person is occupied", and neither note covers telling a traveller. Fix: limit rule 22 to before payment, add the traveller to the Busy times row, and add an open question to the adviser, with an owner and a date before the pilot, on whether the connect screen must say so.
3. Major. Definition of done. MOD-002, INV-2. "Closers = unmarked busy times over it at each calendar's last good read" has no reading that fits the model's own cases. If it means the times that overlapped at that read, INV-1's hardest case, listed later, scores 0 and is open, but rule 28 closes it. If it means those times set against the departure now, INV-2's second case scores 0 at 10:00 and is open, but rule 17 keeps it closed. INV-2 also says only a read or a removal lifts a calendar's close, while D9 has the guide reopen by hand once sync has stopped; D12 gained "While sync runs" for this and INV-2 did not. An engineer who builds from the line puts a taken time on sale. Fix: "While sync runs, a held busy time adds a closer at any try; only a good read or a removal takes one away." Then recheck the header's "96 share a term, and all hold".
4. Minor. Definition of done. PRD-002, under the stage table. "Value: find out why, before building" is out of date: Order 1 starts the build on 22 March and the prototype runs to 2 April. Evidence: Sam Rivera, 22 March, "If fewer than three get through, we stop with ten days spent, not thirty." Fix: "Value: stop the build and find out why."
5. Minor. Definition of done. PRD-002, rule 15 against rule 6 and D23. D23 names "every calendar that is busy", but the words name sites, and rule 6 shows only the site's name. A guide with two calendars on one site reads one name, clears one and is refused again, which is R10's break. Fix: say how many, such as "[site] (2 calendars)".
6. Minor. Definition of done. MOD-002, INV-1 and INV-4. Both leave out "unmarked". INV-1 says a busy time closes "every departure it overlaps", and INV-4 counts a warning for each seat "paid for over a busy time"; INV-3 and rule 30 exempt a marked entry. Fix: write "unmarked busy time" in both.
7. Minor. Definition of done. RISK-002. The change log says "No risk added", but rule 30 is a new flow that tells a traveller about the guide's calendar and asks them to wait. No row covers either. Evidence: findings 1 and 2. Fix: add one row and merge two others, as the register is at its limit of 12. R2 and R4 share a control and an outcome.
8. Minor. Definition of done. DEC-063, Decision and The choice. The Decision leaves out "unmarked", which rule 30 has, and where the two differ the decision file holds. The part "whether the calendar or the guide closed it" has no quoted answer. Evidence: sam-review.md, R11, "Yes. Same traveller, same flights." Fix: add "unmarked", the quote, and sam-review.md in `sources`.
9. Minor. Contract. DEC-063, Confidence. Medium (0.5) stands above DEC-060 (0.4), one of the two decisions that let these travellers pay. The contract asks for the lower figure, or a word on why the part does not bear on it. Fix: say the warning stands whatever becomes of DEC-060, or lower it to 0.4.
10. Minor. Contract. DEC-063, Check date. It counts bookings "paid for after a close". Since D24 the warning turns on a busy time, not a close, and busy times are deleted, so the count takes in departures closed by hand with nothing busy. Sam Rivera wants it to decide on option B. Fix: count the confirmations that carried the warning, and check the connect screen covers that count.
11. Minor. Frontmatter. DEC-059. `updated` reads 2027-03-18, but the check date, the cost label and the evidence share changed after the grade of 19 March, which quotes the old check and gives 0.45. No change log line says so. Fix: set the date and add the line.
12. Minor. Frontmatter. DEC-007. The change log has a line for 2027-03-22, but `updated` reads 2027-03-10. Fix: set it to 2027-03-22.

## Notes, not counted
- Rule 29 deletes closing times "by 2027-06-30", the day DEC-060 and DEC-063 read them. The earlier wording, "once the pilot is read", kept the order clear.
- PRD-002 has no words to spare. Room for findings 1 and 2 has to come from a cut.

## Unverifiable
- Whether DES-001 already tells the guide that a traveller is waiting. It was not opened, and no rule asks for it.
- The model's count of 96 pairs: no file named here lists them.

## Assumptions to state
- A clash on a calendar that cannot be read brings no message, because rule 25 sends one only after a read.
- If sync stops after the July decision, a traveller who then pays for a held seat gets no warning, because the busy times are gone.

## Contract
- Baseline: 0 figures wrong and 0 untraced; 72 `[E]` labels supported; 8 of 8 evidence shares confirmed; 24 of 24 cases agree with the rules; 7 of 10 rubric rows pass; 3 majors and 9 minors.
- Trade-off: the cheapest fix is two sentences in MOD-002, one guide-side line and one question to the adviser in PRD-002. The last two need Sam Rivera, and about 40 words cut elsewhere.
- Confidence: high on finding 3, which rests on the model's own lines. Medium on findings 1 and 2; an answer from Sam Rivera or the adviser that already covers them would lower their severity.
- Check date: 2027-03-24, the re-grade after the fixes.

GRADE: fail LIGHT: red
