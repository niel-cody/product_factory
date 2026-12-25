---
id: RUN-2026-12-20-23-grade
type: run
title: Grade for MOD-001 at station model
status: draft
station: model
owner: Sam Rivera
links: [MOD-001]
sources: [models/MOD-001-departure-availability.md, factory/line.yaml, factory/reversibility.yaml, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-010-guide-leaves-outfitter.md, decisions/DEC-014-departed-guide-departures-close.md, decisions/DEC-020-prd-001-story-rulings.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md]
updated: 2026-12-20
graded: none
light: red
---

# Grade for MOD-001 at station model

## Inputs
- Output: models/MOD-001-departure-availability.md
- Done when: "every invariant tested with worked numbers; every break answered by a decision" (factory/line.yaml, station model, switched off; the text is the same in line/line.yaml)
- Definition of done: skills/domain-model/SKILL.md, with its references checks.md and model-format.md for shape
- Sources read: PRD-001 (Decisions, Goals, Scope, Non-scope, Rules, who may change it, Risks, Dependencies, Order, Open questions), the grill record's question table, the glossary in full, DEC-002 criterion 4, DEC-007 and DEC-008 in full, DEC-010 and DEC-014 status lines, DEC-020 in full, the acceptance criteria and examples of STORY-002, 003, 004, 010, 013, 015 and 019. Standards: grader rubric, artifact frontmatter, house style, factory/reversibility.yaml.
- Destination: the caller copies this grade into MOD-001's `graded` and `light` (write-workspace-draft, Green). The model is a workspace draft; nothing goes outside the workspace.
- Plan: 98 numbers (75 walk rows recomputed cell by cell, plus 23 other figures: the pair counts, the R5 shares, the R7 time conversions, 12 dates and weekdays, the 42-day sum); 203 labels (146 `[E]`, 57 `[I]`, 0 `[A]`); 19 links and 14 source paths; the 175 listed contradiction pairs counted. Passes run in sequence by one grader, as no sub-agent tool was open to this pass.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | fail | Clause 1 met for every invariant that moves a quantity (INV-2, 3, 4, 5, 8, 9, 10 each walked); INV-1, 6 and 7 move none and are covered by the contradiction check, as model-format.md allows. Clause 2 not met: R1 to R7 are all open, none answered by a decision |
| Definition of done | fail | "No rule was invented to fill a silence" fails at INV-2 row 2 (finding 1); every other item met |
| Numbers | fail | 97 traced, 1 wrong, 0 untraced |
| Claims | pass | by level: L1 0, L2 146, L3 0, L4 0, L5 0, L6 0; unsupported 0; 57 inferences, each with reasoning in the line |
| Labels | pass | evidence share stated 0.72, recomputed 146 of 203 = 0.72 |
| Contract | pass | baseline, trade-off, confidence per row, check dates 2027-01-08 and 2027-06-30 |
| Frontmatter | fail | links omit DEC-020, which R1 cites (finding 4) |
| Links | pass | every link id and source path resolves; `node scripts/check-workspace.mjs examples/waypoint` passes |
| Voice | pass | no em dash, no banned word, headings in sentence case |
| Destination | pass | no personal data beyond the owner's name; the Amber PRD amendments R3 to R7 could bring are named as waiting for Sam Rivera |

