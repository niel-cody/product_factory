---
id: PRD-002
type: prd
title: Calendar sync for solo guides
status: approved
station: grill
owner: Sam Rivera
links: [IDEA-002, DEC-002, DEC-058, PRD-001, RES-002, DEC-007, DEC-008, DEC-009, DEC-012, DEC-013, DEC-019, DEC-022, DEC-023, DEC-024, DEC-059, DEC-060, DEC-061, DEC-062, PRD-002-grill, RISK-002, MOD-002, DES-001, REV-003, REV-004, DEC-063, DEC-065]
sources: [decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-03-04-engineering-estimate.md, signals/2027-03-17-data-protection-adviser-second-note.md, signals/2027-03-18-engineering-price-for-the-new-rules.md, signals/2027-03-22-engineering-price-after-design-review.md, context/strategy.md, context/glossary.md]
evidence: 0.71
updated: 2027-07-01
graded: pass
light: green
---

# Calendar sync for solo guides

**In one line:** Waypoint reads the busy times in a solo guide's own calendar and closes the departures they overlap, so fewer travellers book a seat the guide cannot honour.

A **trip** is what a guide sells, and a **departure** is one run of it on a set date. A **solo guide** works alone, on an account of their own. A **busy time** is any time the guide's calendar shows as taken. A **closed** departure takes no new bookings. A **clash** is a booking, or a seat held for a traveller, on a departure that a busy time overlaps.

## What this PRD decides

What closes a departure, what opens it again, and what people see. It replaces PRD-001, which also covered outfitters: businesses with two or more guides (DEC-058).

It does not decide how the read is built, or what data protection law asks. The outside adviser has answered for guides who connect their own calendar [E: signals/2027-02-25-data-protection-adviser-note.md] and for rule 24's mark and rule 29's closing times. [E: signals/2027-03-17-data-protection-adviser-second-note.md] Rules 4 to 7, 20, 23, 24 and 29 follow both answers.

## Problem

Five of six guides interviewed keep their real availability outside Waypoint and copy it in by hand. [E: signals/2026-11-18-guide-interviews.md] When the copy falls behind, a traveller can book a time the guide has already sold. [I]

- **The copying.** One solo guide spends about 40 minutes a week on it, and skips busy weeks. [E: signals/2026-11-18-guide-interviews.md]
- **How often it goes wrong.** The 50 guides invited to the pilot had 43 double-bookings on 1,240 bookings in the 12 weeks to 21 February, or 3.5 per 100. [E: signals/2027-02-26-pilot-guides-booking-data.csv]
- **What it costs.** Six double-booking tickets picked for review cost £440 in refunds and £35 in credit. [E: signals/2026-11-24-support-thread-export.md]

## Why

**Most of the pilot guides' double-bookings begin in a calendar Waypoint could read, so reading it should halve them.** [I]

Guides call their own calendar "the real one" and treat Waypoint as a copy. [E: context/glossary.md]

1. **The read reaches enough of them.** 29 of the pilot guides' 43 double-bookings began in the guide's own calendar or another marketplace's. [E: signals/2027-02-26-pilot-guides-booking-data.csv]
2. **Solo guides are the largest group we can reach.** They were 61 of the last 100 double-bookings reviewed, and 42 of those 61 began in such a calendar. [E: signals/2027-02-22-second-cause-review.md]
3. **It is small enough to learn from soon.** One engineer can finish solo guides by 7 May. [E: signals/2027-03-18-engineering-price-for-the-new-rules.md] Outfitters would add seven to nine weeks. [E: signals/2027-03-04-engineering-estimate.md]

### Stages and their tests

