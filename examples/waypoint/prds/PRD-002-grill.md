---
id: PRD-002-grill
type: grill
title: Calendar sync for solo guides grill record
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, DEC-002, DEC-059, DEC-060, DEC-061, DEC-062]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2027-03-10-1/grill-transcript.md, factory/runs/RUN-2027-03-10-1/drafts.md, factory/runs/RUN-2027-03-18-1/sam-answers.md]
updated: 2027-03-18
graded: pass
light: green
---

# Calendar sync for solo guides grill record

## Session 1 · 2027-03-10

Mode: PRD · Subject: PRD-002 at draft · Answered by: Sam Rivera, in writing, in two rounds · Release: 50 invited solo guides · Branches: 10 walked, 0 open, 1 parked; 10 decided, 2 of them opened by the answers
Every turn, with each question's options and reasons: `factory/runs/RUN-2027-03-10-1/grill-transcript.md`.
Gap lenses: two passes. The first, over rules 1 to 23, gave G7 and folded RISK-002's open risks into G1 to G5 and G8. The second, over the changed rules and rules 24 to 28, gave G9 and G10 and added no rule.
Not settled here: the domain model and the screens.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G1 | Rules 9, 13 and 15 · Knock-on effects | How does a departure keep selling when its own booking is copied into the calendar? | The guide marks it | As recommended; asked again if the time changes | adapted | PRD-002 D1, DEC-059 |
| G2 | Rule 14 · Knock-on effects | Can a seat held before a close still be paid for? | Yes, and the guide sees a clash | As recommended | taken | PRD-002 D2, DEC-060 |
| G3 | Rule 13 · Knock-on effects | Is the guide messaged about a clash? | One message a read | As recommended | taken | PRD-002 D3 |
| G4 | Rule 20 · States and timing | What comes before a calendar is removed? | A list of what will reopen | As recommended | taken | PRD-002 D4 |
| G5 | Rule 2 · Who and where | What happens when a second guide joins? | Warn, list, then remove the calendars | As recommended | taken | PRD-002 D5, DEC-061 |
| G6 | Rules 9 and 16 · States and timing | When is a moved or new departure checked? | At once, if it fits the five weeks | At once; if it does not fit, it returns with the cost | adapted | PRD-002 D6 |
| G7 | Order · States and timing | What happens to calendars after week six? | Keep reading until a decision | As recommended, with a decision by 14 July 2027, then weekly | adapted | PRD-002 D7, DEC-062 |
| G8 | Rule 18 · Edges | Do we say some calendars run hours behind? | Yes, one line | As recommended | taken | PRD-002 D8 |
| G9 | Order · Knock-on effects | If sync stops, do the closed departures reopen? | No, not until the guide opens them | As recommended | taken | PRD-002 D9, DEC-062 |
| G10 | Rules 5 and 24 · Personal data | Do we ask the adviser about the mark and the closing time? | Yes, by 19 March 2027 | As recommended; no answer drops the mark, and on reading the record the closing time too | adapted | PRD-002 D10, DEC-059 |

### Decisions reached
- Own bookings: the guide says which busy times are copied Waypoint bookings, because only they know and titles are never read (PRD-002 D1, root: `decisions/DEC-059-guide-marks-own-booking.md`).
- Held seats: still payable after a close, because they are today and the pilot leaves the payment flow alone (PRD-002 D2, root: `decisions/DEC-060-held-seat-can-be-paid.md`). DEC-024 stands for PRD-001.
- Clashes: one message a read, so the guide acts soon without a flood (PRD-002 D3).
- Removing a calendar: the list comes first, so nothing reopens unseen (PRD-002 D4).
- A second guide: sync ends, because the adviser has not cleared outfitter accounts (PRD-002 D5, root: `decisions/DEC-061-second-guide-ends-sync.md`).
- Moved and new departures: checked at once, so no seat sells before the next read (PRD-002 D6). DEC-023 stands for PRD-001.
- After the pilot: reading goes on until a decision, and a stop reopens nothing by itself (PRD-002 D7 and D9, root: `decisions/DEC-062-sync-goes-on-until-14-july.md`).
- Slow calendars: say so, because a recent read time can mislead (PRD-002 D8).
- The adviser: asked about the mark and the closing time before the pilot (PRD-002 D10, in DEC-059).

