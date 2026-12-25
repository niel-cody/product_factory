---
id: RUN-2026-12-20-25-transcript
type: run
title: PRD-001 grill session 2, transcript
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, RISK-001, DEC-020]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, models/MOD-001-departure-availability.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-020-prd-001-story-rulings.md, factory/runs/RUN-2026-12-20-25/questions.md, factory/runs/RUN-2026-12-20-25/questions-2.md]
updated: 2026-12-21
graded: none
light: amber
---

# PRD-001 grill session 2, transcript

Grill session 2 goes on from session 1 (G1 to G17, in `factory/runs/RUN-2026-12-20-6/grill-transcript.md` and `factory/runs/RUN-2026-12-20-7/grill-transcript.md`). G numbers carry on from G18.

The person asked: "Grill PRD-001 on what the domain model and the risk register raised, so the model can close."

Mode: PRD. Subject: PRD-001 at approved, graded pass, and the twelve calls MOD-001 and RISK-001 left for Sam Rivera: MOD-001 reconciliation rows R1 to R9 and RISK-001 R1 to R3. The subject, what the sources settle, and the branch map are in `questions.md`, word for word as Sam Rivera read them. Sam Rivera answered G18 to G29 together, then G30 to G32, which `questions-2.md` asked after the G26 answer. Each answer is a choice only: Sam Rivera says yes to text only after seeing it before and after in `outputs.md`.

Each turn below is copied word for word from the question file, up to its drafts, which are superseded by `outputs.md`. Then the answer, word for word, the outcome, and the checks made against earlier answers and floors.

---

## G18

**Safety · RISK R2 · who may change it, row 9; rule 11** (branch 1 of 12)

DEC-002 criterion 4: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."
Strategy, Constraints: "Safety. We check each guide's qualification and insurance at sign-up and every year. That check stays, whatever we change about listing [A]."
Strategy, What we will not do: "Sell insurance or take on the safety call for a guide. The guide decides whether a trip runs."
PRD-001 D15: "The outfitter account, by whoever holds its login, changes the guide named on a departure; a guide on the account who tries is refused."

When a guide leaves, their departures close until the office names another (rule 11), and the two-day reminder presses it to. Nothing checks the new guide's qualification covers the trip's activity. When the office names a guide, does Waypoint check?

A. Check, and refuse a mismatch with the reason; the departure stays as it was.
B. Check and warn; the office can confirm and name the guide anyway.
C. No check: accept the risk in your name, dated, and read how often offices reassign in the pilot.

Recommended: A. Travellers on a glacier with a guide not qualified for it can be hurt [I], and rule 11 adds the pressure to name someone fast [I]. It extends the check the strategy keeps at sign-up to the moment of naming; it does not decide whether a trip runs, so the guide keeps the safety call [I]. Trade-off: it covers every naming, not only after a leaving, so it reaches a step calendar sync did not change; and it assumes Waypoint's records hold which activities each guide's qualification covers [A].
Your call, or give me your own answer.

Root decision if answered: yes, a rule about safety (DEC-021).

**Answer, Sam Rivera, 2026-12-21:** "A, refuse it. One thing: I don't know that our sign-up records say which activities each qualification covers. Make that an open question, mine, answered from the sign-up records before the pilot starts. If the records don't hold it, the check can't run and we come back to this."

Outcome: adapted: A, with a new open question, Q11, owned by Sam Rivera and answered from the sign-up records before the pilot starts; if the records do not hold it, D18 comes back to Sam Rivera. Decision: PRD-001 D18, root: DEC-021; Q11.

Checked against earlier answers: D15 gives the naming to the office, and this adds a condition to it, with no clash. Criterion 4: nothing new is read from a feed, no booking system is added, and the booking and payment flow is untouched. G30 to G32 do not touch it.

---

## G19

**Personal data · RISK R1 · Scope, Connect a feed; who may change it** (branch 2 of 12)

DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand"
DEC-002-C7: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times"
DEC-002 criterion 4: as shown at G18.
Strategy, Constraints: "Calendar data. Reading a guide's calendar means holding data about their other clients. We only read busy and free times, never event titles or attendees [A]."

Waypoint keeps the feed link to read it again, and nothing says who may see it or how it is kept. Whoever holds the link can open the whole calendar, other clients' names included [A]. How is it kept?

A. As a secret: stored encrypted, never shown in full once saved, to the guide, the office or support, and never written to a log or error record.
B. As A, but the person who pasted it may see it in full again.
C. No rule: accept the risk in your name until the adviser (Q2) and the estimate (Q3) say what a link carries.

Recommended: A. Rule 1 keeps titles and attendees out of what Waypoint stores, but a loose link hands them to anyone who reaches it, which undoes rule 1 [I]. B leaves the full link one stolen login away [I]. Trade-off: to change a link, the guide removes the feed and pastes it again; the build gains a storage and display rule.
Your call, or give me your own answer.

Root decision if answered: yes, a rule about personal data that touches C1 (DEC-022).

**Answer, Sam Rivera, 2026-12-21:** "A. Nobody needs the link once it's saved."

Outcome: taken. Decision: PRD-001 D19, root: DEC-022.

Checked: keeps DEC-002-C1 and rule 1, and adds no question to Q2. Rule 7 removes a feed, so the lens walk adds that the link is deleted then.

---

## G20

**Rule 2 · States and timing · MOD R8** (branch 3 of 12)

DEC-002-C1: as shown at G19.
PRD-001 D1: "A departure runs from its start time for the trip's length; a multi-day departure runs to the end of its last date."
PRD-001 rule 2, first sentence: "A busy time on a solo guide's feed closes a departure if and only if their times overlap."

A departure 09:00 to 13:00 with a busy time held 13:30 to 14:00 is open. The guide moves the start to 10:00, so they now overlap. Nothing says when overlap is judged again after an edit. When?

A. At once on the edit, against the busy times already held, to close it and to lift a close it no longer overlaps; nothing new is read.
B. At the next read.
C. Closed on the edit until the next read judges it.

Recommended: A. Rule 2's "if and only if" holds at every moment only if overlap is judged when either side changes, and the busy times are already held [I]. Under B, a seat can sell in between on a departure a busy time overlaps (one seat in the model's walk). Trade-off: an edit can close a departure at once, and on a pilot guide that close counts in rule 14 like any other.
Your call, or give me your own answer.

Root decision if answered: yes; it sets when rule 2's overlap holds, which D1, D11 and D17 and the office's choice rest on (DEC-023).

**Answer, Sam Rivera, 2026-12-21:** "A."

Outcome: taken. Decision: PRD-001 D20, root: DEC-023.

Checked: under G26 B an edit that closes a departure takes it from open to closed, so it counts once, as any read's close does.

---

## G21

**Rules 4 and 11 · Knock-on effects · MOD R3** (branch 4 of 12)

DEC-002 criterion 4: as shown at G18.
PRD-001 D6: "A checkout already started when a read closes the departure completes; the departure closes to new checkouts and the clash goes to the guide under rule 4."
PRD-001 Risks, Money: "The pilot leaves the payment flow as it is, in the season freeze and after it (PRD-001 D6)."
Glossary, Hold: "A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone."

A read, or a guide's leaving, closes a departure with a seat held for a traveller. Rules 4 and 11 name no held seat. Can it still be paid for, and who is told?

A. Payment completes, as D6, and shows as a clash.
B. Refused as a new booking; the held seat shows as a clash at the close, to the guide and, on an outfitter account, the office (the office alone after a leaving).
C. Refused, and nobody told.

Recommended: B. A closed departure already refuses a new checkout (STORY-015 AC3), so B adds only a notice and leaves the payment flow as D6 keeps it; A would start a checkout on a closed departure, a change to the booking flow, and sells a seat after the close [I]. C lets the guide's promise lapse unseen. Trade-off: the traveller is refused and the guide must tell them; rules 4 and 11 and four stories change.
Your call, or give me your own answer.

