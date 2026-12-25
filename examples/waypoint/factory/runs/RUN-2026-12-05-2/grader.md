---
id: RUN-2026-12-05-2-grade
type: run
title: Grade for CTX-004, CTX-005 and PER-001 to PER-014 at context
status: draft
station: context
owner: Sam Rivera
links: [CTX-004, CTX-005, PER-001, PER-002, PER-003, PER-004, PER-005, PER-006, PER-007, PER-008, PER-009, PER-010, PER-011, PER-012, PER-013, PER-014]
sources: [context/segments.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/seat-outfitter-owner.md, context/personas/seat-lead-guide-safety-call.md, context/personas/anti-operator-wants-a-back-office.md, context/personas/test-rushed-expert.md, context/personas/test-first-day-novice.md, context/personas/test-keyboard-only.md, context/personas/test-screen-reader.md, context/personas/test-slip-of-the-finger.md, record/track-record.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, record/metrics/listing-funnel.csv, context/strategy.md, factory/runs/RUN-2026-12-02-1/calibration.md, factory/runs/RUN-2026-12-05-2/safety-scan.md, factory/reversibility.yaml]
updated: 2026-12-05
graded: none
light: green
---

# Grade for CTX-004, CTX-005 and PER-001 to PER-014 at context

## Inputs
- Output: `context/segments.md` (CTX-004), `context/personas/README.md` (CTX-005), the 14 persona files in `context/personas/` (PER-001 to PER-014), and the build-personas row in `record/track-record.md`. Test-result files read as outputs: `factory/runs/RUN-2026-12-02-1/calibration.md`, `factory/runs/RUN-2026-12-05-2/safety-scan.md`.
- Done when: personas are context, not a line station, so there is no `done_when` in `factory/line.yaml`. The bar is BUILD-SPEC.md section 8.2: "Waypoint ships five synthesis personas, one interview proto-persona and one anti-persona, every line labelled, and a grid with one deliberate gap and its validation plan."
- Definition of done: skills/build-personas/SKILL.md, with its references (persona template, card template, README and segments format, the safety rule).
- Sources read: the four signal notes and two signal CSVs, both metric CSVs and `context/strategy.md`, each in full; the two test-result files; `factory/reversibility.yaml`.
- Destination: the outputs stay drafts in the workspace, read by councils and QA skills. The next action is the caller copying this grade into each file's `graded` and `light` fields, class `write-workspace-draft` (Green). Nothing Amber or Red is queued: the one merge proposed was declined, and no persona is set to be sent or published.
- Plan: about 186 figures in prose plus 132 table cells (roster 42, calibration 90); 611 labelled claims (394 [E], 120 [I], 97 [A]); 31 link ids and 54 source paths. Passes 3 and 4 run in sequence, file by file, because no sub-agent tool was available to this grader; passes 5 to 7 read the whole panel.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Five synthesis personas (PER-001 to PER-005), one interview proto-persona (PER-006), one anti-persona (PER-009); every persona line labelled; the grid has one deliberate gap (the first-time traveller) with a validation plan due 2027-03-02 |
| Definition of done | fail | Five of six items met. "Every persona follows the template" fails on section counts in PER-002 and PER-009 (finding 5), and the README rule on "(proto)" is missed in six lines (finding 4) |
| Numbers | pass | about 186 traced, 0 wrong, 1 untraced (an unlabelled method line, see unverifiable); 132 table cells re-derived from the persona files and calibration.md, all match |
| Claims | fail | by level: L1 12, L2 13, L3 355, L4 0, L5 9, L6 0; test-result files 5 (permitted for test claims); unsupported 0; three [E] lines go past their source (finding 2) |
| Labels | fail | Unlabelled claims in segments.md (finding 1). Evidence share stated against recomputed, all 16 files: segments 0.77/0.766, README 0.4/0.400, PER-001 0.8/0.800, PER-002 0.81/0.814, PER-003 0.77/0.774, PER-004 0.8/0.804, PER-005 0.81/0.807, PER-006 0.4/0.400, PER-007 0.78/0.780, PER-008 0.73/0.727, PER-009 0.34/0.343, PER-010 0.13/0.133, PER-011 0.59/0.588, PER-012 0.08/0.083, PER-013 0.23/0.231, PER-014 0.17/0.167 |
| Contract | fail | The call's confidence is given for the panel, not the call (finding 3); baseline, trade-off and check date present |
| Frontmatter | pass | All required fields present; ids unique; titles 26 to 63 characters, sentence case; `proto: true` on every file under 0.60; `evidence_count` matches the distinct [E] files in all 14 personas; every [E] path is in `sources` and every source is cited |
| Links | pass | All 31 linked ids exist; all 54 source paths exist |
| Voice | pass | No em dashes, no banned words, no title case headings, British spelling |
| Destination | pass | No real names, contact details, employers or places smaller than a region in any file (own scan, same result as safety-scan.md); figures unique to one person or firm are banded; next action Green |

