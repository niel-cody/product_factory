# Outputs of RUN-2026-12-20-24

## Outputs
- MOD-001 reworked: `models/MOD-001-departure-availability.md`, `status: draft`, `graded: none`, `light: green`, evidence 0.69. 10 invariants (INV-1 to INV-10); 7 move a quantity and are walked through all seven windows (INV-2, 3, 4, 5, 8, 9, 10); 176 pairs checked in the contradiction check, 684 left out as sharing no term; 9 reconciliation rows, all open: 6 breaks (R3, R4, R5, R6, R8, R9) and 3 proposed changes (R1, R2, R7).
- Self-audit of the rework: `factory/runs/RUN-2026-12-20-24/audit.md`.
- Track record: two rows appended to `record/track-record.md`, for R8 and R9, outcome open. R1 to R7 already have rows from RUN-2026-12-20-23.
- RUN-2026-12-20-23: `graded: fail` and `light: red` set on its `input.md` and, before this rework, on MOD-001; the grade is recorded in its `outputs.md`.

## Grade
Not graded yet. MOD-001 goes to a fresh grader, which sees only the model, the station's done_when, the skill's definition of done and the sources. The station's second clause, every break answered by a decision, cannot pass until Sam Rivera answers R1 to R9.

## Light applied
Class write-workspace-draft, Green; no grade yet.

