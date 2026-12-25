# Outputs of RUN-2026-12-20-12

## Outputs
- `prds/PRD-001-guide-calendar-sync.md`: changes 1 to 9 applied exactly as drafted below, on Sam Rivera's yes.
- `factory/runs/RUN-2026-12-20-10/source-check.md`: the 18 second-round lists copied into Round 2, as returned (applied now; no PRD change needed). STORY-010's list had come back by the time of copying, so all 18 are in. No story is fixed yet.
- `factory/runs/RUN-2026-12-20-11/outputs.md`: its Grade section now records the fail, and its Waiting line points here.
- A decision file for the story rulings, drafted below, not written.

## Major 1: your two counts, checked
You asked for two counts per pilot guide: tentative times that a later read showed busy at the same start and end, and tentative times that left the feed without firming up.

They cannot give the D7 measure as written, for two reasons:
- **They count times, not closures.** D7's row is "Closures from tentative times that never firmed up, as a share of all closures", and your G7 words were "Count in the pilot how many closures came from tentative times that never firmed up". A tentative time that closes nothing would add to your second count, and one that closes three departures would add one.
- **Neither is the whole.** "Share of all closures" needs every closure, busy and tentative. Your first count (tentative times that firmed up) is not needed for the share at all.

My option keeps two counts, no times, per pilot guide and only during the pilot:
1. **Closures:** one each time a busy time closes a departure.
2. **Closures from tentative times that never firmed up:** when a time still marked tentative leaves the feed at a read that works, this goes up by the closures it made.

"Firmed up" keeps your test: a later read shows the time busy at the same start and end, and it is then stored as busy (Rule 1 already stores the mark as the latest read gives it). So nothing new is stored per time, and the measure is count 2 over count 1.

**Checked against Rules 7, 11 and 12.** All three delete busy times: Rule 7 "every busy time held from it", Rule 11 "every busy time held for them ... as rule 7 does", Rule 12 "every busy time held from it". The counts are not busy times, so none of the three deletes them. No wording clash, and the new rule says so plainly. A tentative time deleted that way did not leave the feed because it was dropped, so it is not counted as never firmed up. Its closures stay in count 1. The share can then read a little low, and the note under the Goals table says so. I recommend leaving Rules 7, 11 and 12 as they are, so the fact has one home, rule 14. If you want each of them to say it too, the line is "(the pilot counts stay, rule 14)".

**The grader's four assumptions** go into a note under the Goals table as `[A]`: the tentative mark is busy and free data, all three kinds of feed mark tentative usably, a firming time keeps its start and end, and the adviser's review covers the mark and the counts. The fourth is not an assumption once the register row and Q2 name them, so it is written into both instead.

**Recommendation:** say yes to changes 1 to 9 as drafted. If you would rather keep your two counts, the Goals row has to change its measure to "tentative times that never firmed up, as a share of all tentative times". That changes D7's measure and DEC-008's check, which you asked me to keep.

## Applied on your yes
Sam Rivera's answer, through the coordinator, 20 December 2026, word for word: "Yes to changes 1 to 9, exactly as drafted in RUN-2026-12-20-12. Your option is better than mine: count closures, not times." Changes 1 to 9 were applied as drafted, and his answer is quoted in change 9's top line.

## The drafts, as applied

### Change 1 · Rules, a new rule 14 (major 1)
Added after rule 13.

Before:
> 13. On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).

After:
> 13. On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).
> 14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a busy time closes a departure; and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a time still marked tentative leaves the feed at a read that works, the second count goes up by the closures it made. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up. Nothing in Waypoint shows the counts, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D7). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two; a tester who removes the feed instead finds it unchanged.

Recommendation: yes. It keeps as little as the D7 measure needs: two counts and no times. It says plainly that removing, leaving and untying delete the times but not the counts, and it carries a test like Rule 1's.

### Change 2 · Rule 1 (major 1 and minor 4)
Points to rule 14, so "only" stays true, and adds descriptions to the test, as Scope and Non-scope drop them.

Before:
> 1. Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, locations and attendees finds none of them in anything Waypoint stores, shows or exports.

After:
> 1. Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.

Recommendation: yes. This changes the text you said yes to in RUN-2026-12-20-11, so it needs your yes again.

### Change 3 · Scope, Read busy and free times only (major 1)
"and nothing else" stays about what is kept from each feed. One sentence adds the counts.

Before:
> - **Read busy and free times only.** From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown (DEC-002-C1).

After:
> - **Read busy and free times only.** From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown (DEC-002-C1). During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times.

Recommendation: yes.

