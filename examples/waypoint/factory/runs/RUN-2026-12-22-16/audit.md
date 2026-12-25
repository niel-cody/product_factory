---
id: RUN-2026-12-22-16-audit
type: run
title: Audit of the MOD-001 drafts, RUN-2026-12-22-16
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-16-drafts, RUN-2026-12-22-16-drafts-2, RUN-2026-12-22-16-review, MOD-001, PRD-001, PRD-001-grill, DEC-048, DEC-049, DEC-050, DEC-051, DEC-052, DEC-053, DEC-054, DEC-055, DEC-056]
sources: [factory/runs/RUN-2026-12-22-16/sam-review.md, factory/runs/RUN-2026-12-22-16/sam-review-2.md, factory/runs/RUN-2026-12-22-16/drafts-2.md, models/MOD-001-departure-availability.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-056-a-switch-to-close-starts-a-closure.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/sam-review-2.md]
updated: 2026-12-22
graded: none
light: green
---

# Audit of the MOD-001 drafts, RUN-2026-12-22-16

The doer's self-audit on MOD-001 with the drafts in `drafts.md` applied to copies. Nothing in the real MOD-001 was changed.

## What was read

- `skills/domain-model/SKILL.md` and `references/corrections.md`, as in RUN-2026-12-22-13.
- PRD-001 as grill session 7 left it: rule 14 whole, D57, D58 and the change log; the grill record's session 7; DEC-055 and DEC-056.
- From RUN-2026-12-22-15: `drafts*.md`, `grill-transcript.md`, `sam-round-*.md` and `sam-review*.md`, where they touch MOD-001. Not its `audit.md`.
- MOD-001 as it stands, whole, and the lines session 7 changed in it: the Links line, R15 and R16, the note under the table, the Baseline and two change log lines; the track record rows for R15, R16, DEC-055 and DEC-056.

## The walk

- D57 and D58 amend rule 14 only. Each invariant was read against them: INV-1 (nothing new stored), INV-3 and INV-5 (the switch's close moves no close), INV-6 (D57's read reopens nothing a busy time still overlaps) and INV-10 (both). INV-2, INV-4, INV-7, INV-8 and INV-9 share no term with them. 8 new pairs, 2 changes, the rest holds.
- INV-10's identity was read against steps 1 to 24. Steps 1 to 19 are unchanged. Step 20: 11 and 3. Step 21: E 2 and 1. Step 22 (an edit back before the read): 11 and 4. Step 23 (G66, the time gone before the read): 11 and 3. Step 24 (a switch while the feed cannot be read): E 2 and 1. Each holds.
- Step 22 is a window session 7 did not walk. Rule 14 counts a closure when a departure open to new bookings closes; D1 never opened, and D57 needs the read to find the time clear of the departure, so the closure goes on. The walk reads it from those words, and Part 2 of `sam-round-1.md` asks Sam Rivera to confirm it. It is not a break: the sources answer it.
- Session 7's rows against the skill's rules. R15 and R16: each figure is within its cap, but neither names the decision that settled it, DEC-055 (0.5) or DEC-056 (0.4), as R13 names DEC-053 at Sam Rivera's change; MW-7 drafts that. No quotation marks; the track notes say "the call"; the Links line and change log lines read true; the Baseline said the walk read PRD-001 before session 7, which MW-8 replaces.

## Checks

- Before, on the real workspace: `node scripts/check-workspace.mjs examples/waypoint` gives 11 problems, all PRD-001 citing DEC-030 and DEC-048 to DEC-056 before their grades, and DEC-030 itself. None is MOD-001's. On MOD-001, `--stale`, `--hedges` and `--movers` list nothing; `--unlabelled` lists 58 lines.
- Copy A, MW-1 to MW-9 applied: `node scripts/check-workspace.mjs <copy> --unlabelled <MOD-001> --hedges <MOD-001> --movers <MOD-001> --stale <MOD-001>` gives the same 11 problems and no other; no stale, hedge or mover line; 56 unlabelled lines, since steps 20 and 21 now carry labels.
- Copy B, MW-20 applied too, with DEC-030 and DEC-048 to DEC-056 set to graded pass: the check passes.
- Copy C, MW-20 applied while the decisions stay graded none: 9 more problems, one for each of DEC-048 to DEC-056. MW-20 waits.
- Edits counted by command: `grep -c '^Before:' drafts.md` gives 35; MW-1 to MW-9 hold 32, MW-20 holds 3.
- Every before was matched exactly once in the real MOD-001. Every backing quote below was matched word for word in the file it names.

