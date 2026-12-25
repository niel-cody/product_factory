---
id: RUN-2026-12-20-10
type: run
title: IDEA-002 at station stories
status: draft
station: stories
owner: Sam Rivera
links: [IDEA-002, PRD-001, PRD-001-grill, RUN-2026-12-20-8, RUN-2026-12-20-9, RUN-2026-12-20-10-source-check]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, factory/line.yaml, .factory/config.yaml]
updated: 2026-12-20
graded: none
light: green
---

# IDEA-002 at station stories

## Asked
Sam Rivera, through the coordinator, 20 December 2026, after the grill passed: carry on along the line from the grill; model and prototype "are switched off in this workspace, so record each as skipped and say why"; go to the stories station, prd-to-stories, graded by a fresh grader; hand back at the next Amber stop or when the stories are ready to grade.

Then, after the first round of source checks, Sam Rivera through the coordinator, word for word:
1. "Switch model, prototype and design-review off for this workspace: set `enabled: false` in factory/line.yaml with the comment "off until <skill> ships in M2; switch it on then". This matches the factory's default line. Record it in the run record as my call. We switch them on when the skills exist."
2. "I approve PRD-001 again as it stands after the grill (graded pass in RUN-2026-12-20-8). Set status: approved and log it."
3. "The owner calls and open questions you listed stay open in the stories as drafted, with me as owner."

And the coordinator's direction for this run: write the homes table here; copy the 14 lists into `source-check.md`; fix every failure by pointing to a fact's home rather than adding a copy; record a ruling for each conflict, as the story owner's, after showing it to Sam Rivera; write the track-record row; run count-words, the self-audit and the workspace check; hand back when the set is ready for the second-round checks, without running them here.

## Stop switch
`factory/STOP` is absent. Checked before this station.

## Board

| Station | Mark | Artifact |
|---|---|---|
| signal | done | IDEA-002 |
| research | done | RES-002 |
| verdict | done (Go) | DEC-002 |
| prd | done | PRD-001, graded pass; `status: approved`, approved again by Sam Rivera on 20 December 2026 as it stands after the grill, logged in its change log |
| grill | done | PRD-001-grill, graded pass in RUN-2026-12-20-8 |
| model | skipped | switched off by Sam Rivera's call (see below): `enabled: false    # off until domain-model ships in M2; switch it on then` |
| prototype | skipped | switched off by Sam Rivera's call: `enabled: false    # off until prd-to-prototype ships in M2; switch it on then` |
| design-review | skipped | switched off by Sam Rivera's call: `enabled: false    # off until design-lens-review ships in M2; switch it on then` |
| stories | picked | this run |
| test-basis | missing | needs stories |

## Model, prototype and design-review: switched off, Sam Rivera's call
The first version of this record said neither model nor prototype was switched off in `factory/line.yaml`, so neither was marked skipped. Sam Rivera then made the call quoted under Asked, item 1. In this run `factory/line.yaml` gained one line under each of the three stations, matching the factory's default `line/line.yaml`:

- model: `enabled: false    # off until domain-model ships in M2; switch it on then`
- prototype: `enabled: false    # off until prd-to-prototype ships in M2; switch it on then`
- design-review: `enabled: false    # off until design-lens-review ships in M2; switch it on then`

Each is now skipped under `enabled: false`. PRD-001 Order 1 and its Dependencies still name "The prototype station for the Value test." Sam Rivera ruled the PRD stays as it is and the stories the Value test touches wait on the prototype (see Rulings).

## PRD-001 approved again
Sam Rivera's words are under Asked, item 2. `prds/PRD-001-guide-calendar-sync.md` now reads `status: approved`, and its change log opens with: "2026-12-20 · Frontmatter: status approved. Sam Rivera approves PRD-001 again as it stands after the grill, graded pass in RUN-2026-12-20-8. RUN-2026-12-20-10." Nothing else in the PRD changed.

## Station
stories (stage deliver), skill prd-to-stories, run in this session from `skills/prd-to-stories/SKILL.md`, re-read after it changed. Its source check (workflow step 5) is a separate pass, a fresh checker per story, and is not run here. The first round's lists are in `source-check.md`.

