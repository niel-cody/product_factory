---
id: RUN-2027-05-08-1-answers
type: run
title: Sam Rivera's answers to the first verdict
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002]
sources: [tests/REL-001-verdict.md, factory/runs/RUN-2027-05-08-1/proposed-rows.md]
updated: 2027-05-09
graded: none
light: amber
---

# Sam Rivera's answers to the first verdict

Shown on 2027-05-08: the Red verdict on build daedee1, the seven bugs, and each question with its options and what doing nothing costs.

| Question | Recommended | Answered, 2027-05-08 |
|---|---|---|
| F09, F16: keep the code that tells two entries apart? | A, keep it, once the adviser agrees | "B, drop it. We told guides we keep two things. The adviser needs a week and we start on Wednesday. If the number of entries at those hours changes, drop the marks there. Better to ask the guide twice than sell a taken day." |
| F06, F07, F08, F13: does the real Waypoint do these too? | A, try all four on the real one | "A. Ellis Marr can try them tomorrow." |
| F12: do we hold this product to WCAG 2.2 AA? | A, yes, and fix Enter first | "A. And fix all three now, not only Enter. They are small." |
| F05: one close, or two, when one calendar clears as another turns busy? | A, one | "A. The date never went on sale, so it is one close." |
| F14: add criteria for who opens the counts and lifts a hand close? | A, add them | "A, but not this week. The build refuses both already. Put them in before release 2. My job, by 26 June." |

## The improvements

Sam Rivera, 2027-05-08: "None of the five this week. I want to see which ones real guides trip over. Bring them back with the pilot's results."

## The real product

Ellis Marr tried the four on Waypoint's real checkout, 2027-05-09: "An unpaid checkout lets go of the seat after 20 minutes. If the date moves, you get the new date and have to say yes. Back shows your receipt. And guides ring travellers from the booking page, as they do now. None of the four is ours to fix."

## The proposed rows, 2027-05-09

Shown: `proposed-rows.md`, all fourteen new rows and the change to STORY-029 S05, before and after.

| Asked | Answered by Sam Rivera |
|---|---|
| May the fourteen rows go in, and S05 change as shown? | "Yes to all fifteen." |
| One entry swapped for another at the same hours, between two reads, keeps the mark. Accept it for the pilot? | "Accept it. It needs a swap to the minute inside half an hour. Tell guides in the pilot email to undo the mark if they swap a job." |
| One entry can be read and another cannot, or a zone is neither known nor defined. What happens? | "If Waypoint cannot read all of it, that try failed. Keep the dates closed and say so. At connecting, refuse the link and say why." |
| Does Enter tick the box, or do nothing? | "Nothing. Space ticks it, like everywhere else." |

## The spec, 2027-05-09

| Where | Before | After | Answered |
|---|---|---|---|
| PRD-002 rule 24, last sentence | "If its start or end changes, it counts again. (D1, D12)" | "If its start or end changes, or the number of entries at those hours does, it counts again. (D1, D12, D27)" | "Yes." |
| PRD-002 rule 17, one sentence added | none | "A try that cannot read every entry has failed. (D28)" | "Yes." |
| PRD-002, new rule 31 | none | "Every page a guide or traveller meets holds to WCAG 2.2 AA. (D29)" | "Yes." |
| MOD-002 INV-3 | as it stands | the same words as rule 24 | "Yes, keep them the same." |

With those words rule 24 ran to 70 words and the spec to 2,514, over their limits of 60 and 2,500. Shown again, 2027-05-09, before and after:

| Where | Before | After | Answered |
|---|---|---|---|
| Rule 24, after its first sentence | "Waypoint ignores that entry for that departure. The next read reopens it if nothing else closes it. Each entry needs its own mark, which they can undo. If its start or end changes, or the number of entries at those hours does, it counts again." | "Waypoint ignores that entry for that departure from the next read. Each entry needs its own mark, which they can undo. It drops if the start, end or number of entries at those hours changes." | "Better. Rule 16 says the rest. Yes." |
| Rule 13 | "The guide sees each clash, with the departure and the busy time, and decides what to do." | "The guide sees each clash and decides." | "Yes." |
| Rule 29 | "Removing a calendar does not delete them. All go by 2027-06-30." | "They outlast a removed calendar, and go by 2027-06-30." | "Yes." |
