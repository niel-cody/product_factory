---
id: RUN-2026-12-22-18-round-1
type: run
title: For Sam Rivera, round 1, after the grade in RUN-2026-12-22-17
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-18-review, RUN-2026-12-22-18-drafts, RUN-2026-12-22-17-grade, RISK-001, PRD-001, STORY-019]
sources: [factory/runs/RUN-2026-12-22-18/sam-review.md, factory/runs/RUN-2026-12-22-18/drafts.md, factory/runs/RUN-2026-12-22-17/grader.md]
updated: 2026-12-22
graded: none
light: amber
---

# For Sam Rivera, round 1, after the grade in RUN-2026-12-22-17

The set from grill sessions 5 to 7 passed at amber, and DEC-030 and DEC-048 to DEC-056 are now graded pass. The grade found one minor: RISK-001's R17 control never names D58, and its session 7 change log line says "D58 adds no risk". Each item is in `drafts.md` in this folder with its exact befores and afters: 10 edits, counted with a command. Please answer each yes, no or change in `sam-review.md` in this folder. Nothing is applied until you answer.

## Part 1: RISK-001

| Item | What it does | Your answer |
|---|---|---|
| S1-1 | R17's control names D58's switch closures among those that can make the week-six share read high. The session 7 change log line says it left D58 out, in place of "D58 adds no risk", and a new top line records this change. No other control in the register says a session 7 decision adds no risk. || Edits 1 and 2: yes. Edit 3: change, below, to follow my S1-2 text. Edit 2 rewrites a change log line that went in on my yes to S7-4. I say yes: the new wording still shows what session 7 did, and says plainly that it left D58 out. |
| S1-2 | Your call on R17's figure. A: stays medium (0.5). B: low (0.4), no higher than DEC-056, which its control now reads, with its mover naming INV-10's walk under D33, D57 and D58. Recommended: B. || B: low (0.4). Change, below. "MOD-001's walk of INV-10 … at the model station, would show how far the share can move" can no longer be a mover, because that walk is done: RUN-2026-12-22-16 found no break. The week-six count is what can still move the figure. The cell should also name DEC-055, since R17's control now counts D57's ends only in the whole. |

RISK-001 goes to a regrade once these are in.

## Part 2: PRD-001

| Item | What it does | Your answer |
|---|---|---|
| S1-3 · **Amber** | `links` gain DEC-048 to DEC-056, each graded pass. The Related line drops "DEC-048 to DEC-056 at draft until their grade", and a change log line records it. PRD-001 stays approved with exactly these three lines if you say yes. || Yes. PRD-001 stays approved with exactly these three lines: `links` gaining DEC-048 to DEC-056, the Related line as drafted, and the change log line as drafted. The grades in RUN-2026-12-22-17 cleared the condition I set. |
| S1-4 · **Amber**, optional | The Goals note names D58's switch closures where it says what can make the share read high, with its change log line, and STORY-019's quote of the note follows. The grade says this is not needed. PRD-001 stays approved with exactly the note's sentence and the change log line if you say yes. || Yes. PRD-001 stays approved with exactly the note's sentence as drafted and the change log line as drafted, above S1-3's. STORY-019's quote of the note follows, as drafted. The note is what I read at week six. It should say what rule 14's tester line, R17 and session 7's sharpest risk already say: switch closures can make the share read high. [I] |

## What I called for you

- S1-1, S1-3: yes, to fix the minor and clear the held gates.
- S1-2: B, as a figure may be no higher than any part it rests on. [I]
- S1-4: yes, so the note, rule 14 and R17 say the same thing; a no leaves the note true, only shorter. [I]

## What the checks found

On copies with the items applied, both ways at S1-2: the workspace check passes, with the held grade gates gone. The listings find no hedges and no movers. `--stale` lists only two quoted lines in an old round file, and `--unlabelled` finds no new line. Every share is unchanged, and `check-set.mjs` lists the same 11 lines.

## Sam Rivera's answers, recorded

Sam Rivera answered on 2026-12-22 in `sam-review.md` in this folder: S1-1 yes to edits 1 and 2 and a change to edit 3; S1-2 B, low (0.4), with a change to its text; S1-3 and S1-4 yes, PRD-001 staying approved with exactly the drafted lines; the filled quote in `RUN-2026-12-22-9/sam-round-4.md` confirmed as Sam Rivera's words. The whole answer, word for word:

