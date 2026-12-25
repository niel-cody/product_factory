---
id: RUN-2026-12-22-22-round-1
type: run
title: For Sam Rivera, round 1, the stories after grill sessions 2 to 7
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-22-22-drafts, RUN-2026-12-22-22-review, PRD-001, PRD-001-grill, STORY-013, STORY-019]
sources: [factory/runs/RUN-2026-12-22-22/drafts.md, factory/runs/RUN-2026-12-22-22/sam-review.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md]
updated: 2026-12-22
graded: none
light: amber
---

# For Sam Rivera, round 1, the stories after grill sessions 2 to 7

Grill sessions 2 to 7 changed PRD-001 after the stories were cut. This round shows the new cut: 24 stories, 14 S and 10 M, five of them new. Every changed and new story is in `drafts.md` in this folder, with exact befores and afters: 118 edits in 11 files, counted with a command, and 5 whole new files. Please answer each item yes, no or change in `sam-review.md` in this folder. Nothing is applied until you answer.

Drafted from PRD-001 as it stands now, before grill session 8. Part 4 lists every criterion that session 8 may change.

## Part 1: the cut

| No. | Title | Size | What a person can now do | Why it works alone | Confidence | Old ids it replaces |
|---|---|---|---|---|---|---|
| STORY-001 | Connect a calendar so its busy times close departures | M | A solo guide pastes a feed link and busy times close their departures | The walking skeleton: one guide, one feed, one read | high (0.8); an unread codebase could move the four days | none; trimmed to 399 words, every id kept |
| STORY-002 | Judge overlap at the edges of a departure | S | The edge cases of overlap close or leave open as rule 2 says | Runs on STORY-001's read | high (0.8) | none; its edit criterion, AC7 and E10, goes to STORY-021 |
| STORY-003 | Keep a busy departure closed until the calendar frees it | S | A closed departure opens again when its time goes | Runs on STORY-001's read | high (0.8) | none; AC8, AC9 and E11 to E13 go to STORY-021 |
| STORY-004 | Tell the guide when a busy time hits a booking | S | unchanged | unchanged | unchanged | none |
| STORY-005 | Show the guide when each calendar was last read | S | unchanged | unchanged | unchanged | none |
| STORY-006 | Keep departures closed while a calendar cannot be read | S | unchanged | unchanged | unchanged | none; one kept list now names AC1, AC2 and AC5 |
| STORY-007 | Remove a calendar to put its dates back on sale | S | unchanged | unchanged | unchanged | none |
| STORY-008 | Ask guides to write phone bookings into their calendar | S | unchanged | unchanged | unchanged | none |
| STORY-009 | Show the office its undecided departures before any read | M | The office decides each departure before the first read | Runs on STORY-001's read and an outfitter account | medium (0.7); a screen not yet drawn | none; the edit parts of AC5, AC7 and E11 to E13 go to STORY-021 |
| STORY-010 | Let the office choose which departures a busy time closes | M | The office sets each departure to close or keep open | Runs on STORY-009's choice | medium (0.7); Q10 may drop AC4 and AC5 | none, and no renumbering, as DEC-051 cites AC8; the edit and switch parts of AC2, AC3, AC7, AC8 and E20 to E23 go to STORY-021 |
| STORY-011 | Tie the company booking feed to one guide | M | unchanged | unchanged | unchanged | none |
| STORY-012 | Connect a guide's own calendar on an outfitter account | S | unchanged | unchanged | unchanged | none |
| STORY-013 | Close a leaving guide's departures until another is named | M | A leaving closes the guide's departures until the office names another | Runs on STORY-018's record | medium (0.6); Q13 may drop AC4 | old AC4 and AC6 go to STORY-022 AC1 and AC2; OQ2 (Q11) goes to STORY-022 OQ1; AC4 is reused for D55; Q13 is new OQ3; E12 goes, E13 becomes E12 |
| STORY-014 | Let a named guide close an outfitter departure by hand | M | A named guide closes a departure by hand | Runs on STORY-010 | high (0.8) | none; row 9's refusals go to STORY-022 |
| STORY-015 | Show travellers a closed seat with no sync claim | S | A traveller can also pay a hold still running when its departure reopens (D55) | Runs on STORY-001's read | medium (0.6); Q13 may drop AC4 | none; AC4 and E6 are new |
| STORY-016 | Tell the office when a busy time hits a booking | S | unchanged | unchanged | unchanged | none |
| STORY-017 | Tell the office when a company feed stops being read | S | unchanged | unchanged | unchanged | none |
| STORY-018 | Record that a guide has left an outfitter account | S | The office also gets a message at once when a guide records their own leaving (D48) | Runs on its own record | medium (0.6); Q10 may drop AC1 and AC4 | none; AC4, E4 and OQ2 are new |
| STORY-019 | Keep the pilot counts for each guide | M | Sam Rivera gets the two counts at week six | Split in place: the counts stand without STORY-020 | medium (0.6); Q2 may change rule 14 | AC4 and AC8 go to STORY-020; AC5 to AC7 and AC9 become AC4 to AC7; E6, E10 to E12, E16, E19 and E20 go to STORY-020; the rest renumber, E7 becoming E6 |
| STORY-020 | Leave closures no read ended out of the tentative count | S | The tentative count leaves out closures ended by an edit, a removal, a leaving or an untie | Adds rule 14's fourth sentence to STORY-019's counts | medium (0.5); session 8 may change AC3 | STORY-019 AC4 and AC8; STORY-019 E6, E10, E11, E16, E19, E20 and E12, as E1 to E7 |
| STORY-021 | Judge held busy times at once when a departure changes | M | An edit or the office's switch closes or lifts at once on the held times (D20, D50, D53, D54) | Runs on STORY-001's read; no other story judges an edit | medium (0.6); Q10 holds the guide's part | STORY-002 AC7 and E10; STORY-003 AC8, AC9 and E11 to E13; the edit parts of STORY-009 AC5 and AC7, E11 to E13; the edit and switch parts of STORY-010 AC2, AC3, AC7 and AC8, E20 to E23 |
| STORY-022 | Name only a guide qualified for the trip's activity | M | The office can name only a guide whose record covers the activity (rule 15) | Runs on STORY-013's naming | low (0.4); Q11 may show the records hold no activity or expiry | STORY-013 AC4, AC6 and OQ2; STORY-014's row 9 refusals |
| STORY-023 | Show the office whom to tell after a guide leaves | M | The office sees each booking and held seat by deadline, and marks each traveller told (rule 17) | Runs on STORY-013's close | medium (0.5); Q12 and Q13 touch AC2 and AC5 | none; new from rule 17's first sentence and D35, D38, D43, D44, D55 and D56 |
| STORY-024 | Alert support before a guideless departure's balance or start | S | Support is alerted three working days before a balance and seven days before a start (D43, D46) | Reads STORY-023's marks | low (0.4); OQ1 may move it out of Waypoint | none; new |

