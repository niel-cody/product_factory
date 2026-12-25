---
id: DEC-055
type: decision
title: A lift that waits for a read ends a closure uncounted
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-023, DEC-032, DEC-048]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, factory/runs/RUN-2026-12-22-15/sam-review.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md, factory/runs/RUN-2026-12-22-22/source-check.md]
evidence: 0.61
updated: 2026-12-22
graded: pass
light: amber
---

# A lift that waits for a read ends a closure uncounted

## Decision

When an edit moves a departure clear of a busy time held from a feed that cannot be read, D50 keeps the departure closed until a read works. If the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift: it is not counted as never firmed up, and its mark goes, as D33 has it for an edit that lifts a close at once. If a later edit has moved the departure back over that time by that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in PRD-001's grill session 7, G64, words and measure. Carried in PRD-001 D57, rule 14's fourth sentence and the Goals note on the tentative row, and in STORY-020 AC3, E5, E6 and E8 (the story re-cut, round 4 of RUN-2026-12-22-22). It reads the wait of `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` and the lift of D33, which rests on `decisions/DEC-032-one-mark-on-each-closure.md` and `decisions/DEC-023-overlap-judged-again-on-edit.md`, and changes none of them. G66, from the session's lens walk, reaches a time gone from the feed or shown free by that read; Sam Rivera answered A in `factory/runs/RUN-2026-12-22-15/sam-review.md`. G67, from MOD-001 R17, narrows it to a departure still clear of that time at that read; Sam Rivera answered A in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2, recorded in grill session 8; the story re-cut in RUN-2026-12-22-22 carries it in STORY-020 AC3, E5, E6 and E8.

Status: held · confidence medium (0.5) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Rule 14 keeps two counts and one mark on each closure, with no times; this answer stores nothing new and touches no booking or payment step, so the floor holds, as Sam Rivera wrote. [I]
- D33 reads: "A closure that ends when an edit to its departure lifts its close is not counted as never firmed up: it ends at the edit, and its mark goes with it, as when a feed is removed, a guide leaves or a company feed is untied." [E: prds/PRD-001-guide-calendar-sync.md]
- D50 reads: "When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works." [E: prds/PRD-001-guide-calendar-sync.md]
- MOD-001's walk of INV-10, step 20, found the read that opens the departure finds the time neither gone nor free, so "A's second count is 3 if it ends as an edit's lift and 4 if as a read's end with no mark". [E: models/MOD-001-departure-availability.md]
- MOD-001's walk of INV-10, step 25, where an edit moves the departure back over the time before the first read that works and the time is gone at that read, found: "D57's words end the closure there as an edit's lift, uncounted". [E: models/MOD-001-departure-availability.md]
- The second count is for tentative times that came to nothing; here the time stays in the feed, and the departure moved. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | As an edit's lift (D33): it ends uncounted and its mark goes | A second count for a tentative time that may later come to nothing [I] |
| B | As a read's end: the second count goes up by one if no mark was set | D7's meaning, as the tentative time did not come to nothing, the departure moved [I] |
| C | The closure lasts until the busy time leaves the feed or reads free, though the departure is open | Rule 14's tie between a closure and a closed departure [I] |
| G67 A | For G67, a read's end, counted, as at MOD-001 step 22: if a later edit has moved the departure back over the time by the first read that works, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked | D57's words as they stood, which gain a condition [E: factory/runs/RUN-2026-12-22-23/grill-transcript.md] |
| G67 B | For G67, an edit's lift, uncounted, with the departure back over the time at the read, as D57's words read before G67 | Step 22's reading: a closure whose departure sat over its time when the time went is uncounted, unlike any other [E: prds/PRD-001-guide-calendar-sync.md] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: "My answer: A." And: "The closure ends as an edit's lift (D33), uncounted, and its mark goes. The second count is for tentative times that came to nothing. Here the time did not come to nothing; the departure moved. D50 only makes the lift wait for a read. Counting it would add a false closure to the share I read at week six." [E: Sam Rivera, 2026-12-22] For G66: "A". [E: Sam Rivera, 2026-12-22] For G67, option G67 A in the table above, word for word from `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2: "My answer: A." And: "The closure ends as a read's end, and counts if it was never marked, as at step 22." And: "D57 needs its missing condition: it applies only while the departure is still clear of that time." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G64, rule 14 named two ends for a closure, a read that finds its last busy time gone or free and an edit's lift, and MOD-001's walk of step 20 found: "Neither of rule 14's ends names this one". [E: factory/runs/RUN-2026-12-22-13/drafts.md] |
| Trade-off | Such a closure counts only in the whole, as D33's do, so the week-six share leaves it out of the second count, and a tentative time that comes to nothing after the lift, or before the read that makes it while the departure is still clear of that time, is not counted; one whose departure an edit has moved back over it by that read counts as any other. [I] |
| Confidence | Medium (0.5), no higher than DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests. The week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow. [I] |
| Check date | 2027-06-30: at the week-six read, Sam Rivera asks each pilot guide who was told a feed could not be read whether they edited a departure's date, start time, length or meeting point while it was broken; the counts hold no times, so they cannot show the case. |

## Change log

- 2026-12-22: Decided by: "Carried in" names STORY-020 AC3, E5, E6 and E8, in place of STORY-019 AC4 and an E19 and E20 the story no longer holds, and G67's rows are STORY-020 AC3, E5, E6 and E8, in place of AC1 to AC3, E5 and E6, after round 4 of the story re-cut in RUN-2026-12-22-22; `sources` gains STORY-020 and that run's source check. Drafted in round 3 of PRD-001's grill session 10 (RUN-2026-12-22-30), on Sam Rivera's yes. No ruling changes, so Green under BUILD-STATUS's decision of 2026-12-22; the file still waits for its re-grade.
- 2026-12-22: Options and The choice: G67's two options are added as their own rows, G67 A and G67 B, and The choice's G67 sentence points at G67 A, so G67's answer no longer reads as the table's A. From the grade of session 8 in RUN-2026-12-22-25, finding 4, drafted in RUN-2026-12-22-23, round 3, on Sam Rivera's yes; `sources` gains session 8's transcript. The call is unchanged. Graded none until its re-grade.
- 2026-12-22: Decision, Decided by, Context, The choice and Trade-off: the closure ends as an edit's lift at that read only while the departure is still clear of that time; if an edit has moved the departure back over it by that read, the closure ends as a read's end and counts if it was never marked (PRD-001 D57), from PRD-001's grill session 8, G67, MOD-001 R17, answered by Sam Rivera in RUN-2026-12-22-21 and drafted in RUN-2026-12-22-23, on Sam Rivera's yes, with the Decision, Decided by, Trade-off and this line on Sam Rivera's change to S8-2, applied in Sam Rivera's words; `sources` gains Sam Rivera's answer; the track record gains a row of this date for the narrowed call. Graded none until its re-grade.
- 2026-12-22: drafted in RUN-2026-12-22-15 from PRD-001's grill session 7, G64 and G66, as a root decision of PRD-001 (D57), from MOD-001 R15 and Sam Rivera's answer in RUN-2026-12-22-13; applied on Sam Rivera's yes, with the Baseline's full stop, `sources` and the Carried in line on Sam Rivera's changes to S7-2 and S7-8, applied in Sam Rivera's words.
