---
id: RUN-2026-12-22-9-drafts
type: run
title: PRD-001 grill session 5, the drafted changes, S5-1 to S5-13
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-9-transcript, PRD-001, PRD-001-grill, RISK-001, MOD-001, DEC-002, DEC-003, DEC-014, DEC-017, DEC-023, DEC-029, DEC-032, DEC-041]
sources: [factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-8/sam-round-1.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, record/track-record.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 5, the drafted changes, S5-1 to S5-13

Grill session 5 records Sam Rivera's written answers to MOD-001's R10, R11, R12 and R14 (G57 to G60) and raises G61, still open. The turns are in `grill-transcript.md` in this folder. This file drafts every change they make, each with its exact before and after, for Sam Rivera's yes item by item. Nothing here is applied.

Each before was matched once in its real file on 2026-12-22. The whole set was applied in order to a copy, where the workspace check passes once this run's own files are in place. No before rests on another item's after, except where one edit says so.

- **Part A, the root decisions, S5-1 to S5-4.** DEC-048 to DEC-051, new files, one for each of D50 to D53.
- **Part B, the Amber change, S5-5.** PRD-001's rules 2 and 3, D50 to D53 and its change log. PRD-001 is approved: it stays approved only on Sam Rivera's yes to these exact lines; without it, nothing in S5-5 goes in and PRD-001 goes back to in-review.
- **Part C, the record and the register, S5-6 to S5-8.** The grill record's session 5, RISK-001, and MOD-001's rows.
- **Part D, the stories, S5-9 to S5-11.** The lines Sam Rivera named and those step 7's sweep adds.
- **Part E, the track record, S5-12.** A row for each new root decision, and the notes on MOD-001's four rows.
- **Part F, the quotes, S5-13.** Every story that quotes rule 2 or rule 3 whole quotes it again.

When applied: each changed file's `updated` becomes the apply date, and if that is not 2026-12-22, the change log lines take it too. DEC-048 to DEC-051 go in graded none and go to a grader; PRD-001's `links` gain them once each passes, in a later round. Each change log line reads as it will once applied on a yes.

| File | Items (S5-) | Edits |
|---|---|---|
| `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` | 1 | 1 |
| `decisions/DEC-049-two-guides-one-closure-each-count.md` | 2 | 1 |
| `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md` | 3 | 1 |
| `decisions/DEC-051-switch-to-close-applies-at-once.md` | 4 | 1 |
| `prds/PRD-001-guide-calendar-sync.md` | 5 | 4 |
| `prds/PRD-001-grill.md` | 6 | 2 |
| `prds/RISK-001-guide-calendar-sync.md` | 7 | 6 |
| `models/MOD-001-departure-availability.md` | 8 | 5 |
| `stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md` | 9, 13 | 6 |
| `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md` | 10, 13 | 10 |
| `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md` | 11, 13 | 6 |
| `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` | 11, 13 | 6 |
| `record/track-record.md` | 12 | 4 |
| `stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md` | 13 | 2 |
| `stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md` | 13 | 2 |
| `stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md` | 13 | 2 |
| `stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md` | 13 | 3 |
| `stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md` | 13 | 3 |
| `stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md` | 13 | 2 |
| `stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md` | 13 | 2 |
| `stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md` | 13 | 2 |
| `stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md` | 13 | 1 |
| `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md` | 13 | 2 |

23 files, 13 items, 74 edits.

## The items

### Part A: the root decisions

#### S5-1. DEC-048, new root decision: A broken feed's close stays after an edit until a read works

File: `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` · From: grill session 5, G57, from MOD-001 R10

A root decision, as the grill record defines one: it narrows DEC-023, a root decision, as DEC-031 narrows DEC-020. A new file, in the decision file shape. Evidence share 0.50: 6 cited, 6 inferred, 0 assumed. Its track record row is in S5-12.

New file, whole:

```text
---
id: DEC-048
type: decision
title: A broken feed's close stays after an edit until a read works
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-004, DEC-018, DEC-023]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts.md, decisions/DEC-023-overlap-judged-again-on-edit.md]
evidence: 0.50
updated: 2026-12-22
graded: none
light: amber
---

# A broken feed's close stays after an edit until a read works

## Decision

When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works. Rule 6's guard holds against an edit too: D20 judges overlap again at once on an edit, and a busy time from a broken feed keeps its close until a read that works shows where it now stands.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R10 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G57, states and timing. To be carried in PRD-001 D50 and rule 2's third sentence. It narrows DEC-023, whose lift at an edit it holds back for a broken feed.

Status: held · confidence medium (0.5) · check date 2027-03-05

## Context

- Rule 2's third sentence has an edit judged again "at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps" [E: prds/PRD-001-guide-calendar-sync.md]
- Rule 6 reads: "While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again." [E: prds/PRD-001-guide-calendar-sync.md]
- MOD-001's walk of INV-3, row 15, found the two rules disagree for an edit made while the feed is broken: lifted at once, 1 seat can sell on a time the broken feed may now hold busy. [E: models/MOD-001-departure-availability.md]
- DEC-002-C8 reads, word for word: "Get an engineering estimate of building and running the read: refresh interval, broken feeds and support load" [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- D3 (DEC-004) and D16 (DEC-018) lean to a wrong close over a wrong open; they give the lean, and this decision does not rest on either. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Lift at once, as rule 2 and D20 read | Rule 6's guard: the departure sells on a time the broken feed may now hold busy [I] |
| B | Stay closed until a read works, as rule 6 reads | Sales on a departure edited clear of every held busy time, until the feed is read again [I] |
| C | Lift at once and tell the guide the feed is broken | New words on a screen, and the same open as A [I] |

## The choice

Option B, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "B: stay closed until a read works, as rule 6" And, for grill session 5: "When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works. A wrong close costs less than a wrong open, and a guide already sees the broken-feed notice and can fix the feed. Rule 2 gains this line." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G57, rule 2's third sentence ended: "to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20)." [E: factory/runs/RUN-2026-12-22-9/drafts.md] |
| Trade-off | A departure edited clear of every held busy time stays closed while its feed is broken, and sells nothing until a read works. [I] |
| Confidence | Medium (0.5), no higher than DEC-023 (0.5), whose lift at an edit it narrows; DEC-004 (0.5) and DEC-018 (0.4) give the lean only, as the Context says. The engineering estimate (Q3) would lower it if broken feeds stay unread for days, or raise it no higher than DEC-023 allows. [I] |
| Check date | 2027-03-05: the engineering estimate (PRD-001 Q3), read for how long a broken feed stays unread before the guide is told, which is how long this trade lasts; no booking record shows a departure that took no booking. |

## Change log

- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G57, as a root decision of PRD-001 (D50), from MOD-001 R10 and Sam Rivera's answer in RUN-2026-12-22-8. Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

#### S5-2. DEC-049, new root decision: A closure two pilot guides make joins each guide's count

File: `decisions/DEC-049-two-guides-one-closure-each-count.md` · From: grill session 5, G58, from MOD-001 R11

A root decision, as the grill record defines one: it reads rule 14's pilot counts, a success measure, as DEC-029 and DEC-032 do. A new file, in the decision file shape. Evidence share 0.46: 6 cited, 7 inferred, 0 assumed. Its track record row is in S5-12.

New file, whole:

```text
---
id: DEC-049
type: decision
title: A closure two pilot guides make joins each guide's count
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-029, DEC-032]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, prds/RISK-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts.md]
evidence: 0.46
updated: 2026-12-22
graded: none
light: amber
---

# A closure two pilot guides make joins each guide's count

## Decision

When the busy times of two pilot guides close one outfitter departure that names both, the one closure joins the first count of each pilot guide whose time closed it. It carries one mark, so one guide's firm time marks it for both, and when it ends it joins the second count of each of those guides only if no firm time, from either, held it.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R11 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G58, knock-on effects. To be carried in PRD-001 D51. No rule line changes: rule 14 already counts per pilot guide and keeps one mark on each closure, as Sam Rivera said.

Status: held · confidence medium (0.5) · check date 2027-06-30

## Context

