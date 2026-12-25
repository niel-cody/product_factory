---
id: REV-002
type: review
title: Leadership review of the named-yes support test in REV-001
status: in-review
station: signal
owner: Sam Rivera
links: [REV-001, IDEA-001, DEC-001, DEC-002, DEC-033]
sources: [ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-30-group-requests.csv, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/product-brief.md, context/personas/README.md]
evidence: 0.35
updated: 2026-12-21
graded: pass
light: green
---

# Leadership review of the named-yes support test in REV-001

## Convened

The question: should Waypoint spend support's time on REV-001's named-yes test, on alternate weeks from 7 January to 17 February 2027, as REV-001 designs it? Sam Rivera, the owner of REV-001, IDEA-001 and DEC-001, decides.

Earlier decisions it touches:

- DEC-001 recommends Not yet on IDEA-001: spend this half's group research slot now, write no PRD, build nothing before guide calendar sync is live. [E: decisions/DEC-001-private-group-departures-verdict.md] Its sign-off block reads "Decision status: proposed" and carries no signature. [E: decisions/DEC-001-private-group-departures-verdict.md] The test runs inside that research slot, so this review does not reopen the Not yet; it asks only whether support's time goes to REV-001's method for the slot. [I]
- DEC-002 is a held Go on guide calendar sync, signed by Sam Rivera on 20 December 2026. [E: decisions/DEC-002-guide-calendar-sync-verdict.md] Its change DEC-002-C6 asks the support lead to repeat the double-booking cause review on January 2027's tickets and read it by 26 February 2027. [E: decisions/DEC-002-guide-calendar-sync-verdict.md] That falls on the same team in the same weeks as the test, because the test runs from 7 January to 17 February 2027. [I]
- No decision is reversed, and the one superseded decision, DEC-010, is about calendar sync, read from the status line of every file in `decisions/`. [I]

How the seats ran: this doer could not start sub-agents, so it wrote one brief per seat and handed the eight briefs back to the coordinating session, as step 4 allows. The coordinating session ran the seats and reports that each read only its own brief, so no seat saw another's answer. This run did not see how each seat was started, and records the coordinator's report. Every brief and answer is word for word in `factory/runs/RUN-2026-12-21-5/seat-returns.md`.

| Seat | Kind | File | Mark | Why seated |
|---|---|---|---|---|
| Product | core | `councils/seats/product.md` (no workspace override) | | The problem and its measure: "fewer organisers who get that yes will leave without booking for doubt" |
| Chief executive | core | `councils/seats/chief-executive.md` | | Focus: "do not drop IDEA-001, and do not build its checkout yet", in the ski peak, beside the cause review DEC-002-C6 asks for |
| Finance | core | `councils/seats/finance.md` | | The cost of the call: "Support's time on every group request for six weeks" |
| Engineering | core | `councils/seats/engineering.md` | | What it takes: "it builds nothing and changes replies support already sends", with REV-001-C2's check of each checkout path |
| Customer success and support | core | `councils/seats/customer-success-and-support.md` | | The team whose time is asked: "Support's three agents can run the two reply scripts by alternate week" |
| Legal and risk | conditional | `councils/seats/legal-and-risk.md` | | Claims to customers and safety: "the named yes states only what the guide or the office said"; "The hard line: zero groups booked above a guide's set maximum" |
| Security and privacy | conditional | `councils/seats/security-and-privacy.md` | | Personal data and who acts for whom: "support tells the organiser the guide's name" |
| Data | conditional | `councils/seats/data.md` | | An experiment that rests on numbers: "Alternate weeks: named-yes weeks against standard weeks, three weeks each" |

No seat is marked context thin, because each seat's minimum in seat-picking.md's table was found in the workspace before the briefs were written. [I] The workspace holds no figure for support's minutes per group request or for support's load in January and February, so every seat's findings on the test's cost rest on inference or assumption. [I]

## Left out and why

- Sales: the test changes no price, package or contract term and touches no deal in flight, and its one statement to organisers reports what a guide or office said, which is legal and risk's ground as a claim made to customers. [I]
- Operations: its ground touches the subject, and it was cut under the cap of eight because seated seats cover it here: the process change is support's, the customer success and support seat's ground, and no group above a guide's limit is safety, legal and risk's ground. [I] The test changes nothing in the real world on the day, because REV-001 holds that "the guide or office sets up any one-off listing as today". [E: ideas/REV-001-group-booking-behavioural-read.md]
- Not in the room: no seat the question needed lacks a file. The workspace's vertical has no `risks.md` in this install, so legal and risk read the strategy's rules alone. [I]

