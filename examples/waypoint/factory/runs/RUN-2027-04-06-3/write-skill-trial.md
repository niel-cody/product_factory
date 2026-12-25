---
id: RUN-2027-04-06-3-write-skill
type: run
title: "Trial of write-skill: a skill for sessions with real people"
status: draft
station: none
owner: Sam Rivera
links: [PRD-002]
sources: [signals/2027-04-02-five-guides-try-the-prototype.md, prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-04-06
graded: none
light: green
---

# Trial of write-skill: a skill for sessions with real people

**The request.** "I keep working out from scratch how to run a session where guides try a prototype. Can that be a skill?"

## Should it exist

**Neither yet, confidence medium (0.5).** The files date one such session, 30 March to 2 April. [E: signals/2027-04-02-five-guides-try-the-prototype.md] Asked how often, Sam Rivera answered: "About once a month." [E: Sam Rivera, 2027-04-06] The test of need wants three dated times, and there is one. So the next round is done with `drive`, and we ask again at the third.

- **Nearest:** `persona-uat`. It says who to invite to real sessions, what to ask and what to watch for. It sets no line beforehand and does not read the results.
- **At the third time:** try adding those two things to `persona-uat` first. A new skill earns its place only if real and simulated results get mixed up there.
- **Baseline:** Sam Rivera plans each session from scratch. **Trade-off:** one or two more rounds planned by hand.
- **Check date:** 5 July 2027. Read how many sessions have been run, with dates.

The rest of this page tries the later steps anyway, to prove them. In real use the work stops here.

A second request, also invented, "a skill that writes my Friday status update", was refused: `drive` does it.

## Requests

| The person says | Goes to |
|---|---|
| "Five customers are coming in on Tuesday, what do I ask them to do?" | the draft |
| "I watched four people use it. Did it pass?" | the draft |
| "How do I do this without leading them?" | the draft |
| "What would our users make of this screen?" | `user-panel-review` |
| "Have each of our users try the build tonight" | `persona-uat` |
| "I've got notes from three customer calls" | `feedback-to-idea` |

The draft's name is `plan-user-sessions`. The one principle: write the line that would change your mind before the first session. The rule that exists only because of it: step 1's dates.

## The draft, tried once

The draft is [plan-user-sessions](draft/plan-user-sessions/SKILL.md), kept here because the ruling is Neither yet. The first copy kept failed the standard check on one count: "references/teach.md missing". The [teach notes](draft/plan-user-sessions/references/teach.md) and a hand-off to the grader are now written. `validateSkill`, run on the kept folder as it stands, gives no errors and no warnings. The task: plan one more round on what the April sessions left open.

> **Question:** when a client books by phone, does the guide close the date in Waypoint? PRD-002 rule 21 tells them to.
> **Why again:** four of five did. One wrote it in the phone calendar only, and said "Waypoint will see it, won't it?" [E: signals/2027-04-02-five-guides-try-the-prototype.md]
> **The line, set 6 April:** if two or more of five leave Waypoint open, the words in rule 21 change before the pilot.
> **Who:** five solo guides who take phone bookings and have not seen the prototype.
> **Task:** "You are out on a trip. A past client rings and wants Saturday. Do what you would do."
> **The facilitator may say:** "What would you do if I were not here?" and nothing else.
> **What five cannot tell us:** whether they still do it in week six. The pilot can.

## Slips

| Slip | What changed |
|---|---|
| `write-skill` did not say where a draft goes when nobody has agreed to add it | Step 4 of `write-skill` now keeps it out of `skills/` until the person agrees |

One task found one slip in `write-skill`. A harder task would find more.

The grade found more: the first ruling here was a new skill, on a frequency with no dates behind it. Step 1 now asks for three.

## Not done

- **The name test.** It needs three fresh readers.
- **The routing eval.** The draft is not in the listing.
- **A separate grade.**