| Stage | What we believe | Evidence to date | Test | Kill signal |
|---|---|---|---|---|
| Problem | A read can reach at least half of double-bookings, in the busy season too | 57 of 100 in the review of January and February [E: signals/2027-02-22-second-cause-review.md] | Done | Fewer than 50 of 100 |
| Value | Solo guides will connect a calendar unprompted | Five of six copy by hand [E: signals/2026-11-18-guide-interviews.md]; nobody has been shown a screen [A] | Clickable prototype with five solo guides (prototype station) | Fewer than three of five connect without help |
| Build | One engineer can build it in time for a May pilot | Built by 7 May, if it starts on 22 March [E: signals/2027-03-18-engineering-price-for-the-new-rules.md] | Read test calendars every 30 minutes | Pilot cannot start by 12 May 2027 (DEC-009) |
| Launch | Pilot guides stay connected | None [A] | Count guides still connected at week six | Fewer than 40 of 50 |
| Outcome | Double-bookings among pilot guides halve | 29 of 43 are in reach [E: signals/2027-02-26-pilot-guides-booking-data.csv] | `metrics-review` compares six pilot weeks with the baseline | Above 1.75 per 100, read by 2027-06-30 |

If a stage is killed:

- **Value:** stop the build and find out why.
- **Build:** take the bet back to the verdict; do not shorten the pilot.
- **Launch:** learn why guides left, then judge the outcome.
- **Outcome:** check where each remaining double-booking began, then stop the bet.

**Confidence in the headline: low to medium (0.4).** To halve the rate, the read must stop about 22 of the 29 it can reach. [I] A calendar's published link can run some hours behind. [E: signals/2027-03-04-engineering-estimate.md] At the old rate, six weeks bring about 21 double-bookings, so a few cases can move the result. [I] Five of five guides connecting the prototype would raise this; long lags in their calendars would lower it.

**The trade-off.** Outfitters wait at least a season. [I] Of the last 100 double-bookings, 17 began in an outfitter's booking system, and those stay. [E: signals/2027-02-22-second-cause-review.md]

## Users

- **PER-001, the solo guide whose real calendar lives elsewhere.** The person this release is for.
- **PER-004, the traveller who plans around the trip.** Never sees the feature, but should be cancelled on less often. [I]

## Goals and success metrics

| Metric | Kind | Baseline | Target | Source | Read by |
|---|---|---|---|---|---|
| Double-bookings per 100 bookings, all 50 pilot guides, connected or not | headline | 3.5 (43 of 1,240, 12 weeks to 21 February) [E: signals/2027-02-26-pilot-guides-booking-data.csv] | 1.75 or lower over six weeks | booking data by guide | `metrics-review`, by 2027-06-30 |
| The same, counting only those that began in a calendar a read reaches | diagnostic | 2.3 (29 of 1,240) [E: signals/2027-02-26-pilot-guides-booking-data.csv] | 0.6 or lower | support's records | Sam Rivera, at week six |
| Departure days open, all pilot guides | guardrail | 2,150 in 12 weeks [E: signals/2027-02-26-pilot-guides-booking-data.csv] | 968 or more in six weeks: a fall of more than one in ten means harm (D26) | booking data by guide | Sam Rivera, at week six |
| Pilot guides still connected, with a calendar read in the last 24 hours | guardrail | none: calendar sync is not built [E: context/glossary.md] | 40 or more of 50 | calendar status by guide | Sam Rivera, at week six |

The diagnostic shows whether a miss came from the read or from sales it cannot see. A read cannot reach the strategy's goal of below 0.5: the 14 double-bookings out of its sight make 1.1 per 100 alone. [I]

## Scope

**The release:** 50 invited solo guides connect their calendars and Waypoint closes their departures, to test whether double-bookings halve.

- **Connect or remove a calendar** (rules 1 to 7, 20, 26, 27, 29).
- **Close busy departures, and reopen them** when the time clears (rules 8 to 12, 15, 16, 28).
- **Tell the guide of each clash** (rules 13, 14, 24, 25), and a traveller who pays late (rule 30).
- **Show when each calendar was last read,** and say when one stops working (rules 17 to 19).

## Non-scope

