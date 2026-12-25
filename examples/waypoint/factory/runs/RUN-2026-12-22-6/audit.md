---
id: RUN-2026-12-22-6-audit
type: run
title: Audit of the fixes after the regrades of 2026-12-22
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-6-drafts, RUN-2026-12-22-6-round-1, RUN-2026-12-22-6-review, RUN-2026-12-22-6-rf16-diff, RUN-2026-12-22-7-grade, RUN-2026-12-22-4-grade, RUN-2026-12-22-5-grade, PRD-001, PRD-001-grill, RISK-001, CTX-003, MOD-001, DEC-002, DEC-007, DEC-014, DEC-017, DEC-020, DEC-021, DEC-023, DEC-024, DEC-030, DEC-031, DEC-034, DEC-033, DEC-035, DEC-038, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047]
sources: [factory/runs/RUN-2026-12-22-6/sam-review.md, factory/runs/RUN-2026-12-22-6/rf16-diff.md, factory/runs/RUN-2026-12-22-7/grader.md, factory/runs/RUN-2026-12-22-4/grader.md, factory/runs/RUN-2026-12-22-5/grader.md, factory/runs/RUN-2026-12-22-6/drafts.md, factory/runs/RUN-2026-12-22-6/sam-round-1.md, factory/runs/RUN-2026-12-22-3/sam-review.md, factory/runs/RUN-2026-12-22-3/sam-review-2.md, factory/runs/RUN-2026-12-21-15/sam-review.md, factory/runs/RUN-2026-12-21-15/sam-review-2.md, factory/runs/RUN-2026-12-21-15/drafts.md, factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-11/sam-review.md, factory/runs/RUN-2026-12-21-11/sam-review-2.md, factory/runs/RUN-2026-12-20-25/outputs.md, factory/runs/RUN-2026-12-20-25/sam-review.md, factory/runs/RUN-2026-12-20-25/sam-review-2.md, factory/runs/RUN-2026-12-20-25/sam-review-6.md, record/track-record.md, factory/reversibility.yaml]
updated: 2026-12-22
graded: none
light: amber
---

# Audit of the fixes after the regrades of 2026-12-22

grill-me step 8 and the coordinator's brief, run on the drafts in `drafts.md` before Sam Rivera sees them. Parts 1 to 5 drafted and applied nothing. Part 6 records Sam Rivera's answers and the apply of RF-1 to RF-14. Part 7 builds RF-15 to RF-18 on a copy only.

# Part 1: what was read

- Both regrades, in full: `factory/runs/RUN-2026-12-22-4/grader.md` (the sixteen decisions, 12 minors) and `factory/runs/RUN-2026-12-22-5/grader.md` (the PRD-001 set, 1 minor).
- Every file each finding names, at the line, as it stands after the grades were copied into frontmatter: `graded: pass` on the sixteen decisions and the six of the PRD-001 set, and DEC-020 at `light: amber`. Every before was matched against the files in that state.
- For the movers: the Confidence cells of DEC-014, DEC-017, DEC-021, DEC-031, DEC-041 and DEC-002, and the new rule in `scripts/lib/workspace.mjs`.
- For the change log class: every change log line in both sets that names a yes, against the answers in `sam-review*.md` of RUN-2026-12-20-25, RUN-2026-12-21-11, RUN-2026-12-21-14, RUN-2026-12-21-15 and RUN-2026-12-22-3, and the items each run drafted.
- For the Amber item: `factory/reversibility.yaml` (`amend-approved-artifact` is Amber); item 29 and item 68 as drafted in RUN-2026-12-20-25 `outputs.md`; Sam Rivera's answers to both in that run's `sam-review.md` ("Yes." to each) and `sam-review-6.md`; the track record; PRD-001's frontmatter, Related and change log; MOD-001's frontmatter; DEC-033 and the files that cite it.

# Part 2: each finding and its items

| Grade | Finding | Items |
|---|---|---|
| RUN-2026-12-22-4 | 1, three movers that claim a raise past a cap (DEC-040, DEC-042, DEC-046) | RF-1 to RF-3 |
| RUN-2026-12-22-4 | 2, DEC-047's Context describes D43 and D45 as they stood before G56 | RF-4 |
| RUN-2026-12-22-4 | 3, DEC-041 cites RISK-001, which its frontmatter names nowhere | RF-5 |
| RUN-2026-12-22-4 | 4, seven change log lines name a yes for a change in Sam Rivera's words | RF-6 to RF-12 |
| RUN-2026-12-22-5 | 1, PRD-001's Related says the model is not yet made | RF-16, with the move back to approved, as the grade asks |

