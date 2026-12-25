# Outputs of RUN-2026-12-20-20

## Outputs
~~Drafts only: nothing in `stories/` is changed yet.~~ Applied as Sam Rivera's own edits, 2026-12-20: "Yes to all of them exactly as drafted, with STORY-017 AC5 and the 'if and only if' wording. Also draft fixes for the three rows whose When is another clause of their criterion's Then (STORY-011 E3, STORY-012 E6, STORY-013 E9), so each row shows its criterion's own When; show me those before and after too." The 16 stories changed match the tried copy line for line; `check-set.mjs` prints "clean" and `count-words.mjs` exits 0 on them. Each draft below shows the lines before and after. They cover the grade's eleven minors, the set check's 16 items (eleven of them the same lines as findings 1 to 3 and 5 to 8, five more in STORY-001, 005, 009, 017 and 019), and what the sweep found in the kept cells and in rows outside their criterion. They touch 16 stories, all but STORY-003, STORY-008 and STORY-018. All of them were tried together on a copy of the stories: `check-set.mjs` prints "clean" (16 items before), `count-words.mjs` exits 0 (STORY-017 400 words, STORY-006 399, STORY-011 and STORY-014 397), every rule and row a story cites is in its Links, and no line holds an em dash.

## Drafts for your edits
### 1. Open questions that name a criterion or story back (findings 1 to 3; the set check also flags STORY-009 and STORY-017)
Each sentence that names back goes; the tags on the criteria already carry the link. STORY-001's block also adds the held-in row for Q10 (section 5). STORY-006 still asks for the feed formats, without naming STORY-002. STORY-009 drops "E3 and E4 follow this story's reading"; both rows already carry `open: OQ1`. STORY-017 drops "The failed-read words are STORY-006 OQ2's", which its held-in row already says.

STORY-001, before:
```text
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given for the refusal, only "refused at once, with the reason". STORY-011 AC2 waits on them too. |
```
After:
```text
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given for the refusal, only "refused at once, with the reason". |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
```

STORY-005, before:
```text
| held in STORY-012 OQ1 | none | PRD-001 Q10, for an outfitter guide's own view (AC1, AC3, AC5, AC6), as Q10's Blocks cell holds "personal calendars on outfitter accounts in the pilot, which wait if not"; a solo guide does not wait |
```
After:
```text
| held in STORY-012 OQ1 | none | PRD-001 Q10, for an outfitter guide's own view, as Q10's Blocks cell holds "personal calendars on outfitter accounts in the pilot, which wait if not"; a solo guide does not wait |
```

STORY-006, before:
```text
| OQ1 | owner call by 2027-03-05 (date: Q3's) | PRD-001 Q3: "How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, and what do the read and its support load cost?" Sam Rivera answers through the engineering lead's estimate (DEC-002-C8). Asked here for how long before a broken feed is reported (and, for STORY-002, the feed formats: the grill record holds “Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.”) |
```
After:
```text
| OQ1 | owner call by 2027-03-05 (date: Q3's) | PRD-001 Q3: "How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, and what do the read and its support load cost?" Sam Rivera answers through the engineering lead's estimate (DEC-002-C8). Asked here for how long before a broken feed is reported (and the feed formats: the grill record holds “Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.”) |
```

STORY-009, before:
```text
| OQ1 | team call (owner: Sam Rivera with the engineering lead, by 2027-01-08) | Rule 10, Scope and D5 say only "the office is reminded after two working days". Counting from the first feed is this story's reading, which the grill record assumes: "Offices look at their undecided departures within two working days of the first feed [A]." Whose working week, from the minute or the day, and does the reminder stop once the list is seen, where no guide has left? E3 and E4 follow this story's reading. |
```
After:
```text
| OQ1 | team call (owner: Sam Rivera with the engineering lead, by 2027-01-08) | Rule 10, Scope and D5 say only "the office is reminded after two working days". Counting from the first feed is this story's reading, which the grill record assumes: "Offices look at their undecided departures within two working days of the first feed [A]." Whose working week, from the minute or the day, and does the reminder stop once the list is seen, where no guide has left? |
```

