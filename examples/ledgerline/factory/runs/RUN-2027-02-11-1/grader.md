---
id: RUN-2027-02-11-1-grade
type: run
title: Grade for STORY-001 and 2 more at station stories
status: draft
station: stories
owner: Nia Calloway
links: [STORY-001, STORY-002, STORY-003, PRD-001, RISK-001]
sources: [stories/STORY-001-show-what-is-paid-from-an-uploaded-statement.md, stories/STORY-002-list-each-part-payment-with-its-date-and-the-balance.md, stories/STORY-003-put-a-wrong-paid-status-right.md, README.md, prds/PRD-001-status-from-money-received.md, prds/RISK-001-status-from-money-received.md, factory/runs/RUN-2027-02-08-1/checks.md, signals/2027-02-04-january-invoices.csv]
updated: 2027-02-11
graded: none
light: red
---

# Grade for STORY-001 and 2 more at station stories

## Inputs
- Output: the three stories in `stories/`, as a set, and the example's `README.md`
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md. For the README: true, under 300 words, and opens by saying all is invented
- Sources read: PRD-001 and its grill record, RISK-001, DEC-001, DEC-002, PER-001, the three signal files, the line and config files, the checks and transcript the outputs cite, and the financial services starter
- Destination: test basis, class `write-workspace-draft`. The README is read by anyone who opens the example; it holds no real person's data
- Plan: 22 numbers, 18 criteria against their rules, 17 example rows, 9 README claims; passes run in sequence

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Three slices, M, M and S, each with every part and a PRD link |
| Definition of done | fail | One PRD permission is in no story (finding 1); test lines and a question tag (findings 3 to 5) |
| Numbers | pass | 22 traced, 0 wrong, 0 untraced |
| Claims | fail | All 18 criteria say what their rule says; one README claim is false (finding 2) |
| Labels | pass | Example values are marked illustrative; stories state no evidence share |
| Contract | pass | The cut's baseline and trade-off are in `checks.md`; confidence and check date are in the track record |
| Frontmatter | pass | |
| Links | pass | |
| Voice | pass | |
| Destination | pass | Nothing Amber or Red is set to run |

By story: STORY-001 pass, STORY-002 fail, STORY-003 pass. README fail.

## Findings
1. Major. Definition of done. STORY-002, acceptance criteria. No story says that support cannot see the receipts, so a builder could show them to support. Evidence: PRD-001, who may change it, row 2: "support see the status and balance, not the receipts". STORY-001 AC7 and STORY-003 AC6 cover only refused actions. Fix: add a criterion to STORY-002, citing row 2, that support opening an invoice see its status and balance and no receipts, with an example row and a test.
2. Major. Claims. README, Good to know, second point. "The starter holds no tax rules" is false. Evidence: `verticals/financial-services-and-payments/risks.md` has a row "Making Tax Digital for Income Tax. UK". Fix: say the starter has one tax row, on digital records, and none on what to record for a part payment.
3. Minor. Definition of done. STORY-001, AC1, AC2 and open questions. Q3 is tagged on AC1 but not on AC2, and the question line leaves out card numbers. Evidence: PRD-001 Q3 asks "do references hold card numbers?" and blocks rules 2 and 10; RISK-001 R6 rests on it. Fix: tag AC2 `open: Q3` and add card numbers to the line.
4. Minor. Definition of done. STORY-001, tests to write first. The AC7 and end-to-end lines have no "Fails if". Evidence: `build-brief.md` asks for the wrong result that fails each test, from an example row. Fix: add both, with an example row for AC7.
5. Minor. Definition of done. STORY-003, tests to write first. The AC2 and AC6 line has no "Fails if". Evidence: as finding 4. Fix: add it, with an example row for AC6.

## Unverifiable
- README: that a script computed the invoice figures. No script is in the workspace. The figures recompute from the file: 11 of 30 wrong, £5,410 of £15,335 not landed.

## Assumptions to state
- Release waits for the lawyer's answer to Q1. The PRD says so; no story does.
- STORY-003 ships with STORY-001 or before release, because until then the old Paid button and old hand marks have no rule in place.

## Contract
- Baseline: 22 numbers (22 traced, 0 wrong, 0 untraced); 18 of 18 criteria match their rules; 1 of 9 README claims false; 8 of 10 rubric rows pass. Both story scripts exit 0. The source check is marked as run in the same context
- Trade-off: one more criterion in STORY-002 and one reworded README line, at a cost of about 60 words
- Confidence: high. Every source is a file read in full; a PRD changed by its own grade would lower it
- Check date: 2027-02-12, the re-grade of STORY-002 and the README after the fixes

GRADE: fail LIGHT: red
