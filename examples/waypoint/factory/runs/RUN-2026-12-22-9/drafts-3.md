---
id: RUN-2026-12-22-9-drafts-3
type: run
title: PRD-001 grill session 6, round 3 drafts, S5-32 to S5-38
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-9-transcript, RUN-2026-12-22-9-drafts-2, PRD-001, PRD-001-grill, RISK-001, DEC-002, DEC-044, DEC-047, DEC-053]
sources: [factory/runs/RUN-2026-12-22-9/sam-review-2.md, factory/runs/RUN-2026-12-22-9/sam-round-2.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts-2.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md, decisions/DEC-053-reopened-hold-can-be-paid.md, record/track-record.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 6, round 3 drafts, S5-32 to S5-38

Sam Rivera raised G63 on reading session 6, in `sam-review-2.md`: when a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? Sam Rivera leans yes to both. This round drafts that answer, A to both, as the recommended one, so a yes needs no further round. Round 2 is applied; none of round 3 is.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.". A keeps it: the office tells at the naming, as D44 already does, and the checkout is not changed. Option B, which shows the new guide inside the checkout, would change the booking flow, so it is not recommended.

Each before was matched once in its real file on 2026-12-22, after round 2, or, where an edit follows another in the same file, once in the text the earlier edit leaves. The whole set was applied in order to a copy; the checks below name every gate it raises. Nothing is applied to the real files.

- **Part A, G63, S5-32 to S5-36.** S5-32 is Amber: PRD-001 is approved, so it stays approved only on Sam Rivera's yes to these exact lines. Then DEC-054 and its track record row, RISK-001, session 6 in the record, and the transcript.
- **Part B, the confirmations, S5-37 and S5-38.** Asked only after round 3 is applied: session 5's, then session 6's, last.

When applied: each changed file's `updated` is already 2026-12-22; if the apply falls later, `updated` and the change log lines take that date. DEC-054 goes to a grader with DEC-048 to DEC-053 and DEC-030, only after the sessions they come from are confirmed.

| File | Items (S5-) | Edits |
|---|---|---|
| `prds/PRD-001-guide-calendar-sync.md` | 32 | 5 |
| `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md` | 33 | 1 |
| `record/track-record.md` | 33 | 1 |
| `prds/RISK-001-guide-calendar-sync.md` | 34 | 7 |
| `prds/PRD-001-grill.md` | 35, 37, 38 | 11 |
| `factory/runs/RUN-2026-12-22-9/grill-transcript.md` | 36 | 1 |

## The items

### Part A: G63

#### S5-32. Amber: G63's lines in PRD-001

From: G63, raised by Sam Rivera in `sam-review-2.md`; answered A to both parts, if Sam Rivera says so.

From your lean, yes to both. Rule 17's first sentence gains one clause after D44's: at the naming the office also tells each traveller whose hold still runs, and marks the held seat as told; the mark stays on the booking if they pay. Its D49 sentence gains one clause: that traveller gets the same seven days, from being told or from paying, whichever is later. Both follow with a semicolon, so no sentence number a story cites moves. The told mark now sits on held seats too, so the Dependencies line that names it changes as well (step 7's stored-data sweep). D56 records it; Related names DEC-054. Shown before and after as an amend-approved-artifact.

Amber, rules, rule 17 (whole line) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
17. When rule 11 closes a departure that has bookings, the office's list shows those bookings with the departure's held seats, in order of whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell each booked traveller that the guide has left, and to tell them again when it names a guide, marking the booking as told on its list, with the date, each time (PRD-001 D38, D44); the reminder after two working days repeats each working day from a week before the first balance date (PRD-001 D43). If no guide is named three working days before a balance on such a departure falls due, support is alerted: it reads a booking with no mark as not told and tells that traveller, and holds that balance where it can, or refunds it and charges it again only once a guide is named and either that traveller's week to cancel, set out below, has ended or the traveller says they are going (PRD-001 D43, D44, D49). A traveller who cancels a booking on such a departure before a guide is named gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation: during the pilot through a line in support's guidance, and after it through a rule in the refund logic (PRD-001 D45). Once the office names a new guide on such a departure, a booked traveller who cancels within seven days of being told of the new guide, as the mark's date shows, and before the departure starts, gets a full refund of what they paid Waypoint on request, not cut short by the balance date, and a balance charged inside those seven days is refunded too; support reads a booking whose mark is older than the naming as not told of the new guide, tells that traveller and marks it: during the pilot through support's guidance, and after it through the refund logic (PRD-001 D49). Seven days before such a departure starts, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46); whether the payout run skips a departure still closed under rule 11 at its start is decided with Q14 (open: Q14). During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).
```

After:

```text
17. When rule 11 closes a departure that has bookings, the office's list shows those bookings with the departure's held seats, in order of whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell each booked traveller that the guide has left, and to tell them again when it names a guide, marking the booking as told on its list, with the date, each time (PRD-001 D38, D44); when it names a guide, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, with the date, a mark the booking keeps if that traveller pays for the seat (PRD-001 D55, D56); the reminder after two working days repeats each working day from a week before the first balance date (PRD-001 D43). If no guide is named three working days before a balance on such a departure falls due, support is alerted: it reads a booking with no mark as not told and tells that traveller, and holds that balance where it can, or refunds it and charges it again only once a guide is named and either that traveller's week to cancel, set out below, has ended or the traveller says they are going (PRD-001 D43, D44, D49). A traveller who cancels a booking on such a departure before a guide is named gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation: during the pilot through a line in support's guidance, and after it through a rule in the refund logic (PRD-001 D45). Once the office names a new guide on such a departure, a booked traveller who cancels within seven days of being told of the new guide, as the mark's date shows, and before the departure starts, gets a full refund of what they paid Waypoint on request, not cut short by the balance date, and a balance charged inside those seven days is refunded too; support reads a booking whose mark is older than the naming as not told of the new guide, tells that traveller and marks it: during the pilot through support's guidance, and after it through the refund logic (PRD-001 D49); a traveller who pays for a held seat after the naming (PRD-001 D55) gets the same seven days, from being told or from paying, whichever comes later (PRD-001 D56). Seven days before such a departure starts, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46); whether the payout run skips a departure still closed under rule 11 at its start is decided with Q14 (open: Q14). During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).
```

Amber, dependencies, support's guidance (whole line) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- **Support's guidance and alerts after a leaving**: the alert before a balance date and seven days before a start, the told mark it reads, and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49).
```

