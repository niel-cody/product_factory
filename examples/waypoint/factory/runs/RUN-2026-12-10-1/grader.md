---
id: RUN-2026-12-10-1-grade
type: run
title: Grade for DEC-001 at station verdict
status: draft
station: verdict
owner: Sam Rivera
links: [DEC-001, IDEA-001]
sources: [decisions/DEC-001-private-group-departures-verdict.md, factory/runs/RUN-2026-12-08-1/council-transcript.md, ideas/IDEA-001-private-group-departures.md, record/track-record.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, signals/2026-11-30-booking-funnel.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/seat-outfitter-owner.md, context/personas/seat-lead-guide-safety-call.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-08-1/grader.md, factory/runs/RUN-2026-12-09-1/grader.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-10
graded: none
light: green
---

# Grade for DEC-001 at station verdict

The record passes. Every finding of the two earlier grades is fixed but one, which is fixed in part. Not yet at low confidence (0.35) still follows the verdict rules. Every figure recomputes, both evidence shares hold, and every member quote and position matches the transcript. Three minors remain: a change log line in IDEA-001 that sits in the wrong place and misstates what changed, one inference that reasons from an invoice ask no team made, and a wrong persona figure in the council's brief that the record annotates nowhere.

## Inputs

- Output: `decisions/DEC-001-private-group-departures-verdict.md`; `factory/runs/RUN-2026-12-08-1/council-transcript.md` (checked against DEC-001's members' words, positions and rounds); `ideas/IDEA-001-private-group-departures.md` (its Verdict section, `links`, frontmatter and change log); the idea-to-verdict row for DEC-001 in `record/track-record.md` (2026-12-08)
- Done when: "council verdict of Go, Not yet or No is recorded as a decision with the output contract, and the idea links to it"
- Definition of done: `skills/idea-to-verdict/SKILL.md` and `skills/convene-council/SKILL.md` (that section of each). The idea-to-verdict items name "the verdict rules" and the evidence format, so `skills/idea-to-verdict/references/verdict-rules.md`, `references/evidence.md` and `skills/convene-council/references/decision-record.md` were read to check them
- Sources read: the six signal files, `record/metrics/marketplace-monthly.csv`, `context/strategy.md`, `context/glossary.md`, `context/personas/README.md`, the seven persona files named in DEC-001's roster (frontmatter and evidence line), the `links` lines of IDEA-002 and RES-001, the two earlier grades of this decision, `factory/line.yaml`, `factory/reversibility.yaml`. Existence only, not read: `factory/runs/RUN-2026-12-09-1/audit.md`. Not read: any `input.md` or `outputs.md`
- Destination: the caller copies this grade into DEC-001's `graded` and `light` (`write-workspace-draft`, Green), then Sam Rivera signs, changes or overrules. `proceed_if` ("verdict is Go") is not met, so nothing moves to `prd`. Nothing is sent, published or written outside the workspace
- Plan: 57 figures in DEC-001 and 9 in IDEA-001's Verdict section; 131 labelled claims in DEC-001 (79 evidence, 45 inference, 7 assumption) and 60 `(council transcript)` pointers; 76 labels in IDEA-001; 15 links and source paths; the nine findings of RUN-2026-12-09-1 rechecked. Passes run in sequence by one reader, because the claims cross-refer between sections and no sub-agents were available to this grader

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | Not yet recorded as DEC-001 with a full output contract; IDEA-001 links DEC-001 in `links` and through a relative link in its Verdict section that resolves |
| Definition of done | pass | Every item met. idea-to-verdict item 1 ("every change to it is shown") is met with a fault in how the 2026-12-10 change is shown (finding 1) |
| Numbers | pass | 66 checked: 66 traced, 0 wrong, 0 untraced |
| Claims | pass | DEC-001 evidence by level: L1 17, L2 18 (strategy 12, glossary 5, Sam Rivera's written answer 1), L3 36, L5 3 (competitor summary), self-reference to draft artifacts 5 (README 4, IDEA-001 1); unsupported 0; one inference whose reasoning overreaches (finding 2) |
| Labels | pass | DEC-001 stated 0.60, recomputed 79 of 131 = 0.60. IDEA-001 stated 0.7, recomputed 53 of 76 = 0.70. No label on any `(council transcript)` pointer or change log line |
| Contract | pass | Baseline with source, trade-off both ways, confidence 0.35 against the 0.5 bar with what moves it, check date 2027-03-02 with what is read |
| Frontmatter | pass | DEC-001 complete and right; IDEA-001 `updated: 2026-12-10` and `links` holding DEC-001 |
| Links | pass | IDEA-001 and CTX-002 exist; all 11 source paths exist; IDEA-001 and IDEA-002 link each other; every member name matches its persona file |
| Voice | pass | No em dash, no banned word, headings in sentence case, British spelling |
| Destination | pass | Roles only, no guide or traveller names, no contact details; nothing Amber or Red lined up |

Earlier findings, rechecked:

- RUN-2026-12-09-1, findings 1 and 2 (persona figures and dates): fixed. The roster gives PER-005 0.81, PER-006 0.40, PER-002 0.81, PER-003 0.77, PER-007 0.78, PER-008 0.73 and PER-009 0.35, each matching its file's frontmatter, its "Evidence share" line and the README roster. "Last validated on 5 or 6 December" matches (PER-009 2026-12-06, the rest 2026-12-05). The recommendation and item 17 no longer carry a share.
- Finding 3 (PER-009 correction): fixed. The file holds 0.35 in both places; line 210 logs nothing and the open questions no longer send an owner to fix it.
- Finding 4 (IDEA-001's change line): fixed. The Verdict section now carries all three legs, the guide-day takings leg and "a re-run of idea-to-verdict, not straight to Go".
- Findings 5, 6, 7 and 9: fixed. The one-off listing line is split by source (lines 148 and 149); item 13 names its three files in the row; the takings leg compares median takings per guide-day with public departures, which can fail; PER-009 carries its file's name.
- Finding 8 (IDEA-001 `graded: pass`): fixed in part (finding 1 below).
- RUN-2026-12-08-1, all seven findings: still fixed.

What checked out, so the doer need not reopen it:

- **Verdict against the rules.** Desirability 3, feasibility 3, viability 2, strategic fit 2. Two scores at 2 and confidence 0.35 under the 0.5 bar each rule out Go. The idea is not on the "will not do" list, the changed option keeps every floor, and the evidence against does not outweigh the case for the problem, so it is not No.
- **The cap.** Low for having no research brief is stated in the success criteria, the roster note, the recommendation and the contract, and overrides the thin-council cap of medium. RES-001 links only IDEA-002, so no brief exists.
- **Figures from the CSVs.** 175 requests, 41 converted (23.4%), 134 unconverted, 54 and 68 in the first and last four weeks (z 1.27), weekly medians 6 to 12, above six in 11 of 12 weeks, 1,579 seats asked (0.70% of 24,975 bookings; 3.4% of 46,223 seats), 656 double-bookings (2.6%; 2.41% and 2.76%; z 1.40), 1.7 seats per booking from 15,402 over 9,060.
- **Members' words.** Every quote and position in Findings, Clashes and Rounds matches the transcript, including PER-009 and PER-003 holding in round 2, PER-009 shifting without conceding in round 3, and PER-008's two open safety questions.
- **Quotes from files.** Every quote of three words or more on a line citing one file appears in that file.

## Findings

1. Minor. Definition of done (idea-to-verdict item 1) and frontmatter upkeep. IDEA-001, line 108. The 2026-12-10 change log line sits under `## Verdict`, after "Awaiting sign-off by Sam Rivera.", not in `## Change log`, so it reads as part of the verdict. It says the idea's own grade (RUN-2026-12-04-1) "covers the text above the Verdict section, which has not changed". Evidence: the idea's own 2026-12-09 line (line 101) records a relabelled open question, two paths dropped from `sources` and a recounted share, all above the Verdict section and after RUN-2026-12-04-1. It also names only RUN-2026-12-08-1's fail, while RUN-2026-12-09-1 failed "DEC-001, IDEA-001" too (`record/track-record.md`, 2026-12-09 row). So finding 8 of RUN-2026-12-09-1 is only partly met. Fix: move the line into `## Change log`, name both fails, and say the 2026-12-09 changes were labels only and that RUN-2026-12-09-1 confirmed the 0.70 share.
2. Minor. Claims. DEC-001, PER-006, line 122: "What a team asks for goes beyond a private departure button, because the asks in the signals add a company card, an invoice and a split across guides ... [I]". The team ticket asks for a company card (48302). The office manager's team days ask for a split across guides (guide interviews, line 88). The only invoice ask is the university club's (48467, support export line 121). Evidence: IDEA-001 line 83 labels "That teams need an invoice" as Sam Rivera's belief, `[A]`, and DEC-001 line 121 puts how the organiser pays among Sam Rivera's answers. Fix: drop "an invoice" from the team's asks, or name it as the club's ask, or as Sam Rivera's belief.
3. Minor. Claims (record honesty). Council transcript, shared brief item 17: "The corporate team organiser on the user panel is a proto-persona (evidence 0.31)", citing `context/personas/README.md`. Evidence: the README roster and `corporate-team-organiser.md`, both validated 2026-12-05, give 0.40. PER-006 repeats 0.31 in its round 1 claims (transcript line 77). DEC-001 line 57 notes the brief's other departure from its sources (the strategy shorthand, "so members who repeat it are repeating the brief"), but nothing notes this one. A reader of the transcript meets a wrong figure with no note. The call does not move: 0.31 and 0.40 are both under the 0.60 proto bar. Fix: one line beside line 57 saying the brief carried 0.31 and the file gives 0.40.

## Unverifiable

- Line 43: Sam Rivera's answer of 2026-12-08 is quoted with a date, as the frontmatter standard asks. There is no other record to check it against.
- Line 93 and the change log: the narrowed lines logged in `factory/runs/RUN-2026-12-09-1/audit.md`. The file exists; I may not read it. Every claim line was re-checked here against its source instead.
- Line 89: the thin-council cap at medium is a chair rule in `councils/chair.md`, outside what this grade may read. The lower cap applies either way.
- Line 258: "Trip rules shown before booking", held in the triage table of RUN-2026-12-04-1. A run file I may not read; labelled `[I]`.
- Line 210: "By the time of this record the file agrees with itself". The PER-009 file agrees with itself and is dated 2026-12-06, before the council sat. Whether the member saw a different copy cannot be checked.
- Line 335 and the transcript header: whether each member ran as an independent pass with only its own brief.

## Assumptions to state

- The one-off private listings built in the 12 weeks to 29 November can be found, and there are enough of them for a median per guide-day to mean something. The workspace shows one (ticket 48412).
- Takings per guide-day on public departures can be read from bookings data that no workspace file holds today.
- The support inbox still holds at least 50 group requests with enough detail to tag requester type and where each ended. The requests log has no requester column.
- The requests log counts each group once and `converted` means a booking on Waypoint. IDEA-001 states this as `[A]`; DEC-001's baseline relies on it without saying so.
- The group bookings research slot is offered this half only. This rests on Sam Rivera's answer; the strategy gives research with no end date.
- Sam Rivera has the time in January and February, the ski touring peak, for this research and the persona validation plans due 2 March 2027.

## Contract

- Baseline: 66 figures (66 traced, 0 wrong, 0 untraced); DEC-001's 79 evidence claims at L1 17, L2 18, L3 36, L5 3 and self-reference 5, 0 unsupported, one overreaching inference; evidence shares 0.60 and 0.70 confirmed; every member quote and position matches the transcript; 10 of 10 rubric rows pass, with three minors.
- Trade-off: none needed to pass. The three minors take about 15 minutes of edits and move no score, share or call.
- Confidence: high. Every source was read in full and every CSV figure recomputed. It would drop if the chair rules I could not read set a different cap or bar from the one the record states.
- Check date: 2027-01-09, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green