Each Confidence cell RF-1 to RF-3 touch names every decision it rests on, so its cap shows, as grill-me step 8 now says:

- **DEC-040** rests on DEC-021, whose check it widens, and on Q11. DEC-021 (0.4) is held by DEC-017, which Q11's answer cannot raise (Sam Rivera at RG-59). DEC-002 is cited for its hard floor, a limit kept, not a part rested on.
- **DEC-042** rests on DEC-014, whose leaving close the hold acts on, DEC-017, whose naming ends the hold, and Q14. DEC-042 links both decisions.
- **DEC-046** rests on DEC-014, whose close both its parts act on, and Q14. DEC-014's close already lifts only when the office names another guide. DEC-042, also linked, is the payout hold beside it; both wait on Q14, and neither rests on the other.

Each pair checked, as step 8 asks: DEC-040 0.4 against DEC-021 0.4 and Q11 0.4; DEC-042 0.4 against DEC-014, DEC-017 and Q14, each 0.4; DEC-046 0.4 against DEC-014 and Q14, each 0.4. No figure moves.

RF-4 cites the before text, as DEC-035, DEC-038 and DEC-039 do: RUN-2026-12-21-15 `drafts.md` holds D45 before G56 and the session's D43. The label moves from inferred to cited, so DEC-047's share goes from 0.36 to 0.45: 5 cited, 6 inferred and 0 assumed.

Each change log line follows grill-me step 8: "on Sam Rivera's yes" only for a yes. For a change, the line says the edit went in in Sam Rivera's words, and where the line records yeses too, it keeps the yes for the rest. DEC-043's and DEC-044's lines record the change alone, so they read as DEC-021's session 4 line does: "on Sam Rivera's change to RG-11, applied in Sam Rivera's words."

# Part 3: the sweeps

## The new movers rule, on both sets

`--movers` now also lists a cell that says "would raise", with no "no higher than ... allows", in a file that cites a decision at or below its own figure. On both sets it lists two files.

| File | What it lists | Judged |
|---|---|---|
| DEC-020 (0.5) | It cites DEC-041 (0.4) and DEC-031 (0.5) | Neither is a part DEC-020 rests on. DEC-041 reverses call 18 and DEC-031 narrows call 28, so each rests on DEC-020, and DEC-031's own cell names DEC-020 as its cap. DEC-020's calls rest on the PRD lines each weighed, as its cell says. No fix |
| DEC-007 (0.6) | It cites DEC-002 (read as 0.5) | DEC-007 cites DEC-002 for criterion 4, the hard floor it keeps; its confidence is about how often the checkout window bites. Both regrades read it at 0.6 and raised nothing on it. No fix |

The check reads a file's figure as the first number in brackets in its Confidence cell. DEC-002's cell opens "Medium, 0.55, against a bar of medium (0.5)", so the check takes the bar, 0.5, for DEC-002's figure. That is a fault in the check, not in DEC-002, and it goes to the factory, not to Sam Rivera.

On a copy with RF-1 to RF-16 applied, the same rule lists nothing in the 15 changed files.

## The change log wording class, on both sets

76 change log lines in the two sets name a yes. 67 name RUN-2026-12-21-15 or RUN-2026-12-22-3; each was matched by script to the items its run drafted for that file and to Sam Rivera's answer to each. The other nine were read against their runs' items and answers.

| File | Line | Item and answer | Item here |
|---|---|---|---|
| DEC-035, DEC-038, DEC-041, DEC-043, DEC-044, DEC-045, DEC-047 | RUN-2026-12-22-3 | RG-5, RG-6, RG-9, RG-11, RG-12, RG-13, RG-15: "Change." | RF-6 to RF-12 (finding 4) |
| RISK-001 | RUN-2026-12-22-3, after the grade in RUN-2026-12-22-2 | RG-29 (R22), RG-31 (R26) and RG-38 (R2): "Change.", with full replacement text | RF-13 |
| Glossary | RUN-2026-12-21-11, the change log added | R7-35: "Change: the lines go oldest first" | RF-14 |
| Glossary | RUN-2026-12-21-11, the Block row's hand mark | R8-3: "Change to (a): a semicolon between the two senses" | RF-14 |

