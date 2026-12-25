---
id: RUN-2026-12-20-6-pending
type: run
title: PRD-001 changes waiting for Sam Rivera's yes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md]
updated: 2026-12-20
graded: none
light: amber
---

# PRD-001 changes waiting for Sam Rivera's yes

PRD-001 is approved, so each grill edit is amend-approved-artifact, Amber. Each change below is shown before and after and is saved only on Sam Rivera's yes.

## From G1 · applied

Sam Rivera, 2026-12-20: "Yes to the five G1 changes, apply them." All five were applied as shown, nothing wider.

### Change 1 · Rules, rule 2
Before:
> 2. A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure that ends before the busy time starts, or starts after it ends, is not closed by it.

After:
> 2. A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it. Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.

### Change 2 · Scope, the block for a solo guide
Before:
> - **Block for a solo guide.** On a guide's own departures, a busy time closes every departure whose time it overlaps, and only those. Seats already sold stay sold.

After:
> - **Block for a solo guide.** On a guide's own departures, a busy time closes every departure whose time it overlaps, and only those. A departure runs from its start time for the trip's length, and a multi-day departure to the end of its last date; travel to the meeting point is the guide's to block in their own calendar (PRD-001 D1). Seats already sold stay sold.

(The rest of the bullet is unchanged.)

### Change 3 · Dependencies, where the other sale was made
Before:
> - **Where the other sale was made**, recorded by support for every double-booking among pilot guides (DEC-002-C9). Makes the diagnostic row measurable.

After:
> - **Where the other sale was made**, recorded by support for every double-booking among pilot guides (DEC-002-C9), with a mark where the clash came from a departure running past the trip's length (PRD-001 D1). Makes the diagnostic row measurable and counts overruns.

### Change 4 · Decisions
Before:
> None yet. `grill-me` adds them.

After:
> **PRD-001 D1 · A departure runs from its start time for the trip's length; a multi-day departure runs to the end of its last date.**
> Why: the glossary gives every trip a length but a departure only a date and a start time, so rule 2's overlap needs an end that no field holds today. [E: context/glossary.md] Closing every departure on a busy day would block free hours, and one guide says blocking to stay safe costs her bookings. [E: signals/2026-11-18-guide-interviews.md]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G1. Travel to the meeting point is the guide's to block in their own calendar. Overruns are lived with for the pilot and counted in support's record of pilot double-bookings.
> Turned down: close on any busy time that day (blocks free hours); guides add an end time to every departure (a new field on every listing).
> Status: held.

### Change 5 · Change log, a new first line
After:
> - 2026-12-20 · Rules 2, Scope and Dependencies: a departure runs from its start time for the trip's length, a multi-day departure to the end of its last date; travel to the meeting point is the guide's to block; overruns counted in support's pilot record (D1). Grill session 1, G1.

## From G2 · applied

Sam Rivera, 2026-12-20: "Yes to changes 6 to 15, apply them; 2027-02-26 is right for Q10." All ten were applied as shown, nothing wider. The evidence share was recounted to 0.69.

### Change 6 · Scope, connect a feed
Before:
> - **Connect a feed.** A guide pastes the link to a calendar feed they already keep, from their guide calendar on their own account. Connecting is optional,

After:
> - **Connect a feed.** A guide pastes the link to a calendar feed they already keep, from their guide calendar on their own account. On an outfitter account, the office connects the outfitter's own booking-system feed, and each guide connects only their own personal calendar, from their own login (PRD-001 D2; open: Q10). Connecting is optional,

(The rest of the bullet is unchanged.)

### Change 7 · Users, the roles line
Before:
> Whether the office manager is a role on an outfitter account is open (Q5).

After:
> No new role is added: on an outfitter account, whoever holds the account's login connects the company feed and makes the per-departure choice (PRD-001 D2). Whether guides on an outfitter account have a login of their own is open (Q10).

### Change 8 · Who may change it, row 2
Before:
> | Connect or remove a feed for a guide on an outfitter account | the guide, for their own feed; whether the office may too is open (Q5) | the outfitter account: that a guide's feed is connected and when it was last read | Anyone else trying sees "Only the guide can connect or remove this calendar." and the feed stays as it was |