## Verdict table

| Seat | Judgement | In one line | Confidence | Evidence type |
|---|---|---|---|---|
| Product | pass with changes | The right shape, but it may read nothing: it rests on an unsigned decision, may fall short of eight answers an arm, and pools personas whose problems differ (seat returns) | medium | mostly inference |
| Chief executive | pass with changes | A cheap, reversible test the strategy's research line allows, run only if DEC-001 is signed, the support lead confirms capacity and the sync work keeps first call on support's time (seat returns) | medium | mostly inference |
| Finance | pass with changes | Cheap with a capped downside, but its only cost has no figure, and a named guide before payment opens commission leakage nobody reads (seat returns) | medium | mostly inference |
| Engineering | pass with changes | Costs engineering almost nothing; lacks a record per request that can catch a breach of the hard line while the test runs (seat returns) | medium | mostly inference |
| Customer success and support | pass with changes | Small in tickets, but a new daily routine for three agents in peak beside the January cause review; run it once the cost is sized, the scripts and log are written and a failed named yes reaches the organiser the same day (seat returns) | medium | mostly inference |
| Legal and risk | pass with changes | Safe to run, but the named yes reads like a promise the trip will go ahead; it needs the guide's safety call written in, a live stop on the hard line and a named owner (seat returns) | medium | mostly inference |
| Security and privacy | pass with changes | Little new personal data; it can run once names move only with agreement, every yes is known to come from the real guide or office, and the answers have an owner, a place and a deletion date (seat returns) | medium | mostly inference |
| Data | pass with changes | Reads the right things the right way, but no per-request record exists, and on the brief's own numbers the test may end "not read" on one or both arms (seat returns) | medium | mostly inference |

### Product

- The seat calls doubt the riskiest assumption and the test good discovery practice, because its second disproof line can kill the idea (seat returns).
- It finds the signals point mostly at mechanics, not doubt: one payment, a company card, a split, too few seats; only ticket 48412 carries a doubt a named yes would answer (seat returns).
- At about 12 organisers an arm who get a yes and do not book, eight answers needs about two in three to reply, and success shrinks the named-yes pool further (seat returns).
- It asks that REV-001-C2's checkout check be dated, because if every path takes several seats, support's "seats are booked individually" is untrue today (seat returns).
- Support's reply to the family of nine was summarised as "Explained seats are booked individually". [E: signals/2026-11-24-support-thread-export.md]

### Chief executive

- The seat finds the test serves the strategy's research line and no goal in the goals table, so it moves IDEA-001's evidence, not the strategy, this half (seat returns).
- The strategy puts trust first: "Growth comes after trust, not before it." [E: context/strategy.md]
- It weighs the test against DEC-002-C6, the sync bet's January review, on the same three agents in peak, and wants the sync work to keep first call (seat returns).
- It finds the test cheap to undo, with one hard-to-undo harm: an office or guide losing trust when a group arrives larger than agreed (seat returns).
- Its monthly request rates, 13.5, 13.25 and 17 a week for September, October and November, are the log's four-week sums of 54, 53 and 68 divided by four. [I]

### Finance

- The seat finds no new money flow: test bookings go through today's one-off listing, deposits stay in client money, payouts and refunds run as now (seat returns).
- It puts the commission on the 41 converted groups at roughly £900 to £1,900 a month, under 1% of net revenue, so the test is not a revenue case (seat returns).
- 12% of £540 is £64.80, and November's GMV over its seats is about £126 a seat, so a group of nine at that rate is about £136 in commission, worked here from the files below. [I]
- The seat's monthly range treats the 12 weeks as three months. By calendar months, the 41 groups at £64.80 to £136 each over 12 weeks come to about £960 to £2,010 a month, worked here. [I]
- The seat's "under 1% of net revenue" holds either way, because £2,010 is 0.86% of November's £232,661, worked here. [I]
- November net revenue was £232,661 on £1,938,840 GMV. [E: record/metrics/marketplace-monthly.csv]
- The one priced group, ticket 48412, was £540 for nine. [E: signals/2026-11-24-support-thread-export.md]
- It names commission leakage as the one money risk the named yes adds, because an organiser told the guide's name can book direct (seat returns).
- In ticket 48302 a guide "replied with a quote by email, off platform". [E: signals/2026-11-24-support-thread-export.md]

### Engineering

