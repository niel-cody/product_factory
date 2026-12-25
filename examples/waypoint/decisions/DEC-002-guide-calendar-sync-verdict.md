---
id: DEC-002
type: verdict
title: Guide calendar sync, verdict
status: approved
station: verdict
owner: Sam Rivera
links: [IDEA-002, RES-002, CTX-002, DEC-033, DEC-058, DEC-059, DEC-060, DEC-061]
sources: [ideas/IDEA-002-guide-calendar-sync.md, research/RES-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/personas/README.md, decisions/DEC-001-private-group-departures-verdict.md]
evidence: 0.51
updated: 2027-03-10
graded: pass
light: amber
---

# Guide calendar sync, verdict

## Recommendation

**Go, confidence medium (0.55).** Write the PRD for IDEA-002 now, for a read of busy and free times only, sized to the share of double-bookings a read can reach, with the January reach line read before any build.

Proto-personas in this council: PER-009 the anti-persona, the operator who wants Waypoint as a back office. No proto-persona sat on the user panel side.

- Double-bookings were 2.6% of bookings over the 12 weeks to 29 November and 2.8% in the last four. [E: signals/2026-11-30-booking-funnel.csv]
- 55 of the 100 most recent double-bookings began somewhere a read of busy and free times could have caught. [E: signals/2026-12-14-double-booking-cause-review.md]
- Reading the guide's own calendar is bet 1 of the strategy. [E: context/strategy.md]
- Every success criterion is met, no score is under 3 and confidence sits above the medium bar, which is what a Go needs under the verdict rules. [I]
- The sharpest risk if Sam Rivera signs as it stands: the 55 of 100 comes from one reviewer in the shoulder season, so the PRD could be sized for a reach the ski touring peak does not show, and the strategy's pilot stop signal sits just under that reach. [I]

## The decision

Should IDEA-002, calendar sync to stop guides double-booking trips, go to a PRD now, wait at the verdict station for named evidence, or be dropped? Sam Rivera, product manager, decides.

| Option | What it means |
|---|---|
| A. Go, busy and free times only | Write a PRD now for Waypoint reading the busy and free times in a guide's external calendar feed and blocking them in the guide calendar, tested as the strategy's bet 1 |
| B. Go, wider read | Write a PRD now that also reads seat counts from outfitters' booking systems, past the strategy's rule of busy and free times only |
| C. Not yet | Wait for a cause review of January's double-bookings and for the second cancellation reason's four weeks to end on 8 January, then run the verdict again |
| D. No | Drop the idea |

The council backed A, changed in round 3 so that the outfitter's office chooses which departures a busy time closes (DEC-002-C1). Every direction in the evidence table is set against that option.

## Success criteria

Written before round 1 on 20 December 2026.

1. The problem is real: at least two independent kinds of source show guides double-book because their real calendar sits outside Waypoint, and that it costs travellers, guides or Waypoint.
2. We know who has it: the personas with the problem are named, any proto-persona among them is marked, and any grid cell it touches with no persona is named.
3. The metric can be read: double-bookings as a share of bookings has a baseline from a source, and the record says what the count may miss.
4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.
5. It fits the strategy: it serves a bet in the strategy, and the record says how much of the strategy's double-booking goal a read of busy and free times can reach.

Confidence bar for Go: medium (0.5) or above. Capped at medium for this run, because no lenses, seats or behavioural read are installed.

## Who sat

