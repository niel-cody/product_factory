---
id: DEC-001
type: verdict
title: Private group departures, verdict
status: approved
station: verdict
owner: Sam Rivera
links: [IDEA-001, CTX-002, DEC-033]
sources: [ideas/IDEA-001-private-group-departures.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, signals/2026-11-30-booking-funnel.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md]
evidence: 0.60
updated: 2026-12-21
graded: pass
light: amber
---

# Private group departures, verdict

## Recommendation

**Not yet, confidence low (0.35).** Spend this half's group bookings research slot on IDEA-001 now, narrowly, write no PRD, and build nothing before guide calendar sync is live.

Proto-personas in this council: PER-006 the corporate team organiser and PER-009 the anti-persona, the operator who wants Waypoint as a back office. Their evidence shares are in their files.

- Support tickets show organisers asking to book a group as one and being told seats are booked one at a time. [E: signals/2026-11-24-support-thread-export.md]
- A traveller review says the same: "Had to book five seats one by one". [E: signals/2026-11-26-app-store-reviews.md]
- A kayak outfitter owner says a group on Waypoint "has to book seats one by one". [E: signals/2026-11-18-guide-interviews.md]
- The requests log counts 175 group requests in 12 weeks, 41 converted, and does not say who asked or where the other 134 went. [E: signals/2026-11-30-group-requests.csv]
- Guides split three to three on groups. [E: signals/2026-11-18-guide-interviews.md]
- With 134 requests of unknown fate, guides split and no research brief, confidence sits below the medium bar a Go needs. [I]
- The sharpest risk if Sam Rivera signs as it stands: every member backed the same option, and with no chief executive, finance or product seat and no guide whose stake favours waiting, the case for holding the slot was argued only by the chair. [I]

## The decision

Should IDEA-001, private departures so a group books and pays as one, go to a PRD now, wait at station 3 for named evidence, or be dropped? Sam Rivera, product manager, decides.

| Option | What it means |
|---|---|
| A. Go | Write a PRD for private group departures now |
| B. Not yet, research now | Spend this half's one group bookings research slot on this idea |
| C. Not yet, wait | Leave it until guide calendar sync has landed; do not spend the slot this half |
| D. No | Drop the idea |

Sam Rivera answered, when offered a research brief first: "No. The strategy gives group bookings research only this half. I want to know now whether this is worth that slot or should wait, so carry on without research and keep the confidence honest." [E: Sam Rivera, 2026-12-08]

## Success criteria

Written before round 1 on 8 December 2026.

1. The problem is real: at least two independent kinds of source show organisers cannot book a group as one, and that it costs bookings.
2. We know who has it: the personas with the problem are named, any proto-persona among them is marked, and the split of requests between families, teams and clubs is known or named as a gap.
3. The metric can be read: the success metric has a baseline from a source, so the check date has something to compare against.
4. No hard floor is broken: the guide keeps the safety call and the group limit, Waypoint does not allocate guides to groups, deposits stay in the client money account, and nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all four.
5. It fits the strategy: it serves a bet or goal in the strategy and respects "research, no build time" for group bookings this half, and the record says whether the idea should take this half's group bookings research slot now or wait.

Confidence bar for Go: medium (0.5) or above. Capped at low for this run, because the idea has no research brief and Sam Rivera chose to go on without one.

Criteria and roster are kept as written before round 1. In criterion 5, "research, no build time" is the chair's shorthand. The strategy's own words are that group bookings get research and "it does not get build time until the evidence is clearer", and the strategy labels that line an assumption. The same shorthand, "no build time from January to June 2027", went into every member's brief, so members who repeat it are repeating the brief.

## Who sat

| Member | Kind | File | Mark | Why seated |
|---|---|---|---|---|
| PER-005 The parent booking for the family | persona | `context/personas/family-organiser.md` | | Families ask to book together; cell traveller-group-main |
| PER-006 The corporate team organiser | persona | `context/personas/corporate-team-organiser.md` | proto-persona | Teams of 11 to 20; cell traveller-group-several |
| PER-002 The outfitter's booking manager | persona | `context/personas/outfitter-booking-manager.md` | | Takes team days off Waypoint today and would run group bookings |
| PER-003 The new guide in a first season | persona | `context/personas/new-guide.md` | | A solo guide who had two families ask and did not know how to make a private departure for them |
| PER-007 The outfitter owner who decides where to list | seat, buyer | `context/personas/seat-outfitter-owner.md` | | Pays commission and decides where the business lists |
| PER-008 The lead guide who makes the safety call | seat, blocker | `context/personas/seat-lead-guide-safety-call.md` | | Holds the safety floor: group size and whether a trip runs |
| PER-009 The operator who wants Waypoint as a back office | anti-persona | `context/personas/anti-operator-wants-a-back-office.md` | proto-persona | Asks only whether splits and invoices pull Waypoint toward who it is not for |

No member is stale: every file was last validated on 5 or 6 December 2026. [E: context/personas/README.md] The seats are persona files, which carry goals, frustrations, measures and what makes them quit instead of the five lens headings, so no member is marked brief incomplete. PER-002 and PER-007 rest on the same two outfitter interviews, so on group demand the chair counts them as one voice.

**Left out**

