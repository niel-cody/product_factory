---
id: RUN-2027-02-08-1-grade
type: run
title: Grade for CTX-001 and 12 more, context to grill
status: draft
station: grill
owner: Nia Calloway
links: [CTX-001, CTX-002, CTX-003, CTX-004, CTX-005, PER-001, IDEA-001, RES-001, DEC-001, DEC-002, PRD-001, PRD-001-grill, RISK-001]
sources: [context/product-brief.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/README.md, context/personas/freelancer-paid-late-and-in-parts.md, ideas/IDEA-001-invoice-status-from-money-received.md, research/RES-001-why-paid-is-wrong.md, decisions/DEC-001-status-from-money-received-verdict.md, decisions/DEC-002-upload-a-statement-never-a-bank-login.md, prds/PRD-001-status-from-money-received.md, prds/PRD-001-grill.md, prds/RISK-001-status-from-money-received.md, signals/2027-02-01-freelancer-interviews.md, signals/2027-02-02-support-thread.md, signals/2027-02-04-january-invoices.csv, factory/runs/RUN-2027-02-05-1/interview.md, factory/runs/RUN-2027-02-08-1/checks.md, factory/runs/RUN-2027-02-08-1/transcript.md]
updated: 2027-02-08
graded: none
light: red
---

# Grade for CTX-001 and 12 more, context to grill

## Inputs
- Output: 13 files, graded as one set: six context files, IDEA-001, RES-001, DEC-001, DEC-002, PRD-001, its grill record and RISK-001
- Done when: the `done_when` of signal, research, verdict, prd and grill in `factory/line.yaml`; for context, the Definition of done in `skills/build-personas/SKILL.md`
- Definition of done: build-personas, feedback-to-idea, research-brief, idea-to-verdict, convene-council, write-prd, risk-register and grill-me
- Sources read: the three signals, the set-up interview, the checks and transcript the outputs cite, and the financial services starter
- Destination: stories, class `write-workspace-draft`. All people and customers are invented; no personal data found
- Plan: every invoice figure recomputed from the CSV, 85 evidence labels, 5 stations; passes run in sequence
- Length: this is a mini example, so parts its own files say were left out are not findings

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | All five stations met |
| Definition of done | fail | grill-me: a whole held above its part (finding 2). write-prd: one missing row (finding 5) |
| Numbers | pass | All invoice figures trace: 11 of 30 wrong, seven Paid too soon, four Sent too long, six part paid, nine fixed one to one, £5,410 of £15,335; 0 wrong |
| Claims | fail | by level: L1 22, L2 1, L3 58, L4 4 (unread, marked unverified), L5 0, L6 0; one false line about the starter (finding 1) |
| Labels | pass | evidence share recomputed on all 12 files that carry one; all match. One label cites the wrong file (finding 3) |
| Contract | fail | DEC-002 confidence (finding 2); the other calls carry all four parts |
| Frontmatter | pass | |
| Links | pass | Every id and path exists |
| Voice | pass | |
| Destination | pass | R3 and R5 wait for Nia Calloway; nothing Amber or Red runs alone |

One writer: RES-001 says one agent wrote the five lenses in sequence. DEC-001 says one writer wrote the seats and the council was not independent. The checks file says the risk lenses came from one agent and the source check ran in the same context. All as they should.

By artifact: RES-001 and DEC-002 fail. The other 11 pass.

## Findings
1. Major. Claims. RES-001, Gaps, third row. "The starter holds no tax rule" is false. Evidence: `verticals/financial-services-and-payments/risks.md` has the row "Making Tax Digital for Income Tax. UK". It also has "Reading a customer's bank account. UK": "Be registered for it, or use a firm that is." The brief's finding 4 leaves that one out, and it bears most on how bank data arrives. The Rules lens in `checks.md` says neither was found. Fix: correct the gap row, add the bank account rule to finding 4 as unverified with its link, update the tally and source table, and correct `checks.md`. The starter gained both rows after these files were written.
2. Major. Contract. DEC-002, status line and output contract. Confidence is 0.6, and "The paper try-out would raise or lower it". Evidence: PRD-001 Q4 and the grill record give 0.5 that freelancers finish that try-out. `standards/output-contract.md`: the whole "is never higher than that of any part it depends on". Fix: lower it to 0.5 in both places and in the track record, or say why the try-out does not bear on it.
3. Minor. Claims. PER-001, Snapshot, "Payment size: few and large", cited to the interviews. They give one person's count, about four a month, and no amounts. Evidence for large is M3 in the support thread, £1,500. Fix: cite each half to its own file.
4. Minor. Claims. PRD-001, Why. "Freelancers already compare the bank with their invoice list by hand". Evidence: only interview 1 says so. Fix: "One of three freelancers".
5. Minor. Definition of done. PRD-001, who may change it. "Client says paid" (rule 8) has no row, so nobody can tell whether support may press it. Fix: add the row, with refusal words.
6. Minor. Claims. PRD-001-grill, Decisions reached. "freelancers refuse it". Evidence: one freelancer refused, in interview 1. Fix: "one freelancer refused it".
7. Minor. Claims. DEC-002, Context, first line. The first draft's saved login is cited to DEC-001, which does not mention it. Evidence: it is in the transcript, PRD outline. Fix: split the line and point the first half to the transcript.
8. Minor. Claims. RES-001, Where the lenses disagree. "User wants it to happen by itself" is not in the User lens's return in `checks.md`; it is PER-001's view in the council, which came later. Fix: use what the lens returned, or add it to the return if it was said.
9. Minor. Definition of done. RISK-001, R2 and R3. Neither names the starter's row on reading a customer's bank account, though R3 asks whether payment rules cover us. R1 does not name the tax row. Evidence: `skills/risk-register/references/lenses.md` has each lens ask whether a starter row applies. Fix: name both, unverified.

## Unverifiable
- RES-001 finding 4, DEC-002 and RISK-001 R2: the law itself. The lines match the starter, whose authors could not open the pages.
- RES-001 finding 1: that the eight freelancers "agreed to share records". No signal says how the file was gathered.
- RISK-001 R5: that a scam claim can be late. The starter gives no time limit for claims.

## Assumptions to state
- "Opening a payment account online" in the starter means signing in to one, not starting a new one. DEC-002 rests on that reading.
- An old invoice marked Paid by hand, with no money in, stays Paid under rule 12 until a receipt is confirmed. If none comes, nobody can put it right.

## Contract
- Baseline: all invoice figures traced, 0 wrong; 85 evidence labels read (L1 22, L2 1, L3 58, L4 4); 7 of 10 rubric rows pass; 11 of 13 files pass
- Trade-off: two short corrections, in RES-001 and DEC-002; the Go and the upload choice both stand
- Confidence: high on the figures and labels, medium on the law, because no page was opened
- Check date: 2027-02-09, the re-grade of RES-001 and DEC-002 after the fixes

GRADE: fail LIGHT: red
