---
id: RUN-2026-12-22-22-review
type: run
title: Sam Rivera's answers on the stories after grill sessions 2 to 7
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-22-22-round-1, RUN-2026-12-22-22-drafts, PRD-001, PRD-001-grill, STORY-018, STORY-019]
sources: [factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/drafts.md, prds/PRD-001-guide-calendar-sync.md, stories/STORY-018-record-that-a-guide-has-left.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, context/glossary.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on the stories after grill sessions 2 to 7

R1-1 to R1-4, R1-7 and R1-8: yes. R1-5: answered. Waypoint raises both of support's alerts. R1-6: answered, with the words below. Every drafted story is a yes, with one change, to STORY-019's E7. STORY-018 and STORY-024 need edits to carry my two answers. I read those in the next round, with session 8's story changes.

## How I checked

- **Befores.** All 118 edits match once in their real stories. The 5 new files have no real file yet.
- **Copy.** I applied all 123 items to a copy of the workspace. The workspace check lists 9 problems there, all links to folders outside the copy. `check-set` is clean. `count-words` passes every touched and new story, from 279 to 400 words, and each has three to eight criteria. STORY-005, 007, 011 and 016 are 408, 408, 456 and 407 words, as on the real tree. The copy has 14 S and 10 M.
- **Reading.** I read each word diff and the five new stories in full: story, problem, criteria, examples, out of scope, open questions and links. Every quoted phrase in a criterion or example is found word for word in PRD-001 or the glossary. The four that are not sit in lines these edits leave as they were.
- **Examples.** Every weekday matches its date. The sums hold. 12 May 2027 plus 42 days is 23 June 2027. 11:00 on 18 April plus 48 hours is 11:00 on 20 April. Three working days before Wednesday 5 May is Friday 30 April. A week before it is 28 April.
- **Stale lines.** `--stale` and `--hedges` list nothing on the 16 touched or new stories on the copy.

## Part 2: the asks

| Ask | Answer |
|---|---|
| R1-1 | Yes, with my change to STORY-019 below. |
| R1-2 | Yes, in place. A grade cites STORY-019's path, so the file keeps its name. |
| R1-3 | Yes, all five. |
| R1-4 | Yes. DEC-031, DEC-055, DEC-020 and the grill's session 6 line stay as written: they are the record of that day. Session 8 should cite STORY-020 AC1 to AC3, E5 and E6 by their new ids, so a reader can follow the move. |
| R1-5 | Answered below. Waypoint raises both alerts, so STORY-024 stays in the build. |
| R1-6 | Answered below, with the words. |
| R1-7 | Yes. The four wait for a groom run, which comes before any of them is built. |
| R1-8 | Yes. D27, D28 and D29 are readings, and D32, which settles D27, is cited in STORY-019 E10 and STORY-020. D36 is my gate on the pilot, and STORY-022 names it. D37 and D47 sit under Q2 in STORY-001 OQ1. D42 waits on Q14. |

### R1-5: who raises support's alerts

My answer, for STORY-024 OQ1:

```text
Waypoint raises both alerts. Support cannot see that a departure has no guide named unless Waypoint tells it, and a traveller should not pay a balance, or turn up, for a trip nobody leads. The Dependencies line covers what support does with an alert, its guidance, not the alert itself.
```

Rule 17 already says "support is alerted". [E: prds/PRD-001-guide-calendar-sync.md] So I read no conflict with the PRD, and I ask for no PRD change. The Dependencies line lists "the alert before a balance date and seven days before a start" beside the told mark, and the told mark is built in Waypoint too (STORY-023). [E: prds/PRD-001-guide-calendar-sync.md] Please draft the edits that carry this answer into STORY-024. That means OQ1 answered, and its tags gone from AC1, AC2, AC4, AC5 and their examples. I read them in the next round. If the grill wants the Dependencies line to say this too, it can be one line in session 8. That is the coordinator's call. [I]

### R1-6: the office's message when a guide records their own leaving

My words, for STORY-018 OQ2, with the guide's name and the lists filled in:

```text
[Guide's name] has recorded that they have left your account. These departures are closed to new bookings until you name another guide: [departures]. Bookings on them: [bookings]. Your list shows them in deadline order.
```

Rule 11 asks for "a message at once, with the departures it closed and the bookings on them". [E: prds/PRD-001-guide-calendar-sync.md] The last sentence points the office to the list that rule 11 orders by deadline, so it tells the travellers whose money or hold runs out first. [I] Please draft the edits that carry these words into STORY-018. That means AC4, its test and its done line, and OQ2 answered. I read them in the next round. STORY-018 OQ1, the guide's message, stays open, owner Sam Rivera, by 2027-02-26, as the story has it.

## Part 3: the stories

| Story | Answer |
|---|---|
| STORY-001, 002, 003, 006, 009, 010, 013, 014, 015 | Yes. |
| STORY-018 | Yes, as drafted. My R1-6 answer then goes in by its own edits. |
| STORY-019 | Change, below: E7's words. The rest is a yes. |
| STORY-020 | Yes. AC3, E5 and E6 read D57 as it stands. Session 8 adds R17's "while the departure is still clear of that time" and an example for an edit back onto the time before the read. That is a read's end, counted. |
| STORY-021, 022, 023 | Yes. |
| STORY-024 | Yes, as drafted. My R1-5 answer then goes in by its own edits. |

### STORY-019: E7's words

"Both counts deleted, and every closure mark still kept" can read as if the marks stay. AC5 deletes them both. The text is old, but the split renumbers this row, so it should be fixed now. [I]

In the real STORY-019 (row E8), and in the after of the drafted edit that renumbers that row to E7, this text, matched once in each:

```text
Both counts deleted, and every closure mark still kept. open: Q2
```

becomes:

```text
Both counts deleted, and with them every closure mark still kept. open: Q2
```
