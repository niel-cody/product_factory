---
id: RUN-2026-12-22-22-audit
type: run
title: Audit of the stories run after PRD-001's grill sessions 2 to 7
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-22-22-drafts, RUN-2026-12-22-22-round-1, PRD-001, PRD-001-grill]
sources: [factory/runs/RUN-2026-12-22-22/drafts.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md]
updated: 2026-12-22
graded: none
light: amber
---

# Audit of the stories run after PRD-001's grill sessions 2 to 7

`prd-to-stories`, steps 1 to 4, in the after-a-PRD-change mode. The work ran in one context, with no sub-agents, as this client gave none. Nothing was applied to the real stories, nothing was committed, and the source check (step 5) did not run.

## What was read

PRD-001 and its grill record, the stories, DEC-017, DEC-020, DEC-031, DEC-051, DEC-055 and DEC-056, the skill's references and scripts, and from RUN-2026-12-22-18 only `drafts.md` and `sam-round-1.md`, for their shape. MOD-001, `site/`, `brand/` and `_private/` were not opened.

## How the work ran

1. An untouched copy of the workspace was made as a baseline, and a second copy was edited.
2. Each story was re-cut or written on the second copy, then checked with `count-words.mjs` and `check-set.mjs` until both passed for it.
3. A script compared every rule 1 to rule 17 quote in the stories' Constraints with PRD-001's rules: 81 match, none differ. STORY-001's quote of Q2 was compared the same way and matches.
4. `drafts.md` was made from the difference between the two copies. A second script applied its 118 befores and afters, in order, to the real story files in memory: each before matched once, and the 11 results equal the edited copy.
5. The real stories and PRD-001 were compared with the baseline before the drafts were made: no change since the copy.

## Slips, caught

- **A glob over another run folder.** Early on, a `head` over every file in RUN-2026-12-20-10 was refused before it ran, as it would have read that folder's `input.md`, `outputs.md` and `audit.md`. Nothing was read. Later reads named files one at a time.
- **A search that reached other run folders.** A `grep -rn` over the whole copy, looking for citations of STORY-019, matched lines in other run folders' `outputs.md` and `audit.md` files, and printed lines from MOD-001. None of it was used. Every later search left out `factory/runs` and `models`.
- **A renumbering that doubled an id.** Renumbering STORY-019's criteria turned one list into "AC4, AC4". Fixed with `sed`, and `check-set.mjs` run again.
- **An edit that matched mid-line.** A script edit on STORY-013 meant for its rule 15 Constraints row matched the same words inside an Out of scope row. The script was anchored to the start of a line and run again. STORY-013 AC4's citation also lost "Rule 4", which STORY-013 does not quote.
- **Word counts over 400.** STORY-001, 003, 009, 010, 013 and 019 went over 400 words during the edits. Each was cut to 400 or under without renumbering STORY-001 or STORY-010, whose ids other stories and DEC-051 cite.
- **Two wrong lines in the round file.** It first said D36 is checked in STORY-022, where STORY-022 names it in Out of scope as a gate Sam Rivera checks, and it mapped DEC-055's STORY-019 AC4 to STORY-020 AC3 alone, where that criterion split into STORY-020 AC1 to AC3. Both fixed before the checks below.

## Checks, on the edited copy

| Check | Result |
|---|---|
| `check-set.mjs` on the stories | clean; 11 lines on the real tree |
| `count-words.mjs` on the stories | every changed and new story passes; STORY-005 (408), 007 (408), 011 (456) and 016 (407) fail, unchanged from the real tree |
| Workspace check | 9 lines, each a link from REV-001 or REV-002 to a folder outside the copy; the untouched copy gives the same 9 |
| `--hedges`, `--movers`, `--stale` on the 16 changed and new stories, `drafts.md` and `sam-round-1.md` | nothing listed |
| `--unlabelled` on the same files | 1,088 lines. On the 11 changed stories, each lists the same or fewer lines than on the untouched copy, except STORY-015 (50 to 55) and STORY-018 (35 to 41), which gained a criterion each. The new stories list 43 to 65 each; `sam-round-1.md` 55 and `drafts.md` 8. |
| Source check | not run |

## Session 8

A coordinator message during the run said grill session 8 may add "while the departure is still clear of that time" to D57, rule 14's lines and DEC-055. The drafts follow PRD-001 as it stands, and `sam-round-1.md`, Part 4, lists each criterion that cites D57 or rule 14. No story cites DEC-055.

