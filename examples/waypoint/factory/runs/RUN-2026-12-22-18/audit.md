---
id: RUN-2026-12-22-18-audit
type: run
title: Audit for RUN-2026-12-22-18, drafts after the grade
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-18-review, RUN-2026-12-22-18-drafts, RUN-2026-12-22-18-round-1, RUN-2026-12-22-17-grade]
sources: [factory/runs/RUN-2026-12-22-18/sam-review.md, factory/runs/RUN-2026-12-22-17/grader.md, factory/runs/RUN-2026-12-22-18/drafts.md, factory/runs/RUN-2026-12-22-9/sam-round-4.md, factory/runs/RUN-2026-12-22-9/sam-review-4.md]
updated: 2026-12-22
graded: none
light: amber
---

# Audit for RUN-2026-12-22-18, drafts after the grade

## What this run did

- Read the grade in RUN-2026-12-22-17 in full: pass, amber, one minor, in RISK-001. [E: factory/runs/RUN-2026-12-22-17/grader.md]
- Drafted S1-1 to S1-4 in `drafts.md`: 10 edits to 3 files (RISK-001 4, PRD-001 5, STORY-019 1), counted with `grep -c '^Before:$'`, no new files. S1-4's three are optional, and S1-2's one goes in only with B. Each before matched once on the real tree. Nothing is applied. [I]
- Sweep: `grep` for "adds no", "no risk" and "no new risk" in RISK-001 finds only the session 7 change log line. R17 is the only row that names a session 7 decision. [I]
- MOD-001 and the track record are not touched: the model station is applying to them. [I]

## Checks, on copies

- Copies: one with every item and B at S1-2, one with S1-1 and S1-3 and A at S1-2, each with `councils/` beside it. [I]
- Workspace check: passes on both copies and on the real tree. The eleven grade gates are gone now that DEC-030 and DEC-048 to DEC-056 read graded pass. A first run showed 2 problems in RUN-2026-12-22-16, the model station's run, while its `drafts-2.md` was being written. The copies were built again from the real tree once it was in. [I]
- Listings on RISK-001, PRD-001, STORY-019, this folder's files and `RUN-2026-12-22-9/sam-round-4.md`: `--hedges` and `--movers` none. `--stale` lists two quoted lines in `sam-round-4.md`, Sam Rivera's own words from round 4, which stay. `--unlabelled` lists 478 lines on the real tree and on both copies, the same lines, with this folder's files in. [I]
- Labels: the counts in the three files are the same on both copies as on the real tree, so every share is unchanged. [I]
- `check-set.mjs`: the same 11 lines. `count-words.mjs`: STORY-019 534 words and 9 criteria with S1-4 in, as before. [I]

## Outside the graded set

- `factory/runs/RUN-2026-12-22-9/sam-round-4.md` introduced "Sam Rivera's summary, word for word:" and then left the quote empty, as the grade noted. [E: factory/runs/RUN-2026-12-22-17/grader.md]
- The summary it meant is the opening paragraph of `sam-review-4.md`, the one paragraph between its title and "How I checked". "The rest of the answer", which follows, starts at "How I checked". It is filled in word for word, taken from the file by command. No graded file cites the line. [I]

## What waits, for the coordinator

- Sam Rivera's answers to S1-1 to S1-4: given and applied, in Part 2 below.

# Part 2: round 1 answered and applied

Sam Rivera answered in `sam-review.md` in this folder: S1-1 yes to edits 1 and 2, a change to edit 3; S1-2 B, low (0.4), with a change to its text; S1-3 and S1-4 yes, PRD-001 staying approved with exactly the drafted lines; the filled quote in `RUN-2026-12-22-9/sam-round-4.md` confirmed as Sam Rivera's words. [E: factory/runs/RUN-2026-12-22-18/sam-review.md]

## Applied

- On a copy of the real tree first, in order, each before matched once: S1-1's three edits, S1-2's one, S1-3's three, then S1-4's three, its change log line placed above S1-3's in the text S1-3 left. 10 edits to 3 files: RISK-001 4, PRD-001 5, STORY-019 1. [I]
- S1-2's after and the clause in S1-1's edit 3 are Sam Rivera's text, taken from `sam-review.md` by command, not retyped. The rest of edit 3 is the drafted after with B. [I]
- The three files were copied to the real tree, which matches the copy file for file. MOD-001 and the track record are not touched. [I]
- `sam-round-1.md` records each answer in its table and quotes the reply whole. [I]
- RISK-001 keeps `graded: pass` in its frontmatter, as no answer changed it. It goes to a regrade for this change, as the grade asked. [I]

## Checks on the real tree, each list given once

- Workspace check: passes. [I]
- On RISK-001, PRD-001, STORY-019, this folder's files and `RUN-2026-12-22-9/sam-round-4.md`: `--hedges` and `--movers` none. `--stale` lists the same two quoted lines in `sam-round-4.md`, Sam Rivera's words from round 4, which stay. `--unlabelled` lists 500 lines. The 22 new ones are in run files: 20 in `sam-round-1.md` (its quote of the reply and the line saying what was applied) and 2 in this file's Part 2. No artifact adds one. [I]
- Labels: PRD-001 and RISK-001 hold the same counts as before, so the shares stay at 0.49 and 0.47. [I]
- `check-set.mjs`: the same 11 lines. [I]

## What waits, for the coordinator

- A regrade of RISK-001 for S1-1 and S1-2.
- The grader's read of MOD-001, under its own run.

