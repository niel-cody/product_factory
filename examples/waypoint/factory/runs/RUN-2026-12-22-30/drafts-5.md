---
id: RUN-2026-12-22-30-drafts-5
type: run
title: PRD-001 grill session 10 drafts, round 5, S10-25 to S10-32
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-30-round-5, RUN-2026-12-22-30-drafts-4, PRD-001, PRD-001-grill, DEC-040, DEC-051, RUN-2026-12-22-30-review-5]
sources: [factory/runs/RUN-2026-12-22-30/sam-round-5.md, factory/runs/RUN-2026-12-22-31/grader.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-040-award-scope-and-expiry.md, decisions/DEC-051-switch-to-close-applies-at-once.md, factory/runs/RUN-2026-12-22-30/sam-review-4.md, factory/runs/RUN-2026-12-22-30/sam-review-5.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 10 drafts, round 5, S10-25 to S10-32

Round 5 reworks the grade of sessions 8 to 10 in `factory/runs/RUN-2026-12-22-31/grader.md`, which failed red on one major and five minors. Each finding has its own item; S10-31 names the round in the record, and S10-32, the fresh confirmation, is asked last. Each item is marked Green or Amber. Session 11's drafts in RUN-2026-12-22-32 are held as they are until this rework is confirmed.

Edits, counted with `grep -c '^Before:$'` on this file: 17, in 4 files, no new file. Each before was matched once in the real file after round 4's apply, on 2026-12-22, and the set was applied in order to a copy. Nothing is applied to the real files.

| File | Items | Edits |
|---|---|---|
| `prds/PRD-001-grill.md` | S10-25, S10-26, S10-31, S10-32 | 6 |
| `prds/PRD-001-guide-calendar-sync.md` | S10-27, S10-28 | 5 |
| `decisions/DEC-040-award-scope-and-expiry.md` | S10-29 | 4 |
| `decisions/DEC-051-switch-to-close-applies-at-once.md` | S10-30 | 2 |

## The items

#### S10-25. Green: The grill record: a line after the first confirmation

Finding 1, major. Your confirmation of session 10 was given in round 2, and rounds 3 and 4 changed the session after it. The record keeps that confirmation as it is and adds one line under it naming what came after: S10-19 to S10-22 in round 3, and S10-23 and S10-24 in round 4. It names no round after them, so the workspace check keeps failing session 10 until S10-32's fresh confirmation is in. It also says your word in `factory/runs/RUN-2026-12-22-30/sam-review-5.md` that the confirmation stands was given on the drafts, before the apply. Green: it adds no ruling and records only what happened.

Session 10, Confirmation, a line after the first (`prds/PRD-001-grill.md`):

Before:

```text
Sam Rivera, 2026-12-22, having read session 10 top to bottom on the real file: "I've read session 10 as it now stands, both rounds included. G76 is recorded with my answer, A with one change, so the check reads the award of a named guide who has not left the account, and G77 with my answer, A. Rule 15, D40 and R27's control carry G76 in the words I said yes to, with the tester line for a departure rule 11 closed, and rule 17 and D56 carry G77. DEC-040 holds G76's options and my adapted answer as its own row, at graded none until its re-grade, and its new track-record row stands beside the old one. The transcript's lens line now says what rule 11 and D12 say. Q11, MOD-001's walk and the story lines stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Sam Rivera, 2026-12-22, having read session 10 top to bottom on the real file: "I've read session 10 as it now stands, both rounds included. G76 is recorded with my answer, A with one change, so the check reads the award of a named guide who has not left the account, and G77 with my answer, A. Rule 15, D40 and R27's control carry G76 in the words I said yes to, with the tester line for a departure rule 11 closed, and rule 17 and D56 carry G77. DEC-040 holds G76's options and my adapted answer as its own row, at graded none until its re-grade, and its new track-record row stands beside the old one. The transcript's lens line now says what rule 11 and D12 say. Q11, MOD-001's walk and the story lines stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
Rounds 3 and 4 came after this confirmation. Round 3, S10-19 to S10-22, repointed the story rows DEC-051, DEC-055 and DEC-056 name and added round 3 to the header above, on Sam Rivera's answers in `factory/runs/RUN-2026-12-22-30/sam-review-4.md`. [E: factory/runs/RUN-2026-12-22-30/sam-review-4.md] Round 4, S10-23 and S10-24, added Sam Rivera's sentence to PRD-001's D53, round 4 to the header and S10-23's line to Changes made, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-5.md`; the word there that this confirmation stands was given on the drafts, before the apply. [E: factory/runs/RUN-2026-12-22-30/sam-review-5.md] The grade in `factory/runs/RUN-2026-12-22-31/grader.md` found that no line said so; the rework drafted after that grade, and the confirmation below, follow. [I]
```

#### S10-26. Green: The grill record: the Not settled line

Finding 2. Not settled here still says the story pointers in DEC-051, DEC-055 and DEC-056 wait for the stories; round 3 repointed them, and the check no longer fails them. The clause is replaced by one sentence saying so. Green: the record is brought to current truth, no ruling changes.

Session 10, Not settled here (`prds/PRD-001-grill.md`):

Before:

```text
; the story lines that quote the changed lines, which go to prd-to-stories; and the story pointers in DEC-051, DEC-055 and DEC-056, which wait for the stories.
```

After:

```text
; and the story lines that quote the changed lines, which go to prd-to-stories. The story pointers in DEC-051, DEC-055 and DEC-056 no longer wait: round 3 repointed them.
```

#### S10-27. Amber: PRD-001: G76's row of who may change it, and Risks (Safety)

Finding 3. G76 turns an office away from an edit, with refusal words in rule 15, but no row of who may change it holds that action, and Risks (Safety) names D40's naming refusal only. A row is appended after the last row, so no row is renumbered, and Risks (Safety) names the edit check beside the naming refusal, in R27's words. PRD-001 does not say who edits a departure's date, so the row says the PRD does not change who, rather than naming anyone. D41's refusal of an activity edit has had no row since session 4; this row does not add it unless you ask. Amber: PRD-001 is approved, and it stays approved with exactly these lines if you say yes.

Amber, who may change it, a new last row (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
| See a feed's link once it is saved | nobody: it is kept as a secret, and changed only by removing the feed and connecting it again (rule 16, PRD-001 D19) | the guide, for their own feeds; the outfitter account, for its company feeds; support agents: in each case only the site the link points to | Anyone else sees no part of it |
```

After:

```text
| See a feed's link once it is saved | nobody: it is kept as a secret, and changed only by removing the feed and connecting it again (rule 16, PRD-001 D19) | the guide, for their own feeds; the outfitter account, for its company feeds; support agents: in each case only the site the link points to | Anyone else sees no part of it |
| Edit the date, start time or length of an outfitter departure that names a guide | whoever may edit the departure now: this PRD does not change who, and adds only rule 15's expiry check on the edit (PRD-001 D40; open: Q11) | the guides named on the departure, as for row 9 | An edit that would end the departure after the award of a named guide who has not left the account expires shows the editor "The named guide's award expires before this departure would end, so this change cannot be saved." and the departure stays as it was (rule 15, PRD-001 D40; open: Q11). A departure rule 11 closed, which still names the guide who left, is not held by that guide's award (PRD-001 D40) |
```

Amber, risks (Safety) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
so is an award that expires before the departure ends if the records hold expiry (PRD-001 D40), a trip's activity
```

After:

```text
so is an award that expires before the departure ends if the records hold expiry, and so is an edit that would carry a departure past the award expiry of a named guide who has not left the account (PRD-001 D40), a trip's activity
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Who may change it (a new last row) and Risks (Safety): the row for an edit to the date, start time or length of an outfitter departure that names a guide holds G76's refusal words, and Risks (Safety) names that edit check beside D40's naming refusal (PRD-001 D40). After finding 3 of the grade. Drafted in round 5 of PRD-001's grill session 10 (RUN-2026-12-22-30), after the grade in RUN-2026-12-22-31, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S10-28. Amber: PRD-001: Related names DEC-040 as waiting for its re-grade

Finding 4. Related counts DEC-040 among the decisions graded pass, but G76 amended it and it waits for its re-grade, as sessions 8 and 9 said of the files they amended. One clause is added, with a change log line. The evidence share is recounted after S10-27 and this item. Amber: PRD-001 stays approved with exactly these lines if you say yes.

Amber, related, the grill record line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
DEC-006 and DEC-028, amended in grill session 9 and waiting for their re-grade, DEC-010 superseded by DEC-014
```

After:

```text
DEC-006 and DEC-028, amended in grill session 9 and waiting for their re-grade, DEC-040, amended in grill session 10 and waiting for its re-grade, DEC-010 superseded by DEC-014
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Related: names DEC-040 as amended in grill session 10 and waiting for its re-grade; the evidence share is recounted after round 5's edits: 125 cited, 116 inferred and 11 assumed, 0.50, as it was. After finding 4 of the grade. Drafted in round 5 of PRD-001's grill session 10 (RUN-2026-12-22-30), after the grade in RUN-2026-12-22-31, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S10-29. Green: DEC-040: the Context G76 rests on, and where it is carried

Finding 5, and the DEC-040 part of finding 3. The Context gains three lines, each quoted from PRD-001: D20, which provides for the edit; D40's Why, which names the case; and D12, on which your adaptation turns. Decided by says where G76 is carried; that names S10-27's row, so if you turn S10-27 down, the row drops out of this sentence. The evidence share is recounted. Green: DEC-040 is a draft at graded none, and no ruling changes, so it adds no track-record row.

Context, three new lines (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
- Session 2 left a lapse after naming to the yearly check, as an assumption; this decision replaces that assumption. [I]

```

After:

```text
- Session 2 left a lapse after naming to the yearly check, as an assumption; this decision replaces that assumption. [I]
- PRD-001 D20 provides for editing a departure's date, start time, length or meeting point: "When a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it or to lift a close." [E: prds/PRD-001-guide-calendar-sync.md] Nothing in it stops such an edit after a guide is named, which is how an edit can carry a departure past the named guide's expiry. [I]
- PRD-001 D40's Why names the case G76 answers: "an award recorded only by an activity's name can pass on a trip it does not cover, and one that expires before a departure ends can pass when the guide is named months ahead." [E: prds/PRD-001-guide-calendar-sync.md]
- Sam Rivera's adaptation of G76 turns on PRD-001 D12, under which a departure rule 11 closes still names the guide who left: "A departure that still names a guide who has left an outfitter account closes to new bookings until the office names another guide". [E: prds/PRD-001-guide-calendar-sync.md]

```

Decision, the Widened by sentence (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
Widened by Sam Rivera, 2026-12-22, in grill session 10, G76, safety, from the second source check of STORY-022 in RUN-2026-12-22-22.
```

After:

```text
Widened by Sam Rivera, 2026-12-22, in grill session 10, G76, safety, from the second source check of STORY-022 in RUN-2026-12-22-22, and carried in PRD-001 D40, rule 15, the row of who may change it for an edit to a departure's date, start time or length, and Risks (Safety).
```

Frontmatter, `evidence` (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
evidence: 0.39
```

After:

```text
evidence: 0.45
```

Change log, new top line (`decisions/DEC-040-award-scope-and-expiry.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Context gains three lines G76 rests on, quoted from PRD-001's D20, D40's Why and D12, and Decided by says where G76 is carried; the evidence share is recounted: 10 cited, 12 inferred and 0 assumed, 0.45. After findings 3 and 5 of the grade in RUN-2026-12-22-31, drafted in round 5 of RUN-2026-12-22-30, on Sam Rivera's yes. No ruling changes; graded none until its re-grade.

```

#### S10-30. Green: DEC-051: the change log line on E23

Finding 6. Round 3's change log line says STORY-010 never held E23, but it held E23 until the story re-cut (`git show HEAD` reads it at line 64). The words are corrected, and the line says what it said before. Green, as the rest of the repoint: no ruling changes, so DEC-051 keeps graded pass and gains no track-record row.

Change log, round 3's line (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
in place of STORY-010 AC8, E15 and an E23 the story never held, after round 4
```

After:

```text
in place of STORY-010 AC8, E15 and an E23 the story held until that re-cut and no longer holds, after round 4
```

Change log, round 3's line, its end (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
No ruling changes, so Green under BUILD-STATUS's decision of 2026-12-22, and the grade stands.

```

After:

```text
No ruling changes, so Green under BUILD-STATUS's decision of 2026-12-22, and the grade stands. Corrected in round 5 of RUN-2026-12-22-30, after finding 6 of the grade in RUN-2026-12-22-31: this line said the story never held E23.

```

#### S10-31. Green: The grill record: round 5 named, and S10-27 and S10-28 in Changes made

The header names round 5's files and what it reworks, and Changes made gains a line for each PRD item of this round, S10-27 and S10-28. `sources` gains your answer to this round, `factory/runs/RUN-2026-12-22-30/sam-review-6.md`. Green: it records the round.

Session 10, header (`prds/PRD-001-grill.md`):

Before:

```text
adds Sam Rivera's sentence to D53 on where the stories carry its line.
```

After:

```text
adds Sam Rivera's sentence to D53 on where the stories carry its line. Round 5, `factory/runs/RUN-2026-12-22-30/sam-round-5.md` and `factory/runs/RUN-2026-12-22-30/drafts-5.md`, answered in `factory/runs/RUN-2026-12-22-30/sam-review-6.md`, reworks the six findings of the grade in `factory/runs/RUN-2026-12-22-31/grader.md`: a line after the first confirmation, the Not settled line, G76's row of who may change it and Risks (Safety), Related, DEC-040's Context and DEC-051's change log line, with a fresh confirmation.
```

Session 10, Changes made, two lines after S10-23 (`prds/PRD-001-grill.md`):

Before:

```text
- [x] S10-23 of `factory/runs/RUN-2026-12-22-30/drafts-4.md`: D53's Who and when, `sources`, the evidence share and the change log, in Sam Rivera's words from `factory/runs/RUN-2026-12-22-30/sam-review-4.md`, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-5.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] S10-23 of `factory/runs/RUN-2026-12-22-30/drafts-4.md`: D53's Who and when, `sources`, the evidence share and the change log, in Sam Rivera's words from `factory/runs/RUN-2026-12-22-30/sam-review-4.md`, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-5.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S10-27 of `factory/runs/RUN-2026-12-22-30/drafts-5.md`: who may change it gains a last row for an edit to an outfitter departure's date, start time or length, with G76's refusal words, and Risks (Safety) names the edit check, with a change log line, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-6.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S10-28 of `factory/runs/RUN-2026-12-22-30/drafts-5.md`: Related names DEC-040 as waiting for its re-grade, the evidence share and the change log, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-6.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

Frontmatter, `sources` (`prds/PRD-001-grill.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md, factory/runs/RUN-2026-12-22-30/sam-review-2.md, factory/runs/RUN-2026-12-22-30/sam-review-3.md, factory/runs/RUN-2026-12-22-30/sam-review-4.md, factory/runs/RUN-2026-12-22-30/sam-review-5.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md, factory/runs/RUN-2026-12-22-30/sam-review-2.md, factory/runs/RUN-2026-12-22-30/sam-review-3.md, factory/runs/RUN-2026-12-22-30/sam-review-4.md, factory/runs/RUN-2026-12-22-30/sam-review-5.md, factory/runs/RUN-2026-12-22-30/sam-review-6.md]
```

#### S10-32. Green: Session 10's fresh confirmation, asked last

Asked last, after every other item is applied. You read session 10 top to bottom on the real file and confirm it in your own words. The line opens "after round 5 of RUN-2026-12-22-30", so it names the latest round, as the record's rule and the workspace check now ask; your first confirmation and the line under it stay as they are. A yes on the drafts approves nothing here: it is given only on the real file.

Session 10, Confirmation, below the line S10-25 adds (`prds/PRD-001-grill.md`):

Before:

```text
Rounds 3 and 4 came after this confirmation. Round 3, S10-19 to S10-22, repointed the story rows DEC-051, DEC-055 and DEC-056 name and added round 3 to the header above, on Sam Rivera's answers in `factory/runs/RUN-2026-12-22-30/sam-review-4.md`. [E: factory/runs/RUN-2026-12-22-30/sam-review-4.md] Round 4, S10-23 and S10-24, added Sam Rivera's sentence to PRD-001's D53, round 4 to the header and S10-23's line to Changes made, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-5.md`; the word there that this confirmation stands was given on the drafts, before the apply. [E: factory/runs/RUN-2026-12-22-30/sam-review-5.md] The grade in `factory/runs/RUN-2026-12-22-31/grader.md` found that no line said so; the rework drafted after that grade, and the confirmation below, follow. [I]
```

After:

```text
Rounds 3 and 4 came after this confirmation. Round 3, S10-19 to S10-22, repointed the story rows DEC-051, DEC-055 and DEC-056 name and added round 3 to the header above, on Sam Rivera's answers in `factory/runs/RUN-2026-12-22-30/sam-review-4.md`. [E: factory/runs/RUN-2026-12-22-30/sam-review-4.md] Round 4, S10-23 and S10-24, added Sam Rivera's sentence to PRD-001's D53, round 4 to the header and S10-23's line to Changes made, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-5.md`; the word there that this confirmation stands was given on the drafts, before the apply. [E: factory/runs/RUN-2026-12-22-30/sam-review-5.md] The grade in `factory/runs/RUN-2026-12-22-31/grader.md` found that no line said so; the rework drafted after that grade, and the confirmation below, follow. [I]
Sam Rivera, <date>, after round 5 of RUN-2026-12-22-30, having read session 10 top to bottom on the real file again: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

## Checks on the copy

Run on a copy of the workspace after round 4's apply, with every item applied in order and a stand-in in place of Sam Rivera's words in S10-32, on 2026-12-22:

- `node scripts/check-workspace.mjs`: 10 problems, down from 11 on the real tree. All 10 are the grade gates of DEC-006, DEC-028, DEC-040, DEC-055 and DEC-057, each seen from both ends, which clear at their re-grades. The session 10 confirmation failure is gone. [E: factory/runs/RUN-2026-12-22-31/grader.md]
- With every item but S10-32 applied, the check fails session 10 again, "changed after its last confirmation (S10-28, round 5)", so only the fresh confirmation clears it. [I]
- `--hedges`, `--movers` and `--stale` on PRD-001, the grill record, DEC-040 and DEC-051 list nothing. `--unlabelled` lists only the new row of who may change it and the two new Changes made lines, of the kinds it already lists in those files. [I]
- The evidence shares, by the check's own count: PRD-001 125 cited, 116 inferred and 11 assumed, 0.50, as it was; DEC-040 10 cited and 12 inferred, 0.45, from 0.39. [I]
- `check-set.mjs` on the stories: clean; no story is touched. [I]
