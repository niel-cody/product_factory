---
id: STORY-026-basis
type: test
title: Test basis for connecting a calendar
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-026, PRD-002, MOD-002, DES-001]
sources: [stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, context/glossary.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, factory/runs/RUN-2027-05-08-1/sam-answers.md]
updated: 2027-05-11
graded: pass
light: green
---

# Test basis for connecting a calendar

- Verdict: Amber (not run)
- Run: RUN-2027-03-25-1, cycles: 2 of 2
- Check: fresh reader, independent, 2027-03-25; fixes made once

## Sources and versions

| Source | Version | Read |
|---|---|---|
| `stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md` | updated 2027-03-25, uncommitted | yes |
| `prds/PRD-002-calendar-sync-for-solo-guides.md` | updated 2027-03-25, uncommitted; rule 9, 2027-05-11 | yes |
| `prds/PRD-002-grill.md` | cdbc043 | yes |
| `models/MOD-002-calendar-closes-for-solo-guides.md` | updated 2027-03-25, uncommitted | yes |
| `designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md` | cdbc043, and its screens | yes |
| `context/glossary.md` | 3e127c8 | yes |
| `factory/runs/RUN-2027-03-24-2/sam-answers.md` | updated 2027-03-24, uncommitted | yes |
| `factory/runs/RUN-2027-03-25-1/sam-answers.md` | updated 2027-03-25, uncommitted | yes |
| `factory/runs/RUN-2027-05-08-1/sam-answers.md` | 2027-05-09, uncommitted | yes |

## Basis

8 criteria, 14 example rows, 2 brief lines that must hold, 5 screens read as text (calendar-closed as a picture too). Claims: who connects, what is kept, refusals, reads, overlap, what is shown.

### Claims

