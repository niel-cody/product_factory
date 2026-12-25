---
id: RUN-2026-12-20-21
type: run
title: Sam Rivera's edits to the PRD-001 stories after a sixth fail
status: draft
station: stories
owner: Sam Rivera
links: [IDEA-002, PRD-001, RUN-2026-12-20-20, RUN-2026-12-20-20-grade, RUN-2026-12-20-21-audit]
sources: [factory/runs/RUN-2026-12-20-20/grader.md]
updated: 2026-12-20
graded: pass
light: green
---

# IDEA-002 at station stories: the person's own edits after the sixth fail

## Asked
Sam Rivera, 2026-12-20, after the fail in RUN-2026-12-20-20: "Same again: draft a fix for each of the ten and for everything the set check flags, show me each line before and after, and I'll make them my own edits."

Sam Rivera, 2026-12-20, on the drafts: "Yes to all of them exactly as drafted. Drop 'payment screens, untouched' from STORY-004 and STORY-016. Tag STORY-014 AC8 and E11 with STORY-006 OQ1 and OQ2."

Sam Rivera, 2026-12-20, after the pass in this folder: yes to fixes for the grade's nine minors as the grade states them, and nothing wider; on STORY-019's week-six read: "Not planned: it is my one-off export, outside the build."; and "Once the nine minors are fixed, the stories are approved."

## Board
- IDEA-002 · station stories · 19 stories, `status: draft`, `graded: fail`, `light: red` · the set's grade failed in RUN-2026-12-20-15 to -20.

## Station
stories, skill prd-to-stories. The person's own edits go in a new folder with a fresh grader (run-the-line, After the grade). A rework against a grade needs no fresh source check (prd-to-stories step 5; source-check step 6). `check-set.mjs` has two new checks: every cited [E] path is in the story's sources, and no two criteria quote the same screen words in full. It flagged 3 items on the stories as they stand. Two kinds it cannot see were swept by hand: a row that rests on a tentative time with no tag for the question that holds Q3, and a Leaves open cell that names no test, Out of scope line or question.

## Gate
Green, write-workspace-draft, autonomy level 1. ~~Nothing is applied until Sam Rivera makes each edit their own.~~ Applied as Sam Rivera's own edits on their yes of 2026-12-20.

## Inputs passed
- failed run: `factory/runs/RUN-2026-12-20-20/`, its grade `grader.md`
- stories: `stories/STORY-001` to `STORY-019`
- workspace: the workspace root