- PER-001 The solo guide whose real calendar lives elsewhere: its group stance (a ratio of one to two, not interested in groups) comes from the same interviews as PER-008's, and PER-008 holds that case with the power to block. Its main stake is calendar sync, IDEA-002. Leaving it out removed the one guide whose own stake favours waiting.
- PER-004 The traveller who plans around the trip: books for self or partner, and no signal shows private departures changing what an individual traveller gets.
- PER-010 to PER-014, the test personas: test cards test a build and do not sit on decisions.

**Not in the room**

- Chief executive, finance and product seats: the call is about a research slot now and build time later, and nobody weighed what else the slot could buy. No files in `councils/seats/`.
- Legal and risk seat: an organiser paying for other people, and safety. No file, and the vertical starter `marketplaces` has no `risks.md` in this install, so the hard floors come from the strategy alone.
- Engineering seat: whether one checkout can link departures, and why travellers say they book seats one at a time. No file.
- Support seat: the load of hand-built one-off listings. No file.
- Behavioural read: whether one deposit for the group changes who books. No file.
- Design lenses: none installed. Little lost at this station, because there is no screen yet.
- A club organiser: the university club of 18 has no persona, a gap already flagged in the idea.

Because no lenses, seats or behavioural read are installed, confidence would be capped at medium. The cap from having no research brief is lower, so low applies.

## Findings

Round 1 answers, each given alone from the member's brief, shortened here. A member's own words and positions cite the council transcript, `factory/runs/RUN-2026-12-08-1/council-transcript.md`, which records what the member said and nothing more. Facts a member drew from the evidence cite the file that holds them, checked by the chair against that file. Where a member's line said more than its file, the chair narrowed it or split the reasoning into its own inference line; the changes are logged in `factory/runs/RUN-2026-12-09-1/audit.md`.

### PER-005 The parent booking for the family (persona)

Verdict: pass with changes. Backs B. (council transcript)

- In its own words: "I have always found a way round it and still booked. What would really put me off is a ruined day". (council transcript)
- It asks for the slot to find out whether families would pay one deposit for the group, and for nothing to be built yet. (council transcript)
- A traveller booked five seats one by one, nearly lost the last, wished for "a family option", and still gave four stars. [E: signals/2026-11-26-app-store-reviews.md]
- A family of nine booked only after the guide made a one-off listing, which took a day. [E: signals/2026-11-24-support-thread-export.md]
- A booking is one traveller's purchase of one or more seats in a single checkout. [E: context/glossary.md]
- Bookings averaged 1.7 seats in November: 15,402 seats over 9,060 bookings. [E: record/metrics/marketplace-monthly.csv]
- Because a booking can hold several seats yet travellers report booking one at a time, research should find out whether families cannot see the multi-seat option or the departure has too few seats. [I]
- The log does not say how many of the 175 requests were families. [E: signals/2026-11-30-group-requests.csv]
- A guide-set maximum fits most family trips of four to nine, because the cautious guides cap at four or six on hard ground and a guide review asks to set the limit. [I]
- Families commit travel and hotel costs early. [A]
- It says no if research shows families book together fine once they find the multi-seat checkout, and changes its mind if parents say they stopped booking because they could not book as one. (council transcript)

### PER-006 The corporate team organiser (persona; proto-persona)

Verdict: pass with changes. Backs B. (council transcript)

- In its own words: "I'm a proto-persona built mostly from Sam Rivera's beliefs, so nobody should write a PRD for me yet. Spend the research slot finding out whether people like me really exist". (council transcript)
- It offers its own validation plan as that research. (council transcript)
- A team of 14 asked to pay by company card and got an email quote off Waypoint; the outcome is unknown. [E: signals/2026-11-24-support-thread-export.md]
- A team of 11 booked a guide's private trip and gave five stars, but it "Took a few messages". [E: signals/2026-11-26-app-store-reviews.md]
- Both interviewed outfitters take team or group days by phone or email quote rather than on Waypoint. [E: signals/2026-11-18-guide-interviews.md]
- Group requests are 0.7% of bookings and about 3% of seats, worked out across the requests log, the funnel and the monthly seats (evidence item 13). [I]
- Lead time, budget holder, payment and the bad weather morning are Sam Rivera's answers, not evidence. [A]
- What a team asks for goes beyond a private departure button, because the asks in the signals add a company card, an invoice and a split across guides, and a split edges toward rotas. [I]
- Waiting for calendar sync answers a guide question and says nothing about whether teams book through Waypoint at all, because sync changes guide availability, not how organisers book. [I]
- It says no if organisers go straight back to last year's outfitter and never look on Waypoint, and would back A after the slot if three or more real organisers describe leaving Waypoint for want of one booking and one invoice. (council transcript)

### PER-002 The outfitter's booking manager (persona)

Verdict: pass with changes. Backs B. (council transcript)

