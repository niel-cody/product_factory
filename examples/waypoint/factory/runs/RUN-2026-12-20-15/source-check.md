---
id: RUN-2026-12-20-15-source-check
type: run
title: Source checks of STORY-015 to STORY-019, and the fixes
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-20-15, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-017-office-names-the-guide.md, context/glossary.md]
updated: 2026-12-20
graded: none
light: green
---

# Source checks of STORY-015 to STORY-019, and the fixes

The last check round, at the end, also covers STORY-009, STORY-011, STORY-013 and STORY-014.

Each list is kept as returned, then the fix for each item. STORY-015 to STORY-018 were in their second round, STORY-019 in its first.

| Story | Check | Fails | Conflicts | Not read |
|---|---|---|---|---|
| STORY-015 | second | 7 | 0 | 0 |
| STORY-016 | second | 7 | 1 | 0 |
| STORY-017 | second | 9 | 0 | 0 |
| STORY-018 | second | 4 | 0 | 0 |
| STORY-019 | first | 16 | 0 | 0 |
| Total | | 43 | 1 | |

The coordinator's message counted 2 fails for STORY-018; its list holds 4, and all 4 are fixed below.

## STORY-015

```text
STORY-015 source check
Fails:
- b · AC3 and E4 cite "Rule 4, second sentence" for "closes to new bookings", but that sentence reads "When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it". The part quote drops the condition "with bookings", and AC3's Given ("a departure a busy time closed") and E4 (E1's departure, no bookings stated) do not carry it. Either add "with bookings" to AC3's Given and E4, or cite the rule that closes a departure with no bookings (Rule 2; Scope, Block for a solo guide) and not Rule 4's second sentence. Fix the Constraints Rule 4 row's "Story's own" cell to match.
- b · AC3's When ("a traveller starts a checkout on it after it closed") and its Then ("no booking is made") let a checkout start. PRD-001 D6 reads "the departure closes to new checkouts", and DEC-007 says the same. The end-to-end test names it "a traveller cannot start a booking". Reword AC3 and E4 in D6's terms, with no new checkout starting, and cite D6 for it. Make the test name match.
- g · Out of scope, "A checkout under way when a read closes", hands "Rule 4, last sentence; D6" to STORY-004 with "kept: none". AC3 rests on D6's "the departure closes to new checkouts" (see above). Name that part of D6 as kept, cited in AC3, and hand off only the rest of D6. Make the same change to Hands off.
- g · Out of scope, "How a solo guide's seat is closed", gives "kept: none" for Rule 2, but E1's Source cites "Rule 2, D1" and calculates the end time from D1 ("09:00 + 4 hours = 13:00"). The Edges line says "no time is judged here". Either remove Rule 2, D1 and the calculation from E1, since E1's Given already says the departure is closed, or name Rule 2's second sentence's first clause and D1 as kept for E1.
- g · Rule 4's first sentence ("A read never cancels, moves or refunds a booking.") and the rest of its second sentence ("and the clash is shown to the guide and, on an outfitter account, the office") are neither kept nor handed off in Out of scope or Hands off. Only the Constraints row's "Home: STORY-004" covers them. Add an Out of scope line for them. STORY-004 holds the guide's part and names STORY-016 for the office's part (STORY-004, Constraints, Rule 4 row), so name both.
- g · Out of scope, "Other viewers of busy times", gives "kept: its last sentence (AC1, AC3)". AC3 does not cite row 5 and does not use "Travellers see the seat as unavailable". Only AC1 and E1 cite it. Change this to (AC1, E1).
- b · E1's Source reads "PRD-001: Scope, Travellers see seats, not sync, row 5". Scope has no row 5. Write "Who may change it, row 5".
Conflicts:
- None.
Not read:
- None. Every cited source was opened: PRD-001 in full, the grill record, DEC-013 (D1), DEC-007 (D6), DEC-002's C4 row, and context/glossary.md. The sibling stories STORY-001, 002, 004, 005 and 010 were opened only to confirm the hand-offs.
Passes: a, c, d, e, f, h
```

Fixes, in the list's order:
1. AC3 and E4 no longer cite Rule 4's second sentence: they cite D6 and quote "the departure closes to new checkouts". AC3 reads "no new checkout starts"; E4 reads "No checkout starts". Rule 4's Constraints row is gone, as nothing here cites it now.
2. The end-to-end test is renamed "a traveller cannot start a checkout on a departure a test calendar closed" and rejects "A checkout started". The Must hold line for AC3 points to D6.
3. Out of scope keeps D6's "the departure closes to new checkouts" (AC3, E4) and hands the rest of D6 and Rule 4's last sentence to STORY-004. The brief's Hands off says the same.
4. E1 no longer cites Rule 2 and D1 or works out an end time: its Given is a departure at 09:00, closed by a busy time. The start and the busy time are marked illustrative.
5. Two new Out of scope lines: Rule 4's first sentence and the guide's part of its second, to STORY-004; the office's part of its second, to STORY-016.
6. Row 5's kept part now reads (AC1, E1).
7. E1's Source reads "Who may change it, row 5".

## STORY-016

```text
STORY-016 source check
Fails:
- c · AC7, E1 (its AC7 tag), Out of scope row 1 ("kept: its first sentence ... for outfitter departures") and the Constraints Rule 4 cell ("first sentence and the outfitter part ..."): Rule 4's first sentence, "A read never cancels, moves or refunds a booking.", already has its home for outfitter departures in STORY-004 AC2 ("a solo guide's or an outfitter's") and E5 (an outfitter departure the office chose to close: "Neither booking is cancelled, moved or refunded"). STORY-004 hands off only "the office's part of its second and third sentences" and "the outfitter guide's part of its second and third sentences", so it keeps the first sentence. AC7 is a second copy. Make AC7 a pointer to STORY-004 AC2 with no words added (or drop it and E1's AC7 tag), and change "kept" in Out of scope row 1 and in the Constraints cell to the outfitter part of the second and third sentences only.
- g · Out of scope row 2 ("Rule 3, second to fourth sentences | STORY-010") and Build brief, Hands off ("STORY-010: Rule 3, second to fourth sentences"): STORY-010 holds Rule 3's "first, second and fourth sentences" and hands off "Rule 3, third sentence" to STORY-009. DEC-020 call 12: "Yes, it lives in STORY-009." STORY-009 keeps "its first and third sentences (AC5, AC7)". The story's own E7 already says "Rule 3, third sentence, Home: STORY-009", so the page contradicts itself. Split the line: second and fourth sentences to STORY-010; third sentence to STORY-009 (DEC-020 call 12). Edges line, "overlap is STORY-010's", has the same gap: overlap on an undecided departure is STORY-009 AC5's. Name both.
- d · AC5, E5, E6, E9: the set of guides on a departure is "every departure that guide leads or is named on" (Rule 3), but AC5 covers only "guide B also named on the departure". E6's departure is "led by guide A" with the busy time on guide C's company feed, and no criterion or row says what guide A, the lead guide whose feed is not the source, sees. DEC-020 call 10 rules only for "guide B, named on the departure", and the story may not stretch it. Add the lead guide to AC5 and E6's Then, and carry what they see as the open question in Conflicts 1, tagged on AC4, AC5 and E6.
- b · E2, Source cell, "D3": PRD-001 D3 is "An outfitter departure the office has not chosen for closes when a busy time lands". E2's departure is "marked 'keep open'", so it is chosen for and D3 covers another topic. Cite Rule 3, second sentence, "A busy time closes a departure only as the office has chosen for that departure.", with Scope, Choose per departure for an outfitter, in place of D3.
- f · E6: "A departure led by guide A ... busy 10:00 to 11:00" gives no date, start or trip length, so "Closed" cannot be checked against the busy time. Copy E1's departure ("E1's departure, led by guide A with guide C also named") or give the values and mark them.
- f · E5: "10:00 to 11:00 not shown" is E1's busy time, and the Source cell marks only "illustrative: guide B". Add "copied: 10:00 to 11:00, from E1".
- h · AC1, AC3, AC4 (and E1, E3, E4, E6): PRD-001 Rule 1, "Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.", limits what the office's and the guide's clash can show. STORY-004 cites it on its clash criteria ("Rule 1, a limit on what the clash shows"); this story is silent. Cite Rule 1 on AC1, AC3 and AC4 and their Must hold lines.
Conflicts:
- A lead guide whose own feed is not the source of the busy time (E6's guide A). Rule 4: "the clash is shown to the guide and, on an outfitter account, the office"; Who may change it, row 5: "Support agents and other guides see only "Busy (connected calendar)" on closed dates." DEC-020 call 10 settles this only for "guide B, named on the departure". Carry both as an open question for the owner, citing Rule 4 and row 5, tagged on AC4, AC5 and E6.
Not read:
- none.
Passes: a, e
```

