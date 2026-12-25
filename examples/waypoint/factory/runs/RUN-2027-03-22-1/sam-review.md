---
id: RUN-2027-03-22-1-sam
type: run
title: Sam Rivera's answers after the design review, 22 March 2027
status: draft
station: design-review
owner: Sam Rivera
links: [PRD-002, DES-001, MOD-002, DEC-063]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, signals/2027-03-22-engineering-price-after-design-review.md, factory/runs/RUN-2027-03-18-1/grader.md]
updated: 2027-03-22
graded: none
light: green
---

# Sam Rivera's answers after the design review, 22 March 2027

The engineering lead's prices came first, in `signals/2027-03-22-engineering-price-after-design-review.md`.

## The two blockers

| Blocker | Options | Recommended, and why | Sam Rivera answered |
|---|---|---|---|
| PER-004: a traveller pays after the date has closed, books flights, and the guide then cancels | A: tell them on the confirmation page and email. B: stop them before they pay. C: accept it for the pilot | A. It costs half a day and the build still ends on 7 May. B touches the payment step and takes four days | "A. We cannot take someone's money, know the guide is busy and say nothing. B can wait until we see how often it happens." |
| PER-001: a guide puts a phone booking in their own calendar as told, and the date stays on sale for hours | A: tell them to close the date in Waypoint too. B: message them when the calendar runs late | A. Only words change, and closing by hand is the one thing that works at once | "A. Our own words caused that one." |

## The model's two breaks

| Break | Recommended, and why | Sam Rivera answered |
|---|---|---|
| R8: a new departure over a busy time we already hold, while the calendar cannot be read | Close it from the times we hold. It costs nothing, and the other way sells a time we know is taken | "Close it. We know the time is taken." |
| R9: whether closing times go when the calendar is removed | Keep them to 30 June and say so. Guides who leave are the ones we most need to learn from | "Keep them, and tell people plainly." |

## Two more, found when the model was checked again

| Break | Recommended, and why | Sam Rivera answered |
|---|---|---|
| R10: two calendars are busy, and rule 15's words name one | Name every busy site, or the guide clears one and is refused again | "Name them all." |
| R11: the guide closed the date by hand first, so the traveller who pays is not told | Tell them whenever a busy time overlaps. Who closed it makes no difference to their flights | "Yes. Same traveller, same flights." |

Shown before and after: rule 15, "[site]" becomes "[each busy site]"; rule 30, "after a busy time closed the departure" becomes "while an unmarked busy time overlaps the departure". Answered: "Yes to both."

## The prototype's questions

"Q-P1 to Q-P11: yes to each as recommended. On Q-P6, the undo stays for as long as the mark does. On Q-P7, the message goes, because marking cleared the first clash. Q-P12: no, three reviewers got stuck there. Give short steps, and different help once a link is refused."

## The other findings

Shown all of them, ranked. "Do all the majors, and the minors that are only words or a button. Fit the page at 200% zoom and draw the first read's wait as well. Leave the message at 24 hours: 11 of 14 failures fix themselves in two hours. But show the failed read on their calendar page at once. The second summary, of everything that changed since they last looked, can wait until the pilot shows somebody wants it. A date and time on each row will do."

Four of the user panel's requests go past the screens. Recommended: none in this release, for the reasons beside them.

| Request | Why not now | Sam Rivera answered |
|---|---|---|
| REV-004-C10: a time by which the guide must answer the traveller | Nothing in Waypoint could make a guide keep to it. The pilot will show how long they take | "Not in the pilot. Put it on my list for when we read it." |
| REV-004-C11: tell a traveller whose seat is held that the hold still stands | A hold works as it does after a close by hand today (rule 14) | "No change to holds in this release." |
| REV-004-C12: say whether "Closed" means full or may come back | Rule 22 gives a calendar's close no look of its own | "No. Rule 22 stays." |
| REV-004-C13: say what could still stop an open trip | An older gap, nothing to do with calendars | "Send it to the ideas list." |

## When the five guides see it

The PRD put the prototype before the build, and the build has to start today to end by 7 May. Recommended: start with the read, which has no screens, and see five guides by 2 April. "Yes. If fewer than three get through, we stop with ten days spent, not thirty."

