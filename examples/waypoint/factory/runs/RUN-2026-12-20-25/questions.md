---
id: RUN-2026-12-20-25-questions
type: run
title: Grill session 2 questions for PRD-001
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, RISK-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, models/MOD-001-departure-availability.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-014-departed-guide-departures-close.md, decisions/DEC-017-office-names-the-guide.md, decisions/DEC-019-zone-less-busy-times.md, decisions/DEC-020-prd-001-story-rulings.md, context/strategy.md, context/glossary.md, stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-005-show-the-guide-when-each-calendar-was-last-read.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md, stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, factory/runs/RUN-2026-12-20-24/outputs.md, factory/runs/RUN-2026-12-20-22/outputs.md]
updated: 2026-12-21
graded: none
light: amber
---

# Grill session 2 questions for PRD-001

## The subject

PRD mode. The subject is PRD-001 at approved, graded pass, and the twelve calls the model and the register left for Sam Rivera: MOD-001 reconciliation rows R1 to R9, and RISK-001 R1 to R3, the three high-impact risks with no control. To keep the two sets of numbers apart, this file writes them MOD R1 to MOD R9 and RISK R1 to RISK R3. G numbers carry on from session 1: G18 to G29.

## What the sources settle, and what they leave open

Read: PRD-001, its grill record (session 1), MOD-001, RISK-001, DEC-002 (its changes C1 to C9 and criterion 4), DEC-003 to DEC-019, DEC-020's story rulings, the strategy, the glossary and the stories each row names. Reversed decisions first: DEC-010 is superseded by DEC-014, and DEC-020 call 1 was reversed into PRD-001 rule 1; neither is reopened here.

Settled by a source, so not asked: nothing in full. Each of the twelve was checked against the PRD, its decisions and DEC-020; the nearest are MOD R4, where D6's reason reaches a leaving close but its words do not, and MOD R6, where STORY-010 AC8 leans one way but its example sets no busy time over the departure.

Carried, not asked, each already with an owner and a date: PRD-001 Q1, Q2, Q3, Q6, Q7, Q8, Q9 and Q10. RISK-001 R4 to R19 each already have a control or a no-new-control call and an owner and date; they are not asked.

One thing changes the costs the model gave. Its options price "amend the PRD" as giving up a fresh grade, and price a decision with no rule change as free. Grill-me step 7 adds every answer to PRD-001's Decisions section with a change log line, so PRD-001 changes, goes back for a fresh grade and needs Sam Rivera's approval again whichever option is taken. Where a model recommendation rested only on sparing that grade, it is weighed again below: MOD R6, MOD R7 and MOD R2 now recommend another option than the model did, and MOD R5 keeps the model's option for a different reason. RISK R3 recommends a lighter control than the register proposed.

## The branch map, in order

Root first, then worst consequence: safety, personal data, money, then what staff see, then the pilot counts, then words.

| G | Branch | Row | Why here |
|---|---|---|---|
| G18 | Safety · who may change it, row 9 | RISK R2 | People can be hurt; the only high-impact harm here a person, not a feed, causes |
| G19 | Personal data · Scope, Connect a feed | RISK R1 | Other clients' names open to whoever holds the link |
| G20 | Rule 2 · States and timing | MOD R8 | A seat sells on a departure a busy time overlaps, the sale PRD-001 exists to stop; the break is the surest of the nine (0.8) |
| G21 | Rules 4 and 11 · Knock-on effects | MOD R3 | Money and a traveller refused; touches criterion 4 and D6 |
| G22 | Rule 11 · States and timing | MOD R4 | Money; shares rule 11's sentence with G21, so it follows it |
| G23 | Rule 2, D17 · Edges | RISK R3 | Money; the root of G24, because it decides whether a zone-less time stays a clock time |
| G24 | Rule 1 · Edges | MOD R7 | Personal data, what rule 1 keeps; rests on G23 |
| G25 | Rule 3, row 3 · Who and where | MOD R6 | What the office sees and what it set |
| G26 | Rule 14 · Edges | MOD R9 | The pilot counts; the root of G27, because it says what one closure is |
| G27 | Rule 14 · States and timing | MOD R5 | The pilot counts; rests on G26 |
| G28 | Rule 4, Dependencies · words and measure | MOD R2 | Words, and the count DEC-007 is read back on; after G21, which adds held seats to a clash |
| G29 | Rule 7 · words | MOD R1 | Words only |

