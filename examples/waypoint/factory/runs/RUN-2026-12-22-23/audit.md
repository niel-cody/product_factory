---
id: RUN-2026-12-22-23-audit
type: run
title: Audit for RUN-2026-12-22-23, PRD-001 grill session 8
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-23-review-2, RUN-2026-12-22-23-drafts, RUN-2026-12-22-23-drafts-2, RUN-2026-12-22-23-round-1, RUN-2026-12-22-23-review, RUN-2026-12-22-23-round-2, RUN-2026-12-22-22-review, RUN-2026-12-22-23-transcript, RUN-2026-12-22-21-review]
sources: [factory/runs/RUN-2026-12-22-23/sam-review-3.md, factory/runs/RUN-2026-12-22-23/sam-review-2.md, factory/runs/RUN-2026-12-22-23/sam-review.md, factory/runs/RUN-2026-12-22-23/drafts-2.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/drafts.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, record/track-record.md]
updated: 2026-12-22
graded: none
light: amber
---

# Audit for RUN-2026-12-22-23, PRD-001 grill session 8

## What this run did

- Read Sam Rivera's answer to MOD-001's R17 in `factory/runs/RUN-2026-12-22-21/sam-review.md`: A, a read's end, counted, at medium (0.5), with the condition "while the departure is still clear of that time" for D57, rule 14's lines and DEC-055. [E: factory/runs/RUN-2026-12-22-21/sam-review.md]
- Drafted grill session 8 in `drafts.md`, S8-1 to S8-8. G67 is recorded, not asked again. The lens walk raised G68 and settled eight cases from sources. Sam Rivera's words are copied from the file by command, never typed. [I]
- Edits, counted with `grep -c '^Before:$'` on `drafts.md`: 34, in 6 files, no new files; two evidence edits were dropped as unchanged before Sam Rivera sees the drafts. [I]
- Re-read the track record before drafting S8-3: its last row is the model station's R17 row. Once the model station's rework and its track record row were applied, S8-3's and S8-4's befores were matched again on the real files, and none moved. [I]
- DEC-055 is amended, not superseded. Grill-me step 7 and its corrections now say a reversal supersedes, while a narrowing or widening amends the file, with a change log line, and sends it back to graded none. [I]
- S8-3's track record row is kept, though DEC-055 was decided today and the skill asks a new row only on a later day. The earlier row ends the closure uncounted "whether the read finds the time still in the feed, gone from it or shown free", with no condition, so it no longer describes DEC-055 as amended. [E: record/track-record.md]
- No story is edited. 9 STORY-019 criteria cite rule 14, and 1, AC4, holds the changed words; no other story has a criterion that cites rule 14, D57 or DEC-055. Each was counted with `grep`. [I]
- MOD-001 is not touched. A grader and the model station are working on it. [I]

## Confidence pairs checked

The pairs are listed in `drafts.md`, under The sweeps. Each confidence was read from its file. None sits above a decision it rests on. [I]

## Checks, on copies

Two copies of the real tree: A with S8-1 to S8-7, G68 answered A; B with S8-1 to S8-6. On each, with this folder's files in:

- Workspace check: 2 problems on each copy, both the gate S8-2 opens on purpose. PRD-001 is approved and cites DEC-055, and DEC-055 reads graded none until its re-grade; the same gate shows on DEC-055 as a decision PRD-001 builds on. Both clear when DEC-055's re-grade passes. The real tree passes today.
- `--hedges`, `--movers` and `--stale` on PRD-001, DEC-055, the track record, MOD-001, RISK-001, the grill record and this folder's files: nothing on either copy.
- `--unlabelled`: against the real tree, the artifacts gain 18 lines on copy A and 16 on copy B. Each is a line of a kind its peers already carry: session 8's header, table rows, settled cases and record lines in the grill record (16 on A, 14 on B), the new track record row, and MOD-001's Links line. PRD-001, DEC-055 and RISK-001 gain none. This folder's own files list 94 more, the same on both copies and the real tree.
- Shares, by the workspace check's count: PRD-001 121 cited, 113 inferred and 11 assumed, 0.49, as it was, so its evidence edits drop as unchanged; DEC-055 9 cited, 7 inferred, 0.56, from 0.50; MOD-001 still 0.72, as its change log line says; RISK-001 unchanged.
- `check-set.mjs`: the same 11 lines as the real tree, none in STORY-019.
- Quotes: every quote of Sam Rivera in the drafts is copied from `factory/runs/RUN-2026-12-22-21/sam-review.md` by command and matched there. DEC-055's new quote of MOD-001 rests on a line of MOD-001 that carries an [E:] label, and the check's quote test passes.

