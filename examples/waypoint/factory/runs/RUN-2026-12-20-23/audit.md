---
id: RUN-2026-12-20-23-audit
type: run
title: Label self-audit of MOD-001
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-20-23, MOD-001, PRD-001]
sources: [models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-020-prd-001-story-rulings.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md]
updated: 2026-12-20
graded: none
light: green
---

# Label self-audit of MOD-001

## How it was done
Every line of the model that carries a label was read against the file it cites. A line labelled with a source passes only if that file says the claim itself, not something near it. Where a line made two claims from two files under one label, the claim was split so each part carries the file that backs it. Where the cited file did not say the claim, the label was changed to inferred, or the claim was rewritten to what the file does say.

## What the cited files back
- PRD-001: rules 1 to 14, the rows of who may change it, D1 to D17, the scope lines and Q1 to Q3. Most rows of the terms table, every invariant's source line, the walks' steps that rest on a rule, and the reconciliation rows' before lines cite it.
- DEC-002: changes C1 to C9 and criterion 4, the season freeze from 18 December to 6 January. Cited for the freeze and for the changes the PRD took in.
- DEC-007: its decision line, that a checkout under way completes and the payment flow is left as it is in the freeze and after it.
- DEC-020: Sam Rivera's story rulings, calls 2 to 36. Cited for how a refused reopen reads, that a hand close stays when a feed is untied, the read time shown, and the pilot export.
- The stories: cited only for acceptance criteria the model reads a quantity from (STORY-002, 003, 004, 010, 013, 015, 019).

## Lines changed in the audit
| Where | Before | After | Why |
|---|---|---|---|
| Walk of INV-3, step 4 | one label on "the set is replaced in one read" | "a moved time reopens one departure and closes another in one read", STORY-003 | STORY-003 says the second, not the first |
| INV-4 contradiction row against criterion 4 | identity B is kept by refusing new checkouts, labelled DEC-002 | criterion 4's freeze labelled DEC-002; that identity B needs no change to the payment flow labelled inferred | DEC-002 does not mention identity B |
| INV-5, INV-6, INV-9 and INV-10 rows | one DEC-020 label over a rule from PRD-001 and a ruling from DEC-020 | split: the rule part cites PRD-001, the ruling part cites DEC-020 | each file backs only its own part |
| R3, option B | "the PRD already holds that a wrong close costs less than a wrong open", labelled PRD-001 | "fits the PRD's own reasoning in D3 and D16", labelled inferred | the PRD never says it in those words; it is a reading of two decisions |
| Step 8 of the INV-4 walk | one label over the glossary, PRD-001 and STORY-004 | three claims, one label each | each file backs only its own part |
| DEC-007 contradiction line | cited DEC-007's own backing lines, which are inferred there | cites DEC-007's decision line, the rest inferred | a decision's inferred line cannot back a source label |
| Header, leaves out | cited the PRD's money line | cites rule 4, with the payout clause inferred | the money line is inferred in the PRD itself |
| INV-10 walk, step 3 | busy time 10:00 to 10:30, which only touches D2 at its edge | 10:15 to 11:00 | the first figure gave no overlap under rule 2, so the count did not move as the step claimed |
| INV-10 walk, step 9 | T3 left open | T3 set 09:00 to 10:00, closing D1 only; first count 9 | the step needs a figure to check the second count against |

## Evidence share after the audit
146 source labels, 57 inferred, 0 assumed: 146 / 203 = 0.72. The model's frontmatter says 0.72.