Fixes, in the list's order:
1. AC7 is dropped, with its tag on E1, its Must hold line and its part in the first unit test, because STORY-004 AC2 holds Rule 4's first sentence. Out of scope and the Rule 4 row now keep only the outfitter part of its second and third sentences, and the kept part lists AC1 to AC6 and E1 to E4 and E6 to E8.
2. Rule 3 is split in Out of scope and in Hands off: its second and fourth sentences go to STORY-010 and its third to STORY-009. The Edges line now names STORY-009 AC5 for an undecided departure.
3. The lead guide whose feed is not the source is held as OQ1 (see the conflict below), tagged on AC4, AC5 and E6. AC5 names it, and E6's Then says what guide A sees is OQ1.
4. E2's Source cites Rule 3's second sentence and Scope, Choose per departure for an outfitter, in place of D3. Links drop D3.
5. E6 copies E1's departure and bookings, and its Source marks them copied.
6. E5's Source adds "copied: 10:00 to 11:00, from E1".
7. Rule 1 is cited on AC1, AC3 and AC4 and their Must hold lines, and quoted in Constraints with its home, STORY-001, as a limit on what the clash shows.
8. Conflict: carried as OQ1, an owner call, quoting Rule 4 and row 5 and naming DEC-020 calls 10 and 24. It goes to Sam Rivera with a recommendation; the story does not choose.

## STORY-017

```text
STORY-017 source check
Fails:
- h · AC1, "the departures it closed reopen at the next refresh, as for a removed feed (STORY-007 AC3)", is silent on three PRD rules that keep a departure closed after untying. Rule 11 is the one route the PRD names for untying ("any company feed tied to them is untied") and goes on "A departure that still names that guide closes to new bookings until the office names another guide". Rule 13 says "only the office reopens a departure closed by hand". Under Rules 2, 3 and 5, a busy time still in another feed keeps the departure closed. STORY-007 holds the last two for removal in AC4 and AC5, not AC3. DEC-020 call 22 accepts "blocks lifting at the next refresh, as Rules 7 and 11 do", not "departures reopen". Reword AC1 to call 22's words, "its blocks lift at the next refresh", and cite Rule 11's second sentence, Rule 13 and Rules 2 and 3 as the closes that stay (or point to STORY-007 AC4 and AC5).
- h · AC1's Given, "a company feed tied to a guide ... When it becomes tied to no guide", is narrower than Rule 12's subject, "A company feed tied to no guide", which also covers a feed the office has connected but not yet tied. STORY-011 hands that case here ("A feed tied to nobody | Rule 12 | STORY-017; kept: none", and its AC1 reads "not read until it is tied (Rule 12, STORY-017)"). In this story no criterion says whether a never-tied feed's office is told "The office is told the feed is untied". Add that case to AC1, or carry it as an open question labelled the story's own reading.
- b · E1 and E5, When "The office unties it": no cited source gives the office an untie action. Rule 12 names nobody who unties. The only PRD route to an untied feed is Rule 11 (a guide leaving). Row 7 gives the office "Tie a company feed to a guide", and this story hands row 7 off with "kept: none". Cite where the PRD gives the office an untie action, or label it the story's own reading of row 7 in E1's and E5's Source cells and in AC1.
- b · E1's Then, "its block lifts at the next refresh", has a Source cell of "PRD-001: Rule 12; illustrative: guide A and the times". Rule 12 says nothing of blocks lifting, and that comes from DEC-020 call 22. Add DEC-020 call 22 to E1's Source.
- b · E4's Then, "Scope's telling and Rule 6's two points (AC3)", cites only "PRD-001: Rule 6, D10". Scope's telling ("that the feed failed and when it was last read") is Scope, When a feed breaks, first sentence, read through DEC-020 call 16, and the third sentence carries the guide's message. Add Scope, When a feed breaks, first and third sentences, and DEC-020 call 16 to E4's Source.
- e · AC1, E1 and E5 (deleting the busy times of an untied feed) carry no open: Q2. D14, cited in AC1, says "holding them is the data Q2 asks the adviser about". DEC-016's check date is "the data protection adviser's answer under PRD-001 Q2, read against rule 12". STORY-007 AC3, which AC1 points to, carries open: Q2. STORY-019 AC4 tags untying with Q2. Add open: Q2 to AC1, E1 and E5, or say why the deletion is not touched by Q2.
- g · The Out of scope row "A broken feed for any guide | Scope, When a feed breaks, first two sentences | STORY-006; kept: the first sentence's telling, for a company feed's guide (AC3)" and the Constraints row for that section ("third sentence; the office's timing is the story's own; Home: STORY-006 for the first two") leave out the second sentence's timing, "How long before the guide is told is set by the engineering estimate (Q3)". AC2 and E3 use that timing for a company feed's guide ("When the time the estimate sets for telling the guide has passed"). STORY-006 AC3's Given is "a guide's own feed", so STORY-006 does not hold the case. Name the second sentence's timing, for a company feed's guide (AC2, E3), as kept in both rows.
- g · OQ2, "No words are given for a broken company feed. Sam Rivera to supply both messages", also asks for the guide's words "that the feed failed and when it was last read", which STORY-006 OQ2 already holds ("held in STORY-006 OQ2 | The words telling the guide the feed failed"). The shared question then lives in two stories, and AC3 and E4 carry both tags. Narrow OQ2 to the office's message and the guide message's two D10 points ("the office has been told", "meanwhile they can close a departure by hand"), and leave the failed-and-last-read words to STORY-006 OQ2.
- c · The Story's so-that clause, "so that I know which guides it no longer protects", promises that the office's notices name the guide. Rule 12 gives only "The office is told the feed is untied", Rule 6 and D10 give only that "the office ... are told", and OQ1 and OQ2 hold the words open. Reword the so-that so it promises no notice content, or carry "names the guide" inside OQ1 and OQ2.
Conflicts:
- none
Not read:
- none
Passes: a, d, f
```

Fixes, in the list's order:
1. AC1 now says its blocks lift at the next refresh, in DEC-020 call 22's words, and that other closes stay, pointing to STORY-007 AC4 and AC5 and to STORY-013 AC2 for Rule 11's second sentence. It no longer says the departures reopen.
2. A new AC4 holds a company feed connected but never tied: it is not read and holds nothing, and it gets no untied notice, labelled the story's own reading. A new E6 tests it.
3. The office's untie action is a PRD gap: the story does not settle it. E1 and E5 now untie by Rule 11's route ("Guide A leaves the account, which unties it"). The new OQ3 asks whether the office may untie a feed by itself, tagged on AC1. It goes to Sam Rivera as an owner question.
4. E1's Source adds DEC-020 call 22 and Rule 11.
5. E4's Source adds Scope, When a feed breaks, first and third sentences, and DEC-020 call 16.
6. open: Q2 added to AC1, E1 and E5 and their Must hold line.
7. Out of scope and the Constraints row for Scope, When a feed breaks, now keep the second sentence's timing for a company feed's guide (AC2, E3) with the first sentence's telling.
8. OQ2 is narrowed to the office's message and D10's two points, quoted. The failed-and-last-read words are left to STORY-006 OQ2.
9. The so-that clause now reads "so that I can tie it again or fix it", which promises no notice content.

## STORY-018