STORY-017, before:
```text
| OQ2 | owner call by 2027-03-05 (date: Q3's) | Words for the office's message and for D10's points, "the guide's message says the office has been told and that meanwhile the guide can close a departure by hand", are not given. The failed-read words are STORY-006 OQ2's. |
```
After:
```text
| OQ2 | owner call by 2027-03-05 (date: Q3's) | Words for the office's message and for D10's points, "the guide's message says the office has been told and that meanwhile the guide can close a departure by hand", are not given. |
```

### 2. An example outside its criterion's Given (findings 4 and 10)
STORY-007 E4 (a roster time that only meets the departure, which then opens) is retagged to AC3, the removal that lifts the blocks, as the grade suggests; AC5 keeps E3, the overlapping case. No Given is widened.
STORY-017 E2 (the untied feed tied again) gets its own criterion, AC5, from Rule 12's "until the office ties it to a guide again"; AC1's Given stays "a company feed tied to a guide". Row 7 is cited by id, so the Tying a feed line keeps it by id for AC5 and E2 (section 4). One word comes off AC5 ("read again" to "read") to hold STORY-017 at 400.

STORY-007, before:
```text
| E4 | AC5 | E1's feed and a roster busy 13:00 to 14:00 the same day | The guide removes the phone calendar | The departure opens: the roster time only meets it. open: Q2 | PRD-001: Rule 7, Rule 2, Rule 3, D7; illustrative: the times |
```
After:
```text
| E4 | AC3 | E1's feed and a roster busy 13:00 to 14:00 the same day | The guide removes the phone calendar | The departure opens: the roster time only meets it. open: Q2 | PRD-001: Rule 7, Rule 2, Rule 3, D7; illustrative: the times |
```

Then, before:
```text
- AC3, E1, E5: Scope, Remove a feed; Rule 7; Rule 6; Scope, When a feed breaks; open: Q2
```
After:
```text
- AC3, E1, E4, E5: Scope, Remove a feed; Rule 7; Rule 6; Scope, When a feed breaks; Rule 2 and D7 (E4); open: Q2
```

Then, before:
```text
- AC5, E3, E4: Rule 7; Rule 2; Rule 3; open: Q2
```
After:
```text
- AC5, E3: Rule 7; Rule 2; Rule 3; open: Q2
```

Then, before:
```text
| Unit | STORY-007 AC5: another feed still decides the departure | AC5, E3, E4 | E3 opened, or E4 left closed | Other edges (STORY-002) |
```
After:
```text
| Unit | STORY-007 AC5: another feed still decides the departure | AC5, E3 | E3 opened | Other edges (STORY-002) |
```

Then, before:
```text
| Integration | STORY-007 AC3: blocks lift at the next refresh, broken feeds included | AC3, E1, E5 | The departure still closed after the refresh | Q2 (STORY-001 OQ1) |
```
After:
```text
| Integration | STORY-007 AC3: blocks lift at the next refresh, broken feeds included | AC3, E1, E4, E5 | The departure still closed after the refresh | Q2 (STORY-001 OQ1) |
```

STORY-017, before:
(none: a new line)
After:
```text
- [ ] @STORY-017 @AC5 Given a company feed untied as in AC1, When the office ties it to a guide again, Then it is read from the next read. (PRD-001: Rule 12; Who may change it, row 7) open: Q10
```

Then, before:
```text
| E2 | AC1 | E1's feed | The office ties it to guide B | Read again from the next read. open: Q10 | PRD-001: Rule 12, row 7; illustrative: guide B |
```
After:
```text
| E2 | AC5 | E1's feed | The office ties it to guide B | Read again from the next read. open: Q10 | PRD-001: Rule 12, row 7; illustrative: guide B |
```

Then, before:
```text
- AC1, E1, E2, E5: Rule 12; D14; Rule 11; DEC-020 calls 4, 22 and 27; open: OQ1, Q10, Q2
```
After:
```text
- AC1, E1, E5: Rule 12; D14; Rule 11; DEC-020 calls 4, 22 and 27; open: OQ1, Q10, Q2
```

Then, before:
(none: a new line)
After:
```text
- AC5, E2: Rule 12; row 7; open: Q10
```

Then, before:
```text
| Unit | STORY-017 AC1: an untied feed is not read and holds nothing, until tied again | AC1, AC4, E1, E2, E5, E6 | A read after E1, E5 or E6, a busy time kept, a block kept past the next refresh, E2 still unread, or an untied notice for E6 | The words (OQ1); Q2 |
```
After:
```text
| Unit | STORY-017 AC1: an untied feed is not read and holds nothing, until tied again | AC1, AC4, AC5, E1, E2, E5, E6 | A read after E1, E5 or E6, a busy time kept, a block kept past the next refresh, E2 still unread, or an untied notice for E6 | The words (OQ1); Q2 |
```

