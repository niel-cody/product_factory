# Outputs of RUN-2026-12-20-18

## Outputs
~~Drafts only: nothing in `stories/` is changed yet.~~ Applied as Sam Rivera's own edits, 2026-12-20: "Yes to all of them exactly as drafted, including your sweep's extra lines, the STORY-003 bracket and the two trims. On STORY-006 AC1, yes: untied when its guide leaves." The stories changed: STORY-003, STORY-006, STORY-007, STORY-009 to STORY-013 and STORY-015 to STORY-019, each exactly as drafted below. `factory/runs/RUN-2026-12-20-18/audit.md` holds the self-audit. Each draft below shows the lines before and after. All of them were tried together on a copy of the stories, and the applied stories match that copy line for line: `check-set.mjs` prints "clean" (12 items before), `count-words.mjs` exits 0 (STORY-011 399 words, STORY-012 395, STORY-016 400), and every rule and row a story cites is in its Links.
- `factory/runs/RUN-2026-12-20-18/source-check.md`: STORY-001's change for PRD-001 amendment N (finding 9)

## Drafts for your edits
### 1. Screen words quoted whole in a rule row (finding 1; the set check flags STORY-018)
Cut the words to "..." in the rule row; the criterion keeps them in full. STORY-016 also gets the missing `Words: AC5` note.

STORY-016, before:
```text
| Who may change it, row 5 | “See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "Busy (connected calendar)" on closed dates. Travellers see the seat as unavailable” | Home: STORY-005 |
```
After:
```text
| Who may change it, row 5 | “See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "..." on closed dates. Travellers see the seat as unavailable” | Words: AC5; Home: STORY-005 |
```

STORY-018, before:
```text
| Who may change it, row 8 | “Record that a guide has left an outfitter account / the guide, from their own login; the outfitter account, by whoever holds its login (PRD-001 D13; open: Q10) / the guide, when the office records it: a message saying so and who recorded it / Another guide on the account who tries sees "Only the guide or your office can record this." and nothing changes” | Words: AC3 |
```
After:
```text
| Who may change it, row 8 | “Record that a guide has left an outfitter account / the guide, from their own login; the outfitter account, by whoever holds its login (PRD-001 D13; open: Q10) / the guide, when the office records it: a message saying so and who recorded it / Another guide on the account who tries sees "..." and nothing changes” | Words: AC3 |
```

### 2. "kept: none" where a criterion or example uses the part (finding 2; the set check flags STORY-007, 009, 010, 013, 016 and 019)
Name each kept part with the criteria and examples that use it. The home stays where it was: "kept" says this story rests on the part, not that it quotes it. The sweep found the same slip in STORY-011, STORY-012, STORY-013 ("The office's choice"), STORY-017 and STORY-019 (Rule 7 and Rule 11 lines), drafted here too. STORY-016 also keeps Rule 4's first sentence, which E1's "nothing refunded" rests on.

STORY-007, before:
```text
| Clashes | Rule 4 | STORY-004; kept: none; AC6 rests on the grill line |
```
After:
```text
| Clashes | Rule 4 | STORY-004; kept: the first sentence, as the grill line applies it to a removal (AC6, E6) |
```

STORY-007, before:
```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).” | Home: STORY-004 |
```
After:
```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).” | the first sentence, through the grill line (AC6, E6); Home: STORY-004 |
```

STORY-009, before:
```text
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: none, AC5 cites the first |
```
After:
```text
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the first, by id (AC5) |
```

STORY-009, before:
```text
- AC4, E3, E4: Rule 10; D5; Rule 11; open: OQ1, Q10
```
After:
```text
- AC4, E3, E4: Rule 10; D5; open: OQ1, Q10
```

STORY-010, before:
```text
| Hand closes | Rule 13 | STORY-014; kept: none |
```
After:
```text
| Hand closes | Rule 13 | STORY-014 (kept: its reopen clause, as AC7's condition: AC7, E14) |
```

STORY-011, before:
```text
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: none |
```
After:
```text
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the first, by id (AC3, E3) |
```

STORY-012, before:
```text
| What an outfitter guide's busy times close | Rule 3, first, second and fourth sentences | STORY-010; kept: none |
| Undecided departures | Rule 3, third sentence | STORY-009; kept: none |
```
After:
```text
| What an outfitter guide's busy times close | Rule 3, first, second and fourth sentences | STORY-010 (kept: by id, AC1) |
| Undecided departures | Rule 3, third sentence | STORY-009 (kept: by id, AC1) |
```

