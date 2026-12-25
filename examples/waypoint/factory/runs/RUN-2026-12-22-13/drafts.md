---
id: RUN-2026-12-22-13-drafts
type: run
title: MOD-001 walked in full after grill sessions 5 and 6, drafts
status: draft
station: model
owner: Sam Rivera
links: [MOD-001, PRD-001, PRD-001-grill, RUN-2026-12-22-12-grade, DEC-025, DEC-030, DEC-048, DEC-049, DEC-050, DEC-051, DEC-052, DEC-053, DEC-054]
sources: [models/MOD-001-departure-availability.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, factory/runs/RUN-2026-12-22-12/grader.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-030-count-every-late-checkout.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, decisions/DEC-049-two-guides-one-closure-each-count.md, decisions/DEC-053-reopened-hold-can-be-paid.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 walked in full after grill sessions 5 and 6, drafts

MOD-001 failed its grade in RUN-2026-12-22-12, red: it had not been walked again after grill session 5, and since then session 6 has been applied too. This file drafts every change that brings MOD-001 up to date with PRD-001 as sessions 5 and 6 left it, by the `domain-model` skill: a full walk, every invariant against every rule and edge, D50 to D56 included, and each identity read against every step of its walk. It fixes the six findings of the grade, settles R13 by D55 (DEC-053), and raises two new breaks, R15 and R16, for Sam Rivera.

Each before below was matched exactly once in its real file on 2026-12-22. MF-1 to MF-19, TR-1 and TR-2 were applied in order to a copy of the workspace; MF-20 was applied on a second copy, with DEC-030 and DEC-048 to DEC-054 set to graded pass. The checks and the label audit are in `audit.md`. Nothing in the real MOD-001 or the track record was changed.

Apply in the order listed. The pair count (MF-2, MF-15) and the evidence share (MF-1, MF-19) are counted with every item applied, so a no to any item means counting them again. MF-20 waits until DEC-048 to DEC-054 each pass their own grade and DEC-030 its re-grade; the workspace check fails a link to a decision not graded pass. Its change log line takes the date it is applied. No invariant is edited without its reason: MF-5 to MF-8 each say why.

| File | Items | Edits |
|---|---|---|
| `models/MOD-001-departure-availability.md` | MF-1 to MF-19; MF-20 after the grades | 91 |
| `record/track-record.md` | TR-1, TR-2 | 5 |

2 files, 22 items, 96 edits.

## The items

#### MF-1. Frontmatter evidence, and the Links line: DEC-048 to DEC-054 wait

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 3; model-format.md

R10 to R14 cite DEC-048 to DEC-051 and DEC-053, and the walk now cites D54 and D56, whose root decisions are DEC-052 and DEC-054 (finding 3). The workspace check refuses a link to a decision not yet graded pass, and all seven are graded none, so the Links line says they wait for their grades, and MF-20 adds them once each passes. The evidence share is recounted on the applied copy.

Edit 1 of 2.

Before:

```text
evidence: 0.76
```

After:

```text
evidence: 0.77
```

Edit 2 of 2.

Before:

```text
Links: DEC-020 and DEC-021 to DEC-047 have each passed their own grade, so every decision a row cites is in links, with RISK-001.
```

After:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-047 are in links, with RISK-001. Each passed its own grade, but DEC-030 is back at graded none until its re-grade, since DEC-052's switch joined its count in RUN-2026-12-22-9. DEC-048 to DEC-054, which the rows and walks cite for D50 to D56, are at draft, graded none; each joins links once it passes its own grade, as Sam Rivera agreed for DEC-048 to DEC-051 in RUN-2026-12-22-9.
```

#### MF-2. Header: PRD-001 as sessions 5 and 6 left it, links, walks, pairs and result

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 1; corrections.md, 2026-12-22

The header still modelled PRD-001 as grill session 4 left it, with D1 to D49 and 122 items (finding 1). Sessions 5 and 6 amended rules 2, 3, 4, 11 and 17 the same day, so `--stale` could not see it.

Edit 1 of 5.

Before:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), with its grill record (sessions 1 to 4, G1 to G56) and the decisions it links: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-047 behind D1 to D49, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

After:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9, each confirmed by Sam Rivera), with its grill record (sessions 1 to 6, G1 to G63) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-054 behind D1 to D56, and RISK-001. DEC-048 to DEC-054 are at draft until their grade. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

Edit 2 of 5.

Before:

```text
Covers: when a departure is open to new bookings, and what closes it and lifts each close: a read, an edit to the departure, a hand close, a guide's leaving; the seats sold, held and left while a close holds it; which busy times a feed holds and for whom; the ties between company feeds and guides; the two pilot counts and the closure marks in rule 14.
```

After:

```text
Covers: when a departure is open to new bookings, and what closes it and lifts each close: a read, an edit to the departure, the office's switch to close, a hand close, a guide's leaving; the seats sold, held and left while a close holds it, and a held seat paid once the departure opens again; which busy times a feed holds and for whom; the ties between company feeds and guides; the two pilot counts and the closure marks in rule 14.
```

Edit 3 of 5.

Before:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17; every walk is in section 7.
```

After:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12; every walk is in section 7.
```

Edit 4 of 5.

Before:

```text
Pairs: 10 invariants against 122 items (rules 1 to 17, the eleven rows of who may change it, D1 to D49 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1220 pairs, 234 checked because they share a term, 986 left out because they share none.
```

After:

```text
Pairs: 10 invariants against 129 items (rules 1 to 17, the eleven rows of who may change it, D1 to D56 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1290 pairs, 257 checked because they share a term, 1033 left out because they share none.
```

Edit 5 of 5.

Before:

```text
Result: R1 to R9 were settled by Sam Rivera in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25), and under those decisions and D33 to D49 the walks of INV-3, INV-4, INV-5 and INV-10 hold where R1 to R9 reached. Walked again in RUN-2026-12-22-8: INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 change, each with its reason, and five cases the sources leave open are raised as breaks for Sam Rivera, R10 to R14, in section 9.
```

After:

```text
Result: R1 to R9 were settled in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25); R10, R11, R12 and R14 in session 5 (D50 to D53) and R13 in session 6 (D55), RUN-2026-12-22-9. Walked again in RUN-2026-12-22-8, when INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, and in RUN-2026-12-22-13: INV-3, INV-4 and INV-5 change for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; every walk holds under the decisions that settled R1 to R14; two cases the sources leave open, both in rule 14's counts, are raised as breaks for Sam Rivera, R15 and R16, in section 9.
```

#### MF-3. Terms: R10 to R14 settled, the switch, the reopened hold, R15 and R16

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 1; D50 to D56

Five term flags still asked R10, R12 and R14 as open, and R13's hold had no settled meaning (finding 1). D50 and D53 add to what closes and lifts, D52 and D56 to the leaving close and the office's list. The closure term names where R15 and R16 sit.

Edit 1 of 9.

Before:

```text
| Close (a busy time closes a departure) | Their spans overlap on real moments and, on an outfitter account, as the office chose, judged at each read that works and at once when the departure is edited [E: prds/PRD-001-guide-calendar-sync.md] | rules 2 and 3, D20 | none: one closure is one departure going from open to closed (D26), which settled R9; when a switch to close applies is R14 |
```

After:

```text
| Close (a busy time closes a departure) | Their spans overlap on real moments and, on an outfitter account, as the office chose, judged at each read that works, at once when the departure is edited and at once when the office switches it from keep open to close; after an edit moves a departure clear of a busy time held from a feed that cannot be read, the close stays until a read works [E: prds/PRD-001-guide-calendar-sync.md] | rules 2 and 3, D20, D50, D53 | none: one closure is one departure going from open to closed (D26), which settled R9; D50 settled R10, and D53 settled R14 |
```

Edit 2 of 9.

Before:

```text
| Hold (of a seat) | A seat a guide reserves for a named traveller without payment; it ends after 48 hours with no reminder to anyone [E: context/glossary.md] | glossary | none: at a close its payment is refused (D21), which settled R3; a departure that reopens within its 48 hours is R13 |
```

After:

```text
| Hold (of a seat) | A seat a guide reserves for a named traveller without payment; it ends after 48 hours with no reminder to anyone [E: context/glossary.md] | glossary; rules 4 and 11, D21, D55 | none: at a close its payment is refused (D21), which settled R3; once the departure opens again within its 48 hours it can be paid for, as a new booking (D55), which settled R13, with PRD-001 Q13 as its check |
```

Edit 3 of 9.

Before:

```text
| Checkout already started | A checkout started before a read, an edit or a guide's leaving closes the departure; it completes, and its booking is a clash like any other [E: prds/PRD-001-guide-calendar-sync.md] | rules 4 and 11, D6, D22, D34 | none: D22 settled R4 |
```

After:

```text
| Checkout already started | A checkout started before a read, an edit, the office's switch to close or a guide's leaving closes the departure; it completes, and its booking is a clash like any other [E: prds/PRD-001-guide-calendar-sync.md] | rules 4 and 11, D6, D22, D34, D54 | none: D22 settled R4, and D54 adds the switch |
```

Edit 4 of 9.

Before:

```text
| Office's choice | Per outfitter departure: close, keep open, or none made; with none made the departure closes as a solo guide's does; a choice set while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time [E: prds/PRD-001-guide-calendar-sync.md] | rule 3, D3, D25 | none: D25 settled R6; when a switch to close applies is R14 |
```

After:

```text
| Office's choice | Per outfitter departure: close, keep open, or none made; with none made the departure closes as a solo guide's does; a choice set while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time; a switch from keep open to close while a held busy time overlaps the departure closes it at once [E: prds/PRD-001-guide-calendar-sync.md] | rule 3, D3, D25, D53 | none: D25 settled R6, and D53 settled R14 |
```

Edit 5 of 9.

Before:

```text
| Pilot counts | Per pilot guide: the closures their busy times make, one each time a departure open to new bookings closes, however many busy times close it at once, and the closures from tentative times that never firmed up; no times [E: prds/PRD-001-guide-calendar-sync.md] | rule 14, D26, D30, D31 | none: D26 to D32 settled R5 and R9; whose counts a closure by two pilot guides joins is R11 |
```

After:

```text
| Pilot counts | Per pilot guide: the closures their busy times make, one each time a departure open to new bookings closes, however many busy times close it at once, and the closures from tentative times that never firmed up; no times [E: prds/PRD-001-guide-calendar-sync.md] | rule 14, D26, D30, D31, D51 | none: D26 to D32 settled R5 and R9; a closure two pilot guides' busy times make joins each one's first count, with one mark (D51), which settled R11 |
```

Edit 6 of 9.

Before:

```text
| Closure | One departure going from open to new bookings to closed because a busy time now overlaps it, at a read or at an edit; it ends when a read that works finds the last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it [E: prds/PRD-001-guide-calendar-sync.md] | rule 14; D26, D30, D33 | none |
```

After:

```text
| Closure | One departure going from open to new bookings to closed because a busy time now overlaps it, at a read or at an edit; it ends when a read that works finds the last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it [E: prds/PRD-001-guide-calendar-sync.md] | rule 14; D26, D30, D33, D50, D53 | How a closure ends when D50 keeps its departure closed after an edit. R15. Whether a switch's close starts one. R16 |
```

Edit 7 of 9.

Before:

```text
| Leaving close | The close rule 11 makes on a departure that still names a guide who left; only the office naming another guide in that guide's place lifts it, and taking the leaver off does not [E: prds/PRD-001-guide-calendar-sync.md] | rule 11; D41 | Whether naming a guide already on the departure counts. R12 |
```

After:

```text
| Leaving close | The close rule 11 makes on a departure that still names a guide who left; only the office naming another guide, not already named on it, in that guide's place lifts it, and taking the leaver off does not [E: prds/PRD-001-guide-calendar-sync.md] | rule 11; D41, D52 | none: D52 settled R12 |
```

Edit 8 of 9.

Before:

```text
| Office's list (after a leaving) | The leaving close's departures, with their held seats and bookings in order of whichever deadline comes first, a hold's end or a balance date, each booking marked as told, with the date [E: prds/PRD-001-guide-calendar-sync.md] | rules 11 and 17; D35, D38, D44 | none |
```

After:

```text
| Office's list (after a leaving) | The leaving close's departures, with their held seats and bookings in order of whichever deadline comes first, a hold's end or a balance date, each booking marked as told, with the date, and at a naming each held seat whose hold still runs marked as told too [E: prds/PRD-001-guide-calendar-sync.md] | rules 11 and 17; D35, D38, D44, D56 | none |
```

Edit 9 of 9.

Before:

```text
| Departure edit | A change to a departure's date, start time, length or meeting point; overlap is judged again at once against the busy times already held, to close it and to lift a close [E: prds/PRD-001-guide-calendar-sync.md] | rule 2; D20 | Whether it lifts a close held from a feed that cannot be read. R10 |
```

After:

```text
| Departure edit | A change to a departure's date, start time, length or meeting point; overlap is judged again at once against the busy times already held, to close it and to lift a close, except that the close of a busy time held from a feed that cannot be read stays until a read works [E: prds/PRD-001-guide-calendar-sync.md] | rule 2; D20, D50 | none: D50 settled R10 |
```

#### MF-4. Things that change together: the switch, D50 and the told held seat

File: `models/MOD-001-departure-availability.md` · From: D50, D53, D56

Line 68 still asked R10 (finding 1). D53 adds a close a departure's seats move with, and D56 adds the held seat to what the office marks told at a naming.

Edit 1 of 3.

Before:

```text
- **A departure and its seats.** Seats sold, held and left, and whether the departure is open, move in one step, because a sale against a closed departure is the failure the PRD exists to stop [I]. Who may change it: travellers buy and cancel; the guide holds; reads, edits, hand closes and a guide leaving close it, and each close lifts only by its own route (rules 2 to 5, 11, 13, 17).
```

After:

```text
- **A departure and its seats.** Seats sold, held and left, and whether the departure is open, move in one step, because a sale against a closed departure is the failure the PRD exists to stop [I]. Who may change it: travellers buy and cancel; the guide holds; reads, edits, the office's switch to close, hand closes and a guide leaving close it, and each close lifts only by its own route (rules 2 to 5, 11, 13, 17).
```

Edit 2 of 3.

Before:

```text
- **A departure's span and its closes.** An edit to a departure's date, start time, length or meeting point moves its span, by rule 2, D1 and D17 [E: prds/PRD-001-guide-calendar-sync.md], and with it which held busy times overlap it [I]. The closes are judged again at once on the edit, against the busy times already held, to close and to lift (D20) [E: prds/PRD-001-guide-calendar-sync.md]; whether a lift waits while the feed cannot be read is R10. Who may change it: whoever edits the departure.
```

After:

```text
- **A departure's span and its closes.** An edit to a departure's date, start time, length or meeting point moves its span, by rule 2, D1 and D17 [E: prds/PRD-001-guide-calendar-sync.md], and with it which held busy times overlap it [I]. The closes are judged again at once on the edit, against the busy times already held, to close and to lift (D20) [E: prds/PRD-001-guide-calendar-sync.md]; while the feed cannot be read, the lift waits until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md]. Who may change it: whoever edits the departure.
```

Edit 3 of 3.

Before:

```text
- **A guide leaving an outfitter account.** Their feed is removed, a company feed tied to them is untied, every busy time held for them is deleted, and departures still naming them close [E: prds/PRD-001-guide-calendar-sync.md]. These move together because each follows from the one recording of the leaving [I]. Who may change it: the guide or the office (row 8). The close lifts only when the office names another guide in the leaver's place, and the office's list orders the held seats and bookings and marks each traveller told (rules 11 and 17; D41, D44) [E: prds/PRD-001-guide-calendar-sync.md].
```

After:

```text
- **A guide leaving an outfitter account.** Their feed is removed, a company feed tied to them is untied, every busy time held for them is deleted, and departures still naming them close [E: prds/PRD-001-guide-calendar-sync.md]. These move together because each follows from the one recording of the leaving [I]. Who may change it: the guide or the office (row 8). The close lifts only when the office names another guide in the leaver's place, and the office's list orders the held seats and bookings and marks each traveller told, and at the naming each traveller whose hold still runs, while a guide already named does not count as another (rules 11 and 17; D41, D44, D52, D56) [E: prds/PRD-001-guide-calendar-sync.md].
```

#### MF-5. INV-3, changed: the switch closes at once, and D50's exception

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 1; rules 2 and 3; D50, D53

INV-3 said a busy time closes a departure if and only if their spans overlap. Under D50 a departure an edit moves clear of a busy time held from a feed that cannot be read stays closed until a read works, so the only if fails there; under D53 a switch to close is judged at once. A test basis using INV-3 as its oracle would fail a build that follows D50 (finding 1).

Before:

```text
INV-3 · A busy time closes a departure if and only if their spans overlap, judged at each read that works and at once when the departure's date, start time, length or meeting point is edited; times that only touch do not; all-day and zone-less times are read in the departure's local time.
Identity: closes = (busy start < departure end) and (busy end > departure start), compared as real moments.
Source: PRD-001 rules 2 and 3; D1, D3, D4, D7, D11, D17, D20.
```

After:

```text
INV-3 · A busy time closes a departure if and only if their spans overlap, judged at each read that works, at once when the departure's date, start time, length or meeting point is edited, and at once when the office switches it from keep open to close; times that only touch do not; all-day and zone-less times are read in the departure's local time; one exception: after an edit moves a departure clear of a busy time held from a feed that cannot be read, that busy time keeps it closed until a read works.
Identity: closes = (busy start < departure end) and (busy end > departure start), compared as real moments; or, for a busy time held from a feed that cannot be read, it closed the departure before an edit moved it clear and no read has worked since.
Source: PRD-001 rules 2 and 3; D1, D3, D4, D7, D11, D17, D20, D50, D53.
```

#### MF-6. INV-4, changed: the switch's close, and a held seat paid once the departure opens again

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 2; D53, D54, D55

Identity B named a read's, an edit's and a leaving's close, not D53's switch, whose checkout D54 now completes (finding 2). D55 lets a seat held before a close be paid once the departure opens again within its 48 hours, so identity B is read while a close holds, not after it for good.

Before:

```text
INV-4 · A departure's seats always add up, and after a close a seat sells only through a checkout already started at the close; a seat held before the close is not paid for while the close holds.
Identity A: seats sold + seats held + seats left = maximum group size.
Identity B: seats sold after the close <= seats in checkouts already started at the close, for a read's, an edit's or a guide's leaving's close.
Source: glossary (seat, hold, booking, maximum group size); PRD-001 rules 4 and 11; D6, D21, D22, D34, D38. A hand close is left to today's behaviour [A].
```

After:

```text
INV-4 · A departure's seats always add up, and while a close holds it a seat sells only through a checkout already started at the close; a seat held before the close is not paid for while the close holds, and can be paid for once the departure opens again within its 48 hours.
Identity A: seats sold + seats held + seats left = maximum group size.
Identity B: seats sold while a close holds <= seats in checkouts already started at the close, for a read's, an edit's, the office's switch's or a guide's leaving's close.
Source: glossary (seat, hold, booking, maximum group size); PRD-001 rules 4 and 11; D6, D21, D22, D34, D38, D53, D54, D55. A hand close is left to today's behaviour [A].
```

#### MF-7. INV-5, changed: B judged at a switch, D50's wait, and D52's other guide

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 1; D50, D52, D53

B was judged at a read and at an edit only, and lifted at an edit even from a broken feed (finding 1). D53 adds the switch, D50 holds the lift until a read works, and D52 reads rule 11's another guide as one not already named on the departure.

Before:

```text
Identity: open if and only if B + H + L = 0, where B = busy times whose closes are in force, judged at each read that works and at once on an edit to the departure (rules 2, 3, 5, 6; D20, D25; after a feed is removed or a tie moved, its closes stay in force until the next refresh: Scope, DEC-020 call 32), H = 1 if closed by hand, until reopened by its own route (Scope; rule 13), L = 1 from a guide's leaving, on a departure that names that guide when the leaving is recorded, until the office names another guide in that guide's place; taking the leaver off does not lift it, nor does a naming rule 15 refuses (rules 11, 15; D41).
Source: PRD-001 rules 2, 3, 5, 6, 7, 11, 12, 13, 15; D20, D25, D41; DEC-020 calls 2, 9, 15, 32, 33.
```

After:

```text
Identity: open if and only if B + H + L = 0, where B = busy times whose closes are in force, judged at each read that works, at once on an edit to the departure and at once on the office's switch to close, except that an edit does not lift the close of a busy time held from a feed that cannot be read until a read works (rules 2, 3, 5, 6; D20, D25, D50, D53; after a feed is removed or a tie moved, its closes stay in force until the next refresh: Scope, DEC-020 call 32), H = 1 if closed by hand, until reopened by its own route (Scope; rule 13), L = 1 from a guide's leaving, on a departure that names that guide when the leaving is recorded, until the office names another guide, not already named on it, in that guide's place; taking the leaver off does not lift it, nor does a naming rule 15 refuses (rules 11, 15; D41, D52).
Source: PRD-001 rules 2, 3, 5, 6, 7, 11, 12, 13, 15; D20, D25, D41, D50, D52, D53; DEC-020 calls 2, 9, 15, 32, 33.
```

#### MF-8. INV-10, source: D51

File: `models/MOD-001-departure-availability.md` · From: D51; R15, R16

D51 settles whose counts a closure two pilot guides make joins, and the identity already counts per guide and keeps one mark, so only the source line changes. R15 and R16 leave the identity as it reads until Sam Rivera decides them.

Before:

```text
Source: PRD-001 rule 14; D7, D8, D20, D26, D30, D31, D32, D33; DEC-020 call 28, as D30 narrows it.
```

After:

```text
Source: PRD-001 rule 14; D7, D8, D20, D26, D30, D31, D32, D33, D51; DEC-020 call 28, as D30 narrows it.
```

#### MF-9. Events: the naming, the switch, the edit, the hold and a cancel after a leaving

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 1; D50, D52 to D56

The Office's choice set row still asked R14, and the hold row R13 (finding 1). D52, D55 and D56 add to the naming, D53 and D54 to the switch, D50 to the edit, and D56 to the week to cancel.

Edit 1 of 5.

Before:

```text
| Guide named on a departure | The office names a guide whose qualification covers the trip (rule 15) | The leaving close, lifted only by a naming in the leaver's place (D41); the busy times applied; the told marks (rule 17) [E: prds/PRD-001-guide-calendar-sync.md] | INV-5 |
```

After:

```text
| Guide named on a departure | The office names a guide whose qualification covers the trip (rule 15) | The leaving close, lifted only by a naming in the leaver's place (D41), not by naming a guide already on it (D52); the busy times applied; the told marks, on bookings and on held seats whose hold still runs (rule 17, D56); a held seat that can then be paid for (D55) [E: prds/PRD-001-guide-calendar-sync.md] | INV-4, INV-5 |
```

Edit 2 of 5.

Before:

```text
| Office's choice set | The office chooses close or keep open | Closes; a choice set while a busy time holds the departure closed is kept and the office told (D25); when a switch to close applies is R14 [E: prds/PRD-001-guide-calendar-sync.md] | INV-3, INV-5, INV-6 |
```

After:

```text
| Office's choice set | The office chooses close or keep open | Closes; a choice set while a busy time holds the departure closed is kept and the office told (D25); a switch from keep open to close over a held busy time closes at once (D53), and a checkout under way completes (D54) [E: prds/PRD-001-guide-calendar-sync.md] | INV-3, INV-4, INV-5, INV-6, INV-10 |
```

Edit 3 of 5.

Before:

```text
| Departure edited | Whoever edits a departure changes its date, start time, length or meeting point | Span, overlap, closes and lifts, at once (D20); a checkout under way completes (D34); the counts (D33) [E: prds/PRD-001-guide-calendar-sync.md] | INV-2, INV-3, INV-4, INV-5, INV-6, INV-10 |
```

After:

```text
| Departure edited | Whoever edits a departure changes its date, start time, length or meeting point | Span, overlap, closes and lifts, at once (D20), but a close held from a feed that cannot be read stays until a read works (D50); a checkout under way completes (D34); the counts (D33) [E: prds/PRD-001-guide-calendar-sync.md] | INV-2, INV-3, INV-4, INV-5, INV-6, INV-10 |
```

Edit 4 of 5.

Before:

```text
| Hold placed, paid or lapsed | The guide; the traveller; 48 hours | Seats; a payment after a close is refused as a new booking (D21); after the departure reopens, R13 [E: prds/PRD-001-guide-calendar-sync.md] | INV-4 |
```

After:

```text
| Hold placed, paid or lapsed | The guide; the traveller; 48 hours | Seats; a payment after a close is refused as a new booking (D21); once the departure opens again within its 48 hours, it can be paid for (D55) [E: prds/PRD-001-guide-calendar-sync.md] | INV-4 |
```

Edit 5 of 5.

Before:

```text
| Traveller cancels after a leaving | Before a guide is named, or within seven days of being told of a new one (rule 17; D45, D49) | Seats; support's full refund [E: prds/PRD-001-guide-calendar-sync.md] | INV-4 |
```

After:

```text
| Traveller cancels after a leaving | Before a guide is named, or within seven days of being told of a new one, or, for a seat held before the close and paid after the naming, seven days from being told or paying, whichever is later (rule 17; D45, D49, D56) | Seats; support's full refund [E: prds/PRD-001-guide-calendar-sync.md] | INV-4 |
```

#### MF-10. Edges: the switch's checkout, the reopened hold, the week and the booking records

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 2; D54, D55, D56

The payment flow, holds and booking records edges named three closes, not D53's switch (finding 2), and the holds edge still asked Q13 as R13. D56 adds a week to cancel for a hold paid after a naming.

Edit 1 of 4.

Before:

```text
| Booking and payment flow | A checkout under way at a read's, an edit's or a guide's leaving's close, which completes (D6, D22, D34); a refused checkout on a closed departure, a held seat's payment included (D21) | No model; its rules were not checked, beyond D6's word that the pilot leaves the payment flow as it is [E: decisions/DEC-007-checkout-under-way-completes.md] |
```

After:

```text
| Booking and payment flow | A checkout under way at a read's, an edit's, the office's switch's or a guide's leaving's close, which completes (D6, D22, D34, D54); a refused checkout on a closed departure, a held seat's payment included (D21) | No model; its rules were not checked, beyond D6's word that the pilot leaves the payment flow as it is [E: decisions/DEC-007-checkout-under-way-completes.md] |
```

Edit 2 of 4.

Before:

```text
| Holds | A held seat on a departure a read, an edit or a guide's leaving closes, refused at payment (D21); whether it can be paid once the departure reopens within its 48 hours (Q13, R13) | No model; hold expiry belongs to the strategy's second bet [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| Holds | A held seat on a departure a read, an edit, the office's switch or a guide's leaving closes, refused at payment (D21), and payable once the departure opens again within its 48 hours (D55), which Q13's answer checks and a no reverses | No model; hold expiry belongs to the strategy's second bet [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 3 of 4.

Before:

```text
| Payouts and refunds | After a guide's leaving: rule 17's full refund on request, before a guide is named or within seven days of being told of a new one, support's hold or refund of a balance, whether the payout on a departure that still names a leaver is held, if payout follows the named guide, and whether the payout run skips a departure still closed (PRD-001 D42, D43, D45, D46, D49); support steps in the pilot, with the payment flow as it is (D6) [I] | No model; open until Q14 and Q15 are answered |
```

After:

```text
| Payouts and refunds | After a guide's leaving: rule 17's full refund on request, before a guide is named or within seven days of being told of a new one, or of paying for a seat held before the close, whichever is later (D56), support's hold or refund of a balance, whether the payout on a departure that still names a leaver is held, if payout follows the named guide, and whether the payout run skips a departure still closed (PRD-001 D42, D43, D45, D46, D49, D56); support steps in the pilot, with the payment flow as it is (D6) [I] | No model; open until Q14 and Q15 are answered |
```

Edit 4 of 4.

Before:

```text
| Booking records | When each departure closed, by a read, an edit or a leaving, and the count of checkouts completed after a close (Q12; D28, D34, D35) [E: prds/PRD-001-guide-calendar-sync.md] | No model; open until 2027-02-26 |
```

After:

```text
| Booking records | When each departure closed, by a read, an edit, the office's switch or a leaving, and the count of checkouts completed after a close (Q12; D28, D34, D35, D54) [E: prds/PRD-001-guide-calendar-sync.md] | No model; open until 2027-02-26 |
```

#### MF-11. Walk INV-3: rows 15 and 16 settled, row 17 for a switch while the feed is broken

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 1; D50, D53; STORY-010 AC8 and E23; the session 5 lens walk

Rows 15 and 16 still walked R10 and R14 as undecided, and row 16 cited STORY-010 AC8 for the next read, which AC8 no longer says (finding 1).

Edit 1 of 4.

Before:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), real moments. Departure: Sat 13 Mar 2027, 09:00 to 13:00 Paris (UTC+1), so 08:00 to 12:00 UTC, as STORY-002 E1 [E: stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md].
```

After:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), real moments; or, held from a feed that cannot be read, the busy time closed the departure before an edit moved it clear, and no read has worked since (D50). Departure: Sat 13 Mar 2027, 09:00 to 13:00 Paris (UTC+1), so 08:00 to 12:00 UTC, as STORY-002 E1 [E: stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md].
```

Edit 2 of 4.

Before:

```text
| 15 | halfway | As row 14, but the guide's feed cannot be read from 15:30 | no | yes | no by the identity | rule 2 lifts the close at once (D20); rule 6 says nothing a broken feed blocked reopens until a read works [E: prds/PRD-001-guide-calendar-sync.md] | **undecided**: R10 |
```

After:

```text
| 15 | halfway | As row 14, but the guide's feed cannot be read from 15:30 | no | yes | yes, by the broken feed's clause, until a read works | an edit leaves the close of a busy time held from a feed that cannot be read until a read works (rule 2, D50) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 3 of 4.

Before:

```text
| 16 | person changes | Outfitter departure, keep open set; a held busy time 10:00 to 11:00 overlaps it, so it is open; Thu 11 Mar 15:00 the office sets it to close | yes | yes | yes by the identity, from 15:00 | rule 3 closes it as the office chose, and no rule says whether at once or at the next read; STORY-010 AC8 says the choice holds at the next read [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md] | **undecided**: R14 |
```

After:

```text
| 16 | person changes | Outfitter departure, keep open set; a held busy time 10:00 to 11:00 overlaps it, so it is open; Thu 11 Mar 15:00 the office sets it to close | yes | yes | yes, at 15:00, at once | a switch from keep open to close while a held busy time overlaps the departure closes it at once, as an edit does (rule 3, D53) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 17 | halfway | As row 16, but the guide's feed cannot be read since 14:00 | yes | yes | yes, at 15:00, at once | the switch closes against the busy times already held, and D50 does not reach it, since a switch lifts nothing | yes [E: prds/PRD-001-grill.md] |
```

Edit 4 of 4.

Before:

```text
Rows 1 to 14 held; rows 12 to 14 hold under D20, which settled R8: an edit is judged again at once against the busy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) [E: prds/PRD-001-guide-calendar-sync.md]. Row 15 reaches a case the sources leave open. Rule 2 lifts the close at once; rule 6 keeps everything the broken feed blocked closed until a read works [E: prds/PRD-001-guide-calendar-sync.md]. Lifted, 1 seat can sell from 16:00 on a time the broken feed may now hold busy; kept, the departure stays closed with nothing held over it until the feed is fixed [I]. This is R10. Row 16: by the identity the departure closes at 15:00; by STORY-010 AC8 it closes at the next read, and in between 1 seat can sell on a departure the office chose to close with a busy time over it, the sale D20 stops for an edit [I]. This is R14.
```

After:

```text
Rows 1 to 17 held. Rows 12 to 14 hold under D20, which settled R8: an edit is judged again at once against the busy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) [E: prds/PRD-001-guide-calendar-sync.md]. Row 15 holds under D50, which settled R10: the departure stays closed from 16:00 until a read works, so no seat sells on a time the broken feed may now hold busy [E: prds/PRD-001-guide-calendar-sync.md]. Rows 16 and 17 hold under D53, which settled R14: the switch closes at once, against the busy times already held [E: prds/PRD-001-guide-calendar-sync.md], whether or not the feed can be read [E: prds/PRD-001-grill.md]. STORY-010 AC8 and E23 now say the switch closes at once [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md].
```

#### MF-12. Walk INV-4: step 11 settled, the switch's close, and a held seat paid after a naming

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, findings 1 and 2; D53 to D56

Step 11 still walked R13 as undecided, and no step reached D53's close or the checkout G61 asked about (findings 1 and 2). D55 and D56 reach the held seat after a leaving, which no step walked.

Edit 1 of 8.

Before:

```text
Identity A: sold + held + left = 6. Identity B: sold after the close <= seats in checkouts already started at the close. Solo departure Sat 20 Mar 2027, 09:00 to 13:00, maximum group size 6.
```

After:

```text
Identity A: sold + held + left = 6. Identity B: sold while a close holds <= seats in checkouts already started at the close. Solo departure Sat 20 Mar 2027, 09:00 to 13:00, maximum group size 6.
```

Edit 2 of 8.

Before:

```text
| 11 | reversed | (from step 8) Fri 12 Mar 16:00 the guide deletes the busy time and a read reopens the departure; 17:00 H tries to pay for the held seat, whose 48 hours run to Sat 13 Mar 10:00 | 6 if it can be paid; 5 if not | 0 or 1 | 0 | no | - | - | 6 yes either way | the close is over; which happens is **undecided**: R13 |
```

After:

```text
| 11 | reversed | (from step 8) Fri 12 Mar 16:00 the guide deletes the busy time and a read reopens the departure; 17:00 H pays for the held seat, whose 48 hours run to Sat 13 Mar 10:00, as a new booking on an open departure | 6 | 0 | 0 | no | - | - | 6 yes | yes: no close holds, so B does not apply |
```

Edit 3 of 8.

Before:

```text
| 12 | at the same time | A second departure, Sun 21 Mar, 09:00 to 13:00, 4 sold, no hold, busy 13:30 to 14:30 held; Mon 15 Mar 10:00 traveller V starts a checkout for 2 seats; 10:01 the guide moves the start to 10:00, so it runs to 14:00 and closes at once; 10:03 V's checkout completes | 6 | 0 | 0 | yes | 2 | 2 | 6 yes | 2 <= 2 yes |
```

After:

```text
| 12 | at the same time | A second departure, Sun 21 Mar, 09:00 to 13:00, 4 sold, no hold, busy 13:30 to 14:30 held; Mon 15 Mar 10:00 traveller V starts a checkout for 2 seats; 10:01 the guide moves the start to 10:00, so it runs to 14:00 and closes at once; 10:03 V's checkout completes | 6 | 0 | 0 | yes | 2 | 2 | 6 yes | 2 <= 2 yes |
| 13 | at the same time | A third departure, outfitter, Mon 22 Mar 2027, 09:00 to 13:00, keep open set, 4 sold, no hold; a held busy time 10:00 to 11:00 overlaps it, so it is open; Tue 16 Mar 14:59 traveller W starts a checkout for 2 seats; 15:00 the office switches it to close, and it closes at once; 15:02 W's checkout completes | 6 | 0 | 0 | yes | 2 | 2 | 6 yes | 2 <= 2 yes |
```

Edit 4 of 8.

Before:

```text
- Step 11: rule 4 refuses the held seat at the close, and no rule says what happens to that hold if the departure reopens within its 48 hours; PRD-001 Q13 asks it, and Sam Rivera leans to yes unless Waypoint's terms end a hold when its departure closes [E: prds/PRD-001-guide-calendar-sync.md]. Paid, 6 sold; not paid, the seat stays held to Sat 10:00 and then 1 is left. Identity A holds both ways, but a tester would pass one build and fail the other [I]. This is R13.
```

After:

```text
- Step 11: a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (rule 4, D55) [E: prds/PRD-001-guide-calendar-sync.md]. So 6 are sold, and identity B does not apply, since no close holds [I]. D55 settled R13, at low (0.4), with PRD-001 Q13's answer as its check, and a no reverses it [E: prds/PRD-001-guide-calendar-sync.md]; step 11 would then read 5 sold, with the seat held to Sat 10:00 [I].
```

Edit 5 of 8.

Before:

```text
- Step 12: a checkout already started when an edit to the departure closes it completes, and its booking is a clash like any other (rule 4, D34) [E: prds/PRD-001-guide-calendar-sync.md].
```

After:

```text
- Step 12: a checkout already started when an edit to the departure closes it completes, and its booking is a clash like any other (rule 4, D34) [E: prds/PRD-001-guide-calendar-sync.md].
- Step 13: a checkout already started when the office's switch to close closes the departure completes, and its booking is a clash like any other (rules 3 and 4, D53, D54) [E: prds/PRD-001-guide-calendar-sync.md]. So 2 sold while the close holds <= 2 started at it [I].
```

Edit 6 of 8.

Before:

```text
| P8 | reversed | Fri 19 Mar 09:00, within seven days of being told of guide C and before the start, M cancels both seats and gets a full refund on request | 2 | 0 | 4 | - | - | - | 6 yes | yes |
```

After:

```text
| P8 | reversed | Fri 19 Mar 09:00, within seven days of being told of guide C and before the start, M cancels both seats and gets a full refund on request | 2 | 0 | 4 | - | - | - | 6 yes | yes |
| P9 | person changes | (from P4; J was refused at 11:30, as at P5, and J's hold runs to Sat 13 Mar 11:00) Fri 12 Mar 15:00 the office names guide C, whose qualification covers the trip, in A's place; the close lifts; the office tells the booked travellers and J, and marks each booking and J's held seat told | 5 | 1 | 0 | - | - | - | 6 yes | yes: open again, with no seat left to sell |
| P10 | person changes | 16:00 J pays for the held seat, as a new booking on an open departure; J's week to cancel runs from 16:00, the later of being told and paying, to Fri 19 Mar 16:00 | 6 | 0 | 0 | - | - | - | 6 yes | yes |
```

Edit 7 of 8.

Before:

```text
P5 is step 8 under the leaving close: paying for a seat held before it closes is a new booking, which the closed departure refuses, and the office, not Waypoint, tells the traveller (rule 11; D21, D38) [E: prds/PRD-001-guide-calendar-sync.md]. P6 to P8 move seats and money, never a close: a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request, and only naming a guide in the leaver's place lifts the close (rules 11 and 17; D41, D45, D49) [E: prds/PRD-001-guide-calendar-sync.md]. A hand close (rule 13) is a block a guide or the office marks by hand [E: context/glossary.md]. No rule of PRD-001 says what a hand close does to a held seat or a checkout under way, and this model assumes PRD-001 leaves that as it is today, as grill session 2's lens walk recorded without asking [A].
```

After:

```text
P5 is step 8 under the leaving close: paying for a seat held before it closes is a new booking, which the closed departure refuses, and the office, not Waypoint, tells the traveller (rule 11; D21, D38) [E: prds/PRD-001-guide-calendar-sync.md]. P6 to P8 move seats and money, never a close: a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request, and only naming a guide in the leaver's place lifts the close (rules 11 and 17; D41, D45, D49) [E: prds/PRD-001-guide-calendar-sync.md]. P9 and P10 follow D55 and D56: when the office names another guide while J's hold still runs, it tells J and marks the held seat as told, J can pay as a new booking on an open departure, and J's week to cancel runs from being told or paying, whichever is later (rules 4, 11 and 17; D55, D56) [E: prds/PRD-001-guide-calendar-sync.md]. A hand close (rule 13) is a block a guide or the office marks by hand [E: context/glossary.md]. No rule of PRD-001 says what a hand close does to a held seat or a checkout under way, and this model assumes PRD-001 leaves that as it is today, as grill session 2's lens walk recorded without asking [A].
```

Edit 8 of 8.

Before:

```text
INV-4 holds at every step but step 11, which the sources leave open: R13, PRD-001 Q13 [I].
```

After:

```text
INV-4 holds at every step, under the decisions that settled R3, R4 and R13 (D21, D22, D55) and under D54 at the switch's close [I].
```

#### MF-13. Walk INV-5: steps 17 and 20 settled; step 21 opens at the read, step 22 switches

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 1; D50, D52, D53; the session 5 lens walk

Steps 17 and 20 still walked R12 and R10 as undecided (finding 1), and no step reached D53's switch.

Edit 1 of 4.

Before:

```text
| 17 | person changes | (from step 16) The office names B, already on the departure, in A's place | 0 | 0 | 1 or 0 | no or yes | not said | **undecided**: R12 |
```

After:

```text
| 17 | person changes | (from step 16) The office names B, already on the departure, in A's place | 0 | 0 | 1 | no | no: a guide already named is not another guide in A's place (rule 11, D52) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 2 of 4.

Before:

```text
| 20 | halfway | As step 19, but A's feed cannot be read since 09:00 | 0 by rule 2; 1 by rule 6 | 0 | 0 | yes or no | not said | **undecided**: R10 |
```

After:

```text
| 20 | halfway | As step 19, but A's feed cannot be read since 09:00 | 1 | 0 | 0 | no | no: the edit leaves the close of a busy time held from a feed that cannot be read until a read works (rule 2, D50) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 21 | late | (from step 20) Mon 15 Mar 10:30 a read of A's feed works and finds A's busy 10:00 to 11:00 clear of 11:30 to 15:30 | 0 | 0 | 0 | yes | yes: the first read that works opens it, as it finds the busy time clear (rules 2 and 6) | yes [E: prds/PRD-001-grill.md] |
| 22 | person changes | (from step 5) The office switches the departure from keep open to close while A's new busy 10:00 to 11:00 is held over it | 1 | 0 | 0 | no | no: at once, against the busy time already held (rule 3, D53) | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 3 of 4.

Before:

```text
Steps 10, 11 and 15 to 18: a departure that still names a guide who left stays closed until the office names another guide in that guide's place, only that lifts the close, and taking the leaver off does not (rule 11, D41, which reverses DEC-020 call 18) [E: prds/PRD-001-guide-calendar-sync.md]. A naming rule 15 refuses leaves the departure as it was, so A is still named and L stays 1 [I]. Step 17 reaches a case the sources leave open: B is already named, and rule 11 does not say whether naming B in A's place is naming another guide in that guide's place [I]. Lifted, a group set for two guides sells to one guide, the case RISK-001 R28 names; kept, the office must find a guide not on the departure, or cancel [I]. This is R12.
```

After:

```text
Steps 10, 11 and 15 to 18: a departure that still names a guide who left stays closed until the office names another guide in that guide's place, only that lifts the close, and taking the leaver off does not (rule 11, D41, which reverses DEC-020 call 18) [E: prds/PRD-001-guide-calendar-sync.md]. A naming rule 15 refuses leaves the departure as it was, so A is still named and L stays 1 [I]. Step 17: a guide already named on the departure is not another guide in A's place, so naming B lifts nothing, and the office names another guide or cancels (D52) [E: prds/PRD-001-guide-calendar-sync.md]. D52 settled R12.
```

Edit 4 of 4.

Before:

```text
Steps 19 and 20: an edit lifts a close at once, as STORY-010 E22 has it [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md]. Step 20 meets rule 6, which keeps closed everything a broken feed blocked until a read works; that is R10 [I].
```

After:

```text
Steps 19 to 21: an edit lifts a close at once, as STORY-010 E22 has it [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md]; while the feed cannot be read, the close stays until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md], and the first read that works opens the departure if it finds the busy time clear of it [E: prds/PRD-001-grill.md]. D50 settled R10. Step 22: a switch from keep open to close over a held busy time closes at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. D53 settled R14.
```

#### MF-14. Walk INV-10: step 17 settled; steps 20 and 21 raise R15 and R16

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 1; rule 14; D33, D50, D51, D53

Step 17 still walked R11 as undecided (finding 1). Walking D50 and D53 through rule 14 reaches two cases its words do not settle: how a closure ends when D50 keeps the departure closed after an edit, and whether a switch's close starts a closure.

Edit 1 of 4.

Before:

```text
| 17 | person changes | Outfitter departure D4 names pilot guides B and E; one read brings B's tentative T8 and E's busy B9, both overlapping D4, which closes; later both go | 1 for B, for E, or for each | 0 or 1 for B | holds every way | the values are **undecided**: R11 |
```

After:

```text
| 17 | person changes | Outfitter departure D4 names pilot guides B and E; one read brings B's tentative T8 and E's busy B9, both overlapping D4, which closes; E's firm B9 sets the one mark; later both go at a read that works | B 1, E 1 | B 0, E 0 | 0 <= 1 for each | yes: the closure joins the first count of each guide whose time closed it, with one mark, so E's firm time marks it for B (D51) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 2 of 4.