```text
STORY-018 source check
Fails:
- e · AC3, "with no guide logins (Q10), this criterion drops", and First tests, Unit row, Leaves open, "Q10: with no guide logins, AC3 drops": no source says so. Q10 asks only "Do guides on an outfitter account have a login of their own...", and D13's Why speaks to recording, not to the refusal: "If guides on an outfitter account have no login of their own (Q10), only the office can record it." Label the drop the story's own reading in both places.
- e · Build brief, Done, "if guides have no login of their own AC1 and AC3 are dropped as D13's Why says": D13's Why supports dropping AC1 only ("only the office can record it"); it says nothing of another guide's refusal (row 8, AC3). As written the story's reading passes as D13's. Write "AC1 is dropped as D13's Why says, and AC3 by the story's own reading".
- c · Build brief, First tests, End to end row, Must reject, "No message, or one without who recorded it": this second copy of AC2 drops DEC-020 call 11 ("Yes, 'who' names the account."). A message naming the person who holds the login passes it, though AC2 requires "that the outfitter account recorded it". Make it a pointer to AC2, or reject "one that does not say the outfitter account recorded it".
- c · Examples, the paragraph after Edges, "Guide A tells the office they are leaving, and the office records it; guide A gets a message saying so and who recorded it (E2)": it copies E2 again, with Rule 11's unruled "who recorded it" in place of AC2's ruled wording, and adds a Given ("Guide A tells the office they are leaving") that E2 does not have. Cut it to a pointer to E2, or delete it.
Conflicts:
- none
Not read:
- none. Every source the story cites was opened: PRD-001 in full, the grill record, DEC-020 call 11, DEC-015 (D13's root), context/glossary.md. STORY-012 OQ1 (Q10), STORY-001 OQ1 (Q2) and the hand-offs in STORY-012 and STORY-013 were confirmed there.
Passes: a, b, d, f, g, h
```

Fixes, in the list's order:
1. AC3 and the AC3 unit test label the drop with no guide logins "the story's own reading".
2. Done reads "AC1 is dropped as D13's Why says, and AC3 by the story's own reading".
3. The end-to-end test rejects "one that does not say the outfitter account recorded it", matching AC2 and DEC-020 call 11.
4. The worked example is now a pointer to E2 and AC2's message, with no Given of its own.

## STORY-019

```text
STORY-019 source check
Fails:
- b · AC1 and E1, "no time is kept for it" / "no time kept": Rule 14 says the counts hold no times ("keeps two counts for each pilot guide, and no times"; Scope: "the two closure counts in rule 14, which hold no times"), but Rule 1 stores "the start and end of each busy time from a feed". As written, E1's busy 10:00 to 11:00 reads as not stored. Reword to "the count holds no time".
- b · AC4, "its guide leaves": drops Rule 11's condition "When a guide leaves an outfitter account". "its busy times are deleted" also hangs "its" on the tentative time; Rule 14 says "delete the busy times but not these counts". Write "its guide leaves an outfitter account" and "the busy times are deleted".
- b · Constraints, D7 row: the quote is D7's heading ("Busy and tentative times close a departure, all-day ones included; times that only touch do not overlap."), which holds no threshold, yet the own cell says "the threshold". Quote D7's Who and when line: "The pilot counts closures from tentative times that never firmed up; above one in ten, rule 2 is looked at again."
- b · E7, Source cell, "change J": only a run file defines it (the Change log points to RUN-2026-12-20-14), and a run file is not a source. Drop it and cite the Goals note line itself: "A time that moves as it firms up counts the same way".
- b · E7, Then: says only "Second count up by one". The moved time (10:30 to 11:30) still overlaps the 09:00 to 13:00 departure, and Rule 14's first count is "one each time a busy time closes a departure". The row does not say whether the first count also goes up. Rule 14 does not settle this, so state it and label it the story's own reading, or carry it as the story's own open question tagged on E7 and AC3.
- f · E1, "Saturday 13 March 2027" (E2 to E7 and E9 build on it): this date falls before E8's pilot start, 12 May 2027, and before Order 3's build. Rule 14 counts only "During the pilot". Move the departure to a Saturday from 12 May to 23 June 2027, for example Saturday 15 May 2027 (13 March 2027 + 63 days), and keep it marked illustrative.
- f · E8, "The pilot started on 12 May 2027": the Source cell marks this value neither copied nor illustrative. D8 gives it only as a latest date ("The pilot starts by 12 May 2027 at the latest"). Mark it "copied: D8's latest start" or illustrative.
- e · AC5, AC6, AC7, E8, E9 and their Must hold lines carry no open: Q2. Q2 asks about "counts of the departures they closed (rule 14)", and the Risks register row says the adviser's answer blocks "rules 1, 7 and 14" and that "any rule it changes is changed". AC1 to AC4 carry Q2 on the same rule. Add open: Q2.
- e · AC4, E6 and Must hold line "AC4, E6": no STORY-002 OQ1 tag. AC4's Given is "a tentative time", and Rule 14's "a tentative time deleted that way is not counted as never firmed up" depends on the tentative mark, as AC2 and AC3 do. Q3 asks "whether each kind of feed marks tentative times in a form the read can use". Add the tag.
- e · Build brief, First tests: the two AC3 rows and the AC4 row say "Leaves open: nothing", but AC3 carries open: Q2, STORY-002 OQ1 and AC4 carries open: Q2. The AC2 row names only STORY-002 OQ1, although AC1 and AC2 carry Q2. Name each open question in Leaves open.
- d · AC4 names three deletions (feed removed, guide leaves, company feed untied), but only removal (E6) has an example row. The AC4 test row says "rules 7, 11 and 12 each tried", and Test data says tests take their data "from the examples table". Add a row for a guide leaving an outfitter account (Rule 11) and one for untying a company feed (Rule 12).
- h · The tentative row's note in Goals and success metrics says: "closures from tentative times deleted under rules 7, 11 and 12, or still tentative at week six, count only in the whole, so it can also read low." The story covers the deletions but says nothing about a time still tentative at week six. That changes what AC3 and the AC5 export hold. Add a criterion or an AC3 row that quotes the note: still tentative when the week-six export is taken, so the second count stays unchanged.
- g · Out of scope, "What a busy time closes | Rule 2 | STORY-002": for an outfitter pilot guide, Rule 3 decides the closure: "A busy time closes a departure only as the office has chosen for that departure". AC1's count depends on that. Rule 3 is not cited in the story, its Links or its hand-offs. Add Rule 3 to this line with the story that is its home.
- g · Out of scope, "Reading the share at week six | ... | not planned: ...": "not planned" is a stop, and the line names no part kept, though AC5 keeps the route. Write "kept: the counts and their one-off week-six export (AC5, DEC-020 call 25)", and say the reading goes to Sam Rivera outside the build, quoting the Read by cell.
- c · Open questions, second row, "whether each kind of feed marks tentative times usably": this second copy rewords Q3's "whether each kind of feed marks tentative times in a form the read can use". Quote Q3 whole, or make the row a pointer to STORY-002 OQ1 with no words of its own.
- b · Build brief Terms, "Never firmed up: the story's own short name for Rule 14's second count": the words are Rule 14's own ("the closures from tentative times that never firmed up"). Cite Rule 14 and drop "the story's own".
Conflicts:
- none
Not read:
- none
Passes: a
```