## Inputs passed
- idea: `ideas/IDEA-002-guide-calendar-sync.md`
- needs: `prds/PRD-001-guide-calendar-sync.md`, `prds/PRD-001-grill.md`
- done_when: as in `factory/line.yaml`, "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- workspace: the workspace root

## Gate
- Action class of the station's write: write-workspace-draft, Green. Splitting a story nobody has approved is the same class: rewritten in place, with the split recorded here.
- Autonomy level: 1

## The cut
Eighteen stories, 13 S and 5 M (note: nineteen with STORY-019, now 12 S and 7 M after RUN-2026-12-20-16 resized STORY-014 and STORY-019 to M). The walking skeleton is STORY-001: a solo guide connects one calendar and its busy times close departures.

The first cut had fourteen stories, written here only after the drafts were saved: a slip in order, disclosed in the first version of this record. Fixing the first-round source checks split four stories that had grown past 400 words, each split rewritten in place: STORY-001 gave its traveller view to STORY-015; STORY-010 gave the office's clash to STORY-016; STORY-011 gave its notices to STORY-017; STORY-013 gave the recording of a leaving to STORY-018. The same slip repeats: these splits are written here after the rework, not before it. The homes table below is the one the rework was copied from.

The third round, after the second-round source checks, added STORY-019 as the home of Rule 14, the pilot counts, which RUN-2026-12-20-12 added to PRD-001. Its row is in the homes table below. The same slip repeats once more: the row was written here after the story was drafted, not before.

| Story | Title | Size | What a person can now do | Why it works alone | Confidence | Replaces | Waits on |
|---|---|---|---|---|---|---|---|
| STORY-001 | Connect a calendar so its busy times close departures | M | A solo guide connects a calendar and its busy times close their departures | The walking skeleton: connect, read, close | 0.7 | none | nothing |
| STORY-002 | Judge overlap at the edges of a departure | S | Edge cases (touching, all-day, tentative, zones, travel) close or stay open as the PRD sets | Adds edges to STORY-001's overlap | 0.7 | none | STORY-001 |
| STORY-003 | Keep a busy departure closed until the calendar frees it | S | A guide sees why a busy departure cannot be reopened, and it reopens when the time clears | Adds Rule 5's guide part to the close | 0.6 | none | STORY-001 |
| STORY-004 | Tell the guide when a busy time hits a booking | S | A solo guide sees a clash; no booking is touched | Adds Rule 4's guide part | 0.7 | none | STORY-001 |
| STORY-005 | Show the guide when each calendar was last read | S | A guide sees each feed's last read and whether it worked; others see only the busy words | Adds the read's state and row 5's views | 0.6 | none | STORY-001 |
| STORY-006 | Keep departures closed while a calendar cannot be read | S | A broken feed keeps its blocks and the guide is told | Adds Rule 6's first sentence | 0.6 | none | STORY-001 |
| STORY-007 | Remove a calendar to put its dates back on sale | S | A guide removes a feed and its blocks lift | Adds Rule 7 | 0.7 | none | STORY-001 |
| STORY-008 | Ask guides to write phone bookings into their calendar | S | A solo guide who connects is asked to put phone bookings in their calendar | Adds the phone-booking ask | 0.6 | none | STORY-001 |
| STORY-009 | Show the office its undecided departures before any read | M | The office sees its undecided departures before any feed is read, and is reminded | Adds Rule 10's gate | 0.6 | none | STORY-001 |
| STORY-010 | Let the office choose which departures a busy time closes | M | The office chooses close or keep open per departure | Adds Rule 3's choice | 0.5 | part of first-cut STORY-010 (the office's clash went to STORY-016) | STORY-009 |
| STORY-011 | Tie the company booking feed to one guide | M | The office connects its booking system's feed and ties it to a guide | Adds the company feed | 0.5 | part of first-cut STORY-011 (its notices went to STORY-017) | STORY-009 |
| STORY-012 | Connect a guide's own calendar on an outfitter account | S | A guide on an outfitter account connects their own calendar | Adds row 2 | 0.4 | none | STORY-001, STORY-009 |
| STORY-013 | Close a leaving guide's departures until another is named | M | A leaver's calendars drop and their departures close until another guide is named | Adds Rule 11's first three sentences | 0.5 | part of first-cut STORY-013 (the recording went to STORY-018) | STORY-009, STORY-011, STORY-012, STORY-018 |
| STORY-014 | Let a named guide close an outfitter departure by hand | ~~S~~ M (resized in RUN-2026-12-20-16: its own five-day test reads about three days) | A named guide closes a departure by hand; only the office reopens it | Adds Rule 13 and row 10 | 0.4 | none | STORY-012 |
| STORY-015 | Show travellers a closed seat with no sync claim | S | Travellers see a closed seat exactly as a hand close, with no sync claim | Adds Rule 8 and the travellers line | 0.8 | part of first-cut STORY-001 (its traveller view) | STORY-001 |
| STORY-016 | Tell the office when a busy time hits a booking | S | The office sees every clash on its departures | Adds Rule 4's outfitter part | 0.5 | part of first-cut STORY-010 | STORY-004, STORY-010 |
| STORY-017 | Tell the office when a company feed stops being read | S | The office is told when a company feed is untied or broken | Adds Rule 12 and Rule 6's company part | 0.5 | part of first-cut STORY-011 | STORY-011 |
| STORY-018 | Record that a guide has left an outfitter account | S | The guide or the office records a leaving, and the guide is told | Adds Rule 11's last two sentences and row 8 | 0.4 | part of first-cut STORY-013 | STORY-012 |