- The seat finds no code, data model or screen change, so the nine engineers lose nothing and the freeze holds (seat returns).
- It finds the hard line can fail silently, because nothing links a guide's stated maximum, said in words, to the capacity set on the one-off listing (seat returns).
- The requests log holds one row per week in four columns: week, requests, median group size and converted. [E: signals/2026-11-30-group-requests.csv]
- A hold ends after 48 hours with no reminder to anyone. [E: context/glossary.md] So a hold that lapses during a test could read as an organiser not booking, as the seat warns. [I]
- It calls REV-001-C2's check a short read of three checkout paths that can run before 7 January (seat returns).

### Customer success and support

- The seat puts group requests at about 6% of the queue, about five a week for each agent, and the work per request as a new routine to learn in the busiest weeks (seat returns).
- Support handled 1,148 tickets in October, and 36% of traveller tickets were about availability, a guide cancellation or a double-booking, up from 29% in July. [E: signals/2026-11-24-support-thread-export.md]
- The strategy counts three support agents, in a line it labels an assumption. [A]
- The December cause review took one agent, with a second checking 20 cases. [E: signals/2026-12-14-double-booking-cause-review.md]
- It finds support carries the failure: if a named-yes group is later cancelled because the guide meant less than the relay said, the organiser heard the promise from Waypoint, and nothing says who tells them or when (seat returns).
- It notes guides will ask why their name is passed on, and no answer is written (seat returns).

### Legal and risk

- The seat finds the named yes the step most likely to cause harm, because an organiser can read it as a promise the trip will run (seat returns).
- A guide may cancel for weather, conditions or safety up to the start time, and the traveller gets a full refund of what they paid Waypoint. [E: context/glossary.md]
- It finds the hard line right but read only on 2 March, with no live check, no stop rule and no named owner (seat returns).
- Waypoint's guides run trips in the UK, Ireland, the Alps and Norway. [E: context/product-brief.md]
- It finds nobody has asked what each region's consumer and data protection rules require of the relay and the one question (seat returns).
- It accepts that organisers need not be told the wording alternates, because neither arm withholds anything a guide said (seat returns).
- It could not see Waypoint's terms or the guide agreement, so who carries the loss on a wrong relayed limit is unknown to it (seat returns).

### Security and privacy

- The seat finds the only new personal data sent out is the guide's or office's name and limit, with notice given at the right time (seat returns).
- It finds the notice reaches the office, not a freelance guide the office names, and that a yes taken from any email could be spoofed (seat returns).
- It finds the one question's answers and the call notes have a reason but no place, reader or deletion date, and that free text about a group can hold ages and health details (seat returns).
- Ticket 48412 carries a family member's age in its message. [E: signals/2026-11-24-support-thread-export.md]

### Data

- The seat keeps the design's strengths: a comparison in the same weeks, alternation over the season, bookings as counts, a hard zero guardrail, cancellations read case by case (seat returns).
- It finds no per-request record exists, so none of the test's measures can be read from data the product keeps today (seat returns).
- It puts three-week blocks from the autumn at about 6 of 38 (16%) to 14 of 49 (29%) (seat returns).
- Of all 220 ways to take three of the log's 12 weeks, the lowest is 6 of 38 (16%: weeks of 28 September, 26 October and 9 November), as the seat says, summed here from the log's weekly rows. [I]
- The highest of those is 13 of 44 (30%: weeks of 7 September, 5 October and 16 November), not 14 of 49, which is a real sum (weeks of 5 October, 19 October and 16 November) at 29%, summed here from the log's weekly rows. [I]
- Three weeks in a row run from 7 of 39 (18%: weeks of 26 October, 2 November and 9 November) to 11 of 42 (26%: weeks of 7, 14 and 21 September), summed here from the log's weekly rows. [I]
- Three alternate weeks, the shape of one arm of the test, run from 7 of 41 (17%: weeks of 12 October, 26 October and 9 November) to 11 of 40 (28%: weeks of 7 September, 21 September and 5 October), summed here from the log's weekly rows. [I]
- In each of the log's seven six-week stretches, its two sets of alternate weeks differ by 5.6 to 9.8 points with nothing changed, worked here from the log. [I]
- So the seat's point holds: a gap of that size between two three-week arms arises in the log with nothing changed. [I]
- It finds disproof line 2 counts every organiser who did not book in standard weeks, while the one question goes only to those who got a yes, so the two lines read different groups (seat returns).
- It finds a yes relayed around 18 February gets its question around 25 February, about four working days before the 2 March read, where earlier weeks get weeks, so the last arm is short-counted without fixed windows (seat returns).
- 25 February 2027 falls on a Thursday and 2 March 2027 on a Tuesday, so three working days fall before the read, four counting the day of the read, read from the calendar. [I]
- 7 January 2027 falls on a Thursday and 17 February 2027 on a Wednesday, so the test's six weeks run Thursday to Wednesday, read from the calendar. [I]
- It finds "doubt", the measure both disproof lines turn on, has no written definition (seat returns).

