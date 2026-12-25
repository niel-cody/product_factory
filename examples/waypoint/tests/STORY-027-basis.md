---
id: STORY-027-basis
type: test
title: Test basis for reopening a departure
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-027, STORY-026, PRD-002, MOD-002, DES-001]
sources: [stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, factory/runs/RUN-2027-05-08-1/sam-answers.md]
updated: 2027-05-09
graded: pass
light: green
---

# Test basis for reopening a departure

- Verdict: Amber (not run)
- Run: RUN-2027-03-25-1, cycles: 2 of 2
- Check: fresh reader, independent, 2027-03-25; fixes made once

## Sources and versions

| Source | Version | Read |
|---|---|---|
| `stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md` | updated 2027-03-25, uncommitted | yes |
| `prds/PRD-002-calendar-sync-for-solo-guides.md` | updated 2027-03-25, uncommitted | yes |
| `prds/PRD-002-grill.md` | cdbc043 | yes |
| `models/MOD-002-calendar-closes-for-solo-guides.md` | updated 2027-03-25, uncommitted | yes |
| `designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md` | cdbc043, and its screens | yes |
| `factory/runs/RUN-2027-03-25-1/sam-answers.md` | updated 2027-03-25, uncommitted | yes |
| `factory/runs/RUN-2027-05-08-1/sam-answers.md` | 2027-05-09, uncommitted | yes |

## Basis

7 criteria, 10 example rows, 1 brief line that must hold, 4 screens read as text (support-refused as a picture too). Claims: what reopens, what refuses, changed departures, the phone line.

### Claims

- C01 · must · AC1 · quoted "When a read finds no connected calendar busy at that time, Then it reopens by itself."
- C02 · must not · AC2 · quoted "When the calendars free, Then it stays closed until the guide reopens it." · breakable
- C03 · must not · AC3 · quoted "When the guide or anyone else tries to reopen it, Then it stays closed" · critical: permission · breakable
- C04 · must say · AC3 · quoted "This time is busy in [each busy calendar]. Change it there first. It then opens by itself." · critical: permission
- C05 · must not · AC4 · quoted "it stays closed and AC3's last sentence is left out" · critical: permission · breakable
- C06 · must · AC5 · quoted "When the next read runs, Then it closes if a busy time overlaps it"
- C07 · must · AC5 · quoted "or reopens if only a calendar closed it and none is busy then" · breakable
- C08 · must · AC5 · quoted "a departure just listed, or given a new date, start time, length or meeting point"
- C09 · must · AC6 · quoted "busy times already held still close it at the next try"
- C10 · must say · AC7 · quoted "Taken a booking by phone? Close the date here now, and put it in your own calendar too."
- C11 · must not · Must hold · quoted "Lifting a hand close never lifts a calendar's, or the reverse" · breakable
- C12 · must · What to build · quoted "Each open date has a Close control, which closes by hand as today."
- C13 · must · PRD-002 Rule 6 · uncited · quoted "the guide sees only its site's name, numbered if two share one"
- C14 · must not · PRD-002 Rule 17 · uncited · quoted "every departure it closed stays closed until a read works" · breakable
- C15 · must · PRD-002 Rule 24 · uncited · quoted "the next read reopens it if nothing else closes it"
- C16 · must · DES-001 · shown: support-refused.html, a support view of every departure with no Reopen button · critical: permission
- C17 · must · E1 · derived from C01: 1 busy time - 1 = 0, so open
- C18 · must · E2 · derived from C01, INV-2: A and B, less A, leaves 1, so closed
- C19 · must · E3 · derived from C02, INV-2: 2 closers - 1 = 1, so closed
- C20 · must · E4 · derived from C03, C04: still busy, so closed, naming the site
- C21 · must · E5 · derived from C04, C13: one site twice, so 1 and 2
- C22 · must · E6 · derived from C05: two sentences, not three
- C23 · must · E7 · derived from C06: 08:30 is before 09:00, so 07:30 to 09:00 overlaps: closed
- C24 · must · E8 · derived from C07: 13:00 only touches 13:00, so open · illustrative: times, input
- C25 · must · E9 · derived from C09, INV-1: same hours, so closed at the next try
- C26 · must · E10 · derived from C03, C04: support is "anyone else", so refused with the words, though it has no button
- C27 · must · PRD-002 Rule 20 · uncited · quoted "Departures that only that calendar kept closed reopen at once"
- C28 · must · DES-001 · shown: departure-changed.html, a moved date that can still be booked, and the time it will be checked
- C29 · must say · AC5 · quoted "Until then, pressing Reopen on a date now clear shows "We check it by [time].""
- C30 · must not · What to build · quoted "Support gets no Reopen button." · critical: permission · breakable
- C31 · must · WCAG 2.2, 3.3.1 · a refused field is named in words · breakable
- C32 · must · WCAG 2.2, 2.4.2 · a page's title says what it is about · breakable

