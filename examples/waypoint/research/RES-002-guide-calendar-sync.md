---
id: RES-002
type: research
title: Why guides double-book and what stops it
status: draft
station: research
owner: Sam Rivera
links: [IDEA-002, CTX-002]
sources: [signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, ideas/IDEA-002-guide-calendar-sync.md]
evidence: 0.60
updated: 2026-12-20
graded: pass
light: green
---

# Why guides double-book and what stops it

> Checked: 23 claim clusters from 10 files. 20 confirmed, 1 corrected, 2 unverified, 0 false.
> Web sources searched: no. This run could read the workspace only, and Waypoint and its competitors are invented, so every lens rests on workspace sources.
> The five lenses were written by one agent, one after another. Where they agree, treat it as a strong hypothesis, not independent proof. Because they ran in sequence, their disagreements are weaker evidence than five separate runs would give.

## Question

How much of Waypoint's double-booking would stop if Waypoint read the busy and free times in a guide's external calendar, and what stands in the way?

- Reader: Sam Rivera, owner of IDEA-002.
- Decision it feeds: the Go, Not yet or No on IDEA-002 at the verdict station, and the shape of the first test.
- Earlier work: no earlier brief sits in `research/`. This brief extends IDEA-002 and adds the double-booking cause review of 14 December 2026, which came in after the idea was last updated.
- Lenses: User, Evidence, Sceptic, Money, and Rules in place of Precedent. The swap is made because the idea touches personal data: the strategy says reading a guide's calendar means holding data about their other clients [E: context/strategy.md]. The only precedent in the workspace is the competitor summary, which the Money and Sceptic lenses read anyway.

## The answer in brief

Double-bookings are real, measured and rising: 2.6% of bookings over 12 weeks, and 2.8% in the last four [E: signals/2026-11-30-booking-funnel.csv]. A read of busy and free times fits most of them, but only just: 55 of the 100 most recent double-bookings began somewhere such a read could have caught [E: signals/2026-12-14-double-booking-cause-review.md]. The other 45 began in a phone sale, a tool or rota with no feed, a seat count on a shared departure, or a place not yet known [E: signals/2026-12-14-double-booking-cause-review.md]. So a read alone cannot reach the strategy's goal of below 0.5%, because that needs a cut of about 82% from 2.8% and the ceiling the review shows is about 55% [I]. What stays contested is how much a refreshed read still lets through, and whether the ski touring peak looks like the shoulder season; no file in the workspace measures either [I].

## Findings

### 1. Double-bookings are 2.6% of bookings and rising

Reliability: 1 · Confidence: high

- Waypoint counted 656 double-bookings in 24,975 bookings over the 12 weeks to 29 November, 2.6% [E: signals/2026-11-30-booking-funnel.csv].
- The share rose from 2.4% in the first four weeks (203 of 8,408) to 2.8% in the last four (230 of 8,337) [E: signals/2026-11-30-booking-funnel.csv].
- Double-bookings were 656 of 921 guide cancellations, about seven in ten [E: signals/2026-11-30-booking-funnel.csv].
- Tickets about availability, a guide cancellation or a double-booking were 251 of 702 traveller tickets in October, 36%, up from 29% in July [E: signals/2026-11-24-support-thread-export.md].
- The funnel counts a double-booking only when a guide cancels for the reason "already booked elsewhere" [E: context/glossary.md].
- The glossary assumes that a traveller moved to another date is recorded as a cancellation and a new booking [E: context/glossary.md].
- If some moves are recorded another way, the funnel misses those double-bookings and the true rate is higher than 2.6% [I].

Supported by: Evidence, User, Money · Challenged by: Sceptic, on how the count is made

### 2. A read of busy and free times could have caught 55 of the last 100 double-bookings

Reliability: 1 · Confidence: medium