Read and not in the class:

- DEC-045's line of RUN-2026-12-21-15 on "Carried in" is S4-78, a yes. Its drafting line, like DEC-021's and DEC-024's drafting lines of RUN-2026-12-20-25, says the file "goes to a grader after Sam Rivera's yes": a step to come, not how an edit went in. S4-37's change made DEC-045 before the file existed.
- The glossary's session 2 line went in on R2-30, the redraft of item 50, which Sam Rivera answered yes.
- DEC-021's and DEC-024's lines of RUN-2026-12-21-11 are R7-8 and R7-12, both yes. The glossary's RUN-2026-12-21-14 line is R11-22 to R11-24, all yes. DEC-007's is R11-63, a yes.
- PRD-001's lines of RUN-2026-12-21-15 name the session, not a yes. Its RUN-2026-12-22-3 lines are RG-43 to RG-47, all yes.

## Item 68 against the files

Item 68 was approved as twelve rows, DEC-021 to DEC-032, to go in once the decisions settled. Each row was checked against its decision file as it stands: the call, the confidence and the check date.

- Nine rows (DEC-022, DEC-023, DEC-025 to DEC-029, DEC-031, DEC-032) match their files and go in as item 68 worded them.
- DEC-024's and DEC-030's calls moved in grill session 4 (D34, D35, D38). Their rows say the call as it stands, and their notes say so. Confidence and check date match item 68.
- DEC-021 already has a row, row 126, appended after grill session 4, which says "DEC-021 has no earlier row, so this is its first". Item 68's DEC-021 row is left out, so that note stays true. `sam-round-1.md` asks Sam Rivera all three.
- DEC-020, DEC-034 to DEC-047 and RISK-001, the other files the links add, already have rows.

## DEC-033's place

DEC-033 is a call at the signal station on IDEA-001's named-yes support test. It rests on DEC-002-C6, the January cause review, and DEC-002 links it. PRD-001 cites DEC-033 nowhere, and nothing in PRD-001 rests on it. It does not belong in PRD-001's links.

## For the Amber item

- **What it does**: status back to approved; `links` gain DEC-020, DEC-021 to DEC-032 (item 29, in its approved order), DEC-034 to DEC-047 and RISK-001; Related names MOD-001; `sources` names MOD-001; one change log line; and item 29's line in the grill record ticked, as Sam Rivera asked in RUN-2026-12-20-25 `sam-review-6.md`. Each sentence of the new Related line carries a label, since the grade found the old line an unlabelled claim. PRD-001's share stays 0.49: 107 cited, 99 inferred and 11 assumed.
- **What holds it**: DEC-023 and DEC-030 are graded none. Grill session 4 changed both, and neither regrade read them. The workspace check refuses PRD-001's links to them until each passes. Item 29 has the twelve go in together, so RF-16 waits for that grade or comes back to Sam Rivera.

# Part 4: checks on a copy with every item applied

- **Each before** was matched once in its real file, 16 items and 29 edits over 15 files, with none resting on another item's after.
- **Workspace check**: two FAILs, PRD-001's links to DEC-023 and DEC-030, each "must be graded pass". With those two set to graded pass on a second copy, the check passes. On the real tree today it passes.
- **Listings on the 15 changed files**: `--hedges` 0, `--movers` 0, `--stale` 1, `--unlabelled` 698. The stale line is the grill record's session 2 header, which stays as it is. The unlabelled lines are 688 on the real tree; the 11 track record rows add 11, and the old Related line leaves the list, as the new one carries its labels. Track record rows are records, as every row above them is.
- **Evidence**: DEC-047 0.36 to 0.45; PRD-001 stays 0.49. No other share moves.
- **Stories**: `node skills/prd-to-stories/scripts/check-set.mjs examples/waypoint/stories` gives the 10 known problems; no story changes.
- **Voice**: `node scripts/check.mjs voice --no-site` passes. No em dash in this run's files; no pronoun for Sam Rivera.