- In its own words: "a private departure that only fills one guide's boat is no use to me". (council transcript)
- Its first ask is still the calendar feed, and it wants the slot, not build time, spent on deposits, splits across guides and a guide-set limit. (council transcript)
- One outfitter's office manager says corporate team days of 12 to 20 make up a large share of weekday trade, quoted by email and paid by bank transfer. [E: signals/2026-11-18-guide-interviews.md]
- She would put them through Waypoint "if I could take a deposit from the organiser and split the group across three guides". [E: signals/2026-11-18-guide-interviews.md]
- The kayak outfitter owner says that when a group books seat by seat, "the twelfth person often finds the trip full". [E: signals/2026-11-18-guide-interviews.md]
- A whole-group departure taken while Waypoint cannot see the master calendar turns a one-seat clash into a whole-day clash, because every seat in the group lands on the same unseen sale. [I]
- The strategy rules out becoming a booking system for outfitters, with "No rotas, staff management or accounting". [E: context/strategy.md]
- So any split across guides must stop short of rotas and staff management. [I]
- Outfitters with two or three guides may not want this the way larger ones do. [A]
- It says no if the research slot or any engineering time is pulled from calendar sync, and would back a PRD "as soon as calendar sync lands" if research shows most lost requests are multi-guide team days. (council transcript)

### PER-003 The new guide in a first season (persona)

Verdict: pass with changes. Backs B. (council transcript)

- In its own words: "Two families asked me to come as a group and both bookings went nowhere because I did not know how to make a private departure". (council transcript)
- That goes further than the interview, which says only that two families asked by message and the guide did not know how to make a private departure for them. [E: signals/2026-11-18-guide-interviews.md]
- It wants the slot spent so that by July Waypoint knows whether this needs a feature or a clear way for a guide to do it. (council transcript)
- The only route today is a one-off listing. [E: context/glossary.md]
- One such listing took the guide a day to set up. [E: signals/2026-11-24-support-thread-export.md]
- A booking can already hold one or more seats in a single checkout. [E: context/glossary.md]
- So part of the problem may be people not finding what already exists. [I]
- One guide's review asks: "Let me set the limit." [E: signals/2026-11-26-app-store-reviews.md]
- A new solo guide will mostly be asked by families of six to twelve, not teams of 20, because team days of 12 to 20 go to outfitters with several guides. [I]
- Research that only talks to outfitters will design for team days and miss guides like this one, because outfitters ask for splits and invoices that a solo guide does not need. [I]
- A short help note on making a private day could recover some family bookings before anything is built. [A]
- It says no if the slot goes to outfitter team days with invoices and splits across guides, and would back a cheap help and listing fix if most lost requests were new guides who did not know how. (council transcript)

### PER-007 The outfitter owner who decides where to list (seat, buyer)

Verdict: pass with changes. Backs B. (council transcript)

- In its own words: "my best day, a team of 12 on three guides, never reaches Waypoint because I take it by phone". (council transcript)
- It says clashes in the busiest month decide whether it stays listed, and "A group of 12 sold on a calendar you cannot read would be twelve clashes at once". (council transcript)
- So it backs research now and "build nothing until guide calendar sync has landed". (council transcript)
- The kayak outfitter owner interviewed said: "A group of 12 is three guides and one booking. That's my best day." [E: signals/2026-11-18-guide-interviews.md]
- One outfitter's office manager has considered taking the company off Waypoint for October, the busiest month. [E: signals/2026-11-18-guide-interviews.md]
- Trailhaus charges 15% against Waypoint's 12% and reads guides' calendars. [E: signals/2026-11-20-competitor-pricing.md]
- The strategy says group bookings get research and "it does not get build time until the evidence is clearer". [E: context/strategy.md]
- The strategy allows no changes to the booking or payment flow between 18 December and 6 January. [E: context/strategy.md]
- Splitting a group across three guides sits close to the rota the strategy will not run, because choosing who leads each part is staff management. [I]
- It would not list private departures on any trip where it could not set the maximum itself. [A]
- It says no to private departures built before calendar sync, and would back C if research shows few outfitters of five or more guides run team days or the split cannot work without Waypoint running the rota. (council transcript)

### PER-008 The lead guide who makes the safety call (seat, blocker)

Verdict: pass with changes. Backs B. (council transcript)

- In its own words: "a checkout button is not a risk conversation". (council transcript)
- It argues a PRD now would lock in a checkout before guides are asked how the limit should work, and wants research now with the guide's limit and the safety call fixed from day one. (council transcript)
- Three of six guides interviewed are against or cautious: one to two on multi-pitch, six per guide on a glacier and often four, a hut cap of 12. [E: signals/2026-11-18-guide-interviews.md]
- One guide's review accepts groups only with a guide-set limit. [E: signals/2026-11-26-app-store-reviews.md]
- The strategy says "The guide decides whether a trip runs." [E: context/strategy.md]
- So a feature that sets group size for guides would cut across that, because group size is part of whether a trip can run safely. [I]
- Weekly median group size was above six in 11 of 12 weeks. [E: signals/2026-11-30-group-requests.csv]
- One guide's glacier limit is six clients per guide, and a climbing guide's multi-pitch ratio is one to two. [E: signals/2026-11-18-guide-interviews.md]
- So most weeks' typical group is above those ratios. [I]
- One team request got an email quote off Waypoint. [E: signals/2026-11-24-support-thread-export.md]
- Groups handled off Waypoint have no guide limit set in the product, because no product step exists for them. [I]
- Trailhaus already lets the guide set the maximum group size. [E: signals/2026-11-20-competitor-pricing.md]
- Waiting for calendar sync does nothing for the safety floor, because groups keep arriving by side channels in the meantime. [I]
- Whether guides want to approve each group or only set a limit is unknown. [A]
- It says no to any design where Waypoint, the organiser or a default sets the group size instead of the leading guide, and would move to D if guides would rather keep groups off Waypoint or a guide-set limit cannot be made binding at checkout. (council transcript)