The cut counts 24 stories: 14 S, 10 M.

**What the walking skeleton leaves out.** STORY-001 is unchanged as the skeleton: one solo guide, one feed, one read. It leaves out outfitter accounts, edits, leavings, the counts and support, as before.

**Conflicts between sources.** One. Rule 17 reads: "If no guide is named three working days before a balance on such a departure falls due, support is alerted". The Dependencies list reads: "**Support's guidance and alerts after a leaving**: the alert before a balance date and seven days before a start". The first reads as Waypoint's job, the second as a thing outside it. STORY-024 OQ1 asks which. [E: prds/PRD-001-guide-calendar-sync.md]

**Homes for the parts that moved.** Every other home is as the stories' Out of scope already says.

| PRD part | Held in |
|---|---|
| Rule 2, third sentence: an edit, closing or lifting at once | STORY-021 |
| Rule 3, fourth sentence: the switch to close | STORY-021; the count of its closure, STORY-019 |
| Rule 4, last sentence: a checkout under way at an edit or switch | STORY-021 AC6 |
| Rule 4, the hold still running at a reopen (D55) | STORY-015 AC4; on a leaving, STORY-013 AC4 |
| Rule 11, third sentence, all but its reminder; rule 17's first sentence | STORY-023 |
| Rule 11, third sentence, its reminder | STORY-013 |
| Rule 14, fourth sentence | STORY-020; the rest of rule 14, STORY-019 |
| Rule 15; row 9's refusals | STORY-022 |
| Rule 17, its support alerts (D43, D46, D49) | STORY-024 |
| Rule 17, refunds and payout (D45, D42) | not planned: support's guidance in the pilot (D45); payout waits on Q14 (D42) |
| D48: the office's message when a guide records a leaving | STORY-018 AC4 |