### Change 4 · Goals and success metrics, the tentative row (major 1 and minor 5)
The source becomes rule 14's counts. The baseline splits the glossary's "Not built" from the inference.

Before:
> | Closures from tentative times that never firmed up, as a share of all closures among pilot guides | diagnostic | none: calendar sync is not built, so no feed has been read [E: context/glossary.md] | one in ten or fewer; above that, rule 2 is looked at again (PRD-001 D7) | feed records by guide, with each tentative time's later status | Sam Rivera, at week six of the pilot |

After:
> | Closures from tentative times that never firmed up, as a share of all closures among pilot guides | diagnostic | none: calendar sync is not built [E: context/glossary.md], so no feed has been read [I] | one in ten or fewer; above that, rule 2 is looked at again (PRD-001 D7) | the two pilot counts by guide (rule 14): the second over the first, summed over the pilot guides | Sam Rivera, at week six of the pilot |

Recommendation: yes. The measure, target and reader are unchanged, so D7 and DEC-008 stand.

### Change 5 · Goals and success metrics, a note under the table (major 1, the grader's assumptions)
Added as a new paragraph after this one, which is unchanged.

Before:
> The diagnostic row is there so a miss on the headline can be read: if double-bookings that began in a connected feed fell and the rest did not, the read worked on the reach it had. [I] The platform-wide baseline may move once the second cancellation reason, set out under Problem, has its four weeks of data (Q9). [I]

After:
> The diagnostic row is there so a miss on the headline can be read: if double-bookings that began in a connected feed fell and the rest did not, the read worked on the reach it had. [I] The platform-wide baseline may move once the second cancellation reason, set out under Problem, has its four weeks of data (Q9). [I]
>
> The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A time that moves as it firms up counts as never firmed up, so the share can read high; closures from tentative times deleted under rules 7, 11 and 12, or still tentative at week six, count only in the whole, so it can also read low. [I]

Recommendation: yes.

### Change 6 · Goals and success metrics, the week-six feed row (minor 5)
The same split, as the working-days row already does.

Before:
> | Pilot guides with a feed still read at week six | guardrail | none: calendar sync is not built, so nobody can connect today [E: context/glossary.md] | 40 or more of 50 | feed status by guide | Sam Rivera, at week six of the pilot |

After:
> | Pilot guides with a feed still read at week six | guardrail | none: calendar sync is not built [E: context/glossary.md], so nobody can connect today [I] | 40 or more of 50 | feed status by guide | Sam Rivera, at week six of the pilot |

Recommendation: yes.

### Change 7 · Risks, Personal data and the register row; Open questions, Q2 (major 1)
The adviser's review names the tentative mark and the counts, and the register row blocks rule 14 as it blocks rules 1 and 7.

Before:
> - **Personal data.** One solo guide sells private days to past clients who message her phone, and keeps her availability in her phone calendar, which she calls the real one. [E: signals/2026-11-18-guide-interviews.md] So reading a guide's calendar means holding data about their other clients. [I] A calendar feed link can carry the titles and attendees this PRD forbids storing, so the read has to drop them before anything is kept (rule 1). [A]
>
> | Review of every touch point above with a data protection adviser: what the law asks of holding a guide's busy times, of an outfitter's company feed, and of a freelance guide's personal calendar that holds other outfitters' work; the answer is written into this PRD and any rule it changes is changed (DEC-002-C7) | Sam Rivera | before any pilot starts, and by 2027-02-26 so it is in before build | the pilot (Order 4); rules 1 and 7; the second row of who may change it; open: Q2 | medium (0.5): no adviser has been asked; the answer settles it |
>
> | Q2 | What does the law ask of a marketplace that holds a guide's busy times? | Order 4, the Rules stage, the register row in Risks | Sam Rivera, through a data protection adviser (DEC-002-C7) | 2027-02-26 | medium (0.5): no adviser asked; the answer settles it |

After:
> - **Personal data.** One solo guide sells private days to past clients who message her phone, and keeps her availability in her phone calendar, which she calls the real one. [E: signals/2026-11-18-guide-interviews.md] So reading a guide's calendar means holding data about their other clients. [I] A calendar feed link can carry the titles and attendees this PRD forbids storing, so the read has to drop them before anything is kept (rule 1). [A] The pilot counts in rule 14 are data about each pilot guide too, though they hold no times. [I]
>
> | Review of every touch point above with a data protection adviser: what the law asks of holding a guide's busy times and whether each is marked tentative, of the pilot counts kept for each guide (rule 14), of an outfitter's company feed, and of a freelance guide's personal calendar that holds other outfitters' work; the answer is written into this PRD and any rule it changes is changed (DEC-002-C7) | Sam Rivera | before any pilot starts, and by 2027-02-26 so it is in before build | the pilot (Order 4); rules 1, 7 and 14; the second row of who may change it; open: Q2 | medium (0.5): no adviser has been asked; the answer settles it |
>
> | Q2 | What does the law ask of a marketplace that holds a guide's busy times, whether each is marked tentative, and counts of the departures they closed (rule 14)? | Order 4, the Rules stage, the register row in Risks | Sam Rivera, through a data protection adviser (DEC-002-C7) | 2027-02-26 | medium (0.5): no adviser asked; the answer settles it |