- The support lead's review of the 100 most recent double-booking tickets, opened 3 November to 11 December 2026, found that 61 began in a place that publishes a calendar feed: 31 in a guide's own calendar, 16 on another marketplace and 14 in an outfitter's booking system [E: signals/2026-12-14-double-booking-cause-review.md].
- Six of those 61 were seat counts on an outfitter's shared departure, which a read of busy and free times would not settle, leaving 55 [E: signals/2026-12-14-double-booking-cause-review.md].
- 34 began where no feed exists: 17 phone sales not written into any calendar, nine website booking tools or email bookings, and eight rotas or printed sheets [E: signals/2026-12-14-double-booking-cause-review.md].
- Five cases are unknown, because the guide had not answered by 13 December [E: signals/2026-12-14-double-booking-cause-review.md].
- The strategy's goal is double-bookings below 0.5% of bookings by 30 June 2027 [E: context/strategy.md].
- If a read removed all 55 catchable cases in every week, about 45% of the rate would remain, so the last four weeks' 2.8% (2.76% unrounded) would fall to about 1.2%, more than twice the goal [I].
- Confidence is medium because one agent did the review, a second checked 20 cases and they disagreed on two, and the 100 come from the shoulder season, before the ski touring peak [E: signals/2026-12-14-double-booking-cause-review.md].

Supported by: Evidence, Sceptic · Challenged by: User

### 3. Guides keep their real calendar elsewhere and pay for the copy in hours and bookings

Reliability: 3 · Confidence: medium

- Five of six guides interviewed keep their real availability outside Waypoint and copy it in by hand [E: signals/2026-11-18-guide-interviews.md].
- The copying takes one solo guide about 40 minutes on a Sunday evening and one outfitter's office manager about six hours a week [E: signals/2026-11-18-guide-interviews.md].
- One guide blocks whole weeks until her roster is published: "I'm losing bookings to protect myself from double-bookings." [E: signals/2026-11-18-guide-interviews.md]
- Three of six said directly that they would move more trade to Waypoint if it read their calendar [E: signals/2026-11-18-guide-interviews.md].
- Two of the six double-booked travellers in the flagged tickets said it had happened to them before [E: signals/2026-11-24-support-thread-export.md].
- One traveller review reads: "I've stopped trusting the availability shown in the app." [E: signals/2026-11-26-app-store-reviews.md]
- Two of the six guides interviewed had raised a support ticket in the last quarter, so the group leans towards guides who talk to Waypoint [E: signals/2026-11-18-guide-interviews.md].
- Five of six may therefore overstate the share across all active guides, since a sample that leans to engaged guides is likely to hold more of the guides who feel the problem [I].

Supported by: User, Money · Challenged by: Sceptic, on the sample

### 4. Outfitters weigh Waypoint against a site that syncs, and the money at stake is bookings, not refunds

Reliability: 4 · Confidence: low

- One outfitter that gets about 30% of its bookings from Waypoint has considered taking the company off Waypoint for October next year [E: signals/2026-11-18-guide-interviews.md].
- Two of six guides interviewed named Trailhaus's calendar sync, one saying "they at least sync my calendar" [E: signals/2026-11-18-guide-interviews.md].
- Refunds on the six flagged double-bookings came to £440, plus £35 in credit [E: signals/2026-11-24-support-thread-export.md].
- November's average booking value was £214 [E: record/metrics/marketplace-monthly.csv].
- Waypoint's commission is 12% of the fare [E: context/glossary.md].
- At that value and rate, 656 double-bookings in 12 weeks would be about £140,000 of bookings and about £16,800 of commission, an upper bound because some travellers rebooked [I].
- Two of the six flagged double-bookings ended with the traveller rebooked with another guide [E: signals/2026-11-24-support-thread-export.md].
- Trailhaus charges 15% of the fare and reads a guide's calendar feed every 15 minutes (unverified) [E: signals/2026-11-20-competitor-pricing.md].
- SummitSeat charges 10% and says calendar import is "on our roadmap" (unverified) [E: signals/2026-11-20-competitor-pricing.md].

The finding ranks 4 because the outfitter at risk is one interview and the competitor figures are a party's description of its own product [I].

Supported by: Money, User · Challenged by: Sceptic

### 5. The strategy already limits what Waypoint may read, and the season limits when

Reliability: 4 · Confidence: medium