| Member | Kind | File | Mark | Why seated |
|---|---|---|---|---|
| PER-001 The solo guide whose real calendar lives elsewhere | persona | [solo-guide.md](../context/personas/solo-guide.md) | | Keeps the real calendar on a phone and copies it by hand; cell guide-solo-several |
| PER-002 The outfitter's booking manager | persona | [outfitter-booking-manager.md](../context/personas/outfitter-booking-manager.md) | | Types a booking system into Waypoint by hand and runs shared departures; cell guide-outfitter-several |
| PER-003 The new guide in a first season | persona | [new-guide.md](../context/personas/new-guide.md) | | Sells only on Waypoint today, with a shop rota alongside; cell guide-solo-main |
| PER-004 The traveller who plans around the trip | persona | [traveller-who-plans-around-the-trip.md](../context/personas/traveller-who-plans-around-the-trip.md) | | The traveller side: double-booked, and has been cancelled on before; cell traveller-self-several |
| PER-007 The outfitter owner who decides where to list | seat, buyer | [seat-outfitter-owner.md](../context/personas/seat-outfitter-owner.md) | | Pays commission and decides whether the business stays listed in its busiest month |
| PER-009 The operator who wants Waypoint as a back office | anti-persona | [anti-operator-wants-a-back-office.md](../context/personas/anti-operator-wants-a-back-office.md) | proto-persona | Asks only whether an option pulls Waypoint towards running an outfitter's office |

- No seated member is stale, because every seated file was last validated within 90 days of 20 December 2026. [E: context/personas/README.md]
- PER-001 and PER-002 count as one voice on any calendar or availability question, because they agreed on four of five calibration questions. [E: context/personas/README.md]
- The panel README says PER-007 rests on the same two interviews as PER-002, so on calendar questions they count as one voice too. [E: context/personas/README.md]
- So on this decision the three guide-side members with a calendar to read are one voice, and the round 1 split between PER-002 (B) and PER-007 (A) is a split inside that voice. [I]
- The seats are persona files with pays, signs and can say no lines, so no member is marked brief incomplete. [I]

**Left out**

- PER-005 The parent booking for the family: its stake here is a booked seat that does not exist on the day, which PER-004 holds for the traveller side, so seating both would repeat one answer. [I]
- PER-006 The corporate team organiser (proto-persona): its stake is booking a group as one, which is IDEA-001, not the guide's calendar. [I]
- PER-008 The lead guide who makes the safety call: a read of busy times does not change who decides whether a trip runs or how big a group is, so it holds no floor on this decision. [I]
- PER-010 to PER-014, the test personas: they test a build, not whether to make one, so they do not sit. [I]

**Not in the room**

- Chief executive, finance and product seats: the team is nine engineers and two designers, and the strategy makes three bets. [E: context/strategy.md]
- A Go commits part of that team's time to one bet. [I]
- No seat file exists in the factory's councils folder, so nobody weighed what else that time could buy. [I]
- Legal and risk, and security and privacy seats: the strategy says reading a guide's calendar means holding data about their other clients. [E: context/strategy.md]
- No such seat file exists and this install has no vertical starter with a risks file, so the hard floors come from the strategy alone. [I]
- Engineering, data and operations seats: the research brief names delivery as its blind spot, covering how reliably feeds can be read, how often they must be refreshed and what a broken feed does. [E: research/RES-002-guide-calendar-sync.md]
- Support seat: who answers a guide whose feed breaks, or a traveller still double-booked after a read is live; no seat file exists. [I]
- Behavioural read: how many guides would connect a feed at all is an adoption question, and no behavioural read file exists. [I]
- Design lenses: none installed, and little is lost at this station because there is no screen yet. [I]
- The first-time traveller, the panel's gap that matters, has no persona. [E: context/personas/README.md]
- One of the six flagged double-booking tickets came from a couple on their first booking on Waypoint. [E: signals/2026-11-24-support-thread-export.md]

Because no lenses, seats or behavioural read are installed, confidence is capped at medium. [I] The council ran one member after another in one context, so it was not independent, which is a further reason not to read the agreement on A as strong. [I]

## Findings

Round 1 answers, shortened. A member's own words and positions point to the council transcript, `factory/runs/RUN-2026-12-20-2/council-transcript.md`. Facts the chair adds beside them carry their own labels, checked against the file they cite.

### PER-001 The solo guide whose real calendar lives elsewhere (persona)

Verdict: pass with changes. Backs A. (council transcript)

