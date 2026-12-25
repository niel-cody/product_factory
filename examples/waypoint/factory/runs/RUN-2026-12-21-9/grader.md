---
id: RUN-2026-12-21-9-grade
type: run
title: Grade for PRD-001 and 3 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, CTX-003, DEC-020]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-021-qualification-check-on-naming.md, decisions/DEC-022-feed-link-kept-secret.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-026-zone-less-times-shown-to-the-guide.md, decisions/DEC-027-start-and-end-keep-their-form.md, decisions/DEC-028-keep-open-kept-and-office-told.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-030-count-every-late-checkout.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, decisions/DEC-032-one-mark-on-each-closure.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md, factory/runs/RUN-2026-12-20-25/sam-review.md, factory/runs/RUN-2026-12-20-25/sam-review-2.md, factory/runs/RUN-2026-12-20-25/sam-review-3.md, factory/runs/RUN-2026-12-20-25/sam-review-4.md, factory/runs/RUN-2026-12-20-25/sam-review-5.md, factory/runs/RUN-2026-12-20-25/sam-review-6.md, factory/runs/RUN-2026-12-20-25/sam-review-7.md, signals/2026-11-18-guide-interviews.md, models/MOD-001-departure-availability.md, prds/RISK-001-guide-calendar-sync.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-21
graded: none
light: green
---

# Grade for PRD-001 and 3 more at station grill

## Inputs
- Output: grill session 2 on PRD-001, run RUN-2026-12-20-25, graded as a set of four: `prds/PRD-001-guide-calendar-sync.md`, `prds/PRD-001-grill.md` (session 2 closely, session 1 only where session 2 changed it), `context/glossary.md` and `decisions/DEC-020-prd-001-story-rulings.md`. What session 2 changed was read from `git diff 4ba80f8` on each file.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: skills/grill-me/SKILL.md; for the PRD, skills/write-prd/SKILL.md, with `skills/grill-me/references/grill-record.md` and `skills/write-prd/references/prd-format.md` opened for shape only.
- Sources read: DEC-021 to DEC-032 in full; the session 2 transcript; the one line of `questions.md` that DEC-020 cites; Sam Rivera's seven review files in the run folder; the guide interviews signal, for the changed Risks lines and the pronouns; MOD-001's rows R1 to R9 and RISK-001's rows R1 to R19; the base commit 4ba80f8, for rule 1 as it read before the session. Not read, by rule: `input.md`, `outputs.md` and `audit.md` in any run folder.
- Destination: the next action is setting PRD-001 back to approved on Sam Rivera's yes, which is `amend-approved-artifact`, Amber in `factory/reversibility.yaml`, with no promotion.
- Plan: 24 numbers, 48 claims on changed lines (47 labelled, 1 not), 9 quotes of Sam Rivera, the 15 decisions D18 to D32 against 12 decision files and the record, and every link through the workspace check; passes run in sequence, as this pass has no sub-agents.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Session 2 shows 15 branches walked and 0 open. Every answer G18 to G32 is in D18 to D32 and in the body: rules 1, 2, 3, 4, 11 and 14, new rules 15 and 16, rows 3 and 9 and a new row 11 of who may change it, Scope, Risks, Goals, Dependencies, Q2, Q3, Q11 and Q12. |
| Definition of done | fail | write-prd's "every claim is labelled" fails on one assumption in D21 (finding 1). Three minors: D23's heading, the record's section order and the glossary's change log (findings 2, 4 and 5). Every other item met: floors shown word for word at G18 to G32, the G26 clash asked next as G30 to G32, Q11 and Q12 each with owner, date, what it blocks and a confidence, Q1 to Q3 and Q6 to Q10 carried, Sam Rivera's confirmation recorded after the last change. |
| Numbers | pass | 24 traced, 0 wrong, 0 untraced. |
| Claims | pass | By level: L1 0, L2 1, L3 11 (2 signal lines and 9 answers of Sam Rivera), L4 0, L5 0, L6 0; unsupported 0. All 9 quotes match the transcript or `sam-review-6.md` word for word. |
| Labels | fail | Evidence share stated 0.47, recomputed 0.47 (78 of 166) for PRD-001; DEC-020 0.91 confirmed (41 of 45); the glossary 0.57 confirmed (4 of 7). One unlabelled assumption (finding 1) and one inference with no reasoning (finding 3). |
| Contract | pass | The record's sharpest remaining risk carries low (0.4), no higher than Q11 and DEC-021 (each 0.4), and names what settles it. No confidence in the four outputs sits above a part it rests on. |
| Frontmatter | pass | All four valid. PRD-001 at in-review, station grill, graded none, light amber. Item 29 is held: PRD-001's `links` still end at DEC-019. |
| Links | pass | The workspace check finds only the two expected gates, PRD-001 and the grill record at graded none. Every DEC file named in D18 to D32 exists. |
| Voice | pass | No em dash, banned word or US spelling on a changed line. "her" and "he" appear only where the guide interviews give them. |
| Destination | pass | The next action waits for Sam Rivera. Nothing names a guide, a traveller or contact details. |

