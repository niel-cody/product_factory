---
id: RUN-2027-05-11-3-answers
type: run
title: Sam Rivera's answers on the booking mark, F31
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-029, STORY-029-results, BUG-005]
sources: [factory/runs/RUN-2027-05-11-2/retest-2.md]
updated: 2027-05-11
graded: none
light: amber
---

# Sam Rivera's answers on the booking mark, F31

Shown: F31 in `tests/STORY-029-results.md`, with its steps, and this change.

| | Before | After |
|---|---|---|
| Kept on a booking paid after its date closed | A mark that says so, for as long as the booking is kept | The same mark, until 30 June. From 1 July each read deletes it |
| The page after paying | The line in rule 30, whenever the traveller opens it | The same until 30 June. From 1 July, until the next read |
| The traveller's email | Holds the line in rule 30 | No change. It is theirs |
| PRD-002 | Rule 29: closing times "go by 2027-06-30" | No change. The build now keeps it |

| Asked | Answered by Sam Rivera |
|---|---|
| May a booking keep the mark after 30 June? Recommended: no, as shown | "No. We said the times go, and this is a time by another road. Do it as you have it there." |
| From July a traveller who opens the page again no longer sees the line. Is that enough? | "Yes. They saw it when they paid, and the email has it." |
| F31 breaks the promise BUG-005 was about. Reopen that, or file a new bug? | "Reopen it. It is the same promise." |

## The scenario, 2027-05-11

Shown: S23 of STORY-029, new. Before: no row pays either side of a close. After: "Two seats in checkout for one departure. One is paid just before a read closes it, the other just after. 1 July comes. What tells the two bookings apart, besides who paid and when: nothing (was a mark on the second)."

Answered: "Yes, add it. That is the test we should have had."

## After the retest of 82998d8, 2027-05-11

Shown: F32, F33 and F34 in `tests/STORY-029-results.md`, what the tester saw in `evidence.md`, and this change.

| | Before | After, from 1 July |
|---|---|---|
| Waypoint's own ids (F32) | They count up, so `busy-7` came after `booking-4` | They carry no order, from the day they are given |
| The log (F34) | Every line kept | Lines from before 1 July are deleted |
| The time a date reopened (F33) | Kept until the date closes again | Deleted, if from before 1 July. A date that reopens later still says so |
| The guide's page | "Opened Fri 14 May, 12:05" | No such line for a date that reopened during the pilot |

| Asked | Answered by Sam Rivera |
|---|---|
| Make these three changes? Recommended: yes. The cost is that engineering cannot look back at a pilot fault in the log after June | "Yes to all three. If there is a fault, we look at it in the pilot, not in August." |
| May the time a date reopened stay (F33)? Recommended: no, because it is there only if a calendar closed the date | "No. It says we closed it, and we said that goes." |
| Where does the promise end? Recommended: at what Waypoint keeps. Who paid and when stays, and so does a date a calendar still closes. What someone remembers, or finds in their own email, is not ours | "Agreed. That is the line. Anything we keep that points at the time goes, and the rest is people's own." |

Shown: S24 of STORY-029, new. Before: no row looks at the time a date reopened. After: "A calendar closed two July departures; one has reopened. 1 July comes. Departures that say when they reopened: 0 (was 1). One that reopens on 1 July says so."

Answered: "Yes, add it."

## After the retest of bc87c32, 2027-05-11

Ellis Marr was shown `evidence.md`, every money, permission and personal data row with what was seen, and F35.

| Asked | Answered by Ellis Marr |
|---|---|
| Do these rows show what they say? | "I have read all of them. Yes. S20b is the one I would not sign: it did not pass." |
| F35 needs the record of a checkout nobody paid. Does the real one keep it? | "I started one at 14:10 and left it. At 14:35 the seat and the record were both gone. So it is the practice copy, not ours." |

Sam Rivera was shown F35 with Ellis Marr's answer, and what is left without that record: a calendar that stopped answering within an hour of being connected, still closing a date on 1 July. Its two reads, 08:35 and 09:05, are both possible.

| Asked | Answered by Sam Rivera |
|---|---|
| May that be left? Recommended: yes. It needs a calendar that has been broken for seven weeks, and it gives two times, not one | "Accept it. We would have rung that guide in May." |
| REV-008 F01: a guide with a held seat cannot end the hold. PRD-002 lets the seat be paid for and says no more. Should the guide be able to? Recommended: decide with the pilot results, because support can tell them to message the traveller | "Bring it back with the pilot results. Tell support to have them message the traveller first." |

## The release, 2027-05-11

Shown: `tests/REL-001-verdict.md`, Amber on bc87c32: 111 of 112 rows pass, and one part of S20 cannot be tried on the practice checkout. Also what shipping leaves: the swap in F27, the rare case in F35, and an unhelpful message when one entry is at fault. The yes to d658402 is already withdrawn (`RUN-2027-05-11-2/sam-answers.md`).

| Asked | Answered by Sam Rivera |
|---|---|
| Do you release bc87c32 to the 50 on 12 May, on an Amber verdict? Recommended: yes. The blocked part needs a record the real checkout does not keep | "Yes, on Amber. Release bc87c32 to the 50 invited guides on 12 May. Nobody else." |

## The launch pieces, 2027-05-11

Shown: every changed line, before and after, in `RUN-2027-05-11-1/changes.md` and in `launch-changes.md` here; and the pack's two proposals, the signal for stopping and the words guides would read.

| Asked | Answered by Sam Rivera |
|---|---|
| Do the changed lines of the morning stand? | "Yes, all of them." |
| And the lines moved to bc87c32? | "Yes. I like that the sheet says who messages the traveller." |
| Is that the signal for stopping, and are those the words? | "Yes to both. If one date sells because we failed to hold it, I stop it and then we look." |

Sam Rivera sends the sheet to support, and then the invitation. Nothing has been sent from here.

## After the grade, 2027-05-11

Shown: `RUN-2027-05-11-4/grader.md`, and its one point about F35. When a calendar stops before its second read, what is left is one time and not two: when it was connected.

> "That is when they connected it, and the connect screen says we keep that. It changes nothing."