After:
> | Connect or remove a feed for a guide on an outfitter account | the guide, for their own feed, from their own login (PRD-001 D2; open: Q10) | the outfitter account: that a guide's feed is connected and when it was last read | Anyone else trying, the office included, sees "Only the guide can connect or remove this calendar." and the feed stays as it was |

### Change 9 · Who may change it, row 3
Before:
> | Choose whether a busy time closes an outfitter departure | the outfitter account, for its own departures (who inside it: Q5) |

After:
> | Choose whether a busy time closes an outfitter departure | the outfitter account, for its own departures, by whoever holds the account's login (PRD-001 D2) |

(The rest of the row is unchanged.)

### Change 10 · Who may change it, a new row appended after the last
After:
> | Connect or remove the outfitter's company feed | the outfitter account, by whoever holds its login (PRD-001 D2) | the guides on the account: that the company feed is connected and when it was last read | A guide on the account who tries sees "Only your office can connect or remove the company calendar." and the feed stays as it was |

### Change 11 · Risks, regulation
Before:
> If the office could connect that calendar, Waypoint would hold busy times from those other outfitters, so who may connect it is part of the review (Q2, Q5). [I]

After:
> Only the guide connects that calendar (PRD-001 D2), so Waypoint holds busy times from those other outfitters only where a guide hands them over; what the law asks of that is part of the review (Q2). [I]

### Change 12 · Risks, the register row
Before:
> | Review of every touch point above with a data protection adviser: what the law asks of holding a guide's busy times, and of an office connecting a freelance guide's calendar; ... | the pilot (Order 4); rules 1 and 7; the second row of who may change it; open: Q2, Q5 |

After:
> | Review of every touch point above with a data protection adviser: what the law asks of holding a guide's busy times, of an outfitter's company feed, and of a freelance guide's personal calendar that holds other outfitters' work; ... | the pilot (Order 4); rules 1 and 7; the second row of who may change it; open: Q2 |

(The owner, date and confidence are unchanged.)

### Change 13 · Open questions, Q5 leaves the register
Before:
> | Q5 | Is the office manager a role on an outfitter account, and may the office connect or remove a freelance guide's personal calendar? | Rows two and three of who may change it, the register row in Risks | Sam Rivera | 2027-01-15 | low (0.4): the glossary names no such role |

After: the row is removed, Q10 is appended after Q9, and one line follows the table:
> | Q10 | Do guides on an outfitter account have a login of their own, so they can connect their personal calendar? | Row 2 of who may change it; personal calendars on outfitter accounts in the pilot, which wait if not | Sam Rivera, by asking the two pilot outfitters | before the pilot starts, and by 2027-02-26 | low (0.4): no source says either way |

> Answered: Q5 (PRD-001 D2).

The date 2027-02-26 is proposed to match the other questions that must be answered before the pilot; Sam Rivera said "before the pilot starts". Change it if you want a different date.

### Change 14 · Decisions, D2 appended after D1
> **PRD-001 D2 · On an outfitter account, the office connects the company's booking-system feed and makes the per-departure choice; each guide connects only their own calendar, from their own login.**
> Why: freelance guides keep a personal calendar because they work for other outfitters too. [E: signals/2026-11-18-guide-interviews.md] So only the guide hands that link over, until the adviser answers (Q2). [I] No new role is added, which keeps Waypoint short of an outfitter's booking system, DEC-002's floor. [I]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G2, who and where. Closes Q5 and opens Q10: if guides on an outfitter account have no login of their own, their personal calendars wait.
> Turned down: the office connects every feed (Waypoint would hold other outfitters' busy times without the guide's say); only guides connect anything (the company feed is the office's own).
> Status: held. A root decision (personal data): it also becomes a decision file with a track record row when the record is written.

### Change 15 · Change log, a new first line
> - 2026-12-20 · Scope, Users, who may change it rows 2, 3 and a new last row, Risks and Open questions: the office connects the company feed and makes the per-departure choice; each guide connects only their own calendar from their own login; Q5 answered, Q10 opened (D2). Grill session 1, G2.

## From G3 · applied

Sam Rivera, 2026-12-20: "Yes to changes 16 to 20, apply them." All five were applied as shown, nothing wider. The evidence share was recounted to 0.68.

### Change 16 · Rules, rule 3
Before:
> 3. On an outfitter account, a busy time closes a departure only as the office has chosen for that departure (default open: Q4).

After:
> 3. On an outfitter account, a busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3).

