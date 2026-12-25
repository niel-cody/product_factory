---
id: RUN-2026-12-20-1-lenses
type: run
title: Outline and lens returns for RES-002
status: draft
station: research
owner: Sam Rivera
links: [IDEA-002, RES-002]
sources: [ideas/IDEA-002-guide-calendar-sync.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/product-brief.md, context/personas/README.md]
updated: 2026-12-20
graded: none
light: green
---

# Outline and lens returns for RES-002

The working record of research-brief steps 2 to 4. The brief of record is `research/RES-002-guide-calendar-sync.md`. The lenses ran one after another in one session, because this client cannot start sub-agents. Each return was finished before the next lens started.

## Outline

- Question: how much of Waypoint's double-booking would stop if Waypoint read the busy and free times in a guide's external calendar, and what stands in the way?
- Reader: Sam Rivera, owner of IDEA-002.
- Decision it feeds: the Go, Not yet or No on IDEA-002 at the verdict station, and the shape of the first test.
- Prior work: `research/` is empty. DEC-001 is a verdict on IDEA-001, a different problem.
- Lenses: User, Evidence, Sceptic, Money, Rules. Rules replaces Precedent, because the idea touches personal data (the strategy says reading a calendar means holding data about a guide's other clients), and the only precedent in the workspace is the competitor summary, which Money and Sceptic read anyway.
- Where each looks: User in the interviews, tickets and reviews; Evidence in the booking funnel, the ticket counts, the cause review and the monthly metrics; Sceptic in the cause review's no-feed cases, the sampling notes and the competitor gaps; Money in refunds, booking value, the outfitter at risk and competitor prices; Rules in the strategy's constraints and the cause review's method.
- Enough: each lens has three to five points from workspace files with dates, and the cause review of 14 December is read in full, since it postdates IDEA-002.
- Web: not searched. This session reads the workspace only, and Waypoint and its competitors are invented, so every external lens rests on workspace sources.
- The vertical starter named in `.factory/config.yaml`, marketplaces, has no files in this install, so there is no `risks.md` to read.

## User lens

1. Position. Guides treat their own calendar as the real one and Waypoint as a copy they type by hand, and the copy slips when they are busy. Travellers who are hit stop trusting the calendar and start checking with the guide first.
2. Evidence.
   - Five of six guides keep real availability outside Waypoint and copy it in by hand; one spends about 40 minutes on Sunday evenings, an office manager about six hours a week. `signals/2026-11-18-guide-interviews.md`, 9 to 17 November 2026.
   - One guide blocks whole weeks until her roster is out: "I'm losing bookings to protect myself from double-bookings." Same file.
   - Three of six said directly they would move more trade if Waypoint read their calendar. Same file.
   - Two of six double-booked travellers in the flagged tickets said it had happened before; one will check with the guide by text before booking. `signals/2026-11-24-support-thread-export.md`, 1 to 23 November 2026.
   - Review 3 from a guide: "Twice this year I forgot and got double-booked. Please read my calendar." `signals/2026-11-26-app-store-reviews.md`, 22 November 2026.
3. Only this lens. The guide's cost is to reputation as much as money: a cancelled client remembers "the guide who cancelled", and one guide's one-star review landed on their own profile (interviews; review 18).
4. Not found. Any guide's own estimate of how many of their double-bookings a read would have stopped.
5. Web searched: no.

## Evidence lens

1. Position. Double-bookings are measured at 2.6% of bookings and rising, and are about seven in ten guide cancellations. The one measure of cause says a read of busy and free times could have caught 55 of the last 100, a majority but well short of all.
2. Evidence.
   - 656 of 24,975 bookings, 12 weeks to 29 November; 203 of 8,408 in the first four weeks, 230 of 8,337 in the last four. `signals/2026-11-30-booking-funnel.csv`, to 29 November 2026.
   - 656 of 921 guide cancellations. Same file.
   - 251 of 702 traveller tickets in October, 36%; 29% in July. `signals/2026-11-24-support-thread-export.md`.
   - Of the 100 most recent double-booking tickets, 61 began where a feed exists, six of them seat counts on a shared departure, so 55 a read could have caught; 34 began where no feed exists; five unknown. `signals/2026-12-14-double-booking-cause-review.md`, 14 December 2026.
   - Removing 55% would take 2.8% to about 1.2%, against the strategy's goal of below 0.5% by 30 June 2027 (`context/strategy.md`). Arithmetic, not a measure.
3. Only this lens. The funnel counts a double-booking only when the guide cancels for "already booked elsewhere" (`context/glossary.md`). A second reason went live on 11 December and cannot be read until 8 January (cause review).
4. Not found. The rate split by guide type or channel; any measure of how often a 15-minute refresh lets a sale through.
5. Web searched: no.

## Sceptic lens

1. Position. A read fixes the cases guides talk about, not all the cases the data shows. Forty-five of the last 100 would not have been caught, the sample is from the quiet season, and the claims that sync works elsewhere cannot be checked.
2. Evidence.
   - 34 of 100 began with no feed: 17 phone sales, nine website tools or email bookings, eight rotas or printed sheets; six were seat counts; five unknown. Cause review, 14 December 2026.
   - The 100 are from the shoulder season, and the peak may look different; one agent reviewed, a second checked 20 and disagreed on two. Same file.
   - One guide's resort roster app cannot export. Interviews, November 2026.
   - Nine of 30 invited guides replied, and two of the six interviewed had raised a ticket, so the group leans to guides who talk to Waypoint. Interviews.
   - The competitor's 15-minute read is described from its public pages, which this session cannot open. `signals/2026-11-20-competitor-pricing.md`, 20 November 2026.
3. Only this lens. The strategy's pilot stop signal is a fall of at least half in six weeks (`context/strategy.md`), just under the 55% ceiling, so a pilot could miss it while the read works as designed.
4. Not found. Any failure case of calendar sync in this market; whether guides would connect a feed at all.
5. Web searched: no.

## Money lens

1. Position. The money at stake is lost bookings and outfitters weighing whether to list, far more than refunds. The cost to build and run a read is not in the workspace.
2. Evidence.
   - Refunds on the six flagged double-bookings: £440, plus £35 credit. Support export, November 2026.
   - November's average booking value was £214 (`record/metrics/marketplace-monthly.csv`); 656 double-bookings at that value is about £140,000 of bookings in 12 weeks, about £16,800 of commission at 12%. Arithmetic and an upper bound, since some travellers rebooked.
   - An outfitter that gets about 30% of its bookings from Waypoint has considered leaving for October next year. Interviews.
   - Its office manager spends about six hours a week copying, and Trailhaus reads its booking system's feed on its own. Interviews.
   - Trailhaus charges 15% and syncs; SummitSeat charges 10% and says import is "on our roadmap". Competitor summary, unverified.
3. Only this lens. Two guides named Trailhaus's sync while it charges three points more than Waypoint, a hint that sync is worth more to them than a few points of commission. Rests on unverified pages.
4. Not found. Build and running cost; the bookings hidden by guides who block whole weeks; the count of outfitters with five or more guides (the strategy says not yet tracked).
5. Web searched: no.

## Rules lens

1. Position. The strategy already limits the read to busy and free times, never event titles or attendees, because reading a calendar means holding data about a guide's other clients. The workspace holds no legal or regulator source on what holding those times requires, and the booking flow is frozen until 6 January.
2. Evidence.
   - The calendar data constraint. `context/strategy.md`, 1 December 2026.
   - No changes to the booking or payment flow between 18 December and 6 January. Same file.
   - A feed is "an iCal link or the like" that a guide can copy, so the guide hands Waypoint the link. Cause review method.
3. Only this lens. Reading seat counts from an outfitter's system, which six of the 100 cases would need, goes past busy and free times, so it would need the data rule changed.
4. Not found. Data protection law, regulator guidance and the calendar providers' terms; no vertical `risks.md`.
5. Web searched: no.

## The clash map

- Clash 1. User: a read is "the whole thing". Evidence and Sceptic: 55 of 100. The cause review (reliability 1) outweighs six interviews (reliability 3). Settling question: in the ski touring peak, what share of double-bookings began somewhere a read of busy and free times would catch?
- Clash 2. Money: a competitor's sync shows it works and keeps outfitters. Sceptic: those claims are unverified and the leak is unknown. Neither side is strong. Settling question: for the guides who list on Trailhaus too, how often did its sync let a double-booking through?
- Strongest evidence: the booking funnel and the cause review. Weakest: the competitor summary.
- Agreement: double-bookings are real, rising and begin with a sale Waypoint could not see.
- Blind spot: delivery. No lens covered feed reliability, refresh, breakage, how many guides would connect, or cost.
- The one question that would settle the biggest clash: clash 1's question.