## Round 1 answered and applied

- Sam Rivera answered in `sam-review.md` in this folder: G68 A, at medium (0.5); S8-4, S8-5 and S8-7 a yes; S8-1, S8-2, S8-3 and S8-6 changes, in full there; S8-8 waits. [E: factory/runs/RUN-2026-12-22-23/sam-review.md]
- The answers are recorded word for word, copied by command, in each "Your answer" cell of `sam-round-1.md` and in the transcript's G68 turn, with the figure, outcome and check against earlier answers. [I]
- Sam Rivera's changes were applied to the drafted items by command: 16 replacements, each text matched once in the edit it names, S8-7 edits 4 and 6 in both before and after. [I]
- S8-1 to S8-7 were applied to a fresh copy, checked, then to the real tree, with every before matched once on each. The six real files came out byte for byte the same as the copy. PRD-001 stays approved with exactly the S8-1 and S8-7 lines; DEC-055 reads graded none, evidence 0.56; the track record gains its row after the last row; MOD-001 R17 reads settled. [I]
- The model station's rework and the story re-cut were on the real tree before the apply; no before moved. Stories were not edited. [I]
- No line in the six touched files still holds the drafted "once ... before that read" wording, by `grep`. The one match, "before that read" in session 8's settled cases, is the clear, back and clear again case, which Sam Rivera's change leaves as it is. [I]

## Checks on the real tree, after the apply

- Workspace check: 2 problems, the gate S8-2 opens on purpose: PRD-001 approved and citing DEC-055, and DEC-055 graded none. Both clear when DEC-055's re-grade passes. A third, RUN-2026-12-22-22's `sam-round-2.md` title over 65 characters, showed once mid-run and had gone by the last run; that file is the re-cut's, not this run's. [I]
- `--stale` on PRD-001, DEC-055, the track record, MOD-001, RISK-001, the grill record and this folder's files: nothing listed, so no new item from it. `--hedges` and `--movers` on the same files: nothing. [I]
- `--unlabelled`: against the tree before the apply, the artifacts gain 17 lines: 15 in session 8 of the grill record, the new track record row and MOD-001's Links line, as the copies showed. This folder's files list 98, `sam-round-2.md` 2 of them. [I]
- `check-set.mjs` on the stories: clean, as before the apply, now the re-cut is in. [I]
- Shares: PRD-001 121 cited, 113 inferred and 11 assumed, 0.49, as it was; DEC-055 0.56, from 0.50; MOD-001 still 0.72. [I]

## S8-9, a new item

Three applied lines were drafted before Sam Rivera answered and say "on Sam Rivera's yes" alone, where S8-1 and S8-2 were changes: S8-1's PRD-001 change log line, S8-2's DEC-055 change log line, and session 8's Changes made line for S8-1. Grill-me step 8 words a change as applied in the owner's words. They are drafted as S8-9, Amber, in `sam-round-2.md`: 3 edits by `grep -c '^Before:$'`, each before matched once. Not applied. [I]

## Story lines for prd-to-stories

Found by `grep` on the stories after the re-cut, not edited. [I]

- STORY-020: AC3 (line 31), E5 (line 42), E6 (line 43) and the Edges line (line 46) hold D57 without its condition; the rule 14 quote (line 65) holds both changed sentences; the Must hold line for AC3, E5 and E6 (line 105) and the First tests row naming E4 to E6 (line 121) say an edit's lift at the first read that works counts nothing, with no condition.
- A new STORY-020 example for G67's case: departure moved clear, moved back over the time and the time deleted before the first read that works, the second count up by one at that read. On A, it also gives G68's tester figure.
- STORY-019: the rule 14 quote (line 77) holds both changed sentences.
- No other story quotes the changed rule 14 sentences. STORY-021 E4 and E9 name the first read that works, but for opening, not the counts.

