# Outputs of RUN-2026-12-20-16

## Outputs
- `stories/`: STORY-003, STORY-006, STORY-007, STORY-009 to STORY-017 and STORY-019 changed; the parts and reasons are in `source-check.md`
- `decisions/DEC-020-prd-001-story-rulings.md`: notes beside calls 5, 11, 17 and 34; call 36 added from Sam Rivera's answer on STORY-006 OQ3, and applied in STORY-006
- `record/track-record.md`: the RUN-2026-12-20-10 row and both RUN-2026-12-20-15 rows annotated
- `factory/runs/RUN-2026-12-20-10/input.md` and `outputs.md`: sizes annotated
- `factory/runs/RUN-2026-12-20-16/source-check.md`: also the fresh check lists of STORY-003 and STORY-010, each fail with its fix
- `factory/runs/RUN-2026-12-20-16/audit.md`

All 19 stay `status: draft`, with `graded: fail` and `light: red` ~~from the RUN-2026-12-20-15 grade until the fresh grade here~~ from this run's grade, the second fail. Every finding of the RUN-2026-12-20-15 grade is fixed in the stories, and the set swept for each kind.

## Grade
~~Not graded yet. Due:~~ ~~fresh source checks of the stories `source-check.md` lists~~ ~~fresh source checks of STORY-003 and STORY-010 only, for PRD-001's change F (the other changes are a rework against the grade, which the next grade checks), then a fresh grade of the set.~~ The fresh checks of STORY-003 and STORY-010 ran (6 and 14 fails, all fixed, none carried as a contract fail). ~~Next: a fresh grade of the set.~~ Fail, Red (`grader.md`): no blockers, no majors, six minors, and five or more fail a grade. The three majors of RUN-2026-12-20-15 are cleared. This is the second fail, so the line stops and asks Sam Rivera.

## Light applied
~~None yet.~~ Red: class write-workspace-draft is green, but a fail applies Red. All 19 stories carry `graded: fail` and `light: red`, now from this grade.

## What happened
STORY-010 and STORY-014 merged criteria that share a Given and a When; no story was split. STORY-014 and STORY-019 are M. The unchecked tentative-case lines came from PRD-001's change F, not a ruling, so STORY-003 and STORY-010 need a fresh check. Sam Rivera answered STORY-006 OQ3 (DEC-020 call 36), applied in STORY-006.

## Waiting for you
- ~~STORY-006 OQ3: what does the office see when it tries to open a departure a failing feed holds? Recommended: Rule 5's office words with STORY-006's failed-read notice beside them, as call 17 gives the guide. Other: Rule 5's office words alone.~~ Answered 2026-12-20: "Yes: the office sees Rule 5's office words with the failed-read notice beside them, as call 17 gives the guide." (DEC-020 call 36)
- ~~The fresh checks of STORY-003 and STORY-010, then the set's grade.~~ ~~Checks done and fixed; the set's grade is next.~~ Graded: fail, the second.
- ~~The second fail: rework once more with the six findings, make your own edits and re-grade, or switch the stories station off in `factory/line.yaml`? Recommended: your own edits, as each minor is a wording or marker fix with no PRD line changed.~~ Answered 2026-12-20: "Draft a fix for each of the six minors, show me each line before and after, and I'll make them my own edits." The drafts are in RUN-2026-12-20-17, applied to nothing yet.