Fixes, in the list's order:
1. AC1 and E1 read "the count holds no time".
2. AC4 reads "its guide leaves an outfitter account", and its Then quotes Rule 14: those "delete the busy times but not these counts".
3. The D7 row now quotes D7's Who and when line, which holds the threshold.
4. E7's Source drops the run file's "change J" and cites Goals and success metrics, the note on the tentative row, which Constraints now quotes whole.
5. Whether the first count rises for a moved tentative time is a PRD gap: it is carried as OQ1 (an owner call), tagged on AC3 and E7, and goes to Sam Rivera with a recommendation.
6. E1's departure moves to Saturday 15 May 2027, inside the pilot, and stays illustrative. The rows built on it follow.
7. E8's pilot start is marked "copied: D8's latest start".
8. open: Q2 added to AC5, AC6, AC7, E8 and E9 and their Must hold lines.
9. STORY-002 OQ1 added to AC4, E6 and the AC4 Must hold line.
10. Each first test now names the open questions its criteria carry under Leaves open.
11. New rows E10 (a guide leaves an outfitter account, Rule 11) and E11 (the tied company feed is untied as the guide leaves, Rule 12) test AC4.
12. A new AC8 and E12 hold a time still tentative when the week-six export is taken: it stays out of the second count, which "count only in the whole". Constraints quotes the Goals note.
13. Out of scope hands Rule 3 on: its first, second and fourth sentences to STORY-010, its third to STORY-009. Links add Rule 3.
14. The week-six read line keeps "the counts and their one-off export (AC5, AC6, E8)" and sends the read to Sam Rivera outside the build, quoting the Read by cell.
15. The held-in row for STORY-002 OQ1 is now a pointer, "PRD-001 Q3", with no words of its own.
16. Terms: "Never firmed up" now cites Rule 14's words and drops "the story's own".

## Rulings after the checks
Sam Rivera answered the three questions this run held and STORY-017 AC4's own reading on 2026-12-20; each is DEC-020 call 26 to 29, and the STORY-011 OQ1 refusal words are call 30. Each story now cites the call and quotes his words in Constraints:
- STORY-016: OQ1 removed; AC5 and E6 give a lead guide whose feed is not the source what any guide sees (call 26).
- STORY-017: OQ3 removed; AC1, E1 and E5 cite call 27 (no separate untie action); AC4 and E6 cite call 29 in place of "the story's own reading".
- STORY-019: OQ1 removed; AC1 quotes call 28 and E7 now gives the first count up by one, tagged AC1 and AC3.
- STORY-011: OQ1 removed; AC6 and E6 give the refusal words (call 30).

These changes apply rulings, so under step 6 they need no new check of their own; the set's grade reads each changed line against DEC-020. One change in STORY-011 is not a ruling: its Done line repeated its opening words ("Every test named above passes ... hold, and Every test named above passes ..." and "Then the hand-off note.. Then the hand-off note."), and is mended to say each once. Under step 6 that makes STORY-011 due a fresh check.

