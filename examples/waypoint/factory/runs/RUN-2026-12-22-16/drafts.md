---
id: RUN-2026-12-22-16-drafts
type: run
title: MOD-001 walked in full after grill session 7, drafts
status: draft
station: model
owner: Sam Rivera
links: [MOD-001, PRD-001, PRD-001-grill, RUN-2026-12-22-13-review, RUN-2026-12-22-15-review-2, DEC-048, DEC-049, DEC-050, DEC-051, DEC-052, DEC-053, DEC-054, DEC-055, DEC-056]
sources: [models/MOD-001-departure-availability.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-056-a-switch-to-close-starts-a-closure.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/sam-review-2.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 walked in full after grill session 7, drafts

Grill session 7 (RUN-2026-12-22-15) settled MOD-001's R15 and R16 as D57 and D58, amended rule 14, and sent the model back for a full walk. This file drafts what that walk changes: every invariant read against D57, D58 and rule 14, and each identity against every step of its walk, INV-10 steps 20 and 21 included. The walk finds no new break. It changes INV-10, settles steps 20 and 21, adds steps 22 to 24, and asks one change to the rows session 7 settled: R15's and R16's caps name DEC-055 and DEC-056.

Each before below was matched exactly once in the real MOD-001 on 2026-12-22. MW-1 to MW-9 were applied in order to a copy of the workspace; MW-20 was applied on a second copy, with DEC-030 and DEC-048 to DEC-056 set to graded pass. The checks and the label audit are in `audit.md`. Nothing in the real MOD-001 was changed.

Apply in the order listed. MW-20 carries MF-20 of RUN-2026-12-22-13 and widens it to DEC-055 and DEC-056; it waits until each passes its own grade and DEC-030 its re-grade, and its change log line takes the date it is applied.

| File | Items | Edits |
|---|---|---|
| `models/MOD-001-departure-availability.md` | MW-1 to MW-9 | 32 |
| `models/MOD-001-departure-availability.md`, after the grades | MW-20 | 3 |

1 file, 10 items, 35 edits, counted by command from this file's Before blocks.

## The items

#### MW-1. Header: PRD-001 as session 7 left it, walks, pairs, result and links

File: `models/MOD-001-departure-availability.md` · From: grill session 7, "Not settled here"; RUN-2026-12-22-15

The header modelled PRD-001 as sessions 5 and 6 left it, with D1 to D56 and 129 items, and the Result line still named R15 and R16 as open breaks. Grill session 7 added D57 and D58 and amended rule 14, and sent the model back for a full walk.

Edit 1 of 5.

Before:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9, each confirmed by Sam Rivera), with its grill record (sessions 1 to 6, G1 to G63) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-054 behind D1 to D56, and RISK-001. DEC-048 to DEC-054 are at draft until their grade. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

After:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9) and 7 (RUN-2026-12-22-15), each confirmed by Sam Rivera, with its grill record (sessions 1 to 7, G1 to G66) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-056 behind D1 to D58, and RISK-001. DEC-048 to DEC-056 are at draft until their grade. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

Edit 2 of 5.

Before:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-047 are in links, with RISK-001. Each passed its own grade, but DEC-030 is back at graded none until its re-grade, since DEC-052's switch joined its count in RUN-2026-12-22-9. DEC-048 to DEC-054, which the rows and walks cite for D50 to D56, and DEC-055 and DEC-056, which rows R15 and R16 cite for D57 and D58, are at draft, graded none; each joins links once it passes its own grade, as Sam Rivera agreed for DEC-048 to DEC-051 in RUN-2026-12-22-9.
```

After:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-047 are in links, with RISK-001. Each passed its own grade, but DEC-030 is back at graded none until its re-grade, since DEC-052's switch joined its count in RUN-2026-12-22-9. DEC-048 to DEC-054, which the rows and walks cite for D50 to D56, and DEC-055 and DEC-056, which rows R15 and R16 and the INV-10 walk cite for D57 and D58, are at draft, graded none; each joins links once it passes its own grade, as Sam Rivera agreed for DEC-048 to DEC-051 in RUN-2026-12-22-9.
```

Edit 3 of 5.

Before:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12; every walk is in section 7.
```

After:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12, and walked again in full by the doer in RUN-2026-12-22-16 against D57 and D58 and rule 14 as grill session 7 amended it; every walk is in section 7.
```

Edit 4 of 5.

Before:

```text
Pairs: 10 invariants against 129 items (rules 1 to 17, the eleven rows of who may change it, D1 to D56 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1290 pairs, 257 checked because they share a term, 1033 left out because they share none.
```

After:

```text
Pairs: 10 invariants against 131 items (rules 1 to 17, the eleven rows of who may change it, D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1310 pairs, 265 checked because they share a term, 1045 left out because they share none.
```

Edit 5 of 5.

Before:

```text
Result: R1 to R9 were settled in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25); R10, R11, R12 and R14 in session 5 (D50 to D53) and R13 in session 6 (D55), RUN-2026-12-22-9. Walked again in RUN-2026-12-22-8, when INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, and in RUN-2026-12-22-13: INV-3, INV-4 and INV-5 change for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; every walk holds under the decisions that settled R1 to R14; two cases the sources leave open, both in rule 14's counts, are raised as breaks for Sam Rivera, R15 and R16, in section 9.
```

