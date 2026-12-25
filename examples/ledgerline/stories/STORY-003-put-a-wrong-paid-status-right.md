---
id: STORY-003
type: story
title: Put a wrong paid status right
status: draft
station: stories
owner: Nia Calloway
links: [PRD-001, STORY-001]
sources: [prds/PRD-001-status-from-money-received.md]
updated: 2027-02-12
graded: pass
light: green
---

# Put a wrong paid status right


## Story

As PER-001, the freelancer paid late and in parts, I want to undo a mistake and note a promise without calling it money, so that Paid stays true.

Size: S, about two days.

## Acceptance criteria

- [ ] @STORY-003 @AC1 Given a confirmed match, When the freelancer undoes it, Then the status is worked out again from the receipts left. (PRD-001: Rule 7)
- [ ] @STORY-003 @AC2 Given an undone match, When the freelancer opens the invoice history, Then the undo is there with its date. (PRD-001: Rule 7)
- [ ] @STORY-003 @AC3 Given an invoice at any status, When the freelancer presses "Client says paid", Then the date is noted and the status stays as it was. (PRD-001: Rule 8)
- [ ] @STORY-003 @AC4 Given an invoice marked Paid by hand before this release, When it is shown, Then it says Paid with the words "Marked by hand". (PRD-001: Rule 12)
- [ ] @STORY-003 @AC5 Given an invoice that says "Marked by hand", When a receipt is confirmed on it, Then those words go and the receipts set the status. (PRD-001: Rule 12)
- [ ] @STORY-003 @AC6 Given a support agent, When they try to undo a match, Then they are refused with the matching words in STORY-001 AC7. (PRD-001: row 2)
- [ ] @STORY-003 @AC7 Given a support agent, When they try to press "Client says paid", Then they are refused with "Only the account holder can note that a client says they have paid." (PRD-001: row 4)

## Examples

One invoice for £900. All values are illustrative.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1, AC2 | Paid by one receipt of £900 | Match undone | Unpaid, undo in the history | Rules 5 and 7 |
| E2 | AC1 | Paid by £450 and £450 | One match undone | Part paid, £450 to pay | Rule 7; £900 less £450 |
| E3 | AC3 | Unpaid | "Client says paid" pressed | Unpaid, with the date noted | Rule 8 |
| E4 | AC4 | Marked Paid by hand last year | Shown | Paid, "Marked by hand" | Rule 12 |
| E5 | AC5 | E4's invoice | £450 confirmed | Part paid, no "Marked by hand" | Rules 5 and 12 |
| E6 | AC6 | Paid by one receipt of £900 | Support tries to undo it | Refused, still Paid, nothing in the history | Row 2 |
| E7 | AC7 | Unpaid | Support presses "Client says paid" | Refused, no date noted | Row 4 |

## Out of scope

- Confirming a match: STORY-001.
- Reminding a client: a later PRD.
- Telling the freelancer when a client's promise goes unmet: not planned until Nia Calloway answers R5 in RISK-001.

## Open questions

None.

## Build brief

**What to build.** An undo on each confirmed match, "Client says paid" in place of the Paid button, and the mark on older invoices.

**Must hold.**
- Nobody sets a status by hand, support included (row 3).
- On release day no old invoice changes status (Rule 12).

**Tests to write first.**
- Unit, STORY-003 AC1: undo. Fails if E2 says Unpaid or Paid.
- Integration, STORY-003 AC2: the undo is kept. Fails if E1 leaves no undo in the history.
- Integration, STORY-003 AC6 and AC7: support is refused. Fails if E6 says Unpaid or E7 notes a date.
- Integration, STORY-003 AC4 and AC5: old marks. Fails if E4 turns Unpaid or E5 stays Paid.
- End to end, STORY-003 AC3: a promise changes nothing. Fails if E3 says Paid.

**Do not touch.** Old invoices' amounts and dates.

**Done.** Nia Calloway and Dele Marsh approve the tests before the build starts, every test passes in the build checks, and Dele Marsh signs off.