What the walking skeleton leaves out: overlap edges (STORY-002), reopen words (STORY-003), clashes (STORY-004, STORY-016), the read's state (STORY-005), broken and removed feeds (STORY-006, STORY-007), the phone ask (STORY-008), every outfitter part (STORY-009 to STORY-014, STORY-016 to STORY-018) and the traveller view (STORY-015).

Confidence in the cut: 0.6. PRD-001 is approved again, but eleven stories carry `open: Q10` on at least one criterion or row (STORY-001, STORY-008 to STORY-014, STORY-016 to STORY-018), and Q10 is low (0.4) in the PRD.

### Conflicts between sources
Seven conflicts were held as open questions in the stories after the first round: six clashes (STORY-001 OQ3, STORY-003 OQ1, STORY-005 OQ1, STORY-006 OQ3, STORY-014 OQ1, STORY-016 OQ1) and one gap (STORY-013 OQ2). One disagreement between first-round checkers was held in STORY-010 OQ1: the STORY-002 checker called Rule 2's edges on an outfitter departure a conflict, and the STORY-010 checker read them as answered by D1, D7, D11 and D17. Three more were questions of reading (STORY-008 OQ2, STORY-011 OQ1, STORY-018 OQ1). All are now ruled; see Rulings.

### Rulings
Sam Rivera, the story owner, through the coordinator, 20 December 2026. Each question is as it was put to him, with the recommendation he saw; each answer is his, word for word. Each story that rests on a ruling quotes it in its Constraints with his name and date, and its criteria cite it; the open question it answered is gone from the story. None of them changed PRD-001 when given. The reversal of STORY-001 OQ3 did: RUN-2026-12-20-11 amends Rule 1 and sets PRD-001 back to `status: in-review`, `graded: none`.

