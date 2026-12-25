---
id: PRD-001-grill
type: grill
title: Status from money received grill record
status: draft
station: grill
owner: Nia Calloway
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-status-from-money-received.md, prds/RISK-001-status-from-money-received.md, factory/runs/RUN-2027-02-08-1/transcript.md, factory/runs/RUN-2027-02-12-1/transcript.md]
updated: 2027-02-12
graded: pass
light: green
---

# Status from money received grill record

## Session 1 · 2027-02-10

Mode: PRD · Subject: PRD-001 at draft · Answered by: Nia Calloway · Release: one receipt to one invoice · Branches: 4 walked, 0 open, 1 parked; 4 decided, 1 of them opened by the answers
Every turn: `factory/runs/RUN-2027-02-08-1/transcript.md`.
Not settled here: the sums model and the screens, whose stations are off.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G1 | Risks · Rule 1, from R2 | Does Ledgerline sign in to the bank, or does the freelancer upload? | Upload | As recommended | taken | PRD-001 D1, DEC-002 |
| G2 | Rules · Rule 6, from R1 | One paid date, or every receipt with its date? | Every receipt | As recommended, with the balance | adapted | PRD-001 D2 |
| G3 | States and timing · Rule 5 | What happens to invoices already marked Paid by hand? | Reset them to Unpaid | Keep them, and say they were marked by hand | overruled | PRD-001 D3 |
| G4 | Edges · Rules 1 and 5 | What if two statements overlap and hold the same receipt? | Count it once | As recommended | taken | PRD-001 D4 |

### Decisions reached
- Bank data: uploaded, because a saved login runs into the two checks and one freelancer refused it (PRD-001 D1, root: `decisions/DEC-002-upload-a-statement-never-a-bank-login.md`).
- Dates: one per receipt, because a part payment has more than one (PRD-001 D2).
- Old invoices: kept, because a sudden wall of Unpaid would frighten people (PRD-001 D3).
- Overlap: once, because weekly statements will share days (PRD-001 D4).

### Calls made for the owner (provisional, veto welcome)
- None.

### Deferred, each with an owner
- Carried without a question, each with its owner and date: PRD-001 Q1 to Q4.

### Parked, outside this release
- One transfer that pays two invoices: Nia Calloway, by 2027-06-04, once May's count is read.

### Assumptions now on the record
- Freelancers will upload each week [A]. Tested by the paper try-out.

### Changes made to the PRD
- [x] Rules 1 and 6 changed. Rules 11 and 12 added.
- [x] D1 to D4 added. No open question answered.

### Sharpest remaining risk
Nobody has watched a freelancer upload a statement. Confidence that three of five finish: medium (0.5). The paper try-out settles it.

### Confirmation
"I've read the record and the PRD. The login is gone, the dates are right, and that's what I decided." [E: Nia Calloway, 2027-02-10]

After the grade, the record says one freelancer refused a bank login, and PRD-001 gained D5. Shown and agreed in `factory/runs/RUN-2027-02-12-1/transcript.md`:

"I've seen all four changes, before and after. Yes to each." [E: Nia Calloway, 2027-02-12]
