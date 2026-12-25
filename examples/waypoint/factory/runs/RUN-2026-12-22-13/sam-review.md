---
id: RUN-2026-12-22-13-review
type: run
title: Sam Rivera's answers on MOD-001's walk after sessions 5 and 6
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-13-round-1, RUN-2026-12-22-13-drafts, RUN-2026-12-22-12-grade, RUN-2026-12-22-14-grade, MOD-001, PRD-001, PRD-001-grill, DEC-002, DEC-023, DEC-024, DEC-025, DEC-029, DEC-030, DEC-032, DEC-048, DEC-051, DEC-053]
sources: [factory/runs/RUN-2026-12-22-13/sam-round-1.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-12/grader.md, factory/runs/RUN-2026-12-22-14/grader.md, models/MOD-001-departure-availability.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-030-count-every-late-checkout.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, decisions/DEC-051-switch-to-close-applies-at-once.md, decisions/DEC-053-reopened-hold-can-be-paid.md]
updated: 2026-12-22
graded: none
light: green
---

# Sam Rivera's answers on MOD-001's walk after sessions 5 and 6

I read the grade in RUN-2026-12-22-12, `sam-round-1.md` and every item in `drafts.md`, with the round applied on a copy. My answers: 18 yes, 0 no and 4 changes (MF-16, MF-17, MF-19 and MF-20's last edit). R2 and R4: cap both at 0.4. MF-20: yes, it waits for the grades. R15: A. R16: A. Part 3: each stays as listed.

## How I checked

- **Each before matches once.** MF-1 to MF-19, TR-1 and TR-2 hold 93 edits. Each before matches its real file exactly once, and none chains on an earlier item. MF-20's three befores match once on the copy with the round applied.
- **The whole set on a copy.** Applied in order, no edit clashes with another. The workspace check raises only the grade gates the round names: PRD-001 citing DEC-030 and DEC-048 to DEC-054, and DEC-030 built on by PRD-001. `--hedges`, `--movers` and `--stale` list nothing on MOD-001 or the track record. With MF-20 applied before the grades, the check fails each of DEC-048 to DEC-054 as "MOD-001 builds on it", so MF-20 must wait.
- **Pairs.** On the copy the contradiction table lists 257 pairs, each once: 234 before and 23 new. 129 items is 17 rules, 11 rows, D1 to D56, C1 to C9 with criterion 4, and calls 2 to 36. So 1290 pairs, and 1033 left out.
- **Share.** MOD-001: 263 cited, 72 inferred and 5 assumed, 0.77, as MF-1 and MF-19 say.
- **Walk figures.** Each weekday matches 2027's calendar, from Thu 11 Mar to Mon 22 Mar. INV-4 step 13 ends at 6 sold, with 2 <= 2. P9 runs from P4: J's hold, placed Thu 11 Mar 11:00, runs to Sat 13 Mar 11:00. J's week from Fri 12 Mar 16:00 ends Fri 19 Mar 16:00, before the Sat 20 Mar start. INV-10 step 20 runs from step 15 (10 and 3), so first 11 and second 3 or 4. [I]
- **Caps.** Each capped figure matches its decision's Status line: DEC-003, DEC-018, DEC-024, DEC-025, DEC-028, DEC-030, DEC-041, DEC-049, DEC-051 and DEC-053 at 0.4, and DEC-008, DEC-012, DEC-019, DEC-023, DEC-032 and DEC-048 at 0.5. [E: decisions/DEC-025-checkout-completes-at-a-leaving.md]
- **Quotes.** No quoted text changes in MOD-001.
- **My changes too.** With my changes applied on a second copy, the share stays 0.77 and the same checks pass.

## Part 1: MF-1 to MF-20, TR-1 and TR-2

| Item | Answer |
|---|---|
| MF-1 | Yes. |
| MF-2 | Yes. |
| MF-3 | Yes. |
| MF-4 | Yes. |
| MF-5 | Yes. |
| MF-6 | Yes. |
| MF-7 | Yes. |
| MF-8 | Yes. |
| MF-9 | Yes. |
| MF-10 | Yes. |
| MF-11 | Yes. |
| MF-12 | Yes. |
| MF-13 | Yes. |
| MF-14 | Yes. |
| MF-15 | Yes. |
| MF-16 | Change, below: R13's mover. Edits 1 to 11 are a yes. |
| MF-17 | Change, below: the caps of R15 and R16. Edit 2 is a yes. |
| MF-18 | Yes. |
| MF-19 | Change, below. |
| TR-1 | Yes. |
| TR-2 | Yes. |
| MF-20 | Yes, once each grade passes. Edits 1 and 2 are a yes. Edit 3 changes, below, to carry MF-19's line as I changed it. |

### MF-16: R13's mover

R13 is capped by DEC-053 and DEC-024, but its mover lets it rise to DEC-024 alone. A Q13 yes raises DEC-053's own figure first, so the mover should name both.

Edit 12 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
the terms end a hold at its close, or raise it no higher than DEC-024 allows |
```

becomes:

```text
the terms end a hold at its close, or raise it no higher than DEC-053 and DEC-024 allow |
```

### MF-17: the caps of R15 and R16

R15's recommendation applies D33, which rests on D31 and D20. The cell names DEC-032 for D31 but not DEC-023 for D20. Both are 0.5, so the figure stays, but the cell must name every decision it rests on. R16's recommendation applies D26's one closure per departure. DEC-029 is 0.5, above the cap, so the cell should name it and say so.

Edit 1 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
recommendation holds: medium (0.5), no higher than DEC-048 (0.5) or DEC-032 (0.5), on which D33 rests;
```

becomes:

```text
recommendation holds: medium (0.5), no higher than DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests;
```

Edit 1 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
recommendation holds: low (0.4), no higher than DEC-051 (0.4), whose switch it counts;
```

becomes:

```text
recommendation holds: low (0.4), no higher than DEC-051 (0.4), whose switch it counts, with DEC-029 (0.5), whose one closure per departure it applies, above it;
```

### MF-19: the change log line

MF-16 caps R2 too, so the line should say R2 to R9, not R3 to R9. It should also name my changes.

Edit 1 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
the recommendation figures of R3 to R9 and R11 capped at the decisions they apply, and R4, R5, R10, R11 and R12 given movers; R15 and R16 raised for Sam Rivera; on Sam Rivera's yes.
```

becomes:

```text
the recommendation figures of R2 to R9 and R11 capped at the decisions they apply, and R4, R5, R10, R11 and R12 given movers; R15 and R16 raised for Sam Rivera; on Sam Rivera's yes, with R13's mover and the caps of R15 and R16 on Sam Rivera's changes to MF-16 and MF-17, applied in Sam Rivera's words.
```

### MF-20: its last edit

Edit 3's before is MF-19's line, so it changes with it. Edit 3 (`models/MOD-001-departure-availability.md`), applied after the grades. This text, matched once once MF-19 is in:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-13 against PRD-001 as grill sessions 5 and 6 left it, after the fail grade in RUN-2026-12-22-12: the header, pairs and baseline name sessions 1 to 6 and D1 to D56, over 129 items; the Links line says DEC-048 to DEC-054 join links once each passes its grade; INV-3, INV-4 and INV-5 changed for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; the walks of INV-3, INV-4, INV-5 and INV-10 settled for R10 to R14 and extended to D53's switch, D54's checkout and D55's and D56's held seat; R13 settled by D55; the recommendation figures of R2 to R9 and R11 capped at the decisions they apply, and R4, R5, R10, R11 and R12 given movers; R15 and R16 raised for Sam Rivera; on Sam Rivera's yes, with R13's mover and the caps of R15 and R16 on Sam Rivera's changes to MF-16 and MF-17, applied in Sam Rivera's words. Evidence from 0.76 to 0.77.
```

becomes:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-13 against PRD-001 as grill sessions 5 and 6 left it, after the fail grade in RUN-2026-12-22-12: the header, pairs and baseline name sessions 1 to 6 and D1 to D56, over 129 items; the Links line says DEC-048 to DEC-054 join links once each passes its grade; INV-3, INV-4 and INV-5 changed for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; the walks of INV-3, INV-4, INV-5 and INV-10 settled for R10 to R14 and extended to D53's switch, D54's checkout and D55's and D56's held seat; R13 settled by D55; the recommendation figures of R2 to R9 and R11 capped at the decisions they apply, and R4, R5, R10, R11 and R12 given movers; R15 and R16 raised for Sam Rivera; on Sam Rivera's yes, with R13's mover and the caps of R15 and R16 on Sam Rivera's changes to MF-16 and MF-17, applied in Sam Rivera's words. Evidence from 0.76 to 0.77.
- YYYY-MM-DD · Links gain DEC-048 to DEC-054, each graded pass, and DEC-030 is graded pass again; MF-20 of RUN-2026-12-22-13, on Sam Rivera's yes. Evidence still 0.77.
```

## Part 2: my answers

**R2 and R4.** Yes, keep both drafts at low (0.4). The rule the grade applied to R3 and R5 to R9 reaches both: R2 sits above DEC-030 (0.4), which settled it, and R4 above DEC-025 (0.4). The grade missed them, as I missed DEC-003 at R14. [E: factory/runs/RUN-2026-12-22-12/grader.md]

**MF-20.** Yes. The links wait until DEC-048 to DEC-054 each pass their own grade and DEC-030 passes its re-grade, as I agreed for DEC-048 to DEC-051 in RUN-2026-12-22-9. Until then the Links line says they wait. On my copy, the check fails all seven as "MOD-001 builds on it" if they go in now. [I]

**The floor R15 and R16 touch, word for word.** DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md] Rule 14 keeps two counts and one mark on each closure, with no times. Both answers below keep it: neither stores anything new, and neither touches the booking or payment flow. [I]