After:

```text
Result: R1 to R9 were settled in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25); R10, R11, R12 and R14 in session 5 (D50 to D53) and R13 in session 6 (D55), RUN-2026-12-22-9. Walked again in RUN-2026-12-22-8, when INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, and in RUN-2026-12-22-13: INV-3, INV-4 and INV-5 change for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; every walk holds under the decisions that settled R1 to R14; R15 and R16, raised there, were settled in session 7 (D57, D58, RUN-2026-12-22-15). Walked again in RUN-2026-12-22-16: INV-10 changes for D57 and D58, with its reason; every walk holds under the decisions that settled R1 to R16, and no case the sources leave open remains.
```

#### MW-2. Terms and things that change together: the switch counts, and D57's end

File: `models/MOD-001-departure-availability.md` · From: D57, D58; rule 14

The Closure term still asked R15 and R16, and the term and the counts line named a closure at a read or an edit only. D58 adds the office's switch to close, and D57 an end at the first read that works.

Edit 1 of 3.

Before:

```text
| Pilot counts | Per pilot guide: the closures their busy times make, one each time a departure open to new bookings closes, however many busy times close it at once, and the closures from tentative times that never firmed up; no times [E: prds/PRD-001-guide-calendar-sync.md] | rule 14, D26, D30, D31, D51 | none: D26 to D32 settled R5 and R9; a closure two pilot guides' busy times make joins each one's first count, with one mark (D51), which settled R11 |
```

After:

```text
| Pilot counts | Per pilot guide: the closures their busy times make, one each time a departure open to new bookings closes, however many busy times close it at once, and the closures from tentative times that never firmed up; no times [E: prds/PRD-001-guide-calendar-sync.md] | rule 14, D26, D30, D31, D51, D57, D58 | none: D26 to D32 settled R5 and R9; a closure two pilot guides' busy times make joins each one's first count, with one mark (D51), which settled R11; the office's switch to close counts (D58), which settled R16 |
```

Edit 2 of 3.

Before:

```text
| Closure | One departure going from open to new bookings to closed because a busy time now overlaps it, at a read or at an edit; it ends when a read that works finds the last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it [E: prds/PRD-001-guide-calendar-sync.md] | rule 14; D26, D30, D33, D50, D53 | How a closure ends when D50 keeps its departure closed after an edit. R15. Whether a switch's close starts one. R16 |
```

After:

```text
| Closure | One departure going from open to new bookings to closed because a busy time now overlaps it, at a read, at an edit or at the office's switch to close; it ends when a read that works finds the last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it; after an edit moves its departure clear of a busy time held from a feed that cannot be read, it ends at the first read that works, as an edit's lift [E: prds/PRD-001-guide-calendar-sync.md] | rule 14; D26, D30, D33, D50, D53, D57, D58 | none: D57 settled R15, and D58 settled R16 |
```

Edit 3 of 3.

Before:

```text
- **A close and the pilot counts.** The first count rises in the step a departure open to new bookings closes because a busy time now overlaps it, at a read or at an edit, and the second at the read that finds the last busy time holding a closure with no mark gone or shown free; the closure's mark moves with them [E: prds/PRD-001-guide-calendar-sync.md]. Who may change it: nobody; no screen shows them.
```

After:

```text
- **A close and the pilot counts.** The first count rises in the step a departure open to new bookings closes because a busy time now overlaps it, at a read, at an edit or at the office's switch to close, and the second at the read that finds the last busy time holding a closure with no mark gone or shown free; the closure's mark moves with them [E: prds/PRD-001-guide-calendar-sync.md]. A closure whose departure an edit moved clear while the feed could not be read ends, uncounted, at the first read that works (D57) [E: prds/PRD-001-guide-calendar-sync.md]. Who may change it: nobody; no screen shows them.
```

#### MW-3. INV-10, changed: the switch counts, and D57's end

File: `models/MOD-001-departure-availability.md` · From: D57, D58; INV-10 steps 20 to 24

INV-10's identity counted a closure at a read or an edit, and listed four routes that end a closure uncounted. Under D58 the office's switch to close is a closure too, and under D57 a closure whose lift D50 held back ends uncounted at the first read that works. Walk steps 20 and 21 give 3 and 2 under the new rules, where the identity gave two values each.

Edit 1 of 2.

Before:

```text
Identity: 0 <= second count <= first count; first count + 1 when a departure open to new bookings closes because one or more of that guide's busy times now overlap it, at a read or at an edit; a busy time that moves but still overlaps adds nothing; second count + 1 at the read that works and finds the last busy time holding a closure gone or shown free, if the closure's mark was never set; the mark is set once a busy time not marked tentative, or one that firmed up, holds the closure; a closure ended by removal, a leaving, an untie or an edit's lift adds nothing.
```

After:

```text
Identity: 0 <= second count <= first count; first count + 1 when a departure open to new bookings closes because one or more of that guide's busy times now overlap it, at a read, at an edit or at the office's switch to close; a busy time that moves but still overlaps adds nothing; second count + 1 at the read that works and finds the last busy time holding a closure gone or shown free, if the closure's mark was never set; the mark is set once a busy time not marked tentative, or one that firmed up, holds the closure; a closure ended by removal, a leaving, an untie or an edit's lift adds nothing, and so does one that ends at the first read to work since an edit left its departure clear of its busy time while the feed could not be read.
```

