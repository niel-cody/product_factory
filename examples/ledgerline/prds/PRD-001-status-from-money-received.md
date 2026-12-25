---
id: PRD-001
type: prd
title: Status from money received
status: draft
station: grill
owner: Nia Calloway
links: [IDEA-001, DEC-001, DEC-002, RES-001, RISK-001]
sources: [factory/runs/RUN-2027-02-08-1/transcript.md, signals/2027-02-01-freelancer-interviews.md, signals/2027-02-04-january-invoices.csv, signals/2027-02-02-support-thread.md, context/strategy.md, factory/runs/RUN-2027-02-12-1/transcript.md]
evidence: 0.76
updated: 2027-02-12
graded: pass
light: green
---

# Status from money received

**In one line:** A freelancer uploads a bank statement and confirms which receipts paid which invoices, so an invoice says Paid only when the money has landed.

## What this PRD decides
How an invoice gets its status, and how bank data reaches Ledgerline.

- Nia Calloway answered: "Yes. One thing: get the word Paid right. Reminders can wait." [E: Nia Calloway, 2027-02-09]
- How it is built is Owen Strand's call. What the law asks is a lawyer's, and what a tax record needs is an accountant's. Neither has answered yet (open: Q1, Q2).

## Problem
Today a freelancer presses Paid when the client says so. Money lands days later, or in parts, and there is nowhere to put a part. [E: signals/2027-02-01-freelancer-interviews.md]

- 11 of 30 invoices had the wrong status on 31 January. [E: signals/2027-02-04-january-invoices.csv]
- £5,410 of the £15,335 shown as Paid had not landed. [E: signals/2027-02-04-january-invoices.csv]
- Six of the 11 were part paid. [E: signals/2027-02-04-january-invoices.csv]
- There is no way to un-pay an invoice, so support does it by hand. [E: signals/2027-02-02-support-thread.md]

## Why
**Paid should mean the money has landed, because every later step rests on that one word.**

One of three freelancers interviewed already compares the bank with the invoice list by hand each week. [E: signals/2027-02-01-freelancer-interviews.md] Bet 2 is reminders to late clients, and a reminder sent on a wrong status chases someone who has paid. [I]

- The status is wrong often: 11 of 30. [E: signals/2027-02-04-january-invoices.csv]
- It costs trust with clients: "I looked like I couldn't count." [E: signals/2027-02-01-freelancer-interviews.md]
- Nine of the 11 can be fixed by matching one receipt to one invoice. [E: signals/2027-02-04-january-invoices.csv]

| Stage | Belief | Evidence to date | Test | Kill signal |
|---|---|---|---|---|
| Problem | Statuses are often wrong | 11 of 30 [E: signals/2027-02-04-january-invoices.csv] | Repeat the count at the end of February | Fewer than 3 of 30 wrong |
| Value | Freelancers will upload and confirm | One downloads a statement each month [E: signals/2027-02-01-freelancer-interviews.md] | Paper try-out with five freelancers, their own statements, by 2027-03-12 | Fewer than three of five finish |
| Build | Bank files can be read | [A] | Owen opens files from the eight freelancers' banks | Fewer than six of eight can be read |
| Outcome | Wrong statuses fall from 37 to 15 or fewer per 100 | [A] | The eight freelancers check May's invoices against the bank | Above 15 on 2027-06-04 |

A kill at Problem or Value stops the work. A kill at Build cuts the release to the banks that can be read. A kill at Outcome sends it back to research.

Confidence in the headline bet: medium (0.5). The paper try-out would raise or lower it.

**What this gives up.** Someone must upload a file, so the freelancer who said "If it's another job on a Friday I won't do it." may not. [E: signals/2027-02-01-freelancer-interviews.md] One transfer that pays two invoices stays unmatched.

## Users
- PER-001, the freelancer paid late and in parts.
- Clients, who see nothing new.
- Dele Marsh on support, who stops changing statuses by hand.

## Goals and success metrics
| Metric | Kind | Baseline | Target | Source | Read by |
|---|---|---|---|---|---|
| Invoices whose status disagrees with the bank at month end, per 100, same eight freelancers | headline | 37 (11 of 30) [E: signals/2027-02-04-january-invoices.csv] | 15 or fewer | their own check against the bank | `metrics-review`, 2027-06-04 |
| Matches undone, per 100 confirmed | guardrail | baseline unknown, measured by 2027-04-30 through invoice history | 5 or fewer [A] | invoice history (rule 7) | Nia Calloway |
| Minutes for one upload, start to last confirm | guardrail | baseline unknown, measured by 2027-03-12 in the paper try-out | 10 or fewer [A] | Nia's notes (open: Q4) | Nia Calloway |

## Scope
Release 1 is for every freelancer on Ledgerline, with one receipt matched to one invoice. It tests whether money received can set the status.

- Upload a statement and confirm the suggested matches.
- See Unpaid, Part paid or Paid, with each receipt and the balance.
- Put a wrong status right.

## Non-scope
- One transfer that pays several invoices: a later PRD.
- Reading the bank directly through a regulated partner: a later PRD, after Q1.
- Reminders to late clients: bet 2, a later PRD.
- Tax totals and exports: not planned. The strategy rules out tax advice. [E: context/strategy.md]
- Holding or moving money: not planned. [E: context/strategy.md]

