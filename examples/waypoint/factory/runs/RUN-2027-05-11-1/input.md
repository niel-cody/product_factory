---
id: RUN-2027-05-11-1
type: run
title: Notes and launch pack for calendar sync, release 1
status: draft
station: launch
owner: Sam Rivera
links: [PRD-002, REL-001-build, REL-001-verdict]
sources: [tests/REL-001-verdict.md, factory/runs/RUN-2027-05-10-1/people-answers.md, prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-05-11
graded: none
light: green
---

# Notes and launch pack for calendar sync, release 1

## Asked
Release notes for release 1, build d658402, live on 12 May 2027 for 50 invited guides only. Then the launch pack at the invited size. Draft everything, stop where the skill waits, send nothing.

## Station
launch, skills `release-notes` then `launch-pack`, each run alone.

## Inputs passed
- `tests/REL-001-verdict.md`, Green, with the release decision
- `factory/runs/RUN-2027-05-10-1/people-answers.md`
- `stories/REL-001-build-brief.md`, STORY-026 to STORY-031 and their build notes
- `prds/PRD-002-calendar-sync-for-solo-guides.md`
- `signals/`, `context/personas/`, `build/README.md`; screens read on a copy of the build
- done_when: as in `factory/line.yaml`
- workspace: the workspace root

## Carried in from the verdict
- The invitation tells guides to undo a mark if they swap a job (F27).
- The support sheet covers a refused calendar with an odd time zone, and that the link may be fine (F29, F30).

## Gate
- Action class of the station's write: write-workspace-draft
- Sending anything: publish-or-send, Red
- Autonomy level: 1