After:

```text
- **Support's guidance and alerts after a leaving**: the alert before a balance date and seven days before a start, the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).
```

Amber, decisions, D56 (new, after D55) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Status: held, open: Q13, its check. Root decision: `decisions/DEC-053-reopened-hold-can-be-paid.md`.

## Change log
```

After:

```text
Status: held, open: Q13, its check. Root decision: `decisions/DEC-053-reopened-hold-can-be-paid.md`.

**PRD-001 D56 · When the office names a guide on a departure closed under rule 11, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, as it does a booking (D44); a traveller who then pays for the seat (D55) keeps the mark on the booking and gets D49's week to cancel, from being told or from paying, whichever comes later.**
Why: that traveller held a seat with the first guide, as a booked traveller did, and D49's reason reaches them: "They chose the first guide." [E: Sam Rivera, 2026-12-21] Telling at the naming, as D44 does, leaves the checkout as it is, so DEC-002 criterion 4 holds. [I] A week from paying, when that comes later, keeps a traveller told early from losing it before they book. [I]
Who and when: Sam Rivera, 2026-12-22, in writing, grill session 6, G63, edges, rules 11 and 17, D44, D49 and D55, a question Sam Rivera raised on reading session 6, answered A to both parts, on the lean Sam Rivera gave with it: "My lean is yes to both." [E: Sam Rivera, 2026-12-22]
Turned down: Waypoint shows the new guide in the checkout before payment (changes the booking flow, against DEC-002 criterion 4); the week from being told only, as D49 reads for a booking (a traveller told before paying can lose most of it); no week (they chose after the naming, but held the seat with the first guide).
Status: held, open: Q13, through D55. Root decision: `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`.

## Change log
```

Amber, related, grill record (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-053 in `decisions/`, DEC-048 to DEC-053 at draft until their grade, DEC-010 superseded by DEC-014
```

After:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-054 in `decisions/`, DEC-048 to DEC-054 at draft until their grade, DEC-010 superseded by DEC-014
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 17, Dependencies, Decision D56 (new) and Related: when the office names a guide on a departure closed under rule 11, it also tells each traveller whose hold still runs and marks the held seat as told, and a traveller who then pays for the seat gets D49's week, from being told or paying, whichever is later (D56); Related names DEC-054; the evidence share is recounted, 116 cited, 109 inferred and 11 assumed, 0.49, as it was. Grill session 6, G63, round 3 of RUN-2026-12-22-9, amend-approved-artifact, on Sam Rivera's yes.

```

#### S5-33. DEC-054 and its track record row

From: Grill-me step 7 (root decisions).

D56's root decision, at low (0.4), no higher than DEC-053, DEC-044 or DEC-047, each 0.4. Its check reads the office's told marks and support's refund record at week six.

New file, `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`:

```text
---
id: DEC-054
type: decision
title: A hold paid after a new guide is named is told and gets the week
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-044, DEC-047, DEC-053]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md, decisions/DEC-053-reopened-hold-can-be-paid.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
evidence: 0.54
updated: 2026-12-22
graded: none
light: amber
---