## Rules
1. The freelancer uploads a statement file they downloaded from their own bank. Ledgerline never asks for a bank login. (D1)
2. From a statement, Ledgerline keeps the date, amount and reference of money coming in. It drops the file and every other line when the upload ends.
3. Ledgerline suggests an invoice when a receipt's reference holds the invoice number, or its amount equals the balance of exactly one invoice. The freelancer may pick another.
4. A receipt counts only when the freelancer confirms its match.
5. Confirmed receipts alone set the status: none is Unpaid, less than the amount is Part paid, the full amount or more is Paid.
6. An invoice lists each receipt with its own date and amount, then the balance. It never shows one "paid date". (D2)
7. The freelancer can undo a match. The status is worked out again, and the invoice history keeps the undo.
8. "Client says paid" replaces the Paid button. It notes the date and leaves the status as it was.
9. When receipts come to more than the amount, the invoice says Paid and shows the extra. Ledgerline moves no money.
10. When a file cannot be read, nothing is added and the freelancer sees "We could not read this file. Nothing was added. Download it again from your bank as a CSV file."
11. A receipt with the same date, amount and reference as one already kept is marked "Already added" and counts once, unless the freelancer says it is a second payment. (D4)
12. An invoice marked Paid by hand before this release keeps that status, with the words "Marked by hand", until a receipt is confirmed on it. (D3)

### Who may change it
| Setting or action | Can change it | Can view, not change | Shown to anyone else |
|---|---|---|---|
| Upload a statement | the freelancer | nobody | Support who try see "Only the account holder can add a statement." |
| Confirm or undo a match | the freelancer | support see the status and balance, not the receipts | Support who try see "Only the account holder can match a payment." |
| Invoice status | nobody by hand | the freelancer, support | |
| Note "Client says paid" | the freelancer | support | Support who try see "Only the account holder can note that a client says they have paid." (D5) |

Words on the upload page: "We keep the date, amount and reference of money coming in. We drop the rest of the file."

## Risks
This touches money, personal data and payment rules. The rows are in [RISK-001](RISK-001-status-from-money-received.md). R2 changed rule 1, and R1 changed rule 6. R3 and R5 wait for Nia Calloway.

**Check every rule of law named here or in the register with a lawyer before release.** The rows come from the factory's financial services starter, checked 2026-12-23, and nobody here has read the law itself.

## Dependencies
- A written answer from a lawyer (Q1) and from an accountant (Q2).
- Statement files from the eight freelancers' banks (Q3).
- The headline needs those eight to check May's invoices by hand, because rule 2 drops what a machine check would need.

## Order
Upload and match first. Part payments and corrections can follow side by side.

## Open questions
| # | Question | Blocks | Owner | Needed by | Confidence |
|---|---|---|---|---|---|
| Q1 | Does reading a statement a freelancer uploads make us a firm that payment rules cover? The starter says fetching payments from a customer's bank calls for registration. | Release | Nia Calloway, with a lawyer | 2027-02-26 | medium (0.5) that it does not: we open no account and hold no money |
| Q2 | Which date and amount must a freelancer's tax record show for a part payment, and does Making Tax Digital for Income Tax change it? | The wording around rule 6 | Nia Calloway, with an accountant | 2027-02-24 | medium (0.6) that a dated list is enough |
| Q3 | Can we read the files from the eight freelancers' banks, and do references hold card numbers? | Rules 2 and 10 | Owen Strand | 2027-02-19 | medium (0.6) that six of eight can be read |
| Q4 | Will freelancers finish an upload, and in how many minutes? | The headline bet | Nia Calloway | 2027-03-12 | medium (0.5): one of three already downloads statements |

## Decisions
- **PRD-001 D1 · Upload a statement, never a bank login.** Nia Calloway, 2027-02-10, session 1, G1. Held. DEC-002.
- **PRD-001 D2 · List every receipt with its own date, never one paid date.** Nia Calloway, 2027-02-10, session 1, G2. Held.
- **PRD-001 D3 · Invoices marked Paid by hand keep the status, and say so.** Nia Calloway, 2027-02-10, session 1, G3. Held.
- **PRD-001 D4 · The same receipt counts once.** Nia Calloway, 2027-02-10, session 1, G4. Held.
- **PRD-001 D5 · Only the freelancer can note "Client says paid".** Nia Calloway, 2027-02-12, after the grade. Held.

## Change log
- 2027-02-12 · Who may change it: row 4 added for "Client says paid" (D5). Q1 and Q2 now name the bank account and tax rules. One Why line cut to what one interview says. On Nia Calloway's yes, RUN-2027-02-12-1.
- 2027-02-10 · Rule 12 added: old hand marks keep their status and say so (D3). Session 1, G3.
- 2027-02-10 · Rule 11 added: the same receipt counts once (D4). Session 1, G4.
- 2027-02-10 · Rule 6: one paid date became a list of receipts (D2). Session 1, G2, from R1.
- 2027-02-10 · Rule 1: a saved bank login became an upload (D1). Session 1, G1, from R2.

## Related
[Idea](../ideas/IDEA-001-invoice-status-from-money-received.md) · [Verdict](../decisions/DEC-001-status-from-money-received-verdict.md) · [Research](../research/RES-001-why-paid-is-wrong.md) · [Grill](PRD-001-grill.md) · [Upload decision](../decisions/DEC-002-upload-a-statement-never-a-bank-login.md)