Recommendation: yes.

### Change 8 · Frontmatter (minors 3 and 6, the fail, and the evidence share)
After a failed grade the line sets `graded: fail` and `light: red` until a rework passes, as PRD-001 did after the grill failed in RUN-2026-12-20-6. Red is stricter than the amber the grader asked for, so it meets minor 3. The station becomes prd, because this run works it at prd. The evidence share falls from 0.55 to 0.52: changes 4 to 7 add seven labels and no `[E]` (70 of 135).

Before:
> station: grill
> evidence: 0.55
> graded: none
> light: green

After:
> station: prd
> evidence: 0.52
> graded: fail
> light: red

Recommendation: yes. `status: in-review` stays.

### Change 9 · Change log (major 2, and the lines for this run)
The RUN-2026-12-20-11 line quotes each of your answers word for word, and two new lines go on top for this run. The last line's quote is your answer to this hand-back, word for word.

Before:
> - 2026-12-20 · Rules 1 and Scope, Read busy and free times only: Waypoint also stores whether the feed marks each busy time tentative, because D7's count of closures from tentative times that never firmed up needs it. Sam Rivera reverses his ruling on STORY-001 OQ3 in RUN-2026-12-20-10 ("I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended.") and said yes to the new Rule 1 text, and then to the Scope line as drafted, each shown before and after. Frontmatter: status in-review and graded none, because an approved PRD that changes needs a fresh grade and Sam Rivera's approval again. RUN-2026-12-20-11.