(The rest of the rule is unchanged.)

### Change 17 · Scope, choose per departure for an outfitter
Before:
> What a departure does before the office has chosen is open (Q4).

After:
> A departure the office has not chosen for closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does. When the office first connects the company feed, Waypoint shows it every departure it has not chosen for, so it can mark the shared ones "keep open" before the first read (PRD-001 D3).

### Change 18 · Open questions, Q4 leaves the register
Before:
> | Q4 | On an outfitter account, what does a departure do when a busy time lands before the office has chosen? A: it closes, and stays closed while the feed reads busy, as rule 5 says (fewer double-bookings, but a departure can close that the office meant to keep open, until the guide clears the busy time; recommended, because the cost of a wrong close is a lost sale and the cost of a wrong open is a cancelled traveller). B: it stays open and shows the clash to the office (nothing closes by surprise, but the double-booking risk stays until someone looks) | Rule 3, the outfitter line in Scope | Sam Rivera, at the grill | 2027-01-15 | medium (0.5): the council gave the office the choice (DEC-002-C1) but did not say what happens before it chooses; the prototype test reads which the office expects |

After: the row is removed, and the closing line reads:
> Answered: Q4 (PRD-001 D3), Q5 (PRD-001 D2).

### Change 19 · Decisions, D3 appended after D2
> **PRD-001 D3 · An outfitter departure the office has not chosen for closes when a busy time lands, and stays closed while the feed reads busy.**
> Why: a wrong open leaves a traveller booked on a seat the guide has sold, and a wrong close loses a sale the office can win back by marking the departure "keep open". [I] DEC-002-C1 leaves the choice with the office, so the office is shown its undecided departures before the first read. [I]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G3, states and timing. Closes Q4.
> Turned down: stay open until the office chooses (the double-booking stays until someone looks); make the office choose for every departure before any read (blocks connecting until every departure is marked).
> Status: held. A root decision (it applies DEC-002-C1): it also becomes a decision file with a track record row when the record is written.

### Change 20 · Change log, a new first line
> - 2026-12-20 · Rules 3, Scope and Open questions: an outfitter departure with no choice closes on a busy time like a solo guide's, and the office is shown its undecided departures when it first connects the company feed; Q4 answered (D3). Grill session 1, G3.

## From G4 · applied

Sam Rivera, 2026-12-20: "Yes to changes 21 to 28, apply them." All eight were applied as shown, nothing wider. The evidence share was recounted to 0.66.

### Change 21 · Scope, connect a feed
Before:
> On an outfitter account, the office connects the outfitter's own booking-system feed, and each guide connects

After:
> On an outfitter account, the office connects the outfitter's own booking-system feed, one per guide, and ties each to that guide (PRD-001 D4); each guide connects

(The rest of the bullet is unchanged.)

### Change 22 · Scope, choose per departure for an outfitter
Before:
> On an outfitter account, a busy time on a guide's feed is shown against each departure that guide leads, and the office chooses,

After:
> On an outfitter account, a busy time on a guide's own feed, or on a company feed the office has tied to that guide, is shown against each departure that guide leads or is named on (PRD-001 D4), and the office chooses,

### Change 23 · Rules, rule 3, a sentence added at the start
After:
> 3. On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure.

(The rest of the rule is unchanged.)

### Change 24 · Who may change it, a new row appended after the last
> | Tie a company feed to a guide | the outfitter account, by whoever holds its login (PRD-001 D4) | the guide it is tied to | A guide on the account who tries sees "Only your office can choose whose calendar this is." and the tie stays as it was |

### Change 25 · Open questions, Q10 widened in place
Before:
> | Q10 | Do guides on an outfitter account have a login of their own, so they can connect their personal calendar? | Row 2 of who may change it; personal calendars on outfitter accounts in the pilot, which wait if not |

After:
> | Q10 | Do guides on an outfitter account have a login of their own, so they can connect their personal calendar, and can each pilot outfitter's booking system publish a feed per guide? | Row 2 of who may change it; personal calendars on outfitter accounts in the pilot, which wait if not; a pilot outfitter's company feed, which waits if its system cannot publish per guide (PRD-001 D4) |

(Owner, date and confidence are unchanged.)