## Recounts

- Evidence: before, 263 `[E]`, 72 `[I]` and 7 `[A]`, 0.77. After, 277 `[E]`, 78 `[I]` and 7 `[A]`, 0.77. The share stays, so `evidence` does not change and MW-9 says so.
- Items: rules 1 to 17 (17), rows of who may change it (11), D1 to D58 (58), DEC-002-C1 to C9 and criterion 4 (10), DEC-020 calls 2 to 36 (35): 131, so 1310 pairs.
- Pairs: 257 listed now, each once. After: 265, each once, 1045 left out.

## Backing words

| Key | File | Backing words |
|---|---|---|
| P-D57 | `prds/PRD-001-guide-calendar-sync.md` | "the closure ends at that read as an edit's lift: uncounted, and its mark goes" |
| P-D57b | `prds/PRD-001-guide-calendar-sync.md` | "finds that time still in the feed and clear of the departure, or gone from the feed or shown free" |
| P-D58 | `prds/PRD-001-guide-calendar-sync.md` | "the close is a closure in rule 14's counts: the pilot guide's first count goes up by one, and the closure ends, and counts, as any other" |
| P-r14a | `prds/PRD-001-guide-calendar-sync.md` | "one each time a departure open to new bookings closes because a busy time now overlaps it" |
| GR-7a | `prds/PRD-001-grill.md` | "a switch while the feed cannot be read closes against the busy times already held and is counted, and the closure ends only at a read that works (rule 6)" |
| GR-7b | `prds/PRD-001-grill.md` | "a time that moves back over the departure by D57's read keeps it closed, and the closure goes on (D30)" |
| GR-7c | `prds/PRD-001-grill.md` | "neither answer stores anything new, so rule 1, Scope and Q2 stand" |
| GR-7d | `prds/PRD-001-grill.md` | "STORY-019's re-cut, which goes to prd-to-stories" |

## Every label the drafts add

One row per label, in the order they fall in `drafts.md`. `[E]` rows name the backing keys above; `[I]` rows give the reasoning.

| # | Item | Label | Claim, end of clause | Backing or reasoning |
|---|---|---|---|---|
| 1 | MW-2 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …moved clear while the feed could not be read ends, uncounted, at the first read that works (D57) | P-D57, P-D57b |
| 2 | MW-5 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …the closure ends at that read as an edit's lift, and its mark goes / 11 / 3 / 3 <= 11 / yes (D57) | P-D57 |
| 3 | MW-5 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …2 / yes: the switch's close is a closure, and it counts when T10 goes, as it was never marked (D58) | P-D58 |
| 4 | MW-5 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …D1 never opened, so the edit back starts no closure, and the first goes on and counts when T9 goes | P-r14a |
| 5 | MW-5 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …/ 11 / 3 / 3 <= 11 / yes: the closure ends at that read as an edit's lift, uncounted (D57, G66) | P-D57b |
| 6 | MW-5 | `[E: prds/PRD-001-grill.md]` | …/ 1 <= 2 / yes: the switch's close counts, and the closure ends only at a read that works (rule 6) | GR-7a |
| 7 | MW-5 | `[I]` | …and D58 settled it on the first, so E's first count is 2, and the second 1 when T10 goes unmarked | Arithmetic of step 21 under D58. |
| 8 | MW-5 | `[E: prds/PRD-001-grill.md]` | …against the busy times already held and is counted, and the closure ends only at a read that works | GR-7a |
| 9 | MW-5 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …before any read works. Rule 14 counts a closure each time a departure open to new bookings closes | P-r14a |
| 10 | MW-5 | `[I]` | …the edit back closes nothing new and the first closure goes on, with no mark, to count when T9 goes | Reading of rule 14's "open to new bookings": D1 never opened under D50. |
| 11 | MW-5 | `[E: prds/PRD-001-grill.md]` | …is the case the lens walk settles for a time that moves back over the departure by D57's read (D30) | GR-7b |
| 12 | MW-5 | `[I]` | …by D57's read (D30) [E: prds/PRD-001-grill.md], with the departure moving in place of the time | The lens walk settles a time moving back; step 22 moves the departure instead. |
| 13 | MW-6 | `[E: prds/PRD-001-grill.md]` | …mark on a held seat is new stored data [E: prds/PRD-001-grill.md]; D57 and D58 store nothing new | GR-7c |
| 14 | MW-6 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …between [I]. INV-3 gains the switch. R14, settled by D53. D58 counts the switch's close in rule 14 | P-D58 |
| 15 | MW-6 | `[I]` | …counts the switch's close in rule 14 [E: prds/PRD-001-guide-calendar-sync.md] and moves no close | D58 is about counts only; no rule line it touches closes or lifts. |
| 16 | MW-6 | `[I]` | …B's judging gains the switch. R14, settled by D53. D58 counts that close and moves no B | As label 15, for B. |
| 17 | MW-6 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …an edit gains D50's exception. R10, settled by D50. At that read the closure ends uncounted (D57) | P-D57 |
| 18 | MW-6 | `[I]` | …read the closure ends uncounted (D57) [E: prds/PRD-001-guide-calendar-sync.md], and B = 0 as before | B at the read follows rules 2 and 6, as walk step 21 of INV-5. |
| 19 | MW-6 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …the closure at the read that opens the departure, with the time still in the feed but clear of it | P-D57b |
| 20 | MW-6 | `[I]` | …[E: prds/PRD-001-guide-calendar-sync.md], so nobody reopens a departure a busy time still overlaps | INV-6 gained the overlap in RUN-2026-12-22-8. |
| 21 | MW-6 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …read that works as an edit's lift, uncounted, whether T9 is then still in the feed or gone (D57) | P-D57, P-D57b |
| 22 | MW-6 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …the switch's close is a closure in rule 14's counts, and it ends and counts as any other (D58) | P-D58 |
| 23 | MW-8 | `[E: prds/PRD-001-grill.md]` | …line, as recommended (D57, D58), and STORY-019 gained lines and waits on prd-to-stories' re-cut | GR-7d |