## Clashes

| # | Clash | Side A | Side B | Real or cosmetic | Floor | Outcome |
|---|---|---|---|---|---|---|
| 1 | How much support time the read may take | Data and product: a per-request record, blind coding of answers, a call or reminder when answers run short, and tagging of today's replies before 7 January, so the test can read (seat returns) | Chief executive, finance and support: size support's time, cap it, give DEC-002-C6 first call, and pause on load (seat returns) | real: every step that makes the test readable adds to the time the other side wants capped [I] | no | for the owner; the review asks that the sizing in REV-002-C8 price the read's steps too, so the cap counts them |
| 2 | Too few answers at mid-test: rescue or stop | Product: at week three, fewer than four answers in an arm switches the one question to a short call; data: set that fix before the start, the same in both arms (seat returns) | Chief executive: at the end of week four, fewer than four answers in an arm puts stopping to Sam Rivera, capping what a null result costs (seat returns) | real: one spends more support time to save the read, the other stops spending [I] | no | for the owner; all three want the rule written before the test starts (REV-002-C11) |
| 3 | Pause on harm, or keep the arms equal | Legal and risk and support: a booking above a maximum, or a cancellation where the yes promised more than meant, pauses the named-yes arm until read (seat returns) | Data: anything that hits one week lands on one arm only, and the arms need equal windows to compare (seat returns) | real, over which arm stops, because pausing one arm alone leaves the arms unequal [I] | yes, safety: a live stop on the hard line must exist before the start | the stop holds (REV-002-C2); which arm it pauses is for the owner; the review offers pausing the whole test at the end of that week, which stops the named yes and keeps the arms alike [I] |
| 4 | Slip the start, or hold the read date | Chief executive and support: if DEC-001 is unsigned or the preparation is not in place, move the start by whole weeks, three weeks a side (seat returns) | Data: every request's booking and answer windows must close before the 2 March read, or the read moves (seat returns) | real: after a one-week slip the last week runs from Thursday 18 to Wednesday 24 February 2027, so the one question for a yes relayed that week goes out from 25 February to as late as 3 March; those sent on 2 or 3 March go out on or after the day of the read, and those sent earlier have a few days at most to be answered [I] | no | for the owner: slip and move the read, or hold the date and run short |
| 5 | Run it now at all (raised by the review, because every seat passed with changes) | Every seat: pass with changes (seat returns) | The case against, from the sources: the strategy puts trust before growth [E: context/strategy.md]; availability tickets already rose to 36% of traveller tickets [E: signals/2026-11-24-support-thread-export.md]; DEC-002-C6's review is owed by 26 February 2027 [E: decisions/DEC-002-guide-calendar-sync-verdict.md]; and three seats find the test may end "not read" (seat returns). On that case, tag today's replies now and run the named-yes test after the peak and after DEC-002-C6 is read [I] | real | no | for the owner |
| 6 | Who reads the organisers' answers | Security and privacy: only Sam Rivera and support, stripped or deleted after the read (seat returns) | Data: coded by someone who did not relay the reply, without seeing the arm (seat returns) | cosmetic: Sam Rivera, or an agent who did not relay that reply, meets both [I] | no | cosmetic, closed; merged into REV-002-C6 and REV-002-C14 |
| 7 | Start only on DEC-001 signed, or also on Sam Rivera's written acceptance | Product, chief executive and support: no start unless DEC-001 is signed by 6 January 2027; product also asks for Sam Rivera's answer on the research slot. Product's no is "DEC-001 still unsigned on 7 January"; the chief executive's is "DEC-001 is still unsigned on 6 January" (seat returns) | Legal and risk: Sam Rivera signs DEC-001, or records acceptance of this test's risks with the hard line's owner named, before 7 January (seat returns) | real: written acceptance alone meets legal and risk's gate and leaves DEC-001 unsigned, which is the stated no of product and the chief executive [I] | no | for the owner; until Sam Rivera rules, REV-002-C7 keeps the stricter gate, DEC-001 signed |
| 8 | Which check comes before a leading guide is named | Legal and risk: name a leading guide only where the office confirms that guide agreed to be named; otherwise name the office alone (seat returns) | Security and privacy: name a guide where the office confirms that guide has agreed, or where the guide already appears under that office's Waypoint account (seat returns) | real: a guide listed under the office's account may never have been asked, which legal and risk's "The person named should have been asked" rules out [I] | yes, the law (data protection): a check before any guide is named must exist before the start | the check holds (REV-002-C4); which check is for the owner; until Sam Rivera rules, REV-002-C4 keeps the stricter, the office's confirmation that the guide agreed |

