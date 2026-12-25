---
id: IDEA-001
type: idea
title: Private departures so a group books and pays as one
status: draft
station: signal
owner: Sam Rivera
links: [IDEA-002, CTX-002, DEC-001, DEC-033]
sources: [signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md]
evidence: 0.7
updated: 2026-12-21
graded: pass
light: green
---

# Private departures so a group books and pays as one

## Problem

A traveller booking for a family, a team or a club cannot book the group as one on Waypoint. [E: signals/2026-11-24-support-thread-export.md] Seats are booked one at a time, and the trip an organiser picks can have fewer seats than the group: 10 seats for a team of 14, eight places for a family of nine. [E: signals/2026-11-24-support-thread-export.md] A family booking five seats one by one nearly lost the last one to another traveller. [E: signals/2026-11-26-app-store-reviews.md] Outfitters take team days off Waypoint instead, by phone or by email quote and bank transfer. [E: signals/2026-11-18-guide-interviews.md] A private departure is not a feature today: guides make a one-off trip to do it. [E: context/glossary.md] One guide took a day to set up such a listing for a family of nine. [E: signals/2026-11-24-support-thread-export.md]

"I want to book one trip for 14 colleagues and pay with a company card. Your site makes me book seats one at a time and the trip I picked only has 10 seats. Can a guide just do a private day for us?" (office manager booking for a team, ticket 48302) [E: signals/2026-11-24-support-thread-export.md]

The cost:

- Lost bookings: Waypoint logged 175 group requests in the 12 weeks to 29 November and 41 converted, 23%. [E: signals/2026-11-30-group-requests.csv] The file does not say what happened to the other 134. [E: signals/2026-11-30-group-requests.csv]
- Trade that goes round Waypoint: two outfitters take team days by phone or email quote and bank transfer, because a group cannot book as one. [E: signals/2026-11-18-guide-interviews.md] For one of them, team days of 12 to 20 are a large share of weekday trade. [E: signals/2026-11-18-guide-interviews.md]
- Guide time: group requests convert mostly through workarounds today. [E: context/strategy.md] In the one converted ticket, the workaround was a one-off private listing that took the guide a day. [E: signals/2026-11-24-support-thread-export.md]

The request beneath it: one organiser asks whether there is "a way to book for all nine of us together". [E: signals/2026-11-24-support-thread-export.md] One level down, organisers need the whole group secured on one departure at once, paid once, at a size the guide can lead, because each group ticket asks for one booking, one payment or one invoice while the trip shows too few seats. [I] None of the individual travellers in the support sample asked for that. [E: signals/2026-11-24-support-thread-export.md]

## Who it affects

- The parent booking for the family (PER-005): a family of nine asked to book together. [E: signals/2026-11-24-support-thread-export.md] A family of five booked seat by seat and asked for a family option. [E: signals/2026-11-26-app-store-reviews.md]
- The corporate team organiser (PER-006, a proto-persona): one ticket from a team of 14 and one review from a team of 11. [E: signals/2026-11-24-support-thread-export.md] The review is a team of 11 who booked through a guide's private trip. [E: signals/2026-11-26-app-store-reviews.md] Outfitters describe team days of 12 to 20. [E: signals/2026-11-18-guide-interviews.md] That organisers need a written quote for a budget holder is Sam Rivera's belief, not yet a signal. [A]
- The outfitter's booking manager (PER-002), who would put team days through Waypoint if they could take a deposit from the organiser and split the group across three guides. [E: signals/2026-11-18-guide-interviews.md]
- The lead guide who makes the safety call (PER-008): one guide asks to set the group limit. [E: signals/2026-11-26-app-store-reviews.md] Three interviewed guides are cautious about groups for ratio and capacity reasons. [E: signals/2026-11-18-guide-interviews.md]
- Club organisers, such as a university club secretary asking for 18 students, are outside the panel. [E: signals/2026-11-24-support-thread-export.md] Flagged as a possible gap for `build-personas`, because no persona on the panel books for a club. [I]

## Hypothesis

If an organiser can book a private departure for the whole group in one checkout, within a group size the guide sets, more group requests become Waypoint bookings and guides stop building one-off listings. [A] The guide setting the limit comes from the signal, not from us: guides who are cautious about groups ask for exactly that. [E: signals/2026-11-26-app-store-reviews.md] A competitor already sells private departures with one deposit from the organiser and a maximum group size set by the guide. [E: signals/2026-11-20-competitor-pricing.md]

Guides are split, and the split is about safety and capacity, not demand. [E: signals/2026-11-18-guide-interviews.md] Three of six interviewed want group bookings, and three are against or cautious: rope ratios, glacier ratios and hut capacity. [E: signals/2026-11-18-guide-interviews.md] Any version that lets a group book past a guide's ratio would be refused by guides, because the three cautious guides gave ratio or capacity as their reason and a guide review asks to set the limit. [I] The strategy leaves the decision whether a trip runs with the guide. [E: context/strategy.md]