- **Outfitter accounts (PER-002) and the guides on them.** A later PRD, starting from PRD-001. The adviser has not advised on them. [E: signals/2027-02-25-data-protection-adviser-note.md]
- **Writing Waypoint bookings into the guide's calendar.** Back to Sam Rivera after the pilot.
- **Sales in no calendar we can read.** The guide still blocks these by hand.

## Rules

"Calendar" means the guide's own. The "guide calendar" is the page in Waypoint where they open and close departures.

1. Connecting a calendar is optional, and the listing form never asks for one.
2. A guide connects a calendar by pasting its link into their guide calendar, and can connect several. Until the decision in Order 4, only invited solo guides can. (D7)
3. If Waypoint cannot read a link, it refuses it at once, says why, and saves nothing.
4. The connect screen tells the guide what Waypoint keeps and when it is deleted, before they connect.
5. From each calendar, Waypoint keeps the start and end of each busy time, whether it is marked tentative, and the guide's own mark under rule 24. It never stores or shows an event's title, description, place or guests.
6. The calendar's link is a secret. Once saved, nobody sees it again; the guide sees only its site's name, numbered if two share one. It never appears in a log. (DEC-022)
7. Waypoint deletes each busy time, and any mark on it, once it has ended.
8. Waypoint reads a calendar as soon as it is connected, then every 30 minutes.
9. A busy time closes every departure of that guide it overlaps, and no others. A departure runs from its start time for the length of the trip; one lasting several days runs to the end of its last date. A repeat counts for two years ahead. (DEC-013)
10. A tentative time and an all-day time close a departure just as any other busy time does. (DEC-008)
11. Times that only touch do not overlap. A busy time ending at 09:00 leaves a 09:00 departure open. (DEC-008)
12. Times are compared across time zones, so 10:00 in Chamonix is 09:00 in London. An all-day time, or one with no time zone, is read in the local time of the departure's meeting point. (DEC-012, DEC-019)
13. A read never cancels, moves or refunds a booking. The guide sees each clash and decides. Cancelling and refunds work as today.
14. If a traveller has started to pay, or has a seat held for them, when the departure closes, they can still pay. The guide sees it as a clash, and the traveller is told (rule 30). Holds made after the close work as they do after one by hand. (DEC-007, D2, D14)
15. While any connected calendar still shows the time as busy, nobody can reopen the departure, except under rule 24. A guide who tries reads: "This time is busy in [each busy calendar]. Change it there first." Unless they closed it by hand too, they read: "It then opens by itself." (D13, D23)
16. When a read finds no connected calendar busy at that time any more, the departure reopens by itself. If the guide also closed it by hand, it stays closed until they reopen it.
17. If a calendar cannot be read, every departure it closed stays closed until a read works or the guide removes the calendar. A try that cannot read every entry has failed. (D28)
18. The guide sees, beside each connected calendar, when it was last read, whether the latest try worked (their guide calendar says when it did not), and the line "Some calendars take a few hours to show changes." (D8)
19. When a calendar has not been read for 24 hours, Waypoint sends the guide one message. A new failure after a good read sends another.
20. A guide can remove a calendar. Waypoint deletes its link and every busy time from it. Departures that only that calendar kept closed reopen at once, unless the guide also closed them by hand.
21. Once a guide connects a calendar, the guide calendar tells them: "Taken a booking by phone? Close the date here now, and put it in your own calendar too." (D20)
22. A traveller sees a departure closed by a busy time exactly as one closed by hand. No traveller page says a guide's availability is synced, live or real time.
23. During the pilot, Waypoint counts how often each guide's calendars close an open departure, and how many rested only on tentative times that never became firm. A close does not count while every busy time behind it is marked (rule 24). It counts once, however marks change. Above one in ten, rule 10 is looked at again. (DEC-008, D15, D17)
24. On a clash, the guide can choose "This is my Waypoint booking", having read that this puts the departure back on sale. Waypoint ignores that entry for that departure from the next read. Each entry needs its own mark, which they can undo. It drops if the start, end or number of entries at those hours changes. (D1, D12, D27)
25. After each read, if there are new clashes, the guide gets one message: "Your calendar is busy during these departures, which have bookings or held seats: [list]. Held seats can still be paid for. Open Waypoint to decide." It never states the busy times. A departure is listed once until its clash clears. (D3, D16)
26. Before a guide removes a calendar, they see every departure that will reopen, and can close any by hand or keep the calendar. (D4)
27. Before a connected guide adds a second guide, Waypoint says: "If you add a second guide, calendar sync stops and these departures go back on sale: [list]. Close any you cannot run, or go back." If they go on, their calendars are removed first. (D5)
28. When a guide lists a departure, or changes its date, start time, length or meeting point, the next read closes or reopens it. Until then, reopening a cleared date shows: "We check it by [time]." While a calendar cannot be read, its busy times that Waypoint holds still close it. (D11, D18)
29. During the pilot only, Waypoint keeps the counts in rule 23, which hold no dates or times, and the closing times on booking records. They outlast a removed calendar, and go by 2027-06-30. (D19)
30. A traveller who pays a connected guide after the departure closed, by calendar or by hand, reads on the confirmation page and email: "This date has closed to new bookings. Please check with your guide before you book travel." (DEC-063, D21, D25)
31. Every page a guide or traveller meets holds to WCAG 2.2 AA. (D29)

