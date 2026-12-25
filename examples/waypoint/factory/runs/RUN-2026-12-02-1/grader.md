---
id: RUN-2026-12-02-1-grade
type: run
title: Grade for the Waypoint persona panel at station context
status: draft
station: context
owner: Sam Rivera
links: [CTX-004, CTX-005, PER-001, PER-002, PER-003, PER-004, PER-005, PER-006, PER-007, PER-008, PER-009, PER-010, PER-011, PER-012, PER-013, PER-014]
sources: [context/segments.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/seat-outfitter-owner.md, context/personas/seat-lead-guide-safety-call.md, context/personas/anti-operator-wants-a-back-office.md, context/personas/test-rushed-expert.md, context/personas/test-first-day-novice.md, context/personas/test-keyboard-only.md, context/personas/test-screen-reader.md, context/personas/test-slip-of-the-finger.md, record/track-record.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, record/metrics/listing-funnel.csv, context/strategy.md, factory/runs/RUN-2026-12-02-1/calibration.md, factory/runs/RUN-2026-12-02-1/outputs.md, factory/reversibility.yaml]
updated: 2026-12-02
graded: none
light: red
---

# Grade for the Waypoint persona panel at station context

## Inputs
- Output: `context/segments.md` (CTX-004), `context/personas/README.md` (CTX-005), the 14 persona files PER-001 to PER-014 in `context/personas/`, and the new row in `record/track-record.md`.
- Done when: no station on the line runs `build-personas`, so the done-when is BUILD-SPEC.md section 8.2: "Waypoint ships five synthesis personas, one interview proto-persona and one anti-persona, every line labelled, and a grid with one deliberate gap and its validation plan."
- Definition of done: `skills/build-personas/SKILL.md`, the `## Definition of done` section only.
- Sources read: all five files in `signals/`, `record/metrics/marketplace-monthly.csv`, `record/metrics/listing-funnel.csv`, `context/strategy.md`, and as evidence of the three tests `factory/runs/RUN-2026-12-02-1/calibration.md` and `outputs.md`. Not read, by rule: `factory/runs/RUN-2026-12-02-1/input.md`.
- Destination: the files stay in the workspace as drafts. The next action is a person reviewing the panel and the grade being copied into `graded` and `light`, class `write-workspace-draft` (Green). Contacting people for the validation plans is `publish-or-send` (Red) and sits with Sam Rivera in `outputs.md`, not set to run.
- Plan: about 89 figures (each repeated figure counted once), 367 `[E]` claims across 16 files, 584 labels in all, 10 cited paths. Passes run in sequence, file by file, because this grader ran as a single sub-agent.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Five synthesis personas (PER-001 to PER-005), one interview proto-persona (PER-006), one anti-persona (PER-009), every content line labelled, one deliberate gap (the first-time traveller) with a plan in the README: who, how found, five questions, due 2027-03-02 |
| Definition of done | fail | Item 1: one cell is marked "gap" (low stakes), not one of the three marks (finding 7). Item 4: the safety scan is not clean on one figure (finding 10). All other items met |
| Numbers | fail | 86 traced, 3 wrong, 0 untraced |
| Claims | fail | by level: L1 10, L2 11, L3 318, L4 0, L5 9, L6 19 (all `input.md`, unverifiable); unsupported 6 |
| Labels | fail | evidence share stated and recomputed agree in all 16 files (largest gap 0.00); two inferences carry `[E]` (findings 4 and 5) |
| Contract | pass | README "The call": baseline with source, two trade-offs, confidence 0.6 with what would change it, check date 2027-03-02 with what is read. Track record row matches |
| Frontmatter | pass | Every required field present; ids, types, station `context`, a person as owner; titles 65 characters or fewer; `set`, `proto`, `cell`, `last_validated`, `evidence_count` on every persona |
| Links | pass | Every linked id exists (CTX-001, CTX-002, CTX-004, PER-001 to PER-014); every source path and every `[E]` path exists |
| Voice | pass | No em or en dashes, no banned words, British spelling, sentence-case headings |
| Destination | pass | No names, contact details or a named party's figures; nothing Amber or Red is set to run without a person |

Definition of done, item by item:

| Item | Result |
|---|---|
| Three to five axes; every cell marked covered, gap that matters, or not a target | Five axes, pass. Cells: fail on one cell (finding 7) |
| Every persona follows the template; every line labelled; `evidence` within 0.05 | Pass. Template checked against BUILD-SPEC.md 8.2 step 2 only (see unverifiable) |
| Under 0.60 is `proto: true`, says so in its heading, has a validation plan; so does every gap that matters | Pass. PER-006 and PER-010 to PER-014 all three; PER-009 sits at 0.60 and is not proto; the first-time traveller gap has a plan |
| Calibration done, merges proposed; realism marks recorded; safety scan clean; every persona a composite | Calibration done (`calibration.md`, 15 pair totals match the README table); merge of PER-001 and PER-002 proposed; three realism marks recorded. Safety scan: fail on one figure (finding 10). Composites: pass, though PER-003 rests on two people, one of them heavily |
| README holds roster, grid, user panel, test personas, buyer and blocker seats, exactly one anti-persona | Pass |
| `last_validated`, `evidence_count`, a person as owner; no persona removed | Pass. Every `evidence_count` equals the distinct signal, metric and context files the persona cites |

## Findings
1. Major. Numbers. `context/segments.md`, "Considered and dropped", price sensitivity. "every interviewed guide called 12% fair or was fine with it" is wrong. Evidence: `signals/2026-11-18-guide-interviews.md` gives three of six: Ines (happy with 12%), Tomasz (fine with 12%), Margaux (12% is fair). Callum, Astrid and Priya say nothing about commission. The reason for dropping the axis leans on this figure. Fix: "three of six interviewed guides called 12% fair; the other three did not raise commission", and say whether that still justifies dropping the axis.
2. Major. Claims. `context/segments.md` grid notes, PER-006 cell, and PER-006 "Snapshot", Channels. "Team requests in the signals ended in email quotes and bank transfers off Waypoint" `[E: signals/2026-11-24-support-thread-export.md]` does not say what the source says. Evidence: the support export holds one team request (48302); one guide replied with an email quote, outcome "Unknown", and no bank transfer is mentioned. The bank transfer comes from the outfitter office manager in the guide interviews. `signals/2026-11-26-app-store-reviews.md` review 14 records a team of 11 whose hike a guide "on here" set up as a private trip, which reads as a team booked through Waypoint; PER-006 cites that review elsewhere. The PER-006 cell placement ("one route of several") rests on this line. Fix: cite each part to its source, state the counter-example, and check the cell placement.
3. Major. Numbers. `context/segments.md` axes table (Scale), PER-002 Snapshot (Scale) and PER-007 Snapshot. "four to 15 guides" is wrong at the top end. Evidence: the guide interviews give two outfitters, four guides (Tomasz, including himself) and 11 (Priya); 15 appears in no source. In segments the figure is also cited to the support export, which says nothing about outfitter size. The same stretch appears in PER-006 Snapshot: "a team of 10 to 20" against 12 to 20 in the interviews (11 and 14 elsewhere in the signals). The README's "what would change it" then treats "the two outfitters" as outfitters "with five or more guides", which one is not. Fix: write "four to 11 guides" (or say a band is used for safety and keep it inside the evidence), cite the interviews, and correct the README line.
4. Major. Labels. PER-005 "What makes them switch or quit", second line. "What makes them leave is a ruined day: a cancellation after a long drive, or arriving to find no booking" carries `[E: signals/2026-11-26-app-store-reviews.md]`, but no review or ticket shows a family leaving or not rebooking. Evidence: reviews 1 and 7 and ticket 48266 show a one- or two-star review after a ruined day; ticket 48390's parent raised the review to three stars after the refund. The README seats table repeats it as "no rebooking". This is the line written in the realism correction, so later councils will lean on it. Fix: label it `[I]` with the reasoning, keep the traced next line ("turns straight into a one-star review") as `[E]`, and add the question to a validation plan.
5. Major. Labels. PER-009 "Snapshot", Channels. "would happily make Waypoint the only one, if Waypoint did everything" carries `[E: signals/2026-11-18-guide-interviews.md]`. Evidence: no interviewee says it; both outfitters asked Waypoint to read their own system ("Read our calendar feed like Trailhaus does"). The same file calls the composite operator "our reading of them" `[I]`. Fix: relabel `[I]`.
6. Minor. Claims. Split citations, where one half of a line comes from the cited file and the other half from a different one. `context/segments.md` axes table: Side (traveller half is in the support export, cited to interviews), Scale (guide half is in the interviews, cited to support), Experience (repeat travellers are in the support export, cited to interviews). PER-005 "switch or quit" line 1 (the four-star review is in the app store reviews, cited to support). PER-008 "Power", line 1 (the strategy says only that the guide decides whether a trip runs; group size and who is safe come from the interviews). PER-007 "Power", "Can block" (the strategy says the outfitter measure is "not yet tracked", not that it counts them). Fix: cite both files or split the line.
7. Minor. Definition of done. `context/segments.md` grid and README gaps table. The outfitter-on-Waypoint-alone cell is marked "gap" with "low stakes" and "None needed", which is not one of covered, gap that matters, or not a target. Fix: mark it "not a target" and keep the reason.
8. Minor. Claims. README "Buyer and blocker seats". PER-004 and PER-005 are shown as "Can say no: yes", and the note under the table says these columns come from each persona's "Power over the decision". Both personas' Power sections say "Can block: nothing formally". Fix: align the table with the persona files, or change the persona lines.
9. Minor. Claims. PER-007 "A day in the life", first line. "hears from the office that Waypoint caused five clashes". Evidence: the office manager says "Every one of the five was a seat that was sold somewhere else first. Not one was a Waypoint fault as such." Fix: "five clashes on Waypoint".
10. Minor. Destination (safety scan). PER-002 "measures" and PER-007 "day in the life" keep "five in one October", a figure unique to one interviewee, while the README's safety test says such figures were written as bands. Low risk in an invented workspace, but the test record does not match the files. Fix: band it ("several in the busiest month") or correct the test line.
11. Minor. Claims. 19 `[E]` labels, the README "Tests" lines and every persona change log, cite `factory/runs/RUN-2026-12-02-1/input.md`. A run file sits on rung 6 and cannot be the source, and the grader may not read it, so these are unverifiable by design. They count towards evidence shares: the README would be 0.27 without them, not 0.33. Fix: cite `calibration.md` for the calibration and realism lines, which it records, and record the approvals in `decisions/` or leave change-log lines as metadata outside the label count.

