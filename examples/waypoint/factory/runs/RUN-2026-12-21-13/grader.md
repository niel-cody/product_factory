---
id: RUN-2026-12-21-13-grade
type: run
title: Grade for PRD-001 and 4 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, CTX-003, DEC-020, RISK-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-21-9/grader.md, factory/runs/RUN-2026-12-20-22/grader.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-11/drafts.md, factory/runs/RUN-2026-12-21-11/sam-round-7.md, factory/runs/RUN-2026-12-21-11/sam-round-10.md, factory/runs/RUN-2026-12-21-11/sam-review.md, factory/runs/RUN-2026-12-21-11/sam-review-3.md, factory/runs/RUN-2026-12-21-11/sam-review-4.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-021-qualification-check-on-naming.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, context/segments.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-21
graded: none
light: green
---

# Grade for PRD-001 and 4 more at station grill

## Inputs
- Output: a regrade of five outputs as one set, as they stand in the working tree: `prds/PRD-001-guide-calendar-sync.md` (write-prd, amended by grill-me), `prds/PRD-001-grill.md` (sessions 1 to 3), `context/glossary.md` (CTX-003, amended by grill-me), `decisions/DEC-020-prd-001-story-rulings.md` and `prds/RISK-001-guide-calendar-sync.md` (risk-register, amended by grill-me). What changed since the fail in RUN-2026-12-21-9 was read against that grade's account and Sam Rivera's round 7 to 10 files; RISK-001's changes since its pass in RUN-2026-12-20-22 were read from `git diff HEAD`, as HEAD holds the register that pass graded.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: skills/grill-me/SKILL.md, with `skills/grill-me/references/grill-record.md` for the record's shape; skills/write-prd/SKILL.md for PRD-001; skills/risk-register/SKILL.md for RISK-001, with `skills/risk-register/references/register-format.md` for its light.
- Sources read: the five outputs in full where changed; the RUN-2026-12-21-9 and RUN-2026-12-20-22 grades; the session 3 transcript; round 7, 9 and 10 in `drafts.md` (afters only), `sam-round-7.md`, `sam-round-10.md`, the replacement blocks in `sam-review.md`, `sam-review-3.md` and `sam-review-4.md`; every 2026-12-21 quote of Sam Rivera searched in the run folders; DEC-008's floor; the status lines of DEC-003, DEC-005, DEC-008, DEC-011, DEC-014 to DEC-018, DEC-021, DEC-023 and DEC-032; `context/segments.md` for change log order; the workspace check. Not read, by rule: `input.md`, `outputs.md` and `audit.md` in any run folder. DEC-008 and DEC-021 to DEC-032 were read as sources only, not graded.
- Destination: on a pass, PRD-001 goes back to approved on Sam Rivera's yes, `amend-approved-artifact`, Amber in `factory/reversibility.yaml`, with no promotion.
- Plan: 32 numbers, 12 claims on lines changed since the last grades, 16 quotes of Sam Rivera dated 2026-12-21 (the three confirmations and G33's two included), the five findings and two notes of RUN-2026-12-21-9, each class swept across all five files; passes run in sequence, as this pass has no sub-agents.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Sessions 1 to 3 each show 0 open. G33's answer is in rule 14's fourth and last sentences, the Goals note on the tentative row and D33. |
| Definition of done | fail | RISK-001 names a subject version its amended rows no longer read (finding 1). Every grill-me and write-prd item is met: G33 carried options, a recommendation and DEC-008's floor word for word; the answer was checked against D20, D26, D30, D31 and D32; the lens walk ran two passes; each session's confirmation is last and came after its last change; every change has a change log line. |
| Numbers | fail | 30 traced, 2 wrong (one figure in two places, finding 1), 0 untraced. |
| Claims | fail | By level: L1 0, L2 0, L3 5 (answers of Sam Rivera), L4 0, L5 0, L6 0; 5 inferences and 1 assumption, each with its reasoning or test; unsupported 0. One `[E]` claim its source now contradicts (finding 1) and four lines that read PRD-001 other than it now reads (findings 2 and 3). All 16 quotes dated 2026-12-21 match their file word for word. |
| Labels | pass | Evidence share stated 0.46, recomputed 79 of 170 = 0.465, 0.46, for PRD-001; DEC-020 0.91 (41 of 45); the glossary 0.57 (4 of 7); RISK-001 0.38 (24 of 64). |
| Contract | fail | RISK-001's trade-off still says R1 to R3 are open and queued Amber (finding 1). The record's three risks sit no higher than what they rest on: session 1 at 0.4 against Q10 and eight decisions at 0.4; session 2 at 0.4 against Q11 and DEC-021 at 0.4; session 3 at 0.5 against DEC-008, DEC-023 and DEC-032 at 0.5. |
| Frontmatter | pass | All five valid. PRD-001 at in-review, station grill, graded none, light amber; item 29 held, so its `links` still end at DEC-019. |
| Links | pass | The workspace check fails only the two expected gates, PRD-001-grill and PRD-001, each until its own grade passes; DEC-008's gate cleared during this grade. Every DEC path the outputs name exists. |
| Voice | pass | No em dash, banned word or US spelling in the five files. No pronoun for Sam Rivera; "her" and "he" in PRD-001 appear only where the guide interviews give them. |
| Destination | pass | The next action waits for Sam Rivera. Nothing names a guide, a traveller or contact details. |

The earlier findings and notes, each checked:
- RUN-2026-12-21-9 finding 1: fixed. D21 ends "it is assumed to follow today's behaviour. [A]"; the record's session 2 counts read 78, 78 and 11 at round 7's end, and session 3 gives 79, 80 and 11 after D33.
- Finding 2: fixed in PRD-001. D23's heading reads "whose last read that worked". The class recurs in RISK-001 R3 (finding 2).
- Finding 3: fixed. D25's Why drops "usually" and gives its reasoning from RISK-001 R14, which says an office can miss a shared departure. D7's "often" also became "can be". No other frequency word in the five files stands without its reasoning.
- Finding 4: fixed. In each session the Sharpest remaining risk sits above the Confirmation, with a line saying what moved, and Sam Rivera confirmed each session after the move.
- Finding 5: fixed. The glossary has a change log, oldest first as `context/segments.md` keeps one, naming the Clash row, the Double-booking row and both Block row changes.
- Note on RISK-001 R9: fixed in R9, which names the mark on each closure. The class recurs in F9 (finding 3).
- Assumption on rule 14 and D20: settled by session 3, G33, D33.
- Assumption on the office's hand close: settled. The glossary's Block row names the office.

## Findings
1. Major. Definition of done and Contract. RISK-001, Header ("Subject"), Output contract (Baseline and Trade-off). The header reads "PRD-001 ... at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md]", the baseline "PRD-001 at approved, updated 2026-12-20", and the trade-off "If Sam Rivera leaves R1, R2 or R3 uncovered, each becomes an accepted risk, in their name and dated; until then each is open and queued Amber". Evidence: PRD-001's frontmatter reads status in-review, updated 2026-12-21, graded none. R1, R2 and R3 now cite rule 16, rule 15 and D23 as their control today, and R9 cites D31; the approved PRD-001 held 14 rules and none of those decisions. Waiting for a person says each control was chosen by Sam Rivera on 2026-12-21, with nothing waiting on R1. The skill's definition of done asks that "The register names the subject's version and the controls already in place". Fix: name the version the rows now read, PRD-001 at in-review after grill sessions 2 and 3, and keep the first draft's version as the baseline in one line; say which rows were read against which version; add the chosen controls to the header, R2's marked not in place until Q11; rewrite the trade-off so R1 and R3 have chosen controls and R2 stays Amber until Q11. Add a change log line and show it to Sam Rivera.
2. Minor. Claims. RISK-001 R3, "Control today". It reads "a feed whose last read held busy times with no time zone tells the guide", dropping "that worked". Evidence: PRD-001 Scope (Show the read's state) and D23 both say "whose last read that worked"; RUN-2026-12-21-9 finding 2 found the same drop in D23's heading. Fix: add "that worked".
3. Minor. Claims. RISK-001, R1's "Risk" and "Flow and section" cells, and F9. R1 says "no rule or row in PRD-001 says who may see it or how it is kept" and cites "who may change it, rows 1 and 2". F9 reads "Two closure counts are kept for each pilot guide and deleted after the week-six read". Evidence: PRD-001 rule 16 and the last row of who may change it now say who sees the link and how it is kept. Rule 14 also keeps one mark on each closure, which R9 names while citing F9. Fix: R1's risk says what holds with rule 16 in place, and its flow cell names the last row; F9 names the mark. Add a change log line.

## Unverifiable
- Fifteen quotes of Sam Rivera dated 2026-12-20, in PRD-001 and DEC-020, are in no run file this grader may read. Each is unchanged since a passing grade and is its own record, so this is not a finding.
- Session 2's item numbers were checked only through Sam Rivera's review files, as `outputs.md` is not read by rule.

## Assumptions to state
- RISK-001's other rows, R4 to R19, and flows F1 to F16 were rated against PRD-001 as approved on 2026-12-20. Session 2's and 3's new behaviours (D20's re-judge on an edit, D21's held seat refused at payment, D22's checkout at a leaving, D33) have not been through the lenses, and the register does not say whether they need to be.
- RISK-001's track record rows, the register's "3 high impact with no control" and R1 to R3's "no control", stay as called on 2026-12-20; no row records the controls chosen on 2026-12-21.
- RISK-001's rows cite DEC-021, DEC-022 and DEC-026 by path, but its `links` do not name them; they wait, as item 29 does for PRD-001.
- The nine other stories over 400 words reach the prd-to-stories re-cut with STORY-019; session 3 names STORY-019 only.
- Items 29 and 68 go in once DEC-008 and DEC-021 to DEC-032 pass; the track record shows a pass for them in RUN-2026-12-21-12, which this grade did not check.

## Contract
- Baseline: 32 numbers (30 traced, 2 wrong, 0 untraced); 12 claims on changed lines (5 at level 3, 5 inferences, 1 assumption, 0 unsupported, 1 contradicted by its source); 16 quotes of Sam Rivera dated 2026-12-21 match word for word; the five findings and two notes of RUN-2026-12-21-9 fixed; 6 of 10 rubric rows pass.
- Trade-off: the fix is in RISK-001 alone (the header, the baseline, the trade-off, R1, R3 and F9, with a change log line), so PRD-001, the record and Sam Rivera's three confirmations stand; RISK-001 needs Sam Rivera's yes and a fresh pass before PRD-001 goes back to approved.
- Confidence: high. Each finding rests on lines read in full beside PRD-001 as it now stands. Reading `outputs.md` could only add to the item checks, not change a finding.
- Check date: 2026-12-22, the re-grade after the doer's fix.

GRADE: fail LIGHT: red