## Success metric

| Measure | Baseline | Where to measure |
|---|---|---|
| Group requests that become a Waypoint booking | 41 of 175, 23%, in the 12 weeks to 29 November [E: signals/2026-11-30-group-requests.csv] | Group requests log, `converted` over `requests` |
| Group bookings made without a one-off private listing | None: the feature does not exist [E: context/glossary.md] | Bookings on private departures, once built |
| Seats per booking | 1.7 in November, 15,402 seats in 9,060 bookings [E: record/metrics/marketplace-monthly.csv] | Marketplace monthly, `seats_booked` over `bookings` |

Seats per booking also moves with families who book seat by seat today, so it reads only alongside the first two measures. [I]

## Evidence

| Date | Source | Quote or figure | Idea strength after |
|---|---|---|---|
| 2026-11-18 | signals/2026-11-18-guide-interviews.md | 3 of 6 guides want group bookings; the outfitter owner and office manager raised it before being asked. [E: signals/2026-11-18-guide-interviews.md] | 3 |
| 2026-11-18 | signals/2026-11-18-guide-interviews.md | "A group of 12 is three guides and one booking. That's my best day." (kayak outfitter owner) [E: signals/2026-11-18-guide-interviews.md] | 3 |
| 2026-11-18 | signals/2026-11-18-guide-interviews.md | Against, for safety: "A family of nine wants one booking. On a glacier that's two guides and a risk conversation, not a checkout button." (ski-touring guide) [E: signals/2026-11-18-guide-interviews.md] | 3 |
| 2026-11-20 | signals/2026-11-20-competitor-pricing.md | Trailhaus has a "Private departure" button on every trip; the organiser pays one deposit; the guide sets maximum group size. Waypoint and SummitSeat do not offer it. [E: signals/2026-11-20-competitor-pricing.md] | 3 |
| 2026-11-24 | signals/2026-11-24-support-thread-export.md | 3 of 15 flagged tickets are group requests (48302, 48412, 48467): one converted through a one-off listing, one got a quote off Waypoint, one was lost. [E: signals/2026-11-24-support-thread-export.md] | 4 |
| 2026-11-24 | signals/2026-11-24-support-thread-export.md | "Can we book a whole weekend for 18 and split them between instructors? We'd need one invoice." (club secretary, ticket 48467) [E: signals/2026-11-24-support-thread-export.md] | 4 |
| 2026-11-26 | signals/2026-11-26-app-store-reviews.md | "Had to book five seats one by one and nearly lost the last one to someone else. A family option would help." (traveller, review 8) [E: signals/2026-11-26-app-store-reviews.md] | 4 |
| 2026-11-26 | signals/2026-11-26-app-store-reviews.md | "Families keep asking to book together. I'd like that, but not if it means 12 beginners on a ridge with one guide. Let me set the limit." (guide, review 16) [E: signals/2026-11-26-app-store-reviews.md] | 4 |
| 2026-11-30 | signals/2026-11-30-group-requests.csv | 175 requests in 12 weeks, about 15 a week; 41 converted; weekly median group size between 6 and 12 (all 12 rows). Requests rose from 54 in the first four weeks to 68 in the last four. [E: signals/2026-11-30-group-requests.csv] | 4 |

Strength 4, a pattern, because interviews, tickets, reviews and the requests log are sources of different kinds and agree that organisers cannot book a group as one. [I] It stays below 5 because one lost ticket is the only direct evidence that it stops a purchase. [E: signals/2026-11-24-support-thread-export.md]

## Related ideas

- IDEA-002, calendar sync, is a different problem and is not merged, because a group cannot book as one even when the calendar is right. [I] A group that lands on a stale calendar fails twice, so the two ideas will meet in design. [I]
- Trip rules shown before booking is held in the corrected triage table of RUN-2026-12-04-1, not yet an idea, and touches this one because families ask about who can come and what happens in bad weather. [I] One family asked whether an older relative could come, and another lost a hotel night to a wind cancellation. [E: signals/2026-11-24-support-thread-export.md]

## Open questions

- Who are the 175 requesters: families, teams or clubs? The log does not say. [E: signals/2026-11-30-group-requests.csv]
- Does the organiser pay one deposit for everyone, or does each member pay a seat? [A]
- Should a group larger than one guide's limit be split across guides under one booking? The office manager asked for it for team days. [E: signals/2026-11-18-guide-interviews.md] The club secretary asked for it for 18 students. [E: signals/2026-11-24-support-thread-export.md]
- Do guides want to approve each group, or only set a limit? One review asks to set the limit and no signal says more. [E: signals/2026-11-26-app-store-reviews.md]
- Do teams need an invoice rather than a card payment? The one team ticket asks to pay with a company card. [E: signals/2026-11-24-support-thread-export.md] That teams need an invoice is Sam Rivera's belief, not yet a signal. [A]
- We assume the requests log counts each group once and that `converted` means a booking made on Waypoint, not a quote taken off it. [A]
- We assume the 175 requests that reached support stand for group demand; organisers who gave up before asking are not counted. [A]
- The strategy gives group bookings research and no build time this half. [E: context/strategy.md] This idea feeds that research and does not change the call, because it asks for research, not build time. [I]

