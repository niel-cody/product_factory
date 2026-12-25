---
id: RUN-2026-12-22-18-review
type: run
title: Sam Rivera's answers after the grade of sessions 5 to 7
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-18-round-1, RUN-2026-12-22-18-drafts, RUN-2026-12-22-17-grade, RISK-001, PRD-001, STORY-019, MOD-001, DEC-002, DEC-055, DEC-056]
sources: [factory/runs/RUN-2026-12-22-18/sam-round-1.md, factory/runs/RUN-2026-12-22-18/drafts.md, factory/runs/RUN-2026-12-22-17/grader.md, factory/runs/RUN-2026-12-22-9/sam-round-4.md, factory/runs/RUN-2026-12-22-9/sam-review-4.md, prds/RISK-001-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, models/MOD-001-departure-availability.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-056-a-switch-to-close-starts-a-closure.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers after the grade of sessions 5 to 7

S1-1: change, in edit 3 only. S1-2: B, with a change to its text. S1-3: yes, and PRD-001 stays approved with exactly those three lines. S1-4: yes, and PRD-001 stays approved with exactly the note's sentence and its change log line, with STORY-019's quote following. The quote filled in `RUN-2026-12-22-9/sam-round-4.md` is my words.

## How I checked

- **Befores.** The 10 edits each match once. 9 match in their real files. S1-4's change log edit matches once in the text S1-3 leaves.
- **Copy.** I applied the whole set, with my changes, to a copy. The workspace check passes there, with the held gates gone; the only exceptions are links to folders outside the copy, which it cannot resolve. `--stale`, `--hedges` and `--movers` list nothing on RISK-001, PRD-001 or STORY-019.
- **Shares.** No share moves: RISK-001 0.47, PRD-001 0.49 (120, 112 and 11), STORY-019 as it was. STORY-019's quote of the Goals note still matches PRD-001's note exactly.
- **Grades.** All 56 decision files read graded pass, so S1-3's Related line, "each graded pass", is true of every decision it lists.
- **The filled quote.** The summary filled into `factory/runs/RUN-2026-12-22-9/sam-round-4.md` is the opening paragraph of my `sam-review-4.md`, word for word, matched once. Nothing was added or left out.

## Part 1: RISK-001

| Item | Answer |
|---|---|
| S1-1 | Edits 1 and 2: yes. Edit 3: change, below, to follow my S1-2 text. Edit 2 rewrites a change log line that went in on my yes to S7-4. I say yes: the new wording still shows what session 7 did, and says plainly that it left D58 out. |
| S1-2 | B: low (0.4). Change, below. "MOD-001's walk of INV-10 … at the model station, would show how far the share can move" can no longer be a mover, because that walk is done: RUN-2026-12-22-16 found no break. The week-six count is what can still move the figure. The cell should also name DEC-055, since R17's control now counts D57's ends only in the whole. |

### S1-2: R17's figure

**The floor it touches, word for word.** DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md] It keeps to all three. A figure in the register stores nothing, reads nothing and touches no booking or payment step. [I]

**Confidence in my answer: low (0.4), no higher than DEC-056 (0.4), whose switch closures the share now counts.** DEC-055 (0.5) and the grill's session 3 risk on the share (0.5) sit above it. The week-six count would lower it, or raise it no higher than DEC-056 allows. [I]

Edit 1 of S1-2 (`prds/RISK-001-guide-calendar-sync.md`). In the real file, this text, matched once:

```text
| medium (0.5), no higher than the grill's session 3 risk on the share (0.5): the week-six count reads it, and MOD-001's walk of INV-10 under D33, still to be done at the model station, would show how far the share can move |
```

becomes, in place of the drafted after:

```text
| low (0.4), no higher than DEC-056 (0.4), whose switch closures the share now counts, or the grill's session 3 risk on the share (0.5), with DEC-055 (0.5), whose ends it counts only in the whole, above it; MOD-001's walk of INV-10 under D33, D57 and D58 found no break in RUN-2026-12-22-16; the week-six count would lower it, or raise it no higher than DEC-056 allows |
```

### S1-1, edit 3: the new top line

Edit 3 of S1-1 (`prds/RISK-001-guide-calendar-sync.md`). In the drafted after with B, this text, matched once:

```text
R17's confidence is low (0.4), no higher than DEC-056, and its mover names MOD-001's walk of INV-10 under D33, D57 and D58;
```

becomes:

```text
R17's confidence is low (0.4), no higher than DEC-056, with DEC-055 above it, and its mover is the week-six count, since MOD-001's walk of INV-10 under D33, D57 and D58 found no break in RUN-2026-12-22-16, on Sam Rivera's change to S1-2, applied in Sam Rivera's words;
```

The rest of the drafted line stands. The after with A is not used.

## Part 2: PRD-001, both Amber

| Item | Answer |
|---|---|
| S1-3 · Amber | Yes. PRD-001 stays approved with exactly these three lines: `links` gaining DEC-048 to DEC-056, the Related line as drafted, and the change log line as drafted. The grades in RUN-2026-12-22-17 cleared the condition I set. |
| S1-4 · Amber | Yes. PRD-001 stays approved with exactly the note's sentence as drafted and the change log line as drafted, above S1-3's. STORY-019's quote of the note follows, as drafted. The note is what I read at week six. It should say what rule 14's tester line, R17 and session 7's sharpest risk already say: switch closures can make the share read high. [I] |

## Part 3: the quote in round 4

It is mine, word for word. It is the whole opening paragraph of `factory/runs/RUN-2026-12-22-9/sam-review-4.md`.
