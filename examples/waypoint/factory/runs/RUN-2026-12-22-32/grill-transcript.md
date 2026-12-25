---
id: RUN-2026-12-22-32-transcript
type: run
title: PRD-001 grill session 11, transcript
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-32-round-1, RUN-2026-12-22-32-drafts, PRD-001, PRD-001-grill, RISK-001, DEC-002, DEC-045, DEC-050]
sources: [factory/runs/RUN-2026-12-22-32/sam-round-1.md, factory/runs/RUN-2026-12-22-32/drafts.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-045-full-refund-before-a-guide-is-named.md, decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md, context/glossary.md, factory/runs/RUN-2026-12-22-22/source-check/third/STORY-024.md, factory/runs/RUN-2026-12-22-22/source-check/third/STORY-025.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 11, transcript

Grill session 11 goes on from session 10 (G76 and G77, in `factory/runs/RUN-2026-12-22-30/grill-transcript.md`). G numbers carry on from G78.

Mode: PRD. Subject: PRD-001 at approved, updated 2026-12-22, graded pass. The third source check in RUN-2026-12-22-22 found two places where PRD-001's own lines give opposite results, each under "Conflicts:" in `factory/runs/RUN-2026-12-22-22/source-check/third/STORY-n.md`.

How it is asked. In writing, in `sam-round-1.md`, one question at a time, each with a recommended answer, the floors it touches word for word and the cost of doing nothing. Answers are recorded here word for word when they come. Nothing is applied before then, nor while the grade of sessions 8 to 10 runs.

## The two conflicts, word for word

### STORY-024

From `factory/runs/RUN-2026-12-22-22/source-check/third/STORY-024.md`:

> - E6, with AC1 and AC5, and AC4 by the same reading. Guide C, already named, is named in guide A's place. Rule 17's second sentence reads "If no guide is named three working days before a balance on such a departure falls due, support is alerted", and its fifth "if no guide is named", and grill session 8 settles that "rule 17's steps run only while no guide is named": by those words a guide is named, so no alert goes. Rule 11, second sentence, with D52 ("Naming a guide already on a departure in a leaver's place does not lift rule 11's close") keeps the departure closed with no one new in the leaver's place, so the alert should go. The story takes the second side as its own reading, and the AC1 unit test then rejects "none for E6", so the build repeats a choice nobody made. Carry it as an open question for the owner, citing Rule 17's second and fifth sentences, Rule 11's second sentence and D52, and tag AC1, AC4, AC5 and E6 with it.

### STORY-025

From `factory/runs/RUN-2026-12-22-22/source-check/third/STORY-025.md`:

> - AC1 and AC5 give opposite refunds for a cancellation after the departure starts, on a departure still closed under rule 11 with no guide named. AC1 applies Rule 17's third sentence, which has no start bound: a full refund "before a guide is named". AC5's Given, "or after the departure starts", says "this rule adds nothing, and the trip's cancellation policy sets the refund". The sources point both ways. The third sentence and D45 set no bound. But they refund "as for a weather cancellation", which the glossary defines as "up to the start time". The grill's session 4 call, kept by Sam Rivera, bounds D49's week at the start "as a weather cancellation's refund runs up to the start time", and says nothing of D45. D46 makes the case real, because a departure can reach its start with no guide named. Carry it as an open question for the owner, citing Rule 17's third sentence, D45, D46, the glossary's Weather cancellation row and the grill's session 4 call. Tag AC1 and AC5, and narrow AC5's Given to a guide named until the owner answers.

Neither is settled by an earlier call. D52 keeps the close and says nothing of rule 17's steps; session 8's lens walk settled that the steps run "only while no guide is named" without the case of a guide already on the departure. [E: prds/PRD-001-grill.md] D45 has no bound at the start, and session 4 bounded only D49's week. [E: prds/PRD-001-grill.md]

## G78

Conflict: STORY-024. Lens: Money and states · rules 11 and 17, D43, D46, D52, D59 · STORY-024.

The floors it touches: DEC-002 criterion 4, the hard floor: A keeps the steps rule 17 already has, which run through support's guidance during the pilot and change no booking or payment step, as rule 17's last sentence says. [I] No DEC-002 change line covers a leaving guide. [I]

DEC-002 criterion 4, the hard floor, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]

**Question:** A departure names guides A and C, and A leaves. The office names C, already on it, in A's place. D52 keeps the departure closed, as no one new stands in the leaver's place. Rule 17's steps run "if no guide is named", so read literally they stop: no balance alert, no seven-day alert, and the full refund ends. Do rule 17's steps run on while rule 11's close holds?

Options:

- A: Yes: in rule 17, a guide is named only when the office names another guide in the leaver's place, as rule 11 lifts its close. Naming a guide already on the departure is not, so every step runs on until the close lifts. Gives up: Support gets alerts, and travellers keep the full refund, on a departure that still has a guide named on it. [I]
- B: No: naming any guide ends rule 17's steps, as its words read, though rule 11's close stands. Gives up: A traveller pays a balance, and support gets no seven-day alert, for a departure that stays closed because no one new leads it in the leaver's place. [I]