- Rule 14 begins: "During the pilot, Waypoint keeps two counts for each pilot guide, and no times" [E: prds/PRD-001-guide-calendar-sync.md]
- Rule 14 knows a firm time held a closure "from one mark it keeps on each closure while the closure lasts, with no time" [E: prds/PRD-001-guide-calendar-sync.md]
- That a departure can name two guides rests on row 9's wording alone, as RISK-001 R28 notes. [E: prds/RISK-001-guide-calendar-sync.md]
- DEC-002 criterion 4, the hard floor, reads in part: "the option reads only busy and free times, never event titles or attendees" [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The one mark holds no time and nothing new is stored, so the floor and Q2's brief are as they were. [I]
- The Goals row sums the second count over the first across the pilot guides, so a closure two guides make counts once for each. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The closure joins the first count of each pilot guide whose busy time closed it, with one shared mark | A sum across guides that counts each departure once [I] |
| B | It joins the counts of the guide who leads it only | The other guide's times, which go uncounted [I] |
| C | A closure and a mark per guide, judged on that guide's times alone | Rule 14's open to new bookings, since the second guide's closure starts on a departure already closed [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: the closure joins each pilot guide's first count whose time closed it, with one shared mark" And, for grill session 5: "A closure made by two pilot guides' times joins the first count of each guide whose time closed it. It carries one mark, so one guide's firm time marks it for both." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G58, rule 14 counted per pilot guide and once per closure, and said nothing of a closure two pilot guides' times make. [E: prds/PRD-001-guide-calendar-sync.md] |
| Trade-off | The Goals row's sum across pilot guides counts a closure two guides make once for each. [I] |
| Confidence | Medium (0.5), no higher than DEC-029 (0.5), whose count per closure it reads for each guide, or DEC-032 (0.5), whose one mark it shares; Sam Rivera gave D26 (DEC-029) as its floor. The offices' answers at the week-six read would lower it, or raise it no higher than DEC-029 and DEC-032 allow. [I] |
| Check date | 2027-06-30: at the week-six read, Sam Rivera asks each pilot outfitter's office whether any of its departures named two pilot guides and was closed by their busy times; the counts hold no departure, so they cannot show the case. |

## Change log

- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G58, as a root decision of PRD-001 (D51), from MOD-001 R11 and Sam Rivera's answer in RUN-2026-12-22-8. Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

#### S5-3. DEC-050, new root decision: Naming a guide already on a departure does not lift its close

File: `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md` · From: grill session 5, G59, from MOD-001 R12

A root decision, as the grill record defines one: a rule about safety, as DEC-041 is. A new file, in the decision file shape. Evidence share 0.45: 5 cited, 6 inferred, 0 assumed. Its track record row is in S5-12.

New file, whole:

```text
---
id: DEC-050
type: decision
title: Naming a guide already on a departure does not lift its close
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-014, DEC-017, DEC-041]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
evidence: 0.45
updated: 2026-12-22
graded: none
light: amber
---

# Naming a guide already on a departure does not lift its close

## Decision

When a departure names guides A and B and A leaves, naming B, already named on it, in A's place does not lift the close rule 11 makes. Only a guide not already named on the departure lifts it. The office names another guide, or cancels.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R12 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G59, safety. To be carried in PRD-001 D52. No rule line changes: rule 11 already lifts the close only when the office names another guide in the leaver's place, and this reads "another" as a guide not already named on it.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- Rule 11 reads: "A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close" [E: prds/PRD-001-guide-calendar-sync.md]
- RISK-001 R28 rates the impact high: a group set for two guides is over one guide's ratio on glacier and avalanche ground. [E: prds/RISK-001-guide-calendar-sync.md]
- MOD-001's walk of INV-5, step 17, found the sources leave open whether naming B, already on the departure, in A's place lifts the close. [E: models/MOD-001-departure-availability.md]
- Naming a guide already named puts no one new in the leaver's place, so D41's safety reason holds. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | No: only a guide not already named on the departure lifts it | A quick reopen where one guide is enough [I] |
| B | Yes: any naming lifts it | D41's safety reason: a group set for two guides then sells to one [I] |
| C | Yes, once the office also lowers the maximum group size to what one guide may lead | A new step and words on a screen [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: no, only a guide not already named lifts it" And, for grill session 5: "Naming a guide already on the departure in the leaver's place does not lift the close. A group set for two guides must not sell to one (RISK-001 R28). The office names another guide, or cancels." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G59, rule 11 lifted the close when the office named "another guide in that guide's place", and no line said whether a guide already named counts. [E: prds/PRD-001-guide-calendar-sync.md] |
| Trade-off | An office whose departure needs one guide only must name another guide or cancel; it cannot reopen with the guide left. [I] |
| Confidence | Low (0.4), no higher than DEC-041 (0.4), whose safety reason it applies, DEC-014 (0.4), whose close it keeps, or DEC-017 (0.4), whose naming lifts it. The offices' answers at the week-six read would lower it, or raise it no higher than DEC-041, DEC-014 and DEC-017 allow. [I] |
| Check date | 2027-06-30: Sam Rivera asks each pilot outfitter's office, at the week-six read, whether a departure stayed closed after it named, in a leaver's place, a guide already on it. |

## Change log

- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G59, as a root decision of PRD-001 (D52), from MOD-001 R12 and Sam Rivera's answer in RUN-2026-12-22-8. Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

#### S5-4. DEC-051, new root decision: A switch from keep open to close applies at once

File: `decisions/DEC-051-switch-to-close-applies-at-once.md` · From: grill session 5, G60, from MOD-001 R14

A root decision, as the grill record defines one: it touches DEC-002-C1, the office's per-departure choice, and widens D20 to a switch. A new file, in the decision file shape. Evidence share 0.42: 5 cited, 7 inferred, 0 assumed. Its track record row is in S5-12.

New file, whole:

```text
---
id: DEC-051
type: decision
title: A switch from keep open to close applies at once
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-003, DEC-023, DEC-028]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
evidence: 0.42
updated: 2026-12-22
graded: none
light: amber
---

# A switch from keep open to close applies at once

## Decision

When the office switches a departure from keep open to close while a held busy time overlaps it, the departure closes at once, against the busy times already held, as an edit does. It does not wait for the next read.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R14 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G60, states and timing. To be carried in PRD-001 D53, rule 3's fourth sentence, and STORY-010 AC8, E15 and E23. Whether a checkout under way at such a close completes is G61, still open.

Status: held · confidence low (0.4) · check date 2027-03-05, then 2027-06-30

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand" [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Rule 3 reads: "The office's choice decides whether a busy time closes a departure" [E: prds/PRD-001-guide-calendar-sync.md]
- MOD-001's walk of INV-3, row 16, found 1 seat sells between the switch and the next read if the close waits for it. [E: models/MOD-001-departure-availability.md]
- The busy time is already held, so closing at once reads nothing new, D20's reason for judging an edit at once. [I]
- DEC-028 keeps a switch the other way, to keep open while a busy time holds the departure closed, from the next busy time; this decision is its counterpart and does not rest on it. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | At once, against the busy times already held, as D20 for an edit | STORY-010 AC8's next read, which changes [I] |
| B | At the next read, as STORY-010 AC8 reads | The seats that sell in between [I] |
| C | At once, and the office is told it closed | New words on a screen [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: at once, against the busy times already held, as D20" And, for grill session 5: "When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does. STORY-010 AC8 and E15 gain this line." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G60, STORY-010 AC8 had the office's choice hold "at the next read", and no line said when a switch to close applies over a busy time already held. [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md] |
| Trade-off | STORY-010 AC8 and E15 change, and a switch to close takes the seats left on the departure off sale at once. [I] |
| Confidence | Low (0.4), no higher than DEC-003 (0.4), which gives the office the per-departure choice it switches, or DEC-023 (0.5), whose reason for an edit it applies. The engineering estimate (Q3) would lower it if judging on a switch proves costly, or raise it no higher than DEC-003 allows. [I] |
| Check date | 2027-03-05: the engineering estimate (PRD-001 Q3), read for what judging overlap at a switch costs; then 2027-06-30, when Sam Rivera asks each pilot outfitter's office, at the week-six read, whether a departure it switched to close took a booking before the next read. |

## Change log

- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G60, as a root decision of PRD-001 (D53), from MOD-001 R14 and Sam Rivera's answer in RUN-2026-12-22-8. Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes, and its "To be carried in" line becomes "Carried in" once they are applied.
```

### Part B: the Amber change

#### S5-5. Amber: PRD-001 rules 2 and 3, D50 to D53 and the change log

File: `prds/PRD-001-guide-calendar-sync.md` · From: grill session 5, G57 to G60; amend-approved-artifact, Amber

This is the Amber change. PRD-001 is approved, so each line is shown before and after, and PRD-001 stays approved only on Sam Rivera's yes to these exact lines; without it, nothing here goes in and PRD-001 goes back to in-review for session 5. Rule 2 gains D50's line in its third sentence, beside D20's lift, as Sam Rivera asked, and rule 3 gains D53's in its fourth, beside D25's choice. Each joins its sentence with a semicolon, so no sentence number the stories cite moves. D51 and D52 change no rule line, as Sam Rivera said, so they are D-entries only. The four D-entries go after D49. Their root decision files are cited by path: `links` gains DEC-048 to DEC-051 only once each passes its grade, since the workspace check refuses an approved PRD's link to a file graded none (part 3 of `sam-round-1.md`). No design rests on these lines, since none is made, and scope does not change, so the status stays approved.

Rule 2, its third sentence:

Before:

```text
2. A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.
```

After:

```text
2. A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.
```

Rule 3, its fourth sentence:

Before:

```text
3. On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).
```

After:

```text
3. On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).
```

Decisions, D50 to D53 after D49:

Before:

```text
Status: held. Root decision: `decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md`.
```

After:

```text
Status: held. Root decision: `decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md`.

