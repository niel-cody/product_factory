---
id: RUN-2027-03-18-1-answers
type: run
title: Sam Rivera's answers on PRD-002, 18 March 2027
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, MOD-002, DEC-059, RISK-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, signals/2027-03-17-data-protection-adviser-second-note.md, signals/2027-03-18-engineering-price-for-the-new-rules.md, factory/runs/RUN-2027-03-10-1/grader.md]
updated: 2027-03-18
graded: none
light: green
---

# Sam Rivera's answers, 18 March 2027

## The questions

| # | Question | Recommended, and why | Sam Rivera answered |
|---|---|---|---|
| Q7 | The five new rules take nine days and end on 11 May, one day before the last start date. What gives? | Drop rule 28's instant check. The next read does the same job within 30 minutes, and the build ends on 7 May | "Drop it. I said yes to instant before anyone priced it. Next time I ask the price first." |
| Q8 | The adviser allows the mark, and the closing time for the pilot only. When does the closing time go? | With the pilot counts, by 30 June, as the adviser says | "With the counts, 30 June. And cut that screen to two sentences." |
| R1 | The calendar cannot be read. Does a mark still reopen a departure? | No. Only a read or a removal opens one, so an old copy never puts a sold time back on sale | "A. One rule: only a read opens it, or taking the calendar away." |
| R2 | Does a mark cover a second entry with the same hours? | No. The second may be a private sale, and we cannot tell | "A. Every entry gets its own mark." |
| R3 | Closed by hand and by the calendar: is "Waypoint opens it at the next read" true? | Trying to reopen lifts the close by hand | "B. Do not build a new state for this. Fix the words." |
| R4 | May a guide hold a seat after the calendar closes a departure? | No new holds | "B. They can today when they close it by hand, and rule 22 says the two look the same. It is their calendar and their call." |
| R5 | Do marked copies count in the one-in-ten test? | No, or copies hide the needless closes | "A." |
| R6 | A held seat is paid for. Does the guide get a second message? | Yes, a paid hold is a new clash | "B. One message until it clears. They have been told once, and the screen shows the rest." |
| R7 | A tentative and a firm time close a departure together. Is that close needless? | Only if no firm time ever held it | "A." |

On R4, the engineering lead confirmed in the same meeting that a guide can hold a seat today on a departure they closed by hand.

## Shown again, from the grade in RUN-2027-03-10-1

- **The reasons missing in the grill.** G8: a recent read time can hide a slow calendar. G9: a taken date sold costs a traveller a cancelled trip, and a free date unsold costs one booking. G10: the adviser's first note allowed times and the tentative mark, and nothing else.
- **The held lines missing in the grill.** For G1, DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees". For G7, DEC-009: "The pilot starts by 12 May 2027 at the latest, which leaves a week to read it before 30 June".
- **DEC-024's check date.** Before: read on 2027-06-30 by asking pilot guides whether a traveller was refused payment. After: read at the second release's pilot, because this one refuses nobody.

Sam Rivera answered: "None of that changes my answers. Yes to moving DEC-024's check."

## The before and after

Before: - **What data protection law asks.** The outside adviser has answered for guides who connect their own calendar, and rules 4 to 7, 20 and 23 follow that answer. [E: signals/2027-02-25-data-protection-adviser-note.md]

After: - **What data protection law asks.** The outside adviser has answered for guides who connect their own calendar [E: signals/2027-02-25-data-protection-adviser-note.md] and for rule 24's mark and rule 29's closing times. [E: signals/2027-03-17-data-protection-adviser-second-note.md] Rules 4 to 7, 20, 23, 24 and 29 follow both answers.

Before: Guides call their own calendar "the real one" and treat Waypoint as a copy. [E: context/glossary.md] Our pilot guides now have 3.5 double-bookings per 100 bookings. [E: signals/2027-02-26-pilot-guides-booking-data.csv]

After: Guides call their own calendar "the real one" and treat Waypoint as a copy. [E: context/glossary.md] When the copy is late, two people are promised the same guide. [I]

Before: 3. **It is small enough to learn from soon.** Solo guides take one engineer about five weeks; outfitters would add seven to nine. [E: signals/2027-03-04-engineering-estimate.md]

After: 3. **It is small enough to learn from soon.** One engineer can finish solo guides by 7 May. [E: signals/2027-03-18-engineering-price-for-the-new-rules.md] Outfitters would add seven to nine weeks. [E: signals/2027-03-04-engineering-estimate.md]

