---
id: RUN-2027-04-06-3-stakeholder-case
type: run
title: "Stakeholder case: telling people sync is solo guides only"
status: draft
station: none
owner: Sam Rivera
links: [DEC-058, DEC-062, PRD-002]
sources: [decisions/DEC-058-release-1-is-solo-guides-only.md, prds/PRD-002-calendar-sync-for-solo-guides.md, signals/2026-11-18-guide-interviews.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-03-04-engineering-estimate.md, signals/2027-04-05-release-1-parent-item.md, signals/2027-04-05-guides-joined-and-left.csv, context/strategy.md]
updated: 2027-04-06
graded: none
light: green
---

# Stakeholder case: telling people sync is solo guides only

**The ask.** On Friday 16 April 2027, agree to tell outfitters plainly that calendar sync covers solo guides only, and that we decide on theirs by 14 July. Sam Rivera decides. That outfitters wait is already decided (DEC-058). This is about how it lands.

## The people

| Role | What they want | What they have been told | What they would lose | Likely question (guess) | What would move them (guess) |
|---|---|---|---|---|---|
| Data protection adviser. Can stop an outfitter release | "That needs its own answer before an outfitter joins." [E: signals/2027-02-25-data-protection-adviser-note.md] | Asked about solo guides only | Nothing found | What would an office see of a guide's own calendar? | A page saying exactly that |
| Lead engineer. Does the work | Not to start outfitters "before the first five are in use" [E: signals/2027-03-04-engineering-estimate.md] | DEC-058 follows that estimate | Room to move, if a date is promised | Are you promising a date? | No date promised. Only the day we decide |
| Support lead. Does the work, and lives with the result | To know which spec to read: "This one still has outfitters in it." [E: signals/2027-04-05-release-1-parent-item.md] | The board says both "for all guides and outfitters" and "solo only now". [E: signals/2027-04-05-release-1-parent-item.md] On the logging, Sam Rivera answered: "I wrote it in the PRD. I have not asked." [E: Sam Rivera, 2027-04-06] | Time: outfitter cases "take us longest to put right" [E: signals/2027-02-22-second-cause-review.md] | What do I say when an outfitter rings? | The board corrected, and one agreed reply |
| Office manager at a climbing outfitter. Lives with the result | "Read our calendar feed like Trailhaus does." [E: signals/2026-11-18-guide-interviews.md] | Sam Rivera answered: "I said then that we were looking at it. I gave no date." [E: Sam Rivera, 2027-04-06] | About six hours a week of copying goes on [E: signals/2026-11-18-guide-interviews.md] | Will it be there by October? | A straight answer in time to plan October |
| Owner of a kayak outfitter. Can leave | "One calendar. I don't care whose. I just want one." [E: signals/2026-11-18-guide-interviews.md] | The same | Another August of updating most mornings by hand [E: signals/2026-11-18-guide-interviews.md] | What can you do for me this summer? | Hearing it from us first |
| Lead guide who makes the safety call | Guess: that no calendar decides whether a trip runs | Nothing on file | Nothing found: a read never cancels a booking [E: prds/PRD-002-calendar-sync-for-solo-guides.md] | Can this cancel my trip? | That one line, in the message to guides |

Promised something else: the two outfitters interviewed, loosely.

## The memo

**The ask.** Agree on 16 April that we tell outfitters calendar sync will not cover them this summer, and that we decide on their release by 14 July.

**Why now.** Our board says both: "for all guides and outfitters" at the top, "solo only now" below. [E: signals/2027-04-05-release-1-parent-item.md] Seven outfitters weighed us against a rival from January to March, and five went. [E: signals/2027-04-05-guides-joined-and-left.csv] October is the busiest month for one we interviewed. [E: signals/2026-11-18-guide-interviews.md] The work is seven to nine weeks. [E: signals/2027-03-04-engineering-estimate.md] From 14 July that ends between 1 and 15 September, but only if the adviser has answered by then. [I]

**What it costs, and whom.**

- Outfitters: another summer of copying by hand.
- Support: the slowest cases go on, plus a reply to learn.
- Engineering: no outfitter work before release 1 is in use. That is their own condition. [E: signals/2027-03-04-engineering-estimate.md]

**The honest objection.** Telling outfitters "not this summer" may push some to leave sooner. It may. We have no figure for how many would. But those who find out in August leave with a worse story. There is a harder point: reading busy times would not have caught nine of the 17 outfitter cases, because those were seat counts. [E: signals/2027-02-22-second-cause-review.md] So we must not tell them the next release fixes it.

**Next.** Correct the board (Sam Rivera, 7 April). The adviser is being asked already, whatever we agree (Sam Rivera, 13 April). Tell outfitters after the meeting. Confidence: medium (0.5); the lead engineer's view of the July date would change it most. We look again on 14 July: was the adviser's answer in, and did we decide?

## The order of conversations

| # | Who | Ask | If they say no | By |
|---|---|---|---|---|
| 1 | Lead engineer | Does deciding on 14 July leave you free, with no date promised? | Drop September from the memo | 8 April |
| 2 | Adviser | What do you need from us, and how long do you take? | Say the July decision may not hold | 13 April |
| 3 | Support lead | Will you log where each pilot double-booking began? What reply would help? | Find someone else to log it, or lose the diagnostic | 13 April |
| 4 | Lead guide | Does this line answer your worry? | Reword it | 15 April |
| 5 | The office manager, then the owner | Telling, not asking: not this summer, and here is when we decide | Nothing changes. Write down what they say | 19 April, after the meeting |

The adviser can stop the release, but the lead engineer can stop this memo, so the lead engineer is first.

**The reply support can use, a draft:** "Calendar sync is for solo guides only this summer. We decide on outfitters by 14 July and will write to you either way. Until then, please go on closing dates by hand."

**Baseline:** Sam Rivera answered: "Nothing from me since the interviews in November." [E: Sam Rivera, 2027-04-06] **Trade-off:** we give up the chance to say nothing and see.
