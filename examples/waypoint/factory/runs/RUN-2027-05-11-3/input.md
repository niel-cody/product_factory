---
id: RUN-2027-05-11-3
type: run
title: The booking mark, the last retest and the persona sessions
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, REL-001-build, STORY-029, BUG-005]
sources: [factory/runs/RUN-2027-05-11-2/grader.md, factory/runs/RUN-2027-05-11-2/retest-2.md]
updated: 2027-05-11
graded: none
light: amber
---

# The booking mark, the last retest and the persona sessions

## Asked
Close what the failed grade of the verify station left open, on one build. The session running the line, 11 May 2027.

## Plan
1. Fix F31 on Sam Rivera's yes. New scenario S23.
2. A fresh tester runs every row again on the new build: all by the checks, and by hand those on money, permission or what leaves, or that rest on a message.
3. Five personas, each in its own clean session, try their goals on the same build.
4. `tests-to-bugs` gives the verdict on that build.
5. Sam Rivera is asked about the release again.
6. A fresh grade of the station.

## Gate
- Action class: write-workspace-draft
- Autonomy level: 1
