---
id: MOD-002
type: model
title: Calendar closes for solo guides, release 1
status: approved
station: model
owner: Sam Rivera
links: [PRD-002, PRD-002-grill, DEC-007, DEC-008, DEC-012, DEC-013, DEC-019, DEC-022, DEC-059, DEC-060, DEC-061, DEC-062, DEC-063]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, context/glossary.md]
evidence: 1.00
updated: 2027-05-09
graded: pass
light: green
---

# Calendar closes for solo guides, release 1

- Models: PRD-002, release 1, updated 2027-03-24.
- Leaves out: refunds, payouts and outfitter accounts, which no rule here moves.
- Earlier models read: none live. MOD-001 is superseded and not used here.
- Pairs: 96 share a term, and all hold. No row is open.
- Confidence: low (0.4); the pilot's first clashes and failed reads would change it.
- Check date: 2027-06-30, the PRD's headline check.

## Terms

| Term | Meaning here | Source |
|---|---|---|
| Departure | One run of a trip, from its start time for the trip's length. One lasting several days runs to the end of its last date | [E: prds/PRD-002-calendar-sync-for-solo-guides.md] |
| Busy time | One calendar entry's start and end, tentative and all-day included | [E: prds/PRD-002-calendar-sync-for-solo-guides.md] |
| Mark | The guide's "This is my Waypoint booking", on one entry for one departure | [E: prds/PRD-002-calendar-sync-for-solo-guides.md] |
| Hand close | A close the guide makes and only the guide lifts | [E: prds/PRD-002-calendar-sync-for-solo-guides.md] |
| Closed | Takes no new bookings | [E: prds/PRD-002-calendar-sync-for-solo-guides.md] |
| Hold | As the glossary has it | [E: context/glossary.md] |
| Clash | A booking or held seat on a departure that a busy time overlaps | [E: prds/PRD-002-calendar-sync-for-solo-guides.md] |

## Things that change together

| Group | Changes in one step | Set off by | Crosses to |
|---|---|---|---|
| A calendar and its busy times | Times held, marks, the last read | A read, a removal, a second guide joining | The guide's own calendar |
| A departure and what closes it | Open or closed, the pilot count | A read, a removal, a hand close | Trip pages, which show it as closed |
| A departure and its seats | Sold, held, free, the clash shown | A booking, a hold, a close | Checkout, which has no model and was not checked |

## Invariants

Example numbers, on 12 June unless stated.

### INV-1: from the next read, an unmarked busy time closes every departure it overlaps, and no others

Always true: overlap = busy start before departure end, and busy end after departure start. Source: rules 9 to 12 and 28. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]

| Case (departure 09:00 to 13:00 in Chamonix) | Working | Holds |
|---|---|---|
| Busy 12:00 to 14:00, London time | 13:00 to 15:00 in Chamonix, not before 13:00: open | yes |
| All-day busy on 12 June, no time zone | 00:00 to 24:00 in Chamonix: closed | yes |
| A trip of 12 to 14 June, busy 19:00 to 21:00 on the last evening | Runs to 24:00, so 19:00 is inside: closed | yes |
| Hardest: we hold busy 09:00 to 13:00, reads fail, and the guide lists this departure | 09:00 before 13:00, 13:00 after 09:00: closed at the next try, (rule 28) | yes |

### INV-2: while sync runs, only a good read or a removed calendar lifts a calendar's close

Always true: a held, unmarked busy time adds a closer at any try, good or failed. Only a good read or removal lifts one. A hand close is 1 more. Open at 0. Source: rules 15 to 17, 20, 24 and 28. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]

| Case | Working | Holds |
|---|---|---|
| Closed by hand and busy. The guide clears the calendar, then reopens it | 2 - 1 = 1: closed. Then 1 - 1 = 0: open (rule 15) | yes |
| Reads stop at 09:00. At 10:00 the guide moves the departure clear. Reads work at 11:00 | 1 until 11:00: closed. Then 1 - 1 = 0: open (rule 17) | yes |
| Hardest: busy in calendars A and B. The guide is told both names, and clears only A | 2 - 1 = 1: closed, as told (rule 15) | yes |

### INV-3: a mark frees one departure from one calendar entry, and nothing else

Always true: entries still closing it = entries over it, less those marked for it. If its start or end changes, or the number of entries at those hours does, it counts again. Source: rule 24. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]

| Case (departure 09:00 to 13:00, one booking) | Working | Holds |
|---|---|---|
| The guide copies the booking in and marks it | 1 - 1 = 0: open at the next read | yes |
| The copy runs to 14:00, over a second departure at 13:30 | First 1 - 1 = 0: open. Second 1 - 0 = 1: closed | yes |
| The marked entry moves to 09:30 to 13:30 | 1 - 0 = 1: closed, and the guide is asked | yes |
| The guide undoes the mark | 1 - 0 = 1: closed at the next read | yes |
| Hardest: marked, then a private client takes those hours | 2 - 0 = 2: closed | yes |

### INV-4: after a close, only a checkout under way or a held seat can be paid for, with a notice

Always true: seats sold after the close = those checkouts and holds, paid; sold plus held never pass the maximum; notices = seats paid for after the departure closed. Source: rules 14 and 30 [E: prds/PRD-002-calendar-sync-for-solo-guides.md] and the maximum group size. [E: context/glossary.md]

