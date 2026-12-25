---
id: RUN-2027-03-25-1-story-changes-a
type: run
title: Changes to STORY-026 and STORY-027 from the answers
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-026, STORY-027, STORY-026-basis, STORY-027-basis]
sources: [factory/runs/RUN-2027-03-25-1/sam-answers.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md]
updated: 2027-03-25
graded: none
light: green
---

# Changes to STORY-026 and STORY-027 from the answers

Both stories are approved. Shown all 13 changes on 25 March 2027, Sam Rivera answered: "Yes to them all." In each story's frontmatter, `updated` moves to 2027-03-25 and `sources` gains `factory/runs/RUN-2027-03-25-1/sam-answers.md`. STORY-028 does not change.

The cuts keep each story at 700 words.

## STORY-026

1. **Examples, line above the table** (carries G01)

   Before:

       E4 to E10 use one Chamonix departure

   After:

       Each Open row uses one Chamonix departure

2. **Examples, two rows added after E12** (carries G01)

   Before:

       | E12 | AC1 | Not invited | Opens the guide calendar | No offer | Rule 2 |

   After:

       | E12 | AC1 | Not invited | Opens the guide calendar | No offer | Rule 2 |
       | E13 | AC5 | Open | Marked free, 10:00 to 11:00 | Open | Basis G01 |
       | E14 | AC5 | Open | Weekly from 5 June, 09:00 to 13:00 | Closed | Basis G01 |

3. **Build brief, tests to write first** (carries G01)

   Before:

       Fails if E4 stays open or E5 closes.

   After:

       Fails if E4 or E14 stays open, or E5 or E13 closes.

4. **Build brief, must hold** (cut for length: PRD-002 Order 2 says it)

   Before:

       - No story's screens start before five guides try the prototype, by 2 April (Order 2).

   After:

       (removed)

5. **Build brief, must hold** (cut for length)

   Before:

       - Link storage and the 30-minute run are built alongside, outside this size.

   After:

       - Outside this size: link storage, 30-minute reads.

6. **Build brief, tests to write first** (cut for length)

   Before:

       connect, E8 closes. Fails if it stays open.

   After:

       Fails if E8 stays open.

7. **Build brief, done** (cut for length: "in the build checks" is where tests run)

   Before:

       All pass in the build checks, then Ellis Marr signs off.

   After:

       All pass, then Ellis Marr signs off.

## STORY-027

1. **AC5** (carries G02)

   Before:

       or reopens if only a calendar closed it and none is busy then.

   After:

       or reopens if only a calendar closed it and none is busy then. Until then, pressing Reopen on a date now clear shows "We check it by [time]."

2. **Examples, E10** (carries G01)

   Before:

       | A support agent presses Reopen | Closed

   After:

       | A support agent tries, with no button | Closed

3. **Build brief, what to build** (carries G01)

   Before:

       which closes by hand as today.

   After:

       which closes by hand as today. Support gets no Reopen button.

4. **Build brief, must hold** (cut for length: PRD-002 Order 2 says it, and AC5 now has words on screen)

   Before:

       - Build AC1, AC2, AC5 and AC6 first: they need no new screen (Order 2).

   After:

       (removed)

5. **Build brief, tests to write first** (cut for length)

   Before:

       Fails if it stays closed.

   After:

       Fails if not.

6. **Build brief, done** (cut for length)

   Before:

       All pass in the build checks, then Ellis Marr signs off.

   After:

       All pass, then Ellis Marr signs off.

## In PRD-002

Rule 28 now carries the words "We check it by [time]." Rule 9 stays as it is, on Sam Rivera's word: a free entry never was a busy time.