## Round 2, after Sam Rivera's answers

Sam Rivera answered round 1 in `sam-review.md`. The coordinator asked for four steps, with the same limits, and with PRD-001, decisions, MOD-001 and RISK-001 left alone while grill session 8 runs.

1. **Answers recorded.** `sam-round-1.md` now quotes the whole of `sam-review.md` below its frontmatter, word for word, checked by script against the file.
2. **The cut applied.** The real stories and PRD-001 were first compared with the baseline copy: no change since. A dry run matched each of the 118 befores once in the real files, in order, and found no file already there for the 5 new stories. The edits and new files were then written, with STORY-019's E7 in Sam Rivera's words: "Both counts deleted, and with them every closure mark still kept. open: Q2". The applied stories equal the checked copy, with that one change made there too.
3. **Round 2 drafted, not applied.** `drafts-2.md`: 22 edits in 3 files, counted with `grep -c '^Before:$'`. A script applied them in order to the real files in memory: each before matched once, and the results equal the round 2 copy. STORY-020's AC3, E5 and E6 are not touched.
4. **The source check.** No sub-agent tool was available, so the check ran in this context and is marked `source check ran in the same context` in `source-check.md` and `sam-round-2.md`. It is not reported as passed. The criteria were read line by line only in STORY-021 and STORY-023; the other checks ran by script on all 16 stories. Findings and proposed fixes are in `sam-round-2.md`, S2-3 to S2-7. Only S2-3 is drafted. Nothing was fixed without being listed.

### Checks, on the real tree as applied

| Check | Result |
|---|---|
| Workspace check | pass |
| `--hedges`, `--movers`, `--stale` on all 24 stories | nothing listed |
| `--unlabelled` on all 24 stories | 1,514 lines; 1,286 on the 19 stories before the cut. A listing, not a fail |
| `check-set.mjs` | clean |
| `count-words.mjs` | exit 1: STORY-005 (408), 007 (408), 011 (456) and 016 (407), unchanged, kept by R1-7; every other story passes. 14 S, 10 M |

On a copy with `drafts-2.md` applied: `check-set.mjs` clean, `count-words.mjs` passes STORY-006 (399), 018 (348) and 024 (358), and the four listings show nothing new on the stories beyond `--unlabelled`, which lists 1,514 lines there too.

### Slips

- None this round that reached a file outside this run folder or the stories. MOD-001, PRD-001, the decisions and RISK-001 were read where needed (PRD-001, decisions) and not written.

### After the checks

- `sam-round-2.md`'s first title was over 65 characters, which the workspace check caught. Shortened to "For Sam Rivera, round 2, R1-5, R1-6 and the source check".
- Grill session 8 changed PRD-001's rule 14 and D57 at 09:24, after the checks above. Rechecked: STORY-019's and STORY-020's rule 14 quotes now differ from PRD-001, and the other 79 rule quotes match. The workspace check now lists two fails from session 8's work (PRD-001 citing DEC-055 before its new grade) and none from this run's files. The stories were not changed for session 8.

## Round 2, after grill session 8

The coordinator said session 8 is applied to PRD-001, DEC-055, MOD-001's R17 and RISK-001. It asked for session 8's story lines and the copied marks to be added to `drafts-2.md` and `sam-round-2.md`. From RUN-2026-12-22-23, only `drafts.md`, `sam-review.md` and `sam-round-1.md` were read; its `audit.md` was not. The first two of those were read in part, enough for G67, G68 and the story lines named.

- **Drafted, not applied:**
  - S2-8: STORY-020, 7 edits. AC3, E5 and E6, a new E8 for G67's case with G68's figure, the Edges line, the rule 14 quote, Must hold and a unit test.
  - S2-9: STORY-019's rule 14 quote, 1 edit.
  - S2-10: the copied marks on 21 rows, 12 edits.
- **Quotes match PRD-001:** every new quote in STORY-020 AC3 was found word for word in PRD-001 as session 8 left it, and rule 14 is re-quoted whole from that file.
- **Edit count:** `grep -c '^Before:$'` on `drafts-2.md` gives 42 edits in 9 files.
- **Order and reproduction:** a script applied all 42 edits in order to the real files in memory. Each before matched once in the real file and once in order, and the results equal the checked copy.
- **Citations:** S2-1 and S2-2 still cite the run file. They will cite session 8's decision file for R1-5 and R1-6 once it exists.
- **Checks on that copy:**
  - workspace check: 9 outside links, plus the 2 DEC-055 fails that session 8 leaves on the real tree;
  - `--hedges`, `--movers` and `--stale`: nothing;
  - `--unlabelled`: 1,516 story lines and 186 lines on this folder's files;
  - `check-set.mjs`: clean;
  - `count-words.mjs`: exit 1 on STORY-005, 007, 011 and 016 only.