Edit 2 of 2.

Before:

```text
Source: PRD-001 rule 14; D7, D8, D20, D26, D30, D31, D32, D33, D51; DEC-020 call 28, as D30 narrows it.
```

After:

```text
Source: PRD-001 rule 14; D7, D8, D20, D26, D30, D31, D32, D33, D51, D53, D57, D58; DEC-020 call 28, as D30 narrows it.
```

#### MW-4. Events: the switch's close counts, and an edit's wait ends uncounted

File: `models/MOD-001-departure-availability.md` · From: D57, D58

The Office's choice set and Departure edited rows name what each moves; D58 adds the counts to the switch, and D57 the end of a closure whose lift waits for a read.

Edit 1 of 2.

Before:

```text
| Office's choice set | The office chooses close or keep open | Closes; a choice set while a busy time holds the departure closed is kept and the office told (D25); a switch from keep open to close over a held busy time closes at once (D53), and a checkout under way completes (D54) [E: prds/PRD-001-guide-calendar-sync.md] | INV-3, INV-4, INV-5, INV-6, INV-10 |
```

After:

```text
| Office's choice set | The office chooses close or keep open | Closes; a choice set while a busy time holds the departure closed is kept and the office told (D25); a switch from keep open to close over a held busy time closes at once (D53), and a checkout under way completes (D54); the switch's close is a closure in the counts (D58) [E: prds/PRD-001-guide-calendar-sync.md] | INV-3, INV-4, INV-5, INV-6, INV-10 |
```

Edit 2 of 2.

Before:

```text
| Departure edited | Whoever edits a departure changes its date, start time, length or meeting point | Span, overlap, closes and lifts, at once (D20), but a close held from a feed that cannot be read stays until a read works (D50); a checkout under way completes (D34); the counts (D33) [E: prds/PRD-001-guide-calendar-sync.md] | INV-2, INV-3, INV-4, INV-5, INV-6, INV-10 |
```

After:

```text
| Departure edited | Whoever edits a departure changes its date, start time, length or meeting point | Span, overlap, closes and lifts, at once (D20), but a close held from a feed that cannot be read stays until a read works (D50); a checkout under way completes (D34); the counts (D33), and a closure whose lift waits for a read ends uncounted at it (D57) [E: prds/PRD-001-guide-calendar-sync.md] | INV-2, INV-3, INV-4, INV-5, INV-6, INV-10 |
```

#### MW-5. Walk INV-10: steps 20 and 21 settled; steps 22 to 24 walk D57 and D58

File: `models/MOD-001-departure-availability.md` · From: D57, D58; grill session 7 and its lens walk

Steps 20 and 21 still walked R15 and R16 as undecided. Steps 22 to 24 walk the windows D57 and D58 open: an edit back before the read, a time gone before the read (G66), and a switch while the feed cannot be read.

Edit 1 of 6.

Before:

```text
Identity: 0 <= second <= first; first + 1 when a departure open to new bookings closes because one or more of the guide's busy times now overlap it, at a read or an edit; second + 1 when a read that works finds the last busy time holding a closure with no mark gone or shown free. Pilot guide A, solo; departures D1 Sat 15 May 2027 09:00 to 13:00 and D2 10:30 to 12:00, as STORY-019 E3 [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md].
```

After:

```text
Identity: 0 <= second <= first; first + 1 when a departure open to new bookings closes because one or more of the guide's busy times now overlap it, at a read, an edit or the office's switch to close; second + 1 when a read that works finds the last busy time holding a closure with no mark gone or shown free, unless it is the first read to work since an edit left the departure clear of that time while the feed could not be read. Pilot guide A, solo; departures D1 Sat 15 May 2027 09:00 to 13:00 and D2 10:30 to 12:00, as STORY-019 E3 [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md].
```

Edit 2 of 6.

Before:

```text
| 20 | person changes | (from step 15) Thu 13 May, tentative T9 11:00 to 12:00 closes D1 at a read that works; A's feed cannot be read from 13:00; at 14:00 A moves D1's start to 13:00, so D1 runs 13:00 to 17:00, clear of T9, and stays closed (D50); at 15:00 a read works and finds T9 still tentative, clear of D1, which opens | 11 | 3 or 4 | holds either way | the second count is **undecided**: R15 |
```

After:

