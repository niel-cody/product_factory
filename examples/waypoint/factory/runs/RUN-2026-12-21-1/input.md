---
id: RUN-2026-12-21-1
type: run
title: Log Sam Rivera's correction on pronouns
status: draft
station: none
owner: Sam Rivera
links: [RUN-2026-12-20-25, PRD-001, PRD-001-grill, IDEA-001, IDEA-002, DEC-013]
sources: [.factory/config.yaml, factory/runs/RUN-2026-12-20-25/input.md, factory/runs/RUN-2026-12-20-25/questions.md, prds/PRD-001-grill.md, prds/PRD-001-guide-calendar-sync.md, record/track-record.md, ideas/IDEA-001-private-group-departures.md, ideas/IDEA-002-guide-calendar-sync.md, decisions/DEC-013-departure-end.md, factory/runs/RUN-2026-12-20-10/audit.md, factory/runs/RUN-2026-12-20-22/audit.md, factory/runs/RUN-2026-12-20-7/pending-changes.md]
updated: 2026-12-21
graded: fail
light: red
---

# Log Sam Rivera's correction on pronouns

## Asked
Sam Rivera, the workspace owner, 21 December 2026, word for word, through the coordinator:

"Stop writing he and his for me. Nobody has told the factory my pronouns. Write my name, or they. And that goes for everyone in these files whose pronouns we don't know."

What prompted it, as the coordinator relayed it: the grill-me run RUN-2026-12-20-25 wrote, near the end of `factory/runs/RUN-2026-12-20-25/questions.md`, "PRD-001 then needs a fresh grade and his approval again."

## Stop switch
`factory/STOP` is absent. Checked before the run.

## Station
None on the line. `log-correction` is a job skill run alone (`station: "any"`), so this run carries `station: none`. `teach: false` in `.factory/config.yaml`, so no teach notes.

The folder id RUN-2026-12-21-1 was given by the coordinator. The same id is named in `skills/prd-to-stories/references/corrections.md` for a run of Waypoint's first chain, which is no longer in `factory/runs/` and lives in the repository's history. The two are not the same run.

## Skill
`skills/log-correction/SKILL.md`, with `references/correction-line.md` and `references/teach.md`. Also read: `AGENTS.md`, `standards/house-style.md`, `standards/output-contract.md`, `standards/artifact-frontmatter.md`, `skills/grill-me/SKILL.md` and its `references/grill-record.md`, `skills/run-the-line/references/run-record.md`, and every `skills/*/references/corrections.md` (four exist: build-personas, convene-council, idea-to-verdict, prd-to-stories).

## Inputs passed
- The correction above, and the run it names: `factory/runs/RUN-2026-12-20-25/input.md` and `questions.md`.
- Leads to other sightings: `prds/PRD-001-grill.md`, PRD-001's change log, `record/track-record.md`, `factory/runs/RUN-2026-12-20-22/audit.md` and `factory/runs/RUN-2026-12-20-10/audit.md`.
- Where pronouns could be stated: `.factory/config.yaml` and every file in `context/`.

## Gate
- Gathering, sorting and drafting in this folder (`correction.md`, `pending-changes.md`, `outputs.md`): write-workspace-draft, Green.
- A line in any skill's `corrections.md`, a rule in `standards/house-style.md`, a check in `scripts/`: changes to the factory, the default class, Amber. Shown exactly, nothing applied.
- Fixes to PRD-001, which is approved: amend-approved-artifact, Amber.
- Fixes to the grill record, the track record, IDEA-001, IDEA-002 and DEC-013: held for Sam Rivera's yes as well, because the brief for this run writes only inside this folder, and because the grill record's rules and the output contract each limit how those files change (see `pending-changes.md`).
- Posting an issue to the factory's tracker: Red, the person posts it. Only offered.
- Autonomy level: 1.

## Working notes
- Search: the whole words he, him, his, himself, she, her and herself, any case, over every file in the workspace. Signal files were read and left alone, as raw sources.
- Each hit was sorted into one of three: a person a source states a pronoun for (an interviewee, a reviewer, a support ticket's guide), a person no file gives a pronoun (Sam Rivera; composite personas; illustrative guides in stories), or a quote of someone's own words.
- A throwaway scan in the session's scratch space, outside the repository, tried the script check drafted in `correction.md` against the workspace as it stands and against a copy with every pending fix applied. Its results are in `correction.md`. No script in the repository was changed.
- `node scripts/check-workspace.mjs examples/waypoint` printed pass before this run wrote anything.