| Question as put | Recommended | Sam Rivera's answer | Stories changed |
|---|---|---|---|
| STORY-001 OQ3: does the read keep a tentative mark? | Yes; amend Rule 1 to keep start, end and the tentative flag, shown before and after | "No. Don't amend Rule 1. We read what the feed says: busy is busy, and a tentative mark isn't kept. The story says so plainly." | STORY-001 (AC4 says no tentative mark is kept; new E9); STORY-002 (its held-in line and a test's Leaves open) |
| STORY-001 OQ3, reversed: replaced by RUN-2026-12-20-11, which amends PRD-001 Rule 1 | (Sam Rivera reversed it after the hand-back flagged that the Goals row for tentative closures had nothing to read) | "I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended." | STORY-001 (AC4 and E9 keep the tentative mark, citing the amended Rule 1; an OQ4 on the Scope line, removed once RUN-2026-12-20-11 amended that line too); STORY-002 (E3, Rule 1 quoted with its home, a test's Leaves open) |
| STORY-003 OQ1: a departure closed both by a busy time and by hand | Each close lifts only by its own route; Rule 5's words show while the time is busy | "Yes, as you recommend: each close lifts only by its own route, and Rule 5's words show while the time is busy." | STORY-003 (AC2, AC3; new AC6 and E7) |
| STORY-005 OQ1: does one failed read show at once? | A failed read shows at once on the calendar; the notice waits on Q3 | "Yes: a failed read shows at once on the calendar; the notice waits on Q3." | STORY-005 (AC3) |
| STORY-006 OQ3: a company feed that breaks and is then untied | Rule 12 wins: untying deletes the busy times | "Yes, Rule 12 wins: untying deletes the busy times." | STORY-006 (AC1 leaves the untied case to STORY-017); STORY-017 (AC1; new E5) |
| STORY-008 OQ2: does a tied company feed count as "one is connected" for the phone ask? | No | "No, a tied company feed does not count." | STORY-008 (question gone; it was already scoped to a solo guide); STORY-012 (AC5; new E6) |
| STORY-010 OQ1: do Rule 2's edges hold for a departure the office chose to close? (the checkers disagreed) | Yes | "Yes, the edges hold." | STORY-010 (AC2, E3 to E9, Rule 2 quoted with its home); STORY-009 (its Edges line and a test's Leaves open) |
| STORY-011 OQ1: do the guide-facing parts of rows 6 and 7 wait on Q10? | Yes | "Yes, the guide-facing parts of rows 6 and 7 wait on Q10." | STORY-011 (AC1, AC3 to AC5 tagged `open: Q10`) |
| STORY-013 OQ2: when guide A leaves a departure that also names guide B, does it close? | Yes | "Yes, it closes." | STORY-013 (AC2; new E7) |
| STORY-014 OQ1: a departure closed by hand and by a busy time still in the feed | Rule 5 holds while busy; after that, only the office reopens | "Yes: Rule 5 holds while busy; after that only the office reopens." | STORY-014 (AC2; new AC8 and E8) |
| STORY-016 OQ1: does guide B, named on the departure, see guide A's busy time in a clash? | Row 5 wins: B sees only "Busy (connected calendar)" | "Yes, row 5 wins: B sees only 'Busy (connected calendar)'." | STORY-016 (AC4 is guide A's view; new AC5 and E5 for guide B) |
| STORY-018 OQ1: does "who recorded it" name the person holding the login or the account? | The account | "Yes, 'who' names the account." | STORY-018 (AC2; OQ1 now asks only for the words) |
| Confirm the homes table gives Rule 3's third sentence to STORY-009 | Yes | "Yes, it lives in STORY-009." | none: the homes table and the stories already said so |
| PRD-001 Order 1 still names the prototype station for the Value test, now switched off | (raised, no recommendation) | "Leave the PRD as it is. The prototype station comes back on when its skill ships; until then the stories that the Value test touches say it waits on the prototype." | STORY-001 (OQ3), STORY-011 (OQ1), STORY-012 (OQ2): each now carries `stop until Sam Rivera answers: has the prototype station run the Value test?`, quotes the ruling, links the Value row and Order 1, and names the stop in its Done. The Value test is whether guides connect a feed without being chased, so these are the three stories that build connecting one |
| The STORY-008 Problem label kept as the PRD's, not moved to the signal file | (raised in `source-check.md`) | "Agreed, keep the PRD label." | none |

Each ruling above is now recorded in `decisions/DEC-020-prd-001-story-rulings.md`, call by call, with Sam Rivera's words labelled `[E: Sam Rivera, 2026-12-20]`. Since the third round the stories quote a ruling with his name and date and cite that file and the call number, not this run.

STORY-001's OQ3 now holds the prototype stop; its earlier OQ3, the tentative mark, is ruled above, and that ruling was replaced by RUN-2026-12-20-11.

### Homes table
Each PRD-001 rule, scope line and row of Who may change it, split by sentence or cell where stories share it, with the one story that holds each part. Out of scope lines, parts kept and test homes in the stories are copied from it.