## Findings
1. Major. Labels. `context/segments.md` lines 18 and 37. Two lines state findings about the market with no label: "Five axes divide the Waypoint market. Two of them, side and scale, cut together, so the grid's rows are the four roles they make." and "Each axis splits needs in the signals, not only in theory:". Line 20 also says "Sam Rivera agreed the axes and the grid on 2 December 2026", unlabelled and unquoted, and that agreement is what makes the gap deliberate. Evidence: `standards/artifact-frontmatter.md` defines a claim as "a line that says something is true about people, the product or the world", with only headings, change log lines, validation plan questions and open questions exempt; the passes reference says "A claim with no label is a major." The README labels its own opening summary [I] (README line 18), so the panel already treats such lines as claims. Fix: label lines 18 and 37 [I], with the reasoning inside each line; for line 20, quote Sam Rivera's agreement with its date and label it `[E: Sam Rivera, 2026-12-02]`, or move the sentence to the change log. Then recompute `evidence` (36 of 49 = 0.73 with two [I] added).
2. Minor. Claims. Three [E] lines say more than the source they cite.
   - `solo-guide.md` line 53: "It takes under an hour, so in busy weeks it gets skipped." Evidence: the interview notes (line 16) say "Takes about 40 minutes. In busy weeks she skips it." The "so" adds a cause the source does not give. Fix: "It takes under an hour, and in busy weeks it gets skipped."
   - `traveller-who-plans-around-the-trip.md` line 70: "Cancellation policies differ between trips from the same guide, with no warning." Evidence: ticket 48377 records only that the traveller asked why policies differ "between trips from the same guide"; nothing about a warning. Fix: drop "with no warning", or give it its own [I] line with the reasoning.
   - `traveller-who-plans-around-the-trip.md` line 95 gives "the small print" as this persona's words. Evidence: in the support export it comes from ticket 48266, a family of four (line 33), which is not among the nine tickets line 25 names as this composite and is one of PER-005's three. Fix: keep the phrase with PER-005, or say it was heard from a family.
   Each core fact is in its source and none changes a figure or a product decision, so this is minor.