No seat failed, so no floor blocks the verdict. [I] Six changes answer a no on safety, the law (data protection included) or money, in the asking seat's own "What would make you say no" or in its seat file's "Says no when" lines: each turns that seat's pass into a no if it is not met, so they rank first below. [I]

## Ranked changes

| Rank | Id | Change | Where (artifact and section) | Asked by | Blocks | Owner |
|---|---|---|---|---|---|---|
| 1 | REV-002-C2 | Hold the hard line live: before payment, support checks each test booking's party size against the guide's or office's stated maximum; each week a named person checks every test booking's seats against that maximum. A booking above a maximum, or a cancellation where the group was larger than agreed or the yes promised more than meant, pauses the test as Sam Rivera's answer to clash 3 says: the named-yes arm until the case is read, as legal and risk and support ask, or the whole test at the end of that week, which keeps the arms equal, as data's side of clash 3 needs. Support tells the organiser that day what they can do next, and Sam Rivera reads the case that week. Sam Rivera owns the hard line | REV-001, Guardrail measure | Legal and risk, engineering, customer success and support (floor: safety) | the start on 7 January | Sam Rivera |
| 2 | REV-002-C5 | Keep every test booking on Waypoint: a guide's answer that books off Waypoint is relayed as today and never as a named yes, so support relays as a named yes only a yes that books through Waypoint; support passes no organiser email, phone or company card details to a guide or office before a Waypoint booking is made | REV-001, Audience and Intervention | Legal and risk, security and privacy (floor: client money) | the start on 7 January | Sam Rivera |
| 3 | REV-002-C4 | Name a leading guide only where the office confirms that guide agreed to be named; otherwise name the office alone. Security and privacy would also accept a guide who appears under the office's Waypoint account: that is clash 8, and until Sam Rivera rules, the office's confirmation is required. Ask guides and offices, and take every yes, only through their Waypoint account or the contact on file for it, never from a new email address | REV-001, Intervention | Legal and risk, security and privacy (floor: the law, data protection) | the start on 7 January | Sam Rivera |
| 4 | REV-002-C6 | Send the one question in the organiser's own ticket thread, saying the answer is for research, that it changes nothing about the booking, and that not answering changes nothing. Write down what is kept, where, for how long and who can see it: answers and call notes kept where only Sam Rivera and support can read them, then stripped of names and contact details, or deleted, on a set date once the read is written. Report reasons by arm, and the case-by-case cancellations, without names, contact details, ages or health details | REV-001, What the data cannot see; research brief, method | Security and privacy, legal and risk (floor: the law, data protection) | the start on 7 January | Sam Rivera |
| 5 | REV-002-C1 | Both arms' relay says the guide or office still decides on the day whether the trip runs for weather, conditions and safety, and that the traveller then gets a full refund of what they paid Waypoint; answers on age, fitness or group size go to the organiser in the guide's own words, with no view from support | REV-001, The smallest honest test, Intervention | Legal and risk (floor: safety) | the start on 7 January | Sam Rivera |
| 6 | REV-002-C3 | Before 7 January, get a yes or no from whoever advises Waypoint on consumer and data protection in the UK, Ireland, the Alps and Norway on the relay and the one question, and record it in the research brief | Research brief for IDEA-001 (to be written), method | Legal and risk (floor: the law) | the start on 7 January | Sam Rivera |
| 7 | REV-002-C9 | One record per group request from day one, set up before 7 January: ticket ID, arrival time, arm, kind (solo guide, outfitter, run the group for me, office split), requester type, the guide or office asked and when, its answer and when it came, the most they will take, relay time, the script used, DEC-001-C2's tags, the Waypoint booking ID and party size, any hold a guide places and its outcome, date the question was sent, the answer, its coded reason, any cancellation with its reason, and support minutes. Every time comes from the ticket system's own timestamps, not typed by hand. The support lead flags in it any week in which peak load pushed relays past the same working day | Research brief for IDEA-001, method; REV-001-C4 | Data, engineering, customer success and support, product, finance | the start on 7 January; the 2 March 2027 read | Sam Rivera |
| 8 | REV-002-C7 | A go or no-go on Wednesday 6 January 2027, the last working day before 7 January: DEC-001 signed, with Sam Rivera's answer on DEC-001's open question, whether the research slot is worth the peak-season time against the first-time traveller interviews, and the hard line's owner named (REV-002-C2); REV-002-C8's sizing done; scripts and the per-request record in place; the REV-001-C2 decision taken; agents briefed. Legal and risk would accept Sam Rivera's written acceptance of the test's risks in place of the signature: that is clash 7, and until Sam Rivera rules, DEC-001 signed is required. If any item is missing, the start moves by whole weeks, keeping three weeks a side (clash 4) | REV-001, Size or duration; DEC-001, Sign-off | Product, chief executive, customer success and support, legal and risk | the start on 7 January | Sam Rivera |
| 9 | REV-002-C8 | The support lead sizes the extra minutes per group request from a timed sample of current group tickets taken before 7 January, together with DEC-002-C6's January review and the read's own steps (clash 1), and puts a rough hours-per-week figure in REV-001's cost line; the support lead confirms in writing before 7 January that three agents can carry the test beside that review and peak availability tickets; Sam Rivera sets a cap in hours; DEC-002-C6 keeps first call on support's time. If the read's steps do not fit inside the cap, which gives way is Sam Rivera's call in clash 1 | REV-001, Confidence, trade-off | Chief executive, finance, customer success and support, product | the start on 7 January | Sam Rivera |
| 10 | REV-002-C12 | A stop line on load, agreed with the support lead before 7 January: pause at the end of any week in which the availability share of traveller tickets runs above October's 36%, or the support lead says DEC-002-C6's review will miss 26 February; Sam Rivera reads it weekly | REV-001, Size or duration | Chief executive, finance | the start on 7 January, for the line agreed; then the running test | Sam Rivera |
| 11 | REV-002-C13 | Name an owner for the read of each checkout path, web and both apps, and run it before 7 January; the 2 March read says whether "seats are booked individually" was true | REV-001-C2 | Engineering, product | the REV-001-C2 decision in REV-002-C7 | Sam Rivera |
| 12 | REV-002-C23 | Add one line: a result for the named yes changes support's reply only, and nothing is built before calendar sync is live, under DEC-001-C7 | REV-001, Summary | Chief executive | nothing | Sam Rivera |
| 13 | REV-002-C11 | Write down before 7 January the expected yes rate, answer rate and answers per arm, the mid-test check, and what follows if an arm is short, the same in both arms. When the check falls and what follows is clash 2: product and data ask for a check after week three and a short call or reminder to save the read; the chief executive asks for a count at the end of week four and Sam Rivera's decision whether to stop | REV-001, What would disprove it; Size or duration | Product, chief executive, data | the start on 7 January, because data asks for it written before; a read that ends with no answer on an arm | Sam Rivera |
| 14 | REV-002-C10 | Write three texts before the start: the named-yes script, the standard-week script, and the notice to guides and offices with the answer to why their name is passed on. Post each week's script at the start of the week; the support lead reads every relay each week against it, which covers engineering's weekly sample, and logs a leaked reply against its request rather than dropping it | REV-001, Intervention; its assumption on three agents and two scripts | Customer success and support, engineering, product | the start on 7 January | Sam Rivera |
| 15 | REV-002-C17 | Start DEC-001-C2's tagging on today's replies before 7 January; report tags and reasons by arm and by requester type (family, team, club) beside the pooled counts, keep the disproof lines pooled, and pass them to the PER-005 and PER-006 validation plans | REV-001-C4; research brief, method | Data, product | DEC-001's tagging line, not the start | Sam Rivera |
| 16 | REV-002-C15 | Disproof line 2 counts organisers who got a yes and did not book, as line 1 does | REV-001, What would disprove it | Data | the 2 March 2027 read | Sam Rivera |
| 17 | REV-002-C22 | Do not set either arm's bookings against the log's 23%; the standard arm is the comparison | REV-001, Success measure | Data | nothing | Sam Rivera |
| 18 | REV-002-C20 | Pick which arm starts by a coin toss, record it, and report every result by week as well as by arm | REV-001, Comparison | Data | nothing | Sam Rivera |
| 19 | REV-002-C19 | Fixed windows for every request: a booking counts if made within a set number of days of the yes, an answer if it comes within a set number of days of the question, the same for every request. Check the last week's windows close before the read, or move the read, as data asks; after a slip, whether the read moves or the last arm runs short is Sam Rivera's call in clash 4. A test week runs Thursday to Wednesday, and the test says in advance how a repeat request from one organiser is counted | REV-001, Comparison and Size or duration | Data | the 2 March 2027 read | Sam Rivera |
| 20 | REV-002-C16 | Read every off-Waypoint outcome by arm, case by case; an organiser who booked the named guide or office off Waypoint in a named-yes week counts as harm | REV-001, Guardrail measure | Finance | the 2 March 2027 read | Sam Rivera |
| 21 | REV-002-C14 | Write before the start a coding rule for doubt, with examples, applied by someone who did not relay the reply and cannot see the arm | REV-001, Success measure | Data | the start on 7 January, because data asks for it written before the test; the 2 March 2027 read | Sam Rivera |
| 22 | REV-002-C21 | Any office that objects, during the test or in the five calls, to its name or limit being passed on leaves the named-yes arm at once, and the case goes in the 2 March read | REV-001, Audience | Chief executive | nothing | Sam Rivera |
| 23 | REV-002-C18 | Confirm before 7 January how support tells an outfitter request from a solo guide's on arrival, by account data if it exists | REV-001, its assumption on telling outfitter requests apart | Engineering | outfitter counts in the read | Sam Rivera |