### Conflicts

Q1 · AC3 · E10 said a support agent presses Reopen · support-refused.html shows support no Reopen button · Answered: G01, no button.

### Silences

None.

### Rules in reach, not cited

C13 (AC3; STORY-026 AC4), C14 (AC6; STORY-030 AC1), C15 (AC1; STORY-029 AC1), C27 (AC1; STORY-031 AC2).

### Story parts missing

None.

## Check findings

- M1. Rule 20 (a removed calendar reopens what only it closed) touches AC1 and had no claim. Settled: C27.
- M2. The build brief names departure-changed.html, and nothing said what it shows. Settled: C28.
- Stale: none. Wrong: none. Not checked: none. The doer's second reading found nothing more. C29 and C30 came with Sam Rivera's answers, after it.

From the independent check:

- STORY-029-basis S03, named for C15, is retired. Settled: S04.
- S08 said "They read only", but the screen also shows when it is next read and the slow-calendar line, so a right build failed. Settled: S08 (a).
- Nothing tested a new meeting point, which moves the time zone (C08). Settled: S17.

## Gaps

| Id | Lens | Criterion | Kind | What is open | Proposed criterion or question | Consequence | Answer or hold |
|---|---|---|---|---|---|---|---|
| G01 | Who and where | AC3 | Decision needed | Q1: E10 has support press Reopen; support's screen has no such button | Does support get a Reopen button? Recommended: no button; the refusal still stands behind any other way in | high: who may act | Sam Rivera answered, 2027-03-25: "No button. Support already can't, so don't tempt them." Settled C30, S14; the brief and E10 carry it |
| G02 | States and timing | AC3, AC5 | Decision needed | A closed departure moves clear of the busy time, and the guide presses Reopen before the next read. D12 keeps it closed, but "This time is busy" is no longer true | What does the guide read? Recommended: "We check it by [time].", as departure-changed.html already says | not high: they are told something untrue for up to 30 minutes | Sam Rivera answered, 2027-03-25: "Good, they'd only wait half an hour." Settled C29, S12; AC5 carries it |

## Scenarios

Waits on: STORY-026 (its read closes the departures this story reopens). Its test file exists.

