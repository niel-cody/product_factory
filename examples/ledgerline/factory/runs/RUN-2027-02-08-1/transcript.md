---
id: RUN-2027-02-08-1-transcript
type: run
title: Council, outline and grill on IDEA-001
status: draft
station: grill
owner: Nia Calloway
links: [IDEA-001, DEC-001, PRD-001, PRD-001-grill]
sources: [signals/2027-02-01-freelancer-interviews.md, signals/2027-02-02-support-thread.md, signals/2027-02-04-january-invoices.csv]
updated: 2027-02-10
graded: none
light: green
---

# Council, outline and grill on IDEA-001

One writer wrote every turn. Nia Calloway's answers are given as an invented person. A mini example keeps three conversations in one file; a full run gives each its own.

## Council, 2027-02-08

Brief to each seat: the decision, options A, B and C, the evidence table in DEC-001, and the seat's own file. The seats were written one at a time, each from the evidence.

### Round 1
**PER-001.** Verdict: pass with changes. Backs: A. Why: "I press Paid because there's nothing else to press. If it knew, I'd stop checking on Fridays. Don't give me a second job to do it." Would say no if: it takes longer than checking by hand. Would change my mind: seeing it done in a few minutes.

**Finance.** Verdict: pass with changes. Backs: A. Why: "A button records a promise. A receipt records money. But a wrong match hides a debt, so a person confirms each one." Would say no if: a match counted by itself. Would change my mind: a year of matches with none undone.

**Legal and risk.** Verdict: pass with changes. Backs: A. Why: "The idea doesn't say how the bank data gets here, and that is the part with rules on it. Say how, then ask a lawyer." Would say no if: nobody had asked. Would change my mind: a written answer.

**Engineering.** Verdict: pass. Backs: A. Why: "Matching is simple sums. Every bank writes its file differently, and I haven't opened one." Would say no if: most files cannot be read. Would change my mind: eight real files.

**Customer success and support.** Verdict: pass with changes. Backs: B. Why: "Add Part paid and an undo this week, and my inbox empties." Would say no if: old invoices changed overnight. Would change my mind: proof that B leaves wrong statuses behind.

### Round 2
**Customer success and support**, shown the four invoices marked Paid with nothing in: concede. "B wouldn't have caught those."

**PER-001**, shown "a person confirms each one": shift. "Fine, if it guesses first and I just say yes."

**Finance**, shown "no extra work": hold. "Guess, then ask."

### Sign-off
Shown to Nia Calloway: IDEA-001 before, "Idea at strength 4, no verdict". After, "Go, confidence medium (0.5), with changes C1 and C2, and a kill line on the paper try-out".
Nia Calloway, 2027-02-08: "Go. And I'll do the try-out myself."

## PRD outline, 2027-02-09

Shown: get Paid right; every freelancer, one receipt to one invoice; reminders later; headline 37 wrong per 100; test problem, value, build, outcome. Bank data: how should it arrive?
Nia Calloway: "Yes. One thing: get the word Paid right. Reminders can wait."
Nia Calloway: "Let it sign in to their bank every morning so nobody has to do anything."

That second answer became draft rule 1. The risk register read it the same day and rated it R2, high impact, no control.

## Grill, 2027-02-10

**G1. Risks, branch 1 of 3.** The floor, from DEC-001-C2: "Say how bank data arrives, and check that way against the payment rules". The starter says that in the UK, opening a payment account online calls for two independent checks. How does the bank data arrive?
A. A saved login. B. The freelancer uploads a statement. C. A regulated partner reads the bank.
Recommended: B. A runs into the two checks, and one freelancer refused it outright. C needs a contract and a lawyer first. Trade-off: B is a weekly job.
Nia Calloway: "I hate that it's more work, but I'm not holding people's bank passwords. Upload."

The change shown to Nia:
- Before, rule 1: "The freelancer saves their online banking login, and Ledgerline signs in each morning to read new receipts."
- After, rule 1: "The freelancer uploads a statement file they downloaded from their own bank. Ledgerline never asks for a bank login."

Nia Calloway: "Yes, that change."

**G2. Rules, branch 2 of 3.** From R1. An invoice paid in two halves has two dates, and an accountant asked for the date the money arrived. What does the invoice show?
A. The date of the last receipt. B. Every receipt with its date.
Recommended: B. We do not know what a tax record must show, so keep the facts and ask an accountant (Q2). Trade-off: a longer invoice page.
Nia Calloway: "Every one. And what's left to pay, or it's no use to me."

The change shown to Nia:
- Before, rule 6: "A paid invoice shows the date it was paid."
- After, rule 6: "An invoice lists each receipt with its own date and amount, then the balance. It never shows one "paid date"."

Nia Calloway: "Yes."

**G3. States and timing, branch 3 of 3.** What happens to invoices already marked Paid by hand?
A. Reset them to Unpaid. B. Keep them, and say they were marked by hand.
Recommended: A. It is the honest status.
Nia Calloway: "No. A hundred and forty people open the app and see red everywhere? Keep them. Just say it was marked by hand."
Added as rule 12, shown in full. Nia Calloway: "Good."

**G4. Edges, opened by G1.** Weekly statements overlap. What if the same receipt comes twice?
A. Count it once and say so. B. Ask each time.
Recommended: A, with a way to say it really is a second payment.
Nia Calloway: "Once."
Added as rule 11, shown in full. Nia Calloway: "Yes."

**Second pass** over rules 11 and 12: no rule added. PRD size check: passes.

Nia Calloway: "I've read the record and the PRD. The login is gone, the dates are right, and that's what I decided."

**Queued as Amber, not answered:** the controls proposed for R3 and R5.