## Round 2: R1-5 and R1-6 from the story re-cut

- Sam Rivera's rulings R1-5 and R1-6 in `factory/runs/RUN-2026-12-22-22/sam-review.md` are recorded as G69 and G70 in the transcript, word for word, copied by command, with the round's questions from `factory/runs/RUN-2026-12-22-22/sam-round-1.md`. One lens walk over both settles four cases from sources and raises nothing. [I]
- R1-5 is a root decision: it sets who raises alerts that hold a balance and warn of a departure with no guide, a money and safety rule. It is drafted as DEC-057 (S8-10), with its track record row, and as D59 in PRD-001 (S8-11, Amber). It says who raises the alerts of DEC-043 and DEC-046 and shows DEC-044's told mark, and changes none of them, so they are not amended. Sam Rivera gave no figure: low (0.4) is recommended, no higher than DEC-043, DEC-044 or DEC-046, each low (0.4). Mover: support's answers at the week-six read. Check date 2027-06-30. [I]
- R1-6 gets no decision file. D48 records that it is not a root decision, and the skill gives a file only to a root decision, so the words go into D48 (S8-12, Amber), where STORY-018 can cite PRD-001 D48, with no track record row. Sam Rivera is asked whether a file is wanted all the same. [I]
- PRD-001 against R1-5: the Dependencies line lists the alert as a thing outside the build, which R1-5 makes untrue; S8-11 fixes it and keeps the heading. Rule 17's "support is alerted", D43 and D46 stay true, as they do not say who raises the alert. Sam Rivera read no conflict and asked for no PRD change, so this is put for a yes or no. [I]
- RISK-001's header range moves to D59 (S8-13); no control names who raises the alerts. Session 8 records G69 and G70 (S8-14). [I]
- Edits, counted with `grep -c '^Before:$'` on `drafts-2.md`: 19, in 5 files, one new; S8-12's evidence edit drops as unchanged. S8-8 stays last in `sam-round-2.md`. [I]
- Checks on a copy, S8-9 then S8-10 to S8-14 applied: the workspace check raises 4 problems, the gates for DEC-055 and DEC-057 until their grades; `--hedges` and `--movers` list nothing; `--stale` lists MOD-001's Baseline, left to domain-model by session 8, and three befores in the drafts files; `--unlabelled` adds 17 artifact lines, each of a kind its peers carry; `check-set.mjs` is clean. Details in `drafts-2.md`. Nothing is applied. [I]
- For prd-to-stories: STORY-024 quotes the Dependencies line that S8-11 changes; the re-cut's S2-1 and S2-2 would cite DEC-057 and PRD-001 D59, and PRD-001 D48, in place of the run file. [I]

## Round 2 answered and applied

- Sam Rivera answered in `sam-review-2.md` in this folder: S8-9 to S8-14 yes, all six; low (0.4) is Sam Rivera's figure for DEC-057; no decision file for R1-6, as D48 holds the words; PRD-001 stays approved with exactly the S8-9, S8-11 and S8-12 lines; S8-8 waits. [E: factory/runs/RUN-2026-12-22-23/sam-review-2.md]
- The answers are recorded word for word, copied by command, in each "Your answer" cell of `sam-round-2.md` and in the transcript, under G69, G70 and Round 2 answers. [I]
- The track record was re-read before the apply: its last row was DEC-055's row of session 8, and DEC-057's row went after it. [I]
- S8-9 to S8-14 were applied in order to a fresh copy, then to the real tree, with every before matched once on each. The seven files they touch, or could touch, came out byte for byte the same as the copy. PRD-001 stays approved, evidence 0.50; DEC-057 is written at draft, graded none, evidence 0.58; S8-12's evidence edit dropped as unchanged. No story and no MOD-001 line was edited. [I]

## Checks on the real tree, after round 2

