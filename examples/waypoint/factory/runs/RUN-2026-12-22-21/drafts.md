---
id: RUN-2026-12-22-21-drafts
type: run
title: MOD-001 rework after the fail grade of RUN-2026-12-22-19, drafts
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-19-grade, MOD-001, PRD-001, DEC-004, DEC-005, DEC-014, DEC-017, DEC-018, DEC-020, DEC-023, DEC-024, DEC-025, DEC-029, DEC-032, DEC-048, DEC-049, DEC-055]
sources: [factory/runs/RUN-2026-12-22-19/grader.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, record/track-record.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, decisions/DEC-049-two-guides-one-closure-each-count.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 rework after the fail grade of RUN-2026-12-22-19, drafts

The grade in `factory/runs/RUN-2026-12-22-19/grader.md` failed MOD-001 on two majors and three minors. These drafts fix each finding, sweep every recommendation row for the cap class, add every left-out pair that shares a term with its verdict, and raise one new break, R17, found when every identity was recomputed at every step. `audit.md` lists the recompute step by step, the sweep row by row and the pairs one by one. Nothing here is applied.

Each before is matched exactly once in the file as it stands on 2026-12-22, after MW-20 of RUN-2026-12-22-16. Lines a decision quotes from MOD-001 are kept word for word: INV-3's rows 15 and 16 (DEC-048, DEC-051), INV-5's step 17 (DEC-050), INV-10's step 20 prose (DEC-055), step 21 prose (DEC-056) and R13's option A (DEC-053). No item touches them.

| File | Items | Edits |
|---|---|---|
| `models/MOD-001-departure-availability.md` | MR-1, MR-2, MR-3, MR-4, MR-5, MR-6, MR-7, MR-8, MR-9, MR-10, MR-11 | 46 |
| `record/track-record.md` | MR-12 | 1 |
| `skills/domain-model/SKILL.md` | MR-13 | 1 |

3 files, 13 items, 48 edits, counted by command from this file's Before blocks (`grep -c '^Before:'`).

MR-11's change log line reads "for Sam Rivera's yes" while it waits; on a yes it reads "on Sam Rivera's yes", as the earlier lines do. MR-13 is the step 4 sentence for `skills/domain-model/SKILL.md`; the file stays at 90 lines.

## The items

#### MR-1. INV-3 changes: rule 3's choice in its rule, identity and source

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Finding 1 of RUN-2026-12-22-19. INV-3 said a busy time closes a departure if and only if their spans overlap, and its identity gave closes = yes at walk rows 10 and 16 before the switch, where the office's choice is keep open and the departure is open. Rule 3 says a busy time closes a departure only as the office has chosen for it, and D25 and D53 say when a choice takes effect. The change is proposed with its why in the rule 3 contradiction row (MR-4); the invariant keeps its id.

Before:

```text
INV-3 · A busy time closes a departure if and only if their spans overlap, judged at each read that works, at once when the departure's date, start time, length or meeting point is edited, and at once when the office switches it from keep open to close; times that only touch do not; all-day and zone-less times are read in the departure's local time; one exception: after an edit moves a departure clear of a busy time held from a feed that cannot be read, that busy time keeps it closed until a read works.
```

After:

```text
INV-3 · A busy time closes a departure if and only if their spans overlap and, on an outfitter departure, the office's choice lets it: close, or no choice made, but not keep open; a choice set while a busy time holds the departure closed applies from the next busy time, and a switch from keep open to close applies at once; judged at each read that works, at once when the departure's date, start time, length or meeting point is edited, and at once when the office switches it from keep open to close; times that only touch do not; all-day and zone-less times are read in the departure's local time; one exception: after an edit moves a departure clear of a busy time held from a feed that cannot be read, that busy time keeps it closed until a read works.
```

Before:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), compared as real moments; or, for a busy time held from a feed that cannot be read, it closed the departure before an edit moved it clear and no read has worked since.
```

After:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), compared as real moments, and the choice in force for that busy time is not keep open (a solo guide's departure has no choice; on an outfitter departure, close or none made; a choice set while the busy time holds the departure closed is in force from the next busy time; a switch to close is in force at once); or, for a busy time held from a feed that cannot be read, it closed the departure before an edit moved it clear and no read has worked since.
```

Before:

```text
Source: PRD-001 rules 2 and 3; D1, D3, D4, D7, D11, D17, D20, D50, D53.
```

After:

```text
Source: PRD-001 rules 2 and 3; D1, D3, D4, D7, D11, D17, D20, D25, D50, D53.
```

#### MR-2. INV-3's walk: the identity with the choice, row 11's state, and the note

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

The walk's identity line had no choice, so rows 10 and 16 read false against it, though the note said rows 1 to 17 held. Recomputed from scratch, row 11 also needs a state: it follows row 10's keep open departure with no marker, and under rule 3 C's busy time would not close it there. Row 11 is an outfitter departure with the office's choice close, as its yes needs, so the event now says so.

