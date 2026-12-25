---
id: DEC-002
type: decision
title: Upload a statement, never a bank login
status: draft
station: grill
owner: Nia Calloway
links: [PRD-001, DEC-001]
sources: [factory/runs/RUN-2027-02-08-1/transcript.md, decisions/DEC-001-status-from-money-received-verdict.md, https://www.legislation.gov.uk/uksi/2017/752/regulation/100, signals/2027-02-01-freelancer-interviews.md, https://www.legislation.gov.uk/uksi/2017/752/regulation/2/made]
evidence: 0.64
updated: 2027-02-12
graded: pass
light: green
---

# Upload a statement, never a bank login

## Decision
The freelancer uploads a statement file they downloaded from their own bank. Ledgerline never asks for a bank login. Decided by Nia Calloway on 2027-02-10, grill session 1, G1, from risk R2 in RISK-001. PRD-001 carries it in rule 1.

Status: held. Confidence 0.5. Check date 2027-03-12.

## Context
- The first draft had Ledgerline sign in to the bank each morning. It came from Nia Calloway's outline answer: "Let it sign in to their bank every morning so nobody has to do anything." [E: factory/runs/RUN-2027-02-08-1/transcript.md]
- The change line it had to honour, DEC-001-C2, reads "Say how bank data arrives, and check that way against the payment rules". [E: decisions/DEC-001-status-from-money-received-verdict.md]
- In the UK, opening a payment account online calls for two independent checks. (unverified) [E: https://www.legislation.gov.uk/uksi/2017/752/regulation/100]
- We read opening an account online as signing in to one, not starting a new one. [A]
- Fetching payments from a bank for a customer calls for being registered, or using a firm that is. (unverified) [E: https://www.legislation.gov.uk/uksi/2017/752/regulation/2/made] Options A and C both fetch. [I] B does not, and Q1 asks a lawyer to confirm it. [I]
- A saved login would have to get past the second check, or fail at it each morning. [I]
- One freelancer said: "I'm not giving anyone my bank password." [E: signals/2027-02-01-freelancer-interviews.md]
- Another already downloads a statement each month. [E: signals/2027-02-01-freelancer-interviews.md]

## Options
| Option | What it means | What it gives up |
|---|---|---|
| A. Saved login | Ledgerline signs in each morning | Runs into the two checks, and holds bank passwords |
| B. Upload | The freelancer adds a statement file | Status is only as fresh as the last upload |
| C. A regulated partner reads the bank | No upload | Cost, a contract and a lawyer's answer first |

## The choice
B. Nia Calloway answered: "I hate that it's more work, but I'm not holding people's bank passwords. Upload." [E: Nia Calloway, 2027-02-10]

## Output contract
| Part | Value |
|---|---|
| Baseline | Draft rule 1 kept a bank login. Today no bank data reaches Ledgerline at all |
| Trade-off | The freelancer does a job each week, and a status can be a week old |
| Confidence | Medium (0.5), no higher than PRD-001 Q4 allows. The paper try-out would raise or lower it |
| Check date | 2027-03-12: how many of five freelancers finish an upload |

## Change log
- 2027-02-12, RUN-2027-02-12-1: confidence 0.6 to 0.5, bank account rule added, first context line re-cited, after the grade of RUN-2027-02-08-1.
- 2027-02-10, RUN-2027-02-08-1: first version, from G1.