Recommended: A. The steps exist because nobody stands in the leaver's place, and D52 says naming a guide already on the departure "does not lift rule 11's close". [E: prds/PRD-001-guide-calendar-sync.md] D59's reason is that "a traveller should not pay a balance, or turn up, for a trip nobody leads". [E: prds/PRD-001-guide-calendar-sync.md] A ties every step to the close, so they start and stop together. [I] B leaves the close standing with none of the steps that go with it. [I]

The cost of doing nothing: Session 8's line, "rule 17's steps run only while no guide is named", and D52's close give opposite results on this departure, and STORY-024 AC1, AC4, AC5 and E6 cannot be built to one result. [I]

Confidence: Low (0.4), no higher than DEC-050 (0.4), whose close it reads, or DEC-057 (0.4), whose alerts it keeps. The offices' answers at the week-six read would lower it, or raise it no higher than those allow. [I]

Example: Departure D names guides A and C, with a balance due on 1 May. A leaves on 10 April. On 15 April the office names C in A's place, and D stays closed (D52). Under A, support is alerted on 28 April and holds the balance. Under B, no alert goes, and the balance is charged on 1 May for a departure that is still closed. [I]

**Answer, Sam Rivera:** not yet given.

Outcome: open until answered. The lines each answer changes: A, S11-2 to S11-4 (PRD-001 D52 widened, DEC-050 amended); B, S11-9 to S11-11 (PRD-001 D52 widened, DEC-050 amended).

## G79

Conflict: STORY-025. Lens: Money · rule 17, D45, D46, D49, the glossary · STORY-025.

The floors it touches: DEC-002 criterion 4, the hard floor: A sets a refund support applies by hand during the pilot, through its guidance, and changes no booking or payment step. [I] No DEC-002 change line covers refunds. [I]

DEC-002 criterion 4, the hard floor, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]

**Question:** A departure is still closed under rule 11 with no guide named when it starts. A traveller cancels after the start. Rule 17's third sentence gives a full refund "before a guide is named", with no bound at the start, "as for a weather cancellation". The glossary's weather cancellation runs "up to the start time", and session 4 bounds D49's week at the start for that reason. Does the full refund end at the departure's start?

Options:

- A: Yes: the full refund runs before a guide is named and before the departure starts, as a weather cancellation's does. After the start, the trip's cancellation policy sets it. If nobody leads the trip, the office's cancel with a full refund still covers it (D46). Gives up: A traveller who cancels after a start with no guide named gets the policy's refund, not a full one, unless the office cancels. [I]
- B: No: the full refund runs before a guide is named, even after the departure starts, as rule 17 and D45 read now. Gives up: A traveller can take part in a trip led by a guide the office never named in Waypoint, then cancel and get a full refund. [I]

Recommended: A. D45 grants the refund "as for a weather cancellation", which the glossary bounds "up to the start time". [E: context/glossary.md] Session 4 bounded D49's week at the start for that reason. [E: prds/PRD-001-grill.md] A trip nobody leads is still covered, as D46 has support ask the office "to name one or to cancel with a full refund". [E: prds/PRD-001-guide-calendar-sync.md] Whether the payout run skips such a departure stays with Q14. [I]

The cost of doing nothing: Rule 17 and the glossary give opposite refunds for a cancellation after the start, and STORY-025 AC1 and AC5 cannot be built to one result. [I]

Confidence: Low (0.4), no higher than DEC-045 (0.4), whose refund it bounds, or DEC-046 (0.4, open: Q14), whose seven-day step covers the trip nobody leads. Support's answers at the week-six read would lower it, or raise it no higher than those allow. [I]

Example: A three-day departure from Friday 14 May 2027 is still closed with no guide named. The office does not cancel. A traveller cancels on Saturday 15 May. Under A, the trip's cancellation policy sets the refund. Under B, the traveller gets a full refund of what they paid Waypoint. [I]

**Answer, Sam Rivera:** not yet given.

Outcome: open until answered. The lines each answer changes: A, S11-5 to S11-7 (PRD-001 D45 narrowed, DEC-045 amended); B, S11-12 (PRD-001 D45, DEC-045 unchanged).

## Checked against earlier answers

- G78 against D52 (G59), D59 (G69), D43, D45 and D46 (G47), and session 8's settled line: A keeps D52's close and ties rule 17's steps to it; D59 still says Waypoint raises both alerts. Session 8 did not reach a guide already on the departure. No clash.
- G79 against D45 (G46), D49 (G56) and session 4's call bounding D49's week at the start, and D46 (G47): A bounds D45 as session 4 bounded D49, for the same reason; D46's cancel with a full refund still covers a trip nobody leads. No clash.

## The gap lens walk

One pass over the two recommended answers, with rules 11 and 17, D43, D45, D46, D49, D52, D59, Q14 and the glossary's Weather cancellation row, through every lens:

- States and timing, G78: a departure where the office names another guide, not already on it, lifts its close and ends rule 17's steps, as rule 11 reads. Settled from sources.
- Who and where, G78: the telling at a naming (rule 17, first sentence) follows the naming whichever way G78 goes, so it is not asked here. Settled from sources.
- Money, G78: the D49 week starts only when a new guide is named, as rule 17's fourth sentence reads "a new guide". Settled from sources.
- Money, G79: a trip nobody leads at its start is cancelled by the office with a full refund when support asks (D46); whether the payout run skips it stays with Q14. Settled from sources.

A second pass adds nothing. The walk is on the recommended answers; another answer is walked again, and its settled cases are drafted in its item.