## The before and after in PRD-002

Before: Six words to know. A **trip** is what a guide sells, and a **departure** is one run of it on a set date. A **solo guide** works alone, on an account of their own. A **busy time** is any time the guide's calendar shows as taken. A **closed** departure takes no new bookings. A **clash** is a booking, or a seat held for a traveller, on a departure that a busy time overlaps.

After: A **trip** is what a guide sells, and a **departure** is one run of it on a set date. A **solo guide** works alone, on an account of their own. A **busy time** is any time the guide's calendar shows as taken. A **closed** departure takes no new bookings. A **clash** is a booking, or a seat held for a traveller, on a departure that a busy time overlaps.

Before: What closes a departure, what opens it again, and what people see. It replaces PRD-001, which also covered outfitters: businesses with two or more guides.

After: What closes a departure, what opens it again, and what people see. It replaces PRD-001, which also covered outfitters: businesses with two or more guides (DEC-058).

Before: Sam Rivera chose solo guides first (DEC-058).

Before: It does not decide:

Before: - **How the read is built.** Engineering decides.

Before: - **What data protection law asks.** The outside adviser has answered for guides who connect their own calendar [E: signals/2027-02-25-data-protection-adviser-note.md] and for rule 24's mark and rule 29's closing times. [E: signals/2027-03-17-data-protection-adviser-second-note.md] Rules 4 to 7, 20, 23, 24 and 29 follow both answers.

After: It does not decide how the read is built, or what data protection law asks. The outside adviser has answered for guides who connect their own calendar [E: signals/2027-02-25-data-protection-adviser-note.md] and for rule 24's mark and rule 29's closing times. [E: signals/2027-03-17-data-protection-adviser-second-note.md] Rules 4 to 7, 20, 23, 24 and 29 follow both answers.

Before: Guides call their own calendar "the real one" and treat Waypoint as a copy. [E: context/glossary.md] When the copy is late, two people are promised the same guide. [I]

After: Guides call their own calendar "the real one" and treat Waypoint as a copy. [E: context/glossary.md]

Before: 4. **Guides ask for it, and a rival has it.** One said: "If Waypoint read my calendar I'd move most of my business to you." [E: signals/2026-11-18-guide-interviews.md] Trailhaus already reads calendars. [E: signals/2026-11-20-competitor-pricing.md]

After: 4. **Guides ask for it.** One said: "If Waypoint read my calendar I'd move most of my business to you." [E: signals/2026-11-18-guide-interviews.md]

Before: | Problem | A read can reach at least half of double-bookings, in the busy season too | 57 of 100 in the review of January and February [E: signals/2027-02-22-second-cause-review.md] | Done | Fewer than 50 of 100. We passed |

After: | Problem | A read can reach at least half of double-bookings, in the busy season too | 57 of 100 in the review of January and February [E: signals/2027-02-22-second-cause-review.md] | Done | Fewer than 50 of 100 |

Before: | Build | One engineer can build it in time for a May pilot | Built by 7 May if a new departure waits for the next read (D11) [E: signals/2027-03-18-engineering-price-for-the-new-rules.md] | Read test calendars every 30 minutes | Pilot cannot start by 12 May 2027 (DEC-009) |

After: | Build | One engineer can build it in time for a May pilot | Built by 7 May, if it starts on 22 March [E: signals/2027-03-18-engineering-price-for-the-new-rules.md] | Read test calendars every 30 minutes | Pilot cannot start by 12 May 2027 (DEC-009) |

Before: **Confidence in the headline: low to medium (0.4).** To halve the rate, the read must stop about 22 of the 29 it can reach. [I] A calendar's published link can itself run some hours behind, and we cannot shorten that. [E: signals/2027-03-04-engineering-estimate.md] At the old rate, six weeks bring about 21 double-bookings, so a few cases can move the result. [I] Five of five guides connecting the prototype would raise this; long lags in their calendars would lower it.

After: **Confidence in the headline: low to medium (0.4).** To halve the rate, the read must stop about 22 of the 29 it can reach. [I] A calendar's published link can run some hours behind. [E: signals/2027-03-04-engineering-estimate.md] At the old rate, six weeks bring about 21 double-bookings, so a few cases can move the result. [I] Five of five guides connecting the prototype would raise this; long lags in their calendars would lower it.

