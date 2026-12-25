---
id: STORY-031-basis
type: test
title: Test basis for removing a calendar
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-031, PRD-002, STORY-026, STORY-027, DEC-061, DES-001, MOD-002]
sources: [stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-061-second-guide-ends-sync.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, context/glossary.md, factory/runs/RUN-2027-05-08-1/sam-answers.md]
updated: 2027-05-09
graded: pass
light: green
---

# Test basis for removing a calendar

Verdict: Amber (not run)  
Run: RUN-2027-03-25-1, cycles: 2 of 2  
Check: independent, by a fresh reader on 2027-03-25; fixes made once

## Sources and versions

Versions are `updated` dates, as some files had uncommitted changes when read on 2027-03-25.

| Source | Version |
|---|---|
| `stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md` | 2027-03-25 |
| `prds/PRD-002-calendar-sync-for-solo-guides.md` | 2027-03-25 |
| `prds/PRD-002-grill.md` | 2027-03-18 |
| `models/MOD-002-calendar-closes-for-solo-guides.md` | 2027-03-25 |
| `designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md` | 2027-03-24 |
| `decisions/DEC-061-second-guide-ends-sync.md` | 2027-03-19 |
| `factory/runs/RUN-2027-03-24-2/sam-answers.md` | 2027-03-24 |
| `factory/runs/RUN-2027-03-25-1/sam-answers.md` | 2027-03-25 |
| `context/glossary.md` | 2026-12-22 |
| `factory/runs/RUN-2027-05-08-1/sam-answers.md` | 2027-05-09 |
| Screens: `calendar-remove.html`, `calendar-removed.html`, `second-guide.html`, `second-guide-stopped.html`, `support-refused.html` | 2027-03-24, with DES-001 |

## Basis

### Claims

- C01 · must · AC1 · quoted "they see every departure that will reopen, and can close any by hand or keep the calendar" · breakable
- C02 · must · AC2 · quoted "its link, busy times and the guide's marks on them are deleted" · critical: leaves
- C03 · must · AC2 · quoted "departures only it kept closed reopen at once"
- C04 · must · AC3 · quoted "Given a departure also closed by hand, or by another connected calendar, When the first calendar is removed, Then it stays closed." · breakable
- C05 · must say · AC4 · quoted "If you add a second guide, calendar sync stops and these departures go back on sale: [list]. Close any you cannot run, or go back."
- C06 · must · AC5 · quoted "all their calendars are removed before the second guide is added" · breakable
- C07 · must · AC5 · quoted "If they go back, nothing changes." · breakable
- C08 · must not · AC6 · quoted "Given anyone but the guide, support included, When they try to connect or remove a calendar, Then nothing changes" · critical: permission · breakable
- C09 · must say · AC6 · quoted "Only the guide can connect or remove this calendar." · critical: permission
- C10 · must · AC7 · quoted "Waypoint deletes it and any mark on it, whether or not the calendar can still be read" · critical: leaves · breakable
- C11 · must · Must hold · quoted "The list matches what reopens, even if a read lands in between (Rule 26)." · breakable
- C12 · must not · Must hold · quoted "No account ever has two guides and a connected calendar (Rule 27, DEC-061)." · breakable
- C13 · must not · Must hold · quoted "A deleted link leaves no copy, logs included (Rules 6 and 20)." · critical: leaves · breakable
- C14 · must · E6 · derived from INV-7: 5 + 4 = 9 held; 9 - 5 = 4 after A goes. Arithmetic checks
- C15 · must · E7 · derived from INV-7: 5 - 2 = 3 held. Arithmetic checks
- C16 · must · E5 · derived from Rules 20 and 27: with A and B both removed, nothing keeps 31 May closed, so it joins the list
- C17 · must not · PRD-002 Rule 29 · uncited · quoted "Removing a calendar does not delete them."
- C18 · must · AC1 · shown: `calendar-remove.html`, a second list names what stays closed, and why
- C19 · must · PRD-002 Rule 2 · uncited · quoted "only invited solo guides can" · derived with C12: once a second guide is added, nobody on the account can connect a calendar · critical: permission · breakable
- C20 · must not · Must hold · quoted "Backups may hold it until they expire, but no restore brings it back." · critical: leaves · breakable
- C21 · must not · WCAG 2.2, 3.3.4 · nothing is deleted until the guide chooses to · breakable

### Conflicts

None.

### Silences

None left. The check found one, G01, now answered.

### Rules in reach, not cited

C17 (AC2; STORY-029 AC8), C19 (AC5; STORY-026 AC1).

### Story parts missing

None.

## Check findings

- M1, first check: the screen also lists what stays closed. Settled by C18.
- M2, first check: an account with two guides cannot connect again. Settled by C19, from rule 2.
- Second check: no T, M, U or W items.
- Third check, by a fresh reader on 2027-03-25: five faults, no wrong expected value. Fixed once, in S04, S08, S09 and S15, and in the hand-off.

## Gaps

| Id | Lens | Criterion | Kind | What is open | Proposed criterion or question | Consequence | Answer or hold |
|---|---|---|---|---|---|---|---|
| G01 | Knock-on effects | AC2 | Decision needed | The brief says a deleted link "leaves no copy, logs included". Backups are not named | May a backup hold the link until it expires? | high: the link is a secret | Sam Rivera answered, 2027-03-25: "Yes, if it can't come back to life. Say it in the build brief." C20, S16 |

## Scenarios

Waits on: STORY-026 (calendars to remove) and STORY-027 (what still closes a departure).

