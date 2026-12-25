---
id: RES-001
type: research
title: Why Paid is wrong, and what would make it right
status: draft
station: research
owner: Nia Calloway
links: [IDEA-001]
sources: [factory/runs/RUN-2027-02-08-1/checks.md, signals/2027-02-01-freelancer-interviews.md, signals/2027-02-04-january-invoices.csv, https://www.legislation.gov.uk/uksi/2017/752/regulation/100, https://www.fca.org.uk/firms/emi-payment-institutions-safeguarding-requirements, context/strategy.md, https://www.legislation.gov.uk/uksi/2017/752/regulation/2/made, https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax]
evidence: 0.87
updated: 2027-02-12
graded: pass
light: green
---

# Why Paid is wrong, and what would make it right

> Checked: 9 claim clusters from 3 workspace files and 4 rule pages. 5 confirmed, 0 corrected, 4 unverified, 0 false.
> Web sources searched: no. The rule lines come from the financial services starter, checked 2026-12-23, whose authors could not open the pages either. One agent wrote the five lenses in sequence, so their disagreement is weaker evidence than five separate runs would give.

## Question
What makes an invoice say Paid when it is not, and could money received set the status instead? For Nia Calloway, founder, before a Go or not on IDEA-001.

## The answer in brief
The button is the fault: it records what a client said. [E: signals/2027-02-01-freelancer-interviews.md] Matching one receipt to one invoice would fix nine of the 11 wrong invoices in the January file. [E: signals/2027-02-04-january-invoices.csv] How bank data reaches Ledgerline is the open risk, because payment rules sit there. [I]

## Findings
### 1. More than a third of statuses were wrong
Reliability: 1 · Confidence: medium, because the file covers only eight freelancers
- 11 of 30 were wrong on 31 January: seven said Paid too soon, four said Sent too long. [E: signals/2027-02-04-january-invoices.csv]
- The four marked Paid with nothing in landed three or four days after the freelancer pressed Paid. [E: signals/2027-02-04-january-invoices.csv]

Supported by: Evidence, User · Challenged by: Sceptic

### 2. Part payments are the larger half
Reliability: 1 · Confidence: medium
- Six of the 11 were part paid: three said Paid and three said Sent. [E: signals/2027-02-04-january-invoices.csv]
- Two of those six came from one transfer that covered two invoices, so matching one receipt to one invoice would miss them. [E: signals/2027-02-04-january-invoices.csv]

Supported by: Evidence, User

### 3. Extra work would sink it
Reliability: 3 · Confidence: low, two people
- "If it's another job on a Friday I won't do it." [E: signals/2027-02-01-freelancer-interviews.md]
- Another already spends about 40 minutes each Friday checking by hand. [E: signals/2027-02-01-freelancer-interviews.md]

Supported by: User, Money, Sceptic

### 4. Payment rules bite on how bank data arrives
Reliability: 2 · Confidence: low until a lawyer reads it
- In the UK, opening a payment account online calls for two independent checks. (unverified) [E: https://www.legislation.gov.uk/uksi/2017/752/regulation/100]
- A firm that fetches balances or payments from a bank for a customer must be registered for it, or use a firm that is. (unverified) [E: https://www.legislation.gov.uk/uksi/2017/752/regulation/2/made]
- A file the freelancer downloads and uploads fetches nothing from the bank, so that rule may not apply; a lawyer should say. [I]
- A firm that holds customer funds must protect them. (unverified) [E: https://www.fca.org.uk/firms/emi-payment-institutions-safeguarding-requirements] Ledgerline holds none. [E: context/strategy.md]

Supported by: Rules

## Where the lenses disagree
User and Evidence say the button records a promise and is often wrong. Sceptic says some people will not do an extra job to get it, and Rules says a saved bank login, which would spare them the job, meets the two checks. One question settles it: will freelancers upload a statement?

## What every lens agrees on
The button cannot be trusted, because it records a promise.

## The blind spot
The client's side. No lens asked what a client sees or sends when they pay in parts.

## Gaps and how to close them
| Gap | Why it matters | How to close it | Who or what |
|---|---|---|---|
| Will people upload? | The fix depends on it | Paper try-out with five freelancers | Nia Calloway |
| Which payment rules apply to reading a statement? | Could stop the release | One written answer | A lawyer |
| What must a tax record show for a part payment? | The starter has one tax rule: digital records and quarterly updates to HMRC for sole traders over an income line (unverified) [E: https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax]. It does not cover part payments | One written answer | An accountant |

## What this means for the idea
Supports the hypothesis.
- Baseline: the idea rated its own evidence 4 of 5, from three files.
- Trade-off: no client was asked, so we may fix the freelancer's view and miss a cheaper fix on the client's.
- Confidence: medium (0.5). The paper try-out would change it most.
- Check date: 2027-02-08, the verdict.

## Claim safety guide
- **Safe to say:** 11 of 30 invoices from eight freelancers were wrong on 31 January.
- **Say with a caveat:** anything about UK payment rules. Check it with a lawyer.
- **Do not say:** that a third of all Ledgerline invoices are wrong.

## Sources
| Claim cluster | Source | Date | Lens | Status | Note |
|---|---|---|---|---|---|
| Wrong statuses | signals/2027-02-04-january-invoices.csv | 2027-02-04 | Evidence | confirmed | Counted by script |
| Part payments and the shared transfer | signals/2027-02-04-january-invoices.csv | 2027-02-04 | Evidence | confirmed | Counted by script |
| Days from pressing Paid to landing | signals/2027-02-04-january-invoices.csv | 2027-02-04 | User | confirmed | 4, 4, 4 and 3 days |
| Extra work | signals/2027-02-01-freelancer-interviews.md | 2027-02-01 | User | confirmed | Two people |
| We hold no money | context/strategy.md | 2027-02-05 | Money | confirmed | A choice, not a finding |
| Two checks | https://www.legislation.gov.uk/uksi/2017/752/regulation/100 | 2026-12-23 | Rules | unverified | From the starter |
| Reading a bank account for a customer | https://www.legislation.gov.uk/uksi/2017/752/regulation/2/made | 2026-12-23 | Rules | unverified | From the starter |
| Digital tax records | https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax | 2026-12-23 | Rules | unverified | From the starter |
| Holding funds | https://www.fca.org.uk/firms/emi-payment-institutions-safeguarding-requirements | 2026-12-23 | Rules | unverified | From the starter |