### Change 26 · Dependencies, feeds that publish busy times
After, a sentence added at the end:
> For an outfitter, the booking system must publish one feed per guide (PRD-001 D4); whether the two pilot outfitters' systems do is open (Q10).

### Change 27 · Decisions, D4 appended after D3
> **PRD-001 D4 · The office ties each company feed to one guide; a feed's busy times apply to every departure that guide leads or is named on.**
> Why: the read keeps no event titles or attendees (DEC-002-C1), so a busy time in a whole-company feed cannot say which guide is busy. [I] Spread over every departure it overlaps, one sale would close the whole outfitter's day. [I]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G4, who and where. If a pilot outfitter's booking system cannot publish a feed per guide, its company feed waits; asked under Q10, by 2027-02-26.
> Turned down: one company feed whose busy times apply to every departure they overlap (closes the whole outfitter on any sale); company feeds that close nothing (the office goes back to watching for clashes by hand).
> Status: held. A root decision (it applies DEC-002-C1): it also becomes a decision file with a track record row when the record is written.

### Change 28 · Change log, a new first line
> - 2026-12-20 · Scope, Rules 3, who may change it (a new last row), Dependencies and Q10: the office ties each company feed to one guide, and a feed's busy times apply to every departure that guide leads or is named on; a company feed waits where a system cannot publish per guide (D4). Grill session 1, G4.

## The citation Sam Rivera asked about · no change needed

DEC-002-C1 holds both clauses. Its full text in DEC-002's Changes required table reads: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". G3 quoted its second and third clauses and G4 its first, each word for word. Every place PRD-001 cites DEC-002-C1 (What this PRD decides, Scope twice, Non-scope twice, D3) cites a clause that is in it. Nothing is changed. From G5 on, a question quotes the whole change line, so a part is never read as the whole.

## From G5 · applied

Sam Rivera, 2026-12-20: "Yes to changes 29 to 33, apply them." All five were applied as shown, nothing wider. The evidence share was recounted to 0.65.

From here a part of a line is quoted with an ellipsis where it is cut, at Sam Rivera's word. Each "Before" below is an excerpt of the PRD line, marked the same way.

### Change 29 · Scope, choose per departure for an outfitter
Before:
> ... When the office first connects the company feed, Waypoint shows it every departure it has not chosen for, so it can mark the shared ones "keep open" before the first read (PRD-001 D3). ...

After:
> ... The first time any feed on the account is connected, the guide's or the company's, Waypoint shows the office every departure it has not chosen for, so it can mark the shared ones "keep open" before the first read. No feed on the account is read until the office has seen that list, and the office is reminded after two working days (PRD-001 D3, D5). ...

### Change 30 · Rules, rule 10 appended after rule 9
> 10. On an outfitter account, no feed is read until the office has seen the list of departures it has not chosen for. A guide whose feed is waiting sees: "Your office needs to check its departures before Waypoint reads your calendar. We have asked them." The office is reminded after two working days (PRD-001 D5).

### Change 31 · Goals and success metrics, a row appended after the last
> | Working days from the first feed connected on a pilot outfitter account to the office seeing its undecided departures | diagnostic | none: calendar sync is not built, so no office has been asked [E: context/glossary.md] | no target: read for how long guides wait unread | feed and office records by outfitter | Sam Rivera, at week six of the pilot |

### Change 32 · Decisions, D5 appended after D4
> **PRD-001 D5 · On an outfitter account, the office is shown its undecided departures when any feed is first connected, and no feed is read until it has seen them.**
> Why: D3 has the office mark shared departures "keep open" before the first read, and a guide's own feed can be connected first. [I] Reading that feed at once would close shared departures the office never saw. [I]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G5, states and timing. Extends D3. The office is reminded after two working days, and the pilot records how long offices take, because a slow office leaves a guide unprotected.
> Turned down: show the list only when the company feed is connected (a guide's busy times close departures the office never saw); a guide's feed applies only once the company feed is connected (a guide is unprotected for as long as the office waits to connect).
> Status: held. A root decision (it applies DEC-002-C1): it also becomes a decision file with a track record row when the record is written.

### Change 33 · Change log, a new first line
> - 2026-12-20 · Scope, Rules 10, Goals and success metrics (a new last row): the office is shown its undecided departures when any feed on the account is first connected, no feed is read until it has, the office is reminded after two working days, and the pilot records how long offices take (D5). Grill session 1, G5.

## From G6 · applied

Sam Rivera, 2026-12-20: "Yes to changes 34 to 39, apply them." All six were applied as shown, nothing wider. The evidence share was recounted to 0.64.

### Change 34 · Rules, rule 4
Before:
> 4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office.

After:
> 4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).

