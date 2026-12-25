---
id: RUN-2026-12-03-2-grade
type: run
title: Grade for CTX-005 and its personas at station context
status: draft
station: context
owner: Sam Rivera
links: [CTX-004, CTX-005, PER-001, PER-002, PER-003, PER-004, PER-005, PER-006, PER-007, PER-008, PER-009, PER-010, PER-011, PER-012, PER-013, PER-014]
sources: [context/segments.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/seat-outfitter-owner.md, context/personas/seat-lead-guide-safety-call.md, context/personas/anti-operator-wants-a-back-office.md, context/personas/test-rushed-expert.md, context/personas/test-first-day-novice.md, context/personas/test-keyboard-only.md, context/personas/test-screen-reader.md, context/personas/test-slip-of-the-finger.md, record/track-record.md, factory/runs/RUN-2026-12-02-1/calibration.md, factory/runs/RUN-2026-12-03-2/safety-scan.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/listing-funnel.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, factory/reversibility.yaml]
updated: 2026-12-03
graded: none
light: green
---

# Grade for CTX-005 and its personas at station context

## Inputs
- Output: `context/segments.md` (CTX-004), `context/personas/README.md` (CTX-005), the 14 persona files PER-001 to PER-014 in `context/personas/`, the build-personas row in `record/track-record.md`, and the two test records they cite (`factory/runs/RUN-2026-12-02-1/calibration.md`, `factory/runs/RUN-2026-12-03-2/safety-scan.md`).
- Done when: personas are context, not a line station, so the done-when is BUILD-SPEC.md section 8.2: "Waypoint ships five synthesis personas, one interview proto-persona and one anti-persona, every line labelled, and a grid with one deliberate gap and its validation plan."
- Definition of done: skills/build-personas/SKILL.md, with the format templates in skills/build-personas/references/ (persona-template.md, readme-format.md, test-personas.md, calibration.md).
- Sources read: every file the outputs cite, each in full: the six signal files, the two metrics CSVs, `context/strategy.md`, and the two test records. Rules: grader rubric, artifact frontmatter, house style, output contract, `factory/reversibility.yaml`.
- Destination: the caller copies the grade and light into the frontmatter of draft context files in the workspace (`write-workspace-draft`, Green). The files stay drafts readable by the team. Nothing Amber or Red is queued: the PER-001 and PER-002 merge was declined and "Proposed changes" is empty.
- Plan: about 113 figures, 623 labelled claims (370 [E], 113 [I], 140 [A]), 16 frontmatter blocks with their links and source paths. No sub-agent tool was available, so passes 3 and 4 ran file by file in sequence; passes 5 to 7 read the whole set.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Five synthesis personas (PER-001 to PER-005, all 0.70 or above), one interview proto-persona (PER-006), one anti-persona (PER-009); every claim line labelled; one gap that matters (the first-time traveller) with a plan due 2027-03-02 |
| Definition of done | fail | "The safety scan clean" is not met: exact team sizes of the two interviewed outfitters appear in four files (finding 1). Axes, grid, protos, README sections, `last_validated`, `evidence_count` and owners all pass |
| Numbers | pass | 113 traced, 0 wrong, 0 untraced. Recomputed: 14,387 of 39,362 checkout starts (12 weeks to 29 November); 656 of 24,975 double-bookings = 2.6%; 1,103 of 1,691 listings finished; 175 requests and 41 converted, about 15 a week; 2,262 less 1,412 = 850; panel mean 0.71 and synthesis mean 0.80; all 16 evidence shares |
| Claims | fail | By level: L1 10, L2 12, L3 334, L4 0, L5 9, L6 5; unsupported 0. Five [E] lines say more than the file they cite (finding 5) |
| Labels | fail | Three PER-009 lines read the operator's wishes into sources that do not state them (finding 2). Evidence share stated equals recomputed in all 16 files (segments 36/45 = 0.80, README 14/40 = 0.35, PER-009 16/39 = 0.41, the rest likewise) |
| Contract | pass | README "The call" has a sourced baseline, two trade-offs, confidence 0.6 with what would change it, and a check date with what is read; the track record row matches it |
| Frontmatter | pass | All required fields present; titles 26 to 62 characters, sentence case; owner a person; persona fields `set`, `proto`, `cell`, `last_validated`, `evidence_count` present and agree with the README roster |
| Links | pass | Every linked id (CTX-001, CTX-002, CTX-004, PER-001 to PER-009) and every source path exists |
| Voice | pass | No em or en dashes, no banned words, no title-case headings, British spelling |
| Destination | pass | No names, contact details or places smaller than a region; nothing Amber or Red set to run without a person. The team-size figures fail the skill's own safety rule, not the destination table |