| PRD part | Part | Home |
|---|---|---|
| Rule 1 | all but its opening clause | STORY-001 |
| Rule 1 | its opening clause, "Apart from the pilot counts in rule 14" | STORY-019 |
| Rule 2 | sentences 1 and 3, and "runs from its start time for the trip's length" | STORY-001 |
| Rule 2 | the multi-day clause (D1) and sentences 4 to 7 (D7, D11, D17, travel) | STORY-002 |
| Rule 3 | sentences 1, 2 and 4 | STORY-010 (STORY-011 and STORY-013 apply sentence 1 to a tied feed and a newly named guide, citing it by id) |
| Rule 3 | sentence 3, an undecided departure closes as a solo guide's does | STORY-009 |
| Rule 4 | sentence 1 for a solo guide's departures, and the solo guide's part of sentences 2 and 3 | STORY-004 |
| Rule 4 | sentence 1 for outfitter departures, and the outfitter part of sentences 2 and 3: the office's clash and the named guides' view | STORY-016 |
| Rule 5 | the guide's words | STORY-003 |
| Rule 5 | the office's words | STORY-010 |
| Rule 5 | sentences 1, 2 and 5: who may reopen, and a tentative time counted as busy | STORY-003 (STORY-010 and STORY-014 apply sentence 2 to the office and to a hand close, citing it by id) |
| Rule 6 | sentence 1 | STORY-006 |
| Rule 6 | sentence 2 | STORY-007 |
| Rule 6 | sentences 3 and 4 | STORY-017 |
| Rule 7 | all | STORY-007 |
| Rule 8 | all | STORY-015 |
| Rule 9 | all | STORY-001 |
| Rule 10 | all | STORY-009 (STORY-013 holds its cover for a leaving, from Rule 11) |
| Rule 11 | sentences 1 to 3 | STORY-013 |
| Rule 11 | sentences 4 and 5 | STORY-018 |
| Rule 12 | all | STORY-017 |
| Rule 13 | all | STORY-014 |
| Rule 14 | all, as applied in RUN-2026-12-20-14 (changes I and L), on Sam Rivera's yes of 2026-12-20 | STORY-019 (STORY-001, STORY-007, STORY-013 and STORY-017 hand it on) |
| Scope, Connect a feed | sentences 1, 3 and 4, and sentence 5 for a guide's link | STORY-001 |
| Scope, Connect a feed | sentence 2, the office's part, and sentence 5 for the company link | STORY-011 |
| Scope, Connect a feed | sentence 2, the guide's part (open: Q10) | STORY-012 |
| Scope, Read busy and free times only | all | STORY-001 |
| Scope, Block for a solo guide | sentences 1 and 2 | STORY-001, with the multi-day and travel parts in STORY-002 |
| Scope, Block for a solo guide | sentence 3, "Seats already sold stay sold" | STORY-004 |
| Scope, Block for a solo guide | sentence 4, reopen unless closed by hand | STORY-003 |
| Scope, Choose per departure for an outfitter | sentences 1 and 2 | STORY-010 |
| Scope, Choose per departure for an outfitter | sentences 3 to 5 | STORY-009 |
| Scope, Choose per departure for an outfitter | sentence 6 | not planned: "kept by hand, as today" |
| Scope, Tell the guide of a clash | the solo guide's part | STORY-004 |
| Scope, Tell the guide of a clash | the outfitter part | STORY-016 |
| Scope, Show the read's state | all | STORY-005 |
| Scope, When a feed breaks | sentences 1 and 2 | STORY-006 |
| Scope, When a feed breaks | sentence 3, and sentence 1's telling for a company feed's guide | STORY-017 |
| Scope, Phone bookings go in the guide's own calendar | a solo guide | STORY-008 |
| Scope, Phone bookings go in the guide's own calendar | a guide on an outfitter account, at connect and on the guide calendar while their own feed is connected | STORY-012 |
| Scope, Remove a feed | all | STORY-007 |
| Scope, Travellers see seats, not sync | all | STORY-015 |
| Who may change it, row 1 | the middle cell, support's view | STORY-005 |
| Who may change it, row 1 | the rest, the refusal included | STORY-001 |
| Who may change it, row 2 | all but its exception | STORY-012 |
| Who may change it, row 2 | its exception: the feed removed | STORY-013 |
| Who may change it, row 2 | its exception: the guide told who recorded it | STORY-018 |
| Who may change it, row 3 | all | STORY-010 |
| Who may change it, row 4 | the guide's parts | STORY-003 |
| Who may change it, row 4 | the office's parts | STORY-010 |
| Who may change it, row 5 | "nobody" edits; the guide's view; support's and other guides' words | STORY-005 |
| Who may change it, row 5 | the outfitter account's view | STORY-010 |
| Who may change it, row 5 | last sentence, travellers | STORY-015 |
| Who may change it, rows 6 and 7 | all | STORY-011 |
| Who may change it, row 8 | all | STORY-018 |
| Who may change it, row 9 | all | STORY-013 |
| Who may change it, row 10 | all | STORY-014 |
| Non-scope, writing bookings into the guide's calendar | all | not planned (Q7); STORY-008 points to it |
| Non-scope, event titles and sync claims | all | STORY-001 (titles) and STORY-015 (sync claims) |
| Grill: knock-on effects, rule 7, bookings stand (rule 4) | all | STORY-007 AC6 |
| Grill: states and timing, rule 5, a cleared busy time reopens at the next read | all | STORY-010 AC7 |
| D5: the pilot records how long offices take | all | STORY-009 AC6 |
| Goals and success metrics, the tentative row | the two counts it reads (rule 14) | STORY-019 |