## Unverifiable
- The 19 claims citing `factory/runs/RUN-2026-12-02-1/input.md`: Sam Rivera agreeing the axes, declining the merge, approving each persona, the interview answers behind PER-006, and the safety scan having been run. Not read, by rule. Calibration and realism marks were checked in `calibration.md` instead and agree with the README.
- Template conformance: the skill's persona and test-card templates sit outside the four inputs. Checked against BUILD-SPEC.md 8.2 step 2 only (snapshot and grid position, jobs, worst day, goals, frustrations, measures, switch or quit, how they talk). Every panel and seat persona has all of these; PER-009 skips the worst day with a stated reason.

## Assumptions to state
- The six interviewees (recruited from active guides, two with recent tickets) and the 15 flagged tickets stand for their wider groups.
- 14,387 unfinished checkout starts are read as people ("nobody in our signals is one of those people"); the CSV counts starts, and one person can start several times.
- Bookings in the funnel come from checkout starts in the same 12 weeks.
- The `converted` column in the group requests file means booked on Waypoint.
- The "same or different" calls in calibration were made by the same agent that wrote the files, with no second rater, so the distinctness test is not independent.
- Bet 2 of the approved strategy stays as written, since the README's call depends on its timing.

## Contract
- Baseline: 89 figures (86 traced, 3 wrong, 0 untraced); 367 evidence claims (10 at level 1, 11 at level 2, 318 at level 3, 9 at level 5, 19 at level 6 and unverifiable), 6 unsupported, 6 partly mis-cited; evidence shares match in 16 of 16 files; 6 of 10 rubric rows pass.
- Trade-off: the cheapest fix is ten line edits and two relabels across segments, README, PER-002, PER-005, PER-006, PER-007, PER-008 and PER-009. It costs PER-005 one `[E]` and PER-009 one `[E]` (both shares fall, PER-009 to about 0.57, under the 0.60 bar, which would make it a proto-persona unless another source is found), and it may move PER-006 out of the "one route of several" cell.
- Confidence: high on the numbers and labels, each recomputed from files read in full; medium overall, because 19 claims rest on a run file I may not read and the templates were checked against the spec only. Reading `input.md` through a person, or the skill's templates, would change it.
- Check date: 2026-12-21, the re-grade after the doer's fixes.

## Track record row
Per the caller's instruction not to edit any output, this grader did not append its own row to `record/track-record.md`. The row to append:

| Date | Skill | Artifact | Call | Confidence | Check date | Outcome | Note |
|---|---|---|---|---|---|---|---|
| 2026-12-02 | verify-before-send | CTX-005 | fail at context: three wrong figures, two inferences labelled evidence, one claim contradicted by its own signals | high | 2026-12-21 | open | RUN-2026-12-02-1 |

GRADE: fail LIGHT: red
