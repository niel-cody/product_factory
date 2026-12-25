---
id: RUN-2026-12-22-13-audit
type: run
title: Audit of the MOD-001 drafts, RUN-2026-12-22-13
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-13-review, RUN-2026-12-22-13-round-1, RUN-2026-12-22-13-drafts, MOD-001, PRD-001, PRD-001-grill, RUN-2026-12-22-12-grade, DEC-048, DEC-049, DEC-050, DEC-051, DEC-052, DEC-053, DEC-054]
sources: [factory/runs/RUN-2026-12-22-13/sam-review.md, models/MOD-001-departure-availability.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, factory/runs/RUN-2026-12-22-12/grader.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-030-count-every-late-checkout.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, decisions/DEC-049-two-guides-one-closure-each-count.md, decisions/DEC-053-reopened-hold-can-be-paid.md]
updated: 2026-12-22
graded: none
light: green
---

# Audit of the MOD-001 drafts, RUN-2026-12-22-13

The doer's self-audit, as `standards/output-contract.md` sets it out, on MOD-001 with the drafts in `drafts.md` applied to copies. Nothing in the real MOD-001 or the track record was changed.

## What was read

- `skills/domain-model/SKILL.md` and `references/corrections.md` again, with the lines added from the slips of RUN-2026-12-22-8.
- The grade, `factory/runs/RUN-2026-12-22-12/grader.md`, in full.
- PRD-001 as sessions 5 and 6 left it: rules 2, 3, 4, 6, 11, 14 and 17, Dependencies, Q12, Q13 and D50 to D56; the grill record, sessions 5 and 6; DEC-048 to DEC-054; STORY-010 AC8, E15 and E23; the confidences of the decisions the reconciliation rows apply.
- From RUN-2026-12-22-9: `drafts*.md`, `grill-transcript.md`, `sam-round-*.md` and `sam-review*.md`, where they touch MOD-001. Not its `audit.md`.
- MOD-001 and `record/track-record.md` as they stand, whole.

## The walk

- Every invariant was read against D50 to D56 and the rules they amend. Pairs that share a term, and their verdicts, are in MF-15: 23 new pairs, 4 changes, 2 breaks (R15, R16), the rest holds.
- Each identity was read against every step of its walk on the copy. INV-3: rows 1 to 17 against the identity with D50's clause; row 15 closes by that clause. INV-4: identity B, read while a close holds, against steps 1 to 13 and P1 to P10; at step 11 and P9 to P10 no close holds. INV-5: B, H and L against steps 1 to 22; B is 1 at step 20 and 0 at step 21; L stays 1 at step 17. INV-10: both counts against steps 1 to 21; steps 20 and 21 give two values each, R15 and R16. The INV-3 walk's own identity line gains D50's clause (MF-11).
- INV-1, INV-2, INV-6 and INV-9 hold against D50 to D56 as written; INV-7 and INV-8 share no term with them.

## Checks

- Before, on the real workspace: `node scripts/check-workspace.mjs examples/waypoint` gives 9 problems, all PRD-001 citing DEC-030 and DEC-048 to DEC-054 before their grades, and DEC-030 not graded pass. None is MOD-001's. `--stale`, `--hedges` and `--movers` on MOD-001 list nothing; `--unlabelled` lists 56 lines.
- Copy A, MF-1 to MF-19, TR-1 and TR-2 applied: `node scripts/check-workspace.mjs <copy> --unlabelled <MOD-001> --hedges <MOD-001> --movers <MOD-001> --stale <MOD-001>` gives the same 9 problems and no other; no stale, hedge or mover line; 58 unlabelled lines, each read below.
- Copy B, MF-20 applied too, with DEC-030 and DEC-048 to DEC-054 set to graded pass: the check passes, with the same listings.
- Copy C, MF-20 applied while the decisions stay graded none: 7 more problems, one for each of DEC-048 to DEC-054, which is why MF-20 waits.
- Every before in `drafts.md` was matched exactly once in its real file, and every table on the copy keeps its column count.
- No new line quotes a source in quotation marks. Every backing quote below was matched word for word in the file it names.

## Recounts

- Evidence: before, 226 `[E]`, 65 `[I]` and 7 `[A]`, 0.76. After, 263 `[E]`, 72 `[I]` and 7 `[A]`, 0.77. MF-1 sets `evidence: 0.77` and MF-19's change log line says so.
- Items: rules 1 to 17 (17), rows of who may change it (11), D1 to D56 (56), DEC-002-C1 to C9 and criterion 4 (10), DEC-020 calls 2 to 36 (35): 129, so 1290 pairs.
- Pairs: counting the items in each Against cell gives 234 for the model as it stands, the figure its header gives. After: 257 listed, each once, 1033 left out.