The ids keep the numbers the first draft gave them, so a reference to an id still finds its change; the rank column holds the order.

How the list is ranked, as step 6 of the skill sets: floors first, then by what each change rests on, evidence over inference over assumption, then by how many seats asked, then cheapest to make. What a change rests on is the label the asking seats put on the finding that says what goes wrong without it; where seats differ, the strongest label counts.

- Floors, each resting on inference: C2 (three seats); C5, C4 and C6 (two each); C1 and C3 (one each) (seat returns).
- Resting on evidence: C9 (five seats), from the requests log; C7 and C8 (four each), from DEC-001's unsigned sign-off and DEC-002-C6's review in the same weeks; C12 and C13 (two each); C23 (one) (seat returns).
- Resting on inference: C11 and C10 (three each); C17 (two); C15, C22, C20, C19, C16 and C14 (one each) (seat returns).
- Resting on assumption: C21 and C18 (one each), where the chief executive and engineering label the finding behind each an assumption (seat returns).
- Ties go to the cheaper change: C5, one rule on what is relayed, before C4, a check with each office, before C6, a notice, a store and a deletion date; C1, two lines in the scripts, before C3, an outside adviser's answer; C7, a signature and a meeting, before C8, a timed sample and a cap; C12, a written stop line, before C13, a read of three checkout paths; C11, written expectations, before C10, three texts and a weekly read of every relay; C15 and C22, one line each, before C20, a coin toss, then C19, set windows, then C16, a read of a few off-Waypoint cases, then C14, a coding rule and a second coder; C21, a rule, before C18, a check of account data. [I]

