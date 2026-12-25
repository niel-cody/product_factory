---
id: RUN-2026-12-22-32-round-1
type: run
title: For Sam Rivera, round 1, PRD-001 grill session 11
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-32-drafts, RUN-2026-12-22-32-transcript, PRD-001, PRD-001-grill, RISK-001, DEC-002, DEC-045, DEC-050]
sources: [factory/runs/RUN-2026-12-22-32/drafts.md, factory/runs/RUN-2026-12-22-32/grill-transcript.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-045-full-refund-before-a-guide-is-named.md, decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md, context/glossary.md, factory/runs/RUN-2026-12-22-22/source-check/third/STORY-024.md, factory/runs/RUN-2026-12-22-22/source-check/third/STORY-025.md]
updated: 2026-12-22
graded: none
light: amber
---

# For Sam Rivera, round 1, PRD-001 grill session 11

The third source check in RUN-2026-12-22-22 found two places where PRD-001's own lines give opposite results, in STORY-024 and STORY-025. Each is one question below, with my recommendation, the floors it touches word for word, and the cost of doing nothing. Each conflict is quoted word for word in `grill-transcript.md`. Every line any answer changes is in `drafts.md`, with exact befores and afters: 65 edits, counted with a command. Nothing is applied until you answer, and nothing is applied while the grade of sessions 8 to 10 runs.

The more serious is G78: as rule 17 reads, a traveller can be charged a balance on a departure that stays closed because nobody new leads it.

The floor both questions touch, DEC-002 criterion 4, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]

## G78: A departure names guides A and C, and A leaves. The office names C, already on it, in A's place. D52 keeps the departure closed, as no one new stands in the leaver's place. Rule 17's steps run "if no guide is named", so read literally they stop: no balance alert, no seven-day alert, and the full refund ends. Do rule 17's steps run on while rule 11's close holds?

Conflict: STORY-024, quoted word for word in `grill-transcript.md`. Lens: money and states.

Example: Departure D names guides A and C, with a balance due on 1 May. A leaves on 10 April. On 15 April the office names C in A's place, and D stays closed (D52). Under A, support is alerted on 28 April and holds the balance. Under B, no alert goes, and the balance is charged on 1 May for a departure that is still closed. [I]

| Option | What it means | What it gives up |
|---|---|---|
| A | Yes: in rule 17, a guide is named only when the office names another guide in the leaver's place, as rule 11 lifts its close. Naming a guide already on the departure is not, so every step runs on until the close lifts. | Support gets alerts, and travellers keep the full refund, on a departure that still has a guide named on it. [I] |
| B | No: naming any guide ends rule 17's steps, as its words read, though rule 11's close stands. | A traveller pays a balance, and support gets no seven-day alert, for a departure that stays closed because no one new leads it in the leaver's place. [I] |

My recommendation: A. The steps exist because nobody stands in the leaver's place, and D52 says naming a guide already on the departure "does not lift rule 11's close". [E: prds/PRD-001-guide-calendar-sync.md] D59's reason is that "a traveller should not pay a balance, or turn up, for a trip nobody leads". [E: prds/PRD-001-guide-calendar-sync.md] A ties every step to the close, so they start and stop together. [I] B leaves the close standing with none of the steps that go with it. [I]

The floors it touches: DEC-002 criterion 4, the hard floor: A keeps the steps rule 17 already has, which run through support's guidance during the pilot and change no booking or payment step, as rule 17's last sentence says. [I] No DEC-002 change line covers a leaving guide. [I]

The cost of doing nothing: Session 8's line, "rule 17's steps run only while no guide is named", and D52's close give opposite results on this departure, and STORY-024 AC1, AC4, AC5 and E6 cannot be built to one result. [I] Leaving the lines as they are is no answer, so each question has two options.

Confidence in the recommendation: Low (0.4), no higher than DEC-050 (0.4), whose close it reads, or DEC-057 (0.4), whose alerts it keeps. The offices' answers at the week-six read would lower it, or raise it no higher than those allow. [I]

The lines each answer changes, in `drafts.md`: A, S11-2 to S11-4 (PRD-001 D52 widened, DEC-050 amended); B, S11-9 to S11-11 (PRD-001 D52 widened, DEC-050 amended).

**Your answer to G78:**

## G79: A departure is still closed under rule 11 with no guide named when it starts. A traveller cancels after the start. Rule 17's third sentence gives a full refund "before a guide is named", with no bound at the start, "as for a weather cancellation". The glossary's weather cancellation runs "up to the start time", and session 4 bounds D49's week at the start for that reason. Does the full refund end at the departure's start?

Conflict: STORY-025, quoted word for word in `grill-transcript.md`. Lens: money.

Example: A three-day departure from Friday 14 May 2027 is still closed with no guide named. The office does not cancel. A traveller cancels on Saturday 15 May. Under A, the trip's cancellation policy sets the refund. Under B, the traveller gets a full refund of what they paid Waypoint. [I]

| Option | What it means | What it gives up |
|---|---|---|
| A | Yes: the full refund runs before a guide is named and before the departure starts, as a weather cancellation's does. After the start, the trip's cancellation policy sets it. If nobody leads the trip, the office's cancel with a full refund still covers it (D46). | A traveller who cancels after a start with no guide named gets the policy's refund, not a full one, unless the office cancels. [I] |
| B | No: the full refund runs before a guide is named, even after the departure starts, as rule 17 and D45 read now. | A traveller can take part in a trip led by a guide the office never named in Waypoint, then cancel and get a full refund. [I] |