### Words on screen

| Where | What the guide reads |
|---|---|
| Connect screen (rule 4) | "We keep two things. Your calendar's link, when you are busy, which times are tentative and which you mark as Waypoint bookings: until each time ends, or you remove the calendar. How often and when your calendar closes a departure, and how often only for a tentative time: until 30 June 2027, even if you remove it." |
| Calendar not read for 24 hours (rule 19) | "We have not been able to read your calendar since [time]. Departures it closed stay closed, and new busy times will not close anything. Check the link, or close dates by hand." |

### Who may change it

| Setting or action | Can change it | Can view, not change | Shown to anyone else |
|---|---|---|---|
| Connect or remove a calendar | the guide | support agents: the site's name, and when it was last read | Anyone else who tries sees "Only the guide can connect or remove this calendar." |
| Reopen a departure while its time is busy | the guide, only by rule 24 | nobody | The words in rule 15 |
| Busy times | nobody | the guide | Support agents see only "Busy (connected calendar)". |

## Risks

See [RISK-002](RISK-002-calendar-sync-for-solo-guides.md).

## Dependencies

- **Support** records where the other sale was made for every pilot double-booking, and traveller questions under rule 30.
- **Engineering** adds the time a departure closed to booking records. It shows bookings paid for after a close (rules 14 and 29).

## Order

1. Build, starting on 22 March with the read, which needs no screens.
2. Show the prototype to five solo guides by 2 April, before any screen is built.
3. Run the pilot for six weeks, starting by 12 May 2027 (DEC-009).
4. Read the headline. By 14 July 2027 Sam Rivera decides whether sync goes on. Reading goes on until they do, and the question comes back each week after that date. (D7) If sync stops, guides get 14 days' notice listing the departures their calendars keep closed, which stay closed until reopened by hand. (D9)

## Open questions

| # | Question | Blocks | Owner | Needed by | Confidence |
|---|---|---|---|---|---|
| Q9 | What is a guide told when a tentative time overlaps a departure? | Rule 10's change (DEC-065) | Sam Rivera | 2027-07-14 | low (0.3) |

## Decisions

