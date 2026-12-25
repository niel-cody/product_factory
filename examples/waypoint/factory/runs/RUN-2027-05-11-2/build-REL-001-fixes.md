---
id: RUN-2027-05-11-2-build-rel-001-fixes
type: run
title: Build notes for the log fix to release 1
status: draft
station: build
owner: Sam Rivera
links: [REL-001-build, PRD-002]
sources: [factory/runs/RUN-2027-05-11-2/grader.md, factory/runs/RUN-2027-05-11-2/sam-answers.md, tests/STORY-026-basis.md]
updated: 2027-05-11
graded: none
light: green
---

# Build notes for the log fix to release 1

- **Fix:** the log has no line for any message. A bare "mail sent" beside a read would still give the time away
- **STORY-029 S20:** reads every file, both ways the grader tried. The log must match one where nothing closed
- **New check:** all four kinds of message leave no trace in the log
- **STORY-026 S21, S22:** added. They passed at once. With one year ahead S21 fails, with three S22 does
- **Failed first:** `log-failing.txt`
- **Left, for Sam Rivera:**
  - "d20 reopen refused" shows a calendar held that date closed by then
  - the log times each mark, undo and hand close, with no date named
  - `state.json` has when a calendar was connected. Dates it closed at once can be guessed from that
- **Clean:** no link or title in the log
- **Old logs:** lines already written stay. Start the pilot with a new `.data/`
- **Checked by:** the builder, from a clean copy, 2027-05-11: 137 of 137