- **Applied to the real stories:** nothing in this round.

## Round 2 applied

Sam Rivera answered round 2 in `sam-review-2.md`: S2-3 and S2-5 to S2-10 yes; S2-1, S2-2 and S2-4 changes, with 17 changes in full text. Session 8's round 2 was applied first, by the coordinator, so DEC-057, D59, D48's words and the new Dependencies line exist.

1. **Answers recorded.** `sam-round-2.md` quotes the whole of `sam-review-2.md` below its frontmatter, word for word, checked by script against the file.
2. **Applied.**
   - The real stories were compared with the round 2 baseline first. They had not changed outside the three files round 2 drafts against.
   - A dry run then matched each of the 42 befores once in its real file and once in order.
   - Each of Sam Rivera's 17 changes matched once in the text those edits left, the Links line on STORY-024 included.
   - No story still cites the run file.
   - The 9 files were checked on a copy first, then written. The real files now equal that copy.
   - Word counts: STORY-018 355, STORY-020 295 and STORY-024 357, as Sam Rivera's own check found.
3. **Quotes.** Every quote in the 24 stories, 520 in all, was looked up in PRD-001, its grill record, the glossary and the decision files as they now stand. Where a Constraints row cites a decision file, the quote was looked up in that file.
   - Rules 1 to 17: all 81 quotes match whole.
   - Rule 14 in STORY-019 and STORY-020, STORY-006's Q3, STORY-018's words in D48, and STORY-024's Dependencies line and D59 all match.
   - STORY-011's D4 quote joins its heading and its Who and when line with " / ", as the stories do for two lines. It matches.
   - STORY-001's "abc123" is an illustrative value.
   - Two quotes do not match their source. Both were already stale before this run's cut, and no answer covers them, so neither is changed here. Both are for the next round:
     - The glossary's Block entry now reads "marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed". STORY-001, 003, 006, 007 and 014 quote an older "marked by the guide by hand, or closed by a busy time from a connected feed".
     - Scope, Tell the guide of a clash, now ends "(PRD-001 D6, D34)". STORY-004 and STORY-016 quote "(PRD-001 D6)".
4. **Checks on the real tree.**

| Check | Result |
|---|---|
| Workspace check | 4 fails, all session 8's grade gates: PRD-001 cites DEC-055 and DEC-057 before their grades. None from the stories |
| `--hedges`, `--movers`, `--stale` on all 24 stories | nothing listed |
| `--unlabelled` on all 24 stories | 1,515 lines, a listing |
| `check-set.mjs` | clean |
| `count-words.mjs` | exit 1 on STORY-005 (408), 007 (408), 011 (456) and 016 (407) only, kept by R1-7. 14 S, 10 M |

No story is reported as passing the source check: S2-7 is a yes to a fresh session repeating it, one checker per story, before `story-to-tests`.

## Re-quoted to source

The coordinator asked for the two stale quotes to be re-quoted word for word, as Green workspace drafts, before the source check, with a sweep for any others.

- **The sweep.** All 520 quotes in the 24 stories were checked against PRD-001, the glossary, the decision files and the grill record. Every quoted PRD question was checked against PRD-001's question table.
  - Rule quotes: all 81 match.
  - Ruling quotes: each matches the decision file it cites.
  - Grill record quotes: STORY-006, 007, 008 and 009 each cite the record and match it.
  - Stale or partial quotes found: three. The glossary's Block entry (STORY-001, 003, 006, 007, 014), Scope, Tell the guide of a clash (STORY-004, 016), and STORY-013 OQ3, which quoted only the first sentence of PRD-001 Q13.
- **The edits.** First applied to a copy, then checked, then written to the real stories. The real files now equal that copy.
  - 8 quotes re-quoted word for word from the files as they stand.
  - 8 change log lines, one per story, under a new `## Change log` heading at the end of each.
  - 16 edits in all, each before matched once. They are listed with befores and afters in `sam-round-2.md` under "Re-quoted to source, for your record".
  - No criterion, example, test or count changed.
