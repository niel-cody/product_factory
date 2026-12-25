---
id: RUN-2026-12-20-25-questions-2
type: run
title: Grill session 2, questions after the G26 answer
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, DEC-020]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, models/MOD-001-departure-availability.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-020-prd-001-story-rulings.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, factory/runs/RUN-2026-12-20-25/questions.md]
updated: 2026-12-21
graded: none
light: amber
---

# Grill session 2, questions after the G26 answer

## Why there are more questions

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

### What A changes

Under A, call 28 is narrowed, not reversed. DEC-020 stays as it was decided. Call 28's row gains a note saying it is narrowed by PRD-001 D30, as call 1's row was after its reversal. The new decision file links DEC-020.

STORY-019 AC1, before:
```text
- [ ] @STORY-019 @AC1 Given a pilot guide, "During the pilot", When a busy time closes a departure, Then the first count rises, "one each time a busy time closes a departure", and the count holds no time; "a moved tentative time that closes a departure counts again". (PRD-001: Rule 14, first sentence; Rule 1, opening clause; Scope, Read busy and free times only, third sentence; DEC-020 call 28) open: Q2, STORY-006 OQ1
```
After:
```text
- [ ] @STORY-019 @AC1 Given a pilot guide, "During the pilot", When a departure open to new bookings closes because a busy time now overlaps it, Then the first count rises by one, however many busy times close it in that read, and the count holds no time; a moved tentative time counts again only where it closes a departure that was open. (PRD-001: Rule 14, first sentence; Rule 1, opening clause; Scope, Read busy and free times only, third sentence; D26; D30; DEC-020 call 28, as narrowed by D30) open: Q2, STORY-006 OQ1
```

STORY-019 E7, the Then cell and the Source cell, before:
```text
| E7 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | The time moves to 10:30 to 11:30; the next read works | Second count up by one: the time at 10:00 to 11:00 is gone; the first count up by one, as 10:30 to 11:30 closes the departure. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14; DEC-020 call 28; Goals and success metrics, the note on the tentative row; copied: E2's Given; illustrative: the new times |
```
After, if G31 is B:
```text
| E7 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | The time moves to 10:30 to 11:30; the next read works | Both counts unchanged: the departure stays closed, held by the moved time, so no closure ends and none begins. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14; D30; D31; copied: E2's Given; illustrative: the new times |
```

The rule 14 text that carries A is drafted with G31's, below, because one sentence carries both.

Under B, rule 14's first sentence adds: "a tentative time that moves within a departure it closed counts as a new closure". STORY-019 AC1 and E7 stay as they are.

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

### Rule 14 under G26 B, G30 A and G31 B

PRD-001 Rule 14, before:
```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a busy time closes a departure; and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds a time still marked tentative gone from the feed or shown free, whichever comes first, the second count goes up by the closures it made; that is the read at which rule 5 stops holding it as busy. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up. Nothing in Waypoint shows the counts, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged.
```
After:
```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, however many busy times close it at once, so a time that moves within a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. While a closure lasts, Waypoint also keeps one mark for it, and no time: whether a busy time not marked tentative, or one that firmed up, has held it (PRD-001 D31). When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and if its mark is not set the second count goes up by one; that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way. Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves within the departure it closed finds both counts unchanged (PRD-001 D26, D30, D31).
```

Under G31 A, the mark sentence goes and the fourth sentence reads: "When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and if that time was still marked tentative the second count goes up by one." The testers' sentence stays the same.

### What else G31 B changes

PRD-001 Goals and success metrics, the note on the tentative row, its second and third sentences, before:
```text
A tentative time counts as never firmed up when a read that works finds it gone from the feed or shown free (rule 14). A time that moves as it firms up counts the same way, so the share can read high; closures from tentative times deleted under rules 7, 11 and 12, or still tentative at week six, count only in the whole, so it can also read low. [I]
```
After:
```text
A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14). A time that moves off a departure as it firms up counts the same way, so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, count only in the whole, so it can also read low. [I]
```

PRD-001 Open questions, Q2, Question cell, before:
```text
What does the law ask of a marketplace that holds a guide's busy times, whether each is marked tentative, and counts of the departures they closed (rule 14)?
```
After:
```text
What does the law ask of a marketplace that holds a guide's busy times, whether each is marked tentative, and counts of the departures they closed, with one mark on each closure while it lasts (rule 14)?
```

STORY-019 AC3, before:
```text
- [ ] @STORY-019 @AC3 Given a tentative time that closed departures, When "a read that works finds a time still marked tentative gone from the feed or shown free, whichever comes first", Then "the second count goes up by the closures it made", at that read only. (PRD-001: Rule 14, third sentence; Rule 5, second sentence) open: Q2, STORY-006 OQ1
```
After:
```text
- [ ] @STORY-019 @AC3 Given a closure that only busy times marked tentative, none of them firmed up, have held, When a read that works finds "the last busy time holding a closure gone from the feed or shown free, whichever comes first", Then the second count goes up by one, at that read only; a closure that a busy time not marked tentative, or one that firmed up, held at any point is not counted. (PRD-001: Rule 14, third and fourth sentences; Rule 5, second sentence; D31) open: Q2, STORY-006 OQ1
```

STORY-019, a new example row after E12, for the G26 case (this replaces the E13 drafted at G26 in `questions.md`):
```text
| E13 | AC1, AC3 | E3's two departures, open; one read brings a time marked tentative 10:00 to 11:00 and a busy time 10:15 to 11:00 | The read closes them; later guide A deletes the tentative time and the next read works; later still the busy time goes and the next read works | First count up by two, one per departure; second count unchanged when the tentative time goes, as the busy time still holds both, and unchanged when the busy time goes, as a busy time not marked tentative held them (PRD-001 D26, D31). open: Q2 | PRD-001: Rule 14, first, third and fourth sentences; Rule 2; D26; D31; illustrative: the times |
```

E3, E4 and E5 keep their figures. E3's tentative time is the only time holding each of its two departures, so each closure is counted once in each count.

MOD-001 knock-on: INV-10's identity and its walk ("6 or 4 of 9 against 2 of 2") count per time. Settling R9 by G26 and G31 makes them out of date. The model goes back to the domain-model station for INV-10 to be rewritten and walked again. A reconciliation row cannot do that.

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

### What A changes

PRD-001: no rule text beyond G31's. The D27 entry records G27's answer and this one: G27's case is not counted (D32).

STORY-019, a new example row after E13. It replaces the E14 drafted at G27 in `questions.md`, which counted the case:
```text
| E14 | AC2, AC3 | E2's departure, the time firmed up and stored as busy, so its closure is marked | Guide A marks it tentative again, then deletes it; the next read works | Second count unchanged: a time that firmed up held the closure (PRD-001 D31, D32). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, second to fourth sentences; D31; D32; illustrative: the steps |
```

The Goals note change drafted at G27 in `questions.md` is dropped. The note as G31 B rewrites it covers this case.
