---
id: RUN-2026-12-22-3-audit
type: run
title: Audit of the fixes after the grades of 2026-12-22
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-3-drafts, RUN-2026-12-22-3-round-1, RUN-2026-12-22-3-round-2, RUN-2026-12-22-3-review, RUN-2026-12-22-3-review-2, RUN-2026-12-22-1-grade, RUN-2026-12-22-2-grade, PRD-001, PRD-001-grill, RISK-001, CTX-003, MOD-001, DEC-007, DEC-020, DEC-021, DEC-023, DEC-024, DEC-030, DEC-033, DEC-034, DEC-035, DEC-036, DEC-037, DEC-038, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047]
sources: [factory/runs/RUN-2026-12-22-3/sam-review-2.md, factory/runs/RUN-2026-12-22-3/sam-review.md, factory/runs/RUN-2026-12-22-1/grader.md, factory/runs/RUN-2026-12-22-2/grader.md, factory/runs/RUN-2026-12-22-3/drafts.md, factory/runs/RUN-2026-12-22-3/sam-round-1.md, factory/runs/RUN-2026-12-21-15/sam-review.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, context/glossary.md, context/strategy.md]
updated: 2026-12-22
graded: none
light: amber
---

# Audit of the fixes after the grades of 2026-12-22

grill-me step 8 and the coordinator's sweep, run on the drafts in `drafts.md` before Sam Rivera sees them. Parts 1 to 5 changed nothing in the workspace but this run's three files: `drafts.md`, `sam-round-1.md` and this one. Parts 6 to 8 record the apply on Sam Rivera's answers in `sam-review.md`, which changed 22 files, and the sweep that followed. Part 9 records round 2, drafted from that sweep, and part 10 its apply on Sam Rivera's answers in `sam-review-2.md`.

# Part 1: what was read

- Both grades, in full: `factory/runs/RUN-2026-12-22-1/grader.md` and `factory/runs/RUN-2026-12-22-2/grader.md`.
- Every file of both sets, through the four listings, and in full where a finding or a listed line falls: DEC-021, DEC-024 and DEC-034 to DEC-047; PRD-001, its grill record, the glossary, DEC-020, DEC-007 and RISK-001. Outside the sets, DEC-023, DEC-030, DEC-031, DEC-033 and MOD-001, where a listing or a line pointed.
- For the evidence each fix cites: Sam Rivera's answers to S4-39 to S4-45 in `factory/runs/RUN-2026-12-21-15/sam-review.md`; GS4-15 in `factory/runs/RUN-2026-12-21-14/sam-review-3.md`; the strategy's "What we will not do"; write-prd's step 5 and the Risks row of `skills/write-prd/references/prd-format.md`.

# Part 2: each finding and its items

| Grade | Finding | Severity | File | Items |
|---|---|---|---|---|
| 1 | 1. Baseline sentence unlabelled | major | DEC-034 | RG-1 |
| 1 | 2. Baseline sentence unlabelled | major | DEC-035 | RG-2 |
| 1 | 3. Baseline sentence unlabelled | major | DEC-036 | RG-3 |
| 1 | 4. Baseline sentence unlabelled | major | DEC-041 | RG-4 |
| 1 | 5. Confidence names no mover, ten files | minor, ten | DEC-035, DEC-038 to DEC-042, DEC-044 to DEC-047 | RG-5, RG-6, RG-7, RG-8, RG-9, RG-10, RG-12, RG-13, RG-14, RG-15 |
| 1 | 6. Context says the Clash row counts "only" | minor | DEC-035 | RG-16 |
| 1 | 7. Context quotes DEC-024 as it no longer reads | minor | DEC-038 | RG-17 |
| 1 | 8. Context says DEC-021 says nothing of no record | minor | DEC-039 | RG-18 |
| 1 | 9. Check date asks only whether the guide told | minor | DEC-024 | RG-19 |
| 1 | 10. DEC-047 cited but not linked | minor | DEC-045 | RG-20 |
| 1 | 11. sam-review-2.md cited but not a source | minor | DEC-047 | RG-21 |
| 2 | 1. Old PRD-001 date; R38 to R40 called uncovered | major | RISK-001 | RG-25 to RG-27 |
| 2 | 2. Risks says no register exists | major | PRD-001 | RG-43 |
| 2 | 3. Ten risk cells describe closed gaps | minor | RISK-001 | RG-28 to RG-37 |
| 2 | 4. D47's quote has no label | minor | PRD-001 | RG-45 |
| 2 | 5. Change log line still waits on a yes | minor | glossary | RG-48 |
| 2 | 6. Change log line still waits on a yes | minor | DEC-020 | RG-49 |

