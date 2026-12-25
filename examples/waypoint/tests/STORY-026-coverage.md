---
id: STORY-026-coverage
type: test
title: Test coverage of calendar sync, release 1
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, stories/STORY-028-tell-the-people-a-closed-departure-affects.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, factory/runs/RUN-2027-03-26-1/bar.json, factory/runs/RUN-2027-03-26-1/sam-answers.md]
updated: 2027-05-07
graded: pass
light: green
---

# Test coverage: calendar sync, release 1

**Answer:** 28 of 42 criteria are covered, 14 partly, 0 not at all. The worst gap is in what Waypoint keeps and shows: a build that logs a calendar's secret link passes every test.
**The change:** a solo guide connects their calendar, and Waypoint closes the departures it overlaps.
**No story asked for:** a one-way code kept with each busy time (`lib/entries.mjs`). Sam Rivera has yet to decide on it.

Compared: `bar.json` (26 March) to commit daedee1, 2027-05-07. Tests run: `node --test` in a copy, 105 of 105 pass.

**Broken on purpose:** 30 small breaks, one at a time. The tests noticed 8 and missed 22. I aimed at suspected gaps, so this is not a rate.

## What it touches

| Changed part | Used by | Harm | Tests |
|---|---|---|---|
| `sync`, `ics`, `entries` | every read, the log | high: personal data | thin on what is kept |
| `removal`, `store` | removal, restore | high: deletes | strong |
| `traveller` | paying | high: money | strong |
| `counts` | pilot counts | medium | thin on closes by hand |

## Criteria and tests

Numbers are lines in `test/STORY-0nn.test.mjs`.

**Covered**

| Story | Criterion, then assertion lines |
|---|---|
| 026 | AC2 38. AC4 65,74-76. AC6 82,178. AC7 88,99,158 |
| 027 | AC1 38,45. AC2 52,63,96. AC3 69,76,159. AC7 167 |
| 028 | AC1 42-45,51. AC2 68,156. AC3 78. AC5 133,146. AC6 69,81,163,172,181 |
| 029 | AC1 39,49,58. AC2 66,106. AC6 81,107,115-117,151. AC7 138,152,167-170 |
| 030 | AC1 33,42,53,62,69. AC2 81-93. AC3 99-111. AC4 117,131. AC5 140,154-157 |
| 031 | AC1 46,52,69. AC2 60,91,97-100. AC3 60-61. AC4 121-123. AC5 130-136,147-152. AC6 197-202 |

**Partly covered**

| Criterion | Lines | Missing cases |
|---|---|---|
| 026 AC1 | 28,31 | The listing form never asks |
| 026 AC3 | 47-49,55 | A link that opens nothing, in the log |
| 026 AC5 | 76,146,151 | Another guide's departure |
| 026 AC8 | 115-119 | Organiser; entry id; support and a tentative time |
| 027 AC4 | 82-84 | Anyone but the guide |
| 027 AC5 | 106-108,123,141 | New date; new length |
| 027 AC6 | 153 | Changed, not listed |
| 028 AC4 | 101-106 | Two calendars, one message |
| 028 AC7 | 192,201 | Pay page; "Your seats" |
| 029 AC3 | 73 | Open until that read |
| 029 AC4 | 80 | Only the start or end moves |
| 029 AC5 | 95-98 | Already closed by hand |
| 029 AC8 | 190,198-199 | Close by hand; times held elsewhere |
| 031 AC7 | 174,183-185 | No zone; over before connecting |

**PRD-002 rules 4 to 6**

- **Rule 4:** the words are tested (026, 38). Whether they are true is not.
- **Rule 5:** the test looks for five words from the event. It never lists the fields kept, so it cannot notice the code.
- **Rule 6:** pages and logs are searched after good reads only (026, 122-141). Failed reads and the removal page are not.

## Was the bar lowered

No test was loosened, skipped or deleted since first committed. All 93 scenarios match `bar.json`.

| What changed | Before | After | Declared | Question |
|---|---|---|---|---|
| STORY-027 and STORY-028, last test line of the build brief | "Fails if not."; "E10 closes" | Names what must fail | declared, `sam-answers.md` | None: agreed 6 May |

## Tests to add

Highest harm first. Six smaller gaps are left out. I tried each in the copy: all pass on this build except T01's field list and T10.

- **T01, 026 AC8, integration, high.** Given a "Dentist" entry with an organiser and an id, When read, Then neither is stored, and only rule 5's fields are kept. (Rule 5; fails today on the code)
- **T02, rule 6, integration, high.** Given a connected calendar, When reads fail for 24 hours, Then its link is in no log, message or page, removal included.
- **T03, 026 AC3, integration, high.** Given a link that opens nothing, When connected, Then the log does not hold it. (Rule 3)
- **T04, 031 AC7, integration, high.** Given 09:00 to 10:00, no zone, When 10:00 passes, Then it is gone. One already over is never kept. (Rule 7)
- **T05, 026 AC5, integration, high.** Given two guides with a 09:00 departure, When one's calendar is busy, Then only theirs closes. (Rule 9)
- **T06, 029 AC4, unit, high.** Given a marked 09:00 to 13:00, When its end moves to 13:30, Then the departure closes. (Rule 24)
- **T07, 027 AC5, integration, high.** Given an open departure, When a new date or length meets a busy time, Then the next read closes it. (Rule 28)
- **T08, 026 AC8, integration, medium.** Given a tentative time, When support looks, Then they read only "Busy (connected calendar)". (PRD-002, row 3)
- **T09, 029 AC5 and AC8, integration, medium.** Given a date closed by hand, When a calendar closes it too, Then its closing time is kept and closes stay 0. (Rules 23, 29)
- **T10, 029 AC8, integration, medium.** Given a close on 13 May, When 1 July comes, Then nothing stored says when it closed. (Rule 29)

**Question for Sam Rivera:** no criterion says who else may open the counts, or lift a guide's close by hand. The build refuses both, but no test would notice if it stopped. Add criteria?

**For `tests-to-bugs` to try:** T10 fails. On 1 July a connected calendar still holds when it was connected and which dates that closed (`firstRead`).

## Contract

- **Baseline:** 28 covered, 14 partly, 0 not covered, at daedee1.
- **Trade-off:** ten short tests; six smaller gaps stay open.
- **Confidence:** high (0.8). Code read, tests run. A second reader would raise it.
- **Check date:** the next change to `build/`, or 2027-06-06. Read then: drafts taken up, and faults in partly covered criteria.
