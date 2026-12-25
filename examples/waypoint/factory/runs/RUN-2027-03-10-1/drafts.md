---
id: RUN-2027-03-10-1-drafts
type: run
title: Changes to PRD-002 from grill session 1
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, PRD-002-grill]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-10-1/grill-transcript.md]
updated: 2027-03-10
graded: none
light: green
---

# Changes to PRD-002 from grill session 1

Applied on 2027-03-10. Sam Rivera answered the round 2 drafts: "Yes to every before and after as shown, with one change: keep the solo climbing guide's sentence in Users. I want people to remember who this is for."

## Changed since Sam Rivera saw them

- **Users, PER-001:** no change now; the sentence stays.
- **Connect screen:** the last sentence shown was "We also keep the time a departure closed and, during the pilot, count the closings." It now keeps the tentative count and the deletion date the PRD gained since.
- **Q8:** the question gains what happens with no answer.
- **Four small cuts for room:** rule 1, "Strongest first:", "by its link" in Scope and the linking words in Risks.
- **Record keeping:** the frontmatter, Decisions, Change log and Related lines were not shown before.

## Every change

### The trade-off, last sentence

- Before: **The trade-off.** Outfitters wait at least a season. [I] Of the last 100 double-bookings, 17 began in an outfitter's booking system, and those stay. [E: signals/2027-02-22-second-cause-review.md] Solo guides still copy Waypoint bookings into their calendar by hand. [I]
- After: **The trade-off.** Outfitters wait at least a season. [I] Of the last 100 double-bookings, 17 began in an outfitter's booking system, and those stay. [E: signals/2027-02-22-second-cause-review.md]

### Rules, opening line

- Before: "Calendar" means the guide's own, kept outside Waypoint. The "guide calendar" is the page in Waypoint where they open and close departures.
- After: "Calendar" means the guide's own. The "guide calendar" is the page in Waypoint where they open and close departures.

### Why, "Strongest first", removed

- Before: Strongest first:

- After: removed

### Stages, Build row

- Before: | Build | One engineer can build it in time for a May pilot | About five weeks, after a four-day spike [E: signals/2027-03-04-engineering-estimate.md] | Read test calendars every 30 minutes | Pilot cannot start by 12 May 2027 (DEC-009) |
- After: | Build | One engineer can build it in time for a May pilot | About five weeks, after a four-day spike [E: signals/2027-03-04-engineering-estimate.md] (open: Q7) | Read test calendars every 30 minutes | Pilot cannot start by 12 May 2027 (DEC-009) |

### Scope, connect

- Before: - **Connect or remove a calendar** by its link (rules 1 to 7, 20).
- After: - **Connect or remove a calendar** (rules 1 to 7, 20, 26, 27).

### Scope, close

- Before: - **Close busy departures, and reopen them** when the time clears (rules 8 to 12, 15, 16).
- After: - **Close busy departures, and reopen them** when the time clears (rules 8 to 12, 15, 16, 28).

### Scope, phone bookings, removed (rule 21 says it)

- Before: - **Ask for phone bookings** in the guide's own calendar (rule 21).
- After: removed

### Scope, clash

- Before: - **Show the guide each clash** and leave the choice to them (rules 13, 14).
- After: - **Tell the guide of each clash** and leave the choice to them (rules 13, 14, 24, 25).

### Non-scope, phone form, removed

- Before: - **A form in Waypoint for phone bookings.** They go in the guide's own calendar (rule 21).
- After: removed

### Who may change it, busy times

- Before: | Busy times | nobody | the guide | Support agents see only "Busy (connected calendar)". Travellers see a closed departure |
- After: | Busy times | nobody | the guide | Support agents see only "Busy (connected calendar)". |

### Rule 21

- Before: 21. From the moment a guide connects a calendar, the guide calendar asks them to write phone bookings into their own calendar straight away.
- After: 21. Once a guide connects a calendar, the guide calendar tells them: "Taken a booking by phone? Put it in your own calendar now, so Waypoint can close that time." Waypoint has no form for these.

### Screen words, phone bookings, removed (now in rule 21)

