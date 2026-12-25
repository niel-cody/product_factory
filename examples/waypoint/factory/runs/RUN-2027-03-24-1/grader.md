---
id: RUN-2027-03-24-1-grade
type: run
title: Re-grade for PRD-002 and 9 more at stations grill and model
status: draft
station: model
owner: Sam Rivera
links: [PRD-002, MOD-002, RISK-002, DEC-059, DEC-060, DEC-061, DEC-062, DEC-063, DEC-007, DEC-024]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-059-guide-marks-own-booking.md, decisions/DEC-060-held-seat-can-be-paid.md, decisions/DEC-061-second-guide-ends-sync.md, decisions/DEC-062-sync-goes-on-until-14-july.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-024-held-seat-refused-at-close.md, factory/runs/RUN-2027-03-22-1/grader.md, factory/runs/RUN-2027-03-22-1/sam-review.md, factory/runs/RUN-2027-03-24-1/sam-answers.md, signals/2027-03-04-engineering-estimate.md, signals/2027-03-22-engineering-price-after-design-review.md]
updated: 2027-03-24
graded: none
light: green
---

# Re-grade for PRD-002 and 9 more at stations grill and model

## Inputs
- Outputs: the text changed on 24 March in PRD-002, MOD-002, RISK-002, DEC-063, DEC-059 and DEC-007, checked against the rest of the set. DEC-060, DEC-061, DEC-062 and DEC-024 have not changed since the last grade.
- Done when, grill: "grill record has no open branches and every answer is reflected in the amended PRD"
- Done when, model: "every invariant tested with worked numbers; every break answered by a decision"
- Definitions of done: grill-me, write-prd, domain-model, risk-register and decision-log, with their format templates.
- Sources read: the files under `sources` above. The other signals were traced in the last grade.
- Destination: the workspace, then the next station (`write-workspace-draft`, Green).
- Plan: the twelve findings, the three answers of 24 March, the changed lines, and the cases of INV-1, INV-2 and INV-4. One pass, no sub-agents. REV-003, REV-004 and DES-001 were not opened.

## Grade for each output

| Output | Grade alone | Findings |
|---|---|---|
| PRD-002 | pass | minors 1, 2 |
| RISK-002 | pass | minors 3, 4 |
| DEC-063 | pass | minor 5 |
| MOD-002 | pass | none |
| DEC-059, DEC-060, DEC-061, DEC-062 | pass | none |
| DEC-007 and DEC-024, edits | pass | none |

## The twelve findings of the last grade

| # | Was | Now |
|---|---|---|
| 1 | The traveller waits, and nothing ends it | Closed: rule 30 asks the traveller to check with the guide, by the owner's choice (D25) |
| 2 | Rule 30 against rule 22, and the guide's calendar hinted at | Closed: the words say only that the date has closed, the same for either kind of close, so no question to the adviser is needed |
| 3 | INV-2's line failed its own cases | Closed: adding and lifting a closer are now separate, and "while sync runs" is in |
| 4 | "Before building" | Closed |
| 5 | Two calendars on one site | Half closed: finding 1 below |
| 6 | "Unmarked" missing in INV-1 and INV-4 | Closed: INV-1 has it, and INV-4 now turns on the close |
| 7 | No risk for rule 30 | Closed: R13 added, R4 merged into R2. Findings 3 and 4 are new, from that change |
| 8 | DEC-063's Decision and missing quote | Closed |
| 9 | DEC-063's confidence above DEC-060's | Closed: 0.4 |
| 10 | DEC-063's check counted the wrong thing | Closed: the notice and the check now both turn on the close |
| 11 | DEC-059's date and change log | Closed |
| 12 | DEC-007's date | Closed |

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | All three answers are in the PRD. Every invariant has worked numbers, and all 11 rows cite a decision |
| Definition of done | pass | Minors 1 to 3. Size scripts exit 0: PRD-002 2,499 of 2,500 words, MOD-002 1,499 of 1,500, RISK-002 822 of 1,200 |
| Numbers | pass | 0 wrong, 1 untraced (finding 5) |
| Claims | pass | 73 `[E]` labels: L1 7, L2 26, L3 40, by the source they cite. One covers half its line (finding 4) |
| Labels | pass | Evidence shares recomputed and equal: PRD-002 0.72, MOD-002 1.00, RISK-002 0.54, DEC-059 0.48, DEC-060 0.45, DEC-061 0.36, DEC-062 0.31, DEC-063 0.38 |
| Contract | pass | |
| Frontmatter | pass | |
| Links | pass | |
| Voice | pass | The voice check passes |
| Destination | pass | Nothing is set to run without a person |