STORY-013, before:
```text
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: none |
| Undecided departures | Rule 3, third sentence | STORY-009; kept: none, E5 and E6 cite it |
```
After:
```text
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the first, by id (AC5) |
| Undecided departures | Rule 3, third sentence | STORY-009; kept: the sentence, by id (E5, E6) |
```

STORY-016, before:
```text
| The solo guide's clash | Rule 4, first sentence, and the solo guide's part of its second and third | STORY-004; kept: the outfitter part of its second and third sentences (AC1 to AC6; E1 to E4, E6 to E8) |
| The choice itself | Rule 3, first, second and fourth sentences | STORY-010; kept: none, AC1 and E6 cite the first |
```
After:
```text
| The solo guide's clash | Rule 4, first sentence, and the solo guide's part of its second and third | STORY-004; kept: the first sentence (E1); the outfitter part of its second and third sentences (AC1 to AC6; E1 to E4, E6 to E8) |
| The choice itself | Rule 3, first, second and fourth sentences | STORY-010; kept: the first sentence (AC1, E6), the second (E2) |
```

STORY-016, before:
```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).” | the outfitter part of its second and third sentences; Home: STORY-004 |
```
After:
```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).” | the first sentence (E1); the outfitter part of its second and third sentences; Home: STORY-004 |
```

STORY-017, before:
```text
| Tying a feed | Who may change it, row 7 | STORY-011; kept: none |
```
After:
```text
| Tying a feed | Who may change it, row 7 | STORY-011 (kept: by id, E2) |
```

STORY-019, before:
```text
| Removing a feed | Rule 7 | STORY-007; kept: none |
| A guide leaving | Rule 11 | STORY-013; kept: none |
```
After:
```text
| Removing a feed | Rule 7 | STORY-007 (kept: by id, AC4, E6) |
| A guide leaving | Rule 11 | STORY-013 (kept: by id, E10) |
```

STORY-019, before:
```text
| A feed that cannot be read | Rule 6 | STORY-006; kept: none, E5 cites its first sentence |
```
After:
```text
| A feed that cannot be read | Rule 6, all but its first sentence | STORY-006; kept: the first sentence (E5) |
```

### 3. STORY-006 OQ1 names criteria back (finding 3)
Drop the clause; STORY-002's own `open:` tags carry it.

STORY-006, before:
```text
| OQ1 | owner call by 2027-03-05 (date: Q3's) | PRD-001 Q3: "How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, and what do the read and its support load cost?" Sam Rivera answers through the engineering lead's estimate (DEC-002-C8). Asked here for how long before a broken feed is reported (and, for STORY-002, the feed formats: the grill record holds “Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.”; if a feed source lacks either, STORY-002 AC2, AC4 and AC5 cannot hold for it). |
```
After:
```text
| OQ1 | owner call by 2027-03-05 (date: Q3's) | PRD-001 Q3: "How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, and what do the read and its support load cost?" Sam Rivera answers through the engineering lead's estimate (DEC-002-C8). Asked here for how long before a broken feed is reported (and, for STORY-002, the feed formats: the grill record holds “Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.”) |
```

### 4. STORY-012 meets STORY-008 OQ2 (finding 4)
Hold STORY-008 OQ2 and tag AC5, AC6, E1 and E8, the rows where both of the ask's triggers fire. E6 (no own feed) and E9 (feed removed) do not meet it.

STORY-012, before:
```text
- [ ] @STORY-012 @AC5 Given a guide on an outfitter account, When they connect their own feed, Then they see the phone-booking ask, with the words STORY-008 OQ1 asks for; a company feed tied to them does not count as connected for the ask. (PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5) open: OQ1, STORY-008 OQ1
- [ ] @STORY-012 @AC6 Given a guide on an outfitter account with their own feed connected, When they open the guide calendar, Then they see the same ask, "while one is connected", and not once their last own feed is removed. (PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5) open: OQ1, STORY-008 OQ1
```
After:
```text
- [ ] @STORY-012 @AC5 Given a guide on an outfitter account, When they connect their own feed, Then they see the phone-booking ask, with the words STORY-008 OQ1 asks for; a company feed tied to them does not count as connected for the ask. (PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5) open: OQ1, STORY-008 OQ1, STORY-008 OQ2
- [ ] @STORY-012 @AC6 Given a guide on an outfitter account with their own feed connected, When they open the guide calendar, Then they see the same ask, "while one is connected", and not once their last own feed is removed. (PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5) open: OQ1, STORY-008 OQ1, STORY-008 OQ2
```