### PER-009 The operator who wants Waypoint as a back office (anti-persona; proto-persona)

Verdict: pass with changes. Backs B. (council transcript)

- In its own words, a capped private departure "keeps Waypoint as a channel and does not give me what I want". (council transcript)
- It names what would pull Waypoint toward it: a split across guides, one invoice for the club, a deposit for the office and the whole fare up front. (council transcript)
- The idea's hypothesis is one checkout for the whole group within a group size the guide sets. [E: ideas/IDEA-001-private-group-departures.md]
- That sits inside reading the guide's offer, not running their office, because nothing in it allocates guides or keeps accounts. [I]
- The office manager's condition is a split across three guides. [E: signals/2026-11-18-guide-interviews.md]
- PER-009 calls that split "a rota in all but name". (council transcript)
- That holds if Waypoint chooses who leads each part, because choosing guides is rota work. [I]
- The university club asked to split 18 students between instructors and for one invoice. [E: signals/2026-11-24-support-thread-export.md]
- The strategy says deposits sit in a client money account until the departure ends, and full fare up front is not open without a change of licence. The strategy itself labels this line an assumption (context/strategy.md, Money rules). [A]
- Research should log every group request as "book the group as one" or "run the group for me", and treat the second as out of scope. [A]
- It says no if a PRD or research brief lists a split across guides, per-guide allocation, an organiser invoice with statements or the whole fare up front as requirements, and would back C if outfitters only list group days when Waypoint assigns guides and issues invoices. (council transcript)

The member also said its own file disagreed with itself on its evidence share (council transcript). By the time of this record the file agrees with itself, so nothing is logged.

## Evidence

| # | Item | Source | For or against | Weight |
|---|---|---|---|---|
| 1 | 175 group requests in the 12 weeks to 29 November, 41 converted (23%); the log does not say who asked or what happened to the other 134 | [E: signals/2026-11-30-group-requests.csv] | for | 3 |
| 2 | Weekly requests went from 54 in the first four weeks to 68 in the last four; a gap that size in counts this small is within chance (z about 1.3, computed here) | [E: signals/2026-11-30-group-requests.csv] [I] | for | 1 |
| 3 | Weekly median group size ran from 6 to 12 and was above six in 11 of 12 weeks; one guide's glacier limit is six clients per guide; so many groups are larger than one glacier guide can take | [E: signals/2026-11-30-group-requests.csv] [E: signals/2026-11-18-guide-interviews.md] [I] | against a one-guide checkout | 2 |
| 4 | Three of 15 flagged tickets are group requests: one converted through a one-off listing that took the guide a day (£540 for nine), one quoted off Waypoint, one lost | [E: signals/2026-11-24-support-thread-export.md] | for | 2 |
| 5 | Three organisers worked round it and booked: the family of nine through a one-off listing, a traveller who booked five seats one by one (four stars), a team of 11 on a guide's private trip (five stars) | [E: signals/2026-11-24-support-thread-export.md] [E: signals/2026-11-26-app-store-reviews.md] | against | 2 |
| 6 | Three of six guides want group bookings: a kayak outfitter owner, a new guide who had two families ask and did not know how to make a private departure for them, an outfitter office manager | [E: signals/2026-11-18-guide-interviews.md] | for | 3 |
| 7 | Three of six guides are against or cautious for safety and capacity: multi-pitch ratio one to two, glacier limit six and often four, hut cap of 12 | [E: signals/2026-11-18-guide-interviews.md] | against | 3 |
| 8 | One guide's review wants groups only with a guide-set limit: "Let me set the limit." | [E: signals/2026-11-26-app-store-reviews.md] | for, with a condition | 1 |
| 9 | Two outfitters take team or group days by phone or email quote; one office would move them if it could take an organiser deposit and split the group across three guides | [E: signals/2026-11-18-guide-interviews.md] | for | 3 |
| 10 | The calendar came up unprompted in five of six interviews; groups came up only when asked, except with the two outfitters | [E: signals/2026-11-18-guide-interviews.md] | against | 2 |
| 11 | Trailhaus sells private departures with one organiser deposit and a guide-set maximum; SummitSeat does not | [E: signals/2026-11-20-competitor-pricing.md] | for | 2 |
| 12 | Double-bookings were 656 of 24,975 bookings (2.6%), 2.4% in the first four weeks and 2.8% in the last four; that move is not yet clear of chance (z about 1.4, computed here) | [E: signals/2026-11-30-booking-funnel.csv] [I] | against building groups before calendar sync | 3 |
| 13 | Group requests are 0.7% of the 24,975 bookings; at each week's median size they ask for about 1,580 seats against 46,223 seats booked September to November, about 3% | [I] [E: signals/2026-11-30-group-requests.csv] [E: signals/2026-11-30-booking-funnel.csv] [E: record/metrics/marketplace-monthly.csv] | for, as a size: small in bookings, larger in seats | 2 |
| 14 | A booking is already "one or more seats on a departure, in a single checkout" and averaged 1.7 seats in November (15,402 seats over 9,060 bookings), yet a ticket and a review report booking seats one at a time | [E: context/glossary.md] [E: record/metrics/marketplace-monthly.csv] [E: signals/2026-11-24-support-thread-export.md] [E: signals/2026-11-26-app-store-reviews.md] | against the framing: part of the fix may be capacity or clarity, not a new checkout | 2 |
| 15 | The strategy lists group bookings as an open question: research, and no build time "until the evidence is clearer"; read with a January to June plan, that means none this half unless the evidence clears | [E: context/strategy.md] [I] | against a PRD now | 4 |
| 16 | The strategy will not take on the safety call for a guide or become a booking system with rotas; deposits stay in client money until the departure ends | [E: context/strategy.md] | against any version that allocates guides or sets group size | 5 |
| 17 | The team organiser is a proto-persona; none of the 14 personas on the roster books for a club | [E: context/personas/README.md] [I] | against: who has it is partly unknown | 2 |