## Findings
1. Major. Labels. PRD-001 D21, "Who and when". The line ends "A hold on a departure closed by hand was not asked about; it is assumed to follow today's behaviour." with no label. It is an assumption about the product, after the line's one label, which belongs to Sam Rivera's quote. Evidence: the grill record carries the same assumption as `[A]` ("A held seat on a departure closed by hand is left to today's behaviour `[A]`"), and D8 and D28 label their own assumptions `[A]`; `standards/output-contract.md` asks for "Every claim carries a label, risks and caveats included". Fix: add `[A]` after that sentence, keeping Sam Rivera's words; the share stays 0.47 (78 of 167), and the record's "10 assumed" becomes 11.
2. Minor. Definition of done. PRD-001 D23, heading. It reads "A feed whose last read held busy times with no time zone", where Scope, Show the read's state, and DEC-026 both say "whose last read that worked". Evidence: `sam-review-2.md`, R2-15, keeps the line on a feed whose next read failed, because "That condition matters"; a failed read holds no busy times, so the heading as written drops the line in that case. Fix: add "that worked" to D23's heading.
3. Minor. Labels. PRD-001 D25, Why. "an office that sets "keep open" on a closed departure has usually found a shared departure it missed" is labelled `[I]`, but "usually" stands for a frequency and the sentence gives no reasoning for it. Evidence: DEC-028 carries the same line as context, also `[I]`, with nothing behind it; RISK-001 R14 says such a departure can be missed, not how often. Fix: label the premise `[A]`, or give the reasoning in the sentence.
4. Minor. Definition of done, record shape. PRD-001-grill, session 2. "Sharpest remaining risk" comes after "Confirmation". Evidence: `skills/grill-me/references/grill-record.md` says the confirmation is "Always the last section". Session 1 has the same order, so this follows its pattern. Fix: move the risk above the confirmation, shown to Sam Rivera, with a line saying what changed after the confirmation.
5. Minor. Definition of done, change log. `context/glossary.md`. The new Clash row and "clash" leaving Double-booking's heard words have no change log line. The glossary has no change log section, and PRD-001's change log line for D28 names only Dependencies and Decisions, while the line for D29 does name the Block row. Evidence: grill-me's definition of done asks that "every change has a change log line"; the other context files in the workspace keep one. Fix: name the glossary's Clash and Double-booking rows in PRD-001's D28 change log line, or add a change log to the glossary, shown to Sam Rivera.

## Unverifiable
- Item numbers and before and after texts: `outputs.md` is not read by rule, so items 1 to 68, R2-1 to R5-1 and R6-1 were checked only through Sam Rivera's review files, which quote the approved words. Every quoted change answer was found in the outputs as written.
- Outside this set, so not graded here: DEC-030 states medium (0.5) while its trade-off rests on PRD-001 Q12 at low (0.4); and RISK-001 R9 names "tentative marks and counts" for the adviser but not the mark on each closure. Both belong to those files' own grades.

## Assumptions to state
- A closure lifted by an edit (D20) ends uncounted in rule 14's second count, as the transcript's lens walk reads rule 14; neither rule 14 nor the Goals note on the tentative row says so.
- A record of when a read or a leaving closed each departure, which Q12 may need built before the pilot, is not data the adviser must see beside the busy times, counts and marks; Q2 does not name it.
- An office's hand close on an outfitter departure (rule 13, row 10) is a block in the glossary's sense, though the Block row names only the guide's hand mark.
- The ten stories over 400 words reach `prd-to-stories` for the re-cut Sam Rivera approved in `sam-review-2.md`; the grill record does not name the re-cut.
- DEC-021 to DEC-032 pass their own grades, on which item 29's links and item 68's track record rows wait.

## Contract
- Baseline: 24 numbers (24 traced, 0 wrong, 0 untraced); 48 claims on changed lines (1 at level 2, 11 at level 3, 29 inferences, 6 assumptions, 0 unsupported, 1 unlabelled); 15 of 15 decisions match their DEC file or the transcript and the record; item 29 and item 68 held; 8 of 10 rubric rows pass.
- Trade-off: one label in D21, then the record's evidence line moves from 10 assumed to 11, which changes a confirmed record, so Sam Rivera confirms it again before PRD-001 can go back to approved.
- Confidence: high. Every finding rests on lines read in full beside their sources. Reading `outputs.md` could only add to the item checks, not change a finding.
- Check date: 2026-12-22, the re-grade after the doer's fix.

GRADE: fail LIGHT: red