Root decision if answered: yes, money, and it touches criterion 4 and D6 (DEC-024).

**Answer, Sam Rivera, 2026-12-21:** "B. The guide tells the traveller; that's their relationship, not ours."

Outcome: adapted: B, and Waypoint tells the traveller nothing; the guide does. Decision: PRD-001 D21, root: DEC-024.

Checked: criterion 4 holds, because a closed departure already refuses a new checkout (STORY-015 AC3), so the payment flow is unchanged. D6 holds for a checkout already started. No count changes.

---

## G22

**Rule 11 · States and timing · MOD R4** (branch 5 of 12)

PRD-001 D6: as shown at G21.
DEC-002 criterion 4: as shown at G18.
PRD-001 D12: "A departure that still names a guide who has left an outfitter account closes to new bookings until the office names another guide; the office's list shows it as closed for that reason, and the reminder after two working days covers it."

A traveller starts a checkout at 10:59; at 11:00 the office records that the departure's guide has left, and rule 11 closes it. D6 speaks only of a read's close. Does the checkout complete?

A. It completes, as D6; the booking stands on a departure the office's list already shows as closed for that reason.
B. It is stopped.
C. It completes, and the office gets a new clash notice.

Recommended: A. D6's reason reaches this close: stopping a checkout part way changes the payment flow, which PRD-001 leaves as it is [E: decisions/DEC-007-checkout-under-way-completes.md]. C adds a message the office's list already covers [I]. Trade-off: that checkout's seats sell on a departure with no guide (two in the model's walk) until the office names one.
Your call, or give me your own answer.

Root decision if answered: yes, money, and it widens D6 (DEC-025).

**Answer, Sam Rivera, 2026-12-21:** "A."

Outcome: taken. Decision: PRD-001 D22, root: DEC-025.

Checked: joins rule 11's sentence with G21's answer; no count changes.

---

## G23

**Rule 2, D17 · Edges · RISK R3** (branch 6 of 12)

DEC-002-C1: as shown at G19.
PRD-001 D17: "A busy time with no time zone of its own is read in the departure's local time, as an all-day time is; a departure's local time is the time zone of its meeting point."
DEC-019, the option turned down: "Read in the guide's account time zone" gives up "Wrong for a departure kept in another zone".

A guide whose calendar writes times with no zone, in a zone other than the departure's, gets the wrong hours closed and the real ones left open, and nothing tells them which zone was used. Which control?

A. The register's: show the zone, and let the guide set a zone for each feed; a feed with one set no longer follows D17.
B. Show only: a feed whose read found zone-less times says they are read in each departure's local time; D17 stands. If the estimate (Q3) finds such times common, the setting comes back to you.
C. No control: accept the risk in your name until Q3 reads the feed formats, by 2027-03-05.

Recommended: B. The harm comes from the guide not knowing which zone was used, and one line removes that [I]. A adds a per-feed setting that overrides D17, so one zone-less time reads one way on one feed and another way on the next, and support sees neither [I]; no file shows zone-less times are common [I]. Trade-off: a guide whose calendar cannot add a zone closes the right hours by hand.
Your call, or give me your own answer.

Root decision if answered: yes; it settles a high-impact risk and rests on D17 (DEC-026).

**Answer, Sam Rivera, 2026-12-21:** "B. If Q3 says zone-less times are common, bring the setting back to me."

Outcome: taken: option B already brings the setting back if Q3 finds such times common; Q3 now counts them. Decision: PRD-001 D23, root: DEC-026.

Checked: D17 stands; DEC-019 is not superseded.

---

## G24

**Rule 1 · Edges · MOD R7** (branch 7 of 12)

DEC-002-C1: as shown at G19.
DEC-002-C7: as shown at G19.
PRD-001 rule 1, word for word: "1. Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports."