### 3. "keep open" quoted in full in STORY-010's Scope row (finding 5)
Cut to "..." with "Words: AC3, AC8", as STORY-009 and STORY-014 do.

STORY-010, before:
```text
| Scope, Choose per departure for an outfitter | “On an outfitter account, a busy time on a guide's own feed, or on a company feed the office has tied to that guide, is shown against each departure that guide leads or is named on (PRD-001 D4), and the office chooses, departure by departure, whether it closes the departure (DEC-002-C1). Once a busy time has closed a departure, the office's choice cannot open it while the feed still reads busy (rule 5); the office sees why and is asked to have the guide clear the busy time. A departure the office has not chosen for closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does. The first time any feed on the account is connected, the guide's or the company's, Waypoint shows the office every departure it has not chosen for, so it can mark the shared ones "keep open" before the first read. No feed on the account is read until the office has seen that list, and the office is reminded after two working days (PRD-001 D3, D5). Shared departures the office leaves open are kept by hand, as today.” | first two sentences; Home: STORY-009 |
```
After:
```text
| Scope, Choose per departure for an outfitter | “On an outfitter account, a busy time on a guide's own feed, or on a company feed the office has tied to that guide, is shown against each departure that guide leads or is named on (PRD-001 D4), and the office chooses, departure by departure, whether it closes the departure (DEC-002-C1). Once a busy time has closed a departure, the office's choice cannot open it while the feed still reads busy (rule 5); the office sees why and is asked to have the guide clear the busy time. A departure the office has not chosen for closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does. The first time any feed on the account is connected, the guide's or the company's, Waypoint shows the office every departure it has not chosen for, so it can mark the shared ones "..." before the first read. No feed on the account is read until the office has seen that list, and the office is reminded after two working days (PRD-001 D3, D5). Shared departures the office leaves open are kept by hand, as today.” | first two sentences; Words: AC3, AC8; Home: STORY-009 |
```