- **PRD-002 D1 · The guide says which busy times are copied Waypoint bookings; a changed time is asked again.** Sam Rivera, 2027-03-10, session 1, G1. Held. DEC-059.
- **PRD-002 D2 · A seat held before a close can still be paid for.** Sam Rivera, 2027-03-10, session 1, G2. Held. DEC-060.
- **PRD-002 D3 · One message a read lists every new clash.** Sam Rivera, 2027-03-10, session 1, G3. Held.
- **PRD-002 D4 · A guide sees what will reopen before removing a calendar.** Sam Rivera, 2027-03-10, session 1, G4. Held.
- **PRD-002 D5 · A second guide ends sync, after a plain warning and a way back.** Sam Rivera, 2027-03-10, session 1, G5. Held. DEC-061.
- **PRD-002 D6 · A listed or changed departure is checked at once. If it breaks the five weeks, it returns to Sam Rivera with the cost.** Sam Rivera, 2027-03-10, session 1, G6. Reversed by D11.
- **PRD-002 D7 · Reading goes on after week six until Sam Rivera decides, by 14 July 2027, then is asked weekly.** Sam Rivera, 2027-03-10, session 1, G7. Held. DEC-062.
- **PRD-002 D8 · The guide is told that some calendars run hours behind.** Sam Rivera, 2027-03-10, session 1, G8. Held.
- **PRD-002 D9 · If sync ends, departures it closed stay closed until the guide opens them.** Sam Rivera, 2027-03-10, session 1, G9. Held. DEC-062.
- **PRD-002 D10 · The adviser is asked about the mark and the closing time. No answer by 19 March 2027 drops both.** Sam Rivera, 2027-03-10, session 1, G10. Answered on 17 March: both may be kept. DEC-059.
- **PRD-002 D11 · A new or moved departure waits for the next read.** Sam Rivera, 2027-03-18, from the answer to Q7. Held. Reverses D6.
- **PRD-002 D12 · While sync runs, only a read or a removed calendar opens a departure, and each entry needs its own mark.** Sam Rivera, 2027-03-18, MOD-002 R1 and R2. Held.
- **PRD-002 D13 · A close by hand and a calendar's close stay separate, and the words change.** Sam Rivera, 2027-03-18, MOD-002 R3. Held.
- **PRD-002 D14 · Holding a seat on a closed departure works as after a close by hand.** Sam Rivera, 2027-03-18, MOD-002 R4. Held.
- **PRD-002 D15 · A close the guide marks leaves the count.** Sam Rivera, 2027-03-18, MOD-002 R5. Held.
- **PRD-002 D16 · One message a departure until its clash clears.** Sam Rivera, 2027-03-18, MOD-002 R6. Held.
- **PRD-002 D17 · A close counts as tentative only if no firm time held it.** Sam Rivera, 2027-03-18, MOD-002 R7. Held.
- **PRD-002 D18 · The busy times Waypoint already holds go on closing departures while a calendar cannot be read.** Sam Rivera, 2027-03-22, MOD-002 R8. Held.
- **PRD-002 D19 · Closing times and counts outlast a removed calendar, and the guide is told.** Sam Rivera, 2027-03-22, MOD-002 R9. Held.
- **PRD-002 D20 · A guide with a phone booking is told to close the date in Waypoint as well.** Sam Rivera, 2027-03-22, REV-004. Held.
- **PRD-002 D21 · A traveller who pays after a close is told not to book travel yet.** Sam Rivera, 2027-03-22, REV-004. Held. DEC-063.
- **PRD-002 D22 · The build starts with the read while five guides try the prototype.** Sam Rivera, 2027-03-22, the design review. Held.
- **PRD-002 D23 · The refusal names every calendar that is busy.** Sam Rivera, 2027-03-22, MOD-002 R10. Held.
- **PRD-002 D24 · The traveller is told whenever a busy time overlaps, whoever closed the date.** Sam Rivera, 2027-03-22, MOD-002 R11. Superseded by D25.
- **PRD-002 D25 · The traveller reads only that the date has closed, and is asked to check with the guide.** Sam Rivera, 2027-03-24, the grade in RUN-2027-03-22-1. Held. DEC-063.
- **PRD-002 D26 · Harm to guides is a fall of more than one in ten in departure days open.** Sam Rivera, 2027-04-28, from Q6. Held.
- **PRD-002 D27 · A mark drops when the number of entries at its hours changes, as Waypoint keeps nothing that tells two entries apart.** Sam Rivera, 2027-05-08, from the REL-001 verdict. Held.
- **PRD-002 D28 · A try that reads only part of a calendar has failed: dates stay closed, and a new link is refused with the reason.** Sam Rivera, 2027-05-09, from the REL-001 verdict. Held.
- **PRD-002 D29 · Every page a guide or traveller meets holds to WCAG 2.2 AA.** Sam Rivera, 2027-05-08, from the REL-001 verdict. Held.