The review makes none of these changes: Sam Rivera takes each to the skill that owns the artifact. [I]

## Summary

**Proceed with changes:** every seat passed with changes and no floor blocks, so under the verdict rules support's time may go to the test once the changes ranked above are made and Sam Rivera has ruled on the open clashes. [I] It is not a revenue case: finance puts the commission on today's converted groups under 1% of net revenue, so the test buys evidence, not bookings (seat returns). The sharpest risk, which product, the chief executive and data each warn of, is six weeks of peak support time that end with no read on one arm (seat returns). The change that matters most to the question asked is the go or no-go on 6 January 2027, with DEC-001 signed unless Sam Rivera rules otherwise on clash 7, and support's time sized and capped (REV-002-C7 and C8), because support's time is the cost this question weighs and no file measures it. [I]

## Confidence

| Part | Value |
|---|---|
| Baseline | 41 of 175 group requests are marked converted in the 12 weeks to 29 November [E: signals/2026-11-30-group-requests.csv]. Support handled 1,148 tickets in October [E: signals/2026-11-24-support-thread-export.md]. No file measures support's minutes per group request, read across every signal and metrics file [I]; REV-001 labels support's time an assumption [E: ideas/REV-001-group-booking-behavioural-read.md] |
| Trade-off | Support's time from 7 January to 17 February, inside the ski peak the strategy expects, a line it labels an assumption [A]. The changes add preparation before 7 January: the record, the scripts, the sizing, the adviser's answer and the checkout read [I]. If that preparation slips, the start slips, and the read moves past 2 March 2027 or the last arm runs short (clash 4) [I] |
| Confidence | Low (0.35). Each seat said medium (seat returns). The review is capped at DEC-001's 0.35, because the test spends the research slot DEC-001 recommends and that decision is unsigned [I]. It would rise if DEC-001 is signed, the sizing shows the routine fits beside DEC-002-C6's review, and the per-request record works on a few December requests; it would fall if January requests run near the log's quietest week, or if the availability share of traveller tickets climbs past October's 36% [I] |
| Check date | 2027-03-02, with DEC-001's research read: whether the go or no-go was met and the date the test started; support minutes per request by arm against the cap; whether DEC-002-C6's review was read by 26 February; answers per arm against the floor of eight; zero groups above a guide's maximum; and every paused week with its reason |