STORY-012, before:
```text
| E1 | AC1, AC5 | Guide A on an outfitter account, signed in as guide A | Guide A pastes their phone calendar's link | Connected as guide A's own feed; the ask shows. open: OQ1, Q2, STORY-008 OQ1, STORY-001 OQ3 | PRD-001: Scope, Connect a feed, row 2, Scope, Phone bookings go in the guide's own calendar; illustrative: the guide and the phone calendar |
```
After:
```text
| E1 | AC1, AC5 | Guide A on an outfitter account, signed in as guide A | Guide A pastes their phone calendar's link | Connected as guide A's own feed; the ask shows. open: OQ1, Q2, STORY-008 OQ1, STORY-008 OQ2, STORY-001 OQ3 | PRD-001: Scope, Connect a feed, row 2, Scope, Phone bookings go in the guide's own calendar; illustrative: the guide and the phone calendar |
```

STORY-012, before:
```text
| E8 | AC6 | E1's feed connected | Guide A opens the guide calendar | The ask shows. open: OQ1, STORY-008 OQ1 | PRD-001: Scope, Phone bookings go in the guide's own calendar |
```
After:
```text
| E8 | AC6 | E1's feed connected | Guide A opens the guide calendar | The ask shows. open: OQ1, STORY-008 OQ1, STORY-008 OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar |
```

STORY-012, before:
```text
(none: a new line)
```
After:
```text
| held in STORY-008 OQ2 | none | One ask or two |
```

STORY-012, before:
```text
- AC5, E1, E6: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; open: OQ1, STORY-008 OQ1
- AC6, E8, E9: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; open: OQ1, STORY-008 OQ1
```
After:
```text
- AC5, E1, E6: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; open: OQ1, STORY-008 OQ1; AC5, E1, open: STORY-008 OQ2
- AC6, E8, E9: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; open: OQ1, STORY-008 OQ1; AC6, E8, open: STORY-008 OQ2
```

### 5. STORY-006 AC1 and the office untie (finding 5): changes meaning
Before, AC1 excluded "a company feed the office unties"; DEC-020 call 27 ruled out any office untie ("No separate untie action. Keep the PRD as it is: untied only through rule 11, retie to move, remove to stop."). After, AC1 excludes a company feed untied when its guide leaves, the one way a feed is untied. Recommended: yes, as drafted; it brings AC1 into line with call 27 and changes no test, since STORY-006 tests no untie. Other: drop the exclusion and let STORY-017 AC1 carry the untied case alone.

STORY-006, before:
```text
- [ ] @STORY-006 @AC1 Given a connected feed whose reads fail, other than a company feed the office unties (STORY-017), When each read fails, Then the busy times from its last good read stay blocked and nothing it blocked reopens. (PRD-001: Rule 6; Scope, When a feed breaks; DEC-020 call 4)
```
After:
```text
- [ ] @STORY-006 @AC1 Given a connected feed whose reads fail, other than a company feed untied when its guide leaves (STORY-017), When each read fails, Then the busy times from its last good read stay blocked and nothing it blocked reopens. (PRD-001: Rule 6; Scope, When a feed breaks; DEC-020 call 4)
```

### 6. Must hold lines that add or misname a source (finding 6)
STORY-010 AC8's tag runs through D4, which Q10's Blocks cell names, not Rule 3. STORY-009 AC4 does not cite Rule 11.

STORY-010, before:
```text
- AC8, E15, E19: row 3; D2; Rule 3, second sentence; open: Q10, through Rule 3 and D4, which Q10's Blocks cell names, as for AC2 and AC3
```
After:
```text
- AC8, E15, E19: row 3; D2; Rule 3, second sentence; open: Q10, through D4, which Q10's Blocks cell names
```

### 7. STORY-011 AC3 and STORY-010 AC1 alter the same behaviour (finding 7)
STORY-011 AC3 keeps the tie and points to STORY-010 AC1 for what the office sees. The Scope, Choose per departure and row 5 rows leave STORY-011's Constraints, as nothing here rests on them now. Out of scope gains a line for each, to STORY-010, which quotes both, and Hands off says the same.

