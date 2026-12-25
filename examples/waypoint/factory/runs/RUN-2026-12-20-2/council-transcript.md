---
id: RUN-2026-12-20-2-transcript
type: run
title: Council transcript for the IDEA-002 verdict, calendar sync
status: draft
station: verdict
owner: Sam Rivera
links: [IDEA-002, DEC-002]
sources: [ideas/IDEA-002-guide-calendar-sync.md, research/RES-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/seat-outfitter-owner.md, context/personas/anti-operator-wants-a-back-office.md]
updated: 2026-12-20
graded: none
light: green
---

# Council transcript for the IDEA-002 verdict, calendar sync

The full council for DEC-002, word for word as each member returned it. This is a simulated session: Waypoint, Sam Rivera and every member are invented.

How the members ran. This client could not start sub-agents or headless calls, so the members ran one after another in one context. Each pass was told to set aside every earlier answer and answer only from its own brief, and no round 1 answer was revised after another was written. This council was not independent: one model wrote every answer in sequence, so agreement between members is weaker evidence than separate runs would give.

Written by the chair before round 1, on 20 December 2026: the success criteria and the roster in `decisions/DEC-002-guide-calendar-sync-verdict.md`.

## The shared brief

Every member's round 1 brief was this text, followed by the member's own persona file in full, as it stood on 20 December 2026 (paths under each answer).

```text
You sit on a council as <member>. Answer only as this member, from the file below.

Decision: Should IDEA-002, "Calendar sync to stop guides double-booking trips", go to a PRD now, wait at the verdict station for named evidence, or be dropped? Sam Rivera, product manager at Waypoint, decides.
Options:
  A. Go, busy and free times only: write a PRD now for Waypoint reading the busy and free times in a guide's external calendar feed and blocking them in the guide calendar, tested as the strategy's bet 1.
  B. Go, wider read: write a PRD now that also reads seat counts from outfitters' booking systems, which goes past the strategy's rule of busy and free times only.
  C. Not yet: wait for a cause review of January's double-bookings and for the second cancellation reason's four weeks to end on 8 January, then run the verdict again.
  D. No: drop the idea.
Subject: ideas/IDEA-002-guide-calendar-sync.md, with its research brief research/RES-002-guide-calendar-sync.md. Guides keep their real availability in a calendar outside Waypoint and copy it in by hand, the copy goes stale, and travellers book seats the guide has already sold elsewhere. The idea: Waypoint reads the busy times in a guide's external calendar and blocks them. The research brief calls the evidence mixed: the problem is real and rising, and a read of busy and free times reaches a little over half of recent double-bookings.
Evidence, each in its source's own words:
  1. Weekly rows summed by the chair: bookings 24,975, double_bookings 656, guide_cancellations 921; first four weeks 203 double_bookings in 8,408 bookings, last four weeks 230 in 8,337. [signals/2026-11-30-booking-funnel.csv]
  2. "61 of the 100 began in a place that publishes a feed. Six of those were seat counts on an outfitter's shared departure, which a read of busy and free times would not settle. So 55 began somewhere a read of busy and free times could have caught." [signals/2026-12-14-double-booking-cause-review.md]
  3. "The guide's own calendar (Google, Outlook or Apple) | 31 | yes"; "Another marketplace's calendar | 16 | yes"; "An outfitter's booking system | 14 | yes | 6"; "A phone sale not written into any calendar | 17 | no"; "A website booking tool with no feed, or an email booking | 9 | no"; "A rota or printed sheet | 8 | no"; "Unknown, guide did not answer | 5". [signals/2026-12-14-double-booking-cause-review.md]
  4. "The phone sales are mostly solo guides who take a call on the hill and mean to block the date that evening. Three told us they now write phone bookings into their own calendar straight away." "The rota cases all came from guides who also work shifts at a shop or centre." [signals/2026-12-14-double-booking-cause-review.md]
  5. "One agent did the review, and a second agent checked 20 cases picked at random. They disagreed on two". "This is the most recent 100, from the shoulder season. The ski touring peak may look different, since more of those trips are sold by outfitters." "Too few cancellations have used it to read yet; its four weeks end on 8 January." [signals/2026-12-14-double-booking-cause-review.md]
  6. "Of the traveller tickets, 251 (36%) were about availability, a guide cancellation or a double-booking. That share was 29% in July." [signals/2026-11-24-support-thread-export.md]
  7. "Money refunded for double-bookings in this set: £76, £38, £62, £84, £70, £110, a total of £440, plus £35 in credit." Ticket 48240: "I'm starting to think the calendars on here aren't real. I plan my weekends around these." Ticket 48211: "Booked a similar course on another site the same day, per their reply." Tag counts: "repeat-affected (said it had happened before) | 2". [signals/2026-11-24-support-thread-export.md]
  8. "Of the eight reviews rated 1 or 2, six are about double-bookings or a lost hold." Review 3: "I list on three sites. Waypoint is the only one I have to update by hand. Twice this year I forgot and got double-booked. Please read my calendar." Review 12: "I've stopped trusting the availability shown in the app." [signals/2026-11-26-app-store-reviews.md]
  9. "Real availability lives outside Waypoint | 5 of 6"; "Copies availability by hand into Waypoint | 5 of 6 | Time named: ... 40 minutes a week, ... about six hours a week"; "Would move more trade to Waypoint if it read their calendar | 3 of 6". "So for most of the week I look fully booked on Waypoint when I'm not. I'm losing bookings to protect myself from double-bookings." [signals/2026-11-18-guide-interviews.md]
  10. "Trailhaus pulls from the booking system's calendar feed automatically". "She has considered taking the company off Waypoint for October next year. Waypoint brings about 30% of their bookings." "One came from the tourist office booking six seats on a day Waypoint showed as having seven left." "Calendar sync matters less to him now, "but if I start getting direct clients I'll need it."" [signals/2026-11-18-guide-interviews.md]
  11. "Two of the six had raised a support ticket in the last quarter, so the group leans towards guides who talk to us." [signals/2026-11-18-guide-interviews.md]
  12. Trailhaus: "Two-way. Reads a calendar feed (the standard iCalendar format) from any calendar app every 15 minutes and blocks those times. Writes Trailhaus bookings back to the guide's calendar." SummitSeat: "Help centre says import is "on our roadmap"." "We do not know how well Trailhaus sync works in practice, or how often its 15-minute refresh still lets a double-booking through." [signals/2026-11-20-competitor-pricing.md]
  13. "Double-bookings as a share of bookings, four-week average | 2.8% | below 0.5%". "We are making three bets." "Test: a pilot with 50 guides who list elsewhere too. Stop signal: double-bookings among pilot guides do not fall by at least half in six weeks." [context/strategy.md]
  14. "Reading a guide's calendar means holding data about their other clients. We only read busy and free times, never event titles or attendees". "No changes to the booking or payment flow between 18 December and 6 January". "Nine engineers, two designers, one product manager, three support agents. Any bet needs to fit in that". "Become a booking system for outfitters. No rotas, staff management or accounting. We read their calendar; we do not replace it." [context/strategy.md]
  15. "In the booking funnel it is counted when a guide cancels a booking for the reason "already booked elsewhere", so every double-booking is also a guide cancellation." "Some guides move a double-booked traveller to another date rather than cancel; we assume those are recorded as a cancellation and a new booking". [context/glossary.md]
  16. "No signal or context file says what the law asks of a marketplace that holds a guide's busy times, so the legal side of this finding is unknown". [research/RES-002-guide-calendar-sync.md]

Your file:
<the member file, in full>

Answer in this shape:
Verdict: pass | pass with changes | fail
Option you back: <one of the options>
Why, in your own terms: <two to four lines>
Claims: each labelled [E: source], [I] or [A]
What would make you say no: <one line>
What would change your mind: <one line>
```

