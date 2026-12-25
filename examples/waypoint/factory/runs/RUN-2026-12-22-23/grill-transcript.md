---
id: RUN-2026-12-22-23-transcript
type: run
title: PRD-001 grill session 8, transcript
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-23-review-2, RUN-2026-12-22-23-review, RUN-2026-12-22-22-review, RUN-2026-12-22-21-review, PRD-001, PRD-001-grill, MOD-001, DEC-002, DEC-023, DEC-032, DEC-048, DEC-055]
sources: [factory/runs/RUN-2026-12-22-23/sam-review-2.md, factory/runs/RUN-2026-12-22-23/sam-review.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-21/sam-round-3.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 8, transcript

Grill session 8 goes on from session 7 (G64 to G66, in `factory/runs/RUN-2026-12-22-15/grill-transcript.md`). G numbers carry on from G67.

Mode: PRD. Subject: PRD-001 at approved, updated 2026-12-22, graded pass. The domain model's rework in RUN-2026-12-22-21 recomputed every identity at every step and raised one break in rule 14's counts, R17 in MOD-001, at INV-10 step 25. It was put to Sam Rivera in `factory/runs/RUN-2026-12-22-21/sam-round-3.md`, question 6, and answered in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2, with the floor it touches word for word and a figure. Sam Rivera sent it to this session: "It needs a PRD change, so it goes to grill session 8." [E: factory/runs/RUN-2026-12-22-21/sam-review.md]

How it was asked. It was put in writing, with a recommended answer and its options, and answered in writing. It is recorded here, not asked again. The turn copies the question and the recommended answer word for word from the round that put it, the options from MOD-001's row, then the floor as Sam Rivera showed it, then Sam Rivera's answer and figure word for word, then the outcome and the checks against earlier answers. One gap lens walk over the answer follows, with the two cases Sam Rivera asked it to check, G66's and step 23's. It raised G68, put below with a recommended answer and asked in `factory/runs/RUN-2026-12-22-23/sam-round-1.md`.

## G67

MOD-001 R17, from `factory/runs/RUN-2026-12-22-21/sam-round-3.md`, question 6. Lens: words and measure, rule 14, D33, D50 and D57.

The floor it touches, word for word, as Sam Rivera showed it in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."

It keeps to all three of criterion 4, in Sam Rivera's words there: "Waypoint already holds the busy time from the broken feed (rule 6) and the departure's span, so asking whether the departure is clear of that time at the read stores nothing new and reads nothing new. It changes no booking or payment step."

**Question,** word for word from the round: At INV-10 step 25, A moves D1 clear of tentative T9 while the feed cannot be read (14:00), moves it back over T9 (14:30) and deletes T9 (14:45); the first read that works (15:00) finds T9 gone. D57's words and rule 14's last tester line end the closure as an edit's lift, uncounted: A's second count 3. Read as at step 22, where the edit back leaves the closure going, it ends as a read's end with no mark: 4. Which?

Options, from the round: A: a read's end, counted, as step 22; D57, rule 14's line on it and DEC-055 gain a condition. B: an edit's lift, uncounted, as D57's words read. Options, from MOD-001's row R17: A: a read's end: once an edit moves the departure back over the time, D57 no longer applies, and the closure counts when the time goes, as at step 22; gives up D57's words as they stand, which gain a condition. B: an edit's lift, uncounted, as D57's words and rule 14's last tester line read; gives up step 22's reading, so a closure whose departure sat over its time when the time went is uncounted, unlike any other

Recommended, from the round: A, at medium (0.5): no edit lifts the close at 15:00, since D1 is back over T9 when T9 goes. From MOD-001's row: A: rule 14 counts a closure that ends when the last busy time holding it goes with no mark, and leaves uncounted one that ends when an edit lifts its close [E: prds/PRD-001-guide-calendar-sync.md]; at step 25 no edit lifts the close, since D1 is back over T9 when T9 goes [I]; cost: D57, rule 14's line on it and DEC-055 gain a condition

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2:

> **My answer: A.** The closure ends as a read's end, and counts if it was never marked, as at step 22. At 15:00, D1 is back over T9, so no edit lifts anything. T9 held D1 closed and came to nothing, and that is what the second count is for. With a feed that can be read, the same three edits give the same second count, 4: the edit back closes D1 again, and that closure counts when T9 goes. A broken feed should not turn that into 3. D57 needs its missing condition: it applies only while the departure is still clear of that time.

Sam Rivera's figure, word for word from the same place: Confidence in my answer: medium (0.5), no higher than DEC-055 (0.5), whose end it narrows, or DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests. The week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow.

Outcome: taken, as recommended. Decision: PRD-001 D57, amended with the condition in Sam Rivera's words, "while the departure is still clear of that time" (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`, amended).

Checked against earlier answers: D57 (G64) and G66 end a closure as an edit's lift where the departure is clear of the time at the read; with the condition they still do. D33 (G33) leaves uncounted a closure an edit lifts; at step 25 no edit lifts the close. D31 (G31) ends a closure at a read that finds its last busy time gone or shown free, counted unless marked; G67's answer reads it so. D30 keeps a closure going when the time moves back over the departure; step 22 has the departure move back instead, and G67 follows it. No clash.

## The gap lens walk

One pass over D57 with the condition, and rule 14, D30, D31, D33, D50, D51 and D58, through every lens:

- States and timing, G66's case and MOD-001 step 23: the time goes from the feed before the first read that works, with the departure still clear of it. The condition holds, so the closure ends at that read as an edit's lift, uncounted, as G66 has it. Settled from sources.
- States and timing, step 22: the departure is back over the time, and the time is still in the feed at that read. D57's first case already needs the time clear of the departure, so the closure goes on, as step 22 and session 7's lens walk (D30) have it. Settled from sources.
- States and timing: the departure is moved clear, back and clear again before that read. Rule 2 judges overlap again at each edit, and D50 only holds the lift for a read, so the read finds the departure as the last edit left it, clear, and D57 ends the closure uncounted. The second count is as with a feed that can be read; the first is as D50 already leaves it at step 22. Settled from sources.
- Edges: the departure is moved clear of one held busy time but onto another. Rule 2 lifts only the close of a busy time it no longer overlaps, so the other keeps it closed, no read opens it, and the closure goes on, to end as rule 14 reads when its last busy time goes. Settled from sources.
- Edges: the time is shown free, not gone, with the departure back over it. Rule 14's third sentence reads gone and shown free alike, so the closure ends as G67's does. Settled from sources.
- Knock-on effects, D51 and D58: on a departure naming two pilot guides, the closure joins each one's counts, with one mark; a switch's closure ends as any other. The condition changes neither. Settled from sources.
- Words and measure, rule 1 and Q2: the condition reads only the departure's span and the busy time already held (rule 6), so nothing new is stored, and rule 1, Scope (Read busy and free times only), Q2 and DEC-002 criterion 4 stand. Settled from sources.
- Knock-on effects, the Goals note on the tentative row and RISK-001's R17 control: each names closures an edit ends, at once or at the first read that works after a broken feed. A closure G67 counts is one no edit ends, so both stay true. Settled from sources.
- Words and measure, rule 14's tester lines: each case D57 and D58 decide has a tester line with its figure, and the condition gains its place in D57's. No tester line gives the figure for the case G67 counts, so a tester cannot check it. This is G68.

A second pass over G68's recommended answer, D57 and the condition adds nothing.

## G68

Raised in this session's lens walk. Lens: words and measure, rule 14 and D57.

The floor it touches, word for word, as Sam Rivera showed it in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."

It keeps to all three of criterion 4: a tester line describes what the counts already do, and stores nothing new, reads nothing new and changes no booking or payment step.

**Question.** Rule 14's last sentence gives testers a figure for each case D57 and D58 decide. G67 counts a closure whose departure an edit moved back over the time before a read works, when the time is gone at that read. Does the last tester line gain that case?

Options: A: yes, a clause after D57's tester line: "a tester who then moves it back over that time before a read works, and deletes the time, finds the second count up by one at the first read that works"; gives up a shorter rule 14. B: no; rule 14's third sentence and its first tester line already count a deleted tentative time; gives up a figure a tester can check for the one case D57's condition turns on.

Recommended: A: each case D57 and D58 decide has its tester line, and this is the case the condition decides. Cost: one clause in rule 14's last sentence, and no sentence number moves; STORY-019's rule 14 quote follows at its re-cut. Confidence in the recommendation: medium (0.5), no higher than DEC-055 (0.5), whose case it states.

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-23/sam-review.md`, G68:

> **My answer: A.** My condition turns on this one case, so a tester should have a figure for it. Every other case D57 and D58 decide has one. [I]

Sam Rivera's figure, word for word from the same place: **Confidence: medium (0.5)**, no higher than DEC-055 (0.5), whose end the line tests. The week-six ask of guides who edited a departure while a feed was broken would lower it, or raise it no higher than DEC-055 allows. [I]

Outcome: taken, as recommended. Decision: PRD-001 rule 14, the tester line on D57, gains the clause as drafted in S8-7 of `factory/runs/RUN-2026-12-22-23/drafts.md`, on Sam Rivera's yes to S8-7.

Checked against earlier answers: G67 counts the case, and the clause gives its figure, up by one, as G67's answer and step 25's figure of 4 have it. D57's tester line (G64, G66) and D58's are unchanged. No clash.

Sam Rivera's other answers on session 8, in the same file: S8-4, S8-5 and S8-7 are a yes; S8-1, S8-2, S8-3 and S8-6 are changes, given there in full with their exact text and applied in Sam Rivera's words, each before matched once. S8-8 waits.

## G69

Put to Sam Rivera by prd-to-stories as STORY-024 OQ1, R1-5 of `factory/runs/RUN-2026-12-22-22/sam-round-1.md`, and answered in `factory/runs/RUN-2026-12-22-22/sam-review.md`. It is recorded here, not asked again. Lens: who and where, rule 17, D43, D46 and Dependencies.

**Question,** word for word from the round: STORY-024 OQ1, your call by 2027-02-26: is support's alert built in Waypoint, or is it support's own process? A no to building drops STORY-024 to a line in support's guidance.

Options, from the question: Waypoint builds the alert, or support's own process raises it, and STORY-024 drops to a line in support's guidance. Recommended: none; the round put it as an owner call.

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-5:

> Waypoint raises both alerts. Support cannot see that a departure has no guide named unless Waypoint tells it, and a traveller should not pay a balance, or turn up, for a trip nobody leads. The Dependencies line covers what support does with an alert, its guidance, not the alert itself.

Sam Rivera gave no figure. Recommended in S8-10: low (0.4), no higher than DEC-043, DEC-044 or DEC-046, each low (0.4). Sam Rivera's figure, word for word from `factory/runs/RUN-2026-12-22-23/sam-review-2.md`: "Low (0.4) is my figure for DEC-057." And on S8-10: "Yes. Low (0.4) is my figure, no higher than DEC-043, DEC-046 and DEC-044. The check date and the row after the last row are right."

Outcome: decided. Decision: PRD-001 D59 and `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`, drafted in `factory/runs/RUN-2026-12-22-23/drafts-2.md`, S8-10 and S8-11.

Checked against earlier answers: D43 (G44) and D46 (G47) say support is alerted and asks the office; G69 says who raises the alerts and changes neither. D44 (G55) has support read the told mark at D43's alert; the alert shows it. No clash.

## G70

Put to Sam Rivera by prd-to-stories as STORY-018 OQ2, R1-6 of `factory/runs/RUN-2026-12-22-22/sam-round-1.md`, and answered in `factory/runs/RUN-2026-12-22-22/sam-review.md`. It is recorded here, not asked again. Lens: words and measure, rule 11, row 8 and D48.

**Question,** word for word from the round: STORY-018 OQ2, your call by 2027-02-26: the words of the office's message when a guide records their own leaving.

Recommended: none; the round put it as an owner call.

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-6, with the guide's name and the lists filled in:

> [Guide's name] has recorded that they have left your account. These departures are closed to new bookings until you name another guide: [departures]. Bookings on them: [bookings]. Your list shows them in deadline order.

Outcome: decided. Decision: PRD-001 D48 gains the words, drafted in `factory/runs/RUN-2026-12-22-23/drafts-2.md`, S8-12. Sam Rivera on S8-12, word for word from `factory/runs/RUN-2026-12-22-23/sam-review-2.md`: "Yes. No decision file: the message is one line on an event rule 11 already raises, as D48 records, and STORY-018 can cite PRD-001 D48. PRD-001 stays approved with exactly these lines." D48 records that it is not a root decision, so the words get no file of their own.

Checked against earlier answers: D48 (G49) asks for one message at once, with the departures it closed and the bookings on them, and the words carry both. D44's list orders by deadline, as the last sentence says. No clash.

## The lens walk over G69 and G70

One pass, through every lens:

- States and timing: a guide named before an alert falls due. Rule 17's steps run only while no guide is named, so neither alert goes, as STORY-024 AC5 reads. Settled from sources.
- Who and where: the alert goes to support, and what support does with it stays in support's guidance during the pilot (rule 17, D45, D49). Settled from sources.
- Words and measure: the message names the guide, the departures and the bookings, which the office already sees on its list (rule 17), so nothing new is shown to anyone and DEC-002 criterion 4 stands. Settled from sources.
- Knock-on effects: RISK-001 names no one who raises support's alerts; its header's range of decisions moves to D59 (S8-13). Settled from sources.

A second pass adds nothing.

## Round 2 answers

Sam Rivera, 2026-12-22, word for word from `factory/runs/RUN-2026-12-22-23/sam-review-2.md`:

> S8-9 to S8-14: yes, all six. PRD-001 stays approved with exactly the S8-9, S8-11 and S8-12 lines as drafted. Low (0.4) is my figure for DEC-057. I want no decision file for R1-6: D48 holds the words. S8-8 waits, as asked.

S8-9 to S8-14 are applied in Sam Rivera's words, each before matched once. S8-8 waits.