### 4. Kept cells outside the contract's three forms (findings 6, 7, 8 and 11; the set check; the sweep)
Each cell now reads `kept: none`, `kept: by id (...)` or `kept: <a part of the same rule> (...)`, in the zero-count bracket form where a story is near 400 words. Where no criterion or example cites the rule, the cell is `kept: none`, not `by id`:
- STORY-011 Rule 7 and Show the read's state: no criterion cites either (AC4 rests on row 6, AC1 on row 6 and Rule 12).
- STORY-013 Rule 12: the grade suggests `by id (AC1)`, but AC1 quotes Rule 11's untying and cites Rule 11 and Rule 7, not Rule 12; nothing in the story cites Rule 12.
- STORY-005 (set check): AC3 cites Show the read's state and says telling the guide is STORY-006 AC3's; it cites nothing of When a feed breaks.
- STORY-007 row 2 (sweep): no criterion cites row 2; the old cell named Rule 7 and Scope, Remove a feed, which are other rules.
Each list names every criterion and example that cites the rule (STORY-011 Rule 10: AC1, AC3, E1, E3; STORY-014 Rule 5's guide words: AC7, AC8, E8, E11; STORY-019 Rule 11: AC4, E10, E11). The sweep adds STORY-001 ("none of the fourth sentence"), STORY-002 (no criteria, and "the quote", which is no part), STORY-004 (a second story in a note), STORY-016 ("its use in E7") and STORY-017 Rule 13 ("cited in AC3...").

STORY-011, before:
```text
| No read before the list | Rule 10 | STORY-009; kept: AC1 |
```
After:
```text
| No read before the list | Rule 10 | STORY-009 (kept: by id, AC1, AC3, E1, E3) |
```

Then, before:
```text
| A feed tied to nobody | Rule 12 | STORY-017; kept: AC1 |
```
After:
```text
| A feed tied to nobody | Rule 12 | STORY-017 (kept: by id, AC1, E1) |
```

Then, before:
```text
| Removing the company feed | Rule 7 | STORY-007 (its AC7); kept: row 6's refusal (AC4) |
```
After:
```text
| Removing the company feed | Rule 7 | STORY-007 (its AC7); kept: none |
```

Then, before:
```text
| The read's state | Scope, Show the read's state, first sentence | STORY-005; kept: row 6's view (AC1) |
```
After:
```text
| The read's state | Scope, Show the read's state, first sentence | STORY-005; kept: none |
```

STORY-013, before:
```text
| Untied company feeds | Rule 12 | STORY-017; kept: Rule 11's untying (AC1) |
| Removing a feed | Rule 7 | STORY-007; kept: "as rule 7 does" (AC1) |
| The reminder itself | Rule 10 | STORY-009; kept: Rule 11's cover (AC3, OQ1) |
```
After:
```text
| Untied company feeds | Rule 12 | STORY-017; kept: none |
| Removing a feed | Rule 7 | STORY-007; kept: by id (AC1, E1) |
| The reminder itself | Rule 10 | STORY-009; kept: by id (AC3, E3) |
```

STORY-014, before:
```text
| The guide's busy words | Rule 5, the guide's words | STORY-003; kept: AC7 |
| The office's busy words | Rule 5, the office's words | STORY-010; kept: AC7 |
```
After:
```text
| The guide's busy words | Rule 5, the guide's words | STORY-003 (kept: the guide's words, AC7, AC8, E8, E11) |
| The office's busy words | Rule 5, the office's words | STORY-010 (kept: the office's words, AC7, E8, E10) |
```

Then, before:
```text
| A departure naming a guide who left | Rule 11 | STORY-013; kept: AC5 |
```
After:
```text
| A departure naming a guide who left | Rule 11 | STORY-013 (kept: by id, AC5, E6) |
```

STORY-019, before:
```text
| A guide leaving | Rule 11 | STORY-013 (kept: by id, E10) |
| Untying a company feed | Rule 12 | STORY-017; kept: none |
```
After:
```text
| A guide leaving | Rule 11 | STORY-013 (kept: by id, AC4, E10, E11) |
| Untying a company feed | Rule 12 | STORY-017 (kept: by id, AC4, E11) |
```

STORY-005, before:
```text
| Telling the guide a feed failed | Scope, When a feed breaks, first and second sentences | STORY-006; kept: AC3's display only |
```
After:
```text
| Telling the guide a feed failed | Scope, When a feed breaks, first and second sentences | STORY-006; kept: none |
```

STORY-001, before:
```text
| Reopening | Scope, Block for a solo guide, fourth sentence | STORY-003; kept: none of the fourth sentence |
```
After:
```text
| Reopening | Scope, Block for a solo guide, fourth sentence | STORY-003; kept: none |
```

STORY-002, before:
```text
| Plain overlap and length | Rule 2, its first and third sentences and its second sentence's first clause | STORY-001; kept: its multi-day clause and fourth to seventh sentences, and the quote |
```
After:
```text
| Plain overlap and length | Rule 2, its first and third sentences and its second sentence's first clause | STORY-001; kept: its multi-day clause and fourth to seventh sentences (AC1 to AC6) |
```

STORY-004, before:
```text
| Overlap edges | Rule 2, its multi-day clause and its fourth to seventh sentences | STORY-002; kept: none; the closing is STORY-001 AC1's |
```
After:
```text
| Overlap edges | Rule 2, its multi-day clause and its fourth to seventh sentences | STORY-002; kept: none |
```

STORY-007, before:
```text
| An outfitter guide's own feed | Who may change it, row 2 | STORY-012; kept: Rule 7 and Scope, Remove a feed for that feed (AC1 to AC3) |
```
After:
```text
| An outfitter guide's own feed | Who may change it, row 2 | STORY-012; kept: none |
```

STORY-016, before:
```text
| Undecided departures | Rule 3, third sentence | STORY-009; kept: its use in E7 |
```
After:
```text
| Undecided departures | Rule 3, third sentence | STORY-009; kept: by id (E7) |
```

STORY-017, before:
```text
| Closing by hand | Rule 13 | STORY-014; kept: cited in AC3 for the guide's message only |
| Tying a feed | Who may change it, row 7 | STORY-011 (kept: by id, E2) |
```
After:
```text
| Closing by hand | Rule 13 | STORY-014; kept: by id (AC3) |
| Tying a feed | Who may change it, row 7 | STORY-011 (kept: by id, AC5, E2) |
```

### 5. Q2 and Q10 tags with no held-in row (finding 9; the set check on STORY-001 and STORY-019)
STORY-017 lists Q2 as held in STORY-001 OQ1. STORY-001 hands the guide's part of Scope, Connect a feed "with its open: Q10" to STORY-012, which part 5 allows for a question listed as held in; it now lists it (shown in section 1's block) and in Links.
STORY-019: the script reads the Q10 inside the quoted Rule 11, which marks the recording clause; AC4 does not rest on that clause. But E10 (an outfitter guide's own feed) and E11 (a company feed tied to one guide) rest on what Q10's Blocks cell holds, as STORY-005 and STORY-017 already tag, so both are tagged Q10 and the story lists it as held in.

STORY-001, before:
```text
- Open question Q2, asked here as OQ1
```
After:
```text
- Open question Q2, asked here as OQ1; Q10, held in STORY-012 OQ1
```

STORY-017, before:
(none: a new line)
After:
```text
| held in STORY-001 OQ1 | none | PRD-001 Q2 |
```

STORY-019, before:
```text
| E10 | AC4 | E3's departures, guide A on an outfitter account, the tentative time in guide A's own feed | The office records that guide A has left | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, Rule 11; illustrative: the account |
| E11 | AC4 | E3's departures, the tentative time in the company feed tied to guide A | Guide A leaves the account, which unties the feed | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, Rules 11 and 12; illustrative: the feed |
```
After:
```text
| E10 | AC4 | E3's departures, guide A on an outfitter account, the tentative time in guide A's own feed | The office records that guide A has left | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1, Q10 | PRD-001: Rule 14, Rule 11; illustrative: the account |
| E11 | AC4 | E3's departures, the tentative time in the company feed tied to guide A | Guide A leaves the account, which unties the feed | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1, Q10 | PRD-001: Rule 14, Rules 11 and 12; illustrative: the feed |
```

Then, before:
(none: a new line)
After:
```text
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
```

Then, before:
```text
- Open questions Q2 and Q3
```
After:
```text
- Open questions Q2, Q3 and Q10
```

Then, before:
```text
- AC4, E6, E10, E11: Rule 14; Rules 7, 11 and 12; open: Q2, STORY-006 OQ1
```
After:
```text
- AC4, E6, E10, E11: Rule 14; Rules 7, 11 and 12; open: Q2, STORY-006 OQ1; E10, E11, open: Q10
```

Then, before:
```text
| Unit | STORY-019 AC4: deletions keep both counts | AC4, E6, E10, E11 | Either count changed | Q2; how each feed marks tentative times (STORY-006 OQ1) |
```
After:
```text
| Unit | STORY-019 AC4: deletions keep both counts | AC4, E6, E10, E11 | Either count changed | Q2; Q10; how each feed marks tentative times (STORY-006 OQ1) |
```

### 6. The sweep: more rows outside their criterion
- STORY-012 E9 (no own feed left) sits under AC6, whose Given was "with their own feed connected". The Given becomes "who connected their own feed", which E8 and E9 both fit; the Then already says the ask goes once the last own feed is removed.
- STORY-015 E2 (a departure closed by hand) sits under AC1, whose Given was "a departure a busy time closed". AC1 now covers both, as its Then and Scope, Travellers see seats, not sync compare them.
- STORY-010 E3 and E4, and STORY-009 E7: busy times that only meet the departure, under criteria whose busy time "overlaps". Each criterion now reads the busy time as read and quotes Rule 2, "if and only if their times overlap", so the closing and the not-closing rows both fit. No word count changes; STORY-010 AC2 already cites Rule 2, and STORY-009 lists it in Links.

STORY-012, before:
```text
- [ ] @STORY-012 @AC6 Given a guide on an outfitter account with their own feed connected, When they open the guide calendar, Then they see the same ask, "while one is connected", and not once their last own feed is removed. (PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5) open: OQ1, STORY-008 OQ1, STORY-008 OQ2
```
After:
```text
- [ ] @STORY-012 @AC6 Given a guide on an outfitter account who connected their own feed, When they open the guide calendar, Then they see the same ask, "while one is connected", and not once their last own feed is removed. (PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5) open: OQ1, STORY-008 OQ1, STORY-008 OQ2
```

STORY-015, before:
```text
- [ ] @STORY-015 @AC1 Given a departure a busy time closed, When a traveller views it, Then its seat shows exactly as a seat closed by hand. (PRD-001: Scope, Travellers see seats, not sync; Who may change it, row 5)
```
After:
```text
- [ ] @STORY-015 @AC1 Given a departure closed by a busy time or by hand, When a traveller views it, Then its seat shows the same either way. (PRD-001: Scope, Travellers see seats, not sync; Who may change it, row 5)
```

STORY-010, before:
```text
- [ ] @STORY-010 @AC2 Given the list seen (STORY-009 AC2) and a departure chosen to close, When a busy time as in AC1 overlaps it, Then it closes. (PRD-001: Rule 3; Rule 2; DEC-020 call 6) open: Q10, STORY-006 OQ1
```
After:
```text
- [ ] @STORY-010 @AC2 Given the list seen (STORY-009 AC2) and a departure chosen to close, When a busy time as in AC1 is read, Then it closes "if and only if their times overlap". (PRD-001: Rule 3; Rule 2; DEC-020 call 6) open: Q10, STORY-006 OQ1
```

STORY-009, before:
```text
- [ ] @STORY-009 @AC5 Given the list seen, When a busy time Rule 3's first sentence applies (Home: STORY-010) overlaps an undecided departure, Then it "closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does". (PRD-001: Scope, Choose per departure for an outfitter, third sentence; Rule 3, third sentence, and its first by id, Home: STORY-010; Rule 2; D1, D3; DEC-020 call 12; source check incomplete: DEC-020 not read) open: Q10
```
After:
```text
- [ ] @STORY-009 @AC5 Given the list seen, When a busy time Rule 3's first sentence applies (Home: STORY-010) is read, Then an undecided departure "closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does", "if and only if their times overlap" (Rule 2). (PRD-001: Scope, Choose per departure for an outfitter, third sentence; Rule 3, third sentence, and its first by id, Home: STORY-010; Rule 2; D1, D3; DEC-020 call 12; source check incomplete: DEC-020 not read) open: Q10
```

### Left as written
- STORY-010, Scope, Show the read's state: `kept: none` with a note that the office's view of a closed departure has no PRD words beyond row 5. The cell takes the first form, and the note names no story or criterion.
- ~~Rows whose Given fits but whose When is another clause of the criterion's Then: STORY-011 E3 (the read after the tie), STORY-012 E6 (a company feed only, no ask) and STORY-013 E9 (the office tries to reopen). Check 16 asks that each Given fit all its rows, and these do.~~ Drafted at your word below, under The three rows.

### The three rows (~~drafts only,~~ at your word of 2026-12-20)
~~Each row now shows its criterion's own When; nothing in `stories/` is changed by these.~~ Applied as Sam Rivera's own edits, 2026-12-20: "Yes to the three rows exactly as drafted, with STORY-012's Must hold and end-to-end lines." Each row now shows its criterion's own When, and STORY-011, STORY-012 and STORY-013 match the tried copy line for line. `factory/runs/RUN-2026-12-20-20/audit.md` holds the self-audit. Tried on a copy of the applied stories: `check-set.mjs` prints "clean", `count-words.mjs` exits 0 (examples and the build brief are not counted).
- STORY-011 E3: the office ties the feed (AC3's When), then the read; E6 to E8 still build on E3's tie.
- STORY-012 E6: guide B connects their own feed (AC5's When) with a company feed already tied and no ask shown; the ask shows, so the company feed did not count. The row now carries the ask's two STORY-008 questions, and the end-to-end test's reject cell follows.
- STORY-013 E9: the leaving is recorded (AC2's When, as E2 and E7 write it, "E1"), then the office tries to reopen.

STORY-011, before:
```text
| E3 | AC3 | E1's feed tied to guide A, who leads the departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; the office has seen its list; busy 10:00 to 11:00 | The next read | The busy time applies to the departure, shown to the office as in STORY-010 AC1; A sees the tie. open: Q10, Q2, STORY-001 OQ3 | PRD-001: row 7, Rule 3, first sentence, Rule 10; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy times |
```
After:
```text
| E3 | AC3 | E1's feed; guide A leads the departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; the office has seen its list; busy 10:00 to 11:00 | The office ties the feed to guide A; the next read | The busy time applies to the departure, shown to the office as in STORY-010 AC1; A sees the tie. open: Q10, Q2, STORY-001 OQ3 | PRD-001: row 7, Rule 3, first sentence, Rule 10; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy times |
```

STORY-012, before:
```text
| E6 | AC5 | Guide B on an outfitter account, with only a company feed tied to guide B | Guide B opens the guide calendar | No ask. open: OQ1 | PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; illustrative: guide B |
```
After:
```text
| E6 | AC5 | Guide B on an outfitter account, a company feed tied to guide B and no ask shown | Guide B connects their own feed | The ask shows: the tied company feed did not count as connected. open: OQ1, STORY-008 OQ1, STORY-008 OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; illustrative: guide B |
```

Then, before:
```text
- AC5, E1, E6: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; open: OQ1, STORY-008 OQ1; AC5, E1, open: STORY-008 OQ2
```
After:
```text
- AC5, E1, E6: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; open: OQ1, STORY-008 OQ1, STORY-008 OQ2
```

Then, before:
```text
| End to end | STORY-012 AC1: a guide on a test outfitter account connects their own calendars and sees the ask, and a tied company feed brings none | AC1, AC5, AC6, E1, E6 to E9 | No feed, a second feed refused, a personal calendar the office connected, an ask for E6 or E9, or none for E1 or E8 | Everything until OQ1 is answered: pending if guides have no login |
```
After:
```text
| End to end | STORY-012 AC1: a guide on a test outfitter account connects their own calendars and sees the ask, and a tied company feed brings none | AC1, AC5, AC6, E1, E6 to E9 | No feed, a second feed refused, a personal calendar the office connected, an ask for E9 or for E6's tie alone, or none for E1, E6 or E8 | Everything until OQ1 is answered: pending if guides have no login |
```

STORY-013, before:
```text
| E9 | AC2 | E2's departure, closed by the leaving, guide A still named | The office tries to reopen it by hand | Stays closed. open: Q10 | PRD-001: Rule 11, row 10; DEC-020 call 33 |
```
After:
```text
| E9 | AC2 | E2's departure, guide A still named | E1; then the office tries to reopen it by hand | Closed by the leaving; the reopen is refused while guide A is named. open: Q10 | PRD-001: Rule 11, row 10; DEC-020 call 33 |
```

## Grade
~~Not graded yet. Due:~~ ~~once your edits are in,~~ ~~a fresh grade of the set in this folder, now that the edits are in.~~ Fail, Red (`grader.md`): no blockers, no majors, ten minors across eight stories, over the set's limit of nine for 19 stories.

## Light applied
~~None yet.~~ Red: class write-workspace-draft is green, but a fail applies Red. All 19 stories carry `graded: fail` and `light: red`, now from this grade.

## What happened
One draft for each of the eleven minors and for the set check's other five items, then a sweep of every kept cell against the contract's three forms and of every example row against its criterion's Given. Two findings get a different fix from the grade's suggestion, each with its reason: STORY-013's Rule 12 cell is `kept: none`, as nothing in the story cites Rule 12, and STORY-019's Q10 flag leads to tagging E10 and E11 rather than to the quoted rule.

## Waiting for you
- ~~Your edits, from the drafts above, or your own wording.~~ Applied as drafted, on your yes.
- ~~The three rows above (STORY-011 E3, STORY-012 E6, STORY-013 E9): your edits, as drafted or in your own wording.~~ Applied as drafted, on your yes.
- ~~STORY-017 AC5, a new criterion for a feed tied again (finding 10), which the grade offered beside widening AC1. Recommended: yes, as drafted. Other: drop E2.~~ Yes, as drafted.
- ~~STORY-009 AC5 and STORY-010 AC2 now read "if and only if their times overlap", so their meet-only rows fit. Recommended: yes, as drafted. Other: leave them, as the rows' Givens fit and check 16 asks no more.~~ Yes, as drafted.
- ~~The fresh grade of the set.~~ Graded: fail.
- ~~After this fail: rework, your own edits again, or switch the stories station off in `factory/line.yaml`? Recommended: your own edits, as each minor is a line edit in one story.~~ Answered 2026-12-20: "Same again: draft a fix for each of the ten and for everything the set check flags, show me each line before and after, and I'll make them my own edits." The drafts are in RUN-2026-12-20-21, applied to nothing yet.