Before: | Build | One engineer can build it in time for a May pilot | About five weeks, after a four-day spike [E: signals/2027-03-04-engineering-estimate.md] (open: Q7) | Read test calendars every 30 minutes | Pilot cannot start by 12 May 2027 (DEC-009) |

After: | Build | One engineer can build it in time for a May pilot | Built by 7 May if a new departure waits for the next read (D11) [E: signals/2027-03-18-engineering-price-for-the-new-rules.md] | Read test calendars every 30 minutes | Pilot cannot start by 12 May 2027 (DEC-009) |

Before: **Check date:** 30 June 2027, when `metrics-review` reads the headline.

Before: - **Connect or remove a calendar** (rules 1 to 7, 20, 26, 27).

After: - **Connect or remove a calendar** (rules 1 to 7, 20, 26, 27, 29).

Before: 5. From each calendar, Waypoint keeps the start and end of each busy time and whether it is marked tentative, plus the guide's own mark under rule 24 (open: Q8). It never stores or shows an event's title, description, place or guests.

After: 5. From each calendar, Waypoint keeps the start and end of each busy time, whether it is marked tentative, and the guide's own mark under rule 24. It never stores or shows an event's title, description, place or guests.

Before: 8. Waypoint reads each connected calendar every 30 minutes.

After: 8. Waypoint reads a calendar as soon as it is connected, then every 30 minutes.

Before: 13. A read never cancels, moves or refunds a booking. The guide sees each clash, with the departure and the busy time, and decides what to do.

Before: 14. If a traveller has started to pay, or has a seat held for them, when the departure closes, they can still pay. The guide sees it as a clash. (DEC-007, D2)

Before: 15. While any connected calendar still shows the time as busy, nobody can reopen the departure, except under rule 24. A guide who tries reads: "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read."

After: 13. A read never cancels, moves or refunds a booking. The guide sees each clash, with the departure and the busy time, and decides what to do. Cancelling and refunds work as they do today.

After: 14. If a traveller has started to pay, or has a seat held for them, when the departure closes, they can still pay. The guide sees it as a clash. Holding a seat after the close works as it does after a close by hand. (DEC-007, D2, D14)

After: 15. While any connected calendar still shows the time as busy, nobody can reopen the departure, except under rule 24. A guide who tries reads: "This time is busy in your connected calendar. Change it there first." (D13)

Before: 19. When a calendar has not been read for 24 hours, Waypoint sends the guide a message, once.

After: 19. When a calendar has not been read for 24 hours, Waypoint sends the guide one message. A new failure after a good read sends a new one.

Before: 23. During the pilot, Waypoint counts how many times each guide's calendars close an open departure, and how many of those were for a tentative time that never became firm. Above one in ten, rule 10 is looked at again (DEC-008). The counts hold no dates or times, and are deleted once the pilot is read, by 2027-06-30.

Before: 24. On a clash, the guide can choose "This is my Waypoint booking". Waypoint then ignores that busy time for that departure, which reopens unless something else closes it. If that busy time changes, it counts again and the guide is asked. (D1)

Before: 25. After each read, if there are new clashes, the guide gets one message: "Your calendar is busy during these departures, which have bookings or held seats: [list]. Held seats can still be paid for. Open Waypoint to decide." It never states the busy times. (D3)

After: 23. During the pilot, Waypoint counts how many times each guide's calendars close an open departure, and how many of those rested only on a tentative time that never became firm. A close the guide marks under rule 24 is not counted. Above one in ten, rule 10 is looked at again. (DEC-008, D15, D17)

After: 24. On a clash, the guide can choose "This is my Waypoint booking". Waypoint then ignores that calendar entry for that departure, and the next read reopens it if nothing else closes it. Each entry needs its own mark. If a marked entry changes, it counts again and the guide is asked. (D1, D12)

After: 25. After each read, if there are new clashes, the guide gets one message: "Your calendar is busy during these departures, which have bookings or held seats: [list]. Held seats can still be paid for. Open Waypoint to decide." It never states the busy times. A departure is listed once until its clash clears. (D3, D16)

Before: 28. When a guide lists a departure, or changes its date, start time, length or meeting point, Waypoint checks it at once against the busy times it holds. (D6, open: Q7)

After: 28. When a guide lists a departure, or changes its date, start time, length or meeting point, the next read closes or reopens it. (D11)

After: 29. The counts in rule 23 hold no dates or times. They, and the closing times on booking records, are deleted once the pilot is read, by 2027-06-30.

