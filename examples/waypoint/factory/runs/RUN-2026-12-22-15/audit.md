---
id: RUN-2026-12-22-15-audit
type: run
title: Audit of PRD-001 grill session 7, drafted
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-15-review-2, RUN-2026-12-22-15-review, RUN-2026-12-22-15-drafts-2, RUN-2026-12-22-15-round-2, RUN-2026-12-22-15-drafts, RUN-2026-12-22-15-round-1, RUN-2026-12-22-15-transcript, RUN-2026-12-22-13-review, PRD-001, PRD-001-grill, MOD-001, RISK-001, STORY-019, DEC-002, DEC-023, DEC-029, DEC-032, DEC-048, DEC-051]
sources: [factory/runs/RUN-2026-12-22-15/sam-review-2.md, factory/runs/RUN-2026-12-22-15/sam-review.md, factory/runs/RUN-2026-12-22-15/drafts-2.md, factory/runs/RUN-2026-12-22-15/sam-round-2.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/sam-round-1.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/drafts.md, factory/runs/RUN-2026-12-22-15/sam-round-1.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, record/track-record.md]
updated: 2026-12-22
graded: none
light: amber
---

# Audit of PRD-001 grill session 7, drafted

## What was read

- Sam Rivera's answers to R15 and R16, with the floor, in `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2, and the questions as put in `sam-round-1.md` there, part 2.
- MOD-001 as domain-model applied it in RUN-2026-12-22-13, MF-20 aside: rows R13 to R16, the walk of INV-10 at steps 20 and 21, the INV-10 rows, the note under the table, the Links line and the change log.
- PRD-001's rules 2, 3, 6 and 14, the Goals note on the tentative row, D20, D25, D26, D30, D31, D33, D50, D51, D53 and D56, Related and the change log.
- The grill record's sessions 5 and 6, and session 5's transcript as the turn shape.
- STORY-019 in full; every story that cites rule 14 or quotes the Goals note.
- RISK-001's header, baseline, trade-off, R9 and R17; the track record's rows for MOD-001 R10 to R16 and its last rows; DEC-029, DEC-032, DEC-048, DEC-049 and DEC-051.

## What was written

All in this folder, and nothing else:

- `grill-transcript.md`: G64 and G65 with Sam Rivera's answers, figures and floor word for word, the lens walk, and G66.
- `drafts.md`: S7-1 to S7-9, 62 edits to 8 files, each before matched once on the real tree. S7-1 and S7-7 are Amber.
- `sam-round-1.md`: each item for yes, no or change; G66 with its floor and options; the confirmation last.

Nothing of session 7 is applied. MOD-001 is not touched. [I]

## Calls, each shown to Sam Rivera

- D57 and D58 are root decisions, with DEC-055 and DEC-056; D33 stays not one. No existing root decision is amended, so no dated row is added for one. [I]
- G66 is a gap the walk found: with D50's wait, a time gone before the first read that works would be counted, while the same edit with a feed that can be read counts nothing. Recommended A, on Sam Rivera's own reason at R15. [I]
- Each line sits inside the sentence it extends, so no sentence number a story cites moves. [I]

## Checks on the copies

- Workspace check: 11 problems on each copy, the real tree's 9 grade gates and PRD-001 citing DEC-055 and DEC-056. [I]
- `--hedges`, `--movers` and `--stale` on every touched file: none. `--unlabelled`: four new D-entry lines. `check-set.mjs`: the same 11 lines as the real tree. [I]

## What waits, for the coordinator

- Sam Rivera's answers to round 1, in `sam-review.md` in this folder; then the apply; then the confirmation, last.
- MOD-001 to domain-model after the apply: steps 20 and 21 of INV-10's walk, its rows, its identity and the Result line under D57 and D58, and G66's case if A.
- prd-to-stories: STORY-019's re-cut, now 534 words with nine criteria.
- The grader for session 7, DEC-055 and DEC-056, once the session is confirmed.
- The Site check's YAML error in `RUN-2026-12-21-15/input.md`, outside this task.

# Part 2: session 7 applied, and round 2 drafted

Sam Rivera answered in `sam-review.md` in this folder: G66, A, at medium (0.5); yes to S7-1 and S7-3 to S7-7; a change to S7-2 and S7-8; S7-9 not yet. PRD-001 stays approved with exactly the S7-1 and S7-7 lines. [E: factory/runs/RUN-2026-12-22-15/sam-review.md]

## A correction to Part 1

- Part 1 says `drafts.md` holds 62 edits. Counted with a command on the file, it holds 60: 58 befores and 2 new files, as Sam Rivera counted. The 62 came from the build, which still held PRD-001's two evidence edits, dropped as unchanged. [I]
- Part 1 says `--hedges`, `--movers` and `--stale` listed nothing on every touched file, and that `--unlabelled` listed four new lines. Those runs named each file after its own flag, and the check reads only the list after a flag's first use, so each read PRD-001 alone. Run again with each list given once, the results are below. [I]