- The strategy says Waypoint will read only busy and free times, never event titles or attendees [E: context/strategy.md].
- The strategy freezes changes to the booking and payment flow between 18 December and 6 January [E: context/strategy.md].
- A calendar feed, as the cause review uses the term, is an iCal link or the like that a guide can copy [E: signals/2026-12-14-double-booking-cause-review.md].
- So a read would start with the guide handing Waypoint that link, and the guide decides whether to connect at all [I].
- Reading seat counts from an outfitter's booking system, which six of the 100 cases would need, goes past busy and free times, so it would need the strategy's data rule changed [I].
- No signal or context file says what the law asks of a marketplace that holds a guide's busy times, so the legal side of this finding is unknown [I].

The finding ranks 4 because it rests on Waypoint's own rules, not a regulator's [I].

Supported by: Rules · Challenged by: none

## Where the lenses disagree

**Clash 1: a read is the whole fix, or about half of it.** The User lens hears guides say a read would solve it: "If Waypoint read my calendar I'd move most of my business to you. That's the whole thing." [E: signals/2026-11-18-guide-interviews.md] The Evidence and Sceptic lenses count 55 of 100 recent cases a read could have caught [E: signals/2026-12-14-double-booking-cause-review.md]. The cause review is the stronger evidence, because it counts 100 cases where the interviews hold six people's views [I]. The question that would settle it: in the ski touring peak, what share of double-bookings began somewhere a read of busy and free times would catch?

**Clash 2: a competitor's sync shows it works, or shows nothing yet.** The Money lens points to Trailhaus, which reads a guide's calendar feed every 15 minutes (unverified) [E: signals/2026-11-20-competitor-pricing.md]. It takes that as a sign the feature works in this market and keeps outfitters listing [I]. The Sceptic lens notes that no file in the workspace measures how often such a read still lets a sale through [I]. Neither side is strong: one rests on pages this run could not open, the other on an absence [I]. The question that would settle it: for the guides who list on Trailhaus too, how often did its sync let a double-booking through?

Strongest evidence in the brief: the booking funnel and the cause review, both level 1 [I]. Weakest: the competitor summary, level 4 and unverified [I].

## What every lens agrees on

Double-bookings are a real and rising cost on both sides of the marketplace, and they begin with a sale or a commitment Waypoint could not see, because the funnel, the tickets, the interviews and the cause review each point there from a different kind of source [I].

## The blind spot

No lens covered delivery: how reliably feeds can be read, how often they must be refreshed, what happens when a feed breaks, how many guides would connect one, and what it costs to build and run [I]. That cost has to fit a team of nine engineers and two designers [E: context/strategy.md]. A delivery lens could move the conclusions more than any of the five, because a read that most guides never connect fixes far fewer than 55 of 100 [I].

## Gaps and how to close them

| Gap | Why it matters | How to close it | Who or what |
|---|---|---|---|
| The cause mix in the ski touring peak | Finding 2's 55 of 100 comes from the shoulder season | Repeat the cause review on double-booking tickets opened in January 2027 | The support lead, at Sam Rivera's request |
| The second cancellation reason | The funnel may undercount double-bookings | Read the second reason once its four weeks end on 8 January 2027 | Booking funnel, Sam Rivera |
| How much a refreshed read still lets through | Sets the real ceiling, which can only sit below 55 of 100 | Ask the interviewed guides who list on Trailhaus how often a sale got through its sync | Sam Rivera |
| How many guides would connect a feed | A read only helps guides who connect one | Count connections and double-bookings per guide in bet 1's pilot | The pilot |
| How many active guides list elsewhere | Finding 3's five of six may overstate | A one-question survey of active guides | Sam Rivera |
| Whether double-booked travellers book again less often | Sizes the trust cost in finding 3 | Compare bookings by traveller before and after a double-booking | Bookings data |
| What the law asks of holding busy times | Finding 5 rests on Waypoint's own rule | Ask a data protection adviser before any pilot | Sam Rivera |
| Cost to build and run a read | The blind spot | An estimate from the engineering lead | Engineering lead |

## Options

Each option is described by the cases in the cause review it could reach. No file in the workspace prices any of them [I].

