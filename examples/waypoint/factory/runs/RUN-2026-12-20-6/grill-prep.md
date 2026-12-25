---
id: RUN-2026-12-20-6-prep
type: run
title: Reading and branch map for the PRD-001 grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-001-private-group-departures-verdict.md, ideas/IDEA-002-guide-calendar-sync.md, research/RES-002-guide-calendar-sync.md, context/glossary.md, context/strategy.md, context/personas/README.md]
updated: 2026-12-20
graded: none
light: green
---

# Reading and branch map for the PRD-001 grill

The working record of grill-me steps 2 and 3. No earlier grill session exists. `decisions/` holds DEC-001 (IDEA-001, not honoured by this PRD) and DEC-002, the verdict PRD-001 honours. No decision is reversed.

## What binds the PRD, word for word

From DEC-002, Success criteria, criterion 4 (the hard floor):

> 4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.

From DEC-002, Changes required:

> DEC-002-C1: Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand

> DEC-002-C2: Size the goal to the reach: state the target for double-bookings that began in a connected feed, beside the strategy's 0.5% goal, and say that a read alone cannot reach 0.5%

> DEC-002-C3: Prompt guides to write phone bookings into their own calendar at once, so the read can see them; add no new place in Waypoint to type them

> DEC-002-C4: Do not tell travellers the calendar is synced or live while the read reaches only part of the clashes

> DEC-002-C5: Keep connecting a calendar optional and out of the listing form

> DEC-002-C6: Ask the support lead to repeat the cause review on the 100 most recent double-booking tickets opened in January 2027, with the 14 December method, and read it against the January reach line by 2027-02-26

> DEC-002-C7: Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times

> DEC-002-C8: Get an engineering estimate of building and running the read: refresh interval, broken feeds and support load

> DEC-002-C9: In the pilot, record where the other sale was made for every double-booking among pilot guides, so a miss on the stop signal can be told apart from a read that works on the reach it has

## What the sources settle (no question)
- Read only, never write: Non-scope, and the idea's open question goes to Q7 (carried).
- Busy and free times only; no seat counts, titles or attendees: DEC-002-C1.
- The office chooses per departure; rule 5 wins over that choice while a feed reads busy: DEC-002-C1 and Sam Rivera's ruling of 20 December 2026.
- Phone bookings: a prompt, no new place to type: DEC-002-C3.
- No "synced" or "live" to travellers: DEC-002-C4.
- Optional and out of the listing form: DEC-002-C5.
- Headline and second measure: Sam Rivera's answer of 20 December 2026.
- What a traveller sees on a closed seat: Scope, travellers see seats, not sync; rule 8.
- A clash on a booked departure changes no booking or money: rule 4, Risks, money.

## Carried, not asked (owner and date already set)
Q1, Q2, Q3, Q6, Q7, Q8 and Q9.

## Open, to ask
Ordered root first, then by uncertainty times impact, personal data first among the lens questions.

1. Scope, Rules 2 · Edges: the glossary gives a departure a date and a start time but no end time, so rule 2's overlap has nothing to measure against. (Root: rules 2 to 5 rest on it.)
2. Who and where, who may change it rows 2 and 3, Q5: is the office manager a role, and may the office connect a freelance guide's calendar? (Personal data.)
3. Rules 3 · States and timing, Q4: what an outfitter departure does before the office has chosen.
4. Rules 2 and 3 · Who and where: a departure led by more than one guide.
5. Rules 4 · States and timing: a busy time that arrives while a traveller is paying.
6. Rules 2 · Edges: a busy time that ends on the minute a departure starts; all-day and tentative busy times.
7. Delivery and measurement: whether build, a six-week pilot and its read fit before the check date of 30 June 2027.

The other rules (1, 6, 7, 8, 9) and the who may change it rows are walked through the gap lenses after these, and asked about only where no source settles a lens.
