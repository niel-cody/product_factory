# Corrections: build personas

What people and graders changed in this skill's output. One line each: date, what was wrong, what it became. A correction seen twice is written into the skill as a check, and its entry names the check. Realism corrections from the calibration test are logged here too.

## 1. Evidence labels that said more than their source

- 2026-12-02, RUN-2026-12-02-1: two inferences on the Waypoint panel carried `[E]` labels, and six lines cited one file for words that sat in another. Became: relabels and split citations in the files.
- 2026-12-03, RUN-2026-12-03-2: three lines of the Waypoint anti-persona carried evidence labels their sources did not back, and five more said more than the file they cite. Became: the same kind of fix, file by file.
- 2026-12-04, RUN-2026-12-04-2: two of the anti-persona's "words they use" appear nowhere in the interviews, and six composite lines cited one file while resting on two or three. Became: a check, because it was seen more than twice.
- The check, in two parts. In the skill: workflow step 10, the doer audits every evidence label against its cited file, one file at a time, before handover, and logs changed lines in the run folder's `audit.md`. In the workspace check: every quote of three or more words on a line citing one `.md` or `.txt` file must appear in that file (`checkQuotes` in `scripts/lib/workspace.mjs`, run by `npm run check`).

## Reasoning with no label

- 2026-12-23, a cold start at an invented swimming school company: ten of eleven personas put the reason for an `[I]` in a second sentence with no label, and so did two of the three context files. The count of claims missed them all. Became: a check. `check-workspace.mjs --unlabelled` now lists a sentence left after a line's last label, and step 10 runs it before handover.