- In its own words, its phone calendar is the real one and Waypoint a copy updated on a Sunday night. (council transcript)
- It wants busy and free times only, because its calendar holds other people's names, and no new place to type phone bookings. (council transcript)
- 31 of the 100 recent double-bookings began in a guide's own calendar, a kind of calendar that publishes a feed. [E: signals/2026-12-14-double-booking-cause-review.md]
- Three guides who take phone sales told support they now write phone bookings into their own calendar straight away. [E: signals/2026-12-14-double-booking-cause-review.md]
- So a phone booking written into the guide's own calendar at once becomes one a read can catch. [I]
- It says no if connecting means giving Waypoint event titles or clients' names, and changes its mind if a read lets clashes through often enough that it still copies by hand. (council transcript)

### PER-002 The outfitter's booking manager (persona)

Verdict: pass with changes. Backs B. (council transcript)

- In its own words, a read of busy and free times does not fit a departure with ten boats, and without seat counts it is back to typing the shared days. (council transcript)
- 14 of the 100 recent double-bookings began in an outfitter's booking system, and six of those were seat counts on a shared departure. [E: signals/2026-12-14-double-booking-cause-review.md]
- In one interview, a clash came from the tourist office booking six seats on a day Waypoint showed seven left. [E: signals/2026-11-18-guide-interviews.md]
- A busy time that shuts a whole shared departure would stop the seats still left on it from selling, because such a departure is sold seat by seat. [I]
- It says no to a read that closes the whole departure whenever one seat sells elsewhere. (council transcript)
- It would change its mind if the office could choose, departure by departure, whether a busy time closes it. (council transcript)

### PER-003 The new guide in a first season (persona)

Verdict: pass with changes. Backs A. (council transcript)

- In its own words, this is not for it yet, and it is not against it, because it will need sync once direct clients come. (council transcript)
- It asks that connecting a calendar stays optional and out of the listing form. (council transcript)
- The new guide interviewed sells only on Waypoint, and the notes say calendar sync matters less to him now. [E: signals/2026-11-18-guide-interviews.md]
- The rota cases in the cause review all came from guides who also work shifts at a shop or centre, and a rota or printed sheet publishes no feed. [E: signals/2026-12-14-double-booking-cause-review.md]
- So a read would not have caught the near misses a new guide has with a shop rota. [I]
- It says no if connecting a calendar becomes a required step when listing a trip. (council transcript)

### PER-004 The traveller who plans around the trip (persona)

Verdict: pass with changes. Backs A. (council transcript)

- In its own words, it wants the seat it booked to exist, and does not want to be told the calendar is fixed when it is half fixed. (council transcript)
- Two of the six double-booked travellers in the flagged tickets said it had happened to them before. [E: signals/2026-11-24-support-thread-export.md]
- 17 of the 100 recent double-bookings began in a phone sale not written into any calendar, the largest group with no feed. [E: signals/2026-12-14-double-booking-cause-review.md]
- A guide cancellation is a guide cancelling a confirmed booking for any reason, weather and minimum group size included. [E: context/glossary.md]
- So a read alone cannot take the share of traveller tickets about availability and cancellations below the strategy's 15%, because part of that share is cancellations no calendar can stop. [I]
- It says no if Waypoint tells travellers the calendar is synced or live while about half of clashes are still possible. (council transcript)

### PER-007 The outfitter owner who decides where to list (seat, buyer)

Verdict: pass with changes. Backs A. (council transcript)

- In its own words, clashes in the busiest month are what put leaving on the table, and a read in place before next October keeps the business listed. (council transcript)
- It does not need seat counts read, and sees no reason in the freeze to wait for a PRD. (council transcript)
- One outfitter has considered taking the company off Waypoint for October next year, and Waypoint brings about 30% of its bookings. [E: signals/2026-11-18-guide-interviews.md]
- SummitSeat says calendar import is coming, by its own pages. [E: signals/2026-11-20-competitor-pricing.md]
- Trailhaus already reads a calendar feed every 15 minutes, by its own pages. [E: signals/2026-11-20-competitor-pricing.md]
- The strategy's freeze covers changes to the booking or payment flow between 18 December and 6 January. [E: context/strategy.md]
- Writing a PRD changes nothing in that flow, so the freeze does not stop it. [I]
- It says no if the read reaches outfitters only after October 2027. (council transcript)

