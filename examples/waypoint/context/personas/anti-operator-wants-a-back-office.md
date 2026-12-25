---
id: PER-009
type: persona
title: "Proto-persona: the operator who wants Waypoint as a back office"
status: draft
station: context
owner: Sam Rivera
links: [CTX-002, PER-002, PER-007]
sources: [context/strategy.md, signals/2026-11-18-guide-interviews.md]
evidence: 0.36
updated: 2026-12-06
graded: pass
light: green
set: anti
proto: true
cell: guide-outfitter-several
last_validated: 2026-12-06
evidence_count: 2
---

# Proto-persona: the operator who wants Waypoint as a back office

The anti-persona. A proto-persona since 3 December 2026, because its evidence share fell under 0.60. [I]

> A guiding business that wants Waypoint to be its booking system, rota and accounts, not one channel that reads the calendar it already has; our reading, because the strategy rules out becoming a booking system and this is the operator who would ask for one. [I]

This is a decision, not a finding. The strategy for January to June 2027 says Waypoint will not become a booking system for outfitters: no rotas, staff management or accounting; we read their calendar, we do not replace it. [E: context/strategy.md]

It is drawn from requests in the signals that point past reading a calendar towards running the office. The outfitters who made them are on the panel as PER-002 and PER-007, because most of what they ask for is in scope. This persona holds only the part that is not. [I]

## Snapshot and grid position

- Role and setting: the owner or office of a multi-guide operation that would like one system for bookings, guide rotas, payouts, statements and staff records; our reading of the requests below. [I]
- Side: sells trips. [E: signals/2026-11-18-guide-interviews.md]
- Scale: acts for many. [E: signals/2026-11-18-guide-interviews.md]
- Channels: we read them as willing to make Waypoint their only system, if Waypoint did everything. No interviewee said so; one outfitter asked Waypoint to read its booking system, and the other wanted one calendar, whoever's it is. [I]
- Cell: guide-outfitter-several, sharing the cell with PER-002, which wants the opposite answer to the same problem. [I]

## Why we do not build for them

- The strategy rules out rotas, staff management and accounting this half, and keeps Waypoint as a channel that reads the outfitter's calendar. [E: context/strategy.md]
- The team is nine engineers and two designers for two quarters, so a back office competes directly with making availability true. [A]
- The outfitters we interviewed already keep a master record, a booking system or a shared sheet, and one asked us to read its calendar feed. [E: signals/2026-11-18-guide-interviews.md]
- Taking the whole fare up front, which this operator wants for cash flow, is not open to us without a change of licence, because deposits sit in a client money account until the trip has run. [A]
- What serving them would cost the panel: PER-001 and PER-002 would wait longer for calendar reading, the one change they say would keep them; and every guide would carry the weight of a heavier product. [I]

## Jobs to be done

- When I run the week, I want rotas, bookings and guides in one place, so I stop moving between systems; our reading, because one outfitter asked Waypoint to read its system and this operator wants the opposite. [I]
- When a big group books, I want the system to take one deposit from the organiser and split the group across guides. [E: signals/2026-11-18-guide-interviews.md]
- When guides' certificates near expiry, I want the system to keep every guide's records; our reading of an office manager who keeps them by hand and asked only for a warning. [I]
- When money comes in, I want it weekly with a statement for the accountant, or the whole fare up front. [E: signals/2026-11-18-guide-interviews.md]

## A day in the life under pressure

Not written: assumed to be the outfitter's day in PER-002, because the anti-persona marks a boundary rather than a user we design for. [A]

What would fill it: an interview with an operator who has asked a booking platform to run their rota or accounts.

## Goals

- One system for the whole business, whoever provides it; our reading, not a quote. [I]
- Less admin and fewer tools, read from an office manager's hours of copying and an owner's wish for one calendar. [I]
- Rotas planned where the bookings are, so a guide is never booked on a day off; our reading of the clashes both outfitters describe. [I]

## Frustrations