## Part 2: items

| Item | What it does | Your answer |
|---|---|---|
| R1-1 | The cut in Part 1: 24 stories, 14 S and 10 M, with STORY-020 to STORY-024 new. | |
| R1-2 | STORY-019 splits in place: same id and file, its rule 14 fourth sentence going to STORY-020, its criteria and examples renumbered. The other way keeps STORY-019's old numbers with gaps. Recommended: in place. | |
| R1-3 | Five stories outside the six named change because a part they held moved: STORY-002 (its edit), STORY-006 (one kept list), STORY-014 (row 9), STORY-015 (D55) and STORY-018 (D48). | |
| R1-4 | Ids reused or retired. STORY-013 AC4 now carries D55; its old AC4 is STORY-022 AC1. STORY-013 OQ2 is retired: Q11 moves to STORY-022 OQ1 and Q13 is STORY-013 OQ3. Records that cite the old ids stay as they are, as records: DEC-031 (STORY-019 E7, now E6), DEC-055 (STORY-019 AC4, E19 and E20, now STORY-020 AC1 to AC3, E5 and E6), DEC-020 (STORY-013 OQ2), and the grill's session 6 line (STORY-003 AC8, AC9 and E13, now STORY-021; STORY-013 E13, now E12; STORY-019 AC9, now AC7). | |
| R1-5 | STORY-024 OQ1, your call by 2027-02-26: is support's alert built in Waypoint, or is it support's own process? A no to building drops STORY-024 to a line in support's guidance. | |
| R1-6 | STORY-018 OQ2, your call by 2027-02-26: the words of the office's message when a guide records their own leaving. | |
| R1-7 | STORY-005, 007, 011 and 016 are over 400 words on the real tree and are not touched here. They wait for a groom run. | |
| R1-8 | No criterion is written for D27, D28, D29 and D32, which settle readings other criteria cite; D36, a gate on the pilot that you check, named in STORY-022's Out of scope; D37 and D47, held in STORY-001 OQ1 under Q2; or D42, which waits on Q14. | |

## Part 3: the open questions the new stories hold

- STORY-022 OQ1: PRD-001 Q11, the qualification records, held from STORY-013 and STORY-014.
- STORY-023 OQ1: PRD-001 Q12, whether the booking records keep when a departure closed.
- STORY-013 OQ3: PRD-001 Q13, whether a hold refused at a close can be paid after a reopen. STORY-015 and STORY-023 hold it there.
- STORY-024 OQ2 and OQ3: PRD-001 Q14, payout, and Q15, where the balance sits.
- STORY-024 OQ1 and STORY-018 OQ2: new, as R1-5 and R1-6.

## Part 4: criteria session 8 may change

Session 8 may add "while the departure is still clear of that time" to D57, rule 14's lines and DEC-055. No story cites DEC-055. Each criterion that cites D57 or rule 14, or quotes their words:

