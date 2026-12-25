---
id: IDEA-002
type: idea
title: Calendar sync to stop guides double-booking trips
status: draft
station: signal
owner: Sam Rivera
links: [IDEA-001, CTX-002, RES-002, DEC-002, PRD-001, PRD-002, DEC-058]
sources: [signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, context/strategy.md, context/glossary.md, context/personas/README.md]
evidence: 0.71
updated: 2027-03-09
graded: pass
light: green
---

# Calendar sync to stop guides double-booking trips

## Problem

Guides keep their real availability in a calendar outside Waypoint and copy it in by hand, so the guide calendar on Waypoint goes stale and travellers book seats the guide has already sold or committed elsewhere. [E: signals/2026-11-18-guide-interviews.md] Five of six guides interviewed copy availability into Waypoint by hand, and between them they named 12 double-bookings or closed departures sold in six months. [E: signals/2026-11-18-guide-interviews.md] Every one started as a seat sold or a day committed somewhere else first, because the notes trace each incident to a phone booking, another site, a roster change or a spreadsheet that Waypoint did not see. [I]

"Every one of the five was a seat that was sold somewhere else first. Not one was a Waypoint fault as such. But Waypoint is the only place where it keeps happening, because it's the only place I have to type." (outfitter office manager) [E: signals/2026-11-18-guide-interviews.md]

The cost lands on four things:

- Bookings: double-bookings were 656 of 24,975 bookings in the 12 weeks to 29 November, 2.6%, rising from 2.4% in the first four weeks to 2.8% in the last four. [E: signals/2026-11-30-booking-funnel.csv]
- Money: six of the 15 tickets flagged for product review were double-bookings, with £440 refunded and £35 given in credit. [E: signals/2026-11-24-support-thread-export.md]
- Trust: two of those six travellers said it had happened to them before. [E: signals/2026-11-24-support-thread-export.md] One review says "I've stopped trusting the availability shown in the app." [E: signals/2026-11-26-app-store-reviews.md]
- Guide time and supply: one guide blocks whole weeks to stay safe, "I'm losing bookings to protect myself from double-bookings." [E: signals/2026-11-18-guide-interviews.md] One outfitter that gets about 30% of its bookings from Waypoint has considered leaving for its busiest month. [E: signals/2026-11-18-guide-interviews.md]

The request beneath it: guides ask Waypoint to "read my calendar". [E: signals/2026-11-26-app-store-reviews.md] One level down, the problem is that the guide calendar is a hand-typed copy of the real one, and the copy drifts. [I] Guides call their own calendar "the real one" and treat every site as a copy. [E: context/glossary.md]

## Who it affects

- The solo guide whose real calendar lives elsewhere (PER-001): solo guides sell the same days on Waypoint, another site and to past clients by phone. [E: signals/2026-11-18-guide-interviews.md]
- The outfitter's booking manager (PER-002): one office manager keeps the company's own booking system as the master and types it into Waypoint by hand. [E: signals/2026-11-18-guide-interviews.md]
- The outfitter owner who decides where to list (PER-007): that outfitter has considered taking the company off Waypoint for its busiest month. [E: signals/2026-11-18-guide-interviews.md]
- The traveller who plans around the trip (PER-004): one double-booked traveller plans weekends around these trips, and another lost an anniversary present. [E: signals/2026-11-24-support-thread-export.md]
- Less so the new guide in a first season (PER-003), for now: Waypoint is their only booking channel, and the only other calendar is a shop rota, which caused two near misses when their shift changed after a date was open. [E: signals/2026-11-18-guide-interviews.md] The new guide interviewed said he will need sync once direct clients arrive. [E: signals/2026-11-18-guide-interviews.md]

On this idea a council should count PER-001 and PER-002 as one voice, because the panel README records that they agree on four of five calibration questions, all about the calendar. [E: context/personas/README.md]

## Hypothesis

If Waypoint reads the busy times in a guide's external calendar and blocks them in the guide calendar, guides stop copying availability by hand and most double-bookings stop, because guides name this themselves and each incident began with a seat sold where Waypoint could not see it. [I] Reading busy and free times only, never event titles or attendees, is a constraint the strategy has already set. [E: context/strategy.md] A competitor reads a guide's calendar feed every 15 minutes today, so the capability is known to work in this market. [E: signals/2026-11-20-competitor-pricing.md] How many double-bookings a 15-minute refresh still lets through is unknown. [E: signals/2026-11-20-competitor-pricing.md]

