---
id: STORY-029-basis
type: test
title: Test basis for finding wrong calendar closes
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-029, PRD-002, STORY-027, STORY-028, DEC-008, DEC-059, DES-001, MOD-002]
sources: [stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-059-guide-marks-own-booking.md, stories/STORY-028-tell-the-people-a-closed-departure-affects.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, context/glossary.md, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-11-3/sam-answers.md]
updated: 2027-05-11
graded: pass
light: green
---

# Test basis for finding wrong calendar closes

Verdict: Amber (not run)  
Run: RUN-2027-03-25-1, cycles: 2 of 2  
Check: independent, by a fresh reader on 2027-03-25; fixes made once

## Sources and versions

Versions are `updated` dates, as some files had uncommitted changes when read on 2027-03-25.

| Source | Version |
|---|---|
| `stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md` | 2027-03-25 |
| `prds/PRD-002-calendar-sync-for-solo-guides.md` | 2027-03-25 |
| `prds/PRD-002-grill.md` | 2027-03-18 |
| `models/MOD-002-calendar-closes-for-solo-guides.md` | 2027-03-25 |
| `designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md` | 2027-03-24 |
| `decisions/DEC-008-tentative-and-all-day-times-close.md` | 2026-12-21 |
| `decisions/DEC-059-guide-marks-own-booking.md` | 2027-03-19 |
| `stories/STORY-028-tell-the-people-a-closed-departure-affects.md` | 2027-03-24 |
| `factory/runs/RUN-2027-03-24-2/sam-answers.md` | 2027-03-24 |
| `factory/runs/RUN-2027-03-25-1/sam-answers.md` | 2027-03-25 |
| `context/glossary.md` | 2026-12-22 |
| `factory/runs/RUN-2027-05-08-1/sam-answers.md` | 2027-05-09 |
| Screens: `clashes.html`, `clash-one-marked.html`, `clash-marked.html`, `clash-changed.html` | 2027-03-24, with DES-001 |

## Basis

### Claims

- C01 · must say · AC1 · quoted "told that marking puts the departure back on sale" · shown: `clashes.html`, those words above the button · breakable
- C02 · must say · AC1 · quoted "This is my Waypoint booking"
- C03 · must · AC1 · quoted "Waypoint ignores that entry for that departure, and the next read reopens it if nothing else closes it" · breakable
- C04 · must not · Must hold · quoted "A mark never opens a departure itself. Only a good read or a removal does (D12)." · breakable
- C05 · must · E2 · derived from INV-3: the entry runs to 14:00, over the 13:30 departure; 1 - 0 = 1 closer there, so it stays closed · illustrative: the times, input
- C06 · must · AC2 · quoted "it stays closed: each entry needs its own mark" · breakable
- C07 · must · AC3 · quoted "the entry counts again, and closes the departure at the next read if it had opened" · breakable
- C08 · must · AC4 · quoted "When its start or end changes, Then it counts again until marked afresh." · breakable
- C09 · must measure · AC5 · quoted "When a guide's calendars close an open departure, Then their count rises by one."
- C10 · must measure · AC5 · quoted "If only tentative times held it and none became firm, a second count rises." · breakable
- C11 · must measure · AC6 · quoted "When every busy time behind it is marked, Then it leaves both counts." · breakable
- C12 · must measure · AC6 · quoted "If a mark is undone or its entry's times change, it returns, counted once." · breakable
- C13 · must measure · AC7 · quoted "for all pilot guides together, the second tops one in ten of the first" · breakable: 0.10 is not above
- C14 · must not · AC7 · quoted "they see both for each guide, without dates or times" · critical: leaves · breakable
- C15 · must measure · AC8 · quoted "its booking records keep the time it closed" · critical: leaves
- C16 · must · AC8 · quoted "Times and counts outlast a removed calendar, and go by 30 June 2027." · critical: leaves · breakable
- C17 · must not · PRD-002 row 2 · uncited · quoted "the guide, only by rule 24 | nobody" · critical: permission · breakable
- C18 · must · PRD-002 Rule 16 · uncited · quoted "If the guide also closed it by hand, it stays closed until they reopen it." · breakable
- C19 · must · PRD-002 Rule 7 · uncited · quoted "Waypoint deletes each busy time, and any mark on it, once it has ended." · critical: leaves
- C20 · must · PRD-002 Rule 17 · uncited · quoted "every departure it closed stays closed until a read works" · breakable
- C21 · must · PRD-002 Rule 24 · quoted "On a clash, the guide can choose" · shown: `clashes.html`, the same button beside a held seat with no booking
- C22 · must measure · AC6 · quoted "When a busy time ends, the close keeps its place." · breakable
- C23 · must · STORY-028 Must hold · uncited · quoted "or every busy time behind it is marked" · shown: `clash-marked.html`, three clashes become "2 clashes left"
- C24 · must · Sam Rivera, 2027-05-08 · quoted "If the number of entries at those hours changes, drop the marks there." · breakable