### Calls made for the owner (provisional, veto welcome)
Sam Rivera saw all eight and had no veto.
- A calendar is read as soon as it is connected.
- Cancelling after a clash uses today's cancellation and refund.
- After a good read, a new 24-hour failure sends a new message.
- When a marked busy time changes, the departure closes again until the guide answers.
- The clash message names departures, never busy times.
- Nobody new is invited between week six and the July decision.
- The engineering lead prices all five new rules.
- If the adviser has not answered by 19 March 2027, the closing time is not kept either. The answer to G10 named only the mark; Sam Rivera said yes to both on reading the record.

### Deferred, each with an owner
- What rules 24 to 28 cost, and whether they fit the five weeks: the engineering lead, by 2027-03-19. PRD-002 Q7, from G6.
- Whether Waypoint may keep the mark and the closing time: Sam Rivera, from the adviser, by 2027-03-19. PRD-002 Q8, from G10.
- Carried without a question, with its owner and date: PRD-002 Q6.

### Parked, outside this release
- Outfitter accounts and the guides on them: Sam Rivera, by 2027-07-14, once the pilot is read.

### Assumptions now on the record
- Enough guides copy Waypoint bookings into their own calendar to need the mark [A]. Tested by asking the five prototype guides.
- Guides act on a clash message before the trip [A]. Tested in the pilot by support's record.

### Changes made to the PRD
Each before and after is in `factory/runs/RUN-2027-03-10-1/drafts.md`, but for D10 and the change log line, whose last wording is in the PRD.
- [x] Rules 1, 2, 5, 7, 13 to 15, 18, 20 and 21 changed; rules 24 to 28 added.
- [x] Scope, words on screen, who may change it and Order brought into line.
- [x] Q1 to Q5 answered; Q7 and Q8 added.
- [x] D1 to D10, the change log line and the links added.
- [x] Cut for room. One fact was lost, that a saved link is changed by removing the calendar and connecting again; the rest is said elsewhere: rule 1's words that a guide can sell without a calendar, which "optional" says; "Strongest first:"; "by its link" in Scope, which rule 2 says; the linking words in Risks; the phone bookings bullets in Scope and Non-scope, which rule 21 says; the saved link row, which rule 6 says.
- [x] Cut on Sam Rivera's yes: the trade-off's line on copying Waypoint bookings by hand. Non-scope still says Waypoint does not write them into the guide's calendar.
- [x] Kept at Sam Rivera's word: the solo climbing guide's sentence in Users.

### Other files these answers touch
- RISK-002: R1, R2, R3, R8, R9 and R10 gained a planned control, and R7 was checked against the connect screen, by `risk-register` in this run.
- The domain model and the stories: nothing exists yet for PRD-002.

### Sharpest remaining risk
The five new rules have no price, and the pilot must start by 12 May 2027. Confidence the build still fits: low (0.4); the engineering lead's answer to Q7 settles it.

### Confirmation
"I have read the record and the PRD as it now stands. Yes to the new connect screen words, to Q8 dropping both if the adviser is silent, to rule 1, to the cuts and to the three links on DEC-002. This is what I decided." [E: Sam Rivera, 2027-03-10]

### Edit note, 2027-03-18
After the grade in RUN-2027-03-10-1, Sam Rivera was shown the reasons G8 to G10 had left out and the held lines G1 and G7 had left out, and answered: "None of that changes my answers." [E: Sam Rivera, 2027-03-18] Q7 and Q8 were answered the same day, and G6 was reversed: a new or moved departure waits for the next read (PRD-002 D11). The answers are in `factory/runs/RUN-2027-03-18-1/sam-answers.md`. Two lines under Changes made to the PRD were corrected after the confirmation: the one on `drafts.md`, and the one on what was cut. Nothing else in this session changed.
