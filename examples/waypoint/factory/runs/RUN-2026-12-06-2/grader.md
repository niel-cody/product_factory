---
id: RUN-2026-12-06-2-grade
type: run
title: Grade for CTX-004, CTX-005, PER-001 to PER-014 at context
status: draft
station: context
owner: Sam Rivera
links: [CTX-004, CTX-005, PER-001, PER-002, PER-003, PER-004, PER-005, PER-006, PER-007, PER-008, PER-009, PER-010, PER-011, PER-012, PER-013, PER-014]
sources: [context/segments.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/seat-outfitter-owner.md, context/personas/seat-lead-guide-safety-call.md, context/personas/anti-operator-wants-a-back-office.md, context/personas/test-rushed-expert.md, context/personas/test-first-day-novice.md, context/personas/test-keyboard-only.md, context/personas/test-screen-reader.md, context/personas/test-slip-of-the-finger.md, record/track-record.md, factory/runs/RUN-2026-12-02-1/calibration.md, factory/runs/RUN-2026-12-05-2/safety-scan.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, record/metrics/listing-funnel.csv, context/strategy.md, factory/reversibility.yaml]
updated: 2026-12-06
graded: none
light: green
---

# Grade for CTX-004, CTX-005, PER-001 to PER-014 at context

## Inputs
- Output: `context/segments.md`, `context/personas/README.md`, the 14 persona files in `context/personas/`, the build-personas row in `record/track-record.md` (2026-12-02), and the two test-result files the README cites: `factory/runs/RUN-2026-12-02-1/calibration.md` and `factory/runs/RUN-2026-12-05-2/safety-scan.md`.
- Done when: personas are context, not a line station, so there is no `done_when` in `factory/line.yaml`. Graded against BUILD-SPEC.md section 8.2: "Waypoint ships five synthesis personas, one interview proto-persona and one anti-persona, every line labelled, and a grid with one deliberate gap and its validation plan."
- Definition of done: skills/build-personas/SKILL.md (that section only), with the skill's references for the templates and the safety rule.
- Sources read: every signal the outputs cite (guide interviews, support thread export, app store reviews, competitor pricing, booking funnel, group requests), both metric files, `context/strategy.md` (CTX-002, approved), the two test-result files, `factory/reversibility.yaml`, and the standards. Not read: any `input.md`, `outputs.md`, `audit.md` or `grader.md`. Interview 3's "in July" is the author's deliberate fixture fix and is not reported.
- Destination: the next action is the doer's rework of these drafts inside the workspace, `write-workspace-draft` (Green). The files sit in the team's own workspace, read by the team and by councils.
- Plan: about 150 figures, 612 labelled claims (395 evidence, 120 inference, 97 assumption), every link and source path in 16 files, every quote of three words or more. The output runs past 20,000 words over 16 files, so the passes should split by file into sub-agents; no sub-agent tool was available in this session, so passes 3 and 4 ran in sequence, file by file, and passes 5 to 7 read the whole set.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Every clause met; see the clause table below |
| Definition of done | pass | Every item met; see the item table below |
| Numbers | fail | About 150 traced, 0 wrong, 1 untraced (calibration.md's merged draft, finding 6) |
| Claims | fail | By level: L1 12, L2 13, L3 355, L4 0, L5 9, L6 0; test-result files 5 (calibration 4, safety scan 1, each for a test result); unsupported 1 (finding 1); three [I] or [E] lines say more than or other than their source (findings 2 to 4) |
| Labels | fail | Shares stated and recomputed agree on all 16 files (largest gap 0.014, PER-005: 0.81 stated, 46 of 56 = 0.82 with change log text excluded); three [I] lines carry no reasoning (finding 5) |
| Contract | pass | README "The call" has baseline with sources, two trade-offs, confidence 0.6 with what would raise and lower it, check date 2027-03-02 with what is read; the track record row matches it |
| Frontmatter | pass | Every required field present; every persona has `set`, `proto`, `cell`, `last_validated`, `evidence_count`; every `evidence_count` equals the distinct files its [E] labels cite; titles 65 characters or fewer; owner a person |
| Links | pass | Every linked id exists; every `sources` path exists; every file cited in an [E] is in `sources` and every source is cited |
| Voice | pass | No em dashes, no banned words, no title case headings, British spelling; quotes match their files word for word (two differ only in a capital letter) |
| Destination | pass | No names, contact details, employers or places smaller than a region; figures unique to one person or firm are banded; the only competitor named in a quote is a booking channel; next action is Green |

Done when, clause by clause (BUILD-SPEC.md 8.2):

| Clause | Result | Where |
|---|---|---|
| Five synthesis personas | pass | PER-001 to PER-005, each a composite of two or more people |
| One interview proto-persona | pass | PER-006, `proto: true`, heading "Proto-persona: ...", validation plan |
| One anti-persona | pass | PER-009, the only `set: anti` |
| Every line labelled | pass | Every claim line in the 16 files carries a label; unlabelled lines are headings, template tables, validation plans, change logs and method notes |
| A grid with one deliberate gap | pass | segments.md and README: the first-time traveller cell, marked as the deliberate gap |
| Its validation plan | pass | README "Validation plan for the first-time traveller": who, how to find them, five questions about past behaviour, done by 2027-03-02 (90 days from 2 December) |

Definition of done, item by item:

| Item | Result | Note |
|---|---|---|
| Three to five axes; every cell covered, gap that matters, or not a target | pass | Five axes; eight cells, each marked |
| Every persona follows the template; every line labelled; `evidence` within 0.05 of the labels | pass | Panel, seat and anti files follow `persona-template.md`; the five cards follow `test-personas.md` (sketches nine words or fewer); shares within 0.014 |
| Under 0.60: `proto: true`, says so in its heading, validation plan; same for every gap that matters | pass | PER-006 and PER-009 have both. The five cards are `proto: true` with plans; the card template sets their heading as "Type: name" and says the 0.60 bar does not apply to cards, and the README lists each with "(proto)" |
| Calibration done, merges proposed; realism marks recorded; safety scan clean; every persona a composite | pass | The README calibration table agrees with the "Leads to" lines in calibration.md for all 15 pairs; the PER-001 and PER-002 merge was proposed and declined; three realism marks recorded; the 5 December scan is clean, and my re-run of its search terms on today's files finds no new hits |
| README holds roster, grid, user panel, test personas, buyer and blocker seats, exactly one anti-persona | pass | All present; every roster cell matches its file's frontmatter |
| Every persona has `last_validated`, `evidence_count` and a person as owner; none removed | pass | PER-001 to PER-014 all present |

## Findings
1. Major. Claims and labels. segments.md line 22: "Sam Rivera agreed the axes and the grid on 2 December 2026, with one change: risk of the terrain became a line in the personas, not an axis. [E: Sam Rivera, 2026-12-02]". The line reports Sam's answer in the doer's words; nowhere in the file (line 22 or change log line 105) is Sam's answer quoted. Evidence: standards/artifact-frontmatter.md says a person's answer is evidence only "when it is written down where the grader can read it. Quote it in the artifact as "Sam Rivera answered: ..." with the date". With no quote, the [E] points at nothing the grader can read. Fix: quote Sam's 2 December answer word for word on that line, or relabel it [A]. Relabelled, the share would be 36 of 50 = 0.72, against the 0.74 stated.
2. Minor. Claims. solo-guide.md (PER-001) line 112: "Strongest: the calendar, channels and the worst day, all said unprompted. [I]". Evidence: the guide interviews (line 7) list "where their availability lives, how bookings reach them, what went wrong this season" as questions the interviewer asked. The interviewer's note (line 109) says only that "the calendar theme came up unprompted in five interviews". Fix: "the calendar, raised unprompted in five interviews; channels and the worst day, given in answer to questions".
3. Minor. Claims. traveller-who-plans-around-the-trip.md (PER-004): line 73 ("One traveller asked for the weather policy to be on the booking page, "not in the small print"") and the hotel in line 64 come from ticket 48266, a family of four. The composite line (line 25) names nine solo and couple tickets and leaves 48266 out, and PER-005 claims that ticket as a family booker. Evidence: support thread export lines 27 to 34. This blurs the line between PER-004 and PER-005, which the calibration relies on. Fix: cite a solo or couple source for the weather frustration (review 4 is already on line 72), or name 48266 in the composite and say it is shared with PER-005.
4. Minor. Claims. family-organiser.md (PER-005) line 36: "every family in the signals booked through it, even when they had to work round it. [I]". Evidence: the guide interviews, which this file cites, record that the new guide "has had two families ask by message and did not know how to make a private departure for them" (line 60), with no booking. Review 16 says "Families keep asking to book together". Fix: limit it to what holds, "every family in the support sample and the reviews booked through it". segments.md line 68 already limits it to the support export.
5. Minor. Labels. Three [I] lines give no reasoning. test-rushed-expert.md (PER-010) line 39: ""Block" closes a day for every guide at once; "cancel" means a weather cancellation with a full refund." new-guide.md (PER-003) line 81: "Nobody else checks it; the guide does, anxiously." outfitter-booking-manager.md (PER-002) line 83: "the owner or manager feels each one, though nobody reports it." Evidence: artifact-frontmatter.md and persona-template.md require the reasoning in the labelled sentence. Fix: add the "because" (for PER-003, the interview's "worried about cash flow", which would make it [E]), or relabel [A].
6. Minor. Numbers. factory/runs/RUN-2026-12-02-1/calibration.md line 70: the merged draft Sam was shown gives "scale from one guide to 15". Evidence: the guide interviews give outfitters of four guides (line 27) and 11 (line 79), banded elsewhere in the panel as "a handful to about a dozen". No source gives 15. The merge was declined, so no persona carries the figure. Fix: note the correction beside the merged draft ("one guide to about a dozen"), so the record of what Sam declined is accurate.

Not findings, for the record: three change logs hold bracketed label text inside the change description (PER-001 line 122 "[A]", PER-005 line 134 "[I]", PER-009 line 117 "[I]"). A plain count includes them and gives the stated shares. With them excluded, PER-001 is 0.81, PER-005 0.82 and PER-009 0.36, all within 0.05.

## Unverifiable
- segments.md line 22: Sam Rivera's 2 December agreement. No written answer exists that I may read (see finding 1).
- segments.md line 20: "No vertical starter exists yet in this install". An unlabelled method note about the factory, not the product. I did not read outside the cited sources to check it.
- calibration.md line 74 points to the run's `input.md` for Sam's decline of the merge. Not read, by rule. README line 134's "Sam Rivera declined it" traces to calibration.md's own line, which says so.
- Six files were edited by Sam Rivera on 6 December (segments, README, PER-001, PER-002, PER-004, PER-009). I graded them as they stand and cannot see what changed.

## Assumptions to state
- The calibration and realism marks of 2 December, and the safety scan of 5 December, still hold for the six files edited on 6 December. README line 138 states the assumption for the reworks of 3 to 5 December only.
- The 12 weeks to 29 November stand for the season ahead. The funnel, listing and group figures all come from that window.
- The six interviewed guides (recruited from active guides, two with a recent ticket) and the 15 tickets the support lead flagged are close enough to the market to build composites from. The README names both leans but the personas treat them as the population.
- `context/strategy.md` still rules out Waypoint becoming an outfitter's booking system. The not-a-target cell, the anti-persona and PER-008's "Waypoint will not take the safety call" all rest on it.
- The calibration "same" marks are one rater's judgement (the writing agent's). The README states this; a second rater could move the PER-001 and PER-004 overlap either way.

## Contract
- Baseline: about 150 figures (all traced but one: 0 wrong, 1 untraced); 612 labelled claims (355 at level 3, 13 at level 2, 12 at level 1, 9 at level 5, 5 test results, 1 unsupported, 120 inferences, 97 assumptions); 16 evidence shares recomputed, all within 0.05; 7 of 10 rubric rows pass.
- Trade-off: the cheapest fix is to quote Sam Rivera's 2 December answer on segments.md line 22. That costs one line and nothing else. Relabelling it [A] instead drops the segments share from 0.74 to 0.72. The five minors are one-line edits each.
- Confidence: high. Every cited source was read in full, and every figure was recomputed from its file. It would drop to medium if the 6 December edits changed what a persona does or wants, because the tests behind it predate them.
- Check date: 2026-12-07, the re-grade after the doer's fix.

GRADE: fail LIGHT: red
