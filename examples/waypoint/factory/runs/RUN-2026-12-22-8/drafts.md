---
id: RUN-2026-12-22-8-drafts
type: run
title: MOD-001 walked again, drafts MD-1 to MD-21, RT-1 and RT-2
status: draft
station: model
owner: Sam Rivera
links: [MOD-001, PRD-001, PRD-001-grill, RISK-001, DEC-020, DEC-021, DEC-023, DEC-024, DEC-025, DEC-028, DEC-029, DEC-031, DEC-032, DEC-034, DEC-041, DEC-045, DEC-047]
sources: [models/MOD-001-departure-availability.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 walked again, drafts MD-1 to MD-21, RT-1 and RT-2

MOD-001 was modelled on PRD-001 as it stood on 2026-12-20, after grill session 1. PRD-001 has since been through grill sessions 2 to 4 and was approved again on 2026-12-22. This file drafts every change that brings MOD-001 up to date by the `domain-model` skill: 21 items on MOD-001 (MD-1 to MD-21) and 2 on the track record (RT-1 and RT-2). Nothing here is applied. Each item waits for Sam Rivera's answer in `sam-round-1.md`.

Each before below was matched exactly once in its real file on 2026-12-22. The whole set was applied in order to a copy of the workspace, where `node scripts/check-workspace.mjs` passes and lists no stale, hedge or mover line on the copy of MOD-001. The checks and the label audit are in `audit.md`.

Apply in the order numbered. The pair count (MD-2, MD-18) and the evidence share (MD-1, MD-21) are counted with every item applied: a No to any item means counting them again. No existing invariant is edited without its reason: MD-5 to MD-10 each say why.

| File | Items | Edits |
|---|---|---|
| `models/MOD-001-departure-availability.md` | MD-1 to MD-21 | 90 |
| `record/track-record.md` | RT-1, RT-2 | 10 |

2 files, 23 items, 100 edits.

## The items

#### MD-1. Frontmatter: links, sources and evidence

File: `models/MOD-001-departure-availability.md` · From: Header, Links line; the skill's step 8

The workspace check refused links to DEC-020 and the session 2 to 4 decisions until each passed its own grade; all of DEC-020 to DEC-032 and DEC-034 to DEC-047 are now graded pass. The rows cite them, RISK-001, DEC-031 and two grill transcripts, so links and sources gain them. The evidence share is recounted on the applied copy.

Edit 1 of 3.

Before:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019]
```

After:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047, RISK-001]
```

Edit 2 of 3.

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-020-prd-001-story-rulings.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-020-prd-001-story-rulings.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md]
```

Edit 3 of 3.

Before:

```text
evidence: 0.69
```

After:

```text
evidence: 0.76
```

#### MD-2. Header: PRD-001 as it now stands, what was read, pairs and result

File: `models/MOD-001-departure-availability.md` · From: the task; `--stale`

`--stale` lists line 20: PRD-001 is updated 2026-12-22, not 2026-12-20. Sessions 2 to 4 added D18 to D49 and rules 15 to 17, DEC-020 call 18 is reversed by D41 and call 28 narrowed by D30, most stories went back to review, and the decisions now pass, so the Links line no longer holds.

Edit 1 of 8.

Before:

```text
Modelled: PRD-001 at approved, updated 2026-12-20, graded pass, with its grill record (session 1, G1 to G17) and the decisions it links: DEC-002 (changes C1 to C9 and criterion 4) and the root decisions DEC-003 to DEC-019. DEC-010 was read and left out, because DEC-014 supersedes it.
```

After:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), with its grill record (sessions 1 to 4, G1 to G56) and the decisions it links: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-047 behind D1 to D49, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

Edit 2 of 8.

Before:

```text
Also read, because the approved stories rest on them: STORY-001 to STORY-019 and Sam Rivera's story rulings in DEC-020, calls 2 to 36 (call 1 is superseded). There are no test bases yet.
```

After:

```text
Also read, because the stories rest on them: STORY-001 to STORY-019, 18 of them in review on 2026-12-22, and Sam Rivera's story rulings in DEC-020, calls 2 to 36 (call 1 is superseded, call 18 is reversed by D41 and call 28 is narrowed by D30). There are no test bases yet.
```

Edit 3 of 8.

Before:

```text
Covers: when a departure is open to new bookings and what closes it; the seats sold, held and left while a read closes it; which busy times a feed holds and for whom; the ties between company feeds and guides; the two pilot counts in rule 14.
```

After:

```text
Covers: when a departure is open to new bookings, and what closes it and lifts each close: a read, an edit to the departure, a hand close, a guide's leaving; the seats sold, held and left while a close holds it; which busy times a feed holds and for whom; the ties between company feeds and guides; the two pilot counts and the closure marks in rule 14.
```

Edit 4 of 8.

Before:

```text
these are support steps on money, not changes to when a departure is open, so the model still leaves them out, and the Edges row names them [I].
```

After:

```text
these are support steps on money, not changes to when a departure is open, so the model leaves the money out and the Edges row names it; the seats a refunded cancellation frees are walked in INV-4 (P6 and P8), and lift no close [I].
```

Edit 5 of 8.

Before:

```text
Links: R1 cites DEC-020, which is in sources but not in links. DEC-020 is a draft graded none, and the workspace check refuses a link from this model until DEC-020 passes its own grade; it goes into links then.
```

After:

```text
Links: DEC-020 and DEC-021 to DEC-047 have each passed their own grade, so every decision a row cites is in links, with RISK-001.
```

Edit 6 of 8.

Before:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, and reworked in RUN-2026-12-20-24 after a failed grade; every walk is in section 7.
```

After:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17; every walk is in section 7.
```

Edit 7 of 8.

Before:

```text
Pairs: 10 invariants against 86 items (rules 1 to 14, the ten rows of who may change it, D1 to D17 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 860 pairs, 176 checked because they share a term, 684 left out because they share none.
```

After:

```text
Pairs: 10 invariants against 122 items (rules 1 to 17, the eleven rows of who may change it, D1 to D49 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1220 pairs, 234 checked because they share a term, 986 left out because they share none.
```

Edit 8 of 8.

Before:

```text
Result: 6 breaks (R3, R4, R5, R6, R8, R9) and 3 proposed changes (R1, R2, R7), all settled by Sam Rivera in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25), in section 9. INV-10 and its walk go back to this station: D26, D30, D31 and D33 change what one closure is and when the second count moves, so INV-10 is walked again before this station is done. DEC-021 to DEC-032 join links once each passes its own grade. Grill session 4 (D34 to D49, RUN-2026-12-21-15) changes rule 4's close (D34), rule 11's close and list (D35, D38, D41, D44) and rule 15's refusals (D39, D40, D41): INV-4 and INV-5 are walked again against them at this station, and the INV-5 row on rule 11 rests on DEC-020 call 18, which D41 reverses, as Sam Rivera confirmed at G51; D41's activity edit counts only departures that have not ended (G54).
```

After:

```text
Result: R1 to R9 were settled by Sam Rivera in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25), and under those decisions and D33 to D49 the walks of INV-3, INV-4, INV-5 and INV-10 hold where R1 to R9 reached. Walked again in RUN-2026-12-22-8: INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 change, each with its reason, and five cases the sources leave open are raised as breaks for Sam Rivera, R10 to R14, in section 9.
```

#### MD-3. Terms: settled flags, the glossary's new Block and Clash, five new terms

File: `models/MOD-001-departure-availability.md` · From: the task, gap 3; the one-word-one-meaning check

Each R1 to R9 flag is settled by a decision. The glossary's Block and Clash rows changed in session 2, so the Block and Clash cells quote words the glossary no longer holds. Rules 11, 14 and 17 and D20 bring terms the model uses and did not define.

Edit 1 of 13.

Before:

```text
| Departure span | From the start time for the trip's length; a multi-day departure runs to the end of its last date; travel to the meeting point is not part of it [E: prds/PRD-001-guide-calendar-sync.md] | rule 2, D1 | When overlap is judged again after a departure is edited. R8 |
```

After:

```text
| Departure span | From the start time for the trip's length; a multi-day departure runs to the end of its last date; travel to the meeting point is not part of it [E: prds/PRD-001-guide-calendar-sync.md] | rule 2, D1, D20 | none: an edit is judged again at once (D20), which settled R8 |
```

Edit 2 of 13.

Before:

```text
| Start and end of a busy time | Rule 1 keeps only these and the tentative mark [E: prds/PRD-001-guide-calendar-sync.md]. D11 and D17 read an all-day or zone-less time in each departure's own local time, so the read must keep whether a start is a moment, a clock time with no zone or a date, and rule 1 does not say that form is part of the start [I] | rule 1, D11, D17 | Two readings of "only the start and end". R7 |
```

After:

```text
| Start and end of a busy time | Rule 1 keeps only these and the tentative mark, each start and end in the form the feed gives: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names fixes the moment and is not kept [E: prds/PRD-001-guide-calendar-sync.md] | rule 1, D11, D17, D24 | none: rule 1 names the form (D24), which settled R7 |
```

Edit 3 of 13.

Before:

```text
| Tentative | A mark the feed gives a busy time; it counts as busy for rule 5 until it leaves the feed or a read shows it free, and it firms up when a later read shows it busy at the same start and end [E: prds/PRD-001-guide-calendar-sync.md] | rules 5 and 14 | A time that firms up and is marked tentative again. R5 |
```

After:

```text
| Tentative | A mark the feed gives a busy time; it counts as busy for rule 5 until it leaves the feed or a read shows it free, and it firms up when a later read shows it busy at the same start and end [E: prds/PRD-001-guide-calendar-sync.md] | rules 5 and 14 | none: a closure a firmed-up time held is not counted (D31, D32), which settled R5 |
```

Edit 4 of 13.

Before:

```text
| Close (a busy time closes a departure) | Their spans overlap on real moments and, on an outfitter account, as the office chose; rule 2 says a busy time closes a departure if and only if their times overlap [E: prds/PRD-001-guide-calendar-sync.md] | rules 2 and 3 | What one closure is in rule 14's first count. R9 |
```

After:

```text
| Close (a busy time closes a departure) | Their spans overlap on real moments and, on an outfitter account, as the office chose, judged at each read that works and at once when the departure is edited [E: prds/PRD-001-guide-calendar-sync.md] | rules 2 and 3, D20 | none: one closure is one departure going from open to closed (D26), which settled R9; when a switch to close applies is R14 |
```

Edit 5 of 13.

Before:

```text
| Block | The glossary: a date or time a guide marks as unavailable in the guide calendar [E: context/glossary.md]. PRD-001 rule 7 and Scope (Remove a feed) use "its blocks" for the closes a feed's busy times make, and Scope (When a feed breaks) says those busy times stay blocked [E: prds/PRD-001-guide-calendar-sync.md] | glossary; rule 7; Scope | One word, two meanings: a guide's own mark, and a feed's close. R1 |
```

After:

```text
| Block | The glossary: a date or time closed in the guide calendar, marked by hand by the guide or, on an outfitter account, by the office, or closed by a busy time from a connected feed; each lifts only by its own route [E: context/glossary.md] | glossary; rule 7; Scope; D29 | none: two senses, each lifted by its own route (D29), which settled R1 |
```

Edit 6 of 13.

Before:

```text
| Held (busy times held) | The busy times Waypoint keeps from a feed [E: prds/PRD-001-guide-calendar-sync.md] | rules 7, 11, 12 | Same word as the glossary's hold of a seat. R1 |
```

After:

```text
| Held (busy times held) | The busy times Waypoint keeps from a feed [E: prds/PRD-001-guide-calendar-sync.md] | rules 7, 11, 12 | none: PRD-001's words stay (D29), which settled R1 |
```

Edit 7 of 13.

Before:

```text
| Hold (of a seat) | A seat a guide reserves for a named traveller without payment; it ends after 48 hours with no reminder to anyone [E: context/glossary.md] | glossary | none; its meeting with a close is R3 |
```

After:

```text
| Hold (of a seat) | A seat a guide reserves for a named traveller without payment; it ends after 48 hours with no reminder to anyone [E: context/glossary.md] | glossary | none: at a close its payment is refused (D21), which settled R3; a departure that reopens within its 48 hours is R13 |
```

Edit 8 of 13.

Before:

```text
| Checkout already started | A checkout started before a read closes the departure; it completes, and its booking is a clash like any other [E: prds/PRD-001-guide-calendar-sync.md] | rule 4, D6 | none; the cases beside it are R3 and R4 |
```

After:

```text
| Checkout already started | A checkout started before a read, an edit or a guide's leaving closes the departure; it completes, and its booking is a clash like any other [E: prds/PRD-001-guide-calendar-sync.md] | rules 4 and 11, D6, D22, D34 | none: D22 settled R4 |
```

Edit 9 of 13.

Before:

```text
| Clash | Rule 4: a booking on a departure a busy time overlaps, shown to the guide and the office [E: prds/PRD-001-guide-calendar-sync.md]. The glossary lists clash as a word heard for double-booking [E: context/glossary.md]. PRD-001 Dependencies uses clash for a double-booking support records [E: prds/PRD-001-guide-calendar-sync.md] | rule 4; glossary; Dependencies | One word, two meanings. R2 |
```

After:

```text
| Clash | A booking or a held seat on a departure a busy time overlaps, or, after a guide leaves, a held seat on a departure that still names them, or a booking completed after that close [E: context/glossary.md]; rule 4 and rule 11 use it so [E: prds/PRD-001-guide-calendar-sync.md] | rules 4 and 11; glossary; D28, D35 | none: rule 4's meaning (D28), which settled R2 |
```

Edit 10 of 13.

Before:

```text
| Double-booking | A seat sold on Waypoint for a time the guide had already sold or committed elsewhere, counted when a guide cancels for the reason already booked elsewhere [E: context/glossary.md] | glossary | R2 |
```

After:

```text
| Double-booking | A seat sold on Waypoint for a time the guide had already sold or committed elsewhere, counted when a guide cancels for the reason already booked elsewhere [E: context/glossary.md] | glossary | none: told apart from a clash (D28), which settled R2 |
```

Edit 11 of 13.

Before:

```text
| Next refresh | When a removed feed's blocks lift (Scope, Remove a feed); PRD-001 leaves the refresh interval to the engineering estimate, Q3 [E: prds/PRD-001-guide-calendar-sync.md]. A moved tie's blocks lift at the same refresh [E: decisions/DEC-020-prd-001-story-rulings.md] | Scope; Q3; DEC-020 call 32 | none; its meeting with a departure edit is R8 |
```

After:

```text
| Next refresh | When a removed feed's blocks lift (Scope, Remove a feed); PRD-001 leaves the refresh interval to the engineering estimate, Q3 [E: prds/PRD-001-guide-calendar-sync.md]. A moved tie's blocks lift at the same refresh [E: decisions/DEC-020-prd-001-story-rulings.md] | Scope; Q3; DEC-020 call 32 | none |
```

Edit 12 of 13.

Before:

```text
| Office's choice | Per outfitter departure: close, keep open, or none made; with none made the departure closes as a solo guide's does [E: prds/PRD-001-guide-calendar-sync.md] | rule 3, D3 | Whether a choice set while a busy time holds the departure closed is kept. R6 |
```

After:

```text
| Office's choice | Per outfitter departure: close, keep open, or none made; with none made the departure closes as a solo guide's does; a choice set while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time [E: prds/PRD-001-guide-calendar-sync.md] | rule 3, D3, D25 | none: D25 settled R6; when a switch to close applies is R14 |
```

Edit 13 of 13.

Before:

```text
| Pilot counts | Per pilot guide: the closures their busy times make, and the closures from tentative times that never firmed up; no times [E: prds/PRD-001-guide-calendar-sync.md] | rule 14 | The second count's name and its trigger differ. R5. What one closure is. R9 |
```

After:

```text
| Pilot counts | Per pilot guide: the closures their busy times make, one each time a departure open to new bookings closes, however many busy times close it at once, and the closures from tentative times that never firmed up; no times [E: prds/PRD-001-guide-calendar-sync.md] | rule 14, D26, D30, D31 | none: D26 to D32 settled R5 and R9; whose counts a closure by two pilot guides joins is R11 |
| Closure | One departure going from open to new bookings to closed because a busy time now overlaps it, at a read or at an edit; it ends when a read that works finds the last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it [E: prds/PRD-001-guide-calendar-sync.md] | rule 14; D26, D30, D33 | none |
| Closure mark | One mark on each closure, with no time, set once a busy time not marked tentative, or one that firmed up, holds it; kept while the closure lasts, and deleted with the counts [E: prds/PRD-001-guide-calendar-sync.md] | rules 1 and 14; D31 | none |
| Leaving close | The close rule 11 makes on a departure that still names a guide who left; only the office naming another guide in that guide's place lifts it, and taking the leaver off does not [E: prds/PRD-001-guide-calendar-sync.md] | rule 11; D41 | Whether naming a guide already on the departure counts. R12 |
| Office's list (after a leaving) | The leaving close's departures, with their held seats and bookings in order of whichever deadline comes first, a hold's end or a balance date, each booking marked as told, with the date [E: prds/PRD-001-guide-calendar-sync.md] | rules 11 and 17; D35, D38, D44 | none |
| Departure edit | A change to a departure's date, start time, length or meeting point; overlap is judged again at once against the busy times already held, to close it and to lift a close [E: prds/PRD-001-guide-calendar-sync.md] | rule 2; D20 | Whether it lifts a close held from a feed that cannot be read. R10 |
```

#### MD-4. Things that change together: the edit, the leaving and the counts

File: `models/MOD-001-departure-availability.md` · From: D20, D26, D31, D41

D20 settles when an edit is judged; D41 ties the leaving close to one naming; D26 and D31 change what the counts move with.

Edit 1 of 4.

Before:

```text
Who may change it: travellers buy; the guide holds; reads, hand closes and a guide leaving close it (rules 2 to 5, 11, 13).
```

After:

```text
Who may change it: travellers buy and cancel; the guide holds; reads, edits, hand closes and a guide leaving close it, and each close lifts only by its own route (rules 2 to 5, 11, 13, 17).
```

Edit 2 of 4.

Before:

```text
No source says when the closes are judged again after an edit: R8.
```

After:

```text
The closes are judged again at once on the edit, against the busy times already held, to close and to lift (D20) [E: prds/PRD-001-guide-calendar-sync.md]; whether a lift waits while the feed cannot be read is R10.
```

Edit 3 of 4.

Before:

```text
These move together because each follows from the one recording of the leaving [I]. Who may change it: the guide or the office (row 8).
```

After:

```text
These move together because each follows from the one recording of the leaving [I]. Who may change it: the guide or the office (row 8). The close lifts only when the office names another guide in the leaver's place, and the office's list orders the held seats and bookings and marks each traveller told (rules 11 and 17; D41, D44) [E: prds/PRD-001-guide-calendar-sync.md].
```

Edit 4 of 4.

Before:

```text
The first count rises in the step a busy time closes a departure, and the second at the read that finds a still-tentative time gone or free [E: prds/PRD-001-guide-calendar-sync.md].
```

After:

```text
The first count rises in the step a departure open to new bookings closes because a busy time now overlaps it, at a read or at an edit, and the second at the read that finds the last busy time holding a closure with no mark gone or shown free; the closure's mark moves with them [E: prds/PRD-001-guide-calendar-sync.md].
```

#### MD-5. INV-1, changed: the form of a start and end, and the closure marks

File: `models/MOD-001-departure-availability.md` · From: R7 settled by D24; D31

Rule 1 now keeps each start and end in the form the feed gives (D24) and the closure marks (D31). INV-1 as written keeps neither, so a build that keeps them breaks it.

Before:

```text
INV-1 · From a feed, Waypoint keeps only each busy time's start and end and whether the feed marks it tentative; during the pilot, two counts per pilot guide that hold no times.
Source: PRD-001 rule 1, rule 14; Scope, Read busy and free times only; DEC-002-C1.
```

After:

```text
INV-1 · From a feed, Waypoint keeps only each busy time's start and end, in the form the feed gives, and whether the feed marks it tentative; during the pilot, two counts per pilot guide and one mark on each closure while it lasts, none of which holds a time.
Source: PRD-001 rule 1, rule 14; Scope, Read busy and free times only; DEC-002-C1; D24, D31.
```

#### MD-6. INV-3, changed: overlap judged at once on an edit

File: `models/MOD-001-departure-availability.md` · From: R8 settled by D20

D20 judges overlap again at once when a departure is edited, which INV-3 did not say. The identity stands.

Edit 1 of 2.

Before:

```text
INV-3 · A busy time closes a departure if and only if their spans overlap; times that only touch do not; all-day and zone-less times are read in the departure's local time.
```

After:

```text
INV-3 · A busy time closes a departure if and only if their spans overlap, judged at each read that works and at once when the departure's date, start time, length or meeting point is edited; times that only touch do not; all-day and zone-less times are read in the departure's local time.
```

Edit 2 of 2.

Before:

```text
Source: PRD-001 rules 2 and 3; D1, D3, D4, D7, D11, D17.
```

After:

```text
Source: PRD-001 rules 2 and 3; D1, D3, D4, D7, D11, D17, D20.
```

#### MD-7. INV-4, changed: every close, and the held seat refused

File: `models/MOD-001-departure-availability.md` · From: R3 and R4 settled by D21 and D22; D34, D38

Identity B was walked only at a read's close. D22 and D34 put a checkout under way through the leaving's and the edit's close as well, and D21 and D38 refuse a held seat's payment at every one of them.

Before:

```text
INV-4 · A departure's seats always add up, and after a close a seat sells only through a checkout already started at the close.
Identity A: seats sold + seats held + seats left = maximum group size.
Identity B: seats sold after the close <= seats in checkouts already started at the close.
Source: glossary (seat, hold, booking, maximum group size); PRD-001 rule 4; D6.
```

After:

```text
INV-4 · A departure's seats always add up, and after a close a seat sells only through a checkout already started at the close; a seat held before the close is not paid for while the close holds.
Identity A: seats sold + seats held + seats left = maximum group size.
Identity B: seats sold after the close <= seats in checkouts already started at the close, for a read's, an edit's or a guide's leaving's close.
Source: glossary (seat, hold, booking, maximum group size); PRD-001 rules 4 and 11; D6, D21, D22, D34, D38. A hand close is left to today's behaviour [A].
```

#### MD-8. INV-5, changed: the edit's close, and the only route that lifts a leaving close

File: `models/MOD-001-departure-availability.md` · From: the task, gap 1; D20, D25, D41, rule 15

Each close lifts only by its own route, and two routes changed. An edit closes and lifts at once (D20). A leaving close lifts only when the office names another guide in the leaver's place, not when the leaver is taken off (D41, which reverses DEC-020 call 18, the call INV-5 cited); a naming rule 15 refuses leaves it in place.

Before:

```text
Identity: open if and only if B + H + L = 0, where B = busy times whose closes are in force (rules 2, 3, 5, 6; after a feed is removed or a tie moved, its closes stay in force until the next refresh: Scope, DEC-020 call 32), H = 1 if closed by hand (Scope; rule 13), L = 1 if it still names a guide who has left (rule 11).
Source: PRD-001 rules 2, 3, 5, 6, 7, 11, 12, 13; DEC-020 calls 2, 9, 15, 18, 33.
```

After:

```text
Identity: open if and only if B + H + L = 0, where B = held busy times whose closes are in force, judged at each read that works and at once on an edit to the departure (rules 2, 3, 5, 6; D20, D25; after a feed is removed or a tie moved, its closes stay in force until the next refresh: Scope, DEC-020 call 32), H = 1 if closed by hand, until reopened by its own route (Scope; rule 13), L = 1 from a guide's leaving while the departure still names that guide, until the office names another guide in that guide's place; taking the leaver off does not lift it, nor does a naming rule 15 refuses (rules 11, 15; D41).
Source: PRD-001 rules 2, 3, 5, 6, 7, 11, 12, 13, 15; D20, D25, D41; DEC-020 calls 2, 9, 15, 32, 33.
```

#### MD-9. INV-6, changed: an edit clear of the busy time

File: `models/MOD-001-departure-availability.md` · From: D20; the session 3 lens walk on D33

D20 lifts a close at once when an edit moves the departure clear of the busy time, while the time still reads busy in the feed. Rule 5 speaks of a departure still busy, which the edited one is not, so INV-6 names the overlap.

Before:

```text
INV-6 · While a busy time that closed a departure still reads busy in a connected feed, tentative included, nobody reopens it in Waypoint, the office included.
Source: PRD-001 rule 5; who may change it, rows 3 and 4; Sam Rivera's ruling quoted in What this PRD decides.
```

After:

```text
INV-6 · While a busy time that closed a departure still reads busy in a connected feed, tentative included, and still overlaps the departure, nobody reopens it in Waypoint, the office included.
Source: PRD-001 rule 5; rule 2 and D20; who may change it, rows 3 and 4; Sam Rivera's ruling quoted in What this PRD decides.
```

#### MD-10. INV-10, changed: one closure per departure, one mark, four routes that count nothing

File: `models/MOD-001-departure-availability.md` · From: the task, gap 2; R5 and R9 settled by D26 to D32; D33

Rule 14 now counts a departure once however many busy times close it (D26), starts no closure for a moved time that still overlaps (D30), keeps one mark per closure (D31, D32) and counts nothing when removal, a leaving, an untie or an edit's lift ends a closure (D33). INV-10's identity counted per busy time and moved the second count on a still-tentative time.

Before:

```text
Identity: 0 <= second count <= first count; first count + k when a busy time closes k departures; second count + k at the read that works and finds a still-tentative time that closed k departures gone or shown free.
Source: PRD-001 rule 14; D7, D8; DEC-020 call 28.
```

After:

```text
Identity: 0 <= second count <= first count; first count + 1 when a departure open to new bookings closes because one or more of that guide's busy times now overlap it, at a read or at an edit; a busy time that moves but still overlaps adds nothing; second count + 1 at the read that works and finds the last busy time holding a closure gone or shown free, if the closure's mark was never set; the mark is set once a busy time not marked tentative, or one that firmed up, holds the closure; a closure ended by removal, a leaving, an untie or an edit's lift adds nothing.
Source: PRD-001 rule 14; D7, D8, D20, D26, D30, D31, D32, D33; DEC-020 call 28, as D30 narrows it.
```

#### MD-11. Events: the edit, the naming, the leaving, refusals and refunds

File: `models/MOD-001-departure-availability.md` · From: rules 11, 15, 17; D20, D21, D25, D41, D43, D45, D46, D48, D49

Session 4 adds events the model did not list (a refused naming, a refused activity edit, a cancellation with a full refund, support's balance step and seven-day check), and D20, D25 and D48 change what three existing events do.

Edit 1 of 5.

Before:

```text
| Guide's leaving recorded | The guide or the office records it | Feeds, ties, busy times, closes | INV-5, INV-8, INV-9, INV-10 (not moved) |
```

After:

```text
| Guide's leaving recorded | The guide or the office records it | Feeds, ties, busy times, closes, the office's list; a message to the guide, or at once to the office with the departures it closed (D13, D48) [E: prds/PRD-001-guide-calendar-sync.md] | INV-4, INV-5, INV-8, INV-9, INV-10 (closures end uncounted) |
```

Edit 2 of 5.

Before:

```text
| Guide named on a departure | The office names a guide | The leaver close, the busy times applied | INV-5 |
```

After:

```text
| Guide named on a departure | The office names a guide whose qualification covers the trip (rule 15) | The leaving close, lifted only by a naming in the leaver's place (D41); the busy times applied; the told marks (rule 17) [E: prds/PRD-001-guide-calendar-sync.md] | INV-5 |
| Naming refused | The office names a guide rule 15 refuses (D18, D39, D40) | Nobody: the departure stays as it was [E: prds/PRD-001-guide-calendar-sync.md] | INV-5 (not moved) |
```

Edit 3 of 5.

Before:

```text
| Office's choice set | The office chooses close or keep open | Closes | INV-5, INV-6 |
```

After:

```text
| Office's choice set | The office chooses close or keep open | Closes; a choice set while a busy time holds the departure closed is kept and the office told (D25); when a switch to close applies is R14 [E: prds/PRD-001-guide-calendar-sync.md] | INV-3, INV-5, INV-6 |
```

Edit 4 of 5.

Before:

```text
| Departure edited | Whoever edits a departure changes its date, start time, length or meeting point | Span, overlap; when overlap is judged again is R8 | INV-2, INV-3, INV-5 |
```

After:

```text
| Departure edited | Whoever edits a departure changes its date, start time, length or meeting point | Span, overlap, closes and lifts, at once (D20); a checkout under way completes (D34); the counts (D33) [E: prds/PRD-001-guide-calendar-sync.md] | INV-2, INV-3, INV-4, INV-5, INV-6, INV-10 |
| Activity edit refused | An edit to a trip's activity while a departure of it that has not ended names a guide (D41) | Nobody: the trip stays as it was [E: prds/PRD-001-guide-calendar-sync.md] | none |
```

Edit 5 of 5.

Before:

```text
| Hold placed, paid or lapsed | The guide; the traveller; 48 hours | Seats | INV-4 |
```

After:

```text
| Hold placed, paid or lapsed | The guide; the traveller; 48 hours | Seats; a payment after a close is refused as a new booking (D21); after the departure reopens, R13 [E: prds/PRD-001-guide-calendar-sync.md] | INV-4 |
| Traveller cancels after a leaving | Before a guide is named, or within seven days of being told of a new one (rule 17; D45, D49) | Seats; support's full refund [E: prds/PRD-001-guide-calendar-sync.md] | INV-4 |
| Balance held or refunded | Support, three working days before a balance date with no guide named (D43) | Money only [E: prds/PRD-001-guide-calendar-sync.md] | none |
| Seven-day check | Seven days before a departure still closed under rule 11 starts (D46) | Support; the office, which names a guide or cancels [E: prds/PRD-001-guide-calendar-sync.md] | none; a cancelled departure leaves the model (Edges) |
```

#### MD-12. Edges: closes that reach the payment flow, the adviser, three new edges

File: `models/MOD-001-departure-availability.md` · From: D21, D22, D34, D37, D46, D47; Q11, Q12

Rules 4 and 11 now name an edit's close and a refused held seat; the adviser's brief widened (D37, D47); rule 15 reads the sign-up records, D28 and D34 count in the booking records, and D46 can cancel a departure, none of which has a model. D42 adds a held payout on a departure that still names a leaver to the Payouts edge.

Edit 1 of 4.

Before:

```text
| Booking and payment flow | A checkout under way at a close; a refused checkout on a closed departure | No model; its rules were not checked, beyond D6's word that the pilot leaves the payment flow as it is [E: decisions/DEC-007-checkout-under-way-completes.md] |
```

After:

```text
| Booking and payment flow | A checkout under way at a read's, an edit's or a guide's leaving's close, which completes (D6, D22, D34); a refused checkout on a closed departure, a held seat's payment included (D21) | No model; its rules were not checked, beyond D6's word that the pilot leaves the payment flow as it is [E: decisions/DEC-007-checkout-under-way-completes.md] |
```

Edit 2 of 4.

Before:

```text
| Holds | A held seat on a departure a read or a guide's leaving closes | No model; hold expiry belongs to the strategy's second bet [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| Holds | A held seat on a departure a read, an edit or a guide's leaving closes, refused at payment (D21); whether it can be paid once the departure reopens within its 48 hours (Q13, R13) | No model; hold expiry belongs to the strategy's second bet [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 3 of 4.

Before:

```text
| Data protection review | What may be held: busy times, the tentative mark, the counts (Q2) | No model; open until the adviser answers |
```

After:

```text
| Data protection review | What may be held: busy times, the tentative mark, the counts and the closure marks; and what consumer law and Waypoint's terms ask of a refused held seat, a checkout completed after a leaving's close, a leaving and a balance after it (Q2; D37, D47) [E: prds/PRD-001-guide-calendar-sync.md] | No model; open until the adviser answers, by 2027-02-26 |
```

Edit 4 of 4.

Before:

```text
| Payouts and refunds | After a guide's leaving: rule 17's full refund on request, before a guide is named or within seven days of being told of a new one, support's hold or refund of a balance, and whether the payout run skips a departure still closed (PRD-001 D43, D45, D46, D49); support steps in the pilot, with the payment flow as it is (D6) [I] | No model; open until Q14 and Q15 are answered |
```

After:

```text
| Payouts and refunds | After a guide's leaving: rule 17's full refund on request, before a guide is named or within seven days of being told of a new one, support's hold or refund of a balance, whether the payout on a departure that still names a leaver is held, if payout follows the named guide, and whether the payout run skips a departure still closed (PRD-001 D42, D43, D45, D46, D49); support steps in the pilot, with the payment flow as it is (D6) [I] | No model; open until Q14 and Q15 are answered |
| Sign-up records | Whether a guide's qualification covers the trip's activity, and when the award expires, read by rule 15 when the office names a guide (Q11; D18, D36, D39, D40) [E: prds/PRD-001-guide-calendar-sync.md] | No model; open until Sam Rivera reads the records, by 2027-02-26 |
| Booking records | When each departure closed, by a read, an edit or a leaving, and the count of checkouts completed after a close (Q12; D28, D34, D35) [E: prds/PRD-001-guide-calendar-sync.md] | No model; open until 2027-02-26 |
| Departure cancellation | The office cancels a departure still closed under rule 11, with a full refund, after support's seven-day check (D46) [E: prds/PRD-001-guide-calendar-sync.md] | No model; a cancelled departure leaves this model |
```

#### MD-13. Walk INV-2: an edit is judged at once

File: `models/MOD-001-departure-availability.md` · From: R8 settled by D20

Rows 2 and 7 and the line under the table raised R8, which D20 settled.

Edit 1 of 3.

Before:

```text
| 2 | at the same time | The guide edits the start to 10:00 while a read runs | 10:00 | 4 h | 14:00 | yes: 10:00 + 4 h = 14:00; when overlap is judged again on the new span, no source says: R8, walked in INV-3 rows 12 to 14 [I] |
```

After:

```text
| 2 | at the same time | The guide edits the start to 10:00 while a read runs | 10:00 | 4 h | 14:00 | yes: 10:00 + 4 h = 14:00; overlap on the new span is judged again at once (D20), walked in INV-3 rows 12 to 14 [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 2 of 3.

Before:

```text
| 7 | person changes | The office moves the meeting point from Chamonix to Courmayeur, both Paris time | 09:00 | 4 h | 13:00 | yes: same zone, same end; a move to another zone would move the local time by D17, and when the closes are judged again after it is R8 [I] |
```

After:

```text
| 7 | person changes | The office moves the meeting point from Chamonix to Courmayeur, both Paris time | 09:00 | 4 h | 13:00 | yes: same zone, same end; a move to another zone would move the local time by D17, and the closes would be judged again at once (D20) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 3 of 3.

Before:

```text
INV-2's identity held in every row. Rows 2, 3 and 7 edit a departure, and no source says when overlap is judged again on the new span: that is a break, R8, walked in INV-3 rows 12 to 14 [I].
```

After:

```text
INV-2's identity held in every row. Rows 2, 3 and 7 edit a departure, and overlap on the new span is judged again at once against the busy times already held (D20), walked in INV-3 rows 12 to 14 [E: prds/PRD-001-guide-calendar-sync.md].
```

#### MD-14. Walk INV-3: rows 12 to 14 hold under D20; rows 15 and 16 raise R10 and R14

File: `models/MOD-001-departure-availability.md` · From: D20, D34; rules 3 and 6; STORY-010 AC8

Rows 12 to 14 were undecided on R8. Two new windows: an edit on a feed that cannot be read (rule 2 against rule 6), and the office switching a departure from keep open to close with a busy time already held.

Edit 1 of 2.

Before:

```text
| 12 | person changes | Thu 11 Mar 15:00, busy 13:30 to 14:00 Paris held; the guide moves Saturday's start from 09:00 to 10:00, so the span runs 10:00 to 14:00 | 13:30 < 14:00: yes | 14:00 > 10:00: yes | yes by the identity, from 15:00 | rule 2's if and only if [E: prds/PRD-001-guide-calendar-sync.md]; no source says when an edit is judged [I] | **undecided**: R8 |
| 13 | at the same time | 15:05, before the next read (interval unset, Q3), traveller N starts a checkout for 1 seat on the edited departure | yes | yes | yes by the identity | judged at the edit, no checkout starts; judged at the next read, N's seat sells on a departure a busy time overlaps [I] | **undecided**: R8 |
| 14 | reversed | 16:00, the guide moves the start back to 09:00, so the span runs 09:00 to 13:00 | 13:30 < 13:00: no | yes | no by the identity | whether it reopens at once, at the next read, or stays closed until that read, no source says [I] | **undecided**: R8 |
```

After:

```text
| 12 | person changes | Thu 11 Mar 15:00, busy 13:30 to 14:00 Paris held; the guide moves Saturday's start from 09:00 to 10:00, so the span runs 10:00 to 14:00 | 13:30 < 14:00: yes | 14:00 > 10:00: yes | yes, at 15:00, at the edit | an edit is judged again at once against the busy times already held (rule 2, D20) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 13 | at the same time | 15:05, before the next read, traveller N tries to start a checkout for 1 seat on the edited departure | yes | yes | yes, since 15:00 | no checkout starts on a closed departure; one N had started before 15:00 would complete, as a clash (rule 4, D34) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 14 | reversed | 16:00, the guide moves the start back to 09:00, so the span runs 09:00 to 13:00 | 13:30 < 13:00: no | yes | no, open at 16:00 | the edit lifts the close of a busy time it no longer overlaps, at once (rule 2, D20) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 15 | halfway | As row 14, but the guide's feed cannot be read from 15:30 | no | yes | no by the identity | rule 2 lifts the close at once (D20); rule 6 says nothing a broken feed blocked reopens until a read works [E: prds/PRD-001-guide-calendar-sync.md] | **undecided**: R10 |
| 16 | person changes | Outfitter departure, keep open set; a held busy time 10:00 to 11:00 overlaps it, so it is open; Thu 11 Mar 15:00 the office sets it to close | yes | yes | yes by the identity, from 15:00 | rule 3 closes it as the office chose, and no rule says whether at once or at the next read; STORY-010 AC8 says the choice holds at the next read [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md] | **undecided**: R14 |
```

Edit 2 of 2.

Before:

```text
Rows 1 to 11 held. Rows 12 to 14 reach a silence. Rule 2 says a busy time closes a departure if and only if their times overlap, and Scope says a removed feed's blocks lift at the next refresh [E: prds/PRD-001-guide-calendar-sync.md]. No rule, decision, DEC-020 call or story says when overlap is judged again after a departure is edited [I]. Judged at the edit, row 13's checkout does not start; judged at the next read, 1 seat sells on a departure a busy time overlaps, the sale PRD-001 exists to stop; closed on the edit until the next read, row 14's departure stays closed until that read with nothing over it [I]. This is R8.
```

After:

```text
Rows 1 to 14 held; rows 12 to 14 hold under D20, which settled R8: an edit is judged again at once against the busy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) [E: prds/PRD-001-guide-calendar-sync.md]. Row 15 reaches a case the sources leave open. Rule 2 lifts the close at once; rule 6 keeps everything the broken feed blocked closed until a read works [E: prds/PRD-001-guide-calendar-sync.md]. Lifted, 1 seat can sell from 16:00 on a time the broken feed may now hold busy; kept, the departure stays closed with nothing held over it until the feed is fixed [I]. This is R10. Row 16: by the identity the departure closes at 15:00; by STORY-010 AC8 it closes at the next read, and in between 1 seat can sell on a departure the office chose to close with a busy time over it, the sale D20 stops for an edit [I]. This is R14.
```

#### MD-15. Walk INV-4: the held seat refused, every close, a refund, and R13

File: `models/MOD-001-departure-availability.md` · From: D21, D22, D34, D35, D38, D41, D45, D49; Q13

Steps 8a and 8b and P4a to P5b were undecided on R3 and R4, which D21, D22 and D38 settled. New windows: an edit's close with a checkout under way (D34), a refund before and after a naming (D45, D49), and a departure that reopens while a refused hold has hours left (Q13).

Edit 1 of 6.

Before:

```text
| 8a | expiry | 10:00 H pays for the held seat, if that payment completes | 6 | 0 | 0 | yes | 2 | 3 | 6 yes | 3 <= 2 **no** |
| 8b | expiry | 10:00 H pays for the held seat, if it is refused as a new booking | 5 | 1 | 0 | yes | 2 | 2 | 6 yes | yes |
| 9b | expiry | Sat 13 Mar 10:00: H's hold lapses, 48 hours after step 1 | 5 | 0 | 1 | yes | 2 | 2 | 6 yes | yes |
| 10 | reversed | Sat 13 Mar 12:00: X cancels (from 9b) | 4 | 0 | 2 | yes | 2 | 2 | 6 yes | yes: nothing sells while closed |
```

After:

```text
| 8 | expiry | 10:00 H tries to pay for the held seat; it is refused as a new booking, and the held seat showed as a clash to the guide at 09:00 | 5 | 1 | 0 | yes | 2 | 2 | 6 yes | yes |
| 9 | expiry | Sat 13 Mar 10:00: H's hold lapses, 48 hours after step 1 | 5 | 0 | 1 | yes | 2 | 2 | 6 yes | yes |
| 10 | reversed | Sat 13 Mar 12:00: X cancels (from 9) | 4 | 0 | 2 | yes | 2 | 2 | 6 yes | yes: nothing sells while closed |
| 11 | reversed | (from step 8) Fri 12 Mar 16:00 the guide deletes the busy time and a read reopens the departure; 17:00 H tries to pay for the held seat, whose 48 hours run to Sat 13 Mar 10:00 | 6 if it can be paid; 5 if not | 0 or 1 | 0 | no | - | - | 6 yes either way | the close is over; which happens is **undecided**: R13 |
| 12 | at the same time | A second departure, Sun 21 Mar, 09:00 to 13:00, 4 sold, no hold, busy 13:30 to 14:30 held; Mon 15 Mar 10:00 traveller V starts a checkout for 2 seats; 10:01 the guide moves the start to 10:00, so it runs to 14:00 and closes at once; 10:03 V's checkout completes | 6 | 0 | 0 | yes | 2 | 2 | 6 yes | 2 <= 2 yes |
```

Edit 2 of 6.

Before:

```text
- Step 8: a hold is a seat reserved without payment, and a booking is a purchase of seats in a single checkout [E: context/glossary.md]. So H's payment is a checkout that starts after the close [I]. Rule 4 closes the departure to new bookings and D6 lets a checkout already started complete [E: prds/PRD-001-guide-calendar-sync.md]. Neither names a held seat, so the sources do not say which of 8a and 8b holds [I]. 8a breaks identity B by one seat: 3 sold after the close against 2 started at it [I]. 8b keeps the identity, but the seat the guide promised lapses at step 9b, and a hold ends with no reminder to anyone [E: context/glossary.md]. Rule 4 shows a clash for a departure with bookings [E: prds/PRD-001-guide-calendar-sync.md], and STORY-004 AC4 shows no clash on a departure with no bookings and no checkout under way [E: stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md]. So on a departure whose only taken seat is a hold, the guide would see nothing [I]. This is R3.
```

After:

```text
- Step 8: paying for a seat held before the close is a new booking, which the closed departure refuses; the held seat shows as a clash to the guide, and the guide, not Waypoint, tells the traveller (rule 4, D21) [E: prds/PRD-001-guide-calendar-sync.md]. So identity B holds at 2 <= 2, and the guide sees the promise at 09:00, a day before it lapses at step 9 [I].
- Step 11: rule 4 refuses the held seat at the close, and no rule says what happens to that hold if the departure reopens within its 48 hours; PRD-001 Q13 asks it, and Sam Rivera leans to yes unless Waypoint's terms end a hold when its departure closes [E: prds/PRD-001-guide-calendar-sync.md]. Paid, 6 sold; not paid, the seat stays held to Sat 10:00 and then 1 is left. Identity A holds both ways, but a tester would pass one build and fail the other [I]. This is R13.
- Step 12: a checkout already started when an edit to the departure closes it completes, and its booking is a clash like any other (rule 4, D34) [E: prds/PRD-001-guide-calendar-sync.md].
```

Edit 3 of 6.

Before:

```text
| P4a | halfway | 11:02 M's checkout completes, if D6 reaches this close | 5 | 1 | 0 | leaving | 2 | 2 | 6 yes | 2 <= 2 yes |
| P4b | halfway | 11:02 M's checkout is stopped, if it does not | 3 | 1 | 2 | leaving | 2 | 0 | 6 yes | yes |
| P5a | expiry | (from P4a) 11:30 J pays for the held seat, if that payment completes | 6 | 0 | 0 | leaving | 2 | 3 | 6 yes | 3 <= 2 **no** |
| P5b | expiry | (from P4a) 11:30 J's payment is refused as a new booking; the hold lapses Sat 13 Mar 11:00, 48 hours after it was placed | 5 | 0 | 1 | leaving | 2 | 2 | 6 yes | yes |
```

After:

```text
| P4 | halfway | 11:02 M's checkout completes; it shows on the office's list as a clash, marked as made after the close | 5 | 1 | 0 | leaving | 2 | 2 | 6 yes | 2 <= 2 yes |
| P5 | expiry | 11:30 J tries to pay for the held seat; it is refused as a new booking, and the office, not Waypoint, tells J; the hold lapses Sat 13 Mar 11:00, 48 hours after it was placed | 5 | 0 | 1 | leaving | 2 | 2 | 6 yes | yes |
| P6 | reversed | Mon 15 Mar 10:00 traveller K, booked for 1 seat before the leaving, cancels; no guide is named yet, so K gets a full refund on request | 4 | 0 | 2 | leaving | 2 | 2 | 6 yes | yes: the freed seats do not sell while the close holds |
| P7 | person changes | Tue 16 Mar 10:00 the office names guide C, whose qualification covers the trip, in A's place; the close lifts; the office tells the booked travellers and marks each told | 4 | 0 | 2 | - | - | - | 6 yes | yes: open again, so 2 seats can sell |
| P8 | reversed | Fri 19 Mar 09:00, within seven days of being told of guide C and before the start, M cancels both seats and gets a full refund on request | 2 | 0 | 4 | - | - | - | 6 yes | yes |
```

Edit 4 of 6.

Before:

```text
Rule 11 closes a departure that still names a guide who left, to new bookings, and D6 and rule 4 speak only of a checkout already started when a read closes the departure [E: prds/PRD-001-guide-calendar-sync.md]. Both P4a and P4b keep identity B, but the sources do not say which happens, and a tester would pass one build and fail the other [I]. D6 leaves the payment flow as it is, in the season freeze and after it [E: decisions/DEC-007-checkout-under-way-completes.md]. Stopping M part way would change that flow [I]. This is R4.
```

After:

```text
Rule 11 closes a departure that still names a guide who left, to new bookings, and a checkout already started when it closes completes and its booking stands, shown on the office's list as a clash made after the close (D22, D35) [E: prds/PRD-001-guide-calendar-sync.md]. So P4 completes M's checkout, and identity B holds at 2 <= 2; D22 settled R4 [I].
```

Edit 5 of 6.

Before:

```text
P5a is step 8a again under the leaving close: a held seat paid after it sells one seat more than the checkouts started at it, 3 against 2, and rule 11, like rule 4, names no held seat [I]. So R3 reaches every close a read or a leaving makes [I]. A hand close (rule 13) is the glossary's block, a date or time a guide marks as unavailable [E: context/glossary.md]. No rule of PRD-001 says what a hand close does to a held seat or a checkout under way, and this model assumes PRD-001 leaves that as it is today, so R3 and R4 do not reach a hand close [A].
```

After:

```text
P5 is step 8 under the leaving close: paying for a seat held before it closes is a new booking, which the closed departure refuses, and the office, not Waypoint, tells the traveller (rule 11; D21, D38) [E: prds/PRD-001-guide-calendar-sync.md]. P6 to P8 move seats and money, never a close: a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request, and only naming a guide in the leaver's place lifts the close (rules 11 and 17; D41, D45, D49) [E: prds/PRD-001-guide-calendar-sync.md]. A hand close (rule 13) is a block a guide or the office marks by hand [E: context/glossary.md]. No rule of PRD-001 says what a hand close does to a held seat or a checkout under way, and this model assumes PRD-001 leaves that as it is today, as grill session 2's lens walk recorded without asking [A].
```

Edit 6 of 6.

Before:

```text
INV-4 breaks at step 8a and at P5a, and is undecided at P4: two breaks, R3 (every close a read or a leaving makes) and R4 [I].
```

After:

```text
INV-4 holds at every step but step 11, which the sources leave open: R13, PRD-001 Q13 [I].
```

#### MD-16. Walk INV-5: the kept choice, the leaving close, refusals, refunds and the edit

File: `models/MOD-001-departure-availability.md` · From: the task, gap 1; D20, D25, D41; rules 15 and 17

Step 5 was undecided on R6, which D25 settled. Steps 10 and 11 rested on DEC-020 call 18, which D41 reverses. New windows test each close's own route: a refused naming, the leaver taken off, the remaining guide named again, a refund, an edit's lift, and an edit's lift on a broken feed.

Edit 1 of 7.

Before:

```text
| 5 | late | A new busy 10:00 to 11:00 is read | 0 or 1 | 0 | 0 | yes if step 3's keep open was kept; no if not | not said | **undecided** |
```

After:

```text
| 5 | late | A new busy 10:00 to 11:00 is read | 0 | 0 | 0 | yes | yes: step 3's keep open was kept, and applies from the next busy time (rule 3, D25) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 2 of 7.

Before:

```text
| 6 | halfway | (from 5, choice close) A deletes it; the next read fails | 1 | 0 | 0 | no | no: rule 6 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| 6 | halfway | (from step 4) The office sets close again with no busy time over the departure; a new busy 10:00 to 11:00 is read and closes it; A deletes it and the next read fails | 1 | 0 | 0 | no | no: rule 6 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 3 of 7.

Before:

```text
| 10 | person changes | The office records that A has left: A's feed and busy times go (rule 11) | 0 | 0 | 1 | no | no: closed until another guide is named | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| 10 | person changes | The office records that A has left: A's feed and busy times go (rule 11) | 0 | 0 | 1 | no | no: closed until another guide is named in A's place | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 4 of 7.

Before:

```text
| 11 | person changes | The office names guide C; C busy 10:00 to 11:00 | 1 | 0 | 0 | no | no: stays closed by C's busy time | yes [E: stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md] |
```

After:

```text
| 11 | person changes | The office names guide C in A's place; C's qualification covers the trip; C busy 10:00 to 11:00 | 1 | 0 | 0 | no | no: the naming lifts L, and C's busy time closes it | yes [E: stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md] |
```

Edit 5 of 7.

Before:

```text
| 14 | reversed | (from step 11) C removes their own feed at 14:00; the next refresh comes later | 1 until the next refresh, then 0 | 0 | 0 | no, then yes | the busy time is deleted at once and its block lifts at the next refresh (rule 7; Scope, Remove a feed) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| 14 | reversed | (from step 11) C removes their own feed at 14:00; the next refresh comes later | 1 until the next refresh, then 0 | 0 | 0 | no, then yes | the busy time is deleted at once and its block lifts at the next refresh (rule 7; Scope, Remove a feed) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 15 | person changes | (from step 10) The office names guide E, whose qualification covers rock climbing only, on this glacier walk | 0 | 0 | 1 | no | no: rule 15 refuses the naming, and A is still named | yes [E: stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md] |
| 16 | person changes | (from step 10, the departure also naming guide B, free that day) The office takes A off it | 0 | 0 | 1 | no | no: only naming a guide in A's place lifts the close (D41) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 17 | person changes | (from step 16) The office names B, already on the departure, in A's place | 0 | 0 | 1 or 0 | no or yes | not said | **undecided**: R12 |
| 18 | reversed | (from step 10) A booked traveller cancels before a guide is named and gets a full refund on request (rule 17, D45) | 0 | 0 | 1 | no | no: a refund frees a seat and lifts no close | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 19 | reversed | (a fresh start, choice close) A's busy 10:00 to 11:00 is held and closes the departure; Mon 15 Mar 10:00 the office moves the start to 11:30, so it runs 11:30 to 15:30 | 0 | 0 | 0 | yes | yes: at once, before any read (rule 2, D20) | yes [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md] |
| 20 | halfway | As step 19, but A's feed cannot be read since 09:00 | 0 by rule 2; 1 by rule 6 | 0 | 0 | yes or no | not said | **undecided**: R10 |
```

Edit 6 of 7.

Before:

```text
| - | expiry | Does not apply: no close ends by time alone; a busy close lasts while the feed holds the time, a hand close until it is reopened, a leaving close until the guide is no longer named [I] | | | | | | |
```

After:

```text
| - | expiry | Does not apply: no close ends by time alone; a busy close lasts while the feed holds the time and it overlaps, a hand close until it is reopened, a leaving close until the office names a guide in the leaver's place [I] | | | | | | |
```

Edit 7 of 7.

Before:

```text
Step 5: rule 3 says the office's choice never reopens a departure a busy time has closed while the feed still reads busy [E: prds/PRD-001-guide-calendar-sync.md]. That reads as if a choice set then exists and waits, but it does not say the choice is kept [I]. Row 3 says only that an office setting it to open sees rule 5's office words and the departure stays closed; for a guide who tries, row 3 says the choice stays as it was, and for the office it does not [E: prds/PRD-001-guide-calendar-sync.md]. STORY-010 AC8 reads in general: when the office sets a departure to close or to keep open, the choice holds at the next read [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md]. On its own that leans to the choice being kept [I]. But its example E19 sets keep open with no busy time over the departure [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md], and in this case rule 5 still holds the departure closed at the next read while the feed reads busy, so AC8 cannot hold here as written, and it does not say whether the choice waits for the busy time to clear [I]. With the choice kept, step 5 gives B = 0 and the departure open; with it dropped, B = 1 and closed [I]. This is R6.
```

After:

```text
Step 5: rule 3 keeps a choice set while a busy time holds the departure closed, tells the office so, and applies it from the next busy time (D25) [E: prds/PRD-001-guide-calendar-sync.md]. D25 settled R6.

Steps 10, 11 and 15 to 18: a departure that still names a guide who left stays closed until the office names another guide in that guide's place, only that lifts the close, and taking the leaver off does not (rule 11, D41, which reverses DEC-020 call 18) [E: prds/PRD-001-guide-calendar-sync.md]. A naming rule 15 refuses leaves the departure as it was, so A is still named and L stays 1 [I]. Step 17 reaches a case the sources leave open: B is already named, and rule 11 does not say whether naming B in A's place is naming another guide in that guide's place [I]. Lifted, a group set for two guides sells to one guide, the case RISK-001 R28 names; kept, the office must find a guide not on the departure, or cancel [I]. This is R12.

Steps 19 and 20: an edit lifts a close at once, as STORY-010 E22 has it [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md]. Step 20 meets rule 6, which keeps closed everything a broken feed blocked until a read works; that is R10 [I].
```

#### MD-17. Walk INV-10: walked again under D26 and D30 to D33

File: `models/MOD-001-departure-availability.md` · From: the task, gap 2; PRD-001-grill sessions 2 and 3

The station must walk INV-10 again before it is done: D26, D30, D31 and D33 change what one closure is and when the second count moves. Steps 3 and 8 were undecided on R9 and R5; step 6 counted a moved time again, which D30 narrows. The new walk adds the edit's close and lift, a hand-closed departure and two pilot guides on one departure.

Edit 1 of 2.

Before:

```text
Identity: 0 <= second <= first. Pilot guide A; departures D1 Sat 15 May 2027 09:00 to 13:00 and D2 10:30 to 12:00, as STORY-019 E3 [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md].

| Step | Window | Event | First | Second | Identity | Holds |
|---|---|---|---|---|---|---|
| 1 | start | The pilot starts | 0 | 0 | 0 <= 0 | yes |
| 2 | start | Tentative T1 10:00 to 11:00 is read and closes D1 and D2 | 2 | 0 | 0 <= 2 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 3 | at the same time | The same read held busy B1 10:15 to 11:00, which also overlaps D1 and D2 | 4 if one closure is one busy time on one departure; 2 if it is a departure going from open to closed | 0 | 0 <= 4 or 0 <= 2 | identity holds both ways; the value is **undecided**: R9 |
| 4 | halfway | A deletes T1; the next read fails | 4 | 0 | 0 <= 4 | yes: unchanged at a failed read [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md] |
| 5 | late | The read after works and finds T1 gone | 4 | 2 | 2 <= 4 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 6 | reversed | Tentative T2 10:00 to 11:00 closes D1 and D2; it moves to 10:30 to 11:30 before firming up | 8 | 4 | 4 <= 8 | yes: the moved time counts again [E: decisions/DEC-020-prd-001-story-rulings.md] |
| 7 | reversed | A later read shows T2 busy at 10:30 to 11:30: it firms up and is stored as busy | 8 | 4 | 4 <= 8 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 8 | reversed | A marks T2 tentative again; a read stores the mark (rule 1); then A deletes it and a read works | 8 | 6 by rule 14's trigger; 4 by the count's name | 6 <= 8 or 4 <= 8 | identity holds both ways; the value is **undecided** |
| 9 | person changes | Tentative T3 09:00 to 10:00 closes D1 only (10:00 does not pass D2's 10:30 start); A then removes the feed | 9 | 6 or 4 | holds | yes: removal deletes the time and moves neither count [E: prds/PRD-001-guide-calendar-sync.md] |
| 10 | person changes | A company feed tied to A, holding a tentative time, moves to guide B (call 32) | unchanged for A | unchanged for A | holds | yes: call 32 deletes the busy times held for A from that feed, as removing a feed does [E: decisions/DEC-020-prd-001-story-rulings.md]; removal keeps both counts [E: prds/PRD-001-guide-calendar-sync.md]; for guide B, the next read closes B's departures and adds to B's first count [I] |
| 11 | expiry | Week-six export on 23 June 2027 (start 12 May + 42 days); one time still tentative | its closures in the first only | unchanged | holds | yes [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md] |
| 12 | expiry | Counts deleted after the read, by 30 June 2027 | 0 | 0 | 0 <= 0 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| - | at an edge of time | Does not apply beyond INV-3: a count moves when a close does, so the minute edges are INV-3's [I] | | | | |

Step 8: rule 14 says the second count goes up when a read that works finds a time still marked tentative gone from the feed or shown free, and a time firms up when a later read shows it busy at the same start and end [E: prds/PRD-001-guide-calendar-sync.md]. The count itself is named closures from tentative times that never firmed up, in rule 14, the Goals row and DEC-008 [E: decisions/DEC-008-tentative-and-all-day-times-close.md]. T2 firmed up at step 7 and was still marked tentative when it left at step 8, so the trigger adds 2 and the name adds 0 [I]. The share the Goals row reads against one in ten moves with it: at 40 closures in the first count, 3 under the name is 7.5%, and 5 under the trigger is 12.5%, either side of the line at which rule 2 is looked at again [I]. This is R5.

Steps 4 to 12 are worked with one closure per busy time on each departure. Step 3: rule 14 counts "one each time a busy time closes a departure" [E: prds/PRD-001-guide-calendar-sync.md]. Rule 2 says a busy time closes a departure if and only if their times overlap [E: prds/PRD-001-guide-calendar-sync.md], and STORY-003 AC5 speaks of a departure closed by two busy times [E: stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md]. Read that way, B1 closes D1 and D2 though T1 already closed them, and the first count is 4 [I]. Read as a departure going from open to closed, B1 closes nothing, and from step 3 on B1 keeps D1 and D2 closed, so T2 and T3 close nothing either: the walk ends at 2 and 2, a share of 100%, against 6 or 4 of 9 under the first reading, 67% or 44% [I]. Within one read the second reading cannot even say whether T1 or B1 made the closure [I]. The sources do not say which reading holds. This is R9.
```

After:

```text
Identity: 0 <= second <= first; first + 1 when a departure open to new bookings closes because one or more of the guide's busy times now overlap it, at a read or an edit; second + 1 when a read that works finds the last busy time holding a closure with no mark gone or shown free. Pilot guide A, solo; departures D1 Sat 15 May 2027 09:00 to 13:00 and D2 10:30 to 12:00, as STORY-019 E3 [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md].

| Step | Window | Event | First | Second | Identity | Holds |
|---|---|---|---|---|---|---|
| 1 | start | The pilot starts | 0 | 0 | 0 <= 0 | yes |
| 2 | at the same time | One read brings tentative T1 10:00 to 11:00 and busy B1 10:15 to 11:00; both overlap D1 and D2, which close; B1 is firm, so both closures are marked | 2 | 0 | 0 <= 2 | yes: one closure per departure, however many busy times close it at once (D26) [E: prds/PRD-001-guide-calendar-sync.md] |
| 3 | reversed | A deletes T1; the next read works | 2 | 0 | 0 <= 2 | yes: B1 still holds both closures [E: prds/PRD-001-guide-calendar-sync.md] |
| 4 | reversed | A deletes B1; the next read works; both closures end | 2 | 0 | 0 <= 2 | yes: a firm busy time held them, so neither counts (D31) [E: prds/PRD-001-guide-calendar-sync.md] |
| 5 | halfway | Tentative T2 10:00 to 11:00 is read and closes D1 and D2, no mark | 4 | 0 | 0 <= 4 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 6 | reversed | T2 moves to 10:30 to 11:30 before firming up, still overlapping both | 4 | 0 | 0 <= 4 | yes: a moved time that still overlaps starts no new closure (D30) [E: decisions/DEC-031-moved-time-starts-no-new-closure.md] |
| 7 | reversed | A later read shows T2 busy at 10:30 to 11:30: it firms up, and both closures are marked | 4 | 0 | 0 <= 4 | yes (D31) [E: prds/PRD-001-guide-calendar-sync.md] |
| 8 | reversed | A marks T2 tentative again; a read stores the mark; then A deletes it and a read works; both closures end | 4 | 0 | 0 <= 4 | yes: the firming up marked them, so neither counts (D32) [E: prds/PRD-001-guide-calendar-sync.md] |
| 9 | halfway | Tentative T3 09:00 to 10:00 closes D1 only (10:00 does not pass D2's 10:30 start); A deletes it; the next read fails | 5 | 0 | 0 <= 5 | yes: unchanged at a failed read [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md] |
| 10 | late | The read after works and finds T3 gone; D1's closure ends with no mark | 5 | 1 | 1 <= 5 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 11 | person changes | Tentative T4 11:30 to 12:30 closes D1 and D2; A removes the feed | 7 | 1 | 1 <= 7 | yes: removal ends both closures uncounted (rule 14) [E: prds/PRD-001-guide-calendar-sync.md] |
| 12 | person changes | A connects the feed again; tentative T5 08:00 to 09:00 only touches D1; A moves D1's start to 08:30, so D1 runs 08:30 to 12:30 and closes at once | 8 | 1 | 1 <= 8 | yes: an edit that closes an open departure counts once (D20, D26) [E: factory/runs/RUN-2026-12-20-25/grill-transcript.md] |
| 13 | reversed | A moves D1's start back to 09:00; the close lifts at once and the closure ends | 8 | 1 | 1 <= 8 | yes: an edit's lift counts nothing, and the mark goes with it (D33) [E: prds/PRD-001-guide-calendar-sync.md] |
| 14 | reversed | A moves D1's start to 08:30 again; then A deletes T5 and a read works | 9, then 9 | 1, then 2 | 2 <= 9 | yes: the edit back starts a new closure with a fresh mark, and it counts when T5 goes (D33) [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md] |
| 15 | person changes | A closes D2 by hand; tentative T6 10:45 to 11:15 overlaps D1 and D2; then A deletes it and a read works | 10, then 10 | 2, then 3 | 3 <= 10 | yes: D1 closes and counts; D2, closed by hand, is not open to new bookings, so T6 starts no closure there [E: factory/runs/RUN-2026-12-20-25/grill-transcript.md] |
| 16 | person changes | On an outfitter account, a company feed tied to pilot guide B holds a tentative time that closed B's departure D3; the tie moves to guide C (call 32) | unchanged for B | unchanged for B | holds | yes: call 32 deletes the busy times held for B from that feed, as removing a feed does [E: decisions/DEC-020-prd-001-story-rulings.md], and a closure that ends that way is not counted [E: prds/PRD-001-guide-calendar-sync.md] |
| 17 | person changes | Outfitter departure D4 names pilot guides B and E; one read brings B's tentative T8 and E's busy B9, both overlapping D4, which closes; later both go | 1 for B, for E, or for each | 0 or 1 for B | holds every way | the values are **undecided**: R11 |
| 18 | expiry | Week-six export on 23 June 2027 (start 12 May + 42 days); one closure of A's still going, with no mark | its closure in the first only | unchanged | holds | yes [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md] |
| 19 | expiry | Counts and marks deleted after the read, by 30 June 2027 | 0 | 0 | 0 <= 0 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| - | at an edge of time | Does not apply beyond INV-3: a count moves when a close does, so the minute edges are INV-3's [I] | | | | |

Steps 2 to 8 follow rule 14 as D26, D30, D31 and D32 set it, and give the figures of its tester sentences: a busy and a tentative time closing one departure in one read add one closure per departure and nothing to the second count, whichever goes first; a moved time that still overlaps adds nothing; a time that firms up, is marked tentative again and then goes adds nothing to the second count [E: prds/PRD-001-guide-calendar-sync.md]. D26 to D32 settled R5 and R9 [I]. DEC-020 call 28, that a moved time counts again, now holds only where the moved time closes a departure that was open (D30) [E: prds/PRD-001-guide-calendar-sync.md].

Steps 12 to 14 follow D33 and grill session 3's lens walk on it: an edit that makes a time overlap starts a closure, an edit's lift ends one uncounted, and an edit that makes the same tentative time overlap again starts a new closure with a fresh mark [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. Step 15 follows grill session 2's lens walk: a departure closed by hand, or by a leaving, is not open to new bookings, so a busy time landing on it starts no closure [E: factory/runs/RUN-2026-12-20-25/grill-transcript.md].

Step 17 reaches a case the sources leave open. Rule 14 counts per pilot guide, and counts a departure once however many busy times close it at once; the Goals row sums the second count over the first across the pilot guides [E: prds/PRD-001-guide-calendar-sync.md]. Neither says whose counts the one closure of D4 joins, nor whether E's firm time marks it for B [I]. Counted for each, the summed first count is 2 for one departure going from open to closed; counted for one, no rule says which; with a mark for each guide, B's second count rises by 1 where a shared mark keeps it at 0 [I]. This is R11.
```

Edit 2 of 2.

Before:

```text
INV-2, INV-8 and INV-9 held in every window walked. INV-3, INV-4, INV-5 and INV-10 each reach a case the sources leave open: R8; R3 and R4; R6; R5 and R9 [I].
```

After:

```text
INV-2, INV-8 and INV-9 held in every window walked. INV-3, INV-4, INV-5 and INV-10 hold where R3 to R9 reached, under the decisions that settled them. Five cases the sources leave open remain: INV-3 rows 15 and 16 (R10, R14), INV-4 step 11 (R13), INV-5 steps 17 and 20 (R12, R10) and INV-10 step 17 (R11) [I].
```

#### MD-18. Contradiction check: settled verdicts, and the new rules and decisions

File: `models/MOD-001-departure-availability.md` · From: the skill's step 6

Nine rows gave verdicts on R1 to R9, now settled. Rules 15 to 17, row 11 and D18 to D49 share terms with seven invariants and were never checked. The pair count is redone over 122 items.

Edit 1 of 20.

Before:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 14, who may change it rows 1 to 10 (W1 to W10), D1 to D17 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls. 176 pairs are listed; 684 share no term and are left out.
```

After:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D49 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 234 pairs are listed; 986 share no term and are left out.
```

Edit 2 of 20.

Before:

```text
| INV-1 | D11 (DEC-012); D17 (DEC-019) | changes | to read an all-day or zone-less time in each departure's local time, the read keeps the form of the start and end, which rule 1's only does not name; a guide with a 09:00 Paris and a 09:00 Auckland departure on 13 March has one all-day busy time that covers 23:00 UTC 12 March to 23:00 UTC 13 March for one, and 11:00 UTC 12 March to 11:00 UTC 13 March for the other, so it cannot be kept as one pair of moments [I]. R7 |
```

After:

```text
| INV-1 | D11 (DEC-012); D17 (DEC-019); D24 (DEC-027) | changes | rule 1 now keeps each start and end in the form the feed gives (D24) [E: prds/PRD-001-guide-calendar-sync.md], which D11 and D17 need: a guide with a 09:00 Paris and a 09:00 Auckland departure on 13 March has one all-day busy time that covers 23:00 UTC 12 March to 23:00 UTC 13 March for one, and 11:00 UTC 12 March to 11:00 UTC 13 March for the other, so it is kept as a date [I]. INV-1 gains the form. R7, settled by D24 |
| INV-1 | rule 16; D19 (DEC-022); W11 | holds | the link is what the guide pastes, not what a read brings; it is kept as a secret and deleted with the feed [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-1 | D31 (DEC-032) | changes | each closure keeps one mark, with no time, while it lasts, so INV-1 gains the marks beside the counts [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 3 of 20.

Before:

```text
| INV-2 | rule 2; D1 (DEC-013); D7 (DEC-008); D11 (DEC-012); D17 (DEC-019) | holds | the walk's rows 1 to 6 follow their words: 09:00 + 4 h = 13:00; a multi-day end at Mon 00:00 Paris; real moments over the clock change [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-2 | rule 2; D1 (DEC-013); D7 (DEC-008); D11 (DEC-012); D17 (DEC-019); D20 (DEC-023) | holds | the walk's rows 1 to 7 follow their words: 09:00 + 4 h = 13:00; a multi-day end at Mon 00:00 Paris; real moments over the clock change; an edit moves the span, and overlap is judged again at once [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-2 | rule 15; D40 (DEC-040); D41 (DEC-041) | holds | D40's award that expires before the departure ends and D41's departures that have not ended name a departure's end [E: prds/PRD-001-guide-calendar-sync.md]; neither moves a span [I] |
```

Edit 4 of 20.

Before:

```text
| INV-3 | rule 2 | breaks | walk rows 12 to 14: an edit moves the span to 10:00 to 14:00, and a held 13:30 to 14:00 now overlaps; no source says when that is judged, and judged only at the next read, 1 seat sells on a departure the busy time overlaps [I]. R8 |
```

After:

```text
| INV-3 | rule 2; D20 (DEC-023) | changes | walk rows 12 to 14: an edit to 10:00 closes the departure at 15:00 against the held 13:30 to 14:00, and the edit back lifts it at 16:00, so no seat sells on the overlapped span [E: prds/PRD-001-guide-calendar-sync.md]. INV-3 gains the edit. R8, settled by D20 |
| INV-3 | rule 6 | breaks | walk row 15: an edit at 16:00 moves the departure clear of a busy time held from a feed that cannot be read; rule 2 lifts the close at once and rule 6 keeps it until a read works; lifted, 1 seat can sell on a time the broken feed may hold busy [I]. R10 |
```

Edit 5 of 20.

Before:

```text
| INV-3 | D1; D7; D11; D17; rule 5 | holds | walk rows 1 to 6 and 9: touching at 09:00 and 13:00 does not close; 08:00 UTC is 09:00 Paris and closes; tentative counts as busy [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-3 | D1; D7; D11; D17; rule 5; D23 (DEC-026) | holds | walk rows 1 to 6 and 9: touching at 09:00 and 13:00 does not close; 08:00 UTC is 09:00 Paris and closes; tentative counts as busy; D23 tells the guide how zone-less times are read, and D17 stands [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 6 of 20.

Before:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6 | holds | walk rows 10 and 11: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6; W3; D25 (DEC-028) | breaks | walk rows 10 and 11 hold: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md]. Walk row 16: no rule says whether a switch from keep open to close, with a held busy time over the departure, closes it at once or at the next read; at the next read, 1 seat can sell in between [I]. R14 |
| INV-3 | rule 4; D34 (DEC-034) | holds | walk row 13: a checkout already started when an edit closes the departure completes, and its booking is a clash [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 7 of 20.

Before:

```text
| INV-4 | rule 4; D6 (DEC-007) | breaks | the checkout part holds (walk steps 4 to 7: 2 sold after the close <= 2 started at it). The held seat does not: if H's payment at 10:00 completes, 3 sold after the close > 2 started at it; if refused, the hold lapses at Sat 13 Mar 10:00 with nobody told [E: context/glossary.md]. R3 |
```

After:

```text
| INV-4 | rule 4; D6 (DEC-007); D21 (DEC-024); D34 (DEC-034) | breaks | walk steps 4 to 8 and 12 hold: 2 sold after a read's close and 2 after an edit's, each <= 2 started at it, and H's payment at 10:00 refused, so 2 <= 2 [E: prds/PRD-001-guide-calendar-sync.md]. R3, settled by D21. Walk step 11: a departure that reopens while a refused hold has hours to run sells 6 if the hold can be paid and 5 if not, and no source says which [I]. R13, PRD-001 Q13 |
```

Edit 8 of 20.

Before:

```text
| INV-4 | rule 11; D9 (DEC-014); D12 (DEC-014) | breaks | walk P3 to P5: a 2-seat checkout started 10:59, the leaving close at 11:00; sold after the close is 2 if D6 reaches this close and 0 if not; D6 names only a read's close [E: prds/PRD-001-guide-calendar-sync.md]. R4. A held seat paid after the leaving close makes 3 sold after it against 2 started, as step 8a [I]. R3 |
```

After:

```text
| INV-4 | rule 11; D9 (DEC-014); D12 (DEC-014); D22 (DEC-025); D35 (DEC-035); D38 (DEC-038) | holds | walk P3 to P5: M's checkout, started at 10:59, completes after the leaving close at 11:00, so 2 sold after it <= 2 started; J's held seat is refused, and the office tells J [E: prds/PRD-001-guide-calendar-sync.md]. R4, settled by D22; R3 at this close, by D21 and D38 |
```

Edit 9 of 20.

Before:

```text
| INV-4 | rule 8; C4 | holds | a closed seat shows to travellers as closed by hand; no seat figure moves [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-4 | rule 8; C4 | holds | a closed seat shows to travellers as closed by hand; no seat figure moves [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-4 | rule 17; D43 (DEC-043); D44 (DEC-044); D45 (DEC-045); D46 (DEC-046); D49 (DEC-047) | holds | a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request; support holds or refunds a balance; D46's check can end in a cancellation with a full refund [E: prds/PRD-001-guide-calendar-sync.md]. In walk P6 to P8 each refund frees seats and the sum stays 6, a balance moves money and no seat, and a cancelled departure leaves the model (Edges) [I] |
```

Edit 10 of 20.

Before:

```text
| INV-5 | rule 3; W3 | breaks | walk step 5: whether a keep open set while a busy time holds the departure closed is kept; kept gives B = 0 and open at the next busy time, dropped gives B = 1 and closed; STORY-010 AC8 leans to kept, but its example has no busy time over the departure [I]. R6 |
```

After:

```text
| INV-5 | rule 3; W3; D25 (DEC-028) | holds | walk step 5: the keep open set at step 3 is kept and applies from the next busy time, so the new busy time gives B = 0 and the departure open [E: prds/PRD-001-guide-calendar-sync.md]. R6, settled by D25 |
```

Edit 11 of 20.

Before:

```text
| INV-5 | rule 2; D3 (DEC-004); C1; call 6; rule 5; W4 | holds | walk steps 2 to 4: two busy times give B = 2 and closed; the office cannot reopen; with both gone, B = 0 and open at the next read [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-5 | rule 2; D3 (DEC-004); C1; call 6; rule 5; W4; D20 (DEC-023) | holds | walk steps 2 to 4 and 19: two busy times give B = 2 and closed; the office cannot reopen; with both gone, B = 0 and open at the next read; an edit clear of the busy time opens it at once [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 12 of 20.

Before:

```text
| INV-5 | rule 6; D10 (DEC-011); call 4; call 17; call 22; call 36 | holds | walk step 6: a failed read keeps B = 1 [E: prds/PRD-001-guide-calendar-sync.md]; untying a broken feed deletes its times, and the words shown on a refused reopen move no close [E: decisions/DEC-020-prd-001-story-rulings.md] |
```

After:

```text
| INV-5 | rule 6; D10 (DEC-011); call 4; call 17; call 22; call 36 | breaks | walk step 6 holds: a failed read keeps B = 1 [E: prds/PRD-001-guide-calendar-sync.md]; untying a broken feed deletes its times, and the words shown on a refused reopen move no close [E: decisions/DEC-020-prd-001-story-rulings.md]. Walk step 20: an edit clear of a busy time held from a feed that cannot be read gives B = 0 by rule 2 and B = 1 by rule 6 [I]. R10 |
```

Edit 13 of 20.

Before:

```text
| INV-5 | rule 11; D9; D12; D15 (DEC-017); W9; call 8; call 18; call 33 | holds | walk steps 10 and 11: L = 1 until the guide who left is no longer named, even with another guide named; the office cannot reopen by hand meanwhile [E: decisions/DEC-020-prd-001-story-rulings.md] |
```

After:

```text
| INV-5 | rule 11; D9; D12; D15 (DEC-017); D41 (DEC-041); W9; call 8; call 18; call 33 | breaks | walk steps 10, 11 and 16 hold: L = 1 until the office names another guide in A's place, and taking A off does not lift it, so D41 reverses call 18 [E: prds/PRD-001-guide-calendar-sync.md]; the office cannot reopen by hand meanwhile (call 33) [E: decisions/DEC-020-prd-001-story-rulings.md]. Walk step 17: naming B, already on the departure, in A's place gives L = 0 or 1, and no source says which [I]. R12 |
| INV-5 | rule 15; D18 (DEC-021); D39 (DEC-039); D40 (DEC-040) | holds | walk step 15: a naming rule 15 refuses leaves the departure as it was, so A is still named and L stays 1; an activity edit refused under D41 moves no close [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-5 | W8; D13 (DEC-015); D48 | holds | whoever records the leaving, L = 1 from that moment; the message to the guide or the office moves no close [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-5 | rule 17; D45 (DEC-045); D46 (DEC-046); D49 (DEC-047) | holds | walk step 18: a refund frees a seat and lifts no close; D46's cancellation leaves the model (Edges) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 14 of 20.

Before:

```text
| INV-6 | rule 5; W4; rule 3; W3; D3; C1 | holds | rule 3 says the choice never reopens a departure a busy time closed while the feed reads busy; Sam Rivera ruled that rule 5 wins over the office's choice [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-6 | rule 5; W4; rule 3; W3; D3; C1; D25 (DEC-028) | holds | rule 3 says the choice never reopens a departure a busy time closed while the feed reads busy, and a choice set then is kept for the next busy time; Sam Rivera ruled that rule 5 wins over the office's choice [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-6 | rule 2; D20 (DEC-023) | changes | an edit that moves the departure clear of a busy time lifts its close at once [E: prds/PRD-001-guide-calendar-sync.md]; the edit leaves the feed as it was, so the time still reads busy there [I]; once the time no longer overlaps the departure, rule 5 no longer holds it [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. INV-6 gains the overlap |
```

Edit 15 of 20.

Before:

```text
| INV-6 | rule 11; call 33 | holds | the leaving close also cannot be reopened by hand while the guide is named [E: decisions/DEC-020-prd-001-story-rulings.md] |
```

After:

```text
| INV-6 | rule 11; call 33; D41 (DEC-041) | holds | the leaving close also cannot be reopened by hand while the guide is named [E: decisions/DEC-020-prd-001-story-rulings.md], and only a naming in the leaver's place lifts it [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 16 of 20.

Before:

```text
| INV-9 | rule 7; W1; W2; rule 14 | holds | walk step 6: removal deletes the busy times and leaves the counts [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-9 | rule 7; W1; W2; rule 14; rule 16 | holds | walk step 6: removal deletes the busy times and leaves the counts, and the feed's link, which is not a busy time, is deleted with it [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 17 of 20.

Before:

```text
| INV-10 | rule 14; D7 (DEC-008) | breaks | walk step 8: a time firmed up at step 7, marked tentative again and then gone adds 2 by rule 14's trigger and 0 by the count's name; at 40 closures that is 12.5% against 7.5%, either side of one in ten [I]. R5. Walk step 3: what one closure is moves the first count, R9 |
```

After:

```text
| INV-10 | rule 14; D7 (DEC-008); D26 (DEC-029); D27; D30 (DEC-031); D31 (DEC-032); D32; D33 | changes | walk steps 2 to 15 give rule 14's tester sentences: a busy and a tentative time in one read add 1 closure per departure and 0 to the second count, a moved time adds nothing, a firmed-up time that goes adds 0 to the second count, an edit's lift adds nothing [E: prds/PRD-001-guide-calendar-sync.md]. INV-10's identity now counts one closure per departure, keeps one mark, and names the routes that count nothing. R5 and R9, settled by D26 to D32 |
```

Edit 18 of 20.

Before:

```text
| INV-10 | rule 2 | breaks | walk step 3: rule 2's if and only if makes B1 close D1 and D2 though T1 already closed them, so the first count is 4; read as open to closed it is 2, and the walk ends at 6 or 4 of 9 against 2 of 2 [I]. R9 |
```

After:

```text
| INV-10 | rule 2; D20 (DEC-023) | holds | walk steps 12 to 14: an edit that closes an open departure adds 1 to the first count, an edit's lift ends the closure uncounted, and an edit back onto the time starts a new closure with a fresh mark [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md] |
```

Edit 19 of 20.

Before:

```text
| INV-10 | rule 1; rule 5; rule 6; rule 7; rule 11; rule 12 | holds | walk steps 4, 5 and 9: a failed read moves nothing; removal, leaving and untying delete times and keep counts [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md] |
```

After:

```text
| INV-10 | rule 1; rule 5; rule 6; rule 7; rule 11; rule 12; rule 13 | holds | walk steps 9 to 11, 15 and 16: a failed read moves nothing; removal, leaving and untying delete times and end closures uncounted [E: prds/PRD-001-guide-calendar-sync.md]; a busy time landing on a departure closed by hand starts no closure [E: factory/runs/RUN-2026-12-20-25/grill-transcript.md] |
| INV-10 | W9; rule 3; D4 (DEC-005); D15 (DEC-017) | breaks | walk step 17: two pilot guides' times close one departure that names both; rule 14 counts per guide and once per departure, and does not say whose counts the one closure joins, nor whether one guide's firm time marks it for the other; counted for each, the summed first count is 2 for one closure [I]. R11 |
```

Edit 20 of 20.

Before:

```text
| INV-10 | D8 (DEC-009); call 25; call 28; call 32; C7 | holds | walk steps 6, 10 to 12: a moved time counts again, and the export goes to Sam Rivera once, outside any screen [E: decisions/DEC-020-prd-001-story-rulings.md]; the counts are deleted by 30 June 2027 at the latest, and Q2 may change what is kept [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-10 | D8 (DEC-009); call 25; call 28; call 32; C7 | holds | walk steps 6, 16, 18 and 19: call 28's moved time counts again only where it closes a departure that was open (D30) [E: decisions/DEC-031-moved-time-starts-no-new-closure.md]; the export goes to Sam Rivera once, outside any screen [E: decisions/DEC-020-prd-001-story-rulings.md]; the counts and marks are deleted by 30 June 2027 at the latest, and Q2 may change what is kept [E: prds/PRD-001-guide-calendar-sync.md] |
```

#### MD-19. Reconciliation: R10 to R14 appended, open for Sam Rivera

File: `models/MOD-001-departure-availability.md` · From: the skill's step 7

Five cases the sources leave open, each raised as a break and never closed by the model's own reading.

Edit 1 of 2.

Before:

```text
| R9 | break | INV-10 against rules 2 and 14: what one closure is in the first count | When two busy times overlap one departure, is that two closures, one per busy time, or one, the departure going from open to closed? | A: one per busy time on each departure, as rule 2's if and only if and STORY-003 AC5's departure closed by two busy times read; no PRD change, recorded as a decision. B: one per departure going from open to closed; amend rule 14's first sentence; gives up a fresh grade, and within one read it cannot say which busy time made the closure. C: leave it; gives up a share at week six that two builds compute differently (walk INV-10: 6 or 4 of 9 against 2 of 2) | A: rule 14 already says one each time a busy time closes a departure, and rule 2 defines closes per busy time [I]; cost: a guide with a standing busy time adds to the first count with every tentative time on top of it, which lowers the share | settled | B, against the recommended A: one per departure going from open to closed (PRD-001 D26, `decisions/DEC-029-count-a-departure-once.md`); a busy time that moves but still overlaps starts no new closure (D30, `decisions/DEC-031-moved-time-starts-no-new-closure.md`); and a closure counts as never firmed up only if no firm busy time held it (D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G26, G30 and G31 | Sam Rivera | 2027-01-08 | real: medium (0.6); recommendation holds: medium (0.6), lower if Sam Rivera reads the share as departures wrongly closed |
```

After:

```text
| R9 | break | INV-10 against rules 2 and 14: what one closure is in the first count | When two busy times overlap one departure, is that two closures, one per busy time, or one, the departure going from open to closed? | A: one per busy time on each departure, as rule 2's if and only if and STORY-003 AC5's departure closed by two busy times read; no PRD change, recorded as a decision. B: one per departure going from open to closed; amend rule 14's first sentence; gives up a fresh grade, and within one read it cannot say which busy time made the closure. C: leave it; gives up a share at week six that two builds compute differently (walk INV-10: 6 or 4 of 9 against 2 of 2) | A: rule 14 already says one each time a busy time closes a departure, and rule 2 defines closes per busy time [I]; cost: a guide with a standing busy time adds to the first count with every tentative time on top of it, which lowers the share | settled | B, against the recommended A: one per departure going from open to closed (PRD-001 D26, `decisions/DEC-029-count-a-departure-once.md`); a busy time that moves but still overlaps starts no new closure (D30, `decisions/DEC-031-moved-time-starts-no-new-closure.md`); and a closure counts as never firmed up only if no firm busy time held it (D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G26, G30 and G31 | Sam Rivera | 2027-01-08 | real: medium (0.6); recommendation holds: medium (0.6), lower if Sam Rivera reads the share as departures wrongly closed |
| R10 | break | INV-3 and INV-5 against rules 2 and 6: an edit moves a departure clear of a busy time held from a feed that cannot be read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, does its close lift at once, as rule 2 says, or stay until a read works, as rule 6 says? | A: lift at once, as rule 2 and D20; gives up rule 6's guard, so the departure sells on a time the broken feed may now hold busy (INV-3 row 15: 1 seat). B: stay closed until a read works, as rule 6; gives up sales on a departure edited clear of every held busy time, until the feed is fixed. C: lift at once and tell the guide the feed is broken; gives up new words on a screen | B: rule 6 is the narrower rule, and keeps the PRD's lean in D3 and D16 that a wrong close costs less than a wrong open [I]; cost: an edited departure that overlaps nothing stays closed while its feed is broken, and rule 2 gains a line | open | none yet | Sam Rivera | 2027-02-26 | real: medium (0.6), needs a broken feed and an edit in the same window; recommendation holds: medium (0.5), lower if the engineering estimate (Q3) finds broken feeds mended in minutes |
| R11 | break | INV-10 against rule 14 and row 9: two pilot guides on one departure | When the busy times of two pilot guides close one outfitter departure that names both, whose counts does the one closure join, and does one guide's firm time mark it for the other? | A: the closure joins the first count of each pilot guide whose busy time closed it, with one shared mark; gives up a sum across guides that counts each departure once. B: it joins the counts of the guide who leads it only; gives up the other guide's times, which go uncounted. C: a closure and a mark per guide, judged on that guide's times alone; gives up rule 14's open to new bookings, since the second guide's closure starts on a departure already closed | A: rule 14 counts per pilot guide and D26 counts a departure once per closure, so each guide whose time closed it sees it once [I]; cost: the Goals row's sum across guides counts a two-guide departure twice | open | none yet | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording that a departure can name two guides, as RISK-001 R28 notes; recommendation holds: medium (0.5) |
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | open | none yet | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: medium (0.6) |
| R13 | break | INV-4 against rules 4 and 11 and D21: a refused hold on a departure that reopens within its 48 hours | PRD-001 Q13: if a departure reopens while a hold refused at its close still has hours to run, can the hold be paid? | A: yes, as a new booking on an open departure (INV-4 step 11: 6 sold); gives up nothing in the model, if Waypoint's terms allow it. B: no, the hold ended at the close; gives up the traveller's seat, though the traveller did nothing wrong | A, as Sam Rivera leans in PRD-001 Q13, unless the terms read under Q2 end a hold when its departure closes [E: prds/PRD-001-guide-calendar-sync.md]; cost: none to INV-4, which holds either way | open | none yet; settles with PRD-001 Q13 | Sam Rivera | 2027-02-26 | real: medium (0.5), identity A holds both ways but a tester passes one build and fails the other; recommendation holds: low (0.4), waits on the terms |
| R14 | break | INV-3 against rule 3 and row 3: the office sets close while a held busy time overlaps a departure kept open | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit; gives up STORY-010 AC8's next read, which changes. B: at the next read, as STORY-010 AC8 reads; gives up the seats that sell in between (INV-3 row 16: 1 seat). C: at once, and the office is told it closed; gives up new words on a screen | A: the busy time is already held, so nothing new is read, D20's reason for an edit [I]; cost: STORY-010 AC8 and E15 gain a line | open | none yet | Sam Rivera | 2027-02-26 | real: medium (0.6); recommendation holds: medium (0.6), lower if the engineering estimate (Q3) makes judging on a choice costly |
```

Edit 2 of 2.

Before:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. Every row adds at least a D-entry to the approved PRD, which is Amber and needs a fresh grade.
```

After:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8, when the model was walked again against PRD-001 as grill sessions 2 to 4 left it; each is open for Sam Rivera, and R13 settles with PRD-001 Q13.
```

#### MD-20. Output contract: the baseline, trade-off and check dates

File: `models/MOD-001-departure-availability.md` · From: `--stale`; the output contract

The baseline named PRD-001 at its 2026-12-20 state; the trade-off and check date named R1 to R9 only.

Edit 1 of 3.

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-20, with its grill record, D1 to D17, DEC-002, DEC-003 to DEC-019 and DEC-020's calls 2 to 36; no model in the register before this one |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, with its grill record (sessions 1 to 4), D1 to D49, DEC-002, DEC-003 to DEC-047 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

Edit 2 of 3.

Before:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I] |
```

After:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I]. Of R10 to R14, the recommended answers to R10 and R14 each add a line to PRD-001 and change a story, R11 and R12 need a decision only, and R13 settles with PRD-001 Q13 [I] |
```

Edit 3 of 3.

Before:

```text
| Check date | Each row's needed-by date, 2027-01-08, when DEC-020's calls are read back against PRD-001. The model's own: 2027-06-30, PRD-001's headline check date, when the invariants are read against support's record of every pilot double-booking and the pilot counts |
```

After:

```text
| Check date | Each row's needed-by date: 2027-01-08 for R1 to R9, when DEC-020's calls are read back against PRD-001, and 2027-02-26 for R10 to R14, before any build. The model's own: 2027-06-30, PRD-001's headline check date, when the invariants are read against support's record of every pilot double-booking and the pilot counts |
```

#### MD-21. Change log: the walk again

File: `models/MOD-001-departure-availability.md` · From: the format

Every change gets its line.

Before:

```text
- 2026-12-22 · Change log: the line of 2026-12-21 from PRD-001's grill session 4 reads as applied, on Sam Rivera's yes to S4-45; RUN-2026-12-22-3, from the sweep after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes. Evidence still 0.69.
```

After:

```text
- 2026-12-22 · Change log: the line of 2026-12-21 from PRD-001's grill session 4 reads as applied, on Sam Rivera's yes to S4-45; RUN-2026-12-22-3, from the sweep after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes. Evidence still 0.69.
- 2026-12-22 · Walked again in RUN-2026-12-22-8 against PRD-001 as grill sessions 2 to 4 left it: the header names PRD-001 at approved of 2026-12-22; links gain DEC-020 to DEC-032, DEC-034 to DEC-047 and RISK-001; terms settled and six added; INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, each with its reason; the walks of INV-2 to INV-5 and INV-10 redone; events and edges widened; the contradiction check redone over 122 items; R10 to R14 raised for Sam Rivera; on Sam Rivera's yes. Evidence from 0.69 to 0.76.
```

#### RT-1. Track record: R1 to R9 notes name the settling decision

File: `record/track-record.md` · From: SKILL.md, the track record

The skill: when a decision settles a row, the note names the decision, and the call stays as called.

Edit 1 of 9.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R3 | Break: a seat held before a read closes the departure can be paid after the close, so 3 sold after close exceeds the 2 checkouts under way; recommend B, refuse the payment as a new booking and show the held seat as a clash | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; read when Sam Rivera answers |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R3 | Break: a seat held before a read closes the departure can be paid after the close, so 3 sold after close exceeds the 2 checkouts under way; recommend B, refuse the payment as a new booking and show the held seat as a clash | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; read when Sam Rivera answers; settled by PRD-001 D21 (`decisions/DEC-024-held-seat-refused-at-close.md`), grill session 2, G21 in RUN-2026-12-20-25 |
```

Edit 2 of 9.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R4 | Break: a checkout under way when a guide's leaving (rule 11) closes the departure is not named in D6; recommend A, it completes as D6 says | medium (0.6) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R4 | Break: a checkout under way when a guide's leaving (rule 11) closes the departure is not named in D6; recommend A, it completes as D6 says | medium (0.6) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D22 (`decisions/DEC-025-checkout-completes-at-a-leaving.md`), G22 in RUN-2026-12-20-25 |
```

Edit 3 of 9.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R5 | Break: a tentative time firmed up, made tentative again, then gone moves the second count differently by trigger and by name; recommend A, count it per rule 14's trigger, no PRD change | medium (0.6) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R5 | Break: a tentative time firmed up, made tentative again, then gone moves the second count differently by trigger and by name; recommend A, count it per rule 14's trigger, no PRD change | medium (0.6) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D27 and D32, resting on D31 (`decisions/DEC-032-one-mark-on-each-closure.md`), G27 and G32 in RUN-2026-12-20-25 |
```

Edit 4 of 9.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R6 | Break: keep open set while a busy time holds a departure closed; recommend A, the mark is kept and applies once the busy time clears | high (0.7) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R6 | Break: keep open set while a busy time holds a departure closed; recommend A, the mark is kept and applies once the busy time clears | high (0.7) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D25 (`decisions/DEC-028-keep-open-kept-and-office-told.md`), G25 in RUN-2026-12-20-25 |
```

Edit 5 of 9.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R1 | Change: block and held read two ways against the glossary; recommend the glossary's Block gains the feed sense | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R1 | Change: block and held read two ways against the glossary; recommend the glossary's Block gains the feed sense | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D29, not a root decision, G29 in RUN-2026-12-20-25 |
```

Edit 6 of 9.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R2 | Change: clash carries two meanings; recommend a glossary Clash row, D6's count stays support's record | high (0.7) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R2 | Change: clash carries two meanings; recommend a glossary Clash row, D6's count stays support's record | high (0.7) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D28 (`decisions/DEC-030-count-every-late-checkout.md`), G28 in RUN-2026-12-20-25 |
```

Edit 7 of 9.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R7 | Change: rule 1's start and end against D11 and D17; recommend recording the reading as a decision, no PRD change | medium (0.5) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R7 | Change: rule 1's start and end against D11 and D17; recommend recording the reading as a decision, no PRD change | medium (0.5) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D24 (`decisions/DEC-027-start-and-end-keep-their-form.md`), G24 in RUN-2026-12-20-25 |
```

Edit 8 of 9.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R8 | Break: no source says when overlap is judged again after a departure is edited; judged only at the next read, a seat sells on a departure a held busy time now overlaps; recommend A, judge at once on the edit against the busy times already held | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-24, rework of RUN-2026-12-20-23 after its fail grade; queued for Sam Rivera |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R8 | Break: no source says when overlap is judged again after a departure is edited; judged only at the next read, a seat sells on a departure a held busy time now overlaps; recommend A, judge at once on the edit against the busy times already held | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-24, rework of RUN-2026-12-20-23 after its fail grade; queued for Sam Rivera; settled by PRD-001 D20 (`decisions/DEC-023-overlap-judged-again-on-edit.md`), G20 in RUN-2026-12-20-25 |
```

Edit 9 of 9.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R9 | Break: two busy times on one departure make two closures or one in rule 14's first count, moving the week-six share (67% or 44% against 100% in the walk); recommend A, one per busy time on each departure, no PRD change | medium (0.6) | 2027-01-08 | open | RUN-2026-12-20-24; queued for Sam Rivera |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R9 | Break: two busy times on one departure make two closures or one in rule 14's first count, moving the week-six share (67% or 44% against 100% in the walk); recommend A, one per busy time on each departure, no PRD change | medium (0.6) | 2027-01-08 | open | RUN-2026-12-20-24; queued for Sam Rivera; settled against the call by PRD-001 D26 (`decisions/DEC-029-count-a-departure-once.md`), with D30 and D31, G26, G30 and G31 in RUN-2026-12-20-25 |
```

#### RT-2. Track record: rows for R10 to R14

File: `record/track-record.md` · From: SKILL.md, the track record

Each new break is one call, appended at the end, outcome open.

Before:

```text
| 2026-12-21 | grill-me | DEC-032 | A closure counts as never firmed up only if no firm busy time held it; one mark per closure, deleted with the counts | medium (0.5) | 2027-02-26 | open | RUN-2026-12-20-25; PRD-001 D31 and D32, grill session 2, G31 and G32 |
```

After:

```text
| 2026-12-21 | grill-me | DEC-032 | A closure counts as never firmed up only if no firm busy time held it; one mark per closure, deleted with the counts | medium (0.5) | 2027-02-26 | open | RUN-2026-12-20-25; PRD-001 D31 and D32, grill session 2, G31 and G32 |
| 2026-12-22 | domain-model | MOD-001 R10 | Break: an edit moves a departure clear of a busy time held from a feed that cannot be read; rule 2 lifts the close at once, rule 6 keeps it; recommend B, it stays closed until a read works | medium (0.6) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera |
| 2026-12-22 | domain-model | MOD-001 R11 | Break: two pilot guides' times close one departure that names both; rule 14 does not say whose counts the one closure joins; recommend A, each guide whose time closed it, with one shared mark | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera |
| 2026-12-22 | domain-model | MOD-001 R12 | Break: naming a guide already on the departure in a leaver's place may or may not lift rule 11's close; recommend A, only a guide not already named lifts it | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera |
| 2026-12-22 | domain-model | MOD-001 R13 | Break: a hold refused at a close, on a departure that reopens within its 48 hours, may or may not be paid (PRD-001 Q13); recommend A, it can, unless the terms end a hold at its close | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera; settles with PRD-001 Q13 |
| 2026-12-22 | domain-model | MOD-001 R14 | Break: an office switch from keep open to close, with a held busy time over the departure, applies at once or at the next read; recommend A, at once, as D20 for an edit | medium (0.6) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera |
```