- **Status.** The coordinator's message says the stories are at draft. In fact 18 are in-review, 5 draft and 1 approved, STORY-008. STORY-008 needed no re-quote and was not touched.
- **Checks on the real tree:**
  - workspace check: the same 4 fails, all session 8's grade gates on DEC-055 and DEC-057;
  - `--hedges`, `--movers`, `--stale`: nothing on the 24 stories;
  - `--unlabelled`: 1,515 lines, unchanged, since change log lines carry no label;
  - `check-set.mjs`: clean;
  - `count-words.mjs`: the same 4 stories over 400, STORY-005, 007, 011 and 016. The change log is not counted.

## Source check round 2 fixes

The coordinator sent the round 2 lists: 19 fresh checkers, one per story, 144 fails and 9 conflicts, all copied into `source-check.md` under "Round 2". The doer fixed every fail under step 5 of prd-to-stories and logged each fix beside its fail under "Round 2 fixes" in `source-check.md`. STORY-008 was not touched.

- **How.** Each story was edited in a scratch copy, then checked: 150 to 400 own words, 3 to 8 criteria, and `check-set.mjs` clean. Then the 19 changed stories were copied to the real tree. STORY-008 equals its baseline byte for byte. Stories with a `## Change log` gained a line for this round. The others have none, as the contract asks for none.
- **Fails.** 142 fixed as the checker asked or in a way it offered, and 1 in another form (STORY-020 fail 8). 1 fixed in part (STORY-010 fail 2: DEC-051 names a STORY-010 E23 that does not exist, and a decision file is not the doer's to edit). 1 checker point is wrong (STORY-016 fail 1: STORY-021 AC6 already holds a checkout under way at an edit or a switch).
- **Conflicts.** None settled. Each rests as `open:` on an open question in the story: STORY-006 OQ3, 009 OQ2, 013 OQ5, 014 OQ1, 015 OQ1, 021 OQ1, 023 OQ2 and 024 OQ4. STORY-007's needs none after its fix 1.
- **PRD-001 moved under this round.** Grill session 9, drafted in RUN-2026-12-22-26, applied answers to all 9 conflicts while the fixes ran: G71 to G75, a Rule 11 line from D55, and a Rule 17 line from G47. These changed Rules 3, 5, 10, 11 and 17, two Scope lines, row 3, D5, D21 and D25, and added D60, D61 and Q16. So the conflict questions are labelled "stop until grill session 9's answer is applied here". Where a fix had to quote a changed line, it quotes the PRD as it stands. Every other quote of those lines is behind PRD-001 until the next round applies session 9.
- **Corrections.** The coordinator asked for two dated lines in `skills/prd-to-stories/references/corrections.md`, outside the stories and this run folder. They are written:
  - a so-that clause promising more than the sources give (STORY-002, 022);
  - a Given dropping a condition of the rule sentence it cites (STORY-001, 006, 007, 013, 019, 020, 024).

### Checks, on the real tree

| Check | Result |
|---|---|
| Workspace check | 8 fails, all grade gates: PRD-001 cites DEC-006, DEC-028, DEC-055 and DEC-057 before their grades, each listed from both sides. DEC-006 and DEC-028 are new since session 9 edited them. None from the stories |
| `--hedges`, `--movers`, `--stale` on the 19 changed stories | nothing listed |
| `check-set.mjs` | clean, after a sweep of 40 findings the list fixes left |
| `count-words.mjs` | exit 1 on STORY-005 (408) and 011 (456) only, neither touched, both kept by R1-7. STORY-007 is now 399 and STORY-016 is 399 |
| Titles | unchanged, all 65 characters or fewer, no colon |

### Slips

- STORY-019's AC7 first gained a Q11 tag (STORY-022 OQ1) that D51 does not carry. It was taken out before the copy, and STORY-019's log says so.

## Source check round 3

The coordinator sent round 3 on 2026-12-22, after grill session 9 was applied and confirmed in RUN-2026-12-22-26. The doer re-quoted every story quote of a line session 9 changed and settled each conflict by PRD-001's answer, G71 to G75. Each change is logged under "Round 3" in `source-check.md`. STORY-008, DEC-051 and DEC-056 were not touched.

- **How.** The stories were copied to a scratch copy, which matched the real tree byte for byte. Each quote of Rules 3, 5, 10, 11 and 17, the two Scope lines and row 3 was replaced with PRD-001's current text, keeping the cuts it had. Then every curly and straight quote in the set was checked against PRD-001, its grill record, the glossary and the decisions. One quote does not match as a single span: STORY-011's D4 row joins D4's heading and its Who and when with " / ", across the Why line, as before. No story quoted D5, D21 or D25 apart from the conflict questions, and those are gone.
- **Changed.** 19 stories. Criteria changed in 8: STORY-006, 009, 013, 014, 015, 021, 023 and 024. Quotes or own cells only in 11: STORY-001, 003, 007, 010, 011, 012, 016, 017, 018, 019 and 020.
- **Open.** Q16 is held as STORY-015 OQ1, tagged on AC1, AC3, E2 and E5. All other conflict questions are dropped.

### Checks, on the real tree

| Check | Result |
|---|---|
| `check-set.mjs` | clean |
| `count-words.mjs` | exit 1 on STORY-005 (408) and 011 (456) only, both kept by R1-7. All 19 changed stories but 011 are within 150 to 400, with 3 to 8 criteria |
| Workspace check | 14 fails at the last run, none from a story. 8 are the grade gates: PRD-001 cites DEC-006, DEC-028, DEC-055 and DEC-057 before their grades, each listed from both sides. 4 are decision files naming example rows a story does not hold: DEC-051 names STORY-010 E23, DEC-055 names STORY-019 E19 and E20, and DEC-056 names STORY-019 E18. 2 are amendments with no rows in Options: DEC-006 at G72 and DEC-028 at G71. The 6 that are not grade gates are new to the check since round 2, and the count went from 12 to 14 while this round ran, so the decisions or the check were changing at the same time |
| `--hedges`, `--movers`, `--stale` on the 19 changed stories | nothing listed |
| Titles | unchanged, all 65 characters or fewer, no colon |

### Slips

- `check-set.mjs` read the words between two cut quotes in Rule 5's new sixth sentence (" and the office also sees ") as screen words quoted twice, in STORY-010 and 014. STORY-010 now quotes Rule 5's first five sentences, which is all it uses. STORY-014 quotes them in three rows.
- The first pass left round 2 change log lines in STORY-006, 013 and 014 naming the dropped questions, and `check-set.mjs` flagged them. Those lines now say "an open question" without the id.

## Source check round 4

The coordinator sent round 4 on 2026-12-22, after a second fresh checker read each of the 19 stories changed in round 3 (132 fails, 2 conflicts). The doer fixed every fail it judged right and logged each one under "Round 4 fixes" in `source-check.md`, with the one it judged wrong and the items that need a PRD, decision or plan change.

- **How.** As in round 3: the stories were copied to a scratch copy, which matched the real tree byte for byte. Each fail was read against its cited source and fixed there. `check-set.mjs`, `count-words.mjs` and the quote check ran on the copy after each story. Then the changed files were copied in, and STORY-008 was confirmed unchanged.
- **Conflicts.** Both were first carried as open questions for the grill. Grill session 10 answered them while this round ran (G76, G77, not yet confirmed). Both questions are dropped, the amended lines are re-quoted, and the answers are carried into STORY-022 and 023.
- **Changed.** 20 stories, 53 criteria. STORY-017 changed for check 14 only.

### Checks, on the real tree

| Check | Result |
|---|---|
| `check-set.mjs` | clean, check 14 included |
| `count-words.mjs` | exit 1 on STORY-005 (408) and 011 (456) only, both kept by R1-7. Every changed story is within 150 to 400, with 3 to 8 criteria |
| Quote check | every Constraints quote matches PRD-001 as amended by session 10, but STORY-011's D4 row (known false positive) |
| Workspace check | 14 fails, none from a story: 10 grade gates (DEC-006, 028, 040, 055 and 057, each listed from both sides) and 4 decision pointers (DEC-051 to STORY-010 E23; DEC-055 to STORY-019 E19 and E20; DEC-056 to STORY-019 E18) |
| `--hedges`, `--movers`, `--stale` on the 20 changed stories | nothing beyond the 14 |
| Titles, sources, em dashes | titles unchanged, 65 characters or fewer, no colon; every source path exists; no em dash |

### Slips

- The PRD changed under the round. The first quote check on the real tree failed STORY-022, 023 and 024, whose Rule 15 and Rule 17 quotes had passed in the scratch copy minutes before. Session 10 had just amended both rules. The doer re-quoted them and carried the answers in.
- `kp.py` turned "kept: by id (AC5)" into "kept: (by id: AC5)" in several cells. That form is not a kept form, so they were put back, and the script now skips "by id".