## The call

This is a new problem, because `ideas/` was empty when the sweep ran and no earlier triage table existed. [I]

- **Baseline:** before this intake, no idea and no sources; after it, five signal files and strength 4, counted from the evidence table above. [I] 23% of group requests convert on Waypoint today. [E: signals/2026-11-30-group-requests.csv]
- **Trade-off:** families, teams and clubs are held in one idea, though they ask for different things. [I] The club asks for one invoice and a split across instructors, and the one team ticket asks to pay by company card. [E: signals/2026-11-24-support-thread-export.md] An outfitter wants to split team days across guides. [E: signals/2026-11-18-guide-interviews.md] Families ask to book everyone together at their size. [E: signals/2026-11-26-app-store-reviews.md] Research may split this idea in two, because the team case rests mostly on a proto-persona. [I]
- **Confidence:** high (0.75) that organisers cannot book a group as one and that it costs bookings, because four kinds of source agree. [I] Low on the solution, because guides are split on safety. [I] It would fall if the requests log showed most of the 134 found another Waypoint departure. [I]
- **Check date:** 2027-01-02, when `check-factory` asks whether this idea was later merged as a duplicate or retired as noise. [I]

## Change log

- 2026-12-04: reworked in RUN-2026-12-04-1 after the grade in RUN-2026-12-03-1 failed. The trade-off now matches tickets 48302 and 48467; "every converted group" became "mostly through workarounds" from the strategy; ticket 48412 is quoted verbatim; persona citations replaced by the signals that hold each claim; reasoning folded into each inference; two assumptions stated.
- 2026-12-08: DEC-001 added to `links` and a `## Verdict` section appended at the end, in RUN-2026-12-08-1 (idea-to-verdict). Nothing above the verdict section changed.
- 2026-12-09: labels only, in RUN-2026-12-09-1. The open question on team invoices cited a run's `input.md`, which the frontmatter standard no longer allows as evidence; it is now an assumption, Sam Rivera's belief. The 2026-12-04 change log line lost its label, because change log lines are not claims. The two `input.md` paths left `sources` with them, and the evidence share was recounted: 53 evidence, 17 inference, 6 assumption, 0.70. No other claim and not the verdict changed, so the grade of RUN-2026-12-04-1 stands and `graded` stays pass.
- 2026-12-10: the Verdict section's change line updated to match DEC-001 after its re-grade: three legs, and meeting them means a re-run. RUN-2026-12-08-1's grade had failed DEC-001 and this verdict section together; this idea's own grade (RUN-2026-12-04-1) covers the text above the Verdict section, which has not changed.
- 2026-12-21: wording only, in RUN-2026-12-21-1. Who it affects, the PER-002 line: the persona is a composite whose file states no pronoun, so it is now they. No claim or label changed.
- 2026-12-21: the Verdict section's "Awaiting sign-off" line now says DEC-001 was signed, in RUN-2026-12-21-7 (decision-log), after Sam Rivera's yes to the change shown in that run's `pending-changes.md`. No claim or label changed.
- 2026-12-21: the 2026-12-10 line moved from the end of the Verdict section into this Change log, in date order, in RUN-2026-12-21-7 (decision-log), at Sam Rivera's request. Its words did not change. No claim or label changed.
- 2026-12-21: DEC-033 added to `links`, in RUN-2026-12-21-10 (decision-log). DEC-033 holds Sam Rivera's call on REV-002, the leadership review of REV-001's named-yes support test: support's time does not go to that test from 7 January 2027; support tags today's group replies now, as DEC-001-C2 sets; Sam Rivera decides at the 2 March 2027 read whether the test runs after the peak; and the research slot DEC-001 recommends goes ahead, narrowly, with the first-time traveller interviews first. No other section changed. No claim or label changed.

## Verdict

Not yet, confidence low (0.35), 2026-12-08. Decision: [DEC-001](../decisions/DEC-001-private-group-departures-verdict.md).
Turns to a re-run of idea-to-verdict, not straight to Go, if a research brief on this idea shows by 2027-03-02 all three of these: from tagging at least 50 group requests, at least half of the unconverted requests ended off Waypoint or with no booking; from interviewing at least six guides (three or more solo), at least four would list a private departure capped at their own limit, with no more than one refusing on safety grounds; and from the one-off private listings of the 12 weeks to 29 November, median takings per guide-day at least equal to those on public departures. DEC-001 has the full test and the No line.
Signed by Sam Rivera on 21 December 2026: decision status held, no overrule.