- Several systems that disagree, and hours spent copying between them. [E: signals/2026-11-18-guide-interviews.md]
- Payouts per departure that have to be reconciled by hand. [E: signals/2026-11-18-guide-interviews.md]
- A weather cancellation has to be copied to every channel by hand. [E: signals/2026-11-18-guide-interviews.md]

## The measures they are judged on

- Hours of admin saved, and cash in hand in peak weeks, taken from the two outfitters' complaints about hours of copying and weekly wages. [I]

## What makes them switch or quit

- A product that runs the office for them would win them; our reading of what this operator wants. [I]
- Waypoint will not be that product: the strategy rules out rotas, staff management and accounting. [E: context/strategy.md]

## How they talk

- Words they use: not recorded. "One system" and "the office" are our words for this operator, not theirs. [I]
- The nearest request in the notes: one weekly transfer with a statement the office manager can give the accountant. [E: signals/2026-11-18-guide-interviews.md]
- "One calendar. I don't care whose. I just want one." [E: signals/2026-11-18-guide-interviews.md]
- Read as a request for Waypoint to hold that calendar, it is this anti-persona; read as a request to read theirs, it is PER-002. [I]

## Power over the decision

- Can decide alone: to move the business to a system that does more, with or without Waypoint as a channel. [A]
- Can block: nothing in the product; their pull is on the roadmap, through requests that sound like PER-002's. [I]

## Evidence and gaps

- Evidence share 0.36, from two sources and two outfitters. The requests are real; the operator who wants all of them at once is our reading of them. [I]
- Gaps: whether any outfitter would leave because we will not run their office. [A]

## Validation plan

Required: this persona fell under 0.60 once the channels line was relabelled.

- Talk to: owners or office managers of at least three outfitters with several guides, including one that has stopped listing on Waypoint if one can be found.
- Find them: the two outfitters in the guide interviews, asked for introductions to peers, and guide accounts with two or more guides from the registered list. Sam Rivera makes contact.
- Five questions, each about something they did:
  1. Which booking, rota or accounts tools have you changed in the last two years, and why? Confirms or kills: they want one system for the whole office.
  2. What did you last ask a booking site to add, and what happened? Confirms or kills: their requests go beyond reading a calendar.
  3. Have you dropped a booking channel because it would not do something for the office? What was it? Confirms or kills: they would leave Waypoint for not running the office.
  4. Where do your guides' rotas live today, and who keeps them? Confirms or kills: they already have a master system they will keep.
  5. How do you take payment for a large group today? Confirms or kills: they want the whole fare up front through the booking site.
- Done by: 2027-03-02.

## Change log

Metadata, not claims: these lines carry no labels and do not count towards the evidence share.

- 2026-12-02: created as the anti-persona from the strategy's "What we will not do" and outfitter requests in the guide interviews. Sam Rivera chose it from two candidates.
- 2026-12-03: reworked in RUN-2026-12-03-2 with the grader's findings from RUN-2026-12-02-1: the channels line relabelled `[I]`, since no interviewee said it; the persona fell under 0.60, so it is now a proto-persona with a validation plan. Sam Rivera answered: "Rework it with the findings."
- 2026-12-04: Sam Rivera edited this file after the second grade (RUN-2026-12-03-2) found faults; re-graded in RUN-2026-12-04-2.
- 2026-12-05: audited in RUN-2026-12-05-2, every evidence label checked against the file it cites. Title, H1 and README now agree; "one system" and "the office" relabelled as inference and the accountant request kept without quote marks; the invoice dropped from the interview line; the body share recounted; validation plan labels removed. Sam Rivera answered: "Stop patching what each grader finds. Go through every evidence label against its source before the next grade."
- 2026-12-06: Sam Rivera edited after the fourth grade (RUN-2026-12-05-2); re-graded in RUN-2026-12-06-2.
- 2026-12-20: maintenance, no new evidence. A label named in the 2026-12-03 change log line is now in backticks, so the share no longer counts it: 0.35 becomes 0.36. Still a proto-persona.