| Story | Criterion | What it cites |
|---|---|---|
| STORY-020 | AC3, with E5 and E6 | D57 and rule 14's fourth sentence, quoting D57's "still in the feed and clear of the departure, or gone from the feed or shown free" and "the closure ends at that read as an edit's lift, uncounted, and its mark goes" |
| STORY-020 | AC1, AC2 | rule 14, fourth sentence, quoted |
| STORY-020 | AC4 | the Goals note on the tentative row, which names D57, and rule 14, third sentence |
| STORY-019 | AC1 to AC7 | rule 14, its first, second, third and fifth sentences, quoted; AC7 cites rule 14 whole |
| STORY-019 and STORY-020 | Constraints | rule 14 quoted whole, home STORY-019, fourth sentence STORY-020; STORY-020 also quotes the Goals note |
| STORY-021 | AC3 | D50 only, not D57; it holds the departure closed until a read works, and hands the count to STORY-020. Check it if session 8 also touches D50. |

## What I called for you

- R1-2: in place, as the story standard keeps a split story's file when a grade cites the path. [I]
- STORY-019's AC7, once AC9, quotes D51 where it put D51 in its own words, so its words are PRD-001's. [I]
- STORY-024's persona is a support agent, not a panel persona, tied to PRD-001's Users line, "Support agents handle traveller tickets". [E: prds/PRD-001-guide-calendar-sync.md]
- The D55 criterion went to STORY-015, which holds the traveller's checkout, not STORY-004, which holds the guide's clash. [I]

## What the checks found

On a copy with every edit and new file applied: `check-set.mjs` is clean, against 11 lines on the real tree. `count-words.mjs` passes every changed and new story. The workspace check lists the same 9 lines as an untouched copy, each a link outside the copy. The listings on the changed and new stories and this folder are in `audit.md`. The source check has not run.

## Sam Rivera's answers, recorded

Sam Rivera answered on 2026-12-22 in `sam-review.md` in this folder: R1-1 to R1-4, R1-7 and R1-8 yes; R1-5 and R1-6 answered, Waypoint raising both of support's alerts and the office's message given in Sam Rivera's words; every story yes, with one change to STORY-019's E7. The whole answer, word for word:

