---
id: RUN-2026-12-22-24-drafts
type: run
title: MOD-001 walked against PRD-001 after grill session 8, drafts
status: draft
station: model
owner: Sam Rivera
links: [MOD-001, PRD-001, PRD-001-grill, DEC-055, STORY-010, STORY-021, RUN-2026-12-22-23-review]
sources: [models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, record/track-record.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-23/sam-review.md, factory/runs/RUN-2026-12-22-16/sam-review.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 walked against PRD-001 after grill session 8, drafts

Grill session 8 (RUN-2026-12-22-23) gave D57 a condition, the closure ends as an edit's lift only while the departure is still clear of that time, and gave rule 14's last tester line G67's case. The model was walked again in full against PRD-001 as it now stands. INV-10 changes; nothing else in the model's rules changes. The other drafts follow from the walk, from the pair recount, and from the story re-cut in RUN-2026-12-22-22, which moved lines the model cites. Nothing is applied.

Each before is matched exactly once in the real file on 2026-12-22, after grill-me's S8-4 of RUN-2026-12-22-23 settled R17's row. Lines decisions quote from MOD-001 are kept word for word: INV-10's step 20 prose (DEC-055), step 21 prose (DEC-056), R13's option A (DEC-053), and the INV-10 and D57 row's "D57's words end the closure there as an edit's lift, uncounted" (DEC-055), which MV-4 keeps.

| File | Items | Edits |
|---|---|---|
| `models/MOD-001-departure-availability.md` | MV-1, MV-2, MV-3, MV-4, MV-5, MV-6, MV-7, MV-8 | 23 |
| `record/track-record.md` | MV-9 | 1 |

2 files, 9 items, 24 edits, counted by command from this file's Before blocks (`grep -c '^Before:'`).

MV-8's change log line reads "for Sam Rivera's yes" while it waits; on a yes it reads "on Sam Rivera's yes".

## The items

#### MV-1. INV-10 changes: the uncounted end at D57's read holds only while the departure is still clear

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Grill session 8 gave D57 a condition: the closure ends at the first read that works as an edit's lift only while the departure is still clear of that time; if a later edit has moved it back over the time by that read, it ends as a read's end when the time goes, counted if it was never marked. INV-10's identity named the uncounted end with no condition. The change and its why are in the INV-10 and D57 row (MV-4); the invariant keeps its id.

Before:

```text
Identity: 0 <= second count <= first count; first count + 1 when a departure open to new bookings closes because one or more of that guide's busy times now overlap it, at a read, at an edit or at the office's switch to close; a busy time that moves but still overlaps adds nothing; second count + 1 at the read that works and finds the last busy time holding a closure gone or shown free, if the closure's mark was never set; the mark is set once a busy time not marked tentative, or one that firmed up, holds the closure; a closure ended by removal, a leaving, an untie or an edit's lift adds nothing, and so does one that ends at the first read to work since an edit left its departure clear of its busy time while the feed could not be read.
```

After:

```text
Identity: 0 <= second count <= first count; first count + 1 when a departure open to new bookings closes because one or more of that guide's busy times now overlap it, at a read, at an edit or at the office's switch to close; a busy time that moves but still overlaps adds nothing; second count + 1 at the read that works and finds the last busy time holding a closure gone or shown free, if the closure's mark was never set; the mark is set once a busy time not marked tentative, or one that firmed up, holds the closure; a closure ended by removal, a leaving, an untie or an edit's lift adds nothing, and so does one that ends at the first read to work since an edit left its departure clear of its busy time while the feed could not be read, if the departure is still clear of that time at that read; if a later edit has moved the departure back over the time by then, no edit lifts the close there, and the closure ends as a read's end when the time goes (D57).
```

Before:

```text
Identity: 0 <= second <= first; first + 1 when a departure open to new bookings closes because one or more of the guide's busy times now overlap it, at a read, an edit or the office's switch to close; second + 1 when a read that works finds the last busy time holding a closure with no mark gone or shown free, unless it is the first read to work since an edit left the departure clear of that time while the feed could not be read. Pilot guide A, solo; departures D1 Sat 15 May 2027 09:00 to 13:00 and D2 10:30 to 12:00, as STORY-019 E3 [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md].
```

After:

```text
Identity: 0 <= second <= first; first + 1 when a departure open to new bookings closes because one or more of the guide's busy times now overlap it, at a read, an edit or the office's switch to close; second + 1 when a read that works finds the last busy time holding a closure with no mark gone or shown free, unless it is the first read to work since an edit left the departure clear of that time while the feed could not be read and the departure is still clear of it at that read (D57). Pilot guide A, solo; departures D1 Sat 15 May 2027 09:00 to 13:00 and D2 10:30 to 12:00, as STORY-019 E3 [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md].
```

#### MV-2. INV-10 walk: step 25 settled, and steps 26 and 27 walk both sides of the condition

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: Yes: step 25's second count reads 4

Step 25 waited on R17, which grill session 8 settled on A: the second count is 4. Steps 26 and 27 walk the two cases session 8's lens walk settled from sources: a departure moved clear, back and clear again before the read, and a departure moved clear of one held time onto another. Each is worked from its event and the identity as MV-1 drafts it.

Before:

```text
| 25 | reversed | (from step 22, after the 14:30 edit back) At 14:45 A deletes T9, while the feed still cannot be read; at 15:00 a read works, the first since the 14:00 edit, and finds T9 gone | 11 | 3 or 4 | holds either way | the second count is **undecided**: R17 [I] |
```

After:

```text
| 25 | reversed | (from step 22, after the 14:30 edit back) At 14:45 A deletes T9, while the feed still cannot be read; at 15:00 a read works, the first since the 14:00 edit, and finds T9 gone | 11 | 4 | 4 <= 11 | yes: D1 is back over T9 when T9 goes, so no edit lifts the close at 15:00, and the closure ends as a read's end, counted, as it was never marked (D57, G67) [E: prds/PRD-001-guide-calendar-sync.md] |
| 26 | reversed | (from step 22, after the 14:30 edit back) At 14:40, while the feed still cannot be read, A moves D1's start to 13:00 again, so D1 runs 13:00 to 17:00, clear of T9; at 15:00 a read works, the first since 14:00, and finds T9 gone; D1 opens | 11 | 3 | 3 <= 11 | yes: the read judges D1 as the last edit left it, clear of T9, so the closure ends as an edit's lift, uncounted (D57) [E: prds/PRD-001-grill.md] |
| 27 | halfway | (from step 20, before 14:00, with tentative T11 13:30 to 14:00 also held from the last read that worked) At 14:00 A moves D1's start to 13:00, so D1 runs 13:00 to 17:00, clear of T9 and over T11, and stays closed; at 15:00 a read works and finds both still tentative; later A deletes T11 and a read works, with T9 still clear of D1 | 11 | 4 | 4 <= 11 | yes: D1 never opened, so no new closure starts; T11 holds it, so the 15:00 read lifts nothing, and the closure goes on and counts when T11 goes, as it was never marked [E: prds/PRD-001-grill.md] |
```

Before:

```text
Step 25 reaches a case the sources leave open. D57 ends a closure at the first read that works as an edit's lift, uncounted, if an edit moved the departure clear of a busy time held from a feed that cannot be read and that read finds the time gone from the feed [E: prds/PRD-001-guide-calendar-sync.md]. Its words do not ask whether a later edit moved the departure back over the time [I]. Step 22 has the closure go on once D1 is back over T9, to count when T9 goes [I]. Grill session 7's lens walk settles a time that moves back over the departure by D57's read: it keeps the departure closed, and the closure goes on (D30) [E: prds/PRD-001-grill.md]; it does not say what ends that closure if the time is gone at that read [I]. At step 25 T9 goes before the first read, so D57's words give A's second count 3, and step 22's reading gives 4 [I]. This is R17.
```

After:

```text
Step 25 reached a case the sources left open: before grill session 8, D57's words gave A's second count 3 there, and step 22's reading gave 4 [I]. That was R17. Grill session 8 settled it on the second (G67): D57 ends the closure as an edit's lift only while the departure is still clear of that time, and if a later edit has moved the departure back over the time by that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked [E: prds/PRD-001-guide-calendar-sync.md]. So A's second count is 4 at step 25, as rule 14's last tester line now says [I]. Steps 26 and 27 follow session 8's lens walk: a departure moved clear, back and clear again before the read is judged as the last edit left it, so D57 ends the closure uncounted; a departure moved clear of one held busy time onto another stays closed by that one, and the closure goes on to end as rule 14 reads; a time shown free with the departure back over it ends as at step 25 [E: prds/PRD-001-grill.md].
```

Before:

```text
INV-2, INV-4, INV-5, INV-8 and INV-9 hold at every step, recomputed in RUN-2026-12-22-21, under the decisions that settled R1 to R16. INV-3 holds at every row against its identity with rule 3's choice. INV-10's identity holds at every step; at step 25 the second count is 3 or 4, and waits on R17 [I].
```

After:

```text
INV-2, INV-4, INV-5, INV-8 and INV-9 hold at every step, recomputed again in RUN-2026-12-22-24, under the decisions that settled R1 to R17. INV-3 holds at every row against its identity with rule 3's choice. INV-10 holds at every step, 25 to 27 included, against its identity with D57's condition [I].
```

#### MV-3. Terms and the counts line: the Closure term and D57's condition

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: Yes: the Closure term's end and the counts line are Sam Rivera's change to MW-2 of RUN-2026-12-22-16; every word is kept, and the condition follows them · Figure: No

The Closure term and the line on a close and the pilot counts give D57's end with no condition, and the Closure flag still names R17 as open.

Before:

```text
| Closure | One departure going from open to new bookings to closed because a busy time now overlaps it, at a read, at an edit or at the office's switch to close; it ends when a read that works finds the last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it; after an edit moves its departure clear of a busy time held from a feed that cannot be read, it ends at the first read that works, as an edit's lift, if that read finds the time clear of the departure, gone from the feed or shown free [E: prds/PRD-001-guide-calendar-sync.md] | rule 14; D26, D30, D33, D50, D53, D57, D58 | How a closure ends when an edit moves its departure back over the time before D57's read, and the time is gone at that read. R17; D57 settled R15, and D58 settled R16 |
```

After:

```text
| Closure | One departure going from open to new bookings to closed because a busy time now overlaps it, at a read, at an edit or at the office's switch to close; it ends when a read that works finds the last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it; after an edit moves its departure clear of a busy time held from a feed that cannot be read, it ends at the first read that works, as an edit's lift, if that read finds the time clear of the departure, gone from the feed or shown free, while the departure is still clear of that time; if a later edit has moved the departure back over the time by that read, it ends as a read's end when the time goes [E: prds/PRD-001-guide-calendar-sync.md] | rule 14; D26, D30, D33, D50, D53, D57, D58 | none: D57 settled R15 and, as grill session 8 amended it, R17, and D58 settled R16 |
```

Before:

```text
- **A close and the pilot counts.** The first count rises in the step a departure open to new bookings closes because a busy time now overlaps it, at a read, at an edit or at the office's switch to close, and the second at the read that finds the last busy time holding a closure with no mark gone or shown free; the closure's mark moves with them [E: prds/PRD-001-guide-calendar-sync.md]. A closure whose departure an edit moved clear while the feed could not be read ends, uncounted, at the first read that works, if that read finds the time clear of the departure, gone from the feed or shown free (D57) [E: prds/PRD-001-guide-calendar-sync.md]. Who may change it: nobody; no screen shows them.
```

After:

```text
- **A close and the pilot counts.** The first count rises in the step a departure open to new bookings closes because a busy time now overlaps it, at a read, at an edit or at the office's switch to close, and the second at the read that finds the last busy time holding a closure with no mark gone or shown free; the closure's mark moves with them [E: prds/PRD-001-guide-calendar-sync.md]. A closure whose departure an edit moved clear while the feed could not be read ends, uncounted, at the first read that works, if that read finds the time clear of the departure, gone from the feed or shown free, while the departure is still clear of that time; if a later edit has moved it back over the time by then, the closure ends as a read's end when the time goes, and counts if it was never marked (D57) [E: prds/PRD-001-guide-calendar-sync.md]. Who may change it: nobody; no screen shows them.
```

#### MV-4. Contradiction check: INV-10 against D57 changes, R17 settled

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

The row read breaks, for R17. Grill session 8 settled it; INV-10 gains D57's condition (MV-1). The words DEC-055 quotes from this row, "D57's words end the closure there as an edit's lift, uncounted", are kept word for word.

Before:

```text
| INV-10 | D57 (DEC-055) | breaks | walk steps 20, 22 and 23 hold under D57, as the row above says. Walk step 25: A moves D1 clear of T9 at 14:00 while the feed cannot be read, back over it at 14:30, and deletes T9 at 14:45; the read at 15:00 is the first that works and finds T9 gone. D57's words end the closure there as an edit's lift, uncounted [E: prds/PRD-001-guide-calendar-sync.md], so A's second count is 3; read as a closure that sits over its time when the time goes, as at step 22, it counts, and the second count is 4 [I]. The first count is 11 either way, so the identity holds; which count is right is R17 |
```

After:

```text
| INV-10 | D57 (DEC-055) | changes | walk steps 20, 22 and 23 hold under D57, as the row above says. Walk step 25: A moves D1 clear of T9 at 14:00 while the feed cannot be read, back over it at 14:30, and deletes T9 at 14:45; the read at 15:00 is the first that works and finds T9 gone. Before grill session 8, D57's words end the closure there as an edit's lift, uncounted [E: prds/PRD-001-grill.md], so A's second count is 3; read as a closure that sits over its time when the time goes, as at step 22, it counts, and the second count is 4 [I]. Grill session 8 settled it on the second: D57 now ends the closure as an edit's lift only while the departure is still clear of that time, and rule 14's last tester line counts step 25's case [E: prds/PRD-001-guide-calendar-sync.md]. INV-10's uncounted end at D57's read gains the condition, and A's second count is 4; steps 26 and 27 hold under it [I]. R17, settled by D57 |
```

#### MV-5. Pairs: INV-2 and INV-4 against rule 14, both hold

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: Yes: 364 and 946 become 366 and 944

INV-10 changed and rule 14 and D57 changed, so the pairs were recounted against every invariant. Rule 14 names a departure's start moved by an edit, which is INV-2's span, and closes to new bookings, which is INV-4's close; RUN-2026-12-22-21's recount missed both. D57 shares no term with INV-7 or INV-8. 2 pairs are added; 366 listed, 944 left out.

Before:

```text
| INV-2 | D23 (DEC-026); D57 (DEC-055) | holds | D23 reads zone-less busy times in the departure's local time, which INV-2 sets, and D57 ends a closure after an edit moves the span, as in D50's case [E: prds/PRD-001-guide-calendar-sync.md]; neither gives a span of its own [I] |
```

After:

```text
| INV-2 | D23 (DEC-026); D57 (DEC-055) | holds | D23 reads zone-less busy times in the departure's local time, which INV-2 sets, and D57 ends a closure after an edit moves the span, as in D50's case [E: prds/PRD-001-guide-calendar-sync.md]; neither gives a span of its own [I] |
| INV-2 | rule 14 | holds | rule 14's tester lines move a departure's start, and a departure back over a time by D57's read [E: prds/PRD-001-guide-calendar-sync.md]; the span each edit gives is INV-2's, and the counts give no span of their own [I] |
```

Before:

```text
| INV-4 | D28 (DEC-030); D57 (DEC-055); D58 (DEC-056) | holds | D28 counts every checkout completed after a read's, an edit's or the switch's close, and D57 and D58 count closures [E: prds/PRD-001-guide-calendar-sync.md]; D28's count is identity B's left side at each close, and no count moves a seat [I] |
```

After:

```text
| INV-4 | D28 (DEC-030); D57 (DEC-055); D58 (DEC-056) | holds | D28 counts every checkout completed after a read's, an edit's or the switch's close, and D57 and D58 count closures [E: prds/PRD-001-guide-calendar-sync.md]; D28's count is identity B's left side at each close, and no count moves a seat [I] |
| INV-4 | rule 14 | holds | rule 14 counts a closure each time a departure open to new bookings closes [E: prds/PRD-001-guide-calendar-sync.md]; a count moves no seat, and identity B reads the close the count records [I] |
```

Before:

```text
Pairs: 10 invariants against 131 items (rules 1 to 17, the eleven rows of who may change it, D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1310 pairs, 364 checked because they share a term, 946 left out because they share none; 99 of the 364 were added in RUN-2026-12-22-21, after the grade in RUN-2026-12-22-19 found pairs left out that share a term.
```

After:

```text
Pairs: 10 invariants against 131 items (rules 1 to 17, the eleven rows of who may change it, D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1310 pairs, 366 checked because they share a term, 944 left out because they share none; 99 were added in RUN-2026-12-22-21, after the grade in RUN-2026-12-22-19 found pairs left out that share a term, and 2 in RUN-2026-12-22-24, when rule 14 changed: INV-2 and INV-4 against rule 14, which that recount missed.
```

Before:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 364 pairs are listed; 946 share no term and are left out.
```

After:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 366 pairs are listed; 944 share no term and are left out.
```

#### MV-6. Story citations after the re-cut: STORY-021 holds the edit and the switch

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

The re-cut in RUN-2026-12-22-22 moved the edit and the switch from STORY-010 to STORY-021. STORY-010 no longer has E22 or E23, and AC8 now leaves the switch to STORY-021; STORY-021 AC5 and E10 close at once on the switch, and E7 opens an edited departure at once. The header names the 24 stories now read.

Before:

```text
Rows 1 to 17 hold against the identity with rule 3's choice. Rows 10 and 16, before the switch, read no because the choice in force is keep open; the identity as it stood before RUN-2026-12-22-21 left the choice out, gave yes at both, and the note that every row held was wrong there [I]. Row 11 holds because its departure's choice is close [I]. Rows 12 to 14 hold under D20, which settled R8: an edit is judged again at once against the busy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) [E: prds/PRD-001-guide-calendar-sync.md]. Row 15 holds under D50, which settled R10: the departure stays closed from 16:00 until a read works, so no seat sells on a time the broken feed may now hold busy [E: prds/PRD-001-guide-calendar-sync.md]. Rows 16 and 17 hold under D53, which settled R14: the switch closes at once, against the busy times already held [E: prds/PRD-001-guide-calendar-sync.md], whether or not the feed can be read [E: prds/PRD-001-grill.md]. STORY-010 AC8 and E23 now say the switch closes at once [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md].
```

After:

```text
Rows 1 to 17 hold against the identity with rule 3's choice. Rows 10 and 16, before the switch, read no because the choice in force is keep open; the identity as it stood before RUN-2026-12-22-21 left the choice out, gave yes at both, and the note that every row held was wrong there [I]. Row 11 holds because its departure's choice is close [I]. Rows 12 to 14 hold under D20, which settled R8: an edit is judged again at once against the busy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) [E: prds/PRD-001-guide-calendar-sync.md]. Row 15 holds under D50, which settled R10: the departure stays closed from 16:00 until a read works, so no seat sells on a time the broken feed may now hold busy [E: prds/PRD-001-guide-calendar-sync.md]. Rows 16 and 17 hold under D53, which settled R14: the switch closes at once, against the busy times already held [E: prds/PRD-001-guide-calendar-sync.md], whether or not the feed can be read [E: prds/PRD-001-grill.md]. STORY-021 AC5 and E10 say the switch closes at once [E: stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md].
```

Before:

```text
| 19 | reversed | (a fresh start, choice close) A's busy 10:00 to 11:00 is held and closes the departure; Mon 15 Mar 10:00 the office moves the start to 11:30, so it runs 11:30 to 15:30 | 0 | 0 | 0 | yes | yes: at once, before any read (rule 2, D20) | yes [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md] |
```

After:

```text
| 19 | reversed | (a fresh start, choice close) A's busy 10:00 to 11:00 is held and closes the departure; Mon 15 Mar 10:00 the office moves the start to 11:30, so it runs 11:30 to 15:30 | 0 | 0 | 0 | yes | yes: at once, before any read (rule 2, D20) | yes [E: stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md] |
```

Before:

```text
Steps 19 to 21: an edit lifts a close at once, as STORY-010 E22 has it [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md]; while the feed cannot be read, the close stays until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md], and the first read that works opens the departure if it finds the busy time clear of it [E: prds/PRD-001-grill.md]. D50 settled R10. Step 22: a switch from keep open to close over a held busy time closes at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. D53 settled R14.
```

After:

```text
Steps 19 to 21: an edit lifts a close at once, as STORY-021 E7 has it [E: stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md]; while the feed cannot be read, the close stays until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md], and the first read that works opens the departure if it finds the busy time clear of it [E: prds/PRD-001-grill.md]. D50 settled R10. Step 22: a switch from keep open to close over a held busy time closes at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. D53 settled R14.
```

Before:

```text
Also read, because the stories rest on them: STORY-001 to STORY-019, 18 of them in review on 2026-12-22, and Sam Rivera's story rulings in DEC-020, calls 2 to 36 (call 1 is superseded, call 18 is reversed by D41 and call 28 is narrowed by D30). There are no test bases yet.
```

After:

```text
Also read, because the stories rest on them: STORY-001 to STORY-024 after the re-cut in RUN-2026-12-22-22, read on 2026-12-22 with 18 in review, 5 at draft and 1 approved, and Sam Rivera's story rulings in DEC-020, calls 2 to 36 (call 1 is superseded, call 18 is reversed by D41 and call 28 is narrowed by D30). There are no test bases yet.
```

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-020-prd-001-story-rulings.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-020-prd-001-story-rulings.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md]
```

#### MV-7. Header, Result, trade-off, Baseline and check date for session 8

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: Yes: the trade-off's STORY-019 clause is Sam Rivera's change to MW-8 of RUN-2026-12-22-16; its first half is kept, and its last clause is replaced · Figure: No

The header, the Baseline and the Result line name grill sessions 1 to 7. Session 8 amended PRD-001 on Sam Rivera's yes; its grill record says Sam Rivera has not yet confirmed it, so the header says so. The trade-off still says R17's answer would add a condition, and that STORY-019 waits for its re-cut.

Before:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9) and 7 (RUN-2026-12-22-15), each confirmed by Sam Rivera, with its grill record (sessions 1 to 7, G1 to G66) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-056 behind D1 to D58, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

After:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9) and 7 (RUN-2026-12-22-15), each confirmed by Sam Rivera, and 8 (RUN-2026-12-22-23), applied on Sam Rivera's yes and not yet confirmed, with its grill record (sessions 1 to 8, G1 to G68) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-056 behind D1 to D58, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

Before:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12, and walked again in full by the doer in RUN-2026-12-22-16 against D57 and D58 and rule 14 as grill session 7 amended it, and walked again in full by the doer in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19, every identity recomputed at every step; every walk is in section 7.
```

After:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12, and walked again in full by the doer in RUN-2026-12-22-16 against D57 and D58 and rule 14 as grill session 7 amended it, and walked again in full by the doer in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19, every identity recomputed at every step, and walked again in full by the doer in RUN-2026-12-22-24 against D57 and rule 14 as grill session 8 amended them; every walk is in section 7.
```

Before:

```text
Result: R1 to R9 were settled in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25); R10, R11, R12 and R14 in session 5 (D50 to D53) and R13 in session 6 (D55), RUN-2026-12-22-9. Walked again in RUN-2026-12-22-8, when INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, and in RUN-2026-12-22-13: INV-3, INV-4 and INV-5 change for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; every walk holds under the decisions that settled R1 to R14; R15 and R16, raised there, were settled in session 7 (D57, D58, RUN-2026-12-22-15). Walked again in RUN-2026-12-22-16: INV-10 changes for D57 and D58, with its reason; every walk held under the decisions that settled R1 to R16, and no case the sources left open was found then. Walked again in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19: INV-3 changes for rule 3's choice, with its reason; every identity was recomputed at every step; and one case the sources leave open, in rule 14's counts after D57, is raised as a break for Sam Rivera, R17, in section 9.
```

After:

```text
Result: R1 to R9 were settled in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25); R10, R11, R12 and R14 in session 5 (D50 to D53) and R13 in session 6 (D55), RUN-2026-12-22-9. Walked again in RUN-2026-12-22-8, when INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, and in RUN-2026-12-22-13: INV-3, INV-4 and INV-5 change for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; every walk holds under the decisions that settled R1 to R14; R15 and R16, raised there, were settled in session 7 (D57, D58, RUN-2026-12-22-15). Walked again in RUN-2026-12-22-16: INV-10 changes for D57 and D58, with its reason; every walk held under the decisions that settled R1 to R16, and no case the sources left open was found then. Walked again in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19: INV-3 changes for rule 3's choice, with its reason; every identity was recomputed at every step; and one case the sources leave open, in rule 14's counts after D57, is raised as a break for Sam Rivera, R17, in section 9. Grill session 8 settled R17 (D57, G67, RUN-2026-12-22-23). Walked again in RUN-2026-12-22-24: INV-10 changes for D57's condition, with its reason; every identity holds at every step under the decisions that settled R1 to R17, and no case the sources leave open was found.
```

Before:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I]. R10 and R14 each added a line to PRD-001 and changed a story, as recommended (D50, D53), R11 and R12 needed a decision only (D51, D52), and R13 added lines to rules 4 and 11 (D55) [E: prds/PRD-001-guide-calendar-sync.md]. R15 and R16 each added a line to rule 14 and a tester line, as recommended (D57, D58), and STORY-019's AC1 and AC4 changed and it gained E18 to E20; it waits for its re-cut, which goes to prd-to-stories [E: prds/PRD-001-grill.md]. R17's recommended answer adds a condition to D57, to rule 14's line on it and to DEC-055 [I] |
```

After:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I]. R10 and R14 each added a line to PRD-001 and changed a story, as recommended (D50, D53), R11 and R12 needed a decision only (D51, D52), and R13 added lines to rules 4 and 11 (D55) [E: prds/PRD-001-guide-calendar-sync.md]. R15 and R16 each added a line to rule 14 and a tester line, as recommended (D57, D58), and STORY-019's AC1 and AC4 changed and it gained E18 to E20, which the re-cut in RUN-2026-12-22-22 moved to STORY-020 [I]. R17 added a condition to D57, to rule 14's line on it and its tester line and to DEC-055, as recommended (G67, G68), and STORY-020's lines on D57 wait on prd-to-stories [E: prds/PRD-001-grill.md] |
```

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 to 7 left it, with its grill record (sessions 1 to 7), D1 to D58, DEC-002, DEC-003 to DEC-056 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 to 8 left it, with its grill record (sessions 1 to 8), D1 to D58, DEC-002, DEC-003 to DEC-056 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

#### MV-8. Change log

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: Evidence, set on apply

Every change carries its line.

Before:

```text
- 2026-12-22 · R17 settled, its note and Links: R17 reads A, a read's end, counted if it was never marked, as PRD-001 D57 reads after grill session 8, G67; the Links line says DEC-055 waits for its re-grade; INV-10 step 25, its rows, the identity, the header, the Baseline and the Result line are left to the model station's next walk; S8-4 of RUN-2026-12-22-23, on Sam Rivera's yes. Evidence still 0.72.
```

After:

```text
- 2026-12-22 · R17 settled, its note and Links: R17 reads A, a read's end, counted if it was never marked, as PRD-001 D57 reads after grill session 8, G67; the Links line says DEC-055 waits for its re-grade; INV-10 step 25, its rows, the identity, the header, the Baseline and the Result line are left to the model station's next walk; S8-4 of RUN-2026-12-22-23, on Sam Rivera's yes. Evidence still 0.72.
- 2026-12-22 · Walked again in full in RUN-2026-12-22-24 against PRD-001 as grill session 8 left it: INV-10 changes for D57's condition, with its reason, in its identity, its walk identity and the D57 row; step 25 reads 4, and steps 26 and 27 walk both sides of the condition; the Closure term and the counts line carry the condition; every identity recomputed at every step; INV-2 and INV-4 against rule 14 added, 366 pairs listed and 944 left out; the story citations follow the re-cut into STORY-021; the header, Baseline, Result and trade-off name session 8; for Sam Rivera's yes. Evidence still 0.72: 319 cited, 116 inferred and 5 assumed by count.
```

#### MV-9. Track record: R17's row notes its settling decision

File: `record/track-record.md` · Sam Rivera's words: No · Figure: No

R15's and R16's rows each name the decision that settled them. R17's row still says queued.

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R17 | Break: after D50 and D57, an edit moves a departure back over a broken feed's busy time before any read works, and the time is gone at the first read that works; D57's words leave it uncounted and rule 14 counts it; recommend A, it counts, as a read's end | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-21; queued for Sam Rivera |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R17 | Break: after D50 and D57, an edit moves a departure back over a broken feed's busy time before any read works, and the time is gone at the first read that works; D57's words leave it uncounted and rule 14 counts it; recommend A, it counts, as a read's end | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-21; queued for Sam Rivera; settled by PRD-001 D57 as grill session 8 amended it (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`), the call, G67 in RUN-2026-12-22-23 |
```