### PER-009 The operator who wants Waypoint as a back office (anti-persona; proto-persona)

Verdict: pass with changes. Backs A. (council transcript)

- On its one question: option A does not pull Waypoint towards it; option B partly does, because a live seat count per departure is the first piece of a booking system. (council transcript)
- It expects the next ask after seat counts to be bookings written back into the outfitter's system. (council transcript)
- The strategy will not make Waypoint a booking system for outfitters, with no rotas, staff management or accounting. [E: context/strategy.md]
- Trailhaus writes its bookings back to the guide's calendar. [E: signals/2026-11-20-competitor-pricing.md]
- It says no to a PRD that lists seat counts, write-back into the outfitter's system or guide allocation as scope. (council transcript)

## Evidence

Directions are set against option A as changed in round 3: a read of busy and free times only, with the outfitter's office choosing which departures a busy time closes.

| # | Item | Source | For or against | Weight |
|---|---|---|---|---|
| 1 | 656 double-bookings in 24,975 bookings over the 12 weeks to 29 November (2.6%); 203 of 8,408 in the first four weeks (2.4%) and 230 of 8,337 in the last four (2.8%); 656 of 921 guide cancellations | [E: signals/2026-11-30-booking-funnel.csv] | for | 4 |
| 2 | The part a read reaches: 61 of the 100 most recent double-bookings began in a place that publishes a feed, less six seat counts on a shared departure, leaves 55 a read of busy and free times could have caught | [E: signals/2026-12-14-double-booking-cause-review.md] | for | 3 |
| 3 | The part it does not: 17 phone sales, nine website booking tools or email bookings, eight rotas or printed sheets, six seat counts and five unknown; with all 55 removed, the last four weeks' 2.76% would fall to about 1.2%, against a goal below 0.5% | [E: signals/2026-12-14-double-booking-cause-review.md] [E: signals/2026-11-30-booking-funnel.csv] [E: context/strategy.md] [I] | against | 3 |
| 4 | 251 of 702 traveller tickets in October (36%) were about availability, a guide cancellation or a double-booking, up from 29% in July | [E: signals/2026-11-24-support-thread-export.md] | for | 3 |
| 5 | That ticket share counts guide cancellations for any reason, weather and minimum group size included; in the flagged sample two tickets were cancellations for weather or minimum group size and five were tagged policy-unclear, none of which a read touches | [E: context/glossary.md] [E: signals/2026-11-24-support-thread-export.md] [I] | against | 2 |
| 6 | Six of the 15 flagged tickets were double-bookings, with £440 refunded and £35 in credit; two of those travellers said it had happened before, and one booked a similar course on another site the same day | [E: signals/2026-11-24-support-thread-export.md] | for | 2 |
| 7 | Of the eight app reviews rated 1 or 2, six are about double-bookings or a lost hold; one guide asks Waypoint to read their calendar, and one traveller has stopped trusting the availability shown | [E: signals/2026-11-26-app-store-reviews.md] | for | 3 |
| 8 | Five of six guides interviewed keep their real availability outside Waypoint and copy it in by hand, one for about 40 minutes a week and one office for about six hours a week; one guide blocks whole weeks to avoid clashes | [E: signals/2026-11-18-guide-interviews.md] | for | 3 |
| 9 | Three of six guides said directly they would move more trade to Waypoint if it read their calendar; one outfitter that gets about 30% of its bookings from Waypoint has considered leaving for October next year | [E: signals/2026-11-18-guide-interviews.md] | for | 2 |
| 10 | Two of the six guides interviewed had raised a support ticket in the last quarter, so the group leans towards guides who talk to Waypoint and may overstate the share who copy by hand | [E: signals/2026-11-18-guide-interviews.md] [I] | against | 2 |
| 11 | The new guide sells only on Waypoint, and sync matters less to him until direct clients come, so a guide who sells only on Waypoint has no sales elsewhere for a read to catch | [E: signals/2026-11-18-guide-interviews.md] [I] | against | 1 |
| 12 | Trailhaus reads a calendar feed in the standard iCalendar format from any calendar app every 15 minutes and blocks those times; SummitSeat says import is coming; both from the competitors' own pages | [E: signals/2026-11-20-competitor-pricing.md] | for | 2 |
| 13 | Three guides who take phone sales now write phone bookings into their own calendar straight away, which moves those sales into a place a read can see | [E: signals/2026-12-14-double-booking-cause-review.md] [I] | for | 1 |
| 14 | Bet 1 of the strategy is to read the guide's own calendar, tested in a pilot with 50 guides who list elsewhere too | [E: context/strategy.md] | for | 3 |
| 15 | Reading a guide's calendar means holding data about their other clients, and no signal or context file says what the law asks of holding a guide's busy times | [E: context/strategy.md] [E: research/RES-002-guide-calendar-sync.md] | against | 2 |
| 16 | Any bet has to fit a team of nine engineers and two designers, and no file in the workspace estimates what a read costs to build and run | [E: context/strategy.md] [I] | against | 1 |
| 17 | The strategy reads only busy and free times, never event titles or attendees, and will not become a booking system for outfitters | [E: context/strategy.md] | bears only on B, which the council dropped; A keeps to it, so it is not weighed | 5 |