## Findings
1. Major. Definition of done (safety scan clean). `context/segments.md` line 27, `context/personas/README.md` line 179, `outfitter-booking-manager.md` line 31 and `seat-outfitter-owner.md` line 31 give the exact team sizes of the two interviewed outfitters: "four and 11 guides". Evidence: the skill's safety table (references/calibration.md, "Safe") lists "a figure unique to one person (their salary, their exact team size)" and says to write a band. The guide interviews give these as one owner's business ("Four guides including himself") and one office manager's employer ("11 freelance guides"). The safety scan (safety-scan.md line 10) searched for `11 freelance`, so "11 guides" was never matched, and README line 129 then states "figures unique to one person written as bands" on the strength of that scan. Next to "a small kayak outfitter" (PER-002 line 25) the four-guide figure narrows to one interviewee's firm. Fix: replace the pair with a band in all four lines (for example "teams of a handful to a dozen guides"), add bare team-size patterns such as `\d+ guides` to the scan, re-run it and keep README line 129 in step.
2. Major. Labels. `anti-operator-wants-a-back-office.md`: the summary (line 25, "wants Waypoint to be its booking system, rota, payroll and accounts", [E: context/strategy.md]), the job at line 48 ("rotas, bookings and guides in one place", [E: guide interviews]) and the goal at line 59 ("One system for the whole business", [E: guide interviews]) carry evidence labels their sources do not back. Evidence: the strategy (line 63) says only what Waypoint will not do, not that any business wants it, and no source mentions payroll. The interviews show both outfitters asking Waypoint to read their own system ("Read our calendar feed like Trailhaus does"; "One calendar. I don't care whose."). The persona says so itself at line 35 ("No interviewee said so; both outfitters asked Waypoint to read their own system") and line 87 ("our reading of them"). The file discloses the reading, so this is not a blocker, but the labels contradict the body. Fix: relabel the three lines [I], each with its reasoning in the sentence. The share falls from 16/39 = 0.41 to 13/39 = 0.33; PER-009 is already proto, so its status does not change. Update the README roster to match.
3. Minor. Template (grid). `outfitter-booking-manager.md` line 35 calls the outfitter-on-Waypoint-alone cell "an empty low-stakes gap". Evidence: `segments.md` lines 48 and 56 and README line 50 mark it "not a target", and readme-format.md treats "gap" and "not a target" as different marks. Fix: "is not a target, by the strategy's choice".
4. Minor. README line 67. The PER-001 and PER-004 overlap is described as "about cancellations and what a good week looks like". Evidence: README line 137 and calibration.md (PER-001 answers 3 to 5, PER-004 answers 3 to 5) mark the pair the same on questions 3, 4 and 5. Question 4 (nobody to convince) is missing from the line councils will act on. Fix: name all three questions.
5. Minor. Claims. Five [E] lines say more than the file they cite. `corporate-team-organiser.md` line 34 cites the support export for "teams of 14 and 11", but the 11 comes from review 14. Line 39 cites the reviews for "a climbing or kayaking day", but that comes from the interviews. `seat-outfitter-owner.md` line 25 cites the competitor summary for "Signs" and "Can say no", but those come from the interviews. `new-guide.md` line 29 says "walking or climbing leader", but the interview is a hill walking leader and the file's own line 104 says the review names no activity. `test-slip-of-the-finger.md` line 66 says the seat shortfall is "found only after paying for some of them", but ticket 48412 shows the eight-place limit before booking and no signal describes finding it after paying. Fix: split each line to its two sources, or cut the words the source does not hold.
6. Minor. Definition of done (calibration). The distinct test covered only the six panel personas (README line 126). The two seats also sit on councils (persona-template.md, "Buyer and blocker seats") and were not calibrated. PER-007 is drawn from the same two outfitter interviews as PER-002, and PER-008 shares its cell and most of its guides with PER-001. Evidence: references/calibration.md: "A persona that has not passed them does not sit on a council." Fix: run the five questions for PER-007 against PER-002 and PER-008 against PER-001, or record in README "Tests" why seats are exempt.

## Unverifiable
- README lines 126 and 127 and calibration.md: the realism marks are attributed to Sam Rivera, and the calibration "same or different" marks were made by the agent that wrote the personas (README line 131 says so). The records are internally consistent and match the README, but they are rung 6 and I cannot confirm a person gave the marks.
- The persona change logs say Sam Rivera approved the roster and the rework. These are metadata and cannot be checked from the outputs.

## Assumptions to state
- The approved strategy (CTX-002) holds through June 2027. The "not a target" cell, the anti-persona and both seats' "can block" lines depend on its "will not do" list.
- Six interviews with active guides and 15 tickets chosen for product review are enough to set five axes for the whole market. The README states this bias for confidence, but segments.md does not state it for the axes.
- Trip length and experience are shown as positions rather than grid axes, on the assumption that they do not create a cell that matters (for example, a first-season guide who sells on several routes).
- Some of the 14,387 checkout starts that did not convert come from first-time travellers. The gap's "why it matters" rests on this. The file says starts are not people, but not that the leavers' experience level is unknown.
- One rater's realism marks stand for how the segments would answer.

## Contract
- Baseline: 113 figures (113 traced, 0 wrong, 0 untraced); 623 claims (370 evidence: L1 10, L2 12, L3 334, L5 9, L6 5; 113 inference; 140 assumption; 0 unsupported); 7 of 10 rubric rows pass.
- Trade-off: the cheapest fix is to band the team sizes in four lines, widen and re-run the scan, and relabel three PER-009 lines. It costs the scale axis its two concrete figures and takes PER-009's share from 0.41 to 0.33.
- Confidence: high. Every cited signal, CSV and the strategy were read in full and every figure was recomputed. It would drop if the realism marks in calibration.md turned out not to be a person's.
- Check date: 2026-12-04, the re-grade after the doer's fixes.

GRADE: fail LIGHT: red