Numbers in the drafts below are provisional and follow this order: G18 makes PRD-001 D18, G19 D19, and so on to D29; new rules are appended after rule 14, rule 15 first; new story criteria and example rows take the next free number. Each is renumbered in the order the yeses come, if that differs. Root decisions become `decisions/DEC-021` onward.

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

### What A changes

PRD-001 Rules, a new rule appended after rule 14:
```text
15. On an outfitter account, a guide can be named on a departure only if their qualification, as Waypoint checks it at sign-up and every year, covers the trip's activity. A tester who names a guide whose qualification covers another activity finds the departure unchanged and the office told why (PRD-001 D18).
```

PRD-001 Who may change it, row 9 (Change the guide named on an outfitter departure), last cell, before:
```text
A guide on the account who tries sees "Only your office can change who leads this departure." and the departure stays as it was
```
After:
```text
A guide on the account who tries sees "Only your office can change who leads this departure." and the departure stays as it was. An office that names a guide whose qualification does not cover the trip's activity sees "This guide's qualification does not cover this trip's activity. Name a guide whose qualification does." and the departure stays as it was (rule 15, PRD-001 D18)
```

PRD-001 Risks, Safety, before:
```text
- **Safety.** None. The guide still decides whether a trip runs, because the read changes only which departures are open to new bookings (rule 4). [I]
```
After:
```text
- **Safety.** The guide still decides whether a trip runs, because the read changes only which departures are open to new bookings (rule 4). [I] A guide leaving an outfitter account closes their departures until the office names another (rule 11), which presses the office to name someone, so a guide is named only where their qualification covers the trip's activity (rule 15, PRD-001 D18). [I]
```

Stories: STORY-013 gains AC6 after AC5:
```text
- [ ] @STORY-013 @AC6 Given an outfitter departure and a guide on the account whose qualification does not cover the trip's activity, When the office names that guide on it, Then the office sees "This guide's qualification does not cover this trip's activity. Name a guide whose qualification does." and the departure stays as it was, a closure from a leaving included. (PRD-001: Rule 15; Who may change it, row 9; D18) open: Q10
```

Plus a Decisions entry D18 and a change log line. Under B, row 9 says the office is warned and may confirm, and rule 15 says "warned" for "refused". Under C, no rule changes; the Risks Safety line records the risk as accepted in Sam Rivera's name with its date, and RISK-001 R2's control cell says so.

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

### What A changes

PRD-001 Rules, a new rule appended after rule 15 (or after rule 14 if G18 adds none):
```text
16. Waypoint keeps each feed's link encrypted, shows only the site it points to once it is saved, to the guide, the office and support alike, and never writes it to a log or an error record. A tester who connects a feed finds the full link in nothing Waypoint shows, exports or logs (PRD-001 D19).
```

PRD-001 Scope, Connect a feed, last sentence, before:
```text
A link that cannot be read is refused at once, with the reason, and nothing is saved.
```
After:
```text
A link that cannot be read is refused at once, with the reason, and nothing is saved. A saved link is kept as a secret (rule 16): nobody sees it in full again, and it is changed by removing the feed and connecting it again (PRD-001 D19).
```

PRD-001 Who may change it, a new last row after the row "Close or reopen an outfitter departure by hand":
```text
| See a feed's link once it is saved | nobody: it is kept as a secret (rule 16, PRD-001 D19) | the guide, for their own feeds; the outfitter account, for its company feeds: only the site the link points to | Support agents and anyone else see no part of it |
```

PRD-001 Risks, Personal data, last sentence, before:
```text
The pilot counts in rule 14 are data about each pilot guide too, though they hold no times. [I]
```
After:
```text
The pilot counts in rule 14 are data about each pilot guide too, though they hold no times. [I] The feed link itself opens the guide's whole calendar to whoever holds it [A], so it is kept as a secret (rule 16, PRD-001 D19).
```

