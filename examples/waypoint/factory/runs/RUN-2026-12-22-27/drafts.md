---
id: RUN-2026-12-22-27-drafts
type: run
title: MOD-001 walked against PRD-001 after grill session 9, drafts
status: draft
station: model
owner: Sam Rivera
links: [MOD-001, PRD-001, PRD-001-grill, DEC-006, DEC-028, RUN-2026-12-22-26-review-3, RUN-2026-12-22-24-drafts-2]
sources: [models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-028-keep-open-kept-and-office-told.md, decisions/DEC-006-no-read-before-office-list.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/audit.md, factory/runs/RUN-2026-12-22-26/sam-review-3.md, factory/runs/RUN-2026-12-22-24/drafts-2.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 walked against PRD-001 after grill session 9, drafts

Grill session 9 (RUN-2026-12-22-26) widened D25 (G71), narrowed D5 (G72), added D60 (G73) and D61 (G75), put a held seat at a hand close to the engineering lead as Q16 (G74), brought rule 11 into line with D55 (S9-1) and took the bookings condition off rule 17's seven-day step. Sam Rivera confirmed sessions 8 and 9. MOD-001 was walked again in full against PRD-001 as it now stands, D5 and D46 included, with STORY-023's case on walk P10.

**INV-3 changes, for D25 as widened, and nothing breaks.** A keep open set while busy times hold a departure closed covers every busy time but those, whether a read brings it or an edit moves the departure over it. INV-3 said only that the choice applies from the next busy time, which left STORY-021's case unsettled; its rule and identity now name the busy times the choice covers. Every other invariant holds, each identity recomputed at every step. **Walk P10 counted J's week from 16:00; it now counts by date (D61).** D5, D46, D60, rule 11 and rule 17 move no identity. No recommendation row's figure moves.

MX-1 redrafts MV-17 of RUN-2026-12-22-24, which was never applied, so it is true now: the header names sessions 8 and 9 as confirmed. DEC-057 stays out of links until its grade.

Each before is matched exactly once in the real file on 2026-12-22, and each edit was run in order on a copy, every before matched once again just before its own edit. The four lines decisions quote from MOD-001 are untouched. Nothing is applied.

| File | Items | Edits |
|---|---|---|
| `models/MOD-001-departure-availability.md` | MX-1, MX-2, MX-3, MX-4, MX-5, MX-6, MX-7, MX-8, MX-9, MX-10, MX-11, MX-12, MX-13 | 46 |

1 file, 13 items, 46 edits, counted by command from this file's Before blocks (`grep -c '^Before:'`). The track record is not touched: no break is raised and no settling decision changes.

MX-13's change log line reads "for Sam Rivera's yes" while it waits; on a yes it reads "on Sam Rivera's yes".

## The items

#### MX-1. The header and Baseline name sessions 8 and 9 as confirmed, G1 to G75 and D1 to D61

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Sam Rivera confirmed sessions 8 and 9 in RUN-2026-12-22-26, so the header's "applied on Sam Rivera's yes and not yet confirmed" is no longer true. This redrafts MV-17 of RUN-2026-12-22-24, which was never applied, so it is true now: session 9 joins the sessions each confirmed, and G71 to G75, D60 and D61 join the ranges. D60 and D61 are not root decisions, so the root decisions still run to DEC-057.

Before:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9) and 7 (RUN-2026-12-22-15), each confirmed by Sam Rivera, and 8 (RUN-2026-12-22-23), applied on Sam Rivera's yes and not yet confirmed, with its grill record (sessions 1 to 8, G1 to G70) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-057 behind D1 to D59, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

After:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9), 7 (RUN-2026-12-22-15), 8 (RUN-2026-12-22-23) and 9 (RUN-2026-12-22-26), each confirmed by Sam Rivera, with its grill record (sessions 1 to 9, G1 to G75) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-057 behind D1 to D61, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 to 8 left it, with its grill record (sessions 1 to 8), D1 to D59, DEC-002, DEC-003 to DEC-057 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 to 9 left it, with its grill record (sessions 1 to 9), D1 to D61, DEC-002, DEC-003 to DEC-057 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

#### MX-2. The Links line: DEC-006 and DEC-028 wait for their re-grades

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: Yes: the Links line is Sam Rivera's change to MV-12 of RUN-2026-12-22-24; every word stays, and the additions follow them · Figure: No

Grill session 9 amended DEC-006 (G72) and DEC-028 (G71), and each is back at graded none until its re-grade. Both are in links, and the Links line says DEC-020 to DEC-032 have each passed their grade, which DEC-028 now has only before session 9. Every word of Sam Rivera's change to MV-12 stays; the additions follow them. DEC-057 stays out of links until its grade.

Before:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, DEC-055 before grill session 8 amended it, and are in links, with RISK-001. DEC-057, behind D59, is at draft, graded none; it joins links once it passes its own grade, as DEC-048 to DEC-056 did.
```

After:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, DEC-055 before grill session 8 amended it and DEC-028 before grill session 9 amended it, and are in links, with RISK-001. DEC-006, amended in grill session 9 too, is in links and waits for its re-grade, as DEC-028 and DEC-055 do. DEC-057, behind D59, is at draft, graded none; it joins links once it passes its own grade, as DEC-048 to DEC-056 did.
```

#### MX-3. Walks and Result name the walk against session 9

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

The walk line and the Result say what this walk covered and found.

Before:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12, and walked again in full by the doer in RUN-2026-12-22-16 against D57 and D58 and rule 14 as grill session 7 amended it, and walked again in full by the doer in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19, every identity recomputed at every step, and walked again in full by the doer in RUN-2026-12-22-24 against D57 and rule 14 as grill session 8 amended them; every walk is in section 7. D59, from grill session 8's second round, was walked in RUN-2026-12-22-24: it says who raises support's alerts, and it touches no invariant, since an alert opens and closes nothing; INV-4 and INV-5 against it hold in section 8 [I].
```

After:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12, and walked again in full by the doer in RUN-2026-12-22-16 against D57 and D58 and rule 14 as grill session 7 amended it, and walked again in full by the doer in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19, every identity recomputed at every step, and walked again in full by the doer in RUN-2026-12-22-24 against D57 and rule 14 as grill session 8 amended them; every walk is in section 7. D59, from grill session 8's second round, was walked in RUN-2026-12-22-24: it says who raises support's alerts, and it touches no invariant, since an alert opens and closes nothing; INV-4 and INV-5 against it hold in section 8 [I]. Walked again in full by the doer in RUN-2026-12-22-27 against grill session 9: D25 as widened (G71), D5 as narrowed (G72), D60, D61, rule 11 as S9-1 reads, rule 17 with no bookings condition on the seven-day step, D46, and STORY-023's case on walk P10.
```

Before:

```text
Result: R1 to R9 were settled in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25); R10, R11, R12 and R14 in session 5 (D50 to D53) and R13 in session 6 (D55), RUN-2026-12-22-9. Walked again in RUN-2026-12-22-8, when INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, and in RUN-2026-12-22-13: INV-3, INV-4 and INV-5 change for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; every walk holds under the decisions that settled R1 to R14; R15 and R16, raised there, were settled in session 7 (D57, D58, RUN-2026-12-22-15). Walked again in RUN-2026-12-22-16: INV-10 changes for D57 and D58, with its reason; every walk held under the decisions that settled R1 to R16, and no case the sources left open was found then. Walked again in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19: INV-3 changes for rule 3's choice, with its reason; every identity was recomputed at every step; and one case the sources leave open, in rule 14's counts after D57, is raised as a break for Sam Rivera, R17, in section 9. Grill session 8 settled R17 (D57, G67, RUN-2026-12-22-23). Walked again in RUN-2026-12-22-24: INV-10 changes for D57's condition, with its reason; every identity holds at every step under the decisions that settled R1 to R17, and no case the sources leave open was found.
```