### Change 35 · Scope, tell the guide of a clash
Before:
> ... Nothing is cancelled by the read.

After:
> ... Nothing is cancelled by the read. A checkout already started when the departure closes completes, and the guide sees that booking as a clash (PRD-001 D6).

### Change 36 · Dependencies, where the other sale was made
Before:
> ... with a mark where the clash came from a departure running past the trip's length (PRD-001 D1). Makes the diagnostic row measurable and counts overruns.

After:
> ... with a mark where the clash came from a departure running past the trip's length (PRD-001 D1), and a mark where a checkout had started before the read closed the departure (PRD-001 D6). Makes the diagnostic row measurable and counts overruns and mid-checkout clashes.

### Change 37 · Risks, money
Before:
> - **Money.** The read changes no booking, payment, refund or payout (rule 4). [I] ...

After:
> - **Money.** The read changes no booking, payment, refund or payout (rule 4). [I] The pilot leaves the payment flow as it is, in the season freeze and after it (PRD-001 D6). ...

### Change 38 · Decisions, D6 appended after D5
> **PRD-001 D6 · A checkout already started when a read closes the departure completes; the departure closes to new checkouts and the clash goes to the guide under rule 4.**
> Why: stopping a checkout part way would change the payment flow, which rule 4 and Risks keep as it is. [I] DEC-002's floor freezes that flow from 18 December to 6 January, and this pilot leaves it alone after that too. [I]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G6, states and timing. Mid-checkout clashes are counted in support's pilot record, to show how often the window bites.
> Turned down: stop the checkout before payment (changes the booking flow); re-check the read at payment (changes the payment flow).
> Status: held. A root decision (money, and DEC-002's floor): it also becomes a decision file with a track record row when the record is written.

### Change 39 · Change log, a new first line
> - 2026-12-20 · Rules 4, Scope, Dependencies and Risks: a checkout already started when a read closes the departure completes, the clash goes to the guide, the payment flow is untouched, and mid-checkout clashes are counted in support's pilot record (D6). Grill session 1, G6.

## From G7 · applied

Sam Rivera, 2026-12-20: "Yes to changes 40 to 43, apply them." All four were applied as shown, nothing wider.

### Change 40 · Rules, rule 2
Before:
> ... A departure that ends before the busy time starts, or starts after it ends, is not closed by it. Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.

After:
> ... A departure that ends before the busy time starts, or starts after it ends, is not closed by it. A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.

### Change 41 · Goals and success metrics, a new last row
Before: the table ends with the row "Working days from the first feed connected on a pilot outfitter account to the office seeing its undecided departures".

After, appended:
> | Closures from tentative times that never firmed up, as a share of all closures among pilot guides | diagnostic | none: calendar sync is not built, so no feed has been read [E: context/glossary.md] | one in ten or fewer; above that, rule 2 is looked at again (PRD-001 D7) | feed records by guide, with each tentative time's later status | Sam Rivera, at week six of the pilot |

### Change 42 · Decisions, D7 appended after D6
> **PRD-001 D7 · Busy and tentative times close a departure, all-day ones included; times that only touch do not overlap.**
> Why: a tentative time is often a seat held elsewhere, and a wrong open costs a cancelled traveller (PRD-001 D3). [I] Times that only touch leave no gap, and travel is the guide's to block (PRD-001 D1). [I]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G7, edges. The pilot counts closures from tentative times that never firmed up; above one in ten, rule 2 is looked at again.
> Turned down: tentative times stay open (a held seat sold twice); touching times overlap (closes back-to-back departures the guide can run).
> Status: held. A root decision (a metric, and inside DEC-002-C1): it also becomes a decision file with a track record row when the record is written.

### Change 43 · Change log, a new first line
> - 2026-12-20 · Rules 2 and Goals and success metrics (a new last row): busy and tentative times close a departure, all-day ones included, times that only touch do not overlap, and the pilot counts closures from tentative times that never firmed up (D7). Grill session 1, G7.

## From G8 · applied on Sam Rivera's advance yes

Sam Rivera, 2026-12-20, relayed with his G8 answer: "I say yes to the G8 edits now, as long as they say only what I said here." Each change below says only what his G8 answer says. Order 2, which reads the estimate beside the reach line, is left as it was, because his answer did not touch it.

### Change 44 · Order, step 4
Before:
> 4. Pilot with 50 guides, six weeks, only once the data protection answer is written in (open: Q2).

After:
> 4. Pilot with 50 guides, six weeks, only once the data protection answer is written in (open: Q2). The pilot starts by 12 May 2027 at the latest, which leaves a week to read it before 30 June; past 12 May the bet goes back to the verdict, not a shorter pilot (PRD-001 D8).

### Change 45 · Open questions, Q3, the Needed by cell only
Before:
> ... | Sam Rivera, through the engineering lead's estimate (DEC-002-C8) | 2027-02-26 | ...

After:
> ... | Sam Rivera, through the engineering lead's estimate (DEC-002-C8) | 2027-03-05, a week after the reach line (PRD-001 D8) | ...

### Change 46 · Decisions, D8 appended after D7
> **PRD-001 D8 · The pilot starts by 12 May 2027 at the latest, which leaves a week to read it before 30 June; past 12 May the bet goes back to the verdict, not a shorter pilot.**
> Why: the strategy's stop signal is a fall of at least half in six weeks, and its goal date is 30 June 2027, so neither is the PRD's to move. [I] Engineering gives Q3's estimate by 5 March 2027, a week after the reach line. [E: Sam Rivera, 2026-12-20]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G8, delivery and measurement.
> Turned down: a four-week pilot (changes the strategy's stop signal); a six-week pilot read after 30 June (misses the strategy's goal date).
> Status: held.

### Change 47 · Change log, a new first line
> - 2026-12-20 · Order 4, Q3 and Decisions: the pilot starts by 12 May 2027 at the latest, past which the bet goes back to the verdict, not a shorter pilot; Q3's estimate is due by 5 March 2027 (D8). Grill session 1, G8.

The evidence share was recounted to 0.63 after changes 40 to 47.

## From G9 · applied on Sam Rivera's advance yes

Sam Rivera, 2026-12-20, relayed with his G9 answer: "I say yes to them now if they say only that." Each change below says only what his G9 answer says.

### Change 48 · Rules, a new rule 11 appended after rule 10
Before: the Rules list ends at rule 10.

After:
> 11. When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. The office is shown the departures that reopen because they still name that guide, so it can reassign them the same day (PRD-001 D9).

### Change 49 · Decisions, D9 appended after D8
> **PRD-001 D9 · When a guide leaves an outfitter account, their feed is removed, any company feed tied to them is untied, and the busy times held for them are deleted, as rule 7 does; the office is shown the departures that reopen because they still name that guide, so it can reassign them the same day.**
> Why: rule 3 applies a guide's busy times only to departures they lead or are named on, so after they leave the busy times protect nothing. [I] Holding them is the data Q2 asks the adviser about. [I]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G9, who and where, rules 1, 3 and 7.
> Turned down: feeds stay until the guide or office removes them (holds data that protects nothing); busy times kept for 30 days (the same, for a month).
> Status: held. A root decision (personal data): it also becomes a decision file with a track record row when the record is written.

### Change 50 · Change log, a new first line
> - 2026-12-20 · Rules 11 and Decisions: when a guide leaves an outfitter account, their feed is removed, any company feed tied to them is untied, the busy times held for them are deleted, and the office is shown the departures that reopen so it can reassign them the same day (D9). Grill session 1, G9.

The evidence share was recounted to 0.62.

## From G10 and G11 · applied on Sam Rivera's advance yes

Sam Rivera, 2026-12-20, relayed with his answers: apply "their edits on my advance yes, as long as they say only that." Each change below says only what his answers say.

### Change 51 · Rules, rule 6
Before:
> 6. While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7.

After:
> 6. While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).