- **A read of busy and free times only, as IDEA-002 proposes.** Reaches up to 55 of the 100 cases [E: signals/2026-12-14-double-booking-cause-review.md].
- **The read, plus seat counts from outfitters' booking systems.** Reaches up to six more, and needs the strategy's data rule changed, as finding 5 sets out [I].
- **The read, plus a push for guides to write phone sales into their own calendar at once.** Aims at the 17 phone sales, the largest group with no feed [E: signals/2026-12-14-double-booking-cause-review.md]. Three phone-sale guides told support they now do this straight away [E: signals/2026-12-14-double-booking-cause-review.md].

## What this means for the idea

**Mixed.** The evidence supports the problem strongly and supports a read of busy and free times as the largest single fix, but it narrows the hypothesis, that most double-bookings stop, to a little over half, measured in the shoulder season [I]. The strategy's pilot stop signal is a fall of at least half among pilot guides in six weeks [E: context/strategy.md]. That bar sits just under the review's ceiling of 55 of 100, so a pilot could miss it while the read works as designed [I]. The pilot takes guides who list elsewhere too [E: context/strategy.md], and their mix of sources may differ from the whole base, which could make a pilot result look better or worse than a full launch [I].

- **Baseline:** before this brief, IDEA-002 had nine sources, five of them signal files, a strength of 4 and an evidence share of 0.71 [E: ideas/IDEA-002-guide-calendar-sync.md].
- **Trade-off:** this brief has no web sources, no legal source, no delivery estimate and no peak-season data, so deciding now risks a Go sized for most double-bookings when a read alone can cut them by about half at best [I].
- **Confidence:** medium (0.6), because the size and cause of the problem rest on two level 1 sources and what guides do rests on a level 3 source [I]. The gap that would change it most is the peak-season cause mix: a feed share well above 61 of 100 would raise it, and well below would lower it [I].
- **Check date:** 2027-01-19, 30 days on, when the second cancellation reason has its four weeks of data and the peak-season review should be under way. Read on that date: the share of January double-bookings a read could have caught, and the double-booking count under both cancellation reasons.

## Claim safety guide

- **Safe to say:** double-bookings were 2.6% of bookings over 12 weeks, rising to 2.8% in the last four [E: signals/2026-11-30-booking-funnel.csv]. They are about seven in ten guide cancellations [E: signals/2026-11-30-booking-funnel.csv]. Availability, guide cancellations and double-bookings were 36% of traveller tickets in October [E: signals/2026-11-24-support-thread-export.md].
- **Say with a caveat:** 55 of the last 100 double-bookings began where a read could have caught them, from the shoulder season and one reviewer [E: signals/2026-12-14-double-booking-cause-review.md]. Five of six guides copy availability by hand, from six interviews that lean to engaged guides [E: signals/2026-11-18-guide-interviews.md]. About £140,000 of bookings in 12 weeks is an upper bound, not a loss [I].
- **Do not say:** that a read will stop most double-bookings, as settled fact, because the only count of causes puts it at 55 of 100 in one season [I]. Any competitor figure as fact, because the pages behind them are unverified [I]. That two guides list on Trailhaus because of its sync, because the interview notes say only that they named it [I].

## Sources