After:

```text
Result: R1 to R9 were settled in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25); R10, R11, R12 and R14 in session 5 (D50 to D53) and R13 in session 6 (D55), RUN-2026-12-22-9. Walked again in RUN-2026-12-22-8, when INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, and in RUN-2026-12-22-13: INV-3, INV-4 and INV-5 change for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; every walk holds under the decisions that settled R1 to R14; R15 and R16, raised there, were settled in session 7 (D57, D58, RUN-2026-12-22-15). Walked again in RUN-2026-12-22-16: INV-10 changes for D57 and D58, with its reason; every walk held under the decisions that settled R1 to R16, and no case the sources left open was found then. Walked again in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19: INV-3 changes for rule 3's choice, with its reason; every identity was recomputed at every step; and one case the sources leave open, in rule 14's counts after D57, is raised as a break for Sam Rivera, R17, in section 9. Grill session 8 settled R17 (D57, G67, RUN-2026-12-22-23). Walked again in RUN-2026-12-22-24: INV-10 changes for D57's condition, with its reason; every identity holds at every step under the decisions that settled R1 to R17, and no case the sources leave open was found. Grill session 9 (RUN-2026-12-22-26) widened D25, narrowed D5 and added D60 and D61. Walked again in RUN-2026-12-22-27: INV-3 changes for D25 as widened, with its reason; walk P10 counts J's week by date (D61); every identity holds at every step under the decisions that settled R1 to R17, and no case the sources leave open was found [I].
```

#### MX-4. Terms: a read, the office's choice and the office's list follow session 9

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

G72 says checking a link is not a read; G71 says which busy times a keep open covers; G75 gives each told mark a time.

Before:

```text
| Read, a read that works | Waypoint fetching a feed; while a feed cannot be read, nothing it blocked reopens until a read works again [E: prds/PRD-001-guide-calendar-sync.md] | rule 6 | none |
```

After:

```text
| Read, a read that works | Waypoint fetching a feed; while a feed cannot be read, nothing it blocked reopens until a read works again; checking a link as it is connected, which keeps nothing and closes nothing, is not a read [E: prds/PRD-001-guide-calendar-sync.md] | rule 6; rule 10, D5 | none: D5 as grill session 9 narrowed it (G72) |
```

Before:

```text
| Office's choice | Per outfitter departure: close, keep open, or none made; with none made the departure closes as a solo guide's does; a choice set while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time; a switch from keep open to close while a held busy time overlaps the departure closes it at once [E: prds/PRD-001-guide-calendar-sync.md] | rule 3, D3, D25, D53 | none: D25 settled R6, and D53 settled R14 |
```

After:

```text
| Office's choice | Per outfitter departure: close, keep open, or none made; with none made the departure closes as a solo guide's does; a choice set while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time: to every busy time but those that held the departure closed when it was set, which keep it closed while the feed still reads busy, a feed that cannot be read included, whether a read brings another busy time or an edit moves the departure over one; a switch from keep open to close while a held busy time overlaps the departure closes it at once [E: prds/PRD-001-guide-calendar-sync.md] | rule 3, D3, D25, D53 | none: D25 settled R6, and grill session 9 widened it (G71); D53 settled R14 |
```

Before:

```text
| Office's list (after a leaving) | The leaving close's departures, with their held seats and bookings in order of whichever deadline comes first, a hold's end or a balance date, each booking marked as told, with the date, and at a naming each held seat whose hold still runs marked as told too [E: prds/PRD-001-guide-calendar-sync.md] | rules 11 and 17; D35, D38, D44, D56 | none |
```

After:

```text
| Office's list (after a leaving) | The leaving close's departures, with their held seats and bookings in order of whichever deadline comes first, a hold's end or a balance date, each booking marked as told, with the date and time, and at a naming each held seat whose hold still runs marked as told too [E: prds/PRD-001-guide-calendar-sync.md] | rules 11 and 17; D35, D38, D44, D56, D61 | none |
```

#### MX-5. INV-3 changes: a keep open covers every busy time but those that held the departure closed when it was set

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

INV-3 said a choice set while a busy time holds the departure closed applies from the next busy time. That did not say whether a busy time already held, which an edit moves the departure over, is a next one: STORY-021's conflict. G71 settled it in D25 and rule 3: the choice covers every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it. INV-3's rule and identity name the busy times the choice covers. Walk rows 18 and 19 walk both sides: an edit over another held time closes nothing, and an edit back over one that held it when the choice was set closes it again, as rule 3's words have it.

Before:

```text
INV-3 · A busy time closes a departure if and only if their spans overlap and, on an outfitter departure, the office's choice lets it (close, or no choice made, but not keep open; a choice set while a busy time holds the departure closed applies from the next busy time), judged at each read that works, at once when the departure's date, start time, length or meeting point is edited, and at once when the office switches it from keep open to close; times that only touch do not; all-day and zone-less times are read in the departure's local time; one exception: after an edit moves a departure clear of a busy time held from a feed that cannot be read, that busy time keeps it closed until a read works.
```

After:

```text
INV-3 · A busy time closes a departure if and only if their spans overlap and, on an outfitter departure, the office's choice lets it (close, or no choice made, but not keep open; a keep open set while busy times hold the departure closed applies to every busy time but those that held the departure closed when it was set, which keep it closed while the feed still reads busy, whether a read brings another busy time or an edit moves the departure over one), judged at each read that works, at once when the departure's date, start time, length or meeting point is edited, and at once when the office switches it from keep open to close; times that only touch do not; all-day and zone-less times are read in the departure's local time; one exception: after an edit moves a departure clear of a busy time held from a feed that cannot be read, that busy time keeps it closed until a read works.
```

Before:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), compared as real moments, and the choice in force for that busy time is not keep open (a solo guide's departure has no choice; on an outfitter departure, close or none made; a choice set while the busy time holds the departure closed is in force from the next busy time; a switch to close is in force at once); or, for a busy time held from a feed that cannot be read, it closed the departure before an edit moved it clear and no read has worked since.
```

After:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), compared as real moments, and the choice in force for that busy time is not keep open (a solo guide's departure has no choice; on an outfitter departure, close or none made; a keep open set while busy times hold the departure closed is in force for every busy time but those that held the departure closed when it was set; a switch to close is in force at once); or, for a busy time held from a feed that cannot be read, it closed the departure before an edit moved it clear and no read has worked since.
```

Before:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), real moments, and the choice in force is not keep open (rule 3, D25, D53); or, held from a feed that cannot be read, the busy time closed the departure before an edit moved it clear, and no read has worked since (D50). Departure: Sat 13 Mar 2027, 09:00 to 13:00 Paris (UTC+1), so 08:00 to 12:00 UTC, as STORY-002 E1 [E: stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md]. Rows 1 to 9 and 12 to 15 are a solo guide's departure, with no choice; rows 10, 11, 16 and 17 are an outfitter departure [I].
```

After:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), real moments, and the choice in force is not keep open (rule 3, D25, D53); or, held from a feed that cannot be read, the busy time closed the departure before an edit moved it clear, and no read has worked since (D50). Departure: Sat 13 Mar 2027, 09:00 to 13:00 Paris (UTC+1), so 08:00 to 12:00 UTC, as STORY-002 E1 [E: stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md]. Rows 1 to 9 and 12 to 15 are a solo guide's departure, with no choice; rows 10, 11 and 16 to 19 are an outfitter departure [I].
```

Before:

```text
| 17 | halfway | As row 16, but the guide's feed cannot be read since 14:00 | yes | yes | yes, at 15:00, at once | the switch closes against the busy times already held, and D50 does not reach it, since a switch lifts nothing | yes [E: prds/PRD-001-grill.md] |
```

After:

```text
| 17 | halfway | As row 16, but the guide's feed cannot be read since 14:00 | yes | yes | yes, at 15:00, at once | the switch closes against the busy times already held, and D50 does not reach it, since a switch lifts nothing | yes [E: prds/PRD-001-grill.md] |
| 18 | person changes | Outfitter departure, choice close; A's busy 10:00 to 11:00 held and closing it, and A's busy 14:00 to 15:00 held, clear of it; Thu 11 Mar 15:00 the office sets keep open, and the departure stays closed under 10:00 to 11:00 (rule 5); 16:00 the office moves the start to 13:00, so the span runs 13:00 to 17:00 | 14:00 < 17:00: yes; 10:00 to 11:00 no longer overlaps | 15:00 > 13:00: yes | no, open at 16:00 | the edit lifts the close of 10:00 to 11:00, which it no longer overlaps (rule 2), and the keep open covers 14:00 to 15:00, which did not hold the departure when it was set, an edit moving the departure over it included (rule 3, D25) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 19 | reversed | (from row 18) 17:00 the office moves the start back to 09:00, so the span runs 09:00 to 13:00, over 10:00 to 11:00 again | 10:00 < 13:00: yes | 11:00 > 09:00: yes | yes, at 17:00, at once | the keep open covers every busy time but those that held the departure closed when it was set, and 10:00 to 11:00 is one of those, so it closes the departure again, a new closure in rule 14's count (rule 3, D25) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

Before:

```text
Rows 1 to 17 hold against the identity with rule 3's choice. Rows 10 and 16, before the switch, read no because the choice in force is keep open; the identity as it stood before RUN-2026-12-22-21 left the choice out, gave yes at both, and the note that every row held was wrong there [I]. Row 11 holds because its departure's choice is close [I]. Rows 12 to 14 hold under D20, which settled R8: an edit is judged again at once against the busy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) [E: prds/PRD-001-guide-calendar-sync.md]. Row 15 holds under D50, which settled R10: the departure stays closed from 16:00 until a read works, so no seat sells on a time the broken feed may now hold busy [E: prds/PRD-001-guide-calendar-sync.md]. Rows 16 and 17 hold under D53, which settled R14: the switch closes at once, against the busy times already held [E: prds/PRD-001-guide-calendar-sync.md], whether or not the feed can be read [E: prds/PRD-001-grill.md]. STORY-021 AC5 and E10 say the switch closes at once [E: stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md].
```

After:

```text
Rows 1 to 19 hold against the identity with rule 3's choice. Rows 10 and 16, before the switch, read no because the choice in force is keep open; the identity as it stood before RUN-2026-12-22-21 left the choice out, gave yes at both, and the note that every row held was wrong there [I]. Row 11 holds because its departure's choice is close [I]. Rows 12 to 14 hold under D20, which settled R8: an edit is judged again at once against the busy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) [E: prds/PRD-001-guide-calendar-sync.md]. Row 15 holds under D50, which settled R10: the departure stays closed from 16:00 until a read works, so no seat sells on a time the broken feed may now hold busy [E: prds/PRD-001-guide-calendar-sync.md]. Rows 16 and 17 hold under D53, which settled R14: the switch closes at once, against the busy times already held [E: prds/PRD-001-guide-calendar-sync.md], whether or not the feed can be read [E: prds/PRD-001-grill.md]. STORY-021 AC5 and E10 say the switch closes at once [E: stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md]. Rows 18 and 19 hold under D25 as grill session 9 widened it (G71): the choice applies to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 [E: prds/PRD-001-guide-calendar-sync.md]. Before G71, the identity read the choice in force from the next busy time, which did not say whether 14:00 to 15:00, held before the choice was set, is one; that was STORY-021's conflict, which G71 settled [I]. At row 19 rule 3's words leave 10:00 to 11:00 outside the keep open, so the edit back closes the departure again [I].
```

#### MX-6. INV-5 steps 23 to 25 walk D25 as widened

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

G71 settled which busy times keep a kept-open departure closed. Three steps walk it from step 3, where two busy times held the departure when the office set keep open: one goes and the other still holds it; an edit moves it clear of both and over another held time, and it opens; the feed breaks, and both still hold it. The lens walk of session 9 settled the first from sources.

Before:

```text
| 22 | person changes | (from step 5) The office switches the departure from keep open to close while A's new busy 10:00 to 11:00 is held over it | 1 | 0 | 0 | no | no: at once, against the busy time already held (rule 3, D53) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| 22 | person changes | (from step 5) The office switches the departure from keep open to close while A's new busy 10:00 to 11:00 is held over it | 1 | 0 | 0 | no | no: at once, against the busy time already held (rule 3, D53) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 23 | reversed | (from step 3) A deletes 10:00 to 11:00; the next read works and still finds tentative 11:30 to 12:00 | 1 | 0 | 0 | no | no: the other busy time that held it when keep open was set still holds it under rule 5 until it goes too | yes [E: prds/PRD-001-grill.md] |
| 24 | person changes | (from step 3, with A's busy 15:00 to 16:00 also held, clear of the departure) Mon 15 Mar 10:00 the office moves the start to 12:30, so it runs 12:30 to 16:30, clear of both times that held it and over 15:00 to 16:00 | 0 | 0 | 0 | yes | yes: the edit lifts the two closes it no longer overlaps (rule 2), and the keep open covers 15:00 to 16:00, which did not hold the departure when it was set (rule 3, D25) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 25 | halfway | (from step 3) A's feed cannot be read from then on, and each read fails | 2 | 0 | 0 | no | no: the busy times that held it when keep open was set keep it closed, a feed that cannot be read included (rules 3 and 6, D25) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

Before:

```text
Steps 19 to 21: an edit lifts a close at once, as STORY-021 E7 has it [E: stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md]; while the feed cannot be read, the close stays until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md], and the first read that works opens the departure if it finds the busy time clear of it [E: prds/PRD-001-grill.md]. D50 settled R10. Step 22: a switch from keep open to close over a held busy time closes at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. D53 settled R14.
```

After:

```text
Steps 19 to 21: an edit lifts a close at once, as STORY-021 E7 has it [E: stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md]; while the feed cannot be read, the close stays until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md], and the first read that works opens the departure if it finds the busy time clear of it [E: prds/PRD-001-grill.md]. D50 settled R10. Step 22: a switch from keep open to close over a held busy time closes at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. D53 settled R14. Steps 23 to 25 follow D25 as grill session 9 widened it (G71): a keep open set while busy times hold the departure closed covers every busy time but those that held the departure closed when it was set, which keep it closed while the feed still reads busy, a feed that cannot be read included, whether a read brings another busy time or an edit moves the departure over one [E: prds/PRD-001-guide-calendar-sync.md]; when one of the two goes, the other holds it until it goes too [E: prds/PRD-001-grill.md].
```

#### MX-7. INV-4: walk P10 counts J's week by date, the told marks hold a time, and a hand close names Q16

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

STORY-023's source check found walk P10 running J's week to cancel from 16:00, a time of day, while rule 17 counts it from the mark's date. G75 settled it in D61: each told mark holds the date and time, and the week still counts from the mark's date. P10 now counts by date from Fri 12 Mar. P7 and P9 mark the time. G74 put today's behaviour for a seat held before a hand close to the engineering lead as Q16, so the model's assumption on a hand close names it. Identity A and B read the same at every step.

Before:

```text
Source: glossary (seat, hold, booking, maximum group size); PRD-001 rules 4 and 11; D6, D21, D22, D34, D38, D53, D54, D55. A hand close is left to today's behaviour [A].
```

After:

```text
Source: glossary (seat, hold, booking, maximum group size); PRD-001 rules 4 and 11; D6, D21, D22, D34, D38, D53, D54, D55. A hand close is left to today's behaviour, which PRD-001 Q16 asks of the engineering lead for a held seat [A].
```

Before:

```text
| P7 | person changes | Tue 16 Mar 10:00 the office names guide C, whose qualification covers the trip, in A's place; the close lifts; the office tells the booked travellers and marks each told | 4 | 0 | 2 | - | - | - | 6 yes | yes: open again, so 2 seats can sell |
```

After:

```text
| P7 | person changes | Tue 16 Mar 10:00 the office names guide C, whose qualification covers the trip, in A's place; the close lifts; the office tells the booked travellers and marks each told, with the date and time (D61) | 4 | 0 | 2 | - | - | - | 6 yes | yes: open again, so 2 seats can sell |
```

Before:

```text
| P9 | person changes | (from P4; J was refused at 11:30, as at P5, and J's hold runs to Sat 13 Mar 11:00) Fri 12 Mar 15:00 the office names guide C, whose qualification covers the trip, in A's place; the close lifts; the office tells the booked travellers and J, and marks each booking and J's held seat told | 5 | 1 | 0 | - | - | - | 6 yes | yes: open again, with no seat left to sell |
```

After:

```text
| P9 | person changes | (from P4; J was refused at 11:30, as at P5, and J's hold runs to Sat 13 Mar 11:00) Fri 12 Mar 15:00 the office names guide C, whose qualification covers the trip, in A's place; the close lifts; the office tells the booked travellers and J, and marks each booking and J's held seat told, with the date and time, 15:00 (D61) | 5 | 1 | 0 | - | - | - | 6 yes | yes: open again, with no seat left to sell |
```

Before:

```text
| P10 | person changes | 16:00 J pays for the held seat, as a new booking on an open departure; J's week to cancel runs from 16:00, the later of being told and paying, to Fri 19 Mar 16:00 | 6 | 0 | 0 | - | - | - | 6 yes | yes |
```

After:

```text
| P10 | person changes | 16:00 J pays for the held seat, as a new booking on an open departure; J's week to cancel counts by date from Fri 12 Mar, the date of the later of being told and paying, not from 16:00 (D56, D61) | 6 | 0 | 0 | - | - | - | 6 yes | yes |
```

Before:

```text
P5 is step 8 under the leaving close: paying for a seat held before it closes is a new booking, which the closed departure refuses, and the office, not Waypoint, tells the traveller (rule 11; D21, D38) [E: prds/PRD-001-guide-calendar-sync.md]. P6 to P8 move seats and money, never a close: a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request, and only naming a guide in the leaver's place lifts the close (rules 11 and 17; D41, D45, D49) [E: prds/PRD-001-guide-calendar-sync.md]. P9 and P10 follow D55 and D56: when the office names another guide while J's hold still runs, it tells J and marks the held seat as told, J can pay as a new booking on an open departure, and J's week to cancel runs from being told or paying, whichever is later (rules 4, 11 and 17; D55, D56) [E: prds/PRD-001-guide-calendar-sync.md]. A hand close (rule 13) is a block a guide or the office marks by hand [E: context/glossary.md]. No rule of PRD-001 says what a hand close does to a held seat or a checkout under way, and this model assumes PRD-001 leaves that as it is today, as grill session 2's lens walk recorded without asking [A].
```

After:

```text
P5 is step 8 under the leaving close: paying for a seat held before it closes is a new booking, which the closed departure refuses, and the office, not Waypoint, tells the traveller (rule 11; D21, D38) [E: prds/PRD-001-guide-calendar-sync.md]. P6 to P8 move seats and money, never a close: a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request, and only naming a guide in the leaver's place lifts the close (rules 11 and 17; D41, D45, D49) [E: prds/PRD-001-guide-calendar-sync.md]. P9 and P10 follow D55 and D56: when the office names another guide while J's hold still runs, it tells J and marks the held seat as told, J can pay as a new booking on an open departure, and J's week to cancel runs from being told or paying, whichever is later (rules 4, 11 and 17; D55, D56) [E: prds/PRD-001-guide-calendar-sync.md]. The week counts from the mark's date, while the mark holds the time of the telling, so support can see J was told after the naming (D61) [E: prds/PRD-001-guide-calendar-sync.md]. A hand close (rule 13) is a block a guide or the office marks by hand [E: context/glossary.md]. No rule of PRD-001 says what a hand close does to a held seat or a checkout under way, and this model assumes PRD-001 leaves that as it is today, as grill session 2's lens walk recorded without asking [A]. Grill session 9 put it, for a held seat, to the engineering lead as PRD-001 Q16, by 2027-02-26; whatever the answer, a busy close refuses the payment (D21, G74) [E: prds/PRD-001-guide-calendar-sync.md].
```

#### MX-8. INV-9 steps 10 and 11 walk D5 as narrowed

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

G72 narrowed D5: checking a link as it is connected keeps nothing and closes nothing, so it is not a read, and a link that cannot be read is refused at once, before the office has seen its list. Two steps walk it against INV-9's identity: nothing is held before the list either way.

Before:

```text
| 9 | at an edge of time | (from step 5) A marks a held time tentative; the next read works | 2 | 2, one marked tentative | 2 | yes: the mark is kept as the feed gives it (rule 1) [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| 9 | at an edge of time | (from step 5) A marks a held time tentative; the next read works | 2 | 2, one marked tentative | 2 | yes: the mark is kept as the feed gives it (rule 1) [E: prds/PRD-001-guide-calendar-sync.md] |
| 10 | at the same time | (a fresh start) A connects feed G with 2 busy times; the office has not seen its list; the link is checked as it is connected and can be read | 2 | 0 | 0: no read before the list | yes: the check keeps nothing and closes nothing, so it is not a read (rule 10, D5) [E: prds/PRD-001-guide-calendar-sync.md] |
| 11 | halfway | (a fresh start) A pastes a link that cannot be read; the office has not seen its list | none read | 0 | 0 | yes: the check refuses the link at once, before the office has seen its list, and nothing is held (D5) [E: prds/PRD-001-grill.md] |
```

Before:

```text
| INV-9 | rule 10; D5; D2 (DEC-003) | holds | walk step 1: no read before the list, so nothing is held [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-9 | rule 10; D5; D2 (DEC-003) | holds | walk steps 1, 10 and 11: no read before the list, and checking a link keeps nothing, so nothing is held [E: prds/PRD-001-guide-calendar-sync.md] |
```

#### MX-9. Events and Edges follow D5, D25, D61 and Q16

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

The Events table names what each event touches: a link's check at connection (D5), which busy times a keep open covers (D25), and the told marks' time (D61). The Holds edge names Q16 for a seat held before a hand close.

Before:

```text
| Feed connected | A guide or the office pastes a link | The office's list (outfitter), the read | INV-7, INV-9 |
```

After:

```text
| Feed connected | A guide or the office pastes a link | The office's list (outfitter); a check of the link, which keeps nothing and closes nothing and is not a read, so a link that cannot be read is refused at once (D5) [E: prds/PRD-001-guide-calendar-sync.md]; the read | INV-7, INV-9 |
```

Before:

```text
| Office's choice set | The office chooses close or keep open | Closes; a choice set while a busy time holds the departure closed is kept and the office told (D25); a switch from keep open to close over a held busy time closes at once (D53), and a checkout under way completes (D54); the switch's close is a closure in the counts (D58) [E: prds/PRD-001-guide-calendar-sync.md] | INV-3, INV-4, INV-5, INV-6, INV-10 |
```

After:

```text
| Office's choice set | The office chooses close or keep open | Closes; a choice set while a busy time holds the departure closed is kept and the office told, and covers every busy time but those that held the departure closed when it was set (D25); a switch from keep open to close over a held busy time closes at once (D53), and a checkout under way completes (D54); the switch's close is a closure in the counts (D58) [E: prds/PRD-001-guide-calendar-sync.md] | INV-3, INV-4, INV-5, INV-6, INV-10 |
```

Before:

```text
| Guide named on a departure | The office names a guide whose qualification covers the trip (rule 15) | The leaving close, lifted only by a naming in the leaver's place (D41), not by naming a guide already on it (D52); the busy times applied; the told marks, on bookings and on held seats whose hold still runs (rule 17, D56); a held seat that can then be paid for (D55) [E: prds/PRD-001-guide-calendar-sync.md] | INV-4, INV-5 |
```

After:

```text
| Guide named on a departure | The office names a guide whose qualification covers the trip (rule 15) | The leaving close, lifted only by a naming in the leaver's place (D41), not by naming a guide already on it (D52); the busy times applied; the told marks, each with the date and time, on bookings and on held seats whose hold still runs (rule 17, D56, D61); a held seat that can then be paid for (D55) [E: prds/PRD-001-guide-calendar-sync.md] | INV-4, INV-5 |
```

Before:

```text
| Holds | A held seat on a departure a read, an edit, the office's switch or a guide's leaving closes, refused at payment (D21), and payable once the departure opens again within its 48 hours (D55), which Q13's answer checks and a no reverses | No model; hold expiry belongs to the strategy's second bet [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| Holds | A held seat on a departure a read, an edit, the office's switch or a guide's leaving closes, refused at payment (D21), and payable once the departure opens again within its 48 hours (D55), which Q13's answer checks and a no reverses; on a departure closed by hand, a held seat follows today's behaviour, which Q16 asks of the engineering lead by 2027-02-26 (D21) | No model; hold expiry belongs to the strategy's second bet [E: prds/PRD-001-guide-calendar-sync.md] |
```

#### MX-10. Contradiction rows: session 9 in the rows it touches

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Rows that read D25, D5, D21, D46, the told mark or a hand close now say what session 9 changed. The INV-3 rule 3 row gives INV-3's change and its reason; the INV-5 rule 3 row names steps 23 to 25. No verdict moves but INV-3's, which already read changes.

Before:

```text
| INV-1 | rule 17; D51 (DEC-049); D55 (DEC-053); D56 (DEC-054); D57 (DEC-055); D58 (DEC-056) | holds | D51's one mark is the mark rule 14 already keeps (D31), D55 stores nothing new, and D56's told mark on a held seat is new stored data [E: prds/PRD-001-grill.md]; D57 and D58 store nothing new [E: prds/PRD-001-grill.md]; the office sets that mark, with the date, and no feed gives it, so what INV-1 keeps from a feed is unchanged [I] |
```

After:

```text
| INV-1 | rule 17; D51 (DEC-049); D55 (DEC-053); D56 (DEC-054); D57 (DEC-055); D58 (DEC-056) | holds | D51's one mark is the mark rule 14 already keeps (D31), D55 stores nothing new, and D56's told mark on a held seat is new stored data [E: prds/PRD-001-grill.md]; D57 and D58 store nothing new [E: prds/PRD-001-grill.md]; the office sets that mark, with the date and time (D61), and no feed gives it, so what INV-1 keeps from a feed is unchanged [I] |
```

Before:

```text
| INV-1 | D44 (DEC-044) | holds | the office marks each booking as told, with the date [E: prds/PRD-001-guide-calendar-sync.md]; no feed gives that mark, so what INV-1 keeps from a feed is unchanged, as for D56's [I] |
```

After:

```text
| INV-1 | D44 (DEC-044) | holds | the office marks each booking as told, with the date and time [E: prds/PRD-001-guide-calendar-sync.md]; no feed gives that mark, so what INV-1 keeps from a feed is unchanged, as for D56's [I] |
```

Before:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6; W3; D25 (DEC-028); D53 (DEC-051); D58 (DEC-056) | changes | walk rows 10 and 11 hold: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md]. Walk rows 16 and 17: a switch from keep open to close while a held busy time overlaps the departure closes it at once, as an edit does (D53) [E: prds/PRD-001-guide-calendar-sync.md]; at the next read, 1 seat could have sold in between [I]. INV-3 gains the switch. R14, settled by D53. Walk rows 10 and 16: on a departure kept open, a busy time that overlaps it closes nothing, as rule 3 has it [E: prds/PRD-001-guide-calendar-sync.md]; INV-3's if and only if left the choice out and read yes there, so INV-3 gains the choice, with D25's timing for a choice set while a busy time holds the departure closed [I]. D58 counts the switch's close in rule 14 [E: prds/PRD-001-guide-calendar-sync.md] and moves no close [I] |
```

After:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6; W3; D25 (DEC-028); D53 (DEC-051); D58 (DEC-056) | changes | walk rows 10 and 11 hold: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md]. Walk rows 16 and 17: a switch from keep open to close while a held busy time overlaps the departure closes it at once, as an edit does (D53) [E: prds/PRD-001-guide-calendar-sync.md]; at the next read, 1 seat could have sold in between [I]. INV-3 gains the switch. R14, settled by D53. Walk rows 10 and 16: on a departure kept open, a busy time that overlaps it closes nothing, as rule 3 has it [E: prds/PRD-001-guide-calendar-sync.md]; INV-3's if and only if left the choice out and read yes there, so INV-3 gains the choice, with D25's timing for a choice set while a busy time holds the departure closed [I]. D58 counts the switch's close in rule 14 [E: prds/PRD-001-guide-calendar-sync.md] and moves no close [I]. Walk rows 18 and 19: as grill session 9 widened D25 (G71), a keep open covers every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it [E: prds/PRD-001-guide-calendar-sync.md]; INV-3 read the choice in force from the next busy time, which left a held time an edit moves the departure over unsettled, so INV-3 changes to name the busy times the choice covers [I] |
```