## Plan
- No "story fails contract" line: every item on the five lists is fixed in the story, or held as an open question where the PRD leaves a gap (STORY-016 OQ1, STORY-017 OQ3, STORY-019 OQ1), as source-check.md, Clashes stay open, asks. ~~Held open for Sam Rivera.~~ All three ruled, DEC-020 calls 26 to 28.
- ~~Due: the second check of STORY-019, by a fresh checker seeing only the story, `prds/PRD-001-guide-calendar-sync.md`, `prds/PRD-001-grill.md`, `decisions/DEC-020-prd-001-story-rulings.md`, `context/glossary.md`, and sibling stories only to confirm a hand-off or home the story names.~~ Done: see Last check round, below.
- Under step 6 as updated, a story changed after its last check for any reason but applying a ruling gets a fresh check. After RUN-2026-12-20-10's third round, three stories changed for more than a ruling: STORY-009 (OQ1's label now names an owner and date, from Sam Rivera's answer, which is no decision-file ruling), STORY-013 (AC5's Given and a new E8) and STORY-014 (E8's Given). ~~Each is due a fresh check on the same terms, and so is STORY-011, for its mended Done line (Rulings after the checks, above).~~ Done: each had its fresh check in the last round, below.
- STORY-015 to STORY-018 have had their second check; these fixes are not checked again unless the coordinator asks.

## Last check round: STORY-009, STORY-011, STORY-013, STORY-014 and STORY-019

Five checks came back on 2026-12-20: the second check of STORY-019, and a third check of each of STORY-009, STORY-011, STORY-013 and STORY-014 (their first two are in RUN-2026-12-20-10's source-check.md). The coordinator's note makes this the last check round for these five; the set's grade comes next. Each list is copied below as the checker returned it, then the fix for each item.

| Story | Check | Fails | Conflicts | Not read |
|---|---|---|---|---|
| STORY-009 | third | 9 | 0 | 1 |
| STORY-011 | third | 10 | 1 | 0 |
| STORY-013 | third | 8 | 1 | 0 |
| STORY-014 | third | 11 | 1 | 0 |
| STORY-019 | second | 3 | 0 | 0 |
| Total | | 41 | 3 | 1 |

The coordinator's message counted 10 fails for STORY-014; its list holds 11, and all 11 are fixed below. Every fail on the five lists is fixed in the story. The three conflicts are carried as open questions for Sam Rivera, quoting both sides, and settled in no story. The one item not read is in the Plan.

Two rules of source-check.md shaped these fixes. A fix that moves a rule's home sweeps every story's Out of scope, Constraints and Hands off for that rule in the same pass (see The sweep, below). A story applies a ruling only to the case its question names, and labels a wider use as its own reading: DEC-020 call 18 now applies in STORY-013 AC5 only where the departure also names another guide, call 19 in STORY-014 only to closing by hand, and STORY-014 AC8 labels its use of call 20 for a guide not on the departure as its own reading. Call 23 is cited in neither STORY-013 nor STORY-014; its two halves are STORY-011 OQ1. Call 21 is not cited in STORY-011, as its question names a clash.

### STORY-009

```text
STORY-009 source check
Fails:
- c · Rule 3, first sentence, has two homes. Out of scope row 3 and the Constraints row for Rule 3 say "kept: its first and third sentences (AC5, AC7)", but the build brief's Hands off says "STORY-010: ... Rule 3, first, second and fourth sentences". STORY-010's Constraints keep "first, second and fourth sentences" and STORY-013 names Rule 3 "Home: STORY-010", so AC5's quote of the first sentence ("a busy time on a guide's own feed, or on a company feed tied to that guide" ... "that guide leads or is named on") is a second copy. Keep only the third sentence. Make AC5 cite Rule 3's first sentence by id as STORY-010's and add no words to it. Then make Out of scope row 3 and the Constraints row match Hands off.
- g · Constraints, Scope Block for a solo guide row: "fourth sentence (AC7); Home: STORY-001". STORY-001 does not hold it. Its Out of scope reads "Reopening | Scope, Block for a solo guide, fourth sentence | STORY-003; kept: none of the fourth sentence", and its Hands off reads "STORY-003: Scope, Block for a solo guide, fourth sentence". Name the right home and say what AC7 keeps (the undecided outfitter departure). This check did not open STORY-003, so whether STORY-003 quotes the sentence is unconfirmed.
- b · AC7 rewords Scope, Block for a solo guide, fourth sentence. The source reads "the departure opens again at the next read, unless the guide closed it by hand". AC7 reads "opens at the next read that works". The words "that works" come from Rule 6 ("nothing it blocked reopens until a read works again"), which the AC does not cite. AC7 also drops "unless the guide closed it by hand" and puts its own Given, "only a busy time closed", in its place. On an outfitter account, closing by hand is Rule 13's ("a guide named on a departure may close it by hand ... only the office reopens a departure closed by hand", open: Q10), which the AC does not cite either. Quote the sentence whole, cite Rule 6 and Rule 13 for what they add, or label the reading the story's own.
- b · AC5 cites D3 and Scope, Choose per departure for an outfitter, whose third sentence the story keeps (Out of scope row 1: "kept: its third to fifth sentences (AC1, AC2, AC4, AC5)"). Both say the departure "closes when a busy time lands and stays closed while the feed reads busy". AC5 quotes only Rule 3's shorter "closes ... as a solo guide's does", and no AC, row or pointer carries "stays closed while the feed reads busy" for an undecided departure. Add the clause to AC5, or point it to Rule 5's home.
- h · Rule 4 is not cited anywhere in the story, yet it changes AC5's result when the departure has bookings: "When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office." Scope, Block for a solo guide, third sentence, also says "Seats already sold stay sold." AC5 and E6 close an undecided departure without saying what happens to its bookings, and no Out of scope line hands Rule 4 off. Add an Out of scope line that cites Rule 4 (and Scope, Tell the guide of a clash) and names the story that holds the office's part.
- e · Missing Q10 tags on AC2, AC4 and AC6, while their rows carry `open: Q10`: AC2's rows E2, E5 and E9, AC4's rows E3 and E4, and AC6's rows E1 and E5. The Must hold lines for AC2, AC4 and AC6 also lack it, and the First tests row for AC2 says "Leaves open: nothing". Either tag the three ACs, their Must hold lines and tests with Q10, or remove the tag from the rows and say why Q10 does not touch them.
- b · AC6 drops a condition. The Goals row reads "Working days from the first feed connected on a pilot outfitter account to the office seeing its undecided departures", and D5 reads "the pilot records how long offices take". AC6 records "each time" on every outfitter account. Restore "on a pilot outfitter account", or label the wider recording as the story's own.
- c · First tests, Integration row for AC1, has "shown again" under Must reject. No source says the list is shown only once. Scope says "The first time any feed on the account is connected ... Waypoint shows the office every departure it has not chosen for". Rule 11, third sentence, says "The office's list shows it as closed for that reason, and the reminder after two working days covers it too", which is a list still shown after the first connect (STORY-013 AC2). So the test narrows AC1. Drop "shown again", or label it the story's own reading and carry it as an open question.
- f · Rows labelled with the wrong source kind. E2 and E9 mark "illustrative: the day", but Thursday is copied from E1. E8 marks "illustrative: the times", but 10:00 to 11:00 is copied from E6. E3 marks "illustrative: the time", but its own calculation takes 10:00 from E1. Relabel each as copied (or calculated), naming the row it comes from.
Conflicts:
- None found between the PRD, the grill record, DEC-004, DEC-006, DEC-008, DEC-013 and the glossary on this story's ACs. The difference between G3 ("When the office first connects the feed") and D5 ("when any feed is first connected") is settled by D5, as the grill's edit note records.
Not read:
- decisions/DEC-020-prd-001-story-rulings.md. This story does not cite it, so it was not opened. Sibling STORY-010 to STORY-013 cite its calls (for example "DEC-020 call 8"). No check was made on whether any call rules on AC1 to AC7 or OQ1. Nothing in this story depends on it as written.
Passes: a, d
```

Fixes, in the list's order:
1. AC5 cites Rule 3's first sentence by id as STORY-010's ("Home: STORY-010") and quotes none of its words; the story keeps only the third sentence. Out of scope reads "Rule 3, first, second and fourth sentences | STORY-010; kept: none, AC5 cites the first", and the Constraints row's own cell reads "third sentence (AC5, AC7; DEC-020 call 12); the rest: STORY-010", matching Hands off.
2. The Scope, Block for a solo guide row now reads "fourth sentence (AC7); Home: STORY-003", and Hands off adds STORY-003. STORY-003's Constraints quote the sentence and keep it (confirmed at that row only). What AC7 keeps is its use for an undecided outfitter departure.
3. AC7 quotes the fourth sentence whole, "the departure opens again at the next read, unless the guide closed it by hand", and cites Rule 6 for "a failed read reopens nothing" and Rule 13 for "only the office reopens an outfitter hand close". Constraints quote Rule 6 (home STORY-006) and Rule 13 (home STORY-014), and Hands off names both.
4. AC5's Then quotes Scope, Choose per departure for an outfitter: it "closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does".
5. A new Out of scope row hands Rule 4, Scope, Tell the guide of a clash, and Scope, Block for a solo guide, third sentence, to STORY-004 (the guide's part) and STORY-016 (the office's part), kept: none. Hands off names both.
6. AC2, AC4 and AC6 carry open: Q10, as do their Must hold lines, and the AC2 unit test leaves Q10 open.
7. AC6's Given reads "on a pilot outfitter account", quoting the Goals row.
8. The Integration test's Must reject drops "shown again".
9. E2 and E9 read "copied: Thursday, from E1"; E3 "copied: 10:00, from E1"; E8 "copied: 10:00 to 11:00, from E6".
Not read: DEC-020 was not opened because the story did not cite it. This round's fixes 1 and 3 add DEC-020 call 12 (Rule 3's third sentence lives in STORY-009) to AC5, AC7 and a Constraints row, so those criteria now rest on a source this check did not read. AC5, AC7, E6, E7 and E8 and their Must hold lines are marked "source check incomplete: DEC-020 not read". See the Plan.

### STORY-011

```text
STORY-011 source check
Fails:
- b · AC1 (and E1) part-quotes row 6's middle cell. The cell reads "the guides on the account: that the company feed is connected and when it was last read"; AC1 keeps only "see that it is connected". STORY-005's out-of-scope row hands this cell here ("Guides' view of the company feed | Who may change it, row 6, middle cell | STORY-011; kept: none"), so "when it was last read" now has no home. This story's own out-of-scope row also claims "kept: row 6's view for the guides (AC1)". Add the last-read half to AC1 and E1, citing DEC-020 call 16 for what "when it was last read" means, and tag it.
- b · AC1 applies Rule 12 to a feed that has never been tied. Rule 12 reads "until the office ties it to a guide again. The office is told the feed is untied", which describes a feed that was tied once. The never-tied reading (not read, nothing held, no untied notice) comes from DEC-020 call 29, "Keep it as written" on STORY-017 AC4, which this story does not cite. Cite call 29 in AC1, in E1 and in Constraints, or label the reading as the story's own.
- b · AC3's Given drops Rule 10's condition. As written, tying the feed means "its busy times apply" even before the office has seen its list, but Rule 10 says "no feed is read until the office has seen the list of departures it has not chosen for". E3 has the condition ("the office has seen its list") and AC3 does not. Add it to AC3's Given and add Rule 10 to AC3's citation.
- h · The "apply" in AC3 and E3 cannot be observed, and the lines that make it observable are not cited. Scope, Choose per departure for an outfitter, first sentence: a company feed's busy time "is shown against each departure that guide leads or is named on". Row 5 says who sees it: "the outfitter account, for its guides' feeds against its departures"; "other guides see only "Busy (connected calendar)"". DEC-020 call 21 covers what the tied guide sees. Cite these lines and say in the Then who sees what. Right now the end-to-end test's "busy time missing" has no defined place to look.
- b · D4 is cited by AC1, AC3, AC6, E6 and E7 but never quoted. Its condition is "If a pilot outfitter's booking system cannot publish a feed per guide, its company feed waits; asked under Q10" (D4, Who and when; DEC-005). That condition, together with Q10's Blocks cell ("a pilot outfitter's company feed, which waits if its system cannot publish per guide (PRD-001 D4)"), is the only source for open: Q10 on the office-facing AC2, AC3 and AC6, because DEC-020 call 7 covers only "the guide-facing parts of rows 6 and 7". Add a D4 row to Constraints, quoted whole.
- e · AC6 and E7 say only "the tie moves". No source says what happens to guide A's departures that the moved feed's busy times had closed. DEC-020 call 27 says a feed "is untied only by Rule 11, a tie moves by call 23", so a move is not an untie, and neither Rule 12's deletion nor call 22's "blocks lifting at the next refresh" applies. Add an OQ for the owner and tag AC6 and E7 with it.
- e · open: STORY-001 OQ3 is tagged only on AC1 and AC3 (and E1 and E3). The Value row's kill ("cut the scope back to what the five guides did connect") reaches every criterion on connecting the company feed. That includes AC2's refusal, which is the same connect step as AC1. STORY-001 OQ3 itself says the kill "may cut back what this story builds". Tag AC2 and E2 (and AC4 to AC6 if the cut would remove them), or say on the page why the kill cannot touch them.
- g · Out of scope, rows 1 and 4, say "kept: none" for Rule 10 and Rule 12. Constraints, under Story's own, gives "no read before the list (AC1)" and "not read while untied (AC1)", and AC1 carries both. Make the two tables agree: kept, AC1's pointer.
- c · The Build brief's Done line, "Q10's answer is in the tags of AC1 to AC5, Q2's in theirs", drifts from the tags. AC6, E6 and E7 also carry open: Q10. Q2 is on AC1 and AC3 only, not on AC2, AC4 or AC5. Replace it with a pointer: every open tag in the criteria and examples is cleared.
- g · The end-to-end test in First tests protects AC1, but its Must reject leaves out the guides not being shown the feed connected, and a read before the tie or before the list. Leaves open names STORY-017 for untied feeds, and STORY-017 AC4 does hold that test (confirmed). It names no home for "no read before the list", which STORY-009 AC2 holds (confirmed), and it leaves out STORY-001 OQ3, which AC1 and AC3 carry. Name STORY-009 AC2 and add STORY-001 OQ3.
Conflicts:
- The two halves of DEC-020 call 23 clash when a tied feed is moved to a guide who already has a company feed. "refusing a second company feed tied to a guide who already has one" says refuse. "Tying an already-tied feed to another guide moves the tie" says move. Neither call 23, call 30 nor D4 settles which wins. E7's Given leaves guide B with no feed, so the story never meets the case. Carry it as an open question for the owner, quote both halves, and tag AC6, E6 and E7.
Not read:
- none. Every cited source was opened: PRD-001 in full, the grill record, DEC-020, DEC-005 (D4's root) and the glossary. Hand-offs were confirmed in STORY-001 (OQ1 to OQ3), STORY-005, STORY-007 AC7, STORY-009 (AC2 and Rule 3's third sentence), STORY-010 (Rule 3's second and fourth sentences), STORY-012 (OQ1, and the guide's part of Connect a feed), STORY-013 AC1 and STORY-017 (Rule 12, Rule 6's third and fourth sentences, AC4).
Passes: a, d, f
```

Fixes, in the list's order:
1. AC1 quotes row 6's middle cell, "that the company feed is connected and when it was last read", and cites DEC-020 call 16; E1 reads "A and B see it connected and not yet read". A Constraints row quotes call 16 with the recommendation it accepted.
2. AC1 and E1 cite DEC-020 call 29 for a feed never tied ("it is not read until tied", home STORY-017 AC4), and a Constraints row quotes it.
3. AC3's Given reads "the list seen (Rule 10)", and AC3 cites Rule 10.
4. AC3's Then says who sees what: the busy times apply to every departure "that guide leads or is named on" and are "shown against" each for the office, and the guide sees the tie. AC3 cites rows 5 and 7, Scope, Choose per departure for an outfitter, first sentence, and Rule 3's first sentence by id (home STORY-010); Constraints quote row 5 and the Scope line. E3 and the end-to-end test look at the office's view of guide A's departure. DEC-020 call 21 is not cited: its question names a clash (STORY-016 OQ2), and a ruling applies only to the case its question names.
5. A D4 row in Constraints quotes D4's heading and its Who and when line whole; its own cell reads "Q10's wait (AC1 to AC3, AC6)".
6. New OQ2, an owner call: when a tie moves (E7), what happens to guide A's departures its busy times closed? It quotes call 27's "untied only through rule 11". Tagged on AC6 and E7. Brought to Sam Rivera with a recommendation; settled in no story.
7. STORY-001 OQ3 is tagged on AC2, AC4, AC5 and AC6 and on E2 and E4 to E7, as the Value row's kill reaches every connect step.
8. The Out of scope rows for Rule 10 and Rule 12 read "kept: AC1's pointer", matching Constraints.
9. Done reads "every open tag in the criteria and examples is cleared".
10. The end-to-end test's Must reject adds the guides not shown the feed connected and a read before the tie or before the list; Leaves open names STORY-009 AC2 and STORY-001 OQ3.
Conflict: carried as OQ1, an owner call, quoting both halves of DEC-020 call 23, "refusing a second company feed tied to a guide who already has one" and "Tying an already-tied feed to another guide moves the tie". Tagged on AC6, E6 and E7. Brought to Sam Rivera with a recommendation; settled in no story.

### STORY-013

```text
STORY-013 source check
Fails:
- b · AC5, E8 and the Constraints row for DEC-020 call 18. Call 18 answers one question only: "Guide A leaves, and the departure also names guide B (call 8): what lifts the closure?" AC5's Given drops that condition ("Given a departure closed because guide A left"), so its "the office takes guide A off" branch now also lifts the closure on a departure that names guide A only and is left with no guide. For that case Rule 11 still reads "closes to new bookings until the office names another guide", and D12's Why reads "a departure with no guide should not sell". Scope AC5's take-off branch to a departure that also names another guide, as call 18's question does, and quote that question in the call 18 Constraints row ("answering ..."), as the call 8 row already does.
- c · AC2's Then, "it closes to new bookings until the office names another guide", is a second copy of what lifts the closure, and it disagrees with AC5 and E8: in E8 the office takes guide A off, names no one, and the departure opens. Cut AC2's "until" clause to a pointer to AC5 (Rule 11; DEC-020 call 18), never a third wording.
- c · E5, When: "The office names guide B" does not say guide B replaces guide A. Under E7 (AC2, DEC-020 call 8) a departure that names guides A and B stays closed, so if guide B is added and guide A stays named, E5's "Open again" contradicts E7. Write it as "names guide B in place of guide A", matching call 18's "no longer named".
- c · E1, Then: "the block lifts at the next refresh". Under Rule 3, first sentence, guide A's busy time applies only to departures guide A "leads or is named on", and E2 shows E1's When closing every departure that still names guide A (AC2). So the departure in E1 does not reopen. As the row reads, a tester will expect it back on sale. Add "the departure stays closed under AC2 (E2)" to E1's Then, or name in E1 a departure that guide A no longer leads.
- g · Build brief, Hands off: "STORY-010: Rule 3, second to fourth sentences" gives away the third sentence. Out of scope and Constraints give the third sentence to STORY-009, which is where DEC-020 call 12 puts it ("Yes, it lives in STORY-009."). Opened, STORY-010's Constraints keep "first, second and fourth sentences", not the third. Change the line to "second and fourth sentences" and add "STORY-009: Rule 3, third sentence".
- g · Constraints, Rule 3 row: "first sentence (AC5)" claims Rule 3's first sentence as this story's own. Opened, STORY-010's Constraints keep "first, second and fourth sentences" and STORY-009's keep "first and third sentences (AC5, AC7)". Out of scope also leaves the first sentence with no row. Make AC5's use of Rule 3 a pointer to its home and give the first sentence an Out of scope row that names where it went, with "kept: none".
- e · OQ1, second half: "is Rule 11's reminder Rule 10's?" Rule 11 says "the reminder after two working days covers it too", and D12 says "the reminder after two working days covers it". With "the" and "too", the PRD names one existing reminder, so it answers this half, and the story's own reading agrees with it. Drop that half, or quote both lines and say what they leave unsettled. Keep the start question ("When do a leaving's two working days start"), which no source answers. AC3, E3 and the First tests row keep the OQ1 tag either way.
- e · AC4 and E4 carry "open: Q10", but row 9 has no `open:` marker, and Q10's Blocks cell names "Rows 2, 8 and 10 of who may change it and rules 11 and 13", not row 9. DEC-020 call 7 shows that tying a row Q10 does not name to Q10 needs a ruling. The support for the tag is in D15's root decision, DEC-017, whose check date reads "whether their guides have logins, which decides who meets the refusal". The story does not cite it. Cite DEC-017's check date on AC4, or label the tag as the story's own reading.
Conflicts:
- Who may change it, row 10 ("Close or reopen an outfitter departure by hand / ... reopen: the outfitter account only, by whoever holds its login (PRD-001 D16; open: Q10)") against Rule 11 ("closes to new bookings until the office names another guide"). Does row 10 let the office reopen a departure closed by a leaving, by hand, while guide A is still named? Rule 11 and D12 give one way out of the closure; row 10 gives the office a general reopen by hand. The story cites row 10 only for "named" (E7, Terms) and says nothing on this point (check h). Carry it as an open question for the owner, quoting both sides, and tag AC2, AC5, E2, E7 and E8 with it.
Not read:
- none. Every source the story cites, the PRD in full, the grill record, DEC-020, the glossary, and the root decisions behind D12 and D15 (DEC-014, DEC-017) were read. I opened the sibling stories STORY-001, 002, 007, 009, 010, 012, 017, 018 and 019 only at the hand-off and held-question lines they name. Each holds what the story claims, except the STORY-010 lines above.
Passes: a, d, f
```

Fixes, in the list's order:
1. AC5's When reads "the office names a guide in place of A, or takes A off one also naming another guide", the case call 18's question names. The call 18 Constraints row quotes its question, "Guide A leaves, and the departure also names guide B (call 8): what lifts the closure?". On a departure that names guide A only, the closure lifts only when the office names another guide, as Rule 11 reads.
2. AC2's "until" clause is cut to a pointer: "AC5 says what lifts it".
3. E5's When reads "The office names guide B in place of guide A".
4. E1's Then adds "but the departure stays closed under AC2 while it names guide A (E2)".
5. Hands off reads "STORY-010: Rule 3, first, second and fourth sentences" and adds "STORY-009: Rule 3, third sentence". The first sentence stays with STORY-010, which keeps it (see fix 6).
6. AC5 cites Rule 3's first sentence by id, home STORY-010. The Constraints row reads "first sentence, cited by id (AC5); Home: STORY-010; third: STORY-009", and Out of scope reads "Rule 3, first, second and fourth sentences | STORY-010; kept: none".
7. OQ1 keeps only the start question, "When do a leaving's two working days start?"; the reminder half is dropped, as Rule 11's "the reminder after two working days covers it too" answers it. AC3, E3 and the first test keep the tag.
8. AC4 cites DEC-017's Check date, quoted in a new Constraints row ("whether their guides have logins, which decides who meets the refusal"); DEC-017 is added to the sources and Links.
Conflict: carried as OQ2, an owner call, quoting row 10's "reopen: the outfitter account only, by whoever holds its login" and Rule 11's "until the office names another guide". Tagged on AC2, AC5, E2, E7 and E8. Brought to Sam Rivera with a recommendation; settled in no story.

### STORY-014

```text
STORY-014 source check
Fails:
- a · AC8, E8 and E10 show Rule 5's words on screen ("each sees their Rule 5 words", "Refused with the office's Rule 5 words") but never quote them, and the Rule 5 Constraints row elides both ("The guide sees: "..." The office sees: "...""). Quote in full, with Rule 5 as the line, the guide's "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." and the office's "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." Keep STORY-003 and STORY-010 as the homes.
- a · E9 uses the PRD label "keep open", which comes from Scope, Choose per departure for an outfitter ("so it can mark the shared ones "keep open" before the first read"). E9's source cell cites Rule 3, row 3 and Rule 5, and none of them has the label. Cite Scope, Choose per departure for an outfitter, and add it to Links.
- b · AC2, AC5, AC6, AC7, AC8 and AC9 drop Rule 13's condition "On an outfitter account": their Givens say only "a hand close" or "a departure closed by hand". AC5 as written ("stays closed until the office reopens it") also covers a solo guide's hand close, where Scope, Block for a solo guide, fourth sentence, and DEC-020 calls 2 and 15 have the guide reopen it. Put "outfitter departure" in each Given, as AC1 and AC4 do.
- b · Build brief Terms, "Named on a departure: leading counts as named (DEC-020 call 19)", and the Out of scope row for row 9 ("kept: "named on" (Terms, DEC-020 call 19)") stretch call 19 beyond its question. Call 19 answers only "May a guide who leads an outfitter departure but is not named on it close it by hand?", with "a lead guide may close by hand". Through the Term the lead guide also gets row 10's view right ("the guides named on the departure") in AC7, and is counted as "on it" in AC8. Limit the Term to closing by hand, as call 19 gives it, or label the wider reading as the story's own.
- b · AC6 and E6 set the bar as "no departed guide on it" and cite Rule 11. Rule 11 reads "closes to new bookings until the office names another guide". "No longer named" is DEC-020 call 18 ("it lifts once guide A is no longer named, whether the office takes A off or names another guide"), and the story does not cite call 18. Cite call 18, or point to STORY-013 AC5, which holds it.
- b · E10's "once the read that works finds it gone" is Rule 14's wording ("When a read that works finds a time still marked tentative gone from the feed or shown free, whichever comes first, ... that is the read at which rule 5 stops holding it as busy"). The row cites only Rule 5, Rule 13 and call 9, and Rule 5 says only "until it leaves the feed or a read shows it free". Cite Rule 14, third sentence, or use Rule 5's words.
- c · The Constraints row for Rule 13 gives "Story's own: none", but AC1, E1 and E4 label "closes to new bookings" as "the story's own reading" of Rule 13. Record that reading in the row's Story's own cell.
- d · AC8 covers the office, "the guide whose feed it is" and "any other guide on it". Row 10's refusal covers every guide: "A guide who tries to reopen it sees ...". AC2 covers only a hand close that no busy time holds, so no criterion says what a guide who is not on the departure sees when they try to reopen AC8's case. Add that member to AC8.
- e · AC8's "the guide whose feed it is" gives no result for a busy time on a company feed tied to a guide (Rule 3: "a busy time on a guide's own feed, or on a company feed tied to that guide"). By D2 a company feed is the office's own. Rule 5's guide words say "your connected calendar", and call 20 gives row 10's words "since that guide's own calendar is not busy". No source says which words the tied guide sees. Carry it as an open question for the owner, or label a reading as the story's own and tag AC8 and E8.
- f · E1 introduces "guide A" with no mark, though E3 and E7 mark guides B and C as illustrative. Add "illustrative: guide A".
- h · Rule 6 ("While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again") changes AC6's result. A hand close also blocked by a feed that cannot be read is not "busy in a connected feed" under Rule 5, so as AC6 is written the office reopens it, which Rule 6 forbids. Links lists Rule 6, but no criterion, row or constraint quotes or cites it. D16 came from D10, the broken company feed (grill G16 "D10 · Who and where"), so this case is the one the rule was made for. Add Rule 6 to AC6's Given, and to AC2's, which the next line covers.
Conflicts:
- A guide tries to reopen an outfitter departure that is closed by hand and also held by a feed whose reads fail (Rule 6). DEC-020 call 17 gives a guide in a Rule 6 hold "Rule 5's words with STORY-006's failed-read notice beside them, and no new words". Row 10 and DEC-020 call 20 give a named guide "Only your office can reopen this departure." when their own calendar is not busy. AC2 cannot take either side until the owner rules. Carry it as an open question citing Rule 6, row 10 and calls 17 and 20, and tag AC2, AC6 and any new row.
Not read:
- none. Sibling stories were opened only to confirm the hand-offs and test homes: STORY-003 (Rule 5 guide's words in AC3; Scope, Block for a solo guide, fourth sentence; row 4), STORY-010 (Rule 5 office's words in AC6; Rule 3; row 3), STORY-013 (Rule 11; row 9 words in AC4), STORY-012 (OQ1 holds Q10) and STORY-002 (overlap edges). Each holds what is claimed.
Passes: g
```

Fixes, in the list's order:
1. AC8 quotes Rule 5's guide words and office words in full, and the Rule 5 Constraints row is no longer elided; its own cell reads "Words: AC8; Homes: STORY-003, STORY-010".
2. E9 cites Scope, Choose per departure for an outfitter, quoted in a new Constraints row ("keep open" (E9); Home: STORY-009) and listed in Links.
3. AC2 and AC5 to AC8 give "an outfitter departure "closed by hand"" in the Given; AC9 takes AC8's case.
4. The Term reads "Named on a departure: as row 10 uses it; for closing by hand, a guide who leads it counts as named (DEC-020 call 19)". AC7 gives row 10's view to a guide named on the departure only.
5. AC6's Given reads "naming no guide who left (STORY-013 AC5)", pointing to the story that holds call 18.
6. E10 uses Rule 5's words: "once the time has left the feed (Rule 5)".
7. The Rule 13 Constraints row's own cell reads "closing to new bookings: own reading (AC1, E1, E4)".
8. AC8 adds any other guide, who sees row 10's "Only your office can reopen this departure.", labelled "for a guide not on it: the story's own reading, beyond DEC-020 call 20". E8 adds guide B.
9. New OQ2, an owner call: which words the guide a company feed is tied to sees in AC8's case. Tagged on AC8 and E8. Brought to Sam Rivera with a recommendation; settled in no story.
10. E1 marks "illustrative: guide A".
11. AC2 and AC6 exclude a hand close a failed read holds ("no busy time (Rule 5) or failed read (Rule 6)") and cite Rule 6's first sentence, quoted in a new Constraints row (home STORY-006). The case itself is the conflict below.
Conflict: carried as OQ1, an owner call, quoting DEC-020 call 17's "Rule 5's words with STORY-006's failed-read notice beside them, and no new words" against row 10's and call 20's "Only your office can reopen this departure.". Tagged on AC2, AC6, E2 and E6. Brought to Sam Rivera with a recommendation; settled in no story.

### STORY-019

```text
STORY-019 source check
Fails:
- b · AC1 (and E1, E9 through it) drops Rule 14's opening condition. Rule 14 reads "During the pilot, Waypoint keeps two counts for each pilot guide, and no times"; AC1 reads only "Given a pilot guide, When a busy time closes a departure, Then the first count rises". As written a pilot guide's closures keep counting before the pilot starts and after the week-six export, including after AC6 deletes the counts. Put "During the pilot" into AC1's Given, quoted from Rule 14's first sentence.
- f · E7, Given "E2's departure and tentative time". E2's own Then is "Firmed up, stored as busy", so a value copied from E2 is no longer tentative, and Rule 14's third sentence raises the second count only for "a time still marked tentative". E7's "Second count up by one" then does not follow. Copy the value from E2's Given in so many words ("E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up") and say in Source which row it is copied from.
- g · Rule 6 has no hand-off line. Constraints gives Rule 6 "first sentence (E5); Home: STORY-006", and Must hold AC3 and E5 cite it, but neither Out of scope nor Hands off carries Rule 6, unlike Rules 7, 11 and 12, which the story uses the same way. Add a row "A feed that cannot be read | Rule 6, all but its first sentence | STORY-006; kept: the first sentence (E5)" and the matching Hands off line. STORY-006 holds it: its Constraints quote Rule 6 whole, labelled "first sentence".
Conflicts:
- None. Rule 14's fifth sentence ("deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8)") and DEC-020 call 25 ("deleted after I read it") agree. The Goals note ("A time that moves as it firms up counts the same way") and DEC-020 call 28 also agree.
Not read:
- None. The story cites no run file. Each PRD section, the grill record, DEC-020 calls 25 and 28, D7 and D8 (with their roots DEC-008 and DEC-009) and context/glossary.md were read in full. Hand-offs were confirmed in STORY-001 (Rule 1, its opening clause to STORY-019; Q2 as OQ1), STORY-002 (Rule 2; Q3 as OQ1), STORY-003 (Rule 5, tentative sentence, AC7), STORY-006 (Rule 6), STORY-007 (Rule 7), STORY-009 (Rule 3, third sentence), STORY-010 (Rule 3, first, second and fourth sentences), STORY-013 (Rule 11, first three sentences, naming STORY-018 for the fourth and fifth) and STORY-017 (Rule 12).
Passes: a, c, d, e, h
```

Fixes, in the list's order:
1. AC1's Given quotes Rule 14's "During the pilot".
2. E7's Given reads "E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up", and its Source reads "copied: E2's Given".
3. A new Out of scope row hands Rule 6 to STORY-006, "kept: none, E5 cites its first sentence", with the Hands off line "STORY-006: Rule 6".

### The sweep

Rule 3's third sentence lives in STORY-009 (DEC-020 call 12), and its first, second and fourth sentences in STORY-010. In the same pass as the fixes above, every story's Out of scope, Constraints and Hands off was swept for Rule 3:
- STORY-001, STORY-002, STORY-003, STORY-004, STORY-006 and STORY-015: the Out of scope row that handed Rule 3 whole to STORY-010 now reads "Rule 3, first, second and fourth sentences", with a new row "Rule 3, third sentence | STORY-009; kept: none"; Hands off says the same. STORY-006's kept cell reads "kept: AC1, AC5".
- STORY-006, STORY-007, STORY-011, STORY-012, STORY-014 and STORY-016: the Constraints row for Rule 3, whose own cell read "Home: STORY-010", now reads "Home: STORY-010 (third sentence: STORY-009)".
- STORY-007: the Scope, Block for a solo guide row's own cell names STORY-003 as the home of the fourth sentence.
- STORY-009, STORY-011, STORY-013 and STORY-019 were swept as part of their own fixes above. STORY-010 already kept the first, second and fourth sentences. STORY-016's Out of scope keeps Rule 3's first sentence (AC1, E6) and hands the third to STORY-009, so it needed no change there.

No other home moved in this round. The sweep changed no criterion, example or test in any story.

### Plan, after the last round
- No "story fails contract" line: every item on the five lists is fixed in the story, or held as an open question for Sam Rivera where the sources clash or leave a gap.
- Not read: STORY-009's checker did not open `decisions/DEC-020-prd-001-story-rulings.md`, as the story did not cite it then. This round adds DEC-020 call 12 to STORY-009 AC5, AC7 and Constraints. Resting on it: AC5, AC7, E6, E7 and E8 and their Must hold lines, each marked "source check incomplete: DEC-020 not read". With no more check rounds, the set's grader reads call 12 against those lines.
- ~~Owner questions for Sam Rivera, each brought through the coordinator with a recommendation and settled in no story: STORY-011 OQ1 (the two halves of call 23), STORY-011 OQ2 (guide A's closed departures when a tie moves), STORY-013 OQ2 (row 10 against Rule 11), STORY-014 OQ1 (a guide reopening a hand close a failing feed also holds) and STORY-014 OQ2 (the words the guide a company feed is tied to sees).~~ All five ruled by Sam Rivera, 2026-12-20: DEC-020 calls 31 to 35 (Rulings after the last round, below).
- ~~Changed in this pass for a reason other than applying a ruling, and not checked since: STORY-001 to STORY-004, STORY-006, STORY-007, STORY-012, STORY-015 and STORY-016 (the sweep), and STORY-019's Rule 6 hand-off now names the whole rule. Under step 6 each would be due a fresh check; the coordinator has set this as the last round, so the set's grade reads them.~~ The coordinator, 2026-12-20: the swept stories need no fresh check, as a sweep that changes only where a rule's home points is checked by the set grade, which checks every hand-off both ways.
- Ids reused: STORY-011 OQ1, STORY-013 OQ2, STORY-014 OQ1 and STORY-014 OQ2 are new questions from this round. DEC-020 calls 18, 19, 20 and 23 name earlier questions under the same ids, since ruled and removed. STORY-011's call 23 row says so beside Sam Rivera's "STORY-011 OQ1: yes.".
- Next: the set's grade, not more check rounds.

### Rulings after the last round
Sam Rivera answered the five owner questions on 2026-12-20, through the coordinator. Each is a new call in DEC-020, giving the question in full words and its id, and saying the id was used before for an earlier question; calls 7, 8, 9, 18, 19, 20, 23 and 30 now say the same beside their ids. No question was renumbered.
- STORY-011 OQ1, call 31: "Yes: refuse it with call 30's words. A tie moves only to a guide with no company feed." AC6 refuses a tie to a guide who has a company feed; new E8.
- STORY-011 OQ2, call 32: "Yes as you recommend: guide A's busy times from that feed are deleted and the blocks lift at the next refresh; the next read applies the feed to guide B; hand closes stay." AC6 quotes it, and E7 shows it.
- STORY-013 OQ2, call 33: "No: the office cannot reopen by hand while the guide who left is still named." AC2 quotes it; new E9.
- STORY-014 OQ1, call 34: "Yes, handle it like AC8, as you wrote it." New AC10 and E11, citing call 17 for the guide whose feed fails.
- STORY-014 OQ2, call 35: "Yes, row 10's words." AC8 gives the tied guide row 10's words; new E12.

Each story drops the question and its tags, and quotes the ruling in Constraints. These changes apply rulings, so under step 6 they need no new check. The coordinator asked for call 31 to be applied where STORY-013 and STORY-014 cite call 23: neither story cites call 23, so there was nothing to apply there.