## Next step

- Sam Rivera decides whether support's time goes to the test, and answers the questions below. None needs a chair's ruling, so none goes to convene-council.
- Sam Rivera decided on 21 December 2026: no named-yes test from 7 January 2027; tag today's replies and read each checkout path now; decide on the test at the 2 March 2027 read. The call and the rulings on clashes 1, 2, 3, 4, 7 and 8 are in DEC-033.
- Every change whose Blocks column names the start must be met by the go or no-go on Wednesday 6 January 2027. Changes to REV-001 go through behavioural-read, the skill that owns it; changes to the research brief go through research-brief; signing DEC-001 is Sam Rivera's.
- A decision Sam Rivera takes on this review goes to decision-log.
- The reworked review goes to verify-before-send as a fresh pass before it is put to Sam Rivera. It is not graded yet.
- The verdict is read back on 2 March 2027.

Questions for Sam Rivera:

1. DEC-001's open question, which REV-002-C7 now needs answered: is a research slot this half worth your peak-season time against the first-time traveller interviews?
2. Clash 1: if the read's own steps do not fit inside support's cap, which gives way, the steps or the cap?
3. Clash 2: when answers run short mid-test, save the read with a short call or reminder after week three, decide at the end of week four whether to stop, or both?
4. Clash 3: when the hard line is breached, or a group is cancelled for a yes that promised more than meant, does the named-yes arm pause until the case is read, or the whole test at the end of that week?
5. Clash 4: if the start slips, does the 2 March read move, or does it hold and the last arm run short?
6. Clash 5: run the test from 7 January, or tag today's replies now and run the named-yes test after the peak and after DEC-002-C6's review is read?
7. Clash 7: may the test start on your written acceptance of its risks with DEC-001 unsigned, or only once DEC-001 is signed?
8. Clash 8: may a leading guide be named because they appear under the office's Waypoint account, or only where the office confirms the guide agreed?

## Change log

- 2026-12-21: written in RUN-2026-12-21-5 from the eight seat returns. Not graded.
- 2026-12-21: graded fail, red, in RUN-2026-12-21-5 (two majors, three minors); reworked in RUN-2026-12-21-6. REV-002-C7 now requires DEC-001 signed and Sam Rivera's answer on the research slot, with legal and risk's written acceptance raised as clash 7; REV-002-C2 pauses as Sam Rivera's answer to clash 3 says; the data findings carry every three-week window recomputed from the requests log, the highest being 13 of 44; clash 4 gives the last week's question dates after a one-week slip; changes are ranked floors first, then evidence over inference over assumption, then seat count, then cost; dates in prose are written in words. The sweep also raised clash 8 on naming a leading guide, made REV-002-C4 keep legal and risk's condition until Sam Rivera rules, kept every asking seat's condition whole in C5, C6, C8, C9, C10, C11, C12, C14, C19 and C21, took data off C8's askers because its ask is in C9, stopped C11 and C19 settling clashes 2 and 4, added finance's commission by calendar month, corrected support's pointer on a failed named yes and data's on the last week's yeses, and listed the questions for Sam Rivera. Not graded. Audit in `factory/runs/RUN-2026-12-21-6/audit.md`.
- 2026-12-21: graded pass, green, in RUN-2026-12-21-6 (two minors). The floor ground for REV-002-C4, REV-002-C6 and clash 8 is now the law (data protection), one of the skill's three floor grounds, where it read personal data. The roster's legal and risk quote already read REV-001 word for word, so it is unchanged.
- 2026-12-21: DEC-033 added to `links`, and a pointer to DEC-033 added under Next step, after the line saying Sam Rivera decides whether support's time goes to the test, in RUN-2026-12-21-7 (decision-log), in Sam Rivera's words. The other Next step lines and the Questions for Sam Rivera stay as written, as the review set them out on the day. No claim or label changed.
