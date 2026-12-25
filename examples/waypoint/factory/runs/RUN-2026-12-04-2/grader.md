---
id: RUN-2026-12-04-2-grade
type: run
title: Grade for the Waypoint persona panel at station context
status: draft
station: context
owner: Sam Rivera
links: [CTX-004, CTX-005, PER-001, PER-002, PER-003, PER-004, PER-005, PER-006, PER-007, PER-008, PER-009, PER-010, PER-011, PER-012, PER-013, PER-014]
sources: [context/segments.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/seat-outfitter-owner.md, context/personas/seat-lead-guide-safety-call.md, context/personas/anti-operator-wants-a-back-office.md, context/personas/test-rushed-expert.md, context/personas/test-first-day-novice.md, context/personas/test-keyboard-only.md, context/personas/test-screen-reader.md, context/personas/test-slip-of-the-finger.md, factory/runs/RUN-2026-12-02-1/calibration.md, factory/runs/RUN-2026-12-04-2/safety-scan.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, record/metrics/listing-funnel.csv, context/strategy.md, factory/reversibility.yaml]
updated: 2026-12-04
graded: none
light: green
---

# Grade for the Waypoint persona panel at station context

## Inputs
- Output: `context/segments.md` (CTX-004), `context/personas/README.md` (CTX-005), all 14 persona files PER-001 to PER-014, and the build-personas row in `record/track-record.md`. Test results the outputs cite: `factory/runs/RUN-2026-12-02-1/calibration.md`, `factory/runs/RUN-2026-12-04-2/safety-scan.md`.
- Done when: personas are context, not a line station, so the done-when is BUILD-SPEC.md section 8.2: "Waypoint ships five synthesis personas, one interview proto-persona and one anti-persona, every line labelled, and a grid with one deliberate gap and its validation plan."
- Definition of done: skills/build-personas/SKILL.md, checked with its references (persona template, test-persona card, README format, calibration and safety rule).
- Sources read: all six files in `signals/`, both files in `record/metrics/`, `context/strategy.md` (approved), the two test-result files above, `factory/reversibility.yaml`. Not read, by rule: any run's `input.md`, `outputs.md` or `grader.md`.
- Destination: the next action is copying this grade into the `graded` and `light` fields of 16 workspace drafts and handing the findings back to the doer, class `write-workspace-draft` (Green). The files stay in the workspace, the team's own space.
- Plan: about 127 numbers (42 roster cells, 15 calibration rows, about 70 in prose), 627 labelled claims (371 `[E]`, 116 `[I]`, 140 `[A]`), 16 frontmatter blocks and their links and sources; passes run in sequence, every line of every file read against the signal it cites (no sub-agent tool in this session).

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Five synthesis personas (PER-001 to PER-005), one interview proto-persona (PER-006), one anti-persona (PER-009); persona lines labelled; one deliberate gap (the first-time traveller) with a validation plan due 2027-03-02 |
| Definition of done | pass | Five axes, all eight cells marked; every persona on the template; all 16 stated evidence shares match the labels; every file under 0.60 is `proto: true`, says so in its heading and has a validation plan; calibration, merge proposal, realism marks and safety scan recorded; README holds every required section and exactly one anti-persona; every persona has `last_validated`, `evidence_count` and a person as owner; PER-001 to PER-014 all present. Value errors are under Numbers and Frontmatter |
| Numbers | fail | about 127 checked: 121 traced, 4 wrong, 2 untraced |
| Claims | fail | by level: L1 10, L2 12, L3 335, L4 0, L5 9, L6 5 (unverifiable); unsupported 1 in full, 14 in part |
| Labels | fail | evidence share stated and recomputed agree in all 16 files (segments 0.80, README 0.34, PER-001 0.82 to PER-014 0.15); six composite lines and six other lines cite a file that does not hold what they say |
| Contract | pass | README "The call" has baseline with source, trade-off, confidence 0.6 with what would change it, check date 2027-03-02 with what is read; the track record row matches |
| Frontmatter | fail | PER-002 `evidence_count` and `sources`; PER-009 `title` |
| Links | pass | every linked id (CTX-001, CTX-002, CTX-004, PER-001 to PER-009) and every source path exists |
| Voice | pass | no em dashes, no banned words, sentence case throughout, British spelling |
| Destination | pass | no names, contact details, employers or places smaller than a region (own scan agrees with the safety scan); nothing Amber or Red is queued: "Proposed changes" is empty and the merge was declined |