- Workspace check: 4 problems, each a grade gate: PRD-001 approved and citing DEC-055 and DEC-057, and each decision graded none as one PRD-001 builds on. They clear when DEC-055's re-grade and DEC-057's grade pass. [I]
- `--hedges` and `--movers` on PRD-001, DEC-057, DEC-055, the track record, MOD-001, RISK-001, the grill record and this folder's files: nothing. [I]
- `--stale` on the same files: 4 lines, each because PRD-001 now runs to D59. MOD-001's Baseline is left to domain-model, as session 8's Not settled line says and as Sam Rivera's answer asks it to name D1 to D59. The other three are befores in `drafts.md` and `drafts-2.md`, old text by design. [I]
- `--unlabelled`: the artifacts gain 17 lines on the real tree, the same as the copy showed: 4 in DEC-057, 4 in PRD-001, 8 in session 8 and the track record row. This folder's files list 157. [I]
- `check-set.mjs`: clean. [I]

## Session 8 confirmed

- Sam Rivera confirmed session 8 in `sam-review-3.md` in this folder, having read it top to bottom on the real file. [E: factory/runs/RUN-2026-12-22-23/sam-review-3.md]
- S8-8 is applied exactly as Sam Rivera wrote it, copied by command, to session 8's Confirmation line in the grill record, its before matched once first. It touches only the grill record, so PRD-001 stays approved. The confirmation is recorded word for word in `sam-round-2.md`. [I]
- The answer cells filled in `sam-round-1.md` and `sam-round-2.md` had a doubled cell bar, which broke each row's table; fixed, with no word changed. [I]
- Workspace check after the apply: the same 4 grade gates as before, for DEC-055 and DEC-057, and nothing else. [I]
- Sam Rivera notes MOD-001's header still says session 8 is not yet confirmed; that is asked of domain-model in `factory/runs/RUN-2026-12-22-24/sam-review-2.md`, and not edited here. [E: factory/runs/RUN-2026-12-22-23/sam-review-3.md]

## What waits, for the coordinator

- The grader: DEC-055's re-grade, DEC-057's grade, RISK-001 and session 8, now confirmed.
- MOD-001 to domain-model: its Baseline and header name D59 and G70, and whether D59 touches any invariant, as Sam Rivera asks.
- STORY-018 and STORY-024 to prd-to-stories: STORY-024's quote of the Dependencies line follows S8-11, and both cite PRD-001 D48 and D59 and DEC-057 in place of the run file.
- MOD-001 to domain-model: INV-10 step 25, its rows, identity, header, Baseline and Result line under D57 as amended.
- The story lines above to prd-to-stories.

## Round 3: the grade's findings

- The grade of session 8 in `factory/runs/RUN-2026-12-22-25/grader.md` failed it, red, with one major and four minors. Round 3 drafts a fix for each in `drafts-3.md`, 20 edits counted with `grep -c '^Before:$'`, and puts them in `sam-round-3.md`. Nothing is applied. [E: factory/runs/RUN-2026-12-22-23/drafts-3.md]
- Finding 1, major: G68 was taken but in no decision. I recorded the tester line in rule 14 and named it in the Decision column, and did not see that the Decisions section needs every answer. S8-15 records G68 in D57's Who and when, as G66 is; S8-16 names PRD-001 D57 in the row and Decisions reached. [I]
- Finding 2: G69 and G70 read "decided", outside the outcome set. S8-17 makes both `owner call`, which the grill record's rule now names; no line under the table and no log-correction entry, as the rule change makes both unneeded. [I]
- Finding 3: I put only the first lens walk on the record. S8-18 adds the second walk's four cases and the three hand-ons from `sam-review-2.md`. [I]
- Finding 4: DEC-055's table kept only G64's options. S8-19 adds G67 A and G67 B as their own rows. [I]
- Finding 5: DEC-057 cited RUN-2026-12-22-22's round file twice. S8-20 rests both on that run's `sam-review.md` and on the grill record, with the round as an unlabelled pointer, as the grade offered. [I]
- After the apply, the workspace check should no longer fail G68, G69 or G70; on the copy it does not. [E: factory/runs/RUN-2026-12-22-23/drafts-3.md]
- Every record edit needs Sam Rivera's fresh confirmation, S8-21, asked last. [I]

## Round 3 answered and applied