## Caps and movers

| Row | Figure now | Drafted | Cap named |
|---|---|---|---|
| R2 | 0.5 | 0.4, with a raise | DEC-030 (0.4); beyond the grade's list, Part 2 of `sam-round-1.md` |
| R3 | 0.5 | 0.4 | DEC-018 (0.4), DEC-024 (0.4) |
| R4 | 0.6 | 0.4, with a mover | DEC-025 (0.4); beyond the grade's list, as R2 |
| R5 | 0.55 | 0.5, with a mover | DEC-008 (0.5) |
| R6 | 0.6 | 0.4 | DEC-003 (0.4), DEC-028 (0.4) |
| R7 | 0.6 | 0.5 | DEC-012 (0.5), DEC-019 (0.5) |
| R8 | 0.6 | 0.5 | DEC-023 (0.5) |
| R9 | 0.6 | 0.5 | DEC-008 (0.5) |
| R10 | 0.5 | 0.5, mover turned round | DEC-048 (0.5) |
| R11 | 0.5 | 0.4, with a mover | DEC-049 (0.4), as Sam Rivera asked in `sam-review-2.md` of RUN-2026-12-22-9 |
| R12 | 0.4 | 0.4, with a mover | DEC-041 (0.4) |
| R13 | 0.4 | 0.4, with a mover | DEC-053 (0.4), DEC-024 (0.4) |
| R15 | new | 0.5 | DEC-048 (0.5), DEC-032 (0.5) |
| R16 | new | 0.4 | DEC-051 (0.4) |

Each mover lowers the figure, or raises it no higher than its cap allows. The track record notes on R1, R4 and R8 now say "the call", and R3's "the call, adapted"; no call, confidence or check date changes.

## Backing words

Each key is quoted from the file named, word for word.

| Key | File | Backing words |
|---|---|---|
| P-D50 | `prds/PRD-001-guide-calendar-sync.md` | "When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works." |
| P-D51 | `prds/PRD-001-guide-calendar-sync.md` | "A closure made by two pilot guides' busy times joins the first count of each guide whose time closed it, and carries one mark, so one guide's firm time marks it for both." |
| P-D52 | `prds/PRD-001-guide-calendar-sync.md` | "Naming a guide already on a departure in a leaver's place does not lift rule 11's close; the office names another guide, or cancels." |
| P-D53 | `prds/PRD-001-guide-calendar-sync.md` | "When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does." |
| P-D54 | `prds/PRD-001-guide-calendar-sync.md` | "A checkout already started when the office's switch to close (D53) closes a departure completes, and its booking is a clash under rule 4" |
| P-D55 | `prds/PRD-001-guide-calendar-sync.md` | "A seat held before a close whose 48 hours have not run out when its departure opens again can be paid for, as a new booking on an open departure" |
| P-D56 | `prds/PRD-001-guide-calendar-sync.md` | "and marks the held seat as told, as it does a booking (D44)" |
| P-r4 | `prds/PRD-001-guide-calendar-sync.md` | "A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes" |
| P-r11 | `prds/PRD-001-guide-calendar-sync.md` | "whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure" |
| P-r17 | `prds/PRD-001-guide-calendar-sync.md` | "gets the same seven days, from being told or from paying, whichever comes later" |
| P-Q13 | `prds/PRD-001-guide-calendar-sync.md` | "this row's answer is D55's check, and a no reverses it" |
| P-r6 | `prds/PRD-001-guide-calendar-sync.md` | "While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again." |
| P-r14a | `prds/PRD-001-guide-calendar-sync.md` | "one each time a departure open to new bookings closes because a busy time now overlaps it" |
| P-r14c | `prds/PRD-001-guide-calendar-sync.md` | "When a read that works finds the last busy time holding a closure gone from the feed or shown free" |
| P-r14e | `prds/PRD-001-guide-calendar-sync.md` | "nor one that ends when an edit to its departure lifts its close (rule 2)" |
| P-D33w | `prds/PRD-001-guide-calendar-sync.md` | "an edit ends the closure because the departure moved, while the tentative time stays in the feed, still tentative" |
| P-D33w2 | `prds/PRD-001-guide-calendar-sync.md` | "Rule 14 already leaves uncounted every closure that ends for a reason other than the time going" |
| GR-5a | `prds/PRD-001-grill.md` | "a departure D50 keeps closed opens at the first read that works, if that read finds the busy time clear of it" |
| GR-5b | `prds/PRD-001-grill.md` | "a switch to close while a feed cannot be read closes against the busy times already held, as D53 says, and D50 does not reach it, since a switch lifts nothing" |
| GR-5c | `prds/PRD-001-grill.md` | "D51's one mark is the mark rule 14 already keeps (D31), so nothing new is stored" |
| GR-6a | `prds/PRD-001-grill.md` | "D55 stores nothing new" |
| GR-6b | `prds/PRD-001-grill.md` | "D56's told mark on a held seat is new stored data" |
| S10-E23 | `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md` | "Closed at once, before any read." |
| S10-AC8 | `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md` | "closes it "at once"" |