| Claim cluster | Source | Date | Lens | Status | Note |
|---|---|---|---|---|---|
| 656 of 24,975 bookings, 2.6%, 12 weeks to 29 November | `signals/2026-11-30-booking-funnel.csv` | 2026-11-30 | Evidence | confirmed | Recomputed from all 12 rows: 2.63% |
| 2.4% to 2.8%: 203 of 8,408 and 230 of 8,337 | `signals/2026-11-30-booking-funnel.csv` | 2026-11-30 | Evidence | confirmed | Recomputed: 2.41% and 2.76% |
| 656 of 921 guide cancellations | `signals/2026-11-30-booking-funnel.csv` | 2026-11-30 | Evidence | confirmed | 71% |
| 251 of 702 traveller tickets in October, 36%; 29% in July | `signals/2026-11-24-support-thread-export.md` | 2026-11-24 | Evidence | confirmed | The support lead's count of all October tickets, not the flagged sample |
| Six flagged double-bookings: £440 refunded, £35 credit, two rebooked, two repeat-affected | `signals/2026-11-24-support-thread-export.md` | 2026-11-24 | User, Money | confirmed | £76 + £38 + £62 + £84 + £70 + £110 = £440; £15 + £20 = £35; rebooked 48451 and 48502; repeat 48240 and 48451 |
| 61 feed places, six seat counts, 55 catchable | `signals/2026-12-14-double-booking-cause-review.md` | 2026-12-14 | Evidence, Sceptic | confirmed | 31 + 16 + 14 = 61; 61 − 6 = 55 |
| 34 with no feed (17, nine, eight) and five unknown | `signals/2026-12-14-double-booking-cause-review.md` | 2026-12-14 | Sceptic | confirmed | 17 + 9 + 8 = 34; 61 + 34 + 5 = 100 |
| Review method, season and the second check | `signals/2026-12-14-double-booking-cause-review.md` | 2026-12-14 | Sceptic | confirmed | One reviewer; 20 rechecked; two disagreements settled from help pages |
| Feed meaning, phone-sale habit change | `signals/2026-12-14-double-booking-cause-review.md` | 2026-12-14 | Rules, User | confirmed | Method line and the support lead's notes |
| Five of six copy by hand; 40 minutes and six hours | `signals/2026-11-18-guide-interviews.md` | 2026-11-18 | User | confirmed | Patterns table and two guide notes |
| Whole weeks blocked, with the quote | `signals/2026-11-18-guide-interviews.md` | 2026-11-18 | User | confirmed | Quote word for word |
| Three of six would move more trade; "That's the whole thing" | `signals/2026-11-18-guide-interviews.md` | 2026-11-18 | User | confirmed | Patterns table; quote word for word |
| Recruitment leans to engaged guides | `signals/2026-11-18-guide-interviews.md` | 2026-11-18 | Sceptic | confirmed | Two of six had raised a ticket |
| Outfitter with about 30% of bookings weighing October | `signals/2026-11-18-guide-interviews.md` | 2026-11-18 | Money | confirmed | One interview |
| Two guides named Trailhaus's sync | `signals/2026-11-18-guide-interviews.md`, `signals/2026-11-20-competitor-pricing.md` | 2026-11-18 | Money | corrected | The competitor summary says two guides name sync "as the reason they keep listing there"; the interview notes say only that they named it. The brief uses the interview wording |
| "I've stopped trusting the availability shown in the app." | `signals/2026-11-26-app-store-reviews.md` | 2026-11-05 | User | confirmed | Review 12, word for word |
| Trailhaus 15% and a 15-minute read | `signals/2026-11-20-competitor-pricing.md` | 2026-11-20 | Money, Sceptic | unverified | A workspace summary of public pages this run cannot open |
| SummitSeat 10% and import "on our roadmap" | `signals/2026-11-20-competitor-pricing.md` | 2026-11-20 | Money | unverified | As above |
| Goal below 0.5% by 30 June 2027; pilot stop signal; pilot guides list elsewhere; nine engineers and two designers | `context/strategy.md` | 2026-12-01 | Evidence, Sceptic | confirmed | Goals table, bet 1, constraints |
| Busy and free times only; data about other clients; freeze 18 December to 6 January | `context/strategy.md` | 2026-12-01 | Rules | confirmed | Constraints; the strategy labels them as its own assumptions |
| November average booking value £214 | `record/metrics/marketplace-monthly.csv` | 2026-11-30 | Money | confirmed | `avg_booking_value_gbp` for 2026-11 |
| Commission 12%; double-bookings counted on "already booked elsewhere"; moved travellers assumed | `context/glossary.md` | 2026-12-01 | Evidence, Money | confirmed | Booking and money table; availability table; notes |
| IDEA-002's sources, strength and evidence share | `ideas/IDEA-002-guide-calendar-sync.md` | 2026-12-04 | none | confirmed | Nine sources, five signal files, strength 4, 0.71 |
