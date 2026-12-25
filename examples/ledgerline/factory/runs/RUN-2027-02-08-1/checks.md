---
id: RUN-2027-02-08-1-checks
type: run
title: Triage, lens returns and source check
status: draft
station: signal
owner: Nia Calloway
links: [IDEA-001, RES-001, RISK-001]
sources: [signals/2027-02-01-freelancer-interviews.md, signals/2027-02-02-support-thread.md, signals/2027-02-04-january-invoices.csv]
updated: 2027-02-11
graded: none
light: green
---

# Triage, lens returns and source check

## Triage, 2027-02-08
| Signal | Problem | Persona | Closest idea | Action |
|---|---|---|---|---|
| Interview 1 | Pressed Paid on a promise; nowhere to put half | PER-001 | none | create IDEA-001 |
| Interview 2 | Money lands days after the client's word | PER-001 | IDEA-001 | attach |
| Interview 3 | None: watches the money arrive | outside the panel | IDEA-001 | attach, against |
| M1, M2, M3, M6 | Status and bank disagree | PER-001 | IDEA-001 | attach |
| M4 | No date for when money arrived | PER-001 | IDEA-001 | attach |
| M5 | Cannot find the logo setting | PER-001 | none | hold: Nia put it off, small and unrelated |
| January invoices, 11 rows | Status and bank disagree | PER-001 | IDEA-001 | attach |

Ten items read (three interviews, six messages, one file): nine on IDEA-001, one held, none ignored. The first created the idea and eight were attached.

Pick for the first run. Offered: IDEA-001, the logo setting, a tax date export. Nia Calloway, 2027-02-08: "The first. It's the one people shout about."

## Research lens returns, 2027-02-08
Precedent was swapped for Rules, because the idea touches money. Written in sequence by one agent. No web search.

- **User.** The button records a promise, not money. Two of three press it on the client's word. Only this lens: they press it so the invoice stops nagging. Not found: anyone who has tried an upload.
- **Evidence.** The button is wrong for 11 of 30, by the January file: seven too soon, four too late, six part paid, two from one shared transfer. The four with nothing in landed three or four days late. Not found: a random sample.
- **Sceptic.** The button records a promise, but some people never have the problem, and "If it's another job on a Friday I won't do it." Only this lens: volunteers may be tidier or messier than the rest.
- **Money.** The button records a promise, and trusting it costs one freelancer about 40 minutes a week. We hold no client money. Not found: what a fix is worth to them.
- **Rules.** The button records a promise and no rule touches it. A saved login would meet the two-check rule. Safeguarding applies to firms holding funds, and we hold none. Not found in the starter: any tax rule, or any rule on reading someone else's account data.

### Rules lens, run again on 2027-02-12
The starter gained two rows after the first return, which stays above as it was.

- **Rules.** The button records a promise and no rule touches it. Fetching payments from a bank for a customer calls for registration, or a firm that has it ([regulation 2](https://www.legislation.gov.uk/uksi/2017/752/regulation/2/made)). A saved login fetches; an upload does not, though only a lawyer can say it is outside the rule. Making Tax Digital for Income Tax asks sole traders over an income line for digital records and quarterly updates ([GOV.UK](https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax)). Not found: what a record must show for a part payment.

## Risk lens returns, 2027-02-09
One agent, in sequence.

- **Flows:** bank data in (rules 1 and 2), matching (3, 4, 7), status shown (5, 6, 8, 9).
- **Money:** R4, R5. **Legal and risk:** R1, R2, R3. **Security and privacy:** R6. **Operations:** nothing beyond R4. **Safety:** nothing.
- **Cut by the swap test:** "a data breach" and "bank files change format", both true of any upload.
- **Starter rows read and ruled out:** safeguarding (no funds held); money laundering checks and Consumer Duty (only for firms in scope, so they wait on Q1); all US, EU-only and Australian rows.

## The cut, 2027-02-11
| Story | Size | What a person can now do | Rules | Confidence |
|---|---|---|---|---|
| STORY-001 | M, 5 days | See what is paid from a statement | 1 to 5, 10 | 0.6, until Owen opens real files |
| STORY-002 | M, 3 days | See each part and what is left | 6, 9, 11 | 0.7 |
| STORY-003 | S, 2 days | Undo a mistake, note a promise | 7, 8, 12 | 0.7 |

Owen Strand, 2027-02-11: "Ten days, if the bank files behave." At three days a week that is a little over three weeks.
Nia Calloway, 2027-02-11, shown this table: "Yes, cut it like that."

- Baseline: PRD-001 with 12 rules and no stories.
- Trade-off: after STORY-001 alone, a part payment shows its status but not its dates.

## Source check of the stories, 2027-02-11
`source check ran in the same context`. No sub-agent could be started.

- STORY-001: b · nothing said what support sees when they try to upload. Fixed: AC7.
- STORY-002: c · the overpaid row had no sum. Fixed: E4.
- STORY-003: a · "Client says paid" was written as if it changed the status. Rule 8 leaves it as it was. Fixed: AC3.
- Passes: d, e, f. Not read: none.
