---
id: RUN-2026-12-20-8
type: run
title: IDEA-002 at station grill, Sam Rivera's edits
status: draft
station: grill
owner: Sam Rivera
links: [IDEA-002, PRD-001, PRD-001-grill, RUN-2026-12-20-7]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, factory/runs/RUN-2026-12-20-7/grader.md, factory/runs/RUN-2026-12-20-7/outputs.md, factory/line.yaml]
updated: 2026-12-20
graded: pass
light: green
---

# IDEA-002 at station grill, Sam Rivera's edits

## Asked
Sam Rivera, 20 December 2026, after the second fail, in RUN-2026-12-20-7, gave seven edits. They are recorded word for word at the top of `factory/runs/RUN-2026-12-20-8/pending-changes.md`.

## Stop switch
`factory/STOP` is absent. Checked before this station.

## Board

| Station | Mark | Artifact |
|---|---|---|
| signal | done | IDEA-002 |
| research | done | RES-002 |
| verdict | done (Go) | DEC-002 |
| prd | done | PRD-001 (graded pass in RUN-2026-12-20-5; set to in-review by change 60) |
| grill | in progress: graded fail, red, in RUN-2026-12-20-6 and again in RUN-2026-12-20-7 | PRD-001-grill, DEC-003 to DEC-019 |

## Delegated
grill-me, PRD mode, is run in this session from `skills/grill-me/SKILL.md` as it now reads. Step 7 now says two things:
- An answer that changes an earlier decision follows the record's superseded shape.
- The person confirms the record last, after the last change.

It was given RUN-2026-12-20-7's grade (three majors, five minors), Sam Rivera's edits, the record and PRD-001.

## Gate
- PRD-001 is in-review after an approval, and Sam Rivera answers only what he has seen, so each PRD change is shown before and after and waits for his yes: Amber.
- The grill record, the decision files and the track record are workspace drafts (write-workspace-draft, Green). He has asked to see these changes too.
- Autonomy level: 1

## Order of work
1. Show every line his edits touch, log lines included, before and after, in one batch: `pending-changes.md` in this folder. Nothing is applied until he answers.
2. Apply what he says yes to, nothing wider.
3. Re-run the confidence pairs, the `--unlabelled` listing, the label audit (`audit.md` in this folder) and the workspace check.
4. Show him the record as it finally stands, and record his confirmation last.
5. Hand back for a fresh grade.