- Sam Rivera answered round 3 in `factory/runs/RUN-2026-12-22-23/sam-review-4.md`: S8-15 to S8-17, S8-19 and S8-20 a yes, S8-18 a change, S8-21 left for the apply. The answers are recorded word for word in `sam-round-3.md`. [E: factory/runs/RUN-2026-12-22-23/sam-review-4.md]
- Applied on 2026-12-22, by script from the exact pairs `drafts-3.md` shows: S8-15 to S8-20, 19 edits, each before matched once first. S8-18's second edit was applied in Sam Rivera's words: "when a guide is named before an alert falls due, neither alert goes". [E: factory/runs/RUN-2026-12-22-23/sam-review-4.md]
- Shares after the apply: PRD-001 0.50, 124 cited, as S8-15's line says; DEC-055 0.61; DEC-057 0.62. Sam Rivera's counts match. [I]
- Workspace check after the apply: the G68, G69 and G70 failures are gone; 4 problems left, the DEC-055 and DEC-057 grade gates. [I]
- Not applied: S8-21, the fresh confirmation. It is put again in `factory/runs/RUN-2026-12-22-26/sam-round-2.md`, after S8-22, a new item: session 8's Changes line for S8-15, which round 3 left out. That was my miss. [I]
- Session 9 was applied after this, against the files as they stood; its log is in `factory/runs/RUN-2026-12-22-26/audit.md`. [I]

## Round 4: session 8's header

- Session 8's header named only `drafts.md`, the gap Sam Rivera found in session 9's header (`factory/runs/RUN-2026-12-22-26/sam-review-5.md`). The gap was mine. [E: factory/runs/RUN-2026-12-22-26/sam-review-5.md]
- `drafts-4.md` and `sam-round-4.md` draft S8-23, a header line naming every drafts file of session 8, and S8-24, Sam Rivera's fresh confirmation, asked last: 2 edits, counted with `grep -c '^Before:$'`, each before matched once. Nothing is applied. [E: factory/runs/RUN-2026-12-22-23/drafts-4.md]
- On a copy with S8-23 applied, the workspace check raises the same 12 problems as the real tree, none about the grill record. [I]

## Round 4 answered: S8-23 applied in Sam Rivera's words

- Sam Rivera answered S8-23 with a change in `factory/runs/RUN-2026-12-22-23/sam-review-5.md`: my drafted line missed S8-9, whose befores and afters are in `sam-round-2.md`, and named only S8-23 for `drafts-4.md`. Recorded word for word in `sam-round-4.md`. [E: factory/runs/RUN-2026-12-22-23/sam-review-5.md]
- Applied on 2026-12-22, in Sam Rivera's words, its before matched once first. 1 edit. S8-24, the fresh confirmation of session 8, is left for Sam Rivera to give on the real file. [I]
- Both misses were mine: I listed drafts files, not the items in each, so S8-9, drafted in a round file, and S8-24 fell out. [I]
- As the coordinator reports, Sam Rivera says a search by mistake showed a few lines of this `audit.md`, which Sam Rivera did not use. Noted here; nothing in round 4 rests on them. [I]
- Sam Rivera leaves open, for S8-24, that session 8's Changes made does not name S8-9; S8-1's line there already says it was applied in Sam Rivera's words. [E: factory/runs/RUN-2026-12-22-23/sam-review-5.md]

## S8-24 applied

- Sam Rivera gave S8-24 without condition in `factory/runs/RUN-2026-12-22-23/sam-review-6.md`. Recorded word for word in `sam-round-4.md`. [E: factory/runs/RUN-2026-12-22-23/sam-review-6.md]
- Applied on 2026-12-22, exactly as given: session 8's third confirmation on the line below the first two, its before matched once first. 1 edit. Session 8 is confirmed after S8-23. [I]
- Known gap, changed nothing for it: session 8's Changes made does not name S8-9, which reworded S8-1's line in PRD-001's change log. Sam Rivera did not hold S8-24 for it, as S8-1's entry already says that line was applied in Sam Rivera's words and the header points at S8-9's before and after. If session 8 has another round, S8-9 gets its own line under Changes made, as S9-19 has in session 9. [E: factory/runs/RUN-2026-12-22-23/sam-review-6.md]