- Before: | Phone bookings (rule 21) | "Taken a booking by phone? Put it in your own calendar now, so Waypoint can close that time." |
- After: removed

### Risks

- Before: `This release touches personal data, travellers' money and promises to guides. The risks, controls and owners are in [RISK-002](RISK-002-calendar-sync-for-solo-guides.md).`
- After: `This release touches personal data, travellers' money and promises to guides: see [RISK-002](RISK-002-calendar-sync-for-solo-guides.md).`

### Rule 1

- Before: 1. Connecting a calendar is optional. A guide can list and sell trips without one, and the listing form never asks for one.
- After: 1. Connecting a calendar is optional, and the listing form never asks for one.

### Rule 2

- Before: 2. A guide connects a calendar by pasting its link into their guide calendar, and can connect several. During the pilot, only invited solo guides can.
- After: 2. A guide connects a calendar by pasting its link into their guide calendar, and can connect several. Until the decision in Order 4, only invited solo guides can. (D7)

### Rule 5

- Before: 5. From each calendar, Waypoint keeps the start and end of each busy time and whether it is marked tentative. It never stores or shows an event's title, description, place or guests.
- After: 5. From each calendar, Waypoint keeps the start and end of each busy time and whether it is marked tentative, plus the guide's own mark under rule 24 (open: Q8). It never stores or shows an event's title, description, place or guests.

### Rule 7

- Before: 7. Waypoint deletes each busy time once it has ended.
- After: 7. Waypoint deletes each busy time, and any mark on it, once it has ended.

### Rule 13

- Before: 13. A read never cancels, moves or refunds a booking. The guide sees each clash, with the departure and the busy time, and decides what to do. (open: Q5)
- After: 13. A read never cancels, moves or refunds a booking. The guide sees each clash, with the departure and the busy time, and decides what to do.

### Rule 14

- Before: 14. If a traveller has already started to pay when the departure closes, their booking goes through. The guide sees it as a clash. (DEC-007)
- After: 14. If a traveller has started to pay, or has a seat held for them, when the departure closes, they can still pay. The guide sees it as a clash. (DEC-007, D2)

### Rule 15

- Before: 15. While any connected calendar still shows the time as busy, nobody can reopen the departure in Waypoint. A guide who tries is told why.
- After: 15. While any connected calendar still shows the time as busy, nobody can reopen the departure, except under rule 24. A guide who tries reads: "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read."

### Screen words, reopening too soon, removed (now in rule 15)

- Before: | Reopening too soon (rule 15) | "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." |
- After: removed

### Rule 18

- Before: 18. The guide sees, beside each connected calendar, when it was last read and whether the latest try worked.
- After: 18. The guide sees, beside each connected calendar, when it was last read, whether the latest try worked, and the line "Some calendars take a few hours to show changes." (D8)

### Rule 20

- Before: 20. A guide can remove a calendar in one step. Waypoint deletes its link and every busy time from it. Departures that only that calendar kept closed open again at once, unless the guide also closed them by hand.
- After: 20. A guide can remove a calendar. Waypoint deletes its link and every busy time from it. Departures that only that calendar kept closed open again at once, unless the guide also closed them by hand.

### Rules 24 to 28, new, after rule 23

- After (added):
24. On a clash, the guide can choose "This is my Waypoint booking". Waypoint then ignores that busy time for that departure, which reopens unless something else closes it. If that busy time changes, it counts again and the guide is asked. (D1)
25. After each read, if there are new clashes, the guide gets one message: "Your calendar is busy during these departures, which have bookings or held seats: [list]. Held seats can still be paid for. Open Waypoint to decide." It never states the busy times. (D3)
26. Before a guide removes a calendar, they see every departure that will reopen, and can close any by hand or keep the calendar. (D4)
27. Before a connected guide adds a second guide, Waypoint says: "If you add a second guide, calendar sync stops and these departures go back on sale: [list]. Close any you cannot run, or go back." If they go on, their calendars are removed first. (D5)
28. When a guide lists a departure, or changes its date, start time, length or meeting point, Waypoint checks it at once against the busy times it holds. (D6, open: Q7)

