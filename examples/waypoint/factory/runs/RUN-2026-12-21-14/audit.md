---
id: RUN-2026-12-21-14-audit
type: run
title: Sweep, lens merge and label audit of the round 11 drafts
status: draft
station: grill
owner: Sam Rivera
links: [RISK-001, PRD-001, PRD-001-grill, CTX-001, CTX-003, DEC-007, DEC-024, DEC-025, DEC-021, DEC-022, DEC-026, DEC-030, MOD-001, RUN-2026-12-21-13-grade, RUN-2026-12-20-22-grade]
sources: [factory/runs/RUN-2026-12-21-14/sam-review-3.md, factory/runs/RUN-2026-12-21-14/sam-review-2.md, factory/runs/RUN-2026-12-21-14/sam-round-13.md, factory/runs/RUN-2026-12-21-14/lens-return-money-f7.md, factory/runs/RUN-2026-12-21-14/lens-return-legal-f7.md, factory/runs/RUN-2026-12-21-14/sam-review.md, factory/runs/RUN-2026-12-21-14/sam-round-12.md, factory/runs/RUN-2026-12-21-13/grader.md, factory/runs/RUN-2026-12-21-14/lens-returns.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, factory/runs/RUN-2026-12-20-22/grader.md, factory/runs/RUN-2026-12-21-14/drafts.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, prds/RISK-001-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, context/product-brief.md, context/strategy.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-022-feed-link-kept-secret.md, decisions/DEC-030-count-every-late-checkout.md, models/MOD-001-departure-availability.md, record/track-record.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md]
updated: 2026-12-21
graded: none
light: amber
---

# Sweep, lens merge and label audit of the round 11 drafts

grill-me step 8, run on the drafts before Sam Rivera sees them. Nothing in `drafts.md` is applied. Part 1 was read on a scratch copy with R11-1 to R11-37 applied, before the lens returns came in; part 2 merges the returns (risk-register steps 5 to 7) and reads every figure again with all 65 items applied. Where part 2 overtakes a line in part 1, that line says so. The real workspace is unchanged outside this run folder.

# Part 1: the rework and the sweep, R11-1 to R11-37

Files swept: RISK-001 (every row R1 to R19, every flow F1 to F16, the header, the policy replies, the cut list and the output contract), against PRD-001 as it stands (in-review, updated 2026-12-21, graded none: rules 1 to 16, D1 to D33, Q1 to Q12) and the grill record's three sessions; the glossary; and every file outside `factory/runs/` and `record/` that holds wording the grade or the grill changed.

## Confidence check on the drafts

Each row is taken from RISK-001's Confidence column after the drafts. "Rests on" names only what that row names. A control that waits on a question limits whether the control runs, not how sure the rating is, as RUN-2026-12-21-11's audit read R2 and Q11.

| Risk | Confidence after R11 | Rests on | Holds |
|---|---|---|---|
| R1 | low (0.35) | Q2 (0.5), Q3 (0.5) | yes |
| R2 | medium (0.5) | the guide interviews; Q11 (0.4) and DEC-021 (0.4) hold the control, not the rating | yes, as RUN-2026-12-21-11 read it |
| R3 | low (0.4) | Q3 (0.5); DEC-026 (0.4) | yes |
| R4 | medium (0.5) | no file; Q12 (0.4) and DEC-030 (0.4) hold the proposed control, not the rating; DEC-007 (0.6) | yes, as R2 |
| R5, R11 | medium (0.5) | no file; support's pilot record under D28 | yes, unchanged, R11-37 only names what would move it |
| R9 | medium (0.5) | Q2 (0.5) | yes |
| R14 | medium (0.5) | no file; DEC-028 (0.4) holds the control, not the rating | yes, as R2 |
| R17 | medium (0.5), unchanged; was "the week-six count settles it", with no bet named | the grill's session 3 risk on the share (0.5); DEC-008 (0.5) | yes |
| The register | low (0.35); low (0.3) after part 2 | no higher than R1, its lowest high-impact row; after the returns, no higher than R20 and R24 (0.3) | yes |

No draft raises a confidence. F17 to F19 carry no rating, so they add nothing to check until the lenses return.

## Check dates against a source that can show their case

| Row | Review date | Source that reads it | Can it show the case? |
|---|---|---|---|
| R1 | 2027-03-05 | Q3, due 2027-03-05; Q2, due 2027-02-26 | yes: Q3 asks what a link opens to whoever holds it (D19) |
| R2 | 2027-05-12 | Q11, due by 2027-05-12 | yes: Q11 asks whether the sign-up records hold each qualification's activities |
| R3 | 2027-03-05 | Q3, due 2027-03-05 | yes: Q3 asks how many feeds carry zone-less times (D23) |
| R4 | 2027-03-05 | the booking records' count of late checkouts (D28), once Q12 answers on 2027-02-26 | yes, if Q12 holds; support's record alone cannot, since it keeps only clashes that became double-bookings. The note to R11-17 says so, and Sam Rivera may keep the old trigger |
| R17 | 2027-06-30 | the week-six count, read under D33 | yes: D33 counts each departure once, whatever closed it |

R5 and R11 keep 2027-02-26. R11-37 names a count of clashes still open as what would move their confidence; no file keeps that count yet, which is why the cell says so rather than naming a date.

## The sweep, class by class