**R15. My answer: A.** The closure ends as an edit's lift (D33), uncounted, and its mark goes. The second count is for tentative times that came to nothing. Here the time did not come to nothing; the departure moved. D50 only makes the lift wait for a read. Counting it would add a false closure to the share I read at week six. A's second count in step 20 is 3. [I]

Confidence that the break is real: medium (0.5). In my answer: medium (0.5), no higher than DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests. The week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow. [I]

**R16. My answer: A.** The switch's close is a closure. The departure goes from open to closed with a busy time over it, as D26 counts. If that time is tentative and comes to nothing, it closed the departure for nothing, which is what the second count is for. E's first count in step 21 is 2. [I]

Confidence that the break is real: medium (0.5). In my answer: low (0.4), no higher than DEC-051 (0.4), whose switch it counts; DEC-029 (0.5), whose one closure per departure it applies, sits above it. The week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows. [I]

Both change rule 14, so both go to grill session 7, drafted for my yes on the exact lines. INV-10's identity waits until both are in.

## Part 3: lines this round does not draft

Yes, each stays as listed. INV-10's identity waits on R15 and R16. The workspace problems are left to the grades. The six slips go to the coordinator. MOD-001 stays at draft and green until the items I said yes to are applied.

## For the next round

- RUN-2026-12-22-14 failed sessions 5 and 6 on the track record and RISK-001's header. Neither finding touches an MF item. Finding 1 adds a DEC-030 row, and R2's cap names DEC-030. If its rework changes DEC-030's figure, R2's cap moves with it. [E: factory/runs/RUN-2026-12-22-14/grader.md]
- Grill session 7 should show R15's and R16's floor word for word, as above, and quote my answers from this file.