## Unlabelled lines

The 56 lines on copy A are the 58 the real MOD-001 lists, less INV-10 steps 20 and 21, which now end `yes` with their source. The new steps 22 to 24 each carry a label. The header lines MW-1 changes stay records of the runs.

## A dependency found

- DEC-055 and DEC-056 each quote MOD-001's walk of INV-10, steps 20 and 21, with `[E: models/MOD-001-departure-availability.md]`. The first draft of MW-5 rewrote those lines, and the copy check then failed both decisions' quotes. MW-5 keeps the quoted words, as what the walk found before D57 and D58. Any later edit to those two lines must keep them, or change DEC-055 and DEC-056 with it.

## Slips caught before the drafts went to Sam Rivera

For `skills/domain-model/references/corrections.md`, which is outside `examples/waypoint`:

- The first MW-5 replaced the step 20 and 21 prose that DEC-055 and DEC-056 quote. Check: before rewriting a line, search the workspace for quotes of it.
- The first INV-10 identity exempted any closure whose departure an edit had moved clear while the feed could not be read, which made step 22 read 3, not 4. Check: read a new identity against the new steps too, not only the steps it was written for.

## Round 1 answered and applied, 2026-12-22

Sam Rivera answered in `sam-review.md`: 6 yes, 4 changes (MW-2 edits 2 and 3, MW-5 edit 4, MW-8 edit 2, MW-9 edit 1), step 22 yes and not a break, yes to a short round for R5, R7, R9, R12 and R14, and MW-20 waits. The answers are recorded word for word in `sam-round-1.md`, Part 4 and the answer column.

- **The round was wrong about Sam Rivera's words.** `sam-round-1.md` said no item changes Sam Rivera's own words. MW-7 does: R15's and R16's caps went in on Sam Rivera's change to MF-17 in RUN-2026-12-22-13, in Sam Rivera's words, and MW-7 adds DEC-055 and DEC-056 to them. Sam Rivera caught it and said yes to MW-7 all the same. Check for `corrections.md`: before saying an item leaves the owner's words alone, look up which run and which answer put each before line in.
- **Applied.** MW-1 to MW-9 went into the real MOD-001, with the four changes in Sam Rivera's exact words. The script matched each of the 32 befores once in the real file first, and asserted each change's text once in its drafted after. The result matches, byte for byte, a copy built the same way. MW-20 was not applied.
- **Not touched.** Only MOD-001 changed. The track record needs no row, as Part 3 says. No PRD-001, grill record or decision file was opened for writing; a grader is reading that set.
- **Checks after the apply.** `node scripts/check-workspace.mjs examples/waypoint --stale <MOD-001> --hedges <MOD-001> --movers <MOD-001> --unlabelled <MOD-001>`: pass. No stale, hedge or mover line; 56 unlabelled lines, the same 56 as copy A. Pairs: 265 listed, each once. Labels: 277 `[E]`, 78 `[I]`, 7 `[A]`, 0.77. DEC-055's and DEC-056's quotes of the walk each still match once.
- **The check now passes where it gave 11 problems.** By the time of this apply, DEC-030 and DEC-048 to DEC-056 read `graded: pass` in the tree. That is the grader's work, not this run's. It means MW-20's condition may now be met; MW-20 still waits for the coordinator and Sam Rivera, as asked.
- **Two counts of `[A]`.** Sam Rivera counts 5 assumed; `cc.mjs` counts 7, because it also counts the two in fenced blocks (INV-4's source line and INV-9's identity line). Both give 0.77. The same gap was logged in RUN-2026-12-22-13.