> R1-1 to R1-4, R1-7 and R1-8: yes. R1-5: answered. Waypoint raises both of support's alerts. R1-6: answered, with the words below. Every drafted story is a yes, with one change, to STORY-019's E7. STORY-018 and STORY-024 need edits to carry my two answers. I read those in the next round, with session 8's story changes.
>
> ## How I checked
>
> - **Befores.** All 118 edits match once in their real stories. The 5 new files have no real file yet.
> - **Copy.** I applied all 123 items to a copy of the workspace. The workspace check lists 9 problems there, all links to folders outside the copy. `check-set` is clean. `count-words` passes every touched and new story, from 279 to 400 words, and each has three to eight criteria. STORY-005, 007, 011 and 016 are 408, 408, 456 and 407 words, as on the real tree. The copy has 14 S and 10 M.
> - **Reading.** I read each word diff and the five new stories in full: story, problem, criteria, examples, out of scope, open questions and links. Every quoted phrase in a criterion or example is found word for word in PRD-001 or the glossary. The four that are not sit in lines these edits leave as they were.
> - **Examples.** Every weekday matches its date. The sums hold. 12 May 2027 plus 42 days is 23 June 2027. 11:00 on 18 April plus 48 hours is 11:00 on 20 April. Three working days before Wednesday 5 May is Friday 30 April. A week before it is 28 April.
> - **Stale lines.** `--stale` and `--hedges` list nothing on the 16 touched or new stories on the copy.
>
> ## Part 2: the asks
>
> | Ask | Answer |
> |---|---|
> | R1-1 | Yes, with my change to STORY-019 below. |
> | R1-2 | Yes, in place. A grade cites STORY-019's path, so the file keeps its name. |
> | R1-3 | Yes, all five. |
> | R1-4 | Yes. DEC-031, DEC-055, DEC-020 and the grill's session 6 line stay as written: they are the record of that day. Session 8 should cite STORY-020 AC1 to AC3, E5 and E6 by their new ids, so a reader can follow the move. |
> | R1-5 | Answered below. Waypoint raises both alerts, so STORY-024 stays in the build. |
> | R1-6 | Answered below, with the words. |
> | R1-7 | Yes. The four wait for a groom run, which comes before any of them is built. |
> | R1-8 | Yes. D27, D28 and D29 are readings, and D32, which settles D27, is cited in STORY-019 E10 and STORY-020. D36 is my gate on the pilot, and STORY-022 names it. D37 and D47 sit under Q2 in STORY-001 OQ1. D42 waits on Q14. |
>
> ### R1-5: who raises support's alerts
>
> My answer, for STORY-024 OQ1:
>
> ```text
> Waypoint raises both alerts. Support cannot see that a departure has no guide named unless Waypoint tells it, and a traveller should not pay a balance, or turn up, for a trip nobody leads. The Dependencies line covers what support does with an alert, its guidance, not the alert itself.
> ```
>
> Rule 17 already says "support is alerted". [E: prds/PRD-001-guide-calendar-sync.md] So I read no conflict with the PRD, and I ask for no PRD change. The Dependencies line lists "the alert before a balance date and seven days before a start" beside the told mark, and the told mark is built in Waypoint too (STORY-023). [E: prds/PRD-001-guide-calendar-sync.md] Please draft the edits that carry this answer into STORY-024. That means OQ1 answered, and its tags gone from AC1, AC2, AC4, AC5 and their examples. I read them in the next round. If the grill wants the Dependencies line to say this too, it can be one line in session 8. That is the coordinator's call. [I]
>
> ### R1-6: the office's message when a guide records their own leaving
>
> My words, for STORY-018 OQ2, with the guide's name and the lists filled in:
>
> ```text
> [Guide's name] has recorded that they have left your account. These departures are closed to new bookings until you name another guide: [departures]. Bookings on them: [bookings]. Your list shows them in deadline order.
> ```
>
> Rule 11 asks for "a message at once, with the departures it closed and the bookings on them". [E: prds/PRD-001-guide-calendar-sync.md] The last sentence points the office to the list that rule 11 orders by deadline, so it tells the travellers whose money or hold runs out first. [I] Please draft the edits that carry these words into STORY-018. That means AC4, its test and its done line, and OQ2 answered. I read them in the next round. STORY-018 OQ1, the guide's message, stays open, owner Sam Rivera, by 2027-02-26, as the story has it.
>
> ## Part 3: the stories
>
> | Story | Answer |
> |---|---|
> | STORY-001, 002, 003, 006, 009, 010, 013, 014, 015 | Yes. |
> | STORY-018 | Yes, as drafted. My R1-6 answer then goes in by its own edits. |
> | STORY-019 | Change, below: E7's words. The rest is a yes. |
> | STORY-020 | Yes. AC3, E5 and E6 read D57 as it stands. Session 8 adds R17's "while the departure is still clear of that time" and an example for an edit back onto the time before the read. That is a read's end, counted. |
> | STORY-021, 022, 023 | Yes. |
> | STORY-024 | Yes, as drafted. My R1-5 answer then goes in by its own edits. |
>
> ### STORY-019: E7's words
>
> "Both counts deleted, and every closure mark still kept" can read as if the marks stay. AC5 deletes them both. The text is old, but the split renumbers this row, so it should be fixed now. [I]
>
> In the real STORY-019 (row E8), and in the after of the drafted edit that renumbers that row to E7, this text, matched once in each:
>
> ```text
> Both counts deleted, and every closure mark still kept. open: Q2
> ```
>
> becomes:
>
> ```text
> Both counts deleted, and with them every closure mark still kept. open: Q2
> ```

Applied on 2026-12-22: the 118 edits and the 5 new files, each before matched once in its real file first, with STORY-019's E7 in Sam Rivera's words. The edits that carry R1-5 and R1-6 into STORY-024 and STORY-018 are drafted, not applied, in `drafts-2.md`, for round 2. `audit.md` records the checks.