### Conflicts

None.

### Silences

None left. The check found two, G01 and G02, both answered.

### Rules in reach, not cited

C17 (AC1), C18 (AC1; STORY-027 AC2), C19 (AC6; STORY-031 AC7), C20 (AC1; STORY-030 AC1), C23 (AC1; STORY-028 Must hold).

### Story parts missing

None.

## Check findings

- M1, first check: the mark is offered on a held seat too. Settled by C21, from rule 24.
- Second check: no T, M, U or W items.
- Third check, by a fresh reader on 2027-03-25: six faults, no wrong expected value. Fixed once, in S02, S07, S11, S14 and S15, and in the hand-off.

## Gaps

| Id | Lens | Criterion | Kind | What is open | Proposed criterion or question | Consequence | Answer or hold |
|---|---|---|---|---|---|---|---|
| G01 | States and timing | AC6 | Criterion gap | Waypoint deletes a mark when its busy time ends or its calendar is removed. Does the close come back into the counts? | "When a busy time behind a close is deleted, the close keeps its place in both counts." Oracle: MOD-002 INV-6, where 60 marked copies stay out | high: most marks are gone by week six, so the one in ten would be wrong | Sam Rivera answered, 2027-03-25: "No. The past stays put." C22, S13 |
| G02 | Edges | AC4 | Decision needed | A marked tentative time becomes firm at the same hours | Does that drop the mark? Rule 24 says "the entry changes"; D1 says "a changed time" | not high: the date closes until marked afresh | Sam Rivera answered, 2027-03-25: "Right, it's still the same trip." The mark stays; only a new start or end drops it. C08, S18 |

## Scenarios

Waits on: STORY-027 (its read reopens the departure) and STORY-028 (its clash list holds the button). The counts wait only on STORY-026.