The anti-persona's brief added one line: "Would this option make Waypoint more like the tool you want, and so pull it toward people like you, whom it has chosen not to serve? Answer yes, partly or no, and say what in the option does it."

## Round 1

### PER-001

File appended: `context/personas/solo-guide.md`

**Verdict:** pass with changes

**Option you back:** A

**Why, in your own terms:** My phone calendar is the real one and Waypoint is a copy I update on a Sunday night, when I remember. If Waypoint read the busy times from my phone, the clashes that start with a past client's message would stop landing on my name. Read busy and free only: my calendar is full of other people's names and I am not handing those over. Write the PRD now, and do not give me a new place to type phone bookings; I put them in my phone, which is the thing you would be reading.

**Claims:**
- 31 of the 100 recent double-bookings began in a guide's own calendar, and that kind of calendar publishes a feed. [E: signals/2026-12-14-double-booking-cause-review.md]
- The phone sales are mostly solo guides who mean to block the date that evening, and three now write phone bookings into their own calendar straight away. [E: signals/2026-12-14-double-booking-cause-review.md]
- So if guides like me put a phone booking in our own calendar at once, a read catches some of the 17 phone sales too. [I]
- The strategy says reading my calendar means holding data about my other clients, and it reads only busy and free times. [E: context/strategy.md]
- The rota cases all came from guides who also work shifts at a shop or centre, and a rota or printed sheet has no feed. [E: signals/2026-12-14-double-booking-cause-review.md]
- So for a guide who also works a roster, a read covers the phone calendar and not the roster. [I]
- I would connect a read-only feed that never writes back into my calendar. [A]