My recommendation: A. D45 grants the refund "as for a weather cancellation", which the glossary bounds "up to the start time". [E: context/glossary.md] Session 4 bounded D49's week at the start for that reason. [E: prds/PRD-001-grill.md] A trip nobody leads is still covered, as D46 has support ask the office "to name one or to cancel with a full refund". [E: prds/PRD-001-guide-calendar-sync.md] Whether the payout run skips such a departure stays with Q14. [I]

The floors it touches: DEC-002 criterion 4, the hard floor: A sets a refund support applies by hand during the pilot, through its guidance, and changes no booking or payment step. [I] No DEC-002 change line covers refunds. [I]

The cost of doing nothing: Rule 17 and the glossary give opposite refunds for a cancellation after the start, and STORY-025 AC1 and AC5 cannot be built to one result. [I] Leaving the lines as they are is no answer, so each question has two options.

Confidence in the recommendation: Low (0.4), no higher than DEC-045 (0.4), whose refund it bounds, or DEC-046 (0.4, open: Q14), whose seven-day step covers the trip nobody leads. Support's answers at the week-six read would lower it, or raise it no higher than those allow. [I]

The lines each answer changes, in `drafts.md`: A, S11-5 to S11-7 (PRD-001 D45 narrowed, DEC-045 amended); B, S11-12 (PRD-001 D45, DEC-045 unchanged).

**Your answer to G79:**

## The lines

A yes to an item is a yes to exactly the lines `drafts.md` shows for it, and applies only on the answer it names. Answer only the items your answers reach. An item marked Amber changes approved PRD-001 as an amend-approved-artifact, so it stays approved. A change you make to a line comes back to you before it is applied.

| Item | What it does | Your answer |
|---|---|---|
| S11-1 | On any answer. RISK-001: session 11 in the header and baseline. On any answer. Session 11 changes PRD-001, so the header and baseline name sessions 2 to 11. No risk row changes: R28's control, a group set for two guides not sold to one, stands on either answer to G78. | |
| S11-2 · **Amber** | On A to G78. PRD-001 on A to G78: rule 17's steps run while the close holds. Only if you answer A to G78. Rule 17 gains one sentence that reads every "guide is named" in it as a guide named in the leaver's place; D52 says so, with G78 in its Who and when and Turned down. PRD-001 stays approved with exactly these lines if you say yes. | |
| S11-3 | On A to G78. DEC-050 amended on A to G78. Only if you answer A to G78. A widens DEC-050 to rule 17's steps and reverses nothing, so the file is amended, with G78's options as rows of their own, and goes back to graded none. Its confidence stays low (0.4). | |
| S11-4 | On A to G78. The track record on A to G78: DEC-050's widened call. Only if you answer A to G78. DEC-050's widened call gets a new row after the last, as DEC-055's amended call did on the same day; the earlier row stays as it was called. | |
| S11-5 · **Amber** | On A to G79. PRD-001 on A to G79: the full refund ends at the start. Only if you answer A to G79. Rule 17's third sentence and D45 bound the full refund at the departure's start, as a weather cancellation's is, with G79 in D45's Who and when and Turned down. PRD-001 stays approved with exactly these lines if you say yes. | |
| S11-6 | On A to G79. DEC-045 amended on A to G79. Only if you answer A to G79. A narrows DEC-045 and reverses nothing, so the file is amended, with G79's options as rows of their own, and goes back to graded none. Its confidence stays low (0.4). | |
| S11-7 | On A to G79. The track record on A to G79: DEC-045's narrowed call. Only if you answer A to G79. DEC-045 was decided on 2026-12-21, so its narrowed call gets a new row of this date after the last row; the earlier row stays as it was called. | |
| S11-8 | On any answer. Session 11 in the grill record. On any answer. Session 11 goes after session 10's last line, drafted on A to both questions. On another answer, that answer's item below changes the lines it touches. | |
| S11-9 · **Amber** | On B to G78. PRD-001 on B to G78: naming any guide ends rule 17's steps. Only if you answer B to G78, in place of S11-2. Rule 17 says naming a guide already on the departure ends its steps though the close stands; D52 and the grill record follow. PRD-001 stays approved with exactly these lines if you say yes. | |
| S11-10 | On B to G78. DEC-050 amended on B to G78. Only if you answer B to G78, in place of S11-3. B widens DEC-050 to rule 17's steps, so the file is amended, with G78's options as rows of their own, and goes back to graded none. Its confidence stays low (0.4). | |
| S11-11 | On B to G78. The track record on B to G78: DEC-050's widened call. Only if you answer B to G78, in place of S11-4. | |
| S11-12 · **Amber** | On B to G79. PRD-001 on B to G79: the full refund runs past the start. Only if you answer B to G79, in place of S11-5 to S11-7. Rule 17's third sentence and D45 say the full refund runs even after the departure starts; D45's Who and when and Turned down and the grill record follow. DEC-045 does not change, as B keeps it as decided. PRD-001 stays approved with exactly these lines if you say yes. | |
| S11-13 · **Amber** | On any answer. PRD-001: the evidence share. On any answer. The evidence share is recounted once, after every PRD edit of this session; the figure shown is the count on A to both, and it is recounted on the answers given. PRD-001 stays approved with exactly these lines if you say yes. | |

S11-14, your confirmation of session 11, is asked last, after the rest is applied.
