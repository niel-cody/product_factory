---
id: RUN-2027-05-07-1-exploratory-qa
type: run
title: Exploratory QA on calendar sync, release 1
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, RISK-002, STORY-026-results, STORY-027-results, STORY-028-results, STORY-029-results, STORY-030-results, STORY-031-results]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, stories/REL-001-build-brief.md, build/README.md, tests/STORY-026-results.md, tests/STORY-027-results.md, tests/STORY-028-results.md, tests/STORY-029-results.md, tests/STORY-030-results.md, tests/STORY-031-results.md]
updated: 2027-05-07
graded: none
light: green
---

# Exploratory QA on calendar sync, release 1

Every approved scenario passes on this build. Exploring around them found nine things no scenario covers. This is not a release verdict: `tests-to-bugs` rates the findings next.

## The build

Commit daedee1, on a copy of `build/` run on this machine, 2027-05-07. The people, payment, email, clock and calendar sites are stand-ins.

## Who ran what

| Run | By | Result |
|---|---|---|
| Scripted, clean copy, 2027-05-06 | Reported by the session that asked for this test; this tester did not see it run | 105 of 105 tests, 93 of 93 scenarios |
| By hand, 2027-05-07 | A fresh tester that did not build it | 51 of the 93 scenarios, all pass |
| Five charters, 2027-05-07 | The same tester | 9 findings |

The 51 include every scenario on money or permission. They also include STORY-029 S15 and S16 and STORY-030 S05, whose scripted checks were never seen to fail. "By hand" means driving the real pages in a browser, with a script where a step repeats.

## Findings, not rated

Numbers run across the release, so each is used once.

| Id | What happens | Where |
|---|---|---|
| F01 | A mark pressed on an open page lands on a busy time that has since moved, and the date goes on sale | STORY-029 |
| F02 | An entry with unreadable dates counts as free, and the date goes back on sale | STORY-030 |
| F03 | An entry in a time zone Waypoint does not know closes the wrong hours | STORY-026 |
| F04 | An entry that repeats every hour is ignored | STORY-026 |
| F05 | The count of closes depends on which calendar was connected first | STORY-029 |
| F06 | An unpaid checkout keeps its seat for good, and can be paid after the trip has run | STORY-028 |
| F07 | A traveller pays for a moved date without being shown the move | STORY-028 |
| F08 | Back after paying says "Page not found" | STORY-028 |
| F09 | Waypoint keeps a code for each entry that the connect screen does not name | STORY-026 |

F06 and F07 are in the practice checkout, which stands in for the real one. Check the real checkout before fixing the copy.

## Charters

| Id | Mission | Found | Written up in |
|---|---|---|---|
| X01 | Pay while the calendar changes | F06, F07, F08 | STORY-028 |
| X02 | Marks, and two calendars on one departure | F01, F05 | STORY-029 |
| X03 | Remove a calendar while things move | nothing | STORY-031 |
| X04 | Calendars that half work | F02 | STORY-030 |
| X05 | Time zones and odd entries | F03, F04, F09 | STORY-026 |

RISK-002's high-impact R5, a leaked link, had no charter of its own. The link was searched for in seven main pages, the stored files and the log, and was only in the links file.

## Hand-off

- **Baseline:** 93 live scenarios: 93 pass, 0 fail, 0 blocked, 0 not run.
- **Trade-off:** 42 scenarios rest on the scripted run alone. Nobody has tried a real export from a real calendar product, a lost network during payment, or the real checkout. That leaves R2 and R8 partly open.
- **Confidence:** medium to high (0.7) that someone else would get the same results. Each finding was seen at least twice from a clean start.
- **Check date:** the next build, or 2027-06-11, 30 days after the 12 May start, whichever is first. Read then: faults found later that a row or charter here should have caught.
