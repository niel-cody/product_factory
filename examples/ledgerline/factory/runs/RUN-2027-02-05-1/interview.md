---
id: RUN-2027-02-05-1-interview
type: run
title: Set-up interview for Ledgerline
status: draft
station: none
owner: Nia Calloway
links: [CTX-001, CTX-002]
sources: [signals/2027-02-01-freelancer-interviews.md, signals/2027-02-02-support-thread.md, signals/2027-02-04-january-invoices.csv]
updated: 2027-02-05
graded: none
light: green
---

# Set-up interview: Ledgerline

Date: 2027-02-05. Role: founder, no product background. Everyone here is invented.

| # | Question | Recommended | Answer | Source | State |
|---|---|---|---|---|---|
| 1 | Who is setting this up? | Founder | "Me. I've never written a spec in my life." | Nia Calloway | resolved |
| 4 | Who uses it, and who pays? | The freelancer, both | "Freelancers. The person who sends the invoice pays us £12 a month." | Nia Calloway | resolved |
| 5 | What stage is it at? | Live | "Live since last summer, 140 people paying." | Nia Calloway | resolved |
| 6 | What problem would people miss? | Knowing who has paid | "Yes. That's the one." | signals, confirmed | resolved |
| 7 | Which industry? | Financial services and payments | "We don't move money, but we're near it. Fine." | Nia Calloway | resolved |
| 8 | Does it touch money, personal data or regulation? | Yes to all three | "Nothing. Clients pay the freelancer's own bank account. We never touch it." Asked once more about regulation: "Then I don't know. Ask the lawyer." | Nia Calloway | parked |
| 11 | What is the one goal, and its number? | 300 paying freelancers | "Three hundred by the end of August, or I go back to contracting." | Nia Calloway | resolved |
| 12 | Which bets serve it? | Know who has paid; chase late clients | "If they can't trust the word Paid, nothing else we build matters." | Nia Calloway | resolved |
| 13 | What will you not do this year? | Hold money; do people's tax | "Agreed. Both." | Nia Calloway | resolved |
| 14 | What constraint shapes everything? | Time | "It's me, Owen Strand building three days a week, and Dele Marsh on support one day a week." | Nia Calloway | resolved |
| 18 | Which stations are off? | Model, prototype, design review | "Yes, for this one." | Nia Calloway, after seeing the change below | resolved |
| 20 | Explain each step as it runs? | Yes | "Please." | Nia Calloway | resolved |

## The line change, as shown

Before: `model`, `prototype` and `design-review` run. `ready` needs `[stories, test-basis, design-review]`.

After: those three carry `enabled: false`. `ready` needs `[stories, test-basis]`.

## Defaulted
- Other users, tools and gate: just Nia, files, and the default gate.

## Parked
- Whether any payment rule applies to Ledgerline: owner Nia Calloway, with a lawyer, by 2027-02-26. It became PRD-001 Q1.

## The call
- Baseline: level 1, no runs yet, three signal files.
- Trade-off: with three stations off, no model tests the sums and no screen is tried before the build.
- Confidence: medium (0.6). A gap in the sums found while building would lower it.
- Check date: 2027-03-08: runs, graded passes and corrections.
