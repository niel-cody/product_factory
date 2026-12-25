---
id: REV-007
type: review
title: Persona UAT of calendar sync for solo guides
status: superseded
station: verify
owner: Sam Rivera
links: [REV-008, PRD-002, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031, PER-001, PER-004, PER-011, PER-012, PER-014]
sources: [context/personas/solo-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/test-first-day-novice.md, context/personas/test-keyboard-only.md, context/personas/test-slip-of-the-finger.md, factory/runs/RUN-2027-03-26-1/build-STORY-026.md, factory/runs/RUN-2027-03-26-1/build-STORY-027.md, factory/runs/RUN-2027-03-26-1/build-STORY-028.md, factory/runs/RUN-2027-03-26-1/build-STORY-029.md, factory/runs/RUN-2027-03-26-1/build-STORY-030.md, factory/runs/RUN-2027-03-26-1/build-STORY-031.md]
evidence: 0
updated: 2027-05-11
graded: none
light: green
---

# Persona UAT of calendar sync for solo guides, release 1

> Replaced by [REV-008](REV-008-persona-uat.md) on 2027-05-11: separate sessions, on a newer build, with a log. This one is a walk-through by one agent who knew the rules, and is kept because Sam Rivera said "it found real things".

**8 of 9 goals finished without help. One finished with a hint. Nobody gave up.**
Simulated users: one AI agent played all five, not real people. This finds confusing words and dead ends. It does not show that anyone wants this.
Build: commit daedee1, a test copy, 2027-05-07, at 375 px wide. Sessions run apart: **no**. The agent had read the build's README and the PRD's rules, so it knew more than the personas would. It read the stories only afterwards.

## Goals

No transcript was kept, because one agent played everyone in one sitting. The rows are the runner's notes.

| Persona | Goal | Result | Where it turned | Next, in real life |
|---|---|---|---|---|
| PER-014 (test, proto-persona) | Get the held place paid for, one-handed | finished with help | Double tap, then Back: "Page not found". Hint: look at your list of trips | Message the guide to ask if it went through |
| PER-001 | Stop Waypoint selling days my phone says are taken | finished | A link without `https://` was refused | Check the six closed dates |
| PER-001 | Find out what took Tuesday 18 May off sale | finished | "Your calendar is busy 10:00 to 12:00" | Look at the phone |
| PER-001 | Two days should be on sale: a trip Waypoint sold, and a club day that fell through | finished | Marked 28 May; deleted the club day at its source. Both opened at the next read | Carry on |
| PER-001 | I took a private job on Friday evening. Does it hit anyone? | finished | The message named Friday 14 May; the page named Ada Finch | Ring Ada, but with what number? |
| PER-001 | Take the old calendar off, and sell nothing I cannot run | finished | Ticked four dates, one by one; 31 May went back on sale, as the page said | Connect the new one |
| PER-004 | Pay for the held place and sort out travel | finished | Saw the warning after paying £220 | Hold off travel; try to reach Robin |
| PER-011 (test, proto-persona) | Keep my shop shift off sale | finished | Pasted a web page's address; the refusal said what to look for | Try next month's rota |
| PER-012 (test, proto-persona) | Close Sunday without a mouse | finished | 12 tabs to "Close"; focus always showed | Carry on |

The runner checked end states on the guide's pages, and as a traveller for 16 and 28 May.

## Findings

| # | Where | What happened | Who | Check with real people? |
|---|---|---|---|---|
| F01 | After paying | Back shows only "Page not found". So does Pay in a second tab. The seat was booked and paid for once, but the page does not say so. [Screen](../factory/runs/RUN-2027-05-07-1/persona-uat/back-after-paying.png) | PER-014 (test, proto-persona) | Yes |
| F02 | Connect | The same link pasted twice is accepted as "calendar.example.com 1" and "calendar.example.com 2". Every reason then appears twice. [Screen](../factory/runs/RUN-2027-05-07-1/persona-uat/same-link-twice.png) | Found by the runner, not in a session | Yes |
| F03 | Clash, and its departure page | The departure page names the traveller, with no way to reach them or cancel. [Screen](../factory/runs/RUN-2027-05-07-1/persona-uat/clash-departure.png) | PER-001 | Yes |
| F04 | Payment received | "Please check with your guide before you book travel." The page gives no way to. [Screen](../factory/runs/RUN-2027-05-07-1/persona-uat/after-paying.png) | PER-004 | Yes |
| F05 | Before paying | The pay page does not say the date has closed. The trip page says "Closed" to someone whose seat is held, with no word that they can still pay. [Screen](../factory/runs/RUN-2027-05-07-1/persona-uat/before-paying.png) | PER-004 | Yes |
| F06 | Connect | `calendar.example.com/robin.ics` gets "We could not open that link. Check it and try again." Nothing says `https://` is missing. An empty box gets the same words. [Screen](../factory/runs/RUN-2027-05-07-1/persona-uat/bare-link-refused.png) | PER-001 | Yes |
| F07 | A closed departure's page | It shows "State: Closed" and a "Reopen" button. Only pressing it tells the guide it cannot reopen here | PER-001 | No |

**Set against the stories and PRD afterwards**

- F05 is partly decided: DEC-063 leaves the payment step as it is.
- F03 may be the practice copy's limit: the PRD says cancelling and refunds work as today, and this copy has neither.
- The PRD and stories do not cover F02.

## For real sessions

- **F01:** three parents, on phones. Ask them to pay, then press Back. Watch whether they try to pay again.
- **Finding the link:** three solo guides, with their own calendars. The runner handed every persona a link, so nobody here tried this step.
- **F04 and F05:** three repeat travellers. Ask what they would book next. Watch whether they read the box.
- **F03:** three solo guides with a clash. Watch where they go to reach the traveller.
- **F02 and F06:** the same guides. Watch what they paste, and whether they paste it twice.

## Who sat

| Persona | Kind | Why seated |
|---|---|---|
| [PER-001](../context/personas/solo-guide.md) | panel | The release is for them |
| [PER-004](../context/personas/traveller-who-plans-around-the-trip.md) | panel | Pays after a close |
| [PER-011](../context/personas/test-first-day-novice.md) | test, proto-persona | Reads literally |
| [PER-012](../context/personas/test-keyboard-only.md) | test, proto-persona | Keyboard access |
| [PER-014](../context/personas/test-slip-of-the-finger.md) | test, proto-persona | Money |

**Left out:** PER-013, because no screen reader was run.
**Nobody tried this for:** first-time travellers, who have no persona; support agents.

## Output contract

- **Baseline:** 9 goals on daedee1: 8 finished, 1 with help, 0 given up. Five sat, three of them test proto-personas.
- **Trade-off:** no real guide or traveller was in the room. A simulated user cannot show trust or demand.
- **Confidence:** low, because the sessions were not independent.
- **Check date:** the first real sessions, or 30 days after launch.