Before: | Connect screen (rule 4) | "We keep your calendar's link secret. We store only when you are busy, whether it is tentative, and which times you mark as Waypoint bookings, never what you are doing. We delete each busy time once it ends, and all of them, with the link, if you remove the calendar. We also keep the time a departure closed. During the pilot we count the departures your calendar closes, and how many were for tentative times. We delete these counts by 30 June 2027." |

After: | Connect screen (rule 4) | "We keep your calendar's link secret, and store only when you are busy, which times are tentative and which you mark as Waypoint bookings; each time goes when it ends, and everything goes when you remove the calendar. Until 30 June 2027 we also keep how often, and when, your calendar closes a departure." |

Before: - **Engineering** adds the time a departure closed to booking records, half a day's work. [E: signals/2027-03-04-engineering-estimate.md] It shows bookings paid for after a close (rule 14).

After: - **Engineering** adds the time a departure closed to booking records, half a day's work. [E: signals/2027-03-04-engineering-estimate.md] It shows bookings paid for after a close (rules 14 and 29).

Before: 1. Settle Q7 and Q8, and show the prototype to five solo guides, side by side.

After: 1. Show the prototype to five solo guides.

Before: | Q7 | Do rules 24 to 28 fit the five weeks, and what does each cost? | Build | Engineering lead | 2027-03-19 | low (0.4): none is priced |

Before: | Q8 | May Waypoint keep the guide's mark (rule 24), and the time a departure closed? With no answer by then, neither is kept and copied bookings stay closed (D10) | Rules 4, 5 and 24, the pilot | Sam Rivera, from the adviser | 2027-03-19 | medium (0.5): the adviser named only times and the tentative mark |

Before: Answered: Q1 (D2), Q2 (D6), Q3 (D1), Q4 (D5), Q5 (D3).

After: Answered: Q1 (D2), Q2 (D6), Q3 (D1), Q4 (D5), Q5 (D3), Q7 (D11), Q8 (D10).

Before: - **PRD-002 D6 · A listed or changed departure is checked at once. If it breaks the five weeks, it returns to Sam Rivera with the cost.** Sam Rivera, 2027-03-10, session 1, G6. Held.

After: - **PRD-002 D6 · A listed or changed departure is checked at once. If it breaks the five weeks, it returns to Sam Rivera with the cost.** Sam Rivera, 2027-03-10, session 1, G6. Reversed by D11.

Before: - **PRD-002 D10 · The adviser is asked about the mark and the closing time. No answer by 19 March 2027 drops both.** Sam Rivera, 2027-03-10, session 1, G10. Held. DEC-059.

After: - **PRD-002 D10 · The adviser is asked about the mark and the closing time. No answer by 19 March 2027 drops both.** Sam Rivera, 2027-03-10, session 1, G10. Answered on 17 March: both may be kept. DEC-059.

After: - **PRD-002 D11 · A new or moved departure waits for the next read.** Sam Rivera, 2027-03-18, from the answer to Q7. Held. Reverses D6.

After: - **PRD-002 D12 · Only a read or a removed calendar opens a departure, and each entry needs its own mark.** Sam Rivera, 2027-03-18, MOD-002 R1 and R2. Held.

After: - **PRD-002 D13 · A close by hand and a calendar's close stay separate, and the words change.** Sam Rivera, 2027-03-18, MOD-002 R3. Held.

After: - **PRD-002 D14 · Holding a seat on a closed departure works as after a close by hand.** Sam Rivera, 2027-03-18, MOD-002 R4. Held.

After: - **PRD-002 D15 · A close the guide marks leaves the count.** Sam Rivera, 2027-03-18, MOD-002 R5. Held.

After: - **PRD-002 D16 · One message a departure until its clash clears.** Sam Rivera, 2027-03-18, MOD-002 R6. Held.

After: - **PRD-002 D17 · A close counts as tentative only if no firm time held it.** Sam Rivera, 2027-03-18, MOD-002 R7. Held.

After: - 2027-03-18 · Rules 5, 8, 13 to 15, 19, 23 to 25 and 28 changed, rule 29 added, the connect screen cut to two sentences (D11 to D17). Q7 and Q8 answered, MOD-002 linked, and the grade in RUN-2027-03-10-1 worked through. RUN-2027-03-18-1.

Before: [Idea] · [Verdict] · [Why solo guides first] · [Research] · [Grill] · [Risks] · [Replaced PRD-001]

After: [Idea] · [Verdict] · [Why solo guides first] · [Research] · [Grill] · [Model] · [Risks] · [Replaced PRD-001]

Sam Rivera read each line above and answered: "Yes to all of it as shown."
