---
id: RUN-2026-12-22-2-grade
type: run
title: Grade for PRD-001 and 5 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, CTX-003, DEC-020, DEC-007, RISK-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-007-checkout-under-way-completes.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-21-13/grader.md, factory/runs/RUN-2026-12-21-9/grader.md, factory/runs/RUN-2026-12-20-22/grader.md, factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, factory/runs/RUN-2026-12-21-14/lens-returns.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-15/drafts.md, factory/runs/RUN-2026-12-21-15/sam-review.md, factory/runs/RUN-2026-12-21-15/sam-review-3.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-034-checkout-completes-at-an-edits-close.md, context/strategy.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-booking-funnel.csv, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-22
graded: none
light: green
---

# Grade for PRD-001 and 5 more at station grill

## Inputs
- Output: a regrade of six outputs as one set, as they stand in the working tree: `prds/PRD-001-guide-calendar-sync.md` (write-prd, amended by grill-me), `prds/PRD-001-grill.md` (sessions 1 to 4), `context/glossary.md` (CTX-003, amended by grill-me), `decisions/DEC-020-prd-001-story-rulings.md`, `decisions/DEC-007-checkout-under-way-completes.md` and `prds/RISK-001-guide-calendar-sync.md` (risk-register, amended by grill-me). What changed since the fail in RUN-2026-12-21-13 was read against that grade's account, Sam Rivera's review files in RUN-2026-12-21-14 and RUN-2026-12-21-15, and the session 4 transcript.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: skills/grill-me/SKILL.md, with `skills/grill-me/references/grill-record.md` for the record's shape; skills/write-prd/SKILL.md for PRD-001; skills/risk-register/SKILL.md and its references for RISK-001.
- Sources read: the six outputs in full where changed; the RUN-2026-12-21-13, RUN-2026-12-21-9 and RUN-2026-12-20-22 grades; the session 4 transcript, G34 to G56; the drafts and Sam Rivera's answers in `sam-review.md` and `sam-review-3.md` of both runs; every quote of Sam Rivera dated 2026-12-21 or 2026-12-22 searched in the run files this grader may read; DEC-002's floor; the signals and context files RISK-001's new rows cite; the workspace check, with `--hedges` on the six files. Not read, by rule: `input.md`, `outputs.md` and `audit.md` in any run folder. DEC-021, DEC-024 and DEC-034 to DEC-047 were read as sources only, not graded, as another grader has them.
- Destination: on a pass, PRD-001 goes back to approved on Sam Rivera's yes, `amend-approved-artifact`, Amber in `factory/reversibility.yaml`, with no promotion.
- Plan: 44 numbers, 31 quotes of Sam Rivera dated 2026-12-21 or 2026-12-22, RISK-001's 22 new rows (R20 to R41) and the changed lines in the other five files, the three findings of RUN-2026-12-21-13, each class swept across all six files; passes run in sequence, as this pass has no sub-agents.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Sessions 1 to 4 each show 0 open. Session 4's header counts 23 branches, G34 to G56, one per G row. Each answer is in the PRD: rules 4, 11, 15 and 17, rows 8 and 9, Order 4, Q2 and Q11 to Q15, and D34 to D49. G42 is deferred to Q13, with an owner and a date. |
| Definition of done | fail | RISK-001 names a PRD-001 version that is no longer current and calls three covered rows uncovered (finding 1). PRD-001's Risks says no register exists (finding 2). Two change log lines still read as waiting for a yes already given (findings 5 and 6). The rest of grill-me is met: each session 4 question carries options, a recommendation and DEC-002 criterion 4 word for word; each answer was checked against earlier ones; the lens walk ran after G49 and after G56; the session's confirmation is last and came after its last change; the old words of G50 and G54 survive only in historical lines. |
| Numbers | fail | 42 traced, 2 wrong (one date in two places, finding 1), 0 untraced. RISK-001's new figures trace: 230 of 8,337, 3,420 checkout starts, 251 of 702, £440 over six refunds, £214, 25%, about £160, 14 days, the four ticket numbers, 11 guides, six hours a week, and the review date 2027-06-11. |
| Claims | fail | By level: L1 0, L2 0, L3 31 (answers of Sam Rivera), L4 0, L5 0, L6 0; unsupported 0. RISK-001's header and confidence lines contradict PRD-001 and RISK-001's own rows (finding 1), and ten risk cells describe gaps session 4 closed (finding 3). Every hedge word in the six files has a source or sits in "how often". |
| Labels | fail | One quote has no label (finding 4). Evidence shares recomputed: PRD-001 102 of 210 = 0.486, 0.49; RISK-001 70 of 147 = 0.476, 0.48; DEC-020 41 of 45 = 0.91; the glossary 4 of 7 = 0.57; DEC-007 4 of 10 = 0.4. Each matches its frontmatter. |
| Contract | fail | RISK-001's baseline names the wrong update date, and its confidence row calls R38 to R40 uncovered (finding 1). Session 4's risk at 0.4 sits no higher than Q14, Q15 and DEC-043 at 0.4. DEC-007 keeps 0.6 on the window, beside D28's count at 0.4. |
| Frontmatter | pass | All six valid. PRD-001 at in-review, station grill, updated 2026-12-22, graded none, light amber; item 29 held, so its `links` still end at DEC-019. DEC-007 at graded none until this grade. |
| Links | pass | The workspace check fails five gates, all expected: PRD-001-grill and PRD-001 until their own grades pass, DEC-007 until this grade, and DEC-021 and DEC-024, which the other grader has. Every path the six files cite exists. |
| Voice | pass | No em dash, banned word or US spelling in the six files. No pronoun for Sam Rivera; "her" and "he" in PRD-001 appear only where the guide interviews give them. |
| Destination | pass | The next action waits for Sam Rivera. Nothing names a guide, a traveller or contact details. |