One all-day time on 13 March covers different moments for a Paris and an Auckland departure, so to apply D11 and D17 the read must keep whether a start is a moment, a clock time with no zone, or a date. Does rule 1's "start and end" include that form?

A. Yes, recorded as a decision only; rule 1's words stay.
B. Yes, and rule 1 says so in a new second sentence; its first sentence stays word for word.
C. Leave it.

Recommended: B. A tester reads rule 1 alone, and D11 and D17 cannot work without the form [I]. The model chose A to spare a fresh grade, which PRD-001 now needs anyway. A new second sentence keeps STORY-001 AC4's quote of the first sentence word for word. Trade-off: rule 1 grows a sentence, and changes again if the adviser (Q2) reads a time zone as a location.
Your call, or give me your own answer.

Root decision if answered: yes, personal data, and it touches C1 (DEC-027).

**Answer, Sam Rivera, 2026-12-21:** "B."

Outcome: taken. Decision: PRD-001 D24, root: DEC-027.

Checked: G23 B keeps a zone-less time as a clock time, so B's second sentence names that form. After G31 B, rule 1's opening clause also needs the closure marks; that is drafted as its own item in outputs.md, with the reason, because B said the first sentence stays word for word.

---

## G25

**Rule 3, who may change it, row 3 · Who and where · MOD R6** (branch 8 of 12)

DEC-002-C1: as shown at G19.
Sam Rivera's ruling, quoted in PRD-001: "Rule 5 wins. While the feed reads busy, nobody reopens the departure, the office included. Give the office its own words saying why and what to do: ask the guide to clear the busy time in their calendar. Rework it."
PRD-001 rule 3, last sentence: "The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5)."

A busy time has closed an outfitter departure, and the office sets it to "keep open". Rule 5 keeps it closed. Is that choice kept for the next busy time?

A. Kept, silently.
B. Refused; the choice stays as it was, as for a guide who tries.
C. Kept, and the office is told it applies from the next busy time.

Recommended: C. An office that sets "keep open" on a closed departure has usually found a shared departure it missed (RISK-001 R14), so B loses what it meant [I]; A stores a choice the office was not told about, the hidden state testers trip on [I]. Trade-off: one new line on the office's screen, and rule 3, row 3 and STORY-010 AC6 change.
Your call, or give me your own answer.

Root decision if answered: yes; it settles the office's per-departure choice, which C1 sets (DEC-028).

**Answer, Sam Rivera, 2026-12-21:** "C."

Outcome: taken. Decision: PRD-001 D25, root: DEC-028.

Checked: rule 5 still wins while the feed reads busy; the choice applies from the next busy time.

---

## G26

**Rule 14 · Edges · MOD R9** (branch 9 of 12)

PRD-001 D7: "Busy and tentative times close a departure, all-day ones included; times that only touch do not overlap."
DEC-002-C7: as shown at G19.
PRD-001 rule 14, first sentence: "During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a busy time closes a departure; and the closures from tentative times that never firmed up."

One read brings a tentative time and a busy time, both over the same two departures. Is that four closures in the first count, one per busy time on each departure, or two, one per departure going from open to closed?

A. Four: one per busy time on each departure; rule 14's words stay.
B. Two: one per departure going from open to closed; rule 14's first sentence changes.
C. Leave it.

Recommended: A. Rule 14 already counts "one each time a busy time closes a departure", rule 2 closes per busy time, and A needs no record of which time came first in a read [I]. C leaves two builds computing different shares against D7's one in ten. Trade-off: a guide with a standing busy time adds a closure with every tentative time on top of it, which lowers the share.
Your call, or give me your own answer.

Root decision if answered: yes; G27 rests on it, and D7's one-in-ten trigger is read on it (DEC-029).

**Answer, Sam Rivera, 2026-12-21:** "B, not A. The one-in-ten share is about departures we close that didn't need closing. Count a departure once when it goes from open to closed. A standing busy time shouldn't pull the share down every time a tentative one lands on top of it."