S02 to S07: departure D, 09:00 to 13:00 on 12 June 2027, one booking, closed by one entry X, busy 09:00 to 13:00.

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S01 | C01, C02, C21 | | A clash on a departure with 0 bookings and 1 held seat | The guide opens the clash list | Above "This is my Waypoint booking" they read "Marking puts the departure back on sale." | breakable | `clashes.html` |
| S02 | C04, C20 | | D, closed | The guide marks X, and the next try fails | D: closed | negative, breakable | D12; Rule 17 |
| S03 | C03 | | | | | retired | Now in S04 |
| S04 | C03, C05 | | X runs to 14:00, also over a 13:30 departure; X is marked for D only | The next read runs | Of the two, open: D only | breakable | E1, E2: D 1 - 1 = 0, the other 1 - 0 = 1 |
| S05 | C06 | | X marked, D open; the guide then adds a private client's entry Y, also 09:00 to 13:00 | The next read runs | D: closed | negative, breakable | E3; Sam Rivera, 2027-05-08: 1 entry becomes 2, so marks there are 0, and 2 - 0 = 2 |
| S06 | C07 | | X marked, D open | The guide undoes the mark, and the next read runs | D: closed | breakable | E4 |
| S07 | C08, C12 | | X marked, D open; closes: 0 | X moves to 09:30 to 13:30, and the next read runs | (a) D: closed. (b) Closes: 1 (was 0). (c) X shows "This is my Waypoint booking" again | breakable | E5; AC6; `clash-changed.html` |
| S08 | C10 | | | | | retired | Now in S09 |
| S09 | C10 | | Three departures close: one by a tentative and a firm time together, one by a tentative time that then becomes firm, one by a tentative time alone. For nothing: 0 | Every time is deleted, and the next read runs | Closes for nothing: 1 | breakable | E6; AC5: 3 - 2 = 1 |
| S10 | C09, C11 | | Closes: 0. Two busy times then close one departure together | The guide marks one of them | Closes: 1 | negative, breakable | E10; E6's one close |
| S11 | C10, C11, C12 | | One close, its only entry tentative and marked, reopened; closes: 0, for nothing: 0 | The mark is undone, the next read closes it, and the entry ends without becoming firm | (a) Closes: 1, not 2. (b) For nothing: 1 | breakable | E11; AC5, AC6 |
| S12 | C13 | | All guides: 40 closes, 4 for nothing | Sam Rivera reads the counts | Above one in ten: no | negative, breakable | E7: 4 / 40 = 0.10 |
| S13 | C11, C13, C22 | G01 | All guides: 100 closes, 60 of them marked, 8 for nothing; all their busy times have ended | Sam Rivera reads the counts | Above one in ten: yes | breakable | E8: 8 / (100 - 60) = 0.20 |
| S14 | C14 | | One guide has 25 closes, 1 for nothing; another has 15, 3 for nothing | Sam Rivera reads the counts | (a) The first guide's row: 25 and 1; the other's: 15 and 3. (b) Dates or times shown: 0 | leaves, negative, breakable | AC7 |
| S15 | C15, C16 | | A calendar closed three departures in May | The guide removes it on 1 June | On 29 June: (a) closing times on booking records: 3. (b) Closes counted: 3 | leaves | E9; INV-7; Rule 29 |
| S16 | After S15, C16 | | As S15 | 1 July comes | Closing times and counts held: 0 | leaves, negative, breakable | Rule 29 |
| S17 | C23 | | Three clashes listed; the one on Fri 28 May has one busy time | The guide marks it | The list reads "2 clashes left" | | `clash-marked.html`; 3 - 1 = 2 |
| S18 | C08 | G02 | A tentative X, marked; D open | X becomes firm at the same hours, and the next read runs | D: open | negative, breakable | Sam Rivera, 2027-03-25 |
| S19 | C08 | | D closed by X, and the clash list open, showing 09:00 to 13:00. X then moves to 10:00 to 11:00, and a read runs | On the open page, the guide presses "This is my Waypoint booking"; the next read runs | D: Closed (was Closed) | negative, breakable, BUG-001 | AC4; DEC-059: the guide was not asked about 10:00 to 11:00, so 1 - 0 = 1 |
| S20 | C16 | | Connecting a calendar closed three departures in May; it is still connected | 1 July comes | Departures whose closing time can be found in the stored data: 0 (was 3) | leaves, negative, breakable, BUG-005 | AC8; Rule 29 |
| S21 | C24 | | X and Y, both 09:00 to 13:00 and both marked; D open | The guide deletes Y, and the next read runs | D: Closed (was Open) | negative, breakable, BUG-008 | Sam Rivera, 2027-05-08: 2 entries become 1, so marks there are 0, and 1 - 0 = 1 |
| S22 | C09 | | D closed by calendar A, connected first; B, connected second, has nothing. Closes: 1 | A clears, B becomes busy 09:00 to 13:00, and the next read of both runs | Closes: 1 (was 1) | negative, breakable, BUG-009 | AC5; Sam Rivera, 2027-05-08: "it is one close" |
| S23 | C16 | | Two seats in checkout for one departure. One is paid just before a read closes it, the other just after | 1 July comes | What tells the two bookings apart, besides who paid and when: nothing (was a mark on the second) | leaves, negative, breakable, BUG-005 | AC8; Rule 29; Sam Rivera, 2027-05-11 |
| S24 | C16 | | A calendar closed two July departures; one has reopened | 1 July comes | Departures that say when they reopened: 0 (was 1). One that reopens on 1 July says so | leaves, negative, breakable, BUG-005 | Rule 29; Sam Rivera, 2027-05-11 |

## Not covered

- C17, that nobody but the guide can free a busy date: covered by STORY-027-basis S14.
- C18, a date also closed by hand: covered by STORY-027-basis S03.
- C19, deleting a mark: handed to STORY-031, whose basis has S06 and S14.
- Building the counts first (Order 2): an order of work, not a behaviour.
- The clash list and its message: handed to STORY-028 (Out of scope).
- Bookings: a mark never touches one. Covered by STORY-028-basis S01.

## Hand-off

### Claims checked and open items

23 claims; no wrong expected value on the independent check, and its faults fixed once. Open: none.

### Gaps

2 gaps, both answered by Sam Rivera on 2027-03-25.

### For the owner

No questions. The file is at the 16 scenario limit, and each tests something different: a new row must replace one. No split is advised.

### Scenarios

16 scenarios, all with real values today, 0 held.

Added from bugs, approved by Sam Rivera on 2027-05-09: S19, S20, S21, S22, C24. S05 changed. On 2027-05-11: S23, S24.

### Not covered

6 lines, each with its home: see Not covered.

### What was written

`tests/STORY-029-basis.md`; in `factory/runs/RUN-2027-03-25-1/`: `check-STORY-029-1.md`, `check-STORY-029-2.md`, `check-STORY-029-3.md`. Nothing outside the workspace.

### Contract

- **Baseline:** 8 criteria and 11 example rows; 23 claims, 20 with a scenario.
- **Trade-off:** none held. The file has no room for another row.
- **Confidence:** medium (0.5). A fresh reader checked it and the fixes were made once, but nobody has re-read them.
- **Check date:** 2027-05-02, or when the results file is written if sooner. Read then: bugs that trace to the story or PRD, by lens.
