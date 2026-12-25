---
id: RUN-2027-03-10-1-transcript
type: run
title: PRD-002 grill session 1, transcript
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, PRD-002-grill, RISK-002, DEC-002, DEC-023, DEC-024, DEC-058]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-058-release-1-is-solo-guides-only.md, context/glossary.md, context/strategy.md, context/personas/solo-guide.md, signals/2026-11-18-guide-interviews.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-03-04-engineering-estimate.md]
updated: 2027-03-10
graded: none
light: green
---

# PRD-002 grill session 1, transcript

The questions were asked in two rounds, not one at a time: eight together, then two that the answers raised. Sam Rivera answered both rounds in writing on 2027-03-10. Each question and each answer stands word for word below.

## Round 1, opening

Release: 50 solo guides, six-week pilot. No file changed.

**The floor (DEC-002, criterion 4):** "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." No recommendation below breaks it.

## G1

**1. Own bookings (Q3, R1).** A guide copies a Waypoint booking into their calendar; the read closes that departure. How does it keep selling?
Example: two of six seats sold; the guide writes "climb, 9 to 4"; four seats stop selling.
- A. The guide taps "This is my Waypoint booking" on the clash, and it reopens. Seats wait for the tap.
- B. Waypoint ignores a busy time with exactly the departure's hours. No tap, but it fails on loosely typed times and misses a private client sold for those hours.
- C. It stays closed. Loses the seats.

**Recommend A:** only the guide knows, and we may not read titles. Pilot guides average two bookings a week, so taps are few. It changes rule 15 and adds something we keep, so the connect screen must say so.

**Answer, Sam Rivera, 2027-03-10:**

> A. Only the guide knows. If that busy time later changes, ask them again.

Outcome: adapted. Decision: PRD-002 D1, DEC-059.

Checked against earlier answers: No clash. It adds something Waypoint keeps, which G10 takes to the adviser.

## G2

**2. Held seats (Q1, R2).** A read closes a departure while a seat is held for a traveller. Can they still pay?
DEC-024: "When a read, or a guide's leaving, closes a departure with a seat held for a traveller, paying for that seat is a new booking, which the closed departure refuses. The held seat shows as a clash at the close: to the guide and, on an outfitter account, the office; after a leaving, on the office's list. Waypoint does not tell the traveller the seat was held for; the guide does, and after a guide's leaving the office does (PRD-001 D38, `decisions/DEC-038-office-tells-the-traveller-after-a-leaving.md`)."
New since: after a close by hand, they can pay today.
- A. Yes; the guide sees a clash. May take money for a taken time.
- B. No. Changes the payment flow and breaks rule 22.

**Recommend A:** a hold lasts 48 hours at most, and question 3 warns the guide.

**Answer, Sam Rivera, 2027-03-10:**

> A. They can do it today, and I am not touching the payment flow for a pilot.

Outcome: taken. Decision: PRD-002 D2, DEC-060.

Checked against earlier answers: No clash. The guide hears of it through G3.

## G3

**3. Telling the guide (Q5, R9).** Is the guide messaged about a clash?
- A. Yes: one message per read, listing every new clash. More messages, own copied bookings included.
- B. One daily summary. Up to a day late.
- C. Only shown in Waypoint, until they look.

**Recommend A:** questions 1 and 2 both rely on the guide acting soon.

**Answer, Sam Rivera, 2027-03-10:**

> A. One message a read, never one per clash.

Outcome: taken. Decision: PRD-002 D3.

Checked against earlier answers: No clash. A marked busy time makes no new clash, so G1 adds no repeat messages.

## G4

**4. Removing a calendar (R10).** Removal reopens every departure only that calendar closed, including times still taken. What comes first?
- A. List what will reopen, so the guide can close any by hand first. One more step.
- B. Keep them closed until reopened one by one. Loses sales.
- C. Reopen at once, as rule 20 says. Can cause double-bookings.

**Recommend A:** the guide can still act.

**Answer, Sam Rivera, 2027-03-10:**

> A. Show them the list first. No hidden reopenings.

Outcome: taken. Decision: PRD-002 D4.

Checked against earlier answers: No clash.

## G5

**5. A second guide (Q4, R3).** A connected guide adds one and becomes an outfitter. What happens to the calendar? The adviser has not cleared this.
- A. Warn, show question 4's list, then remove it. They lose sync.
- B. Refuse the second guide until they remove it. Blocks their business.
- C. Keep reading, shown only to the first guide. Needs the adviser first.

**Recommend A.** They stay in the headline's 50.

**Answer, Sam Rivera, 2027-03-10:**

> A. Say plainly that they lose sync, and let them back out before it happens.

Outcome: taken. Decision: PRD-002 D5, DEC-061.

Checked against earlier answers: No clash. It uses G4's list.

## G6

**6. Moved departures (Q2).** A guide moves a departure onto a busy time we hold, or off one, or lists a new one there. Judged at once, or at the next read?
DEC-023: "When a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps; on an outfitter departure, as the office has chosen. Nothing new is read."
- A. At once. The estimate does not price it.
- B. At the next read. A seat can sell for up to 30 minutes.