## Every label the drafts add

One row per label, in the order they fall in `drafts.md`. The claim is the end of the clause the label closes. `[E]` rows name the backing keys above; `[I]` rows give the reasoning. Labels the drafts carry over unchanged are not repeated. The 7 `[A]` labels are unchanged.

| # | Item | Label | Claim, end of clause | Backing or reasoning |
|---|---|---|---|---|
| 1 | MF-4 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …while the feed cannot be read, the lift waits until a read works (D50) | P-D50 |
| 2 | MF-11 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …a held busy time overlaps the departure closes it at once, as an edit does (rule 3, D53) / yes | P-D53 |
| 3 | MF-11 | `[E: prds/PRD-001-grill.md]` | …against the busy times already held, and D50 does not reach it, since a switch lifts nothing / yes | GR-5b |
| 4 | MF-11 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …hold under D53, which settled R14: the switch closes at once, against the busy times already held | P-D53 |
| 5 | MF-11 | `[E: prds/PRD-001-grill.md]` | …times already held [E: prds/PRD-001-guide-calendar-sync.md], whether or not the feed can be read | GR-5b |
| 6 | MF-11 | `[E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md]` | …can be read [E: prds/PRD-001-grill.md]. STORY-010 AC8 and E23 now say the switch closes at once | S10-AC8, S10-E23 |
| 7 | MF-12 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …[I]. D55 settled R13, at low (0.4), with PRD-001 Q13's answer as its check, and a no reverses it | P-D55, P-Q13 |
| 8 | MF-12 | `[I]` | …step 11 would then read 5 sold, with the seat held to Sat 10:00 | Arithmetic of step 11 if Q13's answer reverses D55. |
| 9 | MF-12 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …closes the departure completes, and its booking is a clash like any other (rules 3 and 4, D53, D54) | P-D54, P-r4 |
| 10 | MF-12 | `[I]` | …D54) [E: prds/PRD-001-guide-calendar-sync.md]. So 2 sold while the close holds <= 2 started at it | Arithmetic of step 13. |
| 11 | MF-12 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …week to cancel runs from being told or paying, whichever is later (rules 4, 11 and 17; D55, D56) | P-r11, P-D56, P-r17 |
| 12 | MF-13 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …/ 0 / 0 / 1 / no / no: a guide already named is not another guide in A's place (rule 11, D52) / yes | P-D52 |
| 13 | MF-13 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …close of a busy time held from a feed that cannot be read until a read works (rule 2, D50) / yes | P-D50 |
| 14 | MF-13 | `[E: prds/PRD-001-grill.md]` | …/ yes: the first read that works opens it, as it finds the busy time clear (rules 2 and 6) / yes | GR-5a |
| 15 | MF-13 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …held over it / 1 / 0 / 0 / no / no: at once, against the busy time already held (rule 3, D53) / yes | P-D53 |
| 16 | MF-13 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …guide in A's place, so naming B lifts nothing, and the office names another guide or cancels (D52) | P-D52 |
| 17 | MF-13 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …while the feed cannot be read, the close stays until a read works (D50) | P-D50 |
| 18 | MF-13 | `[E: prds/PRD-001-grill.md]` | …and the first read that works opens the departure if it finds the busy time clear of it | GR-5a |
| 19 | MF-13 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …settled R10. Step 22: a switch from keep open to close over a held busy time closes at once (D53) | P-D53 |
| 20 | MF-14 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …count of each guide whose time closed it, with one mark, so E's firm time marks it for B (D51) | P-D51 |
| 21 | MF-14 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …it gone from the feed or shown free, and ends one uncounted when an edit lifts its close (D33) | P-r14c, P-r14e |
| 22 | MF-14 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …close (D33) [E: prds/PRD-001-guide-calendar-sync.md]. Under D50 the edit does not lift the close | P-D50 |
| 23 | MF-14 | `[E: prds/PRD-001-grill.md]` | …D1, as the first read that works opens a departure D50 kept closed if it finds the busy time clear | GR-5a |
| 24 | MF-14 | `[I]` | …one, so A's second count is 3 if it ends as an edit's lift and 4 if as a read's end with no mark | Arithmetic of INV-10 step 20 under each end, and that T9 is still in the feed, from the step itself. |
| 25 | MF-14 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …a closure each time a departure open to new bookings closes because a busy time now overlaps it | P-r14a |
| 26 | MF-14 | `[I]` | …E's first count is 2 if so and 1 if not, and E's second count 1 or 0 when T10 goes unmarked | Arithmetic of INV-10 step 21 under each reading. |
| 27 | MF-15 | `[E: prds/PRD-001-grill.md]` | …already keeps (D31), D55 stores nothing new, and D56's told mark on a held seat is new stored data | GR-5c, GR-6a, GR-6b |
| 28 | MF-15 | `[I]` | …sets that mark, with the date, and no feed gives it, so what INV-1 keeps from a feed is unchanged | The office sets the told mark; no feed gives it, so rule 1 and INV-1 are untouched. |
| 29 | MF-15 | `[I]` | …[E: prds/PRD-001-guide-calendar-sync.md]; D50 changes what an edit lifts, not the span it gives | D50 changes what an edit lifts; the span is rule 2's, unchanged. |
| 30 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …busy time held from a feed that cannot be read leaves the departure closed until a read works (D50) | P-D50 |
| 31 | MF-15 | `[I]` | …[E: prds/PRD-001-guide-calendar-sync.md], so the identity's if and only if gains D50's exception | Reading: D50 makes a case where the identity's only if fails. |
| 32 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …/ walk row 15: nothing a broken feed blocked reopens until a read works, an edit included (D50) | P-r6, P-D50 |
| 33 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …to close while a held busy time overlaps the departure closes it at once, as an edit does (D53) | P-D53 |
| 34 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …prds/PRD-001-guide-calendar-sync.md]; so does one started when the office's switch closes it (D54) | P-D54 |
| 35 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …seat held before the close can be paid for once the departure opens again within its 48 hours (D55) | P-D55 |
| 36 | MF-15 | `[I]` | …holds [I]. While D50 keeps a close after an edit, no new checkout starts, so B holds there too | Reading: a close held by D50 refuses new checkouts like any close. |
| 37 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …already on the departure lifts nothing (D52), so the leaving close and identity B stay as they are | P-D52 |
| 38 | MF-15 | `[I]` | …sum stays 6, a balance moves money and no seat, and a cancelled departure leaves the model (Edges) | Arithmetic of P9 and P10, with J's week from 16:00. |
| 39 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …settled by D25. Walk step 22: a switch to close over the held busy time gives B = 1 at once (D53) | P-D53 |
| 40 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …edit clear of a busy time held from a feed that cannot be read keeps B = 1 until a read works (D50) | P-D50 |
| 41 | MF-15 | `[E: prds/PRD-001-grill.md]` | …works (D50) [E: prds/PRD-001-guide-calendar-sync.md], and the first read that works gives B = 0 | GR-5a |
| 42 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …in A's place leaves L = 1, as a guide already named is not another guide in A's place (D52) | P-D52 |
| 43 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …keeps closed a departure an edit moves clear of a busy time held from a feed that cannot be read | P-D50 |
| 44 | MF-15 | `[I]` | …[E: prds/PRD-001-guide-calendar-sync.md]; that adds a close, not a reopen, so INV-6 holds under it | Reading: D50 adds a close and reopens nothing, so INV-6 is not touched. |
| 45 | MF-15 | `[I]` | …and D50 keeps a departure closed against its busy times after an edit | Reading: D50 keeps the close the last good read's busy time made. |
| 46 | MF-15 | `[I]` | …finds T9 neither gone nor free, so neither of rule 14's ends names it; A's second count is 3 or 4 | Silence: rule 14 names neither end for this case. |
| 47 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …the closure joins each one's first count, with one mark, so E's firm time marks it for B (D51) | P-D51 |
| 48 | MF-15 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …switch to close closes a departure a tentative time already overlapped while it was kept open (D53) | P-D53 |
| 49 | MF-15 | `[I]` | …time now overlaps it, and does not say whether a switch's close is one; E's first count is 1 or 2 | Silence: rule 14 does not say whether a switch's close is a closure. |
| 50 | MF-17 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …feed, and rule 14 leaves uncounted every closure that ends for a reason other than the time going | P-D33w, P-D33w2 |
| 51 | MF-17 | `[I]` | …reason other than the time going [E: prds/PRD-001-guide-calendar-sync.md]; D50 only delays the lift | R15's recommendation. |
| 52 | MF-17 | `[I]` | …it, as D26 counts a closure, and a tentative time that comes to nothing still closed it for nothing | R16's recommendation. |
| 53 | MF-18 | `[E: prds/PRD-001-guide-calendar-sync.md]` | …D53), R11 and R12 needed a decision only (D51, D52), and R13 added lines to rules 4 and 11 (D55) | P-D50, P-D53, P-D55 |

