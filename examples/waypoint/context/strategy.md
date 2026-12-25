---
id: CTX-002
type: context
title: Waypoint strategy, January to June 2027
status: approved
station: context
owner: Sam Rivera
links: []
sources: [signals/2026-11-30-booking-funnel.csv, signals/2026-11-24-support-thread-export.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, record/metrics/listing-funnel.csv]
evidence: 0.62
updated: 2026-12-01
graded: pass
light: green
---

# Waypoint strategy, January to June 2027

For the next two quarters we make availability on Waypoint true. A traveller who books a seat should get that seat. Growth comes after trust, not before it.

## Where we start

- Double-bookings are 2.6% of bookings over the last 12 weeks, and rising [E: signals/2026-11-30-booking-funnel.csv].
- Availability, cancellations and double-bookings are 36% of traveller support tickets [E: signals/2026-11-24-support-thread-export.md].
- Most guides keep their real availability somewhere else and copy it to us by hand [E: signals/2026-11-18-guide-interviews.md].
- Bookings run at about 9,000 a month outside summer [E: record/metrics/marketplace-monthly.csv].

## Goals

| Goal | Measure | Now | By 30 June 2027 |
|---|---|---|---|
| Availability travellers can trust | Double-bookings as a share of bookings, four-week average | 2.8% | below 0.5% |
| Less support load from availability | Share of traveller tickets about availability, cancellations or double-bookings | 36% | below 15% |
| Keep the outfitters | Outfitters with five or more guides who stop listing | not yet tracked | none |
| Grow on a trusted base | Bookings in June | 8,420 (June 2026) | 10,500 |

Where the "now" figures come from: double-booking share for the last four weeks [E: signals/2026-11-30-booking-funnel.csv], ticket share for October [E: signals/2026-11-24-support-thread-export.md], June 2026 bookings [E: record/metrics/marketplace-monthly.csv].

The June target is 25% above last June. We think about half of that comes from normal growth in guides and half from fewer lost bookings and more trade from guides who stop holding dates back [A]. One guide told us she blocks whole weeks to avoid double-bookings, which hides real availability [E: signals/2026-11-18-guide-interviews.md].

## Bets

We are making three bets. Each has a test and a signal that would make us stop.

1. **Read the guide's own calendar.** If Waypoint reads the calendar a guide already keeps, the copying stops and so do most double-bookings [I]. Five of six guides interviewed copy availability by hand, and two named a competitor's sync as their reason for listing there [E: signals/2026-11-18-guide-interviews.md]. Test: a pilot with 50 guides who list elsewhere too. Stop signal: double-bookings among pilot guides do not fall by at least half in six weeks.
2. **Tell travellers what can stop a trip.** Weather rules, minimum group size and hold expiry are in the terms but not on the trip page [E: signals/2026-11-20-competitor-pricing.md]. Five of the 15 support tickets we reviewed came from a policy the traveller had not seen [E: signals/2026-11-24-support-thread-export.md]. Showing these at the point of booking should cut disputes [I]. Test: show them on trip pages for one region. Stop signal: no fall in policy disputes from that region in eight weeks.
3. **Make money plain for new guides.** New guides do not know when deposits reach them [E: signals/2026-11-18-guide-interviews.md]. A third of guides who start a listing do not finish it [E: record/metrics/listing-funnel.csv]. We assume clearer payout and listing screens raise finished listings [A]. Test: a payout timeline on the guide dashboard and a shorter listing form. Stop signal: finished listings stay below 70% of those started.

## Open questions we are not betting on yet

- **Group bookings.** We get about 15 group requests a week and convert about a quarter of them, mostly through workarounds [E: signals/2026-11-30-group-requests.csv]. Three of six guides want groups and three are cautious, mostly for safety and capacity [E: signals/2026-11-18-guide-interviews.md]. Trailhaus offers private departures [E: signals/2026-11-20-competitor-pricing.md]. We will research it, but it does not get build time until the evidence is clearer [A].
- **Faster or grouped payouts for outfitters.** One outfitter asked for weekly grouped payouts, and SummitSeat offers them [E: signals/2026-11-20-competitor-pricing.md]. One request is not a pattern yet [I].

## Constraints

- **Team.** Nine engineers, two designers, one product manager, three support agents. Any bet needs to fit in that [A].
- **Money rules.** Deposits sit in a client money account until the departure ends. We cannot pay a guide before the trip has run, so "full fare up front" is not open to us without a change of licence [A].
- **Safety.** We check each guide's qualification and insurance at sign-up and every year. That check stays, whatever we change about listing [A].
- **Season.** Ski touring bookings peak from late December to March. No changes to the booking or payment flow between 18 December and 6 January [A].
- **Calendar data.** Reading a guide's calendar means holding data about their other clients. We only read busy and free times, never event titles or attendees [A].

## What we will not do

- Become a booking system for outfitters. No rotas, staff management or accounting. We read their calendar; we do not replace it.
- Cut our commission to compete on price. SummitSeat charges 10%; we stay at 12% and compete on bookings that hold [E: signals/2026-11-20-competitor-pricing.md].
- Add new activity types (such as mountain biking or motorised trips) this half.
- Sell insurance or take on the safety call for a guide. The guide decides whether a trip runs.
- Build dynamic pricing.