After:
> - 2026-12-20 · Rules 1 and 14, Scope (Read busy and free times only), Goals and success metrics (the tentative row, the week-six feed row and a note on the tentative row's assumptions), Risks (Personal data and the register row) and Q2: during the pilot Waypoint keeps two counts for each pilot guide, closures and closures from tentative times that never firmed up, and no times; removing a feed, a guide leaving and untying a company feed delete the times but not the counts; Rule 1's test names descriptions; two baselines split inference from evidence. Shown each change before and after, Sam Rivera answered: "<your answer to this hand-back, word for word>" RUN-2026-12-20-12.
> - 2026-12-20 · Frontmatter: station prd, evidence 0.52 for the seven labels added, graded fail, light red, after the grade failed in RUN-2026-12-20-11, until the rework passes and Sam Rivera approves PRD-001 again. RUN-2026-12-20-12.
> - 2026-12-20 · Rules 1 and Scope, Read busy and free times only: Waypoint also stores whether the feed marks each busy time tentative, because D7's count of closures from tentative times that never firmed up needs it. Sam Rivera reversed his RUN-2026-12-20-10 ruling on STORY-001 OQ3: "I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended." Shown Rule 1 before and after, Sam Rivera answered: "I say yes to this after text, exactly: "1. Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, locations and attendees finds none of them in anything Waypoint stores, shows or exports."" Shown the Scope line before and after, Sam Rivera answered: "Yes to the Scope line exactly as you drafted it in RUN-11's outputs.md: "…each busy time, whether the feed marks it tentative, and nothing else."" Frontmatter: status in-review and graded none, because an approved PRD that changes needs a fresh grade and Sam Rivera's approval again. RUN-2026-12-20-11.

Recommendation: yes.

## Checked, no change needed
- Rules 7, 11 and 12, and Scope, Remove a feed: each deletes busy times, which the counts are not. Rule 14 holds the one sentence that says so.
- D7 and DEC-008: the measure, the one-in-ten line and the check date are unchanged, and only the row's source moves to rule 14.
- Who may change it: nobody changes the counts and nothing shows them. Rule 14 says so, so no new row is needed.
- Q3: the feed formats are already the estimate's (What this PRD decides). The note under the Goals table points there and does not widen Q3.

## Swept for each kind of fault the grade named
- Measures resting on data no rule keeps: every Goals row read against Rules, Scope and Dependencies. Only the tentative row failed, as the grade found.
- Changes to an approved PRD logged without the person's words: every change log line since Sam Rivera's last approval (RUN-2026-12-20-10) read. Only the RUN-2026-12-20-11 line changed approved text. Earlier lines were made while PRD-001 was in review, or in the grill, whose record holds his answers.
- Inference under `[E]`: every `[E: context/glossary.md]` and every ", so" before an `[E]` read. There are only the two rows in change 6 and change 4.
- Rule tests missing a dropped field: Rule 1 is the only rule with a tester's test until rule 14, whose test covers both counts.
- Frontmatter fields against the run: station, graded and light, all in change 8.

## Second-round source checks, copied now
All 18 lists are in `factory/runs/RUN-2026-12-20-10/source-check.md`, Round 2, as returned, with a table. In all there are 188 fails: 146 in the 14 second checks and 42 in the first checks of STORY-015 to STORY-018. There are 9 conflicts. Nothing is fixed. STORY-015 to STORY-018 still need a second check once fixed.

Almost every list has the same "Not read" item: a ruling of yours, quoted in a story, whose record sits only in RUN-2026-12-20-10, which the checkers may not open. prd-to-stories now puts an owner's ruling in a decision file under `decisions/` (`references/source-check.md` step 6; `story-contract.md`, Quoting the PRD), and the story cites that file.

## The rulings decision file, drafted
Written after this rework settles, as `decisions/DEC-020-prd-001-story-rulings.md` (DEC-019 is the last id), in the shape grill-me uses for an owner call. Each call keeps the question as put, the recommendation you saw, your words, the PRD lines it weighed and the stories it changes. Then each story's ruling row cites `decisions/DEC-020-prd-001-story-rulings.md` in place of the run. The evidence share is computed when the file is written.

```text
---
id: DEC-020
type: decision
title: Sam Rivera's rulings on the PRD-001 stories
status: draft
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, STORY-002, STORY-003, STORY-005, STORY-006, STORY-008, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-014, STORY-016, STORY-017, STORY-018]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, factory/runs/RUN-2026-12-20-10/input.md, factory/runs/RUN-2026-12-20-10/source-check.md, factory/runs/RUN-2026-12-20-11/input.md]
evidence: <computed when written>
updated: <the day it is written>
graded: none
light: green
---

# Sam Rivera's rulings on the PRD-001 stories

## Decision
Fourteen calls on the stories cut from PRD-001. Each settles a clash, a gap or a disagreement between checkers that the source checks raised, as the story owner's ruling (prd-to-stories, source-check.md step 6). None changes PRD-001, except call 1, which Sam Rivera reversed and which was replaced by an amendment to Rule 1.

Decided by Sam Rivera, 2026-12-20, through the coordinator, in RUN-2026-12-20-10. Call 1 was reversed in RUN-2026-12-20-11.

Status: held, call 1 superseded · confidence medium (0.5) · check date: the second source check after the stories are fixed

## The calls
For each: the question as put; the recommendation he saw; his answer, word for word [E: Sam Rivera, 2026-12-20]; the PRD lines it weighed; the stories it changes.

1. STORY-001 OQ3: does the read keep a tentative mark? Recommended: yes, amend Rule 1. Answer: "No. Don't amend Rule 1. We read what the feed says: busy is busy, and a tentative mark isn't kept. The story says so plainly." Reversed in RUN-2026-12-20-11: "I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended." Superseded: Rule 1 now reads "<Rule 1 as finally approved>". Weighed: Rule 1; D7; Goals, the tentative row. Stories: none rest on this call; STORY-001 AC4 and E9, and STORY-002 E3, rest on Rule 1.
2. STORY-003 OQ1: a departure closed both by a busy time and by hand. Recommended: each close lifts only by its own route; Rule 5's words show while the time is busy. Answer: "Yes, as you recommend: each close lifts only by its own route, and Rule 5's words show while the time is busy." Weighed: Scope, Block for a solo guide, last sentence; Rule 5. Stories: STORY-003 AC2, AC3, AC6, E7.
3. STORY-005 OQ1: does one failed read show at once? Recommended: on the calendar at once; the notice waits on Q3. Answer: "Yes: a failed read shows at once on the calendar; the notice waits on Q3." Weighed: Scope, Show the read's state; Scope, When a feed breaks; Q3. Stories: STORY-005 AC3.
4. STORY-006 OQ3: a company feed that breaks and is then untied. Recommended: Rule 12 wins. Answer: "Yes, Rule 12 wins: untying deletes the busy times." Weighed: Rule 6; Rule 12. Stories: STORY-006 AC1; STORY-017 AC1, E5.
5. STORY-008 OQ2: does a tied company feed count as "one is connected" for the phone ask? Recommended: no. Answer: "No, a tied company feed does not count." Weighed: Scope, Phone bookings go in the guide's own calendar; Scope, Connect a feed (PRD-001 D4). Stories: STORY-012 AC5, E6.
6. STORY-010 OQ1: do Rule 2's edges hold for a departure the office chose to close? The first-round checkers disagreed. Recommended: yes. Answer: "Yes, the edges hold." Weighed: Rule 2; Rule 3; D1, D7, D11, D17. Stories: STORY-010 AC2, E3 to E9; STORY-009, its Edges line.
7. STORY-011 OQ1: do the guide-facing parts of rows 6 and 7 wait on Q10? Recommended: yes. Answer: "Yes, the guide-facing parts of rows 6 and 7 wait on Q10." Weighed: Who may change it, rows 6 and 7; Q10, whose Blocks cell names rows 2, 8 and 10. Stories: STORY-011 AC1, AC3 to AC5.
8. STORY-013 OQ2: guide A leaves a departure that also names guide B; does it close? Recommended: yes. Answer: "Yes, it closes." Weighed: Rule 11, second sentence. Stories: STORY-013 AC2, E7.
9. STORY-014 OQ1: a departure closed by hand and by a busy time still in the feed. Recommended: Rule 5 holds while busy, then only the office reopens. Answer: "Yes: Rule 5 holds while busy; after that only the office reopens." Weighed: Rule 5; Rule 13. Stories: STORY-014 AC2, AC8, E8.
10. STORY-016 OQ1: does guide B, named on the departure, see guide A's busy time in a clash? Recommended: row 5 wins. Answer: "Yes, row 5 wins: B sees only 'Busy (connected calendar)'." Weighed: Who may change it, row 5; Rule 4. Stories: STORY-016 AC5, E5.
11. STORY-018 OQ1: does "who recorded it" name the person holding the login or the account? Recommended: the account. Answer: "Yes, 'who' names the account." Weighed: Rule 11, last sentence; Who may change it, row 8; D13. Stories: STORY-018 AC2.
12. Rule 3's third sentence lives in STORY-009. Recommended: yes. Answer: "Yes, it lives in STORY-009." Weighed: Rule 3. Stories: none changed.
13. Order 1 names the prototype station for the Value test, now switched off. Answer: "Leave the PRD as it is. The prototype station comes back on when its skill ships; until then the stories that the Value test touches say it waits on the prototype." Weighed: Order 1; Dependencies, the prototype station; the Value stage. Stories: STORY-001, STORY-011, STORY-012, each with a stop until the prototype station has run the Value test.
14. STORY-008's Problem label stays the PRD's. Answer: "Agreed, keep the PRD label." Weighed: Non-scope, Places with no feed. Stories: none changed.

## Output contract
| Part | Value |
|---|---|
| Baseline | Before the calls, ten questions were held open in the stories: seven conflicts between sources, of which one was a disagreement between checkers, and three questions of reading. [E: factory/runs/RUN-2026-12-20-10/input.md] |
| Trade-off | Each call settles a reading the PRD leaves open. A call that would change what the PRD says becomes an amendment with a fresh grade, as call 1 did. [I] |
| Confidence | Medium (0.5): the calls rest on the PRD lines they weighed, and the second source check after the fixes will test them. [I] |
| Check date | The second source check of the fixed stories. A finding that reopens a call without citing text the call did not weigh is logged here and not acted on (source-check.md step 6). |

## Change log
- <the day it is written>: written from the rulings in RUN-2026-12-20-10 and the reversal in RUN-2026-12-20-11, after PRD-001's rework in RUN-2026-12-20-12.
```

## Grade
Fail, red, by verify-before-send in this folder's `grader.md`: no blocker, one major and three minors. Major: Why line 4 still says the legal question is about busy times alone, though Q2, the register row and rule 14 now cover the tentative mark and the pilot counts. Minors: Q3 does not ask whether feeds mark tentative times usably, or block the tentative row; Rule 5's "still busy" does not say how a tentative time reads; three of Sam Rivera's quoted answers sit only in run files the grader may not read. PRD-001 already reads `graded: fail`, `light: red`.

This is the second fail on this amendment, so the rework stops here. Sam Rivera's own edits go in RUN-2026-12-20-13.

## Light applied
Amber. Each change was applied only on your yes to the exact text.

## Waiting for you
- Your edits in RUN-2026-12-20-13, then their grade, then your approval again once it passes.