### Screen words, connect

- Before: | Connect screen (rule 4) | "We keep your calendar's link secret, and store only when you are busy and whether it is tentative, never what you are doing. Each busy time is deleted once it ends, and all of them, with the link, if you remove the calendar. During the pilot we also count the departures your calendar closes, and how many were for tentative times. We delete these counts by 30 June 2027." |
- After: | Connect screen (rule 4) | "We keep your calendar's link secret. We store only when you are busy, whether it is tentative, and which times you mark as Waypoint bookings, never what you are doing. We delete each busy time once it ends, and all of them, with the link, if you remove the calendar. We also keep the time a departure closed. During the pilot we count the departures your calendar closes, and how many were for tentative times. We delete these counts by 30 June 2027." |

### Who may change it, reopen

- Before: | Reopen a departure while its time is busy | nobody | the guide | The words above; it stays closed |
- After: | Reopen a departure while its time is busy | the guide, only by rule 24 | nobody | The words in rule 15 |

### Who may change it, saved link row, removed (rule 6 says it)

- Before: | A calendar's saved link | nobody: remove it and connect again | nobody | Only the site's name is shown |
- After: removed

### Order 1

- Before: 1. Grill Q1 to Q5, and show the prototype to five solo guides, side by side.
- After: 1. Settle Q7 and Q8, and show the prototype to five solo guides, side by side.

### Order 4

- Before: 4. Read the headline, then decide on outfitters.
- After: 4. Read the headline. By 14 July 2027 Sam Rivera decides whether sync goes on. Reading goes on until they do, and the question comes back each week after that date. (D7) If sync stops, guides get 14 days' notice listing the departures their calendars keep closed, which stay closed until reopened by hand. (D9)
5. Decide on outfitters.

### Open question Q1, removed

- Before: | Q1 | A read closes a departure while the guide is holding a seat on it for a traveller. Can the traveller still pay? After a close by hand, they can today. (A) Yes, and the guide sees a clash. (B) No, as PRD-001 chose before we knew this (DEC-024); that changes the payment flow and breaks rule 22. Recommended: A | Rules 13 and 14, build | Sam Rivera | 2027-03-19 | low (0.4): A sells a seat already in doubt; a count of holds that get paid would help |
- After: removed

### Open question Q2, removed

- Before: | Q2 | A guide moves a departure onto a busy time Waypoint already holds, or away from one. Does it close or open at once, or at the next read? PRD-001 chose at once (DEC-023) | Rules 9 and 16, build | Sam Rivera | 2027-03-19 | medium (0.5): the cost of building it would change it |
- After: removed

### Open question Q3, removed

- Before: | Q3 | A guide writes a Waypoint booking into their own calendar, and the read sees it as a busy time. How do we stop that closing the same departure while it still has seats to sell? | Rules 9, 13 and 15, build | Sam Rivera, with the engineering lead | 2027-03-19 | low (0.4): nobody knows how many guides do this; the prototype sessions can ask |
- After: removed

### Open question Q4, removed

- Before: | Q4 | A connected guide adds a second guide, which makes them an outfitter. What happens to the calendar? | Rule 2, the pilot | Sam Rivera | 2027-03-19 | low (0.4): it depends on what the account allows today |
- After: removed

### Open question Q5, removed

- Before: | Q5 | Is the guide messaged when a clash appears, or only shown it when they next open Waypoint? | Rule 13, build | Sam Rivera | 2027-03-19 | medium (0.5): the five prototype guides can say how often they look |
- After: removed

### Open questions, new rows and closing line, after Q6

- After (added):
| Q7 | Do rules 24 to 28 fit the five weeks, and what does each cost? | Build | Engineering lead | 2027-03-19 | low (0.4): none is priced |
| Q8 | May Waypoint keep the guide's mark (rule 24), and the time a departure closed? With no answer by then, neither is kept and copied bookings stay closed (D10) | Rules 4, 5 and 24, the pilot | Sam Rivera, from the adviser | 2027-03-19 | medium (0.5): the adviser named only times and the tentative mark |

Answered: Q1 (D2), Q2 (D6), Q3 (D1), Q4 (D5), Q5 (D3).