Nothing in the workspace measures how much Trailhaus's private departures are used, because the competitor summary covers only what its public pages say. [I]

How item 13 was worked out: requests times that week's median size, summed over the 12 weeks, against September, October and November seats; the months run slightly wider than the 12 weeks, so the share is rough. [I] The weekly requests and median sizes are in the requests log. [E: signals/2026-11-30-group-requests.csv] The 24,975 bookings are the sum of the funnel's weekly bookings. [E: signals/2026-11-30-booking-funnel.csv] The 46,223 seats are the sum of the September, October and November seats in the monthly file. [E: record/metrics/marketplace-monthly.csv]

Against was searched on purpose: who would not want this (three guides, item 7), what it would break (calendar clashes, item 12; the will-not-do list, item 16), whether organisers leave without it (item 5), and how big it is (item 13).

**Gaps:** who the 175 requesters were and where the 134 went (support inbox tagging); why travellers say they book one seat at a time when checkout takes several (engineering or a session replay); how many guides would list a capped private departure, solo guides included (interviews); what a group day is worth beyond one £540 example (takings on the one-off private listings guides built); whether organisers pay one deposit or each member pays (the PER-005 and PER-006 validation plans); how much Trailhaus's version is used (not reachable from the workspace). These are the gaps because no workspace file holds any of them. [I]

## Scores

| Dimension | Score | Reason | Evidence |
|---|---|---|---|
| Desirability | 3 | Organisers ask in four kinds of source, but guides split three to three and three organisers booked anyway, so the pull is real but not yet shown to change what people do [I] | 1, 4, 5, 6, 7, 10 |
| Feasibility | 3 | Guides already build one-off private listings, so a departure can carry a group; linked departures and the multi-seat puzzle are known unknowns, and no engineering seat sat [I] | 4, 11, 14 |
| Viability | 2 | Payback rests on one priced example and an unknown share of 134 lost requests, and the asked-for extras (invoices with statements, the whole fare up front) sit outside the money rules, so the return is not even shown on assumptions [I] | 1, 4, 13, 16 |
| Strategic fit | 2 | Group bookings sit under the strategy's open questions, not its three bets [E: context/strategy.md]; they touch the goals to keep outfitters and grow on a trusted base only loosely, because neither goal names groups [I] | 15, 16 |

No score rests only on assumptions, so none is capped. [I] Two dimensions score 2, which on its own rules out Go under the verdict rules. [I]

## Related ideas

| Idea | Call | Why |
|---|---|---|
| IDEA-002 Calendar sync to stop guides double-booking trips | overlap, linked both ways already | A group cannot book as one whatever the calendar says, but a group sold on a stale calendar fails many travellers at once, which is why the outfitter seats want sync first [I] |
| Trip rules shown before booking | overlap, not yet an idea | Families ask who can come and what happens in bad weather; held in the triage table of RUN-2026-12-04-1, so there is nothing to link [I] |

No duplicate, and no match at station 4 or later, because `ideas/` holds only IDEA-001 and IDEA-002. [I]

## Clashes