Each finding has its item. RISK-001's header, baseline and confidence line (the coordinator's item 3) are RG-25 to RG-27, and its ten named risk cells RG-28 to RG-37; no likelihood or impact the lenses rated moves, and the header says those cells, reasons included, are the ratings from before session 4. PRD-001's Risks section (item 4) is RG-43.

# Part 3: the sweep

## The four listings

Run on all 22 files of both sets, the register included, on the real files and then on a copy with every item applied.

| Listing | Before | With the drafts | Faults among them | Drafted in |
|---|---|---|---|---|
| `--unlabelled` | 584 | 582 | 2: D47's quote (grade 2, finding 4) and RISK-001's Confidence row, which had no label (the sweep) | RG-45, RG-27 |
| `--hedges` | 0 | 0 | none | |
| `--movers` | 12 | 0 | 12: the ten the first grade names, DEC-043 and DEC-020 (the sweep) | RG-5, RG-6, RG-7, RG-8, RG-9, RG-10, RG-12, RG-13, RG-14, RG-15, RG-11, RG-50 |
| `--stale` | 7 | 1 | 6: RISK-001's header and baseline (grade 2, finding 1), the glossary's and DEC-020's change log lines (findings 5 and 6), and DEC-021's and DEC-024's (the sweep) | RG-25, RG-26, RG-48, RG-49, RG-23, RG-24 |

`--stale` on the whole workspace adds five lines outside both sets: DEC-023's, DEC-030's and MOD-001's change log lines from session 4, each applied on Sam Rivera's yes (S4-40, S4-42 and S4-45), drafted in RG-52 to RG-54; and two that are not faults, below.

### Listed lines that are not faults

- **`--stale`, the grill record's session 2 header**, "PRD-001 at approved, updated 2026-12-21": the header of an earlier session, which grill-me never rewrites. It is the one line left on both sets.
- **`--stale`, MOD-001's header** (outside the sets), "PRD-001 at approved, updated 2026-12-20": the version the model station modelled. MOD-001 is walked again under D34 to D49 at its own station.
- **`--stale`, DEC-033's change log line** (outside the sets), which ends "Waiting for Sam Rivera's yes on the whole file": a later line of the same day quotes that yes, so the older line is history.
- **`--unlabelled`, 582 lines**, none of them a claim about the world or another file:

| File | Lines | What they are |
|---|---|---|
| DEC-021, DEC-024, DEC-034 to DEC-047 | 63 | Each decision's own statement, its "Decided by" line and its status line, and the check date where it carries no label: the decision and its plan, not claims |
| PRD-001 | 227 | The decision headings (49), their Why, Turned down, Status and Who and when lines (107), the rules and the who-may-change table (28), and the Scope, Non-scope, Dependencies, Order, Why, What this PRD decides, Goals, Related and one-line lines and the review row (43): what the PRD decides and plans, each with its D number or rule |
| PRD-001-grill | 185 | The Questions tables (56), Decisions reached (52), Changes made to the PRD (21), Deferred (13), Calls made (12), session headers, risks and confirmations (29) and Assumptions lead-ins (2): the record's own entries |
| Glossary | 31 | Definitions and the note on which word skills use: the glossary is the source of these meanings |
| RISK-001 | 68 | Flows F1 to F19 (19), the cut list (31), the waiting lines (12), the header's method notes (3), the owner line, the policy-reply note and the check date row (3): the register's own entries and plans |
| DEC-020 | 5 | Its statement, "Decided by", status, table lead-in and check date |
| DEC-007 | 3 | Its "Decided by", status and check date |

## Claims after a label

`--unlabelled` cannot see a claim on a line that carries a label for another sentence, which is the class of the first grade's four majors. A read of every sentence after a line's last label, in all 22 files, found those four and three more: DEC-040's Context line, where the glossary's label sat before the end of the sentence it covers (RG-22), PRD-001's anti-persona line, which says what the strategy sets (RG-46), and PRD-001's seat-count line in Non-scope, which reasons from DEC-002-C1 (RG-47). The rest are not claims: the PRD's own rules, scope, plans and open questions, the Who and when lines' record of what each grill session changed, the grill record's "Tested by" plans under Assumptions, the glossary's note on which word skills use, and in RISK-001 the reason after each rating's label, in the register's "rating [label]: reason" form.

