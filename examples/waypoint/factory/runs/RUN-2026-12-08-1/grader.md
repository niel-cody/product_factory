---
id: RUN-2026-12-08-1-grade
type: run
title: Grade for DEC-001 at station verdict
status: draft
station: verdict
owner: Sam Rivera
links: [DEC-001, IDEA-001]
sources: [decisions/DEC-001-private-group-departures-verdict.md, factory/runs/RUN-2026-12-08-1/council-transcript.md, ideas/IDEA-001-private-group-departures.md, record/track-record.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, signals/2026-11-30-booking-funnel.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-08
graded: none
light: green
---

# Grade for DEC-001 at station verdict

## Inputs

- Output: `decisions/DEC-001-private-group-departures-verdict.md`; `factory/runs/RUN-2026-12-08-1/council-transcript.md` (an output of the council, read to check Rounds and Clashes); the `## Verdict` section and `links` of `ideas/IDEA-001-private-group-departures.md`; the idea-to-verdict row of `record/track-record.md` dated 2026-12-08.
- Done when: "council verdict of Go, Not yet or No is recorded as a decision with the output contract, and the idea links to it"
- Definition of done: `skills/idea-to-verdict/SKILL.md` and `skills/convene-council/SKILL.md` (that section of each), with `skills/idea-to-verdict/references/verdict-rules.md`, `skills/convene-council/references/decision-record.md` and `councils/chair.md`.
- Sources read: the six signal files above, `record/metrics/marketplace-monthly.csv`, `context/strategy.md`, `context/glossary.md`, `context/personas/README.md`, the frontmatter of the seven seated persona files and PER-001, the `links` lines of IDEA-002 and RES-001 (to check "linked both ways" and "no research brief"), the two `[E: factory/runs/...]` lines in IDEA-001, `factory/reversibility.yaml`. Not read: any `input.md`, `outputs.md` or other grader file. `context/segments.md` is in DEC-001's sources but no label cites it, so it was not opened.
- Destination: the next action is the owner's sign-off on DEC-001 (a person) and the caller copying this grade into DEC-001's `graded` and `light` fields (`write-workspace-draft`, Green). The station's `proceed_if` ("verdict is Go") is not met, so nothing moves to `prd`. The record stays in the team's own workspace.
- Plan: 56 figures, 75 `[E]` claims (116 labels in all), 14 links and paths; DEC-001 is about 6,400 words, so passes 3 and 4 were run section by section in sequence (no sub-agents available to this grader), and passes 5 to 7 over the whole record.

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | Not yet recorded as DEC-001 with a full output contract; IDEA-001 links DEC-001 in `links` and in its `## Verdict` section, and the relative link resolves |
| Definition of done | fail | Minor only: idea-to-verdict item 1 partly met (finding 7); convene-council proto-persona marks missing beside two clash positions (finding 5). Every other item met: verdict matches the rules, four scores with reasons, a runnable test with source, thresholds and date, output contract, `type: verdict`, `status: in-review`, owner a person, track-record row present |
| Numbers | pass | 56 traced, 0 wrong, 0 untraced |
| Claims | fail | by level: L1 14, L2 15, L3 38, L4 0, L5 3, L6 or own record 5; unsupported 0; 2 quotes attributed to files that do not hold them (finding 1); 7 `[E]` lines that say more than their file (finding 2) |
| Labels | fail | evidence share stated 0.65, recomputed 75 of 116 = 0.65; two inferences carried under `[E]` (finding 2, items c and d) |
| Contract | pass | baseline with source, trade-off both ways, confidence 0.35 against the 0.5 bar with what moves it, check date 2027-03-02 with what is read |
| Frontmatter | pass | DEC-001 fields all present and valid. `npm run check` fails DEC-001 only because IDEA-001 builds on it while it is `graded: none`; that clears when a pass is copied in |
| Links | pass | IDEA-001, CTX-002 exist; all 13 source paths exist; IDEA-001 and IDEA-002 link each other |
| Voice | pass | no em dashes, no banned words, headings in sentence case |
| Destination | pass | no contact details; guides appear by role, not name; nothing Amber or Red set to run without a person |

## Findings

1. Major. Claims. Clashes, row 1 (line 251). Two quotes sit beside an `[E]` file that does not contain them. Side A quotes "A private departure that only fills one guide's boat is no use to me" with `[E: signals/2026-11-18-guide-interviews.md]`; the interview notes hold no such sentence. It is PER-002's own round 1 answer (transcript line 96). Side B quotes "a rota in all but name" with `[E: context/strategy.md]`; the strategy holds no such phrase. It is PER-009's inference (transcript line 202) and the round 2 brief. The substance is in the files (the office manager's "split the group across three guides"; the strategy's "No rotas, staff management or accounting"); the quoted words are not. As written, a persona's line reads as a real guide's words and an inference reads as strategy text. Evidence: guide interviews lines 36 and 88; strategy line 63. Fix: attribute each quote to its member and the transcript ("PER-002: ..."), or drop the quote marks and keep the paraphrase the cited file supports.

2. Major. Claims and labels. Findings, evidence table and roster. Seven `[E]` lines claim more than the file they cite.
   - (a) Line 172, PER-008: "Guides accept group booking only if they set the limit." `[E: signals/2026-11-26-app-store-reviews.md]`. The source is one guide's review (#16, "Let me set the limit."). Evidence item 8 on line 210 states it correctly. Fix: "One guide's review accepts groups only with a guide-set limit."
   - (b) Line 175, PER-008: "Groups already reach guides off Waypoint with no structured ratio check." `[E: signals/2026-11-24-support-thread-export.md]`. The export shows one team quoted by email off Waypoint (ticket 48302) and says nothing about ratio checks. Fix: cut "with no structured ratio check" or give it its own `[I]`.
   - (c) Line 173, PER-008: "The guide decides whether a trip runs, so a feature that sets group size for guides is out of bounds." `[E: context/strategy.md]`. The strategy says the first clause (line 66); group size is not in it. Fix: split into an `[E]` fact and an `[I]` conclusion.
   - (d) Line 142, PER-003: "Part of the problem may be people not finding what already exists, because a booking can already hold several seats." `[E: context/glossary.md]`. The glossary supports the second clause only. Line 85 says lines like this were split for PER-005 and PER-009; this one and (c) were missed. Fix: split, first clause `[I]`.
   - (e) Line 208, item 6, "a new guide whose two family enquiries went nowhere", and line 58, roster, "lost two family bookings for want of a private departure". The interview says he "has had two families ask by message and did not know how to make a private departure for them" (line 60); it does not say the bookings were lost. Fix: say what the notes say.
   - (f) Line 216, item 14: "yet travellers report booking seats one at a time" cites the glossary and the monthly metrics; neither says it. Ticket 48302 ("Your site makes me book seats one at a time") and review 8 ("Had to book five seats one by one") do. Fix: add those two labels.
   - (g) Line 174, PER-008: "above glacier and multi-pitch ratios" comes from the interviews, but the line cites only the group requests log. Fix: add `[E: signals/2026-11-18-guide-interviews.md]`.
   Splitting (c) and (d) moves the share to about 75 of 118 = 0.64, still within 0.05 of the frontmatter.

3. Minor. Definition of done (what would change the verdict). Line 271. The Go test can be run (a source, thresholds and a date), but meeting it would not give Go under the verdict rules. Go needs no dimension below 3. Viability is 2 because "Payback rests on one priced example and an unknown share of 134 lost requests" (line 233). The test measures where requests ended and whether guides would list. It measures nothing on what a group day is worth, a gap the record names itself (line 225, "beyond one £540 example"). Strategic fit is 2 for a reason the test does not touch either (line 234). Fix: add a threshold on value (for example, takings per one-off private listing from bookings data) or say which scores the test lifts and why.

4. Minor. Clashes (honesty of disagreement). Line 253 closes clash 3 as cosmetic with no change. That holds for this decision, because both sides back research now and no build. But the buyer seat's stated no, "Says no to private departures built before calendar sync" (line 163), and PER-002's "once calendar sync lands" (line 132) do not appear in Changes required, Open questions or the Go line. Line 273 points a March Go at a PRD for July to December with no sync condition. Fix: carry it forward as a change (needed before launch) or as an open question with an owner, so the clash is not lost at the PRD.

5. Minor. Definition of done (convene-council, proto-personas). Clashes row 1 (line 251) lists PER-006 on side A and PER-009 on side B with no proto-persona mark. The DoD asks for the mark "beside each of its findings", and the record shows it everywhere else. Fix: add "(proto-persona)" beside both.

6. Minor. Claims. Line 217, item 15 (weight 4), line 159 and line 273. "No build time from January to June 2027" goes further than the strategy, which says group bookings "does not get build time until the evidence is clearer" (strategy line 50, itself labelled `[A]` there). Reading the half-year plan as giving no build time is fair as an inference. But line 273 then rules out build time this half "unless Sam Rivera changes the strategy", when the strategy's own condition is clearer evidence, and that is what the March test is meant to supply. Fix: quote the strategy's condition, and label the half-year reading `[I]`.

7. Minor. Definition of done (idea-to-verdict item 1) and idea upkeep. IDEA-001 still has two `[E: factory/runs/.../input.md]` labels (idea lines 83 and 99), which `standards/artifact-frontmatter.md` no longer allows. DEC-001 logs this honestly (line 302) rather than fixing it, so "the idea meets station 1's bar" is only partly met. The verdict rules say to leave the idea above its verdict section as it was, so this needs the owner. Separately, the idea's `updated` is still 2026-12-04, and its change log has no 2026-12-08 line, although `links` gained DEC-001 and a verdict section was added. Fix: relabel line 83 under the person-answer rule or as `[A]`, drop the label from change-log line 99, set `updated: 2026-12-08` and add a change-log line.

Checked and sound, so not findings: the verdict follows the rules (criteria 1, 4 and 5 partly met, two dimensions at 2, confidence 0.35 below the 0.5 bar, and the gaps are closable by research, so Not yet; not No, because nothing on the "will not do" list blocks it and the evidence against does not outweigh it). Confidence is capped at low for the missing research brief in the recommendation (line 49), the roster note (line 81), the contract, the idea and the track-record row, and RES-001 links only IDEA-002, so no brief exists. The recommendation names its sharpest risk: every member backed B, and the case for waiting was argued only by the chair (line 24, clash 4). The Rounds match the transcript member by member, including who held, who shifted, PER-009 shifting rather than conceding, PER-008's two open safety questions and the stop after round 3.

## Unverifiable

- Line 37: Sam Rivera's answer, `[E: Sam Rivera, 2026-12-08]`. Written in the artifact as the standard asks; there is no other record of it that I may read.
- Line 302: "the exact change is in the run record" points to the run's `input.md`, which the grader does not read.
- Whether each member ran as an independent pass with only its own brief: the transcript says so (line 3), and it cannot be checked from the files.
- Trailhaus uptake: named as a gap, not reachable from the workspace.

## Assumptions to state

- The support inbox still holds the group requests, with enough detail to tag requester type and where each ended. The group requests log has no requester column.
- At least six guides, three of them solo, can be recruited and interviewed by 2 March 2027, in ski touring peak season, alongside the persona validation plans due the same day.
- A "research slot" for group bookings exists this half and only this half. This rests on Sam Rivera's answer; the strategy does not name a slot.
- The group requests log counts each request once, and "converted" means a Waypoint booking.
- Requests times the week's median size is a fair stand-in for seats asked (item 13 says it is rough).
- Calendar sync lands before any build of private departures. PER-007's condition depends on it, and its date is not stated.

## Contract

- Baseline: 56 figures (56 traced, 0 wrong, 0 untraced); 75 `[E]` claims (L1 14, L2 15, L3 38, L4 0, L5 3, L6 or own record 5), 34 `[I]`, 7 `[A]`, 0 unsupported, 2 misattributed quotes and 7 overstated `[E]` lines; 7 of 10 rubric rows pass.
- Trade-off: the cheapest fix is to attribute the two clash quotes to their members and narrow or split the seven `[E]` lines. That takes about an hour, moves the evidence share from 0.65 to about 0.64 and leaves the verdict unchanged. The PER-008 lines read less firmly once narrowed to one review and one ticket.
- Confidence: high. Every source is a workspace file I read in full, and every figure was recomputed from the CSVs. It would drop if the doer's run record showed the members saw sources other than their briefs.
- Check date: 2026-12-09, the re-grade of DEC-001 (and the IDEA-001 fixes) after the doer's rework.

GRADE: fail LIGHT: red