STORY-011, before:
```text
- [ ] @STORY-011 @AC3 Given a connected company feed and the list seen (Rule 10), When the office ties it to a guide, "one per guide", Then its busy times apply to every departure "that guide leads or is named on" and are "shown against" each for the office; the guide sees the tie. (PRD-001: Who may change it, rows 5 and 7; Scope, Connect a feed; Scope, Choose per departure for an outfitter, first sentence; Rule 3, first sentence by id, Home: STORY-010; Rule 10; D4) open: Q10, Q2, STORY-001 OQ3
```
After:
```text
- [ ] @STORY-011 @AC3 Given a connected company feed and the list seen (Rule 10), When the office ties it to a guide, "one per guide", Then its busy times apply to every departure "that guide leads or is named on" (shown to the office: STORY-010 AC1); the guide sees the tie. (PRD-001: Who may change it, row 7; Scope, Connect a feed; Rule 3, first sentence by id, Home: STORY-010; Rule 10; D4) open: Q10, Q2, STORY-001 OQ3
```

STORY-011, before:
```text
| E3 | AC3 | E1's feed tied to guide A, who leads the departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; the office has seen its list; busy 10:00 to 11:00 | The next read | The busy time applies to the departure, and the office sees it against it; A sees the tie. open: Q10, Q2, STORY-001 OQ3 | PRD-001: rows 5 and 7, Scope, Choose per departure for an outfitter, Rule 3, Rule 10; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy times |
```
After:
```text
| E3 | AC3 | E1's feed tied to guide A, who leads the departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; the office has seen its list; busy 10:00 to 11:00 | The next read | The busy time applies to the departure, shown to the office as in STORY-010 AC1; A sees the tie. open: Q10, Q2, STORY-001 OQ3 | PRD-001: row 7, Rule 3, first sentence, Rule 10; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy times |
```

STORY-011, before:
```text
(none: a new line)
```
After:
```text
| Busy times shown | Scope, Choose per departure for an outfitter, first sentence | STORY-010; kept: none |
| The office's view | Who may change it, row 5, the outfitter account's view | STORY-010; kept: none |
```

STORY-011, before:
```text
| Scope, Choose per departure for an outfitter | “On an outfitter account, a busy time on a guide's own feed, or on a company feed the office has tied to that guide, is shown against each departure that guide leads or is named on (PRD-001 D4), and the office chooses, departure by departure, whether it closes the departure (DEC-002-C1). Once a busy time has closed a departure, the office's choice cannot open it while the feed still reads busy (rule 5); the office sees why and is asked to have the guide clear the busy time. A departure the office has not chosen for closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does. The first time any feed on the account is connected, the guide's or the company's, Waypoint shows the office every departure it has not chosen for, so it can mark the shared ones "..." before the first read. No feed on the account is read until the office has seen that list, and the office is reminded after two working days (PRD-001 D3, D5). Shared departures the office leaves open are kept by hand, as today.” | first sentence (AC3); Home: STORY-010 |
| Who may change it, row 5 | “See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "Busy (connected calendar)" on closed dates. Travellers see the seat as unavailable” | the outfitter account's view (AC3); Home: STORY-005 |
```
After:
```text
(removed)
```

STORY-011, before:
```text
- AC3, E3: rows 5 and 7; Scope, Connect a feed; Scope, Choose per departure for an outfitter; Rule 3; Rule 10; D4; open: Q10, Q2, STORY-001 OQ3
```
After:
```text
- AC3, E3: row 7; Scope, Connect a feed; Rule 3, first sentence; Rule 10; D4; open: Q10, Q2, STORY-001 OQ3
```

STORY-011, before:
```text
- STORY-010: Rule 3, first, second and fourth sentences; Scope, Choose per departure for an outfitter, first sentence
```
After:
```text
- STORY-010: Rule 3, first, second and fourth sentences; Scope, Choose per departure for an outfitter, first sentence; row 5, the outfitter account's view
```

STORY-011, before:
```text
- STORY-005: row 5, the outfitter account's view
```
After:
```text
(removed)
```

### 8. STORY-015 and D6 (finding 8; the set check flags it)
Quote D6 in STORY-015's Constraints, with its kept words in AC3 and E4, and drop the D6 line from Out of scope and Hands off: Rule 4's last-sentence line already hands the checkout case to STORY-004, which does not quote D6. AC3 then cites D6 by id.

STORY-015, before:
```text
- [ ] @STORY-015 @AC3 Given a departure a busy time closed, When a traveller tries to start a checkout on it, Then no new checkout starts, as "the departure closes to new checkouts". (PRD-001: D6)
```
After:
```text
- [ ] @STORY-015 @AC3 Given a departure a busy time closed, When a traveller tries to start a checkout on it, Then no new checkout starts. (PRD-001: D6)
```