## Round 2 drafted, 2026-12-22

- `drafts-2.md` holds MN-1 to MN-6: 6 items, 6 edits, counted with `grep -c '^Before:' drafts-2.md`. Each before was matched once in MOD-001 as MW-1 to MW-9 left it. None was applied to the real file.
- Each settling decision comes from the row's own decision cell: R5 rests on DEC-032; R7 on DEC-027; R9 on DEC-029, DEC-031 and DEC-032; R12 on DEC-050; R14 on DEC-051. Each figure is from that decision's Status line: 0.5, 0.5, 0.5 each, 0.4 and 0.4. No row's figure is above any decision its cap names. Each mover names the decisions the figure rests at.
- Quoted words: no decision, PRD or grill line quotes these five cells from MOD-001. DEC-050 has its own similar wording, not a quote. The words already in each cap are kept whole.
- Sam Rivera's words: R12's and R14's caps went in on Sam Rivera's MD-19 change in RUN-2026-12-22-8, and R14's figure on Sam Rivera's answer in RUN-2026-12-22-9. `sam-round-2.md` says so for MN-4 and MN-5.
- MN-6 is a change log line. Sam Rivera said no other line changes, so `sam-round-2.md` asks about it on its own.
- Copy with MN-1 to MN-6: the check passes; no stale, hedge or mover line; 56 unlabelled; 0.77. The `--movers` listing reads decisions' Confidence cells only, so it says nothing about MOD-001's rows; the caps were checked by hand against the Status lines above.
- Slip, for `corrections.md`: the first `drafts-2.md` title had a colon, so its frontmatter did not parse and the check failed two links to it. The title now uses a comma. Check: no colon in a title.
- Final check on the real workspace, with all six run files: pass. On MOD-001: no stale, hedge or mover line, 56 unlabelled.

## Round 2 answered and applied, with MW-20, 2026-12-22

Sam Rivera answered in `sam-review-2.md`: MN-1 to MN-4 yes, MN-5 and MN-6 changes, MW-20 edits 1 and 2 yes, and edit 3 changed to follow MN-6's line, dated 2026-12-22. The answers are recorded word for word in `sam-round-2.md`.

- **Applied, in order:** MN-1 to MN-6, then MW-20's three edits, 9 edits in all, with MN-5, MN-6 and MW-20 edit 3 in Sam Rivera's exact words. The script matched each before once in the real MOD-001 first, and asserted each change's text once in its drafted after. MW-20's edits 1 and 2 came from `drafts.md` as drafted. The result matches a copy built the same way, byte for byte. MW-20's line is last in the change log.
- **Condition for MW-20.** DEC-030 and DEC-048 to DEC-056 read graded pass in the tree, and the coordinator says they are committed. MOD-001's links now hold DEC-048 to DEC-056.
- **Only MOD-001 changed.** No PRD-001, grill record, decision or track record file was written.
- **Checks after the apply.** `node scripts/check-workspace.mjs examples/waypoint --stale <MOD-001> --hedges <MOD-001> --movers <MOD-001> --unlabelled <MOD-001>`: pass. No stale, hedge or mover line; 56 unlabelled lines, as before. Pairs: 265 listed, each once. Labels: 277 `[E]`, 78 `[I]`, 7 `[A]`, 0.77.
- **Slip, for `corrections.md`:** `sam-round-1.md` Part 2 named R5's settlers as DEC-029 and DEC-032, but R5's row cites only DEC-032. MN-1 followed the row, and Sam Rivera found it right. Check: name a row's settlers from its own decision cell, in the round as in the draft.
- **Slip, for `corrections.md`:** MN-5's draft added a raise after "and lower if ...", leaving no verb to do the raising. Sam Rivera rewrote it. Check: read a mover as one sentence after adding to it.
- **Change log.** The `--stale` listing reads the last change log line. Now that MW-20's line is in, it holds no `for Sam Rivera's yes` and no `once ... applied`.