> S1-1: change, in edit 3 only. S1-2: B, with a change to its text. S1-3: yes, and PRD-001 stays approved with exactly those three lines. S1-4: yes, and PRD-001 stays approved with exactly the note's sentence and its change log line, with STORY-019's quote following. The quote filled in `RUN-2026-12-22-9/sam-round-4.md` is my words.
>
> ## How I checked
>
> - **Befores.** The 10 edits each match once. 9 match in their real files. S1-4's change log edit matches once in the text S1-3 leaves.
> - **Copy.** I applied the whole set, with my changes, to a copy. The workspace check passes there, with the held gates gone; the only exceptions are links to folders outside the copy, which it cannot resolve. `--stale`, `--hedges` and `--movers` list nothing on RISK-001, PRD-001 or STORY-019.
> - **Shares.** No share moves: RISK-001 0.47, PRD-001 0.49 (120, 112 and 11), STORY-019 as it was. STORY-019's quote of the Goals note still matches PRD-001's note exactly.
> - **Grades.** All 56 decision files read graded pass, so S1-3's Related line, "each graded pass", is true of every decision it lists.
> - **The filled quote.** The summary filled into `factory/runs/RUN-2026-12-22-9/sam-round-4.md` is the opening paragraph of my `sam-review-4.md`, word for word, matched once. Nothing was added or left out.
>
> ## Part 1: RISK-001
>
> | Item | Answer |
> |---|---|
> | S1-1 | Edits 1 and 2: yes. Edit 3: change, below, to follow my S1-2 text. Edit 2 rewrites a change log line that went in on my yes to S7-4. I say yes: the new wording still shows what session 7 did, and says plainly that it left D58 out. |
> | S1-2 | B: low (0.4). Change, below. "MOD-001's walk of INV-10 … at the model station, would show how far the share can move" can no longer be a mover, because that walk is done: RUN-2026-12-22-16 found no break. The week-six count is what can still move the figure. The cell should also name DEC-055, since R17's control now counts D57's ends only in the whole. |
>
> ### S1-2: R17's figure
>
> **The floor it touches, word for word.** DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md] It keeps to all three. A figure in the register stores nothing, reads nothing and touches no booking or payment step. [I]
>
> **Confidence in my answer: low (0.4), no higher than DEC-056 (0.4), whose switch closures the share now counts.** DEC-055 (0.5) and the grill's session 3 risk on the share (0.5) sit above it. The week-six count would lower it, or raise it no higher than DEC-056 allows. [I]
>
> Edit 1 of S1-2 (`prds/RISK-001-guide-calendar-sync.md`). In the real file, this text, matched once:
>
> ```text
> | medium (0.5), no higher than the grill's session 3 risk on the share (0.5): the week-six count reads it, and MOD-001's walk of INV-10 under D33, still to be done at the model station, would show how far the share can move |
> ```
>
> becomes, in place of the drafted after:
>
> ```text
> | low (0.4), no higher than DEC-056 (0.4), whose switch closures the share now counts, or the grill's session 3 risk on the share (0.5), with DEC-055 (0.5), whose ends it counts only in the whole, above it; MOD-001's walk of INV-10 under D33, D57 and D58 found no break in RUN-2026-12-22-16; the week-six count would lower it, or raise it no higher than DEC-056 allows |
> ```
>
> ### S1-1, edit 3: the new top line
>
> Edit 3 of S1-1 (`prds/RISK-001-guide-calendar-sync.md`). In the drafted after with B, this text, matched once:
>
> ```text
> R17's confidence is low (0.4), no higher than DEC-056, and its mover names MOD-001's walk of INV-10 under D33, D57 and D58;
> ```
>
> becomes:
>
> ```text
> R17's confidence is low (0.4), no higher than DEC-056, with DEC-055 above it, and its mover is the week-six count, since MOD-001's walk of INV-10 under D33, D57 and D58 found no break in RUN-2026-12-22-16, on Sam Rivera's change to S1-2, applied in Sam Rivera's words;
> ```
>
> The rest of the drafted line stands. The after with A is not used.
>
> ## Part 2: PRD-001, both Amber
>
> | Item | Answer |
> |---|---|
> | S1-3 · Amber | Yes. PRD-001 stays approved with exactly these three lines: `links` gaining DEC-048 to DEC-056, the Related line as drafted, and the change log line as drafted. The grades in RUN-2026-12-22-17 cleared the condition I set. |
> | S1-4 · Amber | Yes. PRD-001 stays approved with exactly the note's sentence as drafted and the change log line as drafted, above S1-3's. STORY-019's quote of the note follows, as drafted. The note is what I read at week six. It should say what rule 14's tester line, R17 and session 7's sharpest risk already say: switch closures can make the share read high. [I] |
>
> ## Part 3: the quote in round 4
>
> It is mine, word for word. It is the whole opening paragraph of `factory/runs/RUN-2026-12-22-9/sam-review-4.md`.

Applied on 2026-12-22, in order, S1-1 to S1-4, with S1-1's edit 3 and S1-2's edit in Sam Rivera's words and S1-4's change log line after S1-3's. `audit.md` records the checks.