## Findings
1. Blocker. Claims. PER-009 `anti-operator-wants-a-back-office.md`, line 77. "Words they use: "one system", "the office", "statement for the accountant". [E: signals/2026-11-18-guide-interviews.md]" labels the anti-persona's defining phrase as the outfitters' own words. Evidence: neither "one system" nor "the office" appears anywhere in the interview notes (searched all signals; no hit). The only close wording is "One calendar. I don't care whose." (line 37). The same file, line 59, says "One system for the whole business ... our reading, not a quote. [I]". A guess labelled evidence, on the persona that sets a roadmap boundary. Fix: keep "statement for the accountant" as `[E]` (notes, line 86) and move "one system" and "the office" to their own `[I]` line, or remove them.
2. Major. Numbers and frontmatter. PER-002 `outfitter-booking-manager.md`. `evidence_count: 3` and README roster "Sources 3" are wrong: the file cites four distinct files as evidence (interviews, support export, competitor pricing, and `context/strategy.md` at line 35), and `sources` omits `context/strategy.md`. Evidence: README line 41 defines the count as distinct "signal, metric and context files"; PER-007 and PER-008 count the strategy under the same rule. Fix: `evidence_count: 4`, add `context/strategy.md` to `sources`, set the roster cell to 4.
3. Major. Numbers and frontmatter. PER-009 has drifted between its frontmatter, body and README. (a) Body line 87 says "Evidence share 0.41"; frontmatter says 0.33 and the labels recompute to 13 of 39 = 0.33. (b) README roster line 34 gives last validated 2026-12-04; the file says `last_validated: 2026-12-03`, though README line 20 says counts are read from the frontmatter. (c) Frontmatter title "Proto-persona: the operator who wants Waypoint to run it"; the H1 and the README say "to run the business". Fix: body share 0.33; roster date 2026-12-03 (or move the file's date if it was validated on 4 December); one title in all three places.
4. Major. Labels. Six composite lines each cite one file while the line rests on two or three, so the cited file does not hold what the line says. PER-001 line 25 ("three guides writing app store reviews" cited to the interviews); PER-002 line 25 ("two support tickets" cited to the interviews); PER-003 line 25 (the interview and the listing funnel cited to the reviews); PER-004 line 25 ("nine travellers in the support sample" cited to the reviews); PER-005 line 25 (three support tickets and the guide interviews cited to the reviews); PER-008 line 27 ("four guides interviewed" cited to the reviews). These are the lines the safety rule leans on for "cites at least two different people". Evidence: each part named is in a different signal file, read in full. Fix: one line per source, as the 3 December rework did for other mixed lines.
5. Minor. Labels. Six lines borrow a phrase from a file or requester the line does not cite. PER-004 line 70 ("the small print" is support ticket 48266; cited to the reviews). PER-005 line 34 ("school holiday" is ticket 48390, "occasional bookers" is in no signal; cited to the reviews). PER-005 line 86 ("a family option" is review 8; cited to the support export). PER-006 line 66 ("one invoice" is the university club, ticket 48467; the one team request, 48302, asked for one trip and a company card). PER-009 line 49 ("send one invoice" is not in the interviews; it is ticket 48467). PER-008 line 25 (ratio and unsafe travellers come from the interviews; the strategy, cited, only says the guide decides whether a trip runs). Fix: cite the file that holds each phrase, or split the line.
6. Minor. Numbers. PER-002 line 62, "Keep weekday corporate team days, a large share of their trade". Evidence: the interview (line 88) says team days "make up a large share of their weekday trade". The base changed from weekday trade to all trade. Fix: "a large share of their weekday trade".
7. Minor. Claims. PER-007 line 58, "Waypoint is the one site they have to keep up by hand". Evidence: the owner interviewed "Updates Waypoint and SummitSeat 'most mornings' from the sheet" (interviews line 30); only the office manager's other site syncs (line 82). Fix: "For one of the two, Waypoint is the only site still kept up by hand."
8. Minor. Labels. PER-011 line 53, "Laptop at home in the evening, after a shift. [E: interviews]". Evidence: the interview gives "most of an evening" (line 57); no laptop, no shift. Fix: the evening as `[E]`, the device and shift as `[A]`.
9. Minor. Labels. One label per line, as the template rules. PER-006 line 40 holds two claims with two labels; PER-007 line 25 holds three claims (pays, signs, can say no) with two labels, "Signs" unlabelled. Fix: one line each.
10. Minor. Definition of done (template). PER-010 sketch, "Knows every screen, hunts for the word, never reads help.", is 10 words; the card template allows nine at most. Fix: drop one word.

## Unverifiable
- README lines 65, 67, 128 and 129 cite `factory/runs/RUN-2026-12-02-1/calibration.md`; line 131 cites `factory/runs/RUN-2026-12-04-2/safety-scan.md`. Run files are rung 6 and cannot be the evidence. I read both as test records: the 15-row calibration table recomputes from the answers in that file, the realism marks match, and my own scan of every output agrees with the safety scan.
- README line 131 is dated 2026-12-03 but cites a scan run on 4 December, and the README `sources` list the RUN-2026-12-03-2 scan, not the one cited. Recorded here, not as a finding, because both files exist.
- `context/segments.md` line 20 and PER-006 line 25 point to `factory/runs/RUN-2026-12-02-1/input.md` for Sam Rivera's answers, the "eight questions" and the declined merge. Not read, by rule.
- README line 85, the 0.41 share on 3 December: history with no file to check it against.
- Every "Approved by Sam Rivera" in the change logs.

## Assumptions to state
- The calibration and realism marks from 2 December still hold after the reworks of 3 and 4 December; neither test was re-run.
- About 850 guides "have gone quiet" (segments line 88) treats every registered guide who was not active in November as lapsed; some may never have listed.
- "Words they use" lines take the interview notes' typed wording as the guide's own words; the notes say quotes are only "as close to verbatim as typing allowed".
- Booking-funnel and group-request counts are weekly snapshots taken on 30 November; a later export could differ.
- The two outfitters interviewed stand for outfitters in general (stated in the README's confidence, not in PER-002 or PER-007).

## Contract
- Baseline: about 127 numbers (121 traced, 4 wrong, 2 untraced); 371 evidence claims (L1 10, L2 12, L3 335, L5 9, L6 5 unverifiable), 116 inferences, 140 assumptions; 1 claim unsupported in full, 14 in part; 6 of 10 rubric rows pass.
- Trade-off: the cheapest fix is about an hour of relabelling and three field edits. It costs the anti-persona its one "in their words" line, which leaves PER-009 resting on inference even more openly than it does now.
- Confidence: medium. Each finding traces to a file I read in full, so the findings are high confidence. Completeness is medium: 627 labelled lines checked in one sequential pass, so a paraphrase drift or two may have slipped through.
- Check date: 2026-12-05, the re-grade after the doer's fixes.

GRADE: fail LIGHT: red