"The departure" runs 08:30 to 16:30 on Tuesday 18 May 2027; a calendar that closes it is busy 10:00 to 12:00.

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S01 | C01, C17 |  | The departure closed by one calendar | The guide deletes the busy time, and the next read runs | Departure: Open |  | E1; Rule 16 |
| S02 | C01, C18 |  | The departure closed by calendars A and B | The guide clears A only, and the next read runs | Departure: Closed | negative | E2; 2 - 1 = 1 still busy |
| S03 | C02, C11, C19 |  | The departure closed by a calendar and by hand | The busy time goes, and the next read runs | Departure: Closed | negative, breakable | E3; 2 - 1 = 1 close left |
| S04 | After S03, C02 |  | As S03, calendar clear | The guide presses Reopen | Departure: Open | breakable | Rule 16; INV-2: 1 - 1 = 0 |
| S05 | C03, C04, C20 |  | The departure closed by calendar.example.com only | The guide presses Reopen | (a) They read "This time is busy in calendar.example.com. Change it there first. It then opens by itself." (b) Departure: Closed (was Closed) | permission, negative, breakable | E4; departure-reopen-refused.html |
| S07 | C04, C13, C21 |  | The departure closed by two calendars on calendar.example.com | The guide presses Reopen | The words name calendar.example.com 1 and calendar.example.com 2 | negative | E5; Rules 6 and 15 |
| S08 | C05, C22 |  | The departure closed by calendar.example.com and by hand | The guide presses Reopen | (a) They read "This time is busy in calendar.example.com. Change it there first.", and "It then opens by itself." appears 0 times. (b) Departure: Closed (was Closed) | permission, negative, breakable | E6; Rule 15; departure-reopen-refused.html |
| S09 | After S08, C05, C11 |  | As S08 | The guide clears the calendar, and the next read runs | Departure: Closed | negative, breakable | D13: the refused press did not lift the hand close |
| S10 | C06, C08, C23 |  | A 09:00 to 16:00 departure, open; busy 07:30 to 09:00 | The start moves to 08:30, and the next read runs | Departure: Closed (Open until that read) |  | E7; 08:30 is before 09:00 |
| S11 | C07, C24 |  | A departure closed only by a calendar, busy 09:00 to 13:00; last read at 12:05 | The start moves to 13:00, and the next read runs | Departure: Open | breakable | E8; 13:00 only touches 13:00 |
| S12 | C07, C29 | G02 | As S11, moved to 13:00, before the next read | The guide presses Reopen, at 12:20 | (a) They read "We check it by 12:35." (b) Departure: Closed (was Closed) | negative, breakable | AC5; G02; 12:05 + 30 minutes; D12 keeps it closed |
| S17 | C07, C08 |  | A 09:00 to 13:00 departure in London on 12 June 2027, closed only by a calendar busy 12:00 to 14:00, London time | The meeting point moves to Chamonix, and the next read runs | Departure: Open | breakable | AC5; STORY-026 AC7: 09:00 to 13:00 there is 08:00 to 12:00 in London, which only touches 12:00 |
| S13 | C09, C25 |  | Busy 09:00 to 13:00 held; the calendar cannot be read | The guide lists a 09:00 to 13:00 departure, and the next try fails | Departure: Closed |  | E9; INV-1 |
| S14 | C03, C04, C16, C26, C30 |  | As S05 | A support agent, with no Reopen button, sends the request another way | (a) They read S05's words. (b) Departure: Closed (was Closed) | permission, negative, breakable | E10; row 2; G01 |
| S16 | C10 |  | A guide with one calendar connected | They open the guide calendar | It reads "Taken a booking by phone? Close the date here now, and put it in your own calendar too." |  | AC7; calendar-reopened.html |
| S18 | C31 | | Wed 12 May 2027; the "List a departure" form filled in, with the date 1 May 2027 | The guide presses List it | (a) The Date field is marked as wrong, with an error that says "date". (b) Departures listed: no more than before | negative, breakable, BUG-011 | WCAG 2.2, 3.3.1; Sam Rivera, 2027-05-08 |
| S19 | C32 | | Two Crib Goch departures, on Sat 15 May and Tue 18 May | The guide opens each page | Page titles: one holds "Sat 15 May", the other "Tue 18 May" | breakable, BUG-012 | WCAG 2.2, 2.4.2; Sam Rivera, 2027-05-08 |

Repeats folded before any run: S06 into S05, S15 into S14.

## Not covered

- A new date or length (C08): the same check at the next read as S10 and S11.
- C12, closing by hand: works as today (Do not touch); S03 uses it.
- Covered by neighbours: C14 by STORY-030-basis S02, C15 by STORY-029-basis S04, C27 by STORY-031-basis S03.
- C28: drafted text. Ellis Marr reads it against departure-changed.html at sign-off.
- Overlap edges and time zones: STORY-026-basis S06 to S11.
- That support's page has no button (C30): Ellis Marr reads it against support-refused.html at sign-off. S14 proves the refusal.

## Hand-off

### Claims checked and open items

30 claims. An independent reader raised 3 items; each was fixed once. Open: none.

### Gaps

2 gaps, answered by Sam Rivera (G01, G02). 0 held.

### For the owner

Nothing to answer. Sam Rivera and Ellis Marr approve these tests before the build.

### Scenarios

15 scenarios: 15 with real values today.

Added from bugs, approved by Sam Rivera on 2027-05-09: S18, S19, C31, C32.

### Not covered

6 lines: see Not covered.

### What was written

`tests/STORY-027-basis.md`; in `factory/runs/RUN-2027-03-25-1/`: `check-STORY-027-1.md` to `check-STORY-027-3.md`. Nothing outside the workspace.

### Contract

- Baseline: 7 criteria, 10 example rows, 30 claims; 25 claims have a scenario with real values today.
- Trade-off: nothing waits on an answer. Until STORY-029 is built, a date a mark reopens is untested.
- Confidence: medium (0.6) that the basis is complete. The independent reader's items are fixed but not read again; a second fresh reader who finds nothing would raise it.
- Check date: when the results file is written, or 2027-05-05, 30 days after screens start on 5 April, whichever is first. Read then: bugs that trace back to the story or PRD, by lens, and held rows still unanswered.