- C01 · must not · AC1 · quoted "only invited ones can connect a calendar, until the July decision" · critical: permission · breakable
- C02 · must not · AC1 · quoted "The listing form never asks." · breakable
- C03 · must say · AC2 · quoted "We keep two things. Your calendar's link, when you are busy, which times are tentative and which you mark as Waypoint bookings" · critical: leaves
- C04 · must say · AC2 · quoted "until each time ends, or you remove the calendar. How often and when your calendar closes a departure" · critical: leaves
- C05 · must say · AC2 · quoted "and how often only for a tentative time: until 30 June 2027, even if you remove it." · critical: leaves
- C06 · must · AC3 · quoted "Waypoint refuses it at once, says why and saves nothing" · breakable
- C07 · must say · AC3 · quoted "We could not open that link. Check it and try again."
- C08 · must · AC4 · quoted "Waypoint reads it at once and every 30 minutes"
- C09 · must · AC4 · quoted "The guide sees its site's name, numbered if shared, and can add more."
- C10 · must · AC5 · quoted "When a read finds a busy time, tentative and all-day included, Then only those it overlaps close." · breakable
- C11 · must not · AC6 · quoted "When a busy time only touches it, Then it stays open." · breakable
- C12 · must · AC7 · quoted "time zones are converted. All-day times, and any with no zone, take the meeting point's local time."
- C13 · must · AC8 · quoted "the guide sees the busy times"
- C14 · must say · AC8 · quoted "support only "Busy (connected calendar)"" · critical: permission, leaves · breakable
- C15 · must not · AC8 · quoted "no event title, description, place or guest is ever stored or shown" · critical: leaves · breakable
- C16 · must not · Must hold · quoted "The link is never shown again or logged" · critical: leaves · breakable
- C17 · must · PRD-002 Rule 9 · quoted "one lasting several days runs to the end of its last date"
- C18 · must · DES-001 · shown: connect-empty.html, connected with no busy times, and the guide is told so
- C19 · must say · PRD-002 row 1 · uncited · quoted "Only the guide can connect or remove this calendar." · critical: permission · breakable
- C20 · must not · PRD-002 Rule 13 · uncited · quoted "A read never cancels, moves or refunds a booking." · critical: money · breakable
- C21 · must · PRD-002 Rule 17 · uncited · quoted "every departure it closed stays closed until a read works or the guide removes the calendar"
- C22 · must · E1 · derived from C06: a web page is no calendar, so 0 saved
- C23 · must · E2 · derived from C07: opens nothing, so those words
- C24 · must · E3 · derived from C09: one site twice, so 1 and 2 · illustrative: the site, input
- C25 · must · E4 · derived from C10: 12:59 is before 13:00, so closed · illustrative: times, input
- C26 · must · E5 · derived from C11: ends 09:00, starts 09:00, so open · illustrative: times, input
- C27 · must · E6 · derived from C11: starts 13:00, ends 13:00, so open · illustrative: times, input
- C28 · must · E7 · derived from C12, INV-1: London 12:00 to 14:00 + 1 hour = 13:00 to 15:00, so open
- C29 · must · E8 · derived from C12, INV-1: 00:00 to 24:00 covers 09:00 to 13:00, so closed
- C30 · must · E9 · derived from C12: 12:00 is before 13:00 in Chamonix, so closed · illustrative: times, input
- C31 · must · E10 · derived from C10, C15: 10:00 to 11:00 is inside, so closed, title not kept · illustrative: title and times, input
- C32 · must · E11 · derived from C17, INV-1: runs to 24:00 on 14 June, so 19:00 is inside: closed
- C33 · must · E12 · derived from C01: not invited, so no offer
- C34 · must · PRD-002 Rule 24 · uncited · quoted "Waypoint ignores that entry for that departure"
- C35 · must · PRD-002 Rule 7 · uncited · quoted "Waypoint deletes each busy time, and any mark on it, once it has ended." · critical: leaves
- C36 · must · E13 · derived from C10, G01: marked free is not busy, so open · illustrative: times, input
- C37 · must · E14 · derived from C10, G01: 5 June + 7 days = 12 June, so closed · illustrative: dates and times, input
- C38 · must · PRD-002 Rule 5 · quoted "Waypoint keeps the start and end of each busy time, whether it is marked tentative, and the guide's own mark under rule 24" · critical: leaves · breakable
- C39 · must · PRD-002 Rule 9 · quoted "A repeat counts for two years ahead." · breakable

### Conflicts

None.

### Silences

S1 · AC5 · No line said which calendar entries are busy times. Answered: G01.

### Rules in reach, not cited

C19 (AC4; STORY-031 AC6), C20 (AC5; STORY-028 AC1), C21 (AC4; STORY-030 AC1), C34 (AC5; STORY-029 AC1), C35 (AC2; STORY-031 AC7).

### Story parts missing

None.

## Check findings

- M1. Rule 24 (a marked entry is ignored) touches AC5 and had no claim. Settled: C34.
- M2. Rule 7 (ended times are deleted) keeps the promise in AC2 and had no claim. Settled: C35.
- Stale: none. Wrong: none. Not checked: none. The doer's second reading found nothing more. C36 and C37 came with Sam Rivera's answers, after it.

From the independent check:

- STORY-029-basis S03, named for C34, is retired. Settled: S04.
- S01 passed if an uninvited guide's direct request connected. Settled: S01 (b).
- S03 passed if the refused link was kept. Settled: S03 (b).
- S09 never checked the close in E8. Settled: S09 (b).
- S12 looked only for the title. Settled: S12 looks for all four.

## Gaps

| Id | Lens | Criterion | Kind | What is open | Proposed criterion or question | Consequence | Answer or hold |
|---|---|---|---|---|---|---|---|
| G01 | Edges | AC5 | Criterion gap | The story does not say which entries count: one marked free, or each repeat of a weekly one | Two rows. Free 10:00 to 11:00 on 12 June: open. Weekly from 5 June, 09:00 to 13:00: closed on 12 June. Oracle: PRD-002, a busy time is "any time the guide's calendar shows as taken". Recommended: yes to both rows | high: a repeat nobody reads leaves a taken date on sale | Sam Rivera answered, 2027-03-25: "Yes to both. A free entry isn't busy, and every Friday is every Friday." Settled C36 and C37, S15 and S16; E13 and E14 carry it. Limit since 2027-05-11: two years ahead (PRD-002 rule 9), C39 |