Before:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), real moments; or, held from a feed that cannot be read, the busy time closed the departure before an edit moved it clear, and no read has worked since (D50). Departure: Sat 13 Mar 2027, 09:00 to 13:00 Paris (UTC+1), so 08:00 to 12:00 UTC, as STORY-002 E1 [E: stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md].
```

After:

```text
Identity: closes = (busy start < departure end) and (busy end > departure start), real moments, and the choice in force is not keep open (rule 3, D25, D53); or, held from a feed that cannot be read, the busy time closed the departure before an edit moved it clear, and no read has worked since (D50). Departure: Sat 13 Mar 2027, 09:00 to 13:00 Paris (UTC+1), so 08:00 to 12:00 UTC, as STORY-002 E1 [E: stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md]. Rows 1 to 9 and 12 to 15 are a solo guide's departure, with no choice; rows 10, 11, 16 and 17 are an outfitter departure [I].
```

Before:

```text
| 11 | person changes | The office names guide C in place of guide A; C busy 10:00 to 11:00 | yes | yes | yes | the named guide's busy times apply (rule 3) | yes [E: stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md] |
```

After:

```text
| 11 | person changes | (an outfitter departure, the office's choice close) The office names guide C in place of guide A; C busy 10:00 to 11:00 | yes | yes | yes | the named guide's busy times apply (rule 3) | yes [E: stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md] |
```

Before:

```text
Rows 1 to 17 held. Rows 12 to 14 hold under D20, which settled R8: an edit is judged again at once against the busy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) [E: prds/PRD-001-guide-calendar-sync.md]. Row 15 holds under D50, which settled R10: the departure stays closed from 16:00 until a read works, so no seat sells on a time the broken feed may now hold busy [E: prds/PRD-001-guide-calendar-sync.md]. Rows 16 and 17 hold under D53, which settled R14: the switch closes at once, against the busy times already held [E: prds/PRD-001-guide-calendar-sync.md], whether or not the feed can be read [E: prds/PRD-001-grill.md]. STORY-010 AC8 and E23 now say the switch closes at once [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md].
```

After:

```text
Rows 1 to 17 hold against the identity with rule 3's choice. Rows 10 and 16, before the switch, read no because the choice in force is keep open; the identity as it stood before RUN-2026-12-22-21 left the choice out, gave yes at both, and the note that every row held was wrong there [I]. Row 11 holds because its departure's choice is close [I]. Rows 12 to 14 hold under D20, which settled R8: an edit is judged again at once against the busy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) [E: prds/PRD-001-guide-calendar-sync.md]. Row 15 holds under D50, which settled R10: the departure stays closed from 16:00 until a read works, so no seat sells on a time the broken feed may now hold busy [E: prds/PRD-001-guide-calendar-sync.md]. Rows 16 and 17 hold under D53, which settled R14: the switch closes at once, against the busy times already held [E: prds/PRD-001-guide-calendar-sync.md], whether or not the feed can be read [E: prds/PRD-001-grill.md]. STORY-010 AC8 and E23 now say the switch closes at once [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md].
```

#### MR-3. Caps: R1 to medium (0.5); nine rows name every cap they rest on

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: Yes for R12, whose cap at DEC-041 is Sam Rivera's MD-19 change of RUN-2026-12-22-8; MR-3 keeps those words and adds DEC-014 and DEC-017. R2, R4, R5 and R9 went in on Sam Rivera's yes to drafted caps (MF-16 of RUN-2026-12-22-13, MN-1 and MN-3 of RUN-2026-12-22-16); MR-3 adds to each, so it reopens those yeses · Figure: Yes: R1 from medium (0.6) to medium (0.5)

Finding 2 of RUN-2026-12-22-19, and the sweep of every row R1 to R17 that it asks for (audit.md lists each row). R1's recommendation sat at 0.6 with no decision named, though its cost rests on DEC-020 call 2 (0.5); D29, which settled it, is not a root decision. R3 keeps DEC-018 as a cap, as DEC-024, which settled it, reaches the leaving close, and now names DEC-004, whose D3 reasoning it applies, above it, and DEC-014, the leaving close DEC-024 names as its own cap. R4 names DEC-014, as DEC-025, which settled it, does. R10 says, as DEC-048, which settled it, does, that DEC-004 and DEC-018 give the lean only, and names DEC-023, whose lift at an edit D50 narrows. R5's decision cell rests on D26 as well as D31, so it names DEC-029. R11 names the caps DEC-049 itself names, DEC-017 and DEC-005, and DEC-029 and DEC-032 above it. R2, R8, R9 and R12 each name the caps their settling decision names as its own: DEC-024 and DEC-035 for DEC-030, DEC-012 and DEC-019 for DEC-023, DEC-020 for DEC-031, and DEC-014 and DEC-017 for DEC-050. No other figure moves; each added decision sits at the row's figure or above it.

Before:

```text
| R1 | change | Block and held, against the glossary | PRD-001 says a removed feed's blocks lift and busy times are held; the glossary's block is a guide's own mark and its hold a seat. Which words stand? | A: the glossary's block gains the feed's close as a second sense, and the PRD stays as it is; gives up one word, one meaning. B: amend rule 7 and Scope to say closes and busy times kept; gives up a fresh grade of an approved PRD. C: leave both; a reader of rule 7 may think a removed feed lifts hand closes, which DEC-020 call 2 rules out | A: the glossary's own Calendar sync entry already speaks of blocking the busy times [E: context/glossary.md], so the feed sense is in use [I]; cost: block carries two senses, told apart by DEC-020 call 2 | settled | A: block carries both senses, a guide's own mark and a busy time's close, each lifted only by its own route; the glossary's Block row gains the second sense and PRD-001's words stay (PRD-001 D29, not a root decision). Sam Rivera, 2026-12-21, grill session 2, G29 | Sam Rivera | 2027-01-08 | real: high (0.8); recommendation holds: medium (0.6), lower if a tester reads rule 7 as lifting hand closes |
```

After:

```text
| R1 | change | Block and held, against the glossary | PRD-001 says a removed feed's blocks lift and busy times are held; the glossary's block is a guide's own mark and its hold a seat. Which words stand? | A: the glossary's block gains the feed's close as a second sense, and the PRD stays as it is; gives up one word, one meaning. B: amend rule 7 and Scope to say closes and busy times kept; gives up a fresh grade of an approved PRD. C: leave both; a reader of rule 7 may think a removed feed lifts hand closes, which DEC-020 call 2 rules out | A: the glossary's own Calendar sync entry already speaks of blocking the busy times [E: context/glossary.md], so the feed sense is in use [I]; cost: block carries two senses, told apart by DEC-020 call 2 | settled | A: block carries both senses, a guide's own mark and a busy time's close, each lifted only by its own route; the glossary's Block row gains the second sense and PRD-001's words stay (PRD-001 D29, not a root decision). Sam Rivera, 2026-12-21, grill session 2, G29 | Sam Rivera | 2027-01-08 | real: high (0.8); recommendation holds: medium (0.5), no higher than DEC-020 (0.5), whose call 2 tells the two senses apart and lifts each only by its own route; D29, which settled it, is not a root decision; a tester who reads rule 7 as lifting hand closes would lower it, or raise it no higher than DEC-020 allows |
```

Before:

```text
| R2 | change | Clash, two meanings | Is a clash any booking on a departure a busy time overlaps (rule 4), or a double-booking (the glossary's heard word, and PRD-001 Dependencies)? | A: clash is rule 4's meaning; the glossary gains a Clash row, and D6's mid-checkout count stays support's record, which counts only those that became double-bookings. B: as A, and Waypoint also counts every checkout that completes after a read closed its departure; gives up a fresh grade, as Dependencies changes. C: leave it; gives up telling a shown clash from a counted double-booking | A: cheapest, and no rule's result changes [I]; cost: D6's count misses mid-checkout clashes a guide settles without cancelling, since a double-booking is counted only when a guide cancels [E: context/glossary.md] | settled | B: a clash is rule 4's meaning, and the glossary gains a Clash row; Waypoint's booking records also count every checkout that completed after a read closed its departure (PRD-001 D28, `decisions/DEC-030-count-every-late-checkout.md`). Sam Rivera, 2026-12-21, grill session 2, G28 | Sam Rivera | 2027-01-08 | real: high (0.7); recommendation holds: low (0.4), no higher than DEC-030 (0.4), which settled it; mid-checkout clashes that turn out common would lower it, or raise it no higher than DEC-030 allows |
```

After:

```text
| R2 | change | Clash, two meanings | Is a clash any booking on a departure a busy time overlaps (rule 4), or a double-booking (the glossary's heard word, and PRD-001 Dependencies)? | A: clash is rule 4's meaning; the glossary gains a Clash row, and D6's mid-checkout count stays support's record, which counts only those that became double-bookings. B: as A, and Waypoint also counts every checkout that completes after a read closed its departure; gives up a fresh grade, as Dependencies changes. C: leave it; gives up telling a shown clash from a counted double-booking | A: cheapest, and no rule's result changes [I]; cost: D6's count misses mid-checkout clashes a guide settles without cancelling, since a double-booking is counted only when a guide cancels [E: context/glossary.md] | settled | B: a clash is rule 4's meaning, and the glossary gains a Clash row; Waypoint's booking records also count every checkout that completed after a read closed its departure (PRD-001 D28, `decisions/DEC-030-count-every-late-checkout.md`). Sam Rivera, 2026-12-21, grill session 2, G28 | Sam Rivera | 2027-01-08 | real: high (0.7); recommendation holds: low (0.4), no higher than DEC-030 (0.4), which settled it, DEC-024 (0.4), whose held-seat clash it carries, or DEC-035 (0.4), whose late-booking clash it carries; mid-checkout clashes that turn out common would lower it, or raise it no higher than DEC-030, DEC-024 and DEC-035 allow |
```

Before:

```text
| R3 | break | INV-4 against rule 4, D6 and rule 11: a seat held before a read or a guide's leaving closes the departure | When a read or a guide's leaving closes a departure with a held seat, does paying for that seat complete, and who is told? | A: payment for a seat held before the close completes, as D6, and shows as a clash; gives up one seat sold after the close (walk step 8a and P5a: 3 > 2). B: payment is refused as a new booking, and the held seat shows as a clash at the close, to the guide and, on an outfitter account, the office; gives up a change to rules 4 and 11, approved stories and a refused traveller. C: refused, and nobody told (the literal reading); gives up the guide's promise, lapsing unseen after 48 hours | B: keeps INV-4 whole under both closes, and fits the PRD's own reasoning in D3 and D16 that a wrong close costs less than a wrong open [I]; the guide or the office learns of the promise in time to act [I]; cost: rules 4 and 11 and four approved stories change; a hand close is left to today's behaviour, as walk P5 assumes [A] | settled | B, adapted: paying for a seat held before the close is refused as a new booking, and the held seat shows as a clash to the guide and, on an outfitter account, the office; the guide, not Waypoint, tells the traveller (PRD-001 D21, `decisions/DEC-024-held-seat-refused-at-close.md`). A held seat on a departure closed by hand was not asked about; it is left to today's behaviour, as walk P5 assumes. Sam Rivera, 2026-12-21, grill session 2, G21 | Sam Rivera | 2027-01-08 | real: high (0.8), no source names a hold against any close; recommendation holds: low (0.4), no higher than DEC-018 (0.4), whose D16 reasoning it applies, or DEC-024 (0.4), which settled it as recommended; guides who say they never hold seats on days they might sell elsewhere would lower it, or raise it no higher than those allow |
```

After:

```text
| R3 | break | INV-4 against rule 4, D6 and rule 11: a seat held before a read or a guide's leaving closes the departure | When a read or a guide's leaving closes a departure with a held seat, does paying for that seat complete, and who is told? | A: payment for a seat held before the close completes, as D6, and shows as a clash; gives up one seat sold after the close (walk step 8a and P5a: 3 > 2). B: payment is refused as a new booking, and the held seat shows as a clash at the close, to the guide and, on an outfitter account, the office; gives up a change to rules 4 and 11, approved stories and a refused traveller. C: refused, and nobody told (the literal reading); gives up the guide's promise, lapsing unseen after 48 hours | B: keeps INV-4 whole under both closes, and fits the PRD's own reasoning in D3 and D16 that a wrong close costs less than a wrong open [I]; the guide or the office learns of the promise in time to act [I]; cost: rules 4 and 11 and four approved stories change; a hand close is left to today's behaviour, as walk P5 assumes [A] | settled | B, adapted: paying for a seat held before the close is refused as a new booking, and the held seat shows as a clash to the guide and, on an outfitter account, the office; the guide, not Waypoint, tells the traveller (PRD-001 D21, `decisions/DEC-024-held-seat-refused-at-close.md`). A held seat on a departure closed by hand was not asked about; it is left to today's behaviour, as walk P5 assumes. Sam Rivera, 2026-12-21, grill session 2, G21 | Sam Rivera | 2027-01-08 | real: high (0.8), no source names a hold against any close; recommendation holds: low (0.4), no higher than DEC-018 (0.4), whose D16 reasoning it applies, DEC-024 (0.4), which settled it as recommended, or DEC-014 (0.4), the leaving close it reaches, with DEC-004 (0.5), whose D3 reasoning it applies, above it; guides who say they never hold seats on days they might sell elsewhere would lower it, or raise it no higher than those allow |
```

Before:

```text
| R4 | break | INV-4 against rule 11, D9 and D12: a checkout under way when a guide's leaving closes the departure | Does a checkout already started when the office records a guide's leaving complete, as D6 has it for a read? | A: it completes, as D6; the booking is on the office's list for that departure. B: it is stopped; gives up the untouched payment flow D6 keeps. C: it completes and the office gets a new clash notice; gives up a new message to build | A: same reason as D6, which leaves the payment flow as it is [E: decisions/DEC-007-checkout-under-way-completes.md]; cost: up to the checkout's seats sold on a departure with no guide (walk P4a: 2) | settled | A: it completes, as D6 has it for a read (PRD-001 D22, `decisions/DEC-025-checkout-completes-at-a-leaving.md`). Sam Rivera, 2026-12-21, grill session 2, G22 | Sam Rivera | 2027-01-08 | real: medium (0.6), D6's reason reaches it but its words do not; recommendation holds: low (0.4), no higher than DEC-025 (0.4), which settled it as recommended, though DEC-007 (0.6), whose reason it applies, sits higher; the count of checkouts completed after a leaving's close (Q12) would lower it, or raise it no higher than DEC-025 allows |
```

After:

```text
| R4 | break | INV-4 against rule 11, D9 and D12: a checkout under way when a guide's leaving closes the departure | Does a checkout already started when the office records a guide's leaving complete, as D6 has it for a read? | A: it completes, as D6; the booking is on the office's list for that departure. B: it is stopped; gives up the untouched payment flow D6 keeps. C: it completes and the office gets a new clash notice; gives up a new message to build | A: same reason as D6, which leaves the payment flow as it is [E: decisions/DEC-007-checkout-under-way-completes.md]; cost: up to the checkout's seats sold on a departure with no guide (walk P4a: 2) | settled | A: it completes, as D6 has it for a read (PRD-001 D22, `decisions/DEC-025-checkout-completes-at-a-leaving.md`). Sam Rivera, 2026-12-21, grill session 2, G22 | Sam Rivera | 2027-01-08 | real: medium (0.6), D6's reason reaches it but its words do not; recommendation holds: low (0.4), no higher than DEC-025 (0.4), which settled it as recommended, or DEC-014 (0.4), the leaving close it applies to, though DEC-007 (0.6), whose reason it applies, sits higher; the count of checkouts completed after a leaving's close (Q12) would lower it, or raise it no higher than DEC-025 and DEC-014 allow |
```

Before:

```text
| R5 | break | INV-10 against rule 14 and D7: a tentative time that firms up, is marked tentative again, then goes | Does it add to the second count? | A: yes, by rule 14's trigger as written (still marked tentative when it left); no PRD change; the count's name reads loosely. B: no, once firmed up it never counts; amend rule 14's third sentence; gives up a fresh grade. C: a firmed-up time is stored as busy for good and ignores later marks; gives up rule 1's keeping the mark as the feed gives it | A: D7 asks how often a tentative mark closed a departure for nothing, and the last closure here was held by a tentative mark that came to nothing [I]; cost: a time that once firmed up counts as never firmed up | settled | B in effect: once firmed up it is not counted, because under D26 and D31 each closure keeps one mark, set when a busy time not marked tentative, or one that firmed up, holds it, so the firming up marks the closure and the time going later adds nothing (PRD-001 D27 and D32, not root decisions; they rest on D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G27 and G32 | Sam Rivera | 2027-01-08 | real: medium (0.6), turns on how often guides flip a mark back; recommendation holds: medium (0.5), no higher than DEC-032 (0.5), which settled it, or DEC-008 (0.5), whose D7 question it reads; how often guides flip a mark back would lower it, or raise it no higher than DEC-032 and DEC-008 allow |
```

After:

```text
| R5 | break | INV-10 against rule 14 and D7: a tentative time that firms up, is marked tentative again, then goes | Does it add to the second count? | A: yes, by rule 14's trigger as written (still marked tentative when it left); no PRD change; the count's name reads loosely. B: no, once firmed up it never counts; amend rule 14's third sentence; gives up a fresh grade. C: a firmed-up time is stored as busy for good and ignores later marks; gives up rule 1's keeping the mark as the feed gives it | A: D7 asks how often a tentative mark closed a departure for nothing, and the last closure here was held by a tentative mark that came to nothing [I]; cost: a time that once firmed up counts as never firmed up | settled | B in effect: once firmed up it is not counted, because under D26 and D31 each closure keeps one mark, set when a busy time not marked tentative, or one that firmed up, holds it, so the firming up marks the closure and the time going later adds nothing (PRD-001 D27 and D32, not root decisions; they rest on D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G27 and G32 | Sam Rivera | 2027-01-08 | real: medium (0.6), turns on how often guides flip a mark back; recommendation holds: medium (0.5), no higher than DEC-032 (0.5), which settled it, DEC-029 (0.5), under whose one closure per departure each closure keeps one mark, or DEC-008 (0.5), whose D7 question it reads; how often guides flip a mark back would lower it, or raise it no higher than DEC-032, DEC-029 and DEC-008 allow |
```

Before:

```text
| R8 | break | INV-3 against rule 2: overlap after a departure is edited | When a departure's date, start time, length or meeting point is edited, when is overlap judged again against the busy times already held, to close it and to reopen it? | A: at once on the edit, against the busy times already held; nothing new is read. B: at the next read, at the interval Q3 sets; gives up the seats that sell in between on a departure a busy time overlaps (walk INV-3 row 13: 1 seat). C: closed on the edit until the next read judges it; gives up sales on an edited departure that overlaps nothing, until that read (row 14) | A: rule 2 says a busy time closes a departure if and only if their times overlap [E: prds/PRD-001-guide-calendar-sync.md], which holds at every moment only if overlap is judged when either side changes, and the busy times are already held, so no read is needed [I]; cost: an edit can close a departure at once, and rule 2 and two approved stories gain a line | settled | A: at once on the edit, against the busy times already held, on an outfitter departure as the office has chosen (PRD-001 D20, `decisions/DEC-023-overlap-judged-again-on-edit.md`). Sam Rivera, 2026-12-21, grill session 2, G20 | Sam Rivera | 2027-01-08 | real: high (0.8), no source times an edit; recommendation holds: medium (0.5), no higher than DEC-023 (0.5), which settled it as recommended; the engineering estimate (Q3) would lower it if judging on an edit is costly, or raise it no higher than DEC-023 allows |
```

After:

```text
| R8 | break | INV-3 against rule 2: overlap after a departure is edited | When a departure's date, start time, length or meeting point is edited, when is overlap judged again against the busy times already held, to close it and to reopen it? | A: at once on the edit, against the busy times already held; nothing new is read. B: at the next read, at the interval Q3 sets; gives up the seats that sell in between on a departure a busy time overlaps (walk INV-3 row 13: 1 seat). C: closed on the edit until the next read judges it; gives up sales on an edited departure that overlaps nothing, until that read (row 14) | A: rule 2 says a busy time closes a departure if and only if their times overlap [E: prds/PRD-001-guide-calendar-sync.md], which holds at every moment only if overlap is judged when either side changes, and the busy times are already held, so no read is needed [I]; cost: an edit can close a departure at once, and rule 2 and two approved stories gain a line | settled | A: at once on the edit, against the busy times already held, on an outfitter departure as the office has chosen (PRD-001 D20, `decisions/DEC-023-overlap-judged-again-on-edit.md`). Sam Rivera, 2026-12-21, grill session 2, G20 | Sam Rivera | 2027-01-08 | real: high (0.8), no source times an edit; recommendation holds: medium (0.5), no higher than DEC-023 (0.5), which settled it as recommended, or DEC-012 (0.5) and DEC-019 (0.5), whose way of judging overlap it applies at the edit; the engineering estimate (Q3) would lower it if judging on an edit is costly, or raise it no higher than DEC-023, DEC-012 and DEC-019 allow |
```

Before:

```text
| R9 | break | INV-10 against rules 2 and 14: what one closure is in the first count | When two busy times overlap one departure, is that two closures, one per busy time, or one, the departure going from open to closed? | A: one per busy time on each departure, as rule 2's if and only if and STORY-003 AC5's departure closed by two busy times read; no PRD change, recorded as a decision. B: one per departure going from open to closed; amend rule 14's first sentence; gives up a fresh grade, and within one read it cannot say which busy time made the closure. C: leave it; gives up a share at week six that two builds compute differently (walk INV-10: 6 or 4 of 9 against 2 of 2) | A: rule 14 already says one each time a busy time closes a departure, and rule 2 defines closes per busy time [I]; cost: a guide with a standing busy time adds to the first count with every tentative time on top of it, which lowers the share | settled | B, against the recommended A: one per departure going from open to closed (PRD-001 D26, `decisions/DEC-029-count-a-departure-once.md`); a busy time that moves but still overlaps starts no new closure (D30, `decisions/DEC-031-moved-time-starts-no-new-closure.md`); and a closure counts as never firmed up only if no firm busy time held it (D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G26, G30 and G31 | Sam Rivera | 2027-01-08 | real: medium (0.6); recommendation holds: medium (0.5), no higher than DEC-029 (0.5), DEC-031 (0.5) and DEC-032 (0.5), which settled it, or DEC-008 (0.5), whose D7 trigger it reads; Sam Rivera reading the share as departures wrongly closed would lower it, or raise it no higher than DEC-029, DEC-031, DEC-032 and DEC-008 allow |
```

After:

```text
| R9 | break | INV-10 against rules 2 and 14: what one closure is in the first count | When two busy times overlap one departure, is that two closures, one per busy time, or one, the departure going from open to closed? | A: one per busy time on each departure, as rule 2's if and only if and STORY-003 AC5's departure closed by two busy times read; no PRD change, recorded as a decision. B: one per departure going from open to closed; amend rule 14's first sentence; gives up a fresh grade, and within one read it cannot say which busy time made the closure. C: leave it; gives up a share at week six that two builds compute differently (walk INV-10: 6 or 4 of 9 against 2 of 2) | A: rule 14 already says one each time a busy time closes a departure, and rule 2 defines closes per busy time [I]; cost: a guide with a standing busy time adds to the first count with every tentative time on top of it, which lowers the share | settled | B, against the recommended A: one per departure going from open to closed (PRD-001 D26, `decisions/DEC-029-count-a-departure-once.md`); a busy time that moves but still overlaps starts no new closure (D30, `decisions/DEC-031-moved-time-starts-no-new-closure.md`); and a closure counts as never firmed up only if no firm busy time held it (D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G26, G30 and G31 | Sam Rivera | 2027-01-08 | real: medium (0.6); recommendation holds: medium (0.5), no higher than DEC-029 (0.5), DEC-031 (0.5) and DEC-032 (0.5), which settled it, DEC-008 (0.5), whose D7 trigger it reads, or DEC-020 (0.5), whose call 28 DEC-031 narrows; Sam Rivera reading the share as departures wrongly closed would lower it, or raise it no higher than DEC-029, DEC-031, DEC-032, DEC-008 and DEC-020 allow |
```

Before:

```text
| R10 | break | INV-3 and INV-5 against rules 2 and 6: an edit moves a departure clear of a busy time held from a feed that cannot be read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, does its close lift at once, as rule 2 says, or stay until a read works, as rule 6 says? | A: lift at once, as rule 2 and D20; gives up rule 6's guard, so the departure sells on a time the broken feed may now hold busy (INV-3 row 15: 1 seat). B: stay closed until a read works, as rule 6; gives up sales on a departure edited clear of every held busy time, until the feed is fixed. C: lift at once and tell the guide the feed is broken; gives up new words on a screen | B: rule 6 is the narrower rule, and keeps the PRD's lean in D3 and D16 that a wrong close costs less than a wrong open [I]; cost: an edited departure that overlaps nothing stays closed while its feed is broken, and rule 2 gains a line | settled | B: stay closed until a read works, as rule 6, as recommended (PRD-001 D50, `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G57 | Sam Rivera | 2027-02-26 | real: medium (0.6), needs a broken feed and an edit in the same window; recommendation holds: medium (0.5), no higher than DEC-048 (0.5); the engineering estimate (Q3) would lower it if broken feeds stay unread for days, or raise it no higher than DEC-048 allows |
```

After:

```text
| R10 | break | INV-3 and INV-5 against rules 2 and 6: an edit moves a departure clear of a busy time held from a feed that cannot be read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, does its close lift at once, as rule 2 says, or stay until a read works, as rule 6 says? | A: lift at once, as rule 2 and D20; gives up rule 6's guard, so the departure sells on a time the broken feed may now hold busy (INV-3 row 15: 1 seat). B: stay closed until a read works, as rule 6; gives up sales on a departure edited clear of every held busy time, until the feed is fixed. C: lift at once and tell the guide the feed is broken; gives up new words on a screen | B: rule 6 is the narrower rule, and keeps the PRD's lean in D3 and D16 that a wrong close costs less than a wrong open [I]; cost: an edited departure that overlaps nothing stays closed while its feed is broken, and rule 2 gains a line | settled | B: stay closed until a read works, as rule 6, as recommended (PRD-001 D50, `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G57 | Sam Rivera | 2027-02-26 | real: medium (0.6), needs a broken feed and an edit in the same window; recommendation holds: medium (0.5), no higher than DEC-048 (0.5), which settled it, or DEC-023 (0.5), whose lift at an edit it narrows; DEC-004 (0.5) and DEC-018 (0.4), whose lean in D3 and D16 it keeps, give the lean only, as DEC-048 has it; the engineering estimate (Q3) would lower it if broken feeds stay unread for days, or raise it no higher than DEC-048 and DEC-023 allow |
```

Before:

```text
| R11 | break | INV-10 against rule 14 and row 9: two pilot guides on one departure | When the busy times of two pilot guides close one outfitter departure that names both, whose counts does the one closure join, and does one guide's firm time mark it for the other? | A: the closure joins the first count of each pilot guide whose busy time closed it, with one shared mark; gives up a sum across guides that counts each departure once. B: it joins the counts of the guide who leads it only; gives up the other guide's times, which go uncounted. C: a closure and a mark per guide, judged on that guide's times alone; gives up rule 14's open to new bookings, since the second guide's closure starts on a departure already closed | A: rule 14 counts per pilot guide and D26 counts a departure once per closure, so each guide whose time closed it sees it once [I]; cost: the Goals row's sum across guides counts a two-guide departure twice | settled | A: the closure joins each pilot guide's first count whose time closed it, with one shared mark, as recommended (PRD-001 D51, `decisions/DEC-049-two-guides-one-closure-each-count.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G58 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording that a departure can name two guides, as RISK-001 R28 notes; recommendation holds: low (0.4), no higher than DEC-049 (0.4); Q11's read of the pilot outfitter accounts would lower it, or raise it no higher than DEC-049 allows |
```

After:

```text
| R11 | break | INV-10 against rule 14 and row 9: two pilot guides on one departure | When the busy times of two pilot guides close one outfitter departure that names both, whose counts does the one closure join, and does one guide's firm time mark it for the other? | A: the closure joins the first count of each pilot guide whose busy time closed it, with one shared mark; gives up a sum across guides that counts each departure once. B: it joins the counts of the guide who leads it only; gives up the other guide's times, which go uncounted. C: a closure and a mark per guide, judged on that guide's times alone; gives up rule 14's open to new bookings, since the second guide's closure starts on a departure already closed | A: rule 14 counts per pilot guide and D26 counts a departure once per closure, so each guide whose time closed it sees it once [I]; cost: the Goals row's sum across guides counts a two-guide departure twice | settled | A: the closure joins each pilot guide's first count whose time closed it, with one shared mark, as recommended (PRD-001 D51, `decisions/DEC-049-two-guides-one-closure-each-count.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G58 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording that a departure can name two guides, as RISK-001 R28 notes; recommendation holds: low (0.4), no higher than DEC-049 (0.4), which settled it, DEC-017 (0.4), whose row 9 lets a departure name two guides, or DEC-005 (0.4), whose D4 makes a named guide's busy time close it, with DEC-029 (0.5), whose one closure per departure it applies, and DEC-032 (0.5), whose one mark it shares, above it; Q11's read of the pilot outfitter accounts would lower it, or raise it no higher than DEC-049, DEC-017 and DEC-005 allow |
```

Before:

```text
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | settled | A: no, only a guide not already named lifts it, as recommended (PRD-001 D52, `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G59 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: low (0.4), no higher than DEC-050 (0.4), which settled it, or DEC-041 (0.4), whose safety reason it applies; Q11's read of which departures name two guides would lower it, or raise it no higher than DEC-050 and DEC-041 allow |
```

After:

```text
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | settled | A: no, only a guide not already named lifts it, as recommended (PRD-001 D52, `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G59 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: low (0.4), no higher than DEC-050 (0.4), which settled it, DEC-041 (0.4), whose safety reason it applies, DEC-014 (0.4), whose close it keeps, or DEC-017 (0.4), whose naming lifts it; Q11's read of which departures name two guides would lower it, or raise it no higher than DEC-050, DEC-041, DEC-014 and DEC-017 allow |
```

#### MR-4. INV-3 against rule 3: the change now names the choice

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

The rule 3 row read changes but said only that INV-3 gains the switch. It now gives the change and its why: INV-3 gains the office's choice, which rows 10 and 16 need.

Before:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6; W3; D25 (DEC-028); D53 (DEC-051); D58 (DEC-056) | changes | walk rows 10 and 11 hold: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md]. Walk rows 16 and 17: a switch from keep open to close while a held busy time overlaps the departure closes it at once, as an edit does (D53) [E: prds/PRD-001-guide-calendar-sync.md]; at the next read, 1 seat could have sold in between [I]. INV-3 gains the switch. R14, settled by D53. D58 counts the switch's close in rule 14 [E: prds/PRD-001-guide-calendar-sync.md] and moves no close [I] |
```

After:

```text
| INV-3 | rule 3; D3 (DEC-004); D4 (DEC-005); C1; call 6; W3; D25 (DEC-028); D53 (DEC-051); D58 (DEC-056) | changes | walk rows 10 and 11 hold: closes only as the office chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on [E: prds/PRD-001-guide-calendar-sync.md]. Walk rows 16 and 17: a switch from keep open to close while a held busy time overlaps the departure closes it at once, as an edit does (D53) [E: prds/PRD-001-guide-calendar-sync.md]; at the next read, 1 seat could have sold in between [I]. INV-3 gains the switch. R14, settled by D53. Walk rows 10 and 16: on a departure kept open, a busy time that overlaps it closes nothing, as rule 3 has it [E: prds/PRD-001-guide-calendar-sync.md]; INV-3's if and only if left the choice out and read yes there, so INV-3 gains the choice, with D25's timing for a choice set while a busy time holds the departure closed [I]. D58 counts the switch's close in rule 14 [E: prds/PRD-001-guide-calendar-sync.md] and moves no close [I] |
```

#### MR-5. Header: drop the clause that DEC-048 to DEC-056 are at draft

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Finding 3 of RUN-2026-12-22-19. Each is graded pass, as the Links line says.

Before:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9) and 7 (RUN-2026-12-22-15), each confirmed by Sam Rivera, with its grill record (sessions 1 to 7, G1 to G66) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-056 behind D1 to D58, and RISK-001. DEC-048 to DEC-056 are at draft until their grade. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

After:

```text
Modelled: PRD-001 at approved, updated 2026-12-22, graded pass (RUN-2026-12-22-5), then amended by grill sessions 5 and 6 (RUN-2026-12-22-9) and 7 (RUN-2026-12-22-15), each confirmed by Sam Rivera, with its grill record (sessions 1 to 7, G1 to G66) and the decisions it links or names: DEC-002 (changes C1 to C9 and criterion 4), the root decisions DEC-003 to DEC-019 and DEC-021 to DEC-056 behind D1 to D58, and RISK-001. DEC-010 was read and left out, because DEC-014 supersedes it; DEC-033 is not linked from PRD-001 and no rule rests on it.
```

#### MR-6. Branch markers: INV-9 steps 8 and 9, INV-10 step 18

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Finding 5 of RUN-2026-12-22-19. Step 7 of INV-9 ends with A gone and 0 held, so steps 8 and 9 start from step 5's 2 held; INV-10 step 18 starts from step 9, where A's one closure from T3 is still going with no mark.

Before:

```text
| 8 | expiry | A busy time in F lies in the past | kept while in F | kept | as the last good read | yes; whether past busy times may be held at all waits on the adviser's answer (Q2) [I] |
```

After:

```text
| 8 | expiry | (from step 5) A busy time in F lies in the past | kept while in F | kept | as the last good read | yes; whether past busy times may be held at all waits on the adviser's answer (Q2) [I] |
```

Before:

```text
| 9 | at an edge of time | A marks a held time tentative; the next read works | 2 | 2, one marked tentative | 2 | yes: the mark is kept as the feed gives it (rule 1) [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| 9 | at an edge of time | (from step 5) A marks a held time tentative; the next read works | 2 | 2, one marked tentative | 2 | yes: the mark is kept as the feed gives it (rule 1) [E: prds/PRD-001-guide-calendar-sync.md] |
```

Before:

```text
| 18 | expiry | Week-six export on 23 June 2027 (start 12 May + 42 days); one closure of A's still going, with no mark | its closure in the first only | unchanged | holds | yes [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md] |
```

After:

```text
| 18 | expiry | (from step 9) Week-six export on 23 June 2027 (start 12 May + 42 days); one closure of A's still going, with no mark | its closure in the first only | unchanged | holds | yes [E: stories/STORY-019-keep-the-pilot-counts-for-each-guide.md] |
```

#### MR-7. INV-10 walk: step 25 reaches a case the sources leave open, R17

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

Recomputing step 22 from scratch: if T9 goes after the edit back and before the first read that works, D57's words and step 22's reading give different second counts. The sources do not settle which, so it is raised as a break, R17, never closed by this reading.

Before:

```text
| 24 | halfway | (as step 21) E's feed cannot be read when the office switches D6 to close; D6 closes at once against T10, already held; later a read works and finds T10 gone | E 2 | E 1 | 1 <= 2 | yes: the switch's close counts, and the closure ends only at a read that works (rule 6) [E: prds/PRD-001-grill.md] |
```

After:

```text
| 24 | halfway | (as step 21) E's feed cannot be read when the office switches D6 to close; D6 closes at once against T10, already held; later a read works and finds T10 gone | E 2 | E 1 | 1 <= 2 | yes: the switch's close counts, and the closure ends only at a read that works (rule 6) [E: prds/PRD-001-grill.md] |
| 25 | reversed | (from step 22, after the 14:30 edit back) At 14:45 A deletes T9, while the feed still cannot be read; at 15:00 a read works, the first since the 14:00 edit, and finds T9 gone | 11 | 3 or 4 | holds either way | the second count is **undecided**: R17 [I] |
```

Before:

```text
Step 22 reaches a window session 7 did not walk: an edit back over the time before any read works. Rule 14 counts a closure each time a departure open to new bookings closes [E: prds/PRD-001-guide-calendar-sync.md]. Under D50, D1 never opened, so the edit back closes nothing new and the first closure goes on, with no mark, to count when T9 goes [I]. It is the case the lens walk settles for a time that moves back over the departure by D57's read (D30) [E: prds/PRD-001-grill.md], with the departure moving in place of the time [I].
```

After:

```text
Step 22 reaches a window session 7 did not walk: an edit back over the time before any read works. Rule 14 counts a closure each time a departure open to new bookings closes [E: prds/PRD-001-guide-calendar-sync.md]. Under D50, D1 never opened, so the edit back closes nothing new and the first closure goes on, with no mark, to count when T9 goes [I]. It is the case the lens walk settles for a time that moves back over the departure by D57's read (D30) [E: prds/PRD-001-grill.md], with the departure moving in place of the time [I].

Step 25 reaches a case the sources leave open. D57 ends a closure at the first read that works as an edit's lift, uncounted, if an edit moved the departure clear of a busy time held from a feed that cannot be read and that read finds the time gone from the feed [E: prds/PRD-001-guide-calendar-sync.md]. Its words do not ask whether a later edit moved the departure back over the time [I]. Step 22 has the closure go on once D1 is back over T9, to count when T9 goes [I]. Grill session 7's lens walk settles a time that moves back over the departure by D57's read: it keeps the departure closed, and the closure goes on (D30) [E: prds/PRD-001-grill.md]; it does not say what ends that closure if the time is gone at that read [I]. At step 25 T9 goes before the first read, so D57's words give A's second count 3, and step 22's reading gives 4 [I]. This is R17.
```

Before:

```text
INV-2, INV-8 and INV-9 held in every window walked. INV-3, INV-4, INV-5 and INV-10 hold in every window walked, under the decisions that settled R1 to R16. No case the sources leave open remains [I].
```

After:

```text
INV-2, INV-4, INV-5, INV-8 and INV-9 hold at every step, recomputed in RUN-2026-12-22-21, under the decisions that settled R1 to R16. INV-3 holds at every row against its identity with rule 3's choice. INV-10's identity holds at every step; at step 25 the second count is 3 or 4, and waits on R17 [I].
```

#### MR-8. Contradiction check: INV-10 against D57 breaks, R17

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: No

D57 moves to its own row, so its verdict can read breaks for step 25 while rule 2, D20 and D50 keep theirs. The pair count is unchanged.

Before:

```text
| INV-10 | rule 2; D20 (DEC-023); D50 (DEC-048); D57 (DEC-055) | changes | walk steps 12 to 14: an edit that closes an open departure adds 1 to the first count, an edit's lift ends the closure uncounted, and an edit back onto the time starts a new closure with a fresh mark [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. Walk steps 20, 22 and 23: under D50 the edit does not lift the close, and the closure ends at the first read that works as an edit's lift, uncounted, whether T9 is then still in the feed or gone (D57) [E: prds/PRD-001-guide-calendar-sync.md]; an edit back before that read starts no closure, as D1 never opened [I]. INV-10's uncounted ends gain D57's. R15, settled by D57 |
```

After:

```text
| INV-10 | rule 2; D20 (DEC-023); D50 (DEC-048) | changes | walk steps 12 to 14: an edit that closes an open departure adds 1 to the first count, an edit's lift ends the closure uncounted, and an edit back onto the time starts a new closure with a fresh mark [E: factory/runs/RUN-2026-12-21-11/grill-transcript.md]. Walk steps 20, 22 and 23: under D50 the edit does not lift the close, and the closure ends at the first read that works as an edit's lift, uncounted, whether T9 is then still in the feed or gone (D57) [E: prds/PRD-001-guide-calendar-sync.md]; an edit back before that read starts no closure, as D1 never opened [I]. INV-10's uncounted ends gain D57's. R15, settled by D57 |
| INV-10 | D57 (DEC-055) | breaks | walk steps 20, 22 and 23 hold under D57, as the row above says. Walk step 25: A moves D1 clear of T9 at 14:00 while the feed cannot be read, back over it at 14:30, and deletes T9 at 14:45; the read at 15:00 is the first that works and finds T9 gone. D57's words end the closure there as an edit's lift, uncounted [E: prds/PRD-001-guide-calendar-sync.md], so A's second count is 3; read as a closure that sits over its time when the time goes, as at step 22, it counts, and the second count is 4 [I]. The first count is 11 either way, so the identity holds; which count is right is R17 |
```

#### MR-9. Reconciliation: R17 raised for Sam Rivera; the note, the Closure flag and the output contract

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: New row R17 at medium (0.5)

R17 is open, with an owner, a needed-by date and a confidence capped at the decisions it rests on. The header's Result line, the Closure term's flag, the note under the table, the trade-off and the check date say so.

Before:

```text
| R16 | break | INV-10 against rule 14 and D53: a switch to close over a held tentative time | When the office switches a departure from keep open to close while a held tentative time overlaps it (D53), does that close start a closure in the pilot guide's counts? | A: yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it; gives up a count that measures only what the busy time did, since the office's choice closed it. B: no, only a read or an edit starts a closure; gives up a count of a departure a tentative time kept closed, which can still come to nothing | A: the departure goes from open to closed with a busy time over it, as D26 counts a closure, and a tentative time that comes to nothing still closed it for nothing [I]; cost: rule 14 gains a word for the switch, and STORY-019 an example | settled | A: yes, the switch's close is a closure, as rule 14's first sentence reads, as recommended (PRD-001 D58, `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`); E's first count in step 21 is 2. Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`, recorded in PRD-001's grill session 7, G65 | Sam Rivera | 2027-02-26 | real: medium (0.5), rule 14's words reach it but were written before D53; recommendation holds: low (0.4), no higher than DEC-056 (0.4), which settled it, or DEC-051 (0.4), whose switch it counts, with DEC-029 (0.5), whose one closure per departure it applies, above it; the week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-056 and DEC-051 allow |
```

After:

```text
| R16 | break | INV-10 against rule 14 and D53: a switch to close over a held tentative time | When the office switches a departure from keep open to close while a held tentative time overlaps it (D53), does that close start a closure in the pilot guide's counts? | A: yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it; gives up a count that measures only what the busy time did, since the office's choice closed it. B: no, only a read or an edit starts a closure; gives up a count of a departure a tentative time kept closed, which can still come to nothing | A: the departure goes from open to closed with a busy time over it, as D26 counts a closure, and a tentative time that comes to nothing still closed it for nothing [I]; cost: rule 14 gains a word for the switch, and STORY-019 an example | settled | A: yes, the switch's close is a closure, as rule 14's first sentence reads, as recommended (PRD-001 D58, `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`); E's first count in step 21 is 2. Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`, recorded in PRD-001's grill session 7, G65 | Sam Rivera | 2027-02-26 | real: medium (0.5), rule 14's words reach it but were written before D53; recommendation holds: low (0.4), no higher than DEC-056 (0.4), which settled it, or DEC-051 (0.4), whose switch it counts, with DEC-029 (0.5), whose one closure per departure it applies, above it; the week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-056 and DEC-051 allow |
| R17 | break | INV-10 against rule 14 and D57: an edit moves the departure back over the time before D57's read, and the time is gone at that read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, a later edit moves it back over that time before any read works, and the first read that works finds the time gone from the feed or shown free: does the closure end as an edit's lift, uncounted, as D57's words read, or as a read's end, counted if it was never marked, as rule 14 counts any other? | A: a read's end: once an edit moves the departure back over the time, D57 no longer applies, and the closure counts when the time goes, as at step 22; gives up D57's words as they stand, which gain a condition. B: an edit's lift, uncounted, as D57's words and rule 14's last tester line read; gives up step 22's reading, so a closure whose departure sat over its time when the time went is uncounted, unlike any other | A: rule 14 counts a closure that ends when the last busy time holding it goes with no mark, and leaves uncounted one that ends when an edit lifts its close [E: prds/PRD-001-guide-calendar-sync.md]; at step 25 no edit lifts the close, since D1 is back over T9 when T9 goes [I]; cost: D57, rule 14's line on it and DEC-055 gain a condition | open | none yet | Sam Rivera | 2027-02-26 | real: medium (0.5), needs two edits and a deletion in one broken-feed window on a pilot guide's departure; recommendation holds: medium (0.5), no higher than DEC-055 (0.5), whose end it narrows, DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests; the week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow |
```

Before:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8; R10, R11, R12 and R14 were settled in grill session 5 and R13 in session 6 (RUN-2026-12-22-9), and each row cites its D-entry. R15 and R16 were raised in RUN-2026-12-22-13, when the model was walked again against PRD-001 as sessions 5 and 6 left it; Sam Rivera answered both in RUN-2026-12-22-13, grill session 7 settled them (RUN-2026-12-22-15), and each row cites its D-entry; the walks that raised them were walked again in RUN-2026-12-22-16 and hold under D57 and D58.
```

After:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8; R10, R11, R12 and R14 were settled in grill session 5 and R13 in session 6 (RUN-2026-12-22-9), and each row cites its D-entry. R15 and R16 were raised in RUN-2026-12-22-13, when the model was walked again against PRD-001 as sessions 5 and 6 left it; Sam Rivera answered both in RUN-2026-12-22-13, grill session 7 settled them (RUN-2026-12-22-15), and each row cites its D-entry; the walks that raised them were walked again in RUN-2026-12-22-16 and hold under D57 and D58. R17 was raised in RUN-2026-12-22-21, when every identity was recomputed at every step after the fail grade in RUN-2026-12-22-19; it is open, for Sam Rivera.
```

Before:

```text
| Closure | One departure going from open to new bookings to closed because a busy time now overlaps it, at a read, at an edit or at the office's switch to close; it ends when a read that works finds the last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it; after an edit moves its departure clear of a busy time held from a feed that cannot be read, it ends at the first read that works, as an edit's lift, if that read finds the time clear of the departure, gone from the feed or shown free [E: prds/PRD-001-guide-calendar-sync.md] | rule 14; D26, D30, D33, D50, D53, D57, D58 | none: D57 settled R15, and D58 settled R16 |
```

After:

```text
| Closure | One departure going from open to new bookings to closed because a busy time now overlaps it, at a read, at an edit or at the office's switch to close; it ends when a read that works finds the last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it; after an edit moves its departure clear of a busy time held from a feed that cannot be read, it ends at the first read that works, as an edit's lift, if that read finds the time clear of the departure, gone from the feed or shown free [E: prds/PRD-001-guide-calendar-sync.md] | rule 14; D26, D30, D33, D50, D53, D57, D58 | How a closure ends when an edit moves its departure back over the time before D57's read, and the time is gone at that read. R17; D57 settled R15, and D58 settled R16 |
```

Before:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I]. R10 and R14 each added a line to PRD-001 and changed a story, as recommended (D50, D53), R11 and R12 needed a decision only (D51, D52), and R13 added lines to rules 4 and 11 (D55) [E: prds/PRD-001-guide-calendar-sync.md]. R15 and R16 each added a line to rule 14 and a tester line, as recommended (D57, D58), and STORY-019's AC1 and AC4 changed and it gained E18 to E20; it waits for its re-cut, which goes to prd-to-stories [E: prds/PRD-001-grill.md] |
```

After:

```text
| Trade-off | Each row's options say what they give up, and the recommended one names its cost. Settling R3, R4, R6 and R8 as recommended changes approved stories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line [I]. R10 and R14 each added a line to PRD-001 and changed a story, as recommended (D50, D53), R11 and R12 needed a decision only (D51, D52), and R13 added lines to rules 4 and 11 (D55) [E: prds/PRD-001-guide-calendar-sync.md]. R15 and R16 each added a line to rule 14 and a tester line, as recommended (D57, D58), and STORY-019's AC1 and AC4 changed and it gained E18 to E20; it waits for its re-cut, which goes to prd-to-stories [E: prds/PRD-001-grill.md]. R17's recommended answer adds a condition to D57, to rule 14's line on it and to DEC-055 [I] |
```

Before:

```text
| Check date | Each row's needed-by date: 2027-01-08 for R1 to R9, when DEC-020's calls are read back against PRD-001, and 2027-02-26 for R10 to R16, before any build. The model's own: 2027-06-30, PRD-001's headline check date, when the invariants are read against support's record of every pilot double-booking and the pilot counts |
```

After:

```text
| Check date | Each row's needed-by date: 2027-01-08 for R1 to R9, when DEC-020's calls are read back against PRD-001, and 2027-02-26 for R10 to R17, before any build. The model's own: 2027-06-30, PRD-001's headline check date, when the invariants are read against support's record of every pilot double-booking and the pilot counts |
```

Before:

```text
Result: R1 to R9 were settled in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25); R10, R11, R12 and R14 in session 5 (D50 to D53) and R13 in session 6 (D55), RUN-2026-12-22-9. Walked again in RUN-2026-12-22-8, when INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, and in RUN-2026-12-22-13: INV-3, INV-4 and INV-5 change for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; every walk holds under the decisions that settled R1 to R14; R15 and R16, raised there, were settled in session 7 (D57, D58, RUN-2026-12-22-15). Walked again in RUN-2026-12-22-16: INV-10 changes for D57 and D58, with its reason; every walk holds under the decisions that settled R1 to R16, and no case the sources leave open remains.
```

After:

```text
Result: R1 to R9 were settled in PRD-001's grill session 2 (D20 to D22 and D24 to D32, RUN-2026-12-20-25); R10, R11, R12 and R14 in session 5 (D50 to D53) and R13 in session 6 (D55), RUN-2026-12-22-9. Walked again in RUN-2026-12-22-8, when INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, and in RUN-2026-12-22-13: INV-3, INV-4 and INV-5 change for D50 and D52 to D55, each with its reason, and INV-10's source gains D51; every walk holds under the decisions that settled R1 to R14; R15 and R16, raised there, were settled in session 7 (D57, D58, RUN-2026-12-22-15). Walked again in RUN-2026-12-22-16: INV-10 changes for D57 and D58, with its reason; every walk held under the decisions that settled R1 to R16, and no case the sources left open was found then. Walked again in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19: INV-3 changes for rule 3's choice, with its reason; every identity was recomputed at every step; and one case the sources leave open, in rule 14's counts after D57, is raised as a break for Sam Rivera, R17, in section 9.
```

#### MR-10. Contradiction check: 99 pairs that share a term, each with its verdict

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: Yes: 265 and 1045 become 364 and 946

Finding 4 of RUN-2026-12-22-19, and the recount it asks for. Every one of the 1045 pairs left out was read against the terms each invariant's statement and identity use; 99 share one. Each is added with its verdict, and all hold. audit.md gives the method, the 99, and the hits dropped for using a word in another sense.

Before:

```text
| INV-1 | rule 17; D51 (DEC-049); D55 (DEC-053); D56 (DEC-054); D57 (DEC-055); D58 (DEC-056) | holds | D51's one mark is the mark rule 14 already keeps (D31), D55 stores nothing new, and D56's told mark on a held seat is new stored data [E: prds/PRD-001-grill.md]; D57 and D58 store nothing new [E: prds/PRD-001-grill.md]; the office sets that mark, with the date, and no feed gives it, so what INV-1 keeps from a feed is unchanged [I] |
```

After:

```text
| INV-1 | rule 17; D51 (DEC-049); D55 (DEC-053); D56 (DEC-054); D57 (DEC-055); D58 (DEC-056) | holds | D51's one mark is the mark rule 14 already keeps (D31), D55 stores nothing new, and D56's told mark on a held seat is new stored data [E: prds/PRD-001-grill.md]; D57 and D58 store nothing new [E: prds/PRD-001-grill.md]; the office sets that mark, with the date, and no feed gives it, so what INV-1 keeps from a feed is unchanged [I] |
| INV-1 | rule 2; rule 5; call 28 | holds | each reads the tentative mark rule 1 keeps, to close a departure, to hold it busy or to ask whether a moved time counts, and adds no field [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-1 | D23 (DEC-026) | holds | a zone-less time is read in the departure's local time [E: prds/PRD-001-guide-calendar-sync.md]; what is kept is the form the feed gave, as rule 1 has it [I] |
| INV-1 | D27; D30 (DEC-031); D32; D33 | holds | each starts or ends a closure, or sets or ends its mark [E: prds/PRD-001-guide-calendar-sync.md]; the counts and marks INV-1 names cover them, and none holds a time [I] |
| INV-1 | D44 (DEC-044) | holds | the office marks each booking as told, with the date [E: prds/PRD-001-guide-calendar-sync.md]; no feed gives that mark, so what INV-1 keeps from a feed is unchanged, as for D56's [I] |
```

Before:

```text
| INV-2 | rule 3; call 6 | holds | the same span applies on an outfitter departure [E: decisions/DEC-020-prd-001-story-rulings.md] |
```

After:

```text
| INV-2 | rule 3; call 6 | holds | the same span applies on an outfitter departure [E: decisions/DEC-020-prd-001-story-rulings.md] |
| INV-2 | D23 (DEC-026); D57 (DEC-055) | holds | D23 reads zone-less busy times in the departure's local time, which INV-2 sets, and D57 ends a closure after an edit moves the span, as in D50's case [E: prds/PRD-001-guide-calendar-sync.md]; neither gives a span of its own [I] |
```

Before:

```text
| INV-3 | rule 4; D34 (DEC-034); D54 (DEC-052) | holds | walk row 13: a checkout already started when an edit closes the departure completes, and its booking is a clash [E: prds/PRD-001-guide-calendar-sync.md]; so does one started when the office's switch closes it (D54) [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-3 | rule 4; D34 (DEC-034); D54 (DEC-052) | holds | walk row 13: a checkout already started when an edit closes the departure completes, and its booking is a clash [E: prds/PRD-001-guide-calendar-sync.md]; so does one started when the office's switch closes it (D54) [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-3 | rule 1; D24 (DEC-027) | holds | rule 1 keeps each start and end in the form the feed gives: a moment, a clock time with no zone, or a date for an all-day time [E: prds/PRD-001-guide-calendar-sync.md]; walk rows 3 to 5 compare each of those as real moments [I] |
| INV-3 | rule 10; D2 (DEC-003) | holds | no feed is read before the office has seen its undecided departures, and the office makes each departure's choice [E: prds/PRD-001-guide-calendar-sync.md]; so no close starts before the list, and the choice INV-3 reads is the office's [I] |
| INV-3 | rule 14; D28 (DEC-030); D30 (DEC-031); D33; D57 (DEC-055) | holds | rule 14 and D33 count the closes INV-3 makes and lifts; D28's clash is a booking or a held seat on a departure a busy time overlaps; D30's moved time that still overlaps keeps the close; D57 ends a closure at the first read that works [E: prds/PRD-001-guide-calendar-sync.md]; none makes or lifts a close INV-3 does not, and D28's clash on a departure kept open is not a close [I] |
| INV-3 | D10 (DEC-011) | holds | the office and the guide are told when a company feed cannot be read [E: prds/PRD-001-guide-calendar-sync.md]; the telling moves no close [I] |
```

Before:

```text
| INV-4 | rule 8; C4 | holds | a closed seat shows to travellers as closed by hand; no seat figure moves [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-4 | rule 8; C4 | holds | a closed seat shows to travellers as closed by hand; no seat figure moves [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-4 | W5; W8; D48 | holds | travellers see a closed seat as unavailable, and the leaving's message lists the bookings on the departures it closed [E: prds/PRD-001-guide-calendar-sync.md]; neither moves a seat [I] |
| INV-4 | D28 (DEC-030); D57 (DEC-055); D58 (DEC-056) | holds | D28 counts every checkout completed after a read's, an edit's or the switch's close, and D57 and D58 count closures [E: prds/PRD-001-guide-calendar-sync.md]; D28's count is identity B's left side at each close, and no count moves a seat [I] |
| INV-4 | D37 (DEC-037); D47 | holds | the adviser reads the hold and booking lines of the terms, and a balance taken after a leaving, by 26 February 2027 [E: prds/PRD-001-guide-calendar-sync.md]; until an answer changes a rule, no seat moves, and the Edges row names it [I] |
| INV-4 | C1 | holds | C1 reads busy and free times only and leaves the seat count with the office [E: decisions/DEC-002-guide-calendar-sync-verdict.md]; INV-4 counts Waypoint's own seats, which no read changes [I] |
| INV-4 | call 10; call 21; call 24; call 26 | holds | each sets who sees a clash, and in which words [E: decisions/DEC-020-prd-001-story-rulings.md]; no seat moves [I] |
```

Before:

```text
| INV-5 | rule 10; D5 (DEC-006) | holds | no read before the list, so B = 0 from that feed until the list is seen [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-5 | rule 10; D5 (DEC-006) | holds | no read before the list, so B = 0 from that feed until the list is seen [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-5 | rule 4; rule 14; D34 (DEC-034); D54 (DEC-052) | holds | rule 4 closes a departure to new bookings where rules 2 and 3 close it, and lets a held seat be paid once it opens again; D34 and D54 complete a checkout started at an edit's or the switch's close; rule 14 counts closes [E: prds/PRD-001-guide-calendar-sync.md]; none sets or lifts B, H or L [I] |
| INV-5 | D29; D33 | holds | D29's each lifted only by its own route is INV-5's own wording, and D33 ends a closure at an edit's lift [E: prds/PRD-001-guide-calendar-sync.md], which B already lifts at once (D20) [I] |
| INV-5 | W1; W2; W6; C8; call 27 | holds | W1, W2 and W6 set who removes a feed [E: prds/PRD-001-guide-calendar-sync.md]; call 27 gives the office no untie of its own [E: decisions/DEC-020-prd-001-story-rulings.md]; after a removal, B keeps the feed's closes in force until the next refresh, whose interval C8 asks of the engineering estimate [I] |
| INV-5 | D36 (DEC-036); D38 (DEC-038); D42 (DEC-042); D43 (DEC-043); D44 (DEC-044); D56 (DEC-054) | holds | each tells, refunds, alerts or pays around a leaving close, or keeps an account out of the pilot until its names pass rule 15 [E: prds/PRD-001-guide-calendar-sync.md]; only a naming in the leaver's place lifts L (D41) [I] |
| INV-5 | call 20; call 35 | holds | on a departure closed by hand and by a busy time, the words follow whose calendar is busy, and each close lifts by its own route [E: decisions/DEC-020-prd-001-story-rulings.md] |
```

Before:

```text
| INV-6 | rule 14 | holds | the read at which rule 5 stops holding a tentative time busy is the read at which the second count moves [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-6 | rule 14 | holds | the read at which rule 5 stops holding a tentative time busy is the read at which the second count moves [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-6 | D30 (DEC-031); call 22 | holds | a moved time that still overlaps keeps its close [E: prds/PRD-001-guide-calendar-sync.md]; an untied company feed's busy times go, and its closes lift at the next refresh [E: decisions/DEC-020-prd-001-story-rulings.md], by that route, not by anyone reopening the departure [I] |
| INV-6 | rule 1; D7 (DEC-008); D27; D31 (DEC-032); D32; call 28 | holds | rule 1 keeps the tentative mark and D7 closes on it [E: prds/PRD-001-guide-calendar-sync.md]; D27, D31, D32 and call 28 count closures and set marks, and reopen nothing [I] |
| INV-6 | D54 (DEC-052); D58 (DEC-056) | holds | D54 completes a checkout at the switch's close, and D58 counts that close [E: prds/PRD-001-guide-calendar-sync.md]; neither reopens a departure [I] |
```

Before:

```text
| INV-7 | W2; W6; D2 (DEC-003) | holds | whoever connects first, guide or office, the list comes before any read [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-7 | W2; W6; D2 (DEC-003) | holds | whoever connects first, guide or office, the list comes before any read [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-7 | rule 2; rule 4; rule 14; W3; D25 (DEC-028); D28 (DEC-030); D53 (DEC-051); D54 (DEC-052); D58 (DEC-056); call 6 | holds | each reads or sets the office's choice once one is made [E: prds/PRD-001-guide-calendar-sync.md]; INV-7's list holds the departures with none made, and none of these reads a feed before the list is seen [I] |
```

Before:

```text
| INV-8 | D10 (DEC-011); W6 | holds | a broken company feed's notice goes to its one tied guide and the office [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-8 | D10 (DEC-011); W6 | holds | a broken company feed's notice goes to its one tied guide and the office [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-8 | rule 6; rule 14; W11; D33; call 5; call 21; call 35 | holds | each reads a tied or untied company feed, to tell, to count, to show its link or its busy time, or to ask for phone bookings [E: prds/PRD-001-guide-calendar-sync.md]; none ties or unties a feed, or holds a busy time from an untied one [I] |
```

Before:

```text
| INV-9 | rule 10; D5; D2 (DEC-003) | holds | walk step 1: no read before the list, so nothing is held [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-9 | rule 10; D5; D2 (DEC-003) | holds | walk step 1: no read before the list, so nothing is held [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-9 | rule 2; D57 (DEC-055); call 34 | holds | a departure an edit moved clear of a busy time held from a feed that cannot be read stays closed until a read works, and D57 ends its closure at that read [E: prds/PRD-001-guide-calendar-sync.md]; the times held meanwhile are the last good read's, as INV-9 has it [I] |
| INV-9 | rule 3; rule 5; W6; W7; D4 (DEC-005); D33; C8 | holds | a tied feed's busy times apply to its guide's departures; a tentative time is held busy until it leaves the feed or a read shows it free; the office connects, removes and ties company feeds; removal, a leaving and an untie end closures [E: prds/PRD-001-guide-calendar-sync.md]; C8 asks the engineering estimate for the refresh interval [E: decisions/DEC-002-guide-calendar-sync-verdict.md]; each leaves held equal to the last good read while connected and tied, and 0 otherwise [I] |
| INV-9 | call 5; call 8; call 18; call 21; call 23; call 30; call 31; call 35 | holds | each settles whose a tied feed is, what a leaving or a second tie does, or which words show [E: decisions/DEC-020-prd-001-story-rulings.md]; none holds a busy time from a feed INV-9 empties [I] |
```

Before:

```text
| INV-10 | D8 (DEC-009); call 25; call 28; call 32; C7 | holds | walk steps 6, 16, 18 and 19: call 28's moved time counts again only where it closes a departure that was open (D30) [E: decisions/DEC-031-moved-time-starts-no-new-closure.md]; the export goes to Sam Rivera once, outside any screen [E: decisions/DEC-020-prd-001-story-rulings.md]; the counts and marks are deleted by 30 June 2027 at the latest, and Q2 may change what is kept [E: prds/PRD-001-guide-calendar-sync.md] |
```

After:

```text
| INV-10 | D8 (DEC-009); call 25; call 28; call 32; C7 | holds | walk steps 6, 16, 18 and 19: call 28's moved time counts again only where it closes a departure that was open (D30) [E: decisions/DEC-031-moved-time-starts-no-new-closure.md]; the export goes to Sam Rivera once, outside any screen [E: decisions/DEC-020-prd-001-story-rulings.md]; the counts and marks are deleted by 30 June 2027 at the latest, and Q2 may change what is kept [E: prds/PRD-001-guide-calendar-sync.md] |
| INV-10 | D54 (DEC-052) | holds | D54's count is D28's count of checkouts completed after a close, for Q12 [E: prds/PRD-001-guide-calendar-sync.md]; it is not rule 14's, and the switch's close is counted by D58 [I] |
```

Before:

```text
Pairs: 10 invariants against 131 items (rules 1 to 17, the eleven rows of who may change it, D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1310 pairs, 265 checked because they share a term, 1045 left out because they share none.
```

After:

```text
Pairs: 10 invariants against 131 items (rules 1 to 17, the eleven rows of who may change it, D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4, DEC-020 calls 2 to 36): 1310 pairs, 364 checked because they share a term, 946 left out because they share none; 99 of the 364 were added in RUN-2026-12-22-21, after the grade in RUN-2026-12-22-19 found pairs left out that share a term.
```

Before:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 265 pairs are listed; 1045 share no term and are left out.
```

After:

```text
Each row checks one invariant against the items listed, which share a term with it. Items: rules 1 to 17, who may change it rows 1 to 11 (W1 to W11), D1 to D58 with their root decisions, DEC-002-C1 to C9 and criterion 4 (C4F), and DEC-020 calls 2 to 36. 364 pairs are listed; 946 share no term and are left out.
```

#### MR-11. Header walks line and change log

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No · Figure: Yes: evidence 0.77 to 0.72

Every change carries its line; the walks line names this walk.

Before:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12, and walked again in full by the doer in RUN-2026-12-22-16 against D57 and D58 and rule 14 as grill session 7 amended it; every walk is in section 7.
```

After:

```text
Walks: walked in turn by the doer in RUN-2026-12-20-23, with no sub-agents, reworked in RUN-2026-12-20-24 after a failed grade, and walked again by the doer in RUN-2026-12-22-8 against D18 to D49 and rules 15 to 17, and walked again in full by the doer in RUN-2026-12-22-13 against D50 to D56 and rules 2, 3, 4, 11 and 17 as grill sessions 5 and 6 amended them, after the fail grade in RUN-2026-12-22-12, and walked again in full by the doer in RUN-2026-12-22-16 against D57 and D58 and rule 14 as grill session 7 amended it, and walked again in full by the doer in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19, every identity recomputed at every step; every walk is in section 7.
```

Before:

```text
- 2026-12-22 · Links gain DEC-048 to DEC-056, each graded pass, and DEC-030 is graded pass again; MW-20 of RUN-2026-12-22-16, carrying MF-20 of RUN-2026-12-22-13, on Sam Rivera's yes. Evidence still 0.77.
```

After:

```text
- 2026-12-22 · Links gain DEC-048 to DEC-056, each graded pass, and DEC-030 is graded pass again; MW-20 of RUN-2026-12-22-16, carrying MF-20 of RUN-2026-12-22-13, on Sam Rivera's yes. Evidence still 0.77.
- 2026-12-22 · Reworked in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19: INV-3 changes for rule 3's choice, with its reason, in its rule, identity, walk and rule 3 row; every identity recomputed at every step; walk row 11 states its choice, and INV-9 steps 8 and 9 and INV-10 step 18 name the step they start from; R1's recommendation goes to medium (0.5), no higher than DEC-020, and R3, R5, R10 and R11 name every decision they rest on; the header no longer says DEC-048 to DEC-056 are at draft; 99 pairs that share a term are added, 364 listed and 946 left out; INV-10 step 25 reaches a case the sources leave open, raised as R17 for Sam Rivera; for Sam Rivera's yes. Evidence 0.72, from 0.77: 313 cited, 116 inferred and 7 assumed by count, as the 99 pair rows and R17 add more inferred lines than cited.
```

Before:

```text
evidence: 0.77
```

After:

```text
evidence: 0.72
```

#### MR-12. Track record: R17

File: `record/track-record.md` · Sam Rivera's words: No · Figure: New row at medium (0.5)

Each new call gets its row.

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R16 | Break: whether the office's switch to close over a held tentative time (D53) starts a closure in rule 14's counts; recommend A, it does, as rule 14's first sentence reads | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-13; queued for Sam Rivera; settled by PRD-001 D58 (`decisions/DEC-056-a-switch-to-close-starts-a-closure.md`), the call, G65 in RUN-2026-12-22-15 |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R16 | Break: whether the office's switch to close over a held tentative time (D53) starts a closure in rule 14's counts; recommend A, it does, as rule 14's first sentence reads | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-13; queued for Sam Rivera; settled by PRD-001 D58 (`decisions/DEC-056-a-switch-to-close-starts-a-closure.md`), the call, G65 in RUN-2026-12-22-15 |
| 2026-12-22 | domain-model | MOD-001 R17 | Break: after D50 and D57, an edit moves a departure back over a broken feed's busy time before any read works, and the time is gone at the first read that works; D57's words leave it uncounted and rule 14 counts it; recommend A, it counts, as a read's end | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-21; queued for Sam Rivera |
```

#### MR-13. SKILL.md step 8: sweep the class, and recompute every identity

File: `skills/domain-model/SKILL.md` · Sam Rivera's words: No · Figure: No

The coordinator's step 4. One sentence after the caps sentence in step 8; the file stays at 90 lines.

Before:

```text
8. **Write, record and grade.** Create the file with the frontmatter in `standards/artifact-frontmatter.md`, `links` to the PRD, its grill record and every decision a row cites. Write the track-record rows. Audit every label as `standards/output-contract.md` sets out, with the backing words in the run's `audit.md`, and run the workspace check, with `--stale` on the model so it names the PRD as it now stands. When the PRD changes, update the model the same way, and log each slip in `references/corrections.md`. Before the owner sees the drafts: a cell that says it quotes a source quotes it word for word, each identity is read against every step of its walk, a recommendation's confidence is no higher than the decision it applies, and a track-record note says whether the settling decision went with the call or against it. Hand the model to the grader once every reconciliation row cites the decision that settles it, because the station passes only then and an earlier grade fails on the open rows alone; until then, hand it back to the person with the breaks. Hand the model to `verify-before-send` as a separate pass that sees only the model, the station's `done_when`, this definition of done and the sources. Fix every blocker and major. Say plainly when you hand back: a PRD with an open reconciliation row should not be approved, and the station is not done until every row is settled. Then offer `prd-to-prototype` or `prd-to-stories`. A correction goes to `log-correction`. Done when the grade is pass.
```

After:

```text
8. **Write, record and grade.** Create the file with the frontmatter in `standards/artifact-frontmatter.md`, `links` to the PRD, its grill record and every decision a row cites. Write the track-record rows. Audit every label as `standards/output-contract.md` sets out, with the backing words in the run's `audit.md`, and run the workspace check, with `--stale` on the model so it names the PRD as it now stands. When the PRD changes, update the model the same way, and log each slip in `references/corrections.md`. Before the owner sees the drafts: a cell that says it quotes a source quotes it word for word, each identity is read against every step of its walk, a recommendation's confidence is no higher than the decision it applies, and a track-record note says whether the settling decision went with the call or against it. After any fix to one recommendation row, sweep every row for that class, and recompute every identity at every step of its walk, never trusting a note that says it held. Hand the model to the grader once every reconciliation row cites the decision that settles it, because the station passes only then and an earlier grade fails on the open rows alone; until then, hand it back to the person with the breaks. Hand the model to `verify-before-send` as a separate pass that sees only the model, the station's `done_when`, this definition of done and the sources. Fix every blocker and major. Say plainly when you hand back: a PRD with an open reconciliation row should not be approved, and the station is not done until every row is settled. Then offer `prd-to-prototype` or `prd-to-stories`. A correction goes to `log-correction`. Done when the grade is pass.
```
