---
id: RUN-2026-12-20-25-review-2
type: run
title: Sam Rivera's review of the round 2 changes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, RISK-001, CTX-003, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032]
sources: [factory/runs/RUN-2026-12-20-25/outputs.md, factory/runs/RUN-2026-12-20-25/sam-review.md, factory/runs/RUN-2026-12-20-25/questions.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, models/MOD-001-departure-availability.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-030-count-every-late-checkout.md, stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-005-show-the-guide-when-each-calendar-was-last-read.md, stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, record/track-record.md]
updated: 2026-12-21
graded: none
light: amber
---

# Sam Rivera's review of the round 2 changes

I read R2-1 to R2-38 in full, before and after. I checked each before against the file as it stands, with my approved round 1 items applied in order and then the earlier R2 items each one builds on. I did this on a copy, not on the files. Every before matched its file exactly once. I checked each after against my round 1 answer in `sam-review.md`, word for word where I gave my own words. I also checked it against PRD-001's rules and decisions, the glossary, and the story contract in `skills/prd-to-stories/`. On the copy, the story set check came back clean. Every Constraints quote matched its source. The word count failed on nine stories, as the doer says. A Change answer gives my own words, to be used exactly. Nothing here is applied.

## R2-1 to R2-38

| Item | What it changes | Sam Rivera's answer |
|---|---|---|
| R2-1 | PRD-001 rule 1: a new third sentence names the closure marks | Yes. |
| R2-2 | PRD-001 rule 4: the held seat, "the seat was held for" | Yes. |
| R2-3 | PRD-001 rule 11: the checkout and the held seat at a leaving | Yes. |
| R2-4 | PRD-001 Decisions: D18 to D32 after D17, D21 and D28 redrafted | Yes. |
| R2-5 | PRD-001 What this PRD decides: the legal question names the mark | Yes. |
| R2-6 | PRD-001 Why, line 4: the legal question names the mark | Yes. |
| R2-7 | PRD-001 Why, the Rules stage: its claim names the mark | Yes. |
| R2-8 | PRD-001 Risks, Regulation: the mark joins the first sentence | Yes. |
| R2-9 | PRD-001 Risks, the register row: the adviser's review names the mark | Yes. |
| R2-10 | PRD-001 change log: a new top line for R2-5 to R2-9 | Yes. |
| R2-11 | STORY-001, 16 parts | Change: all parts as drafted, except two lines, in my words under "Change words, R2-11". Rule 2's third sentence now holds the edit clause (D20), and AC1 and AC2 test only its first clause. So STORY-001 keeps only that clause and hands the rest to STORY-002. |
| R2-12 | STORY-002, 7 parts | No. The new AC7 tests rule 2's edit clause. But the Out of scope "Plain overlap and length" line still hands the whole third sentence to STORY-001, and its kept list stops at AC6. The Rule 2 cell still says the other parts are tested in STORY-001 (AC1, AC2). Redraft it so that STORY-002 keeps the edit clause (AC7). It should name STORY-003 AC8 for lifting a close and STORY-010 for the outfitter part. It should hand STORY-001 only the third sentence's first clause, to match my change to R2-11. |
| R2-13 | STORY-003, 7 parts | Yes. |
| R2-14 | STORY-004, 15 parts | Change: all parts as drafted, except E7 and the Edges line, in my words under "Change words, R2-14". With a booking there too, E7 cannot show that a held seat alone now makes a clash. STORY-016 E12 already does this right. |
| R2-15 | STORY-005, 7 parts | Change: all parts as drafted, except four lines and one new row, in my words under "Change words, R2-15". The story's own Last read term is the latest read, worked or not. Rule 16's line is for the last read that worked. That condition matters, so it gets its own row. |
| R2-16 | STORY-007, 12 parts | Yes. |
| R2-17 | STORY-009, 4 parts | Yes. |
| R2-18 | STORY-010, 16 parts | No. Two faults. First, the Out of scope "Travel" line's kept part still names AC2 only, but AC3 and AC7 now rest on rule 2's edit clause too. Second, the new AC2 first test leaves an edit to an undecided departure to STORY-009. STORY-009 has no edit criterion, as R2-17 changes only its quote cells. So no story tests an edit on an undecided outfitter departure. Redraft both. |
| R2-19 | STORY-011, 11 parts | Yes. |
| R2-20 | STORY-013, 14 parts | Yes. |
| R2-21 | STORY-014, 6 parts | Yes. |
| R2-22 | STORY-016, 15 parts | Change: all parts as drafted, except the kept cell of "The solo guide's clash" line, in my words under "Change words, R2-22". E12 uses the outfitter part of rule 4's second and third sentences, so the kept part must list it. |
| R2-23 | STORY-017, 2 parts | Yes. |
| R2-24 | STORY-018, 2 parts | Yes. |
| R2-25 | STORY-019, 24 parts | No. E7 is the case D30 takes out of call 28. No row shows the case call 28 still covers: a moved tentative time that closes a departure that was open, while the first departure's closure ends. So Done's line that call 28, as narrowed by D30, holds in AC1 and E7 tests nothing of call 28. Redraft it with that row in AC1, AC3 and the AC3 first test, and have Done say D30 holds in E7. The rest of R2-25 meets my round 1 points. |
| R2-26 | STORY-015, 4 parts: rule 4 for AC3 (the sweep) | Yes. |
| R2-27 | Terms: the Block quote in five stories, as approved item 49 | Yes. |
| R2-28 | STORY-001: rule 1's marks sentence handed to STORY-019 | Yes. |
| R2-29 | DEC-020: rule 1 quote dated 2026-12-21, call 28 narrowed | Change: all parts as drafted, except part (e)'s new top change log line, in my words under "Change words, R2-29". The drafted line says the quote "is dated to when the calls were made", which is not so. |
| R2-30 | Glossary: "clash" leaves Double-booking, a new Clash row | Yes. |
| R2-31 | Grill record: session 2 added after session 1 | Yes. |
| R2-32 | MOD-001 R3: settled by D21, a hand close not asked about | Yes. |
| R2-33 | MOD-001: updated, the Result line, the line after the table, change log | Yes. |
| R2-34 | DEC-024: the traveller "the seat was held for" | Yes. |
| R2-35 | DEC-027: rule 1's first sentence stays word for word | Yes. |
| R2-36 | DEC-030: the clash after a leaving, and how it is counted | Yes. |
| R2-37 | DEC-024: the check date reads a source that can show the case | Yes. |
| R2-38 | DEC-025: the check date reads a source that can show the case | Change: parts (b) and (c) as drafted. Part (a)'s after is in my words under "Change words, R2-38". D28 assumes booking records keep when a read closed each departure. This check needs when a guide's leaving closed it, which D28 does not assume. So it is a like assumption, not the same one. |