| Case (6 seats, 4 sold, closed at 09:00) | Working | Holds |
|---|---|---|
| The last two seats: 1 held, 1 in checkout, both pay | 1 + 1 = 2 sold, 2 told; 4 + 2 = 6 of 6 | yes |
| The guide holds 1 at 10:00 and the traveller pays at 11:00 | 1 sold, from a hold (rule 14), 1 told; 4 + 1 = 5 of 6 | yes |
| Hardest: 1 held, closed by hand as rule 21 says. The 09:30 read finds it busy, and the traveller pays at 10:00 | 1 sold after the close, 1 told (rule 30) | yes |

### INV-5: the guide is messaged once about a departure until its clash clears

Always true: messages that list it = times a clash began on it. Source: rules 14 and 25. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]

| Case | Working | Holds |
|---|---|---|
| No clash at 09:00. A checkout under way pays at 09:02 | 1 at 09:30 | yes |
| The guide marks an entry, which clears the clash. Its start then changes | 1 + 1 = 2 | yes |
| Hardest: the 09:00 message lists a held seat. The traveller pays at 15:00 | 1 + 0 = 1: same clash, no second message (rule 25) | yes |

### INV-6: the pilot count shows how often a tentative time closed a departure for nothing

Always true: share = closes resting only on a tentative time that never became firm / closes the guide did not mark. Above 0.10, rule 10 is looked at again. Source: rule 23. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]

| Case | Working | Holds |
|---|---|---|
| 40 closes, 4 for nothing | 4 / 40 = 0.10: not above | yes |
| Tentative and firm times close one departure together, then both go | 0 for nothing, 1 close (rule 23) | yes |
| Hardest: 100 closes, 60 of them marked copies, 8 for nothing | 8 / (100 - 60) = 0.20: look again (rule 23) | yes |

### INV-7: we hold only busy times that have not ended, from calendars still connected

Always true: times held = times read, less those ended, less those from removed calendars. Pilot counts and closing times go by 30 June. Source: rules 5, 7, 20 and 29. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]

| Case | Working | Holds |
|---|---|---|
| Two calendars hold 5 and 4. The first is removed | 9 - 5 = 4, and its link is gone | yes |
| A calendar holding 5 cannot be read for three days, and 2 end | 5 - 2 = 3: deleting needs no read | yes |
| Hardest: it closed 3 departures in May, and is removed on 1 June | 3 closing times kept to 30 June, as the screen says (rule 29) | yes |

## Reconciliation

| Row | Break | Options, recommended first | Confidence | Owner | Needed by | Settled by |
|---|---|---|---|---|---|---|
| R1 | A mark or a move while the calendar cannot be read | A: closed until a read works. B: open at once | low (0.4) | Sam Rivera | 2027-03-17 | A, PRD-002 D12 |
| R2 | A second entry with a marked one's hours | A: its own mark. B: one mark covers both | low (0.4) | Sam Rivera | 2027-03-17 | A, PRD-002 D12 |
| R3 | Rule 15's words when also closed by hand | A: reopening lifts the hand close. B: change the words | medium (0.5) | Sam Rivera | 2027-03-17 | B, PRD-002 D13 |
| R4 | A seat held after the close | A: no new holds. B: allow them | low (0.4) | Sam Rivera | 2027-03-17 | B, PRD-002 D14 |
| R5 | Marked copies in the pilot count | A: leave them out. B: count them | low (0.4) | Sam Rivera | 2027-03-17 | A, PRD-002 D15 |
| R6 | A held seat paid after the message | A: a second message. B: one until it clears | low (0.4) | Sam Rivera | 2027-03-17 | B, PRD-002 D16 |
| R7 | Tentative and firm times close together | A: not for nothing. B: for nothing | medium (0.5) | Sam Rivera | 2027-03-17 | A, PRD-002 D17 |
| R8 | A new departure over a busy time we hold, while reads fail | A: close it. B: on sale until a read works | low (0.4) | Sam Rivera | 2027-03-19 | A, PRD-002 D18 |
| R9 | Closing times after a calendar is removed | A: keep to 30 June and say so. B: delete them | medium (0.5) | Sam Rivera | 2027-03-19 | A, PRD-002 D19 |
| R10 | Rule 15 against rule 16: two calendars busy | A: name every site still busy. Longer. B: name one, and drop "It then opens by itself" | medium (0.5) | Sam Rivera | 2027-04-02 | A, PRD-002 D23 |
| R11 | Rule 30 against rule 21: a busy time found after a hand close | A: warn whoever pays while an unmarked busy time overlaps; some warned needlessly. B: warn only if the calendar closed it | low (0.4) | Sam Rivera | 2027-04-02 | A, then PRD-002 D25: whoever pays after the close is told |

## Change log

- 2027-05-09: INV-3, PRD-002 D27.
- 2027-03-24: INV-1, INV-2 and INV-4 corrected. RUN-2027-03-24-1.
- 2027-03-22: reworked on PRD-002 of that date. R8 to R11 settled.
- 2027-03-18: reworked on PRD-002 of that date. R1 to R7 settled, R8 and R9 raised.
- 2027-03-11: R1 to R7 raised.