Stories: STORY-001 gains AC8 after AC7:
```text
- [ ] @STORY-001 @AC8 Given a saved feed link, When the guide, the office or a support agent looks at the feed, or anything Waypoint shows, exports or logs is searched, Then the full link is in none of them, and the guide sees only the site it points to. (PRD-001: Rule 16; Who may change it, last row; Scope, Connect a feed; D19)
```
STORY-011 gains AC8 after AC7:
```text
- [ ] @STORY-011 @AC8 Given a saved company-feed link, When the office or a guide on the account looks at the feed, Then they see only the site it points to, as STORY-001 AC8 sets. (PRD-001: Rule 16; Who may change it, last row; D19) open: Q10
```
STORY-012 is not changed: it connects through STORY-001, and its AC2 shows only that a feed is connected and when it was last read.

Plus a Decisions entry D19 and a change log line. Under B, rule 16 and the new row let the guide, or the office for a company feed, see the full link. Under C, no rule; the Personal data line records the accepted risk and its date.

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

### What A changes

PRD-001 Rule 2, a sentence added after "A departure that ends before the busy time starts, or starts after it ends, is not closed by it.":
```text
When a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20).
```

Stories: STORY-002 gains AC7 after AC6:
```text
- [ ] @STORY-002 @AC7 Given a solo guide's own departure and a busy time already held, When the departure's date, start time, length or meeting point is edited so that they now overlap, Then it closes at once, before any read. (PRD-001: Rule 2; D20)
```
STORY-003 gains AC8 after AC7:
```text
- [ ] @STORY-003 @AC8 Given a solo guide's own departure a held busy time closed, not closed by hand and with no other busy time over it, When the departure is edited so that they no longer overlap, Then it opens at once. (PRD-001: Rule 2; D20)
```
STORY-010 gains AC9 after AC8:
```text
- [ ] @STORY-010 @AC9 Given the list seen, an outfitter departure chosen to close or with no choice made, and a busy time already held for a guide who leads or is named on it, When the departure is edited so that they now overlap, Then it closes at once, before any read; marked "keep open", it stays open. (PRD-001: Rule 2; Rule 3; D20) open: Q10
```

Plus a Decisions entry D20 and a change log line. Under B, the rule 2 sentence reads "overlap is judged again at the next read that works", and the three criteria say so. Under C: "the departure closes to new bookings at once, and the next read that works judges overlap again".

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

### What B changes

PRD-001 Rule 4, before:
```text
4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).
```
After:
```text
4. A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking (PRD-001 D21). A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).
```

PRD-001 Scope, Tell the guide of a clash, first sentence, before:
```text
When a busy time overlaps a departure that already has bookings, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time.
```
After:
```text
When a busy time overlaps a departure that already has bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time.
```

