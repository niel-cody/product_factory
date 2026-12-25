---
id: RUN-2026-12-22-16-review
type: run
title: Sam Rivera's answers on MOD-001's walk after grill session 7
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-16-round-1, RUN-2026-12-22-16-drafts, RUN-2026-12-22-15-review-2, MOD-001, PRD-001, PRD-001-grill]
sources: [factory/runs/RUN-2026-12-22-16/sam-round-1.md, factory/runs/RUN-2026-12-22-16/drafts.md, factory/runs/RUN-2026-12-22-15/sam-review-2.md, factory/runs/RUN-2026-12-22-15/drafts.md, factory/runs/RUN-2026-12-22-13/sam-review.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-056-a-switch-to-close-starts-a-closure.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on MOD-001's walk after grill session 7

Session 7 is in exactly as I confirmed it: the grill record and MOD-001 match my test copy byte for byte. On this round's 10 items: 6 yes and 4 changes (MW-2, MW-5, MW-8 and MW-9), plus one before for MW-20 that follows from MW-9. Part 2: yes to step 22, yes to the short round, and yes, MW-20 waits for the grades.

## How I checked

- **Befores.** There are 35 edits, as the round says. Each of MW-1 to MW-9's 32 befores matches once in the real MOD-001. MW-20's first before matches once in the real file. Its other two follow MW-9 and each matches once in the text MW-9 leaves.
- **Copies.** On a copy with MW-1 to MW-9 applied, with or without my changes, the share is 277 cited, 78 inferred and 5 assumed, 0.77. `--stale`, `--hedges` and `--movers` list nothing on MOD-001, and the check raises only the 11 problems the real tree has. With MW-20 on top, it adds one "MOD-001 builds on it" problem for each of DEC-048 to DEC-056 until their grades. That is why MW-20 waits.
- **Quotes kept.** DEC-055's and DEC-056's quotes of the walk, "A's second count is 3 if it ends as an edit's lift and 4 if as a read's end with no mark" and "E's first count is 2 if so and 1 if not", each still match once in MOD-001.
- **Figures.** 129 items plus D57 and D58 give 131, and 131 times 10 invariants is 1310 pairs. 265 plus 1045 is 1310. The 8 new pairs are the 8 places MW-6 adds D57 or D58. Steps 20 to 24 give A 11 and 3, or 4 at step 22, and E 2 and 1, as rule 14 and D57 and D58 read. [I]
- **My words.** The round says no item changes my words, but MW-7 does. R15's and R16's caps went in on my change to MF-17 in RUN-2026-12-22-13, in my words. Adding the settling decision is what I asked for at R13, so I say yes. A change to my words still comes to me first, as it did here.

## Part 1: MW-1 to MW-9 and MW-20

| Item | Answer |
|---|---|
| MW-1 | Yes. |
| MW-2 | Change, below: edits 2 and 3 say D57's end without D57's condition. |
| MW-3 | Yes. |
| MW-4 | Yes. |
| MW-5 | Change, below: edit 4's "whether" in step 20. Steps 22 to 24 are a yes. |
| MW-6 | Yes. |
| MW-7 | Yes, with the note on my words above. |
| MW-8 | Change, below: STORY-019 did not gain AC1 and AC4; they changed. Edit 1, the Baseline, is a yes: it drops my S7-10 clause, which this walk makes true. |
| MW-9 | Change, below: the line names my changes. |
| MW-20 | Yes, after the grades. Edit 3's before changes to follow MW-9, below. |

### MW-2 and MW-5: D57's condition

D57 ends the closure at the first read that works only if that read finds the time clear of the departure, gone from the feed or shown free. Step 22 shows the case where it does not: A moves D1 back over T9 before the read, so the closure goes on. The Closure term and the counts line leave the condition out, so they say step 22's closure ends at 15:00. Step 20's "whether" reads as if the two cases were all there are. [I]

Edit 2 of MW-2 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
after an edit moves its departure clear of a busy time held from a feed that cannot be read, it ends at the first read that works, as an edit's lift [E:
```

becomes:

```text
after an edit moves its departure clear of a busy time held from a feed that cannot be read, it ends at the first read that works, as an edit's lift, if that read finds the time clear of the departure, gone from the feed or shown free [E:
```

Edit 3 of MW-2 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
ends, uncounted, at the first read that works (D57)
```

becomes:

```text
ends, uncounted, at the first read that works, if that read finds the time clear of the departure, gone from the feed or shown free (D57)
```

Edit 4 of MW-5 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
and its mark goes, whether that read finds the time
```

becomes:

```text
and its mark goes, if that read finds the time
```

### MW-8: STORY-019

AC1 and AC4 were in STORY-019 before session 7. S7-5 changed them and added E18 and E19, and S7-8 added E20. [E: factory/runs/RUN-2026-12-22-15/drafts.md]

Edit 2 of MW-8 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
and STORY-019 gained AC1, AC4 and E18 to E20 and waits for its re-cut
```

becomes:

```text
and STORY-019's AC1 and AC4 changed and it gained E18 to E20; it waits for its re-cut
```

### MW-9, and MW-20's third before

Edit 1 of MW-9 (`models/MOD-001-departure-availability.md`). In the drafted after, this text, matched once:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-16 against PRD-001 as grill session 7 left it: the header, pairs and baseline name sessions 1 to 7 and D1 to D58, over 131 items; INV-10 changed for D57 and D58, with its reason; its walk settled at steps 20 and 21 and extended to steps 22 to 24; the terms, events and counts line name the switch and D57's end; two INV-10 rows go from breaks to changes, and 8 pairs are added; R15's and R16's caps name DEC-055 and DEC-056; on Sam Rivera's yes. Evidence still 0.77.
```

becomes:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-16 against PRD-001 as grill session 7 left it: the header, pairs and baseline name sessions 1 to 7 and D1 to D58, over 131 items; INV-10 changed for D57 and D58, with its reason; its walk settled at steps 20 and 21 and extended to steps 22 to 24; the terms, events and counts line name the switch and D57's end; two INV-10 rows go from breaks to changes, and 8 pairs are added; R15's and R16's caps name DEC-055 and DEC-056; on Sam Rivera's yes, with D57's end in the Closure term, the counts line and step 20, and STORY-019's line in the trade-off, on Sam Rivera's changes to MW-2, MW-5 and MW-8, applied in Sam Rivera's words. Evidence still 0.77.
```

MW-20's edit 3 then takes the new line as its before. In MOD-001 as MW-9 leaves it with my change, this text, matched once:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-16 against PRD-001 as grill session 7 left it: the header, pairs and baseline name sessions 1 to 7 and D1 to D58, over 131 items; INV-10 changed for D57 and D58, with its reason; its walk settled at steps 20 and 21 and extended to steps 22 to 24; the terms, events and counts line name the switch and D57's end; two INV-10 rows go from breaks to changes, and 8 pairs are added; R15's and R16's caps name DEC-055 and DEC-056; on Sam Rivera's yes, with D57's end in the Closure term, the counts line and step 20, and STORY-019's line in the trade-off, on Sam Rivera's changes to MW-2, MW-5 and MW-8, applied in Sam Rivera's words. Evidence still 0.77.
```

has its drafted line added below it, unchanged:

```text
- YYYY-MM-DD · Links gain DEC-048 to DEC-056, each graded pass, and DEC-030 is graded pass again; MW-20 of RUN-2026-12-22-16, carrying MF-20 of RUN-2026-12-22-13, on Sam Rivera's yes. Evidence still 0.77.
```

None of my changes moves a label, so the share stays at 0.77.

## Part 2: the three questions

**Step 22. Yes, that is how I read it.** D1 never opened, so moving it back over T9 closes nothing new: rule 14 counts a closure only when a departure open to new bookings closes. D57 does not apply either, because the read at 15:00 finds T9 over D1. The first closure goes on and counts when T9 goes, so A's second count is 4. [I]

I checked one thing before saying yes. With a feed that can be read, the same two edits would lift the close and then close D1 again. That gives two closures, the first uncounted, so A's first count would be 12, not 11. The broken feed changes the first count by one. That is not a break: D1 really was closed all along, and the first count is for departures that close while open to new bookings. It is the same reason D30 gives for a time that moves but still overlaps. So step 22 does not go to session 8. [I]

**The short round. Yes.** Draft R5, R7, R9, R12 and R14 the same way: each cap names the decision that settled it, and R14's mover gains its raise, "or raise it no higher than X allows". No figure moves and no other line changes. Bring it to me as its own short round. It should not wait for MW-20.

**MW-20. Yes, it waits** until DEC-048 to DEC-056 each pass their own grade and DEC-030 passes its re-grade. Its change log line then takes the date it goes in.

## Part 3: lines this round does not draft

Yes, the track record, STORY-019, the 11 problems and the two slips stay as listed. I have not read `audit.md`, so I take the two slips as the round describes them. Their record belongs in `corrections.md`, as the round says.