## Unlabelled lines, read one by one

The 56 lines the real MOD-001 lists were read in RUN-2026-12-22-8 and are unchanged in kind. On the copy, the lines the drafts change or add:

| Line | What it is | Verdict |
|---|---|---|
| Modelled, Links, Pairs, Result | Header lines, changed by MF-1 and MF-2 | A record of the run, not a claim about guides, travellers or the product |
| INV-4 identity line | The walk's identity, read while a close holds | Lead-in; the bullets under the table carry the labels |
| INV-4 step 13, P9, P10 | New walk rows | Arithmetic; the bullet for step 13 and the line under the person-changes table carry the labels |
| INV-10 steps 20 and 21 | New walk rows, each undecided | Arithmetic; the lines under the table label each `[I]` and name R15 and R16 |
| Baseline | Output contract | Names what was read |

INV-5 steps 17 and 20 and INV-10 step 17 were unlabelled while undecided; each now ends `yes` with its source.

## Lines changed

Every line the drafts change, with its reason, is in `drafts.md` under the item's id, before and after in full. By item, the lines of the real MOD-001 each touches:

| Item | Lines of MOD-001 | Reason in one line |
|---|---|---|
| MF-1 | 10, 25 | Frontmatter evidence, and the Links line: DEC-048 to DEC-054 wait |
| MF-2 | 20, 22, 26, 27, 28 | Header: PRD-001 as sessions 5 and 6 left it, links, walks, pairs and result |
| MF-3 | 40, 44, 47, 54, 57, 58, 60, 61, 62 | Terms: R10 to R14 settled, the switch, the reopened hold, R15 and R16 |
| MF-4 | 66, 68, 69 | Things that change together: the switch, D50 and the told held seat |
| MF-5 | 87 to 89 | INV-3, changed: the switch closes at once, and D50's exception |
| MF-6 | 93 to 96 | INV-4, changed: the switch's close, and a held seat paid once the departure opens again |
| MF-7 | 101 to 102 | INV-5, changed: B judged at a switch, D50's wait, and D52's other guide |
| MF-8 | 130 | INV-10, source: D51 |
| MF-9 | 144, 146, 147, 151, 152 | Events: the naming, the switch, the edit, the hold and a cancel after a leaving |
| MF-10 | 162, 163, 168, 170 | Edges: the switch's checkout, the reopened hold, the week and the booking records |
| MF-11 | 198, 216, 217, 220 | Walk INV-3: rows 15 and 16 settled, row 17 for a switch while the feed is broken |
| MF-12 | 224, 238, 239, 246, 247, 261, 265, 267 | Walk INV-4: step 11 settled, the switch's close, and a held seat paid after a naming |
| MF-13 | 291, 294, 299, 301 | Walk INV-5: steps 17 and 20 settled; step 21 opens at the read, step 22 switches |
| MF-14 | 361, 363, 370, 372 | Walk INV-10: step 17 settled; steps 20 and 21 raise R15 and R16 |
| MF-15 | 376, 385, 386, 389, 390, 392, 393, 394, 395, 399, 400, 402, 404, 411, 412, 425, 431, 433 | Contradiction check: D50 to D56, five breaks settled, two new |
| MF-16 | 441, 442, 443, 444, 445, 446, 447, 448, 449, 450, 451, 452 | Reconciliation: caps and movers, R13 settled by D55 |
| MF-17 | 453, 455 | Reconciliation: R15 and R16 appended, and the note under the table |
| MF-18 | 461, 462, 464 | Output contract: baseline, trade-off and check dates |
| MF-19 | 478 | Change log: the full walk |
| TR-1 | `record/track-record.md`, 4 rows | Track record: R1, R3, R4 and R8 notes say the call |
| TR-2 | `record/track-record.md`, 1 row | Track record: rows for R15 and R16 |
| MF-20 | 8, a line MF-1 or MF-19 writes, a line MF-1 or MF-19 writes | After their grades: links to DEC-048 to DEC-054 |

