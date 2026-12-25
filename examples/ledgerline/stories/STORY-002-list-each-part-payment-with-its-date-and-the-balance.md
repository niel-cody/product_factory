---
id: STORY-002
type: story
title: List each part payment with its date and the balance
status: draft
station: stories
owner: Nia Calloway
links: [PRD-001, STORY-001]
sources: [prds/PRD-001-status-from-money-received.md]
updated: 2027-02-12
graded: pass
light: green
---

# List each part payment with its date and the balance


## Story

As PER-001, the freelancer paid late and in parts, I want every part payment listed with its date, so that I know what is left and when each part arrived.

Size: M, about three days.

## Acceptance criteria

- [ ] @STORY-002 @AC1 Given an invoice with confirmed receipts, When the freelancer opens it, Then each receipt shows its own date and amount, followed by the balance. (PRD-001: Rule 6) open: Q2
- [ ] @STORY-002 @AC2 Given an invoice with any number of receipts, When it is shown anywhere, Then no single "paid date" appears. (PRD-001: Rule 6)
- [ ] @STORY-002 @AC3 Given receipts that come to more than the invoice amount, When the last is confirmed, Then the invoice says Paid and shows the extra, and Ledgerline moves no money. (PRD-001: Rule 9)
- [ ] @STORY-002 @AC4 Given a receipt already kept, When a later statement holds one with the same date, amount and reference, Then it is marked "Already added" and counts once. (PRD-001: Rule 11)
- [ ] @STORY-002 @AC5 Given a receipt marked "Already added", When the freelancer says it is a second payment, Then it can be matched like any other. (PRD-001: Rule 11)
- [ ] @STORY-002 @AC6 Given a support agent, When they open an invoice with receipts, Then they see its status and balance, and no receipts. (PRD-001: row 2)

## Examples

One invoice for £1,500. All values are illustrative.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | £750 confirmed, landed 21 January | Opened | 21 January £750, balance £750 | Rule 6; £1,500 less £750 |
| E2 | AC1, AC2 | A second £750 landed 9 February | Confirmed and opened | Two lines with two dates, balance £0, no paid date | Rule 6 |
| E3 | AC4 | E1's receipt is in two statements | Second upload | "Already added", balance still £750 | Rule 11 |
| E4 | AC3 | £750 confirmed | £800 confirmed | Paid, £50 extra | Rule 9; £750 plus £800 less £1,500 |
| E5 | AC5 | Two real payments of £750 on one day, same reference | Freelancer says it is a second payment | Both can be matched | Rule 11 |
| E6 | AC6 | E1's invoice | Support opens it | Part paid, balance £750, no dates or receipt amounts | Row 2 |

## Out of scope

- Uploading and confirming: STORY-001.
- Tax totals or an export: not planned.

## Open questions

None of its own. PRD-001 Q2 asks an accountant what a tax record must show for a part payment.

## Build brief

**What to build.** The payments part of the invoice page, the sum for the balance, and the check for a receipt seen before.

**Must hold.**
- No words that say the list is a tax record, until Q2 is answered.
- A refund is never offered or started (Rule 9).

**Tests to write first.**
- Unit, STORY-002 AC1 and AC3: balance and extra. Fails if E1 or E4 is a penny out.
- Integration, STORY-002 AC4 and AC5: overlapping statements. Fails if E3 leaves £0, or E5 refuses the second.
- Integration, STORY-002 AC6: what support sees. Fails if E6 shows the £750 receipt or its date.
- End to end, STORY-002 AC2: two halves, two dates. Fails if E2 shows one paid date.

**Do not touch.** How a match is suggested.

**Done.** Nia Calloway and Dele Marsh approve the tests before the build starts, every test passes in the build checks, and Dele Marsh signs off.
