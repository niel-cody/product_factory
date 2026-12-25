---
id: RUN-2026-12-22-27-audit
type: run
title: MOD-001 walked against PRD-001 after grill session 9, audit
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-27-drafts, RUN-2026-12-22-27-round-1, RUN-2026-12-22-27-review, MOD-001, PRD-001, PRD-001-grill, DEC-006, DEC-028, RUN-2026-12-22-26-review-3, RUN-2026-12-22-24-drafts-2]
sources: [models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-028-keep-open-kept-and-office-told.md, decisions/DEC-006-no-read-before-office-list.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/audit.md, factory/runs/RUN-2026-12-22-26/sam-review-3.md, factory/runs/RUN-2026-12-22-24/drafts-2.md, factory/runs/RUN-2026-12-22-27/sam-review.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 walked against PRD-001 after grill session 9, audit

What the doer did in RUN-2026-12-22-27: walked MOD-001 again in full against PRD-001 as grill session 9 (RUN-2026-12-22-26) left it, with every rule in step 8 of the skill. Drafts only: 13 items and 46 edits in `drafts.md`, counted with `grep -c '^Before:'`. Nothing is applied, and the track record is not touched. Read from RUN-2026-12-22-26: `grill-transcript.md` and `audit.md`, as the coordinator's task named them for the hand-ons, and `sam-review-3.md` for the confirmations. No sub-agent was started; nothing was committed or pushed.

## 1. What changed in the sources

- G71: rule 3, row 3 and D25. A keep open set while busy times hold an outfitter departure closed covers every busy time but those, which keep it closed while the feed still reads busy, a feed that cannot be read included, whether a read brings another busy time or an edit moves the departure over one. DEC-028 amended, graded none.
- G72: rule 10, Scope and D5. Checking a link as it is connected keeps nothing and closes nothing, so it is not a read; a link that cannot be read is refused at once. DEC-006 amended, graded none.
- G73: rule 5 and D60, words on a departure closed by hand and by a busy time. G74: D21 and Q16. G75: rule 17 and D61, a told mark holds the date and time, and the week still counts by date.
- S9-1: rule 11 follows D55. S9-2: rule 17's seven-day step runs with bookings or not, as D46 and D59 read.
- Sessions 8 and 9 are confirmed in the grill record, so MV-17 of RUN-2026-12-22-24 is redrafted as MX-1.

## 2. Every identity, recomputed at every step

- INV-3: rows 1 to 17 read the same under the changed identity; rows 10 and 16 are kept-open departures whose keep open was set with no busy time holding them, so the choice covers their busy times. Rows 18 and 19 are new: 14:00 < 17:00 and 15:00 > 13:00, keep open in force, so no close; 10:00 < 13:00 and 11:00 > 09:00, keep open not in force for that time, so it closes.
- INV-4: identity A, sold + held + left = 6, recomputed by script at every step, 1 to 13 and P1 to P10; identity B unchanged. P10's figures do not move; only its week's wording does.
- INV-5: B + H + L = 0 against open, recomputed by script at all 25 steps, the open by the rules column included; steps 23 to 25 read B = 1, 0 and 2.
- INV-9: steps 10 and 11 hold 0 before the list, as its identity reads.
- INV-2, INV-8 and INV-10: no step changes, and each was read again against its identity; INV-10's identity is unchanged by session 9, and rule 14 did not change.
- INV-1, INV-6 and INV-7 have no walk; each was read against every pair row.

## 3. The cap sweep

- R6 rests on DEC-028, still low (0.4) after its amendment, and DEC-003 (0.4): no move. R2, R3 and R13 rest on DEC-024, unchanged at low (0.4). No row rests on DEC-006. Every row was swept for that class; no figure moves.

## 4. The pair recount

- D60 and D61 join the items: 134, so 1340 pairs. 14 pairs added, 382 listed and 958 left out, with no item listed twice for one invariant, counted by script.
- D60 pairs with INV-4, INV-5 and INV-6, as D16 and DEC-020 calls 2 and 9 do; D61 with INV-1, INV-4 and INV-5, as D44 and D56 do.
- Each changed rule was read whole against each invariant: rule 10's and D5's check and D25's kept choice share a term with INV-1, D25's edit with INV-2, D25's closes with INV-10, and rule 5's hand close line with INV-4. Rule 11's and rule 17's new words add no pair: each already pairs with every invariant that shares their terms.
- Two pairs were missed before session 9: rule 3 against INV-1 and against INV-4. Both added, both hold.

## 5. Story citations

- STORY-002 E1, STORY-003 AC5, STORY-010 AC8, STORY-019 E3, STORY-021 AC5 and E7: the workspace check names none of them as missing. No new story citation is drafted; session 9's story lines go to prd-to-stories.

## 6. New labels and their backing words

- Each new [E: prds/PRD-001-guide-calendar-sync.md] backs words in rules 3, 5, 10 and 17, D5, D21, D25, D60, D61 or Q16, as they now read. Each new [E: prds/PRD-001-grill.md] backs session 9's lens walk (one of two busy times goes; a failed check) or its Decisions reached. Each new [I] is the doer's reading of how those words apply to a walk step.

## 7. Checks run

- Every before in `drafts.md` matched exactly once in the real file, and again in order on a copy, just before its own edit, asserted by script.
- Real tree: `node scripts/check-workspace.mjs examples/waypoint --stale --hedges --movers --unlabelled` on MOD-001 raises 12 problems, none in MOD-001: PRD-001 cites DEC-006, DEC-028, DEC-055 and DEC-057 before their grades, each of those fails as one PRD-001 builds on, and DEC-051, DEC-055 (two) and DEC-056 name story examples the re-cut moved. `--stale` lists the Baseline, which names D1 to D59 and sessions 5 to 8. `--hedges` and `--movers` list nothing; `--unlabelled` lists 55 lines. Share 0.72: 322 cited, 120 inferred and 5 assumed.
- Copy with every item applied: the same 12 problems and no other. `--stale` lists one line, MX-13's change log line, which waits on a yes. `--hedges` and `--movers` list nothing; `--unlabelled` lists 53 lines. Share 0.72: 348 cited, 133 inferred and 5 assumed.
- The copy keeps the lines DEC-053, DEC-055 (both quotes) and DEC-056 quote, word for word (4 of 4). Every quoted string of three words or more on a line with one cited file is in that file.
- No break raised, and no figure of a recommendation row moved.

## 8. Slips, for `references/corrections.md`

- Rule 3 against INV-1 and INV-4 were left out of every recount since session 5, though rule 3 keeps the office's choice and its switch closes a departure. Check: after any rule gains a clause, read the whole rule against every invariant, not only the clause that changed.
- Walk P10, written in RUN-2026-12-22-16, ran a week to cancel from a time of day, while rule 17 counted it from the mark's date. Check: when a walk step counts a period, count it in the unit the rule names.
- The first copy run dropped 5 new pair rows: one edit inserted after a row another edit rewrote, and the apply script checked befores only at the start. Fixed by moving the anchor, and the script now checks each before just before its edit.

## 9. Sam Rivera's answers applied

Sam Rivera answered in `sam-review.md`: questions 1 to 4 yes, MX-1 to MX-12 yes, and MX-13 a change, so its line reads "on Sam Rivera's yes". No question needs PRD-001 to change.

- **Answers recorded.** Each answer is in its cell of `sam-round-1.md`, word for word, and the whole of `sam-review.md` is quoted below the questions.
- **Change in Sam Rivera's words.** MX-13's text was matched once in its drafted after before it was changed, and it reads once in MOD-001 after the apply.
- **Applied.** All 13 items, 46 edits, to MOD-001 only. Every before matched once in the real file first, and each again just before its own edit, asserted by script; run on a fresh copy before the real file. MV-17 of RUN-2026-12-22-24 is dropped, as question 4's answer says.
- **Track record.** The skill calls for one row per break or change in a reconciliation row, with its outcome note naming the settling decision. This walk raised no reconciliation row, and no settling decision changed: R3 stays settled by D21 and R6 by D25, as their rows' notes say. So no row is added or changed.

Checks on the real tree, after the apply:

- `node scripts/check-workspace.mjs examples/waypoint --stale --hedges --movers --unlabelled` on MOD-001 raises the same 12 problems as before the apply, none in MOD-001: the grade gates for DEC-006, DEC-028, DEC-055 and DEC-057, and DEC-051, DEC-055 and DEC-056 naming story examples the re-cut moved. The check's story rule names no AC or example row in MOD-001.
- `--stale`, `--hedges` and `--movers` list nothing on MOD-001. `--unlabelled` lists 53 lines.
- The share is 0.72: 348 cited, 133 inferred and 5 assumed, as the change log says. Pairs: 382 listed and 958 left out, with no pair listed twice.
- The four lines DEC-053, DEC-055 and DEC-056 quote from MOD-001 are kept word for word (4 of 4).