**Recommend A,** if the engineering lead confirms by 19 March that it fits the five weeks; otherwise B.

**Answer, Sam Rivera, 2027-03-10:**

> A. At once. If the lead says it breaks the five weeks, bring it back to me with the cost.

Outcome: adapted. Decision: PRD-002 D6.

Checked against earlier answers: No clash. The cost goes to the engineering lead as PRD-002 Q7.

## G7

**7. After week six (new).** A 12 May start ends on 23 June; the result is read by 30 June. What happens to connected calendars?
Example: switching off reopens July dates already sold elsewhere.
- A. Keep reading until you decide; if you stop, 14 days' notice and question 4's list. Runs longer.
- B. Switch off at week six. Departures reopen in peak season.

**Recommend A:** the pilot must not cause double-bookings.

**Answer, Sam Rivera, 2027-03-10:**

> A, but not for ever. I decide by 14 July. If I have not, we keep reading and it comes back to me each week until I do.

Outcome: adapted. Decision: PRD-002 D7, DEC-062.

Checked against earlier answers: A clash with G4: "No hidden reopenings" against rule 20, which reopens departures when calendars go at the end of the notice. Put as G9.

## G8

**8. Slow calendars (R8).** "Last read 10:00" can hide a calendar running hours behind. Do we say so?
- A. Yes, one line beside the last read: "Some calendars take a few hours to show changes." May dent trust in sync.
- B. No. Guides may rely on it too much.

**Recommend A.**

**Answer, Sam Rivera, 2027-03-10:**

> A. Better a small doubt than a false promise.

Outcome: taken. Decision: PRD-002 D8.

Checked against earlier answers: No clash.

## Round 1, settled list and close

**Settled unless you veto**
- A calendar is read as soon as it is connected.
- Cancelling after a clash uses today's cancellation and refund.
- After a good read, a new 24-hour failure sends a new message.
- DEC-023 and DEC-024 stand for PRD-001; your answers get their own decisions.

**Carried:** Q6, yours, 30 April. **Parked:** outfitters, after the pilot.

**Room:** answered questions free about 300 words, and the Why's repeated sentence a few more.

**Answer, Sam Rivera, 2027-03-10:**

> No veto.

## G9

**9. If sync stops and a guide ignores the 14 days' notice, what happens to the departures their calendar was closing?** Answer 4 says "No hidden reopenings", but rule 20 reopens them.
- A. They stay closed until the guide reopens them. Some free dates stop selling.
- B. They reopen, as the notice warned. A taken date can be sold.

**Recommend A.** The drafts assume it.

**Answer, Sam Rivera, 2027-03-10:**

> A. Closed until they open it. A free date unsold costs less than a taken one sold.

Outcome: taken. Decision: PRD-002 D9, DEC-062.

Checked against earlier answers: Settles the clash between G4 and G7.

## G10

**10. May we ask the adviser about two things we would now keep?** The adviser's note says: "Keep the start and end of each busy time and nothing else about the event."
- One is the guide's "This is my Waypoint booking" mark.
- The other is the time a departure closed, on booking records. It outlives the busy time, and the connect screen does not mention it today.

- A. Ask, with an answer by 19 March. One more thing to wait for.
- B. Keep neither. Copied bookings stay closed, and we cannot count payments made after a close.

**Recommend A.** It becomes Q8.

**Answer, Sam Rivera, 2027-03-10:**

> A. Ask. If the adviser has not answered by 19 March, we drop the mark and copied bookings stay closed.

Outcome: adapted. Decision: PRD-002 D10, DEC-059.

Checked against earlier answers: No clash. If it falls back, G1's mark goes and rule 24 with it.

## Round 2, settled list and drafts

**Settled unless Sam vetoes**
- When a marked busy time changes, the departure closes again until the guide answers. This is how I read answer 1.
- The clash message names departures, never busy times, because a message outlives the deletion in rule 7.
- Nobody new is invited between week six and the July decision (rule 2).
- The engineering lead prices all five new rules, not only rule 28 (Q7), because none is in the five weeks.

**Answer, Sam Rivera, 2027-03-10:**

> No veto. Pricing all five is right.

Every change to PRD-002 was shown with this round, before and after. The list, and what has changed in it since, is in `factory/runs/RUN-2027-03-10-1/drafts.md`.

**Answer, Sam Rivera, 2027-03-10:**

> Yes to every before and after as shown, with one change: keep the solo climbing guide's sentence in Users. I want people to remember who this is for.

## Confirmation, 2027-03-10

Shown the grill record, PRD-002 as amended, and the before and after of every line that had changed since round 2, with DEC-002's three links, Sam Rivera answered: "I have read the record and the PRD as it now stands. Yes to the new connect screen words, to Q8 dropping both if the adviser is silent, to rule 1, to the cuts and to the three links on DEC-002. This is what I decided."