PRD-001 Rule 11, second sentence, before:
```text
A departure that still names that guide closes to new bookings until the office names another guide.
```
After (G22's answer joins this sentence; the joined text is at G22):
```text
A departure that still names that guide closes to new bookings until the office names another guide; paying for a seat held before it closes is a new booking, and the held seat shows on the office's list as a clash (PRD-001 D21).
```

STORY-004 AC1, before:
```text
- [ ] @STORY-004 @AC1 Given a solo guide's own departure with bookings, When a busy time overlapping it is read, Then it closes to new bookings and the guide sees the clash with the departure and the time. (PRD-001: Scope, Tell the guide of a clash; Rule 4; Rule 2; Rule 1, a limit on what the clash shows) open: OQ1
```
After:
```text
- [ ] @STORY-004 @AC1 Given a solo guide's own departure with bookings or a held seat, When a busy time overlapping it is read, Then it closes to new bookings and the guide sees the clash with the departure and the time. (PRD-001: Scope, Tell the guide of a clash; Rule 4; Rule 2; Rule 1, a limit on what the clash shows; D21) open: OQ1
```

STORY-004 AC4, before:
```text
- [ ] @STORY-004 @AC4 Given a solo guide's own departure with no bookings and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash)
```
After:
```text
- [ ] @STORY-004 @AC4 Given a solo guide's own departure with no bookings, no held seat and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash; Rule 4; D21)
```

STORY-016 AC1, before:
```text
- [ ] @STORY-016 @AC1 Given an outfitter departure with bookings, When a read finds "a busy time on a guide's own feed, or on a company feed tied to that guide" overlapping it, for a guide who "leads or is named on" it, Then the office "sees the clash with the departure and the time", whatever its choice. (PRD-001: Rule 4; Scope, Tell the guide of a clash; Rule 3; Rule 10; Rule 12; Rule 1) open: STORY-004 OQ1, Q10
```
After:
```text
- [ ] @STORY-016 @AC1 Given an outfitter departure with bookings or a held seat, When a read finds "a busy time on a guide's own feed, or on a company feed tied to that guide" overlapping it, for a guide who "leads or is named on" it, Then the office "sees the clash with the departure and the time", whatever its choice. (PRD-001: Rule 4; Scope, Tell the guide of a clash; Rule 3; Rule 10; Rule 12; Rule 1; D21) open: STORY-004 OQ1, Q10
```

STORY-016 AC6, before:
```text
- [ ] @STORY-016 @AC6 Given an outfitter departure with no bookings and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash; Rule 4) open: Q10
```
After:
```text
- [ ] @STORY-016 @AC6 Given an outfitter departure with no bookings, no held seat and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash; Rule 4; D21) open: Q10
```

STORY-015 AC3, before:
```text
- [ ] @STORY-015 @AC3 Given a departure a busy time closed, When a traveller tries to start a checkout on it, Then no new checkout starts. (PRD-001: D6)
```
After:
```text
- [ ] @STORY-015 @AC3 Given a departure a busy time closed, When a traveller tries to start a checkout on it, a checkout to pay for a held seat included, Then no new checkout starts. (PRD-001: D6; Rule 4; D21)
```

STORY-013 AC2: changed at G22, joined with G22's answer.

Plus a Decisions entry D21 and a change log line. Under A, rule 4's last sentence reads "A checkout already started when a read closes the departure completes, and so does payment for a seat held before the close; each booking is a clash like any other (PRD-001 D6; PRD-001 D21)", and STORY-015 AC3 names the held seat as the one checkout that starts. Under C, no rule changes; the decision records that a held seat is refused with no notice.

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

### What A changes

PRD-001 Rule 11, second sentence, before:
```text
A departure that still names that guide closes to new bookings until the office names another guide.
```
After, if G21 is B and G22 is A:
```text
A departure that still names that guide closes to new bookings until the office names another guide; a checkout already started when it closes completes, as in rule 4 (PRD-001 D22), and paying for a seat held before it closes is a new booking, and the held seat shows on the office's list as a clash (PRD-001 D21).
```
After, if G22 alone changes rule 11:
```text
A departure that still names that guide closes to new bookings until the office names another guide; a checkout already started when it closes completes, as in rule 4 (PRD-001 D22).
```

STORY-013 AC2, before:
```text
- [ ] @STORY-013 @AC2 Given a departure still naming the guide who left, with or without another guide, When the leaving is recorded, Then it closes to new bookings and "The office's list shows it as closed for that reason"; AC5 says what lifts it, and "the office cannot reopen by hand while the guide who left is still named". (PRD-001: Rule 11; D12; Who may change it, row 10; DEC-020 calls 8 and 33) open: Q10
```
After, if G21 is B and G22 is A:
```text
- [ ] @STORY-013 @AC2 Given a departure still naming the guide who left, with or without another guide, When the leaving is recorded, Then it closes to new bookings, a checkout already started completes, paying for a seat held before it closes is refused as a new booking and the held seat shows on the office's list as a clash, and "The office's list shows it as closed for that reason"; AC5 says what lifts it, and "the office cannot reopen by hand while the guide who left is still named". (PRD-001: Rule 11; D12; D21; D22; Who may change it, row 10; DEC-020 calls 8 and 33) open: Q10
```

Plus a Decisions entry D22 and a change log line. Under B, rule 11 says the checkout is stopped, against D6's reason. Under C, rule 11 adds that the office is sent a clash notice, and STORY-013 gains a criterion for it.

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

### What B changes

PRD-001 Scope, Show the read's state, before:
```text
- **Show the read's state.** On the guide calendar, each feed shows when it was last read and whether that read worked. Closed dates read "Busy (connected calendar)".
```
After:
```text
- **Show the read's state.** On the guide calendar, each feed shows when it was last read and whether that read worked. A feed whose last read that worked held busy times with no time zone of their own also says: "Some busy times in this calendar have no time zone. Waypoint reads them in each departure's own local time, the time zone where it meets." (PRD-001 D23). Closed dates read "Busy (connected calendar)".
```

PRD-001 Open questions, Q3, Question cell, before:
```text
How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, and what do the read and its support load cost?
```
After:
```text
How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, how many feeds carry busy times with no time zone (PRD-001 D23), and what do the read and its support load cost?
```

Stories: STORY-005 gains AC8 after AC7:
```text
- [ ] @STORY-005 @AC8 Given a feed whose last read that worked held a busy time with no time zone of its own, When the guide opens the guide calendar, Then that feed shows "Some busy times in this calendar have no time zone. Waypoint reads them in each departure's own local time, the time zone where it meets." (PRD-001: Scope, Show the read's state; Rule 2; D17; D23) open: Q10, for an outfitter guide only
```

Plus a Decisions entry D23 and a change log line. Under A, D17 is superseded in part: rule 2's zone-less sentence gains "unless the guide has set a zone for that feed", a new row of who may change it covers the feed's zone, STORY-002 AC5 changes, and DEC-019 is marked superseded by the new file. Under C, no rule changes; the Risks section records the accepted risk with its date.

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

### What B changes

PRD-001 Rule 1, before:
```text
1. Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.
```
After:
```text
1. Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24). A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.
```

Stories: none change. STORY-001 AC4 quotes rule 1's first sentence, which stays word for word. DEC-020's Context quotes rule 1 as it read on 20 December; that is a dated record and is not edited.

Plus a Decisions entry D24 and a change log line. Under A, only the Decisions entry. If G23 had gone to A, a clock time on a feed with a zone set would be fixed to a moment at the read; with B or C, a zone-less clock time is kept as a clock time.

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

### What C changes

PRD-001 Rule 3, last sentence, before:
```text
The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5).
```
After:
```text
The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept and applies from the next busy time (PRD-001 D25).
```

PRD-001 Who may change it, row 3, last cell, its last sentence, before:
```text
An office that sets a departure to open after a busy time has closed it, while the feed still reads busy, sees the office words in rule 5, and the departure stays closed
```
After:
```text
An office that sets a departure to open after a busy time has closed it, while the feed still reads busy, sees the office words in rule 5, and the departure stays closed; the choice is kept, and the office also sees "Your choice is saved: from the next busy time on, this departure stays open." (PRD-001 D25)
```

STORY-010 AC6, before:
```text
- [ ] @STORY-010 @AC6 Given a departure a busy time closed and the feed still busy, a time marked tentative included (Rule 5, second sentence), When the office sets it to open or tries to reopen it, Then it sees "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." and the departure stays closed. (PRD-001: Rule 5, first, second, office's and last sentences; Rule 3; Scope, Choose per departure for an outfitter; rows 3 and 4; Rule 2, fourth sentence; DEC-020 call 6) open: Q10, STORY-006 OQ1
```
After:
```text
- [ ] @STORY-010 @AC6 Given a departure a busy time closed and the feed still busy, a time marked tentative included (Rule 5, second sentence), When the office sets it to open or tries to reopen it, Then it sees "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." and the departure stays closed; when it set it to open, the choice is kept and it also sees "Your choice is saved: from the next busy time on, this departure stays open." (PRD-001: Rule 5, first, second, office's and last sentences; Rule 3; Scope, Choose per departure for an outfitter; rows 3 and 4; Rule 2, fourth sentence; DEC-020 call 6; D25) open: Q10, STORY-006 OQ1
```

Plus a Decisions entry D25 and a change log line. Under A, rule 3 gains the same clause and row 3 and AC6 say the choice is kept, with no new words. Under B, row 3's sentence ends "and the departure and its choice stay as they were", and AC6 adds "and its choice stays as it was".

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

### What A changes

No rule text. PRD-001 gains a Decisions entry D26 and a change log line.

STORY-019 gains an example row after E12:
```text
| E13 | AC1 | E3's two departures, closed by a time marked tentative 10:00 to 11:00; the same read holds busy 10:15 to 11:00 | The read closes them | First count up by four: two busy times, each closing two departures (PRD-001 D26). open: Q2 | PRD-001: Rule 14, first sentence; Rule 2; D26; illustrative: the times |
```

Under B, rule 14's first sentence reads "...the closures their busy times make, one each time a departure goes from open to closed because of a busy time; ...", STORY-019 AC1 quotes the new words, and E13 reads "First count up by two".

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

### What A changes

PRD-001 Goals and success metrics, the note on the tentative row, its sentence, before:
```text
A time that moves as it firms up counts the same way, so the share can read high; closures from tentative times deleted under rules 7, 11 and 12, or still tentative at week six, count only in the whole, so it can also read low. [I]
```
After:
```text
A time that moves as it firms up counts the same way, and so does one that firms up and is marked tentative again before it goes (PRD-001 D27), so the share can read high; closures from tentative times deleted under rules 7, 11 and 12, or still tentative at week six, count only in the whole, so it can also read low. [I]
```

STORY-019 gains an example row after E13 (after E12 if G26 adds none):
```text
| E14 | AC3 | E2's departure, the time firmed up and stored as busy | Guide A marks it tentative again, then deletes it; the next read works | Second count up by one: it was still marked tentative when it left (PRD-001 D27). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, third sentence; D27; illustrative: the steps |
```

Plus a Decisions entry D27 and a change log line. Under B, rule 14's third sentence reads "...finds a time still marked tentative, and never firmed up, gone from the feed or shown free...", and rule 1 needs a stored fact it does not now allow. Under C, rule 14's second sentence adds "and stays busy whatever later reads mark it".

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

### What B changes

PRD-001 Dependencies, Where the other sale was made, last sentence, before:
```text
Makes the diagnostic row measurable and counts overruns and mid-checkout clashes.
```
After:
```text
Makes the diagnostic row measurable and counts overruns and mid-checkout clashes that became double-bookings. Waypoint's own booking records count every checkout that completed after a read closed its departure, whether or not it became a double-booking (PRD-001 D28).
```

`context/glossary.md`, a new row after Double-booking (with G21 at B; without it, "A booking or a held seat" reads "A booking"):
```text
| Clash | A booking or a held seat on a departure that a busy time from a connected feed overlaps, shown to the guide and, on an outfitter account, the office (PRD-001 rule 4). A booking becomes a double-booking only if the guide cancels it for the reason "already booked elsewhere". | |
```

`context/glossary.md`, Double-booking, also heard, before:
```text
| clash, overbooking |
```
After, so the two rows do not disagree:
```text
| overbooking |
```

Stories: none change. Plus a Decisions entry D28 and a change log line. Under A, the glossary changes alone. Under C, nothing changes but the Decisions entry.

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

### What A changes

`context/glossary.md`, Block, before:
```text
| Block | A date or time a guide marks as unavailable in the guide calendar. | close a date, black out |
```
After:
```text
| Block | A date or time closed in the guide calendar: marked by the guide by hand, or closed by a busy time from a connected feed. Each lifts only by its own route. | close a date, black out |
```

PRD-001: a Decisions entry D29 and a change log line, no rule text. Under B, rule 7 reads "7. Removing a feed deletes every busy time kept from it and lifts the closes its busy times made; a close made by hand stays.", with the Scope lines and STORY-011 AC7 and STORY-013 AC1 following.

---

## After the last answer

Each answer goes into session 2 of `prds/PRD-001-grill.md` word for word, and every turn into `grill-transcript.md` in this folder. Every change to PRD-001, the stories and the glossary is drafted before and after in `outputs.md` under "Waiting for the person", each MOD-001 reconciliation row citing the decision that settles it, and nothing approved changes until Sam Rivera has seen that exact change and said yes. PRD-001 then needs a fresh grade and their approval again.