Before: - **PER-001, the solo guide whose real calendar lives elsewhere.** The person this release is for. The solo climbing guide interviewed sells here, on another site and to past clients. [E: signals/2026-11-18-guide-interviews.md]

After: - **PER-001, the solo guide whose real calendar lives elsewhere.** The person this release is for.

Before: | Departure days open, all pilot guides | guardrail | 2,150 in 12 weeks, about 179 a week [E: signals/2027-02-26-pilot-guides-booking-data.csv] | no fall (open: Q6) | booking data by guide | Sam Rivera, at week six |

After: | Departure days open, all pilot guides | guardrail | 2,150 in 12 weeks [E: signals/2027-02-26-pilot-guides-booking-data.csv] | no fall (open: Q6) | booking data by guide | Sam Rivera, at week six |

Before: - **Tell the guide of each clash** and leave the choice to them (rules 13, 14, 24, 25).

After: - **Tell the guide of each clash** (rules 13, 14, 24, 25), and a traveller who pays late (rule 30).

Before: - **Sales in no calendar we can read,** such as a printed rota. The guide still blocks these by hand.

After: - **Sales in no calendar we can read.** The guide still blocks these by hand.

Before: 14. If a traveller has started to pay, or has a seat held for them, when the departure closes, they can still pay. The guide sees it as a clash. Holding a seat after the close works as it does after a close by hand. (DEC-007, D2, D14)

Before: 15. While any connected calendar still shows the time as busy, nobody can reopen the departure, except under rule 24. A guide who tries reads: "This time is busy in your connected calendar. Change it there first." (D13)

After: 14. If a traveller has started to pay, or has a seat held for them, when the departure closes, they can still pay. The guide sees it as a clash, and the traveller is told (rule 30). Holding a seat after the close works as it does after a close by hand. (DEC-007, D2, D14)

After: 15. While any connected calendar still shows the time as busy, nobody can reopen the departure, except under rule 24. A guide who tries reads: "This time is busy in [site]. Change it there first." Unless they closed it by hand too, they read: "It then opens by itself." (D13)

Before: 18. The guide sees, beside each connected calendar, when it was last read, whether the latest try worked, and the line "Some calendars take a few hours to show changes." (D8)

After: 18. The guide sees, beside each connected calendar, when it was last read, whether the latest try worked (their guide calendar says when it did not), and the line "Some calendars take a few hours to show changes." (D8)

Before: 21. Once a guide connects a calendar, the guide calendar tells them: "Taken a booking by phone? Put it in your own calendar now, so Waypoint can close that time." Waypoint has no form for these.

After: 21. Once a guide connects a calendar, the guide calendar tells them: "Taken a booking by phone? Close the date here now, and put it in your own calendar too." (D20)

Before: 24. On a clash, the guide can choose "This is my Waypoint booking". Waypoint then ignores that calendar entry for that departure, and the next read reopens it if nothing else closes it. Each entry needs its own mark. If a marked entry changes, it counts again and the guide is asked. (D1, D12)

After: 24. On a clash, the guide can choose "This is my Waypoint booking", having read that this puts the departure back on sale. Waypoint ignores that entry for that departure, and the next read reopens it if nothing else closes it. Each entry needs its own mark, and they can undo it. If the entry changes, it counts again. (D1, D12)

Before: 28. When a guide lists a departure, or changes its date, start time, length or meeting point, the next read closes or reopens it. (D11)

Before: 29. The counts in rule 23 hold no dates or times. They, and the closing times on booking records, are deleted once the pilot is read, by 2027-06-30.

After: 28. When a guide lists a departure, or changes its date, start time, length or meeting point, the next read closes or reopens it. While a calendar cannot be read, its busy times that Waypoint holds still close it. (D11, D18)

After: 29. During the pilot only, Waypoint keeps the counts in rule 23, which hold no dates or times, and the closing times on booking records. Removing a calendar does not delete them. All go by 2027-06-30. (D19)

After: 30. A traveller who pays after a busy time closed the departure reads, on the confirmation page and email: "Your guide may have another booking at this time. Please do not book travel until you hear from them." (DEC-063, D21)