## Change log

- 2027-07-01 · Open questions: Q9 is new. No rule changes until the change ships (DEC-065). Shown before and after to Sam Rivera: "Yes, exactly that." RUN-2027-07-01-1.
- 2027-05-11 · Rule 9 says how far a repeat counts, and Why loses its fourth reason, to keep the page short. Shown before and after to Sam Rivera: "The spec should say what guides get, not what we meant. And yes to the cut." RUN-2027-05-10-1.
- 2027-05-09 · Rules 13 and 29 reworded, rule 17 says a part-read try has failed, rule 24 also drops a mark when the number of entries at its hours changes, and rule 31 is new (D27 to D29). Shown before and after to Sam Rivera: "Yes." RUN-2027-05-08-1.
- 2027-04-28 · The departure days guardrail has its number (D26), and Q6 is answered. Shown before and after to Sam Rivera: "Yes, set it at one in ten." RUN-2027-04-28-1.
- 2027-03-25 · Rule 28: the words on Reopen before the next read. Rule 24: a mark drops when the entry's start or end changes, and nothing else drops it. Shown before and after to Sam Rivera: "Yes." RUN-2027-03-25-1. Rule 23: a close counts once, on the same person's yes in RUN-2027-03-24-2.
- 2027-03-24 · Approved by Sam Rivera, with MOD-002, once every grade had passed. RUN-2027-03-24-1.
- 2027-03-24 · Rule 23 says when a marked close leaves the count, that an undone mark puts it back. Shown before and after to Sam Rivera: "Yes." RUN-2027-03-24-2.
- 2027-03-24 · Rule 30 no longer speaks of another booking or leaves the traveller waiting (D25); rule 15 names each calendar; the Value stage stops a build under way. From the grade in RUN-2027-03-22-1. RUN-2027-03-24-1.
- 2027-03-22 · Rules 14, 15, 18, 21, 24, 28 and 29 and the connect screen changed, rule 30 added, and the prototype test moved beside the start of the build (D18 to D24), after the design reviews REV-003 and REV-004, MOD-002 R8 to R11 and the grade in RUN-2027-03-18-1. RUN-2027-03-22-1.
- 2027-03-18 · Rules 5, 8, 13 to 15, 19, 23 to 25 and 28 changed, rule 29 added, the connect screen cut to two sentences (D11 to D17). Q7 and Q8 answered, MOD-002 linked, and the grade in RUN-2027-03-10-1 worked through. RUN-2027-03-18-1.
- 2027-03-10 · Graded none until its next grade. Rules 1, 2, 5, 7, 13 to 15, 18, 20 and 21 changed, rules 24 to 28 added, with Scope, Non-scope, the words on screen, who may change it, Order and the trade-off to match (D1 to D10). Q1 to Q5 answered, Q7 and Q8 opened. Grill session 1, G1 to G10.

## Related

[Idea](../ideas/IDEA-002-guide-calendar-sync.md) · [Verdict](../decisions/DEC-002-guide-calendar-sync-verdict.md) · [Why solo guides first](../decisions/DEC-058-release-1-is-solo-guides-only.md) · [Research](../research/RES-002-guide-calendar-sync.md) · [Grill](PRD-002-grill.md) · [Model](../models/MOD-002-calendar-closes-for-solo-guides.md) · [Prototype](../designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md) · [Design review](../designs/PRD-002/REV-003-design-lenses.md) · [User panel](../designs/PRD-002/REV-004-user-panel.md) · [Risks](RISK-002-calendar-sync-for-solo-guides.md) · [Replaced PRD-001](PRD-001-guide-calendar-sync.md)