Before:

```text
| 19 | expiry | Counts and marks deleted after the read, by 30 June 2027 | 0 | 0 | 0 <= 0 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| 19 | expiry | Counts and marks deleted after the read, by 30 June 2027 | 0 | 0 | 0 <= 0 | yes [E: prds/PRD-001-guide-calendar-sync.md] |
| 20 | person changes | (from step 15) Thu 13 May, tentative T9 11:00 to 12:00 closes D1 at a read that works; A's feed cannot be read from 13:00; at 14:00 A moves D1's start to 13:00, so D1 runs 13:00 to 17:00, clear of T9, and stays closed (D50); at 15:00 a read works and finds T9 still tentative, clear of D1, which opens | 11 | 3 or 4 | holds either way | the second count is **undecided**: R15 |
| 21 | person changes | (from step 17) E's outfitter departure D6, set keep open; E's tentative T10 is read and overlaps it, so it stays open; the office switches D6 to close, and it closes at once (D53); later T10 goes at a read that works | E 1 or 2 | E 0 or 1 | holds either way | the counts are **undecided**: R16 |
```

Edit 3 of 4.

Before:

```text
Step 17 reaches a case the sources leave open. Rule 14 counts per pilot guide, and counts a departure once however many busy times close it at once; the Goals row sums the second count over the first across the pilot guides [E: prds/PRD-001-guide-calendar-sync.md]. Neither says whose counts the one closure of D4 joins, nor whether E's firm time marks it for B [I]. Counted for each, the summed first count is 2 for one departure going from open to closed; counted for one, no rule says which; with a mark for each guide, B's second count rises by 1 where a shared mark keeps it at 0 [I]. This is R11.
```

