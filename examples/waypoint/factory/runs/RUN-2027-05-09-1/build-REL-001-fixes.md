---
id: RUN-2027-05-09-1-build-rel-001-fixes
type: run
title: Build notes for the twelve fixes to release 1
status: draft
station: build
owner: Sam Rivera
links: [REL-001-build, PRD-002]
sources: [factory/runs/RUN-2027-05-08-1/proposed-rows.md, factory/runs/RUN-2027-05-08-1/sam-answers.md, tests/STORY-026-coverage.md]
updated: 2027-05-10
graded: none
light: green
---

# Build notes for the twelve fixes to release 1

- **BUG-001, 008:** the code is gone. New hours or a new count drop the marks
- **BUG-002:** one unreadable entry fails the whole read, or refuses the link
- **BUG-003:** zones the file defines are used
- **BUG-004:** hourly repeats are read
- **BUG-005:** after 30 June the closes listed at connecting go, and clash messages
- **BUG-006:** a button and stand-in page
- **BUG-007:** the list checks dates and hours
- **BUG-009:** calendars read together make one close
- **BUG-010:** Enter does nothing. Only the Remove button removes
- **BUG-011:** each refused field is named and marked
- **BUG-012:** the date is in the title and heading
- **Bar:** STORY-029 S05, as approved. My own check on two entries at the same hours follows the new rule
- **Differs:** without JavaScript, Enter shows the list again, ticks kept
- **Weak:** repeats by the minute, week number or set hours are refused. With a long hourly repeat, moving the clock a day takes 20 seconds. The refusal names no entry
- **Drafted words:** the refusal, field errors, message page
- **Failed first:** `STORY-n-bugs-failing.txt`
- **Checked by:** a second session, from a clean copy, 2027-05-10: 134 of 134