Weighed once, after the directions were set: for 26 (items 1, 2, 4, 6, 7, 8, 9, 12, 13, 14), against 11 (items 3, 5, 10, 11, 15, 16). Item 17 is left out of both totals because it bears only on an option nobody backs. [I]

- One outfitter's clash came from the tourist office booking six seats on a day Waypoint showed seven left. [E: signals/2026-11-18-guide-interviews.md]
- That is a seat count of the kind item 3 already counts, so it is not entered again. [I]
- One guide's availability sits partly in a ski school roster app she cannot export from. [E: signals/2026-11-18-guide-interviews.md]
- That is a rota with no feed, of the kind item 3 counts, so it is not entered again either. [I]

Against was searched on purpose: who would not want this (the guide with no other channel, item 11; a sample that leans to engaged guides, item 10), what a read cannot reach (items 3 and 5), what it costs and who carries it (items 15 and 16), and whether it has been tried (item 12, which is for). [I]

**Gaps:** how often a refreshed read still lets a double-booking through, which nobody has measured for Trailhaus or anyone else (ask the interviewed guides who also list there); the cause mix in the ski touring peak (a January cause review); the double-booking count under the second cancellation reason (its four weeks end on 8 January); how many guides would connect a feed (bet 1's pilot); what the law asks of holding busy times (a data protection adviser); what a read costs to build and run (an engineering estimate); whether a moved traveller is recorded as a cancellation, as the glossary assumes (the booking records). These are the gaps because no workspace file holds any of them. [I]

## Scores

| Dimension | Score | Reason | Evidence |
|---|---|---|---|
| Desirability | 4 | Interviews, tickets, reviews, the funnel and the cause review agree, and guides already change what they do (copying by hand each week, blocking whole weeks); not 5, because nobody has measured how many guides would connect a feed and the interview sample leans to engaged guides [I] | 1, 4, 6, 7, 8, 9, 10, 11 |
| Feasibility | 3 | A competitor reads calendar feeds every 15 minutes and 61 of 100 recent cases began in a place with a feed, but no engineering estimate exists, how much a refreshed read lets through is unknown, and shared departures need the office's choice [I] | 2, 3, 12, 16 |
| Viability | 3 | The cost of the problem is measured (the rate, the ticket share, refunds, an outfitter weighing leaving), but the cost to build and run a read and what the law asks are unknown, so it pays back on assumptions [I] | 1, 4, 6, 9, 15, 16 |
| Strategic fit | 5 | It is bet 1 of the strategy [E: context/strategy.md]; a read alone cannot reach the 0.5% goal, which sets the size of the PRD's target, not whether the idea fits the bet [I] | 3, 14 |

No score rests only on assumptions, so none is capped. [I] No score is below 3. [I]

## Related ideas

| Idea | Call | Why |
|---|---|---|
| IDEA-001 Private departures so a group books and pays as one | overlap, linked both ways already | A group cannot book as one whatever the calendar says, so the problems differ [I]; DEC-001-C7 holds any build of private departures until guide calendar sync is live [E: decisions/DEC-001-private-group-departures-verdict.md], so this verdict bears on when IDEA-001 can be built [I] |
| Trip rules shown before booking | overlap, not yet an idea | Shares the symptom of a guide cancelling a booked seat, but its cause is a rule the traveller was not shown; held in the triage table of RUN-2026-12-04-1, so there is nothing to link [I] |

No duplicate, and no match at station 4 or later, because `ideas/` holds only IDEA-001 and IDEA-002 and IDEA-001 sits at station 3 with a Not yet. [I]

## Clashes

| # | Clash | Side A | Side B | Real or cosmetic | Ended in round | Outcome | Change |
|---|---|---|---|---|---|---|---|
| 1 | Read seat counts from outfitters' booking systems, or busy and free times only | PER-002: without seat counts a shared departure is either shut whole or missed, so the office goes back to typing (council transcript) | PER-009 (proto-persona): a live seat count per departure is the first piece of a booking system, and the next ask would be write-back (council transcript) | real | 3 | changed option: read busy and free times only; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand | DEC-002-C1 |
| 2 | Phone sales | PER-004: do something about phone sales, the largest group a read misses (council transcript) | PER-001: no new place to type phone bookings; they go in the guide's own phone calendar (council transcript) | cosmetic: both want phone sales to reach a calendar the read can see | 1 | closed: a prompt for guides to write phone bookings into their own calendar at once | DEC-002-C3 |
| 3 | Go now, or Not yet until the January review | Every member backed a Go, A or B, in round 1 (council transcript) | No member backed C or D. The chair puts C's case: the 55 of 100 comes from the shoulder season, and the review notes the ski touring peak may differ [E: signals/2026-12-14-double-booking-cause-review.md]; the second cancellation reason cannot be read until 8 January [E: signals/2026-12-14-double-booking-cause-review.md]; the pilot stop signal is a fall of at least half [E: context/strategy.md] | real, raised by the chair | 1 | accepted trade-off: Go to a PRD now; what is given up is knowing the peak-season mix before the PRD is written, and the PRD may need re-sizing if the January review falls under the January reach line | DEC-002-C6 |

Clash 1 settled with PER-009 shifting in round 3 once seat counts were off the table. (council transcript) It leaves six of the 100 recent cases unreached by design, which item 3 already counts against A. [I]

On clash 3: the agreement on a Go can be trusted only in part. [I] Round 1 was not independent, and the three guide-side members with a calendar to read count as one voice, so the room was thinner than six members suggest. [I] The chair resolved it on the cheaper option to undo, because a PRD changes nothing in the booking flow and can be stopped at the grill, while waiting gives up the weeks before the peak in which the PRD could be written and grilled. [I] The January reach line is read by 26 February 2027, before any build, so the measured peak mix still decides whether build time is spent. [I]

## Output contract

| Part | Value |
|---|---|
| Baseline | Double-bookings were 230 of 8,337 bookings, 2.8%, in the four weeks to 29 November [E: signals/2026-11-30-booking-funnel.csv]; 55 of the 100 most recent began where a read of busy and free times could have caught them [E: signals/2026-12-14-double-booking-cause-review.md] |
| Trade-off | What waits while this is built: time from a team of nine engineers and two designers that bets 2 and 3 also need [E: context/strategy.md]; no file estimates the build, so how long they wait is unknown [I]. The 45 of 100 a read does not reach stay, so the strategy's 0.5% goal needs more than this read [I] |
| Confidence | Medium, 0.55, against a bar of medium (0.5); no higher than the research brief's 0.6, because the Go rests on that brief's 55 of 100, and set below it because no lenses, seats or behavioural read sat and the council was not independent [I]. It would rise if the January review shows 61 or more of 100 began where a read could catch them; it would fall, and the verdict turns, if fewer than 50 did [I] |
| Check date | 2027-02-26: read the January cause review's count of double-bookings a read of busy and free times could have caught (the January reach line), and the four-week double-booking share counted under both cancellation reasons, against 2.8% [I] |

## What would change the verdict

- Turns to Not yet if the cause review of the 100 most recent double-booking tickets opened in January 2027, run by the support lead with the method of the 14 December review, shows fewer than 50 of 100 began somewhere a read of busy and free times could have caught, by 2027-02-26. This is the kill line for the work, named the January reach line.
- Why 50: the strategy's pilot stop signal is a fall of at least half among pilot guides, so a reach under half means the pilot could not pass even if every pilot guide connected and the read missed nothing. [I]
- The line is read before any build starts, so a Go that passes the test cannot fail it by design. [I]

## Changes required

| Id | Change | Where (artifact and section) | Needed before | Owner |
|---|---|---|---|---|
| DEC-002-C1 | Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand | PRD for IDEA-002, scope and non-scope | next station | Sam Rivera |
| DEC-002-C2 | Size the goal to the reach: state the target for double-bookings that began in a connected feed, beside the strategy's 0.5% goal, and say that a read alone cannot reach 0.5% | PRD for IDEA-002, goals and success metrics | next station | Sam Rivera |
| DEC-002-C3 | Prompt guides to write phone bookings into their own calendar at once, so the read can see them; add no new place in Waypoint to type them | PRD for IDEA-002, scope | next station | Sam Rivera |
| DEC-002-C4 | Do not tell travellers the calendar is synced or live while the read reaches only part of the clashes | PRD for IDEA-002, rules and non-scope | next station | Sam Rivera |
| DEC-002-C5 | Keep connecting a calendar optional and out of the listing form | PRD for IDEA-002, scope | next station | Sam Rivera |
| DEC-002-C6 | Ask the support lead to repeat the cause review on the 100 most recent double-booking tickets opened in January 2027, with the 14 December method, and read it against the January reach line by 2027-02-26 | The support lead's review; PRD for IDEA-002, dependencies | launch, and read before any build starts | Sam Rivera |
| DEC-002-C7 | Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times | PRD for IDEA-002, open questions | launch, and before any pilot | Sam Rivera |
| DEC-002-C8 | Get an engineering estimate of building and running the read: refresh interval, broken feeds and support load | PRD for IDEA-002, open questions and dependencies | launch | Sam Rivera |
| DEC-002-C9 | In the pilot, record where the other sale was made for every double-booking among pilot guides, so a miss on the stop signal can be told apart from a read that works on the reach it has | PRD for IDEA-002, success metrics | launch | Sam Rivera |

## Done check

| Criterion | Met | Evidence |
|---|---|---|
| 1. The problem is real | met | The funnel, the support tickets, the app reviews, the guide interviews and the cause review are five kinds of source, and they show the cost in refunds, tickets, trust and an outfitter weighing leaving (items 1, 2, 4, 6, 7, 8, 9) |
| 2. We know who has it | met | PER-001, PER-002, PER-007 and PER-004 named, none of them a proto-persona; the first-time traveller cell with no persona is named under Not in the room |
| 3. The metric can be read | met | 2.8% in the four weeks to 29 November from the funnel (item 1); the funnel counts only cancellations for the reason already booked elsewhere and assumes moved travellers are recorded as cancellations, both named in the gaps line |
| 4. No hard floor is broken | met | The changed option reads busy and free times only and leaves the seat count with the office (clash 1, DEC-002-C1); writing a PRD changes no booking flow in the freeze; the legal question is set before any pilot (DEC-002-C7) |
| 5. It fits the strategy | met | It is bet 1 (item 14); the record says a read reaches about 55 of 100 and cannot reach 0.5% alone (item 3, DEC-002-C2) |

Every criterion is met, no blocking clash is open, every score is 3 or above and confidence is above the bar, so the call is Go. [I] It is not a stronger Go because feasibility and viability rest on unknown build cost, unknown law and a reach measured in one season. [I]

## Open questions and escalation

- The strategy's pilot stop signal, a fall of at least half in six weeks, sits just under the reach of 55 of 100, so the pilot can miss it while the read works as designed. Should the pilot also read its fall for double-bookings that began in a connected feed, beside the strategy's bar? Owner: Sam Rivera, who owns the strategy.
- What does the law ask of holding a guide's busy times? Owner: Sam Rivera, through DEC-002-C7.
- What does a read cost to build and run, and how often must it refresh? Owner: Sam Rivera, through DEC-002-C8.
- How many guides will connect a feed? Owner: Sam Rivera, through bet 1's pilot.
- Nothing was escalated: clash 1 ended in a changed option, clash 2 was cosmetic and clash 3 in an accepted trade-off.

## Sign-off

```
Owner: Sam Rivera
Decision status: held
Signed: Sam Rivera, 2026-12-20
Overrule: (blank)
```

Sam Rivera answered: "Go with changes on the busy-and-free read, as the council called it. Write the PRD. The three minors stay for DEC-002's next edit." [E: Sam Rivera, 2026-12-20]

## Rounds

The full transcript, every brief and answer word for word, is in `factory/runs/RUN-2026-12-20-2/council-transcript.md`. The members ran one after another in one context, each pass told to set aside every earlier answer. This council was not independent, because one model wrote every answer in sequence and this client could not run members apart.

### Round 1

- PER-001, pass with changes, A: its phone calendar is the real one; read busy and free times only and add no new place to type phone bookings. (council transcript)
- PER-002, pass with changes, B: a read of busy and free times does not fit a shared departure; read seat counts or the office goes back to typing. (council transcript)
- PER-003, pass with changes, A: not for it yet, but it will need it; keep connecting optional and out of the listing form. (council transcript)
- PER-004, pass with changes, A: go, but do not call the calendar fixed when it is half fixed, and reach the phone sales. (council transcript)
- PER-007, pass with changes, A: clashes in the busiest month put leaving on the table; no seat counts needed; the freeze is no reason to wait. (council transcript)
- PER-009 (proto-persona), pass with changes, A: option A does not pull Waypoint towards it; option B partly does, through seat counts. (council transcript)

### Round 2

Clash 1 went to PER-002 and PER-009. Positions travelled without names.

- PER-002, shifted: read busy and free times only, and let the office choose which departures a busy time closes; the seat-count days stay its to type. (council transcript)
- PER-009 (proto-persona), held: whatever is done about shared departures has to stay a choice the office makes, not a number Waypoint keeps. (council transcript)

### Round 3

The changed option from round 2 went to PER-009, the one member still apart.

- PER-009 (proto-persona), shifted: Waypoint reads and the office decides, so the option does not pull towards it. (council transcript)

The chair stopped after round 3. No round moved a member to C or D.

## Change log

Metadata, not claims: these lines carry no labels and do not count towards the evidence share.

- 2026-12-20: written in RUN-2026-12-20-2.
- 2026-12-20: graded pass in RUN-2026-12-20-2 with three minors, kept for the next edit at Sam Rivera's word. Approved and signed by Sam Rivera the same day; status set to approved, light amber for the owner's sign-off.
- 2026-12-21: DEC-033 added to `links`, in RUN-2026-12-21-7 (decision-log). DEC-033 rests on DEC-002-C6: the support lead's January cause review keeps first call on support's time, and REV-001's named-yes test starts no earlier than that review is read. Nothing in this decision changes. No claim or label changed.
- 2027-03-09: DEC-058 added to `links`, on Sam Rivera's yes in RUN-2027-03-08-1. DEC-058 puts solo guides first, so C1's office choice waits for the second release.
- 2027-03-10: DEC-059, DEC-060 and DEC-061 added to `links`, from PRD-002's grill session 1. Nothing in this decision changes.