| # | Clash | Side A | Side B | Real or cosmetic | Ended in round | Outcome | Change |
|---|---|---|---|---|---|---|---|
| 1 | Split a group across guides, or cap it at one guide's limit | PER-002, PER-007 and PER-006 (proto-persona). PER-002: "a private departure that only fills one guide's boat is no use to me" (council transcript). Their case rests on the office manager's condition, a deposit from the organiser and a split across three guides [E: signals/2026-11-18-guide-interviews.md] | PER-008, PER-009 (proto-persona) and PER-003. PER-009: "That split is a rota in all but name." (council transcript). Their case rests on the strategy's "No rotas, staff management or accounting" [E: context/strategy.md] | real | 3 | changed option: linked departures under one organiser payment, each opened by guides or the outfitter from their own calendar and capped at its own guide's limit; Waypoint never assigns a guide. Tested in research against a single capped departure | DEC-001-C1 |
| 2 | Whom the research slot is for | PER-007 and PER-002: outfitters with five or more guides, whose team days leave Waypoint (council transcript) | PER-003: an outfitter-only sample designs out solo guides and families (council transcript) | real | 2 | changed option: the sample covers both sides, solo guides and families as well as outfitters and teams | DEC-001-C3 |
| 3 | Groups before or after calendar sync | PER-007 and PER-002: build nothing until sync lands; PER-007: "A group of 12 sold on a calendar you cannot read would be twelve clashes at once." (council transcript) | PER-008: waiting does nothing for the safety floor while groups keep arriving by side channels (council transcript) | cosmetic for this decision: both back research now and no build this half; real for any later build | 1 | closed for the research; carried forward as a condition on any build | DEC-001-C7 |
| 4 | Research now (B) or wait (C) | Every member backed B in round 1 and round 2 (council transcript) | No member backed C. The chair puts C's case: Sam Rivera's time is already committed to persona validation plans due 2 March 2027 [E: context/personas/README.md], ski touring bookings peak from late December to March [E: context/strategy.md], and the strategy puts availability first [E: context/strategy.md] | real, raised by the chair | 1 | accepted trade-off: research now, kept narrow; the cost is Sam Rivera's time in peak season | DEC-001-C2 |

Clash 1 carries the guides' safety split into the seats, because the seats on side B argue from ratio and capacity, the reasons the three cautious guides gave. [I] It did not dissolve on its own: PER-009 and PER-003 held in round 2, and PER-008 shifted only so far as to put the split in research as a question. (council transcript) The changed option settled it in round 3 with two safety questions still open, so it is settled for the research brief and not for a PRD. [I]

Clash 3 is closed for this decision only. PER-007's no to "private departures built before calendar sync" and PER-002's "as soon as calendar sync lands" are conditions on a build, not on research, so they are carried into DEC-001-C7 and the change line rather than dropped. (council transcript)

On clash 4: the agreement on B can be partly trusted, because round 1 was independent and the members have different stakes, including a blocker seat and an anti-persona able to fail it. [I] It is weakened because no member's stake favoured waiting and no seat weighs the cost of a research slot, so the chair names C's case rather than leave it unheard. [I] It resolves on the cheaper option to undo, because research can be stopped after the request tagging with little lost, while waiting gives up research that Sam Rivera says the strategy offers only this half. [I]

## Output contract

| Part | Value |
|---|---|
| Baseline | 41 of 175 group requests converted on Waypoint (23%) in the 12 weeks to 29 November [E: signals/2026-11-30-group-requests.csv]; a private departure is not a feature today, and guides make a one-off trip to do it [E: context/glossary.md] |
| Trade-off | The cost of waiting: requests ran at about 15 a week with 23% converting [E: signals/2026-11-30-group-requests.csv], and both interviewed outfitters take group days off Waypoint [E: signals/2026-11-18-guide-interviews.md]; waiting keeps both as they are [I]. The cost of researching now: Sam Rivera's time in January and February, on top of the persona validation plans already due 2 March 2027 [E: context/personas/README.md], while ski touring bookings peak [E: context/strategy.md] |
| Confidence | Low, 0.35, against a bar of medium (0.5). Capped at low because there is no research brief. It would rise if the request tagging, takings and guide interviews in the test below meet their thresholds, and fall if most unconverted requests found another Waypoint departure [I] |
| Check date | 2027-03-02: read the research brief's tagging of group requests (who asked, and where each unconverted request ended), the takings on one-off private listings, and its guide interview counts against the thresholds below [I] |

## What would change the verdict

- Turns to a re-run of idea-to-verdict, with the brief as its research, if a research brief on IDEA-001 shows by 2027-03-02 all three of these: from tagging at least 50 group requests in the support inbox, at least half of the unconverted requests ended off Waypoint or with no booking; from interviewing at least six guides (three or more of them solo), at least four would list a private departure capped at their own limit, with no more than one refusing on safety grounds; and from the one-off private listings guides built in the 12 weeks to 29 November, median takings per guide-day at least equal to the median takings per guide-day on public departures over the same weeks, so a group day pays a guide no worse than a public one.
- Meeting that test does not give Go by itself. It lifts the confidence cap and gives viability a measured payback; the re-run rescores viability on the takings, and strategic fit on whether Sam Rivera judges the evidence clear enough under the strategy's own condition for build time. Go then needs every score at 3 or above and confidence at medium or above.
- Turns to No if the same tagging shows fewer than a quarter of unconverted requests were lost off Waypoint, or if most guides interviewed would rather keep groups off Waypoint.
- Any Go carries DEC-001-C7: no build of private departures before guide calendar sync is live for the guides who would list them, which is PER-007's condition and PER-002's "as soon as calendar sync lands".

## Changes required

