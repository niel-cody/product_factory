---
id: RUN-2027-05-11-2
type: run
title: Release 1 tests, bugs and verdict, graded at station verify
status: draft
station: verify
owner: Sam Rivera
links: [REL-001-verdict, STORY-026-results, STORY-027-results, STORY-028-results, STORY-029-results, STORY-030-results, STORY-031-results, STORY-026-coverage, REV-006, REV-007, BUG-001, BUG-002, BUG-003, BUG-004, BUG-005, BUG-006, BUG-007, BUG-008, BUG-009, BUG-010, BUG-011, BUG-012, BUG-013, STORY-026-basis, STORY-027-basis, STORY-028-basis, STORY-029-basis, STORY-030-basis, STORY-031-basis, PRD-002]
sources: [tests/REL-001-verdict.md]
updated: 2027-05-11
graded: fail
light: red
---

# Release 1 tests, bugs and verdict, graded at station verify

## Asked
Grade the verify station's work on calendar sync, release 1, as one set. The session running the line, 11 May 2027.

## Station
verify, skill verify-before-send in grader mode. The work came from exploratory-qa, code-qa, persona-uat, accessibility-audit and tests-to-bugs.

## Inputs passed
- output: the verdict, six results files, the coverage report, REV-006, REV-007, 13 bugs, and the rows added to six test bases after the build
- done_when: as in `factory/line.yaml`
- workspace: the workspace root

## Gate
- Action class of the station's write: write-workspace-draft
- Autonomy level: 1