Screen-word test homes: "Busy (connected calendar)" in STORY-005 AC2 (scope) and AC6 (row 5); row 1's words in STORY-001 AC5; row 2's words in STORY-012 AC3; rows 6 and 7 in STORY-011 AC4 and AC5; row 8 in STORY-018 AC3; row 9 in STORY-013 AC4; row 10 in STORY-014 AC2 and AC3.

Open questions the stories hold: PRD-001 Q2 (STORY-001 OQ1), Q3 (STORY-006 OQ1 for how long before a broken feed is reported; STORY-002 OQ1 for whether each kind of feed marks tentative times usably) and Q10 (STORY-012 OQ1). Q1, Q6, Q7, Q8 and Q9 are measures or later PRDs, and no story rests on them.

## Rules every story inherits
Quoted whole from PRD-001. Rule 1 below is the text before RUN-2026-12-20-11 amended it; the stories quote the amended text.

- Never kept or shown. Rule 1: "Waypoint stores only the start and end of each busy time from a feed. A tester who connects a feed with titled events, locations and attendees finds none of them in anything Waypoint stores, shows or exports." Scope, Read busy and free times only: "From each feed, Waypoint keeps the start and end of each busy time and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown (DEC-002-C1)."
- Money never moved. Rule 4: "A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6)."
- Who sees what. Who may change it, row 5: "See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "Busy (connected calendar)" on closed dates. Travellers see the seat as unavailable" Rule 8: "No traveller-facing page uses the words synced, live or real time about a guide's availability." Scope, Travellers see seats, not sync: "A seat closed by a busy time shows to travellers exactly as a seat closed by hand. No traveller page says the calendar is synced, live or real time (DEC-002-C4)."
- Never needed to sell. Rule 9: "A guide can list and sell trips without ever connecting a feed."
- Never written to. Non-scope: "**Writing Waypoint bookings into the guide's calendar.** Comes back to Sam Rivera after the pilot (Q7). Trailhaus does this today. [E: signals/2026-11-20-competitor-pricing.md]" Scope, Phone bookings go in the guide's own calendar, second sentence: "Waypoint adds no place to type a phone booking (DEC-002-C3)."
- Gates. Rule 10: "On an outfitter account, no feed is read until the office has seen the list of departures it has not chosen for. A guide whose feed is waiting sees: "Your office needs to check its departures before Waypoint reads your calendar. We have asked them." The office is reminded after two working days (PRD-001 D5)." Order 3: "Build, only if the reach line holds and the estimate fits (open: Q1, Q3). No change to the booking flow before 7 January 2027 (the strategy's season freeze)." Order 4: "Pilot with 50 guides, six weeks, only once the data protection answer is written in (open: Q2). The pilot starts by 12 May 2027 at the latest, which leaves a week to read it before 30 June; past 12 May the bet goes back to the verdict, not a shorter pilot (PRD-001 D8)."

Order 3 and Order 4 gate the build and the pilot, not any one story's behaviour, so no story enforces them; they stay with Sam Rivera and the PRD. Every other rule above is quoted in the Constraints of each story it bears on, or handed off by id to the story that holds it: Rule 1 and Rule 9 in STORY-001, with Rule 1's opening clause and Rule 14 in STORY-019; Rule 8 and the travellers lines in STORY-015; Rule 4 in STORY-004 and STORY-016, split as the homes table sets; row 5 in STORY-005, STORY-010 and STORY-015, split the same way; Rule 10 in STORY-009; the phone-booking lines in STORY-008 and STORY-012.
