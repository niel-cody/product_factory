---
id: RUN-2026-12-22-21-review
type: run
title: Sam Rivera's answers on MOD-001's rework and R17
status: draft
station: model
owner: Sam Rivera
links: [MOD-001, PRD-001, PRD-001-grill, DEC-002, DEC-020, DEC-023, DEC-029, DEC-032, DEC-048, DEC-050, DEC-055, RUN-2026-12-22-16-review-2]
sources: [factory/runs/RUN-2026-12-22-21/sam-round-3.md, factory/runs/RUN-2026-12-22-21/drafts.md, factory/runs/RUN-2026-12-22-19/grader.md, factory/runs/RUN-2026-12-22-16/sam-review.md, factory/runs/RUN-2026-12-22-16/sam-review-2.md, models/MOD-001-departure-availability.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-030-count-every-late-checkout.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, decisions/DEC-049-two-guides-one-closure-each-count.md, decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on MOD-001's rework and R17

Questions 1 to 5: A, A, A, A and A. R17: A, a read's end, counted, at medium (0.5). It needs a PRD change, so it goes to grill session 8. On the 13 items: 9 yes, 3 changes (MR-1, MR-11 and MR-12), and MR-13, which is not mine to answer. The fall in the share from 0.77 to 0.72 is right.

## How I checked

- **Befores.** All 48 match once in their real files, MOD-001 and the track record among them.
- **Copies.** I applied the round to a copy, then again with my changes. Before that, I confirmed that the real MOD-001 matches what I answered in `sam-review-2.md` of RUN-2026-12-22-16. With my changes in, `--stale`, `--hedges` and `--movers` list nothing on MOD-001 or the track record. The check raises only links to folders outside the copy that it cannot resolve.
- **Pairs.** The contradiction rows list 265 items before and 364 after, and 364 plus 946 is 1310. None of the 99 new rows reads breaks. The one new break row is MR-8's, for R17. [I]
- **Caps.** I read each added decision's own Confidence cell. DEC-030 names DEC-024 and DEC-035. DEC-023 names DEC-012 and DEC-019. DEC-031 names DEC-020. DEC-050 names DEC-014 and DEC-017. DEC-049 names DEC-017 and DEC-005, with DEC-029 and DEC-032 above it. DEC-048 says DEC-004 and DEC-018 give the lean only. Each added figure is as its file gives it. None sits below its row's figure, except where the cell says it gives the lean only. [E: decisions/DEC-030-count-every-late-checkout.md]
- **Share.** By my count, MOD-001 is 313 cited, 116 inferred and 5 assumed, 0.72. MR-11 says 7 assumed. The share is the same either way, but the line should say 5.

## Part 1: the items

| Item | Answer |
|---|---|
| MR-1 | Change, below: INV-3's statement. Edits 2 and 3 are a yes. |
| MR-2 | Yes. |
| MR-3 | Yes, with questions 1, 3 and 4 answered A. It reopens my yeses on R2, R4, R5, R9 and R12, and I give them again with these caps. |
| MR-4 | Yes. |
| MR-5 | Yes. |
| MR-6 | Yes. |
| MR-7 | Yes. |
| MR-8 | Yes. |
| MR-9 | Yes. R17 stays open in the model, with no decision, until grill session 8 records my answer below. |
| MR-10 | Yes. |
| MR-11 | Change, below. Its line names four of the nine rows MR-3 changes, gives 7 assumed for 5, and still waits on my yes. |
| MR-12 | Change, below. The R17 row goes after the track record's last row, not after R16's. |
| MR-13 | Not mine to answer. It changes the factory's `domain-model` skill, not Waypoint. I have no objection to it. |

### MR-1: INV-3's statement

In the drafted statement, "a switch from keep open to close applies at once" comes twice: once in the new clause, and once in the old "at once when the office switches it". The semicolon before "judged" also makes the switch, not the closing, look like what is judged. Brackets keep the choice in one place.

Edit 1 of MR-1 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
the office's choice lets it: close, or no choice made, but not keep open; a choice set while a busy time holds the departure closed applies from the next busy time, and a switch from keep open to close applies at once; judged at each read
```

becomes:

```text
the office's choice lets it (close, or no choice made, but not keep open; a choice set while a busy time holds the departure closed applies from the next busy time), judged at each read
```

### MR-11: the line for this rework

Edit 2 of MR-11 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
and R3, R5, R10 and R11 name every decision they rest on
```

becomes:

```text
and R2, R3, R4, R5, R8, R9, R10, R11 and R12 name every decision they rest on
```

and this text, matched once:

```text
raised as R17 for Sam Rivera; for Sam Rivera's yes. Evidence 0.72, from 0.77: 313 cited, 116 inferred and 7 assumed by count
```

becomes:

```text
raised as R17 for Sam Rivera; on Sam Rivera's yes, with INV-3's statement and this line on Sam Rivera's changes to MR-1 and MR-11, applied in Sam Rivera's words. Evidence 0.72, from 0.77: 313 cited, 116 inferred and 5 assumed by count
```

### MR-12: the track record

The track record's rule is "Append, never insert": a new row goes after the last row. R16's row is no longer the last.

Edit 1 of MR-12 (`record/track-record.md`). In place of the drafted before and after, in the real file, this text, matched once:

```text
| 2026-12-22 | verify-before-send | MOD-001 | Fail at model (regrade): two majors (INV-3's identity leaves out rule 3's office choice, so it reads closes at walk rows 10 and 16 where the walk and rule 3 read open; R1's recommendation at 0.6 sits above DEC-020 at 0.5, whose call 2 it applies, and R3, R10 and R11 do not name every decision they rest on) and three minors (a stale header clause on DEC-048 to DEC-056, pairs left out that share a term, three walk branches unmarked); all six RUN-2026-12-22-12 findings fixed, R1 to R16 settled, share 0.77 confirmed | high | 2026-12-23 | open | RUN-2026-12-22-19 |
```

has the drafted R17 row added below it, unchanged:

```text
| 2026-12-22 | domain-model | MOD-001 R17 | Break: after D50 and D57, an edit moves a departure back over a broken feed's busy time before any read works, and the time is gone at the first read that works; D57's words leave it uncounted and rule 14 counts it; recommend A, it counts, as a read's end | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-21; queued for Sam Rivera |
```

## Part 2: the questions

| # | Answer |
|---|---|
| 1 | A. R1's cost is call 2's, so DEC-020 (0.5) caps it. D29 is not a root decision, so it adds no cap. |
| 2 | A. One invariant, with the choice in it, as rule 3 reads rule 2 for an outfitter departure. The old identity read yes at rows 10 and 16 while those departures stayed open, which was wrong. |
| 3 | A. R5's cell rests on D26 as well as D31, so DEC-029 belongs in the cap. My yes to MN-1 named only what the row cited then. |
| 4 | A. My MD-19 words stay, and DEC-014 and DEC-017 come after them, as DEC-050 names them. |
| 5 | A. R8 decides when overlap is judged, at the edit. The words "as the office has chosen" restate rule 3, and the choice is R14's, capped at DEC-003. R8 stays at medium (0.5). |
| 6 | A, below. |

### R17

**The floor it touches, word for word.** DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md] A keeps to all three. Waypoint already holds the busy time from the broken feed (rule 6) and the departure's span, so asking whether the departure is clear of that time at the read stores nothing new and reads nothing new. It changes no booking or payment step. [I]

**My answer: A.** The closure ends as a read's end, and counts if it was never marked, as at step 22. At 15:00, D1 is back over T9, so no edit lifts anything. T9 held D1 closed and came to nothing, and that is what the second count is for. With a feed that can be read, the same three edits give the same second count, 4: the edit back closes D1 again, and that closure counts when T9 goes. A broken feed should not turn that into 3. D57 needs its missing condition: it applies only while the departure is still clear of that time. [I]

**Confidence in my answer: medium (0.5)**, no higher than DEC-055 (0.5), whose end it narrows, or DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests. The week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow. [I]

**It needs a PRD change.** D57, rule 14's line on it and its tester line, and DEC-055 each gain the condition. So R17 goes to grill session 8, to be recorded there as its next G, with these words. Its lens walk should check the same condition against G66's case, a time gone before the read, and against step 23. STORY-019's AC4 and E20 follow once session 8 is applied. [I]

## Not settled here

- R17's row, its track record row and INV-10 step 25 wait on session 8, as MR-9 says.
- MOD-001 goes back to the grader once this round and session 8 are in.
