# Gap scan, 6 April 2027

**Answer:** no new problem passes the test. Two old ones do, both on hold since 4 December: travellers learn too late what can stop a trip, and a third of the listings guides started in 12 weeks were not finished by the end.
Window: 8 October 2026 to 6 April 2027 (180 days, first scan). Next scan: 2027-07-06.

## Already known

| Idea or theme | State | New evidence in this scan |
|---|---|---|
| IDEA-001, private departures | Not yet | One outfitter lost over it: `signals/2027-04-05-guides-joined-and-left.csv`, D-14 |
| IDEA-002, calendar sync | Go, in build | See `evidence-IDEA-002.md` |
| Five themes held at intake | Held since 4 December 2026, RUN-2026-12-04-1 | Tested below |
| Killed ideas | None | |
| Strategy: constraints and what we will not do | Read on 2027-04-06, `context/strategy.md` | The licence constraint rules out one candidate below, full fare up front |

## Candidates

| Candidate | Closest match | Items: link, date, strength | Different people? | Ending | Review date |
|---|---|---|---|---|---|
| Travellers learn too late what can stop a trip | Held theme; strategy bet 2 | Ticket 48359, 2026-11-10, 2, old. Review 20, 2026-10-09, 2, old | Yes: the review came a month before the ticket, about a different trip | raised | 2027-05-06 |
| Guides start a listing and do not finish it | Held theme, with money; strategy bet 3 | `record/metrics/listing-funnel.csv`, 1,103 of 1,691 finished, to 2026-11-29, 4, old. Interview 4, gave up once, 2026-11-18, 2, old | Yes: 588 unfinished listings are not one guide, though interview 4 may be one of those counted, and did finish later. Review 5 may be interview 4, so not counted | raised | 2027-05-06 |
| Outfitters want one weekly payment | Held theme; on the release 1 board | D-09, lost, 2027-01-29, 1. Interview 6, 2026-11-18, 2, old | Cannot tell: may be the same outfitter | monitored: the support lead can say | 2027-05-06 |
| Full fare up front | Held theme | D-18, lost, 2027-03-03, 1. Interview 2, 2026-11-18, 1, old. Review 13, 2026-11-03, 1, old | Cannot tell | declined: the strategy's licence constraint rules it out | 2027-10-06 |
| Slow answers to guides who are joining | None | D-12, lost after nine days, 2027-02-05; D-13 and D-21, won on quick help, 2027-02-09 and 03-15; 3 together | One kind of source | monitored: needs support's reply times | 2027-05-06 |
| Safety paperwork in one place | Held theme | Four of six interviews, 2026-11-18, 3, old. Ticket 48426, 2026-11-15, 2, old | A different problem: the traveller asked what we check | monitored: needs a guide ticket count | 2027-07-06 |
| One message to every booked traveller | Held theme | Interview 2, 2026-11-18, 2, old | One voice | declined: a second guide would reopen it | 2027-07-06 |
| Difficulty words differ between trips | Held theme | Review 11, 2026-11-08, 1, old | One voice | declined: a second source would reopen it | 2027-07-06 |

## Raised

**Travellers learn too late what can stop a trip.** Baseline: a held theme and bet 2, no idea file. Confidence: medium; one fresh ticket would raise it. For `feedback-to-idea`: ticket 48359, review 20 and the held rows.

**Guides start a listing and do not finish it.** Baseline: a held theme and bet 3, no idea file. Confidence: medium, low on why; five guides who stopped would tell us. For `feedback-to-idea`: the listing funnel and interview 4.

**Both:** trade-off, Sam Rivera's time during the build. Check date: 2027-05-06, whether an idea exists, or a reason it does not.

## Sources

Not reached: tickets, reviews and listing counts after November 2026, not exported; the public web, because Waypoint is invented.

## Files in the window

| File | How it was used |
|---|---|
| `signals/2026-11-18-guide-interviews.md` | Five candidates |
| `signals/2026-11-20-competitor-pricing.md`, `signals/2027-04-05-competitor-pages.md` | Background; no candidate rests on them |
| `signals/2026-11-24-support-thread-export.md` | Trip rules, safety |
| `signals/2026-11-26-app-store-reviews.md` | Trip rules, full fare, difficulty words |
| `signals/2026-11-30-booking-funnel.csv`, both cause reviews, `signals/2027-02-26-pilot-guides-booking-data.csv`, `signals/2027-04-02-five-guides-try-the-prototype.md` | IDEA-002 |
| `signals/2026-11-30-group-requests.csv` | IDEA-001; nothing new |
| `signals/2027-04-05-guides-joined-and-left.csv` and its note | IDEA-001, IDEA-002, payments, slow answers |
| `signals/2027-04-05-release-1-parent-item.md` | The payout item on the board |
| Two adviser notes and four engineering notes, 25 February to 24 March 2027 | Nothing on this: about how to build |
| `record/metrics/listing-funnel.csv` | Unfinished listings |
| `record/metrics/marketplace-monthly.csv` | Nothing on this: totals only |