### Related

- Before: `[Idea](../ideas/IDEA-002-guide-calendar-sync.md) · [Verdict](../decisions/DEC-002-guide-calendar-sync-verdict.md) · [Why solo guides first](../decisions/DEC-058-release-1-is-solo-guides-only.md) · [Research](../research/RES-002-guide-calendar-sync.md) · [Risks](RISK-002-calendar-sync-for-solo-guides.md) · [Replaced PRD-001](PRD-001-guide-calendar-sync.md)`
- After: `[Idea](../ideas/IDEA-002-guide-calendar-sync.md) · [Verdict](../decisions/DEC-002-guide-calendar-sync-verdict.md) · [Why solo guides first](../decisions/DEC-058-release-1-is-solo-guides-only.md) · [Research](../research/RES-002-guide-calendar-sync.md) · [Grill](PRD-002-grill.md) · [Risks](RISK-002-calendar-sync-for-solo-guides.md) · [Replaced PRD-001](PRD-001-guide-calendar-sync.md)`

### Frontmatter, station

- Before: station: prd
- After: station: grill

### Frontmatter, updated

- Before: updated: 2027-03-09
- After: updated: 2027-03-10

### Frontmatter, links

- Before: links: [IDEA-002, DEC-002, DEC-058, PRD-001, RES-002, DEC-007, DEC-008, DEC-009, DEC-012, DEC-013, DEC-019, DEC-022, DEC-023, DEC-024, RISK-002]
- After: links: [IDEA-002, DEC-002, DEC-058, PRD-001, RES-002, DEC-007, DEC-008, DEC-009, DEC-012, DEC-013, DEC-019, DEC-022, DEC-023, DEC-024, DEC-059, DEC-060, DEC-061, DEC-062, PRD-002-grill, RISK-002]

### Decisions

- Before: None yet. The grill fills this section.
- After: - **PRD-002 D1 · The guide says which busy times are copied Waypoint bookings; a changed time is asked again.** Sam Rivera, 2027-03-10, session 1, G1. Held. DEC-059.
- **PRD-002 D2 · A seat held before a close can still be paid for.** Sam Rivera, 2027-03-10, session 1, G2. Held. DEC-060.
- **PRD-002 D3 · One message a read lists every new clash.** Sam Rivera, 2027-03-10, session 1, G3. Held.
- **PRD-002 D4 · A guide sees what will reopen before removing a calendar.** Sam Rivera, 2027-03-10, session 1, G4. Held.
- **PRD-002 D5 · A second guide ends sync, after a plain warning and a way back.** Sam Rivera, 2027-03-10, session 1, G5. Held. DEC-061.
- **PRD-002 D6 · A listed or changed departure is checked at once. If it breaks the five weeks, it returns to Sam Rivera with the cost.** Sam Rivera, 2027-03-10, session 1, G6. Held.
- **PRD-002 D7 · Reading goes on after week six until Sam Rivera decides, by 14 July 2027, then is asked weekly.** Sam Rivera, 2027-03-10, session 1, G7. Held. DEC-062.
- **PRD-002 D8 · The guide is told that some calendars run hours behind.** Sam Rivera, 2027-03-10, session 1, G8. Held.
- **PRD-002 D9 · If sync ends, departures it closed stay closed until the guide opens them.** Sam Rivera, 2027-03-10, session 1, G9. Held. DEC-062.
- **PRD-002 D10 · The adviser is asked about the mark and the closing time. No answer by 19 March 2027 drops the mark.** Sam Rivera, 2027-03-10, session 1, G10. Held. DEC-059.

### Change log

- Before: None yet. This is the first draft.
- After: - 2027-03-10 · Rules 1, 2, 5, 7, 13 to 15, 18, 20 and 21 changed, rules 24 to 28 added, with Scope, Non-scope, the words on screen, who may change it, Order and the trade-off to match (D1 to D10). Q1 to Q5 answered, Q7 and Q8 opened. Grill session 1, G1 to G10.

### Frontmatter, evidence

- Before: evidence: 0.71
- After: evidence: 0.74
