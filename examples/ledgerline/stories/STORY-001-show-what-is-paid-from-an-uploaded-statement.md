---
id: STORY-001
type: story
title: Show what is paid from an uploaded statement
status: draft
station: stories
owner: Nia Calloway
links: [PRD-001]
sources: [prds/PRD-001-status-from-money-received.md]
updated: 2027-02-12
graded: pass
light: green
---

# Show what is paid from an uploaded statement


## Story

As PER-001, the freelancer paid late and in parts, I want my bank statement to tell me which invoices are paid, so that I stop trusting a promise.

Size: M, about five days.

## Acceptance criteria

- [ ] @STORY-001 @AC1 Given an open invoice, When the freelancer uploads a statement they downloaded, Then its receipts are listed and no bank login is ever asked for. (PRD-001: Rule 1) open: Q3
- [ ] @STORY-001 @AC2 Given a statement holding money in and money out, When the upload ends, Then only the date, amount and reference of money coming in are kept, and the page has said so: "We keep the date, amount and reference of money coming in. We drop the rest of the file." (PRD-001: Rule 2) open: Q3
- [ ] @STORY-001 @AC3 Given a receipt whose reference holds an invoice number, or whose amount equals the balance of exactly one invoice, When the list opens, Then that invoice is suggested and the freelancer may pick another. (PRD-001: Rule 3)
- [ ] @STORY-001 @AC4 Given a suggested match, When the freelancer has not confirmed it, Then the invoice's status does not change. (PRD-001: Rule 4)
- [ ] @STORY-001 @AC5 Given an invoice, When a match is confirmed, Then the status is Unpaid, Part paid or Paid from its confirmed receipts alone. (PRD-001: Rule 5)
- [ ] @STORY-001 @AC6 Given a file that cannot be read, When it is uploaded, Then nothing is added and the freelancer sees "We could not read this file. Nothing was added. Download it again from your bank as a CSV file." (PRD-001: Rule 10) open: Q3
- [ ] @STORY-001 @AC7 Given a support agent, When they try to upload or to match, Then they are refused with "Only the account holder can add a statement." or "Only the account holder can match a payment." (PRD-001: row 1, row 2)

## Examples

Amounts and invoice numbers are illustrative.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC3, AC5 | INV-50 for £640 | £640 with reference INV-50, confirmed | Paid | Rules 3 and 5 |
| E2 | AC5 | INV-50 for £640 | £639.99 confirmed | Part paid, £0.01 to pay | Rule 5; £640 less £639.99 |
| E3 | AC5 | INV-50 for £640 | No receipt confirmed | Unpaid | Rule 5 |
| E4 | AC3 | Two invoices with £300 to pay | £300, no invoice number | Nothing suggested | Rule 3 |
| E5 | AC4 | INV-50 for £640 | £640 suggested, not confirmed | Unpaid | Rule 4 |
| E6 | AC2 | A file with one £640 in and one £25 out | Upload ends | One receipt kept, no trace of the £25 | Rule 2 |
| E7 | AC6 | A photo of a statement | Uploaded | AC6's words, no receipts | Rule 10 |
| E8 | AC7 | Support has the account open | Uploads a file, then confirms a match | Refused both times, no receipt added, status the same | Rows 1 and 2 |

## Out of scope

- The list of receipts on an invoice, and overlapping statements: STORY-002.
- Undoing a match: STORY-003.
- One transfer that pays several invoices: a later PRD.

## Open questions

None of its own. PRD-001 Q3 asks which bank files can be read, and whether references hold card numbers.

## Build brief

**What to build.** An upload page, a list of receipts with a suggested invoice for each, and a status worked out from what is confirmed.

**Must hold.**
- The file is gone when the upload ends, whether it worked or failed (Rule 2).
- No screen, message or help page asks for a bank login (Rule 1).
- Work in pence, so a penny short is still Part paid (Rule 5).

**Tests to write first.**
- Unit, STORY-001 AC3: only a single exact balance is suggested. Fails if E4 suggests one.
- Unit, STORY-001 AC5: status from receipts. Fails if E2 says Paid.
- Integration, STORY-001 AC2 and AC6: what is kept. Fails if E6 keeps the £25 or E7 adds a receipt.
- Integration, STORY-001 AC7: support is refused both ways. Fails if E8 adds a receipt or changes the status.
- End to end, STORY-001 AC1 and AC4: upload, see E5 stay Unpaid, confirm, see Paid. Fails if E5 says Paid before the confirm.

**Do not touch.** How invoices are written and sent.

**Done.** Nia Calloway and Dele Marsh approve the tests before the build starts, every test passes in the build checks, and Dele Marsh signs off.