**PRD-001 D50 · When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works.**
Why: "A wrong close costs less than a wrong open, and a guide already sees the broken-feed notice and can fix the feed." [E: Sam Rivera, 2026-12-22] Rule 2 lifted such a close at once and rule 6 kept it; lifted, the departure could sell on a time the broken feed now holds busy. [I]
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R10 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in grill session 5, G57, states and timing, rules 2 and 6. It narrows D20, which lifts a close at once on an edit.
Turned down: lift at once, as rule 2 and D20 read (the departure sells on a time the broken feed may hold busy); lift at once and tell the guide the feed is broken (new words on a screen, and the same open).
Status: held. Root decision: `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`.

**PRD-001 D51 · A closure made by two pilot guides' busy times joins the first count of each guide whose time closed it, and carries one mark, so one guide's firm time marks it for both.**
Why: "A closure made by two pilot guides' times joins the first count of each guide whose time closed it. It carries one mark, so one guide's firm time marks it for both." [E: Sam Rivera, 2026-12-22] Rule 14 counts per pilot guide and D26 counts a departure once per closure, so each guide whose time closed it sees it once; the Goals row's sum across guides counts such a closure once for each. [I]
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R11, recorded in grill session 5, G58, knock-on effects, rule 14 and row 9. No rule line changes: rule 14 already counts per pilot guide and keeps one mark on each closure.
Turned down: the counts of the guide who leads it only (the other guide's times go uncounted); a closure and a mark per guide (the second guide's closure would start on a departure already closed).
Status: held. Root decision: `decisions/DEC-049-two-guides-one-closure-each-count.md`.

**PRD-001 D52 · Naming a guide already on a departure in a leaver's place does not lift rule 11's close; the office names another guide, or cancels.**
Why: "A group set for two guides must not sell to one (RISK-001 R28)." [E: Sam Rivera, 2026-12-22] D41 keeps a departure closed while no one is named in the leaver's place, and naming a guide already named puts no one new there. [I]
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R12, recorded in grill session 5, G59, safety, rule 11 and D41. No rule line changes: rule 11 lifts the close only when the office names another guide in the leaver's place, and a guide already named is not another.
Turned down: any naming lifts it (a group set for two guides sells to one); it lifts once the office also lowers the maximum group size (a new step and words on a screen).
Status: held. Root decision: `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`.

**PRD-001 D53 · When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does.**
Why: The busy time is already held, so closing at once reads nothing new, D20's reason for judging an edit at once; at the next read, the seats that sell in between sell on a time the office chose to close. [I]
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R14, recorded in grill session 5, G60, states and timing, rule 3, row 3 and DEC-002-C1, in Sam Rivera's words: "When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does. STORY-010 AC8 and E15 gain this line." [E: Sam Rivera, 2026-12-22] Whether a checkout under way at such a close completes is G61, still open.
Turned down: at the next read, as STORY-010 AC8 read (the seats that sell in between); at once, and the office is told it closed (new words on a screen).
Status: held. Root decision: `decisions/DEC-051-switch-to-close-applies-at-once.md`.
```

Change log, new line:

Before:

```text
- 2026-12-22 · Frontmatter, Risks, Decisions and Related: status approved again, graded pass in RUN-2026-12-22-5; `links` gain DEC-020, DEC-021 to DEC-032 (item 29 of RUN-2026-12-20-25), DEC-034 to DEC-047 and RISK-001, each graded pass; Risks drops its line that RISK-001 joins `links` once it passes its grade, now that it has; a blank line parts D33 from D34; Related names MOD-001, at draft, and says the designs are not yet made, each sentence labelled, and `sources` names MOD-001 (RUN-2026-12-22-5, finding 1); the evidence share stays 0.49, 107 cited, 99 inferred and 11 assumed. RUN-2026-12-22-6, amend-approved-artifact, on Sam Rivera's change to RF-16, applied in Sam Rivera's words.
```

After:

```text
- 2026-12-22 · Rules 2 and 3, Decisions: an edit leaves the close of a busy time held from a feed that cannot be read until a read works (rule 2, D50); a closure two pilot guides' busy times make joins each one's first count, with one mark (D51); naming a guide already on a departure in a leaver's place does not lift rule 11's close (D52); a switch from keep open to close over a held busy time closes at once (rule 3, D53); the evidence share is recounted, 111 cited, 103 inferred and 11 assumed, 0.49, as it was. Grill session 5, G57 to G60, from MOD-001 R10, R11, R12 and R14, RUN-2026-12-22-9, amend-approved-artifact, on Sam Rivera's yes.
- 2026-12-22 · Frontmatter, Risks, Decisions and Related: status approved again, graded pass in RUN-2026-12-22-5; `links` gain DEC-020, DEC-021 to DEC-032 (item 29 of RUN-2026-12-20-25), DEC-034 to DEC-047 and RISK-001, each graded pass; Risks drops its line that RISK-001 joins `links` once it passes its grade, now that it has; a blank line parts D33 from D34; Related names MOD-001, at draft, and says the designs are not yet made, each sentence labelled, and `sources` names MOD-001 (RUN-2026-12-22-5, finding 1); the evidence share stays 0.49, 107 cited, 99 inferred and 11 assumed. RUN-2026-12-22-6, amend-approved-artifact, on Sam Rivera's change to RF-16, applied in Sam Rivera's words.
```

### Part C: the record and the register

#### S5-6. Grill record: session 5, G57 to G61

File: `prds/PRD-001-grill.md` · From: grill session 5

A new session section at the end, in the record's shape, after session 4's last line; no earlier session changes. G57 to G60 record Sam Rivera's written answers from RUN-2026-12-22-8, each taken as recommended. G61 is the one question the lens walk raised, and it stays open until Sam Rivera answers it (part 2 of `sam-round-1.md`), so the header says one branch is open and the record is not done. The Changes line stays unticked until the yes, and the confirmation comes after the apply. `sources` gains this run's transcript.

Session 5, after session 4:

Before:

```text
That confirmation came before the sweep in RUN-2026-12-22-3, which found that the Sharpest remaining risk above claims too much for what settles it: DEC-043 is no higher than DEC-014 (0.4), which the finance lead's word under Q15 cannot raise, as Sam Rivera's change to RG-11 says, nor the engineering lead's under Q14, so their answers can lower rule 17's confidence, or raise it no higher than DEC-014 allows. [I]
```

After:

```text
That confirmation came before the sweep in RUN-2026-12-22-3, which found that the Sharpest remaining risk above claims too much for what settles it: DEC-043 is no higher than DEC-014 (0.4), which the finance lead's word under Q15 cannot raise, as Sam Rivera's change to RG-11 says, nor the engineering lead's under Q14, so their answers can lower rule 17's confidence, or raise it no higher than DEC-014 allows. [I]