## Applied

- S7-1 to S7-8 on a copy, each before matched once, then copied to the real tree; the real tree and the copy match file for file. 61 edits: the 59 drafted in S7-1 to S7-8 and Sam Rivera's two new edits to DEC-055 in S7-8. Sam Rivera's changes to S7-2 went into the two new files as written, and S7-8's edit 6 was replaced by Sam Rivera's. PRD-001's two evidence edits were dropped as unchanged, at 0.49. [I]
- The transcript records G66's answer as Sam Rivera gave it for the transcript, "A", with the figure, outcome and checks. `sam-round-1.md` records every answer word for word and quotes the reply whole. [I]
- Nothing else was changed: MOD-001 only in R15's and R16's rows, the note under the table, the Links line and one change log line. [I]

## Checks on the real tree after the apply, each list given once

- Workspace check: 11 problems, the 9 grade gates and PRD-001 citing DEC-055 and DEC-056 at draft. [I]
- `--hedges` and `--movers` on the 8 artifact files and this folder's run files: none. [I]
- `--stale`: MOD-001's Baseline (D1 to D56), the grill record's session 2 header (held by Sam Rivera since RUN-2026-12-22-3), and line 383 of `drafts.md`, a before it shows. The first two are drafted as S7-10 and S7-11 in `drafts-2.md`, put to Sam Rivera in `sam-round-2.md`, with the confirmation renumbered S7-12 and last. The third is a drafts file's record of what was shown, and stays, as do the four lines of `drafts-2.md` that show the two befores. [I]
- `--unlabelled`: 80 new lines against the tree before the apply, of kinds their peers already carry: 4 in each new decision file (Decision, Decided by, Status and Check date), D57's and D58's heading and Turned down lines, the two track record rows, 17 in session 7 of the record, 10 in STORY-019's examples, rows and Must hold lines, and 39 in this folder's run files; `drafts-2.md` and `sam-round-2.md` add 18 more. [I]
- `check-set.mjs`: the same 11 lines, none in STORY-019. [I]
- On a copy with S7-10 and S7-11 applied: the same 11 gates; `--stale` lists only `drafts.md` line 383. [I]

## The skill

- `skills/grill-me/SKILL.md` step 8 gains one clause: count the edits the drafts claim with a command on the drafts file. 94 lines. [I]
- `skills/grill-me/references/corrections.md` gains one line on both slips. [I]

## What waits, for the coordinator

- Sam Rivera's answers to round 2, in `sam-review-2.md` in this folder; then S7-12, the confirmation, last.
- MOD-001 to domain-model: INV-10's walk at steps 20 and 21, its rows, identity and Result line under D57 and D58, G66's case, and the Baseline if S7-10 is a no.
- prd-to-stories: STORY-019's re-cut, 534 words with nine criteria.
- The grader for session 7, DEC-055 and DEC-056, once confirmed.
- The Site check's YAML error in `RUN-2026-12-21-15/input.md`, outside this task.

# Part 3: round 2 applied, and session 7 confirmed

Sam Rivera answered in `sam-review-2.md` in this folder: a change to S7-10, no to S7-11, one more change to session 7's G66 line, and the confirmation, S7-12, to go in once those edits are in as written and S7-11 is not. [E: factory/runs/RUN-2026-12-22-15/sam-review-2.md]

## Applied

- On a copy first, each before matched once in its real file: S7-10's Baseline edit and its new MOD-001 change log line, then the G66 line in session 7, then S7-12's confirmation, last. Each is in Sam Rivera's words, taken from `sam-review-2.md` by command, not retyped. S7-11 is not applied: session 2's header stays as it is. [I]
- The touched files were copied to the real tree, which matches the copy file for file: MOD-001, the grill record and `sam-round-2.md`. No other line of session 7 changed. [I]
- `sam-round-2.md` records each answer in its table and quotes the reply whole. [I]

## Checks on the real tree, each list given once

- `--stale` on the touched files, MOD-001, the grill record and this folder's round files: nothing. The check now skips a grill session's "Mode:" header line, so session 2's header is off the list. It still lists four lines in `drafts.md` and `drafts-2.md`, each a before those files show, which stay as the record of what was put to Sam Rivera. [I]
- Workspace check: the same 11 problems, the 9 grade gates and PRD-001 citing DEC-055 and DEC-056 at draft. [I]
- `--hedges` and `--movers`: none. [I]
- `--unlabelled`: 28 new lines, 27 in `sam-round-2.md`'s quote of the reply and MOD-001's new change log line; 3 gone with the lines they replaced. [I]
- `check-set.mjs`: the same 11 lines. [I]
- MOD-001's share stays 0.77, as the edits move no label. [I]

## What waits, for the coordinator

- The grader for session 7, DEC-055 and DEC-056, now that session 7 is confirmed.
- MOD-001 to domain-model: INV-10's walk at steps 20 and 21, its rows, identity and Result line under D57 and D58.
- prd-to-stories: STORY-019's re-cut.

