---
id: RUN-2026-12-22-8-review
type: run
title: Sam Rivera's answers on MOD-001 walked again, MD-1 to R14
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-8-round-1, RUN-2026-12-22-8-drafts, MOD-001, PRD-001, PRD-001-grill, RISK-001, DEC-004, DEC-018, DEC-023, DEC-029, DEC-041]
sources: [factory/runs/RUN-2026-12-22-8/sam-round-1.md, factory/runs/RUN-2026-12-22-8/drafts.md, models/MOD-001-departure-availability.md, record/track-record.md, context/glossary.md, prds/PRD-001-guide-calendar-sync.md, prds/RISK-001-guide-calendar-sync.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, decisions/DEC-004-undecided-departures-close.md, decisions/DEC-018-guide-closes-by-hand.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md, factory/runs/RUN-2026-12-21-11/sam-review-2.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on MOD-001 walked again, MD-1 to R14

I read `sam-round-1.md`, every item in `drafts.md`, and the whole of MOD-001 with every item applied on a copy. My answers to part 1: 18 yes, 0 no and 5 changes. The changes are MD-3, MD-8, MD-19, MD-21 and RT-1. To part 2: R10, R11, R12 and R14 go to grill session 5 as my answers below; R13 stays open under PRD-001 Q13. To part 3: yes.

## How I checked

- **Each before matches once.** All 100 befores match their real file exactly once: 90 in MOD-001 and 10 in the track record.
- **The whole set on a copy.** Applied in order, no edit clashes with another. The workspace check passes with `--stale`, `--hedges` and `--movers` on MOD-001 and `--hedges` on the track record.
- **Share and pairs.** I recounted MOD-001 with every item applied: 226 cited, 65 inferred and 5 assumed, 0.76, as MD-1 says. The contradiction check has 55 rows and 234 pairs, as MD-2 and MD-18 say.
- **My changes too.** With my five changes applied on the same copy, the counts stay at 226, 65 and 5, so MD-1's 0.76 stands. The same checks pass.
- **Where I looked hardest.** INV-5's identity and its 20 steps, INV-10's identity and its 19 steps, and every contradiction row, with each step number it cites read against its walk.

## Part 1: MD-1 to MD-21, RT-1 and RT-2

| Item | My answer | Why |
|---|---|---|
| MD-1 | Yes | Links skip DEC-033, as part 3 says |
| MD-2 | Yes | |
| MD-3 | Change | Edit 5: the Block row says it quotes the glossary, but drops my semicolon from R8-3 |
| MD-4 to MD-7 | Yes | |
| MD-8 | Change | INV-5's identity: two words clash with its own walk |
| MD-9 to MD-18 | Yes | |
| MD-19 | Change | Two recommendation figures rest on decisions held lower |
| MD-20 | Yes | |
| MD-21 | Change | "six added" should be five, and the line must name my changes |
| RT-1 | Change | Three notes hide that the answer went against the call, and one leaves out what the answer added |
| RT-2 | Yes | Each row's confidence is the break-is-real figure from its reconciliation row |

### MD-3, edit 5 of 13: the Block row

The glossary's Block row reads "marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed". The semicolon is mine, from R8-3 in `factory/runs/RUN-2026-12-21-11/sam-review-2.md`. Without it, "or closed by a busy time" reads as a third person who marks by hand. A row that says it quotes the glossary must quote it word for word.

Before, as drafted, matched once in MOD-001:

```text
| Block | The glossary: a date or time a guide marks as unavailable in the guide calendar [E: context/glossary.md]. PRD-001 rule 7 and Scope (Remove a feed) use "its blocks" for the closes a feed's busy times make, and Scope (When a feed breaks) says those busy times stay blocked [E: prds/PRD-001-guide-calendar-sync.md] | glossary; rule 7; Scope | One word, two meanings: a guide's own mark, and a feed's close. R1 |
```

After, in place of the drafted after:

```text
| Block | The glossary: "A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route." [E: context/glossary.md] | glossary; rule 7; Scope; D29 | none: two senses, each lifted by its own route (D29), which settled R1 |
```

### MD-8, edit 1 of 1: INV-5's identity

Two parts of the drafted identity clash with the walk under it.

- "L = 1 from a guide's leaving while the departure still names that guide". In step 16 the office takes A off, so the departure no longer names A, and L stays 1. "While" says it drops to 0.
- "B = held busy times whose closes are in force". In step 14 a removed feed's busy times are gone, but their closes stay in force until the next refresh. "Held" says they lift at once.

Before, as drafted, matched once in MOD-001:

```text
Identity: open if and only if B + H + L = 0, where B = busy times whose closes are in force (rules 2, 3, 5, 6; after a feed is removed or a tie moved, its closes stay in force until the next refresh: Scope, DEC-020 call 32), H = 1 if closed by hand (Scope; rule 13), L = 1 if it still names a guide who has left (rule 11).
Source: PRD-001 rules 2, 3, 5, 6, 7, 11, 12, 13; DEC-020 calls 2, 9, 15, 18, 33.
```

After, in place of the drafted after:

```text
Identity: open if and only if B + H + L = 0, where B = busy times whose closes are in force, judged at each read that works and at once on an edit to the departure (rules 2, 3, 5, 6; D20, D25; after a feed is removed or a tie moved, its closes stay in force until the next refresh: Scope, DEC-020 call 32), H = 1 if closed by hand, until reopened by its own route (Scope; rule 13), L = 1 from a guide's leaving, on a departure that names that guide when the leaving is recorded, until the office names another guide in that guide's place; taking the leaver off does not lift it, nor does a naming rule 15 refuses (rules 11, 15; D41).
Source: PRD-001 rules 2, 3, 5, 6, 7, 11, 12, 13, 15; D20, D25, D41; DEC-020 calls 2, 9, 15, 32, 33.
```

Step 11, where naming C applies C's busy time at once, holds against STORY-013 AC5. DEC-020 call 33 still holds.

### MD-19, edit 1 of 2: R12 and R14

House form caps a figure at the decision whose reason it applies. R12's recommendation applies DEC-041's safety reason, and DEC-041 is held at low (0.4). R14's applies D20's reason for an edit, and DEC-023 is held at medium (0.5). Both rows show 0.6.

Keep edit 1's before, the R9 row. In its after, keep the R9, R10, R11 and R13 rows as drafted, and use these two rows in place of the drafted R12 and R14 rows:

```text
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | open | none yet | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: low (0.4), no higher than DEC-041 (0.4), whose safety reason it applies |
```

```text
| R14 | break | INV-3 against rule 3 and row 3: the office sets close while a held busy time overlaps a departure kept open | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit; gives up STORY-010 AC8's next read, which changes. B: at the next read, as STORY-010 AC8 reads; gives up the seats that sell in between (INV-3 row 16: 1 seat). C: at once, and the office is told it closed; gives up new words on a screen | A: the busy time is already held, so nothing new is read, D20's reason for an edit [I]; cost: STORY-010 AC8 and E15 gain a line | open | none yet | Sam Rivera | 2027-02-26 | real: medium (0.6); recommendation holds: medium (0.5), no higher than DEC-023 (0.5), whose reason for an edit it applies, and lower if the engineering estimate (Q3) makes judging on a choice costly |
```

Edit 2 of 2 is a yes.

### MD-21, edit 1 of 1: the change log line

MD-3 adds five terms, not six: closure, closure mark, leaving close, office's list and departure edit. My changes went in on my change, not my yes, so the line must say so.

Before, as drafted, matched once in MOD-001:

```text
- 2026-12-22 · Change log: the line of 2026-12-21 from PRD-001's grill session 4 reads as applied, on Sam Rivera's yes to S4-45; RUN-2026-12-22-3, from the sweep after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes. Evidence still 0.69.
```

After, in place of the drafted after:

```text
- 2026-12-22 · Change log: the line of 2026-12-21 from PRD-001's grill session 4 reads as applied, on Sam Rivera's yes to S4-45; RUN-2026-12-22-3, from the sweep after the grades in RUN-2026-12-22-1 and RUN-2026-12-22-2, on Sam Rivera's yes. Evidence still 0.69.
- 2026-12-22 · Walked again in RUN-2026-12-22-8 against PRD-001 as grill sessions 2 to 4 left it: the header names PRD-001 at approved of 2026-12-22; links gain DEC-020 to DEC-032, DEC-034 to DEC-047 and RISK-001; terms settled and five added; INV-1, INV-3, INV-4, INV-5, INV-6 and INV-10 changed, each with its reason; the walks of INV-2 to INV-5 and INV-10 redone; events and edges widened; the contradiction check redone over 122 items; R10 to R14 raised for Sam Rivera; on Sam Rivera's yes, and on Sam Rivera's changes to MD-3, MD-8, MD-19 and MD-21, applied in Sam Rivera's words. Evidence from 0.69 to 0.76.
```

### RT-1: notes on R2, R5, R6 and R7

The track record shows how each call fared. R9's note says it was settled against the call. R2, R5 and R7 were too: R2's call kept D6's count as support's record, and B counts every late checkout; R5's call was A and the answer was B in effect; R7's call was no PRD change, and rule 1 changed. R6's call was A, and C adds telling the office. Each call, confidence and check date stays as called; only the notes change. Edits 1, 2, 5, 8 and 9 are a yes.

Edit 3 of 9, R5. Before as drafted; after, in place of the drafted after:

```text
| 2026-12-20 | domain-model | MOD-001 R5 | Break: a tentative time firmed up, made tentative again, then gone moves the second count differently by trigger and by name; recommend A, count it per rule 14's trigger, no PRD change | medium (0.6) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled against the call by PRD-001 D27 and D32, resting on D31 (`decisions/DEC-032-one-mark-on-each-closure.md`), G27 and G32 in RUN-2026-12-20-25 |
```

Edit 4 of 9, R6. Before as drafted; after, in place of the drafted after:

```text
| 2026-12-20 | domain-model | MOD-001 R6 | Break: keep open set while a busy time holds a departure closed; recommend A, the mark is kept and applies once the busy time clears | high (0.7) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled by PRD-001 D25 (`decisions/DEC-028-keep-open-kept-and-office-told.md`), the call with the office told as well, G25 in RUN-2026-12-20-25 |
```

Edit 6 of 9, R2. Before as drafted; after, in place of the drafted after:

```text
| 2026-12-20 | domain-model | MOD-001 R2 | Change: clash carries two meanings; recommend a glossary Clash row, D6's count stays support's record | high (0.7) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled against the call by PRD-001 D28 (`decisions/DEC-030-count-every-late-checkout.md`), G28 in RUN-2026-12-20-25 |
```

Edit 7 of 9, R7. Before as drafted; after, in place of the drafted after:

```text
| 2026-12-20 | domain-model | MOD-001 R7 | Change: rule 1's start and end against D11 and D17; recommend recording the reading as a decision, no PRD change | medium (0.5) | 2027-01-08 | open | RUN-2026-12-20-23; queued for Sam Rivera; settled against the call by PRD-001 D24 (`decisions/DEC-027-start-and-end-keep-their-form.md`), G24 in RUN-2026-12-20-25 |
```

## Part 2: R10 to R14

The file shows two figures beside each row: that the break is real, and that the recommendation holds. I give both, and the floor: the lowest figure the answer rests on, which caps it.

| Row | My answer | Break real | Recommendation holds | Floor | Where it goes |
|---|---|---|---|---|---|
| R10 | B: stay closed until a read works, as rule 6 | medium (0.6) | medium (0.5) | rule 6 itself; D3 (DEC-004, 0.5) and D16 (DEC-018, 0.4) give the lean only | grill session 5 |
| R11 | A: the closure joins each pilot guide's first count whose time closed it, with one shared mark | low (0.4), on row 9's wording | medium (0.5) | D26 (DEC-029, 0.5) | grill session 5 |
| R12 | A: no, only a guide not already named lifts it | low (0.4), on row 9's wording | shown medium (0.6); low (0.4) with my MD-19 change | D41 (DEC-041, 0.4) | grill session 5 |
| R13 | A, as I lean in Q13, unless the terms end a hold at its close | medium (0.5) | low (0.4) | Q13 (0.4), which waits on Q2 | stays open |
| R14 | A: at once, against the busy times already held, as D20 | medium (0.6) | shown medium (0.6); medium (0.5) with my MD-19 change | D20 (DEC-023, 0.5) | grill session 5 |

My words for grill session 5. Draft the exact lines in PRD-001 and the stories for my yes; nothing goes in before I read them.

- **R10.** When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works. A wrong close costs less than a wrong open, and a guide already sees the broken-feed notice and can fix the feed. Rule 2 gains this line.
- **R11.** A closure made by two pilot guides' times joins the first count of each guide whose time closed it. It carries one mark, so one guide's firm time marks it for both.
- **R12.** Naming a guide already on the departure in the leaver's place does not lift the close. A group set for two guides must not sell to one (RISK-001 R28). The office names another guide, or cancels.
- **R14.** When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does. STORY-010 AC8 and E15 gain this line.

R11 and R12 change no PRD-001 line, by the output contract; each still needs its own D-entry in session 5.

**R13 stays open.** Owner: Sam Rivera. Needed by 2027-02-26, once the adviser's reading of the terms is in under Q2. It settles with PRD-001 Q13 and should not get a second answer in session 5. My lean stays yes, since the traveller did nothing wrong.

## Part 3

Yes. The hand-close assumption, the light, the unlabelled rows and DEC-033 stay as they are, and the missing `references/corrections.md` goes to the factory. The light stays draft and green in MOD-001 until the grade.