| Id | Change | Where (artifact and section) | Needed before | Owner |
|---|---|---|---|---|
| DEC-001-C1 | Test two options: a single private departure capped at the leading guide's limit, and linked departures under one organiser payment, opened by guides or the outfitter from their own calendars, each capped at its own guide's limit, with Waypoint never choosing, assigning or scheduling a guide | Research brief for IDEA-001 (to be written), scope | next station | Sam Rivera |
| DEC-001-C2 | Start with support tagging of group requests: requester type (family, team, club), where each ended (Waypoint booking, another Waypoint departure, off Waypoint, lost), and "book the group as one" against "run the group for me" (allocation, rotas, invoices with statements), the second kind out of scope; interview only after the tagging | Research brief for IDEA-001, method | next station | Sam Rivera |
| DEC-001-C3 | Sample both sides: at least three solo guides as well as outfitters, families as well as teams; fold the organiser interviews into the PER-005 and PER-006 validation plans due 2 March 2027 | Research brief for IDEA-001, sample | next station | Sam Rivera |
| DEC-001-C4 | Answer the blocker seat's safety questions: who places each traveller on a linked departure; what happens when one guide cancels for conditions and another does not; whether guides approve each group or only set a limit | Research brief for IDEA-001, questions | next station | Sam Rivera |
| DEC-001-C5 | Find out why travellers report booking seats one at a time when a booking can hold several, and what the one-off private listings took | Research brief for IDEA-001, questions | next station | Sam Rivera |
| DEC-001-C6 | Keep guide allocation, invoices with statements and the whole fare up front out of any PRD for IDEA-001 unless the strategy changes | Any later PRD for IDEA-001, non-scope | next station | Sam Rivera |
| DEC-001-C7 | No build of private departures before guide calendar sync is live for the guides who would list them; any PRD names sync as a dependency and its launch waits for it | Any later PRD for IDEA-001, dependencies; the build plan | launch | Sam Rivera |

## Done check

| Criterion | Met | Evidence |
|---|---|---|
| 1. The problem is real | partly met | Support tickets, a review and the guide interviews show organisers cannot book as one, and the requests log counts the requests (items 1, 4, 6, 9, 14); that it costs bookings rests on one lost ticket, group days quoted off Waypoint, and 134 requests whose fate is unknown (items 1, 4, 9) |
| 2. We know who has it | met | PER-005, PER-006 (proto-persona) and the outfitter seats named; the family, team and club split is named as a gap (item 17, gaps line) |
| 3. The metric can be read | met | 41 of 175, 23%, from the group requests log (item 1) |
| 4. No hard floor is broken | partly met | The changed option in clash 1 keeps the guide's limit and safety call, keeps Waypoint out of allocation and leaves deposits in client money; the research needs no booking flow change in the freeze; PER-008's two safety questions on linked departures are open (DEC-001-C4) |
| 5. It fits the strategy | partly met | An open question with research, and build time only "until the evidence is clearer" (item 15); the record answers Sam Rivera's question: take the slot now, narrowly (clash 4) |

Criteria 1, 4 and 5 not fully met, two scores at 2 and confidence below the bar are why the recommendation is Not yet and not Go. Nothing in the evidence outweighs the case for the problem, and the strategy does not rule it out, which is why it is not No.

## Open questions and escalation

- Is a research slot this half worth Sam Rivera's time in peak season against the first-time traveller interviews? The council recommends yes; only Sam Rivera can weigh it against the rest of the diary. Owner: Sam Rivera. Answered at sign-off on 21 December 2026: yes, kept narrow; the answer is under Sign-off.
- Linked departures, from PER-008 in round 3: who places each traveller, and whether a guide who cancels for conditions comes under pressure because the rest of the group is going. Owner: Sam Rivera, through the research brief.
- When is guide calendar sync live? DEC-001-C7 depends on it, and IDEA-002 has no verdict yet. Owner: Sam Rivera.
- Nothing was escalated: every real clash ended in a changed option or an accepted trade-off.

## Sign-off

```
Owner: Sam Rivera
Decision status: held
Signed: Sam Rivera, 2026-12-21
Overrule: (blank)
```

Sam Rivera's answer to the open question on the research slot: "Yes, the slot is worth it, kept narrow. Tagging first, as DEC-001-C2 sets. My peak-season time goes first to the first-time traveller interviews, and the group interviews follow the tagging. REV-001's named-yes test is not the slot's method from 7 January. I decide on it at the 2 March 2027 read." [E: Sam Rivera, 2026-12-21] The decision on REV-001's test is DEC-033.

## Rounds

The members ran as separate, independent passes, each given only its own brief. The full answers, word for word, are in `factory/runs/RUN-2026-12-08-1/council-transcript.md`; each line below cites it for what the member said.

### Round 1

- PER-005, pass with changes, B: "I have always found a way round it and still booked." It wants to find out whether families would pay one deposit for the group, and nothing built yet. (council transcript)
- PER-006 (proto-persona), pass with changes, B: "nobody should write a PRD for me yet". It wants the slot to find out whether team organisers like it exist. (council transcript)
- PER-002, pass with changes, B: "a private departure that only fills one guide's boat is no use to me". It wants deposits and a split across guides researched, and the calendar first. (council transcript)
- PER-003, pass with changes, B: two families asked and it did not know how to make a private departure; it wants research on whether this needs a feature or a clear way for a guide to do it. (council transcript)
- PER-007, pass with changes, B: "my best day ... never reaches Waypoint", but a group of 12 on an unread calendar is twelve clashes at once, so build nothing until sync. (council transcript)
- PER-008, pass with changes, B: "a checkout button is not a risk conversation"; research now, with the guide's limit and the safety call fixed from day one. (council transcript)
- PER-009 (proto-persona), pass with changes, B: a capped private departure keeps Waypoint a channel; the split, the club invoice and the whole fare up front are what pull it toward PER-009. (council transcript)