**What would make you say no:** connecting meant giving Waypoint my event titles or my clients' names.

**What would change your mind:** a read that let clashes through often enough that I still had to copy dates by hand.

### PER-002

File appended: `context/personas/outfitter-booking-manager.md`

**Verdict:** pass with changes

**Option you back:** B

**Why, in your own terms:** Our booking system is the master, and Trailhaus already pulls from its feed, so Waypoint is the one I still do by hand. But a read of busy and free times does not fit a departure with ten boats. When the tourist office takes six seats, the day is not busy; it has four seats left. If Waypoint only knows busy or free, it either shuts the whole day or misses the clash. Read our seat counts, or I am back to typing the shared days.

**Claims:**
- 14 of the 100 recent double-bookings began in an outfitter's booking system, and six of those were seat counts on a shared departure. [E: signals/2026-12-14-double-booking-cause-review.md]
- One clash came from the tourist office booking six seats on a day Waypoint showed as having seven left. [E: signals/2026-11-18-guide-interviews.md]
- Trailhaus pulls from the booking system's calendar feed automatically. [E: signals/2026-11-18-guide-interviews.md]
- The strategy reads only busy and free times. [E: context/strategy.md]
- So reading seat counts would need that rule changed. [I]
- A busy time that closes a whole shared departure would stop us selling the seats still left on it, because the departure is sold seat by seat. [I]
- Most of our shared days are a handful of trips a week, so keeping only those by hand would be bearable. [A]

**What would make you say no:** a read that closes the whole departure every time one seat sells somewhere else.

**What would change your mind:** if my office could choose, departure by departure, whether a busy time closes it, I could live with busy and free times and keep the few shared days by hand.

### PER-003

File appended: `context/personas/new-guide.md`

**Verdict:** pass with changes

**Option you back:** A

**Why, in your own terms:** I sell only on Waypoint, so this is not for me yet. When direct clients come I will need it, so I am not against it. What I need from you this half is a listing form I can finish and money I understand. Keep connecting a calendar optional and out of the listing form, and remember my shop rota is a printed sheet nobody can read.

**Claims:**
- The new guide sells only on Waypoint, and calendar sync matters less to him now, "but if I start getting direct clients I'll need it." [E: signals/2026-11-18-guide-interviews.md]
- The rota cases all came from guides who also work shifts at a shop or centre, and a rota or printed sheet publishes no feed. [E: signals/2026-12-14-double-booking-cause-review.md]
- So a read would not have caught my two near misses with the shop rota. [I]
- The strategy has three bets, and the team is nine engineers and two designers. [E: context/strategy.md]
- So time spent on the read is time the listing and payout work for new guides may wait for. [I]
- Most guides in their first season sell only on Waypoint, as I do. [A]

**What would make you say no:** connecting a calendar became a required step when listing a trip.

**What would change your mind:** if most new guides turned out to sell somewhere else as well from their first season.

### PER-004

File appended: `context/personas/traveller-who-plans-around-the-trip.md`

**Verdict:** pass with changes

**Option you back:** A

**Why, in your own terms:** I want the seat I booked to exist. A read would have stopped about half of the recent clashes, and the other half still land on people like me. So go, but do not tell me the calendar is fixed when it is half fixed, and do something about the phone sales, the biggest group a read misses.

**Claims:**
- Two of the six double-booked travellers in the flagged tickets said it had happened to them before. [E: signals/2026-11-24-support-thread-export.md]
- "I'm starting to think the calendars on here aren't real. I plan my weekends around these." [E: signals/2026-11-24-support-thread-export.md]
- 55 of the 100 recent double-bookings began somewhere a read of busy and free times could have caught. [E: signals/2026-12-14-double-booking-cause-review.md]
- 17 began in a phone sale not written into any calendar. [E: signals/2026-12-14-double-booking-cause-review.md]
- 251 of 702 traveller tickets in October were about availability, a guide cancellation or a double-booking. [E: signals/2026-11-24-support-thread-export.md]
- A guide cancellation means cancelling a confirmed booking for any reason, weather and minimum group size included. [E: context/glossary.md]
- So a read alone will not take that ticket share below the strategy's 15%, because part of it is cancellations a calendar cannot stop. [I]
- If the trip page said "synced" and I was still cancelled on, I would trust it less than I do now. [A]

**What would make you say no:** Waypoint telling travellers the calendar is synced or live when about half of clashes are still possible.