## The other classes, swept by reading

1. **Context lines that speak of another file as it now reads** (findings 6 to 8). 19 Context lines in the first set quote or describe another file. Three are the grade's. The other 16 still hold: the glossary's Hold, Payout, Balance, Deposit, Weather cancellation, Cancellation policy and Qualification rows, which session 4 did not change and whose quoted words the quote check finds; DEC-007 and DEC-025, unchanged; DEC-021, which still rests on Q11; RISK-001 R2, which still rates the harm high; and DEC-041's quote of call 18 as "accepted", which DEC-020 keeps word for word beside its reversal.
2. **Check dates that name who tells a traveller** (finding 9). DEC-024's is the only one that names the guide alone.
3. **`links` and `sources`** (findings 10 and 11). Every decision a decision file names above its change log is in its `links`, except DEC-031 and DEC-041 in DEC-020, whose status line names call 28 narrowed by D30 and call 18 reversed by D41 (RG-51; the second grade lists this as an assumption). Every file a line cites with `[E: ...]` is in its file's `sources` once RG-1 and RG-43 add theirs. Paths in backticks are pointers, not evidence, as PRD-001 points to 43 decision files it does not list as sources; DEC-047's mention of RUN-2026-12-21-15's `sam-review-3.md` is in its change log, not a claim.
4. **Risk cells that describe a gap session 4 closed** (finding 3). Every risk cell from R1 to R41 was read against session 4's controls. Five more than the ten named still read as the gap: R2 (D36 keeps any outfitter account out of the pilot until the check can run), R10 (D44 and D46), R20 (D37 and D47), R27 (D40) and R38 (D43 and D49), drafted in RG-38 to RG-42. Still true as written: R23 and R24, whose gaps wait on Q11 and Q14; R29, R30, R33, R36 and R37, with no control or a partial one; R31 and R34, which are conditional on the terms and on Q12; and the rest, whose gaps no session 4 answer touches.
5. **Lines that say the register is not built** (finding 2). PRD-001's What this PRD decides says it too, in the lead-in to Sam Rivera's answer; RG-44 changes the lead-in and leaves Sam Rivera's words.

# Part 4: checks on a copy with every item applied

