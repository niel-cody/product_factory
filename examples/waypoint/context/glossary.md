---
id: CTX-003
type: context
title: Waypoint glossary
status: in-review
station: context
owner: Sam Rivera
links: []
sources: [signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-30-booking-funnel.csv]
evidence: 0.57
updated: 2026-12-22
graded: pass
light: amber
---

# Waypoint glossary

The words Waypoint uses, and what each one means here. Every skill and every artifact uses these meanings. Where guides or travellers use a different word for the same thing, it is listed under "also heard".

## The trip and its places

| Term | Meaning | Also heard |
|---|---|---|
| Trip | What a guide sells: an activity, a place, a length, a price and a description. A trip has one or more departures. | listing, course, tour |
| Departure | One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point. | date, session, run |
| Private departure | A departure sold to one group only. Not a feature today; guides make a one-off trip to do it. | private day, exclusive |
| Seat | One traveller's place on a departure. A departure has a maximum number of seats set by the guide. | place, space, spot |
| Maximum group size | The most seats a departure can sell. Set by the guide, and can follow a safety ratio, such as one guide to six clients on a glacier. | capacity, ratio |
| Minimum group size | The fewest seats a departure needs to run. Below it, the guide may cancel. Optional. | minimum numbers, min to run |
| Confirmed | Shown on a departure once it has one booking. Does not mean the departure has reached its minimum group size. | guaranteed (wrongly) |

## Booking and money

| Term | Meaning | Also heard |
|---|---|---|
| Booking | One traveller's purchase of one or more seats on a departure, in a single checkout. | reservation, order |
| Hold | A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone. | pencil, reserve |
| Deposit | The part of the fare paid at booking: 25% by default. Waypoint keeps it in a client money account until the departure ends. | down payment |
| Balance | The rest of the fare. Charged 14 days before departure by default. Guides can move the due date on multi-day trips. | final payment |
| Fare | The full price of a seat, set by the guide. Waypoint's commission is 12% of it. | price |
| Commission | Waypoint's 12% share of each fare. Travellers pay no fee on top. | take rate, fee, cut |
| Payout | Money sent to the guide: the fare less commission, three working days after a departure ends, one payout per departure. | transfer, settlement |
| Cancellation policy | One of three presets (flexible, moderate, strict) the guide picks for each trip. Sets the refund when a traveller cancels. | refund policy |
| Weather cancellation | A guide cancelling for weather, conditions or safety, up to the start time. The traveller gets a full refund of what they paid Waypoint. | safety call, conditions call |

## Availability

| Term | Meaning | Also heard |
|---|---|---|
| Guide calendar | The calendar inside Waypoint where a guide opens departures and blocks dates. Today it is set by hand. | Waypoint calendar |
| External calendar | A calendar the guide keeps outside Waypoint: a phone calendar, a spreadsheet, an outfitter's booking system or a resort roster. | my real calendar, the master |
| Block | A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route. | close a date, black out |
| Calendar sync | Waypoint reading a guide's external calendar and blocking the busy times, without the guide copying them. Not built. | import, link my calendar |
| Double-booking | A seat sold on Waypoint for a time the guide had already sold or committed elsewhere. In the booking funnel it is counted when a guide cancels a booking for the reason "already booked elsewhere", so every double-booking is also a guide cancellation. | overbooking |
| Clash | A booking or a held seat on a departure that a busy time from a connected feed overlaps, or, after a guide leaves, a held seat on a departure that still names them, or a booking a checkout under way completes after that departure closed, marked as made after the close (PRD-001 rules 4 and 11, D35). Shown to the guide and, on an outfitter account, the office; after a leaving, to the office alone. A clash is counted as a double-booking only if the guide cancels the booking for the reason "already booked elsewhere". | |
| Guide cancellation | A guide cancelling a confirmed booking for any reason: double-booking, weather, minimum group size not reached, illness. | |

## Safety

| Term | Meaning | Also heard |
|---|---|---|
| Waiver | The digital risk acknowledgement every traveller signs before a departure. The guide sees who has signed. | risk form, disclaimer |
| Qualification | A guiding award that lets a guide lead a given activity, such as a mountain guide or sea kayak leader award. Checked with insurance at sign-up and every year. | ticket, award, certificate |
| Conditions | Weather, snow, sea state and river levels on the day. The guide judges whether a departure is safe to run. | |

## The two sides

| Term | Meaning |
|---|---|
| Guide | A qualified person who lists trips and leads them. May work alone or for an outfitter. |
| Outfitter | A business with two or more guides, listing under one account. May have an office manager who handles bookings. |
| Traveller | A person who books a seat. May book for others: a family, a team or a club. |
| Organiser | A traveller who books for a group of other people. Not a separate account type today. |

## Notes on how the words are used

- Guides call their own calendar "the real one" and treat Waypoint as a copy [E: signals/2026-11-18-guide-interviews.md]. Skills should use "external calendar" for theirs and "guide calendar" for ours.
- Travellers read "confirmed" as "will run", and it does not mean that [E: signals/2026-11-24-support-thread-export.md]. The word is a source of disputes [I].
- In every week of the booking funnel, double-bookings are fewer than guide cancellations, which fits counting them as a subset [E: signals/2026-11-30-booking-funnel.csv]. Some guides move a double-booked traveller to another date rather than cancel; we assume those are recorded as a cancellation and a new booking [A].
- Trailhaus uses "private departure" for group bookings [E: signals/2026-11-20-competitor-pricing.md]. We use the same term so that research and support read the same way [I].

## Change log

Metadata, not claims: these lines carry no labels and do not count towards the evidence share.

- 2026-12-21: PRD-001's grill session 2, RUN-2026-12-20-25, on Sam Rivera's yes: a new Clash row takes rule 4's meaning, and "clash" leaves the Double-booking row's heard words (PRD-001 D28); the Block row gains a busy time's close as a second sense, each lifted only by its own route (PRD-001 D29). Status in-review, graded none, until the fresh grade.
- 2026-12-21: this change log added in RUN-2026-12-21-11, after the grade in RUN-2026-12-21-9 found session 2's changes had none; on Sam Rivera's change to R7-35, which put the drafter's lines oldest first.
- 2026-12-21: the Block row's hand mark names the office too, on an outfitter account, as PRD-001 rule 13 and row 10 of who may change it let the office close an outfitter departure by hand; drafted in RUN-2026-12-21-11 after the grade in RUN-2026-12-21-9, applied in Sam Rivera's words, Sam Rivera's change to R8-3.
- 2026-12-21: the Maximum group size row says the maximum "can follow" a safety ratio, and the Outfitter row says an outfitter "may have" an office manager, in place of "often", which no source in the workspace sizes; drafted in RUN-2026-12-21-14 after the hedge check, on Sam Rivera's yes.
- 2026-12-21: the Clash row names a booking a checkout under way completes after a guide's leaving closed its departure, marked as made after the close (PRD-001 D35); PRD-001's grill session 4, RUN-2026-12-21-15, on Sam Rivera's yes.
- 2026-12-22: the line of 2026-12-21 from PRD-001's grill session 4 reads as applied, on Sam Rivera's yes to S4-44; RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2, finding 5, on Sam Rivera's yes.
- 2026-12-22: the lines of RUN-2026-12-21-11 on this change log and on the Block row say each went in on Sam Rivera's change, R7-35 in Sam Rivera's order and R8-3 in Sam Rivera's words; RUN-2026-12-22-6, the sweep of change log wording after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
