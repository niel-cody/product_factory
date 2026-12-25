---
id: IDEA-001
type: idea
title: Status from money received, so Paid means the money landed
status: draft
station: signal
owner: Nia Calloway
links: [RES-001, DEC-001, PRD-001]
sources: [signals/2027-02-01-freelancer-interviews.md, signals/2027-02-04-january-invoices.csv, signals/2027-02-02-support-thread.md]
evidence: 0.92
updated: 2027-02-09
graded: pass
light: green
---

# Status from money received, so Paid means the money landed

## Problem
A freelancer cannot tell which invoices are truly paid. Money lands days after the client says so, and in parts, while the invoice says only Sent or Paid. [E: signals/2027-02-01-freelancer-interviews.md]

- On 31 January, 11 of 30 invoices had a status that disagreed with the bank. [E: signals/2027-02-04-january-invoices.csv]
- Seven of those 11 said Paid with money still missing: £5,410 of the £15,335 shown as Paid had not landed. [E: signals/2027-02-04-january-invoices.csv]
- The other four said Sent although some or all of the money was in. [E: signals/2027-02-04-january-invoices.csv]
- One freelancer chased an agency that had already paid the first half: "I looked like I couldn't count." [E: signals/2027-02-01-freelancer-interviews.md]

## Who it affects
PER-001, the freelancer paid late and in parts. Two of three interviewed fit. [E: signals/2027-02-01-freelancer-interviews.md]

## Hypothesis
If an invoice's status comes from money that has landed, not from a button, freelancers will trust it and stop checking by hand. [A]

## Success metric
Invoices whose status disagrees with the bank at month end, per 100. Baseline 37 (11 of 30, eight freelancers, 31 January 2027). [E: signals/2027-02-04-january-invoices.csv]

## Evidence
| Date | Source | Quote or figure | Idea strength after |
|---|---|---|---|
| 2027-02-01 | interviews 1 and 2 | "The client says it's gone through, so I press Paid. Then I look at the bank and it isn't there." [E: signals/2027-02-01-freelancer-interviews.md] | 2 |
| 2027-02-02 | messages M1, M2, M3, M4 and M6 | "Your total says I've been paid. My bank disagrees." [E: signals/2027-02-02-support-thread.md] | 3 |
| 2027-02-04 | January invoices | 11 of 30 wrong [E: signals/2027-02-04-january-invoices.csv] | 4 |

Against it: the photographer paid on the day said "I don't have this problem." [E: signals/2027-02-01-freelancer-interviews.md]

Research brief [RES-001](../research/RES-001-why-paid-is-wrong.md), 8 February 2027: supports the hypothesis, medium confidence.

## Related ideas
None. This is the first idea in the workspace.

## Open questions
- How does news of the money reach Ledgerline?
- Do these eight freelancers stand for the other 132?

## The call
- Baseline: no idea on this problem before. Strength 4: interviews, messages and invoice data agree.
- Trade-off: part payments and late payments are kept as one idea, so neither can be dropped without reopening it.
- Confidence: high (0.8) that this is one new problem. A second idea that fixes only part payments would lower it.
- Check date: 2027-03-08, whether it was split or merged.

## Change log
- 2027-02-09, RUN-2027-02-08-1: PRD-001 linked.
- 2027-02-08, RUN-2027-02-08-1: RES-001 and DEC-001 linked, Verdict section added.
- 2027-02-08, RUN-2027-02-08-1: first version.

## Verdict
Go, confidence medium (0.5), 2027-02-08. Decision: [DEC-001](../decisions/DEC-001-status-from-money-received-verdict.md).
Turns to Not yet if fewer than three of five freelancers finish an upload and confirm their receipts in the paper try-out by 2027-03-12.
Nia Calloway said yes on 2027-02-08. The status stays in review until a grade passes.