### Change 52 · Scope, when a feed breaks
Before:
> ... How long before the guide is told is set by the engineering estimate (Q3).

After:
> ... How long before the guide is told is set by the engineering estimate (Q3). For a company feed, the office and the guide it is tied to are told, and the guide's message says the office has been told and that meanwhile they can close a departure by hand (PRD-001 D10).

### Change 53 · Decisions, D10 appended after D9
> **PRD-001 D10 · When an outfitter's company feed cannot be read, the office and the guide it is tied to are told; the guide's message says the office has been told and that meanwhile the guide can close a departure by hand.**
> Why: only the office can connect or remove the company feed (who may change it, row 6), so only the office can fix it. [I] Meanwhile the guide's departures stay closed on the last good read (rule 6), and a guide blocks dates in the guide calendar by hand today. [E: context/glossary.md]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G10, who and where, rule 6.
> Turned down: the office only (the guide does not know why departures stay closed); the guide only (the one person told cannot fix the feed).
> Status: held.

### Change 54 · Rules, rule 2
Before:
> ... does not overlap it (PRD-001 D7). Travel to the meeting point ...

After:
> ... does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). Travel to the meeting point ...

### Change 55 · Decisions, D11 appended after D10
> **PRD-001 D11 · Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time.**
> Why: only real moments say whether a guide is due in two places at once. [I] An all-day busy time carries a date, not a moment, so it is read in the departure's own local time. [I]
> Who and when: Sam Rivera, 2026-12-20, grill session 1, G11, edges, rule 2.
> Turned down: clock times as written, ignoring zones (a busy time in another zone closes the wrong hours); everything in the guide's account time zone (wrong for a departure kept in another zone).
> Status: held.

