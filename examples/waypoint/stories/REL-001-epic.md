---
id: REL-001-epic
type: release
title: Read solo guides' calendars to halve double-bookings
status: draft
station: stories
owner: Sam Rivera
links: [PRD-002, DEC-009, DEC-058, DEC-062]
sources: [signals/2027-04-05-release-1-parent-item.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-04-02-five-guides-try-the-prototype.md]
updated: 2027-04-06
graded: pass
light: green
---

# Read solo guides' calendars to halve double-bookings

**What.** Waypoint reads the busy times in a solo guide's own calendar and closes the departures they overlap. The date opens again when the time clears. [Spec: PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md)

**Why.** Guides copy their real calendar into Waypoint by hand, and the copy falls behind. The 50 pilot guides had 43 double-bookings on 1,240 bookings in 12 weeks ([booking data](../signals/2027-02-26-pilot-guides-booking-data.csv)). Left alone, travellers go on being cancelled on.

**Who it is for.** Solo guides who also sell elsewhere. Not for: outfitters, who wait for a later release.

**Done when**

- [x] At least three of five solo guides connect the prototype without help ([four did](../signals/2027-04-02-five-guides-try-the-prototype.md))
- [ ] 50 invited guides can connect, by 12 May 2027
- [ ] 40 or more of the 50 are still connected at week six
- [ ] Double-bookings across all 50, connected or not, are at 1.75 per 100 or lower over six weeks, from 3.5
- [ ] Open departure days across all 50 have not fallen (how far is too far: due 30 April)
- [ ] Sam Rivera has decided whether sync goes on, by 14 July 2027

**Decisions**

- 18 March 2027: a new or moved departure waits for the next read, which keeps the build inside its date ([PRD-002 D11](../prds/PRD-002-calendar-sync-for-solo-guides.md))
- 10 March 2027: reading goes on after the pilot until Sam Rivera decides ([DEC-062](../decisions/DEC-062-sync-goes-on-until-14-july.md))
- 8 March 2027: solo guides only ([DEC-058](../decisions/DEC-058-release-1-is-solo-guides-only.md))
- 20 December 2026: the pilot starts by 12 May or the bet goes back to the verdict ([DEC-009](../decisions/DEC-009-pilot-starts-by-12-may.md))

<details><summary>History: the description before 6 April 2027</summary>

CAL phase 1 - guide calendar sync MVP (rel 1)

UPDATE 24/3 all approved, build under way!!

Real-time availability sync for all guides and outfitters so nobody gets double-booked again.

~~Scope: solo guides, outfitters, leavers~~ 8/3: solo only now, outfitters = phase 2. See PRD-001 for the detail

Pilot w/ 40 guides, 6 wks

22/3 new departures get checked straight away - NO, dropped, too many days. next read picks it up

DoD
- [x] stories written
- [x] connect screen
- [ ] 026 027 028 029 030 031 done
- [x] guides can connect on their own (4 of 5 did!)
- [x] fewer double-bookings (027 is the one that does this)
- [ ] release notes

in progress, on track. next update friday

</details>