## Scenarios

Waits on: none. Until STORY-027 is built, a date this story closes does not open again by itself.

"The departure" runs 09:00 to 13:00 in Chamonix on Saturday 12 June 2027.

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S01 | C01, C33 |  | A solo guide not invited | (a) They open their guide calendar. (b) They send a connect request another way | (a) "Connect a calendar" appears 0 times. (b) Connected calendars: 0 (was 0) | permission, negative, breakable | E12; AC1; Q-P1 in DES-001 |
| S02 | C03, C04, C05 |  | An invited guide | The connect screen opens | Above the button it reads AC2's words, from "We keep two things." to "even if you remove it." | leaves | AC2; connect-form.html |
| S03 | C06, C22 |  | An invited guide with 0 calendars; a link to a web page | They connect it | (a) Connected calendars: 0 (was 0). (b) That link in the stored data and logs: 0 | leaves, negative, breakable | E1; AC3; connect-refused.html |
| S04 | C06, C07, C23 |  | As S03, but the link opens nothing | They connect it | They read "We could not open that link. Check it and try again." | negative, breakable | E2; sam-answers.md, 1 |
| S05 | C09, C24 |  | calendar.example.com connected once | They connect a second calendar from that site | The list names calendar.example.com 1 and calendar.example.com 2 |  | E3; Rule 6 |
| S06 | C08, C10, C25 |  | The departure open; its calendar read at 18:35 with nothing busy; at 18:40 the guide adds 12:59 to 15:00, tentative | The next read runs, at 19:05 | Departure: Closed | breakable | E4; Rule 8: 18:35 + 30 minutes; 12:59 is before 13:00 |
| S07 | C10, C11, C26 |  | The departure open; busy 07:00 to 09:00 | The read runs | Departure: Open | negative, breakable | E5; Rule 11 |
| S08 | C11, C12, C27, C28 |  | The departure open; busy 12:00 to 14:00, London time | The read runs | Departure: Open | negative, breakable | E7; 12:00 to 14:00 + 1 hour = 13:00 to 15:00, which is E6's time |
| S09 | C08, C12, C13, C29 |  | The departure open; a calendar busy all day on 12 June, not yet connected | The guide connects it | At once, (a) the departure reads "Your calendar is busy all day". (b) Departure: Closed |  | E8; calendar-closed.html |
| S10 | C12, C30 |  | The departure open; busy 12:00 to 14:00, no zone | The read runs | Departure: Closed |  | E9; Rule 12: 12:00 in Chamonix is before 13:00 |
| S11 | C17, C32 |  | A trip of 12 to 14 June, open; busy 19:00 to 21:00 on 14 June | The read runs | Departure: Closed |  | E11; it runs to 24:00 |
| S12 | C14, C15, C31 |  | The departure open; busy 10:00 to 11:00, titled "Dentist", with a description, a place and a guest | The read closes it, and a support agent opens it | (a) Its only words on the busy time are "Busy (connected calendar)". (b) Title, description, place and guest in the stored data, the logs, and the guide's and support's pages: 0 each | permission, leaves, negative, breakable | E10; AC8; Rule 5 |
| S14 | C16 |  | A calendar connected and read once | Ellis Marr searches the logs and every page for its link | Links found: 0 | leaves, negative, breakable | Must hold; Rule 6 |
| S15 | C10, C36 | G01 | The departure open; an entry 10:00 to 11:00, marked free | The read runs | Departure: Open | negative, breakable | E13; G01 |
| S16 | C10, C37 | G01 | The departure open; a weekly entry, first on 5 June, 09:00 to 13:00 | The read runs | Departure: Closed |  | E14; G01: 5 June + 7 days = 12 June |
| S17 | C12 | | A Chamonix departure, 00:30 to 08:30 on 12 June, open; busy all day on 11 June | The read runs | Departure: Open | negative, breakable | Rule 12: the all-day time ends at midnight in Chamonix. Read in UTC it would run to 02:00 and close it |
| S18 | C12 | | The departure open; an entry 13:30 to 14:30 in "Customized Time Zone", which the calendar file defines as 3 hours ahead of UTC | The read runs | Departure: Closed | breakable, BUG-003 | Rule 12: 13:30 - 3 hours + 2 hours = 12:30 in Chamonix, before 13:00 |
| S19 | C10, C37 | G01 | The departure open; an entry first on 11 June, 10:00 to 10:30 Chamonix time, repeating every hour with no end | The read runs | Departure: Closed | breakable, BUG-004 | Rule 9; G01: 11 June 10:00 + 24 hours = 12 June 10:00 |
| S20 | C38 | | A calendar with one entry, 10:00 to 11:00, tentative, with a title, a hidden id and a guest; no mark | The read runs, and Ellis Marr looks at what is stored for that busy time | Details that came from the entry: its start, its end and that it is tentative, and no others | leaves, negative, breakable, BUG-008 | Rule 5; Sam Rivera, 2027-05-08 |
| S21 | C39 | G01 | Wed 12 May 2027. A Chamonix departure on Fri 11 May 2029, 10:00 to 11:00, open; an entry 10:00 to 10:30 Chamonix time, daily from 14 May 2027, no end | The read runs | Departure: Closed | breakable, BUG-013 | Rule 9: 12 May 2027 + 2 years = 12 May 2029, and 11 May is before it |
| S22 | C39 | G01 | Wed 12 May 2027. A Chamonix departure on Fri 18 May 2029, 10:00 to 11:00, open; an entry 10:00 to 10:30 Chamonix time, daily from 14 May 2027, no end | The read runs | Departure: Open | negative, breakable, BUG-013 | Rule 9: 18 May is after 12 May 2029 |