# A hold paid after a new guide is named is told and gets the week

## Decision

When the office names a guide on a departure closed under rule 11, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, as it does a booking. A traveller who then pays for the seat, as PRD-001 D55 allows, keeps the mark on the booking and gets D49's week to cancel, from being told or from paying, whichever comes later.

Decided by Sam Rivera, 2026-12-22, in writing, recorded in PRD-001's grill session 6, G63, edges, a question Sam Rivera raised on reading session 6. Carried in PRD-001 D56, rule 17 and Dependencies.

Status: held, open: Q13, through D55 · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-044 has the office tell each booked traveller of the leaving and again when it names a guide, marking each booking as told. [E: decisions/DEC-044-booked-travellers-told-of-a-leaving.md]
- DEC-047 gives a booked traveller seven days from being told of a new guide to cancel for a full refund. [E: decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md]
- DEC-053 lets a seat held before a close be paid for when another guide is named within its 48 hours. [E: decisions/DEC-053-reopened-hold-can-be-paid.md]
- Sam Rivera raised the gap: "Neither reaches a traveller who books by paying for a hold after the naming." [E: factory/runs/RUN-2026-12-22-9/sam-review-2.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A, A | The office tells each traveller whose hold still runs at the naming and marks the held seat; the week runs from being told or paying, whichever is later | A message and a mark for the office, and a refund window support honours [I] |
| B | Waypoint shows the new guide in the checkout before payment | The booking flow as it is, which DEC-002 criterion 4 keeps [I] |
| A, B | As A, but the week runs from being told only, as D49 reads | Most of the week, for a traveller told days before paying [I] |
| C | No telling beyond D38's refusal, and no week | The traveller who held a seat with the first guide [I] |

## The choice

A to both parts, as recommended, on Sam Rivera's lean, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: "My lean is yes to both." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G63, rule 17 told and gave the week to booked travellers only, and a traveller who paid for a hold after the naming, as D55 allows, fell outside both. [E: factory/runs/RUN-2026-12-22-9/sam-review-2.md] |
| Trade-off | The office tells more travellers at a naming, and support honours a few more refunds, from a later date for those who pay after being told. [I] |
| Confidence | Low (0.4), no higher than DEC-053 (0.4), whose paid hold it follows, DEC-044 (0.4), whose telling it widens, or DEC-047 (0.4), whose week it widens. Support's read at week six would lower it, or raise it no higher than DEC-053, DEC-044 and DEC-047 allow; a no to PRD-001 Q13 ends the case with D55. [I] |
| Check date | 2027-06-30: at the week-six read, the office's lists show which held seats were marked told and later paid for, and support's refund record shows which of those travellers cancelled within the week. |

## Change log

- 2026-12-22: written in round 3 of RUN-2026-12-22-9 from PRD-001's grill session 6, G63, as a root decision of PRD-001 (D56), on Sam Rivera's yes. It says "Carried in" from the start, since it goes in only with the lines it names.
```

Track record, row appended (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-053 | A seat held before a close whose 48 hours have not run out when its departure reopens can be paid for, as a new booking on an open departure; decided now, with Q13's answer as its check | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-9, round 2; PRD-001 D55, grill session 6, G62, from MOD-001 R13 |
```

After:

```text
| 2026-12-22 | grill-me | DEC-053 | A seat held before a close whose 48 hours have not run out when its departure reopens can be paid for, as a new booking on an open departure; decided now, with Q13's answer as its check | low (0.4) | 2027-02-26 | open | RUN-2026-12-22-9, round 2; PRD-001 D55, grill session 6, G62, from MOD-001 R13 |
| 2026-12-22 | grill-me | DEC-054 | At a naming after a leaving, the office tells each traveller whose hold still runs and marks the held seat; one who then pays gets D49's week, from being told or paying, whichever is later | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-9, round 3; PRD-001 D56, grill session 6, G63, raised by Sam Rivera |
```

#### S5-34. G63 in RISK-001

From: Grill-me step 7 (a PRD change re-reads the risk register).

The two header lines on a leaving, the policy replies line, flow F7 and the controls of R39 (telling) and R40 (the refund week) name D56. Risk, likelihood and impact words stay as the lenses rated them.

Header, telling after a leaving (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
  - After a guide leaves, the office tells a traveller their held seat is refused and tells each booked traveller of the leaving and of the new guide, marking each booking as told; its list orders held seats and bookings by whichever deadline comes first; support tells any traveller with no mark before the first balance; and the office is sent a message at once when a guide records their own leaving (Rules 11 and 17; PRD-001 D38, D44, D48). [E: prds/PRD-001-guide-calendar-sync.md]
```

After:

```text
  - After a guide leaves, the office tells a traveller their held seat is refused and tells each booked traveller of the leaving and of the new guide, marking each booking as told, and at the naming each traveller whose hold still runs, marking the held seat; its list orders held seats and bookings by whichever deadline comes first; support tells any traveller with no mark before the first balance; and the office is sent a message at once when a guide records their own leaving (Rules 11 and 17; PRD-001 D38, D44, D48, D56). [E: prds/PRD-001-guide-calendar-sync.md]
```

Header, support after a leaving (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
  - After a leaving closes a departure with bookings, support holds or refunds a balance due with no guide named, a traveller who cancels before a guide is named or within seven days of being told of a new one is refunded in full, and seven days before the start support asks the office to name a guide or cancel with a full refund; these are support's steps in the pilot, with the payment flow as it is (Rule 17; PRD-001 D6, D43, D45, D46, D49). [E: prds/PRD-001-guide-calendar-sync.md]
```

After:

```text
  - After a leaving closes a departure with bookings, support holds or refunds a balance due with no guide named, a traveller who cancels before a guide is named or within seven days of being told of a new one, or of paying for a held seat after the naming if that is later, is refunded in full, and seven days before the start support asks the office to name a guide or cancel with a full refund; these are support's steps in the pilot, with the payment flow as it is (Rule 17; PRD-001 D6, D43, D45, D46, D49, D56). [E: prds/PRD-001-guide-calendar-sync.md]
```

Flows, F7 (whole row) (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| F7 A guide leaves an outfitter account: feed removed, busy times deleted, departures that still name them closed until another guide is named; bookings already made stand; the office tells each booked traveller and marks it, support holds or refunds a balance due with no guide named, a traveller who cancels before a guide is named or within seven days of being told of a new one is refunded in full, and payout runs on its date until Q14 is answered | personal data, promise, money | Rules 11 and 17; PRD-001 D9, D12, D13, D43 to D46, D49; the glossary's Balance and Payout rows | security and privacy, safety, operations, money, legal and risk |
```

After:

```text
| F7 A guide leaves an outfitter account: feed removed, busy times deleted, departures that still name them closed until another guide is named; bookings already made stand; the office tells each booked traveller and marks it, support holds or refunds a balance due with no guide named, a traveller who cancels before a guide is named or within seven days of being told of a new one, or of paying for a held seat after the naming if that is later, is refunded in full, and payout runs on its date until Q14 is answered | personal data, promise, money | Rules 11 and 17; PRD-001 D9, D12, D13, D43 to D46, D49, D56; the glossary's Balance and Payout rows | security and privacy, safety, operations, money, legal and risk |
```

Policy replies (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
- **Policy replies:** five drafts, unsent. None is drafted for F7's balance or refund: rule 17 now gives a traveller on a departure whose guide left what they would ask for, a balance held back or a full refund on request (PRD-001 D43, D45, D49), so there is nothing to refuse.
```

After:

```text
- **Policy replies:** five drafts, unsent. None is drafted for F7's balance or refund: rule 17 now gives a traveller on a departure whose guide left what they would ask for, a balance held back or a full refund on request (PRD-001 D43, D45, D49, D56), so there is nothing to refuse.
```

R39, control (whole row) (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| R39 | When rule 11 closes a departure with bookings, the office now tells each booked traveller of the leaving and again when it names a guide, marking each booking as told, and support tells any traveller with no mark before the first balance falls due (D44), so what is left is a traveller neither reaches in time, and whether telling the traveller then meets consumer law where Waypoint sells, which the adviser reads (Q2, D47) | F7; Rule 11; PRD-001 D13, D21; the glossary's Balance and Cancellation policy rows | Medium [I]: every booking on a departure rule 11 closes meets it unless the office chooses to tell its travellers, which no rule asks; a balance already reaches travellers unannounced, as in ticket 48335 [E: signals/2026-11-24-support-thread-export.md] | High [I]: a traveller who chose on the guide's profile and reviews loses money under the cancellation policy, and nobody has asked whether keeping the leaving from the traveller breaks consumer law where Waypoint sells, since Q2 goes to a data protection adviser only | PRD-001 rule 17 (D44; `decisions/DEC-044-booked-travellers-told-of-a-leaving.md`): the office tells each booked traveller of the leaving and again when it names a guide, marking each booking as told on its list; support reads a booking with no mark as not told and tells that traveller before the first balance falls due; the adviser reads the leaving and the balance against consumer law (Q2, D47) | Taken in grill session 4 (GS4-12 and GS4-15, PRD-001 D44 and D47), with the told mark (G55) and the list ordered by whichever deadline comes first (G50) in place of bookings first; nothing further proposed | Sam Rivera | 2027-02-26 | medium (0.6), as the lens: it rests on rule 11's own words, which tell no traveller; the adviser's answer on consumer law would move the impact |
```

After:

```text
| R39 | When rule 11 closes a departure with bookings, the office now tells each booked traveller of the leaving and again when it names a guide, marking each booking as told, and support tells any traveller with no mark before the first balance falls due (D44), so what is left is a traveller neither reaches in time, and whether telling the traveller then meets consumer law where Waypoint sells, which the adviser reads (Q2, D47) | F7; Rule 11; PRD-001 D13, D21; the glossary's Balance and Cancellation policy rows | Medium [I]: every booking on a departure rule 11 closes meets it unless the office chooses to tell its travellers, which no rule asks; a balance already reaches travellers unannounced, as in ticket 48335 [E: signals/2026-11-24-support-thread-export.md] | High [I]: a traveller who chose on the guide's profile and reviews loses money under the cancellation policy, and nobody has asked whether keeping the leaving from the traveller breaks consumer law where Waypoint sells, since Q2 goes to a data protection adviser only | PRD-001 rule 17 (D44; `decisions/DEC-044-booked-travellers-told-of-a-leaving.md`): the office tells each booked traveller of the leaving and again when it names a guide, marking each booking as told on its list; support reads a booking with no mark as not told and tells that traveller before the first balance falls due; at the naming, the office also tells each traveller whose held seat still runs and marks it (D56); the adviser reads the leaving and the balance against consumer law (Q2, D47) | Taken in grill session 4 (GS4-12 and GS4-15, PRD-001 D44 and D47), with the told mark (G55) and the list ordered by whichever deadline comes first (G50) in place of bookings first; nothing further proposed | Sam Rivera | 2027-02-26 | medium (0.6), as the lens: it rests on rule 11's own words, which tell no traveller; the adviser's answer on consumer law would move the impact |
```

R40, control (whole row) (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| R40 | A traveller who cancels a booking on a departure closed under rule 11 before a guide is named, or within seven days of being told of a new guide, now gets a full refund of what they paid Waypoint on request (D45, D49), so what is left is a traveller who does not ask, or cancels after that week, and gets what the trip's cancellation policy sets, and the refund logic itself, which is support's guidance in the pilot and changes after it | F7; Rule 11; PRD-001 D21; the glossary's Cancellation policy and Weather cancellation rows | Medium [I]: needs the traveller to hear of the leaving and cancel before the office acts, which the departed guide's relationship with the traveller, as D21 has it, makes believable | High [E: signals/2026-11-24-support-thread-export.md]: a traveller loses money on a trip the outfitter could not staff; under a strict policy a couple who cancelled 10 days before got nothing back, and half only as the guide's goodwill (ticket 48377) | PRD-001 rule 17 (D45, D49; `decisions/DEC-045-full-refund-before-a-guide-is-named.md`, `decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md`): a traveller who cancels a booking on a departure closed under rule 11 before a guide is named, or within seven days of being told of a new guide, gets a full refund of what they paid Waypoint on request; support's guidance in the pilot, the refund logic after it | Taken in grill session 4 (GS4-13, PRD-001 D45), and widened by Sam Rivera's own GS4-17 (G56, PRD-001 D49) to a week after a new guide is named; nothing further proposed | Sam Rivera | 2027-02-26 | low (0.4): no file says which refund a cancelled guideless departure gets; support's refund guidance, if it already covers the case, would settle it |
```

After:

```text
| R40 | A traveller who cancels a booking on a departure closed under rule 11 before a guide is named, or within seven days of being told of a new guide, now gets a full refund of what they paid Waypoint on request (D45, D49), so what is left is a traveller who does not ask, or cancels after that week, and gets what the trip's cancellation policy sets, and the refund logic itself, which is support's guidance in the pilot and changes after it | F7; Rule 11; PRD-001 D21; the glossary's Cancellation policy and Weather cancellation rows | Medium [I]: needs the traveller to hear of the leaving and cancel before the office acts, which the departed guide's relationship with the traveller, as D21 has it, makes believable | High [E: signals/2026-11-24-support-thread-export.md]: a traveller loses money on a trip the outfitter could not staff; under a strict policy a couple who cancelled 10 days before got nothing back, and half only as the guide's goodwill (ticket 48377) | PRD-001 rule 17 (D45, D49; `decisions/DEC-045-full-refund-before-a-guide-is-named.md`, `decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md`): a traveller who cancels a booking on a departure closed under rule 11 before a guide is named, or within seven days of being told of a new guide, gets a full refund of what they paid Waypoint on request, and so does a traveller who pays for a held seat after the naming, within seven days of being told or paying, whichever is later (D56); support's guidance in the pilot, the refund logic after it | Taken in grill session 4 (GS4-13, PRD-001 D45), and widened by Sam Rivera's own GS4-17 (G56, PRD-001 D49) to a week after a new guide is named; nothing further proposed | Sam Rivera | 2027-02-26 | low (0.4): no file says which refund a cancelled guideless departure gets; support's refund guidance, if it already covers the case, would settle it |
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · RUN-2026-12-22-9, round 3, PRD-001's grill session 6, G63, on Sam Rivera's yes: the header's two lines on a leaving, the policy replies line, F7 and the controls of R39 and R40 name D56; risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

#### S5-35. Session 6 in the grill record

From: Grill-me step 7 and step 8 (recount the branches).

G63's row takes A to both, the header counts 2 branches walked and none open, and the lens line says rules 11 and 17 and D56 were walked. Decisions reached gains D56, Calls made says where its lines sit, Deferred drops G63, and Changes made gains round 3's line. The Confirmation stays not given, to be asked once round 3 is applied.

Header line (`prds/PRD-001-grill.md`):

Before:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, on MOD-001 R13, the one break the model station cannot pass while it stays open · Answered by: Sam Rivera, in writing · Branches: 1 walked, 1 open (G63) · Gap lenses: rules 4 and 11 and D55 walked once; it raised nothing, and Sam Rivera raised G63 on reading it
```

After:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, on MOD-001 R13, the one break the model station cannot pass while it stays open · Answered by: Sam Rivera, in writing · Branches: 2 walked, none open · Gap lenses: rules 4 and 11 and D55 walked once; it raised nothing, and Sam Rivera raised G63 on reading it; rules 11 and 17 and D56 walked once after G63, raising nothing
```

The line after the header (`prds/PRD-001-grill.md`):

Before:

```text
Every turn, with the options, the floor it touches and the reasons: `factory/runs/RUN-2026-12-22-9/grill-transcript.md`, G62. It was put to Sam Rivera in round 2 of RUN-2026-12-22-9 (`factory/runs/RUN-2026-12-22-9/sam-round-2.md`), with DEC-002 criterion 4 word for word; session 5 did not ask it, as Sam Rivera wrote that R13 "should not get a second answer in session 5". Each change, before and after: `factory/runs/RUN-2026-12-22-9/drafts-2.md`.
```

After:

```text
Every turn, with the options, the floor it touches and the reasons: `factory/runs/RUN-2026-12-22-9/grill-transcript.md`, G62 and G63. It was put to Sam Rivera in round 2 of RUN-2026-12-22-9 (`factory/runs/RUN-2026-12-22-9/sam-round-2.md`), with DEC-002 criterion 4 word for word; session 5 did not ask it, as Sam Rivera wrote that R13 "should not get a second answer in session 5". Each change, before and after: `factory/runs/RUN-2026-12-22-9/drafts-2.md`, and for G63, put to Sam Rivera in round 3 (`factory/runs/RUN-2026-12-22-9/sam-round-3.md`), `factory/runs/RUN-2026-12-22-9/drafts-3.md`.
```

Not settled here (`prds/PRD-001-grill.md`):

Before:

```text
Not settled here: PRD-001 Q13, which stays open as D55's check; MOD-001 R13 and INV-4, which the model station walks again under D55; criteria for D55, which go to prd-to-stories.
```

After:

```text
Not settled here: PRD-001 Q13, which stays open as D55's check; MOD-001 R13 and INV-4, which the model station walks again under D55; criteria for D55 and D56, which go to prd-to-stories.
```

Questions, G63 row (`prds/PRD-001-grill.md`):

Before:

```text
| G63 | Edges · rules 11 and 17, D44, D49, D55 · raised by Sam Rivera | When a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? | to be put in the next round, with options | awaiting Sam Rivera; Sam Rivera leans yes to both | open | none yet |
```

After:

```text
| G63 | Edges · rules 11 and 17, D44, D49, D55 · raised by Sam Rivera | When a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? | A to both: at the naming the office tells each traveller whose hold still runs and marks the held seat; one who then pays gets D49's week, from being told or paying, whichever is later | A to both | taken | PRD-001 D56 |
```

Decisions reached, D56 (after D55) (`prds/PRD-001-grill.md`):

Before:

```text
- Edges, rules 4 and 11: a seat held before a close whose 48 hours have not run out when the departure opens again, or another guide is named, can be paid for, as a new booking on an open departure; decided now at low (0.4), with Q13's answer as its check (PRD-001 D55; `decisions/DEC-053-reopened-hold-can-be-paid.md`).
```

After:

```text
- Edges, rules 4 and 11: a seat held before a close whose 48 hours have not run out when the departure opens again, or another guide is named, can be paid for, as a new booking on an open departure; decided now at low (0.4), with Q13's answer as its check (PRD-001 D55; `decisions/DEC-053-reopened-hold-can-be-paid.md`).
- Edges, rules 11 and 17: when the office names a guide after a leaving, it also tells each traveller whose hold still runs and marks the held seat as told; one who then pays for the seat keeps the mark and gets D49's week, from being told or paying, whichever is later (PRD-001 D56; `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`).
```

Calls made, a second (`prds/PRD-001-grill.md`):

Before:

```text
- D55's lines join rule 4's second sentence and rule 11's held-seat clause, each after D21's, with a semicolon, so no sentence number a story cites moves.
```

After:

```text
- D55's lines join rule 4's second sentence and rule 11's held-seat clause, each after D21's, with a semicolon, so no sentence number a story cites moves.
- D56's lines join rule 17's first sentence after D44's and its D49 sentence after D49's, each with a semicolon, so no sentence number a story cites moves.
```

Deferred, G63 leaves (`prds/PRD-001-grill.md`):

Before:

```text
- PRD-001 Q13 stays open as D55's check: Sam Rivera, once the adviser's reading of the terms is in (Q2), by 2027-02-26. A no reverses D55.
- G63, open: Sam Rivera, in the next round of RUN-2026-12-22-9, before session 6 is confirmed.
```

After:

```text
- PRD-001 Q13 stays open as D55's check: Sam Rivera, once the adviser's reading of the terms is in (Q2), by 2027-02-26. A no reverses D55.
```

Changes made, round 3 (`prds/PRD-001-grill.md`):

Before:

```text
- [x] S5-25 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`: rules 4 and 11, Q13, D55, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] S5-25 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`: rules 4 and 11, Q13, D55, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S5-32 of `factory/runs/RUN-2026-12-22-9/drafts-3.md`, round 3: rule 17, Dependencies, D56, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-9/sam-review-3.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

Confirmation (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. Sam Rivera confirms session 6 once round 2 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.
```

After:

```text
Not yet given. G63 is answered and carried; Sam Rivera confirms session 6 once round 3 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.
```

#### S5-36. G63 in the transcript

From: Grill-me (every turn in the transcript).

G63's turn, with the floor word for word, both parts' options, an example, the recommendation, your answer, the outcome, the check against earlier answers and the lens walk. The quoted answer reads "A to both" until your words are in: if they say more, they replace it, word for word, and nothing else changes.

G63 (appended) (`factory/runs/RUN-2026-12-22-9/grill-transcript.md`):

Before:

```text
Sam Rivera raised G63 on reading it, in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: when a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? Open; it is put to Sam Rivera in the next round, with options and a recommended answer.
```

After:

```text
Sam Rivera raised G63 on reading it, in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: when a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? Open; it is put to Sam Rivera in the next round, with options and a recommended answer.

---

## G63 (grill session 6)

Raised by Sam Rivera on reading session 6, in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, and put in round 3 (`factory/runs/RUN-2026-12-22-9/sam-round-3.md`). Lens: edges, rules 11 and 17, D44, D49 and D55.

The floor it touches, word for word: DEC-002 criterion 4, the hard floor: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot.".

It touches the booking flow line: showing the new guide inside the checkout would change it; telling at the naming, as D44 does, would not.

**Question.** Under D55, a traveller whose seat was held before a guide's leaving can pay for it once the office names another guide. Is that traveller told of the new guide before paying, and do they get D49's week to cancel?

Part 1, telling:

| Option | What it means |
|---|---|
| Recommended | A. At the naming, the office tells each traveller whose hold still runs, as D44 for a booking, and marks the held seat as told; the mark stays on the booking if they pay. |
| B | Waypoint shows the new guide in the checkout before payment (changes the booking flow). |
| C | No telling beyond D38's refusal. |

Part 2, the week:

| Option | What it means |
|---|---|
| Recommended | A. Yes, seven days from being told or from paying, whichever is later, ending at the start as D49's does. |
| B | Yes, seven days from being told only, as D49 reads for a booking. |
| C | No week: they paid after knowing the new guide. |

Example: told on Monday, the traveller pays on Thursday. Under A the week runs to the next Thursday; under B to the next Monday, four days after paying.

Confidence in the recommendation: low (0.4), no higher than DEC-053 (0.4), DEC-044 (0.4) or DEC-047 (0.4).

**Answer, Sam Rivera, 2026-12-22,** word for word from `factory/runs/RUN-2026-12-22-9/sam-review-3.md`:

> A to both

Outcome: taken, as recommended. Decision: PRD-001 D56, a root decision (`decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`).

Checked against earlier answers: D44 tells booked travellers and D49 gives them the week; D56 reaches the traveller D55 lets book after the naming, for D49's own reason, "They chose the first guide." D43's hold on a balance waits for the same week. No clash.

Gap lens walk of D56, over rules 11 and 17 and D38, D43, D44 and D49: the told mark now sits on held seats too, and the Dependencies line that names it says so; support's step that reads a mark older than the naming reads a paid hold's mark the same way; the adviser's brief (D47) already covers the booking rules after a leaving. Nothing raised.
```

### Part B: the confirmations, asked last

#### S5-37. Confirm session 5

From: Grill-me step 7; RUN-2026-12-22-11, finding 1.

Asked once round 3 is applied: read session 5 top to bottom on the real file. Your words go in word for word. Then session 5 goes to the grader.

Session 5, Confirmation (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. G61 is answered and carried; Sam Rivera confirms session 5 once round 2 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 5 top to bottom on the real file, after rounds 2 and 3 of RUN-2026-12-22-9: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

#### S5-38. Confirm session 6

From: Grill-me step 7.

Asked once round 3 is applied, last: read session 6 top to bottom on the real file. Your words go in word for word. Then session 6 goes to the grader.

Session 6, Confirmation (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. G63 is answered and carried; Sam Rivera confirms session 6 once round 3 of RUN-2026-12-22-9 is applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 6 top to bottom on the real file, after round 3 of RUN-2026-12-22-9: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

## The sweeps

Grill-me step 7's sweeps, run for D56:

- **Stories quoting rule 17.** None: no story in `stories/` quotes rule 17 or cites D44 or D49, so none re-quotes, from a search of `stories/` on 2026-12-22. [I]
- **Criteria for D56.** None written here. D56's criteria, with D54's and D55's, go to prd-to-stories, as session 6's "Not settled here" line says after S5-35.
- **Stories pushed past the contract.** None by this round, since no story changes. The four already listed for a re-cut (STORY-003, STORY-009, STORY-010 and STORY-019) stand as session 5 lists them.
- **Numbered tables.** One new track record row, DEC-054, appended at the end, after DEC-053's (S5-33). No open question is added: D56 rests on Q13 through D55, and Q13's row already names D55.
- **PRD change log.** One line, newest first (S5-32).
- **Root decisions.** D56 becomes DEC-054 (S5-33). DEC-044 and DEC-047 are not changed: D56 adds a case beside theirs, in its own file, and each keeps its own wording.
- **RISK-001.** Re-read for every line naming rule 17's telling or week: the header's two lines, the policy replies line, F7, R39 and R40 (S5-34). R38 names rule 17 for the balance (D43), which D56 does not touch. Ratings stay as the lenses gave them.
- **MOD-001.** Not edited. Rule 17 changes, so grill-me step 7 sends MOD-001 to domain-model for a full walk: the "Guide named on a departure" and "Traveller cancels after a leaving" events (rule 17; D45, D49), INV-4 and INV-5, and the told mark on a held seat, which is new stored data.
- **Confidence.** D56 and DEC-054 at low (0.4), no higher than DEC-053, DEC-044 or DEC-047, each 0.4. The mover says what would lower it, or raise it no higher than those three allow.


## Checks on the copies

The whole round, S5-32 to S5-36, was applied in order to a copy of the real tree as it stands after round 2. Every before matched once; no edit had an after equal to its before.

- **Workspace check:** 9 problems on the copy, against 8 on the real tree. All are grade gates: PRD-001 cites DEC-030 and DEC-048 to DEC-053, and on the copy DEC-054 too, none graded pass; DEC-030 is built on by PRD-001. They clear when those decisions pass their grades, after sessions 5 and 6 are confirmed.
- **`--hedges` and `--movers`** on the six files round 3 touches: none on the real tree, none on the copy.
- **`--stale`:** one line on both, session 2's header, which gives PRD-001's date as it stood at that session, kept as that session's own record.
- **`--unlabelled`:** 24 new lines on the copy, each a "read" line kind (headers, the Decision, the transcript's options and the track record row), as every earlier round.
- **`check-set.mjs`:** the same 11 lines on the real tree and the copy.
- **Evidence shares:** PRD-001 stays 0.49 (116 cited, 109 inferred, 11 assumed); RISK-001 stays 0.47; DEC-054 is 0.54.