After:

```text
Step 17 follows D51: a closure two pilot guides' busy times make joins the first count of each guide whose time closed it, and carries one mark, so one guide's firm time marks it for both [E: prds/PRD-001-guide-calendar-sync.md]. When both times go, neither second count moves, since the closure was marked [I]. D51 settled R11.

Step 20 reaches a case the sources leave open. Rule 14 ends a closure when a read that works finds the last busy time holding it gone from the feed or shown free, and ends one uncounted when an edit lifts its close (D33) [E: prds/PRD-001-guide-calendar-sync.md]. Under D50 the edit does not lift the close [E: prds/PRD-001-guide-calendar-sync.md], and the read at 15:00 opens D1, as the first read that works opens a departure D50 kept closed if it finds the busy time clear [E: prds/PRD-001-grill.md], while T9 is still in the feed, tentative and not free [I]. Neither of rule 14's ends names this one, so A's second count is 3 if it ends as an edit's lift and 4 if as a read's end with no mark [I]. This is R15.

Step 21 reaches another. Rule 14 counts a closure each time a departure open to new bookings closes because a busy time now overlaps it [E: prds/PRD-001-guide-calendar-sync.md]. A switch to close (D53) closes a departure that T10 already overlapped while it was kept open, and rule 14 does not say whether that close is a closure: E's first count is 2 if so and 1 if not, and E's second count 1 or 0 when T10 goes unmarked [I]. This is R16.
```