## The changed invariants, worked again

| Case | My working | Result |
|---|---|---|
| INV-1 hardest, by INV-2's new line: listed over a held busy time, reads failing | The failed try adds 1 closer. Closed, as rule 28 says | Agrees |
| INV-2: moved clear while reads fail | A failed try lifts nothing, so 1 to 11:00. The good read makes it 0 | Agrees, with rule 17 |
| INV-2: closed by hand and busy | 2 - 1 = 1, then the guide lifts their own: 0 | Agrees |
| INV-2 hardest: two calendars, one cleared | 2 - 1 = 1. Closed | Agrees |
| Mine: a mark made while reads fail | The mark adds no closer but lifts none, so closed until a good read | Agrees, with R1 and D12 |
| INV-4: a hold and a checkout for the last two seats | 2 paid after 09:00, 2 told, 6 of 6 | Agrees |
| INV-4: held at 10:00, paid at 11:00 | 1 paid after 09:00, 1 told, 5 of 6 | Agrees |
| INV-4 hardest: closed by hand first | 1 paid after the close, 1 told; the later read changes nothing | Agrees, with rule 30 |

## Findings
1. Minor. Definition of done. PRD-002, rule 15 against rule 6. Rule 15 now says "busy in [each busy calendar]", but rule 6 says the guide sees "only the name of the site it points to". Two calendars on one site still read the same, so the guide cannot tell which to clear. Fix: say what tells them apart, such as "[site] (calendar 1), [site] (calendar 2)".
2. Minor. Definition of done. PRD-002, rule 14. "Holds made after it work as after a close by hand" follows "the traveller is told (rule 30)", so "it" can be read as the telling, not the close. Fix: "Holds made after the close work as they do after one by hand."
3. Minor. Definition of done. RISK-002, R13. The control reads "support counts these questions in its pilot record (rule 30)". Rule 30 says nothing of support, and PRD-002's Dependencies has support record only where the other sale was made. A traveller asks the guide, so support may never see the question. Fix: add the count to Dependencies and cite that, or write "No control" with a proposed one and its cost.
4. Minor. Claims. RISK-002, R2. The merged row covers "a held seat or a checkout under way", but cites only DEC-007, which decides checkouts. Fix: add `signals/2027-03-04-engineering-estimate.md`, which the old R2 cited for held seats.
5. Minor. Numbers. DEC-063, Confidence. DEC-060 "lets half of these travellers pay". No file counts them, and DEC-060 says so itself. Fix: "lets one of the two groups pay".

## Notes, not counted
- D24 reads "Replaced by D25"; the PRD format's word is "superseded".
- The track-record row for MOD-002 R11 still ends at D24, and DEC-063's row had its confidence changed in place without naming the run. A line in each note would settle both.
- The last grade's split of `[E]` labels by level was wrong when written (6, 25 and 41). It now reads 7, 26 and 39. The total of 72 and the grade do not change.

## Unverifiable
- The model's count of 96 pairs: no file named here lists them.

## Assumptions to state
- The guide is not told that a traveller has been asked to check with them; R13 carries that risk.
- The pilot's closing times are read before they are deleted, as both fall on 30 June.

## Contract
- Baseline: 0 figures wrong and 1 untraced; 73 `[E]` labels, one covering half its line; 8 of 8 evidence shares confirmed; 11 of 12 findings closed and one half closed; 10 of 10 rubric rows pass; 5 minors over 10 outputs, none above two.
- Trade-off: none needed. The minors are a few words each, and PRD-002 has one word to spare.
- Confidence: high. Every changed line and answer was read in full. A pilot guide with two calendars on one site would show whether finding 1 is worse than minor.
- Check date: 2027-04-23, whether anything passed here turned out wrong.

GRADE: pass LIGHT: green
