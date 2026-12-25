---
id: RUN-2026-12-21-15-transcript
type: run
title: PRD-001 grill session 4, transcript
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, RISK-001, DEC-002, DEC-020, DEC-021, DEC-024]
sources: [factory/runs/RUN-2026-12-21-15/sam-review-2.md, factory/runs/RUN-2026-12-21-15/sam-review.md, factory/runs/RUN-2026-12-21-15/sam-round-1.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-14/sam-round-13.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, factory/runs/RUN-2026-12-21-14/drafts.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-002-guide-calendar-sync-verdict.md, context/glossary.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 4, transcript

Grill session 4 goes on from session 3 (G33, in `factory/runs/RUN-2026-12-21-11/grill-transcript.md`). G numbers carry on from G34.

Mode: PRD. Subject: PRD-001 at in-review, graded none. RISK-001's rework in RUN-2026-12-21-14 raised sixteen questions for this session: GS4-1 to GS4-10 in `factory/runs/RUN-2026-12-21-14/sam-round-11.md`, answered in `factory/runs/RUN-2026-12-21-14/sam-review.md`, and GS4-11 to GS4-16 in `factory/runs/RUN-2026-12-21-14/sam-round-13.md`, answered in `factory/runs/RUN-2026-12-21-14/sam-review-3.md`. Sam Rivera sent GS4-1 to GS4-8 and GS4-10 to this session now, and GS4-9 to wait for the terms; and all of GS4-11 to GS4-16 now. GS4-7 and GS4-11 are Sam Rivera's own answers.

How they were asked. The sixteen were put in writing, each with a recommended answer and its options, and answered in writing. The floor each touches was not shown beside it then. Each turn below shows its floor, word for word, and `sam-round-1.md` asks Sam Rivera to confirm each answer stands with its floor shown. One gap lens walk over all sixteen answers follows them, and raised G50 to G56, which are put below with a recommended answer each. Sam Rivera answered all seven in writing in `factory/runs/RUN-2026-12-21-15/sam-review.md`, and said there that each of the sixteen answers stands with its floor shown; `sam-round-1.md` records each answer word for word. A fourth pass walks what G50 to G56's answers add, and a fifth adds nothing.

Each turn below copies the question, its example, the recommended answer and the options word for word from the round that put it, then shows the floor, then Sam Rivera's answer word for word, the outcome and the checks against earlier answers. Each change an answer makes is drafted in `factory/runs/RUN-2026-12-21-15/drafts.md`; nothing is applied until Sam Rivera says yes to it. S4-1 to S4-54 are applied on that yes; G50 to G56's changes are S4-55 to S4-106, round 2.

---

## G34

GS4-1, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: states and timing, rules 2 and 4 and D20. Raised by: money M1, legal and risk L2, operations O6. Register rows that rest on it: R21, R34.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

**Question.** When an edit to a departure closes it while a traveller is in checkout, what happens to that checkout? D20's grill line leaves it to today's behaviour, and no file says what that is.

Example: A guide moves Saturday's trip to Sunday, which the calendar shows as busy, while a traveller is on the payment page. One build takes the deposit, another refuses it.

| Option | What it means |
|---|---|
| Recommended | A. The checkout completes and the booking is a clash under rule 4, as D6 has it for a read; an edit's close joins D28's count and Q12. Three lines; no change to the payment flow. |
| B | Have engineering write down today's behaviour first (with Q3), then decide. |
| C | Stop the checkout (changes the payment flow, which D6 turned down). |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> A. The checkout completes and the booking is a clash under rule 4, as D6 has it for a read, and an edit's close joins D28's count and Q12. Today no edit closes a departure on a busy time, so there is no behaviour to write down first, and B only puts off the same answer. C changes the payment flow, which I turned down at D6 and D22.

Now or wait, in Sam Rivera's words: Now. R21 is high impact with no control, and the fix is three lines with no change to the payment flow. Rows that rest on it: R21 and R34: no. R34's change (R11-53) only says it rests here.

Outcome: taken. Decision: PRD-001 D34, a root decision (`decisions/DEC-034-checkout-completes-at-an-edits-close.md`): it touches the payment flow line of DEC-002 criterion 4.

Checked against earlier answers: D6 (G6) lets a checkout complete at a read's close for the same reason, and D22 (G22) at a leaving's; D34 adds the edit's close that D20 (G20) made. D28 (G28) counts it, if Q12 holds. D21 (G21): rule 4 already refuses payment for a seat held before any close, so an edit's close needs no new line for a held seat. Session 2's assumption that such a checkout follows today's behaviour is replaced. No clash.

---

## G35

GS4-2, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: knock-on effects, rule 11 and D22. Raised by: money M3, legal and risk L3, operations O1 and O7. Register rows that rest on it: R26, R35.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

**Question.** Should a booking that completes after a guide's leaving closed its departure show on the office's list? Today the list shows the departure as closed, and after a leaving only a held seat counts as a clash.

Example: An office sees "closed: guide left" and takes the departure as empty, but a traveller paid a deposit in that minute and will turn up at the meeting point.

| Option | What it means |
|---|---|
| Recommended | A. Yes: it shows as a clash beside the held seat, marked as made after the close, and the list's words ask the office to tell those travellers when it names a guide. D22's "no new notice" stands; the glossary's Clash row and D28 change. |
| B | A new notice to the office (D22 turned this down). |
| C | Leave as D22 has it, an accepted risk. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> A. A traveller who paid in that minute shows on the office's list, beside the held seat, marked as made after the close, and the list asks the office to tell those travellers when it names a guide. Otherwise someone turns up at a meeting point with no guide. D22's "no new notice" stands.

Now or wait, in Sam Rivera's words: Now. R26 is high impact, and the traveller is the one hurt. It changes the glossary's Clash row and D28, which only the grill should change. Rows that rest on it: R26 and R35: no.

Outcome: taken. Decision: PRD-001 D35, a root decision (`decisions/DEC-035-late-booking-shown-on-the-office-list.md`): it changes the glossary's Clash row, which D28's count rests on.

Checked against earlier answers: D22 (G22): "no new notice" stands, since the list is not a notice. D21 (G21) put the held seat on the same list; D28 (G28) and the glossary's Clash row widen with it. D12 (G12): the list and its reminder. The mark rests on Q12. No clash.

---

## G36

GS4-3, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: safety, Order 4 and rule 15. Raised by: safety S1. Register rows that rest on it: R2, R22, R23, R27 (their review dates follow Q11's).

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Qualification row: "A guiding award that lets a guide lead a given activity, such as a mountain guide or sea kayak leader award. Checked with insurance at sign-up and every year.".

**Question.** Should Q11 gate the pilot, and be answered sooner? Order 4 gates the pilot on Q2 alone, and Q11 is due on 12 May 2027, the latest pilot start.

Example: If the sign-up records turn out not to hold activities on 12 May, the only choices left that day are to run outfitter accounts with no check at naming, or no pilot.

| Option | What it means |
|---|---|
| Recommended | A. Q11 joins Order 4's gate beside Q2 and is answered by 2027-02-26, with Q2, Q10 and Q12; no outfitter account joins the pilot until rule 15 runs or you decide D18 again in writing. |
| B | Keep 12 May, and run the pilot on solo guides only if the answer is no. |
| C | Leave as it is. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> A. Q11 is my own question and the sign-up records are mine to read. Waiting to 12 May leaves me choosing, on the day, between no check and no pilot. I will read them by 26 February, with Q2, Q10 and Q12, and no outfitter account joins the pilot until rule 15 runs or I decide D18 again in writing.

Now or wait, in Sam Rivera's words: Now. It moves Order 4 and Q11's date, and the safety lens rates the gap high. Rows that rest on it: R2, R22, R23 and R27: no change now. Their review dates follow Q11's once the grill moves it; R11-38 already says R2's will.

Outcome: taken. Decision: PRD-001 D36, a root decision (`decisions/DEC-036-q11-gates-outfitter-accounts-in-the-pilot.md`): a safety gate on the pilot.

Checked against earlier answers: D8 (G8): the latest pilot start, 12 May 2027, stands. D18 (G18): Q11 stays Sam Rivera's, now due on 26 February with Q2, Q10 and Q12. The Goals note's working-days row reads outfitter accounts only, so it may have nothing to read at week six; that is written in. No clash.

---

## G37

GS4-4, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: refusals, rules 4 and 11, D21 and D22, DEC-002-C7. Raised by: legal and risk L1, L4. Register rows that rest on it: R20, R31.

The floors it touches, word for word: DEC-002-C7: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times", before any pilot; and DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Hold row: "A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone.".

**Question.** Should the adviser also read F18 and F19 against consumer law and Waypoint's terms? Q2 and the Risks register row ask about data protection only, and no file holds the terms.

Example: The terms may tell a traveller a hold lasts 48 hours, and D21 refuses payment for a held seat the moment its departure closes, inside those 48 hours.

| Option | What it means |
|---|---|
| Recommended | A. Widen Q2's brief to read F18 and F19 against consumer law and the hold and booking lines of the terms in each region, by 2027-02-26; if the terms promise 48 hours, add that a hold ends when its departure closes. |
| B | A separate consumer law question with its own date. |
| C | Leave it, an accepted risk in your name. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> A. Widen Q2's brief so the adviser also reads F18 and F19 against consumer law and the hold and booking lines of the terms in each region, by 26 February, before any pilot. Nobody has read the terms against D21 or D22, and the terms are in no workspace file. I will not take a view on text I have not read.

Now or wait, in Sam Rivera's words: Now. R20 is high impact with no control, and its date is before build. Rows that rest on it: R20 and R31: no.

Outcome: adapted: the brief is widened as recommended, without the recommended clause that a hold ends when its departure closes if the terms promise 48 hours. GS4-9 holds that question, deferred. Decision: PRD-001 D37, a root decision (`decisions/DEC-037-adviser-reads-consumer-law-and-terms.md`): it touches DEC-002-C7.

Checked against earlier answers: DEC-002-C7 asked the adviser of data protection; the brief keeps that and adds consumer law and the terms. D21 and D22 stand until the answer. No clash.

---

## G38

GS4-5, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: who and where, rule 11 and D21. Raised by: legal and risk L5, operations O5. Register rows that rest on it: R32.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Hold row: "A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone.".

**Question.** After a guide leaves, who tells a traveller their held seat is refused? D21 names the guide, who has left the account.

Example: An office records that a guide has left; a traveller that guide held a seat for is refused at payment, and nobody is named to tell them before the hold ends.

| Option | What it means |
|---|---|
| Recommended | A. The office tells the traveller, and the office's list puts held seats first with when each hold ends. This narrows D21. |
| B | Waypoint tells the traveller after a leaving only (D21 turned down Waypoint telling in general). |
| C | Leave as it is; the operations seat says no to a handoff nobody owns. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> A. After a guide leaves, the traveller's relationship is with the outfitter, which is the same reason I gave at D21 for the guide telling them. The office tells the traveller, and its list puts held seats first with when each hold ends. This narrows D21.

Now or wait, in Sam Rivera's words: Now. A handoff nobody owns should not go into the pilot open. It changes the same list as GS4-2, so they belong together. Rows that rest on it: R32: no.

Outcome: taken. Decision: PRD-001 D38, a root decision (`decisions/DEC-038-office-tells-the-traveller-after-a-leaving.md`): it narrows D21, a root decision.

Checked against earlier answers: D21 (G21) named the guide; D38 narrows it to before a leaving. Waypoint still tells the traveller nothing. The list now puts held seats first; G45 later puts bookings first on the same list: that clash is G50.

---

## G39

GS4-6, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: safety, rule 15 and row 9. Raised by: safety S2. Register rows that rest on it: R22.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Qualification row: "A guiding award that lets a guide lead a given activity, such as a mountain guide or sea kayak leader award. Checked with insurance at sign-up and every year.".

**Question.** What does rule 15 do when a guide has no qualification on record?

Example: An outfitter's freelance guide never signed up to Waypoint, so there is no award to read; a build can read that as no mismatch and let the name through.

| Option | What it means |
|---|---|
| Recommended | A. Refused as a mismatch is, with its own reason, and Q11 asks it for every guide on the two pilot outfitter accounts. |
| B | Allowed with a warning to the office. |
| C | Leave rule 15 silent. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> A. No record is not a pass. A guide with no qualification on record is refused as a mismatch is, with its own reason, and Q11 asks it for every guide on the two pilot outfitter accounts.

Now or wait, in Sam Rivera's words: Now. R22 is high impact with no control, and Q11's wording has to change before I read the records. Rows that rest on it: R22: no.

Outcome: taken. Decision: PRD-001 D39, a root decision (`decisions/DEC-039-no-qualification-on-record-is-refused.md`): a safety rule.

Checked against earlier answers: D18 (G18) refuses a mismatch; a missing record is now refused the same way. Q11 is widened to ask it. No clash.

---

## G40

GS4-7, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: safety, rule 15 and Q11. Raised by: safety S3, S4. Register rows that rest on it: R23, R27.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Qualification row: "A guiding award that lets a guide lead a given activity, such as a mountain guide or sea kayak leader award. Checked with insurance at sign-up and every year.".

**Question.** Should Q11 also ask whether the records hold each award's scope at the level trips are sold, and its expiry date?

Example: A single-pitch award passes on a multi-pitch trip if the records say only "climbing"; an award that expires in March passes for a June departure named in January.

| Option | What it means |
|---|---|
| Recommended | A. Widen Q11 to both; if the records hold expiry, rule 15 refuses an award that expires before the departure ends, and a lapse found at the yearly check closes that guide's departures as rule 11 closes a leaver's. |
| B | Widen Q11 only, and decide the rest when it answers. |
| C | Leave the lapse to the yearly check, as the grill assumed. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> My own. Widen Q11 to both, scope and expiry, now. If the records hold expiry, rule 15 refuses an award that expires before the departure ends. I am not deciding yet that a lapse found at the yearly check closes a guide's departures: no file says what that check does today when it finds a lapse, and the close reaches past calendar sync into a check the strategy keeps as it is. Q11 asks what the yearly check does, and the close comes back to me with that answer.

Now or wait, in Sam Rivera's words: Now. Q11's wording has to change before I read the records, and R23 is high impact with no control. Rows that rest on it: R23: no. R27: yes, its proposed control changes (R11-46).

Outcome: adapted: Sam Rivera's own answer, between A and B. Q11 is widened to scope and expiry, and rule 15 refuses an award that expires before the departure ends if the records hold expiry; whether a lapse found at the yearly check closes the guide's departures is deferred into Q11, owner Sam Rivera, by 2027-02-26. Decision: PRD-001 D40, a root decision (`decisions/DEC-040-award-scope-and-expiry.md`): a safety rule.

Checked against earlier answers: D18 (G18): the check runs at naming, and expiry is checked there too. Session 2's assumption that a lapse after naming is left to the yearly check is replaced by the question in Q11. No clash.

---

## G41

GS4-8, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: safety, rules 11 and 15. Raised by: safety S5, S6. Register rows that rest on it: R25, R28.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Qualification row: "A guiding award that lets a guide lead a given activity, such as a mountain guide or sea kayak leader award. Checked with insurance at sign-up and every year.".

**Question.** Can a trip's activity be edited once a guide is named, and can a departure name two guides?

Example: A trip changes from walking to scrambling after its guide is named; or one of two guides on a glacier departure leaves and the office removes them without naming another.

| Option | What it means |
|---|---|
| Recommended | A. Refuse an edit to a trip's activity while any of its departures names a guide, and say in rule 11 that only naming a guide in the leaver's place lifts the close. The cheaper of each lens's two controls. |
| B | Judge rule 15 again on each activity edit, as D20 does for overlap, and have the remaining guide confirm the group size. |
| C | Leave both silent. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> A. Refuse an edit to a trip's activity while any of its departures names a guide, and say in rule 11 that only naming a guide in the leaver's place lifts the close. Each is the cheaper of the safety lens's two controls, and each is safe both ways.

Now or wait, in Sam Rivera's words: Now. R25 is high impact with no control, and R28 is high impact. Rows that rest on it: R25 and R28: no.

Outcome: taken. Decision: PRD-001 D41, a root decision (`decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md`): a safety rule.

Checked against earlier answers: DEC-020 call 18 (2026-12-20) lifts a leaving's close once the leaver is no longer named, whether the office takes them off or names another guide; D41's second half reverses it, and STORY-013 AC5 and E8 carry call 18: that clash is G51. D15 (G15): the office still names the guide. D20 (G20) judges overlap on an edit; an activity edit is not one of its four fields. The answer did not say whether the activity edit is refused on outfitter accounts only, as rule 15 is: drafted so, as a call made for Sam Rivera.

---

## G42

GS4-9, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: edges, rules 4 and 11 and D21. Raised by: operations O3. Register rows that rest on it: R30.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Hold row: "A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone.".

**Question.** If a departure reopens while a refused hold is still within its 48 hours, can the hold be paid?

Example: A tentative time closes a departure on Monday and leaves the feed on Tuesday; the traveller refused on Monday sees the seat on sale on Tuesday.

| Option | What it means |
|---|---|
| Recommended | A. Yes: a hold still within its 48 hours when its departure reopens can be paid as before. One line in rule 4. |
| B | No: the refusal ended the hold. |
| C | Leave it silent, and support has no answer. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> I lean to A, since the traveller did nothing wrong. But if the terms, once read under GS4-4, mean a hold ends when its departure closes, the answer is B.

Now or wait, in Sam Rivera's words: Wait. Asked before the terms are read, I may have to decide it twice. Ask it once the adviser's answer is in, by 26 February and before any pilot. R30 is medium impact, so waiting costs nothing before then. Rows that rest on it: R30: yes, its proposed control says it waits on the terms (R11-49).

Outcome: deferred: PRD-001 Q13, owner Sam Rivera, once the adviser's reading of the terms is in, by 2027-02-26, before any pilot. Decision: PRD-001 Q13; no D.

Checked against earlier answers: D21 (G21) and rule 4 stand as they are until Q13 is answered.

---

## G43

GS4-10, from `factory/runs/RUN-2026-12-21-14/sam-round-11.md`. Lens: money, rule 11 and the glossary's Payout row. Raised by: money M2. Register rows that rest on it: R24.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Payout row: "Money sent to the guide: the fare less commission, three working days after a departure ends, one payout per departure.".

**Question.** Where does payout go on an outfitter departure, and what happens if it still names a guide who has left when it ends?

Example: The glossary sends payout to the guide, one per departure; if that follows the named guide, the fare goes to someone who has left the outfitter.

| Option | What it means |
|---|---|
| Recommended | A. Ask the engineering lead by 2027-02-26, beside Q12, as a new open question; hold payout on such a departure only if the answer says it follows the named guide. |
| B | Hold that payout now (touches the payout flow, after the season freeze). |
| C | Leave it, an accepted risk. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`:

> A. Ask the engineering lead where an outfitter departure's payout goes, by 26 February beside Q12, as a new open question, and hold payout on such a departure only if it follows the named guide. B touches the payout flow before we know it needs touching.

Now or wait, in Sam Rivera's words: Now. It adds an open question to PRD-001, and R24 is high impact with no control. Rows that rest on it: R24: no.

Outcome: taken. Decision: PRD-001 D42, a root decision (`decisions/DEC-042-payout-on-a-leavers-departure.md`): a money rule; it opens PRD-001 Q14, owner Sam Rivera with the engineering lead, by 2027-02-26.

Checked against earlier answers: D6 (G6) says the pilot leaves the payment flow as it is. Whether payout is part of that flow is not said by D6 or the glossary, and D42's hold, if needed, would change the payout run: that is G52.

---

## G44

GS4-11, from `factory/runs/RUN-2026-12-21-14/sam-round-13.md`. Lens: money, rule 11 and D6. Raised by: money M1, legal and risk L1. Register rows that rest on it: R38, R10.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Balance row: "The rest of the fare. Charged 14 days before departure by default. Guides can move the due date on multi-day trips." and its Deposit row: "The part of the fare paid at booking: 25% by default. Waypoint keeps it in a client money account until the departure ends.".

**Question.** On a departure rule 11 has closed, what happens to the balance of a booking made before the guide left, if no guide is named by its date?

Example: A guide leaves on 1 March. A booking on that guide's 20 March departure has its balance, about £160 on an average booking, charged on 6 March, though the office has named nobody.

| Option | What it means |
|---|---|
| Recommended | A. Keep the payment flow as it is (D6, D22): the office's list shows each booking's balance date, the reminder repeats each working day from a week before the first, and R10's alert tells support before that date, so support can reach the traveller first. Two fields, a reminder rule and a date on an alert. |
| B | Hold the balance on any departure closed under rule 11 until a guide is named (changes the payment flow, after the season freeze, which D6 and D22 kept out of the pilot). |
| C | Leave it, an accepted risk in your name. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`:

> My own answer: A, plus a support step. The list shows each balance date, the reminder repeats from a week before, and R10's alert goes to support before the date. If no guide is named three working days before a balance date, support holds that balance where it can, or refunds it and charges it again once a guide is named. We should not take the rest of a fare for a trip nobody is named to lead. Holding the balance in the payment flow itself (B) is the lasting fix. D6 keeps it out of the pilot, and I decide it again once finance answers L4.

Now or wait, in Sam Rivera's words: Now: it is high impact and has to be in place before the pilot. B waits for finance's answer on L4.

Outcome: adapted: Sam Rivera's own answer, option A with a support step at three working days before a balance date; option B, holding the balance in the payment flow, is deferred to PRD-001 Q15, owner Sam Rivera through the finance lead, by 2027-02-26. Decision: PRD-001 D43, a root decision (`decisions/DEC-043-balance-after-a-leaving.md`): a money rule.

Checked against earlier answers: D6 (G6): the payment flow stays as it is; the support step is outside it, an assumption put on the record. D12 (G12): the reminder after two working days now repeats each working day from a week before the first balance date. No clash.

---

## G45

GS4-12, from `factory/runs/RUN-2026-12-21-14/sam-round-13.md`. Lens: who and where, rule 11. Raised by: legal and risk L2. Register rows that rest on it: R39, R10.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

**Question.** When rule 11 closes a departure with bookings, who tells each booked traveller that the guide has left, and by when?

Example: A climber books a named guide for a multi-pitch day. The guide leaves the outfitter a month before. Nobody tells the climber, who pays the balance and passes the refund point still expecting that guide.

| Option | What it means |
|---|---|
| Recommended | A. The office, since after a leaving the traveller's relationship is with the outfitter, as you answered GS4-5: its list puts those bookings first with each balance date and asks it to tell each traveller, and support tells any it has not before the first balance falls due (R10's alert). |
| B | Waypoint messages each booked traveller at once when rule 11 closes the departure (the lens's control; one message and its trigger, and it sets aside D21's model for a leaving). |
| C | Leave it to the office, with no rule. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`:

> A. After a leaving, the traveller's relationship is with the outfitter, as I said for GS4-5. The office tells each booked traveller. Support tells anyone the office has not reached before the first balance falls due. The office should also tell them again when it names the new guide.

Now or wait, in Sam Rivera's words: Now, with GS4-5 and GS4-2. I raise one new question below.

Outcome: adapted: option A, with the office also telling the travellers again when it names the new guide, which the recommended answer did not say. Decision: PRD-001 D44, a root decision (`decisions/DEC-044-booked-travellers-told-of-a-leaving.md`): it names who tells travellers after a leaving, beside D38.

Checked against earlier answers: D38 (G38): the office tells, for the same reason. Its list puts held seats first, and this answer puts bookings first: that clash is G50. How support knows whom the office has reached is not said: that is G55.

---

## G46

GS4-13, from `factory/runs/RUN-2026-12-21-14/sam-round-13.md`. Lens: money, rule 11. Raised by: money M3. Register rows that rest on it: R40.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Weather cancellation row: "A guide cancelling for weather, conditions or safety, up to the start time. The traveller gets a full refund of what they paid Waypoint.".

**Question.** Which refund does a booking on a departure closed under rule 11 get, if the traveller cancels before a guide is named?

Example: A couple hear their guide has left and cancel 10 days before a strict trip. Under the policy they get nothing back, though Waypoint knew the departure had no guide. In ticket 48377 a couple in that position got half back, as the guide's goodwill.

| Option | What it means |
|---|---|
| Recommended | A. A full refund on request, whoever cancels, as a weather cancellation is: for the pilot one line in support's guidance, then one rule in the refund logic. |
| B | Support's guidance only, with no rule, so the refund stays case by case. |
| C | The trip's cancellation policy, as today. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`:

> A. A full refund on request, whoever cancels, as a weather cancellation is. For the pilot that is one line in support's guidance; later, it is a rule in the refund logic. A traveller should not lose money because the outfitter lost its guide.

Now or wait, in Sam Rivera's words: Now: the guidance line costs nothing and protects travellers from the first leaving.

Outcome: taken. Decision: PRD-001 D45, a root decision (`decisions/DEC-045-full-refund-before-a-guide-is-named.md`): a money rule.

Checked against earlier answers: Rule 4 says a read never refunds a booking; a leaving is not a read, and the refund is support's in the pilot, so rule 4 stands. D6 (G6) stands. The answer covers cancelling before a guide is named; after one is named is Sam Rivera's own question, put as G56.

---

## G47

GS4-14, from `factory/runs/RUN-2026-12-21-14/sam-round-13.md`. Lens: states and timing, rule 11 and the glossary's Payout row. Raised by: money M2, legal and risk L3. Register rows that rest on it: R10.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Payout row: "Money sent to the guide: the fare less commission, three working days after a departure ends, one payout per departure.".

**Question.** What ends rule 11's close if the office never names a guide, and does the payout run on a departure that reaches its date still closed?

Example: An office ignores its list. The departure's date passes with four booked travellers and no guide, and three working days later the payout run sends the fare less commission.

| Option | What it means |
|---|---|
| Recommended | A. A departure still closed under rule 11 seven days before its start goes to support, who ask the office to name a guide or cancel with a full refund, and no payout runs on a departure still closed under rule 11 at its start. A daily support check in the pilot, and one condition on the payout run after the season freeze; the engineering lead says what the payout run reads, beside GS4-10. |
| B | The support check only, with no change to the payout run. |
| C | Leave it, an accepted risk in your name. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`:

> A. Seven days before the start, support asks the office to name a guide or cancel with a full refund. No payout runs on a departure still closed under rule 11 at its start.

Now or wait, in Sam Rivera's words: Now for the support check. The payout condition is decided once the engineering lead says what the payout run reads, beside GS4-10.

Outcome: adapted: the support check seven days before the start is decided now; the payout condition is deferred into PRD-001 Q14, owner Sam Rivera with the engineering lead, by 2027-02-26. Decision: PRD-001 D46, a root decision (`decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md`): a money and safety step.

Checked against earlier answers: D12 (G12): the list and the reminder stay. D42 (G43): the same open question, Q14, now also asks what the payout run reads. Whether a condition on the payout run keeps D6 is G52.

---

## G48

GS4-15, from `factory/runs/RUN-2026-12-21-14/sam-round-13.md`. Lens: refusals, rules 11 and 17 and D37. Raised by: legal and risk L2. Register rows that rest on it: R39, R38.

The floors it touches, word for word: DEC-002-C7: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times", before any pilot; and DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

**Question.** Should the adviser's brief, as GS4-4 widens it, also read rule 11's leaving and the balance taken after it against consumer law?

Example: Waypoint takes a traveller's balance while knowing the guide they chose has left; whether consumer law where Waypoint sells asks it to say so first is in no file.

| Option | What it means |
|---|---|
| Recommended | A. Yes: add F7 and the balance to the brief GS4-4 widens, by 2027-02-26, before any pilot. Adviser time, no build. |
| B | Ask it after the pilot. |
| C | Leave Q2 as GS4-4 widens it. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`:

> A. Add F7 and the balance to the adviser's brief, as GS4-4 widens it, by 2027-02-26 and before any pilot.

Now or wait, in Sam Rivera's words: Now, with GS4-4: it goes in the same brief.

Outcome: taken. Decision: PRD-001 D47, not a root decision: it adds two subjects to the brief D37 widens, and rests on D37, as D32 rests on D31.

Checked against earlier answers: D37 (G37): the same brief and date. No clash.

---

## G49

GS4-16, from `factory/runs/RUN-2026-12-21-14/sam-round-13.md`. Lens: who and where, rule 11, row 8 and D13. Raised by: money M4. Register rows that rest on it: R41.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

**Question.** When a guide records their own leaving, is the office told at once?

Example: A freelance guide records leaving on a Friday evening. Six departures stop selling, and the office sees it on Monday, or at the reminder on Tuesday.

| Option | What it means |
|---|---|
| Recommended | A. Yes: one message to the office at once, with the departures it closed and the bookings on them, as rule 11 already sends the guide one when the office records it. |
| B | No: the list and the reminder after two working days are enough, as DEC-014 traded. |
| C | A daily digest to the office instead. |

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`:

> A. Tell the office at once, with the departures closed and the bookings on them. It is one message, and the guide already gets one when the office records it.

Now or wait, in Sam Rivera's words: Now: it is cheap and changes the same list.

Outcome: taken. Decision: PRD-001 D48, not a root decision: one message on an event rule 11 already raises, with no money, safety or personal data rule.

Checked against earlier answers: D13 (G13): the guide gets a message when the office records the leaving; now the office gets one when the guide does. D12 (G12) chose the list and the reminder; D48 adds one message and leaves D12 as it is. No clash.

---

## Gap lens walk of what the answers add

Every rule, row and clause the sixteen answers add or change went through the five lenses: refusals, edges, states and timing, who and where, and knock-on effects. A clause a pass adds is walked in the next pass, until a pass adds nothing.

### First pass: G34 to G43

| Rule or decision | Settled, and where | Not settled by any source |
|---|---|---|
| Rule 4, last sentence (D34) | States and timing: an edit's close is judged against busy times already held (D20), so the checkout under way completes as at a read's close (D6). Refusals: a seat held before an edit's close is refused at payment, as at any close (rule 4, D21) | Nothing |
| Rule 11, sentences 2 and 3 (D35, D38, D41) | Who and where: the office tells (D38); the list is the office's (D12). Edges: a booking made after the close is marked only if the records keep the close (Q12) | Knock-on effects: "only naming lifts the close" against DEC-020 call 18 and STORY-013 AC5 and E8: G51 |
| Rule 15 and row 9 (D39, D40, D41) | Refusals: each refusal has its own words, drafted as a call made for Sam Rivera. Who and where: on outfitter accounts, as rule 15 | States and timing: departures that already name a guide when the check starts on a pilot account: G53. Edges: "any of its departures" read with departures that have ended: G54 |
| Q11 and Order 4 (D36, D39, D40) | States and timing: due 2027-02-26 with Q2, Q10 and Q12; the pilot start stands (D8) | Nothing new beyond G53 |
| Q2 (D37) | Who and where: the adviser, through Sam Rivera (DEC-002-C7) | Nothing |
| Q13 and Q14 (G42, D42) | Who and where: Sam Rivera; the engineering lead for Q14 | Knock-on effects: D42's hold, if needed, against D6's word that the pilot leaves the payment flow as it is: G52 |

### Second pass: G44 to G49, rule 17 and row 8

| Rule or decision | Settled, and where | Not settled by any source |
|---|---|---|
| Rule 17, the balance (D43) | States and timing: three working days before each balance date, from the glossary's 14 days by default; a moved due date moves the alert with it | Nothing beyond Q15, deferred |
| Rule 17, telling (D44) | Who and where: the office, then support | Knock-on effects: bookings first (D44) against held seats first (D38) on the same list: G50. Who and where: how support knows whom the office reached: G55 |
| Rule 17, refunds (D45) | Refusals: none; the refund is on request. Who and where: support in the pilot | Edges: cancelling after a new guide is named, Sam Rivera's GS4-17: G56 |
| Rule 17, seven days and payout (D46) | States and timing: seven days before the start, as answered | Knock-on effects: the payout condition against D6: G52, from the first pass |
| Row 8 and rule 11, sentence 5 (D48) | Who and where: the message goes to the outfitter account's login, as row 8 names the account (D15) | Nothing |

### Third pass

G50 to G56 were walked as their recommended answers read. Each settles inside the rule it names and adds no clause another lens reaches. The pass added nothing.

---

## Questions the walk raised, answered

Each was put to Sam Rivera in `sam-round-1.md` with an empty answer column, and answered in writing in `sam-review.md` on 2026-12-21. Each change an answer makes is drafted in round 2 of `drafts.md`, S4-55 to S4-106.

## G50

Lens: knock-on effects, rules 11 and 17, D38 and D44.

The floors it touches, word for word: the glossary's Hold row: "A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone."; and the glossary's Balance row: "The rest of the fare. Charged 14 days before departure by default. Guides can move the due date on multi-day trips." and its Deposit row: "The part of the fare paid at booking: 25% by default. Waypoint keeps it in a client money account until the departure ends.".

The gap. The office's list on a departure a leaving closed now puts held seats first, with when each hold ends (G38, D38), and bookings first, with each balance date (G45, D44). Both cannot lead.

**Question.** On a departure a leaving closed, which comes first on the office's list: held seats or bookings?

| Option | What it means | What it gives up |
|---|---|---|
| A (recommended) | Whichever deadline comes first, a hold's end or a balance date, with the deadline shown on each row | Held seats and bookings mixed in one order |
| B | Held seats first, then bookings | A balance due tomorrow sits below a hold that ends next week |
| C | Bookings first, then held seats | A hold ending today sits below bookings whose balance is weeks away |

**Why the recommended answer.** Both answers put first what lapses or is charged first: a hold ends 48 hours after it is placed, and a balance is charged 14 days before departure by default (the glossary's Hold and Balance rows). Ordering by the deadline keeps both reasons, and costs one sort.

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-15/sam-review.md`:

> A. Order the list by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row. What lapses first is what the office must act on first. This replaces "held seats first" (D38) and "bookings first" (D44) in rule 11, rule 17, D38, D44, DEC-038 and DEC-044.

Outcome: taken. Decision: PRD-001 D38 and D44, amended, with rules 11 and 17; DEC-038 and DEC-044 carry it. No new root decision.

Checked against earlier answers: D38 (G38) put held seats first and D44 (G45) put bookings first, on the same list; the answer puts one order in place of both. D12 (G12) chose the list as the office's; the order changes and the list does not. D43 (G44) already shows each balance date. No clash.

## G51

Lens: knock-on effects, rule 11 and DEC-020 call 18.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

The gap. Your answer to GS4-8 says "only naming a guide in the leaver's place lifts the close". On 2026-12-20 you ruled, at DEC-020 call 18, that the close "lifts once guide A is no longer named, whether the office takes A off or names another guide", and STORY-013 AC5 and E8 carry that. The two say different things where a departure names a second guide and the office takes the leaver off.

**Question.** Does your GS4-8 answer reverse DEC-020 call 18?

| Option | What it means | What it gives up |
|---|---|---|
| A (recommended) | Yes. Taking the leaver off no longer lifts the close; only naming a guide in their place does. Call 18 is noted as reversed; STORY-013 AC5, E8 and the lines on them change (held as drafted) | An office with a second guide on the departure must still name someone to reopen it |
| B | No. Where another guide is still named, taking the leaver off lifts the close, as call 18 says; only where none is named does naming lift it. Rule 11's new clause says so | A departure can reopen with fewer guides than it was sold with (RISK-001 R28) |
| C | Decide it when the pilot offices say how they staff two-guide departures | Rule 11 and STORY-013 say different things until then |

**Why the recommended answer.** Your reason at GS4-8 was safety: the remaining guide may not cover the group size, which RISK-001 R28 names. B brings that back. A costs the office one more naming, which it already makes for a departure with no second guide.

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-15/sam-review.md`:

> A. It reverses DEC-020 call 18, and I mean it to. My reason at GS4-8 was safety: the guide still named may not cover the group, which is R28. Taking the leaver off must not reopen the departure. S4-43 and S4-52 go ahead.

Outcome: taken. Decision: PRD-001 D41 stands, and reverses DEC-020 call 18, on purpose. S4-43 and S4-52 are released and were applied in round 1; DEC-020's change log notes the confirmation.

Checked against earlier answers: DEC-020 call 18 lifted the close once the leaver was no longer named; D41 (G41) lifts it only when a guide is named in the leaver's place. DEC-020 call 33, that the office cannot reopen by hand while the leaver is named, still holds under D41. The reason given is RISK-001 R28. No clash beyond the reversal the answer intends.

## G52

Lens: money, D6, D42 and D46.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Payout row: "Money sent to the guide: the fare less commission, three working days after a departure ends, one payout per departure.".

The gap. D6's Why says the pilot leaves the payment flow as it is, after the season freeze too. D42's hold (if Q14 says payout follows the named guide) and D46's condition on the payout run would each change the payout run. No file says whether the payout run is part of the payment flow D6 keeps.

**Question.** Is the payout run part of the payment flow D6 keeps as it is?

| Option | What it means | What it gives up |
|---|---|---|
| A (recommended) | No. D6 keeps the traveller's checkout and charges as they are; the payout run is a separate flow, and a change to it after the season freeze keeps to DEC-002 criterion 4. D6's Why says so | D6 no longer guards the payout run; each payout change is judged on its own |
| B | Yes. D42's hold and D46's condition wait until after the pilot, and support handles a payout on a closed departure by hand meanwhile | A fare can go out for a trip that did not run, until support catches it |
| C | Decide it with Q14's answer | D42 and D46 stay half decided until 26 February |

**Why the recommended answer.** Criterion 4 freezes the booking or payment flow between 18 December and 6 January only. D6's own reason is the traveller's checkout: "stopping a checkout part way would change the payment flow". A payout change after the freeze touches neither, and the payout run is where a fare for a trip that did not run would go out.

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-15/sam-review.md`:

> A. The payout run is not part of the checkout and charges D6 keeps. A change to it after the season freeze keeps to DEC-002 criterion 4. D6's Why should say so in one line. D42's hold and D46's condition are still decided with Q14's answer, not now.

Outcome: taken. Decision: PRD-001 D6, whose Why gains one line; D42's hold and D46's condition still wait on Q14.

Checked against earlier answers: D6 (G6) keeps the checkout and its charges as they are through the season freeze; the payout run sits outside them. D42 (G43) and D46 (G47) wait on Q14, as before. DEC-007 keeps its checkout decision as it is. No clash. Sam Rivera's answer to S4-54 corrects the grill record's summary of the recommended answer, which said the payout change "keeps to D6".

## G53

Lens: states and timing, rule 15 and D36.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Qualification row: "A guiding award that lets a guide lead a given activity, such as a mountain guide or sea kayak leader award. Checked with insurance at sign-up and every year.".

The gap. Rule 15 checks a guide when the office names them. A pilot outfitter account will already have departures naming guides when the check starts on it, and no rule says what happens to a name rule 15 would now refuse, for a mismatch, no record or an award that expires first.

**Question.** What happens to departures that already name a guide when rule 15 starts on a pilot outfitter account?

| Option | What it means | What it gives up |
|---|---|---|
| A | The check runs once over them at the start, and closes any that fail until the office names another guide, as rule 11 does | A build step, and closures on the first day that offices did not expect |
| B (recommended) | Sam Rivera's read of the sign-up records under Q11 lists them, and the office names another guide on any that fail before the account joins the pilot (D36). No build | A hand step for each pilot account before it joins |
| C | Leave them: rule 15 applies from the next naming | A departure can run with a guide rule 15 would refuse |

**Why the recommended answer.** D36 already holds each outfitter account out until Q11 is read, and only two accounts join the pilot. A list read once with the records does what A builds, at no build cost.

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-15/sam-review.md`:

> B. My read of the sign-up records under Q11 lists every departure on the two pilot outfitter accounts that already names a guide. The office names another guide on any that fail. An account with a failing name left on it does not join the pilot (D36). No build.

Outcome: taken (B was the recommended answer). Decision: PRD-001 D36, with Order 4 and Q11.

Checked against earlier answers: D36 (G36) holds outfitter accounts out of the pilot until rule 15's check can run; the answer adds what happens to names already on them, with no build. D8's latest pilot start stands. No clash.

## G54

Lens: edges, rule 15 and D41.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Qualification row: "A guiding award that lets a guide lead a given activity, such as a mountain guide or sea kayak leader award. Checked with insurance at sign-up and every year.".

The gap. D41 refuses an edit to a trip's activity "while any of its departures names a guide". A trip's past departures keep the guide who led them, so read as written, no trip that has ever run could have its activity changed.

**Question.** Does D41 count departures that have ended?

| Option | What it means | What it gives up |
|---|---|---|
| A (recommended) | No: only departures that have not yet ended | A trip changed after its last departure ends keeps its past departures under the old activity |
| B | Yes: any departure, ended or not | A trip that has run can never change its activity; the office makes a new trip |
| C | Leave it as written | Two builds read it two ways |

**Why the recommended answer.** The safety reason is that a guide could lead an activity rule 15 never checked; a departure that has ended can lead nothing. A keeps the reason and the scope.

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-15/sam-review.md`:

> A. Only departures that have not yet ended. A departure that has ended can lead nobody, so the safety reason holds. D41, rule 15, DEC-041 and the D41 quote in STORY-013 take "that has not ended".

Outcome: taken. Decision: PRD-001 D41, with rule 15; the D41 quote in STORY-013 changes to match.

Checked against earlier answers: D41 (G41) refused the edit while any departure names a guide; the answer narrows it to departures that have not ended, for the same safety reason. The refusal words stay true when they show. No clash.

## G55

Lens: who and where, rule 17 and D44.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

The gap. D44 has support tell "any booked traveller the office has not reached" before the first balance falls due. No rule says how support knows which travellers the office has told.

**Question.** How does support know which booked travellers the office has told?

| Option | What it means | What it gives up |
|---|---|---|
| A (recommended) | The office marks each booking as told on its list, and support reads the list three working days before the first balance (D43's alert) | One mark per booking, set by hand |
| B | Support tells every booked traveller, whatever the office has done | Travellers may hear twice |
| C | Support asks the office | A call for each departure, and an answer from memory |

**Why the recommended answer.** The list already carries the bookings and their balance dates (D44), and support already reads it at D43's alert. One mark makes the hand-off visible at no cost beyond a field.

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-15/sam-review.md`:

> A. The office marks each booking as told on its list, and support reads the list at D43's alert. Support reads a booking with no mark as not told, and tells that traveller. It is one field on Waypoint's own list, not the outfitter's booking system.

Outcome: taken. Decision: PRD-001 D44, with rule 17.

Checked against earlier answers: D43 (G44) alerts support three working days before a balance date; support reads the told mark at that alert. D35 (G35) put a mark on the same list. DEC-002 criterion 4: the answer says the mark is one field on Waypoint's own list, not the outfitter's booking system. No clash.

## G56

Lens: money, rule 17 and D45, proposed by Sam Rivera as GS4-17.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."; and the glossary's Weather cancellation row: "A guide cancelling for weather, conditions or safety, up to the start time. The traveller gets a full refund of what they paid Waypoint.".

The gap. Sam Rivera's words: "when the office names a new guide on a departure with bookings, may a booked traveller cancel for a full refund within a set time after being told? They chose the first guide, and GS4-13 covers only cancelling before a guide is named. It touches R39 and R40."

**Question.** Once the office names a new guide on a departure with bookings, may a booked traveller cancel for a full refund within a set time of being told?

| Option | What it means | What it gives up |
|---|---|---|
| A (recommended) | Yes, within seven days of being told of the new guide, or before the balance falls due if that is sooner; through support's guidance in the pilot, and the refund logic after it, as D45 | Refunds in full a booking the trip's policy refunds in part, for a week after each new naming |
| B | Yes, at any time before the departure starts | A traveller can hold the choice open until the last day, and the departure's numbers stay unknown |
| C | No: once a guide is named, the trip's cancellation policy applies | A traveller who chose a guide loses money if they do not want the new one |

**Why the recommended answer.** Your own reason holds: they chose the first guide. A set window tells support and the traveller when the right ends, and tying it to the balance date stops the balance being taken while the traveller is still deciding. Seven days is a suggestion; the number is yours.

**Answer, Sam Rivera, 2026-12-21,** word for word from `factory/runs/RUN-2026-12-21-15/sam-review.md`:

> My own answer. Yes: a full refund on request within seven days of being told of the new guide. It is not cut short by the balance date, because a traveller told two days before the balance still deserves the week. A balance that support held or refunded under D43 is not charged again until that week ends or the traveller says they are going, so D43's "once a guide is named" changes to match. If a balance falls due and is charged inside the week, a cancellation in the week refunds it too. During the pilot this is support's guidance; after it, the refund logic, as D45.

Outcome: adapted: Sam Rivera's own answer, which takes A's seven days and does not cut the week short at the balance date. Decision: PRD-001 D49, new, a root decision (DEC-047); D43's charge again waits for the week.

Checked against earlier answers: D45 (G46) refunds in full a traveller who cancels before a guide is named; D49 covers the week after. D43 (G44) charged a held balance again once a guide is named; the answer changes that to match, in its own words. The Weather cancellation row refunds in full up to the start time; the fourth pass's call that ends the week at the departure's start follows it. No clash.

---

## Gap lens walk of what G50 to G56's answers add

### Fourth pass: G50 to G56 as answered

| Rule or decision | Settled, and where | Not settled by any source |
|---|---|---|
| Rules 11 and 17, the list's order (D38, D44; G50) | States and timing: each row shows its deadline, a hold's end (D38) or a balance date (D43) | Nothing |
| Rule 11 and DEC-020 call 18 (D41; G51) | Knock-on effects: call 33 still holds; STORY-013 AC5 and E8 changed with S4-52 | Nothing |
| D6, D42 and D46 (G52) | Who and where: the engineering lead, through Q14 | Nothing beyond Q14 |
| Order 4 and Q11 (D36; G53) | Who and where: Sam Rivera's read lists the names; the office names another guide on any that fail. States and timing: by 2027-02-26, with Q11 | Nothing |
| Rule 15 (D41; G54) | Refusals: the refusal words still hold when they show | Nothing |
| Rule 17, the told mark (D44; G55) | Who and where: the office marks each booking, and support reads the list at D43's alert | States and timing: when D49's week starts, and how support knows it. Settled by a call made for Sam Rivera: the office marks a booking as told, with the date, each time it tells the traveller, the week runs from that date, and a mark older than the naming reads as not told |
| Rule 17, the week after a new guide (D49; G56) | Money: a full refund of what the traveller paid Waypoint, as D45, and a balance charged inside the week is refunded too. Who and where: support in the pilot, the refund logic after it | Edges: a departure that starts within seven days of the telling. Settled by a call made for Sam Rivera: the week ends at the departure's start if that comes sooner, as a weather cancellation's refund runs up to the start time |

Both calls are put to Sam Rivera in `sam-round-2.md` to keep or veto, and are drafted as made.

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-21-15/sam-review-2.md`, part 4:

> D49's week runs from the date on the office's told mark: Keep. The mark is the one record of telling I chose at G55, and a date makes it one field, still on Waypoint's own list. A booking nobody has told of the new guide has not started its week, so that traveller keeps the right to cancel in full. That is the side I want the gap to fall on.
>
> D49's week ends at the departure's start if that comes before the seventh day: Keep. Once a trip has started there is nothing left to cancel, and the Weather cancellation row runs its full refund "up to the start time". My change to S4-57 makes rule 17's charge follow this end too.

Outcome: both calls kept. Sam Rivera's change to S4-57 makes rule 17's charge again wait for "that traveller's week to cancel", so D43 and rule 17 say the same.

### Fifth pass

The two calls were walked as they read. Each settles inside rule 17 and adds no clause another lens reaches. The pass added nothing.
