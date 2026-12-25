---
id: RUN-2027-03-19-1
type: run
title: Build the PRD-002 prototype
status: draft
station: prototype
owner: Sam Rivera
links: [PRD-002, PRD-002-grill, MOD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, context/personas/solo-guide.md]
updated: 2027-03-19
graded: none
light: green
---

# Build the PRD-002 prototype

## Asked

Build a clickable prototype of PRD-002 for a solo guide's phone, showing every rule a person can see in 12 to 20 screens.

## Plan

The task that started this run says Sam Rivera confirms the plan if it covers every visible rule in 12 to 20 screens and says why any rule has none. This one does, so the run did not stop. No wording was given, so none is quoted.

| # | Flow | State | Shows |
|---|---|---|---|
| 1.1 | Connect a calendar | first use | Rules 1 and 2: connecting is optional, and starts in the guide calendar |
| 1.2 | Connect a calendar | normal: paste the link | Rules 2 and 4: paste a link, after reading what Waypoint keeps |
| 1.3 | Connect a calendar | refused: link cannot be read | Rule 3: refused at once, with the reason, and nothing saved |
| 1.4 | Connect a calendar | empty: no busy times found | Rules 2, 6 and 18: connected and read, with nothing in it |
| 1.5 | Connect a calendar | success: the first read closes departures | Rules 5, 9 to 12, 18 and 21: busy times close what they overlap, and only that |
| 2.1 | Decide on clashes | normal: one message lists every new clash | Rule 25: one message a read, and never the busy times |
| 2.2 | Decide on clashes | normal: three clashes to decide | Rules 12, 13, 14 and 24: each departure beside its busy time, and the guide decides |
| 2.3 | Decide on clashes | waiting: marked, opens at the next read | Rule 24: the entry is ignored for this departure, and the next read reopens it |
| 2.4 | Decide on clashes | edge: a marked time has changed | Rule 24: a changed time counts again, and the guide is asked |
| 3.1 | Run the guide calendar | refused: reopen while busy | Rule 15: nobody can reopen it while a calendar shows the time as busy |
| 3.2 | Run the guide calendar | normal: a time clears and its departure opens | Rule 16: opens by itself, unless the guide also closed it by hand |
| 3.3 | Run the guide calendar | waiting: a changed start time, before the next read | Rule 28: the next read closes or reopens a changed departure |
| 4.1 | Look after connected calendars | normal: two calendars, both read | Rules 2, 6, 8 and 18: when each was last read, and never its link |
| 4.2 | Look after connected calendars | partial: one calendar cannot be read | Rules 17 and 18: the failed try shows, and closed departures stay closed |
| 4.3 | Look after connected calendars | stale: not read for 24 hours | Rule 19: one message once a calendar has not been read for 24 hours |
| 4.4 | Look after connected calendars | undo: what reopens, before removing | Rules 15, 20 and 26: every departure that will reopen, with a way to close it or keep the calendar |
| 4.5 | Look after connected calendars | success: removed, and departures reopened | Rule 20: what only that calendar closed opens at once |
| 5.1 | Add a second guide | edge: a second guide stops sync | Rule 27: a plain warning, the list, and a way back |
| 6.1 | Support looks at the account | refused: only the guide can remove a calendar | Who may change it, rows 1 and 3: what support sees, and the refusal |
| 7.1 | A traveller looks at the trip | normal: closed is closed | Rule 22: closed by a busy time looks exactly like closed by hand |

## Rules with no screen of their own

- **Rule 1, the listing form.** It never asks for a calendar, so it does not change.
- **Rule 2, guides who are not invited.** They see no offer (Q-P1).
- **Rule 7, deleting ended busy times.** Nothing on a screen changes when it happens. The connect screen promises it.
- **Rule 14, holding a seat after the close.** It works as after a close by hand today, so it has no new screen.
- **Rules 23 and 29, the pilot count and closing times.** The guide never sees them, beyond the words on the connect screen.
- **The wait while the first read runs.** Its words are in Q-P2.
- **Order 4, the 14 days' notice if sync stops.** It comes only after the July decision, and the PRD gives no words for it.

## Changed on the way

The first screens were built to PRD-002 as updated 2027-03-10. It changed on 2027-03-18, so the plan and screens were redone for rules 4, 15, 24, 25 and 28.