### Round 2

Clash 1 went to PER-002, PER-007, PER-006, PER-008, PER-009 and PER-003; clash 2 to PER-002, PER-007 and PER-003. Positions travelled without names.

- PER-002, clash 1, shifted: "I don't need Waypoint to choose or schedule my second guide." It wants one deposit across two or three departures it sets up side by side. (council transcript)
- PER-002, clash 2, shifted: team days are only part of the 175, so the slot should cover solo guides and families too, with the multi-guide team day kept in. (council transcript)
- PER-007, clash 1, shifted: Waypoint should not choose the guides, but a one-guide cap leaves the team day of 12 on the phone; test linked departures under one organiser payment. (council transcript)
- PER-007, clash 2, shifted: cover families and solo guides; outfitters still need a place. (council transcript)
- PER-006 (proto-persona), clash 1, shifted: a cap at the lead guide's limit is a fair first scope, but two bookings and two payments is "the very thing I came for"; test whether a capped departure still wins the booking. (council transcript)
- PER-008, clash 1, shifted: the research should not assume a one-guide cap, because a split with each guide within their own ratio keeps the floor, provided Waypoint does not assign or roster guides. (council transcript)
- PER-009 (proto-persona), clash 1, held: "The split across two or three guides is the rota, and that is my ask, not the channel's." (council transcript)
- PER-003, clash 1, held: "My job is one family on one day with me as their guide"; the split is rota work. (council transcript)
- PER-003, clash 2, shifted: outfitters' team days belong in the research, but not in an outfitter-only sample. (council transcript)

### Round 3

The changed option in clash 1, linked departures under one organiser payment with Waypoint never assigning a guide, went to the three members still apart: PER-009, PER-003 and PER-008.

- PER-009 (proto-persona), shifted: linked departures opened from the guides' own calendars "keep the rota where it belongs". It shifts rather than concedes, because one payment across departures is where its asks could creep back: no per-guide statements, no organiser invoice with statements, no whole fare up front. (council transcript)
- PER-003, shifted: the research still tests the single capped departure, so the simple private day is not overshadowed, provided solo guides are in the sample. (council transcript)
- PER-008, shifted: the option keeps the safety floor, but two questions remain: who places each traveller on a linked departure, and what happens when one guide cancels for conditions and the other does not. (council transcript)

No round changed a member's option. The chair stopped after round 3.

## Change log

Metadata, not claims: these lines carry no labels and do not count towards the evidence share.

- 2026-12-08: written in RUN-2026-12-08-1.
- 2026-12-08: graded fail, red, in RUN-2026-12-08-1 (two majors, five minors), all on labels and carry-forward; the verdict held.
- 2026-12-09: reworked in RUN-2026-12-09-1. Members' words now cite the council transcript, never a signal or the strategy; seven overreaching evidence lines narrowed or split; the strategy's "until the evidence is clearer" used throughout; the change line now names a takings threshold and says meeting it leads to a re-run, not straight to Go; the sync-first condition carried into DEC-001-C7 and the change line; proto-persona marks added in the clash table; every claim line checked against its source, logged in `factory/runs/RUN-2026-12-09-1/audit.md`. Sam Rivera answered: "The call's right; the labels aren't. Rework the labels, check every one against its source, and carry the sync-first condition into what changes." Graded reset to none.
- 2026-12-09: Sam Rivera set the rule that a council member's words are a record of the meeting, not evidence. The 58 transcript labels became `(council transcript)` pointers, so the evidence share counts signals only.
- 2026-12-10: Sam Rivera edited after the second grade (RUN-2026-12-09-1): persona shares are no longer copied into the text, only into the roster, read from the files on this date; PER-009's name matches its file; the logged correction to PER-009 is withdrawn, as its file agrees with itself; the one-off listing line is split by source; item 13 names its sources in the row; the takings leg of the change line is now per guide-day against public departures. Re-graded in RUN-2026-12-10-1.
- 2026-12-20: maintenance, no change to the call. The roster's Evidence column is removed, because a roster now names and links each persona and copies no share; each share is in the persona's own file.
- 2026-12-21: maintenance, no change to the call. The Money rules line now carries `[A]`, as the strategy labels it, not `[E]`: an evidence label cannot rest on a line its own file labels an assumption (standards/output-contract.md). Found by the grade of REV-001 (RUN-2026-12-20-26) and the new workspace check. Evidence share recounted.
- 2026-12-21: signed by Sam Rivera as it stands, decision status held, no overrule, in RUN-2026-12-21-7 (decision-log), from `factory/runs/RUN-2026-12-21-7/sam-answers.md`. Sam Rivera's answer to the open question on the research slot is added beside the sign-off, and the first open question points to it. Status set to approved, light amber for the owner's sign-off. One evidence label added; the share stays 0.60. Sam Rivera's call on REV-002, the leadership review of the support test, is DEC-033.
- 2026-12-21: DEC-033 added to `links`, in RUN-2026-12-21-7 (decision-log). DEC-033 holds Sam Rivera's call on REV-002: this decision's research slot starts with DEC-001-C2's tagging, and REV-001's named-yes test does not run from 7 January 2027. No claim or label changed.