## Session 5 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on four of the five breaks MOD-001 raised in RUN-2026-12-22-8 (R10, R11, R12 and R14) · Answered by: Sam Rivera, in writing · Branches: 5 walked, 1 open (G61) · Gap lenses: rules 2, 3, 11 and 14 and D50 to D53 walked over two passes: the first raised G61, the second added nothing
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-9/grill-transcript.md`. G57 to G60 were put to Sam Rivera as MOD-001's R10, R11, R12 and R14 in `factory/runs/RUN-2026-12-22-8/sam-round-1.md`, without DEC-002's lines beside them, and answered in `sam-review.md` there, part 2, with the figures and the floor of each; they are recorded here, not asked again, and the transcript shows each floor. Each change, before and after: `factory/runs/RUN-2026-12-22-9/drafts.md`.
Not settled here: MOD-001 R13, which settles with PRD-001 Q13; MOD-001's walks and term rows that still name R10, R12 and R14 as undecided, which the model station walks again; and G61, open.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G57 | States and timing · rules 2 and 6, D20 · MOD-001 R10 | When an edit moves a departure clear of a busy time held from a feed that cannot be read, does its close lift at once, or stay until a read works? | B: stay closed until a read works, as rule 6 | B | taken | PRD-001 D50 |
| G58 | Knock-on effects · rule 14, row 9 · MOD-001 R11 | When two pilot guides' busy times close one departure that names both, whose counts does the one closure join, and does one guide's firm time mark it for the other? | A: each guide whose time closed it, with one shared mark | A | taken | PRD-001 D51 |
| G59 | Safety · rule 11, D41 · MOD-001 R12 | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named lifts it | A | taken | PRD-001 D52 |
| G60 | States and timing · rule 3, row 3, DEC-002-C1 · MOD-001 R14 | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit | A | taken | PRD-001 D53 |
| G61 | States and timing · rules 3 and 4, D34, D53 · lens walk | When a switch to close (D53) closes a departure while a traveller is in checkout, does the checkout complete, and does its booking join D28's count? | Yes, as at an edit's close (D34): it completes, its booking is a clash under rule 4, and it joins D28's count and Q12 | awaiting Sam Rivera | open | none yet |

### Decisions reached
- States and timing, rules 2 and 6: when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works; this narrows D20 (PRD-001 D50; `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`).
- Knock-on effects, rule 14: a closure made by two pilot guides' busy times joins the first count of each guide whose time closed it, with one mark, so one guide's firm time marks it for both; no rule line changes (PRD-001 D51; `decisions/DEC-049-two-guides-one-closure-each-count.md`).
- Safety, rule 11: naming a guide already on a departure in a leaver's place does not lift the close; the office names another guide, or cancels; no rule line changes (PRD-001 D52; `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`).
- States and timing, rule 3: when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (PRD-001 D53; `decisions/DEC-051-switch-to-close-applies-at-once.md`).
- Settled from sources in the lens walk, with no question: a departure D50 keeps closed opens at the first read that works, if that read finds the busy time clear of it, by rules 2 and 6; the guide is already told of a broken feed (Scope, When a feed breaks), so D50 needs no new words; D51's one mark is the mark rule 14 already keeps (D31), so nothing new is stored, and rule 1 and Q2 stand; a departure D52 keeps closed stays on the office's list as closed for the leaving (rule 11), so the office sees why; a switch to close while a feed cannot be read closes against the busy times already held, as D53 says, and D50 does not reach it, since a switch lifts nothing.

### Calls made for the owner (provisional, veto welcome)
- D50's line joins rule 2's third sentence, beside D20's lift, and D53's joins rule 3's fourth, beside D25's choice, each with a semicolon, so no sentence number a story cites moves. Sam Rivera named rule 2 for D50; neither answer named a sentence.
- The story lines step 7's sweep adds beside the ones Sam Rivera named (STORY-010 AC8 and E15): STORY-010 AC7 lifts a close at once after an edit only while the feed can be read, and E23 is D53's own example; STORY-003 AC8 gains the same condition, and AC9 and E13 carry D50; STORY-013 AC5 and E13 carry D52; STORY-019 AC9 and E17 carry D51; and every story that quotes rule 2 or rule 3 whole quotes it again.
- DEC-051 is drafted at low (0.4), not the medium (0.5) Sam Rivera gave for R14, because it rests on DEC-003 (0.4), which gives the office the choice it switches, as DEC-028, its counterpart, does. Part 2 of `factory/runs/RUN-2026-12-22-9/sam-round-1.md` asks.

### Deferred, each with an owner
- Carried without a question: PRD-001 Q1 to Q3 and Q6 to Q15, each with its owner and date. MOD-001 R13 settles with Q13 (Sam Rivera, by 2027-02-26, once the adviser's reading of the terms is in), as Sam Rivera answered, and is not asked here.

### Assumptions now on the record
- A departure can name two guides, as row 9 of who may change it reads [A]. D51 and D52 guard that case. Tested by Q11's read of the two pilot outfitter accounts, by 2027-02-26, which lists every departure that already names a guide (D36).

### Changes made to the PRD
- [ ] S5-5 of `factory/runs/RUN-2026-12-22-9/drafts.md`: rules 2 and 3, D50 to D53, the change log and the evidence share. To be carried once Sam Rivera says yes to the exact lines, as an amend-approved-artifact.

### Sharpest remaining risk
D51 and D52 guard departures that name two guides, and that a departure can name two rests on row 9's wording alone (RISK-001 R28). If it can, a group set for two guides runs on the office naming a second guide, which nothing in Waypoint checks against the group size. Confidence that D52 holds as drafted: low (0.4), no higher than DEC-041, DEC-014 and DEC-017 (each 0.4); Q11's read of the pilot outfitter accounts by 2027-02-26 shows whether any departure names two guides, and the offices' answers at week six could lower it, or raise it no higher than those decisions allow.

### Confirmation
Not yet given. Sam Rivera confirms session 5 after G61 is answered and the changes are applied, having read it top to bottom on the real file.
```

Frontmatter, sources:

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
```

#### S5-7. RISK-001: header, baseline, two controls and R28's control

File: `prds/RISK-001-guide-calendar-sync.md` · From: grill-me step 7: a PRD change re-reads the risk register

Step 7 has a PRD change re-read the register's header, baseline and trade-off. The header and the baseline still named PRD-001 at in-review and graded none, after grill sessions 2 to 4; both now name it at approved after sessions 2 to 5. The controls list gains D50 beside the broken feed line and D53 beside the keep open line, and R28's control today names D52, which closes the gap R28 describes a step further. Risk, likelihood and impact words stay as the lenses rated them, for the register's next review. The trade-off and the register's confidence do not change: no row's rating moves. No label is added, so the share stays 0.47.

Header, subject:

Before:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at in-review, updated 2026-12-22, graded none, after grill sessions 2 to 4 (PRD-001 D18 to D49). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

After:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 5 (PRD-001 D18 to D53). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

Header, controls: a broken feed:

Before:

```text
  - A broken feed keeps its last good read's blocks and the guide is told (Scope, When a feed breaks). [E: prds/PRD-001-guide-calendar-sync.md]
```

After:

```text
  - A broken feed keeps its last good read's blocks, an edit that moves a departure clear of them included, and the guide is told (Scope, When a feed breaks; Rule 2; PRD-001 D50). [E: prds/PRD-001-guide-calendar-sync.md]
```

Header, controls: keep open:

Before:

```text
  - A "keep open" choice the office sets while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time (Rule 3; who may change it, row 3; PRD-001 D25). [E: prds/PRD-001-guide-calendar-sync.md]
```

After:

```text
  - A "keep open" choice the office sets while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time; a switch from keep open to close while a held busy time overlaps the departure closes it at once (Rule 3; who may change it, row 3; PRD-001 D25, D53). [E: prds/PRD-001-guide-calendar-sync.md]
```

Register, R28:

Before:

```text
| R28 | Who may change it, row 9, lets a departure name more than one guide; if one of two leaves, taking the leaver off no longer reopens the departure, since only naming a guide in the leaver's place lifts the close (D41), so what is left is a departure whose office names nobody: it sells nothing new, and the bookings already on it, for a group set for two guides, can still run with the one left, checked only by that guide's call on the day (Users, PER-008) | F8; Rule 11; who may change it, row 9 | Low [I]: needs a two-guide departure, a leaving and a removal in place of a replacement, and that a departure can name two guides rests on row 9's wording alone | High [E: signals/2026-11-18-guide-interviews.md]: glacier and avalanche ground takes at most six clients per guide, often four, so a group set for two guides is over one guide's ratio | PRD-001 rule 11 (D41; `decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md`): only naming a guide in the leaver's place lifts the close, so taking the leaver off does not reopen the departure, which reverses DEC-020 call 18, as Sam Rivera confirmed at G51; the guide still sets the maximum group size and decides on the day whether the trip runs (Users, PER-008) | Taken in grill session 4 (GS4-8, PRD-001 D41); nothing further proposed | Sam Rivera | 2027-02-26 | low (0.35): rests on row 9's wording; nothing in the grill settles whether a departure can name two guides |
```

After:

```text
| R28 | Who may change it, row 9, lets a departure name more than one guide; if one of two leaves, taking the leaver off no longer reopens the departure, since only naming a guide in the leaver's place lifts the close (D41), so what is left is a departure whose office names nobody: it sells nothing new, and the bookings already on it, for a group set for two guides, can still run with the one left, checked only by that guide's call on the day (Users, PER-008) | F8; Rule 11; who may change it, row 9 | Low [I]: needs a two-guide departure, a leaving and a removal in place of a replacement, and that a departure can name two guides rests on row 9's wording alone | High [E: signals/2026-11-18-guide-interviews.md]: glacier and avalanche ground takes at most six clients per guide, often four, so a group set for two guides is over one guide's ratio | PRD-001 rule 11 (D41; `decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md`): only naming a guide in the leaver's place lifts the close, so taking the leaver off does not reopen the departure, which reverses DEC-020 call 18, as Sam Rivera confirmed at G51; naming a guide already on the departure in the leaver's place does not lift it either, and the office names another guide or cancels (D52; `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`), as Sam Rivera chose at G59; the guide still sets the maximum group size and decides on the day whether the trip runs (Users, PER-008) | Taken in grill session 4 (GS4-8, PRD-001 D41) and session 5 (G59, PRD-001 D52); nothing further proposed | Sam Rivera | 2027-02-26 | low (0.35): rests on row 9's wording; nothing in the grill settles whether a departure can name two guides |
```

Output contract, baseline:

Before:

```text
| Baseline | PRD-001 at in-review, updated 2026-12-22, graded none, after grill sessions 2 to 4, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 5, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