Repeats folded before any run: S13 into S12.

## Not covered

- C02, the listing form: it is not touched (Do not touch), so nothing in it changes.
- C18 and the web page refusal's own words: drafted text. Ellis Marr reads them against connect-empty.html and connect-refused.html at sign-off.
- Covered by neighbours: C19 by STORY-031-basis S15, C20 by STORY-028-basis S01, C21 by STORY-030-basis S01, C34 by STORY-029-basis S04, C35 by STORY-031-basis S14.
- Reopening and changed departures: STORY-027 (Out of scope).
- Checkout: not touched. Link storage and the 30-minute run are built outside this story; S06 uses the run.

## Hand-off

### Claims checked and open items

37 claims. An independent reader raised 5 items; each was fixed once. Open: none.

### Gaps

1 gap, answered by Sam Rivera (G01). 0 held.

### For the owner

Nothing to answer. Sam Rivera and Ellis Marr approve these tests before the build.

### Scenarios

16 scenarios: 16 with real values today.

Added from bugs, approved by Sam Rivera on 2027-05-09: S18, S19, S20, C38. On 2027-05-11: S21, S22, C39.

### Not covered

5 lines: see Not covered.

### What was written

`tests/STORY-026-basis.md`; in `factory/runs/RUN-2027-03-25-1/`: `check-STORY-026-1.md` to `check-STORY-026-3.md`. Nothing outside the workspace.

### Contract

- Baseline: 8 criteria, 14 example rows, 37 claims; 30 claims have a scenario with real values today.
- Trade-off: nothing waits on an answer. Until STORY-027 is built, reopening is untested.
- Confidence: medium (0.6) that the basis is complete. The independent reader's items are fixed but not read again; a second fresh reader who finds nothing would raise it.
- Check date: when the results file is written, or 2027-04-21, 30 days after the read's build began, whichever is first. Read then: bugs that trace back to the story or PRD, by lens, and held rows still unanswered.