The earlier findings, each checked:
- RUN-2026-12-21-13 finding 1: fixed for sessions 2 and 3, and recurs for session 4 (finding 1). The header, baseline and trade-off now name PRD-001 at in-review after the grill, and the trade-off no longer calls R1 to R3 open. But round 2 of session 4 moved PRD-001 to updated 2026-12-22 and added D49, and RISK-001's header and baseline still say 2026-12-21.
- Finding 2: fixed. R3's control reads "whose last read that worked". No other line in the six files drops the words.
- Finding 3: fixed for R1 and F9. R1's risk names rule 16, its flow cell reads "rows 1 and 2 and the last row", and F9 names the mark. The class recurs in R21 to R41 (finding 3).
- RUN-2026-12-21-9's five findings stay fixed.

## Findings
1. Major. Numbers, Definition of done and Contract. RISK-001, Header ("Subject"), Output contract (Baseline and Confidence). The header reads "PRD-001 ... at in-review, updated 2026-12-21, graded none, after grill sessions 2 to 4 (PRD-001 D18 to D49). [E: prds/PRD-001-guide-calendar-sync.md]", and the baseline "PRD-001 at in-review, updated 2026-12-21, graded none". The confidence row reads "the F7 returns add three high-impact rows with no control, each rated by judgement, at 0.4 to 0.6". Evidence: PRD-001's frontmatter reads updated 2026-12-22, and its change log adds D49 and round 2's lines that day. RISK-001's own change log line dated 2026-12-22 edited the header in round 2 and left the date. R38, R39 and R40 now cite controls Sam Rivera chose on 2026-12-21, and the track record says so for R39 and R40. Grill-me step 7 asks that "a PRD change re-reads the header, baseline and trade-off of the PRD's risk register". This is the class of RUN-2026-12-21-13 finding 1. Fix: name PRD-001 at updated 2026-12-22 in the header and the baseline; rewrite the confidence line so R38 to R40 carry their chosen controls, with any still waiting named; add a change log line and show it to Sam Rivera.
2. Major. Definition of done. PRD-001, Risks. It reads "This section stands in for `risk-register`, which is not built, as Sam Rivera agreed above." Evidence: `prds/RISK-001-guide-calendar-sync.md` exists, has passed a grade (RUN-2026-12-20-22), and PRD-001 cites it in Q13, Q14, D18, D25, D28 and D41. Write-prd's definition of done asks that "A risk register is linked from Risks, or the PRD says in one line why none is needed". RUN-2026-12-20-22 noted the line and left it for an Amber change; it has stood through every grade since, a miss by those grades. Fix: Risks says RISK-001 is the register and points to its path; RISK-001 joins `links` once it passes, held as item 29 is; add a change log line. On approved PRD-001 this is `amend-approved-artifact`, Amber, on Sam Rivera's yes.
3. Minor. Claims. RISK-001, the "Risk" cells of R21, R22, R25, R26, R28, R32, R35, R39, R40 and R41. Each still describes the gap as session 4 found it ("no rule says", "nobody tells"), while its own "Control today" cell cites the rule or decision that now closes it. Evidence: PRD-001 rules 11, 15 and 17 and D34 to D49 as they stand. The header says rerating waits for the next review, but the risk text itself reads as current. This is the class of RUN-2026-12-21-13 finding 3. Fix: say in each risk cell what holds with the control in place, or mark each as written before session 4's answer.
4. Minor. Labels. PRD-001, D47, "Who and when". It quotes Sam Rivera, "it goes in the same brief.", with no label. Evidence: the words match `factory/runs/RUN-2026-12-21-14/sam-review-3.md`, GS4-15. Every other quote of Sam Rivera in PRD-001 carries `[E: Sam Rivera, date]`. Fix: add `[E: Sam Rivera, 2026-12-21]`; the share stays 0.49 (103 of 211).
5. Minor. Definition of done. Glossary, Change log, last line. It reads "PRD-001's grill session 4, drafted in RUN-2026-12-21-15 for Sam Rivera's yes." Evidence: the Clash row change is applied, on Sam Rivera's "Yes." to S4-44 in `factory/runs/RUN-2026-12-21-15/sam-review.md`. Grill-me step 8 asks that, once changes are applied, every line waiting for a yes is rewritten as done. Fix: "on Sam Rivera's yes".
6. Minor. Definition of done. DEC-020, Change log, last line. It reads "grill session 4, G41 and G51, drafted in RUN-2026-12-21-15 for Sam Rivera's yes." Evidence: call 18's reversal is applied, on Sam Rivera's "Yes, released by my answer A to G51." to S4-43. Same class as finding 5. Fix: "on Sam Rivera's yes".