| Class the grade named | Where it was found | Items |
|---|---|---|
| A line names PRD-001 at a version it no longer stands at | header Subject, Baseline, Trade-off; the Lenses line | R11-1, R11-4, R11-5, R11-14 |
| A chosen control left out of the header or called open | header controls; Waiting for a person; Trade-off; R2's risk and flow cells | R11-2, R11-3, R11-5, R11-16 |
| A row that quotes or restates a PRD-001 rule in words the grill changed | R3 ("that worked"); R1 (rule 16); F9 (D31); rules 4 and 1 in the header; F2, F4, F8, F12, F14 | R11-6, R11-7, R11-8, R11-9, R11-11 |
| A row whose control or mover rests on a meaning D28 changed ("mid-checkout clash", support's record) | header support bullet; R4; R5; R11 | R11-10, R11-17, R11-37 |
| A control the grill added that a row does not name | R13 (rule 16's site); R14 (D25 keep open) | R11-18, R11-19 |
| A confidence that names no bet it rests on | R17 under D33; the register's own row | R11-20, R11-15 |
| New behaviour no flow covers | D20, D21, D22 | R11-12, R11-13 |
| `links` missing a decision the rows cite | frontmatter | R11-21 |
| A size or count with a hedge word and no source | glossary, two lines, and every line that re-quotes them | R11-22 to R11-35 |

## Every row and flow, read against PRD-001 as it stands

| Row | Outcome | Why |
|---|---|---|
| R1 | drafted, R11-7 and R11-2 | rule 16 (D19) keeps the link encrypted and out of logs; the risk now names what is left, the stored link itself |
| R2 | drafted, R11-16 and R11-3 | rule 15 (D18) is the control; it cannot run until Q11 |
| R3 | drafted, R11-6 | the zone line reads the last read "that worked" (D23) |
| R4 | drafted, R11-17 | under D28 support marks only checkouts that became double-bookings; the booking records count every late checkout, once Q12 holds |
| R5 | drafted, R11-37 | still true for bookings, and D21 covers held seats; only the confidence mover rested on support's record |
| R6 | left | no session changed rule 6 or a broken feed's blocks |
| R7 | left | rule 3 and row 7 are unchanged; D20 re-judges overlap on edit, which does not change which guide a feed is tied to |
| R8 | left | rule 16 keeps the link out of logs; R8 is about feed content (titles and attendees), which rule 1 and rule 6 still govern |
| R9 | left | already names rule 14, D31 and the mark on each closure |
| R10 | left, read again after the lens returns | D22 lets a checkout under way at a leaving complete; the F19 lenses rate that booking as R26, on its own flow, and R10 keeps the bookings made before the leaving |
| R11 | drafted, R11-25 and R11-37 | the impact cites the glossary's size line; the mover rested on support's record |
| R12 | left | row 5 and D2 are unchanged |
| R13 | drafted, R11-18 | support also sees the site a link points to (rule 16, last row); the risk holds, since neither tells support which read closed a departure |
| R14 | drafted, R11-19 | D25 keeps a "keep open" choice for the next busy time, which is the control |
| R15 | left | row 9 already in its flow cell; rule 15 refuses whoever names the guide, so a shared login does not bypass it |
| R16 | left | rule 8 unchanged |
| R17 | drafted, R11-20 | D33 counts each departure once, so the share can read high or low |
| R18 | left | D13 and rule 11 unchanged; D22 is about a checkout, not who is recorded as left |
| R19 | left | rule 10 and D5 unchanged |

| Flow | Outcome | Why |
|---|---|---|
| F1 | left | rule 2's close is unchanged for a read; D20's edit is F17 |
| F2 | drafted, R11-11 | rule 4 now names held seats (D21) |
| F3 | left | rule 1's form (D24) changes no data kind; the header bullet carries it (R11-9) |
| F4 | drafted, R11-11 | rule 16, D19 and the last row |
| F5, F6, F7 | left | rows 5 to 8, rule 11 and D12 unchanged |
| F8 | drafted, R11-11; safety brief handed back | D18, rule 15 and row 9; the grill's lapse-after-naming assumption has no row, so the safety lens reads it |
| F9 | drafted, R11-8 | the mark on each closure (D31) |
| F10, F11 | left | rule 6 and D7 unchanged |
| F12 | drafted, R11-11 | D25's keep open |
| F13 | left | rule 8 unchanged |
| F14 | drafted, R11-11 | Scope, Show the read's state, and D23 |
| F15, F16 | left | unchanged by sessions 2 and 3 |

## New behaviour from sessions 2 and 3, mapped

| Decision | Behaviour | Where it now sits |
|---|---|---|
| D18 | qualification checked on naming, once Q11 holds | F8, R2; the lapse after naming is a grill assumption, read by the safety brief |
| D19 | the link kept encrypted and shown as its site | F4, R1, R13 |
| D20 | an edit re-judges overlap; a checkout under way at the edit's close is left to today | F17, new, no rating yet |
| D21 | paying for a held seat after a close is refused | F18, new, no rating yet; F2 |
| D22 | a checkout under way at a guide's leaving completes | F19, new, no rating yet; touches R10's path |
| D23 | the zone line for zone-less times | F14, R3 |
| D24 | start and end kept in the form the feed gives | F3 and the header; no new data |
| D25 | keep open kept, office told | F12, R14 |
| D26, D30, D31, D32 | the pilot counts and the mark on each closure | F9, R9 |
| D28 | support marks only double-bookings; booking records count every late checkout | the header, R4, R5, R11 |
| D29 | "blocks" used the same way throughout | words only; RISK-001 already uses it so |
| D33 | each departure counted once in the share | R17 |

## Lens briefs handed back

Four briefs are in this run folder and are not run here, because the brief bars this run from starting sub-agents. Each tells its lens to read PRD-001 and the grill record and not RISK-001 or any other brief, to edit nothing, and to give its rows in its last message.

| Brief | Lens and seat | Reads |
|---|---|---|
| `lens-brief-money.md` | money; finance | F17, F19 |
| `lens-brief-legal-and-risk.md` | legal and risk | F17, F18, F19 |
| `lens-brief-operations.md` | operations; customer success and support | F17, F18, F19, and whether a set reply is needed |
| `lens-brief-safety.md` | safety; fallback questions | F8 under rule 15 |

Security and privacy reads none of F17 to F19 (R11-13 says why). All four returns came back and are gathered word for word in `lens-returns.md`; part 2 merges them.

## The old wording, searched

| Search | Hits outside `factory/runs/` and `record/` | Outcome |
|---|---|---|
| "last read held" | RISK-001 R3 | drafted, R11-6 |
| R1's old risk wording | DEC-022's baseline | left: it states the before-G19 state, which is its job |
| "Two closure counts are kept" | RISK-001 F9 | drafted, R11-8 |
| "PRD-001 at approved" | RISK-001 header and baseline | drafted, R11-1 and R11-4 |
| the same | grill record, sessions 1 and 2 subject lines | left: earlier sessions are never rewritten |
| the same | MOD-001, lines 20 and 407 | left and flagged: they name the version modelled; the model station's re-model rewrites them |
| "queued Amber" and "open" for R1 to R3 | RISK-001 trade-off | drafted, R11-5 |
| "mid-checkout clash" in its old meaning | RISK-001 header, R4 | drafted, R11-10 and R11-17 |
| the same | PRD-001 D6's Who and when (line 264) and change log line 488; DEC-007 lines 20, 41, 49 and 50; the grill record session 1 lines 42 and 86; MOD-001 lines 155 and 392; DEC-030's Context | left: each records what was said or decided at the time. PRD-001 D6's Who and when and DEC-007's Decision, Confidence and Check date still read support's record, which under D28 keeps only double-bookings: drafted in part 2, R11-62 and R11-63, annotated rather than rewritten |
| "Often has an office manager" | glossary; PRD-001's Users line; STORY-009, 010, 011, 012, 013, 016, 017 and 018 | drafted, R11-23, R11-26 and R11-28 to R11-35 |
| "often by a safety ratio" | glossary; RISK-001 R11's impact | drafted, R11-22 and R11-25 |
| "often an office manager" | `context/product-brief.md`, line 30 | not the glossary's words and it carries its own label, but the interviews show one office manager at one of two outfitters, so the hedge has thin backing: drafted in part 2, R11-64 |

`record/track-record.md` rows 68 to 71 still say three high-impact risks have no control. The brief keeps `record/` out of this run, so they are flagged, not drafted; a new row may be due once Sam Rivera answers R11-2.

## Labels the drafts add or change

| Item | Label | Backing words in the cited file |
|---|---|---|
| R11-1 | `[E: prds/PRD-001-guide-calendar-sync.md]` | frontmatter: status in-review, updated 2026-12-21, graded none |
| R11-1, R11-4 | the same | change log, 2026-12-20: "Frontmatter: status approved" |
| R11-2 | the same, twice for each control | rules 15 and 16; Scope, Show the read's state; D18, D19 and D23, Who and when |
| R11-5 | the same, three times | D19 and D23, Who and when; the zone line's per-feed setting; Q11, by 2027-05-12 |
| R11-5 | `[I]` | DEC-026's trade-off, labelled `[I]` there, so it stays `[I]` |
| R11-10 | the same, three times; one `[E: decisions/DEC-007-checkout-under-way-completes.md]` removed | Dependencies: "a mark where a checkout had started before the read closed the departure"; D28; rule 3 and D25 |
| R11-13 | `[E: context/glossary.md]` | Hold: "A seat a guide reserves for a named traveller without payment." |
| R11-22 | none: the glossary's table rows carry no labels | its source is in the row: one guide to six clients on a glacier |

Every quote of three words or more on a line citing one file appears in that file: the workspace check's quote test passes on the scratch copy.

## Evidence recounted, as the files would stand

| File | Before | After |
|---|---|---|
| RISK-001 | 24 cited, 35 inferred, 5 assumed of 64: 0.38 | 39 cited, 36 inferred, 5 assumed of 80: 0.49 (R11-21), before the returns; 0.46 after (part 2) |
| Glossary | 4 of 7: 0.57 | 4 of 7: 0.57, unchanged |
| PRD-001 | 79 cited, 80 inferred, 11 assumed: 0.46 | unchanged |


# Part 2: the lens returns, merged, rated and covered

risk-register steps 5 to 7 on the four returns, read with all 65 items applied. The returns are gathered word for word in `lens-returns.md`, under the headings their briefs named. Each lens ran from its own brief, apart from the others, and none read RISK-001.

## What came back

| Lens | Seat file | Flows | Risks raised | Cut by the lens | Seat says no |
|---|---|---|---|---|---|
| Money | finance | F17, F19 | M1 to M4 | two | not stated; its rows name money held where it should not be (M1, M3) |
| Legal and risk | legal and risk | F17, F18, F19 | L1 to L5 | three | on F18 and F19 until a review covers them (L1) |
| Operations | operations; customer success and support | F17, F18, F19 | O1 to O9 | three | on O5, a handoff nobody owns; leans to no on O1 |
| Safety | none; fallback questions | F8 under rule 15 | S1 to S6 | three | not stated; S1 the most serious |

24 risks raised, eleven cut by the lenses themselves.

## Merge (step 5)

Risks merge when they share a flow and a failure; every lens that raised one is kept.

| Returns | Flow | Shared failure | Outcome |
|---|---|---|---|
| M1, L2, O6 | F17 | a checkout under way at an edit's close, left to an unwritten behaviour, shown to nobody and counted nowhere | merged, R21 |
| M3, L3, O1 | F19 | a booking made after a leaving's close that no list marks | merged, R26 |
| L5, O5 | F18 | after a leaving, nobody named to tell the traveller of a refused hold | merged, R32 |
| S1 | F8 | the check at naming not running, so an unqualified guide is named | merged into R2, which already rates that failure (R11-38) |
| L2's held-seat part | F17 | paying for a seat held before an edit's close | cut with the money lens's cut: rule 4 refuses payment once rules 2 and 3 close the departure, and an edit's close is a rule 2 close |
| O7 and R26 | F19 | not merged: O7's failure is the guide changing unannounced, not the booking unmarked; its control builds on R26's | R35 |
| L1 and L4 | F18 | not merged: L1 is the review nobody ordered, L4 the 48-hour promise the terms may make; different controls and impacts | R20, R31 |
| M4 and O9 | F19, F18 | not merged: different counts on different flows | R34, R36 |
| S2 to S6 and R2 | F8 | not merged: each is a different way rule 15 is skipped, outrun or passed too easily, with its own control | R22, R23, R25, R27, R28 |

Rows already in the register were read for overlap: R4 (F1, a read's close) and R10 (F7, bookings before a leaving) stay apart from R21 and R26, which are on F17 and F19. R5 and R11 rate clashes on booked departures (F2); R29 to R32 are held seats on F18.

## Swap test

Every kept row names a rule or decision of PRD-001 that no other PRD has: rule 15 and row 9 (R22, R23, R25, R27, R28), D20 (R21, R33), D21 (R29 to R32, R36, R37), D22 (R24, R26, R34, R35), and the Risks register row with Q2 (R20). The lenses' own cuts are kept with their reasons, in R11-57:

| Cut | Lens | Reason |
|---|---|---|
| A seat held before an edit's close is paid for | money; legal and risk's part of L2 | rule 4 already refuses it |
| Refunds for double-bookings the read misses | money | fails the swap test |
| An edit to a booked departure changes what travellers bought | legal and risk | fails the swap test: true before PRD-001; the editor not warned is R33 |
| A deposit under F19 sits in client money while the departure has no guide | legal and risk; operations | every deposit is held so; R26 carries the harm |
| The season freeze | legal and risk | not a risk |
| Support load rises at launch | operations | fails the swap test |
| An edit judged against stale busy times | operations | rule 6; true of any read; R6 holds it |
| A solo guide lists outside their award | safety | not F8 |
| Rule 15 takes the safety call from the guide | safety | it does not (D18) |
| Insurance lapses between yearly checks | safety | not safety; no other lens has read it, flagged below |

## Rated and covered (step 6)

Where the merge took ratings from more than one lens, it kept the rating the scales give the shared failure, and says why:

| Row | Lenses' ratings | Kept | Why |
|---|---|---|---|
| R21 | M1 Medium, High; L2 Low, High; O6 Low, Medium | Medium, High | "two actions at once" is the scales' Medium; the worst plausible case is a deposit held for a seat sold elsewhere, which the support export shows ending in refunds |
| R26 | M3 Medium, High; L3 Medium, High; O1 Low, High | Medium, High | the booking going unmarked needs only the two actions at once; an office leaving the departure unstaffed is rarer, and the row says so |
| R32 | L5 Medium, Medium; O5 Low, Medium | Medium, Medium | a hold live when a leaving is recorded is unusual but believable, and guides use holds (interviews) |
| R2 | Low before; S1 Medium | Medium | the safety lens's reasoning, with its source: Order 4 does not gate on Q11, and rule 11 presses offices to name fast |

Every other row keeps its lens's ratings and labels. Every row has an owner, Sam Rivera, who owns PRD-001 and the decisions the rows cite; none reads "owner needed". Review dates: 2027-02-26 for most, the date of Q2, Q10 and Q12 and before any build; 2027-03-05 for R25 and R33, which the engineering estimate (Q3) reads; 2027-05-12 for R23 and R27, which Q11 reads, and which move with Q11 if GS4-3 moves it.

Waiting for a person: R20 to R25 are high impact with no control and are queued Amber for Sam Rivera, each with its date (R11-39 to R11-44). R26 to R28 are high impact with a partial control and are not queued. None of the new rows is called an accepted risk: only Sam Rivera can make it one.

## Confidence check on the new rows

| Row | Confidence | Rests on | Holds |
|---|---|---|---|
| R2 | low (0.4), was 0.5 | Q11 (0.4), on which its likelihood now rests | yes, after lowering |
| R20 | low (0.3) | an assumed impact; no file holds the terms | yes |
| R21 | low (0.4) | Q12 (0.4); no file on edits | yes |
| R22 | low (0.4) | Q10 (0.4), Q11 (0.4) | yes |
| R23 | low (0.4) | Q11 (0.4) | yes |
| R24 | low (0.3) | both ratings assumed | yes |
| R25 | low (0.35) | Q3 (0.5) and no file on activity edits | yes |
| R26 | low (0.4) | DEC-025 (0.4), Q12 (0.4) | yes |
| R27 | low (0.4) | Q11 (0.4) | yes |
| R28 | low (0.35) | row 9's wording alone | yes |
| R29 | medium (0.5) | no file measures live holds at a close | yes |
| R30 | medium (0.5) | DEC-008 (0.5) | yes |
| R31 | low (0.4) | no file holds the terms | yes |
| R32 | low (0.4) | Q10 (0.4) | yes |
| R33 | medium (0.5) | Q3 (0.5) | yes |
| R34 | low (0.4) | Q12 (0.4) | yes |
| R35 | low (0.4) | DEC-025 (0.4) | yes |
| R36 | medium (0.5) | DEC-024's own check date, read at week six | yes |
| R37 | medium (0.5) | the reply, as R16 | yes |
| The register | low (0.3), was 0.35 (R11-15) | no higher than R20 and R24 (0.3) | yes |
| DEC-007 | medium (0.6), unchanged (R11-63) | the window being short; the count moves it but the rating does not rest on it, as R2 read Q11 in part 1 | yes |

## Check dates against a source that can show their case

| Row or file | Date | Source | Can it show the case? |
|---|---|---|---|
| R20, R31 | 2027-02-26 | the adviser's answer (Q2), if GS4-4 widens it; else nothing | only if GS4-4 is answered A or B; until then the date reads Sam Rivera's choice, which is why both rest on it |
| R21, R26, R34, R35 | 2027-02-26 | Q12's answer on what booking records keep | yes, for whether the count can exist; the week-six count shows the cases |
| R22 | 2027-02-26 | Q10's answers from the pilot outfitters | yes |
| R23, R27 | 2027-05-12 | Q11's answer | yes, if GS4-7 widens Q11 to scope and expiry; as Q11 stands it asks activities only |
| R24 | 2027-02-26 | the engineering lead's word on payout | yes, if GS4-10 asks it |
| R25, R33 | 2027-03-05 | the engineering estimate (Q3) | yes, for whether an activity can be edited and what D20 costs |
| R28, R30, R32 | 2027-02-26 | grill session 4's answers (GS4-8, GS4-9, GS4-5) | yes, once asked; grill session 4 has no date yet |
| R29, R36, R37 | 2027-02-26 | the copy and count the controls propose, before the pilot | yes |
| DEC-007 | 2027-06-30 | the booking records' count of late checkouts (D28) | yes, once Q12 holds or the record is built before the pilot; support's record could not, which R11-63 fixes |

Grill session 4 has no date. Where a review date rests on one of its answers, the date is that of the nearest open question it sits beside, and the row says which question it rests on.

## Policy replies (step 7)

The operations lens names a request a rule forbids on each flow:

| Flow | Who asks, for what | Rule | Reply |
|---|---|---|---|
| F17 | a guide or office, to reopen a departure an edit closed | Rule 5 | the first reply now covers it (R11-58), with D20's way back |
| F18 | a traveller, to pay for a held seat on a closed departure, or to extend a hold | Rules 4 and 11, D21 | new, R11-59; after a leaving it sends the traveller to the outfitter, which holds whether GS4-5 is answered A or not |
| F19 | a second traveller, to book a departure closed after a leaving | Rule 11 | new, R11-60 |
| F19 | a traveller asking who leads the trip; an office asking for the notice D22 turned down | none forbids it | no set reply needed: neither asks for something a rule forbids |

A traveller whose checkout was open during an edit gets no reply until GS4-1 is answered. Every reply is a draft, unsent, and says nothing of why a departure closed (Rule 1; who may change it, row 5).

## Questions for grill session 4

The returns find ten places where PRD-001 is silent or its dates and gates do not hold together. This run does not change PRD-001, so each is in `sam-round-11.md` as a question for its owner, with a recommended answer and its options, and each row that rests on one names it:

| Question | Gap | Rows |
|---|---|---|
| GS4-1 | a checkout under way when an edit closes the departure | R21, R34 |
| GS4-2 | a booking completed after a leaving that no list shows | R26, R35 |
| GS4-3 | Q11 due on the latest pilot start, and not a gate in Order 4 | R2, R22, R23, R27 |
| GS4-4 | consumer law and Waypoint's terms not asked for F18 and F19 | R20, R31 |
| GS4-5 | after a leaving, nobody named to tell the traveller; it narrows D21 | R32 |
| GS4-6 | rule 15 silent on a guide with no record | R22 |
| GS4-7 | Q11 not asking an award's scope or expiry | R23, R27 |
| GS4-8 | an activity edited after naming; a departure with two guides | R25, R28 |
| GS4-9 | a refused hold on a departure that reopens | R30 |
| GS4-10 | where an outfitter departure's payout goes | R24 |

## Items revised after the returns

Each was drafted before the returns and none has an answer yet, so each is revised in place and its note says so:

| Item | What changed |
|---|---|
| R11-1 | the Subject says F17 to F19 and F8 were read, and what came of it |
| R11-3 | R2's waiting line adds GS4-3 |
| R11-5 | the trade-off says R20 to R25 are queued Amber and which controls wait on grill session 4 |
| R11-14 | the Lenses line says how the four lenses ran |
| R11-15 | the band goes to low (0.3) |
| R11-21 | links add DEC-024 and DEC-025, sources add DEC-024, and the share is 0.46 |
| R11-36 | a new top line for the lens returns; the F17 to F19 line no longer says they wait |

The notes of R11-1, R11-2 and R11-4 also lose a sentence that repeated their count.

## Labels the new items add

| Item | Labels | Backing |
|---|---|---|
| R11-38 | one `[E]`, the interviews | Priya N.: each double-booking means finding another guide |
| R11-39 to R11-56 | 19 `[E]`, 25 `[I]`, 3 `[A]` across R20 to R37 | each `[E]` names its source in the cell: the interviews (ratios, single-pitch and multi-pitch, holds, a guide's first aid certificate, the 11 guides, weather), the support export (£440, tickets 48318 and 48488, 251 of 702), the funnel (3,420 checkout starts in the week of 23 November), the glossary (Hold, Deposit, Balance, Payout), the strategy (hold expiry in the terms), PRD-001 (the Risks register row and Q2) and DEC-024 (support's record cannot show a refused held seat); each `[I]` gives its reasoning in the cell; each `[A]` says what is not known |
| R11-63 | one `[E]` in DEC-007, PRD-001 | D28 and Q12 |

No new row quotes a source of three words or more: the quote test passes. No new line gives a pronoun: the pronoun test passes.

## Evidence recounted, as the files would stand

| File | Today | With every item applied |
|---|---|---|
| RISK-001 | 24 cited, 35 inferred, 5 assumed of 64: 0.38 | 59 cited, 61 inferred, 8 assumed of 128: 0.46 (R11-21) |
| DEC-007 | 3 cited, 6 inferred of 9: 0.33 | 4 of 10: 0.4 (R11-63) |
| Product brief | 20 cited, 2 inferred, 3 assumed of 25: 0.8 | unchanged |
| Glossary | 4 of 7: 0.57 | unchanged |
| PRD-001 | 79 cited, 80 inferred, 11 assumed of 170: 0.46 | unchanged |

## Checks on the drafts

- Each before matches its file exactly once in the real workspace, and each after matches on the scratch copy once applied: 65 items, applied in the order the drafts' intro gives.
- `--hedges` on RISK-001, PRD-001, DEC-007, the glossary and the product brief: none. On the real workspace today: the glossary's two lines (R11-22, R11-23) and the product brief's line 62, "book again less often", which R11-65 drafts; line 30's "often" carries a label, so the check passes it, and R11-64 drafts it as the sweep flagged.
- `--unlabelled`: RISK-001 35 lines today, 58 after: the F17 to F19 flow rows (3), the six waiting lines R20 to R25, and the 14 new cut rows, none of which carries a label in this register. DEC-007 4 to 3, since its Decision line gains a label. PRD-001 164, the glossary 31 and the product brief 10 are unchanged.
- `check-set.mjs` and `count-words.mjs`: as part 1; part 2 touches no story.

## Workspace check

`node scripts/check-workspace.mjs examples/waypoint` on the scratch copy with every item applied fails on three gates, and on nothing else:

- `prds/PRD-001-grill.md`: PRD-001 builds on it, so it must be graded pass. As today.
- `prds/PRD-001-guide-calendar-sync.md`: IDEA-002 builds on it, so it must be graded pass. As today.
- `decisions/DEC-007-checkout-under-way-completes.md`: PRD-001 builds on it, so it must be graded pass. New with R11-63, which sets DEC-007 to graded none.

Each clears when its own grade passes. RISK-001, PRD-001's other lines, the glossary, the product brief and the stories raise nothing; the sources, quote, pronoun and evidence tests pass, and the product brief at in-review, graded none, raises no gate.

On the real workspace, the run files this run wrote pass. The check also fails four lines in `lens-return-legal-and-risk.md` and `lens-return-safety.md`: their `sources` list `skills/risk-register/references/scales.md` and `lenses.md`, which are outside the workspace. This run did not write those files and may not edit them; `lens-returns.md` gathers their text and lists only workspace sources.

## Not done here, and why

- Applying any item: each waits for Sam Rivera's yes in `sam-round-11.md`.
  - Since done: 62 items applied on Sam Rivera's answers; see part 3.
- Changing PRD-001 beyond R11-26, R11-27 and R11-62: the gaps the returns found are questions for grill session 4, GS4-1 to GS4-10.
  - Since then R11-26, R11-27 and R11-62 are approved but held too: grill session 4 is a separate run. See part 3.
- `record/track-record.md`: outside this run's brief. Its RISK-001 rows still read three high-impact risks with no control; with the drafts applied, R20 to R25 are six more, each owed a row, and the register's own row would read "PRD-001 carries 37 risks".
  - Since drafted, not applied: 14 items in `sam-round-12.md`; see part 3.
- The money lens's note outside its flows: a booking made before a guide leaves has its balance charged 14 days before departure, guide named or not (F7, rule 11, the glossary's Balance row). No lens rated it, so it is not a row; the money lens would read F7 for it.
  - Since briefed: `lens-brief-money-f7.md` and `lens-brief-legal-f7.md`, handed back to start.
- An insurance lapse between yearly checks: cut by safety as not safety, and read by no money or legal lens.
  - Since ruled by Sam Rivera: the cut line says where it goes (R11-57, applied), held outside the register for GS4-7.
- MOD-001's version lines (20 and 407): for the model station's re-model.
- The two lens-return files' sources: for the session that wrote them.
  - Since changed, not in this run: the workspace check no longer fails them; see part 3.

# Part 3: Sam Rivera's answers, applied and checked

Sam Rivera answered round 11 in `sam-review.md`: 53 yes, 0 no, 12 changes, answers to the ten grill session 4 questions, and rulings on three loose ends. This part logs how the answers were recorded and applied, what was held, the round 12 drafts, the F7 briefs, and every check run after.

## Answers recorded

- `sam-round-11.md`, answer column: all 65 answers, copied by script from the answer table in `sam-review.md`, not retyped. Each cell is Sam Rivera's text, character for character.
- `sam-round-11.md`, new sections: Sam Rivera's grill session 4 table and the line after it, the three rulings on the loose ends, and the sentence on the apply order, each copied from `sam-review.md`.
- Each change's replacement text is not copied a second time. `sam-round-11.md` points to it under "Replacement text" in `sam-review.md`, which is the text applied.
- The "Not answered here" lines keep their words, with a line under each saying how it was since answered.

## Applied

62 of the 65 items, to the real files, on 2026-12-21.

- `prds/RISK-001-guide-calendar-sync.md`: R11-1 to R11-21, R11-25, R11-36 to R11-61.
- `context/glossary.md`: R11-22 to R11-24.
- Eight stories (STORY-009 to STORY-013 and STORY-016 to STORY-018): R11-28 to R11-35.
- `decisions/DEC-007-checkout-under-way-completes.md`: R11-63.
- `context/product-brief.md`: R11-64 and R11-65.

The 50 yes items not held went in as drafted.

The 12 changes went in as Sam Rivera's exact replacement text: R11-5, R11-12, R11-20, R11-36, R11-46, R11-48, R11-49, R11-52, R11-53, R11-57, R11-59 and R11-60.

- Each replacement was read by script from its fenced block, so every word went in, placeholders included.
- No replacement leaves anything unset. Each was searched for TBD, TBC, TODO, angle and curly brackets, double question marks, XX, an ellipsis, and a bracketed date or name. None was found, so none was listed.
- Where a draft carried an anchor, the replacement carries it unchanged. These are R19's row for R11-46 to R11-53, the R10 merge row for R11-57 and the RUN-2026-12-21-11 line for R11-36. So each before stayed the drafted one.
- R11-59 and R11-60 took Sam Rivera's before and after, with clean fences: the third reply's Reply line and the closing fence under it. The words are as drafted.

The order:

1. The items without an anchor, in item order.
2. R11-60, then R11-59.
3. R11-56 down to R11-39.

Every before matched exactly once at its turn.

How it was tested:

- The same script ran first on a fresh scratch copy of the workspace, then on the real one.
- After the real apply, every workspace file outside `factory/runs/` is byte for byte the same as on the scratch copy.

## Held, though answered yes

R11-26 (PRD-001's Users roles line), R11-27 (its change log line) and R11-62 (D6's Who and when, and its change log line).

- The coordinator's brief for this step says: "Do not change PRD-001 or the grill record: grill session 4 is a separate run." This is stricter than "apply every yes", so these three wait, word for word as drafted, in `drafts.md`.
- PRD-001, the grill record and the track record were checked by checksum before and after: unchanged.

What holding them leaves:

- PRD-001's Users line still says an outfitter is "often with an office manager who handles bookings".
- The glossary's Outfitter row and the eight story quotes of it now say "may have". STORY-018's opening line (R11-35, part a), which paraphrases PRD-001's Users line and cites PRD-001, says "which may have" too.
- The paraphrase claims no more than PRD-001's line, and it is not a quote, so the quote test does not read it. It differs in wording until R11-26 lands. R11-27, the PRD-001 change log line that records these words, is held with it.
- DEC-007's new lines cite PRD-001 D28 and Q12, which PRD-001 holds today. They do not rest on R11-62. D6's Who and when line still says support's pilot record counts mid-checkout clashes, where DEC-007 now says what D28 keeps.

## Evidence recounted on the real files

| File | Cited | Inferred | Assumed | Share | Frontmatter |
|---|---|---|---|---|---|
| RISK-001 | 59 | 62 | 8 | 59 of 129, 0.457 | 0.46 (R11-21) |
| DEC-007 | 4 | 6 | 0 | 4 of 10, 0.4 | 0.4 (R11-63) |
| Glossary | 4 | 2 | 1 | 4 of 7, 0.571 | 0.57, unchanged |
| Product brief | 20 | 2 | 3 | 20 of 25, 0.8 | 0.8, unchanged |

- RISK-001 matches Sam Rivera's count: 59, 62 and 8.
- R11-48's replacement adds one `[I]` more than drafted, which is the 129th claim. The share stays 0.46.

## Checks on the real files

- **Hedge check on RISK-001:** no line flagged. Command: `node scripts/check-workspace.mjs examples/waypoint --hedges examples/waypoint/prds/RISK-001-guide-calendar-sync.md`.
- **Unlabelled lines in RISK-001:** 58, the same as on the scratch copy. Before the rework there were 35. The 23 new lines are:
  - 3 flow rows (F17 to F19);
  - 6 waiting lines (R20 to R25);
  - 14 cut rows.

  Every one is a line kind the register format keeps unlabelled: header metadata, waiting lines, flow rows, cut rows and the output contract's Confidence and Check date rows.
- **Workspace check:** `node scripts/check-workspace.mjs examples/waypoint` gives 3 problems. These are the three gates expected:
  - `prds/PRD-001-grill.md`: PRD-001 builds on it.
  - `prds/PRD-001-guide-calendar-sync.md`: IDEA-002 builds on it.
  - `decisions/DEC-007-checkout-under-way-completes.md`: PRD-001 builds on it, and R11-63 sets it to graded none.

  Nothing else fails. The four source lines in two lens-return files that failed at the end of part 2 no longer fail. Their `sources` changed after part 2, and not in this run.
- **Story set check:** `skills/prd-to-stories/scripts/check-set.mjs`, run on the stories, prints the same 10 lines before and after the apply. The lines are on STORY-006 and STORY-014, out-of-scope notes not touched here. STORY-018 counts 284 words, under 400.

## Round 12: the track-record rows, drafted

`sam-round-12.md` holds 14 items, each with its full before and after, with an empty answer column. `record/track-record.md` is in this run's brief for these drafts only, and is untouched.

- **R12-1:** the register row. "PRD-001 carries 37 risks, 6 high impact with no control (R20 to R25)", with R2 queued Amber until Q11; low (0.3), 2027-06-11.
  - The coordinator's list did not name it, but the row of 2026-12-20 says 3 high impact with no control, the opposite of today. It is drafted for Sam Rivera to answer.
- **R12-2 to R12-4:** R1 to R3's controls, as Sam Rivera chose them on 2026-12-21.
  - R1: rule 16, D19; low (0.35), 2027-03-05.
  - R2: rule 15, D18, not in place until Q11; low (0.4), 2027-05-12.
  - R3: D23; low (0.4), 2027-03-05.
- **R12-5 to R12-10:** one row for each of R20 to R25. Each takes its row's confidence and review date, and names the lens return it came from and its GS4 question.
- **R12-11 to R12-14:** the output contract's rule for a changed call. The earlier row's note names the run that replaced it. Each adds a clause to the note of the 2026-12-20 row for RISK-001, R1, R2 and R3; the call, confidence and check date stay as called.
  - These change existing rows, not appended ones. They are drafted so Sam Rivera can say no to them on their own.

How they were checked:

- Every before matches the real record exactly once. R12-1 to R12-10 anchor on the last row, that of RUN-2026-12-21-13, and apply from R12-10 down to R12-1.
- All 14 were applied on a scratch copy of the record.
- The workspace check there gives the same three gates and nothing else.
- The hedge check on the record flags no line.
- Every confidence and check date matches its register row.

## F7: lens briefs handed back

- `lens-brief-money-f7.md`, with the finance seat, and `lens-brief-legal-f7.md`, with the legal and risk seat.
- Same shape as the four earlier briefs. The flow is F7 (rule 11, D9, D12, D13), plus the balance taken 14 days before departure on a booking made before the guide left. The balance comes from the glossary's Balance, Deposit and Payout rows and the product brief's travellers line; PRD-001 does not name the balance.
- Frontmatter `sources` list only workspace files.
- Neither brief names R10, any RISK-001 row or Sam Rivera's expectation of where the finding lands, so each lens forms its own view. Each says where its return goes.
- Neither was run here.

## Not done here, and why

- R11-26, R11-27 and R11-62: approved, held for grill session 4's run, as above.
- Grill session 4: a separate run. The answers are in `sam-round-11.md`, and GS4-9 waits for the terms.
- Applying round 12: each item waits for Sam Rivera's answer.
  - Since done: see part 4.
- Running the F7 lenses: handed back to the session, one sub-agent each.
- Grades: RISK-001, DEC-007, the product brief, the glossary and the eight stories each read graded none until graded again. No grade was run here.
- Committing: not asked, and not done.

# Part 4: round 12 applied to the track record

Sam Rivera answered round 12 in `sam-review-2.md`: 10 yes, 4 changes (R12-2, R12-3, R12-6, R12-8), and yes to each of the four note edits, R12-11 to R12-14.

## Answers recorded

- `sam-round-12.md`, answer column: all 14 answers, copied by script from the table in `sam-review-2.md`.
- `sam-round-12.md`, new sections: Sam Rivera's check of round 11 as applied, the round 12 summary and what Sam Rivera has not answered, each copied word for word.
- Each change's new row stays in `sam-review-2.md`, under "Replacement text", and is the text applied.

## Applied

- All 14 items, to `record/track-record.md`, on 2026-12-21, in Sam Rivera's order: R12-10 down to R12-1, then R12-11 to R12-14.
- Each before was matched once at its turn. The four changes are Sam Rivera's rows, read by script from their fenced blocks, each after the row of RUN-2026-12-21-13, as drafted. None leaves anything unset.
- Ten rows appended at the end, dated 2026-12-21, in number order: the register row, R1 to R3, then R20 to R25.
- The notes of the four rows of 2026-12-20 for RISK-001, R1, R2 and R3 each end with "call replaced in RUN-2026-12-21-14 by the row of 2026-12-21". Their call, confidence, check date and outcome are unchanged.
- Every outcome is `open`. No row is marked `superseded`: Sam Rivera asks that on their check dates.
- Tested first on a scratch copy of the record. The real file is byte for byte the same as the scratch result: 108 lines, was 98, and every table row keeps eight columns.

## Workspace check

`node scripts/check-workspace.mjs examples/waypoint` after the apply gives 3 problems, the gates expected:

- `prds/PRD-001-grill.md`: PRD-001 builds on it.
- `prds/PRD-001-guide-calendar-sync.md`: IDEA-002 builds on it.
- `decisions/DEC-007-checkout-under-way-completes.md`: PRD-001 builds on it.

Nothing else fails.

## Not done here

- The F7 lens returns: they come back separately, and are not merged.
- R11-26, R11-27 and R11-62: still held for grill session 4's run. Sam Rivera asks that R11-26 go in that run's first pass, so STORY-018 does not cite a PRD-001 line that says something else.
  - Correction, found after the workspace check: PRD-001 changed at 04:06 on 2026-12-21, about 30 seconds before this apply, and not by this run, which wrote only `record/track-record.md` in this step. It now holds R11-26's and R11-62's afters and R11-27's line, so these three are no longer held there. The checksum taken before part 3 no longer matches; `prds/PRD-001-grill.md` still does.
- Grades: RISK-001 is to be graded with the record as it now stands. No grade was run here.

# Part 5: the F7 returns, merged, rated and covered

The money and legal and risk lenses read F7, with the balance and payout that run on after a leaving, from `lens-brief-money-f7.md` and `lens-brief-legal-f7.md`. Each ran apart from the other. Their returns are `lens-return-money-f7.md` (M1 to M5) and `lens-return-legal-f7.md` (L1 to L6). This part follows risk-register steps 5 to 7 on them. PRD-001, the grill record and the track record are not changed.

## Gathered

Both returns are in `lens-returns.md`, word for word below their frontmatter, under "Money (seat: finance), F7" and "Legal and risk (seat: legal and risk), F7", with their headings two levels lower. A script checked that each body, so shifted, appears whole. Their workspace sources joined `lens-returns.md`'s `sources`.

## Merge (step 5)

A row merges where it shares a flow and a failure with another.

| Lens rows | Goes to | Why |
|---|---|---|
| M1, L1 | R38, new | The same step, the balance charged on a departure rule 11 closed, rated the same way by both. Not R10: R10 fails when a departure reaches its date with no guide; this fails 14 days earlier, even if a guide is named the day after, at medium likelihood where R10 is low. Its control lands in R10's alert, as Sam Rivera expected. |
| M2, L3 | R10 | Same flow (F7, rule 11, D12) and failure: a departure rule 11 closed reaches its date with no guide, since the close has no end. The payout is a second harm of it. |
| L2 | R39, new | Every booking made before the leaving, with nobody to tell the traveller. Not R32 (a held seat), not R35 (a booking made after the close), not R26 (not marked on the list). Its legal-review part is R20's kind of gap on a new flow, put to grill session 4 as GS4-15, not merged into R20, whose flows are F18 and F19. |
| M3 | R40, new | No refund rule for a guideless departure; no row holds refunds. |
| M4 | R41, new | The office not told at once of a guide's own leaving. Not R18, which is the office recording the wrong guide. |
| M5, L5 | R26 | Same flow (F19, D22) and failure: a booking completed after a leaving's close, not marked and not told. L5's message is R39's. |
| L6 | R32 | Same flow and failure: a held seat after a leaving, with nobody to tell the traveller. |

## Swap test

- **L4, where the balance sits between charge and payout:** cut. It is true of every balance before PRD-001. Its F7 part, a balance taken for a departure with no guide, is R38. The question to finance is listed for Sam Rivera in `sam-round-13.md`.
- **Money's "the balance charge could fail":** cut by the lens. It reads true of any PRD.
- **Legal and risk's "Waypoint could breach consumer law on refunds":** cut by the lens. It names no flow, and the lens rewrote it as L2.
- **The rest pass:** each names rule 11 and a decision on it, and a step of F7.

Considered by a lens and not raised:

| Item | Lens | Where it stands |
|---|---|---|
| A payout to the guide who left | money | R24 holds it. The lens reads the office manager interviewed as saying payouts go to the company; the interview says each departure pays out separately and the office reconciles them by hand. That suggests it, but does not say so. R24 is not changed. |
| A second charge | money | Not raised: no step charges twice. |
| Commission, tax, revenue | money | Not raised: F7 changes none of them. |
| The next guide's qualification | legal and risk | R2 and R22 to R25 hold it. |
| Deleting the departed guide's feed | legal and risk | The security and privacy lens's flow, Q2. |
| An office that records a leaving wrongly | legal and risk | R18. |

## Rated and covered (step 6)

| R | Likelihood | Impact | Control today | Owner | Review | Confidence |
|---|---|---|---|---|---|---|
| R10, merged | Low, unchanged | High, with the payout added | The list and the reminder, unchanged | Sam Rivera | 2027-02-26 | medium (0.5) |
| R38 | Medium [I] | High [E] | No control | Sam Rivera | 2027-02-26 | medium (0.5) |
| R39 | Medium [I] | High [I] | No control | Sam Rivera | 2027-02-26 | medium (0.6) |
| R40 | Medium [I] | High [E] | No control | Sam Rivera | 2027-02-26 | low (0.4) |
| R41 | Medium [I] | Medium [I] | Partial (DEC-014, the reminder) | Sam Rivera | 2027-06-30 | medium (0.5) |

- **Owners.** Sam Rivera is the owner of PRD-001 and DEC-014. Neither lens named another owner, and no other is named here.
- **R38 to R40** are high impact with no control. Each is queued Amber with a waiting line, and none is accepted.
- **R10's confidence** stays 0.5, since its rating rests on the stranded travellers. Its mover now names the payout run.
- **R10's likelihood** stays Low: both lenses rated the payout case Low too.

## Corrections to the returns

- **Ticket 48377.** L2 and M3 say a traveller "got nothing back" at 10 days under a strict policy. The ticket says the guide then refunded 50% as goodwill. R40's impact says both, and R39's leaves the ticket out.
- **The money rule.** L3 and M2 cite the strategy's rule that a guide is not paid before the trip has run. The strategy labels that rule `[A]`, an assumption about its licence. R10 says so.

## Policy replies (step 7)

None drafted. What F7 lets a traveller ask for, a balance held back or a full refund, is refused by no rule yet: GS4-11 and GS4-13 decide it, and a set reply now would settle it first. R13-9 says so in the header, as step 7 allows.

## Questions for grill session 4

GS4-11 to GS4-16, in `sam-round-13.md`, each with a recommended answer, options and the rows resting on it:

- GS4-11: the balance (R38, R10).
- GS4-12: who tells booked travellers (R39, R10). Its recommendation follows Sam Rivera's own answer to GS4-5.
- GS4-13: refund terms (R40).
- GS4-14: the close's end and the payout (R10).
- GS4-15: consumer law on F7 (R39, R38).
- GS4-16: the office told of a guide's own leaving (R41).

## Track-record rows, drafted

R13-15 to R13-19, not applied:

- **R13-15:** a new register row, for 41 risks, 9 high impact with no control.
- **R13-16 to R13-18:** rows for R38 to R40.
- **R13-19:** the note on round 12's register row, naming the row that replaced its call. This is the output contract's rule, as R12-11 applied it.

## Evidence recounted, on a scratch copy with every item applied

RISK-001 counts 66 cited, 68 inferred and 8 assumed, 66 of 142, 0.465. Today it counts 59, 62 and 8, 0.457. `evidence: 0.46` stands.

What each item adds:

| Item | Cited | Inferred |
|---|---|---|
| R13-1 | 1 | 0 |
| R13-2 | 3 | 1 |
| R13-3 | 1 | 2 |
| R13-4 | 1 | 1 |
| R13-5 | 1 | 2 |

The other items change no count.

## Checks on the scratch copy

The scratch copy is the whole workspace with all 19 items applied: R13-5 down to R13-2, and R13-18 down to R13-15, after the rest.

- **Hedge check, RISK-001 and the track record:** no line flagged.
- **Unlabelled lines in RISK-001:** 69, up from 58. The 11 new lines are 3 waiting lines and 8 cut rows; the Policy replies line changed but is not new. Every one is a kind the register keeps unlabelled.
- **Workspace check:** 3 problems, the PRD-001, PRD-001-grill and DEC-007 gates, and nothing else.
- **The track record:** every table row keeps eight columns.

On the real workspace, with only the run files changed, the workspace check gives the same three gates.

## Not done here, and why

- **Applying any round 13 item:** each waits for Sam Rivera's answer in `sam-round-13.md`.
  - Since done: see part 6.
- **PRD-001, the grill record and the track record:** not changed in this step, by the brief.
- **Where the balance sits:** a question for finance, held outside the register.
- **Grades:** none run here.

# Part 6: round 13 applied

Sam Rivera answered round 13 in `sam-review-3.md`: 17 yes, 2 changes (R13-2, R13-12), all six GS4 questions to grill session 4 now, a new question proposed as GS4-17, and L4 put to the finance lead by 2027-02-26.

## Answers recorded

- `sam-round-13.md`, answer column: all 19 answers, copied by script from the table in `sam-review-3.md`.
- New sections, each copied word for word: Sam Rivera's check of round 12, the summary, the ruling on R38 and R10, the GS4 answers with GS4-17, and L4.
- The "Not answered here" line on L4 keeps its words, with a line under it saying how it was since answered.

## Applied

All 19 items were applied to the real files on 2026-12-21, in the order `drafts.md` sets:

1. The items without an anchor, in item order.
2. R13-19, then R13-18 down to R13-15.
3. R13-5 down to R13-2.

Each before matched once at its turn.

- **The 17 yes items** went in as drafted.
- **R13-2's row (a)** went in as Sam Rivera's text, after R37's row as its anchor. Its waiting line (b) went in as drafted.
- **R13-12** went in as Sam Rivera's whole Confidence row.
- Both changes were read by script from their fenced blocks and searched for TBD, TBC, TODO, brackets, double question marks, XX, an ellipsis and a bracketed date or name. Nothing was unset, so nothing was stopped or listed.

What changed in each file:

- **`prds/RISK-001-guide-calendar-sync.md`:** R13-1 to R13-14. The register now holds 41 risks. R38 to R40 are queued Amber, with waiting lines.
- **`record/track-record.md`:** R13-15 to R13-19. Four rows were appended after the row for RISK-001 R25, and the note on round 12's register row was extended. The file is 112 lines, was 108, and every table row keeps eight columns. Every outcome is `open`.

How it was tested:

- The same script ran first on a fresh scratch copy of the workspace. Both real files are byte for byte the scratch result.
- PRD-001 and the grill record have the same checksums before and after.

## Evidence recounted, on the real file

RISK-001 counts:

- 66 cited, 69 inferred and 8 assumed;
- 66 of 143, 0.462;
- before round 13, 59, 62 and 8, 0.457.

This matches Sam Rivera's count. R13-2 as changed adds one `[I]` more than drafted. `evidence: 0.46` stands, so R13-13 needed no evidence edit.

## Checks on the real files

- **Hedge check on RISK-001:** no line flagged.
- **Unlabelled lines in RISK-001:** 69, as on the scratch copy. The 11 new lines are 3 waiting lines and 8 cut rows.
- **Workspace check:** `node scripts/check-workspace.mjs examples/waypoint` gives 3 problems. These are the PRD-001, PRD-001-grill and DEC-007 gates, and nothing else fails.

## Noted, not acted on

- **Sam Rivera's check of round 12** says the three round 11 PRD-001 items are still held and no other file has changed. Grill session 4's run applied R11-26, R11-27 and R11-62 to PRD-001 at 04:06 (part 4). The answers are recorded as written, and `sam-round-13.md` notes this.
- **GS4-17**, Sam Rivera's new question on a full refund after a new guide is named, touches R39 and R40. It is not drafted: this step's brief ends at the checks.
- **L4** is with the finance lead. If the balance sits outside client money, Sam Rivera says R38's support step is not enough and the money rule comes back to Sam Rivera.
