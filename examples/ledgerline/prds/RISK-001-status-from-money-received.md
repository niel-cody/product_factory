---
id: RISK-001
type: risk
title: Status from money received risk register
status: draft
station: prd
owner: Nia Calloway
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-status-from-money-received.md, signals/2027-02-02-support-thread.md, https://www.legislation.gov.uk/uksi/2017/752/regulation/100, https://www.legislation.gov.uk/uksi/2017/752/regulation/2/made, https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax]
evidence: 0.55
updated: 2027-02-12
graded: pass
light: amber
---

# Status from money received risk register

Baseline: PRD-001, release 1, draft, updated 2027-02-12. Today support corrects a wrong status by hand. [E: signals/2027-02-02-support-thread.md]
Overall: 6 risks, 2 high impact with no control. Waiting for Nia Calloway: R3 and R5. [I]
Confidence: low; a lawyer's answer to Q1 would change it.
Check date: 2027-06-04, the PRD's first check, until a release date is set.
Lenses with nothing to say: safety (no flow here can hurt anyone's body).

Rules named below come from the financial services starter, checked 2026-12-23, and are unverified. Check them with a lawyer.

## Register
| R | What could happen | Likelihood | Impact | Control | Owner | Date or trigger | Source |
|---|---|---|---|---|---|---|---|
| R3 | Ledgerline reads uploaded statements without knowing whether payment rules cover it, and is told to stop after release | Medium | High | No control. Proposed: a lawyer's written answer before release (Q1); costs one consultation and some days' wait | Nia Calloway | 2027-02-26 | (unverified) Fetching payments from a customer's bank calls for registration, or a firm that has it [E: https://www.legislation.gov.uk/uksi/2017/752/regulation/2/made]. We fetch nothing, but nobody has said an upload is outside the rule [I] |
| R5 | A client is tricked into paying a scammer's account; the invoice shows only "Client says paid", so nobody looks until the client's claim is late | Medium | High | No control. Proposed: after seven days with no receipt, tell the freelancer to check the account number with the client; about half a day | Nia Calloway | 2027-02-26 | [I] UK banks refund some scam transfers, so days lost matter: [PSR](https://www.psr.org.uk/information-for-consumers/app-fraud-reimbursement-protections/) |
| R1 | A freelancer copies one "paid date" into a tax record for an invoice paid in two parts, and the record is wrong | Medium | High | Planned: each receipt keeps its own date and amount (rule 6). What a tax record must show is still open (Q2) | Nia Calloway | 2027-02-24 | An accountant "wants the date the money arrived" [E: signals/2027-02-02-support-thread.md]. Sole traders over £50,000, or £30,000 from 6 April 2027, must keep digital records (unverified) [E: https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax] |
| R4 | A freelancer confirms a wrong match, so an unpaid invoice says Paid and is never chased | Medium | High | Planned: suggest, confirm, undo (rules 3, 4 and 7) | Owen Strand | First 100 matches | [I] |
| R2 | Ledgerline signs in to a freelancer's bank with a saved login, against the rule that calls for two checks and the rule that calls for registration | Low | High | Planned: upload only, no login (rule 1, DEC-002). Before the grill this was High with no control | Nia Calloway | If anyone proposes a bank link | (unverified) [E: https://www.legislation.gov.uk/uksi/2017/752/regulation/100] and [E: https://www.legislation.gov.uk/uksi/2017/752/regulation/2/made] |
| R6 | A statement line's reference holds a card number, and Ledgerline keeps it | Low | High | Planned: only money coming in is kept (rule 2). Owen checks real files for card numbers (Q3) | Owen Strand | 2027-02-19 | [I] The card standard covers anyone storing card data: [PCI council](https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/for-pci-dss-can-sensitive-account-data-be-stored-before-authorization/) |

## Change log
- 2027-02-12, RUN-2027-02-12-1: R1, R2 and R3 name the starter's tax and bank account rules. No rating changed.
- 2027-02-10, RUN-2027-02-08-1: R1 and R2 read again after the grill changed rules 6 and 1.
- 2027-02-09, RUN-2027-02-08-1: first version.
