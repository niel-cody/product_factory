---
id: RUN-2026-12-20-25-review-3
type: run
title: Sam Rivera's review of the round 3 changes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, RISK-001, CTX-003, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032]
sources: [factory/runs/RUN-2026-12-20-25/outputs.md, factory/runs/RUN-2026-12-20-25/sam-review.md, factory/runs/RUN-2026-12-20-25/sam-review-2.md, factory/runs/RUN-2026-12-20-25/questions.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, models/MOD-001-departure-availability.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-030-count-every-late-checkout.md, stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-005-show-the-guide-when-each-calendar-was-last-read.md, stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md]
updated: 2026-12-21
graded: none
light: amber
---

# Sam Rivera's review of the round 3 changes

I read the round 3 introduction and R3-1 to R3-19 in full, before and after. I checked each before on a copy, not on the files. On the copy I applied my approved round 1 items, then my approved R2 items, in the doer's order, with each R3 item in the place of the R2 item it replaces, and the sweep and Q12 items last. Every before matched its file exactly once. DEC-025 already holds R3-14, and the file matches the item word for word, with 4 [E], 6 [I] and 1 [A], so 0.36. I checked each redraft against my round 2 words: each block appears word for word, and R3-8 and R3-18 then change two of them, which I judged as items of their own. I checked each after against my four decisions, PRD-001's rules and decisions, the glossary, and the story contract in `skills/prd-to-stories/`. On the copy, the story set check is clean for every story an R3 item touches. It still flags ten check 12 lines in STORY-003, STORY-006 and STORY-014. Every Constraints quote matches its source. The word counts match the doer's list. The workspace check finds only the expected gates, and links that fail because the copy sits outside the repo. A Change answer gives my own words, to be used exactly. Nothing here is applied.

## R3-1 to R3-19

| Item | What it changes | Sam Rivera's answer |
|---|---|---|
| R3-1 | STORY-001, 17 parts, in the place of R2-11 | Yes. |
| R3-2 | STORY-002, 9 parts, in the place of R2-12 | Yes. |
| R3-3 | STORY-004, 15 parts, in the place of R2-14 | Yes. |
| R3-4 | STORY-005, 7 parts, in the place of R2-15 | Yes. |
| R3-5 | STORY-010, 17 parts, in the place of R2-18 | Change: all parts as drafted, except part (p)'s after, in my words under "Change words, R3-5". DEC-020 call 6 rules that rule 2's edges hold on an outfitter departure. It says nothing of an edit, which D20 sets. So the kept part must not put AC3, AC7 and E20 to E22 under call 6. |
| R3-6 | STORY-016, 15 parts, in the place of R2-22 | Yes. |
| R3-7 | STORY-019, 24 parts, in the place of R2-25 | Yes. |
| R3-8 | STORY-001: the Overlap edges line and Rule 2 cell keep AC7 (the sweep) | Yes. |
| R3-9 | STORY-004: E7's Source, and the office's clash line's kept list (the sweep) | Change: part (a) as drafted. Part (b)'s after is in my words under "Change words, R3-9". Rule 4 has three sentences, so it has no fourth. AC2 rests on its first sentence. |
| R3-10 | STORY-009: an edit on an undecided departure, AC5 and AC7 (the sweep) | Yes. |
| R3-11 | STORY-010: the guide's words line and Rule 5 cell keep AC7 (the sweep) | Yes. |
| R3-12 | STORY-016: the choice itself line keeps AC2 (the sweep) | Yes. |
| R3-13 | DEC-020: rule 1 quote dated 2026-12-21, call 28 narrowed, in the place of R2-29 | Yes. |
| R3-14 | DEC-025: the check date reads a source that can show the case, in the place of R2-38 (written) | Yes. |
| R3-15 | PRD-001 Q12 (new): do booking records keep when each departure closed | Yes. |
| R3-16 | PRD-001 D28: its assumption cites Q12 | Yes. |
| R3-17 | DEC-030: the Trade-off assumption cites PRD-001 Q12 | Yes. |
| R3-18 | DEC-025: the check date's assumption cites PRD-001 Q12 | Yes. |
| R3-19 | Grill record: the D28 assumption line names Q12 | Change: part (a) as drafted, and a new line under "Deferred, each with an owner", in my words under "Change words, R3-19". Q12 is a new open question from this session, with an owner and a date. The record's Deferred list names Q11 and carries Q1 to Q3 and Q6 to Q10, but not Q12. A reader of the record would not know it is open. |

## Change words

Each block is the exact text to use.

### R3-5, STORY-010

Part (p)'s after, the Out of scope "Travel" line, becomes:

```text
| Travel | Rule 2, last sentence | STORY-002; kept: the rest, its edges by DEC-020 call 6 (AC2, AC6; E3 to E9, E16) and its edit by PRD-001 D20 (AC2, AC3, AC7; E20 to E22) |
```

On my copy the story set check stays clean for STORY-010 with this line. The story's count goes from 446 to 452 words.

### R3-9, STORY-004

Part (b)'s after, the Out of scope "The office's clash" line, becomes:

```text
| The office's clash | Rule 4, the office's part of its second and third sentences | STORY-016; kept: the guide's part, and the first sentence (AC1 to AC4; E1 to E7) |
```

On my copy the story set check stays clean for STORY-004 with this line.

### R3-19, the grill record

A new part (b): in session 2, under "Deferred, each with an owner", this line goes after the Q11 line, the one that ends "D18 comes back to Sam Rivera.":

```text
- Whether Waypoint's booking records keep when each departure closed, by a read or by a guide's leaving (words and measure, D28 and Dependencies): Sam Rivera, with the engineering lead, by 2027-02-26. PRD-001 Q12, from Sam Rivera's second review, RUN-2026-12-20-25. If the records do not keep it, it is built before the pilot.
```

## Next, after the yes

1. **The re-cut of ten stories: confirmed.** I counted on my copy and got the same ten stories at the same counts. STORY-009 is new to the list because R3-10 gives it the edit. With my change to R3-5, STORY-010 is at 452. The count passes before any story goes to a grade, as my decision 1 says.
2. **STORY-012's gap in the new rule 16 story: confirmed.** It is my decision 2: the office sees no part of a guide's own feed link, with its example row, its first test and its Constraints quote.
3. **The check 12 lines left for the re-cut: confirmed.** There are ten lines, not nine. Nine were flagged on the approved set before this round. The tenth is STORY-003's "Overlap edges" line, which leaves out AC8, from approved R2-13. No R3 item touches those three stories. The re-cut must clear all ten, so the set check is clean before any grade.
4. **MOD-001's Block term row: confirmed.** It goes to the domain model station's walk of INV-10, as my note in `sam-review-2.md` says.

## For the doer

Each yes is for exactly the text shown in `outputs.md`. My three Change answers give my own words. Redraft R3-5, R3-9 and R3-19 with them and show me each before and after, as you did this round. Each story the re-cut changes comes back to me too, before and after.