Outcome: overruled: B, not the recommended A. Decision: PRD-001 D26, root: DEC-029.

Checked against every earlier answer, as the engine's rule 8 sets: it clashes with DEC-020 call 28 (G30), leaves the second count without a meaning (G31), and may change G27 (G32). Those were asked in `questions-2.md` before anything was written up.

---

## G27

**Rule 14 · States and timing · MOD R5** (branch 10 of 12)

PRD-001 D7: as shown at G26; DEC-008 adds: "The pilot counts closures from tentative times that never firmed up, and above one in ten rule 2 is looked at again."
PRD-001 rule 14, third sentence: "When a read that works finds a time still marked tentative gone from the feed or shown free, whichever comes first, the second count goes up by the closures it made; that is the read at which rule 5 stops holding it as busy."
PRD-001 rule 1, first sentence: as shown at G24.

A tentative time firms up, is later marked tentative again, then goes. Rule 14's trigger adds its closures to the second count; the count's name, "never firmed up", does not. Does it count?

A. Yes, by the trigger; the decision reads "never firmed up" as "still tentative when it left", and the Goals note says so.
B. No; rule 14 adds "and never firmed up".
C. A firmed-up time stays busy for good and ignores later marks.

Recommended: A. Waypoint keeps only the mark the feed gives now (rule 1), so B needs a record that a time once firmed up, which rule 1 does not allow, and C stops following the feed [I]. Under A, the mark that last held the departure came to nothing, which is what D7 asks [I]. Trade-off: the share can read a little high, as it already does for a time that moves.
Your call, or give me your own answer.

Root decision if answered: no. It reads one sentence of rule 14 and rests on G26; it adds no field and moves no target, so it lives in PRD-001's Decisions section alone.

**Answer, Sam Rivera, 2026-12-21:** "A, under whatever G26 now means. If my G26 answer changes this one, ask me again."

Outcome: adapted: A on a condition; G26 B changed its case, so it was asked again at G32. Decision: PRD-001 D27, not root.

Checked: the case changes under G31 B, so the condition applies.

---

## G28

**Rule 4, Dependencies · words and measure · MOD R2** (branch 11 of 12)

DEC-002-C9: "In the pilot, record where the other sale was made for every double-booking among pilot guides, so a miss on the stop signal can be told apart from a read that works on the reach it has"
PRD-001 D6, who and when: "Mid-checkout clashes are counted in support's pilot record, to show how often the window bites."
Glossary, Double-booking, also heard: "clash, overbooking".

Rule 4 calls any booking on a departure a busy time overlaps a clash (and, after G21, a held seat); the glossary hears "clash" for a double-booking. Support's record holds only double-bookings, so D6's count misses mid-checkout clashes a guide settles without cancelling. Which?

A. Clash is rule 4's meaning; the glossary gains a Clash row; D6's count stays support's record.
B. As A, and Waypoint's booking records also count every checkout that completed after a read closed its departure.
C. Leave it.

Recommended: B. DEC-007 and RISK-001 R4 are both read back on how often the window bites, and under A that count holds only the clashes that became double-bookings [I]. The model chose A to spare a fresh grade, which PRD-001 now needs anyway. Trade-off: it assumes booking records keep when a read closed each departure [A].
Your call, or give me your own answer.

Root decision if answered: yes under B, as it changes the measure DEC-007 is read back on (DEC-030); no under A.

**Answer, Sam Rivera, 2026-12-21:** "B."

Outcome: taken. Decision: PRD-001 D28, root: DEC-030.

Checked: the Clash row reads "A booking or a held seat", as G21 B adds held seats to a clash.

---

## G29

**Rule 7 · words · MOD R1** (branch 12 of 12)