## What happened
Every finding of the RUN-2026-12-20-23 grade, and the sweep after it:
- Blocker: the INV-2 walk's own reading of an edited departure is gone. It is R8, open, walked in INV-3 rows 12 to 14 with the grader's numbers (09:00 to 13:00 moved to 10:00 to 14:00 against a held 13:30 to 14:00).
- Major, numbers: INV-3 row 6 now reads both yes under "Start < 13:00".
- Major, done when: not met, and not meetable here. R1 to R9 are open and wait for Sam Rivera below.
- Minor, links: not fixed. DEC-020 cannot go into MOD-001's links: the workspace check fails ("MOD-001 builds on it, so it must be graded pass"), because DEC-020 is a draft graded none. The model's header now says so, and DEC-020 goes into links once it passes its own grade. The skill's model-format.md (links hold every decision a reconciliation row cites) and the check disagree for a draft decision.
- Minor, part-read: now an assumption, pointed to Q3, in Things that change together and INV-9's identity.
- Minor, R6: reads STORY-010 AC8, and says it leans to A without settling the case.
- Minor, walk coverage: the INV-4 person-changes table has a held seat (P5a and P5b), and R3 is widened to every close a read or a leaving makes; a hand close is left to today's behaviour, as an assumption.
- Sweep, a gap closed by the model's own reading: what one closure is in rule 14's first count (the grader's first assumption) is now R9, a break. A second card inside one checkout and what a hand close does to a held seat are now assumptions. INV-8's late read now rests on rule 12's words. INV-7's never-tied company feed no longer decides whether the list shows. INV-10 step 10 now rests on DEC-020 call 32.
- Sweep, counts: INV-5's identity now keeps a removed feed's close in force until the next refresh (Scope, call 32), walked as step 14; an INV-10 against rule 2 pair added (176 pairs); the header, the results line and the events table (an edited departure) updated. Every walk row was recomputed; the only wrong cell was the one the grade found.

Nothing in PRD-001, its grill record, the decisions, the stories or the glossary was changed.

## Waiting for the person

Nine questions for Sam Rivera, for a grill session. `grill-me` can put them one at a time. Each answer becomes a decision first (a PRD-001 D-entry through grill-me's amend step; the ids D18 to D23 below are placeholders the amend step gives out), and only then does the model's row cite it and move to settled. Where an answer changes PRD-001, the PRD is approved, so the change is Amber: shown before and after, with a fresh grade and Sam Rivera's approval again. The most costly to leave open first: R8 and R3 let a seat sell on a departure that should be closed.

### R8 · break · overlap after a departure is edited

The case: a solo departure Sat 13 Mar 2027, 09:00 to 13:00 Paris, with a busy time 13:30 to 14:00 held, so it is open. On Thu 11 Mar 15:00 the guide moves the start to 10:00, so the departure runs 10:00 to 14:00 and the busy time now overlaps it. At 15:05, before the next read, traveller N starts a checkout for 1 seat. At 16:00 the guide moves the start back to 09:00. Rule 2 says a busy time closes a departure if and only if their times overlap, but no rule, decision, DEC-020 call or story says when overlap is judged again after a departure is edited, and the read interval waits on Q3. Judged only at the next read, N's seat sells on a departure a busy time overlaps, the sale PRD-001 exists to stop (MOD-001, INV-3 walk rows 12 to 14).

Decision needed: when a departure's date, start time, length or meeting point is edited, when is overlap judged again against the busy times already held, to close it and to reopen it?
- A (recommended): at once on the edit, against the busy times already held; nothing new is read. Gives up nothing in the seat count; an edit can close a departure at once, and the guide sees why.
- B: at the next read, at the interval Q3 sets. Gives up the seats that sell in between on a departure a busy time overlaps (1 seat in the case).
- C: closed on the edit until the next read judges it. Gives up sales on an edited departure that overlaps nothing, until that read.

What A changes:

PRD-001 Rule 2, a sentence added after "A departure that ends before the busy time starts, or starts after it ends, is not closed by it.":
```text
When a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to reopen it (PRD-001 D22).
```

STORY-002 gains AC7 after AC6:
```text
- [ ] @STORY-002 @AC7 Given a solo guide's own departure and a busy time already held, When the departure's date, start time, length or meeting point is edited so that they now overlap, Then it closes at once, before any read. (PRD-001: Rule 2; D22)
```

STORY-003 gains AC8 after AC7:
```text
- [ ] @STORY-003 @AC8 Given a solo guide's own departure a held busy time closed, not closed by hand and with no other busy time over it, When the departure is edited so that they no longer overlap, Then it opens at once. (PRD-001: Rule 2; D22)
```

STORY-010, for an outfitter departure, gains the same case with the office's choice applied (rule 3); its words follow once the answer is in.

What B would change instead: the sentence in rule 2 reads "...overlap is judged again at the next read (PRD-001 D22)", and STORY-002 AC7 and STORY-003 AC8 say "at the next read that works". What C would change: "...the departure closes to new bookings at once, and the next read judges overlap again (PRD-001 D22)".

Owner Sam Rivera, needed by 2027-01-08. Confidence the break is real: high (0.8), no source times an edit. That A holds: medium (0.6), lower if the engineering estimate (Q3) makes judging on an edit costly.

### R3 · break · a seat held before a read or a guide's leaving closes the departure

The case: maximum 6, 2 sold and 1 held for traveller H on Thu 11 Mar 10:00; a read closes the departure on Fri 12 Mar 09:00 with 2 seats in checkouts already started. If H's payment at 10:00 completes, 3 seats sell after the close against 2 started at it. If it is refused, H's hold lapses at Sat 13 Mar 10:00, and the glossary says a hold ends with no reminder to anyone; on a departure with no bookings, STORY-004 AC4 shows the guide no clash either. The same happens under a guide's leaving (rule 11): an outfitter departure with 3 sold and traveller J's seat held closes at 11:00; M's 2-seat checkout started at 10:59 completes; if J pays at 11:30, 3 seats sell after the close against 2 started at it (MOD-001, walk P5a). Rule 11, like rule 4, names no held seat. A hand close (rule 13) is the guide's own block, which PRD-001 leaves as it is today, so it is not part of this question.

Decision needed: when a read or a guide's leaving closes a departure with a held seat, does paying for that seat complete, and who is told?
- A: payment for a seat held before the close completes, as D6, and shows as a clash. Gives up one seat sold after the close (3 against 2, under either close).
- B (recommended): payment is refused as a new booking, and the held seat shows as a clash at the close, to the guide and, on an outfitter account, the office (the office alone after a leaving). Gives up a change to rules 4 and 11 and four approved stories, and a refused traveller; keeps the seat count whole under both closes and tells someone in time to act.
- C: refused, and nobody told (the literal reading). Gives up the guide's promise, lapsing unseen after 48 hours.

What B changes:

PRD-001 Rule 4, before:
```text
4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).
```
After:
```text
4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking (PRD-001 D18). A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).
```

PRD-001 Scope, Tell the guide of a clash, first sentence, before:
```text
When a busy time overlaps a departure that already has bookings, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time.
```
After:
```text
When a busy time overlaps a departure that already has bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time.
```

STORY-004 AC4, before:
```text
- [ ] @STORY-004 @AC4 Given a solo guide's own departure with no bookings and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash)
```
After:
```text
- [ ] @STORY-004 @AC4 Given a solo guide's own departure with no bookings, no held seat and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash; Rule 4)
```

STORY-016 AC6, before:
```text
- [ ] @STORY-016 @AC6 Given an outfitter departure with no bookings and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash; Rule 4) open: Q10
```
After:
```text
- [ ] @STORY-016 @AC6 Given an outfitter departure with no bookings, no held seat and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash; Rule 4) open: Q10
```

STORY-015 AC3, before:
```text
- [ ] @STORY-015 @AC3 Given a departure a busy time closed, When a traveller tries to start a checkout on it, Then no new checkout starts. (PRD-001: D6)
```
After:
```text
- [ ] @STORY-015 @AC3 Given a departure a busy time closed, When a traveller tries to start a checkout on it, a checkout to pay for a held seat included, Then no new checkout starts. (PRD-001: D6; Rule 4)
```

STORY-013 AC2, before:
```text
- [ ] @STORY-013 @AC2 Given a departure still naming the guide who left, with or without another guide, When the leaving is recorded, Then it closes to new bookings and "The office's list shows it as closed for that reason"; AC5 says what lifts it, and "the office cannot reopen by hand while the guide who left is still named". (PRD-001: Rule 11; D12; Who may change it, row 10; DEC-020 calls 8 and 33) open: Q10
```
After:
```text
- [ ] @STORY-013 @AC2 Given a departure still naming the guide who left, with or without another guide, When the leaving is recorded, Then it closes to new bookings, paying for a seat held before it closes is refused as a new booking and the held seat shows on the office's list as a clash, and "The office's list shows it as closed for that reason"; AC5 says what lifts it, and "the office cannot reopen by hand while the guide who left is still named". (PRD-001: Rule 11; D12; D18; Who may change it, row 10; DEC-020 calls 8 and 33) open: Q10
```

PRD-001 Rule 11, second sentence, before:
```text
A departure that still names that guide closes to new bookings until the office names another guide.
```
After:
```text
A departure that still names that guide closes to new bookings until the office names another guide; paying for a seat held before it closes is a new booking, and the held seat shows on the office's list as a clash (PRD-001 D18).
```
If R4 is settled as recommended too, the two after texts join: "...until the office names another guide; a checkout already started when it closes completes, as in rule 4 (PRD-001 D19), and paying for a seat held before it closes is a new booking, and the held seat shows on the office's list as a clash (PRD-001 D18)." STORY-013 AC2 joins the same way.

What A would change instead: Rule 4's last sentence, before as above; after: "A checkout already started when a read closes the departure completes, and so does payment for a seat held before the close; each booking is a clash like any other (PRD-001 D6; PRD-001 D18)." STORY-015 AC3 would then name the held seat as the one checkout that starts.

Owner Sam Rivera, needed by 2027-01-08. Confidence the break is real: high (0.8), no source names a hold against any close. That B holds: medium (0.5), changed if guides say they never hold seats on days they might sell elsewhere.

### R4 · break · a checkout under way when a guide's leaving closes the departure

The case: an outfitter departure naming guide A only, 4 of 6 sold; traveller M starts a checkout for 2 seats at 10:59; the office records at 11:00 that A has left, and rule 11 closes the departure. D6 and rule 4 speak only of a read's close, so M's checkout may complete (2 sold after the close) or be stopped (0); a tester would pass one build and fail the other.

Decision needed: does a checkout already started when a guide's leaving closes the departure complete?
- A (recommended): it completes, as D6 has it for a read; the booking sits on the office's list for that departure. Gives up up to the checkout's seats sold on a departure with no guide.
- B: it is stopped. Gives up the untouched payment flow D6 keeps.
- C: it completes and the office gets a new clash notice. Gives up a new message to build.

What A changes:

PRD-001 Rule 11, second sentence, before:
```text
A departure that still names that guide closes to new bookings until the office names another guide.
```
After:
```text
A departure that still names that guide closes to new bookings until the office names another guide; a checkout already started when it closes completes, as in rule 4 (PRD-001 D19).
```

STORY-013 AC2, before:
```text
- [ ] @STORY-013 @AC2 Given a departure still naming the guide who left, with or without another guide, When the leaving is recorded, Then it closes to new bookings and "The office's list shows it as closed for that reason"; AC5 says what lifts it, and "the office cannot reopen by hand while the guide who left is still named". (PRD-001: Rule 11; D12; Who may change it, row 10; DEC-020 calls 8 and 33) open: Q10
```
After:
```text
- [ ] @STORY-013 @AC2 Given a departure still naming the guide who left, with or without another guide, When the leaving is recorded, Then it closes to new bookings, a checkout already started completes, and "The office's list shows it as closed for that reason"; AC5 says what lifts it, and "the office cannot reopen by hand while the guide who left is still named". (PRD-001: Rule 11; D12; D19; Who may change it, row 10; DEC-020 calls 8 and 33) open: Q10
```

Owner Sam Rivera, needed by 2027-01-08. Confidence the break is real: medium (0.6), D6's reason reaches it but its words do not. That A holds: medium (0.6), as DEC-007.

### R9 · break · what one closure is in the first pilot count

The case: pilot guide A, departures D1 Sat 15 May 2027 09:00 to 13:00 and D2 10:30 to 12:00 (STORY-019 E3). One read brings a tentative time T1 10:00 to 11:00 and a busy time B1 10:15 to 11:00; both overlap both departures. Rule 14 counts "one each time a busy time closes a departure", rule 2 says a busy time closes a departure if and only if their times overlap, and STORY-003 AC5 speaks of a departure closed by two busy times: read that way the first count is 4. Read as a departure going from open to closed, it is 2, and B1 then keeps D1 and D2 closed, so later tentative times on top close nothing. Across the MOD-001 INV-10 walk the share ends at 6 or 4 of 9 (67% or 44%) one way and 2 of 2 (100%) the other, which moves the one-in-ten line in the Goals row.

Decision needed: when two busy times overlap one departure, is that two closures or one?
- A (recommended): two, one per busy time on each departure, as rule 2 and STORY-003 AC5 read. No PRD change; recorded as a decision. Gives up a count of departures: a guide with a standing busy time adds to the first count with every tentative time on top of it.
- B: one, the departure going from open to closed. Gives up a fresh grade, as rule 14 changes, and within one read it cannot say which busy time made the closure.
- C: leave it. Gives up a week-six share that two builds compute differently.

What A changes: no line in PRD-001. STORY-019 gains one example row after E12 (after E13, if R5 is settled as recommended):
```text
| E14 | AC1 | E3's two departures, closed by a time marked tentative 10:00 to 11:00; the same read holds busy 10:15 to 11:00 | The read closes them | First count up by four: two busy times, each closing two departures (PRD-001 D23). open: Q2 | PRD-001: Rule 14, first sentence; Rule 2; illustrative: the times |
```

What B would change instead: PRD-001 Rule 14, first sentence, before:
```text
During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a busy time closes a departure; and the closures from tentative times that never firmed up.
```
After:
```text
During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure goes from open to closed because of a busy time; and the closures from tentative times that never firmed up.
```
STORY-019 AC1 would quote the new words, and E14 would read "First count up by two".

Owner Sam Rivera, needed by 2027-01-08. Confidence the break is real: medium (0.6). That A holds: medium (0.6), lower if Sam Rivera reads the share as departures wrongly closed.

### R5 · break · a tentative time that firms up, is marked tentative again, then goes

The case: pilot guide A, a tentative time that closed two departures firms up (a later read shows it busy at the same start and end), is then marked tentative again, and is deleted. Rule 14's trigger ("a time still marked tentative gone from the feed") adds 2 to the second count; the count's name ("closures from tentative times that never firmed up", in rule 14, the Goals row and DEC-008) adds 0. At 40 closures in the first count, the share reads 12.5% one way and 7.5% the other, either side of the one-in-ten line at which rule 2 is looked at again.

Decision needed: does such a time add to the second count?
- A (recommended): yes, by rule 14's trigger as written. No PRD change. Gives up a strict reading of the count's name: a time that once firmed up counts as never firmed up.
- B: no; once firmed up, a time never counts. Gives up a fresh grade, as rule 14 changes.
- C: a firmed-up time is stored as busy for good and ignores later marks. Gives up rule 1's keeping the mark as the feed gives it.

What A changes: no line in PRD-001. STORY-019 gains one example row after E12:
```text
| E13 | AC3 | E2's departure, the time firmed up and stored as busy | Guide A marks it tentative again, then deletes it; the next read works | Second count up by one: it was still marked tentative when it left (PRD-001 D20). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, third sentence; illustrative: the steps |
```

What B would change instead: PRD-001 Rule 14, third sentence, before:
```text
When a read that works finds a time still marked tentative gone from the feed or shown free, whichever comes first, the second count goes up by the closures it made; that is the read at which rule 5 stops holding it as busy.
```
After:
```text
When a read that works finds a time still marked tentative, and never firmed up, gone from the feed or shown free, whichever comes first, the second count goes up by the closures it made; that is the read at which rule 5 stops holding it as busy.
```

Owner Sam Rivera, needed by 2027-01-08. Confidence the break is real: medium (0.6), it turns on how often guides flip a mark back. That A holds: medium (0.55).

### R6 · break · the office sets keep open while a busy time holds the departure closed

The case: an outfitter departure, the office's choice close; a read closes it on guide A's busy time; the office sets it to keep open and sees rule 5's office words; A clears the busy time and the departure opens; a new busy time is read. If the keep open was kept, the departure stays open; if not, it closes. Rule 3's last sentence reads as if the choice exists but does not reopen; row 3 says, for the office, only that the departure stays closed, where for a guide it says the choice stays as it was. STORY-010 AC8 says that when the office sets a departure to close or to keep open, the choice holds at the next read; read on its own that leans to A. But its example E19 sets keep open with no busy time over the departure, and in this case rule 5 still holds the departure closed at the next read while the feed reads busy, so AC8 cannot hold as written here, and it does not say whether the choice waits for the busy time to clear.

Decision needed: when the office sets keep open on a departure a busy time holds closed, is the choice kept for the next busy time?
- A (recommended): kept; the departure stays closed now and the choice applies once this busy time clears. Fits AC8's general words. Gives up nothing in the PRD's words; an office that meant only to reopen has keep open set without being told.
- B: refused; the choice stays as it was, as for a guide who tries. Gives up a step the office must remember to repeat.
- C: kept, and the office is told it applies from the next busy time. Gives up new words on an approved screen.

What A changes: no line in PRD-001. STORY-010 AC6, before:
```text
- [ ] @STORY-010 @AC6 Given a departure a busy time closed and the feed still busy, a time marked tentative included (Rule 5, second sentence), When the office sets it to open or tries to reopen it, Then it sees "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." and the departure stays closed. (PRD-001: Rule 5, first, second, office's and last sentences; Rule 3; Scope, Choose per departure for an outfitter; rows 3 and 4; Rule 2, fourth sentence; DEC-020 call 6) open: Q10, STORY-006 OQ1
```
After:
```text
- [ ] @STORY-010 @AC6 Given a departure a busy time closed and the feed still busy, a time marked tentative included (Rule 5, second sentence), When the office sets it to open or tries to reopen it, Then it sees "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." and the departure stays closed; a keep open choice set this way is kept and applies once this busy time clears. (PRD-001: Rule 5, first, second, office's and last sentences; Rule 3; Scope, Choose per departure for an outfitter; rows 3 and 4; Rule 2, fourth sentence; DEC-020 call 6; PRD-001 D21) open: Q10, STORY-006 OQ1
```

What B would change instead: PRD-001 who may change it, row 3, last column, its office sentence, before:
```text
An office that sets a departure to open after a busy time has closed it, while the feed still reads busy, sees the office words in rule 5, and the departure stays closed
```
After:
```text
An office that sets a departure to open after a busy time has closed it, while the feed still reads busy, sees the office words in rule 5, and the departure and its choice stay as they were
```

Owner Sam Rivera, needed by 2027-01-08. Confidence the break is real: medium (0.6), as AC8 leans to A. That A holds: medium (0.6), lower if offices expect a refused action to change nothing.

### R1 · proposed change · block and held, against the glossary

The case: the glossary's block is a date or time a guide marks as unavailable, and its hold is a seat reserved without payment. PRD-001 rule 7 says removing a feed lifts its blocks, Scope says a broken feed's busy times stay blocked, and rules 7, 11 and 12 speak of busy times held. A reader of rule 7 with the glossary open may think a removed feed lifts a guide's hand closes, which DEC-020 call 2 rules out.

Decision needed: which words stand?
- A (recommended): the glossary's Block gains the feed's close as a second sense; PRD-001 and the stories stay as they are. Gives up one word, one meaning; the glossary's own Calendar sync entry already speaks of blocking the busy times.
- B: amend rule 7 and the Scope lines to say closes and busy times kept. Gives up a fresh grade of an approved PRD.
- C: leave both. Gives up a clear rule 7.

What A changes: no line in PRD-001 or the stories. `context/glossary.md`, the Block row, before:
```text
| Block | A date or time a guide marks as unavailable in the guide calendar. | close a date, black out |
```
After:
```text
| Block | A date or time closed in the guide calendar: marked by the guide by hand, or closed by a busy time from a connected feed. Each lifts only by its own route. | close a date, black out |
```

What B would change instead: PRD-001 Rule 7, before: "7. Removing a feed deletes every busy time held from it and lifts its blocks." After: "7. Removing a feed deletes every busy time kept from it and lifts the closes its busy times made; a close made by hand stays."

Owner Sam Rivera, needed by 2027-01-08. Confidence the flag is real: high (0.8). That A holds: medium (0.6).

### R2 · proposed change · clash, two meanings

The case: rule 4 calls any booking on a departure a busy time overlaps a clash; the glossary lists clash as a word heard for double-booking; PRD-001 Dependencies uses clash for a double-booking support records. D6 counts mid-checkout clashes in support's record, which holds only double-bookings, so a mid-checkout clash the guide settles without cancelling is not counted.

Decision needed: is a clash rule 4's meaning or a double-booking?
- A (recommended): rule 4's meaning; the glossary gains a Clash row; D6's count stays support's record. Gives up counting mid-checkout clashes that never become double-bookings.
- B: as A, and Waypoint also counts every checkout that completes after a read closed its departure. Gives up a fresh grade, as Dependencies changes.
- C: leave it. Gives up telling a shown clash from a counted double-booking.

What A changes: no line in PRD-001 or the stories. `context/glossary.md` gains a row after Double-booking:
```text
| Clash | A booking on a departure that a busy time from a connected feed overlaps, shown to the guide and, on an outfitter account, the office (PRD-001 rule 4). It becomes a double-booking only if the guide cancels it for the reason "already booked elsewhere". | |
```

What B would change instead: PRD-001 Dependencies, Where the other sale was made, last sentence, before: "Makes the diagnostic row measurable and counts overruns and mid-checkout clashes." After: "Makes the diagnostic row measurable and counts overruns and mid-checkout clashes that became double-bookings; Waypoint's own booking records count every checkout that completed after a read closed its departure."

Owner Sam Rivera, needed by 2027-01-08. Confidence the flag is real: high (0.7). That A holds: medium (0.5), lower if mid-checkout clashes turn out common.

### R7 · proposed change · what start and end means in rule 1

The case: rule 1 stores only each busy time's start and end and its tentative mark. D11 and D17 read an all-day or zone-less time in each departure's own local time. One all-day busy time on 13 March covers 23:00 UTC 12 March to 23:00 UTC 13 March for a Paris departure, and 11:00 UTC 12 March to 11:00 UTC 13 March for an Auckland one, so it cannot be kept as one pair of moments: the read must keep whether a start is a moment, a clock time with no zone or a date. A strict tester could fail a build that keeps that form.

Decision needed: does rule 1's start and end include the form the feed gives?
- A (recommended): yes, recorded as a decision: each start and end is kept in the form the feed gives (a moment, a clock time with no zone, or a date for an all-day time); a zone the feed names is used to fix the moment and is not kept. No PRD change.
- B: amend rule 1 to say so. Gives up a fresh grade.
- C: leave it. Gives up certainty that a strict tester passes a build that keeps the form.

What A changes: no line in PRD-001 or the stories; the decision text is the line above.

What B would change instead: PRD-001 Rule 1, first sentence, before: "1. Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative." After: "1. Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, each in the form the feed gives it (a moment, a clock time with no zone, or a date), and whether the feed marks it tentative."

Owner Sam Rivera, needed by 2027-01-08. Confidence the flag is real: medium (0.5). That A holds: medium (0.6), lower if the data protection adviser (Q2) treats a time zone as a location.