- **Each before** was matched once in its real file, 56 items in all, with none resting on another item's after.
- **Workspace check**: five FAILs, the same five as on the real tree: the gates on PRD-001-grill, PRD-001, DEC-007, DEC-021 and DEC-024, each cleared only by a grade. Every quote on a line citing one file is in that file, and every source exists.
- **Listings**: `--hedges` 0, `--movers` 0, `--stale` 1 (the grill record's session 2 header), `--unlabelled` 582, as in part 3.
- **Evidence**: DEC-034 0.42 to 0.46 (6 cited, 6 inferred, 1 assumed); DEC-035 0.50 to 0.46 (6, 7, 0); DEC-036 0.45 to 0.50 (6, 6, 0); DEC-041 0.45 to 0.50 (6, 6, 0); RISK-001 0.48 to 0.47 (70, 70, 8); PRD-001 stays 0.49 (102, 97, 11 to 106, 98, 11). No other file's labels move.
- **Voice**: no em dash, banned word or US spelling in `drafts.md`'s afters; no pronoun for Sam Rivera.
- **Stories**: no story changes, so `check-set.mjs` is not run for this round.
- **The real tree**: the workspace check raises the same five gates and nothing about this run's files.

# Part 5: what waits

- Sam Rivera's answers to the 56 items and the two questions in `sam-round-1.md`: where PRD-001's review row lives, and whether RISK-001's ratings wait for the register's next review.
- RISK-001's likelihood and impact cells, with their reasons, for the register's next review with its lenses, by 2027-06-11 at the latest; R2's likelihood and R39's confidence reason were already waiting for it.
- `links`: PRD-001's to RISK-001 and DEC-034 to DEC-047, and RISK-001's to DEC-034 to DEC-047, once each passes its grade.
- MOD-001's header and INV-4 and INV-5, at the model station; the criteria session 4 added, at prd-to-stories.
- The regrade, on 2026-12-23 as both grades name it, once the items are applied.

# Part 6: the apply, on Sam Rivera's answers

Sam Rivera answered in `sam-review.md` in this folder, dated 2026-12-22: 46 yes, 0 no and 10 changes, with full replacement text for RG-5, RG-6, RG-9, RG-11, RG-12, RG-13, RG-15, RG-29, RG-31 and RG-38. The review row stays in PRD-001's Risks, beside RISK-001 R9, as RG-43 drafts. RISK-001's ratings wait for the register's next review.

- **Recorded**: every answer is in its row of `sam-round-1.md`, word for word: the 56 items, the review row, the ratings that wait and the lines that wait. The whole of `sam-review.md` follows under "Sam Rivera's answers, recorded", with the ten replacement texts.
- **The ten changes**: each replaces the whole after of its item with Sam Rivera's text, copied from `sam-review.md` by script, not retyped. The seven Confidence cells replace the line whole; the three risk cells replace the Risk cell and keep the other cells as drafted. Each of the ten afters holds Sam Rivera's text exactly; the other 46 items are as drafted, and nothing outside the ten differs from `drafts.md`.
- **Befores**: the 79 edits were applied in order to the real files, and each before was matched once in its real file before it was replaced. None failed. The real files then matched the copy built from the same edits, file for file.
- **Labels and shares**: none of the ten changes adds or removes a label, so RG-55's change log lines and RG-56's shares stand as drafted: DEC-034 0.46, DEC-035 0.46, DEC-036 0.50, DEC-041 0.50, RISK-001 0.47, and PRD-001 0.49.
- **Dates**: `updated` is 2026-12-22 on all 22 changed files. Five moved from 2026-12-21: DEC-021, DEC-024, the glossary, DEC-023 and DEC-030. `graded` stays `none` where it was.
- **A slip in the record, fixed**: the first write of the answers into `sam-round-1.md` left a doubled cell bar before each answer, in 59 rows. It was fixed the same day; no word changed.
- **Files changed**: the 22 of `drafts.md`, that is both sets less DEC-007, DEC-037 and the grill record, plus DEC-023, DEC-030 and MOD-001. Backups of each before the apply are kept outside the workspace.

# Part 7: the sweep of the class Sam Rivera's mover changes fix

The class: a mover says an answer would raise the figure, or would settle it, where the figure already sits at what it rests on, and that answer cannot raise what it rests on. Every Confidence cell and every confidence sentence in both sets was read, with each cap followed to what holds it. Nothing found here is changed: none is in the round as Sam Rivera answered it, and each goes to Sam Rivera.

| # | File and line | What the mover says | Why it is the class |
|---|---|---|---|
| 1 | DEC-021, Confidence | The sign-up records' answer to Q11 would raise it or send it back | DEC-017 (0.4) caps it, and DEC-017 rests on DEC-003, held by PRD-001 Q10; Q11's answer cannot raise either |
| 2 | DEC-036, Confidence | The sign-up records' answer would raise it, or send D18 back to Sam Rivera | DEC-021 (0.4) caps it, and DEC-021 is held by DEC-017, as in row 1 |
| 3 | DEC-039, Confidence (RG-7) | PRD-001 Q11's answer would raise or lower it | DEC-021 caps it, as in row 2. RG-7 is in the round: Sam Rivera said yes as drafted, "Q11's answer moves DEC-021 and Q11, both of which cap it". Q11's answer can move DEC-021 down, but not above DEC-017. Applied as answered, and listed for Sam Rivera |
| 4 | DEC-034, Confidence | The week-six count would raise or lower it | PRD-001 Q12 (0.4) caps it, and the count cannot answer Q12, which asks whether the records can keep it; DEC-030 (0.4), the other cap, is held by Q12 and DEC-024 |
| 5 | RISK-001, Confidence | "and so would Q13's answer on a reopened hold" | The register sits at 0.3, no higher than R20 and R24. The adviser's answer and the engineering lead's word, named in the same sentence, reach those rows; Q13's answer reaches neither |
| 6 | The grill record, session 2, the closing line on rule 15 | Sam Rivera's read of the sign-up records before the pilot settles it | It is no higher than DEC-021, held by DEC-017, which that read cannot settle. Earlier sessions are never rewritten, so this goes to Sam Rivera as a note, not an item |
| 7 | The grill record, session 4, the closing line on rule 17 | The finance lead's and engineering lead's answers by 2027-02-26 settle it | It is no higher than DEC-043, held by DEC-014, which Sam Rivera's RG-11 says Q15's answer cannot raise. Session 4 is confirmed, so this too goes as a note |

Read and not the class:

- DEC-035, DEC-038, DEC-041, DEC-043, DEC-044, DEC-045 and DEC-047 now carry Sam Rivera's own wording.
- DEC-040, DEC-042 and DEC-046 rest on one question each, and the named answer is that question's answer. DEC-037 rests on Q2 alone, and the adviser's answer settles Q2.
- DEC-024's mover makes the risk matter less and claims no raise. DEC-020 and DEC-007 name no cap.
- RISK-001's rows each name the answer that holds them, and R2, R17 and R26 claim a move or a read, not a raise.
- PRD-001's Questions table rests each figure on the question itself. The grill record's session 1 line on Q10 names only decisions that rest on Q10. Its session 3 line claims no raise.

Outside both sets, three files read on the way show the same class. They were not swept in full: DEC-030 (Q12's answer would raise it, held also by DEC-024), DEC-025 (would raise or lower it, held by DEC-014) and DEC-014 (how long offices take would raise or lower it, held by DEC-003 and DEC-005, which rest on Q10).

# Part 8: checks on the real tree after the apply

- **Workspace check** (`node scripts/check-workspace.mjs examples/waypoint`): five FAILs, the gates on PRD-001-grill, PRD-001, DEC-007, DEC-021 and DEC-024, each cleared only by a grade. Nothing else, and nothing about this run's files.
- **Listings on the 22 changed files**: `--hedges` 0, `--movers` 0, `--stale` 1, `--unlabelled` 458. The stale line is MOD-001's header naming PRD-001 at updated 2026-12-20, which part 3 of `sam-round-1.md` leaves for the model station and Sam Rivera agreed.
- **Listings on both sets**: `--hedges` 0, `--movers` 0, `--stale` 1 (the grill record's session 2 header, left as it is), `--unlabelled` 582, as on the copy in part 4.
- **Stories** (`node skills/prd-to-stories/scripts/check-set.mjs examples/waypoint/stories`): 10 problems, the 10 known before session 4: STORY-003 five, STORY-006 one and STORY-014 four, each an Out of scope list. No story changed.
- **Voice** (`node scripts/check.mjs voice --no-site`): all checks pass.

What waits now: the seven sweep finds above, for Sam Rivera; RISK-001's ratings, for the register's next review by 2027-06-11 at the latest, starting with R2's likelihood and R39's reasons; the links that wait for each file's grade; MOD-001's header and INV-4 and INV-5 at the model station; and the regrade.

# Part 9: round 2, drafted from the sweep

- **Drafted**: RG-57 to RG-63 in `drafts.md`, under Round 2, and `sam-round-2.md` for Sam Rivera's answers, laid out as round 1. Applied on Sam Rivera's yes to all seven (part 10).
- **RG-57 to RG-61** fix finds 1 to 5 of part 7: DEC-021, DEC-036, DEC-039, DEC-034 and RISK-001's Confidence. Each mover now says the answer "would lower it, or raise it no higher than" what caps it "allows", as Sam Rivera's seven changes do. Each item carries its file's change log line. No figure and no label moves, so no evidence share moves.
- **RG-59 changes RG-7**, which Sam Rivera said yes to. `sam-round-2.md` flags it in the table and asks it in part 2.
- **RG-62 and RG-63** are notes for finds 6 and 7, for the grill record. grill-me never rewrites an earlier session (`skills/grill-me/references/grill-record.md`), and gives no rule for a later note. The record's own form gives one: session 2's Confirmation already carries three lines on what came after it, each leaving the session's text as it was. Each note goes after the session's last Confirmation line, labelled as inferred, and changes no line Sam Rivera confirmed. `sam-round-2.md` asks Sam Rivera whether to carry them.
- **Befores**: each of the 12 edits was matched once in its real file on 2026-12-22, after the apply of RG-1 to RG-56.
- **On a copy with all seven applied**: the workspace check raises only the five gates. On the six files they change, `--hedges` 0, `--movers` 0, `--stale` 1 (the grill record's session 2 header) and `--unlabelled` 268, as on the real tree.

## For a later sweep of the decision log

Ten decisions outside both sets wait for a sweep of the whole decision log, which should follow each cap to what holds it, as part 7 did. Neither grade read them, and no round drafts them. Sam Rivera agreed the first three wait, added five more from `--movers`, and wants the sweep done in the next decision-log run, not left with no date (`sam-review-2.md`, part 4). DEC-017 matters most: since RG-57 it is the cap Sam Rivera's answers name for DEC-021, and its Confidence names nothing that would move it.

| Decision | What the mover says | What holds it |
|---|---|---|
| DEC-030 | Q12's answer by 2027-02-26 would raise it | It is no higher than PRD-001 Q12 or DEC-024 (each 0.4); Q12's answer cannot raise DEC-024, which DEC-014 holds |
| DEC-025 | How long pilot offices take to name another guide, and the week-six count, would raise or lower it | It is no higher than DEC-014 (0.4), which neither can raise |
| DEC-014 | How long pilot offices take to name another guide would raise or lower it | It is no higher than DEC-003 and DEC-005 (each 0.4), which rest on PRD-001 Q10 |
| DEC-017 | Nothing: `--movers` lists it | It is no higher than DEC-003 (0.4), whose no-new-role rule it follows; since RG-57 it caps DEC-021, and through DEC-021 it caps DEC-036 and DEC-039 |
| DEC-010 | Nothing: `--movers` lists it; it says only that the adviser's answer under Q2 could ask for more | It is no higher than DEC-003 and DEC-005 (each 0.4), which rest on PRD-001 Q10 |
| DEC-015 | Nothing: `--movers` lists it | It is no higher than DEC-003 and PRD-001 Q10 (each 0.4) |
| DEC-018 | Nothing: `--movers` lists it | It is no higher than DEC-011 and PRD-001 Q10 (each 0.4) |
| DEC-022 | Nothing: `--movers` lists it | It is no higher than Q2 (0.5), whose answer may ask more of how a link is kept |
| DEC-003 | It rises if the guides at both pilot outfitters have logins of their own | It is no higher than PRD-001 Q10 (0.4), which that answer is. `--movers` does not list it: "rises if" passes the check. It is in the sweep because DEC-017, DEC-014, DEC-010 and DEC-015 rest on it |
| DEC-005 | It rises if both pilot outfitters' systems publish a feed per guide | It is no higher than PRD-001 Q10 (0.4), which that answer is. `--movers` does not list it, for the same reason. It is in the sweep because DEC-014 and DEC-010 rest on it |

# Part 10: round 2 applied, on Sam Rivera's answers

Sam Rivera answered in `sam-review-2.md` in this folder, dated 2026-12-22: 7 yes, 0 no and 0 changes. Sam Rivera chose to change RG-7 as RG-59 drafts, to carry both notes, and asked for no new confirmation of session 4.

- **Recorded**: every answer is in its row of `sam-round-2.md`, word for word: the seven items, the three questions and what waits. The whole of `sam-review-2.md` follows under "Sam Rivera's answers, recorded". Every answer cell was checked for a single bar on each side.
- **Applied**: RG-57 to RG-63 as drafted, 12 edits to 6 files: DEC-021, DEC-034, DEC-036, DEC-039, RISK-001 and the grill record. Each before was matched once in its real file before it was replaced, and none failed. The six files then matched the copy of part 9 exactly.
- **Dates and shares**: `updated` was already 2026-12-22 on all six, the apply date. No figure moves. RG-62 and RG-63 add one inferred label each to the grill record, which carries no evidence share, so no share moves. Backups of the six files before the apply are kept outside the workspace.
- **Workspace check**: five FAILs, the gates on PRD-001-grill, PRD-001, DEC-007, DEC-021 and DEC-024, each cleared only by a grade. Nothing else.
- **Listings on the six changed files**: `--hedges` 0, `--movers` 0, `--stale` 1 and `--unlabelled` 268. The stale line is the grill record's session 2 header, which stays as Sam Rivera agreed in round 1.
- **Voice** (`node scripts/check.mjs voice --no-site`): all checks pass.

What waits now: the decision-log sweep in part 9, for the next decision-log run, starting with DEC-017; RISK-001's ratings, for the register's next review by 2027-06-11 at the latest; the links that wait for each file's grade; MOD-001's header and INV-4 and INV-5 at the model station; and the regrade.