The start for S01 to S04 and S07 to S10, in May 2027: calendars A and B connected. A alone closes 15, 22 and 25 May. A and B close 31 May. The guide closed 20 May by hand.

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S01 | C01 | | The start | The guide starts to remove A | Listed as going back on sale: 15, 22 and 25 May, and no others | breakable | E1 |
| S02 | After S01, C18 | | As S01 | As S01 | Listed as staying closed: 20 and 31 May | | `calendar-remove.html` |
| S03 | C01, C03, C04 | | The start, with 15 May ticked to close by hand | The guide removes A | Dates that open at once: 22 and 25 May, and no others | breakable | E2, E3: 15 and 20 May closed by hand, 31 May by B |
| S04 | C01 | | The start, with S01's list on screen | The guide keeps the calendar | (a) Dates that open: 0. (b) Calendars connected: 2 | negative | E4 |
| S05 | C02, C14 | | A holds 5 busy times, one marked; B holds 4 | A is removed | Busy times held: 4 (was 9) | leaves | E6: 9 - 5 = 4 |
| S06 | After S05, C02, C13 | | As S05 | Ellis Marr searches live data and logs for A's link and its mark | Found: 0 | leaves, negative, breakable | E6; Must hold |
| S07 | C11 | | The start, with S01's list on screen; a read then closes 24 May for A alone | The guide presses Remove without having seen 24 May listed | 24 May: closed | negative, breakable | Must hold; rule 26: they see every date first |
| S08 | C05, C16 | | The start | The guide starts to add a second guide | AC4's words, listing 15, 22, 25 and 31 May, and no others | breakable | E5; `second-guide.html` |
| S09 | After S08, C03, C04, C06, C12 | | As S08; calendars connected: 2 | The guide goes on, and the second guide is added | (a) Calendars connected when the guide is added: 0. (b) 15, 22, 25 and 31 May: open; 20 May: closed | breakable | E5; Rule 20 |
| S10 | C07 | | S08's warning on screen; guides 1, calendars 2 | The guide goes back | Calendars connected: 2 | negative, breakable | AC5 |
| S11 | After S09, C12, C19 | | An invited account, now with two guides | Either guide opens the guide calendar, then sends a connect request another way | (a) Offers to connect a calendar: 0. (b) Calendars connected: 0 (was 0) | permission, negative, breakable | Rule 2 |
| S13 | C10, C15 | | A holds 5 busy times and cannot be read for three days | 2 of them end | Busy times held from A: 3 (was 5) | leaves, breakable | E7: 5 - 2 = 3 |
| S14 | C10 | | A marked busy time ends at 14:00; at 13:59 it is held | 14:00 passes | That busy time and its mark held: 0 (was 1 of each) | leaves, breakable | E8 |
| S15 | C08, C09 | | Only A connected | A support agent tries to remove A, then to connect another | After each try: (a) only A connected; (b) "Only the guide can connect or remove this calendar." | permission, negative, breakable | E9; Row 1; `support-refused.html` |
| S16 | After S06, C20 | G01 | A backup taken before the removal still holds A's link | That backup is restored | A's link in live data: 0 | leaves, negative, breakable | Sam Rivera, 2027-03-25 |
| S17 | C11 | | The start, with S01's list on screen. In another tab the guide moves the 15 May departure to 5 June, when A is not busy | The guide presses Remove on the open list | (a) Calendars connected: 2 (was 2). (b) The list shows again, with 5 June in place of 15 May | negative, breakable, BUG-007 | Must hold; Rule 26 |
| S18 | C21 | | The start, with S01's list on screen and the keyboard on "Close Sat 15 May by hand" | The guide presses Enter | Calendars connected: 2 (was 2) | negative, breakable, BUG-010 | WCAG 2.2, 3.3.4; Sam Rivera, 2027-05-08 |
| S19 | C21 | | The start, with S08's warning on screen and the keyboard on "Close Sat 15 May by hand" | The guide presses Enter | Calendars connected: 2 (was 2) | negative, breakable, BUG-010 | As S18 |

## Not covered

- C17, counts and closing times after a removal: covered by STORY-029-basis S15.
- Removing a calendar that cannot be read: covered by STORY-030-basis S05.
- Reopening after a read: covered by STORY-027-basis S01 and S02.
- Adding a guide with no calendar connected: works as today (Do not touch).
- Ending sync for everyone: not planned before the July decision (Order 4).

## Hand-off

### Claims checked and open items

20 claims; no wrong expected value on the independent check, and its faults fixed once. Open: none.

### Gaps

1 gap, answered by Sam Rivera on 2027-03-25.

### For the owner

No questions.

### Scenarios

Repeats folded before any run: S12 into S15.

15 scenarios, all with real values today, 0 held.

Added from bugs, approved by Sam Rivera on 2027-05-09: S17, S18, S19, C21.

### Not covered

5 lines, each with its home: see Not covered.

### What was written

`tests/STORY-031-basis.md`; in `factory/runs/RUN-2027-03-25-1/`: `check-STORY-031-1.md`, `check-STORY-031-2.md`, `check-STORY-031-3.md`. Nothing outside the workspace.

### Contract

- **Baseline:** 7 criteria and 9 example rows; 20 claims, 19 with a scenario.
- **Trade-off:** a deleted link may sit in a backup until that backup expires.
- **Confidence:** medium (0.5). A fresh reader checked it and the fixes were made once, but nobody has re-read them.
- **Check date:** 2027-05-05, or when the results file is written if sooner. Read then: bugs that trace to the story or PRD, by lens.
