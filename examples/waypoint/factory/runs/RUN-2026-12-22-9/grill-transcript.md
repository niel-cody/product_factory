---
id: RUN-2026-12-22-9-transcript
type: run
title: PRD-001 grill session 5, transcript
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, RISK-001, DEC-002, DEC-003, DEC-023, DEC-028, DEC-029, DEC-032, DEC-034, DEC-041, DEC-051, DEC-052]
sources: [factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-8/sam-round-1.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-22-9/sam-review.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 5, transcript

Grill session 5 goes on from session 4 (G56, in `factory/runs/RUN-2026-12-21-15/grill-transcript.md`). G numbers carry on from G57.

Mode: PRD. Subject: PRD-001 at approved, updated 2026-12-22, graded pass. The domain model's walk in RUN-2026-12-22-8 raised five breaks, R10 to R14, in MOD-001. They were put to Sam Rivera in `factory/runs/RUN-2026-12-22-8/sam-round-1.md`, part 2, and answered in `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2, each with two figures and a floor. Sam Rivera sent R10, R11, R12 and R14 to this session, and kept R13 open under PRD-001 Q13.

How they were asked. The four were put in writing, each with a recommended answer and its options, and answered in writing. They are recorded here, not asked again. The DEC-002 floor each touches was not shown beside it then; each turn below shows it word for word, and part 2 of this run's `sam-round-1.md` asks Sam Rivera to confirm each answer stands with it shown.

Each turn copies the question and the recommended answer word for word from the round that put it, the options from MOD-001's row, then the floor, then Sam Rivera's answer, figures and floor word for word, then the outcome and the checks against earlier answers. One gap lens walk over the four answers follows, and raised G61, put below with a recommended answer. A second pass adds nothing. Each change is drafted in `factory/runs/RUN-2026-12-22-9/drafts.md`; nothing is applied until Sam Rivera says yes. G61's answer came in `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2, and its changes are drafted in round 2, `factory/runs/RUN-2026-12-22-9/drafts-2.md`.

---

## G57

MOD-001 R10, from `factory/runs/RUN-2026-12-22-8/sam-round-1.md`, part 2. Lens: states and timing, rules 2 and 6 and D20.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." and DEC-002-C8: "Get an engineering estimate of building and running the read: refresh interval, broken feeds and support load".

It keeps to all three of criterion 4: it reads nothing new, changes no booking or payment step, and holds a close a broken feed made. C8's estimate covers broken feeds, and how long one stays broken is how long this trade lasts.

**Question.** An edit moves a departure clear of a busy time held from a feed that cannot be read. Rule 2 (D20) lifts the close at once; rule 6 keeps everything a broken feed blocked closed until a read works. Which wins? INV-3 row 15 and INV-5 step 20: lifted, 1 seat can sell on a time the broken feed may now hold busy.

Options, from MOD-001's row R10: A: lift at once, as rule 2 and D20; gives up rule 6's guard, so the departure sells on a time the broken feed may now hold busy (INV-3 row 15: 1 seat). B: stay closed until a read works, as rule 6; gives up sales on a departure edited clear of every held busy time, until the feed is fixed. C: lift at once and tell the guide the feed is broken; gives up new words on a screen.

Recommended: B: stay closed until a read works, as rule 6. It is the narrower rule, and keeps D3's and D16's lean that a wrong close costs less than a wrong open. Cost: an edited departure that overlaps nothing stays closed while its feed is broken, and rule 2 gains a line. Confidence in the recommendation: medium (0.5).

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2:

> B: stay closed until a read works, as rule 6

> When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works. A wrong close costs less than a wrong open, and a guide already sees the broken-feed notice and can fix the feed. Rule 2 gains this line.

Sam Rivera's figures: break real, medium (0.6); recommendation holds, medium (0.5). Floor: rule 6 itself; D3 (DEC-004, 0.5) and D16 (DEC-018, 0.4) give the lean only.

Outcome: taken, as recommended. Decision: PRD-001 D50, a root decision (`decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`): it narrows D20 (DEC-023), a root decision others rest on.

Checked against earlier answers: D20 (G20) judges overlap again at once on an edit, to close and to lift; D50 keeps the lift back while the busy time's feed cannot be read, and leaves the close at an edit as it is. Rule 6 and D3 (G3) keep everything a broken feed blocked; D16 (G16) leans to a wrong close. D34 (G34) is about a close, not a lift, so it is untouched. The guide is told of a broken feed already (Scope, When a feed breaks), so D50 adds no words. No clash.

---

## G58

MOD-001 R11, from `factory/runs/RUN-2026-12-22-8/sam-round-1.md`, part 2. Lens: knock-on effects, rule 14 and row 9.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

It keeps to criterion 4: the one mark is the mark rule 14 already keeps on each closure (D31, DEC-032), with no time, so nothing new is held and Q2's brief is as it was.

**Question.** Two pilot guides are named on one outfitter departure and their busy times close it. Whose counts does the one closure join, and does one guide's firm time mark it for the other? INV-10 step 17: counted for each, the summed first count is 2 for one closure.

Options, from MOD-001's row R11: A: the closure joins the first count of each pilot guide whose busy time closed it, with one shared mark; gives up a sum across guides that counts each departure once. B: it joins the counts of the guide who leads it only; gives up the other guide's times, which go uncounted. C: a closure and a mark per guide, judged on that guide's times alone; gives up rule 14's open to new bookings, since the second guide's closure starts on a departure already closed.

Recommended: A: the closure joins the first count of each pilot guide whose time closed it, with one shared mark. Cost: the Goals row's sum across guides counts a two-guide departure twice. Confidence: medium (0.5). The break itself rests on row 9's wording that a departure can name two guides (0.4).

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2:

> A: the closure joins each pilot guide's first count whose time closed it, with one shared mark

> A closure made by two pilot guides' times joins the first count of each guide whose time closed it. It carries one mark, so one guide's firm time marks it for both.

Sam Rivera's figures: break real, low (0.4), on row 9's wording; recommendation holds, medium (0.5). Floor: D26 (DEC-029, 0.5).

Outcome: taken, as recommended. Decision: PRD-001 D51, a root decision (`decisions/DEC-049-two-guides-one-closure-each-count.md`): it reads rule 14's pilot counts, the measure the Goals row and the stop signal rest on, as D26 (DEC-029) and D31 (DEC-032) do.

Checked against earlier answers: D26 (G26) counts a departure once per closure, per guide; D51 says which guides one closure counts for. D31 (G31) keeps one mark on each closure; D51 shares it. D30 (G30) and D32 count late checkouts and firm times, and are untouched. The Goals row sums across guides, so a two-guide closure counts once for each: Sam Rivera said R11 changes no PRD-001 line, so that note waits (part 3 of `sam-round-1.md`). No clash.

---

## G59

MOD-001 R12, from `factory/runs/RUN-2026-12-22-8/sam-round-1.md`, part 2. Lens: safety, rule 11 and D41.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

It keeps to criterion 4: it reads nothing new and changes no booking or payment step; it keeps a close a leaving made.

**Question.** A departure names guides A and B, and A leaves. Does naming B, already named, in A's place lift the leaving close? INV-5 step 17.

Options, from MOD-001's row R12: A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen.

Recommended: A: no. Only a guide not already named on the departure lifts it, as D41 keeps a departure closed while no one is in the leaver's place (RISK-001 R28). Cost: an office whose departure needs one guide must name another or cancel. Confidence: medium (0.6).

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2:

> A: no, only a guide not already named lifts it

> Naming a guide already on the departure in the leaver's place does not lift the close. A group set for two guides must not sell to one (RISK-001 R28). The office names another guide, or cancels.

Sam Rivera's figures: break real, low (0.4), on row 9's wording; recommendation holds, shown medium (0.6); low (0.4) with my MD-19 change. Floor: D41 (DEC-041, 0.4).

Outcome: taken, as recommended. Decision: PRD-001 D52, a root decision (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`): a rule about safety, as D41 (DEC-041) is.

Checked against earlier answers: D41 (G41) lifts a leaving close only when the office names another guide in the leaver's place; D52 reads "another" as a guide not already named on the departure. D15 and D18 (rule 15's check on naming) are untouched: B was checked when first named. D44 keeps the departure on the office's list while it is closed. RISK-001 R28 gains D52 as a control. No clash.

---

## G60

MOD-001 R14, from `factory/runs/RUN-2026-12-22-8/sam-round-1.md`, part 2. Lens: states and timing, rule 3 and row 3.

The floors it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." and DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand".

It keeps to criterion 4: it reads nothing new and closes against busy times already held. It keeps C1: the office still chooses, departure by departure; D53 says only when its choice to close applies.

**Question.** The office switches a departure from keep open to close while a held busy time overlaps it. Does it close at once, or at the next read, as STORY-010 AC8 reads? INV-3 row 16: at the next read, 1 seat can sell in between.

Options, from MOD-001's row R14: A: at once, against the busy times already held, as D20 for an edit; gives up STORY-010 AC8's next read, which changes. B: at the next read, as STORY-010 AC8 reads; gives up the seats that sell in between (INV-3 row 16: 1 seat). C: at once, and the office is told it closed; gives up new words on a screen.

Recommended: A: at once, against the busy times already held, as D20 does for an edit, since nothing new needs reading. Cost: STORY-010 AC8 and E15 gain a line. Confidence: medium (0.6).

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2:

> A: at once, against the busy times already held, as D20

> When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does. STORY-010 AC8 and E15 gain this line.

Sam Rivera's figures: break real, medium (0.6); recommendation holds, shown medium (0.6); medium (0.5) with my MD-19 change. Floor: D20 (DEC-023, 0.5).

Outcome: taken, as recommended. Decision: PRD-001 D53, a root decision (`decisions/DEC-051-switch-to-close-applies-at-once.md`): it touches DEC-002-C1, the office's choice, and widens D20 to a switch.

Checked against earlier answers: D25 (G25) keeps a choice to keep open, set while a busy time holds the departure closed, from the next busy time; D53 is the other way, and closes at once. D20 (G20) judges an edit at once for the same reason. D2 and row 3 give the office the choice. STORY-010 AC8 read "at the next read", which D53 changes for a switch to close over a held busy time. Rule 4's checkout sentence covers a read's close and an edit's, not a switch's: G61 below. No other clash.

---

## Gap lens walk of what G57 to G60 add

First pass, over rules 2, 3, 4, 6, 11 and 14 and D50 to D53, by each lens:

- **States and timing.** D50 and D53 each add a moment a departure changes state. A departure D50 keeps closed opens at the first read that works, if that read finds the busy time clear of it: rules 2 and 6 say so between them, so no question. A switch to close while the feed cannot be read closes against the busy times already held, and D50 does not reach it, since a switch lifts nothing. A checkout under way when a switch to close (D53) closes the departure is not covered: rule 4's last sentence names a read and an edit only. **Raises G61.**
- **Knock-on effects.** A close by D53 joins rule 14's first count like any other closure, by D26; D51's shared mark is the mark D31 keeps, so nothing new is stored. No question.
- **Safety.** D52 keeps a departure closed until a guide new to it is named; it stays on the office's list as closed for the leaving (rule 11, D44), so the office sees why. No question.
- **Money.** D50 and D53 close or hold a departure; neither moves a payment. G61 is the money case, as a checkout completes or not. D52 keeps the leaving's refund and balance rules (D43, D45, D47) as they are.
- **Data.** None of the four reads or keeps anything new: rule 1 and Q2 stand.
- **Words on a screen.** D50 needs no new words, as the guide is already told of a broken feed; D53 tells the office nothing new, which was option C, turned down.

Second pass, over G61's recommended answer: a checkout that completes at a switch's close is a clash under rule 4 and joins D28's count, as D34 has it for an edit, so no new state, count or word follows. Nothing further.

## G61

Raised by the lens walk above. Lens: states and timing, rules 3 and 4, D34 and D53.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

It touches the payment flow line: option C stops a checkout, which D6 and D34 turned down for a read and an edit.

**Question.** When the office switches a departure to close (D53) while a traveller is in checkout, does the checkout complete, and does its booking join D28's count?

Example: the office sets Saturday's departure to close while a traveller is on the payment page, and a held busy time overlaps it. One build takes the deposit, another refuses it.

| Option | What it means |
|---|---|
| Recommended | A. The checkout completes and the booking is a clash under rule 4, as D6 has it for a read and D34 for an edit; a switch's close joins D28's count and Q12. Rule 4's last sentence and D28 gain a few words; no change to the payment flow. |
| B | Leave rule 4 as it reads, and let engineering say what today's build does with Q3. |
| C | Stop the checkout (changes the payment flow, which D6 and D34 turned down). |

Confidence in the recommendation: low (0.4), no higher than DEC-051 (0.4), whose close it follows, though it applies D34's reason (DEC-034).

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2:

> A. It completes, and its booking is a clash under rule 4, as D6 has it for a read and D34 for an edit. It joins D28's count and Q12. Stopping it (C) would change the payment flow, which criterion 4 and D6 and D34 keep. A held seat at a switch's close is already refused: rule 4 refuses payment for a seat held "before the close" wherever rules 2 and 3 close a departure. The round that drafts G61's lines should say so in its D-entry.

Sam Rivera's figure and floor, word for word: Low (0.4), no higher than DEC-051 (0.4), whose close it follows, or DEC-034 (0.4), whose reason it applies. Floor: criterion 4's line that "nothing changes the booking or payment flow between 18 December and 6 January", which A keeps

Outcome: taken, as recommended. Decision: PRD-001 D54, a root decision (`decisions/DEC-052-checkout-completes-at-a-switchs-close.md`): it touches DEC-002 criterion 4's payment flow line and widens D34 to a switch. Its lines are drafted in round 2 (`factory/runs/RUN-2026-12-22-9/drafts-2.md`), and D54 says the held seat at a switch's close is already refused, as Sam Rivera asked.

Checked against earlier answers: D6 (a read) and D34 (an edit) complete a checkout under way at their close for the same reason. D21 refuses a seat held before any close rules 2 and 3 make, and D53's switch is a rule 3 close, so the held seat needs no new line. DEC-030's count takes the switch, as it took an edit at G34. No other clash.

---

## Sam Rivera's other answers in part 2

Word for word from `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2.

**The floors.** Asked whether R10, R11, R12 and R14 stand with their floors shown:

> Yes, each. I read criterion 4, C1 and C8 word for word in the transcript. None of the four reads anything new or changes a booking or payment step. R14 keeps C1: the office still chooses, departure by departure, and D53 says only when a choice to close applies.

**DEC-051's figure.** Asked whether DEC-051 and R14's figure sit at low (0.4) or medium (0.5):

> Low (0.4). DEC-051 rests on DEC-003, which gives the office the choice it switches, as DEC-028 does for keep open. My MD-19 figure capped R14 at DEC-023 and missed DEC-003.

Outcome: G57 to G60 stand with DEC-002's lines shown word for word, and the third call made for Sam Rivera, DEC-051 at low (0.4), is kept.

---

## G62 (grill session 6)

From MOD-001 R13, put to Sam Rivera in round 2 of RUN-2026-12-22-9 (`factory/runs/RUN-2026-12-22-9/sam-round-2.md`), not in session 5, as Sam Rivera asked. Lens: edges, rules 4 and 11, D21 and Q13.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

It touches the payment flow line: A keeps today's flow, where a held seat is paid for within its 48 hours; a no to Q13 would end a hold at its close.

**Question.** The model station's done-when needs every break answered by a decision, and R13 is open under Q13, so the model cannot pass and prd-to-prototype and prd-to-stories wait until 2027-02-26. Decide R13 now, or keep it open?

| Option | What it means |
|---|---|
| Recommended | A. Decide R13 now, yes, at low (0.4), on Sam Rivera's lean, with Q13's answer as its check date: a seat held before a close, still within its 48 hours when the departure opens again or another guide is named, can be paid for, as a new booking on an open departure. |
| B | Keep R13 open and wait for Q13, by 2027-02-26. |

Confidence in the recommendation: low (0.4), no higher than PRD-001 Q13 (0.4), which waits on the terms, or DEC-024 (0.4), whose refusal at the close it ends at a reopen.

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`:

> A

Outcome: taken, as recommended. Decision: PRD-001 D55, a root decision (`decisions/DEC-053-reopened-hold-can-be-paid.md`).

Checked against earlier answers: D21 refuses a held seat while its departure is closed, and D55 leaves that as it is; G42 deferred this branch to Q13 with the lean yes, and Q13 now checks D55. No other clash.

Gap lens walk of D55, over rules 4 and 11 and D21, D38 and D44: a hold paid after a reopen is a new booking on an open departure, so no clash shows and nothing new is stored, and the office's list under rule 11 shows the held seat as a clash only while the departure is closed. Nothing raised by the walk.

Sam Rivera raised G63 on reading it, in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: when a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? Open; it is put to Sam Rivera in the next round, with options and a recommended answer.

---

## G63 (grill session 6)

Raised by Sam Rivera on reading session 6, in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, and put in round 3 (`factory/runs/RUN-2026-12-22-9/sam-round-3.md`). Lens: edges, rules 11 and 17, D44, D49 and D55.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

It touches the booking flow line: showing the new guide inside the checkout would change it; telling at the naming, as D44 does, would not.

**Question.** Under D55, a traveller whose seat was held before a guide's leaving can pay for it once the office names another guide. Is that traveller told of the new guide before paying, and do they get D49's week to cancel?

Part 1, telling:

| Option | What it means |
|---|---|
| Recommended | A. At the naming, the office tells each traveller whose hold still runs, as D44 for a booking, and marks the held seat as told; the mark stays on the booking if they pay. |
| B | Waypoint shows the new guide in the checkout before payment (changes the booking flow). |
| C | No telling beyond D38's refusal. |

Part 2, the week:

| Option | What it means |
|---|---|
| Recommended | A. Yes, seven days from being told or from paying, whichever is later, ending at the start as D49's does. |
| B | Yes, seven days from being told only, as D49 reads for a booking. |
| C | No week: they paid after knowing the new guide. |

Example: told on Monday, the traveller pays on Thursday. Under A the week runs to the next Thursday; under B to the next Monday, four days after paying.

Confidence in the recommendation: low (0.4), no higher than DEC-053 (0.4), DEC-044 (0.4) or DEC-047 (0.4).

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-9/sam-review-3.md`:

> A to both

Outcome: taken, as recommended. Decision: PRD-001 D56, a root decision (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`).

Checked against earlier answers: D44 tells booked travellers and D49 gives them the week; D56 reaches the traveller D55 lets book after the naming, for D49's own reason, "They chose the first guide." D43's hold on a balance waits for the same week. No clash.

Gap lens walk of D56, over rules 11 and 17 and D38, D43, D44 and D49: the told mark now sits on held seats too, and the Dependencies line that names it says so; support's step that reads a mark older than the naming reads a paid hold's mark the same way; the adviser's brief (D47) already covers the booking rules after a leaving. Nothing raised.