Before: | Connect screen (rule 4) | "We keep your calendar's link secret, and store only when you are busy, which times are tentative and which you mark as Waypoint bookings; each time goes when it ends, and everything goes when you remove the calendar. Until 30 June 2027 we also keep how often, and when, your calendar closes a departure." |

After: | Connect screen (rule 4) | "We keep two things. Your calendar's link, when you are busy, which times are tentative and which you mark as Waypoint bookings: until each time ends, or you remove the calendar. How often and when your calendar closes a departure, and how often only for a tentative time: until 30 June 2027, even if you remove it." |

Before: | Connect or remove a calendar | the guide, on their own account | support agents: the site's name, and when it was last read | Anyone else who tries sees "Only the guide can connect or remove this calendar." Nothing changes |

After: | Connect or remove a calendar | the guide, on their own account | support agents: the site's name, and when it was last read | Anyone else who tries sees "Only the guide can connect or remove this calendar." |

Before: | The pilot count | nobody | the product manager | Not shown |

Before: This release touches personal data, travellers' money and promises to guides: see [RISK-002].

After: See [RISK-002].

Before: - **Engineering** adds the time a departure closed to booking records, half a day's work. [E: signals/2027-03-04-engineering-estimate.md] It shows bookings paid for after a close (rules 14 and 29).

After: - **Engineering** adds the time a departure closed to booking records. It shows bookings paid for after a close (rules 14 and 29).

Before: 1. Show the prototype to five solo guides.

Before: 2. Build.

After: 1. Build, starting on 22 March with the read, which needs no screens.

After: 2. Show the prototype to five solo guides by 2 April, before any screen is built.

Before: 5. Decide on outfitters.

Before: | Q6 | A read that works also lowers departure days open. How large a fall means harm? | The departure days guardrail | Sam Rivera | 2027-04-30 | low (0.4): the pilot count (rule 23) helps to tell the two apart |

After: | Q6 | A read that works also lowers departure days open. How large a fall means harm? | The departure days guardrail | Sam Rivera | 2027-04-30 | low (0.4): the pilot count (rule 23) helps tell them apart |

Before: - **PRD-002 D12 · Only a read or a removed calendar opens a departure, and each entry needs its own mark.** Sam Rivera, 2027-03-18, MOD-002 R1 and R2. Held.

After: - **PRD-002 D12 · While sync runs, only a read or a removed calendar opens a departure, and each entry needs its own mark.** Sam Rivera, 2027-03-18, MOD-002 R1 and R2. Held.

After: - **PRD-002 D18 · The busy times Waypoint already holds go on closing departures while a calendar cannot be read.** Sam Rivera, 2027-03-22, MOD-002 R8. Held.

After: - **PRD-002 D19 · Closing times and counts outlast a removed calendar, and the guide is told.** Sam Rivera, 2027-03-22, MOD-002 R9. Held.

After: - **PRD-002 D20 · A guide with a phone booking is told to close the date in Waypoint as well.** Sam Rivera, 2027-03-22, REV-004. Held.

After: - **PRD-002 D21 · A traveller who pays after a close is told not to book travel yet.** Sam Rivera, 2027-03-22, REV-004. Held. DEC-063.

After: - **PRD-002 D22 · The build starts with the read while five guides try the prototype.** Sam Rivera, 2027-03-22, the design review. Held.

After: - 2027-03-22 · Rules 14, 15, 18, 21, 24, 28 and 29 and the connect screen changed, rule 30 added, and the prototype test moved beside the start of the build (D18 to D22), after the design reviews REV-003 and REV-004, MOD-002 R8 and R9 and the grade in RUN-2027-03-18-1. RUN-2027-03-22-1.

Before: [Idea] · [Verdict] · [Why solo guides first] · [Research] · [Grill] · [Model] · [Risks] · [Replaced PRD-001]

After: [Idea] · [Verdict] · [Why solo guides first] · [Research] · [Grill] · [Model] · [Prototype] · [Design review] · [User panel] · [Risks] · [Replaced PRD-001]

Also cut, in Who may change it: "the guide, on their own account" becomes "the guide".

Sam Rivera read each line above and answered: "Yes to all of it as shown."
