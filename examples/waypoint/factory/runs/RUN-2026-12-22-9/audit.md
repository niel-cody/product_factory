---
id: RUN-2026-12-22-9-audit
type: run
title: Audit of PRD-001 grill session 5
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-9-review-4, RUN-2026-12-22-9-drafts-4, RUN-2026-12-22-9-round-4, RUN-2026-12-22-14-grade, RUN-2026-12-22-9-drafts-3, RUN-2026-12-22-9-round-3, RUN-2026-12-22-9-review-3, DEC-054, DEC-044, DEC-047, RUN-2026-12-22-9-transcript, RUN-2026-12-22-9-drafts, RUN-2026-12-22-9-round-1, PRD-001, PRD-001-grill, RISK-001, MOD-001, CTX-003, DEC-002, DEC-003, DEC-004, DEC-005, DEC-014, DEC-017, DEC-018, DEC-023, DEC-028, DEC-029, DEC-032, DEC-034, DEC-041, RUN-2026-12-22-9-drafts-2, RUN-2026-12-22-9-round-2]
sources: [factory/runs/RUN-2026-12-22-9/sam-review-4.md, factory/runs/RUN-2026-12-22-14/grader.md, factory/runs/RUN-2026-12-22-9/drafts-4.md, factory/runs/RUN-2026-12-22-9/sam-round-4.md, factory/runs/RUN-2026-12-22-9/sam-review-3.md, decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md, factory/runs/RUN-2026-12-22-9/drafts-3.md, factory/runs/RUN-2026-12-22-9/sam-round-3.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-8/sam-round-1.md, factory/runs/RUN-2026-12-22-9/drafts.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/sam-round-1.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, record/track-record.md, context/glossary.md, factory/runs/RUN-2026-12-22-9/drafts-2.md, factory/runs/RUN-2026-12-22-9/sam-round-2.md, factory/runs/RUN-2026-12-22-10/grader.md, factory/runs/RUN-2026-12-22-11/grader.md, factory/runs/RUN-2026-12-22-12/grader.md]
updated: 2026-12-22
graded: none
light: amber
---

# Audit of PRD-001 grill session 5

# Part 1: what was read

