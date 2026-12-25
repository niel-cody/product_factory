---
id: RUN-2026-12-09-1-grade
type: run
title: Grade for DEC-001 at station verdict
status: draft
station: verdict
owner: Sam Rivera
links: [DEC-001, IDEA-001]
sources: [decisions/DEC-001-private-group-departures-verdict.md, factory/runs/RUN-2026-12-08-1/council-transcript.md, ideas/IDEA-001-private-group-departures.md, record/track-record.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, signals/2026-11-30-booking-funnel.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/seat-outfitter-owner.md, context/personas/seat-lead-guide-safety-call.md, context/personas/anti-operator-wants-a-back-office.md, ideas/IDEA-002-guide-calendar-sync.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-09
graded: none
light: green
---

# Grade for DEC-001 at station verdict

The verdict itself holds: Not yet at low confidence follows the verdict rules from the scores and the confidence, the low cap for having no research brief is stated and applied, disagreement is recorded honestly, and every member's words and position match the council transcript. The grade fails on figures the record reads from the persona files: seven of them disagree with the files, one of them in the recommendation, and the idea's verdict section still carries the change line the decision replaced on 9 December.

## Inputs

- Output: `decisions/DEC-001-private-group-departures-verdict.md`; `factory/runs/RUN-2026-12-08-1/council-transcript.md` (checked against DEC-001's members' words and positions); `ideas/IDEA-001-private-group-departures.md` (its verdict section, links, change log and the labels changed on 2026-12-09); the idea-to-verdict row of `record/track-record.md`
- Done when: "council verdict of Go, Not yet or No is recorded as a decision with the output contract, and the idea links to it"
- Definition of done: `skills/idea-to-verdict/SKILL.md` and `skills/convene-council/SKILL.md` (that section of each), with `skills/idea-to-verdict/references/verdict-rules.md`, `references/evidence.md` and `councils/chair.md`
- Sources read: the six signal files, `record/metrics/marketplace-monthly.csv`, `context/strategy.md`, `context/glossary.md`, `context/personas/README.md`, the seven persona files of the members who sat (frontmatter and evidence line), `ideas/IDEA-002-guide-calendar-sync.md` (frontmatter, for the two-way link), `factory/line.yaml`, `factory/reversibility.yaml`. Existence only, not read: `factory/runs/RUN-2026-12-09-1/audit.md`, the `councils/` folders and `verticals/`
- Destination: the caller copies the grade into DEC-001's `graded` and `light` (`write-workspace-draft`, Green), then Sam Rivera signs, changes or overrules the record. Nothing is sent, published or written outside the workspace
- Plan: 53 figures in DEC-001 and 12 in IDEA-001's verdict section and change log; 126 labelled claims in DEC-001 (74 evidence, 45 inference, 7 assumption) and 58 transcript pointers; 3 changed claim lines in IDEA-001; 34 links and paths. Passes run in sequence in one reader, because the claims cross-refer between sections

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | A Not yet is recorded as DEC-001 with the output contract; IDEA-001 links to DEC-001 in `links` and in a relative link that resolves |
| Definition of done | fail | Evidence item 13 has no source path in its source cell (finding 6); IDEA-001's verdict section does not carry the decision's change line (finding 4). Every other item met: four scores with reasons, a verdict that matches the rules, a test with sources and thresholds, proto-personas named in the roster, beside their findings and in the recommendation, every clash with both sides, its round and an outcome, done check with evidence, `type: verdict`, `status: in-review`, owner a person, track record row present |
| Numbers | fail | 65 checked: 58 traced, 7 wrong, 0 untraced |
| Claims | fail | DEC-001 evidence by level: L1 3, L2 17 (strategy 12, glossary 4, Sam Rivera's written answer 1), L3 47, L5 3 (competitor summary), self-reference 4 (README 3 and the idea 1, each a claim about what that artifact holds); one wrong (item 17, finding 1), one overreach (finding 5); unsupported 0 |
| Labels | pass | DEC-001 stated 0.59, recomputed 74 of 126 = 0.59. IDEA-001 stated 0.70, recomputed 53 of 76 = 0.70. 58 `(council transcript)` pointers, no label on any of them; change logs carry no labels |
| Contract | pass | Baseline with source, trade-off both ways, confidence with what moves it, check date 2027-03-02 with what is read. Weakness in one threshold noted under finding 7 |
| Frontmatter | fail | DEC-001 complete and right. IDEA-001 `graded: pass` after a fail grade that named it (finding 8) |
| Links | fail | Every id and path resolves; IDEA-001 and IDEA-002 link both ways. PER-009 is named differently from its file (finding 9) |
| Voice | pass | No em dash, no banned word, headings in sentence case, British spelling |
| Destination | pass | Workspace draft for a person to sign; roles only, no guide or traveller names, no contact details; nothing Amber or Red is lined up |

What checked out, so the doer need not re-open it:

- **Verdict against the rules.** Desirability 3, feasibility 3, viability 2, strategic fit 2; two scores at 2 and confidence 0.35 under the 0.5 bar each rule out Go on their own; the evidence against does not outweigh the case for the problem, the idea is not on the "will not do" list and the changed option keeps every floor, so it is not No. Not yet is the call the rules give.
- **The cap.** "Capped at low ... because the idea has no research brief" appears in the success criteria, the recommendation and the output contract; the chair's thin-council cap (medium) is named and correctly overridden by the lower one.
- **The change line.** It is a test someone can run (tag at least 50 group requests, interview at least six guides with three solo, read the takings on one-off private listings), each leg with a source and a threshold, dated 2027-03-02, and it says what meeting it leads to: a re-run that rescores viability and fit, with Go still needing every score at 3 or above and confidence at medium. A No line sits beside it.
- **Disagreement.** All seven members backed B in every round, and the record says so; the chair puts C's case in clash 4 with sources, names in the recommendation that no member's stake favoured waiting, records PER-009 and PER-003 holding in round 2, PER-009 shifting without conceding in round 3, and PER-008's two safety questions left open, and marks criteria 1, 4 and 5 partly met.
- **Members' words.** Every quote and position in Findings, Clashes and Rounds was matched against the transcript: verdicts, options backed, round 2 holds and shifts, round 3 shifts, "what would make you say no" and "what would change your mind". All match. PER-003's overreach in its own words is flagged by the chair at line 146, correctly.
- **Figures from the CSVs.** 175 requests, 41 converted (23.4%), 134 unconverted, 54 and 68 in the first and last four weeks (z 1.27), medians 6 to 12 and above six in 11 of 12 weeks, 1,579 seats asked (0.7% of bookings, 3.4% of 46,223 seats), 656 double-bookings of 24,975 bookings (2.6%; 2.4% and 2.8%; z 1.40), 1.7 seats per booking from 15,402 over 9,060, £214 November average booking value and £428 twice it: all recomputed and traced.

## Findings

1. Blocker. Numbers. Recommendation, line 22; PER-006 heading, line 111; evidence item 17, line 231, labelled `[E: context/personas/README.md]`. PER-006's evidence is given as 0.31. Evidence: the README roster gives PER-006 0.40, `corporate-team-organiser.md` has `evidence: 0.4` in its frontmatter and "Evidence share 0.40" in its body, and both files are dated 2026-12-05, three days before the council sat, so the dates do not explain the gap. A wrong figure in the recommendation is a blocker under the severity rule; the call does not change, since 0.40 is still under the 0.60 proto bar. Fix: 0.40 in all three places.
2. Major. Numbers. Who sat, lines 63 to 69 and line 71. Four more member figures disagree with their files: PER-005 0.70 against 0.81 (`family-organiser.md`, README 0.81), PER-002 0.89 against 0.81 (`outfitter-booking-manager.md`, README 0.81), PER-007 0.81 against 0.78 (`seat-outfitter-owner.md`, README 0.78), PER-008 0.77 against 0.73 (`seat-lead-guide-safety-call.md`, README 0.73). PER-003 (0.78 against 0.77) and PER-009 (0.33 against 0.34) are within one in the last digit and stand. Line 71, "every file was last validated on 2 or 3 December 2026", is wrong: every member file has `last_validated: 2026-12-05`, as does the README roster. "No member is stale" still holds. Fix: re-read each figure and date from the member files, and add those files to `sources`, since the roster is read from them.
3. Major. Claims. Line 209 and Open questions, line 321. The record logs a correction for `build-personas`: "PER-009 states evidence 0.41 in its body and 0.33 in its frontmatter." Evidence: `anti-operator-wants-a-back-office.md` has `evidence: 0.34` and, under "Evidence and gaps", "Evidence share 0.34"; its change log for 2026-12-05 says "the body share recounted". The member did say this (transcript, round 1, PER-009's note), and line 209 attributes it correctly, but line 321 states it as a fact about the file and sends an owner to fix a file that already agrees with itself. Fix: check the file and drop the correction, or record that the member's remark did not match the file.
4. Major. Definition of done. IDEA-001, Verdict, line 106, against DEC-001, What would change the verdict, lines 287 and 288. The idea says "Turns to Go if" the tagging and interview thresholds are met, with no takings leg. The decision, reworked on 2026-12-09, says the test has three legs including "median takings per listing of at least £428", that meeting it "does not give Go by itself", and that it leads to a re-run. A reader of the idea is told the opposite of the record it links to. IDEA-001's change log for 2026-12-09 says "not the verdict changed", which is true of the call but not of the change line. Fix: bring the idea's change line into line with DEC-001, with a dated line in its change log.
5. Minor. Claims. Findings, PER-003, line 148: "The only route today is a one-off listing, which took one guide a day. [E: signals/2026-11-24-support-thread-export.md]". The export shows one ticket (48412) where the guide built a one-off listing that "took a day"; it does not say this is the only route. The glossary does: a private departure is "Not a feature today; guides make a one-off trip to do it." Fix: split the line, the only route to `[E: context/glossary.md]`, the day to the export.
6. Minor. Definition of done. Evidence item 13, line 227: the source cell holds only `[I]`. The evidence reference asks for "a workspace path that exists" in each row. The three paths are given at line 235, not in the row. Fix: put the requests log, the funnel and the monthly file in the source cell beside the `[I]`.
7. Minor. Contract. What would change the verdict, line 287: the takings leg compares a whole group's takings with "twice November's average booking value of £214". A November booking averaged 1.7 seats, so a seat took about £126 (£1,938,840 over 15,402 seats, `record/metrics/marketplace-monthly.csv`). Any group of four seats at an average fare clears £428, and the one priced example, nine for £540 (£60 a seat, under half the average), clears it already (`signals/2026-11-24-support-thread-export.md`). The leg can hardly fail, so meeting it does not show the "measured payback" line 288 says it gives. Fix: set the bar per seat or per guide-day, for example takings per seat at or above November's £126.
8. Minor. Frontmatter. IDEA-001 keeps `graded: pass`, and its 2026-12-09 change log line says "the grade of RUN-2026-12-04-1 stands". The last grade that named IDEA-001 was RUN-2026-12-08-1, "Fail at verdict" for "DEC-001, IDEA-001" (`record/track-record.md`, 2026-12-08). Fix: the change log line names that later fail and why the signal-station grade still governs, or the caller sets `graded` from this grade.
9. Minor. Links. Lines 22, 69 and 193 call PER-009 "the operator who wants Waypoint to run the business". Its file and the README roster call it "the operator who wants Waypoint as a back office". Fix: use the file's name.

## Unverifiable

- Related ideas, line 257, and IDEA-001 line 75: "Trip rules shown before booking" held in the triage table of RUN-2026-12-04-1. A run file I may not read; labelled `[I]`, so it is not a finding.
- Line 93 and the change log: the narrowed lines logged in `factory/runs/RUN-2026-12-09-1/audit.md`. The file exists; I may not read it. Every narrowed line was re-checked here against its source instead.
- Line 43: Sam Rivera's answer of 2026-12-08 is quoted in the artifact with a date, as the frontmatter standard asks. No other record of it exists to check it against.
- How much Trailhaus's private departures are used: named by the record itself as a gap no workspace file can close.

## Assumptions to state

- The persona files have not changed since the council sat on 8 December. They are dated 2026-12-05; if they were edited later without a new `updated`, findings 1 to 3 come from a stale copy rather than a misread, and the fix is the same.
- The requests log counts each group once and `converted` means a booking made on Waypoint. IDEA-001 states this as an assumption; DEC-001's baseline relies on it without saying so.
- The one-off private listings built in the 12 weeks to 29 November can be found and their takings read. The change line's third leg depends on it.
- The group bookings research slot is offered this half only. This rests on Sam Rivera's answer; the strategy gives research with no end date and labels its no-build line an assumption.
- Sam Rivera has the time in January and February, the ski touring peak, for both this research and the persona validation plans due 2 March 2027.
- Guide calendar sync goes live at some point. DEC-001-C7 depends on it, and IDEA-002 has no verdict yet.

## Contract

- Baseline: 65 figures (58 traced, 7 wrong, 0 untraced); DEC-001's 74 evidence claims at L1 3, L2 17, L3 47, L5 3 and self-reference 4, with one wrong and one overreaching, 0 unsupported; evidence shares 0.59 and 0.70 confirmed; every member's words and position match the transcript; 5 of 10 rubric rows pass.
- Trade-off: the cheapest fix is to re-read the member figures and dates from the persona files, drop the PER-009 correction, and copy DEC-001's change line into IDEA-001. About half an hour of edits; the verdict, the scores and the cap do not move.
- Confidence: high. Every source was read in full and every CSV figure recomputed. It would drop to medium if the persona files turned out to have changed after 8 December, which would make findings 1 to 3 a stale-copy problem, not a misreading.
- Check date: 2026-12-10, the re-grade after the doer's fixes.

GRADE: fail LIGHT: red