DEC-020 call 2, Sam Rivera's answer: "Yes, as you recommend: each close lifts only by its own route, and Rule 5's words show while the time is busy."
Glossary, Block: "A date or time a guide marks as unavailable in the guide calendar."
Glossary, Calendar sync: "Waypoint reading a guide's external calendar and blocking the busy times, without the guide copying them. Not built."

Rule 7 says removing a feed "lifts its blocks"; the glossary's block is a guide's own mark. A reader may think removing a feed lifts a hand close, which call 2 rules out. Which words stand?

A. The glossary's Block gains the feed's close as a second sense; PRD-001 and the stories stay.
B. Rule 7 and the Scope lines say "closes" and "busy times kept".
C. Leave both.

Recommended: A. The glossary's own Calendar sync entry already speaks of blocking busy times, and STORY-011 AC7 and STORY-013 AC1 quote "the blocks lift", so B would reach into approved stories [I]. Trade-off: block carries two senses, told apart by which route lifts each; and after G21, "held" names both a held seat and busy times held, told apart by the noun.
Your call, or give me your own answer.

Root decision if answered: no; words only, no rule's result changes.

**Answer, Sam Rivera, 2026-12-21:** "A."

Outcome: taken. Decision: PRD-001 D29, not root.

Checked: words only; no rule's result changes.

---

## After G26: why there were more questions

From `questions-2.md`, word for word:

Sam Rivera answered G26 with B, not the recommended A: "B, not A. The one-in-ten share is about departures we close that didn't need closing. Count a departure once when it goes from open to closed. A standing busy time shouldn't pull the share down every time a tentative one lands on top of it." [E: Sam Rivera, 2026-12-21]

Checked against every earlier answer and decision, as the engine's rule 8 sets, that answer raises three questions, and they come before anything is written up.

1. **It clashes with an earlier decision.** DEC-020 call 28 counts a moved tentative time again. Under G26 B, a time that moves but stays over the departure it closed never takes that departure from open to closed. The clash is the next question: G30.
2. **It leaves the second count without a meaning.** Rule 14's second count adds "the closures it made" when a tentative time goes. Under G26 B a closure belongs to a departure, not to a time. So when a tentative time and a busy time close one departure in the same read, and the tentative time later goes while the busy time stays, the rule has no answer. That is G31, the case the coordinator asked to settle.
3. **It may change G27.** Sam Rivera answered G27: "A, under whatever G26 now means. If my G26 answer changes this one, ask me again." [E: Sam Rivera, 2026-12-21] Under the answer recommended at G31, G27's case changes. That is G32, asked after G31 because it rests on it.

Answers G18 to G25, G28 and G29 raise no clash with each other or with D1 to D17. Two checks were made:
- G20's close on an edit takes a departure from open to closed, so under G26 B it counts once, as any read's close does.
- G21's held seat and G22's checkout change no count.

Numbers carry on: G30 to G32. In answer order, the PRD entries are D18 to D32, with D26 from G26. The drafts below use D30, D31 and D32 for G30 to G32.

---

## G30

**Rule 14 · States and timing · the clash with DEC-020 call 28** (branch 13 of 15)

PRD-001 D7: "Busy and tentative times close a departure, all-day ones included; times that only touch do not overlap."
DEC-002-C7: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times"
DEC-020 call 28, Sam Rivera's answer: "Yes, a moved tentative time that closes a departure counts again." [E: Sam Rivera, 2026-12-20]
Your G26 answer: "Count a departure once when it goes from open to closed."

STORY-019 E7 shows the case. A tentative time 10:00 to 11:00 closed a 09:00 to 13:00 departure. It then moves to 10:30 to 11:30, which still overlaps that departure. The departure never reopens. Call 28 counts it again, but your G26 answer does not. Which stands?

A. G26 stands. A time that moves but stays over a departure it closed starts no new closure. Call 28 still holds where the moved time lands on a departure that was open.
B. Call 28 stands as an exception. A moved tentative time counts again, even where the departure stays closed.

