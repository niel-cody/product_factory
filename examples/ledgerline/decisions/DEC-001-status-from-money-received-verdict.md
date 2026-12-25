---
id: DEC-001
type: verdict
title: Take status from money received to a PRD
status: in-review
station: verdict
owner: Nia Calloway
links: [IDEA-001, RES-001]
sources: [factory/runs/RUN-2027-02-08-1/transcript.md, context/strategy.md, signals/2027-02-02-support-thread.md, signals/2027-02-04-january-invoices.csv]
evidence: 0.47
updated: 2027-02-08
graded: pass
light: green
---

# Take status from money received to a PRD

## Recommendation
Go, confidence medium (0.5). Two changes come first: DEC-001-C1 and DEC-001-C2.

Proto-personas in this council: none.

At 11 wrong in 30, the status cannot carry reminders to clients. [I] The sharpest risk if signed as it stands: nobody has yet watched a freelancer do the extra step this needs. [I]

## The decision
Should we take IDEA-001 to a PRD now? Nia Calloway decides.

- A. Set the status from money received.
- B. Keep the button and add a Part paid choice.
- C. Wait.

## Success criteria
Written before round 1 on 2027-02-08. Confidence bar: 0.5.
1. Two independent sources show the problem.
2. The person who has it is named.
3. The metric has a baseline.
4. No option chosen breaks a money or safety rule, or it is changed until it keeps to it.
5. It serves a bet in the strategy.

## Who sat
| Member | Kind | File | Mark | Why seated |
|---|---|---|---|---|
| PER-001, the freelancer paid late and in parts | persona | [file](../context/personas/freelancer-paid-late-and-in-parts.md) | | Does the work and gets the answer [I] |
| Finance | seat | `councils/seats/finance.md` | | Money is counted here [I] |
| Legal and risk | seat | `councils/seats/legal-and-risk.md` | | Payment and tax rules are near [I] |
| Engineering | seat | `councils/seats/engineering.md` | | Owen builds three days a week [E: context/strategy.md] |
| Customer success and support | seat | `councils/seats/customer-success-and-support.md` | | Support puts wrong statuses right by hand [E: signals/2027-02-02-support-thread.md] |

**Left out:** security and privacy, though bank data is personal. [I] Its questions go to the risk register.
**Not in the room:** an anti-persona, and a freelancer with many small invoices.

## Findings
### PER-001, the freelancer paid late and in parts (persona)
Pass with changes, backs A. It must be right, and it must not become a Friday job. (council transcript)
### Finance (seat)
Pass with changes, backs A. A wrong match is worse than no match, so a person confirms. (council transcript)
### Legal and risk (seat)
Pass with changes, backs A. The idea does not say how bank data arrives. That decides which rules bite. (council transcript)
### Engineering (seat)
Pass, backs A. Matching is small. Bank files are the unknown. (council transcript)
### Customer success and support (seat)
Pass with changes, backs B. It ships in days and ends the hand fixes. (council transcript)

## Clashes
| # | Clash | Side A | Side B | Real or cosmetic | Ended in round | Outcome | Change |
|---|---|---|---|---|---|---|---|
| 1 | Money received, or a better button | Finance: a button records a promise (council transcript) | Support: B ends most tickets this week (council transcript) | real | 2 | resolved, evidence over inference: B leaves the four invoices marked Paid with nothing in [E: signals/2027-02-04-january-invoices.csv] | none |
| 2 | Match by itself, or ask | PER-001: no extra work (council transcript) | Finance: a person confirms (council transcript) | real | 2 | changed option: Ledgerline suggests, the freelancer confirms | DEC-001-C1 |

## Evidence
Directions are set against option A.

| # | Item | Source | For or against | Weight |
|---|---|---|---|---|
| 1 | Nine of 30 invoices had a wrong status that a one-to-one match would fix | signals/2027-02-04-january-invoices.csv | for | 3, one measured number |
| 2 | Two of 30 were wrong because one transfer paid two invoices, which a one-to-one match would miss | signals/2027-02-04-january-invoices.csv | against | 3, one measured number |
| 3 | Two of three freelancers press Paid on a client's word | signals/2027-02-01-freelancer-interviews.md | for | 2, a few mentions |
| 4 | Five of six support messages are about money not matching the status, or the date it arrived | signals/2027-02-02-support-thread.md | for | 3, repeated in one kind of source |
| 5 | One freelancer will not do another Friday job | signals/2027-02-01-freelancer-interviews.md | against | 1, one voice |
| 6 | One freelancer paid on the day does not have the problem | signals/2027-02-01-freelancer-interviews.md | against | 1, one voice |

For 8, against 5.

**Gaps:** nobody has tried an upload, and no lawyer or accountant has answered.

## Scores
| Dimension | Score | Reason | Evidence |
|---|---|---|---|
| Desirability | 4 | Three kinds of source agree, but no one has tried the fix [I] | 1, 3, 4 |
| Feasibility | 3 | Matching is plain; the bank files are not yet read [A] | none |
| Viability | 3 | No money is held [E: context/strategy.md], and what a lawyer will say is unknown [A] | none |
| Strategic fit | 5 | It is bet 1 [E: context/strategy.md] | none |

## Related ideas
None in the workspace.

## Output contract
| Part | Value |
|---|---|
| Baseline | 37 wrong statuses per 100 invoices on 31 January 2027 (11 of 30) [E: signals/2027-02-04-january-invoices.csv] |
| Trade-off | Reminders for late clients wait, and so does the quick fix support asked for |
| Confidence | Medium (0.5), at the bar. The paper try-out would raise or lower it |
| Check date | 2027-06-04: wrong statuses per 100 invoices at the end of May, same eight freelancers |

## What would change the verdict
Turns to Not yet if fewer than three of five freelancers finish an upload and confirm their receipts in the paper try-out by 2027-03-12. This is also the kill line.

## Changes required
| Id | Change | Where (artifact and section) | Needed before | Owner |
|---|---|---|---|---|
| DEC-001-C1 | Ledgerline suggests a match; nothing counts until the freelancer confirms | PRD-001, Rules | next station | Nia Calloway |
| DEC-001-C2 | Say how bank data arrives, and check that way against the payment rules | PRD-001, Rules and Risks | next station | Nia Calloway |

## Done check
| Criterion | Met | Evidence |
|---|---|---|
| 1. Two sources | met | Items 1, 3 and 4 |
| 2. Person named | met | PER-001 |
| 3. Baseline | met | 11 of 30 [E: signals/2027-02-04-january-invoices.csv] |
| 4. No rule broken | met | A changed option exists that opens no bank account: a statement the freelancer downloads. C2 makes the PRD choose and check |
| 5. Serves a bet | met | Bet 1 [E: context/strategy.md] |

## Open questions and escalation
- Do UK payment rules apply to us at all? A lawyer, through Nia Calloway.

## Sign-off
```
Owner: Nia Calloway
Decision status: held, awaiting its grade before it can read approved
Signed: Nia Calloway, 2027-02-08
Overrule: none
```

## Rounds
The full answers are in `factory/runs/RUN-2027-02-08-1/transcript.md`. One writer wrote the seats one after another from the evidence. This council was not independent.

### Round 1
- PER-001, finance, legal and risk, engineering: A. Support: B. (council transcript)
### Round 2
- Support conceded on clash 1. PER-001 shifted on clash 2, if confirming is quick. (council transcript)