STORY-015, before:
```text
| Checkouts already started | D6, all but "the departure closes to new checkouts" | STORY-004; kept: D6's "the departure closes to new checkouts" (AC3, E4) |
```
After:
```text
(removed)
```

STORY-015, before:
```text
(none: a new line)
```
After:
```text
| D6, heading | “A checkout already started when a read closes the departure completes; the departure closes to new checkouts and the clash goes to the guide under rule 4.” | the departure closing to new checkouts (AC3, E4); the rest: Rule 4, last sentence, STORY-004 |
```

STORY-015, before:
```text
- STORY-004: Rule 4, first sentence, its second sentence's guide part and its last sentence; D6 but its "closes to new checkouts"
```
After:
```text
- STORY-004: Rule 4, first sentence, its second sentence's guide part and its last sentence
```

### The set check on STORY-003
The line hands Rule 2's sentences to STORY-002, which quotes Rule 2 whole. The script reads "(D7, D11, D17)" as three more hand-offs, of decisions STORY-002 does not quote on their own. They sit inside those Rule 2 sentences, so the bracket adds nothing; dropping it is a true fix, not a bend.

STORY-003, before:
```text
| Overlap edges | Rule 2, the multi-day clause of its second sentence and its fourth to sixth sentences (D7, D11, D17) | STORY-002; kept: tentative times (AC7), the minute edge (E2) |
```
After:
```text
| Overlap edges | Rule 2, the multi-day clause of its second sentence and its fourth to sixth sentences | STORY-002; kept: tentative times (AC7), the minute edge (E2) |
```

### To fit 400 words
STORY-012 and STORY-016 would pass 400 with the fixes above. No meaning changes.

STORY-012, before:
```text
Guide A connects their phone calendar from their own login (E1). The office sees it is connected and when it was read, but cannot remove it (E2, E3).
```
After:
```text
Guide A connects their phone calendar (E1); the office sees it connected and when it was read, but cannot remove it (E2, E3).
```

STORY-016, before:
```text
Guide A's call lands on a booked Saturday: the office sees the clash whether it chose close (E1) or keep open (E2), and guide B sees only that the date is busy (E5).
```
After:
```text
Guide A's call lands on a booked Saturday: the office sees the clash whether chosen close (E1) or keep open (E2), and guide B sees only that the date is busy (E5).
```

### 9. STORY-001 changed for amendment N with no source-check entry (finding 9)
No story line changes. The entry is in `source-check.md`: the "Scope, Read busy and free times only" row, changed for PRD-001 amendment N, which dropped the trailing "(DEC-002-C1)" from that Scope line. As an applied PRD change it needs no fresh check, on the coordinator's direction.

## Grade
~~Not graded yet. Due:~~ ~~once your edits are in,~~ ~~a fresh grade of the set in this folder, now that the edits are in.~~ Fail, Red (`grader.md`): no blockers, no majors, eight minors. Every minor from RUN-2026-12-20-17's grade is cleared; every number, quote and ruling checked out, and all three scripts ran clean.

## Light applied
~~None yet.~~ Red: class write-workspace-draft is green, but a fail applies Red. All 19 stories carry `graded: fail` and `light: red`, now from this grade.

## What happened
Nine findings and the set check's 12 items, drafted together. The set check's items fall under findings 1, 2 and 8, apart from STORY-003's bracket of decision ids. The sweep for finding 2's fault found seven more lines in STORY-011, 012, 013, 017 and 019, drafted under it. Two trims keep STORY-012 and STORY-016 within 400 words.

## Waiting for you
- ~~Your edits, from the drafts above, or your own wording.~~ Applied as drafted, on your yes.
- ~~Finding 5, which changes meaning: STORY-006 AC1 excludes a company feed untied when its guide leaves, not one the office unties. Recommended: yes, as drafted. Other: drop the exclusion.~~ Yes, as drafted: "On STORY-006 AC1, yes: untied when its guide leaves."
- ~~The fresh grade of the set.~~ Graded: fail.
- ~~After this fail: rework, your own edits again, or switch the stories station off in `factory/line.yaml`? Recommended: your own edits, as each minor is a line edit in one story.~~ Answered 2026-12-20: "Same again: draft a fix for each of the eight, show me each line before and after, and I'll make them my own edits." The drafts are in RUN-2026-12-20-19, applied to nothing yet.