# Part 5: what waits

- Sam Rivera's answers to the 16 items and the three questions in `sam-round-1.md`.
- A grade of DEC-023 and DEC-030, before RF-16 can go in whole.
- RISK-001's links to DEC-034 to DEC-047, which it cites by path, for a later round.
- The decision-log sweep of DEC-003, DEC-005, DEC-010, DEC-014, DEC-015, DEC-017, DEC-018, DEC-022, DEC-025 and DEC-030, in the next decision-log run.
- The check's reading of DEC-002's figure, for the factory.
- RISK-001's ratings, for the register's next review by 2027-06-11 at the latest; MOD-001's walk at the model station; the grill record's session 2 header, which stays.

# Part 6: Sam Rivera's answers, and RF-1 to RF-14 applied

Sam Rivera answered in writing in `sam-review.md` in this folder on 2026-12-22: 15 yes, 0 no and 1 change, RF-16, with two more edits and a rewritten change log line, in Sam Rivera's words. Parts 2 and 3 were answered: grade DEC-023 and DEC-030 first; leave DEC-021's row out; DEC-024's and DEC-030's rows as they stand now; part 3 as listed, with DEC-014's "would raise or lower it" added to the decision-log sweep's notes.

- **Recorded.** Each answer is in its row of `sam-round-1.md`, word for word: 16 items, 3 questions and 1 part 3 row. The whole answer is copied under "Sam Rivera's answers, recorded", with its headings one level down. A diff of that copy against `sam-review.md` finds no other difference. No row ends in an empty cell, and no doubled bar.
- **Backed up.** The workspace as it stood before the apply is at `/tmp/claude-0/s/571737099700/scratchpad/real-before-r6/waypoint`.
- **Applied.** RF-1 to RF-14: 14 items, 22 edits in 12 files. Every before was matched once before any edit, and each after matches its file once after. RF-15 and RF-16 are not applied: Sam Rivera held them for the grade.
- **After the apply.** The workspace check passes the real tree. On the 15 files of RF-1 to RF-16: `--hedges` 0, `--movers` 0, `--stale` 1 (the session 2 header). `updated` is already 2026-12-22 on every changed file, and `graded` stays pass on each, as the grades said.
- **Added to the decision-log sweep's notes, as Sam Rivera asked:** DEC-014's Confidence says how long pilot offices take to name another guide "would raise or lower it"; DEC-017's names no mover.

# Part 7: RF-15 to RF-18 on a copy

DEC-023 and DEC-030 passed amber with one minor each (`factory/runs/RUN-2026-12-22-7/grader.md`). The coordinator set `graded: pass` on both real files. The two minors are drafted as RF-17 (DEC-030's Confidence names DEC-034 and DEC-035 beside DEC-024; the raise stops at all three) and RF-18 (DEC-023's Confidence names DEC-013 at 0.6 above it). Each carries a change log line, newest first, "on Sam Rivera's yes". Neither moves a figure or a label.

`rf16-diff.md` holds every line RF-17, RF-18, RF-15 and RF-16 change, before and after, in apply order: 13 edits in 5 files. RF-16 is as Sam Rivera changed it: the drafted edits, Risks without its line on RISK-001 joining `links`, a blank line between D33 and D34, and the change log line in Sam Rivera's words, which replaces the drafted one.

- **RF-15's before moved.** After RF-15 was drafted, the track record gained the grade row for DEC-023 and DEC-030. RF-15 was rebuilt to follow that row, so its rows still go at the end. The rows themselves are unchanged.
- **The condition on RF-15.** Confidence and check date were checked against each file again: DEC-023 is medium (0.5), 2027-03-05; DEC-030 is low (0.4), 2027-06-30. The grade moved neither.
- **On a copy of the real tree with all four applied:** the workspace check passes with no gates. On the 17 files the items touch: `--hedges` 0, `--movers` 0 (1 on the real tree: DEC-030, which RF-17 fixes), `--stale` 1, `--unlabelled` 707 (697 on the real tree: RF-15's eleven rows, less Related's old line). Shares: DEC-030 0.45, DEC-023 0.36 and PRD-001 0.49, all unchanged.
- **Flagged in `rf16-diff.md`:** DEC-034's cell already names DEC-030 as its cap, so after RF-17 each names the other. Both are at 0.4, so neither figure is wrong, and the grade asked for DEC-034 by name.
- **What waits:** Sam Rivera's yes to RF-17 and RF-18, and a last look at `rf16-diff.md`. Then all four go in as one change.