```text
| 20 | person changes | (from step 15) Thu 13 May, tentative T9 11:00 to 12:00 closes D1 at a read that works; A's feed cannot be read from 13:00; at 14:00 A moves D1's start to 13:00, so D1 runs 13:00 to 17:00, clear of T9, and stays closed (D50); at 15:00 a read works and finds T9 still tentative, clear of D1, which opens; the closure ends at that read as an edit's lift, and its mark goes | 11 | 3 | 3 <= 11 | yes (D57) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 3 of 6.

Before:

```text
| 21 | person changes | (from step 17) E's outfitter departure D6, set keep open; E's tentative T10 is read and overlaps it, so it stays open; the office switches D6 to close, and it closes at once (D53); later T10 goes at a read that works | E 1 or 2 | E 0 or 1 | holds either way | the counts are **undecided**: R16 |
```

After:

```text
| 21 | person changes | (from step 17) E's outfitter departure D6, set keep open; E's tentative T10 is read and overlaps it, so it stays open; the office switches D6 to close, and it closes at once (D53); later T10 goes at a read that works | E 2 | E 1 | 1 <= 2 | yes: the switch's close is a closure, and it counts when T10 goes, as it was never marked (D58) [E: prds/PRD-001-guide-calendar-sync.md] |
| 22 | reversed | (from step 20, before 15:00) At 14:30, while the feed still cannot be read, A moves D1's start back to 08:30, so D1 runs 08:30 to 12:30, over T9 again; at 15:00 a read works and finds T9 still tentative, over D1; later A deletes T9 and a read works | 11 | 4 | 4 <= 11 | yes: D1 never opened, so the edit back starts no closure, and the first goes on and counts when T9 goes [E: prds/PRD-001-guide-calendar-sync.md] |
| 23 | reversed | (from step 20, before 15:00) At 14:30 A deletes T9 while the feed cannot be read; at 15:00 a read works and finds T9 gone; D1 opens | 11 | 3 | 3 <= 11 | yes: the closure ends at that read as an edit's lift, uncounted (D57, G66) [E: prds/PRD-001-guide-calendar-sync.md] |
| 24 | halfway | (as step 21) E's feed cannot be read when the office switches D6 to close; D6 closes at once against T10, already held; later a read works and finds T10 gone | E 2 | E 1 | 1 <= 2 | yes: the switch's close counts, and the closure ends only at a read that works (rule 6) [E: prds/PRD-001-grill.md] |
```

Edit 4 of 6.

Before:

```text
Step 20 reaches a case the sources leave open. Rule 14 ends a closure when a read that works finds the last busy time holding it gone from the feed or shown free, and ends one uncounted when an edit lifts its close (D33) [E: prds/PRD-001-guide-calendar-sync.md]. Under D50 the edit does not lift the close [E: prds/PRD-001-guide-calendar-sync.md], and the read at 15:00 opens D1, as the first read that works opens a departure D50 kept closed if it finds the busy time clear [E: prds/PRD-001-grill.md], while T9 is still in the feed, tentative and not free [I]. Neither of rule 14's ends names this one, so A's second count is 3 if it ends as an edit's lift and 4 if as a read's end with no mark [I]. This is R15.
```

After:

```text
Step 20 follows D57: when an edit moves a departure clear of a busy time held from a feed that cannot be read, the closure ends at the first read that works as an edit's lift, uncounted, and its mark goes, whether that read finds the time still in the feed and clear of the departure, or gone from the feed or shown free [E: prds/PRD-001-guide-calendar-sync.md]. Before D57, rule 14 named neither end, and A's second count is 3 if it ends as an edit's lift and 4 if as a read's end with no mark [I]. That was R15, and D57 settled it on the first, so A's second count stays 3 at step 20, and at step 23, where T9 went before the read [I].
```

Edit 5 of 6.

Before:

```text
Step 21 reaches another. Rule 14 counts a closure each time a departure open to new bookings closes because a busy time now overlaps it [E: prds/PRD-001-guide-calendar-sync.md]. A switch to close (D53) closes a departure that T10 already overlapped while it was kept open, and rule 14 does not say whether that close is a closure: E's first count is 2 if so and 1 if not, and E's second count 1 or 0 when T10 goes unmarked [I]. This is R16.
```

After:

```text
Step 21 follows D58: the office's switch from keep open to close over a held busy time is a closure in rule 14's counts, and it ends, and counts, as any other [E: prds/PRD-001-guide-calendar-sync.md]. Before D58, rule 14 did not say whether a switch's close is a closure: E's first count is 2 if so and 1 if not [I]. That was R16, and D58 settled it on the first, so E's first count is 2, and the second 1 when T10 goes unmarked [I]. Step 24 follows session 7's lens walk: a switch while the feed cannot be read closes against the busy times already held and is counted, and the closure ends only at a read that works [E: prds/PRD-001-grill.md].

Step 22 reaches a window session 7 did not walk: an edit back over the time before any read works. Rule 14 counts a closure each time a departure open to new bookings closes [E: prds/PRD-001-guide-calendar-sync.md]. Under D50, D1 never opened, so the edit back closes nothing new and the first closure goes on, with no mark, to count when T9 goes [I]. It is the case the lens walk settles for a time that moves back over the departure by D57's read (D30) [E: prds/PRD-001-grill.md], with the departure moving in place of the time [I].
```

Edit 6 of 6.

Before:

```text
INV-2, INV-8 and INV-9 held in every window walked. INV-3, INV-4, INV-5 and INV-10 hold where R1 to R14 reached, under the decisions that settled them. Two cases the sources leave open remain, both in rule 14's counts: INV-10 steps 20 and 21 (R15, R16) [I].
```

After:

```text
INV-2, INV-8 and INV-9 held in every window walked. INV-3, INV-4, INV-5 and INV-10 hold in every window walked, under the decisions that settled R1 to R16. No case the sources leave open remains [I].
```

#### MW-6. Contradiction check: D57 and D58, two breaks settled

File: `models/MOD-001-departure-availability.md` · From: the skill's step 6; D57, D58

Two INV-10 rows still read breaks for R15 and R16, and no row paired an invariant with D57 or D58. Each pair that shares a term now has its verdict.

Edit 1 of 8.

Before:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D56 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 257 pairs are listed; 1033 share no term and are left out.
```

After:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 265 pairs are listed; 1045 share no term and are left out.
```

Edit 2 of 8.

Before:

```text
| INV-1 | rule 17; D51 (DEC-049); D55 (DEC-053); D56 (DEC-054) | holds | D51's one mark is the mark rule 14 already keeps (D31), D55 stores nothing new, and D56's told mark on a held seat is new stored data [E: prds/PRD-001-grill.md]; the office sets that mark, with the date, and no feed gives it, so what INV-1 keeps from a feed is unchanged [I] |
```

After:

```text
| INV-1 | rule 17; D51 (DEC-049); D55 (DEC-053); D56 (DEC-054); D57 (DEC-055); D58 (DEC-056) | holds | D51's one mark is the mark rule 14 already keeps (D31), D55 stores nothing new, and D56's told mark on a held seat is new stored data [E: prds/PRD-001-grill.md]; D57 and D58 store nothing new [E: prds/PRD-001-grill.md]; the office sets that mark, with the date, and no feed gives it, so what INV-1 keeps from a feed is unchanged [I] |
```

Edit 3 of 8.

Before:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6; W3; D25 (DEC-028); D53 (DEC-051) | changes | walk rows 10 and 11 hold: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md]. Walk rows 16 and 17: a switch from keep open to close while a held busy time overlaps the departure closes it at once, as an edit does (D53) [E: prds/PRD-001-guide-calendar-sync.md]; at the next read, 1 seat could have sold in between [I]. INV-3 gains the switch. R14, settled by D53 |
```

After:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6; W3; D25 (DEC-028); D53 (DEC-051); D58 (DEC-056) | changes | walk rows 10 and 11 hold: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md]. Walk rows 16 and 17: a switch from keep open to close while a held busy time overlaps the departure closes it at once, as an edit does (D53) [E: prds/PRD-001-guide-calendar-sync.md]; at the next read, 1 seat could have sold in between [I]. INV-3 gains the switch. R14, settled by D53. D58 counts the switch's close in rule 14 [E: prds/PRD-001-guide-calendar-sync.md] and moves no close [I] |
```

Edit 4 of 8.

Before:

```text
| INV-5 | rule 3; W3; D25 (DEC-028); D53 (DEC-051) | changes | walk step 5: the keep open set at step 3 is kept and applies from the next busy time, so the new busy time gives B = 0 and the departure open [E: prds/PRD-001-guide-calendar-sync.md]. R6, settled by D25. Walk step 22: a switch to close over the held busy time gives B = 1 at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. B's judging gains the switch. R14, settled by D53 |
```

After:

```text
| INV-5 | rule 3; W3; D25 (DEC-028); D53 (DEC-051); D58 (DEC-056) | changes | walk step 5: the keep open set at step 3 is kept and applies from the next busy time, so the new busy time gives B = 0 and the departure open [E: prds/PRD-001-guide-calendar-sync.md]. R6, settled by D25. Walk step 22: a switch to close over the held busy time gives B = 1 at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. B's judging gains the switch. R14, settled by D53. D58 counts that close and moves no B [I] |
```

Edit 5 of 8.

Before:

```text
| INV-5 | rule 6; D10 (DEC-011); call 4; call 17; call 22; call 36; D50 (DEC-048) | changes | walk step 6 holds: a failed read keeps B = 1 [E: prds/PRD-001-guide-calendar-sync.md]; untying a broken feed deletes its times, and the words shown on a refused reopen move no close [E: decisions/DEC-020-prd-001-story-rulings.md]. Walk steps 20 and 21: an edit clear of a busy time held from a feed that cannot be read keeps B = 1 until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md], and the first read that works gives B = 0 [E: prds/PRD-001-grill.md]. B's judging at an edit gains D50's exception. R10, settled by D50 |
```

After:

```text
| INV-5 | rule 6; D10 (DEC-011); call 4; call 17; call 22; call 36; D50 (DEC-048); D57 (DEC-055) | changes | walk step 6 holds: a failed read keeps B = 1 [E: prds/PRD-001-guide-calendar-sync.md]; untying a broken feed deletes its times, and the words shown on a refused reopen move no close [E: decisions/DEC-020-prd-001-story-rulings.md]. Walk steps 20 and 21: an edit clear of a busy time held from a feed that cannot be read keeps B = 1 until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md], and the first read that works gives B = 0 [E: prds/PRD-001-grill.md]. B's judging at an edit gains D50's exception. R10, settled by D50. At that read the closure ends uncounted (D57) [E: prds/PRD-001-guide-calendar-sync.md], and B = 0 as before [I] |
```

Edit 6 of 8.

Before:

```text
| INV-6 | rule 2; D20 (DEC-023); D50 (DEC-048) | changes | an edit that moves the departure clear of a busy time lifts its close at once [E: prds/PRD-001-guide-calendar-sync.md]; the edit leaves the feed as it was, so the time still reads busy there [I]; once the time no longer overlaps the departure, rule 5 no longer holds it [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. INV-6 gains the overlap. D50 keeps closed a departure an edit moves clear of a busy time held from a feed that cannot be read [E: prds/PRD-001-guide-calendar-sync.md]; that adds a close, not a reopen, so INV-6 holds under it [I] |
```

After:

```text
| INV-6 | rule 2; D20 (DEC-023); D50 (DEC-048); D57 (DEC-055) | changes | an edit that moves the departure clear of a busy time lifts its close at once [E: prds/PRD-001-guide-calendar-sync.md]; the edit leaves the feed as it was, so the time still reads busy there [I]; once the time no longer overlaps the departure, rule 5 no longer holds it [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. INV-6 gains the overlap. D50 keeps closed a departure an edit moves clear of a busy time held from a feed that cannot be read [E: prds/PRD-001-guide-calendar-sync.md]; that adds a close, not a reopen, so INV-6 holds under it [I]. D57 ends the closure at the read that opens the departure, with the time still in the feed but clear of it [E: prds/PRD-001-guide-calendar-sync.md], so nobody reopens a departure a busy time still overlaps [I] |
```

Edit 7 of 8.

Before:

```text
| INV-10 | rule 2; D20 (DEC-023); D50 (DEC-048) | breaks | walk steps 12 to 14: an edit that closes an open departure adds 1 to the first count, an edit's lift ends the closure uncounted, and an edit back onto the time starts a new closure with a fresh mark [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. Walk step 20: under D50 the edit does not lift the close, and the read that opens D1 finds T9 neither gone nor free, so neither of rule 14's ends names it; A's second count is 3 or 4 [I]. R15 |
```

After:

```text
| INV-10 | rule 2; D20 (DEC-023); D50 (DEC-048); D57 (DEC-055) | changes | walk steps 12 to 14: an edit that closes an open departure adds 1 to the first count, an edit's lift ends the closure uncounted, and an edit back onto the time starts a new closure with a fresh mark [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. Walk steps 20, 22 and 23: under D50 the edit does not lift the close, and the closure ends at the first read that works as an edit's lift, uncounted, whether T9 is then still in the feed or gone (D57) [E: prds/PRD-001-guide-calendar-sync.md]; an edit back before that read starts no closure, as D1 never opened [I]. INV-10's uncounted ends gain D57's. R15, settled by D57 |
```

Edit 8 of 8.

Before:

```text
| INV-10 | D53 (DEC-051) | breaks | walk step 21: a switch to close closes a departure a tentative time already overlapped while it was kept open (D53) [E: prds/PRD-001-guide-calendar-sync.md]; rule 14 counts a closure when a departure open to new bookings closes because a busy time now overlaps it, and does not say whether a switch's close is one; E's first count is 1 or 2 [I]. R16 |
```

After:

```text
| INV-10 | D53 (DEC-051); D58 (DEC-056) | changes | walk step 21: a switch to close closes a departure a tentative time already overlapped while it was kept open (D53) [E: prds/PRD-001-guide-calendar-sync.md]; the switch's close is a closure in rule 14's counts, and it ends and counts as any other (D58) [E: prds/PRD-001-guide-calendar-sync.md]; E's first count is 2 [I]. INV-10's first count gains the switch. R16, settled by D58 |
```

#### MW-7. Reconciliation: R15 and R16 caps name DEC-055 and DEC-056; the note under the table

File: `models/MOD-001-departure-availability.md` · From: the skill's step 8; Sam Rivera's change to MF-16 in RUN-2026-12-22-13

R15 and R16 are settled by DEC-055 (0.5) and DEC-056 (0.4), but their recommendation cells and movers name only the decisions they read, not the ones that settled them. Each figure is within its cap. At R13, Sam Rivera asked that the mover name the settling decision too: "A Q13 yes raises DEC-053's own figure first, so the mover should name both." The note under the table said the walks wait on this walk.

Edit 1 of 3.

Before:

```text
| R15 | break | INV-10 against rule 14, D33 and D50: a closure whose departure an edit moved clear of a broken feed's busy time | When D50 keeps a departure closed after an edit moves it clear of a busy time held from a feed that cannot be read, and the first read that works opens it while that busy time is still in the feed, how does the closure end in rule 14's counts? | A: as an edit's lift (D33): it ends uncounted and its mark goes; gives up a second count for a tentative time that may later come to nothing. B: as a read's end: the second count goes up by one if no mark was set; gives up D7's meaning, as the tentative time did not come to nothing, the departure moved. C: the closure lasts until the busy time leaves the feed or reads free, though the departure is open; gives up rule 14's tie between a closure and a closed departure | A: D33 leaves a closure uncounted when an edit ends it, because the departure moved while the tentative time stayed in the feed, and rule 14 leaves uncounted every closure that ends for a reason other than the time going [E: prds/PRD-001-guide-calendar-sync.md]; D50 only delays the lift [I]; cost: rule 14's line on an edit's lift gains D50's case | settled | A: it ends as an edit's lift (D33), uncounted, and its mark goes, as recommended (PRD-001 D57, `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`); A's second count in step 20 is 3. Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`, recorded in PRD-001's grill session 7, G64 | Sam Rivera | 2027-02-26 | real: medium (0.5), needs a broken feed, a tentative time and an edit on one pilot guide's departure in one window; recommendation holds: medium (0.5), no higher than DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests; the week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow |
```

After:

```text
| R15 | break | INV-10 against rule 14, D33 and D50: a closure whose departure an edit moved clear of a broken feed's busy time | When D50 keeps a departure closed after an edit moves it clear of a busy time held from a feed that cannot be read, and the first read that works opens it while that busy time is still in the feed, how does the closure end in rule 14's counts? | A: as an edit's lift (D33): it ends uncounted and its mark goes; gives up a second count for a tentative time that may later come to nothing. B: as a read's end: the second count goes up by one if no mark was set; gives up D7's meaning, as the tentative time did not come to nothing, the departure moved. C: the closure lasts until the busy time leaves the feed or reads free, though the departure is open; gives up rule 14's tie between a closure and a closed departure | A: D33 leaves a closure uncounted when an edit ends it, because the departure moved while the tentative time stayed in the feed, and rule 14 leaves uncounted every closure that ends for a reason other than the time going [E: prds/PRD-001-guide-calendar-sync.md]; D50 only delays the lift [I]; cost: rule 14's line on an edit's lift gains D50's case | settled | A: it ends as an edit's lift (D33), uncounted, and its mark goes, as recommended (PRD-001 D57, `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`); A's second count in step 20 is 3. Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`, recorded in PRD-001's grill session 7, G64 | Sam Rivera | 2027-02-26 | real: medium (0.5), needs a broken feed, a tentative time and an edit on one pilot guide's departure in one window; recommendation holds: medium (0.5), no higher than DEC-055 (0.5), which settled it, DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests; the week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow |
```

Edit 2 of 3.

Before:

```text
| R16 | break | INV-10 against rule 14 and D53: a switch to close over a held tentative time | When the office switches a departure from keep open to close while a held tentative time overlaps it (D53), does that close start a closure in the pilot guide's counts? | A: yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it; gives up a count that measures only what the busy time did, since the office's choice closed it. B: no, only a read or an edit starts a closure; gives up a count of a departure a tentative time kept closed, which can still come to nothing | A: the departure goes from open to closed with a busy time over it, as D26 counts a closure, and a tentative time that comes to nothing still closed it for nothing [I]; cost: rule 14 gains a word for the switch, and STORY-019 an example | settled | A: yes, the switch's close is a closure, as rule 14's first sentence reads, as recommended (PRD-001 D58, `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`); E's first count in step 21 is 2. Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`, recorded in PRD-001's grill session 7, G65 | Sam Rivera | 2027-02-26 | real: medium (0.5), rule 14's words reach it but were written before D53; recommendation holds: low (0.4), no higher than DEC-051 (0.4), whose switch it counts, with DEC-029 (0.5), whose one closure per departure it applies, above it; the week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows |
```

After:

```text
| R16 | break | INV-10 against rule 14 and D53: a switch to close over a held tentative time | When the office switches a departure from keep open to close while a held tentative time overlaps it (D53), does that close start a closure in the pilot guide's counts? | A: yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it; gives up a count that measures only what the busy time did, since the office's choice closed it. B: no, only a read or an edit starts a closure; gives up a count of a departure a tentative time kept closed, which can still come to nothing | A: the departure goes from open to closed with a busy time over it, as D26 counts a closure, and a tentative time that comes to nothing still closed it for nothing [I]; cost: rule 14 gains a word for the switch, and STORY-019 an example | settled | A: yes, the switch's close is a closure, as rule 14's first sentence reads, as recommended (PRD-001 D58, `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`); E's first count in step 21 is 2. Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`, recorded in PRD-001's grill session 7, G65 | Sam Rivera | 2027-02-26 | real: medium (0.5), rule 14's words reach it but were written before D53; recommendation holds: low (0.4), no higher than DEC-056 (0.4), which settled it, or DEC-051 (0.4), whose switch it counts, with DEC-029 (0.5), whose one closure per departure it applies, above it; the week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-056 and DEC-051 allow |
```

Edit 3 of 3.

Before:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8; R10, R11, R12 and R14 were settled in grill session 5 and R13 in session 6 (RUN-2026-12-22-9), and each row cites its D-entry. R15 and R16 were raised in RUN-2026-12-22-13, when the model was walked again against PRD-001 as sessions 5 and 6 left it; Sam Rivera answered both in RUN-2026-12-22-13, grill session 7 settled them (RUN-2026-12-22-15), and each row cites its D-entry; the walks that raised them wait on the model station's next walk.
```

After:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8; R10, R11, R12 and R14 were settled in grill session 5 and R13 in session 6 (RUN-2026-12-22-9), and each row cites its D-entry. R15 and R16 were raised in RUN-2026-12-22-13, when the model was walked again against PRD-001 as sessions 5 and 6 left it; Sam Rivera answered both in RUN-2026-12-22-13, grill session 7 settled them (RUN-2026-12-22-15), and each row cites its D-entry; the walks that raised them were walked again in RUN-2026-12-22-16 and hold under D57 and D58.
```

#### MW-8. Output contract: baseline and trade-off

File: `models/MOD-001-departure-availability.md` · From: the output contract

The Baseline said the walk read PRD-001 before session 7; it now reads it as session 7 left it. The trade-off still read R15 and R16 as recommendations.

Edit 1 of 2.

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 and 6 left it, before grill session 7 added D57 and D58, which the model station's next walk models, with its grill record (sessions 1 to 6), D1 to D56, DEC-002, DEC-003 to DEC-054 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 to 7 left it, with its grill record (sessions 1 to 7), D1 to D58, DEC-002, DEC-003 to DEC-056 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

Edit 2 of 2.

Before:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I]. R10 and R14 each added a line to PRD-001 and changed a story, as recommended (D50, D53), R11 and R12 needed a decision only (D51, D52), and R13 added lines to rules 4 and 11 (D55) [E: prds/PRD-001-guide-calendar-sync.md]. Of R15 and R16, the recommended answer to R15 adds a line to rule 14, and R16's a word to rule 14 and an example to STORY-019 [I] |
```

After:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I]. R10 and R14 each added a line to PRD-001 and changed a story, as recommended (D50, D53), R11 and R12 needed a decision only (D51, D52), and R13 added lines to rules 4 and 11 (D55) [E: prds/PRD-001-guide-calendar-sync.md]. R15 and R16 each added a line to rule 14 and a tester line, as recommended (D57, D58), and STORY-019 gained AC1, AC4 and E18 to E20 and waits for its re-cut, which goes to prd-to-stories [E: prds/PRD-001-grill.md] |
```

#### MW-9. Change log: the walk after session 7

File: `models/MOD-001-departure-availability.md` · From: the format

Every change carries its line.

Before:

```text
- 2026-12-22 · Output contract, Baseline: it says the walk read PRD-001 as grill sessions 5 and 6 left it, before grill session 7 added D57 and D58, which the model station's next walk models; S7-10 of RUN-2026-12-22-15, on Sam Rivera's change to S7-10, applied in Sam Rivera's words. Evidence still 0.77.
```

After:

```text
- 2026-12-22 · Output contract, Baseline: it says the walk read PRD-001 as grill sessions 5 and 6 left it, before grill session 7 added D57 and D58, which the model station's next walk models; S7-10 of RUN-2026-12-22-15, on Sam Rivera's change to S7-10, applied in Sam Rivera's words. Evidence still 0.77.
- 2026-12-22 · Walked again in full in RUN-2026-12-22-16 against PRD-001 as grill session 7 left it: the header, pairs and baseline name sessions 1 to 7 and D1 to D58, over 131 items; INV-10 changed for D57 and D58, with its reason; its walk settled at steps 20 and 21 and extended to steps 22 to 24; the terms, events and counts line name the switch and D57's end; two INV-10 rows go from breaks to changes, and 8 pairs are added; R15's and R16's caps name DEC-055 and DEC-056; on Sam Rivera's yes. Evidence still 0.77.
```

#### MW-20. After their grades: links to DEC-048 to DEC-056

File: `models/MOD-001-departure-availability.md` · From: MF-20 of RUN-2026-12-22-13; grill session 7

This carries MF-20 of RUN-2026-12-22-13, which Sam Rivera said yes to once each grade passes, and widens it to DEC-055 and DEC-056. Apply only once DEC-048 to DEC-056 each pass their own grade and DEC-030 its re-grade; the workspace check fails a link to a decision not graded pass. Its change log line takes the date it is applied, and goes last.

Edit 1 of 3.

Before:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047, RISK-001]
```

After:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047, DEC-048, DEC-049, DEC-050, DEC-051, DEC-052, DEC-053, DEC-054, DEC-055, DEC-056, RISK-001]
```

Edit 2 of 3.

Before:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-047 are in links, with RISK-001. Each passed its own grade, but DEC-030 is back at graded none until its re-grade, since DEC-052's switch joined its count in RUN-2026-12-22-9. DEC-048 to DEC-054, which the rows and walks cite for D50 to D56, and DEC-055 and DEC-056, which rows R15 and R16 and the INV-10 walk cite for D57 and D58, are at draft, graded none; each joins links once it passes its own grade, as Sam Rivera agreed for DEC-048 to DEC-051 in RUN-2026-12-22-9.
```

After:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, so every decision a row cites is in links, with RISK-001.
```

Edit 3 of 3.

Before:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-16 against PRD-001 as grill session 7 left it: the header, pairs and baseline name sessions 1 to 7 and D1 to D58, over 131 items; INV-10 changed for D57 and D58, with its reason; its walk settled at steps 20 and 21 and extended to steps 22 to 24; the terms, events and counts line name the switch and D57's end; two INV-10 rows go from breaks to changes, and 8 pairs are added; R15's and R16's caps name DEC-055 and DEC-056; on Sam Rivera's yes. Evidence still 0.77.
```

After:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-16 against PRD-001 as grill session 7 left it: the header, pairs and baseline name sessions 1 to 7 and D1 to D58, over 131 items; INV-10 changed for D57 and D58, with its reason; its walk settled at steps 20 and 21 and extended to steps 22 to 24; the terms, events and counts line name the switch and D57's end; two INV-10 rows go from breaks to changes, and 8 pairs are added; R15's and R16's caps name DEC-055 and DEC-056; on Sam Rivera's yes. Evidence still 0.77.
- YYYY-MM-DD · Links gain DEC-048 to DEC-056, each graded pass, and DEC-030 is graded pass again; MW-20 of RUN-2026-12-22-16, carrying MF-20 of RUN-2026-12-22-13, on Sam Rivera's yes. Evidence still 0.77.
```