## Success metric

| Measure | Baseline | Where to measure |
|---|---|---|
| Double-bookings as a share of bookings, four-week average | 2.8% in the four weeks to 29 November [E: signals/2026-11-30-booking-funnel.csv] | Booking funnel, `double_bookings` over `bookings` |
| Share of traveller tickets about availability, guide cancellations or double-bookings | 36% in October, 251 of 702 [E: signals/2026-11-24-support-thread-export.md] | Support inbox tags, monthly |
| Hours a week guides spend copying availability into Waypoint | Baseline unknown: measure in a pilot by asking guides before and after [A] | Pilot guide survey |

The strategy's goal is below 0.5% double-bookings and below 15% of traveller tickets by 30 June 2027. [E: context/strategy.md] The ticket share is wider than double-booking alone, because it also counts weather and minimum group size cancellations. [E: signals/2026-11-24-support-thread-export.md]

## Evidence

[Research brief RES-002](../research/RES-002-guide-calendar-sync.md), 20 December 2026: mixed on the hypothesis, medium confidence.

| Date | Source | Quote or figure | Idea strength after |
|---|---|---|---|
| 2026-11-18 | signals/2026-11-18-guide-interviews.md | 5 of 6 guides keep real availability outside Waypoint and copy it in by hand; 12 incidents named in six months; the theme came up unprompted in five interviews. [E: signals/2026-11-18-guide-interviews.md] | 3 |
| 2026-11-18 | signals/2026-11-18-guide-interviews.md | "If Waypoint read my calendar I'd move most of my business to you. That's the whole thing." (solo climbing guide) [E: signals/2026-11-18-guide-interviews.md] | 3 |
| 2026-11-18 | signals/2026-11-18-guide-interviews.md | "We had 16 people turn up for 10 boats. Two families had to go home. One of them was a Waypoint booking, and they were right to be angry." (kayak outfitter owner) [E: signals/2026-11-18-guide-interviews.md] | 3 |
| 2026-11-20 | signals/2026-11-20-competitor-pricing.md | Trailhaus reads a guide's calendar feed every 15 minutes and blocks those times; Waypoint has no sync; SummitSeat says import is "on our roadmap". [E: signals/2026-11-20-competitor-pricing.md] | 3 |
| 2026-11-24 | signals/2026-11-24-support-thread-export.md | 6 of 15 flagged tickets are double-bookings (48211, 48240, 48318, 48390, 48451, 48502); £440 refunded. "I'm starting to think the calendars on here aren't real." (ticket 48240) [E: signals/2026-11-24-support-thread-export.md] | 4 |
| 2026-11-26 | signals/2026-11-26-app-store-reviews.md | "I list on three sites. Waypoint is the only one I have to update by hand. Twice this year I forgot and got double-booked. Please read my calendar." (guide, review 3) [E: signals/2026-11-26-app-store-reviews.md] | 4 |
| 2026-11-26 | signals/2026-11-26-app-store-reviews.md | Five reviews describe a double-booking or a guide cancelling a booked seat (1, 3, 7, 12, 18); six of the eight reviews rated 1 or 2 are about double-bookings or a lost hold. [E: signals/2026-11-26-app-store-reviews.md] | 4 |
| 2026-11-30 | signals/2026-11-30-booking-funnel.csv | 656 double-bookings in 24,975 bookings over 12 weeks (all rows, 7 September to 23 November); 656 of 921 guide cancellations, about seven in ten. [E: signals/2026-11-30-booking-funnel.csv] | 4 |

Strength 4, a pattern, because interviews, tickets, reviews and the funnel are sources of different kinds and agree. [I] One traveller booked a similar course elsewhere the same day, which is a single case of a lost booking, not yet the evidence of leaving that strength 5 needs. [E: signals/2026-11-24-support-thread-export.md]


## Related ideas

- IDEA-001, private departures for groups, is a different problem and is not merged, because an organiser cannot book a whole group as one whatever the calendar says. [I]
- Trip rules shown before booking (weather, minimum group size, hold expiry) is held in the corrected triage table of RUN-2026-12-04-1, not yet an idea, and is kept apart because its cause is a rule the traveller was not shown, not a stale calendar, though it shares the symptom of a guide cancelling a booked seat. [I]