Change log, new line:

Before:

```text
- 2026-12-22 · RUN-2026-12-22-6, the sweep of change log wording after the grade in RUN-2026-12-22-4, on Sam Rivera's yes: the line of RUN-2026-12-22-3 says the risk cells of R2, R22 and R26 went in on Sam Rivera's changes, in Sam Rivera's words.
```

After:

```text
- 2026-12-22 · RUN-2026-12-22-9, PRD-001's grill session 5, on Sam Rivera's yes: the header and the baseline name PRD-001 at approved after grill sessions 2 to 5; the controls name D50 beside a broken feed and D53 beside keep open; R28's control names D52, chosen at G59; risk, likelihood and impact words stay as the lenses rated them, for the next review.
- 2026-12-22 · RUN-2026-12-22-6, the sweep of change log wording after the grade in RUN-2026-12-22-4, on Sam Rivera's yes: the line of RUN-2026-12-22-3 says the risk cells of R2, R22 and R26 went in on Sam Rivera's changes, in Sam Rivera's words.
```

#### S5-8. MOD-001: R10, R11, R12 and R14 cite what settles them

File: `models/MOD-001-departure-availability.md` · From: grill session 5; the coordinator's brief

Each row's outcome goes from open to settled, and its answer keeps Sam Rivera's words and cites the D-entry and decision file that settle it, as R9's row does. Each file is cited by path, not in `links`, since a model's link to a decision graded none fails the gate. R14's "recommendation holds" figure goes from medium (0.5) to low (0.4), to match DEC-051, which rests on DEC-003 (0.4); that figure was Sam Rivera's change MD-19, so part 2 of `sam-round-1.md` asks. R13 stays open under Q13. MOD-001's change log runs oldest first, so the new line goes at the end. No label moves.

R10 row:

Before:

```text
| R10 | break | INV-3 and INV-5 against rules 2 and 6: an edit moves a departure clear of a busy time held from a feed that cannot be read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, does its close lift at once, as rule 2 says, or stay until a read works, as rule 6 says? | A: lift at once, as rule 2 and D20; gives up rule 6's guard, so the departure sells on a time the broken feed may now hold busy (INV-3 row 15: 1 seat). B: stay closed until a read works, as rule 6; gives up sales on a departure edited clear of every held busy time, until the feed is fixed. C: lift at once and tell the guide the feed is broken; gives up new words on a screen | B: rule 6 is the narrower rule, and keeps the PRD's lean in D3 and D16 that a wrong close costs less than a wrong open [I]; cost: an edited departure that overlaps nothing stays closed while its feed is broken, and rule 2 gains a line | open | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: B: stay closed until a read works, as rule 6; waits on PRD-001's grill session 5 | Sam Rivera | 2027-02-26 | real: medium (0.6), needs a broken feed and an edit in the same window; recommendation holds: medium (0.5), lower if the engineering estimate (Q3) finds broken feeds mended in minutes |
```

After:

```text
| R10 | break | INV-3 and INV-5 against rules 2 and 6: an edit moves a departure clear of a busy time held from a feed that cannot be read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, does its close lift at once, as rule 2 says, or stay until a read works, as rule 6 says? | A: lift at once, as rule 2 and D20; gives up rule 6's guard, so the departure sells on a time the broken feed may now hold busy (INV-3 row 15: 1 seat). B: stay closed until a read works, as rule 6; gives up sales on a departure edited clear of every held busy time, until the feed is fixed. C: lift at once and tell the guide the feed is broken; gives up new words on a screen | B: rule 6 is the narrower rule, and keeps the PRD's lean in D3 and D16 that a wrong close costs less than a wrong open [I]; cost: an edited departure that overlaps nothing stays closed while its feed is broken, and rule 2 gains a line | settled | B: stay closed until a read works, as rule 6, as recommended (PRD-001 D50, `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G57 | Sam Rivera | 2027-02-26 | real: medium (0.6), needs a broken feed and an edit in the same window; recommendation holds: medium (0.5), lower if the engineering estimate (Q3) finds broken feeds mended in minutes |
```

R11 row:

Before:

```text
| R11 | break | INV-10 against rule 14 and row 9: two pilot guides on one departure | When the busy times of two pilot guides close one outfitter departure that names both, whose counts does the one closure join, and does one guide's firm time mark it for the other? | A: the closure joins the first count of each pilot guide whose busy time closed it, with one shared mark; gives up a sum across guides that counts each departure once. B: it joins the counts of the guide who leads it only; gives up the other guide's times, which go uncounted. C: a closure and a mark per guide, judged on that guide's times alone; gives up rule 14's open to new bookings, since the second guide's closure starts on a departure already closed | A: rule 14 counts per pilot guide and D26 counts a departure once per closure, so each guide whose time closed it sees it once [I]; cost: the Goals row's sum across guides counts a two-guide departure twice | open | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: A: the closure joins each pilot guide's first count whose time closed it, with one shared mark; waits on PRD-001's grill session 5 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording that a departure can name two guides, as RISK-001 R28 notes; recommendation holds: medium (0.5) |
```

After:

```text
| R11 | break | INV-10 against rule 14 and row 9: two pilot guides on one departure | When the busy times of two pilot guides close one outfitter departure that names both, whose counts does the one closure join, and does one guide's firm time mark it for the other? | A: the closure joins the first count of each pilot guide whose busy time closed it, with one shared mark; gives up a sum across guides that counts each departure once. B: it joins the counts of the guide who leads it only; gives up the other guide's times, which go uncounted. C: a closure and a mark per guide, judged on that guide's times alone; gives up rule 14's open to new bookings, since the second guide's closure starts on a departure already closed | A: rule 14 counts per pilot guide and D26 counts a departure once per closure, so each guide whose time closed it sees it once [I]; cost: the Goals row's sum across guides counts a two-guide departure twice | settled | A: the closure joins each pilot guide's first count whose time closed it, with one shared mark, as recommended (PRD-001 D51, `decisions/DEC-049-two-guides-one-closure-each-count.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G58 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording that a departure can name two guides, as RISK-001 R28 notes; recommendation holds: medium (0.5) |
```

R12 row:

Before:

```text
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | open | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: A: no, only a guide not already named lifts it; waits on PRD-001's grill session 5 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: low (0.4), no higher than DEC-041 (0.4), whose safety reason it applies |
```

After:

```text
| R12 | break | INV-5 against rule 11 and D41: naming a guide already on the departure in the leaver's place | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named on the departure lifts it; gives up a quick reopen where one guide is enough. B: yes, any naming lifts it; gives up D41's safety reason, as a group set for two guides then sells to one (RISK-001 R28). C: yes, once the office also lowers the maximum group size to what one guide may lead; gives up a new step and words on a screen | A: D41 keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there [I]; cost: an office whose departure needs one guide must name another or cancel | settled | A: no, only a guide not already named lifts it, as recommended (PRD-001 D52, `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G59 | Sam Rivera | 2027-02-26 | real: low (0.4), rests on row 9's wording, as R11; recommendation holds: low (0.4), no higher than DEC-041 (0.4), whose safety reason it applies |
```

R14 row:

Before:

```text
| R14 | break | INV-3 against rule 3 and row 3: the office sets close while a held busy time overlaps a departure kept open | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit; gives up STORY-010 AC8's next read, which changes. B: at the next read, as STORY-010 AC8 reads; gives up the seats that sell in between (INV-3 row 16: 1 seat). C: at once, and the office is told it closed; gives up new words on a screen | A: the busy time is already held, so nothing new is read, D20's reason for an edit [I]; cost: STORY-010 AC8 and E15 gain a line | open | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: A: at once, against the busy times already held, as D20; waits on PRD-001's grill session 5 | Sam Rivera | 2027-02-26 | real: medium (0.6); recommendation holds: medium (0.5), no higher than DEC-023 (0.5), whose reason for an edit it applies, and lower if the engineering estimate (Q3) makes judging on a choice costly |
```

After:

```text
| R14 | break | INV-3 against rule 3 and row 3: the office sets close while a held busy time overlaps a departure kept open | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit; gives up STORY-010 AC8's next read, which changes. B: at the next read, as STORY-010 AC8 reads; gives up the seats that sell in between (INV-3 row 16: 1 seat). C: at once, and the office is told it closed; gives up new words on a screen | A: the busy time is already held, so nothing new is read, D20's reason for an edit [I]; cost: STORY-010 AC8 and E15 gain a line | settled | A: at once, against the busy times already held, as D20, as recommended (PRD-001 D53, `decisions/DEC-051-switch-to-close-applies-at-once.md`). Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`, recorded in PRD-001's grill session 5, G60 | Sam Rivera | 2027-02-26 | real: medium (0.6); recommendation holds: low (0.4), no higher than DEC-003 (0.4), which gives the office the choice it switches, or DEC-023 (0.5), whose reason for an edit it applies, and lower if the engineering estimate (Q3) makes judging on a choice costly |
```

Change log, new last line:

Before:

```text
- 2026-12-22 · Reconciliation: Sam Rivera's answers to R10 to R14 recorded in their rows, from `sam-review.md` in RUN-2026-12-22-8: R10, R11, R12 and R14 wait on PRD-001's grill session 5, and R13 stays open under PRD-001 Q13, owner Sam Rivera, needed by 2027-02-26. Nothing drafted for PRD-001. Evidence still 0.76.
```

After:

```text
- 2026-12-22 · Reconciliation: Sam Rivera's answers to R10 to R14 recorded in their rows, from `sam-review.md` in RUN-2026-12-22-8: R10, R11, R12 and R14 wait on PRD-001's grill session 5, and R13 stays open under PRD-001 Q13, owner Sam Rivera, needed by 2027-02-26. Nothing drafted for PRD-001. Evidence still 0.76.
- 2026-12-22 · Reconciliation: R10, R11, R12 and R14 settled in PRD-001's grill session 5 (RUN-2026-12-22-9, G57 to G60), each as recommended, and each row's outcome and answer cite the PRD-001 D-entry and decision file that settle it (D50 to D53, DEC-048 to DEC-051); R14's recommendation figure goes to low (0.4), capped by DEC-003; on Sam Rivera's yes. Evidence still 0.76.
```

### Part D: the stories

#### S5-9. STORY-003: AC8 and new AC9, E13 and its test, for D50

File: `stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md` · From: grill session 5, G57; grill-me step 7, the story sweep

STORY-002 hands rule 2's lift of a close to STORY-003, whose AC8 lifts a close at once after an edit. D50 holds that lift back while the busy time's feed cannot be read, so AC8 now says the feed can be read, and a new AC9 carries D50 with its example (E13), its build brief line and its first test. Each is appended after the last of its kind. The Constraints quote of rule 2 is in S5-13, with the other stories'.

AC8, and AC9 new after it:

Before:

```text
- [ ] @STORY-003 @AC8 Given a solo guide's departure closed only by one busy time, When "a departure's date, start time, length or meeting point is edited", Then "the close of a busy time it no longer overlaps" lifts "at once". (PRD-001: Rule 2, third sentence; D20)
```

After:

```text
- [ ] @STORY-003 @AC8 Given a solo guide's departure closed only by one busy time, from a feed that can be read, When "a departure's date, start time, length or meeting point is edited", Then "the close of a busy time it no longer overlaps" lifts "at once". (PRD-001: Rule 2, third sentence; D20; D50)
- [ ] @STORY-003 @AC9 Given a solo guide's departure closed only by one busy time, held from a feed that cannot be read, When an edit moves it clear of that busy time, Then "the departure stays closed until a read works". (PRD-001: Rule 2, third sentence; D50)
```

E13, new, after E12:

Before:

```text
| E12 | AC8 | E1's departure, closed by busy 10:00 to 11:00, not by hand | The guide moves the start to 11:00, so the trip runs to 15:00 | Open at once: the times only meet | PRD-001: Rule 2, third sentence, D7, D20; illustrative: the new start; calculated: 11:00 + 4 hours = 15:00 |
```

After:

```text
| E12 | AC8 | E1's departure, closed by busy 10:00 to 11:00, not by hand | The guide moves the start to 11:00, so the trip runs to 15:00 | Open at once: the times only meet | PRD-001: Rule 2, third sentence, D7, D20; illustrative: the new start; calculated: 11:00 + 4 hours = 15:00 |
| E13 | AC9 | E1's departure, closed by busy 10:00 to 11:00, not by hand; the feed cannot be read since 09:00 | The guide moves the start to 14:00, so the trip runs to 18:00 | Stays closed; at the first read that works, 10:00 to 11:00 no longer overlaps 14:00 to 18:00, and it opens | PRD-001: Rule 2, third sentence, D50; Rule 6; illustrative: the new start and the time the feed fails; calculated: 14:00 + 4 hours = 18:00 |
```

Build brief, AC9:

Before:

```text
- AC8, E11, E12: Rule 2, third sentence; D20
```

After:

```text
- AC8, E11, E12: Rule 2, third sentence; D20
- AC9, E13: Rule 2, third sentence; D50; Rule 6
```

Tests, AC9:

Before:

```text
| Unit | STORY-003 AC8: an edit that takes a departure off its only busy time opens it at once | AC8, E11, E12 | E11 or E12 left closed until the next read | An edit onto a busy time (STORY-002 AC7); a hand close (AC2) |
```

After:

```text
| Unit | STORY-003 AC8: an edit that takes a departure off its only busy time opens it at once | AC8, E11, E12 | E11 or E12 left closed until the next read | An edit onto a busy time (STORY-002 AC7); a hand close (AC2) |
| Unit | STORY-003 AC9: an edit does not lift the close of a busy time held from a feed that cannot be read | AC9, E13 | E13 opened before a read works | How long feeds stay unread (PRD-001 Q3) |
```

Frontmatter, updated:

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

#### S5-10. STORY-010: AC7, AC8, E15, new E23 and its test, for D53 and D50

File: `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md` · From: grill session 5, G60 and G57; Sam Rivera named AC8 and E15

Sam Rivera: "STORY-010 AC8 and E15 gain this line." AC8 gains D53's switch, quoting rule 3's "at once", and E15 gains a pointer to E23, a new example row for the switch itself, since E15's own departure has no choice made. A first test protects AC8 and E23. AC7 lifts a close at once after an edit only while the feed can be read, for D50, as STORY-003's AC8 does. Rows are appended after the last of their kind; the test row goes beside the other edit test.

AC7:

Before:

```text
- [ ] @STORY-010 @AC7 Given a departure chosen to close, with no other busy time, hand close (STORY-014 AC4) or departed guide on it, When its busy time clears, or an edit ends the overlap, Then it opens at the next read that works, or after an edit "at once". (PRD-001: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence; Rule 2, third sentence; D20) open: Q10, STORY-006 OQ1
```

After:

```text
- [ ] @STORY-010 @AC7 Given a departure chosen to close, with no other busy time, hand close (STORY-014 AC4) or departed guide on it, When its busy time clears, or an edit ends the overlap, Then it opens at the next read that works, or after an edit "at once" while its feed can be read. (PRD-001: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence; Rule 2, third sentence; D20; D50) open: Q10, STORY-006 OQ1
```

AC8:

Before:

```text
- [ ] @STORY-010 @AC8 Given the list seen, When the office sets a departure to close or to keep open (AC3's words), Then the choice holds at the next read. (PRD-001: Who may change it, row 3; D2; Rule 3, second sentence) open: Q10
```

After:

```text
- [ ] @STORY-010 @AC8 Given the list seen, When the office sets a departure to close or to keep open (AC3's words), Then the choice holds at the next read; a switch from keep open to close while a held busy time overlaps the departure closes it "at once". (PRD-001: Who may change it, row 3; D2; Rule 3, second sentence; Rule 3, fourth sentence; D53) open: Q10
```

E15:

Before:

```text
| E15 | AC8 | E1's departure, no choice made; the list seen | The office sets it to close | The choice holds at the next read. open: Q10 | PRD-001: row 3, D2 |
```

After:

```text
| E15 | AC8 | E1's departure, no choice made; the list seen | The office sets it to close | The choice holds at the next read; a switch to close over a busy time already held closes at once (E23). open: Q10 | PRD-001: row 3, D2, D53 |
```

E23, new, after E22:

Before:

```text
| E22 | AC7 | E2's departure, closed by E1's busy time 10:00 to 11:00 only | The departure's start is moved to 11:30, so it runs to 15:30 | Open again at once, before any read. open: Q10 | PRD-001: Rule 2, D20; copied: the busy time, from E1; calculated: 11:30 + 4 hours = 15:30 |
```

After:

```text
| E22 | AC7 | E2's departure, closed by E1's busy time 10:00 to 11:00 only | The departure's start is moved to 11:30, so it runs to 15:30 | Open again at once, before any read. open: Q10 | PRD-001: Rule 2, D20; copied: the busy time, from E1; calculated: 11:30 + 4 hours = 15:30 |
| E23 | AC8 | E10's departure, marked keep open, open; E1's busy time 10:00 to 11:00 already held | The office sets it to close | Closed at once, before any read. open: Q10 | PRD-001: Rule 3, fourth sentence, D53; copied: the busy time, from E1 |
```

Build brief, AC7:

Before:

```text
- AC7, E14, E17, E22: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence; Rule 2, third sentence; D20; open: Q10; E17, open: STORY-006 OQ1
```

After:

```text
- AC7, E14, E17, E22: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence; Rule 2, third sentence; D20; D50; open: Q10; E17, open: STORY-006 OQ1
```

Build brief, AC8:

Before:

```text
- AC8, E15, E19: row 3; D2; Rule 3, second sentence; open: Q10, through D4, which Q10's Blocks cell names
```

After:

```text
- AC8, E15, E19, E23: row 3; D2; Rule 3, second sentence; Rule 3, fourth sentence; D53; open: Q10, through D4, which Q10's Blocks cell names
```

Tests, AC8 and E23:

Before:

```text
| Unit | STORY-010 AC2: an edit judges overlap again at once, as the office has chosen | AC2, AC3, AC7, E20, E21, E22 | E20 open, or closed only at the next read; E21 closed; E22 still closed | A departure the office has not chosen for (STORY-009 AC5, AC7) |
```

After:

```text
| Unit | STORY-010 AC2: an edit judges overlap again at once, as the office has chosen | AC2, AC3, AC7, E20, E21, E22 | E20 open, or closed only at the next read; E21 closed; E22 still closed | A departure the office has not chosen for (STORY-009 AC5, AC7) |
| Unit | STORY-010 AC8: a switch from keep open to close over a busy time already held closes at once | AC8, E23 | E23 open until the next read | How often reads run (PRD-001 Q3) |
```

Frontmatter, updated:

Before:

```text
updated: 2026-12-22
```

After:

```text
updated: 2026-12-22
```

#### S5-11. STORY-013 AC5 and E13 for D52; STORY-019 AC9 and E17 for D51

File: `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`, `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` · From: grill session 5, G59 and G58; grill-me step 7, the story sweep

STORY-013 AC5 lifts the close when the office names a guide in A's place; D52 says a guide already named does not count, so AC5 says so, and E13 is its example, beside E8, which takes A off. STORY-019 holds rule 14's counts; D51 adds the case of a departure that names two pilot guides, as AC9 with E17, a build brief line and a first test. Rows are appended after the last of their kind.

STORY-013 AC5 (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
- [ ] @STORY-013 @AC5 Given a departure closed because guide A left, When the office names a guide in place of A, Then that closure lifts, and only then, and Rule 3 applies the named guides' busy times. (PRD-001: Rule 11, second sentence; Rule 3, first sentence by id, Home: STORY-010; D15; D41) open: Q10
```

After:

```text
- [ ] @STORY-013 @AC5 Given a departure closed because guide A left, When the office names a guide not already named on it in place of A, Then that closure lifts, and only then, and Rule 3 applies the named guides' busy times. (PRD-001: Rule 11, second sentence; Rule 3, first sentence by id, Home: STORY-010; D15; D41; D52) open: Q10
```

STORY-013 E13, new, after E12 (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| E12 | AC6 | E2's departure, a glacier walk, closed by guide A's leaving; guide C on the account, whose qualification covers rock climbing only | The office names guide C in place of guide A | The office sees row 9's qualification words; guide A is still named and the departure stays closed. open: Q10, OQ2 | PRD-001: Rule 15, row 9, D18; illustrative: the activities and guide C |
```

After:

```text
| E12 | AC6 | E2's departure, a glacier walk, closed by guide A's leaving; guide C on the account, whose qualification covers rock climbing only | The office names guide C in place of guide A | The office sees row 9's qualification words; guide A is still named and the departure stays closed. open: Q10, OQ2 | PRD-001: Rule 15, row 9, D18; illustrative: the activities and guide C |
| E13 | AC5 | E7's departure, closed; guide B free that day | The office names guide B, already named on it, in guide A's place | Stays closed: no guide new to it is named in guide A's place. open: Q10 | PRD-001: Rule 11, D41, D52; illustrative: the guides |
```

STORY-013 build brief, AC5 (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
- AC5, E5, E6, E8: Rule 11; Rule 3; D15; D41; open: Q10
```

After:

```text
- AC5, E5, E6, E8, E13: Rule 11; Rule 3; D15; D41; D52; open: Q10
```

STORY-013 tests, AC5 (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| Unit | STORY-013 AC5: only naming a guide in guide A's place lifts the closure, and Rule 3 applies the named guides' busy times | AC5, E5, E6, E8 | E5 closed, or E6 or E8 open | Q10 |
```

After:

```text
| Unit | STORY-013 AC5: only naming a guide in guide A's place lifts the closure, and Rule 3 applies the named guides' busy times | AC5, E5, E6, E8, E13 | E5 closed, or E6, E8 or E13 open | Q10 |
```

STORY-013 frontmatter, updated (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
updated: 2026-12-22
```

After:

```text
updated: 2026-12-22
```

STORY-019 AC9, new, after AC8 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- [ ] @STORY-019 @AC8 Given a time still marked tentative when the week-six export is taken, When the export is made, Then the second count leaves out its closures, which "count only in the whole". (PRD-001: Goals and success metrics, the note on the tentative row; Rule 14, third sentence) open: Q2, STORY-006 OQ1
```

After:

```text
- [ ] @STORY-019 @AC8 Given a time still marked tentative when the week-six export is taken, When the export is made, Then the second count leaves out its closures, which "count only in the whole". (PRD-001: Goals and success metrics, the note on the tentative row; Rule 14, third sentence) open: Q2, STORY-006 OQ1
- [ ] @STORY-019 @AC9 Given a departure that names two pilot guides, When a read closes it on busy times of both, Then the one closure joins the first count of each guide whose time closed it, and carries one mark, so either guide's firm time marks it for both. (PRD-001: Rule 14; D26; D31; D51) open: Q2, STORY-006 OQ1
```

STORY-019 E17, new, after E16 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| E16 | AC4 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | Guide A moves its start to 14:00, so it runs to 18:00; later guide A deletes the tentative time and the next read works | Both counts unchanged: the edit lifts the close, so the closure ends uncounted and its mark goes; the time going later holds no closure (PRD-001 D20, D33). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence and its test; Rule 2, third sentence; D20; D33; copied: E1's departure; illustrative: the new start; calculated: 14:00 + 4 hours = 18:00 |
```

After:

```text
| E16 | AC4 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | Guide A moves its start to 14:00, so it runs to 18:00; later guide A deletes the tentative time and the next read works | Both counts unchanged: the edit lifts the close, so the closure ends uncounted and its mark goes; the time going later holds no closure (PRD-001 D20, D33). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence and its test; Rule 2, third sentence; D20; D33; copied: E1's departure; illustrative: the new start; calculated: 14:00 + 4 hours = 18:00 |
| E17 | AC9 | E1's departure, naming pilot guides A and B; one read brings guide A's time marked tentative 10:00 to 11:00 and guide B's busy time 10:15 to 11:00 | The read closes it; later both times go and the next read works | First count up by one for guide A and one for guide B; the closure's one mark is set by guide B's busy time, so neither second count goes up. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, D26, D31, D51; copied: the departure, from E1; illustrative: guide B and the times |
```

STORY-019 build brief, AC9 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- AC8, E12: Goals and success metrics, the note on the tentative row; open: Q2, STORY-006 OQ1
```

After:

```text
- AC8, E12: Goals and success metrics, the note on the tentative row; open: Q2, STORY-006 OQ1
- AC9, E17: Rule 14; D26; D31; D51; open: Q2, STORY-006 OQ1
```

STORY-019 tests, AC9 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Unit | STORY-019 AC8: a time still tentative at week six stays out of the second count | AC8, E12 | A count raised for E12 | Q2; STORY-006 OQ1 |
```

After:

```text
| Unit | STORY-019 AC8: a time still tentative at week six stays out of the second count | AC8, E12 | A count raised for E12 | Q2; STORY-006 OQ1 |
| Unit | STORY-019 AC9: a closure two pilot guides' times make joins each one's first count, with one mark | AC9, E17 | E17 counted for one guide only, or a second count raised | Q2; whether a departure can name two guides (row 9's wording); STORY-006 OQ1 |
```

STORY-019 frontmatter, updated (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
updated: 2026-12-22
```

After:

```text
updated: 2026-12-22
```

### Part E: the track record

#### S5-12. Track record: four root decision rows; MOD-001 R10, R11, R12 and R14 notes

File: `record/track-record.md` · From: grill-me output contract: each root decision is one row

Each new root decision gets one row, appended after the last row, with its call, confidence and check date as its file has them. The rows for MOD-001's R10, R11, R12 and R14 keep their call, confidence and check date as called; only the note changes, to say each was settled as called, as RT-1 of RUN-2026-12-22-8 wrote R6's note. R13's row stays as it is.

MOD-001 R10 row, note:

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R10 | Break: an edit moves a departure clear of a busy time held from a feed that cannot be read; rule 2 lifts the close at once, rule 6 keeps it; recommend B, it stays closed until a read works | medium (0.6) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R10 | Break: an edit moves a departure clear of a busy time held from a feed that cannot be read; rule 2 lifts the close at once, rule 6 keeps it; recommend B, it stays closed until a read works | medium (0.6) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera; settled by PRD-001 D50 (`decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`), the call, G57 in RUN-2026-12-22-9 |
```

MOD-001 R11 row, note:

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R11 | Break: two pilot guides' times close one departure that names both; rule 14 does not say whose counts the one closure joins; recommend A, each guide whose time closed it, with one shared mark | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R11 | Break: two pilot guides' times close one departure that names both; rule 14 does not say whose counts the one closure joins; recommend A, each guide whose time closed it, with one shared mark | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera; settled by PRD-001 D51 (`decisions/DEC-049-two-guides-one-closure-each-count.md`), the call, G58 in RUN-2026-12-22-9 |
```

MOD-001 R12 row, note:

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R12 | Break: naming a guide already on the departure in a leaver's place may or may not lift rule 11's close; recommend A, only a guide not already named lifts it | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R12 | Break: naming a guide already on the departure in a leaver's place may or may not lift rule 11's close; recommend A, only a guide not already named lifts it | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera; settled by PRD-001 D52 (`decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`), the call, G59 in RUN-2026-12-22-9 |
```

MOD-001 R14 row, note, and the four rows appended after it, the last row:

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R14 | Break: an office switch from keep open to close, with a held busy time over the departure, applies at once or at the next read; recommend A, at once, as D20 for an edit | medium (0.6) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R14 | Break: an office switch from keep open to close, with a held busy time over the departure, applies at once or at the next read; recommend A, at once, as D20 for an edit | medium (0.6) | 2027-02-26 | open | RUN-2026-12-22-8; queued for Sam Rivera; settled by PRD-001 D53 (`decisions/DEC-051-switch-to-close-applies-at-once.md`), the call, G60 in RUN-2026-12-22-9 |
| 2026-12-22 | grill-me | DEC-048 | When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works | medium (0.5) | 2027-03-05 | open | RUN-2026-12-22-9; PRD-001 D50, grill session 5, G57, from MOD-001 R10 |
| 2026-12-22 | grill-me | DEC-049 | A closure two pilot guides' busy times make joins the first count of each, with one mark, so one guide's firm time marks it for both | medium (0.5) | 2027-06-30 | open | RUN-2026-12-22-9; PRD-001 D51, grill session 5, G58, from MOD-001 R11 |
| 2026-12-22 | grill-me | DEC-050 | Naming a guide already on a departure in a leaver's place does not lift rule 11's close; the office names another guide or cancels | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-9; PRD-001 D52, grill session 5, G59, from MOD-001 R12 |
| 2026-12-22 | grill-me | DEC-051 | A switch from keep open to close while a held busy time overlaps the departure closes it at once, as an edit does | low (0.4) | 2027-03-05 | open | RUN-2026-12-22-9; PRD-001 D53, grill session 5, G60, from MOD-001 R14 |
```

### Part F: rules 2 and 3 quoted again

#### S5-13. Stories: rule 2 and rule 3 quoted again where quoted whole

File: `stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`, `stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`, `stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`, `stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`, `stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`, `stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`, `stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`, `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`, `stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md`, `stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md`, `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`, `stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`, `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`, `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` · From: grill-me step 7: every story quoting a changed rule re-quotes it

Every story whose Constraints quote rule 2 or rule 3 whole quotes the changed sentence again, so each quote stays word for word what PRD-001 will say. The sentence numbers the stories' Out of scope rows cite do not move, since each line joins its sentence. Each story's `updated` becomes 2026-12-22 where it is older; STORY-003, STORY-010, STORY-013 and STORY-019 take theirs in S5-9 to S5-11.

STORY-001, Constraints, Rule 2 (`stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002; the first sentence and the first clause of the second and third (AC1, AC2, AC7) |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002; the first sentence and the first clause of the second and third (AC1, AC2, AC7) |
```

STORY-001, frontmatter, updated (`stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`):

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

STORY-002, Constraints, Rule 2 (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: this story. Tested here: its multi-day clause, its third sentence's edit as it closes (AC7) and its fourth to sixth sentences; its seventh is a limit no criterion tests, shown in E1 (D1); the rest: see Out of scope |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: this story. Tested here: its multi-day clause, its third sentence's edit as it closes (AC7) and its fourth to sixth sentences; its seventh is a limit no criterion tests, shown in E1 (D1); the rest: see Out of scope |
```

STORY-002, frontmatter, updated (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

STORY-003, Constraints, Rule 2 (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
```

STORY-004, Constraints, Rule 2 (`stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
```

STORY-004, frontmatter, updated (`stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`):

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

STORY-006, Constraints, Rule 2 (`stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
```

STORY-006, Constraints, Rule 3 (`stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`):

Before:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).” | Home: STORY-010 (third sentence: STORY-009); its fourth sentence does not cover a feed that cannot be read, so Rule 6 holds (AC5) |
```

After:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | Home: STORY-010 (third sentence: STORY-009); its fourth sentence does not cover a feed that cannot be read, so Rule 6 holds (AC5) |
```

STORY-006, frontmatter, updated (`stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`):

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

STORY-007, Constraints, Rule 2 (`stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
```

STORY-007, Constraints, Rule 3 (`stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`):

Before:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).” | Home: STORY-010 (third sentence: STORY-009); for an outfitter guide's feed it decides what a busy time closes (AC5) |
```

After:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | Home: STORY-010 (third sentence: STORY-009); for an outfitter guide's feed it decides what a busy time closes (AC5) |
```

STORY-007, frontmatter, updated (`stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`):

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

STORY-009, Constraints, Rule 2 (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 (AC5); the edit, tested here (AC5, AC7; E11, E12) |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 (AC5); the edit, tested here (AC5, AC7; E11, E12) |
```

STORY-009, Constraints, Rule 3 (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).” | third sentence (AC5, AC7; DEC-020 call 12); the rest: STORY-010 |
```

After:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | third sentence (AC5, AC7; DEC-020 call 12); the rest: STORY-010 |
```

STORY-010, Constraints, Rule 2 (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | its edges and its edit (AC2, AC3, AC6, AC7); an undecided departure's edit: STORY-009 (AC5, AC7); Home: STORY-002 |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | its edges and its edit (AC2, AC3, AC6, AC7); an undecided departure's edit: STORY-009 (AC5, AC7); Home: STORY-002 |
```

STORY-010, Constraints, Rule 3 (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).” | first, second and fourth sentences |
```

After:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | first, second and fourth sentences |
```

STORY-011, Constraints, Rule 3 (`stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md`):

Before:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).” | first sentence, cited by id (AC3); Home: STORY-010 (third sentence: STORY-009) |
```

After:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | first sentence, cited by id (AC3); Home: STORY-010 (third sentence: STORY-009) |
```

STORY-011, frontmatter, updated (`stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md`):

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

STORY-012, Constraints, Rule 3 (`stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md`):

Before:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).” | Home: STORY-010 (third sentence: STORY-009) |
```

After:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | Home: STORY-010 (third sentence: STORY-009) |
```

STORY-012, frontmatter, updated (`stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md`):

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

STORY-013, Constraints, Rule 3 (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).” | first sentence, cited by id (AC5); Home: STORY-010; third: STORY-009 |
```

After:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | first sentence, cited by id (AC5); Home: STORY-010; third: STORY-009 |
```

STORY-014, Constraints, Rule 3 (`stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`):

Before:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).” | second sentence (AC2, AC5); Home: STORY-010 (third sentence: STORY-009) |
```

After:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | second sentence (AC2, AC5); Home: STORY-010 (third sentence: STORY-009) |
```

STORY-016, Constraints, Rule 3 (`stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`):

Before:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25).” | Home: STORY-010 (third sentence: STORY-009) |
```

After:

```text
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | Home: STORY-010 (third sentence: STORY-009) |
```

STORY-016, frontmatter, updated (`stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`):

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

STORY-019, Constraints, Rule 2 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | third sentence (AC4, E16); Home: STORY-002 |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | third sentence (AC4, E16); Home: STORY-002 |
```