## Slips caught before the drafts went to Sam Rivera

SKILL.md step 8 says to log each slip in `skills/domain-model/references/corrections.md`. That file is outside `examples/waypoint`, which this run may not change, so the slips are listed here for the coordinator to add.

- The first contradiction rows listed INV-4 with D55 and D56 twice, and INV-10 with D51 and rule 3 twice. Check: count each invariant and item pair once before the pair total.
- The first INV-10 step 20 was dated Mon 10 May 2027, before the pilot starts on 12 May. Check: date each new walk step inside the walk's own window.
- The first Links line said DEC-048 to DEC-054 had passed their grade, and missed that DEC-030 is back at graded none. Check: read each linked decision's `graded` before a line says it passed.
- One label first cited PRD-001 for a reopen that only the grill record's session 5 lens walk states. Check: each `[E]` names the file that says that clause.
- The INV-3 walk's own identity line was first left without D50's clause while INV-3 gained it. Check: when an identity changes, change the walk's copy of it too.
- R2 and R4 sat above the decisions that settled them, and the grade did not list them. Check: read every recommendation figure against its decision, not only those a grade lists.

## Apply, after Sam Rivera's answers

Sam Rivera answered in `sam-review.md`: 18 yes, 0 no and 4 changes (MF-16, MF-17, MF-19 and MF-20's last edit). R2 and R4 capped at 0.4. MF-20 waits for the grades. R15: A. R16: A. Part 3: each stays as listed. The answers are recorded word for word in `sam-round-1.md`.

- **Befores.** Before any write, each before of MF-1 to MF-19, TR-1 and TR-2 was read from `drafts.md` and matched exactly once in its real file, and TR-2's before was still the last row of the track record. The edits were applied in order, each matched once again as it went.
- **Sam Rivera's changes.** Applied in Sam Rivera's words, each old text matched once in the drafted after: MF-16 edit 12 (R13's mover names DEC-053 and DEC-024), MF-17 edit 1 (R15's cap names DEC-023 too; R16's names DEC-029 above it) and MF-19 edit 1 (R2 to R9, and the changes named).
- **R2 and R4.** The caps were already exact edits in the drafts, MF-16 edits 1 and 3, and Sam Rivera's answer keeps both drafts at low (0.4), so both are applied. No short round is needed.
- **R15 and R16.** Each row's decision cell now holds Sam Rivera's answer, A, from `sam-review.md`, and says it waits on PRD-001's grill session 7. Status stays open. A change log line records it, after MF-19's line. The answers are written without quotation marks, because each row cites PRD-001 and the quote check would read them against PRD-001.
- **MF-20.** Not applied. Its edit 3, as Sam Rivera changed it, still matches MF-19's line once, but it adds its line straight after MF-19's, so above the answers line. At its apply the new line should go last; that is a placement, not a change of words.
- **Checks after the apply, on the real workspace.** `node scripts/check-workspace.mjs examples/waypoint --unlabelled <MOD-001> --hedges <MOD-001> --movers <MOD-001> --stale <MOD-001>`: the same 9 problems as before, all PRD-001 citing DEC-030 and DEC-048 to DEC-054 before their grades and DEC-030 itself, none MOD-001's; no stale, hedge or mover line; 58 unlabelled lines, as on copy A. `--stale`, `--hedges` and `--movers` on the track record list nothing. The real MOD-001 and track record match the tested copy byte for byte.
- **Recount.** 263 `[E]`, 72 `[I]` and 7 `[A]`, 0.77, as `evidence` says; 257 pairs listed, each once. Sam Rivera counted 5 assumed: two of the check's 7 `[A]` are in fenced lines (the INV-4 source line and the INV-9 identity line), as logged in RUN-2026-12-22-8. The share is 0.77 either way.
- **For the coordinator.** The six slips above go to `skills/domain-model/references/corrections.md`. Sam Rivera notes that RUN-2026-12-22-14's rework may change DEC-030's figure; R2's cap names DEC-030 and moves with it. Grill session 7 should show R15's and R16's floor word for word and quote Sam Rivera's answers from `sam-review.md`.
- Nothing was committed or pushed. MF-20 waits for DEC-048 to DEC-054's grades and DEC-030's re-grade.