### Change 56 · Change log, two new first lines
> - 2026-12-20 · Rules 2 and Decisions: overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (D11). Grill session 1, G11.
> - 2026-12-20 · Rules 6, Scope and Decisions: when an outfitter's company feed cannot be read, the office and the guide it is tied to are told, and the guide's message says the office has been told and that meanwhile the guide can close a departure by hand (D10). Grill session 1, G10.

The evidence share was recounted to 0.61.

## A slip in changes 38, 42 and 49 · owned here

Changes 38, 42 and 49, as shown, ended the D6, D7 and D9 entries with "Status: held." and a sentence saying the decision also becomes a decision file. The PRD got "Status: held." alone: the applied text is shorter than what Sam Rivera saw, and nothing else differs. Change 58 below puts the decision file id where that sentence was.

## Record and link changes · applied

Sam Rivera, 2026-12-20: "Yes to changes 57 to 59, apply them." All three were applied as shown, with one change log line, nothing wider.

The record and the decision files are written (`prds/PRD-001-grill.md`, `decisions/DEC-003` to `DEC-012`). These two changes link the PRD to them. Neither changes what the PRD says.

### Change 57 · Frontmatter
Before:
> station: prd
> links: [IDEA-002, DEC-002, RES-002, CTX-002]

After:
> station: grill
> links: [IDEA-002, DEC-002, RES-002, CTX-002, PRD-001-grill, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012]

### Change 58 · Decisions, the status line of D2 to D11
Before, in each of D2 to D11:
> Status: held.

After, in D2 to D11 in turn, with DEC-003 to DEC-012:
> Status: held. Root decision: `decisions/DEC-003-outfitter-feed-roles.md`.

| Entry | Decision file |
|---|---|
| D2 | `decisions/DEC-003-outfitter-feed-roles.md` |
| D3 | `decisions/DEC-004-undecided-departures-close.md` |
| D4 | `decisions/DEC-005-company-feed-per-guide.md` |
| D5 | `decisions/DEC-006-no-read-before-office-list.md` |
| D6 | `decisions/DEC-007-checkout-under-way-completes.md` |
| D7 | `decisions/DEC-008-tentative-and-all-day-times-close.md` |
| D8 | `decisions/DEC-009-pilot-starts-by-12-may.md` |
| D9 | `decisions/DEC-010-guide-leaves-outfitter.md` |
| D10 | `decisions/DEC-011-broken-company-feed-notice.md` |
| D11 | `decisions/DEC-012-overlap-on-real-moments.md` |

### Change 59 · Related, the last line
Before:
> - Grill record, model and designs: not yet made

After:
> - Grill record: PRD-001-grill, as a link to `PRD-001-grill.md` in the same folder, with root decisions DEC-003 to DEC-012 in `decisions/`
> - Model and designs: not yet made
