---
id: RUN-2026-12-07-2-grade
type: run
title: Grade for CTX-004, CTX-005, PER-001 to PER-014 at context
status: draft
station: context
owner: Sam Rivera
links: [CTX-004, CTX-005, PER-001, PER-002, PER-003, PER-004, PER-005, PER-006, PER-007, PER-008, PER-009, PER-010, PER-011, PER-012, PER-013, PER-014]
sources: [context/segments.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/seat-outfitter-owner.md, context/personas/seat-lead-guide-safety-call.md, context/personas/anti-operator-wants-a-back-office.md, context/personas/test-rushed-expert.md, context/personas/test-first-day-novice.md, context/personas/test-keyboard-only.md, context/personas/test-screen-reader.md, context/personas/test-slip-of-the-finger.md, factory/runs/RUN-2026-12-02-1/calibration.md, factory/runs/RUN-2026-12-05-2/safety-scan.md, factory/runs/RUN-2026-12-06-2/grader.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, record/metrics/listing-funnel.csv, context/strategy.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-07
graded: none
light: green
---

# Grade for CTX-004, CTX-005, PER-001 to PER-014 at context

## Inputs
- Output: `context/segments.md` (CTX-004), `context/personas/README.md` (CTX-005) and the 14 persona files in `context/personas/` (PER-001 to PER-014), graded as a whole panel as they stand on 7 December. Also read, as test results the outputs cite: `factory/runs/RUN-2026-12-02-1/calibration.md` and `factory/runs/RUN-2026-12-05-2/safety-scan.md`.
- Done when: `factory/line.yaml` has no `context` station, so it holds no `done_when` for this output. I checked the clause the earlier grade (RUN-2026-12-06-2) quotes from BUILD-SPEC.md section 8.2: "Waypoint ships five synthesis personas, one interview proto-persona and one anti-persona, every line labelled, and a grid with one deliberate gap and its validation plan." I did not read BUILD-SPEC.md itself.
- Definition of done: skills/build-personas/SKILL.md, that section only.
- Sources read: every source the outputs cite, in full (the guide interviews, support thread export, app store reviews, competitor pricing summary, booking funnel, group requests, both metric files, `context/strategy.md`), the two test-result files, the earlier grade `factory/runs/RUN-2026-12-06-2/grader.md`, `factory/line.yaml`, `factory/reversibility.yaml` and the standards. Not read: any `input.md`, `outputs.md` or other run file, the skill's references (templates), or BUILD-SPEC.md. Interview 3's "in July" is the author's deliberate fixture fix and is not reported.
- Destination: the next action is copying this grade into the drafts' `graded` and `light` fields inside the workspace, `write-workspace-draft` (Green). The files stay in the team's own workspace, read by the team and by councils.
- Plan: about 150 actionable figures; 611 labelled claims (394 evidence, 120 inference, 97 assumption); 16 evidence shares; every link, source path and `evidence_count`; every quote of three words or more; the six findings of RUN-2026-12-06-2 re-checked. The output runs past 20,000 words over 16 files, so passes 3 and 4 should split by file into sub-agents; no sub-agent tool was available to this grading pass, so they ran in sequence, file by file, and passes 5 to 7 read the whole set.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Every clause met; see the clause table below |
| Definition of done | pass | Every item met; see the item table below |
| Numbers | pass | About 150 traced, 0 wrong, 0 untraced. Recomputed: 39,362 checkout starts less 24,975 bookings = 14,387; 656 of 24,975 double-bookings = 2.6%; 1,103 of 1,691 listings finished, 588 not (34.8%, "about a third"); 175 group requests over 12 weeks = 14.6 a week ("about 15"), 41 converted; 2,262 less 1,412 = 850; panel mean (0.80 + 0.81 + 0.77 + 0.80 + 0.81 + 0.40) / 6 = 0.73, synthesis mean 0.80 |
| Claims | fail | By level: L1 12, L2 13, L3 355 (Sam Rivera's quoted answer included), L4 0, L5 9, L6 0; test-result files 5, each for a test result; unsupported 0. Four lines say more than their source (findings 1 to 4, all minor) |
| Labels | pass | Shares stated and recomputed agree on all 16 files, largest gap 0.014 (PER-001: 0.80 stated, 48 of 59 = 0.81 with change log text excluded, 0.80 with it); every [I] line carries its reasoning |
| Contract | pass | README "The call": baseline with sources, two trade-offs, confidence 0.6 with what would raise and lower it, check date 2027-03-02 with what is read; the build-personas track record row matches it |
| Frontmatter | pass | Every required field present; every persona has `set`, `proto`, `cell`, `last_validated`, `evidence_count`; every `evidence_count` equals the distinct files its [E] labels cite; titles 65 characters or fewer; owner a person |
| Links | pass | Every linked id exists; every `sources` path exists; every file cited in an [E] is in `sources`, and every source is cited |
| Voice | pass | No em dashes, no banned words, no title case headings, British spelling; every quote of three words or more is in the file its line cites (two differ only in a capital letter) |
| Destination | pass | My re-run of every safety-scan search term on today's files finds no names, places smaller than a region, contact details, money amounts or figures unique to one person or firm; the next action is Green |

Earlier findings (RUN-2026-12-06-2), each checked against today's files:

| Earlier finding | Now |
|---|---|
| 1. segments.md: Sam's agreement labelled evidence with no quote | Fixed. Line 22 quotes Sam Rivera's 2 December answer with the date and `[E: Sam Rivera, 2026-12-02]`; the share stays 37 of 50 = 0.74 |
| 2. PER-001: "all said unprompted" | Fixed. Line 112 says only the calendar came up before it was asked, which matches the interviewer's note |
| 3. PER-004 draws on family ticket 48266 | Partly fixed. The weather frustration now cites review 4 (line 72). The hotel on line 42 still comes only from 48266 (finding 1) |
| 4. PER-005: "every family in the signals booked" | Fixed. Line 36 limits it to the tickets and reviews and names the two families the new guide could not book |
| 5. Three [I] lines with no reasoning | Fixed. PER-010 line 39, PER-003 line 81 and PER-002 line 82 each give their reason |
| 6. calibration.md merged draft gives 15 guides | Fixed. Line 73 adds a dated correction: no source gives 15; one guide to 11 |

Done when, clause by clause (BUILD-SPEC.md 8.2, as quoted in RUN-2026-12-06-2):

| Clause | Result | Where |
|---|---|---|
| Five synthesis personas | pass | PER-001 to PER-005, each citing two or more people |
| One interview proto-persona | pass | PER-006, `proto: true`, heading "Proto-persona: ...", validation plan |
| One anti-persona | pass | PER-009, the only `set: anti` |
| Every line labelled | pass | Every claim line carries a label; the unlabelled lines are headings, tables, card sketches, method notes, validation plans and change logs |
| A grid with one deliberate gap | pass | segments.md and README: the first-time traveller cell, marked as the deliberate gap |
| Its validation plan | pass | README "Validation plan for the first-time traveller": who, how to find them, five questions about past behaviour, done by 2027-03-02 |

Definition of done, item by item:

| Item | Result | Note |
|---|---|---|
| Three to five axes; every cell covered, gap that matters, or not a target | pass | Five axes; eight cells, each marked |
| Every persona follows the template; every line labelled; `evidence` within 0.05 of the labels | pass | The nine panel, seat and anti files share the same core sections, and the five cards share theirs; I could not read the templates themselves (see unverifiable). Shares within 0.014 |
| Under 0.60: `proto: true`, says so in its heading, validation plan; same for every gap that matters | pass | PER-006 and PER-009 have all three. The five cards are `proto: true` with plans and say in their opening line that they sit under the bar on purpose; the README lists each as "(proto)". The first-time traveller gap has its plan |
| Calibration done, merges proposed; realism marks recorded; safety scan clean; every persona a composite | pass | README calibration table agrees with the "Leads to" lines in calibration.md for all 15 pairs; the PER-001 and PER-002 merge was proposed and declined; three realism marks recorded; the 5 December scan is clean and its terms find nothing new today |
| README holds roster, grid, user panel, test personas, buyer and blocker seats, exactly one anti-persona | pass | All present; every roster cell (set, cell, evidence, proto, sources, last validated) matches its file's frontmatter |
| Every persona has `last_validated`, `evidence_count` and a person as owner; none removed | pass | PER-001 to PER-014 all present |

## Findings
1. Minor. Claims. traveller-who-plans-around-the-trip.md (PER-004) line 42: "so a cancellation does not cost me flights or a hotel I did not know were at risk." The hotel comes only from ticket 48266, a family of four, which PER-004's composite (line 25) leaves out and PER-005 claims (its line 25). Evidence: support thread export lines 27 to 34; no solo or couple ticket and no review mentions a hotel. This is what remains of the earlier finding 3. Fix: "flights or a weekend away", or name 48266 in the composite and say it is shared with PER-005.
2. Minor. Claims. family-organiser.md (PER-005) line 35: "Scale: acts for many, a family of four to nine." Ticket 48390, one of the three in the composite (line 25), is a parent booking for two teenagers, below the band's floor. Evidence: support thread export line 83; 48266 gives four (line 29) and 48412 nine (line 93). Fix: "two to nine people", or say the band comes from two of the three tickets.
3. Minor. Claims. outfitter-booking-manager.md (PER-002) line 80: "because the owner counted both unprompted. [I]". The interview notes give the near misses and the 16 people for 10 boats in the owner's answer under "What went wrong", one of the questions the interviewer asked (line 7), and the interviewer's note (line 109) says only the calendar theme came up unprompted. Fix: "because the owner counted both when asked what went wrong".
4. Minor. Claims. seat-outfitter-owner.md (PER-007) line 71: "since both outfitters weighed channels by bookings, fees and hours. [I]". Evidence: the guide interviews show the office manager weighing leaving against Waypoint's share of bookings and the hours of copying (lines 82 to 85), and the kayak owner choosing another site partly for taking the whole fare up front (line 34) while "fine with 12%". Neither weighs a channel by its fee. Fix: "since one outfitter weighed leaving against Waypoint's share of bookings and the hours of copying, and the other chose a site partly for its up-front fares".

Not findings, for the record: three change logs hold bracketed label text inside the change description (PER-001 "[A]", PER-005 "[I]", PER-009 "[I]"). A plain count includes them; with or without them every share is within 0.05.

## Unverifiable
- The persona and card templates in the skill's references: outside what this brief lets me read. I checked template conformance by the sections each file shares with its set, and by the earlier grade's line-by-line reading. A section missing from all files of a set would not show this way.
- The done-when clause: BUILD-SPEC.md not read; taken from its quotation in RUN-2026-12-06-2.
- segments.md line 22: Sam Rivera's 2 December answer is quoted in the artifact as the standard asks, written on 7 December. I cannot check the quote against a record made on the day.
- segments.md line 20: "No vertical starter exists yet in this install". An unlabelled method note about the factory, not the product; not checked outside the cited sources.
- calibration.md line 75 points to the run's `input.md` for Sam's decline of the merge. Not read, by rule; README line 134 traces to calibration.md's own line.
- What changed in the 6 and 7 December edits. I graded the files as they stand.

## Assumptions to state
- The 12 weeks to 29 November stand for the season ahead. The funnel, listing and group figures all come from that window.
- The six interviewed guides (recruited from active guides, two with a recent ticket) and the 15 tickets the support lead flagged are close enough to the market to build composites from. The README names both leans, but the personas treat them as the population.
- `context/strategy.md` still rules out Waypoint becoming an outfitter's booking system. The not-a-target cell, the anti-persona and PER-008's "Waypoint has decided not to take the safety call" rest on it.
- Sam Rivera's answer as quoted on segments.md line 22 is word for word what was said on 2 December.

## Contract
- Baseline: about 150 figures (all traced: 0 wrong, 0 untraced); 611 labelled claims (355 at level 3, 13 at level 2, 12 at level 1, 9 at level 5, 5 test results, 0 unsupported, 120 inferences, 97 assumptions); 16 evidence shares recomputed, all within 0.05; 9 of 10 rubric rows pass; 5 of the 6 earlier findings fixed, 1 partly.
- Trade-off: none needed to pass. The four minors are one-line edits each; finding 1 costs PER-004 its hotel example unless 48266 is shared openly with PER-005.
- Confidence: high. Every cited source was read in full and every figure recomputed from its file. It would drop to medium if the templates I could not read require a section every file in a set lacks.
- Check date: 2027-01-06, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green