3. Minor. Contract. README "The call", line 185: "Confidence in the panel as a whole: medium, 0.6." The call is that the first-time traveller is the gap that matters most and that its plan should run before bet 2's wording is settled. No confidence is given for that call, yet the track record row (line 7) records 0.6 as the call's confidence. Evidence: `standards/output-contract.md` asks for the confidence of the call, and the README format asks for "Which gap or proto-persona matters most, with baseline, trade-off, confidence and check date." Fix: state the confidence in the call itself, with what would change it, and make the row match.
4. Minor. Definition of done (README rule). README lines 148, 152, 155, 157 and 158 (the calibration table) and line 190 (the check date) name PER-006 without "(proto)". Evidence: the README format says "Every proto-persona appears with '(proto)' wherever the README names it, because councils copy names from here." Fix: add "(proto)" after PER-006 on those six lines.
5. Minor. Definition of done ("every persona follows the template"). `outfitter-booking-manager.md` has seven frustrations (lines 71 to 77) where the template asks for three to six. `anti-operator-wants-a-back-office.md` has two goals (lines 60 to 61) and two frustrations (lines 65 to 66) where the template asks for three to five and three to six. Its day section (line 56) is labelled [I] and does not list what would fill it, where the template says a section with nothing known "says so, labelled [A], and lists what would fill it". Fix: fold two PER-002 frustrations into one. Add a third goal and frustration to PER-009, or say in the section why there are only two. Relabel its day line [A] and name what would fill it.

## Unverifiable
- README line 134 and calibration.md: that Sam Rivera declined the PER-001 and PER-002 merge. calibration.md states it and points to the run's input.md, which this grader may not read. Traced to the test-result file only.
- calibration.md realism marks ("Sam Rivera: sounds right" and "off"): recorded in the test-result file. There is no other record of the person's marks that this grader may read.
- `corporate-team-organiser.md` line 25: "Sam Rivera answered eight questions on 2 December 2026". The count and the answers behind the [A] lines sit in the run record, which this grader may not read. Counted as the one untraced figure. It is an unlabelled method line, not a claim, so it is not a finding.
- `segments.md` line 20: Sam Rivera's agreement on 2 December. No dated record is readable beyond the change log (see finding 1).
- `npm run check` was not run, because it reads files outside this brief. The quote check was run by this grader instead: every quote of three words or more on a single-source [E] line appears in its file. Two match only if case is ignored: "a family option" (`family-organiser.md` line 95, source "A family option") and "Minimum group size" (`test-first-day-novice.md` line 136, source "minimum group size"). If the check script is case-sensitive, both will trip it.
- The calibration marks were made by the persona writer, with no second rater (README line 140 says so). The independence of the distinct test cannot be checked.

## Assumptions to state
- The guide who wrote app store review 5 is not the first-season guide interviewed. Both describe a slow first listing and an unclear deposit, and reviewers are anonymous. If they are the same person, PER-003 rests on one person and fails the two-people composite rule.
- The anti-persona PER-009 needs no calibration. The README explains why the seats were not calibrated, but says nothing about PER-009, which can sit on councils.
- The "says so in its heading" item of the definition of done does not apply to the five test cards. Their heading format is fixed by the card template, and they mark proto in frontmatter, in the README and on the line under the heading.
- PER-006's `last_validated` of 2026-12-05 is the right start for its 90-day clock. The template names the day an interview proto-persona was written, which was 2 December.
- The competitor summary of 20 November still describes Trailhaus's 15% fee and calendar read, and SummitSeat's weekly payouts and full fare on request.
- The 12-week funnel, listing and group-request exports drop no cancelled or deleted rows.

## Contract
- Baseline: about 186 figures in prose (186 traced, 0 wrong, 1 untraced) and 132 table cells re-derived; 611 labelled claims (394 [E]: L1 12, L2 13, L3 355, L5 9, test results 5; 120 [I]; 97 [A]; 0 unsupported, 3 past their source); 16 evidence shares recomputed, all within 0.01; 6 of 10 rubric rows pass.
- Trade-off: the cheapest fix is two [I] labels and one dated quote in segments.md. It costs the file's evidence share, which falls from 0.77 to about 0.73. The four minors take minutes each.
- Confidence: high. Every cited source was read in full and every figure was recomputed from the CSVs. One judgement sets the grade: reading segments.md lines 18 and 37 as claims. The standard's definition supports it. If those lines were ruled framing, finding 1 would drop to minor and the grade would still fail, on five minors.
- Check date: 2026-12-06, the re-grade after the doer's fix.

GRADE: fail LIGHT: red