Edit 4 of 4.

Before:

```text
INV-2, INV-8 and INV-9 held in every window walked. INV-3, INV-4, INV-5 and INV-10 hold where R3 to R9 reached, under the decisions that settled them. Five cases the sources leave open remain: INV-3 rows 15 and 16 (R10, R14), INV-4 step 11 (R13), INV-5 steps 17 and 20 (R12, R10) and INV-10 step 17 (R11) [I].
```

After:

```text
INV-2, INV-8 and INV-9 held in every window walked. INV-3, INV-4, INV-5 and INV-10 hold where R1 to R14 reached, under the decisions that settled them. Two cases the sources leave open remain, both in rule 14's counts: INV-10 steps 20 and 21 (R15, R16) [I].
```

#### MF-15. Contradiction check: D50 to D56, five breaks settled, two new

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, findings 1 and 2; the skill's step 6

Five rows still read breaks for R10, R11, R12 and R14 and the R13 half of INV-4's row (finding 1), and no row paired an invariant with D50 to D56 (findings 1 and 2). Each pair that shares a term now has its verdict.

Edit 1 of 18.

Before:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D49 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 234 pairs are listed; 986 share no term and are left out.
```

After:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D56 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 257 pairs are listed; 1033 share no term and are left out.
```

Edit 2 of 18.

Before:

```text
| INV-1 | D31 (DEC-032) | changes | each closure keeps one mark, with no time, while it lasts, so INV-1 gains the marks beside the counts [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-1 | D31 (DEC-032) | changes | each closure keeps one mark, with no time, while it lasts, so INV-1 gains the marks beside the counts [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-1 | rule 17; D51 (DEC-049); D55 (DEC-053); D56 (DEC-054) | holds | D51's one mark is the mark rule 14 already keeps (D31), D55 stores nothing new, and D56's told mark on a held seat is new stored data [E: prds/PRD-001-grill.md]; the office sets that mark, with the date, and no feed gives it, so what INV-1 keeps from a feed is unchanged [I] |
```

Edit 3 of 18.

Before:

```text
| INV-2 | rule 2; D1 (DEC-013); D7 (DEC-008); D11 (DEC-012); D17 (DEC-019); D20 (DEC-023) | holds | the walk's rows 1 to 7 follow their words: 09:00 + 4 h = 13:00; a multi-day end at Mon 00:00 Paris; real moments over the clock change; an edit moves the span, and overlap is judged again at once [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-2 | rule 2; D1 (DEC-013); D7 (DEC-008); D11 (DEC-012); D17 (DEC-019); D20 (DEC-023); D50 (DEC-048) | holds | the walk's rows 1 to 7 follow their words: 09:00 + 4 h = 13:00; a multi-day end at Mon 00:00 Paris; real moments over the clock change; an edit moves the span, and overlap is judged again at once [E: prds/PRD-001-guide-calendar-sync.md]; D50 changes what an edit lifts, not the span it gives [I] |
```

Edit 4 of 18.

Before:

```text
| INV-3 | rule 2; D20 (DEC-023) | changes | walk rows 12 to 14: an edit to 10:00 closes the departure at 15:00 against the held 13:30 to 14:00, and the edit back lifts it at 16:00, so no seat sells on the overlapped span [E: prds/PRD-001-guide-calendar-sync.md]. INV-3 gains the edit. R8, settled by D20 |
```

After:

```text
| INV-3 | rule 2; D20 (DEC-023); D50 (DEC-048) | changes | walk rows 12 to 14: an edit to 10:00 closes the departure at 15:00 against the held 13:30 to 14:00, and the edit back lifts it at 16:00, so no seat sells on the overlapped span [E: prds/PRD-001-guide-calendar-sync.md]. INV-3 gains the edit. R8, settled by D20. Walk row 15: an edit clear of a busy time held from a feed that cannot be read leaves the departure closed until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md], so the identity's if and only if gains D50's exception [I]. R10, settled by D50 |
```

Edit 5 of 18.

Before:

```text
| INV-3 | rule 6 | breaks | walk row 15: an edit at 16:00 moves the departure clear of a busy time held from a feed that cannot be read; rule 2 lifts the close at once and rule 6 keeps it until a read works; lifted, 1 seat can sell on a time the broken feed may hold busy [I]. R10 |
```

After:

```text
| INV-3 | rule 6 | holds | walk row 15: nothing a broken feed blocked reopens until a read works, an edit included (D50) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 6 of 18.

Before:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6; W3; D25 (DEC-028) | breaks | walk rows 10 and 11 hold: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md]. Walk row 16: no rule says whether a switch from keep open to close, with a held busy time over the departure, closes it at once or at the next read; at the next read, 1 seat can sell in between [I]. R14 |
```

After:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6; W3; D25 (DEC-028); D53 (DEC-051) | changes | walk rows 10 and 11 hold: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md]. Walk rows 16 and 17: a switch from keep open to close while a held busy time overlaps the departure closes it at once, as an edit does (D53) [E: prds/PRD-001-guide-calendar-sync.md]; at the next read, 1 seat could have sold in between [I]. INV-3 gains the switch. R14, settled by D53 |
```

Edit 7 of 18.

Before:

```text
| INV-3 | rule 4; D34 (DEC-034) | holds | walk row 13: a checkout already started when an edit closes the departure completes, and its booking is a clash [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-3 | rule 4; D34 (DEC-034); D54 (DEC-052) | holds | walk row 13: a checkout already started when an edit closes the departure completes, and its booking is a clash [E: prds/PRD-001-guide-calendar-sync.md]; so does one started when the office's switch closes it (D54) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 8 of 18.

Before:

```text
| INV-4 | rule 4; D6 (DEC-007); D21 (DEC-024); D34 (DEC-034) | breaks | walk steps 4 to 8 and 12 hold: 2 sold after a read's close and 2 after an edit's, each <= 2 started at it, and H's payment at 10:00 refused, so 2 <= 2 [E: prds/PRD-001-guide-calendar-sync.md]. R3, settled by D21. Walk step 11: a departure that reopens while a refused hold has hours to run sells 6 if the hold can be paid and 5 if not, and no source says which [I]. R13, PRD-001 Q13 |
```

After:

```text
| INV-4 | rule 4; D6 (DEC-007); D21 (DEC-024); D34 (DEC-034); D50 (DEC-048); D53 (DEC-051); D54 (DEC-052); D55 (DEC-053) | changes | walk steps 4 to 8, 12 and 13 hold: 2 sold after a read's close, 2 after an edit's and 2 after the switch's, each <= 2 started at it, and H's payment at 10:00 refused, so 2 <= 2 [E: prds/PRD-001-guide-calendar-sync.md]. R3, settled by D21. Walk step 11: a seat held before the close can be paid for once the departure opens again within its 48 hours (D55) [E: prds/PRD-001-guide-calendar-sync.md], so 6 are sold on an open departure, and identity B is read while a close holds [I]. While D50 keeps a close after an edit, no new checkout starts, so B holds there too [I]. INV-4 gains the switch's close and the reopened hold. R13, settled by D55, with Q13 as its check |
```

Edit 9 of 18.

Before:

```text
| INV-4 | rule 11; D9 (DEC-014); D12 (DEC-014); D22 (DEC-025); D35 (DEC-035); D38 (DEC-038) | holds | walk P3 to P5: M's checkout, started at 10:59, completes after the leaving close at 11:00, so 2 sold after it <= 2 started; J's held seat is refused, and the office tells J [E: prds/PRD-001-guide-calendar-sync.md]. R4, settled by D22; R3 at this close, by D21 and D38 |
```

After:

```text
| INV-4 | rule 11; D9 (DEC-014); D12 (DEC-014); D22 (DEC-025); D35 (DEC-035); D38 (DEC-038); D52 (DEC-050) | holds | walk P3 to P5: M's checkout, started at 10:59, completes after the leaving close at 11:00, so 2 sold after it <= 2 started; J's held seat is refused, and the office tells J [E: prds/PRD-001-guide-calendar-sync.md]. Naming a guide already on the departure lifts nothing (D52), so the leaving close and identity B stay as they are [E: prds/PRD-001-guide-calendar-sync.md]. R4, settled by D22; R3 at this close, by D21 and D38 |
```

Edit 10 of 18.

Before:

```text
| INV-4 | rule 17; D43 (DEC-043); D44 (DEC-044); D45 (DEC-045); D46 (DEC-046); D49 (DEC-047) | holds | a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request; support holds or refunds a balance; D46's check can end in a cancellation with a full refund [E: prds/PRD-001-guide-calendar-sync.md]. In walk P6 to P8 each refund frees seats and the sum stays 6, a balance moves money and no seat, and a cancelled departure leaves the model (Edges) [I] |
```

After:

```text
| INV-4 | rule 17; D43 (DEC-043); D44 (DEC-044); D45 (DEC-045); D46 (DEC-046); D49 (DEC-047); D56 (DEC-054) | holds | a traveller who cancels before a guide is named, or within seven days of being told of a new one, gets a full refund on request; support holds or refunds a balance; D46's check can end in a cancellation with a full refund; a traveller who pays for a held seat after the naming gets the same seven days, from being told or paying, whichever is later [E: prds/PRD-001-guide-calendar-sync.md]. In walk P9 and P10, J's hold still runs when guide C is named, so the office tells J and marks the held seat, J pays on the open departure, and J's week runs from 16:00 [I]. In walk P6 to P8 each refund frees seats and the sum stays 6, a balance moves money and no seat, and a cancelled departure leaves the model (Edges) [I] |
```

Edit 11 of 18.

Before:

```text
| INV-5 | rule 3; W3; D25 (DEC-028) | holds | walk step 5: the keep open set at step 3 is kept and applies from the next busy time, so the new busy time gives B = 0 and the departure open [E: prds/PRD-001-guide-calendar-sync.md]. R6, settled by D25 |
```

After:

```text
| INV-5 | rule 3; W3; D25 (DEC-028); D53 (DEC-051) | changes | walk step 5: the keep open set at step 3 is kept and applies from the next busy time, so the new busy time gives B = 0 and the departure open [E: prds/PRD-001-guide-calendar-sync.md]. R6, settled by D25. Walk step 22: a switch to close over the held busy time gives B = 1 at once (D53) [E: prds/PRD-001-guide-calendar-sync.md]. B's judging gains the switch. R14, settled by D53 |
```

Edit 12 of 18.

Before:

```text
| INV-5 | rule 6; D10 (DEC-011); call 4; call 17; call 22; call 36 | breaks | walk step 6 holds: a failed read keeps B = 1 [E: prds/PRD-001-guide-calendar-sync.md]; untying a broken feed deletes its times, and the words shown on a refused reopen move no close [E: decisions/DEC-020-prd-001-story-rulings.md]. Walk step 20: an edit clear of a busy time held from a feed that cannot be read gives B = 0 by rule 2 and B = 1 by rule 6 [I]. R10 |
```

After:

```text
| INV-5 | rule 6; D10 (DEC-011); call 4; call 17; call 22; call 36; D50 (DEC-048) | changes | walk step 6 holds: a failed read keeps B = 1 [E: prds/PRD-001-guide-calendar-sync.md]; untying a broken feed deletes its times, and the words shown on a refused reopen move no close [E: decisions/DEC-020-prd-001-story-rulings.md]. Walk steps 20 and 21: an edit clear of a busy time held from a feed that cannot be read keeps B = 1 until a read works (D50) [E: prds/PRD-001-guide-calendar-sync.md], and the first read that works gives B = 0 [E: prds/PRD-001-grill.md]. B's judging at an edit gains D50's exception. R10, settled by D50 |
```

Edit 13 of 18.

Before:

```text
| INV-5 | rule 11; D9; D12; D15 (DEC-017); D41 (DEC-041); W9; call 8; call 18; call 33 | breaks | walk steps 10, 11 and 16 hold: L = 1 until the office names another guide in A's place, and taking A off does not lift it, so D41 reverses call 18 [E: prds/PRD-001-guide-calendar-sync.md]; the office cannot reopen by hand meanwhile (call 33) [E: decisions/DEC-020-prd-001-story-rulings.md]. Walk step 17: naming B, already on the departure, in A's place gives L = 0 or 1, and no source says which [I]. R12 |
```

After:

```text
| INV-5 | rule 11; D9; D12; D15 (DEC-017); D41 (DEC-041); W9; call 8; call 18; call 33; D52 (DEC-050) | changes | walk steps 10, 11 and 16 hold: L = 1 until the office names another guide in A's place, and taking A off does not lift it, so D41 reverses call 18 [E: prds/PRD-001-guide-calendar-sync.md]; the office cannot reopen by hand meanwhile (call 33) [E: decisions/DEC-020-prd-001-story-rulings.md]. Walk step 17: naming B, already on the departure, in A's place leaves L = 1, as a guide already named is not another guide in A's place (D52) [E: prds/PRD-001-guide-calendar-sync.md]. L's lift names a guide not already named. R12, settled by D52 |
```

Edit 14 of 18.

Before:

```text
| INV-6 | rule 5; W4; rule 3; W3; D3; C1; D25 (DEC-028) | holds | rule 3 says the choice never reopens a departure a busy time closed while the feed reads busy, and a choice set then is kept for the next busy time; Sam Rivera ruled that rule 5 wins over the office's choice [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-6 | rule 5; W4; rule 3; W3; D3; C1; D25 (DEC-028); D53 (DEC-051) | holds | rule 3 says the choice never reopens a departure a busy time closed while the feed reads busy, and a choice set then is kept for the next busy time, while a switch to close closes at once and reopens nothing (D53); Sam Rivera ruled that rule 5 wins over the office's choice [E: prds/PRD-001-guide-calendar-sync.md] |
```

Edit 15 of 18.

Before:

```text
| INV-6 | rule 2; D20 (DEC-023) | changes | an edit that moves the departure clear of a busy time lifts its close at once [E: prds/PRD-001-guide-calendar-sync.md]; the edit leaves the feed as it was, so the time still reads busy there [I]; once the time no longer overlaps the departure, rule 5 no longer holds it [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. INV-6 gains the overlap |
```

After:

```text
| INV-6 | rule 2; D20 (DEC-023); D50 (DEC-048) | changes | an edit that moves the departure clear of a busy time lifts its close at once [E: prds/PRD-001-guide-calendar-sync.md]; the edit leaves the feed as it was, so the time still reads busy there [I]; once the time no longer overlaps the departure, rule 5 no longer holds it [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. INV-6 gains the overlap. D50 keeps closed a departure an edit moves clear of a busy time held from a feed that cannot be read [E: prds/PRD-001-guide-calendar-sync.md]; that adds a close, not a reopen, so INV-6 holds under it [I] |
```

Edit 16 of 18.

Before:

```text
| INV-9 | rule 6; D10; call 3; call 16 | holds | walk steps 4 and 5: the last good read is held while reads fail [E: prds/PRD-001-guide-calendar-sync.md]; the read's time shown is the latest read's [E: decisions/DEC-020-prd-001-story-rulings.md] |
```

After:

```text
| INV-9 | rule 6; D10; call 3; call 16; D50 (DEC-048) | holds | walk steps 4 and 5: the last good read is held while reads fail [E: prds/PRD-001-guide-calendar-sync.md], and D50 keeps a departure closed against its busy times after an edit [I]; the read's time shown is the latest read's [E: decisions/DEC-020-prd-001-story-rulings.md] |
```

Edit 17 of 18.

Before:

```text
| INV-10 | rule 2; D20 (DEC-023) | holds | walk steps 12 to 14: an edit that closes an open departure adds 1 to the first count, an edit's lift ends the closure uncounted, and an edit back onto the time starts a new closure with a fresh mark [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md] |
```

After:

```text
| INV-10 | rule 2; D20 (DEC-023); D50 (DEC-048) | breaks | walk steps 12 to 14: an edit that closes an open departure adds 1 to the first count, an edit's lift ends the closure uncounted, and an edit back onto the time starts a new closure with a fresh mark [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. Walk step 20: under D50 the edit does not lift the close, and the read that opens D1 finds T9 neither gone nor free, so neither of rule 14's ends names it; A's second count is 3 or 4 [I]. R15 |
```

Edit 18 of 18.

Before:

```text
| INV-10 | W9; rule 3; D4 (DEC-005); D15 (DEC-017) | breaks | walk step 17: two pilot guides' times close one departure that names both; rule 14 counts per guide and once per departure, and does not say whose counts the one closure joins, nor whether one guide's firm time marks it for the other; counted for each, the summed first count is 2 for one closure [I]. R11 |
```

After:

```text
| INV-10 | W9; rule 3; D4 (DEC-005); D15 (DEC-017); D51 (DEC-049) | holds | walk step 17: two pilot guides' times close one departure that names both; the closure joins each one's first count, with one mark, so E's firm time marks it for B (D51) [E: prds/PRD-001-guide-calendar-sync.md]; summed over the pilot guides, the first count is 2 for one closure [I]. R11, settled by D51 |
| INV-10 | D53 (DEC-051) | breaks | walk step 21: a switch to close closes a departure a tentative time already overlapped while it was kept open (D53) [E: prds/PRD-001-guide-calendar-sync.md]; rule 14 counts a closure when a departure open to new bookings closes because a busy time now overlaps it, and does not say whether a switch's close is one; E's first count is 1 or 2 [I]. R16 |
```

#### MF-16. Reconciliation: caps and movers, R13 settled by D55

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, findings 4 and 5; DEC-053

Six recommendation figures sat above a decision they apply (finding 4): R3, R5 to R9. R2 and R4 sit above DEC-030 (0.4) and DEC-025 (0.4), which settled them; the grade did not list them, so Sam Rivera says whether they go to 0.4 (Part 2). R10's mover read backwards, and R4, R5, R11 and R12 named none (finding 5). Sam Rivera asked for R11 at low (0.4), with DEC-049 (RUN-2026-12-22-9, sam-review-2.md). R13 is settled by D55, decided in grill session 6. Each track record call stays as called.

Edit 1 of 12.

Before:

```text
| R2 | change | Clash, two meanings | Is a clash any booking on a departure a busy time overlaps (rule 4), or a double-booking (the glossary's heard word, and PRD-001 Dependencies)? | A: clash is rule 4's meaning; the glossary gains a Clash row, and D6's mid-checkout count stays support's record, which counts only those that became double-bookings. B: as A, and Waypoint also counts every checkout that completes after a read closed its departure; gives up a fresh grade, as Dependencies changes. C: leave it; gives up telling a shown clash from a counted double-booking | A: cheapest, and no rule's result changes [I]; cost: D6's count misses mid-checkout clashes a guide settles without cancelling, since a double-booking is counted only when a guide cancels [E: context/glossary.md] | settled | B: a clash is rule 4's meaning, and the glossary gains a Clash row; Waypoint's booking records also count every checkout that completed after a read closed its departure (PRD-001 D28, `decisions/DEC-030-count-every-late-checkout.md`). Sam Rivera, 2026-12-21, grill session 2, G28 | Sam Rivera | 2027-01-08 | real: high (0.7); recommendation holds: medium (0.5), lower if mid-checkout clashes turn out common |
```

After:

```text
| R2 | change | Clash, two meanings | Is a clash any booking on a departure a busy time overlaps (rule 4), or a double-booking (the glossary's heard word, and PRD-001 Dependencies)? | A: clash is rule 4's meaning; the glossary gains a Clash row, and D6's mid-checkout count stays support's record, which counts only those that became double-bookings. B: as A, and Waypoint also counts every checkout that completes after a read closed its departure; gives up a fresh grade, as Dependencies changes. C: leave it; gives up telling a shown clash from a counted double-booking | A: cheapest, and no rule's result changes [I]; cost: D6's count misses mid-checkout clashes a guide settles without cancelling, since a double-booking is counted only when a guide cancels [E: context/glossary.md] | settled | B: a clash is rule 4's meaning, and the glossary gains a Clash row; Waypoint's booking records also count every checkout that completed after a read closed its departure (PRD-001 D28, `decisions/DEC-030-count-every-late-checkout.md`). Sam Rivera, 2026-12-21, grill session 2, G28 | Sam Rivera | 2027-01-08 | real: high (0.7); recommendation holds: low (0.4), no higher than DEC-030 (0.4), which settled it; mid-checkout clashes that turn out common would lower it, or raise it no higher than DEC-030 allows |
```

Edit 2 of 12.

Before:

```text
| R3 | break | INV-4 against rule 4, D6 and rule 11: a seat held before a read or a guide's leaving closes the departure | When a read or a guide's leaving closes a departure with a held seat, does paying for that seat complete, and who is told? | A: payment for a seat held before the close completes, as D6, and shows as a clash; gives up one seat sold after the close (walk step 8a and P5a: 3 > 2). B: payment is refused as a new booking, and the held seat shows as a clash at the close, to the guide and, on an outfitter account, the office; gives up a change to rules 4 and 11, approved stories and a refused traveller. C: refused, and nobody told (the literal reading); gives up the guide's promise, lapsing unseen after 48 hours | B: keeps INV-4 whole under both closes, and fits the PRD's own reasoning in D3 and D16 that a wrong close costs less than a wrong open [I]; the guide or the office learns of the promise in time to act [I]; cost: rules 4 and 11 and four approved stories change; a hand close is left to today's behaviour, as walk P5 assumes [A] | settled | B, adapted: paying for a seat held before the close is refused as a new booking, and the held seat shows as a clash to the guide and, on an outfitter account, the office; the guide, not Waypoint, tells the traveller (PRD-001 D21, `decisions/DEC-024-held-seat-refused-at-close.md`). A held seat on a departure closed by hand was not asked about; it is left to today's behaviour, as walk P5 assumes. Sam Rivera, 2026-12-21, grill session 2, G21 | Sam Rivera | 2027-01-08 | real: high (0.8), no source names a hold against any close; recommendation holds: medium (0.5), changed if guides say they never hold seats on days they might sell elsewhere |
```

After:

```text
| R3 | break | INV-4 against rule 4, D6 and rule 11: a seat held before a read or a guide's leaving closes the departure | When a read or a guide's leaving closes a departure with a held seat, does paying for that seat complete, and who is told? | A: payment for a seat held before the close completes, as D6, and shows as a clash; gives up one seat sold after the close (walk step 8a and P5a: 3 > 2). B: payment is refused as a new booking, and the held seat shows as a clash at the close, to the guide and, on an outfitter account, the office; gives up a change to rules 4 and 11, approved stories and a refused traveller. C: refused, and nobody told (the literal reading); gives up the guide's promise, lapsing unseen after 48 hours | B: keeps INV-4 whole under both closes, and fits the PRD's own reasoning in D3 and D16 that a wrong close costs less than a wrong open [I]; the guide or the office learns of the promise in time to act [I]; cost: rules 4 and 11 and four approved stories change; a hand close is left to today's behaviour, as walk P5 assumes [A] | settled | B, adapted: paying for a seat held before the close is refused as a new booking, and the held seat shows as a clash to the guide and, on an outfitter account, the office; the guide, not Waypoint, tells the traveller (PRD-001 D21, `decisions/DEC-024-held-seat-refused-at-close.md`). A held seat on a departure closed by hand was not asked about; it is left to today's behaviour, as walk P5 assumes. Sam Rivera, 2026-12-21, grill session 2, G21 | Sam Rivera | 2027-01-08 | real: high (0.8), no source names a hold against any close; recommendation holds: low (0.4), no higher than DEC-018 (0.4), whose D16 reasoning it applies, or DEC-024 (0.4), which settled it as recommended; guides who say they never hold seats on days they might sell elsewhere would lower it, or raise it no higher than those allow |
```

Edit 3 of 12.

Before:

```text
| R4 | break | INV-4 against rule 11, D9 and D12: a checkout under way when a guide's leaving closes the departure | Does a checkout already started when the office records a guide's leaving complete, as D6 has it for a read? | A: it completes, as D6; the booking is on the office's list for that departure. B: it is stopped; gives up the untouched payment flow D6 keeps. C: it completes and the office gets a new clash notice; gives up a new message to build | A: same reason as D6, which leaves the payment flow as it is [E: decisions/DEC-007-checkout-under-way-completes.md]; cost: up to the checkout's seats sold on a departure with no guide (walk P4a: 2) | settled | A: it completes, as D6 has it for a read (PRD-001 D22, `decisions/DEC-025-checkout-completes-at-a-leaving.md`). Sam Rivera, 2026-12-21, grill session 2, G22 | Sam Rivera | 2027-01-08 | real: medium (0.6), D6's reason reaches it but its words do not; recommendation holds: medium (0.6), as DEC-007 |
```

After:

```text
| R4 | break | INV-4 against rule 11, D9 and D12: a checkout under way when a guide's leaving closes the departure | Does a checkout already started when the office records a guide's leaving complete, as D6 has it for a read? | A: it completes, as D6; the booking is on the office's list for that departure. B: it is stopped; gives up the untouched payment flow D6 keeps. C: it completes and the office gets a new clash notice; gives up a new message to build | A: same reason as D6, which leaves the payment flow as it is [E: decisions/DEC-007-checkout-under-way-completes.md]; cost: up to the checkout's seats sold on a departure with no guide (walk P4a: 2) | settled | A: it completes, as D6 has it for a read (PRD-001 D22, `decisions/DEC-025-checkout-completes-at-a-leaving.md`). Sam Rivera, 2026-12-21, grill session 2, G22 | Sam Rivera | 2027-01-08 | real: medium (0.6), D6's reason reaches it but its words do not; recommendation holds: low (0.4), no higher than DEC-025 (0.4), which settled it as recommended, though DEC-007 (0.6), whose reason it applies, sits higher; the count of checkouts completed after a leaving's close (Q12) would lower it, or raise it no higher than DEC-025 allows |
```

Edit 4 of 12.

Before:

```text
| R5 | break | INV-10 against rule 14 and D7: a tentative time that firms up, is marked tentative again, then goes | Does it add to the second count? | A: yes, by rule 14's trigger as written (still marked tentative when it left); no PRD change; the count's name reads loosely. B: no, once firmed up it never counts; amend rule 14's third sentence; gives up a fresh grade. C: a firmed-up time is stored as busy for good and ignores later marks; gives up rule 1's keeping the mark as the feed gives it | A: D7 asks how often a tentative mark closed a departure for nothing, and the last closure here was held by a tentative mark that came to nothing [I]; cost: a time that once firmed up counts as never firmed up | settled | B in effect: once firmed up it is not counted, because under D26 and D31 each closure keeps one mark, set when a busy time not marked tentative, or one that firmed up, holds it, so the firming up marks the closure and the time going later adds nothing (PRD-001 D27 and D32, not root decisions; they rest on D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G27 and G32 | Sam Rivera | 2027-01-08 | real: medium (0.6), turns on how often guides flip a mark back; recommendation holds: medium (0.55) |
```

After:

```text
| R5 | break | INV-10 against rule 14 and D7: a tentative time that firms up, is marked tentative again, then goes | Does it add to the second count? | A: yes, by rule 14's trigger as written (still marked tentative when it left); no PRD change; the count's name reads loosely. B: no, once firmed up it never counts; amend rule 14's third sentence; gives up a fresh grade. C: a firmed-up time is stored as busy for good and ignores later marks; gives up rule 1's keeping the mark as the feed gives it | A: D7 asks how often a tentative mark closed a departure for nothing, and the last closure here was held by a tentative mark that came to nothing [I]; cost: a time that once firmed up counts as never firmed up | settled | B in effect: once firmed up it is not counted, because under D26 and D31 each closure keeps one mark, set when a busy time not marked tentative, or one that firmed up, holds it, so the firming up marks the closure and the time going later adds nothing (PRD-001 D27 and D32, not root decisions; they rest on D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G27 and G32 | Sam Rivera | 2027-01-08 | real: medium (0.6), turns on how often guides flip a mark back; recommendation holds: medium (0.5), no higher than DEC-008 (0.5), whose D7 question it reads; how often guides flip a mark back would lower it, or raise it no higher than DEC-008 allows |
```

Edit 5 of 12.

Before:

```text
| R6 | break | INV-5 against rule 3, row 3 and STORY-010 AC8: the office sets keep open while a busy time holds the departure closed | Is the keep open choice kept for the next busy time, or refused and left as it was? | A: kept; the departure stays closed now and the choice applies once this busy time clears. B: refused; the choice stays as it was, as for a guide who tries, and the office sets it again later; gives up a step the office must remember. C: kept, and the office is told it applies from the next busy time; gives up new words on an approved screen | A: rule 3's last sentence reads as a choice that exists but does not reopen [I], and STORY-010 AC8 says the office's choice holds at the next read [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md], though its example sets no busy time over the departure, so it leans to A without settling the case [I]; cost: an office that meant only to reopen now has keep open set without saying so | settled | C: kept, and the office is told it applies from the next busy time (PRD-001 D25, `decisions/DEC-028-keep-open-kept-and-office-told.md`). Sam Rivera, 2026-12-21, grill session 2, G25 | Sam Rivera | 2027-01-08 | real: medium (0.6), AC8 leans to A; recommendation holds: medium (0.6), lower if offices expect a refused action to change nothing |
```

After:

```text
| R6 | break | INV-5 against rule 3, row 3 and STORY-010 AC8: the office sets keep open while a busy time holds the departure closed | Is the keep open choice kept for the next busy time, or refused and left as it was? | A: kept; the departure stays closed now and the choice applies once this busy time clears. B: refused; the choice stays as it was, as for a guide who tries, and the office sets it again later; gives up a step the office must remember. C: kept, and the office is told it applies from the next busy time; gives up new words on an approved screen | A: rule 3's last sentence reads as a choice that exists but does not reopen [I], and STORY-010 AC8 says the office's choice holds at the next read [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md], though its example sets no busy time over the departure, so it leans to A without settling the case [I]; cost: an office that meant only to reopen now has keep open set without saying so | settled | C: kept, and the office is told it applies from the next busy time (PRD-001 D25, `decisions/DEC-028-keep-open-kept-and-office-told.md`). Sam Rivera, 2026-12-21, grill session 2, G25 | Sam Rivera | 2027-01-08 | real: medium (0.6), AC8 leans to A; recommendation holds: low (0.4), no higher than DEC-003 (0.4), which gives the office its choice per departure, or DEC-028 (0.4), which settled it; offices that expect a refused action to change nothing would lower it, or raise it no higher than those allow |
```

Edit 6 of 12.

Before:

```text
| R7 | change | INV-1 against D11 and D17: what start and end means in rule 1 | Does rule 1's start and end include the form the feed gives (a moment, a clock time with no zone, a date)? | A: yes, record the reading as a decision; a zone name is used to fix a moment and not kept; no PRD change. B: amend rule 1 to say so; gives up a fresh grade. C: leave it; gives up a build that a strict tester could fail for keeping an all-day mark | A: rule 1's test names titles, descriptions, locations and attendees, not the form of a time [E: prds/PRD-001-guide-calendar-sync.md], and D11 and D17 cannot work without the form [I]; cost: the reading lives in a decision, not the rule | settled | B: rule 1 gains a second sentence saying each start and end is kept in the form the feed gives, and a named time zone fixes the moment and is not kept (PRD-001 D24, `decisions/DEC-027-start-and-end-keep-their-form.md`). Sam Rivera, 2026-12-21, grill session 2, G24 | Sam Rivera | 2027-01-08 | real: medium (0.5); recommendation holds: medium (0.6), lower if the adviser (Q2) treats a time zone as location |
```

After:

```text
| R7 | change | INV-1 against D11 and D17: what start and end means in rule 1 | Does rule 1's start and end include the form the feed gives (a moment, a clock time with no zone, a date)? | A: yes, record the reading as a decision; a zone name is used to fix a moment and not kept; no PRD change. B: amend rule 1 to say so; gives up a fresh grade. C: leave it; gives up a build that a strict tester could fail for keeping an all-day mark | A: rule 1's test names titles, descriptions, locations and attendees, not the form of a time [E: prds/PRD-001-guide-calendar-sync.md], and D11 and D17 cannot work without the form [I]; cost: the reading lives in a decision, not the rule | settled | B: rule 1 gains a second sentence saying each start and end is kept in the form the feed gives, and a named time zone fixes the moment and is not kept (PRD-001 D24, `decisions/DEC-027-start-and-end-keep-their-form.md`). Sam Rivera, 2026-12-21, grill session 2, G24 | Sam Rivera | 2027-01-08 | real: medium (0.5); recommendation holds: medium (0.5), no higher than DEC-012 (0.5) or DEC-019 (0.5), which cannot work without the form; the adviser (Q2) treating a time zone as location would lower it, or raise it no higher than those allow |
```

Edit 7 of 12.

Before:

```text
| R8 | break | INV-3 against rule 2: overlap after a departure is edited | When a departure's date, start time, length or meeting point is edited, when is overlap judged again against the busy times already held, to close it and to reopen it? | A: at once on the edit, against the busy times already held; nothing new is read. B: at the next read, at the interval Q3 sets; gives up the seats that sell in between on a departure a busy time overlaps (walk INV-3 row 13: 1 seat). C: closed on the edit until the next read judges it; gives up sales on an edited departure that overlaps nothing, until that read (row 14) | A: rule 2 says a busy time closes a departure if and only if their times overlap [E: prds/PRD-001-guide-calendar-sync.md], which holds at every moment only if overlap is judged when either side changes, and the busy times are already held, so no read is needed [I]; cost: an edit can close a departure at once, and rule 2 and two approved stories gain a line | settled | A: at once on the edit, against the busy times already held, on an outfitter departure as the office has chosen (PRD-001 D20, `decisions/DEC-023-overlap-judged-again-on-edit.md`). Sam Rivera, 2026-12-21, grill session 2, G20 | Sam Rivera | 2027-01-08 | real: high (0.8), no source times an edit; recommendation holds: medium (0.6), lower if the engineering estimate (Q3) makes judging on an edit costly |
```

After:

```text
| R8 | break | INV-3 against rule 2: overlap after a departure is edited | When a departure's date, start time, length or meeting point is edited, when is overlap judged again against the busy times already held, to close it and to reopen it? | A: at once on the edit, against the busy times already held; nothing new is read. B: at the next read, at the interval Q3 sets; gives up the seats that sell in between on a departure a busy time overlaps (walk INV-3 row 13: 1 seat). C: closed on the edit until the next read judges it; gives up sales on an edited departure that overlaps nothing, until that read (row 14) | A: rule 2 says a busy time closes a departure if and only if their times overlap [E: prds/PRD-001-guide-calendar-sync.md], which holds at every moment only if overlap is judged when either side changes, and the busy times are already held, so no read is needed [I]; cost: an edit can close a departure at once, and rule 2 and two approved stories gain a line | settled | A: at once on the edit, against the busy times already held, on an outfitter departure as the office has chosen (PRD-001 D20, `decisions/DEC-023-overlap-judged-again-on-edit.md`). Sam Rivera, 2026-12-21, grill session 2, G20 | Sam Rivera | 2027-01-08 | real: high (0.8), no source times an edit; recommendation holds: medium (0.5), no higher than DEC-023 (0.5), which settled it as recommended; the engineering estimate (Q3) would lower it if judging on an edit is costly, or raise it no higher than DEC-023 allows |
```

Edit 8 of 12.

Before:

```text
| R9 | break | INV-10 against rules 2 and 14: what one closure is in the first count | When two busy times overlap one departure, is that two closures, one per busy time, or one, the departure going from open to closed? | A: one per busy time on each departure, as rule 2's if and only if and STORY-003 AC5's departure closed by two busy times read; no PRD change, recorded as a decision. B: one per departure going from open to closed; amend rule 14's first sentence; gives up a fresh grade, and within one read it cannot say which busy time made the closure. C: leave it; gives up a share at week six that two builds compute differently (walk INV-10: 6 or 4 of 9 against 2 of 2) | A: rule 14 already says one each time a busy time closes a departure, and rule 2 defines closes per busy time [I]; cost: a guide with a standing busy time adds to the first count with every tentative time on top of it, which lowers the share | settled | B, against the recommended A: one per departure going from open to closed (PRD-001 D26, `decisions/DEC-029-count-a-departure-once.md`); a busy time that moves but still overlaps starts no new closure (D30, `decisions/DEC-031-moved-time-starts-no-new-closure.md`); and a closure counts as never firmed up only if no firm busy time held it (D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G26, G30 and G31 | Sam Rivera | 2027-01-08 | real: medium (0.6); recommendation holds: medium (0.6), lower if Sam Rivera reads the share as departures wrongly closed |
```

After:

```text
| R9 | break | INV-10 against rules 2 and 14: what one closure is in the first count | When two busy times overlap one departure, is that two closures, one per busy time, or one, the departure going from open to closed? | A: one per busy time on each departure, as rule 2's if and only if and STORY-003 AC5's departure closed by two busy times read; no PRD change, recorded as a decision. B: one per departure going from open to closed; amend rule 14's first sentence; gives up a fresh grade, and within one read it cannot say which busy time made the closure. C: leave it; gives up a share at week six that two builds compute differently (walk INV-10: 6 or 4 of 9 against 2 of 2) | A: rule 14 already says one each time a busy time closes a departure, and rule 2 defines closes per busy time [I]; cost: a guide with a standing busy time adds to the first count with every tentative time on top of it, which lowers the share | settled | B, against the recommended A: one per departure going from open to closed (PRD-001 D26, `decisions/DEC-029-count-a-departure-once.md`); a busy time that moves but still overlaps starts no new closure (D30, `decisions/DEC-031-moved-time-starts-no-new-closure.md`); and a closure counts as never firmed up only if no firm busy time held it (D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G26, G30 and G31 | Sam Rivera | 2027-01-08 | real: medium (0.6); recommendation holds: medium (0.5), no higher than DEC-008 (0.5), whose D7 trigger it reads; Sam Rivera reading the share as departures wrongly closed would lower it, or raise it no higher than DEC-008 allows |
```

Edit 9 of 12.

Before:

```text
| R10 | break | INV-3 and INV-5 against rules 2 and 6: an edit moves a departure clear of a busy time held from a feed that cannot be read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, does its close lift at once, as rule 2 says, or stay until a read works, as rule 6 says? | A: lift at once, as rule 2 and D20; gives up rule 6's guard, so the departure sells on a time the broken feed may now hold busy (INV-3 row 15: 1 seat). B: stay closed until a read works, as rule 6; gives up sales on a departure edited clear of every held busy time, until the feed is fixed. C: lift at once and tell the guide the feed is broken; gives up new words on a screen | B: rule 6 is the narrower rule, and keeps the PRD's lean in D3 and D16 that a wrong close costs less than a wrong open [I]; cost: an edited departure that overlaps nothing stays closed while its feed is broken, and rule 2 gains a line | settled | B: stay closed until a read works, as rule 6, as recommended (PRD-001 D50, `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G57 | Sam Rivera | 2027-02-26 | real: medium (0.6), needs a broken feed and an edit in the same window; recommendation holds: medium (0.5), lower if the engineering estimate (Q3) finds broken feeds mended in minutes |
```

After:

```text
| R10 | break | INV-3 and INV-5 against rules 2 and 6: an edit moves a departure clear of a busy time held from a feed that cannot be read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, does its close lift at once, as rule 2 says, or stay until a read works, as rule 6 says? | A: lift at once, as rule 2 and D20; gives up rule 6's guard, so the departure sells on a time the broken feed may now hold busy (INV-3 row 15: 1 seat). B: stay closed until a read works, as rule 6; gives up sales on a departure edited clear of every held busy time, until the feed is fixed. C: lift at once and tell the guide the feed is broken; gives up new words on a screen | B: rule 6 is the narrower rule, and keeps the PRD's lean in D3 and D16 that a wrong close costs less than a wrong open [I]; cost: an edited departure that overlaps nothing stays closed while its feed is broken, and rule 2 gains a line | settled | B: stay closed until a read works, as rule 6, as recommended (PRD-001 D50, `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G57 | Sam Rivera | 2027-02-26 | real: medium (0.6), needs a broken feed and an edit in the same window; recommendation holds: medium (0.5), no higher than DEC-048 (0.5); the engineering estimate (Q3) would lower it if broken feeds stay unread for days, or raise it no higher than DEC-048 allows |
```

Edit 10 of 12.

Before:

```text
| R11 | break | INV-10 against rule 14 and row 9: two pilot guides on one departure | When the busy times of two pilot guides close one outfitter departure that names both, whose counts does the one closure join, and does one guide's firm time mark it for the other? | A: the closure joins the first count of each pilot guide whose busy time closed it, with one shared mark; gives up a sum across guides that counts each departure once. B: it joins the counts of the guide who leads it only; gives up the other guide's times, which go uncounted. C: a closure and a mark per guide, judged on that guide's times alone; gives up rule 14's open to new bookings, since the second guide's closure starts on a departure already closed | A: rule 14 counts per pilot guide and D26 counts a departure once per closure, so each guide whose time closed it sees it once [I]; cost: the Goals row's sum across guides counts a two-guide departure twice | settled | A: the closure joins each pilot guide's first count whose time closed it, with one shared mark, as recommended (PRD-001 D51, `decisions/DEC-049-two-guides-one-closure-each-count.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G58 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording that a departure can name two guides, as RISK-001 R28 notes; recommendation holds: medium (0.5) |
```

After:

```text
| R11 | break | INV-10 against rule 14 and row 9: two pilot guides on one departure | When the busy times of two pilot guides close one outfitter departure that names both, whose counts does the one closure join, and does one guide's firm time mark it for the other? | A: the closure joins the first count of each pilot guide whose busy time closed it, with one shared mark; gives up a sum across guides that counts each departure once. B: it joins the counts of the guide who leads it only; gives up the other guide's times, which go uncounted. C: a closure and a mark per guide, judged on that guide's times alone; gives up rule 14's open to new bookings, since the second guide's closure starts on a departure already closed | A: rule 14 counts per pilot guide and D26 counts a departure once per closure, so each guide whose time closed it sees it once [I]; cost: the Goals row's sum across guides counts a two-guide departure twice | settled | A: the closure joins each pilot guide's first count whose time closed it, with one shared mark, as recommended (PRD-001 D51, `decisions/DEC-049-two-guides-one-closure-each-count.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G58 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording that a departure can name two guides, as RISK-001 R28 notes; recommendation holds: low (0.4), no higher than DEC-049 (0.4); Q11's read of the pilot outfitter accounts would lower it, or raise it no higher than DEC-049 allows |
```

Edit 11 of 12.

Before:

```text
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | settled | A: no, only a guide not already named lifts it, as recommended (PRD-001 D52, `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G59 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: low (0.4), no higher than DEC-041 (0.4), whose safety reason it applies |
```

After:

```text
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | settled | A: no, only a guide not already named lifts it, as recommended (PRD-001 D52, `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G59 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: low (0.4), no higher than DEC-041 (0.4), whose safety reason it applies; Q11's read of which departures name two guides would lower it, or raise it no higher than DEC-041 allows |
```

Edit 12 of 12.

Before:

```text
| R13 | break | INV-4 against rules 4 and 11 and D21: a refused hold on a departure that reopens within its 48 hours | PRD-001 Q13: if a departure reopens while a hold refused at its close still has hours to run, can the hold be paid? | A: yes, as a new booking on an open departure (INV-4 step 11: 6 sold); gives up nothing in the model, if Waypoint's terms allow it. B: no, the hold ended at the close; gives up the traveller's seat, though the traveller did nothing wrong | A, as Sam Rivera leans in PRD-001 Q13, unless the terms read under Q2 end a hold when its departure closes [E: prds/PRD-001-guide-calendar-sync.md]; cost: none to INV-4, which holds either way | open | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: stays open under PRD-001 Q13, with the lean A, as in Q13, unless the terms end a hold at its close; waits on Q13, once the adviser's reading of the terms is in under Q2 | Sam Rivera | 2027-02-26 | real: medium (0.5), identity A holds both ways but a tester passes one build and fails the other; recommendation holds: low (0.4), waits on the terms |
```

After:

```text
| R13 | break | INV-4 against rules 4 and 11 and D21: a refused hold on a departure that reopens within its 48 hours | PRD-001 Q13: if a departure reopens while a hold refused at its close still has hours to run, can the hold be paid? | A: yes, as a new booking on an open departure (INV-4 step 11: 6 sold); gives up nothing in the model, if Waypoint's terms allow it. B: no, the hold ended at the close; gives up the traveller's seat, though the traveller did nothing wrong | A, as Sam Rivera leans in PRD-001 Q13, unless the terms read under Q2 end a hold when its departure closes [E: prds/PRD-001-guide-calendar-sync.md]; cost: none to INV-4, which holds either way | settled | A: yes, decided now at low (0.4), with PRD-001 Q13's answer as its check, and a no reverses it (PRD-001 D55, `decisions/DEC-053-reopened-hold-can-be-paid.md`). Sam Rivera, 2026-12-22: kept open under Q13 in `factory/runs/RUN-2026-12-22-8/sam-review.md`, then decided A in round 2 of RUN-2026-12-22-9, recorded in PRD-001's grill session 6, G62 | Sam Rivera | 2027-02-26 | real: medium (0.5), identity A holds both ways but a tester passes one build and fails the other; recommendation holds: low (0.4), no higher than DEC-053 (0.4) or DEC-024 (0.4); Q13's answer would lower it, to a reversal if the terms end a hold at its close, or raise it no higher than DEC-024 allows |
```

#### MF-17. Reconciliation: R15 and R16 appended, and the note under the table

File: `models/MOD-001-departure-availability.md` · From: the skill's step 7; RUN-2026-12-22-12, finding 1

Two cases the walk reaches are left open by the sources, so each is raised for Sam Rivera, never closed by the model's own reading. The note under the table still said R10 to R14 were each open (finding 1).

Edit 1 of 2.

Before:

```text
| R14 | break | INV-3 against rule 3 and row 3: the office sets close while a held busy time overlaps a departure kept open | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit; gives up STORY-010 AC8's next read, which changes. B: at the next read, as STORY-010 AC8 reads; gives up the seats that sell in between (INV-3 row 16: 1 seat). C: at once, and the office is told it closed; gives up new words on a screen | A: the busy time is already held, so nothing new is read, D20's reason for an edit [I]; cost: STORY-010 AC8 and E15 gain a line | settled | A: at once, against the busy times already held, as D20, as recommended (PRD-001 D53, `decisions/DEC-051-switch-to-close-applies-at-once.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G60 | Sam Rivera | 2027-02-26 | real: medium (0.6); recommendation holds: low (0.4), no higher than DEC-003 (0.4), which gives the office the choice it switches, or DEC-023 (0.5), whose reason for an edit it applies, and lower if the engineering estimate (Q3) makes judging on a choice costly |
```

After:

```text
| R14 | break | INV-3 against rule 3 and row 3: the office sets close while a held busy time overlaps a departure kept open | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit; gives up STORY-010 AC8's next read, which changes. B: at the next read, as STORY-010 AC8 reads; gives up the seats that sell in between (INV-3 row 16: 1 seat). C: at once, and the office is told it closed; gives up new words on a screen | A: the busy time is already held, so nothing new is read, D20's reason for an edit [I]; cost: STORY-010 AC8 and E15 gain a line | settled | A: at once, against the busy times already held, as D20, as recommended (PRD-001 D53, `decisions/DEC-051-switch-to-close-applies-at-once.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G60 | Sam Rivera | 2027-02-26 | real: medium (0.6); recommendation holds: low (0.4), no higher than DEC-003 (0.4), which gives the office the choice it switches, or DEC-023 (0.5), whose reason for an edit it applies, and lower if the engineering estimate (Q3) makes judging on a choice costly |
| R15 | break | INV-10 against rule 14, D33 and D50: a closure whose departure an edit moved clear of a broken feed's busy time | When D50 keeps a departure closed after an edit moves it clear of a busy time held from a feed that cannot be read, and the first read that works opens it while that busy time is still in the feed, how does the closure end in rule 14's counts? | A: as an edit's lift (D33): it ends uncounted and its mark goes; gives up a second count for a tentative time that may later come to nothing. B: as a read's end: the second count goes up by one if no mark was set; gives up D7's meaning, as the tentative time did not come to nothing, the departure moved. C: the closure lasts until the busy time leaves the feed or reads free, though the departure is open; gives up rule 14's tie between a closure and a closed departure | A: D33 leaves a closure uncounted when an edit ends it, because the departure moved while the tentative time stayed in the feed, and rule 14 leaves uncounted every closure that ends for a reason other than the time going [E: prds/PRD-001-guide-calendar-sync.md]; D50 only delays the lift [I]; cost: rule 14's line on an edit's lift gains D50's case | open | none yet | Sam Rivera | 2027-02-26 | real: medium (0.5), needs a broken feed, a tentative time and an edit on one pilot guide's departure in one window; recommendation holds: medium (0.5), no higher than DEC-048 (0.5) or DEC-032 (0.5), on which D33 rests; the week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow |
| R16 | break | INV-10 against rule 14 and D53: a switch to close over a held tentative time | When the office switches a departure from keep open to close while a held tentative time overlaps it (D53), does that close start a closure in the pilot guide's counts? | A: yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it; gives up a count that measures only what the busy time did, since the office's choice closed it. B: no, only a read or an edit starts a closure; gives up a count of a departure a tentative time kept closed, which can still come to nothing | A: the departure goes from open to closed with a busy time over it, as D26 counts a closure, and a tentative time that comes to nothing still closed it for nothing [I]; cost: rule 14 gains a word for the switch, and STORY-019 an example | open | none yet | Sam Rivera | 2027-02-26 | real: medium (0.5), rule 14's words reach it but were written before D53; recommendation holds: low (0.4), no higher than DEC-051 (0.4), whose switch it counts; the week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows |
```

Edit 2 of 2.

Before:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8, when the model was walked again against PRD-001 as grill sessions 2 to 4 left it; each is open for Sam Rivera, and R13 settles with PRD-001 Q13.
```

After:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8; R10, R11, R12 and R14 were settled in grill session 5 and R13 in session 6 (RUN-2026-12-22-9), and each row cites its D-entry. R15 and R16 were raised in RUN-2026-12-22-13, when the model was walked again against PRD-001 as sessions 5 and 6 left it; each is open for Sam Rivera, and the station does not pass until both are settled.
```

#### MF-18. Output contract: baseline, trade-off and check dates

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 1; the output contract

The baseline named sessions 1 to 4 and D1 to D49 (finding 1); the trade-off still read R10 to R14 as recommendations, and the check dates stopped at R14.

Edit 1 of 3.

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, with its grill record (sessions 1 to 4), D1 to D49, DEC-002, DEC-003 to DEC-047 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 and 6 left it, with its grill record (sessions 1 to 6), D1 to D56, DEC-002, DEC-003 to DEC-054 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

Edit 2 of 3.

Before:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I]. Of R10 to R14, the recommended answers to R10 and R14 each add a line to PRD-001 and change a story, R11 and R12 need a decision only, and R13 settles with PRD-001 Q13 [I] |
```

After:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I]. R10 and R14 each added a line to PRD-001 and changed a story, as recommended (D50, D53), R11 and R12 needed a decision only (D51, D52), and R13 added lines to rules 4 and 11 (D55) [E: prds/PRD-001-guide-calendar-sync.md]. Of R15 and R16, the recommended answer to R15 adds a line to rule 14, and R16's a word to rule 14 and an example to STORY-019 [I] |
```

Edit 3 of 3.

Before:

```text
| Check date | Each row's needed-by date: 2027-01-08 for R1 to R9, when DEC-020's calls are read back against PRD-001, and 2027-02-26 for R10 to R14, before any build. The model's own: 2027-06-30, PRD-001's headline check date, when the invariants are read against support's record of every pilot double-booking and the pilot counts |
```

After:

```text
| Check date | Each row's needed-by date: 2027-01-08 for R1 to R9, when DEC-020's calls are read back against PRD-001, and 2027-02-26 for R10 to R16, before any build. The model's own: 2027-06-30, PRD-001's headline check date, when the invariants are read against support's record of every pilot double-booking and the pilot counts |
```

#### MF-19. Change log: the full walk

File: `models/MOD-001-departure-availability.md` · From: the format

Every change carries its line, naming the grade it answers.

Before:

```text
- 2026-12-22 · Reconciliation: R10, R11, R12 and R14 settled in PRD-001's grill session 5 (RUN-2026-12-22-9, G57 to G60), each as recommended, and each row's outcome and answer cite the PRD-001 D-entry and decision file that settle it (D50 to D53, DEC-048 to DEC-051); R14's recommendation figure goes to low (0.4), capped by DEC-003; on Sam Rivera's yes. Evidence still 0.76.
```

After:

```text
- 2026-12-22 · Reconciliation: R10, R11, R12 and R14 settled in PRD-001's grill session 5 (RUN-2026-12-22-9, G57 to G60), each as recommended, and each row's outcome and answer cite the PRD-001 D-entry and decision file that settle it (D50 to D53, DEC-048 to DEC-051); R14's recommendation figure goes to low (0.4), capped by DEC-003; on Sam Rivera's yes. Evidence still 0.76.
- 2026-12-22 · Walked again in full in RUN-2026-12-22-13 against PRD-001 as grill sessions 5 and 6 left it, after the fail grade in RUN-2026-12-22-12: the header, pairs and baseline name sessions 1 to 6 and D1 to D56, over 129 items; the Links line says DEC-048 to DEC-054 join links once each passes its grade; INV-3, INV-4 and INV-5 changed for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; the walks of INV-3, INV-4, INV-5 and INV-10 settled for R10 to R14 and extended to D53's switch, D54's checkout and D55's and D56's held seat; R13 settled by D55; the recommendation figures of R3 to R9 and R11 capped at the decisions they apply, and R4, R5, R10, R11 and R12 given movers; R15 and R16 raised for Sam Rivera; on Sam Rivera's yes. Evidence from 0.76 to 0.77.
```

#### TR-1. Track record: R1, R3, R4 and R8 notes say the call

File: `record/track-record.md` · From: RUN-2026-12-22-12, finding 6

Each note read settled by a D-entry without saying whether it went with the call (finding 6). R1, R4 and R8 took the call; R3 took B, adapted. Each call, confidence and check date stays as called.

Edit 1 of 4.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R1 | Change: block and held read two ways against the glossary; recommend the glossary's Block gains the feed sense | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D29, not a root decision, G29 in RUN-2026-12-20-25 |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R1 | Change: block and held read two ways against the glossary; recommend the glossary's Block gains the feed sense | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D29, not a root decision, the call, G29 in RUN-2026-12-20-25 |
```

Edit 2 of 4.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R3 | Break: a seat held before a read closes the departure can be paid after the close, so 3 sold after close exceeds the 2 checkouts under way; recommend B, refuse the payment as a new booking and show the held seat as a clash | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; read when Sam Rivera answers; settled by PRD-001 D21 (`decisions/DEC-024-held-seat-refused-at-close.md`), grill session 2, G21 in RUN-2026-12-20-25 |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R3 | Break: a seat held before a read closes the departure can be paid after the close, so 3 sold after close exceeds the 2 checkouts under way; recommend B, refuse the payment as a new booking and show the held seat as a clash | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; read when Sam Rivera answers; settled by PRD-001 D21 (`decisions/DEC-024-held-seat-refused-at-close.md`), the call, adapted, grill session 2, G21 in RUN-2026-12-20-25 |
```

Edit 3 of 4.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R4 | Break: a checkout under way when a guide's leaving (rule 11) closes the departure is not named in D6; recommend A, it completes as D6 says | medium (0.6) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D22 (`decisions/DEC-025-checkout-completes-at-a-leaving.md`), G22 in RUN-2026-12-20-25 |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R4 | Break: a checkout under way when a guide's leaving (rule 11) closes the departure is not named in D6; recommend A, it completes as D6 says | medium (0.6) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D22 (`decisions/DEC-025-checkout-completes-at-a-leaving.md`), the call, G22 in RUN-2026-12-20-25 |
```

Edit 4 of 4.

Before:

```text
| 2026-12-20 | domain-model | MOD-001 R8 | Break: no source says when overlap is judged again after a departure is edited; judged only at the next read, a seat sells on a departure a held busy time now overlaps; recommend A, judge at once on the edit against the busy times already held | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-24, rework of RUN-2026-12-20-23 after its fail grade; queued for Sam Rivera; settled by PRD-001 D20 (`decisions/DEC-023-overlap-judged-again-on-edit.md`), G20 in RUN-2026-12-20-25 |
```

After:

```text
| 2026-12-20 | domain-model | MOD-001 R8 | Break: no source says when overlap is judged again after a departure is edited; judged only at the next read, a seat sells on a departure a held busy time now overlaps; recommend A, judge at once on the edit against the busy times already held | high (0.8) | 2027-01-08 | open | RUN-2026-12-20-24, rework of RUN-2026-12-20-23 after its fail grade; queued for Sam Rivera; settled by PRD-001 D20 (`decisions/DEC-023-overlap-judged-again-on-edit.md`), the call, G20 in RUN-2026-12-20-25 |
```

#### TR-2. Track record: rows for R15 and R16

File: `record/track-record.md` · From: the skill's track record step

Each new call gets its row, appended at the end, with the break-is-real figure as its confidence, as RT-2 did for R10 to R14.

Before:

```text
| 2026-12-22 | verify-before-send | DEC-030, DEC-033 to DEC-046, DEC-048 to DEC-054, PRD-001, PRD-001-grill, RISK-001, the track record and STORY-001, 002, 003, 004, 006, 007, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018 and 019 | Fail at grill (sessions 5 and 6): two majors (no 2026-12-22 track record row for DEC-030, amended at G61; RISK-001's header and baseline still read "after grill sessions 2 to 5 (PRD-001 D18 to D53)" though PRD-001 holds D54 to D56) and eight minors (DEC-030's trade-off and check date name a read's close only; DEC-033's change log points to the wrong line and still waits on a given yes; DEC-048 and DEC-051 miss a cited file in sources; DEC-053 and DEC-054 quote Sam Rivera's lean, not the answer; STORY-015 and DEC-033 `updated` not moved); done-when met for both sessions, every quote word for word, 24 evidence shares confirmed, all eight RUN-2026-12-22-10 and -11 findings fixed | high | 2026-12-23 | open | RUN-2026-12-22-14 |
```

After:

```text
| 2026-12-22 | verify-before-send | DEC-030, DEC-033 to DEC-046, DEC-048 to DEC-054, PRD-001, PRD-001-grill, RISK-001, the track record and STORY-001, 002, 003, 004, 006, 007, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018 and 019 | Fail at grill (sessions 5 and 6): two majors (no 2026-12-22 track record row for DEC-030, amended at G61; RISK-001's header and baseline still read "after grill sessions 2 to 5 (PRD-001 D18 to D53)" though PRD-001 holds D54 to D56) and eight minors (DEC-030's trade-off and check date name a read's close only; DEC-033's change log points to the wrong line and still waits on a given yes; DEC-048 and DEC-051 miss a cited file in sources; DEC-053 and DEC-054 quote Sam Rivera's lean, not the answer; STORY-015 and DEC-033 `updated` not moved); done-when met for both sessions, every quote word for word, 24 evidence shares confirmed, all eight RUN-2026-12-22-10 and -11 findings fixed | high | 2026-12-23 | open | RUN-2026-12-22-14 |
| 2026-12-22 | domain-model | MOD-001 R15 | Break: D50 keeps a departure closed after an edit moves it clear of a broken feed's busy time, and the read that opens it finds the time neither gone nor free; rule 14 names neither end; recommend A, it ends as an edit's lift, uncounted | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-13; queued for Sam Rivera |
| 2026-12-22 | domain-model | MOD-001 R16 | Break: whether the office's switch to close over a held tentative time (D53) starts a closure in rule 14's counts; recommend A, it does, as rule 14's first sentence reads | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-13; queued for Sam Rivera |
```

#### MF-20. After their grades: links to DEC-048 to DEC-054

File: `models/MOD-001-departure-availability.md` · From: RUN-2026-12-22-12, finding 3; Sam Rivera in RUN-2026-12-22-9

Apply only once DEC-048 to DEC-054 each pass their own grade, and DEC-030 its re-grade (finding 3). The workspace check fails a link to a decision not graded pass.

Edit 1 of 3.

Before:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047, RISK-001]
```

After:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047, DEC-048, DEC-049, DEC-050, DEC-051, DEC-052, DEC-053, DEC-054, RISK-001]
```

Edit 2 of 3.

Before:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-047 are in links, with RISK-001. Each passed its own grade, but DEC-030 is back at graded none until its re-grade, since DEC-052's switch joined its count in RUN-2026-12-22-9. DEC-048 to DEC-054, which the rows and walks cite for D50 to D56, are at draft, graded none; each joins links once it passes its own grade, as Sam Rivera agreed for DEC-048 to DEC-051 in RUN-2026-12-22-9.
```

After:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-054 have each passed their own grade, so every decision a row cites is in links, with RISK-001.
```

Edit 3 of 3.

Before:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-13 against PRD-001 as grill sessions 5 and 6 left it, after the fail grade in RUN-2026-12-22-12: the header, pairs and baseline name sessions 1 to 6 and D1 to D56, over 129 items; the Links line says DEC-048 to DEC-054 join links once each passes its grade; INV-3, INV-4 and INV-5 changed for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; the walks of INV-3, INV-4, INV-5 and INV-10 settled for R10 to R14 and extended to D53's switch, D54's checkout and D55's and D56's held seat; R13 settled by D55; the recommendation figures of R3 to R9 and R11 capped at the decisions they apply, and R4, R5, R10, R11 and R12 given movers; R15 and R16 raised for Sam Rivera; on Sam Rivera's yes. Evidence from 0.76 to 0.77.
```

After:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-13 against PRD-001 as grill sessions 5 and 6 left it, after the fail grade in RUN-2026-12-22-12: the header, pairs and baseline name sessions 1 to 6 and D1 to D56, over 129 items; the Links line says DEC-048 to DEC-054 join links once each passes its grade; INV-3, INV-4 and INV-5 changed for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; the walks of INV-3, INV-4, INV-5 and INV-10 settled for R10 to R14 and extended to D53's switch, D54's checkout and D55's and D56's held seat; R13 settled by D55; the recommendation figures of R3 to R9 and R11 capped at the decisions they apply, and R4, R5, R10, R11 and R12 given movers; R15 and R16 raised for Sam Rivera; on Sam Rivera's yes. Evidence from 0.76 to 0.77.
- YYYY-MM-DD · Links gain DEC-048 to DEC-054, each graded pass, and DEC-030 is graded pass again; MF-20 of RUN-2026-12-22-13, on Sam Rivera's yes. Evidence still 0.77.
```