Before:

```text
| INV-4 | rule 4; D6 (DEC-007); D21 (DEC-024); D34 (DEC-034); D50 (DEC-048); D53 (DEC-051); D54 (DEC-052); D55 (DEC-053) | changes | walk steps 4 to 8, 12 and 13 hold: 2 sold after a read's close, 2 after an edit's and 2 after the switch's, each <= 2 started at it, and H's payment at 10:00 refused, so 2 <= 2 [E: prds/PRD-001-guide-calendar-sync.md]. R3, settled by D21. Walk step 11: a seat held before the close can be paid for once the departure opens again within its 48 hours (D55) [E: prds/PRD-001-guide-calendar-sync.md], so 6 are sold on an open departure, and identity B is read while a close holds [I]. While D50 keeps a close after an edit, no new checkout starts, so B holds there too [I]. INV-4 gains the switch's close and the reopened hold. R13, settled by D55, with Q13 as its check |
```

After:

```text
| INV-4 | rule 4; D6 (DEC-007); D21 (DEC-024); D34 (DEC-034); D50 (DEC-048); D53 (DEC-051); D54 (DEC-052); D55 (DEC-053) | changes | walk steps 4 to 8, 12 and 13 hold: 2 sold after a read's close, 2 after an edit's and 2 after the switch's, each <= 2 started at it, and H's payment at 10:00 refused, so 2 <= 2 [E: prds/PRD-001-guide-calendar-sync.md]. R3, settled by D21. Walk step 11: a seat held before the close can be paid for once the departure opens again within its 48 hours (D55) [E: prds/PRD-001-guide-calendar-sync.md], so 6 are sold on an open departure, and identity B is read while a close holds [I]. While D50 keeps a close after an edit, no new checkout starts, so B holds there too [I]. INV-4 gains the switch's close and the reopened hold. R13, settled by D55, with Q13 as its check. D21 refuses the payment at a busy close whatever today's hand close does, which Q16 asks (G74) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Before:

```text
| INV-4 | rule 13; D16 (DEC-018) | holds | a hand close is the glossary's block [E: context/glossary.md]; no rule says what it does to a held seat or a checkout under way, and this model assumes today's behaviour stands [A] |
```

After:

```text
| INV-4 | rule 13; D16 (DEC-018) | holds | a hand close is the glossary's block [E: context/glossary.md]; no rule says what it does to a held seat or a checkout under way, and this model assumes today's behaviour stands [A]; for a held seat, grill session 9 put it to the engineering lead as PRD-001 Q16, by 2027-02-26 (G74) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Before:

```text
| INV-4 | rule 17; D43 (DEC-043); D44 (DEC-044); D45 (DEC-045); D46 (DEC-046); D49 (DEC-047); D56 (DEC-054) | holds | a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request; support holds or refunds a balance; D46's check can end in a cancellation with a full refund; a traveller who pays for a held seat after the naming gets the same seven days, from being told or paying, whichever is later [E: prds/PRD-001-guide-calendar-sync.md]. In walk P9 and P10, J's hold still runs when guide C is named, so the office tells J and marks the held seat, J pays on the open departure, and J's week runs from 16:00 [I]. In walk P6 to P8 each refund frees seats and the sum stays 6, a balance moves money and no seat, and a cancelled departure leaves the model (Edges) [I] |
```

After:

```text
| INV-4 | rule 17; D43 (DEC-043); D44 (DEC-044); D45 (DEC-045); D46 (DEC-046); D49 (DEC-047); D56 (DEC-054) | holds | a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request; support holds or refunds a balance; D46's check, on any departure still closed under rule 11, with bookings or not, can end in a cancellation with a full refund; a traveller who pays for a held seat after the naming gets the same seven days, from being told or paying, whichever is later [E: prds/PRD-001-guide-calendar-sync.md]. In walk P9 and P10, J's hold still runs when guide C is named, so the office tells J and marks the held seat, J pays on the open departure, and J's week counts by date from Fri 12 Mar, not from 16:00 (D61) [I]. In walk P6 to P8 each refund frees seats and the sum stays 6, a balance moves money and no seat, and a cancelled departure leaves the model (Edges) [I] |
```