## Open questions

- Can Waypoint read every kind of external calendar guides use? One guide's resort roster app cannot export, so a feed may not reach it. [E: signals/2026-11-18-guide-interviews.md]
- Do outfitters' booking systems all publish a calendar feed Waypoint could read? [A]
- Do guides want Waypoint bookings written back into their own calendar, or is reading enough? [A]
- How many active guides list on another site as well? Six interviews do not measure it, and the notes say the group leans towards guides who talk to Waypoint, so five of six may overstate the share. [E: signals/2026-11-18-guide-interviews.md]
- The funnel counts a double-booking only when a guide cancels for "already booked elsewhere", and the glossary's belief that a moved traveller is recorded as a cancellation is unchecked, so 2.6% may understate. [E: context/glossary.md]
- The 15 tickets were chosen for product review, so six of 15 is a share of a sample, not a rate. [E: signals/2026-11-24-support-thread-export.md]
- Do travellers hit by a double-booking book again less often? Not yet checked against bookings by traveller. [A]

## The call

This is a new problem, because `ideas/` was empty when the sweep ran and no earlier triage table existed. [I]

- **Baseline:** before this intake, no idea and no sources; after it, five signal files and strength 4, counted from the evidence table above. [I] Double-bookings are 2.8% of bookings over the last four weeks. [E: signals/2026-11-30-booking-funnel.csv]
- **Trade-off:** hold expiry and departures closed on a spreadsheet but left open on Waypoint look alike in the signals, and a reader of this idea does not see hold expiry, because Sam Rivera held it with the trip rules theme. [I]
- **Confidence:** high (0.8) that the problem is real and is one problem, because four kinds of source agree and every named incident began outside Waypoint. [I] It would fall if most double-bookings turned out to come from Waypoint's own rules rather than outside sales. [I]
- **Check date:** 2027-01-02, when `check-factory` asks whether this idea was later merged as a duplicate or retired as noise. [I]

## Change log

- 2026-12-04: reworked in RUN-2026-12-04-1 after the grade in RUN-2026-12-03-1. The new guide's line now names the shop rota and its two near misses; persona citations replaced by the signals that hold each claim; the calibration line cites the panel README; reasoning folded into each inference; three caveats on the sample and the funnel count stated. Sam Rivera's answer is in RUN-2026-12-04-1.
- 2026-12-20: verdict added in RUN-2026-12-20-2. Groomed against station 1's bar first, and no field needed changing. DEC-002 added to `links` and a Verdict section added at the end; nothing above it was rewritten.
- 2026-12-20: Verdict section's last line updated when Sam Rivera signed DEC-002.
- 2026-12-20: PRD-001 added to `links` in RUN-2026-12-20-3, when write-prd drafted the PRD. No claim changed.
- 2026-12-20: maintenance, no new evidence. The 2026-12-04 change log line no longer cites the run's input file as evidence, and sources no longer list it; no claim rested on it.
- 2026-12-21: wording only, in RUN-2026-12-21-1. Who it affects, the PER-003 line: the persona is a composite whose file states no pronoun, so it is now they; the sentence on sync now names the new guide interviewed, whose pronoun the interview notes state. No claim or label changed.
- 2027-03-08: PRD-002 added to `links` in RUN-2027-03-08-1, when write-prd drafted the solo guides release. No claim changed.
- 2027-03-09: DEC-058 added to `links`, in RUN-2027-03-08-1. No claim changed.

## Verdict

Go, confidence medium (0.55), 2026-12-20. Decision: [DEC-002](../decisions/DEC-002-guide-calendar-sync-verdict.md).
Scope the PRD to a read of busy and free times only, sized to the double-bookings a read can reach, with the outfitter's office choosing which departures a busy time closes.
Turns to Not yet if the cause review of the 100 most recent double-booking tickets opened in January 2027 shows fewer than 50 of 100 began somewhere a read of busy and free times could have caught, by 2027-02-26 (the January reach line).
Signed off by Sam Rivera on 2026-12-20: Go with changes, as DEC-002 sets them out.
