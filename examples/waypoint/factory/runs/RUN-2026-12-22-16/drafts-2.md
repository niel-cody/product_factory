---
id: RUN-2026-12-22-16-drafts-2
type: run
title: MOD-001 short round, caps name their settling decisions, drafts
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-16-review, MOD-001, DEC-027, DEC-029, DEC-031, DEC-032, DEC-050, DEC-051]
sources: [models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-16/sam-review.md, decisions/DEC-027-start-and-end-keep-their-form.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md, decisions/DEC-051-switch-to-close-applies-at-once.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/sam-review.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 short round, caps name their settling decisions, drafts

Sam Rivera said yes to a short round in `sam-review.md`: R5, R7, R9, R12 and R14 each name the decision that settled it in the cap, and R14's mover gains its raise. No figure moves. Each settling decision is read from the row's own decision cell, and its figure from its Status line: DEC-027, DEC-029, DEC-031 and DEC-032 at medium (0.5), DEC-050 and DEC-051 at low (0.4). Each figure is no higher than every decision its cap names.

Each before is matched exactly once in MOD-001 as MW-1 to MW-9 left it on 2026-12-22. The words already in each cap are kept; the settling decision goes in front of them, and each mover names every decision in its cap that the figure rests at. MN-1 to MN-6 were applied to a copy only.

| File | Items | Edits |
|---|---|---|
| `models/MOD-001-departure-availability.md` | MN-1 to MN-6 | 6 |

1 file, 6 items, 6 edits, counted by command from this file's Before blocks.

MN-6 is the change log line. Sam Rivera said no other line changes, so it stands as its own item. If MW-20 goes in later, its change log line goes after MN-6's, and its third before becomes MN-6's line.

## The items

#### MN-1. R5's cap names DEC-032, which settled it

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No: drafted in MF-16 of RUN-2026-12-22-13, on Sam Rivera's yes

R5 is settled by D27 and D32, which rest on D31 (DEC-032, 0.5), as its decision cell says. Its cap named only DEC-008 (0.5). The figure, medium (0.5), stays.

Before:

```text
| R5 | break | INV-10 against rule 14 and D7: a tentative time that firms up, is marked tentative again, then goes | Does it add to the second count? | A: yes, by rule 14's trigger as written (still marked tentative when it left); no PRD change; the count's name reads loosely. B: no, once firmed up it never counts; amend rule 14's third sentence; gives up a fresh grade. C: a firmed-up time is stored as busy for good and ignores later marks; gives up rule 1's keeping the mark as the feed gives it | A: D7 asks how often a tentative mark closed a departure for nothing, and the last closure here was held by a tentative mark that came to nothing [I]; cost: a time that once firmed up counts as never firmed up | settled | B in effect: once firmed up it is not counted, because under D26 and D31 each closure keeps one mark, set when a busy time not marked tentative, or one that firmed up, holds it, so the firming up marks the closure and the time going later adds nothing (PRD-001 D27 and D32, not root decisions; they rest on D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G27 and G32 | Sam Rivera | 2027-01-08 | real: medium (0.6), turns on how often guides flip a mark back; recommendation holds: medium (0.5), no higher than DEC-008 (0.5), whose D7 question it reads; how often guides flip a mark back would lower it, or raise it no higher than DEC-008 allows |
```

After:

```text
| R5 | break | INV-10 against rule 14 and D7: a tentative time that firms up, is marked tentative again, then goes | Does it add to the second count? | A: yes, by rule 14's trigger as written (still marked tentative when it left); no PRD change; the count's name reads loosely. B: no, once firmed up it never counts; amend rule 14's third sentence; gives up a fresh grade. C: a firmed-up time is stored as busy for good and ignores later marks; gives up rule 1's keeping the mark as the feed gives it | A: D7 asks how often a tentative mark closed a departure for nothing, and the last closure here was held by a tentative mark that came to nothing [I]; cost: a time that once firmed up counts as never firmed up | settled | B in effect: once firmed up it is not counted, because under D26 and D31 each closure keeps one mark, set when a busy time not marked tentative, or one that firmed up, holds it, so the firming up marks the closure and the time going later adds nothing (PRD-001 D27 and D32, not root decisions; they rest on D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G27 and G32 | Sam Rivera | 2027-01-08 | real: medium (0.6), turns on how often guides flip a mark back; recommendation holds: medium (0.5), no higher than DEC-032 (0.5), which settled it, or DEC-008 (0.5), whose D7 question it reads; how often guides flip a mark back would lower it, or raise it no higher than DEC-032 and DEC-008 allow |
```

#### MN-2. R7's cap names DEC-027, which settled it

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No: drafted in MF-16 of RUN-2026-12-22-13, on Sam Rivera's yes

R7 is settled by D24 (DEC-027, 0.5). Its cap named DEC-012 and DEC-019 (0.5 each). The figure, medium (0.5), stays, and the mover's "those" now covers all three.

Before:

```text
| R7 | change | INV-1 against D11 and D17: what start and end means in rule 1 | Does rule 1's start and end include the form the feed gives (a moment, a clock time with no zone, a date)? | A: yes, record the reading as a decision; a zone name is used to fix a moment and not kept; no PRD change. B: amend rule 1 to say so; gives up a fresh grade. C: leave it; gives up a build that a strict tester could fail for keeping an all-day mark | A: rule 1's test names titles, descriptions, locations and attendees, not the form of a time [E: prds/PRD-001-guide-calendar-sync.md], and D11 and D17 cannot work without the form [I]; cost: the reading lives in a decision, not the rule | settled | B: rule 1 gains a second sentence saying each start and end is kept in the form the feed gives, and a named time zone fixes the moment and is not kept (PRD-001 D24, `decisions/DEC-027-start-and-end-keep-their-form.md`). Sam Rivera, 2026-12-21, grill session 2, G24 | Sam Rivera | 2027-01-08 | real: medium (0.5); recommendation holds: medium (0.5), no higher than DEC-012 (0.5) or DEC-019 (0.5), which cannot work without the form; the adviser (Q2) treating a time zone as location would lower it, or raise it no higher than those allow |
```

After:

```text
| R7 | change | INV-1 against D11 and D17: what start and end means in rule 1 | Does rule 1's start and end include the form the feed gives (a moment, a clock time with no zone, a date)? | A: yes, record the reading as a decision; a zone name is used to fix a moment and not kept; no PRD change. B: amend rule 1 to say so; gives up a fresh grade. C: leave it; gives up a build that a strict tester could fail for keeping an all-day mark | A: rule 1's test names titles, descriptions, locations and attendees, not the form of a time [E: prds/PRD-001-guide-calendar-sync.md], and D11 and D17 cannot work without the form [I]; cost: the reading lives in a decision, not the rule | settled | B: rule 1 gains a second sentence saying each start and end is kept in the form the feed gives, and a named time zone fixes the moment and is not kept (PRD-001 D24, `decisions/DEC-027-start-and-end-keep-their-form.md`). Sam Rivera, 2026-12-21, grill session 2, G24 | Sam Rivera | 2027-01-08 | real: medium (0.5); recommendation holds: medium (0.5), no higher than DEC-027 (0.5), which settled it, DEC-012 (0.5) or DEC-019 (0.5), which cannot work without the form; the adviser (Q2) treating a time zone as location would lower it, or raise it no higher than those allow |
```

#### MN-3. R9's cap names DEC-029, DEC-031 and DEC-032, which settled it

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No: drafted in MF-16 of RUN-2026-12-22-13, on Sam Rivera's yes

R9 is settled by D26 (DEC-029), D30 (DEC-031) and D31 (DEC-032), each at 0.5, as its decision cell says. Its cap named only DEC-008 (0.5). The figure, medium (0.5), stays.

Before:

```text
| R9 | break | INV-10 against rules 2 and 14: what one closure is in the first count | When two busy times overlap one departure, is that two closures, one per busy time, or one, the departure going from open to closed? | A: one per busy time on each departure, as rule 2's if and only if and STORY-003 AC5's departure closed by two busy times read; no PRD change, recorded as a decision. B: one per departure going from open to closed; amend rule 14's first sentence; gives up a fresh grade, and within one read it cannot say which busy time made the closure. C: leave it; gives up a share at week six that two builds compute differently (walk INV-10: 6 or 4 of 9 against 2 of 2) | A: rule 14 already says one each time a busy time closes a departure, and rule 2 defines closes per busy time [I]; cost: a guide with a standing busy time adds to the first count with every tentative time on top of it, which lowers the share | settled | B, against the recommended A: one per departure going from open to closed (PRD-001 D26, `decisions/DEC-029-count-a-departure-once.md`); a busy time that moves but still overlaps starts no new closure (D30, `decisions/DEC-031-moved-time-starts-no-new-closure.md`); and a closure counts as never firmed up only if no firm busy time held it (D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G26, G30 and G31 | Sam Rivera | 2027-01-08 | real: medium (0.6); recommendation holds: medium (0.5), no higher than DEC-008 (0.5), whose D7 trigger it reads; Sam Rivera reading the share as departures wrongly closed would lower it, or raise it no higher than DEC-008 allows |
```

After:

```text
| R9 | break | INV-10 against rules 2 and 14: what one closure is in the first count | When two busy times overlap one departure, is that two closures, one per busy time, or one, the departure going from open to closed? | A: one per busy time on each departure, as rule 2's if and only if and STORY-003 AC5's departure closed by two busy times read; no PRD change, recorded as a decision. B: one per departure going from open to closed; amend rule 14's first sentence; gives up a fresh grade, and within one read it cannot say which busy time made the closure. C: leave it; gives up a share at week six that two builds compute differently (walk INV-10: 6 or 4 of 9 against 2 of 2) | A: rule 14 already says one each time a busy time closes a departure, and rule 2 defines closes per busy time [I]; cost: a guide with a standing busy time adds to the first count with every tentative time on top of it, which lowers the share | settled | B, against the recommended A: one per departure going from open to closed (PRD-001 D26, `decisions/DEC-029-count-a-departure-once.md`); a busy time that moves but still overlaps starts no new closure (D30, `decisions/DEC-031-moved-time-starts-no-new-closure.md`); and a closure counts as never firmed up only if no firm busy time held it (D31, `decisions/DEC-032-one-mark-on-each-closure.md`). Sam Rivera, 2026-12-21, grill session 2, G26, G30 and G31 | Sam Rivera | 2027-01-08 | real: medium (0.6); recommendation holds: medium (0.5), no higher than DEC-029 (0.5), DEC-031 (0.5) and DEC-032 (0.5), which settled it, or DEC-008 (0.5), whose D7 trigger it reads; Sam Rivera reading the share as departures wrongly closed would lower it, or raise it no higher than DEC-029, DEC-031, DEC-032 and DEC-008 allow |
```

#### MN-4. R12's cap names DEC-050, which settled it

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: Yes, in part: R12's cap at DEC-041 went in on Sam Rivera's MD-19 change in RUN-2026-12-22-8; those words are kept and the name is added before them

R12 is settled by D52 (DEC-050, 0.4). Its cap named only DEC-041 (0.4). The figure, low (0.4), stays.

Before:

```text
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | settled | A: no, only a guide not already named lifts it, as recommended (PRD-001 D52, `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G59 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: low (0.4), no higher than DEC-041 (0.4), whose safety reason it applies; Q11's read of which departures name two guides would lower it, or raise it no higher than DEC-041 allows |
```

After:

```text
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | settled | A: no, only a guide not already named lifts it, as recommended (PRD-001 D52, `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G59 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: low (0.4), no higher than DEC-050 (0.4), which settled it, or DEC-041 (0.4), whose safety reason it applies; Q11's read of which departures name two guides would lower it, or raise it no higher than DEC-050 and DEC-041 allow |
```

#### MN-5. R14's cap names DEC-051, and its mover gains its raise

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: Yes, in part: R14's cap at DEC-003 and DEC-023 went in on Sam Rivera's MD-19 change in RUN-2026-12-22-8 and Sam Rivera's answer on DEC-051's figure in RUN-2026-12-22-9; those words are kept, the name is added before them and the raise after

R14 is settled by D53 (DEC-051, 0.4). Its cap named DEC-003 (0.4) and DEC-023 (0.5), and its mover had a lower but no raise. The figure, low (0.4), stays.

Before:

```text
| R14 | break | INV-3 against rule 3 and row 3: the office sets close while a held busy time overlaps a departure kept open | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit; gives up STORY-010 AC8's next read, which changes. B: at the next read, as STORY-010 AC8 reads; gives up the seats that sell in between (INV-3 row 16: 1 seat). C: at once, and the office is told it closed; gives up new words on a screen | A: the busy time is already held, so nothing new is read, D20's reason for an edit [I]; cost: STORY-010 AC8 and E15 gain a line | settled | A: at once, against the busy times already held, as D20, as recommended (PRD-001 D53, `decisions/DEC-051-switch-to-close-applies-at-once.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G60 | Sam Rivera | 2027-02-26 | real: medium (0.6); recommendation holds: low (0.4), no higher than DEC-003 (0.4), which gives the office the choice it switches, or DEC-023 (0.5), whose reason for an edit it applies, and lower if the engineering estimate (Q3) makes judging on a choice costly |
```

After:

```text
| R14 | break | INV-3 against rule 3 and row 3: the office sets close while a held busy time overlaps a departure kept open | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit; gives up STORY-010 AC8's next read, which changes. B: at the next read, as STORY-010 AC8 reads; gives up the seats that sell in between (INV-3 row 16: 1 seat). C: at once, and the office is told it closed; gives up new words on a screen | A: the busy time is already held, so nothing new is read, D20's reason for an edit [I]; cost: STORY-010 AC8 and E15 gain a line | settled | A: at once, against the busy times already held, as D20, as recommended (PRD-001 D53, `decisions/DEC-051-switch-to-close-applies-at-once.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G60 | Sam Rivera | 2027-02-26 | real: medium (0.6); recommendation holds: low (0.4), no higher than DEC-051 (0.4), which settled it, DEC-003 (0.4), which gives the office the choice it switches, or DEC-023 (0.5), whose reason for an edit it applies, and lower if the engineering estimate (Q3) makes judging on a choice costly, or raise it no higher than DEC-051 and DEC-003 allow |
```

#### MN-6. Change log: the short round

File: `models/MOD-001-departure-availability.md` · Sam Rivera's words: No

Every change carries its change log line, as the format asks. Sam Rivera asked that no other line change, so this line is its own item to answer.

Before:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-16 against PRD-001 as grill session 7 left it: the header, pairs and baseline name sessions 1 to 7 and D1 to D58, over 131 items; INV-10 changed for D57 and D58, with its reason; its walk settled at steps 20 and 21 and extended to steps 22 to 24; the terms, events and counts line name the switch and D57's end; two INV-10 rows go from breaks to changes, and 8 pairs are added; R15's and R16's caps name DEC-055 and DEC-056; on Sam Rivera's yes, with D57's end in the Closure term, the counts line and step 20, and STORY-019's line in the trade-off, on Sam Rivera's changes to MW-2, MW-5 and MW-8, applied in Sam Rivera's words. Evidence still 0.77.
```

After:

```text
- 2026-12-22 · Walked again in full in RUN-2026-12-22-16 against PRD-001 as grill session 7 left it: the header, pairs and baseline name sessions 1 to 7 and D1 to D58, over 131 items; INV-10 changed for D57 and D58, with its reason; its walk settled at steps 20 and 21 and extended to steps 22 to 24; the terms, events and counts line name the switch and D57's end; two INV-10 rows go from breaks to changes, and 8 pairs are added; R15's and R16's caps name DEC-055 and DEC-056; on Sam Rivera's yes, with D57's end in the Closure term, the counts line and step 20, and STORY-019's line in the trade-off, on Sam Rivera's changes to MW-2, MW-5 and MW-8, applied in Sam Rivera's words. Evidence still 0.77.
- 2026-12-22 · Reconciliation: R5's, R7's, R9's, R12's and R14's caps and movers name the decisions that settled them, DEC-032; DEC-027; DEC-029, DEC-031 and DEC-032; DEC-050; and DEC-051, and R14's mover gains its raise; no figure moves; round 2 of RUN-2026-12-22-16, on Sam Rivera's yes. Evidence still 0.77.
```
