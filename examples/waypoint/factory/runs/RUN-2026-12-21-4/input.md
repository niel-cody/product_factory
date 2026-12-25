---
id: RUN-2026-12-21-4
type: run
title: Behavioural read of IDEA-001, second rework
status: draft
station: signal
owner: Sam Rivera
links: [REV-001, IDEA-001, DEC-001, RUN-2026-12-21-2, RUN-2026-12-21-2-grade]
sources: [factory/runs/RUN-2026-12-21-2/grader.md, factory/runs/RUN-2026-12-20-26/read-returns.md, ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-18-guide-interviews.md, context/strategy.md, context/glossary.md]
updated: 2026-12-21
graded: pass
light: green
---

# Behavioural read of IDEA-001, second rework

## Asked
The coordinator, 21 December 2026: the reworked REV-001 was graded fail, red, a second time in RUN-2026-12-21-2 (`factory/runs/RUN-2026-12-21-2/grader.md`: one major, three minors; the eight first findings fixed). Rework it in this folder: fix every finding; sweep the whole review for each class the grade names; meet `skills/behavioural-read/SKILL.md` steps 6 and 8 and `references/method.md`, "Filling the review", as they now read; on the major, agree with DEC-001 clash 1 and DEC-001-C1 or raise the clash for Sam Rivera, never overrule DEC-001; do not edit IDEA-001 or DEC-001; set `graded: none`, add a change log line, recount; copy RUN-2026-12-21-2's grade into its `input.md`; run the workspace check and `--unlabelled`; no grader, no model from the shell, no commit.

After the grade, the coordinator, 21 December 2026: REV-001 passed, green, with four minors (`grader.md` in this folder). Fix each in this folder, as a fix after a pass; sweep for the same four classes; re-read `references/experiment.md`'s rules; copy the grade into REV-001 and this run; add a change log line and recount; log every changed line in `audit.md` under After the grade; run the workspace check; no commit, no grader, no model from the shell.

## Station
None on the line; the review keeps its subject's station, signal.

## Inputs passed
- The review as RUN-2026-12-21-2 left it: `ideas/REV-001-group-booking-behavioural-read.md`.
- The grade: `factory/runs/RUN-2026-12-21-2/grader.md`.
- The pass returns, for every pointer: `factory/runs/RUN-2026-12-20-26/read-returns.md`.
- DEC-001, for clash 1, Round 2 and changes C1, C2, C5, C6 and C7.
- The skill as changed: step 6 now asks the test to list what is held equal between the arms, the timing of each shared step included; step 8 asks that a claim made in more than one place carries one label, that an `[I]` resting on an `[A]` names it, and that a "now" change resting on an `[A]` names the check that clears it first; method.md asks that an outcome or a "do not" line touching a linked decision's change names it and agrees, or raises the clash, and that the words beside a pointer say only what the pass or persona said, with exact quotes or none.

## Order of work
1. Major: clash 3 and the split line agree with DEC-001-C1 and DEC-001-C6.
2. Minors: pointer words and quotes; the one-at-a-time belief's label and REV-001-C2's check; the relay timing held equal.
3. Sweep for each class, logged in `audit.md`.
4. Frontmatter, change log line, recount; RUN-2026-12-21-2's grade recorded; checks.

## Gate
- Action class: write-workspace-draft (Green). IDEA-001 and DEC-001 not edited.
- Autonomy level: 1.
