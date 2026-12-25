---
id: RUN-2026-12-22-15-transcript
type: run
title: PRD-001 grill session 7, transcript
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-15-review, PRD-001, PRD-001-grill, MOD-001, DEC-002, DEC-023, DEC-029, DEC-032, DEC-048, DEC-051, RUN-2026-12-22-13-review]
sources: [factory/runs/RUN-2026-12-22-15/sam-review.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/sam-round-1.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 7, transcript

Grill session 7 goes on from session 6 (G62 and G63, in `factory/runs/RUN-2026-12-22-9/grill-transcript.md`). G numbers carry on from G64.

Mode: PRD. Subject: PRD-001 at approved, updated 2026-12-22, graded pass. The domain model's walk in RUN-2026-12-22-13 raised two breaks in rule 14's counts, R15 and R16 in MOD-001. They were put to Sam Rivera in `factory/runs/RUN-2026-12-22-13/sam-round-1.md`, part 2, and answered in `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2, with the floor they touch word for word and two figures each. Sam Rivera sent both to this session: "Both change rule 14, so both go to grill session 7, drafted for my yes on the exact lines." [E: factory/runs/RUN-2026-12-22-13/sam-review.md]

How they were asked. Both were put in writing, each with a recommended answer and its options, and answered in writing. They are recorded here, not asked again. Each turn copies the question and the recommended answer word for word from the round that put them, the options from MOD-001's row, then the floor as Sam Rivera showed it, then Sam Rivera's answer and figures word for word, then the outcome and the checks against earlier answers. One gap lens walk over both answers follows; it raised G66, put below with a recommended answer, asked in `factory/runs/RUN-2026-12-22-15/sam-round-1.md` and answered in `factory/runs/RUN-2026-12-22-15/sam-review.md`. A second pass adds nothing. Each change is drafted in `factory/runs/RUN-2026-12-22-15/drafts.md`; nothing is applied until Sam Rivera says yes.

## G64

MOD-001 R15, from `factory/runs/RUN-2026-12-22-13/sam-round-1.md`, part 2. Lens: words and measure, rule 14, D33 and D50.

The floor it touches, word for word, as Sam Rivera showed it in `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."

It keeps to all three of criterion 4: rule 14 keeps two counts and one mark on each closure, with no times, and the answer stores nothing new, reads nothing new and changes no booking or payment step.

**Question.** INV-10 step 20. D50 keeps a departure closed after an edit moves it clear of a tentative time held from a feed that cannot be read. The first read that works opens it, but the time is still in the feed, tentative and not free. Rule 14 ends a closure when the time goes or reads free, and leaves one uncounted when an edit lifts its close. Neither names this end. A's second count is 3 or 4.

Options, from MOD-001's row R15: A: as an edit's lift (D33): it ends uncounted and its mark goes; gives up a second count for a tentative time that may later come to nothing. B: as a read's end: the second count goes up by one if no mark was set; gives up D7's meaning, as the tentative time did not come to nothing, the departure moved. C: the closure lasts until the busy time leaves the feed or reads free, though the departure is open; gives up rule 14's tie between a closure and a closed departure.

Recommended: A: it ends as an edit's lift (D33), uncounted, and its mark goes. D33's reason fits: the departure moved, and the time stayed in the feed, still tentative. Cost: rule 14's line on an edit's lift gains D50's case. Confidence that the break is real: medium (0.5). In the recommendation: medium (0.5), no higher than DEC-048 or DEC-032.

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2:

> **R15. My answer: A.** The closure ends as an edit's lift (D33), uncounted, and its mark goes. The second count is for tentative times that came to nothing. Here the time did not come to nothing; the departure moved. D50 only makes the lift wait for a read. Counting it would add a false closure to the share I read at week six. A's second count in step 20 is 3. [I]

> Confidence that the break is real: medium (0.5). In my answer: medium (0.5), no higher than DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests. The week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow. [I]

Outcome: taken, as recommended. Decision: PRD-001 D57, a root decision (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`): it touches DEC-002 criterion 4, the hard floor, and reads rule 14's counts, the measure the tentative row reads, as D51 does.

Checked against earlier answers: D33 (G33) ends a closure uncounted at an edit's lift, because the departure moved and the time stayed in the feed; D57 keeps that reason, and D50 (G57) only makes the lift wait for a read. D31 (G31) ends a closure at a read that finds its last busy time gone or shown free; D57's read finds the time still in the feed, so D31's end does not reach it. If that read finds the time moved back over the departure, the departure stays closed and the closure goes on (D30, G30). No clash.

---

## G65

MOD-001 R16, from `factory/runs/RUN-2026-12-22-13/sam-round-1.md`, part 2. Lens: words and measure, rule 14, D26 and D53.

The floor it touches, word for word, as Sam Rivera showed it in `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."

It keeps to all three of criterion 4: rule 14 keeps two counts and one mark on each closure, with no times, and the answer stores nothing new, reads nothing new and changes no booking or payment step.

**Question.** INV-10 step 21. A tentative time overlaps a departure set to keep open, so it stays open. The office switches it to close, and it closes at once (D53). Rule 14 counts a closure when a departure open to new bookings closes because a busy time now overlaps it. Is the switch's close one? E's first count is 1 or 2.

Options, from MOD-001's row R16: A: yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it; gives up a count that measures only what the busy time did, since the office's choice closed it. B: no, only a read or an edit starts a closure; gives up a count of a departure a tentative time kept closed, which can still come to nothing.

Recommended: A: yes. The departure goes from open to closed with a busy time over it, as D26 counts. Cost: rule 14 gains a word for the switch, and STORY-019 an example. Confidence that the break is real: medium (0.5). In the recommendation: low (0.4), no higher than DEC-051.

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2:

> **R16. My answer: A.** The switch's close is a closure. The departure goes from open to closed with a busy time over it, as D26 counts. If that time is tentative and comes to nothing, it closed the departure for nothing, which is what the second count is for. E's first count in step 21 is 2. [I]

> Confidence that the break is real: medium (0.5). In my answer: low (0.4), no higher than DEC-051 (0.4), whose switch it counts; DEC-029 (0.5), whose one closure per departure it applies, sits above it. The week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows. [I]

Outcome: taken, as recommended. Decision: PRD-001 D58, a root decision (`decisions/DEC-056-a-switch-to-close-starts-a-closure.md`): it touches DEC-002 criterion 4, the hard floor, and reads rule 14's counts, as D51 does.

Checked against earlier answers: D26 (G26) counts one closure each time a departure open to new bookings closes because a busy time overlaps it; a departure kept open is open to new bookings, and the switch closes it with a busy time over it, so D58 reads D26 as Sam Rivera did. D53 (G60) closes it at once. A switch back to keep open never reopens it while the feed reads busy (D25, G25), so the closure goes on until the time goes, and ends as any other. On a departure that names two pilot guides, it joins each one's first count, with one mark (D51, G58). No clash.

---

## The gap lens walk

One pass over D57 and D58 with rule 14, D26, D30, D31, D33, D50, D51 and D53, through every lens:

- Edges, D58: a departure closed by hand is not open to new bookings, so a switch to close there starts no closure, as a busy time landing on it starts none (rule 14's first sentence). Settled from sources.
- States and timing, D58: a switch to close while the busy time's feed cannot be read closes against the busy times already held (D53), and D58 counts it; the closure ends only at a read that works (rule 6). Settled from sources.
- States and timing, D58: a switch back to keep open while the closure lasts does not reopen the departure while the feed reads busy (rule 3, D25), so the closure goes on and ends as any other. Settled from sources.
- Knock-on effects, D58: on a departure that names two pilot guides, the closure joins each one's first count, with one mark (D51). Settled from sources.
- States and timing, D57: if the first read that works finds the time moved back over the departure, the departure stays closed and the closure goes on (D30); D57 does not reach it. Settled from sources.
- Words and measure, rule 1 and Q2: neither answer stores anything new, so rule 1, Scope (Read busy and free times only) and Q2 stand, and DEC-002 criterion 4 holds. Settled from sources.
- Words and measure, D57 against D31: if the time goes from the feed, or is marked free, before the first read that works, that read finds it gone or free. Rule 14's third sentence then ends the closure as a read's end, counted unless marked, while with a feed that can be read the same edit would have ended it uncounted. The sources do not settle which. This is G66.

A second pass over G66's recommended answer, D57 and D58 adds nothing.

## G66

Raised in this session's lens walk. Lens: words and measure, rule 14, D31, D50 and D57.

The floor it touches, word for word, as Sam Rivera showed it in `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."

It keeps to all three of criterion 4: rule 14 keeps two counts and one mark on each closure, with no times, and the answer stores nothing new, reads nothing new and changes no booking or payment step.

**Question.** When an edit moves a departure clear of a tentative time held from a feed that cannot be read (D50), and that time goes from the feed, or is marked free, before a read works, the first read that works finds it gone or free and opens the departure. Does the closure end as an edit's lift, uncounted, as D57 has it for a time still in the feed, or as a read's end, so the second count goes up by one if no mark was set?

Options: A: as an edit's lift, uncounted, and its mark goes, as D57; gives up a second count for a tentative time that did come to nothing, though the edit had moved the departure off it first. B: as a read's end, as rule 14's third sentence reads: the second count goes up by one unless a mark was set; gives up D57's reason, so one edit counts or not by whether the feed was broken, since with a feed that can be read the edit lifts the close at once and the time going later moves neither count (rule 14's last tester line, D33).

Recommended: A: as an edit's lift, uncounted, and its mark goes. Sam Rivera's reason at R15 reaches it: "D50 only makes the lift wait for a read." With a feed that can be read, the same edit ends the closure uncounted and the time going later moves neither count (D33), so a broken feed should not change the count. DEC-032's call stands: after the edit the time no longer overlaps the departure, and what keeps it closed is rule 6's guard (D50), not the time. Cost: rule 14's D57 line, D57 and DEC-055 name a time gone or shown free too, and STORY-019 gains an example. Confidence in the recommendation: medium (0.5), no higher than DEC-048 (0.5), DEC-032 (0.5) and DEC-023 (0.5), as R15's; the week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow.

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-15/sam-review.md`, part 1, the words Sam Rivera gave for this transcript:

> A

Sam Rivera's figure, in part 1 of that file: medium (0.5), no higher than DEC-048, DEC-032 and DEC-023, as R15's, with the same mover. Sam Rivera showed the floor word for word there, as above.

Outcome: taken, as recommended. Decision: PRD-001 D57, which it widens to a time gone from the feed or shown free by the first read that works (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`).

Checked against earlier answers: D31 (G31) ends a closure at a read that finds its last busy time gone or shown free; after the edit the time no longer overlaps the departure, and rule 6's guard (D50) holds it, so D31's call stands. D33 (G33) and D57 (G64) give the reason. No clash.