Before:

```text
| INV-5 | rule 3; W3; D25 (DEC-028); D53 (DEC-051); D58 (DEC-056) | changes | walk step 5: the keep open set at step 3 is kept and applies from the next busy time, so the new busy time gives B = 0 and the departure open [E: prds/PRD-001-guide-calendar-sync.md]. R6, settled by D25. Walk step 22: a switch to close over the held busy time gives B = 1 at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. B's judging gains the switch. R14, settled by D53. D58 counts that close and moves no B [I] |
```

After:

```text
| INV-5 | rule 3; W3; D25 (DEC-028); D53 (DEC-051); D58 (DEC-056) | changes | walk step 5: the keep open set at step 3 is kept and applies from the next busy time, so the new busy time gives B = 0 and the departure open [E: prds/PRD-001-guide-calendar-sync.md]. R6, settled by D25. Walk step 22: a switch to close over the held busy time gives B = 1 at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. B's judging gains the switch. R14, settled by D53. D58 counts that close and moves no B [I]. Walk steps 23 to 25: the busy times that held the departure when keep open was set keep B at 1 or 2 while the feed reads busy or cannot be read, and a busy time an edit moves it over gives B = 0 (D25, G71) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Before:

```text
| INV-6 | rule 5; W4; rule 3; W3; D3; C1; D25 (DEC-028); D53 (DEC-051) | holds | rule 3 says the choice never reopens a departure a busy time closed while the feed reads busy, and a choice set then is kept for the next busy time, while a switch to close closes at once and reopens nothing (D53); Sam Rivera ruled that rule 5 wins over the office's choice [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-6 | rule 5; W4; rule 3; W3; D3; C1; D25 (DEC-028); D53 (DEC-051) | holds | rule 3 says the choice never reopens a departure a busy time closed while the feed reads busy, and a choice set then is kept and covers every busy time but those that held the departure closed when it was set, which keep it closed while the feed still reads busy, a feed that cannot be read included, while a switch to close closes at once and reopens nothing (D53); Sam Rivera ruled that rule 5 wins over the office's choice [E: prds/PRD-001-guide-calendar-sync.md] |
```

Before:

```text
| INV-7 | rule 10; D5 (DEC-006); rule 3; D3 (DEC-004); C1; call 12 | holds | the list comes before the first read, so the office can mark shared departures keep open first [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-7 | rule 10; D5 (DEC-006); rule 3; D3 (DEC-004); C1; call 12 | holds | the list comes before the first read, so the office can mark shared departures keep open first, and checking a link as it is connected keeps nothing and closes nothing, so it is not a read [E: prds/PRD-001-guide-calendar-sync.md] |
```

#### MX-11. New pairs: 14, after session 9

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: Yes: 132 items and 1320 pairs become 134 and 1340; 368 and 952 become 382 and 958

D60 and D61 join the items, 134 in all. Each shares terms with the invariants their kin share them with: D60 with INV-4, INV-5 and INV-6, as D16 and DEC-020 calls 2 and 9 do; D61 with INV-1, INV-4 and INV-5, as D44 and D56 do. Session 9's new words add pairs: rule 10's and D5's check that keeps nothing, and D25's kept choice, with INV-1; D25's edit over a busy time with INV-2; and D25's closes with INV-10. Two pairs were missed before session 9 and are added now: rule 3 against INV-1 (its choice is kept) and against INV-4 (its switch's close is one identity B names). Rule 5's hand close line joins INV-4. Every new pair holds.

Before:

```text
| INV-1 | D27; D30 (DEC-031); D32; D33 | holds | each starts or ends a closure, or sets or ends its mark [E: prds/PRD-001-guide-calendar-sync.md]; the counts and marks INV-1 names cover them, and none holds a time [I] |
```

After:

```text
| INV-1 | D27; D30 (DEC-031); D32; D33 | holds | each starts or ends a closure, or sets or ends its mark [E: prds/PRD-001-guide-calendar-sync.md]; the counts and marks INV-1 names cover them, and none holds a time [I] |
| INV-1 | rule 3; D25 (DEC-028); rule 10; D5 (DEC-006) | holds | the office's choice is kept, and checking a link as it is connected keeps nothing and closes nothing [E: prds/PRD-001-guide-calendar-sync.md]; the choice is the office's setting, not read from a feed, as D4's tie is, and the check keeps nothing, so what INV-1 keeps from a feed is unchanged [I] |
| INV-1 | D61 | holds | each told mark holds the date and time of the telling, and the naming keeps its time [E: prds/PRD-001-guide-calendar-sync.md]; the office sets the mark and no feed gives it, and the times INV-1 rules out are those in the pilot counts and the closure marks, so what INV-1 keeps from a feed is unchanged [I] |
```

Before:

```text
| INV-2 | rule 14 | holds | rule 14's tester lines move a departure's start, and a departure back over a time by D57's read [E: prds/PRD-001-guide-calendar-sync.md]; the span each edit gives is INV-2's, and the counts give no span of their own [I] |
```

After:

```text
| INV-2 | rule 14 | holds | rule 14's tester lines move a departure's start, and a departure back over a time by D57's read [E: prds/PRD-001-guide-calendar-sync.md]; the span each edit gives is INV-2's, and the counts give no span of their own [I] |
| INV-2 | D25 (DEC-028) | holds | D25 judges a busy time an edit moves the departure over as the office chose [E: prds/PRD-001-guide-calendar-sync.md]; the span that edit gives is INV-2's, as INV-3 walk rows 18 and 19 use it [I] |
```

Before:

```text
| INV-4 | D59 (DEC-057) | holds | when rule 11 closes a departure and no guide is named, Waypoint raises support's alerts three working days before a balance falls due and seven days before the start [E: prds/PRD-001-guide-calendar-sync.md]; an alert moves no seat, and what support does with a balance or a booking is D43's and D46's, whose rows hold [I] |
```

After:

```text
| INV-4 | D59 (DEC-057) | holds | when rule 11 closes a departure and no guide is named, Waypoint raises support's alerts three working days before a balance falls due and seven days before the start [E: prds/PRD-001-guide-calendar-sync.md]; an alert moves no seat, and what support does with a balance or a booking is D43's and D46's, whose rows hold [I] |
| INV-4 | rule 3; rule 5; D60 | holds | rule 3's switch from keep open to close closes the departure at once, and rule 5 and D60 set what the guide and the office see on a departure a busy time closed, closed by hand as well [E: prds/PRD-001-guide-calendar-sync.md]; walk step 13: a checkout started before the switch completes, 2 <= 2, and words move no seat [I] |
| INV-4 | D61 | holds | each told mark holds the date and time, and the week to cancel still counts from the mark's date [E: prds/PRD-001-guide-calendar-sync.md]; walk P10: J's week counts by date from Fri 12 Mar, and no seat moves [I] |
```

Before:

```text
| INV-5 | D59 (DEC-057) | holds | D59 says who raises support's alerts while rule 11 holds a departure closed with no guide named [E: prds/PRD-001-guide-calendar-sync.md]; an alert opens and closes nothing, so L stays 1 until a naming in the leaver's place (D41) [I] |
```

After:

```text
| INV-5 | D59 (DEC-057) | holds | D59 says who raises support's alerts while rule 11 holds a departure closed with no guide named [E: prds/PRD-001-guide-calendar-sync.md]; an alert opens and closes nothing, so L stays 1 until a naming in the leaver's place (D41) [I] |
| INV-5 | D60 | holds | on a departure closed by hand and by a busy time, the guide and the office see that the hand close keeps it closed after that read until the office reopens it [E: prds/PRD-001-guide-calendar-sync.md]; walk steps 7 to 9: H = 1 survives B going to 0, as the line says [I] |
| INV-5 | D61 | holds | each told mark holds the date and time of the telling [E: prds/PRD-001-guide-calendar-sync.md]; a mark moves no close, and only a naming in the leaver's place lifts L (D41) [I] |
```

Before:

```text
| INV-6 | rule 13; D16; W10; call 2; call 9; call 15; call 20; call 35 | holds | a hand close and a busy close each lift by their own route; the words shown follow whose calendar is busy [E: decisions/DEC-020-prd-001-story-rulings.md] |
```

After:

```text
| INV-6 | rule 13; D16; W10; call 2; call 9; call 15; call 20; call 35 | holds | a hand close and a busy close each lift by their own route; the words shown follow whose calendar is busy [E: decisions/DEC-020-prd-001-story-rulings.md] |
| INV-6 | D60 | holds | rule 5's words show, followed by a line that the hand close keeps the departure closed after that read until the office reopens it [E: prds/PRD-001-guide-calendar-sync.md]; nobody reopens it while the time reads busy, and after that read only the office does (rule 13) [I] |
```

Before:

```text
| INV-10 | W9; rule 3; D4 (DEC-005); D15 (DEC-017); D51 (DEC-049) | holds | walk step 17: two pilot guides' times close one departure that names both; the closure joins each one's first count, with one mark, so E's firm time marks it for B (D51) [E: prds/PRD-001-guide-calendar-sync.md]; summed over the pilot guides, the first count is 2 for one closure [I]. R11, settled by D51 |
```

After:

```text
| INV-10 | W9; rule 3; D4 (DEC-005); D15 (DEC-017); D51 (DEC-049) | holds | walk step 17: two pilot guides' times close one departure that names both; the closure joins each one's first count, with one mark, so E's firm time marks it for B (D51) [E: prds/PRD-001-guide-calendar-sync.md]; summed over the pilot guides, the first count is 2 for one closure [I]. R11, settled by D51 |
| INV-10 | D25 (DEC-028) | holds | the busy times that held the departure closed when keep open was set keep it closed while the feed still reads busy, and every other busy time is judged as the office chose [E: prds/PRD-001-guide-calendar-sync.md]; a busy time the keep open covers starts no closure, the closure already running goes on, and INV-3 walk row 19's edit back over one of those starts a new closure, one more in the first count [I] |
```

Before:

```text
Pairs: 10 invariants against 132 items (rules 1 to 17, the eleven rows of who may change it, D1 to D59 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1320 pairs, 368 checked because they share a term, 952 left out because they share none; 99 were added in RUN-2026-12-22-21, after the grade in RUN-2026-12-22-19 found pairs left out that share a term, and 2 in RUN-2026-12-22-24, when rule 14 changed: INV-2 and INV-4 against rule 14, which that recount missed, and 2 more there for D59: INV-4 and INV-5 against D59, as for D43 and D46.
```

After:

```text
Pairs: 10 invariants against 134 items (rules 1 to 17, the eleven rows of who may change it, D1 to D61 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1340 pairs, 382 checked because they share a term, 958 left out because they share none; 99 were added in RUN-2026-12-22-21, after the grade in RUN-2026-12-22-19 found pairs left out that share a term, and 2 in RUN-2026-12-22-24, when rule 14 changed: INV-2 and INV-4 against rule 14, which that recount missed, and 2 more there for D59: INV-4 and INV-5 against D59, as for D43 and D46; and 14 in RUN-2026-12-22-27, for grill session 9: 12 for D25, D5, D60, D61, rule 5 and rule 10 as session 9 left them, and 2 missed before it, rule 3 against INV-1 and INV-4.
```

Before:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D59 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 368 pairs are listed; 952 share no term and are left out.
```

After:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D61 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 382 pairs are listed; 958 share no term and are left out.
```

#### MX-12. R3 and R6 note session 9

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

R3's answer left a held seat on a departure closed by hand to today's behaviour; G74 now asks it as Q16. R6 was settled by D25, which G71 widened, and DEC-028 is amended. Neither row's figure moves: DEC-028 is still low (0.4) and DEC-024 is unchanged.

Before:

```text
| R3 | break | INV-4 against rule 4, D6 and rule 11: a seat held before a read or a guide's leaving closes the departure | When a read or a guide's leaving closes a departure with a held seat, does paying for that seat complete, and who is told? | A: payment for a seat held before the close completes, as D6, and shows as a clash; gives up one seat sold after the close (walk step 8a and P5a: 3 > 2). B: payment is refused as a new booking, and the held seat shows as a clash at the close, to the guide and, on an outfitter account, the office; gives up a change to rules 4 and 11, approved stories and a refused traveller. C: refused, and nobody told (the literal reading); gives up the guide's promise, lapsing unseen after 48 hours | B: keeps INV-4 whole under both closes, and fits the PRD's own reasoning in D3 and D16 that a wrong close costs less than a wrong open [I]; the guide or the office learns of the promise in time to act [I]; cost: rules 4 and 11 and four approved stories change; a hand close is left to today's behaviour, as walk P5 assumes [A] | settled | B, adapted: paying for a seat held before the close is refused as a new booking, and the held seat shows as a clash to the guide and, on an outfitter account, the office; the guide, not Waypoint, tells the traveller (PRD-001 D21, `decisions/DEC-024-held-seat-refused-at-close.md`). A held seat on a departure closed by hand was not asked about; it is left to today's behaviour, as walk P5 assumes. Sam Rivera, 2026-12-21, grill session 2, G21 | Sam Rivera | 2027-01-08 | real: high (0.8), no source names a hold against any close; recommendation holds: low (0.4), no higher than DEC-018 (0.4), whose D16 reasoning it applies, DEC-024 (0.4), which settled it as recommended, or DEC-014 (0.4), the leaving close it reaches, with DEC-004 (0.5), whose D3 reasoning it applies, above it; guides who say they never hold seats on days they might sell elsewhere would lower it, or raise it no higher than those allow |
```

After:

```text
| R3 | break | INV-4 against rule 4, D6 and rule 11: a seat held before a read or a guide's leaving closes the departure | When a read or a guide's leaving closes a departure with a held seat, does paying for that seat complete, and who is told? | A: payment for a seat held before the close completes, as D6, and shows as a clash; gives up one seat sold after the close (walk step 8a and P5a: 3 > 2). B: payment is refused as a new booking, and the held seat shows as a clash at the close, to the guide and, on an outfitter account, the office; gives up a change to rules 4 and 11, approved stories and a refused traveller. C: refused, and nobody told (the literal reading); gives up the guide's promise, lapsing unseen after 48 hours | B: keeps INV-4 whole under both closes, and fits the PRD's own reasoning in D3 and D16 that a wrong close costs less than a wrong open [I]; the guide or the office learns of the promise in time to act [I]; cost: rules 4 and 11 and four approved stories change; a hand close is left to today's behaviour, as walk P5 assumes [A] | settled | B, adapted: paying for a seat held before the close is refused as a new booking, and the held seat shows as a clash to the guide and, on an outfitter account, the office; the guide, not Waypoint, tells the traveller (PRD-001 D21, `decisions/DEC-024-held-seat-refused-at-close.md`). A held seat on a departure closed by hand was not asked about; it is left to today's behaviour, as walk P5 assumes. Grill session 9 asked it of the engineering lead as PRD-001 Q16, by 2027-02-26 (G74). Sam Rivera, 2026-12-21, grill session 2, G21 | Sam Rivera | 2027-01-08 | real: high (0.8), no source names a hold against any close; recommendation holds: low (0.4), no higher than DEC-018 (0.4), whose D16 reasoning it applies, DEC-024 (0.4), which settled it as recommended, or DEC-014 (0.4), the leaving close it reaches, with DEC-004 (0.5), whose D3 reasoning it applies, above it; guides who say they never hold seats on days they might sell elsewhere would lower it, or raise it no higher than those allow |
```

Before:

```text
| R6 | break | INV-5 against rule 3, row 3 and STORY-010 AC8: the office sets keep open while a busy time holds the departure closed | Is the keep open choice kept for the next busy time, or refused and left as it was? | A: kept; the departure stays closed now and the choice applies once this busy time clears. B: refused; the choice stays as it was, as for a guide who tries, and the office sets it again later; gives up a step the office must remember. C: kept, and the office is told it applies from the next busy time; gives up new words on an approved screen | A: rule 3's last sentence reads as a choice that exists but does not reopen [I], and STORY-010 AC8 says the office's choice holds at the next read [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md], though its example sets no busy time over the departure, so it leans to A without settling the case [I]; cost: an office that meant only to reopen now has keep open set without saying so | settled | C: kept, and the office is told it applies from the next busy time (PRD-001 D25, `decisions/DEC-028-keep-open-kept-and-office-told.md`). Sam Rivera, 2026-12-21, grill session 2, G25 | Sam Rivera | 2027-01-08 | real: medium (0.6), AC8 leans to A; recommendation holds: low (0.4), no higher than DEC-003 (0.4), which gives the office its choice per departure, or DEC-028 (0.4), which settled it; offices that expect a refused action to change nothing would lower it, or raise it no higher than those allow |
```

After:

```text
| R6 | break | INV-5 against rule 3, row 3 and STORY-010 AC8: the office sets keep open while a busy time holds the departure closed | Is the keep open choice kept for the next busy time, or refused and left as it was? | A: kept; the departure stays closed now and the choice applies once this busy time clears. B: refused; the choice stays as it was, as for a guide who tries, and the office sets it again later; gives up a step the office must remember. C: kept, and the office is told it applies from the next busy time; gives up new words on an approved screen | A: rule 3's last sentence reads as a choice that exists but does not reopen [I], and STORY-010 AC8 says the office's choice holds at the next read [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md], though its example sets no busy time over the departure, so it leans to A without settling the case [I]; cost: an office that meant only to reopen now has keep open set without saying so | settled | C: kept, and the office is told it applies from the next busy time (PRD-001 D25, `decisions/DEC-028-keep-open-kept-and-office-told.md`). Grill session 9 widened D25 (G71): the choice covers every busy time but those that held the departure closed when it was set, and DEC-028 is amended, waiting for its re-grade. Sam Rivera, 2026-12-21, grill session 2, G25 | Sam Rivera | 2027-01-08 | real: medium (0.6), AC8 leans to A; recommendation holds: low (0.4), no higher than DEC-003 (0.4), which gives the office its choice per departure, or DEC-028 (0.4), which settled it; offices that expect a refused action to change nothing would lower it, or raise it no higher than those allow |
```

#### MX-13. Change log line

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

One line for this walk. It waits on a yes, so it reads "for Sam Rivera's yes" until then.

Before:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-24 against PRD-001 as grill session 8 left it: INV-10 changes for D57's condition, with its reason, in its identity, its walk identity and the D57 row; step 25 reads 4, and steps 26 and 27 walk both sides of the condition; the Closure term and the counts line carry the condition; every identity recomputed at every step; INV-2 and INV-4 against rule 14 added, 366 pairs listed and 944 left out; the story citations follow the re-cut into STORY-021; the header, Baseline, Result and trade-off name session 8; on Sam Rivera's yes, with step 26 and the trade-off on Sam Rivera's changes to MV-2 and MV-7, applied in Sam Rivera's words. Then, for D59 from grill session 8's second round: the header names G1 to G70 and DEC-057 behind D1 to D59, the Baseline names D1 to D59 and DEC-057, the Links line says DEC-057 joins links once it passes its own grade, the Walks line says D59 touches no invariant, an Events row names Waypoint's alert, and INV-4 and INV-5 against D59 hold, 368 pairs listed and 952 left out; RUN-2026-12-22-24, second round, on Sam Rivera's yes, with the Links line on Sam Rivera's change to MV-12, applied in Sam Rivera's words. Evidence still 0.72: 322 cited, 120 inferred and 5 assumed by count.
```

After:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-24 against PRD-001 as grill session 8 left it: INV-10 changes for D57's condition, with its reason, in its identity, its walk identity and the D57 row; step 25 reads 4, and steps 26 and 27 walk both sides of the condition; the Closure term and the counts line carry the condition; every identity recomputed at every step; INV-2 and INV-4 against rule 14 added, 366 pairs listed and 944 left out; the story citations follow the re-cut into STORY-021; the header, Baseline, Result and trade-off name session 8; on Sam Rivera's yes, with step 26 and the trade-off on Sam Rivera's changes to MV-2 and MV-7, applied in Sam Rivera's words. Then, for D59 from grill session 8's second round: the header names G1 to G70 and DEC-057 behind D1 to D59, the Baseline names D1 to D59 and DEC-057, the Links line says DEC-057 joins links once it passes its own grade, the Walks line says D59 touches no invariant, an Events row names Waypoint's alert, and INV-4 and INV-5 against D59 hold, 368 pairs listed and 952 left out; RUN-2026-12-22-24, second round, on Sam Rivera's yes, with the Links line on Sam Rivera's change to MV-12, applied in Sam Rivera's words. Evidence still 0.72: 322 cited, 120 inferred and 5 assumed by count.
- 2026-12-22 · Walked again in full in RUN-2026-12-22-27 against PRD-001 as grill session 9 left it: the header names sessions 8 and 9 as confirmed, G1 to G75 and D1 to D61, and the Baseline sessions 5 to 9 and D1 to D61, in place of MV-17 of RUN-2026-12-22-24; the Links line says DEC-006 and DEC-028 wait for their re-grades; INV-3 changes for D25 as widened, with its reason, in its rule, its identity, walk rows 18 and 19 and its rule 3 row; INV-5 steps 23 to 25 and INV-9 steps 10 and 11 walk D25 and D5; walk P10 counts J's week by date (D61), and P7 and P9 mark the time; INV-4's assumption on a hand close names Q16; the terms, events and the Holds edge follow; 14 pairs added, 382 listed and 958 left out; R3 and R6 note session 9; for Sam Rivera's yes. Evidence 0.72: 348 cited, 133 inferred and 5 assumed by count.
```