**What would change your mind:** a count showing the read reaches nearly every clash, phone sales included.

### PER-007

File appended: `context/personas/seat-outfitter-owner.md`

**Verdict:** pass with changes

**Option you back:** A

**Why, in your own terms:** Clashes in our busiest month are what put leaving on the table. A read of our booking system's busy times, in place before next October, keeps us listed. I do not need Waypoint to count my seats; I need the office to stop typing. The freeze is about the booking flow, not about writing a PRD, so there is no reason to wait.

**Claims:**
- One outfitter has considered taking the company off Waypoint for October next year, and Waypoint brings about 30% of its bookings. [E: signals/2026-11-18-guide-interviews.md]
- Trailhaus reads a calendar feed from any calendar app every 15 minutes and charges 15% of the fare. [E: signals/2026-11-20-competitor-pricing.md]
- SummitSeat's help centre says import is "on our roadmap". [E: signals/2026-11-20-competitor-pricing.md]
- If SummitSeat ships import first, Waypoint is the only one of the three that does not read a calendar. [I]
- The strategy's goal is that no outfitters with five or more guides stop listing, and it does not track them yet. [E: context/strategy.md]
- The strategy allows no changes to the booking or payment flow between 18 December and 6 January. [E: context/strategy.md]
- Writing a PRD changes nothing in the booking flow, so the freeze does not stop it. [I]
- Seat counts on shared departures are a small part of an outfitter's clashes. [A]

**What would make you say no:** the read reaching outfitters only after October 2027.

**What would change your mind:** a January review showing outfitter clashes are mostly seat counts that a read cannot settle.

### PER-009

File appended: `context/personas/anti-operator-wants-a-back-office.md`

**Would this option make Waypoint more like the tool you want?** Option A: no. A read of busy and free times keeps Waypoint a channel that reads the calendar we already keep; it is the opposite of what I want. Option B: partly. Reading seat counts out of our booking system means Waypoint keeps a live count of our inventory for each departure. That is the first piece of a booking system, and the next ask would be for Waypoint to write bookings back and hold the count itself.

**Verdict:** pass with changes

**Option you back:** A

**Why, in your own terms:** A keeps Waypoint where its strategy puts it. B starts tracking our stock, and I would push it further.

**Claims:**
- The strategy will not make Waypoint a booking system for outfitters: no rotas, staff management or accounting. [E: context/strategy.md]
- Trailhaus already writes its bookings back to the guide's calendar. [E: signals/2026-11-20-competitor-pricing.md]
- An office that gets seat counts read will ask for bookings written back next. [A]
- So B moves the line from reading the outfitter's calendar towards holding it. [I]

**What would make you say no:** a PRD that lists seat counts, write-back into the outfitter's system or guide allocation as scope.

**What would change your mind:** evidence that most outfitter clashes are seat counts, which would make B's case stronger than my pull.

## Round 2

The chair named one real clash with a member on each side: clash 1, between B (PER-002) and A where PER-009 (proto-persona) argues against B. Each member saw the other side's position without its name.

### PER-002, clash 1

Added to the brief: "Another member holds: reading seat counts out of an outfitter's booking system means Waypoint keeps a live count of the outfitter's inventory for each departure, which is the first piece of a booking system the strategy will not become, and goes past busy and free times. Hold, shift or concede. Give one reason."

**Shift.** I do not need Waypoint to hold my count; I need it not to shut my shared days. Read busy and free times only, and let my office choose, departure by departure, whether a busy time closes it. The six seat-count clashes stay mine to type, which is a handful of days, not six hours a week.

### PER-009, clash 1

Added to the brief: "Another member holds: a read of busy and free times that closes a whole shared departure every time one seat sells elsewhere loses the seats still to sell, so the outfitter goes back to typing by hand. Hold, shift or concede. Give one reason."

**Hold.** The answer to that is not to count their seats. Whatever is done about shared departures has to stay a choice the office makes, not a number Waypoint keeps.

## Round 3

The changed option from round 2 went to the one member still apart, PER-009: "Changed option: Waypoint reads busy and free times only, never seat counts; the outfitter's office chooses, for each departure, whether a busy time closes it; shared departures the office leaves open are kept by hand."

### PER-009, clash 1

**Shift.** That keeps the count in the office and the choice with the office. Waypoint reads and the office decides, so it does not pull towards me. It would pull if the choice ever became Waypoint keeping a seat number on the office's behalf.

The chair stopped after round 3. No member was asked about option C or D in a later round: no member backed either, and the chair's case for C is written in the decision, not put to members, because no new evidence or changed option could settle it in a further round.