# Part 8: round 2, and PRD-001 back to approved

Sam Rivera answered under "Round 2" in `sam-review.md` on 2026-12-22: RF-18 yes; RF-17 a change, in Sam Rivera's words; and the yes to put PRD-001 back to approved with exactly items 5 to 13 of `rf16-diff.md`. Recorded in `sam-round-2.md`, word for word, with each answer in its row and the whole answer copied below. A diff against `sam-review.md` finds no other difference.

RF-17 as changed: DEC-030's cell names DEC-035 beside DEC-024 and stops the raise at those two. It names DEC-034 too, and says why it adds no cap: DEC-034's own cell names DEC-030 as its cap. DEC-034's cell is unchanged. The change log line says the edit went in on Sam Rivera's change to RF-17, in Sam Rivera's words.

- **Backed up.** The workspace as it stood before this apply is at `/tmp/claude-0/s/571737099700/scratchpad/real-before-r6b/waypoint`.
- **Applied, in order.** RF-17 in Sam Rivera's exact words, then RF-18 as drafted, then RF-15 and RF-16 as one change: 13 edits in 5 files. All 13 befores were matched once before any edit, and each after matches its file once after. Items 3 to 13 went in exactly as `rf16-diff.md` shows them, checked by script against the drafts it was built from.
- **PRD-001 now:** status approved, graded pass, light amber, evidence 0.49. Its `links` hold DEC-020, DEC-021 to DEC-032, DEC-034 to DEC-047 and RISK-001. Item 29's line in the grill record is ticked.
- **Workspace check:** passes, with no gates.
- **The four listings on the 18 files this run changed or now names as caps** (the 17 below and DEC-034): `--hedges` 0, `--movers` 0, `--stale` 1, `--unlabelled` 710. The stale line is the grill record's session 2 header at line 103, which stays as Sam Rivera ruled. The unlabelled lines include RF-15's eleven track record rows, as records.
- **Shares:** DEC-030 0.45, DEC-023 0.36 and PRD-001 0.49, all unchanged.
- **Stories:** `node skills/prd-to-stories/scripts/check-set.mjs examples/waypoint/stories` lists the 10 known problems, no more.
- **Voice:** `scripts/check-voice.mjs` does not exist. `node scripts/check.mjs voice --no-site` passes.

## Every file this run changed

Workspace files, 17:

- RF-1 to RF-14 (12): `context/glossary.md`, `prds/RISK-001-guide-calendar-sync.md`, and in `decisions/`: `DEC-035-late-booking-shown-on-the-office-list.md`, `DEC-038-office-tells-the-traveller-after-a-leaving.md`, `DEC-040-award-scope-and-expiry.md`, `DEC-041-activity-edit-refused-and-only-naming-lifts.md`, `DEC-042-payout-on-a-leavers-departure.md`, `DEC-043-balance-after-a-leaving.md`, `DEC-044-booked-travellers-told-of-a-leaving.md`, `DEC-045-full-refund-before-a-guide-is-named.md`, `DEC-046-seven-day-check-and-no-payout-while-closed.md`, `DEC-047-a-week-to-cancel-after-a-new-guide.md`.
- RF-15 to RF-18 (5): `decisions/DEC-023-overlap-judged-again-on-edit.md`, `decisions/DEC-030-count-every-late-checkout.md`, `record/track-record.md`, `prds/PRD-001-guide-calendar-sync.md`, `prds/PRD-001-grill.md`.

This run's own files, in `factory/runs/RUN-2026-12-22-6/`: `drafts.md`, `sam-round-1.md`, `sam-round-2.md`, `rf16-diff.md` and this audit. `sam-review.md` is Sam Rivera's and was only read. The `graded` lines of DEC-023 and DEC-030 were set by the coordinator, not by this run.

Nothing waits in this run. The decision-log sweep, RISK-001's links to DEC-034 to DEC-047, RISK-001's ratings, MOD-001's walk and the checker's reading of DEC-002 wait as part 5 lists them.