## Change words

Each block is the exact text to use.

### R2-11, STORY-001

The Out of scope "Overlap edges" line becomes:

```text
| Overlap edges | Rule 2, its second sentence after its first clause, its third sentence after its first clause, and its fourth to seventh sentences | STORY-002; kept: the first sentence and the first clause of the second and third (AC1, AC2) |
```

The Rule 2 Constraints row's "Story's own" cell becomes:

```text
Home: STORY-002; the first sentence and the first clause of the second and third (AC1, AC2)
```

### R2-14, STORY-004

E7's Given becomes:

```text
E1's departure with no bookings and one seat the guide holds for a named traveller
```

In the Edges line, "a held seat E7" becomes:

```text
a held seat and no booking E7
```

### R2-15, STORY-005

In E7's Then, "a feed whose last read held no such time shows no such line" becomes:

```text
a feed whose last read that worked held no such time shows no such line
```

A new row after E7:

```text
| E8 | AC8 | E7's feed, whose next read at 11:00 failed | The guide opens the guide calendar | The feed still shows AC8's words, from the 10:00 read that worked, beside the 11:00 read that failed | PRD-001: Scope, Show the read's state, D23; DEC-020 call 16; illustrative: the 11:00 time |
```

The Edges line's first sentence becomes:

```text
Edges: no time is judged here; one feed E1, two E2, a failed read E2, a zone-less time E7, a failed read after it E8.
```

The AC8 Must hold line becomes:

```text
- AC8, E7, E8: Scope, Show the read's state; D23; open: Q10
```

The AC8 first test becomes:

```text
| Unit | STORY-005 AC8: a feed whose last read that worked held a busy time with no time zone carries the zone line, even after a read that failed | AC8, E7, E8 | The line missing for E7, other words, the line on a feed whose last read that worked held no such time, or the line dropped for E8 | How such a time is judged (STORY-002, rule 2); a zone setting for each feed, which waits on Q3 (PRD-001 D23) |
```

### R2-22, STORY-016

In part (i), the kept cell of "The solo guide's clash" line becomes:

```text
STORY-004; kept: the outfitter part of its second and third sentences (AC1 to AC6; E1 to E4, E6 to E8, E12)
```

### R2-29, DEC-020

Part (e)'s new top change log line reads:

```text
- 2026-12-21: call 28 narrowed by PRD-001 D30, noted in its row and the status line, and not rewritten; the Context line quoting Rule 1 is dated 2026-12-21, before grill session 2 changed it, and cited to the run file that holds that text, since PRD-001 D24 and D31 change Rule 1. Grill session 2, RUN-2026-12-20-25.
```

### R2-38, DEC-025

Part (a)'s after reads:

```text
| Check date | 2027-06-30: Waypoint's booking records, read at week six for checkouts that completed on a departure after a guide's leaving closed it, as D28 reads them after a read's close; this assumes booking records keep when a guide's leaving closed each departure, as D28 assumes for a read's close [A]. Support's record of pilot double-bookings (DEC-002-C9) holds double-bookings only, so it cannot show such a checkout. |
```

It still adds one [A], so part (c)'s 0.36 stands. Part (b)'s line stays as drafted.

## The four open points

1. **Re-cut the stories: yes.** prd-to-stories re-cuts them after this round, as the doer recommends: one new story for rule 16 and the last row of who may change it, and one for rule 15. The re-cut must bring all nine stories within 400 words, not only the four those two stories help. STORY-003, STORY-005, STORY-010, STORY-016 and STORY-019 need it too. The word count must pass before any story goes to a grade. Reason: the contract caps a story at 400 words, and its own step says the count passes before grading.
2. **A criterion for STORY-012's gap: yes, draft one.** It tests that the office sees no part of a guide's own feed link. It goes in the new rule 16 story from the re-cut, with its example row, its first test and its Constraints quote. Reason: approved item 40 rests on the last row, and a rule no criterion tests is not built to.
3. **DEC-020 part (e): yes to the doer's wording.** My Change to R2-29 gives the whole line with it. Reason: the line as drafted is untrue, and the doer's words say what was done.
4. **An open question for D28's assumption: yes.** Draft it as a new Q12 in PRD-001 and show it to me before and after. It asks whether Waypoint's booking records keep when each departure closed, by a read or by a guide's leaving. Sam Rivera owns it, with the engineering lead. It is needed by 2027-02-26, as Q6 is, so a missing record can be built before the pilot. D28's [A], DEC-030's [A] and DEC-025's new [A] then cite it. Reason: two checks now rest on it, and an assumption nobody asks is never tested.

## For the doer

MOD-001's Terms row for Block still quotes the old glossary text. Leave it for the domain model station's walk of INV-10, as R2-33 sends that back.