- MOD-001's rows R9 to R14, its walks of INV-3, INV-5 and INV-10, and every other line that names R10, R12 or R14.
- `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2, and `sam-round-1.md` there, parts 1 to 3, with MD-19's change.
- PRD-001's rules 2, 3, 4, 6, 11 and 14, the Goals note, Q3, Q12 and Q13, D6, D20, D25, D26, D28, D31, D34, D41 and D49, and the change log.
- The grill record's session 4, and the session 4 transcript's shape.
- RISK-001's header, R13, R14 and R28, its output contract and change log.
- The glossary's Block row; STORY-003, STORY-010, STORY-013 and STORY-019 in full; the Constraints of every story that quotes rule 2 or rule 3.
- DEC-002's criterion 4 and conditions C1 and C8; the figures and caps of DEC-003, DEC-004, DEC-005, DEC-011, DEC-014, DEC-017, DEC-018, DEC-023, DEC-028, DEC-029, DEC-032, DEC-034 and DEC-041; DEC-041 as the shape of a decision file.
- The track record's rows for MOD-001's R6 to R14, and RT-1's note form.

# Part 2: each answer and what it changes

| G | MOD-001 | Answer | D-entry | Decision file | Lines it changes |
|---|---|---|---|---|---|
| G57 | R10 | B | D50 | DEC-048 | Rule 2, third sentence; STORY-003 AC8, AC9, E13; STORY-010 AC7; RISK-001's broken feed control |
| G58 | R11 | A | D51 | DEC-049 | No PRD-001 rule, as Sam Rivera said; STORY-019 AC9 and E17 |
| G59 | R12 | A | D52 | DEC-050 | No PRD-001 rule, as Sam Rivera said; STORY-013 AC5 and E13; RISK-001 R28's control |
| G60 | R14 | A | D53 | DEC-051 | Rule 3, fourth sentence; STORY-010 AC8, E15 and E23, as Sam Rivera named; RISK-001's keep open control |
| G61 | lens walk | open | none yet | none yet | Rule 4's last sentence and D28, once answered |

Each is a root decision by the grill record's test: D50 narrows D20, a root decision; D51 reads rule 14's counts, a success measure; D52 is a rule about safety; D53 touches DEC-002-C1. G61 is open, so the record's header says one branch is open and the session is not confirmed.

Two places the answer did not say were called for the owner, and the grill record lists both: where in rules 2 and 3 each line goes (a semicolon in the sentence each sits beside, so no story's sentence number moves), and the story lines step 7's sweep adds.

# Part 3: the Confidence cells

Each cell names every decision it rests on, and each mover stops at its cap.

| File | Figure | Rests on | Sam Rivera's figure | Note |
|---|---|---|---|---|
| DEC-048 | medium (0.5) | DEC-023 (0.5) | medium (0.5); floor rule 6 itself | DEC-004 (0.5) and DEC-018 (0.4) give the lean only, as Sam Rivera said, and are named as such |
| DEC-049 | medium (0.5) | DEC-029 (0.5), DEC-032 (0.5) | medium (0.5); floor D26 (DEC-029) | DEC-029 is held at 0.5 while counting per guide, so the per-guide feed (DEC-005, 0.4) is not a cap here either |
| DEC-050 | low (0.4) | DEC-041, DEC-014, DEC-017 (each 0.4) | low (0.4), by MD-19; floor D41 (DEC-041) | matches |
| DEC-051 | low (0.4) | DEC-003 (0.4), DEC-023 (0.5) | medium (0.5), by MD-19; floor D20 (DEC-023) | lower than Sam Rivera's figure: DEC-028, its counterpart, names DEC-003; part 2 asks |
| G61's recommendation | low (0.4) | DEC-051 (0.4) | not yet given | applies D34's reason (DEC-034, 0.4) |
| Session 5's sharpest risk | low (0.4) | DEC-041, DEC-014, DEC-017 (each 0.4) | as DEC-050 | Q11 shows whether any departure names two guides |

Each new track record row carries its file's call, figure and check date. Each check date names a source that can show the case: Q3's estimate for DEC-048 and DEC-051 at 2027-03-05; the offices at the week-six read for DEC-049, DEC-050 and DEC-051, since the counts and booking records hold no departure.

# Part 4: labels and change log lines

- **Evidence shares**, counted with the workspace's own count on the copy: DEC-048 6 cited, 6 inferred, 0 assumed, 0.50; DEC-049 6, 7, 0, 0.46; DEC-050 5, 6, 0, 0.45; DEC-051 5, 7, 0, 0.42. PRD-001 goes from 107, 99 and 11 to 111, 103 and 11, and stays 0.49, so its `evidence` line is not edited. RISK-001 (0.47) and MOD-001 (0.76) gain no label. The grill record holds no share; session 5 adds one [A], the assumption that a departure can name two guides.
- **Quotes.** Every quote cited to a file is in that file on the copy; the workspace check reads each. Sam Rivera's words are copied from `sam-review.md`, part 2, by the generator, not typed.
- **Change log lines.** PRD-001, RISK-001 and MOD-001 each gain one line, and each new decision file a drafting line. Each says "on Sam Rivera's yes", which holds only for a yes. If Sam Rivera changes an item, its line is rewritten to say the edit went in on Sam Rivera's change, in Sam Rivera's words, before it is applied. No line carries a bare label.
- **The glossary** needs no row. Block says each close "lifts only by its own route", which D50 keeps; no row names keep open or the leaving close in a way D52 or D53 changes.

# Part 5: checks on a copy with every item applied

The real workspace was copied whole, with `councils/` beside it, and S5-1 to S5-13 applied in order, each before matched once.

- `node scripts/check-workspace.mjs` on the copy: pass.
- `--hedges` and `--movers` on the 23 touched files: nothing listed.
- `--stale` on the 23: one line, the grill record's line 103, session 2's header, which Sam Rivera kept as it is in RUN-2026-12-22-6.
- `--unlabelled` on the 23: 1710 lines before, 1768 after. The 58 new ones are, by file: 4 in each new decision file, the Decision, Decided by, Status and Check date lines, as DEC-041 and DEC-047 list; 20 in the grill record, the header, table rows and list lines, as session 4 lists; 11 in PRD-001, the D-entries' headings, Who and when and Turned down lines, as D49 lists; and 11 in four stories, which carry no labels by the story contract.
- `check-set.mjs` on the copy's stories: 11 lines, against 10 on the real stories. The new one is STORY-003 AC9 under "Overlap edges", the class already listed for AC1, AC4, AC5 and AC8 (part 3 of `sam-round-1.md`).
- `node scripts/check.mjs voice --no-site`: all checks pass.

# Part 6: what waits

- Sam Rivera's answers to parts 1 to 3 of `sam-round-1.md`, then the apply.
- G61, then its lines in rule 4, D28 and the stories, in a later round.
- The grade of DEC-048 to DEC-051, then their place in PRD-001's and MOD-001's `links`.
- Session 5's confirmation, on the real file, once G61 is answered and the changes are applied.
- MOD-001's walks and terms, at the model station; RISK-001's ratings, at its next review.

Until the apply in part 7, nothing in the workspace outside this folder was changed by this run.

# Part 7: Sam Rivera's answers, and S5-1 to S5-13 applied

Sam Rivera answered in `sam-review.md` in this folder, dated 2026-12-22: 6 yes, 0 no and 7 changes. `sam-round-1.md` records each answer word for word. S5-5 is a yes, so PRD-001 stays approved with exactly the drafted lines. Part 2: yes to each, G61 A at low (0.4). Part 3: yes, with a note on R10's mover for the model station.

Applied on 2026-12-22, from the generator's items with Sam Rivera's changes copied by script from the code blocks in `sam-review.md`, so each is in Sam Rivera's exact words:

- S5-1 to S5-4: a full stop after each quoted answer in The choice, the line Sam Rivera wrote in place of the drafted one. The rest of each file is as drafted.
- S5-6, edit 1: the change line ticked, saying the yes is in `sam-review.md`, and a second line with the share, both as Sam Rivera wrote them.
- S5-10 edit 8 and S5-11 edits 5 and 10 dropped: each before and after was `updated: 2026-12-22`. That leaves 71 edits.
- The rest as drafted.

Each of the 71 befores was matched exactly once in its real file before anything was written, and again in order as each edit went in. Then, by grill-me step 8, the "To be carried in" line in each of DEC-048 to DEC-051 was rewritten as "Carried in", as each file's drafting change log line says it would be once applied. G61's row, the session's header and its Confirmation line stay as drafted, as Sam Rivera said: they move in the round that drafts G61's lines.

Change log lines: PRD-001's, RISK-001's and MOD-001's lines say "on Sam Rivera's yes", and each item they record was a yes. The four new decision files' drafting lines claim no yes, so they stay true; the change in The choice is a full stop only.

## The correction

The three dropped edits are logged in `skills/grill-me/references/corrections.md` as one line. Grill-me step 8 gains one sentence: an edit whose before equals its after is dropped before the owner sees the drafts. `SKILL.md` stays at 94 lines.

## Checks on the real files, after the apply

- `node scripts/check-workspace.mjs examples/waypoint`: pass. It raises no gate. DEC-048 to DEC-051 are graded none, but no file names them in its frontmatter `links`: PRD-001, MOD-001, the grill record and RISK-001 cite them by path in the body, and body citations do not gate. The gates come when the four are added to `links`, after their grade, as Sam Rivera agreed in part 2.
- `--hedges` and `--movers` on the 23 changed files and RISK-001: nothing listed.
- `--stale` on the same: one line, the grill record's line 103, session 2's header, kept as it is.
- `--unlabelled` on the 23: 1769 lines, one more than on the copy. The one is the share line Sam Rivera added to S5-6, a list line in the grill record's Changes, as sessions 2 to 4 have.
- `check-set.mjs` on the stories: 11 lines, the same as on the copy: the 10 known, and STORY-003 AC9 in the known "Overlap edges" class, which Sam Rivera agreed waits.
- Evidence shares, recounted: DEC-048 0.50, DEC-049 0.46, DEC-050 0.45, DEC-051 0.42, PRD-001 0.49, RISK-001 0.47, MOD-001 0.76, each as its file says.
- `node scripts/check.mjs voice --no-site`: all checks pass.

## Every file this run changed

New, in `decisions/`:

- `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`
- `decisions/DEC-049-two-guides-one-closure-each-count.md`
- `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`
- `decisions/DEC-051-switch-to-close-applies-at-once.md`

Changed, in the Waypoint workspace:

- `prds/PRD-001-guide-calendar-sync.md`
- `prds/PRD-001-grill.md`
- `prds/RISK-001-guide-calendar-sync.md`
- `models/MOD-001-departure-availability.md`
- `stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`
- `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`
- `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`
- `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`
- `record/track-record.md`
- `stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`
- `stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`
- `stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`
- `stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`
- `stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`
- `stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`
- `stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md`
- `stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md`
- `stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`
- `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`

Written in this folder: `grill-transcript.md`, `drafts.md`, `sam-round-1.md` and `audit.md`. `sam-review.md` is Sam Rivera's.

Outside the workspace: `skills/grill-me/SKILL.md` (step 8, one sentence) and `skills/grill-me/references/corrections.md` (one line).

27 workspace files in all: 4 new decision files and 23 changed files, plus the four run files.

# Part 8: round 2, drafted and not applied

## What was read

The three grades in full: `factory/runs/RUN-2026-12-22-10/grader.md` (DEC-048 to DEC-051: one major, six minors), `RUN-2026-12-22-11/grader.md` (the PRD-001 set: three majors, one minor) and `RUN-2026-12-22-12/grader.md` (MOD-001: four majors, two minors, for domain-model). Grill-me's step 7 as it now ends (a rule change goes back to domain-model for a full walk; a session goes to the grader only once every answer is carried and the owner has confirmed it) and step 8. The workspace check's new `--stale` rule and its new gate on an approved artifact that cites a decision not graded pass.

## A correction to Part 7

Part 7 says the workspace check "raises no gate" after the apply. That was true under the check of that day. Under the new gate the real tree raises four: PRD-001 is approved and cites DEC-048 to DEC-051, graded none. Each clears when that decision's grade passes, and none goes to a grader before session 5 is confirmed.

## Calls this round makes, each shown to Sam Rivera

- **G61 gets DEC-052, not a line in DEC-051.** DEC-051 decides when a switch closes a departure; DEC-052 decides what happens to a checkout at that close. DEC-034 stood apart from DEC-023 the same way for an edit. G61 touches criterion 4's payment flow line, which DEC-051 does not, and folding it in would change a file waiting on its grade.
- **DEC-030 is widened and goes back to graded none.** D28's heading takes the switch, and DEC-030 is D28's root decision; session 4 widened it the same way for an edit (its change log, 2026-12-21). It adds two gates until its re-grade, named in the drafts.
- **D54's and D55's criteria go to prd-to-stories,** as D34's did in session 4. STORY-016, the home of D6's checkout criterion, is already past 400 words. The stories only re-quote the changed rules.
- **R13 is recorded as session 6, G62,** because Sam Rivera wrote that R13 "should not get a second answer in session 5" (`factory/runs/RUN-2026-12-22-8/sam-review.md`).
- **D55 reaches rules 4 and 11,** because MOD-001 R13 reads INV-4 "against rules 4 and 11 and D21", and Q13 asks of any reopened departure. Each clause follows D21's with a semicolon, so no sentence number a story cites moves.
- **The sweep drafts DEC-033 too.** `--stale` lists its "Waiting for Sam Rivera's yes" line, a different listing from the 17 the task named. The yes is recorded two lines above it.

## Labels added or changed, with their backing

- D54, Why: two [I]. The first rests on DEC-002 criterion 4's payment flow line and D6 and D34's reasons. The second rests on rule 4's held-seat clause, which applies wherever rules 2 and 3 close a departure, and D53 is a rule 3 close: Sam Rivera's own reading at G61.
- D54, Who and when: [E: Sam Rivera, 2026-12-22]. The quote is the first three sentences of the G61 answer in `sam-review.md`, part 2, word for word.
- D55, Why: [E: context/glossary.md] for the 48 hours ("Ends after 48 hours with no reminder to anyone."). Two [I]: the payment flow reading and the station timing, the latter from `factory/line.yaml` and Q13's date. [E: Sam Rivera, 2026-12-22] for the lean, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`.
- DEC-052: [E] on DEC-002 (criterion 4 word for word), DEC-034, DEC-051, `drafts-2.md` (the old rule 4 sentence, in S5-18's before) and Sam Rivera's G61 answer. [I] on the reasoning and each option's cost. [A] on the booking records keeping a switch's close (Q12), as DEC-034 assumes for an edit.
- DEC-053: [E] on DEC-002, DEC-024, the glossary, MOD-001 R13's option A, PRD-001 (the baseline) and Sam Rivera's lean. [I] on the station timing and each option's cost.
- DEC-049, Confidence: [I], as before. The caps are the grader's reading of DEC-017 and DEC-005, each low (0.4) in its own status line.
- Evidence shares on copy-A: DEC-052 0.42 (5, 6, 1), DEC-053 0.55 (6, 5, 0); PRD-001 0.49 after S5-18 (112, 105, 11, as it was) and 0.49 after S5-25 (114, 107, 11, as it was); RISK-001 0.47, as it was. DEC-030, DEC-048, DEC-049 and DEC-051 stay within a point of their files, which the check confirms.

## Checks

As set out under "Checks on the copies" in `drafts-2.md`. Workspace check: 7 problems without A and 8 with it, every one a grade gate, against 4 on the real tree. `--hedges` and `--movers`: nothing. `--stale`: 19 lines on the real files, 1 on each copy (session 2's header, kept). `--unlabelled`: only the kinds of line it lists on the real files. `check-set.mjs`: the same 11 lines as the real tree. Scratch copies: `/tmp/claude-0/s/571737099700/scratchpad/r9/copy-noA/waypoint` and `/tmp/claude-0/s/571737099700/scratchpad/r9/copy-A/waypoint`.

## Left as slots for Sam Rivera's words

S5-29's quoted answer in the transcript reads "A" until Sam Rivera's words are in. S5-30's and S5-31's Confirmations hold `<date>` and `<Sam Rivera's words>`. If Sam Rivera answers after 2026-12-22, `updated` and the dated lines take the apply date. No other word changes.

## What waits, for the coordinator

- **The grader.** It sees session 5, and session 6 on A, only after each is carried and Sam Rivera has confirmed it. It grades DEC-048 to DEC-053 and DEC-030 then too.
- **domain-model.** A full walk of MOD-001 for:
  - rule 4's switch close and D54 (RUN-2026-12-22-12's R15, capped at DEC-051 and DEC-034);
  - R11 at low (0.4);
  - on A, R13 settled by D55, and INV-4 under rules 4 and 11;
  - R10's mover turned round;
  - the grade's six findings, and the links once each decision passes.

  The track record's R13 row reads medium (0.5) where MOD-001's row reads low (0.4) for the recommendation.
- **prd-to-stories.** The re-cut of STORY-003, STORY-009, STORY-010 and STORY-019, and the criteria for D54, and on A D55.

## Every file round 2 would change

- `decisions/DEC-030-count-every-late-checkout.md`
- `decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md`
- `decisions/DEC-034-checkout-completes-at-an-edits-close.md`
- `decisions/DEC-035-late-booking-shown-on-the-office-list.md`
- `decisions/DEC-036-q11-gates-outfitter-accounts-in-the-pilot.md`
- `decisions/DEC-037-adviser-reads-consumer-law-and-terms.md`
- `decisions/DEC-038-office-tells-the-traveller-after-a-leaving.md`
- `decisions/DEC-039-no-qualification-on-record-is-refused.md`
- `decisions/DEC-040-award-scope-and-expiry.md`
- `decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md`
- `decisions/DEC-042-payout-on-a-leavers-departure.md`
- `decisions/DEC-043-balance-after-a-leaving.md`
- `decisions/DEC-044-booked-travellers-told-of-a-leaving.md`
- `decisions/DEC-045-full-refund-before-a-guide-is-named.md`
- `decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md`
- `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`
- `decisions/DEC-049-two-guides-one-closure-each-count.md`
- `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`
- `decisions/DEC-051-switch-to-close-applies-at-once.md`
- `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`
- `decisions/DEC-053-reopened-hold-can-be-paid.md`
- `factory/runs/RUN-2026-12-22-9/grill-transcript.md`
- `prds/PRD-001-grill.md`
- `prds/PRD-001-guide-calendar-sync.md`
- `prds/RISK-001-guide-calendar-sync.md`
- `record/track-record.md`
- `stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`
- `stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`
- `stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`
- `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`
- `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`
- `stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`
- `stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`
- `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`
- `stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md`
- `stories/STORY-018-record-that-a-guide-has-left.md`
- `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`

37 workspace files in all, 2 of them new (DEC-052, and DEC-053 on A). 101 edits with A, 75 without. Written in this folder in round 2: `drafts-2.md`, `sam-round-2.md` and this Part 8. Nothing else in the workspace changed.

# Part 9: round 2 applied, and round 3 drafted for G63

Sam Rivera answered round 2 on 2026-12-22 in `sam-review-2.md`: 12 yes, 4 changes (S5-15, S5-19, S5-23 and S5-29), S5-18 and S5-25 yes to the exact Amber lines, R13 choice A at low (0.4), and a new question, G63, raised on reading session 6. No confirmation was given. [E: factory/runs/RUN-2026-12-22-9/sam-review-2.md]

## The answers recorded

`sam-round-2.md` now carries each answer cell word for word, "A" for R13, and Sam Rivera's whole answer quoted under "Sam Rivera's answers, recorded". [I]

## Round 2 applied

- The four changes went into the item texts in Sam Rivera's words, each matched once in the drafted after first: S5-15 edits 3 and 4 (DEC-049's Confidence cell and change log), S5-19 edit 1 (DEC-052's Confidence cell and change log), S5-23 edit 7 (the Changes made line names S5-18 only), and S5-29 (session 6's header with 1 open, the G63 row, the Deferred line, "S5-25" in Changes made, and the transcript's last paragraph). [I]
- S5-14 to S5-29 were applied to a copy in order, every before matched once, chained items after the item they follow; then the 37 files the copy changed were copied into the real tree, and the real tree was compared with the copy: no difference. 16 items, 99 edits, 2 new files (DEC-052 and DEC-053). S5-30 and S5-31, the confirmations, were not applied. [I]
- No drafted edit had an after equal to its before. The frontmatter evidence lines whose share stayed the same were dropped as no-ops. [I]
- Backups of the whole tree before the apply: in the scratch folder, not in the workspace. [I]
- Session 6 shows G63 open: "Branches: 1 walked, 1 open (G63)", its row "awaiting Sam Rivera; Sam Rivera leans yes to both | open | none yet", and the Deferred line for the next round. [I]

## Checks on the real tree after round 2

- **Workspace check:** 8 problems, all grade gates: PRD-001 cites DEC-030 and DEC-048 to DEC-053, none graded pass, and DEC-030 is built on by PRD-001. Before round 2 there were 4 (DEC-048 to DEC-051). Each clears when its decision passes a grade, after sessions 5 and 6 are confirmed. [I]
- **`--hedges` and `--movers`** on the 37 changed files: none. [I]
- **`--stale`** on the 37 changed files: one line, session 2's header in `PRD-001-grill.md`, which gives PRD-001's date as it stood at that session. Kept as that session's own record. Before round 2 there were 19. [I]
- **`--unlabelled`:** read line kinds only (headers, Decisions, table rows), as every earlier round. [I]
- **`check-set.mjs`:** the same 11 lines as before round 2: STORY-003's office's words and overlap edges on AC1, AC4, AC5, AC8 and AC9, STORY-006 AC5, and STORY-014 four times. [I]

## Round 3 drafted, not applied

- `drafts-3.md` holds S5-32 to S5-38, each with its exact before and after, matched once on the real tree after round 2. S5-32 is Amber and each of its PRD-001 edits is marked Amber. [I]
- The answer drafted is A to both, from Sam Rivera's lean: at the naming the office tells each traveller whose hold still runs and marks the held seat; one who then pays gets D49's week, from being told or from paying, whichever is later. New PRD-001 D56 and DEC-054, at low (0.4), no higher than DEC-053, DEC-044 or DEC-047. [I]
- The floor, DEC-002 criterion 4, is quoted word for word in `drafts-3.md`, `sam-round-3.md`, DEC-054 and the transcript turn. A keeps it; the checkout option, B, would not. [I]
- Sweeps: no story quotes rule 17, so none re-quotes; RISK-001's header lines, policy replies line, F7, R39 and R40 name D56; DEC-054's row is appended to the track record; MOD-001 is not edited and is listed for domain-model. [I]
- `sam-round-3.md` asks G63 first, then S5-32 to S5-36, then the confirmations last: session 5 (S5-37), then session 6 (S5-38), each to be asked only once round 3 is applied. [I]
- Applied to a copy only: 7 items, 28 edits, 1 new file. The workspace check raises 9, the 8 above and DEC-054. `--hedges`, `--movers` none; `--stale` the same one line; `--unlabelled` adds 24 read lines; `check-set.mjs` the same 11 lines. [I]

## Written in this folder in this part

`sam-round-2.md` (answers recorded), `drafts-3.md`, `sam-round-3.md` and this Part 9. Nothing of round 3 is in the workspace files it would change.

## What waits, for the coordinator

- Sam Rivera's answers to round 3, in `sam-review-3.md`; then the round 3 apply; then the confirmations, S5-37 and S5-38.
- After both confirmations: the grader for sessions 5 and 6, and for DEC-030 and DEC-048 to DEC-054.
- MOD-001 to domain-model for a full walk of rule 4's switch close, D54, D55 and D56, with RUN-2026-12-22-12's six findings.
- prd-to-stories: criteria for D54, D55 and D56, and the re-cut of STORY-003, STORY-009, STORY-010 and STORY-019.

# Part 10: round 3 applied

Sam Rivera answered round 3 on 2026-12-22 in `sam-review-3.md`: G63 "A to both", the words for the transcript; S5-32, S5-35 and S5-36 yes; changes to S5-33 and S5-34; PRD-001 stays approved with exactly S5-32's lines. S5-37 and S5-38 are not answered. [E: factory/runs/RUN-2026-12-22-9/sam-review-3.md]

## The answers recorded

`sam-round-3.md` now carries each answer cell word for word, "A to both" for G63, and Sam Rivera's whole answer quoted under "Sam Rivera's answers, recorded". [I]

## Round 3 applied

- The two changes went into the drafted afters in Sam Rivera's words, each matched once first: S5-33's options table labels and DEC-054's change log line, and S5-34's R40 control and RISK-001's change log line. [I]
- S5-32 to S5-36 were applied to a copy in order, every before matched once; the six files the copy changed were copied into the real tree, and the real tree was then compared with the copy: no difference. 5 items, 1 new file (DEC-054), 23 edits to 5 files. The frontmatter evidence lines, whose shares stayed the same, were dropped as no-ops. [I]
- The transcript's G63 answer reads "A to both", Sam Rivera's words, so S5-36's slot needed no change. [I]
- Backups of the whole tree before the apply: in the scratch folder, not in the workspace. [I]

## Sessions 5 and 6

- Session 5: "Branches: 5 walked, none open"; G57 to G61 all taken. Session 6: "Branches: 2 walked, none open"; G62 and G63 taken. [I]
- Both Confirmation lines are now waiting lines. Each said a confirmation would follow a round that is now applied, so each was rewritten, on the coordinator's instruction, not on an answer of Sam Rivera's: [I]
  - Session 5, before: "Not yet given. G61 is answered and carried; Sam Rivera confirms session 5 once round 2 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file." After: "Not yet given. G61 is answered and carried, and rounds 2 and 3 of RUN-2026-12-22-9 are applied; waiting for Sam Rivera to read session 5 top to bottom on the real file and confirm it (S5-37)."
  - Session 6, before (S5-35's after, which Sam Rivera said yes to): "Not yet given. G63 is answered and carried; Sam Rivera confirms session 6 once round 3 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file." After: "Not yet given. G62 and G63 are answered and carried, and round 3 of RUN-2026-12-22-9 is applied; waiting for Sam Rivera to read session 6 top to bottom on the real file and confirm it (S5-38)."
- S5-37's and S5-38's befores in `drafts-3.md` are the earlier lines; when Sam Rivera confirms, each confirmation replaces the waiting line above. [I]

## Checks on the real tree after round 3

- **Workspace check:** 9 problems, all grade gates: PRD-001 cites DEC-030 and DEC-048 to DEC-054, none graded pass, and DEC-030 is built on by PRD-001. Each clears when its decision passes a grade, after sessions 5 and 6 are confirmed. [I]
- **`--hedges` and `--movers`** on the six changed files: none. [I]
- **`--stale`:** one line, session 2's header in `PRD-001-grill.md`, which gives PRD-001's date as it stood at that session. Kept. [I]
- **`--unlabelled`:** read line kinds only. [I]
- **`check-set.mjs`:** the same 11 lines as before round 3. [I]

## What waits, for the coordinator

- S5-37 and S5-38: Sam Rivera reads sessions 5 and 6 on the real file and confirms each. Then the grader for both sessions, and for DEC-030 and DEC-048 to DEC-054.
- MOD-001 to domain-model for a full walk of rule 4's switch close, D54, D55 and D56, the told mark on a held seat (new stored data, as Sam Rivera notes), and RUN-2026-12-22-12's six findings.
- prd-to-stories: criteria for D54, D55 and D56, and the re-cut of STORY-003, STORY-009, STORY-010 and STORY-019.
- Still open from earlier rounds, as Sam Rivera lists them: R11's recommendation at 0.4, R10's mover turned round, and R15 for the switch-close checkout.

# Part 11: Sam Rivera's three fixes to sessions 5 and 6

Sam Rivera read sessions 5 and 6 on the real file and gave three fixes under "Round 3 as applied, and the confirmations" in `sam-review-3.md`, then S5-37 and S5-38 to go in once the fixes are applied word for word. Sam Rivera ruled that both rewritten waiting lines stand, but that a line said yes to is not changed again without coming back. [E: factory/runs/RUN-2026-12-22-9/sam-review-3.md]

## Applied

Each before was matched once in `prds/PRD-001-grill.md` first, then replaced in Sam Rivera's words: [I]

- Session 5, the share line: "recounted on the text as S5-18 leaves it", with PRD-001's change log line for D54 named.
- Session 6, "Not settled here": the model station also walks rule 17's events and the told mark on a held seat under D56.
- Session 6, the lens walk bullet: "D55 stores nothing new", and D56's told mark on a held seat is new stored data, carried by rule 17 and Dependencies and walked by the model station.

S5-37 and S5-38 are not applied: Sam Rivera checks the fixes on the real file first. Both Confirmation lines still read as waiting. No label moved in PRD-001, so its share stays 0.49. [I]

## The correction

- `skills/grill-me/references/corrections.md` gains one line: session 6's waiting line changed after the yes to S5-35 without going back to Sam Rivera, the second time a doer changed approved words after the yes (the first was decision-log's P10b in RUN-2026-12-21-10). [I]
- Grill-me step 8 gains one sentence: a line changed after the owner's yes goes back to the owner before it is applied, however small. `SKILL.md` stays at 94 lines. [I]

## Checks

- **Workspace check:** 9 problems, the same grade gates as Part 10 (DEC-030 and DEC-048 to DEC-054). [I]
- **`--hedges`** on `PRD-001-grill.md`: none. **`--stale`:** the one kept line, session 2's header. [I]
- **`scripts/check.mjs`:** the skills check passes. Two checks fail: Workspaces, on the same 9 grade gates, and Site, on a YAML parse error in the title of `factory/runs/RUN-2026-12-21-15/input.md`, which carries an unquoted colon. That file is from an earlier run and was not touched here. [I]

## What waits, for the coordinator

- Sam Rivera checks the three fixes on the real file; then S5-37 and S5-38 go in, word for word, as `sam-review-3.md` gives them.
- The Site check's YAML error in `RUN-2026-12-21-15/input.md`, which is outside this task.

# Part 12: sessions 5 and 6 confirmed

Sam Rivera checked the three fixes on the real file, read sessions 5 and 6 again, and confirmed both on 2026-12-22, in `sam-review-3.md` under "The three fixes as applied, and my confirmations". [E: factory/runs/RUN-2026-12-22-9/sam-review-3.md]

- S5-37, then S5-38, applied in `prds/PRD-001-grill.md` exactly as Sam Rivera wrote them under "Round 3 as applied, and the confirmations". Each before, the waiting line, matched once, and neither after was in the file before. No "Not yet given" line is left in the record. [I]
- `sam-round-3.md` records the confirmations word for word. [I]
- Workspace check: 9 problems, the same grade gates as Part 11 (DEC-030 and DEC-048 to DEC-054). [I]

## What waits, for the coordinator

- The grader for sessions 5 and 6, and for DEC-030 and DEC-048 to DEC-054, now that both sessions are confirmed.
- MOD-001 to domain-model for a full walk of rule 4's switch close, D54, D55 and D56, the told mark on a held seat, and RUN-2026-12-22-12's six findings.
- prd-to-stories: criteria for D54, D55 and D56, and the re-cut of STORY-003, STORY-009, STORY-010 and STORY-019.
- The Site check's YAML error in `RUN-2026-12-21-15/input.md`, outside this task.

# Part 13: round 4, the fixes after RUN-2026-12-22-14, drafted and not applied

The grade of sessions 5 and 6, RUN-2026-12-22-14, failed red: two majors (DEC-030's missing 2026-12-22 track record row; RISK-001's Subject and Baseline at sessions 2 to 5 and D18 to D53) and eight minors in DEC-030, DEC-033, DEC-048, DEC-051, DEC-053, DEC-054 and STORY-015. [E: factory/runs/RUN-2026-12-22-14/grader.md]

## Drafted

`drafts-4.md` holds S5-39 to S5-46: 8 items, 35 edits to 11 files, each before matched once on the real tree after the confirmations. One fix for each finding, and for each line the sweeps found. S5-43 is Amber (PRD-001 D56's who-and-when line). MOD-001 is not touched. `sam-round-4.md` puts each item to Sam Rivera, laid out as rounds 2 and 3. [I]

## The sweeps

- Amended root decisions with no later row: each decision's body above its change log, compared with the last commit; only DEC-030. [I]
- Quotes of a lean where a written answer exists: DEC-053, DEC-054, and PRD-001 D56's who-and-when line, which the grade did not name. D55's Why keeps its lean as a reason. [I]
- Cited files missing from `sources`: root decisions read for every path and every decision cited for what it reads; DEC-048 and DEC-051, as graded, and DEC-030, DEC-033 and DEC-045 from the sweep. Every `[E]` path in the other files is in their `sources`. [I]
- `updated` behind a change: STORY-015 and DEC-033 only. [I]
- `--stale`'s new range check, line 192 of RISK-001's body: "D43 to D45" names session 4's controls and is true, so it stays, with session 6's widening added beside it; held on the list, and put to Sam Rivera to keep or drop. [I]

## Checks on a copy with round 4 applied

- Workspace check: the same 9 grade gates as the real tree. [I]
- `--hedges` and `--movers` on the 11 files: none. `--stale`: the one held line above. `--unlabelled`: 3 new read lines. `check-set.mjs`: the same 11 lines. [I]
- `--stale` on `drafts-4.md` lists four lines: three are the befores and afters it shows of RISK-001, and one is the sweep note naming the header's session 4 range. They are a drafts file's own quotes, not claims about the workspace. [I]
- Shares: DEC-053 0.58, DEC-054 0.57, PRD-001 0.49, the rest unchanged. [I]

## What waits, for the coordinator

- Sam Rivera's answers to round 4, in `sam-review-4.md`; then the apply; then the regrade of the decisions and rows changed.
- PRD-001's `links` to DEC-030 and DEC-048 to DEC-054 once they pass, on Sam Rivera's yes.
- The Site check's YAML error in `RUN-2026-12-21-15/input.md`, outside this task.

# Part 14: round 4 applied

Sam Rivera answered round 4 in `sam-review-4.md`: yes to S5-41, S5-44, S5-45 and S5-46, and a change to S5-39, S5-40, S5-42 and S5-43, each in full there. PRD-001 stays approved only with Sam Rivera's two S5-43 lines. [E: factory/runs/RUN-2026-12-22-9/sam-review-4.md]

## Applied

- 34 edits to 11 files, run first on a copy of the tree, each before matched once, then copied to the real tree; the real tree and the copy match file for file. Part 13 said 35: the 35th was PRD-001's evidence line, whose before equals its after, so it was dropped, as Sam Rivera counted. [I]
- Sam Rivera's four changes went in word for word: DEC-030's new track record row after MOD-001's R16 row, the last row; RISK-001's Confidence cell, listing D43, D44, D45, D47 and D49 in place of the range; the full stop after "A to both" in DEC-054's choice; and PRD-001 D56's who-and-when line and its change log line. Each change log line says the edit went in on Sam Rivera's change, in Sam Rivera's words. [I]
- `sam-round-4.md` records the answers word for word. [I]

## Checks on the real tree after round 4

- Workspace check: 9 problems, the same grade gates as Part 12 (DEC-030 and DEC-048 to DEC-054). [I]
- `--hedges`, `--movers` and `--stale` on the 11 files: none. `--unlabelled`: no new line but read lines. `check-set.mjs`: the same 11 lines. [I]

## What waits, for the coordinator

- The regrade of DEC-030, DEC-033, DEC-045, DEC-048, DEC-051, DEC-053, DEC-054, RISK-001, STORY-015 and PRD-001 D56's line, as round 4 changed them.
- Grill session 7, for MOD-001's R15 and R16, drafted in RUN-2026-12-22-15.
- The Site check's YAML error in `RUN-2026-12-21-15/input.md`, outside this task.