## Findings
1. Blocker. Definition of done (silence). INV-2 walk, row 2 and the line under the table. The model finds a silence and settles it itself: "Row 2 shows no source says when overlap is judged again after a departure is edited; the next read judges it at the latest, so it is not a break [I]". checks.md says a silence the walk reaches is written as a break with a question for the owner, never filled. Worked numbers (invented): departure 09:00 to 13:00 Paris with a held busy time 13:30 to 14:00; the guide moves the start to 10:00, so the span runs 10:00 to 14:00 and overlaps. Until the next read (interval unset, Q3), INV-3 reads closes = no while overlap = yes, and a seat can sell on a departure a busy time overlaps, the failure PRD-001 exists to stop. INV-3's walk has no departure-edit row, so the break is not walked there either. Evidence: PRD-001 rule 2 (if and only if), Scope and Q3 (read interval); no rule, decision, DEC-020 call or story says when a Waypoint-side edit is judged. Fix: add the edit case to INV-3's walk with these numbers and raise it as R8, open, with options (judge at once on the edit; judge at the next read; close on edit until the next read), owner Sam Rivera, a needed-by date and a confidence.
2. Major. Done when. Reconciliation, R1 to R7. The station's second clause, "every break answered by a decision", is not met: all seven rows are `open` and the Decision column is empty. The model says so itself in the header and at the end of section 9, which is right, but the station is not done. Fix: put R1 to R7 (and R8 from finding 1) to Sam Rivera through `grill-me`, record each answer as a PRD-001 D-entry or a `decisions/DEC-n` first, cite it in the row, move the row to `settled`, and re-run the model on any PRD line that changes.
3. Major. Numbers. INV-3 walk, row 6, column "Start < 13:00": "one yes" is wrong. Recomputed: the two busy times start at 07:00 and 11:00, and both are before 13:00, so the cell is two yes. The "End > 09:00" cell, one yes (09:00 is not after 09:00; 12:00 is), and the verdict, closes by the second, both stand. Evidence: the row's own times against the departure's 13:00 end (STORY-002 E1). Fix: change the cell to "both yes". Test bases use these walks as oracles, so the cell must read true.
4. Minor. Frontmatter. `links` lists DEC-002 to DEC-019 but not DEC-020, while R1's options and recommendation cite "DEC-020 call 2". model-format.md: links hold "every decision a reconciliation row cites". Fix: add DEC-020 to links.
5. Minor. Claims. Things that change together, second bullet: "a part-read leaves the last good set in place [I]". PRD-001 What this PRD decides hands "what happens inside a broken feed" to the engineering estimate (Q3), so this line decides a case the PRD leaves to someone else, and INV-9's identity leans on it. Fix: point to Q3 and label it `[A]`, or raise it beside Q3, rather than infer it.
6. Minor. Claims. Walk INV-5, note under step 5, and R6: "So the stories do not reach the case either [I]" cites only STORY-010's example E19, with no busy time. STORY-010 AC8 reads in general: "When the office sets a departure to close or to keep open (AC3's words), Then the choice holds at the next read", which bears on R6's option A. Fix: cite AC8 in R6 and say whether it is read as reaching a departure a busy time holds closed.
7. Minor. Walk coverage. INV-4, person changes table and R3. The P table drops the Held column, so identity A is not walked when a guide's leaving closes the departure, and R3's question names only "a read" closing a departure with a held seat. The same 8a arithmetic applies under rule 11's leaving close (a held seat paid after the close sells one seat more than the checkouts started at it). Fix: add a held seat to the P table and widen R3's question to every kind of close, or say why it does not apply.

## Unverifiable
- Step 3 of the skill (the outline confirmed by a person) is not a definition of done item; the change log says the outline went into the run record "in place of a wait, as a test run". That record is `input.md` or `outputs.md`, which the grader does not read, so whether a person saw the frame is not checked here.
- `walks.md`: none exists, which matches the header's "no sub-agents".

## Assumptions to state
- The first pilot count counts each busy time against each departure it overlaps, so a departure two busy times overlap gives two closures (INV-10 step 3, 2 to 4). This follows rule 2's "if and only if" and STORY-003 AC5's "closed by two busy times"; a count of open-to-closed changes would give 2, and it moves the denominator of the one-in-ten share.
- A late read of a company feed untied while the read ran is dropped (INV-8 step 6); the model reads it from rule 12, and a test basis must check it.
- DEC-020, a draft that PRD-001 does not link, is read as a rule in reach alongside the PRD's own decisions.
- The model holds for PRD-001 as updated 2026-12-20; any amendment from R3 to R7 re-runs it.
- Every walk figure (group of 6, dates, clock times, the 40 closures in R5) is invented, as the model says, except the 48-hour hold and the six-client ratio from the glossary.

## Contract
- Baseline: 98 numbers (97 traced, 1 wrong, 0 untraced); 203 labelled claims (146 at level 2, 57 inferences, 0 assumptions, 0 unsupported); the 175 listed pairs and the 860 total recounted and right; 6 of 10 rubric rows pass. Recomputed without fault: every date and weekday (13, 20 and 28 March 2027 and 15 May 2027 fall as stated; clocks change on Sunday 28 March 2027), 01:00 CET to 06:00 CEST over the change, the Auckland and Paris all-day spans in R7, 12 May + 42 days = 23 June 2027, 3 of 40 = 7.5% and 5 of 40 = 12.5%, and every seat, hold and count row in the INV-4, INV-5, INV-8, INV-9 and INV-10 walks.
- Trade-off: the cheapest fix is R8 plus one walk row and the cell in finding 3, an hour's work, but the station still cannot pass until Sam Rivera settles R1 to R8, which costs a grill session before 2027-01-08.
- Confidence: high. Every finding rests on a file read in full or on arithmetic redone here; it would drop only if a source outside those cited times a Waypoint-side departure edit.
- Check date: 2026-12-21, the re-grade after the doer's fixes; the station's pass waits on the decisions due by 2027-01-08.

GRADE: fail LIGHT: red