Recommended: A. It is your G26 reason: a hold that shifts by half an hour is the same hold, and counting it again pulls the share the way you said it should not. B puts back the per-time count that G26 B removed. Trade-off: STORY-019 E7, and the Goals note that "a time that moves as it firms up counts the same way", both change.
Your call, or give me your own answer.

Root decision if answered: yes. It supersedes a call in DEC-020, part of the story rulings the stories rest on.

**Answer, Sam Rivera, 2026-12-21:** "A. A hold that shifts half an hour is the same hold."

Outcome: taken. Decision: PRD-001 D30, root: DEC-031.

Checked: narrows DEC-020 call 28, which keeps its place where a moved time closes a departure that was open.

---

## G31

**Rule 14 · States and timing · the second count under G26 B** (branch 14 of 15)

PRD-001 D7: as shown at G30. DEC-008 adds: "The pilot counts closures from tentative times that never firmed up, and above one in ten rule 2 is looked at again."
DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand"
DEC-002-C7: as shown at G30.
PRD-001 rule 1, first sentence: "1. Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative."

One read brings a tentative time and a busy time over one departure. Under G26 B that is one closure. Later the tentative time goes and the busy time stays. When does a closure go in the second count, as one a departure did not need?

A. When the last busy time holding the closure goes while still marked tentative. No new field. In this case: no count when the tentative time goes, and none when the busy time goes later.
B. When the closure ends, if no busy time that was not tentative, or that firmed up, held it at any point. Each closure keeps one mark, with no time, until it ends.
C. As rule 14 reads now: whenever a tentative time goes, the closures it made count, even if another busy time still holds the departure.

Recommended: B. It is your reason word for word: a closure a firm busy time held was needed, whichever time went last [I]. A counts a closure as needless when a firm busy time went first and a tentative one last. C can push the second count past the first (MOD-001 INV-10), because under G26 B one closure can see several tentative times come and go. Trade-off: one mark per open closure, pilot guides only, deleted when the closure ends. It is new pilot data, for the adviser (Q2).
Your call, or give me your own answer.

Root decision if answered: yes. G32 rests on it, it is personal data kept under rule 14, and D7's one-in-ten trigger is read on it.

**Answer, Sam Rivera, 2026-12-21:** "B. The mark is fine for the pilot, as long as the adviser sees it in Q2 and it goes with the counts."

Outcome: taken: both conditions are already in the drafted text, as Q2 names the mark and rule 14 deletes it with the counts. Decision: PRD-001 D31, root: DEC-032.

Checked: no second count can now pass the first, since each closure is counted at most once in each.

---

## G32

**Rule 14 · States and timing · G27 asked again** (branch 15 of 15)

Your G27 answer: "A, under whatever G26 now means. If my G26 answer changes this one, ask me again."
DEC-008: "The pilot counts closures from tentative times that never firmed up, and above one in ten rule 2 is looked at again."

G27's case is a tentative time that firms up, is marked tentative again, then goes. Under G31 B, firming up sets the closure's mark, so it is not counted. That reverses your G27 A. Which stands?

A. Not counted: the closure was held by a time that firmed up, so the departure needed closing. The count's name and its rule now agree.
B. Counted anyway: the mark is cleared when a time is marked tentative again.

Recommended: A. It follows from G31 B and from your G26 reason. B makes the mark mean "firm at the end", which is G31 A by another route. Trade-off: none beyond G31 B's mark. If G31 goes to A, G27's A stands as you gave it, and this question falls away.
Your call, or give me your own answer.

Root decision if answered: no. It reads one case of rule 14 and rests on G31.

**Answer, Sam Rivera, 2026-12-21:** "A."

Outcome: taken. Decision: PRD-001 D32, not root; settles D27.

Checked: follows from G31 B. G27's A no longer stands for this case, as Sam Rivera asked to be asked again.

---

## Gap lens walk of what the answers add

Every rule an answer adds or changes goes through the five lenses: refusals, edges, states and timing, who and where, and knock-on effects. Any rule or clause the walk adds is walked in the next pass, until a pass adds nothing.

