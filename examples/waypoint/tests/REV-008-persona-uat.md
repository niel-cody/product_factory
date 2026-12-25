---
id: REV-008
type: review
title: Persona UAT of calendar sync, release 1, in separate sessions
status: in-review
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031, PER-001, PER-004, PER-011, PER-012, PER-014, REV-007]
sources: [context/personas/solo-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/test-first-day-novice.md, context/personas/test-keyboard-only.md, context/personas/test-slip-of-the-finger.md, build/README.md, factory/runs/RUN-2027-05-11-3/uat-log.md]
evidence: 0
updated: 2027-05-11
graded: pass
light: green
---

# Persona UAT of calendar sync, release 1, in separate sessions

**9 of 9 goals finished without help. Two personas were left unsure what would happen next.**
Simulated users: played by AI agents, not real people. This finds confusing words and dead ends. It does not show that anyone wants this or finds it easy.
Build: commit 82998d8, test copy, 2027-05-11. Sessions run apart: yes, six sessions for five personas. It replaces REV-007, where one agent played everyone.

## Goals

What each persona did and said is in the [UAT log](../factory/runs/RUN-2027-05-11-3/uat-log.md).

| Persona | Goal | Result | Where it turned | Next, in real life |
|---|---|---|---|---|
| PER-004 | Pay for the held place, then sort out train and room | finished | After paying £220, read that the date had closed. Booked no travel, as the page asks | Ask the guide if the date is running, and what happens to the money if not |
| PER-014 (test, proto-persona) | Get the held place paid for, one-handed | finished | Paid in a second tab. Pressed "Pay £220" in the first: "Page not found" | Check the bank "that £220 went out only once" |
| PER-001 | Take the old calendar off, and leave nothing bookable they cannot run | finished | Closed four dates by hand. The held seat on 22 May can still be paid for | Message Ada Finch before they pay |
| PER-001 | Stop days being sold that the phone calendar shows as taken | finished | Connected, then marked 28 May as a Waypoint booking | Message Ada Finch about the held seat |
| PER-001 | Find out what took Tuesday 18 May off sale | finished | "Your calendar is busy 10:00 to 12:00" | Offer the client another date |
| PER-001 | Get 25 and 28 May taking travellers again | finished | Marked one, and deleted the other from the phone calendar. Both opened at the next read | Nothing on Waypoint |
| PER-001 | A private job this Friday: does it land on anyone? | finished | "Clash", then "Ada Finch, 1 seat, booked" | Move the private job |
| PER-011 (test, proto-persona) | Nobody can book the day of the shop shift | finished | Pressed "Close". Read that connecting is optional, and left it | Check the other shifts another evening |
| PER-012 (test, proto-persona) | Stop bookings for Sunday, without a mouse | finished | 7 tabs, then Enter | Mark it in their other systems |

The runner checked each end state in the stored data. The table is at the end of the log.

## Findings

| # | Where | What happened | Who | Check with real people? |
|---|---|---|---|---|
| F01 | A departure with a held seat | The guide cannot run the date, and the page has no way to end the hold: "The traveller can pay for it until then." Both sessions looked for one. [Screen](../factory/runs/RUN-2027-05-11-3/persona-uat/held-seat.png) | PER-001 | Yes |
| F02 | Before paying | The trip page says "Closed" and not what that means for a held seat. The pay page says nothing. The line about it comes after paying. [Before](../factory/runs/RUN-2027-05-11-3/persona-uat/before-paying.png), [after](../factory/runs/RUN-2027-05-11-3/persona-uat/after-paying.png) | PER-004 | Yes |
| F03 | Paying in two tabs | The tab left open still says "Pay £220". Pressing it shows only "Page not found". The seat was paid for once. [Screen](../factory/runs/RUN-2027-05-11-3/persona-uat/paid-in-another-tab.png) | PER-014 (test, proto-persona) | Yes |

**Set against the stories and PRD afterwards**

- F01 is new. PRD-002 lets a seat held before a close be paid for (D2), and says nothing of a guide ending a hold.
- F02 is REV-007's F05. DEC-063 leaves the payment step as it is.
- F03 is REV-007's F01. The real product does not do this, as Ellis Marr found on 9 May.
- REV-007's F04, no way to message the guide, was not met again. PER-004 pressed "Message your guide".
- Its F02, F03, F06 and F07 were not met either. Nobody pasted a link twice or a bare one, or pressed Reopen on a busy date.

## For real sessions

- **F03:** three parents, on phones. Ask them to pay with two tabs open. Watch whether they try to pay again.
- **F01:** three solo guides with a held seat on a day they have just lost. Watch where they look, and whom they ring.
- **F02:** three repeat travellers. Ask what "Closed" means for their seat before they pay.
- **Finding the link:** three solo guides, with their own calendars. The brief handed over the link, so nobody here tried this step.

## Who sat

| Persona | Kind | Why seated |
|---|---|---|
| [PER-001](../context/personas/solo-guide.md) | panel | The release is for them. Sat twice, as two agents |
| [PER-004](../context/personas/traveller-who-plans-around-the-trip.md) | panel | Pays after a close |
| [PER-011](../context/personas/test-first-day-novice.md) | test, proto-persona | Reads literally |
| [PER-012](../context/personas/test-keyboard-only.md) | test, proto-persona | Keyboard access |
| [PER-014](../context/personas/test-slip-of-the-finger.md) | test, proto-persona | Money |

**Left out:** PER-013, because no screen reader was run.
**Nobody tried this for:** first-time travellers, who have no persona; support agents.

## Output contract

- **Baseline:** 9 goals on 82998d8: 9 finished, 0 with help, 0 given up. Five sat, three of them test proto-personas.
- **Trade-off:** no real guide or traveller was in the room. A simulated user cannot show trust or demand.
- **Confidence:** low to medium (0.4). The sessions were apart, but in PER-001's second one the agent sent some actions in batches, so its pace shows nothing. Real sessions would raise it.
- **Check date:** 2027-06-11, or the first real sessions. Read then: which of these three stumbles real people had too, and which ones nobody here hit.