## Unverifiable
- One quote of Sam Rivera dated 2026-12-21, at line 110 of the grill record, comes from RUN-2026-12-21-1, which this grader may not read. It is unchanged since a passing grade, so this is not a finding.
- Quotes of Sam Rivera dated 2026-12-20, in PRD-001, DEC-020 and DEC-007, are in no run file this grader may read. Each is unchanged since a passing grade.

## Assumptions to state
- DEC-007's confidence of 0.6 covers the checkout window, not the count D28 adds, which DEC-030 and Q12 hold at 0.4. DEC-034 reads it the same way.
- RISK-001 cites DEC-034 to DEC-047 by path, but its `links` do not name them; they wait on the other grader's pass, as item 29 does for PRD-001.
- DEC-020 notes call 28 narrowed by D30 and call 18 reversed by D41, but does not link DEC-031 or DEC-041; both are named in PRD-001.
- RISK-001's risk, likelihood and impact for R20 to R41 wait for the register's next review, as its header says.
- Items 29 and 68 are held; PRD-001's links to DEC-034 to DEC-047 wait on their own grade; the story re-cuts go to prd-to-stories and MOD-001 to domain-model.

## Contract
- Baseline: 44 numbers (42 traced, 2 wrong, 0 untraced); 31 quotes of Sam Rivera dated 2026-12-21 or 2026-12-22 match word for word; RUN-2026-12-21-13's three findings fixed where found, the first recurring for session 4; 5 of 10 rubric rows pass.
- Trade-off: the fixes are a date and a confidence line in RISK-001, ten risk cells, one label and two change log words, which leave the record and Sam Rivera's confirmations standing; PRD-001's Risks line is a change to a PRD Sam Rivera approved, so it needs Sam Rivera's yes before the regrade.
- Confidence: high. Each finding rests on lines read in full beside PRD-001 as it now stands. Reading `outputs.md` could only add to the item checks, not change a finding.
- Check date: 2026-12-23, the regrade after the doer's fix.

GRADE: fail LIGHT: red