### First pass

| Rule or decision | Settled, and where | Not settled by any source |
|---|---|---|
| Rule 15, D18 | Refusals: a mismatch is refused with the office's words (row 9). Who and where: only the office names a guide (D15); a guide who tries is refused (row 9). States and timing: checked when a guide is named, so a closure from a leaving stays until a guide whose qualification fits is named (rule 11). Edges: on a departure naming two guides, each named guide must fit, as rule 15 speaks of any guide named. A solo guide's own trips are untouched: rule 15 is for outfitter accounts. | Knock-on effects: a qualification that lapses after a guide is named. Not changed by calendar sync, so it is left to the yearly check as it runs today; recorded as an assumption, not asked. Whether the check can run at all is Q11. |
| Rule 16, D19 | Edges: a link that cannot be read is refused and nothing is saved (Scope, Connect a feed), so no link is kept. Who and where: the guide, the office and support see only the site the link points to; the new row's draft in `questions.md` said support sees no part of it, which disagreed with rule 16, so the row now gives support the site, as rule 16 does. Knock-on effects: a guide changing a link need not leave a gap, since a guide may connect more than one feed (Scope, Connect a feed) and connect the new link before removing the old. | States and timing: what happens to the link when the feed is removed. Settled from rule 7, which deletes every busy time held from a removed feed: the link is deleted with the feed, added to rule 16. A guide leaving (rule 11) removes the feed, so its link goes too; an untied company feed (rule 12) stays connected, so its link is kept. |
| Rule 2, D20 | Edges: an edit that leaves the times only touching does not overlap (D7). Who and where: who may edit a departure is not changed by PRD-001. Knock-on effects: an edit that closes a pilot guide's departure takes it from open to closed, so it counts once in rule 14 (D26). An edit that lifts a close is not a read, so by rule 14's words it adds nothing to the second count; the closure ends and its mark goes with it. | States and timing: a checkout under way when an edit closes the departure. An edit is a change the guide or the office makes in Waypoint, like a hand close, so it is left to today's behaviour, as MOD-001's walk assumes for a hand close; recorded as an assumption, not asked. |
| Rule 3 and row 3, D25 | Edges: an office that sets "keep open" and then sets it back while the time is still busy leaves the choice as last set. Who and where: a guide who tries is refused (row 3). Knock-on effects: at the next busy time the departure stays open, and a shared departure is kept by hand, as today. | Nothing. |
| Rules 4 and 11, D21 and D22 | States and timing: a hold placed after the close is refused at payment like any new checkout on a closed departure (STORY-015 AC3). Edges: a held seat on a departure with no bookings still shows as a clash (rule 4, "bookings or held seats"); a hold that runs out after the close lapses, as holds do today. Rule 11 takes rule 4's terms by reference. | A held seat on a departure closed by hand: no source names it, and MOD-001's walk leaves a hand close to today's behaviour; recorded as an assumption, not asked. |
| Rule 14, D26 and D30 to D32 | Edges: a firm busy time going first and a tentative time last leaves the closure marked, so not counted (D31). A departure closed by hand, or by a leaving, is not open to new bookings, so a busy time landing on it starts no closure (rule 14, first sentence). A departure that reopens and closes again starts a new closure. A closure ended by removing a feed, a leaving or untying is not counted (fourth sentence). Open follows MOD-001's INV-5: open only when no close holds it. | Nothing. |
| Rule 1, D24 and D31 | Edges: the form of each start and end, and the closure marks, hold no time and no title; rule 1's test is unchanged. | Nothing. |

### Second pass

Rule 16's removal clause and the row's support view were walked again. Removal reaches the link through rule 7, and rules 11 and 12 were checked above; support's view matches rule 16. The pass added nothing.

No question came out of the walk. One gap was settled from a source (rule 7), one draft was corrected (the new row's support view), and three gaps were recorded as assumptions for the grill record.
