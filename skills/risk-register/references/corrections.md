# Corrections: risk register

Each line records a slip a grade or an owner found in this skill's output, what it became, and the rule or check that now stops it.

## Log

- 2026-12-21, RUN-2026-12-21-14: the lens returns found gaps in PRD-001 itself, and the register round put them to the owner as questions with recommended answers. The owner answered them there, before grill session 4 showed each lens's floor beside its question, so session 4 had to ask the owner to confirm each answer again with the floors in view. Gap: step 8 flagged PRD gaps but did not say where the question is asked. Check: step 8 sends each PRD gap to grill-me as a question, floors shown, and takes no answer in the register round.
- 2026-12-22, RUN-2026-12-22-2: RISK-001's header and baseline named PRD-001's old updated date after grill session 4, the second time; its Confidence line said R38 to R40 had no control after session 4 chose them. Check: step 8 runs `--stale` on the register.
- 2026-12-22, RUN-2026-12-22-14: RISK-001's Subject and Baseline still read "D18 to D53" after sessions 5 and 6 added D54 to D56, the third time for this class; its date did not move, so the date check missed it. Check: `--stale` now also lists a line naming a PRD's decisions "D<a> to D<b>" when the PRD runs past D<b>.
- 2026-12-22, found by the owner: RISK-001 reached 16,400 words for one feature, because it kept its flows, cuts, draft replies and the history of every review on the page, so no leader could read it. Check: step 8 runs `scripts/check-size.mjs`, which fails a register over 1,200 words or twelve risks; the working stays in the run folder.
