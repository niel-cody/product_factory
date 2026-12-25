---
id: RUN-2026-12-22-23-review-2
type: run
title: Sam Rivera's answers on round 2 of PRD-001 grill session 8
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-23-round-2, RUN-2026-12-22-23-drafts-2, RUN-2026-12-22-23-review, RUN-2026-12-22-22-review, PRD-001, PRD-001-grill, DEC-043, DEC-044, DEC-046, DEC-055, RISK-001]
sources: [factory/runs/RUN-2026-12-22-23/sam-round-2.md, factory/runs/RUN-2026-12-22-23/drafts-2.md, factory/runs/RUN-2026-12-22-23/sam-review.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-043-balance-after-a-leaving.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on round 2 of PRD-001 grill session 8

S8-9 to S8-14: yes, all six. PRD-001 stays approved with exactly the S8-9, S8-11 and S8-12 lines as drafted. Low (0.4) is my figure for DEC-057. I want no decision file for R1-6: D48 holds the words. S8-8 waits, as asked.

## How I checked

- **Befores.** All 22 match once in the real files as session 8 left them. That includes the three change log befores, which S8-11 and S8-12 add to in turn.
- **Copy.** I applied S8-9 to S8-14 in order to a copy of the real tree. The workspace check raises 4 failures there. Each is a grade gate: PRD-001 cites DEC-055 and DEC-057 before their grades, and each decision fails as one PRD-001 builds on. The other 9 are links to folders outside the copy. `--stale`, `--hedges` and `--movers` list nothing on PRD-001, DEC-055, DEC-057, the track record, RISK-001 or the grill record.
- **Shares.** On the copy, PRD-001 is 123 cited, 113 inferred and 11 assumed, 0.50. DEC-057 is 7 cited and 5 inferred, 0.58. Both are as the drafts say.
- **Quotes.** My R1-5 and R1-6 words in DEC-057, D59 and D48 match `factory/runs/RUN-2026-12-22-22/sam-review.md` word for word. The two quotes of the re-cut's round match `factory/runs/RUN-2026-12-22-22/sam-round-1.md` once each. D48's "Not a root decision" line is in PRD-001 as quoted.
- **Caps.** DEC-043, DEC-044 and DEC-046 each read low (0.4) in their own Confidence cells. [E: decisions/DEC-043-balance-after-a-leaving.md] [E: decisions/DEC-044-booked-travellers-told-of-a-leaving.md] [E: decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md] So DEC-057 at low (0.4) sits at their cap, not above it.

## The items

| Item | Answer |
|---|---|
| S8-9 · Amber | Yes. Each line now names what I changed, as the rule asks. PRD-001 stays approved with exactly the first line as drafted. |
| S8-10 | Yes. Low (0.4) is my figure, no higher than DEC-043, DEC-046 and DEC-044. The check date and the row after the last row are right. |
| S8-11 · Amber | Yes. I said the line could go into session 8 if the grill wanted it. D59 and the Dependencies line say what I meant, and rule 17, D43 and D46 stay as they are. PRD-001 stays approved with exactly these lines. |
| S8-12 · Amber | Yes. No decision file: the message is one line on an event rule 11 already raises, as D48 records, and STORY-018 can cite PRD-001 D48. PRD-001 stays approved with exactly these lines. |
| S8-13 | Yes. |
| S8-14 | Yes. The calls made for me are right: my answers named neither place. |
| S8-8 | Not given yet, as asked. |

## What follows from these answers

- **MOD-001.** With D59 in, MOD-001's Baseline must name D1 to D59, and its header must name G1 to G70. I say so in `factory/runs/RUN-2026-12-22-24/sam-review.md`, to be drafted after. D59 says who raises an alert, not when a departure opens or closes. My reading is that it touches no invariant, but the model station should say so. [I]
- **Stories.** STORY-024 quotes the Dependencies line whole, so its quote must follow S8-11's words. STORY-018 and STORY-024 should cite PRD-001 D48 and D59, and DEC-057, in place of the run file. My changes for both are in `factory/runs/RUN-2026-12-22-22/sam-review-2.md`.
