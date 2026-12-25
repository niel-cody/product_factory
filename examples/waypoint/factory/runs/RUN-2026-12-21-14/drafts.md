---
id: RUN-2026-12-21-14-drafts
type: run
title: RISK-001 rework drafts, rounds 11 and 13
status: draft
station: grill
owner: Sam Rivera
links: [RISK-001, PRD-001, PRD-001-grill, CTX-001, CTX-003, DEC-007, DEC-021, DEC-022, DEC-024, DEC-025, DEC-026, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-016, STORY-017, STORY-018, RUN-2026-12-21-13-grade]
sources: [factory/runs/RUN-2026-12-21-13/grader.md, factory/runs/RUN-2026-12-20-22/grader.md, factory/runs/RUN-2026-12-21-14/lens-returns.md, prds/RISK-001-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, context/product-brief.md, context/strategy.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-024-held-seat-refused-at-close.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-booking-funnel.csv, stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md, stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md, stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md, stories/STORY-018-record-that-a-guide-has-left.md]
updated: 2026-12-21
graded: none
light: amber
---

# RISK-001 rework drafts, R11-1 to R11-65

Round 13, R13-1 to R13-19, from the F7 returns, follows round 11 at the end of this file.

Every finding of the set grade RUN-2026-12-21-13 on RISK-001, drafted as an item, then every fault the sweep found in the same classes, then what the four lens returns on F17 to F19 and on F8 under rule 15 give the register, each said to come from where it did. Nothing here is applied: each item waits for Sam Rivera's yes, item by item, and a yes covers only the text shown.

Each item names its file, where it came from, a note, and its full before and after. Each before matches its file exactly once as the file stands today; where an item makes more than one edit, each is shown as (a), (b) and on. "No count changes" means no label is added, removed or changed.

How the items hang together:
- R11-1 to R11-5 answer the major; R11-6 to R11-8 the two minors; R11-9 to R11-21 and R11-37 come from the sweep of RISK-001; R11-22 to R11-35 from the glossary's hedge check and its ripple.
- R11-38 to R11-61 come from the lens returns, gathered word for word in `lens-returns.md`: R11-38 merges the safety lens's S1 into R2, R11-39 to R11-56 add R20 to R37, R11-57 lists what the lenses cut and merged, and R11-58 to R11-61 are the policy replies.
- R11-62 to R11-65 draft what the sweep flagged outside RISK-001: PRD-001 D6 and DEC-007 on what support's record keeps under D28, and two lines of the product brief.
- R11-1, R11-3, R11-5, R11-14, R11-15, R11-21 and R11-36 were revised after the lens returns came in, before any answer; each note says what changed.
- R11-25 to R11-35 follow R11-22 and R11-23: if either is a no, the items that re-quote it go too. R11-65 goes with R11-64.
- R11-39 to R11-56 each show R19's row as their anchor, and R11-39 to R11-44 R3's waiting line: apply them from R11-56 down to R11-39, so the rows land in number order. Apply R11-60 before R11-59 for the same reason. Any of them can be a no on its own.
- R11-36 is RISK-001's change log, one line for each group of items; a line drops or changes with the items it names. R11-61 counts the replies approved.
- R11-21's evidence share (0.46) holds only with every RISK-001 item applied; it is recounted for whatever is approved. So is DEC-007's (0.4) in R11-63.
- Where a proposed control asks PRD-001 to change, the row says it rests on a question for grill session 4 (GS4-1 to GS4-10), listed in `sam-round-11.md`. This run changes no line of PRD-001 except R11-26, R11-27 and R11-62, which you asked to see.

With every item applied on a scratch copy, the workspace check fails on three gates, and on nothing else: `prds/PRD-001-grill.md`, because PRD-001 builds on it and it is not graded pass; `prds/PRD-001-guide-calendar-sync.md`, because IDEA-002 builds on it and it is not graded pass; and, new with R11-63, `decisions/DEC-007-checkout-under-way-completes.md`, because PRD-001 builds on it and the change sets it to graded none. Each clears when its own grade passes. See `audit.md`.

### R11-1. Header, Subject: the version the rows read now, and the first draft's kept in one line

File: `prds/RISK-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-13, finding 1 (major)

The Subject named PRD-001 as approved on 2026-12-20, but PRD-001 now reads in-review, updated 2026-12-21, graded none, and R1 to R3 and R9 cite rules 15 and 16 and D23 and D31, which that version did not hold. The line now names the version as it stands, keeps the first draft's version in one sentence, and says which rows were read on which version. PRD-001's change log shows both versions: the approval on 2026-12-20 and the move to in-review on 2026-12-21, with rules 15 and 16 new in session 2. Revised after the lens returns, before any answer: the line said F17 to F19 wait for their lenses; it now says they were read and what came of it, as R11-38 to R11-56 draft. Adds one `[E]`.

Before:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here.
```

After:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at in-review, updated 2026-12-21, graded none, after grill sessions 2 and 3 (PRD-001 D18 to D33). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here.
```

### R11-2. Header, controls already in place: the three Sam Rivera chose for R1 to R3

File: `prds/RISK-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-13, finding 1 (major)

The grade asks for the chosen controls in the header, R2's marked not in place until Q11. Three bullets go after the last one. Each cites the rule as PRD-001 now holds it, then who chose it and when, from the decision's Who and when line, one label per claim. Adds six `[E]`.

Before:

```text
  - Waypoint checks each guide's qualification certificate and insurance at sign-up and once a year, as support explains it to travellers. [E: signals/2026-11-24-support-thread-export.md]
```

After:

```text
  - Waypoint checks each guide's qualification certificate and insurance at sign-up and once a year, as support explains it to travellers. [E: signals/2026-11-24-support-thread-export.md]
  - Each feed's link is kept encrypted, shown only as the site it points to once saved, never written to a log or an error record, and deleted with the feed (Rule 16; who may change it, last row). [E: prds/PRD-001-guide-calendar-sync.md] Sam Rivera chose it for R1 on 2026-12-21, in grill session 2, G19 (PRD-001 D19). [E: prds/PRD-001-guide-calendar-sync.md]
  - A feed whose last read that worked held busy times with no time zone tells the guide they are read in each departure's local time (Scope, Show the read's state). [E: prds/PRD-001-guide-calendar-sync.md] Sam Rivera chose it for R3 on 2026-12-21, in grill session 2, G23, and turned down a per-feed zone setting (PRD-001 D23). [E: prds/PRD-001-guide-calendar-sync.md]
  - Not in place until Q11: on an outfitter account a guide can be named on a departure only if their qualification covers the trip's activity, and a mismatch is refused with the reason (Rule 15; who may change it, row 9). [E: prds/PRD-001-guide-calendar-sync.md] Sam Rivera chose it for R2 on 2026-12-21, in grill session 2, G18, and it runs only if the sign-up records hold which activities each qualification covers (PRD-001 D18; open: Q11). [E: prds/PRD-001-guide-calendar-sync.md]
```

### R11-3. Waiting for a person, R2: queued Amber until Q11

File: `prds/RISK-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-13, finding 1 (major)

The grade asks that R2 stay Amber until Q11. The line said "waits on Q11"; it now says the control is not in place and the risk stays queued Amber until then, as the trade-off will (R11-5). R1 and R3 have chosen controls and nothing waiting, so their lines stay. Revised after the lens returns, before any answer: the line adds the safety lens's point that Q11 does not gate the pilot, merged into R2 by R11-38. No count changes.

Before:

```text
- R2 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 rule 15 (D18) · waits on Q11: Sam Rivera, from the sign-up records, before the pilot starts and by 2027-05-12; if the records do not hold the activities, the check cannot run and the choice comes back.
```

After:

```text
- R2 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 rule 15 (D18), not in place until Q11 · queued Amber until Q11: Sam Rivera, from the sign-up records, before the pilot starts and by 2027-05-12; if the records do not hold the activities, the check cannot run and the choice comes back. The safety lens asks that Q11 gate the pilot and be answered by 2027-02-26, a question for grill session 4 (GS4-3).
```

### R11-4. Output contract, Baseline: the version as it stands, the first draft's kept

File: `prds/RISK-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-13, finding 1 (major)

As R11-1, for the baseline: one label for each version, both from PRD-001's frontmatter and change log. Adds two `[E]`.

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-20, with the controls in the header. Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

After:

```text
| Baseline | PRD-001 at in-review, updated 2026-12-21, graded none, after grill sessions 2 and 3, with the controls in the header, R2's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

### R11-5. Output contract, Trade-off: R1 and R3 chosen, R2 Amber until Q11

File: `prds/RISK-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-13, finding 1 (major)

The trade-off still said R1 to R3 were open and queued Amber. It now says R1 and R3 have chosen controls, what R3's choice gave up, and that R2 stays Amber until Q11. It also named Sam Rivera with a pronoun ("in their name"); it now uses the name. Three `[E]` and one `[I]` are added. The `[I]` line comes from DEC-026's trade-off, which that file labels `[I]`, so it stays `[I]` here. Revised after the lens returns, before any answer: two sentences say R20 to R25 are queued Amber, none an accepted risk, and which proposed controls wait on grill session 4. No label is added. Adds three `[E]` and one `[I]`.

Before:

```text
| Trade-off | Each proposed control's cost is in its row: most are a message, a line of copy or one setting; R1, R2 and R3 add build to an estimate that does not exist yet (Q3). [I] If Sam Rivera leaves R1, R2 or R3 uncovered, each becomes an accepted risk, in their name and dated; until then each is open and queued Amber, because the register accepts no high-impact risk itself. R17 and R19 keep only the PRD's own pilot counts as their control, at the cost their rows name. |
```

After:

```text
| Trade-off | Each proposed control's cost is in its row: most are a message, a line of copy or one setting; R1, R2 and R3 add build to an estimate that does not exist yet (Q3). [I] Sam Rivera chose R1's and R3's controls on 2026-12-21 (PRD-001 D19, D23), so neither is left uncovered. [E: prds/PRD-001-guide-calendar-sync.md] R3's choice turned down a per-feed zone setting, which comes back to Sam Rivera if Q3 finds zone-less times common. [E: prds/PRD-001-guide-calendar-sync.md] Meanwhile a guide whose calendar cannot add a zone closes the right hours by hand. [I] R2's control, chosen the same day (PRD-001 D18), runs only if Q11 finds the sign-up records hold which activities each qualification covers, by 2027-05-12. [E: prds/PRD-001-guide-calendar-sync.md] Until then R2 stays open and queued Amber, because the register accepts no high-impact risk itself; if the records do not hold them, R2 comes back to Sam Rivera, to choose again or to leave it as an accepted risk, in Sam Rivera's name and dated. R20 to R25, from the lens returns in RUN-2026-12-21-14, are high impact with no control and are queued Amber for Sam Rivera; none is an accepted risk until Sam Rivera says so, in Sam Rivera's name and dated. Most of their proposed controls, and those of R26 to R28 and R30 to R32, ask PRD-001 to change, so they rest on questions for grill session 4 and cost what each row says. R17 and R19 keep only the PRD's own pilot counts as their control, at the cost their rows name. |
```

### R11-6. R3, Control today: "that worked"

File: `prds/RISK-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-13, finding 2

PRD-001 Scope (Show the read's state), D23 and DEC-026 all say "whose last read that worked". The search for "last read held" across the workspace, run folders and the record aside, finds this cell only. No count changes.

Before:

```text
| R3 | A busy time with no time zone of its own is read in the departure's local time, so a guide whose calendar keeps zone-less times in another zone from the departure has the wrong hours closed and the real busy hours left open, and a seat sells on a time the guide has sold | F14; PRD-001 D17; Rule 2 | Low [I]: the grill records as an assumption that most busy times carry a zone, and a mismatch also needs a departure in a zone other than the one the guide's calendar keeps | High [I]: a traveller's deposit is held for a seat the guide has already sold, until the guide cancels and the refund runs | PRD-001 D23 (`decisions/DEC-026-zone-less-times-shown-to-the-guide.md`): a feed whose last read held busy times with no time zone tells the guide they are read in each departure's local time; D17 stands, and the guide cannot set a zone | The line of copy is taken; the per-feed zone setting is not, and comes back to Sam Rivera if Q3 finds zone-less times common | Sam Rivera | 2027-03-05 | low (0.4): no file shows how many feeds carry zone-less times; the engineering estimate reads the feed formats (Q3) |
```

After:

```text
| R3 | A busy time with no time zone of its own is read in the departure's local time, so a guide whose calendar keeps zone-less times in another zone from the departure has the wrong hours closed and the real busy hours left open, and a seat sells on a time the guide has sold | F14; PRD-001 D17; Rule 2 | Low [I]: the grill records as an assumption that most busy times carry a zone, and a mismatch also needs a departure in a zone other than the one the guide's calendar keeps | High [I]: a traveller's deposit is held for a seat the guide has already sold, until the guide cancels and the refund runs | PRD-001 D23 (`decisions/DEC-026-zone-less-times-shown-to-the-guide.md`): a feed whose last read that worked held busy times with no time zone tells the guide they are read in each departure's local time; D17 stands, and the guide cannot set a zone | The line of copy is taken; the per-feed zone setting is not, and comes back to Sam Rivera if Q3 finds zone-less times common | Sam Rivera | 2027-03-05 | low (0.4): no file shows how many feeds carry zone-less times; the engineering estimate reads the feed formats (Q3) |
```

### R11-7. R1, Risk and Flow and section: what holds with rule 16 in place

File: `prds/RISK-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-13, finding 3

(a) The risk said no rule or row says who may see the link or how it is kept; rule 16 and the last row of who may change it now do. The risk now says what is left with rule 16 in place: someone who reaches the stored link itself. Its likelihood already reads that way ("needs someone to reach the stored link and use it on purpose"). (b) The flow cell names rule 16 and the last row. Both edits are in one row, shown whole. No count changes.

Before:

```text
| R1 | The feed link a guide pastes is kept so the feed can be read again, and no rule or row in PRD-001 says who may see it or how it is kept; anyone who reaches it can open the guide's whole calendar, other clients' names included | F4; Scope, Connect a feed; who may change it, rows 1 and 2 | Low [I]: needs someone to reach the stored link and use it on purpose | High [A]: that a feed link opens titles and attendees to whoever holds it is assumed; no file in the workspace shows what a link carries | PRD-001 rule 16 and who may change it, last row (D19, `decisions/DEC-022-feed-link-kept-secret.md`): the link is stored encrypted, shown to the guide, the office and support only as the site it points to once saved, never written to a log, and deleted with the feed | Taken as proposed, with deletion on removal added; nothing further proposed | Sam Rivera | 2027-03-05 | low (0.35): the impact rests on an assumption; the engineering estimate (Q3) and the adviser (Q2) would settle what a link carries and how it must be kept |
```

After:

```text
| R1 | The feed link a guide pastes is kept so the feed can be read again, and rule 16 keeps it encrypted, out of every log and shown only as its site, but anyone who reaches the stored link itself can still open the guide's whole calendar, other clients' names included | F4; Scope, Connect a feed; Rule 16; who may change it, rows 1 and 2 and the last row | Low [I]: needs someone to reach the stored link and use it on purpose | High [A]: that a feed link opens titles and attendees to whoever holds it is assumed; no file in the workspace shows what a link carries | PRD-001 rule 16 and who may change it, last row (D19, `decisions/DEC-022-feed-link-kept-secret.md`): the link is stored encrypted, shown to the guide, the office and support only as the site it points to once saved, never written to a log, and deleted with the feed | Taken as proposed, with deletion on removal added; nothing further proposed | Sam Rivera | 2027-03-05 | low (0.35): the impact rests on an assumption; the engineering estimate (Q3) and the adviser (Q2) would settle what a link carries and how it must be kept |
```

### R11-8. F9: names the mark on each closure

File: `prds/RISK-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-13, finding 3

Rule 14 keeps one mark on each closure while it lasts (D31), and R9 already names it while citing F9. The flow now names it and cites D31. No count changes.

Before:

```text
| F9 Two closure counts are kept for each pilot guide and deleted after the week-six read | personal data | Rule 14; PRD-001 D8 | security and privacy, legal and risk |
```

After:

```text
| F9 Two closure counts for each pilot guide, and one mark on each closure while it lasts, are kept with no times and deleted after the week-six read | personal data | Rule 14; PRD-001 D8, D31 | security and privacy, legal and risk |
```

### R11-9. Header, controls: rules 1 and 4 as PRD-001 now holds them

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, class "a line that reads PRD-001 other than it now reads" (grade finding 3's class)

(a) Rule 4 now names held seats and refuses payment for one after a close (D21), and a clash is rule 4's meaning (D28). (b) Rule 1 now keeps each start and end in the form the feed gives it (D24) and, beside the pilot counts, the mark on each closure (D31). Both bullets keep their one label. No count changes.

Before:

```text
  - A read never cancels, moves or refunds a booking; a clash on a booked departure is shown to the guide and, on an outfitter account, the office (Rule 4). [E: prds/PRD-001-guide-calendar-sync.md]
  - Waypoint stores only the start and end of each busy time and its tentative mark, and a tester checks that no title, description, location or attendee is in anything stored, shown or exported (Rule 1). [E: prds/PRD-001-guide-calendar-sync.md]
```

After:

```text
  - A read never cancels, moves or refunds a booking; a clash (a booking or a held seat on a departure a busy time overlaps) is shown to the guide and, on an outfitter account, the office, and paying for a seat held before the close is refused as a new booking (Rule 4; PRD-001 D21, D28). [E: prds/PRD-001-guide-calendar-sync.md]
  - Apart from the pilot counts and the mark on each closure in rule 14, which hold no times, Waypoint stores only the start and end of each busy time, in the form the feed gives it, and its tentative mark, and a tester checks that no title, description, location or attendee is in anything stored, shown or exported (Rule 1; PRD-001 D24, D31). [E: prds/PRD-001-guide-calendar-sync.md]
```

### R11-10. Header, controls: the support count as D28 reads a clash, and D25

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, old wording the grill changed (G28, "clash"); and class "a line that reads PRD-001 other than it now reads"

(a) "Support counts mid-checkout clashes" came from DEC-007 before G28. A clash now means rule 4's meaning, and support's record keeps only the clashes that became double-bookings; Waypoint's booking records count every late checkout (PRD-001 Dependencies, D28; DEC-030). The line splits in two, each cited to PRD-001's Dependencies. DEC-007's label goes; DEC-007 stays in `sources`, as R4 still names it. (b) D25 is a control on R14 (R11-19), added as its own bullet. Removes one `[E]` (DEC-007) and adds three (PRD-001): net two more `[E]`.

Before:

```text
  - Support counts mid-checkout clashes in its pilot record. [E: decisions/DEC-007-checkout-under-way-completes.md]
```

After:

```text
  - Support marks each pilot double-booking whose checkout began before the read closed the departure (Dependencies; PRD-001 D6). [E: prds/PRD-001-guide-calendar-sync.md] Waypoint's booking records count every checkout that completed after a read closed its departure, double-booking or not, if they keep when each departure closed (Dependencies; PRD-001 D28; open: Q12). [E: prds/PRD-001-guide-calendar-sync.md]
  - A "keep open" choice the office sets while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time (Rule 3; who may change it, row 3; PRD-001 D25). [E: prds/PRD-001-guide-calendar-sync.md]
```

### R11-11. Flows F2, F4, F8, F12 and F14: each as PRD-001 now holds it

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, class "a line that reads PRD-001 other than it now reads"

(a) F2: rule 4 now covers held seats (D21). (b) F4: rule 16 and the last row of who may change it now say how the link is kept (D19), which R1 cites. (c) F8: rule 15 and row 9 now check the named guide (D18), which R2 cites. (d) F12: a "keep open" set while a busy time holds the departure applies from the next busy time (D25), which R14 now cites. (e) F14: Scope tells the guide when a feed holds zone-less times (D23), which R3 cites. No lens changes: each flow's kind is the same, and each change is the control the row it feeds already names. No count changes.

(a) Before:

```text
| F2 A busy time lands on a departure with bookings: it closes to new bookings, the clash is shown, nothing is cancelled | money, promise | Rule 4; Scope, Tell the guide of a clash | money, safety, operations |
```

(a) After:

```text
| F2 A busy time lands on a departure with bookings or held seats: it closes to new bookings, the clash is shown, nothing is cancelled | money, promise | Rule 4; Scope, Tell the guide of a clash | money, safety, operations |
```

(b) Before:

```text
| F4 The guide pastes a feed link, which Waypoint keeps to read again | personal data | Scope, Connect a feed | security and privacy, legal and risk |
```

(b) After:

```text
| F4 The guide pastes a feed link, which Waypoint keeps to read again | personal data | Scope, Connect a feed; Rule 16; PRD-001 D19; who may change it, last row | security and privacy, legal and risk |
```

(c) Before:

```text
| F8 The office names another guide on a departure | safety, permission | PRD-001 D15; Rule 11 | safety, operations |
```

(c) After:

```text
| F8 The office names another guide on a departure | safety, permission | PRD-001 D15, D18; Rules 11 and 15; who may change it, row 9 | safety, operations |
```

(d) Before:

```text
| F12 No feed on an outfitter account is read until the office has seen its undecided departures; an undecided departure closes when a busy time lands | promise | Rules 3 and 10; PRD-001 D3, D5 | operations |
```

(d) After:

```text
| F12 No feed on an outfitter account is read until the office has seen its undecided departures; an undecided departure closes when a busy time lands; a "keep open" set while a busy time holds it applies from the next busy time | promise | Rules 3 and 10; PRD-001 D3, D5, D25 | operations |
```

(e) Before:

```text
| F14 Overlap is judged on real moments; all-day and zone-less busy times are read in the departure's local time | promise | Rule 2; PRD-001 D11, D17 | operations |
```

(e) After:

```text
| F14 Overlap is judged on real moments; all-day and zone-less busy times are read in the departure's local time, and a feed with zone-less times says so | promise | Rule 2; Scope, Show the read's state; PRD-001 D11, D17, D23 | operations |
```

### R11-12. Flows: F17 to F19, the new behaviours of sessions 2 and 3

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, new behaviours no flow covers (grade RUN-2026-12-21-13, Assumptions to state, first line)

D20, D21 and D22 each add a place where the subject makes a promise or takes money that F1 to F16 do not hold: an edit that closes or reopens a departure, a held seat refused at payment, and a checkout that completes on a departure with no guide. They are appended, never inserted, so F1 to F16 keep their numbers. Lenses follow `lenses.md`: money where a deposit can be taken (F17's checkout under way, F19); legal and risk on all three, as it read F1 for the same deposit at a read's close, and because a hold ends on a rule support gives travellers (F18); operations on every promise. No row is added: the lenses have not read these flows, and their briefs are handed back. D33 needs no flow of its own: it changes how F9's counts read, which R17 holds (R11-20). No count changes.

Before:

```text
| F16 A freelance guide's personal calendar holds busy times from work for other outfitters | personal data | PRD-001 D2; Risks, Regulation | security and privacy, legal and risk |
```

After:

```text
| F16 A freelance guide's personal calendar holds busy times from work for other outfitters | personal data | PRD-001 D2; Risks, Regulation | security and privacy, legal and risk |
| F17 An edit to a departure's date, start time, length or meeting point judges overlap again at once against the busy times already held, closing the departure or lifting a close, on an outfitter departure as the office has chosen; a checkout under way when an edit closes the departure is left to today's behaviour | promise, money | Rule 2; PRD-001 D20; PRD-001-grill, session 2, Assumptions now on the record | money, legal and risk, operations |
| F18 Paying for a seat held before a read or a guide's leaving closes the departure is refused as a new booking; the held seat shows as a clash, and the guide, not Waypoint, tells the traveller | promise | Rules 4 and 11; PRD-001 D21 | legal and risk, operations |
| F19 A checkout already started when a guide's leaving closes the departure completes, its deposit is taken, and its booking stands with no new notice to the office | money, promise | Rule 11; PRD-001 D22 | money, legal and risk, operations |
```

### R11-13. Kinds ruled out: which lenses do not read F17 to F19, and why

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, with R11-12

Step 3 asks the plan to say why a lens does not read a flow. The glossary defines a hold as "A seat a guide reserves for a named traveller without payment". One `[E]` is added. The safety line holds: F19's departure is F7's, whose missing guide R10 already rates. Legal and risk reads all three new flows, so it needs no line: F17 and F19 can take a deposit, as F1 does, and a hold's 48-hour end is a rule support gives travellers. Adds one `[E]`.

Before:

```text
Kinds ruled out, with where I looked: payouts, commission and refund rules change nowhere (Rule 4; Risks, Money; Non-scope) [I]; no login or role is added (PRD-001 D2); the safety call on the day is not changed (Users, PER-008), so safety reads only F2, F7 and F8.
```

After:

```text
Kinds ruled out, with where I looked: payouts, commission and refund rules change nowhere (Rule 4; Risks, Money; Non-scope) [I]; no login or role is added (PRD-001 D2); the safety call on the day is not changed (Users, PER-008), so safety reads only F2, F7 and F8. Of the flows sessions 2 and 3 added, none stores, copies or shows personal data or changes a permission, so security and privacy reads none of them, and none can hurt a person that F7 and F8 do not already cover, so safety reads none of them. F18 moves no money, since a held seat is reserved without payment, so money reads only F17 and F19. [E: context/glossary.md]
```

### R11-14. Header, Lenses: how F17 to F19 and F8 under rule 15 were read

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, with R11-12

The header says how the lenses ran. F17 to F19, and F8 as rule 15 changes it, were read by four lenses from briefs written in this run and handed back, so each ran apart from the others. No label. Revised after the lens returns, before any answer: the line said they wait; it now says how they ran. No count changes.

Before:

```text
- **Lenses:** money, security and privacy, legal and risk, safety and operations. Lenses ran in sequence, in one context, because no sub-agents were available; the five seat files were read together before the first lens ran, so the lenses were not fully independent. Seat files used: finance, security and privacy, legal and risk, operations, and customer success and support. Safety has no seat and used the skill's fallback questions.
```

After:

```text
- **Lenses:** money, security and privacy, legal and risk, safety and operations. Lenses ran in sequence, in one context, because no sub-agents were available; the five seat files were read together before the first lens ran, so the lenses were not fully independent. Seat files used: finance, security and privacy, legal and risk, operations, and customer success and support. Safety has no seat and used the skill's fallback questions. F17 to F19, which grill sessions 2 and 3 added, and F8 as rule 15 now sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, one brief each, each run apart from the others and reading neither RISK-001 nor another lens's return: money with the finance seat file, legal and risk with its own, operations with the operations and customer success and support seat files, and safety with the fallback questions. Their returns are in that run's `lens-returns.md`.
```

### R11-15. Output contract, Confidence: the band after the lens returns

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, with R11-12

The band goes from low (0.35) to low (0.3), no higher than R20 and R24 (each 0.3), the new high-impact ratings with the least behind them, and it names what would raise it. Revised after the lens returns, before any answer: it said the four lens returns could lower it; they did. No count changes.

Before:

```text
| Confidence | Per risk, in its row. For the register: low (0.35), no higher than R1, the high-impact rating with the least behind it. Three high-impact ratings rest on assumptions (R1's impact, R8's and R9's likelihood), the lenses ran in sequence in one context, and there is no vertical starter. The adviser's answer (Q2), the engineering estimate (Q3) and the pilot outfitters' answers (Q10), all due by 2027-03-05, would raise it. |
```

After:

```text
| Confidence | Per risk, in its row. For the register: low (0.3), no higher than R20 and R24, the high-impact ratings with the least behind them. Five high-impact rows rest on assumptions (R1's, R20's and R24's impact; R8's, R9's and R24's likelihood), the first lenses ran in sequence in one context, there is no vertical starter, and no workspace file holds Waypoint's terms. The adviser's answer (Q2), the engineering estimate (Q3), the pilot outfitters' answers (Q10) and the engineering lead's word on outfitter payouts, all due by 2027-03-05, and grill session 4's answers would raise it. |
```

### R11-16. R2, Risk and Flow and section: rule 15 named

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, grade finding 3's class (a risk cell that says no rule holds where one now does)

R2 said "nothing checks" the new guide's award; rule 15 now does, once Q11 holds. The risk now says what is left: until Q11, the check cannot run. The flow cell names D18 and rule 15. Ratings, owner and review stay. No count changes.

Before:

```text
| R2 | A guide leaves an outfitter account, their departures close until the office names another guide, and the reminder after two working days presses the office to name someone; nothing checks that the new guide holds the award for that trip's activity, so a departure can run with a guide not qualified for it | F8; PRD-001 D15; Rule 11 | Low [I]: needs an office to name, on its own account, a guide without the award for that activity | High [I]: travellers led on terrain such as a glacier by a guide without the award for it could be hurt, and a qualification is what lets a guide lead a given activity [E: context/glossary.md] | PRD-001 rule 15 and who may change it, row 9 (D18, `decisions/DEC-021-qualification-check-on-naming.md`): on an outfitter account a guide whose qualification does not cover the trip's activity cannot be named, and the mismatch is refused with the reason; not in place until Q11 shows the sign-up records hold which activities each qualification covers | Taken as proposed; if Q11 finds the records do not hold the activities, the check cannot run and Sam Rivera chooses again | Sam Rivera | 2027-05-12 | medium (0.5): some offices may guard it already, since one office manager keeps qualification records for all 11 of the outfitter's guides [E: signals/2026-11-18-guide-interviews.md]; Q11's answer, by 2027-05-12, says whether the control can run, and how often offices reassign, read in the pilot, would move it |
```

After:

```text
| R2 | A guide leaves an outfitter account, their departures close until the office names another guide, and the reminder after two working days presses the office to name someone; rule 15 refuses a guide whose qualification does not cover the trip's activity, but until Q11 shows the sign-up records hold which activities each qualification covers the check cannot run, so a departure can run with a guide not qualified for it | F8; PRD-001 D15, D18; Rules 11 and 15 | Low [I]: needs an office to name, on its own account, a guide without the award for that activity | High [I]: travellers led on terrain such as a glacier by a guide without the award for it could be hurt, and a qualification is what lets a guide lead a given activity [E: context/glossary.md] | PRD-001 rule 15 and who may change it, row 9 (D18, `decisions/DEC-021-qualification-check-on-naming.md`): on an outfitter account a guide whose qualification does not cover the trip's activity cannot be named, and the mismatch is refused with the reason; not in place until Q11 shows the sign-up records hold which activities each qualification covers | Taken as proposed; if Q11 finds the records do not hold the activities, the check cannot run and Sam Rivera chooses again | Sam Rivera | 2027-05-12 | medium (0.5): some offices may guard it already, since one office manager keeps qualification records for all 11 of the outfitter's guides [E: signals/2026-11-18-guide-interviews.md]; Q11's answer, by 2027-05-12, says whether the control can run, and how often offices reassign, read in the pilot, would move it |
```

### R11-17. R4: control, proposed control and confidence read a clash as D28 does

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, old wording the grill changed (G28, "clash")

(a) Control today: support's record keeps only mid-checkout clashes that became double-bookings; the booking records count every late checkout (D28, open on Q12). (b) Proposed control: it fired on support's count, which under D28 comes only once a guide has cancelled; it now fires on the booking records' count, the day the checkout completes, and says it waits on Q12. You may prefer to keep the old trigger; then (b) is dropped. (c) Confidence: the count that would settle it is D28's. The rating and its 0.5 stay: Q12 (0.4) holds the control, not the rating, as R2 and Q11 in RUN-2026-12-21-11's audit. No count changes.

Before:

```text
| R4 | A checkout that starts just before a read closes the departure completes, so the traveller pays a deposit for a time the guide has already sold elsewhere | F1; Rule 4; PRD-001 D6 | Medium [I]: needs a checkout to start in the window before a read lands, a window whose length waits on the refresh interval (Q3) | High [I]: the deposit sits in the client money account for a seat that does not exist until the guide cancels and the refund runs; each of the six flagged double-bookings in November ended in a refund, £440 in all [E: signals/2026-11-24-support-thread-export.md] | The clash is shown to the guide and office (Rule 4); support counts mid-checkout clashes (DEC-007) | Support contacts the traveller the same day a mid-checkout clash is counted and runs the refund once the guide cancels; support time per clash, no change to the payment flow | Sam Rivera | 2027-03-05 | medium (0.5): no file in the workspace measures how often the window bites; support's pilot count would settle it |
```

After:

```text
| R4 | A checkout that starts just before a read closes the departure completes, so the traveller pays a deposit for a time the guide has already sold elsewhere | F1; Rule 4; PRD-001 D6 | Medium [I]: needs a checkout to start in the window before a read lands, a window whose length waits on the refresh interval (Q3) | High [I]: the deposit sits in the client money account for a seat that does not exist until the guide cancels and the refund runs; each of the six flagged double-bookings in November ended in a refund, £440 in all [E: signals/2026-11-24-support-thread-export.md] | The clash is shown to the guide and office (Rule 4); support marks each pilot double-booking whose checkout began before the read closed the departure (Dependencies, DEC-007), and Waypoint's booking records count every checkout completed after a read closed its departure (D28), if they keep when each departure closed (open: Q12) | Support contacts the traveller the same day the booking records count a checkout completed after a read closed its departure, and runs the refund once the guide cancels; support time per late checkout, no change to the payment flow, and it waits on Q12 | Sam Rivera | 2027-03-05 | medium (0.5): no file in the workspace measures how often the window bites; the booking records' count of late checkouts (D28) would settle it, once Q12 says they can keep it |
```

### R11-18. R13: support also sees the site a link points to

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, class "a line that reads PRD-001 other than it now reads"

The last row of who may change it now shows support the site each link points to (D19), so "only that a feed is connected and when it was last read" leaves one thing out. The risk holds: neither tells support which read closed a departure. No count changes.

Before:

```text
| R13 | A broken or wrong feed holds departures closed; nobody can reopen them while the feed reads busy, and support sees only that a feed is connected and when it was last read, so it cannot say which read closed a departure | F10, F11; Rules 5 and 6; who may change it, rows 1 and 4 | Medium [I]: needs a feed to break or misread, which the PRD's Launch test allows for up to 10 of 50 pilot feeds | Medium [I]: lost trade with a workaround, removing the feed, which also reopens the real busy times (Rule 7) | The guide is told of a failed feed (Scope, When a feed breaks); removing the feed lifts its blocks (Rule 7) | Show support which read closed a departure and when; one line in the support view | Sam Rivera | 2027-03-05 | medium (0.5): how often feeds break is not measured |
```

After:

```text
| R13 | A broken or wrong feed holds departures closed; nobody can reopen them while the feed reads busy, and support sees only that a feed is connected, when it was last read and the site its link points to, so it cannot say which read closed a departure | F10, F11; Rules 5 and 6; who may change it, rows 1 and 4 and the last row | Medium [I]: needs a feed to break or misread, which the PRD's Launch test allows for up to 10 of 50 pilot feeds | Medium [I]: lost trade with a workaround, removing the feed, which also reopens the real busy times (Rule 7) | The guide is told of a failed feed (Scope, When a feed breaks); removing the feed lifts its blocks (Rule 7) | Show support which read closed a departure and when; one line in the support view | Sam Rivera | 2027-03-05 | medium (0.5): how often feeds break is not measured |
```

### R11-19. R14, Control today: D25

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, class "a line that reads PRD-001 other than it now reads"

D25 keeps a "keep open" set late and applies it from the next busy time, so a missed shared departure loses sales for one busy time only, which is the impact R14 already rates. D25's own Why cites R14. No count changes.

Before:

```text
| R14 | A shared departure the office did not mark "keep open", including one added after the first list, closes on one guide's busy time, and Rule 5 stops the office reopening it while that time is busy, so the seats left on it stop selling | F12; Rules 3, 5 and 10; PRD-001 D3, D5 | Medium [I]: needs the office to miss a shared departure, and the list is shown only when the first feed is connected | Medium [I]: lost sales on one departure for the length of the busy time | The office sees its undecided departures before the first read and is reminded (Rule 10, D5) | Ask the office for the choice when it adds a departure on an account with a connected feed; one question | Sam Rivera | 2027-02-26 | medium (0.5): how often offices add departures after connecting is not known |
```

After:

```text
| R14 | A shared departure the office did not mark "keep open", including one added after the first list, closes on one guide's busy time, and Rule 5 stops the office reopening it while that time is busy, so the seats left on it stop selling | F12; Rules 3, 5 and 10; PRD-001 D3, D5 | Medium [I]: needs the office to miss a shared departure, and the list is shown only when the first feed is connected | Medium [I]: lost sales on one departure for the length of the busy time | The office sees its undecided departures before the first read and is reminded (Rule 10, D5); a "keep open" set while the busy time holds the departure closed is kept and applies from the next busy time (Rule 3, D25) | Ask the office for the choice when it adds a departure on an account with a connected feed; one question | Sam Rivera | 2027-02-26 | medium (0.5): how often offices add departures after connecting is not known |
```

### R11-20. R17: the count can read high or low (D33)

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, session 3's D33 counting rule

R17's only control is the week-six share. The Goals note on the tentative row now says it can read high or low, and D33 adds closures an edit ends to those counted only in the whole. The control cell says so, and the confidence names the grill's session 3 risk (0.5), which rests on the same share, and the walk that shows how far it moves. The rating and 0.5 stay. No count changes.

Before:

```text
| R17 | Tentative times that never firm up close departures that could have sold, and guides lose bookings | F11; Rule 2; PRD-001 D7; Rule 14 | Medium [A]: no file shows how many tentative times firm up | Medium [I]: lost bookings, the cost one guide already pays by blocking to stay safe: "I'm losing bookings to protect myself from double-bookings." [E: signals/2026-11-18-guide-interviews.md] | Rule 14's count, read at week six; above one in ten, Rule 2 is looked at again (D7) | No new control: the pilot count is the check, at the cost of a pilot's worth of lost bookings if it reads high | Sam Rivera | 2027-06-30 | medium (0.5): the week-six count settles it |
```

After:

```text
| R17 | Tentative times that never firm up close departures that could have sold, and guides lose bookings | F11; Rule 2; PRD-001 D7; Rule 14 | Medium [A]: no file shows how many tentative times firm up | Medium [I]: lost bookings, the cost one guide already pays by blocking to stay safe: "I'm losing bookings to protect myself from double-bookings." [E: signals/2026-11-18-guide-interviews.md] | Rule 14's count, read at week six; above one in ten, Rule 2 is looked at again (D7). The share can read high, since a time that moves off a departure as it firms up counts as never firmed up, and low, since closures whose times are deleted, still held at week six or ended by an edit count only in the whole (Goals and success metrics, the note on the tentative row; D33) | No new control: the pilot count is the check, at the cost of a pilot's worth of lost bookings if it reads high | Sam Rivera | 2027-06-30 | medium (0.5), no higher than the grill's session 3 risk on the share (0.5): the week-six count reads it, and MOD-001's walk of INV-10 under D33 shows how far the share can move |
```

### R11-21. Frontmatter: links name DEC-021, DEC-022, DEC-024, DEC-025 and DEC-026; evidence recounted

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep (grade RUN-2026-12-21-13, Assumptions to state, third line); and the recount

(a) R1 to R3 cite DEC-021, DEC-022 and DEC-026 by path, and R26, R29, R32, R34 and R36 cite DEC-024 and DEC-025; each is graded pass, so linking them raises no gate. (b) The evidence share, recounted on a scratch copy with every RISK-001 item applied, R20 to R37 included. (c) R36 cites DEC-024 with an `[E]`, so sources lists it. Revised after the lens returns, before any answer: DEC-024, DEC-025, the new share and (c) are added. No count changes.

(a) Before:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-014, DEC-015, DEC-017, DEC-018, DEC-019]
```

(a) After:

```text
links: [PRD-001, PRD-001-grill, DEC-002, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-014, DEC-015, DEC-017, DEC-018, DEC-019, DEC-021, DEC-022, DEC-024, DEC-025, DEC-026]
```

(b) Before:

```text
evidence: 0.38
```

(b) After:

```text
evidence: 0.46
```

(c) Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-007-checkout-under-way-completes.md, context/strategy.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-30-booking-funnel.csv]
```

(c) After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-007-checkout-under-way-completes.md, context/strategy.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-30-booking-funnel.csv, decisions/DEC-024-held-seat-refused-at-close.md]
```

### R11-22. Glossary, Maximum group size: "often" goes

File: `context/glossary.md` · From: `--hedges context/glossary.md`, line 14 of the body

No source says how often a maximum follows a safety ratio: two of the six guides interviewed name a ratio, one on multi-pitch and one on glacier terrain, and none says how the maximum is set on Waypoint. The word goes and the line says what can happen. The other way, a source, would need a count no file gives. Table rows in the glossary carry no labels, so no count changes. No count changes.

Before:

```text
| Maximum group size | The most seats a departure can sell. Set by the guide, often by a safety ratio such as one guide to six clients on a glacier. | capacity, ratio |
```

After:

```text
| Maximum group size | The most seats a departure can sell. Set by the guide, and can follow a safety ratio, such as one guide to six clients on a glacier. | capacity, ratio |
```

### R11-23. Glossary, Outfitter: "often" goes

File: `context/glossary.md` · From: `--hedges context/glossary.md`, line 57 of the body

Two outfitters were interviewed: one has an office manager who handles all bookings, and the other is run by its owner. One of two does not back "often". The word goes. Eight stories quote this row and PRD-001's Users line paraphrases it; R11-26 to R11-35 follow it. No count changes.

Before:

```text
| Outfitter | A business with two or more guides, listing under one account. Often has an office manager who handles bookings. |
```

After:

```text
| Outfitter | A business with two or more guides, listing under one account. May have an office manager who handles bookings. |
```

### R11-24. Glossary, change log: one line, oldest first

File: `context/glossary.md` · From: the sweep, class changed file without a change log line

The glossary keeps its log oldest first, as `context/segments.md` does, so the line goes last. Change log lines carry no labels. No count changes.

Before:

```text
- 2026-12-21: the Block row's hand mark names the office too, on an outfitter account, as PRD-001 rule 13 and row 10 of who may change it let the office close an outfitter departure by hand; drafted in RUN-2026-12-21-11 after the grade in RUN-2026-12-21-9, on Sam Rivera's yes.
```

After:

```text
- 2026-12-21: the Block row's hand mark names the office too, on an outfitter account, as PRD-001 rule 13 and row 10 of who may change it let the office close an outfitter departure by hand; drafted in RUN-2026-12-21-11 after the grade in RUN-2026-12-21-9, on Sam Rivera's yes.
- 2026-12-21: the Maximum group size row says the maximum "can follow" a safety ratio, and the Outfitter row says an outfitter "may have" an office manager, in place of "often", which no source in the workspace sizes; drafted in RUN-2026-12-21-14 after the hedge check, on Sam Rivera's yes.
```

### R11-25. R11, Impact: follows the glossary's Maximum group size row

File: `prds/RISK-001-guide-calendar-sync.md` · From: the search for the glossary's old words, after R11-22

R11 cites the glossary for "often set by a safety ratio". If R11-22 is a yes, the line says only what the glossary then says. The impact stays high: the worst plausible case is a group over a size set for safety. If R11-22 is a no, this goes too. No count changes.

Before:

```text
High [I]: a group over the size set for safety, since a departure's maximum is often set by a safety ratio [E: context/glossary.md]
```

After:

```text
High [I]: a group over the size set for safety, since a departure's maximum can follow a safety ratio [E: context/glossary.md]
```

### R11-26. PRD-001 Users, the roles line: follows the glossary's Outfitter row

File: `prds/PRD-001-guide-calendar-sync.md` · From: the search for the glossary's old words, after R11-23

The line cites the glossary. It changes the subject's wording only; no rule, scope line or goal moves. If R11-23 is a no, this goes too. No count changes.

Before:

```text
Roles, from the glossary: guide, outfitter (two or more guides listing under one account, often with an office manager who handles bookings) and traveller. [E: context/glossary.md] Support agents handle traveller tickets. [E: signals/2026-11-24-support-thread-export.md] No new role is added: on an outfitter account, whoever holds the account's login connects the company feed and makes the per-departure choice (PRD-001 D2). Whether guides on an outfitter account have a login of their own is open (Q10).
```

After:

```text
Roles, from the glossary: guide, outfitter (two or more guides listing under one account, which may have an office manager who handles bookings) and traveller. [E: context/glossary.md] Support agents handle traveller tickets. [E: signals/2026-11-24-support-thread-export.md] No new role is added: on an outfitter account, whoever holds the account's login connects the company feed and makes the per-departure choice (PRD-001 D2). Whether guides on an outfitter account have a login of their own is open (Q10).
```

### R11-27. PRD-001 change log: one new line at the top

File: `prds/PRD-001-guide-calendar-sync.md` · From: the sweep, class changed file without a change log line

Newest first, as PRD-001 keeps it. The stories keep no change log by their standard, so this line carries their change. Dropped if R11-23 is a no. No count changes.

Before:

```text
- 2026-12-21 · Rule 14, Goals and success metrics (the note on the tentative row), Decisions and frontmatter: a closure that ends when an edit to its departure lifts its close is not counted as never firmed up, and its mark goes at the edit; it counts only in the whole (D33). The evidence share is recounted with D33's labels: 79 cited, 80 inferred and 11 assumed, 0.46. Grill session 3, G33, RUN-2026-12-21-11.
```

After:

```text
- 2026-12-21 · Users, the roles line: an outfitter "may have" an office manager who handles bookings, as the glossary's Outfitter row would say, in place of "often", which no source sizes; the same words in STORY-018's opening line and in the glossary quotes of STORY-009 to STORY-013 and STORY-016 to STORY-018. RUN-2026-12-21-14, after the hedge check on the glossary.
- 2026-12-21 · Rule 14, Goals and success metrics (the note on the tentative row), Decisions and frontmatter: a closure that ends when an edit to its departure lifts its close is not counted as never firmed up, and its mark goes at the edit; it counts only in the whole (D33). The evidence share is recounted with D33's labels: 79 cited, 80 inferred and 11 assumed, 0.46. Grill session 3, G33, RUN-2026-12-21-11.
```

### R11-28. STORY-009: the glossary's Outfitter row re-quoted

File: `stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md` · From: the search for the glossary's old words, after R11-23

The Constraints quote of the glossary's Outfitter row, re-quoted word for word after R11-23. Goes if R11-23 is a no. No count changes.

Before:

```text
- Outfitter: “A business with two or more guides, listing under one account. Often has an office manager who handles bookings.” (context/glossary.md)
```

After:

```text
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
```

### R11-29. STORY-010: the glossary's Outfitter row re-quoted

File: `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md` · From: the search for the glossary's old words, after R11-23

The Constraints quote of the glossary's Outfitter row, re-quoted word for word after R11-23. Goes if R11-23 is a no. No count changes.

Before:

```text
- Outfitter: “A business with two or more guides, listing under one account. Often has an office manager who handles bookings.” (context/glossary.md)
```

After:

```text
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
```

### R11-30. STORY-011: the glossary's Outfitter row re-quoted

File: `stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md` · From: the search for the glossary's old words, after R11-23

The Constraints quote of the glossary's Outfitter row, re-quoted word for word after R11-23. Goes if R11-23 is a no. No count changes.

Before:

```text
- Outfitter: “A business with two or more guides, listing under one account. Often has an office manager who handles bookings.” (context/glossary.md)
```

After:

```text
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
```

### R11-31. STORY-012: the glossary's Outfitter row re-quoted

File: `stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md` · From: the search for the glossary's old words, after R11-23

The Constraints quote of the glossary's Outfitter row, re-quoted word for word after R11-23. Goes if R11-23 is a no. No count changes.

Before:

```text
- Outfitter: “A business with two or more guides, listing under one account. Often has an office manager who handles bookings.” (context/glossary.md)
```

After:

```text
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
```

### R11-32. STORY-013: the glossary's Outfitter row re-quoted

File: `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md` · From: the search for the glossary's old words, after R11-23

The Constraints quote of the glossary's Outfitter row, re-quoted word for word after R11-23. Goes if R11-23 is a no. No count changes.

Before:

```text
- Outfitter: “A business with two or more guides, listing under one account. Often has an office manager who handles bookings.” (context/glossary.md)
```

After:

```text
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
```

### R11-33. STORY-016: the glossary's Outfitter row re-quoted

File: `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md` · From: the search for the glossary's old words, after R11-23

The Constraints quote of the glossary's Outfitter row, re-quoted word for word after R11-23. Goes if R11-23 is a no. No count changes.

Before:

```text
- Outfitter: “A business with two or more guides, listing under one account. Often has an office manager who handles bookings.” (context/glossary.md)
```

After:

```text
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
```

### R11-34. STORY-017: the glossary's Outfitter row re-quoted

File: `stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md` · From: the search for the glossary's old words, after R11-23

The Constraints quote of the glossary's Outfitter row, re-quoted word for word after R11-23. Goes if R11-23 is a no. No count changes.

Before:

```text
- Outfitter: “A business with two or more guides, listing under one account. Often has an office manager who handles bookings.” (context/glossary.md)
```

After:

```text
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
```

### R11-35. STORY-018: the glossary's Outfitter row re-quoted

File: `stories/STORY-018-record-that-a-guide-has-left.md` · From: the search for the glossary's old words, after R11-23

(a) The opening line paraphrases PRD-001's Users line, and follows R11-26; one word more, 284 in all, under the contract's 400. (b) The Constraints quote of the glossary's Outfitter row, re-quoted after R11-23. Both go if R11-23 is a no. No count changes.

(a) Before:

```text
Outfitters list two or more guides under one account, often with an office manager who handles bookings (PRD-001: Users). [E: prds/PRD-001-guide-calendar-sync.md] If only one side can record a leaving, it waits on whoever forgets, and a guide whose calendar is dropped without word learns it from a missing booking. [I]
```

(a) After:

```text
Outfitters list two or more guides under one account, which may have an office manager who handles bookings (PRD-001: Users). [E: prds/PRD-001-guide-calendar-sync.md] If only one side can record a leaving, it waits on whoever forgets, and a guide whose calendar is dropped without word learns it from a missing booking. [I]
```

(b) Before:

```text
- Outfitter: “A business with two or more guides, listing under one account. Often has an office manager who handles bookings.” (context/glossary.md)
```

(b) After:

```text
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
```

### R11-36. RISK-001 change log: six new lines at the top

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, class changed file without a change log line

One line for each group of items, newest first: R11-38 to R11-61 with the revisions after the lens returns, R11-1 to R11-5, R11-6 to R11-8, R11-9 to R11-11 with R11-16 to R11-21 and R11-37, R11-12 to R11-15, and R11-25. A line whose items you answer no or change on is dropped or changed to match. The grade asks that this line be shown to you. Revised after the lens returns, before any answer: the top line is new, and the line on F17 to F19 no longer says they wait for their lenses. No count changes.

Before:

```text
- 2026-12-21 · RUN-2026-12-21-11, after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9, on Sam Rivera's answers: R9 names the mark on each closure, as PRD-001 Q2 and Risks do (D31); R1's review moves to 2027-03-05, the date of the engineering estimate (Q3) its confidence names; R2's review moves to 2027-05-12, the date of Q11, which says before the pilot starts whether its control can run, and its confidence names Q11.
```

After:

```text
- 2026-12-21 · RUN-2026-12-21-14, from the lens returns on F17 to F19 and on F8 under rule 15 (money, legal and risk, operations and safety, each run apart from the others): R20 to R37 added, six of them high impact with no control and queued Amber; the safety lens's finding that Q11 does not gate the pilot merged into R2, whose likelihood rises to medium and confidence falls to 0.4; the cut list names what the lenses cut and merged; the first policy reply covers an edit's close, and two replies are added, for a refused held seat and for a booking on a departure closed after a leaving; the header, the trade-off and the confidence name the returns, and the register's band falls to low (0.3).
- 2026-12-21 · RUN-2026-12-21-14, after the grade in RUN-2026-12-21-13, finding 1: the header, the baseline and the trade-off name PRD-001 at in-review, updated 2026-12-21, graded none, after grill sessions 2 and 3; the first draft's version is kept in one line; the header says which rows were read on which version and lists the controls Sam Rivera chose for R1 to R3 on 2026-12-21, R2's not in place until Q11, so R2 stays queued Amber until Q11; the trade-off names Sam Rivera where it gave a pronoun.
- 2026-12-21 · RUN-2026-12-21-14, after the same grade, findings 2 and 3: R3's control reads "whose last read that worked"; R1's risk says what holds with rule 16 in place, and its flow names rule 16 and the last row of who may change it; F9 names the mark on each closure.
- 2026-12-21 · RUN-2026-12-21-14, from the sweep of every row and flow against PRD-001 as it stands: the header's controls follow rules 1, 3 and 4 (D21, D24, D25, D28, D31); F2, F4, F8, F12 and F14 cite D18, D19, D21, D23 and D25; R2 names rule 15; R4 reads a clash as D28 does; R13 names the site support sees; R14 names D25; R17 says its count can read high or low (D33); R5's and R11's confidence say what support's record keeps (D28); `links` name DEC-021, DEC-022 and DEC-026; the evidence share is recounted.
- 2026-12-21 · RUN-2026-12-21-14: flows F17 to F19, from PRD-001 D20, D21 and D22, with the lenses that read them and the kinds of flow ruled out.
- 2026-12-21 · RUN-2026-12-21-14, after the hedge check on the glossary: R11's impact reads "can follow a safety ratio", as the glossary's Maximum group size row would.
- 2026-12-21 · RUN-2026-12-21-11, after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9, on Sam Rivera's answers: R9 names the mark on each closure, as PRD-001 Q2 and Risks do (D31); R1's review moves to 2027-03-05, the date of the engineering estimate (Q3) its confidence names; R2's review moves to 2027-05-12, the date of Q11, which says before the pilot starts whether its control can run, and its confidence names Q11.
```

### R11-37. R5 and R11, Confidence: what support's record keeps, as D28 reads a clash

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, old wording the grill changed (G28, "clash"); and class "check date or mover against a source that can show its case"

Both named "support's pilot record of clashes" as what would move them. Under D28 and DEC-030, support's record keeps only the clashes that became double-bookings, and an open clash or a group run over size on the day may never become one. Each mover now says so and names a count that could show the case. Ratings, confidence figures and review dates stay. Each edit is one cell, shown whole; R11-25 changes another cell of R11's row. Found after the other items were numbered, so it comes last. No count changes.

(a) Before:

```text
medium (0.5): no file says how fast guides settle a clash; support's pilot record of clashes would move it
```

(a) After:

```text
medium (0.5): no file says how fast guides settle a clash, and support's pilot record keeps only clashes that became double-bookings (D28); a count of clashes still open at the balance date would move it
```

(b) Before:

```text
medium (0.5): one ticket shows it once; support's pilot record of clashes would move it
```

(b) After:

```text
medium (0.5): one ticket shows it once, and support's pilot record keeps only clashes that became double-bookings (D28), so a clash run over size on the day shows there only if a guide cancels; a count of clashes still open on the day would move it
```

### R11-38. R2: the safety lens's finding that Q11 does not gate the pilot, merged in

File: `prds/RISK-001-guide-calendar-sync.md` · From: the safety lens return, S1 (RUN-2026-12-21-14)

S1 shares R2's flow and failure: the check at naming not running, so an unqualified guide is named. It is merged here, with safety kept as a lens that raised it. Three cells change, each edited on its own so the item stays apart from R11-16, which changes this row's risk and flow cells. (a) The likelihood rises from low to medium on the safety lens's reasoning: Order 4 gates the pilot on Q2 alone and Q11 is due on the pilot's latest start. (b) The proposed control gains the safety lens's: Q11 gates the pilot and is answered by 2027-02-26; it changes PRD-001, so it waits on grill session 4. (c) The confidence falls to 0.4, since the likelihood now rests on Q11 (0.4). The review stays 2027-05-12, Q11's date, and moves with Q11 if GS4-3 moves it. One `[E]` is added in (a). Adds one `[E]`.

(a) Before:

```text
Low [I]: needs an office to name, on its own account, a guide without the award for that activity
```

(a) After:

```text
Medium [I]: Order 4 gates the pilot on the data protection answer alone and Q11's date is the pilot's latest start, so outfitter accounts can join the pilot before the check runs, while rule 11 presses offices to name fast, and an office already has to find another guide in a hurry after each double-booking [E: signals/2026-11-18-guide-interviews.md]
```

(b) Before:

```text
Taken as proposed; if Q11 finds the records do not hold the activities, the check cannot run and Sam Rivera chooses again
```

(b) After:

```text
Taken as proposed; if Q11 finds the records do not hold the activities, the check cannot run and Sam Rivera chooses again. Proposed beside it: Q11 joins Order 4's gate beside Q2 and is answered by 2027-02-26, so no outfitter account joins the pilot until rule 15 runs or Sam Rivera decides D18 again in writing; a few hours' read of the sign-up records, and if the answer is no, a pilot of solo guides only or a wait; rests on a question for grill session 4 (GS4-3)
```

(c) Before:

```text
medium (0.5): some offices may guard it already, since one office manager keeps qualification records for all 11 of the outfitter's guides [E: signals/2026-11-18-guide-interviews.md]; Q11's answer, by 2027-05-12, says whether the control can run, and how often offices reassign, read in the pilot, would move it
```

(c) After:

```text
low (0.4), no higher than Q11 (0.4), on which the likelihood now rests: some offices may guard it already, since one office manager keeps qualification records for all 11 of the outfitter's guides [E: signals/2026-11-18-guide-interviews.md]; Q11's answer, by 2027-05-12 or sooner if GS4-3 moves it, says whether the control can run, and how often offices reassign, read in the pilot, would move it
```

### R11-39. R20: F18 and F19 not read against consumer law or the terms

File: `prds/RISK-001-guide-calendar-sync.md` · From: the legal and risk lens return, L1 (RUN-2026-12-21-14)

From the legal and risk lens (L1). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. High impact with no control, so (b) queues it Amber under Waiting for a person, after R3's line. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-4 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and one `[A]`.

(a) Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

(a) After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R20 | Refusing payment for a held seat (F18) and taking a deposit on a departure closed for having no guide (F19) have not been read against consumer and contract law where Waypoint sells, or against Waypoint's own terms, because the only legal review PRD-001 orders is the data protection adviser's, on holding busy times; the pilot can start with neither asked | F18, F19; Rules 4 and 11; PRD-001 D21, D22; Risks, register row; Q2 | High [E: prds/PRD-001-guide-calendar-sync.md]: the Risks register row and Q2 name data protection only, so nothing in the normal path asks it | High [A]: a regulatory breach where Waypoint sells, if either flow breaks consumer law or Waypoint's terms; no workspace file holds the terms or a reading of the law | No control | Widen the adviser's brief (Q2) so it also reads F18 and F19 against consumer law and the hold and booking lines of Waypoint's terms in each region, by 2027-02-26, before any pilot; adviser time and a longer brief, no build, and the answer may change D21 or D22; rests on a question for grill session 4 (GS4-4) | Sam Rivera | 2027-02-26 | low (0.3): the impact is assumed and no workspace file holds the terms; the adviser's answer settles it |
```

(b) Before:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
```

(b) After:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
- R20 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-02-26, when the adviser answers Q2; the control proposed rests on grill session 4 (GS4-4).
```

### R11-40. R21: A checkout under way when an edit closes the departure

File: `prds/RISK-001-guide-calendar-sync.md` · From: the money, legal and risk, and operations lens returns, M1, L2, O6 (RUN-2026-12-21-14)

From the money, legal and risk, and operations lenses (M1, L2, O6). Merged: the returns share this flow and failure, and every lens that raised it is kept. The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. High impact with no control, so (b) queues it Amber under Waiting for a person, after R3's line. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-1 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds two `[E]` and one `[I]`.

(a) Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

(a) After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R21 | A checkout under way when an edit to a departure closes it on a busy time already held is left to today's behaviour, which no file sets down, since no edit closes a departure on a busy time today; if it completes, the traveller pays a deposit for a time the guide has sold elsewhere, and rule 4, D28's count and Q12 name only a read's close and a leaving's, so the booking may be shown to nobody and counted nowhere | F17; Rule 2; PRD-001 D20; Rule 4; PRD-001-grill, session 2, Assumptions now on the record | Medium [I]: two actions at once, a checkout open as an edit is saved onto a busy time; checkouts are common, 3,420 started in the week of 23 November [E: signals/2026-11-30-booking-funnel.csv], but no file says how often departures are edited | High [E: signals/2026-11-24-support-thread-export.md]: a deposit held for a seat the guide cannot run, as the six double-bookings in November were, each ending in a refund, £440 in all | No control: the grill left it to today's behaviour as an assumption | Say in rule 2 that a checkout under way when an edit closes the departure completes and is a clash under rule 4, as D6 has it for a read, and add an edit's close to D28's count and to Q12; an engineer's read of today's checkout and three lines in PRD-001, no change to the payment flow; rests on a question for grill session 4 (GS4-1) | Sam Rivera | 2027-02-26 | low (0.4): no file says how often departures are edited or how long a checkout lasts, and Q12 (0.4) holds the count; the engineering read of today's checkout settles the control |
```

(b) Before:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
```

(b) After:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
- R21 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-02-26, beside Q12; the control proposed rests on grill session 4 (GS4-1).
```

### R11-41. R22: A guide with no qualification on record

File: `prds/RISK-001-guide-calendar-sync.md` · From: the safety lens return, S2 (RUN-2026-12-21-14)

From the safety lens (S2). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. High impact with no control, so (b) queues it Amber under Waiting for a person, after R3's line. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-6 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and two `[I]`.

(a) Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

(a) After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R22 | On an outfitter account a guide who never went through Waypoint's sign-up has no qualification on record, and rule 15 does not say what happens when there is no record to read; a build that reads no record as no mismatch lets the office name a guide nobody checked | F8; Rule 15; who may change it, row 9; Q10; Q11 | Medium [I]: whether outfitter guides have a login of their own is open (Q10, 0.4), and the outfitter interviewed works with 11 freelance guides [E: signals/2026-11-18-guide-interviews.md], with no file saying each went through sign-up | High [I]: travellers led on ground such as a glacier by a guide nobody checked, among the very guides an office names under rule 11 | No control: rule 15 and row 9 are silent on a missing record | Rule 15 refuses a guide with no qualification on record as it refuses a mismatch, with its own reason and a tester line, and Q11 asks it for every guide on the two pilot outfitter accounts; a clause, a message and a test, and a check before an office can name an unrecorded guide; rests on a question for grill session 4 (GS4-6) | Sam Rivera | 2027-02-26 | low (0.4), as Q10 and Q11: the pilot outfitters' answers and the sign-up records settle it |
```

(b) Before:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
```

(b) After:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
- R22 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-02-26, beside Q10; the control proposed rests on grill session 4 (GS4-6).
```

### R11-42. R23: An award narrower than the trip's activity

File: `prds/RISK-001-guide-calendar-sync.md` · From: the safety lens return, S3 (RUN-2026-12-21-14)

From the safety lens (S3). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. High impact with no control, so (b) queues it Amber under Waiting for a person, after R3's line. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-7 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds two `[E]` and one `[I]`.

(a) Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

(a) After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R23 | Rule 15 matches an award to the trip's activity, but awards are narrower than an activity's name: a single-pitch award does not cover multi-pitch climbing, nor a summer walking award winter or glacier ground; if the records map awards to activities at that level, a single-pitch guide passes on a multi-pitch trip | F8; Rule 15; PRD-001 D18; Q11 | Medium [I]: one guide interviewed holds single-pitch and multi-pitch as separate qualifications [E: signals/2026-11-18-guide-interviews.md], and Q11 asks which activities, not which ground | High [E: signals/2026-11-18-guide-interviews.md]: ratios change with the ground, one to two on multi-pitch and at most six clients per guide on a glacier, so a guide past their award's ground leads a group set for another | No control in Waypoint; the named guide's call on the day (Users, PER-008) is the only check, and it rests on the guide knowing the ground is past their award | Widen Q11 to ask whether the records hold each award's scope at the level trips are sold (multi-pitch, glacier, winter); if they hold only an activity's name, D18 comes back to Sam Rivera with that gap named; a longer read of the records, nothing to build now; rests on a question for grill session 4 (GS4-7) | Sam Rivera | 2027-05-12 | low (0.4), as Q11: the sign-up records settle it |
```

(b) Before:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
```

(b) After:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
- R23 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-05-12, when Q11 is answered; the control proposed rests on grill session 4 (GS4-7).
```

### R11-43. R24: Payout on a departure naming a guide who left

File: `prds/RISK-001-guide-calendar-sync.md` · From: the money lens return, M2 (RUN-2026-12-21-14)

From the money lens (M2). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. High impact with no control, so (b) queues it Amber under Waiting for a person, after R3's line. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-10 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and two `[A]`.

(a) Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

(a) After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R24 | A booking that stands on a departure still naming a guide who has left moves on to payout once the departure ends, and no file says where payout goes on an outfitter account; if it follows the named guide, the fare less commission goes to a guide who has left the outfitter | F19; Rule 11; PRD-001 D22; the glossary's Payout row | Low [A]: needs payout to follow the named guide, which no file says, though the glossary sends payout to the guide, one per departure [E: context/glossary.md], and the office not to name another guide before the departure ends | High [A]: money sent to the wrong person, which the outfitter must chase and Waypoint claw back or pay twice | No control: rule 11's reminder (D12) presses the office to name another guide, which removes the case only if it does | Ask the engineering lead where an outfitter departure's payout goes, by 2027-02-26 beside Q12; if it follows the named guide, hold payout on a departure that still names a departed guide until the office names one; one question now, and the hold, if needed, touches the payout flow after the season freeze; rests on a question for grill session 4 (GS4-10) | Sam Rivera | 2027-02-26 | low (0.3): both ratings are assumed; the engineering lead's answer settles it |
```

(b) Before:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
```

(b) After:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
- R24 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-02-26, when the engineering lead says where payout goes; the control proposed rests on grill session 4 (GS4-10).
```

### R11-44. R25: A trip's activity edited after a guide is named

File: `prds/RISK-001-guide-calendar-sync.md` · From: the safety lens return, S5 (RUN-2026-12-21-14)

From the safety lens (S5). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. High impact with no control, so (b) queues it Amber under Waiting for a person, after R3's line. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-8 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds two `[I]`.

(a) Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

(a) After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R25 | Rule 15 runs only when a guide is named, so if a trip's activity is edited after naming, nothing checks the named guide again: the gap D20 closed for overlap | F8; Rule 15; PRD-001 D20 | Low [I]: needs a trip's activity edited after a guide is named, and no file says whether it can be edited | High [I]: travellers led on ground the named guide is not qualified for, the harm R2 rates | No control | Refuse an edit to a trip's activity while any of its departures names a guide; one refusal and a tester line, cheaper than judging rule 15 again on each such edit as D20 does for overlap; rests on a question for grill session 4 (GS4-8) | Sam Rivera | 2027-03-05 | low (0.35): whether a trip's activity can be edited is not known; the engineering estimate (Q3) or the grill's answer settles it |
```

(b) Before:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
```

(b) After:

```text
- R3 · high impact, control chosen by Sam Rivera, 2026-12-21: PRD-001 D23 · the per-feed zone setting comes back to Sam Rivera if Q3 finds zone-less times common, by 2027-03-05.
- R25 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-03-05; the control proposed rests on grill session 4 (GS4-8).
```

### R11-45. R26: A booking made after a leaving that no list shows

File: `prds/RISK-001-guide-calendar-sync.md` · From: the money, legal and risk, and operations lens returns, M3, L3, O1 (RUN-2026-12-21-14)

From the money, legal and risk, and operations lenses (M3, L3, O1). Merged: the returns share this flow and failure, and every lens that raised it is kept. The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-2 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and one `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R26 | A checkout under way when a guide's leaving closes the departure completes and its booking stands, but after a leaving a clash is a held seat only, so the booking is not marked on the office's list, D22 sends no notice and nobody tells the traveller; an office that reads the departure as closed and empty can leave it unstaffed, so the deposit, and the balance 14 days before departure, are held for a trip with no guide, or the traveller reaches the meeting point to find none | F19; Rule 11; PRD-001 D21, D22, D28; the glossary's Clash row | Medium [I]: two actions at once, a leaving recorded while a checkout runs on one of that guide's departures, and DEC-025 rates its own decision low (0.4); an office leaving it unstaffed as well is rarer | High [E: context/glossary.md]: the deposit is held in the client money account and the balance charged 14 days before departure by default, for a departure with no guide | Partial: the office's list shows the departure closed for that reason, with a reminder after two working days (Rule 11, D12), which presses the office to name a guide; booking records count such checkouts at week six (DEC-025), if Q12 holds; nothing marks the booking itself | Show a booking completed after a leaving's close on the office's list as a clash, beside the held seat, marked as made after the close; one more kind of row on a list rule 11 already builds, no new notice, so D22 stands, and no change to the payment flow; it changes the glossary's Clash row and D28, so it rests on a question for grill session 4 (GS4-2) | Sam Rivera | 2027-02-26 | low (0.4), no higher than DEC-025 and Q12 (each 0.4): the booking records' count at week six reads it |
```

### R11-46. R27: A qualification that lapses after the check

File: `prds/RISK-001-guide-calendar-sync.md` · From: the safety lens return, S4 (RUN-2026-12-21-14)

From the safety lens (S4). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-7 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds two `[E]` and two `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R27 | Rule 15 reads the qualification as Waypoint last checked it, at sign-up or at the yearly check, so up to a year old, and nothing checks it after naming; the grill left a lapse after naming to the yearly check as an assumption, so an award that lapsed since the last check passes, and a departure named months ahead keeps a guide whose award lapses before it runs | F8; Rule 15; PRD-001 D18; PRD-001-grill, session 2, Assumptions now on the record | Medium [I]: dated awards lapse between yearly checks, and the office manager interviewed asks Waypoint for a warning before a guide's first aid certificate expires, not after [E: signals/2026-11-18-guide-interviews.md] | High [I]: travellers led by a guide whose award has lapsed, the harm R2 rates | The check at sign-up and every year [E: signals/2026-11-24-support-thread-export.md], which catches a lapse up to a year late | Rule 15 reads each award's expiry date, if the record holds one (added to Q11), and refuses a guide whose award expires before the departure ends; a lapse found at the yearly check closes that guide's departures as rule 11 closes a leaver's; an expiry field and one trigger reusing rule 11's close, and more departures for offices to fill; rests on a question for grill session 4 (GS4-7) | Sam Rivera | 2027-05-12 | low (0.4), as Q11: whether the records hold an expiry date settles the control |
```

### R11-47. R28: One of two guides removed without a replacement

File: `prds/RISK-001-guide-calendar-sync.md` · From: the safety lens return, S6 (RUN-2026-12-21-14)

From the safety lens (S6). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-8 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and one `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R28 | Who may change it, row 9, lets a departure name more than one guide; if one of two leaves and the office removes the leaver without naming another, no rule says whether the departure reopens, and nothing checks its maximum group size, set for two guides, against the one left | F8; Rule 11; who may change it, row 9 | Low [I]: needs a two-guide departure, a leaving and a removal in place of a replacement, and that a departure can name two guides rests on row 9's wording alone | High [E: signals/2026-11-18-guide-interviews.md]: glacier and avalanche ground takes at most six clients per guide, often four, so a group set for two guides is over one guide's ratio | Partial: the guide sets the maximum group size and decides on the day whether the trip runs (Users, PER-008), at the cost of turning travellers away on the day | Say in rule 11 that only naming a guide in the leaver's place lifts the close; one line and a tester case; rests on a question for grill session 4 (GS4-8) | Sam Rivera | 2027-02-26 | low (0.35): rests on row 9's wording; the grill's answer settles whether a departure can name two guides |
```

### R11-48. R29: The guide not alerted to a refused held seat

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, O2 (RUN-2026-12-21-14)

From the operations lens (O2). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and one `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R29 | When a close refuses payment for a held seat, the seat shows to the guide as a clash, but no rule alerts the guide or says when, and a hold ends after 48 hours with no reminder to anyone, so a guide who does not look in time never tells the traveller, who is refused at payment and hears from nobody | F18; Rule 4; PRD-001 D21 | High [E: signals/2026-11-24-support-thread-export.md]: nothing in the normal path alerts the guide within the hold's 48 hours, and a traveller already complained that nobody said a hold would end (ticket 48488) | Medium [I]: a promise to a traveller missed, and a ticket to support | The clash is shown to the guide (Rule 4, D21); DEC-024's week-six check asks guides afterwards | When a close refuses a held seat, message the guide at once, naming the traveller and when the hold ends; one message on an event the close already raises, and D21 stands | Sam Rivera | 2027-02-26 | medium (0.5): how often a hold is live at a close is not measured; a pilot count of refused held seats (R36) would move it |
```

### R11-49. R30: A held seat on a departure that reopens

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, O3 (RUN-2026-12-21-14)

From the operations lens (O3). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-9 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and two `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R30 | A departure a busy time closed reopens at the next read once the time clears, as one closed by a tentative time that never firms up does by design; if it reopens within a hold's 48 hours, no rule says whether the refused hold can be paid or has ended, so the traveller refused yesterday can see the seat on sale today, and support cannot say which applies | F18; Rules 4 and 5; PRD-001 D7, D21 | Medium [I]: the pilot allows up to one closure in ten from tentative times that never firm up (Goals, the tentative row; D7), and a hold runs 48 hours [E: context/glossary.md] | Medium [I]: a promise missed, and a ticket support has no answer for | No control | One line in rule 4: a hold still within its 48 hours when its departure reopens can be paid as before; one line and a tester case; rests on a question for grill session 4 (GS4-9) | Sam Rivera | 2027-02-26 | medium (0.5), as DEC-008 (0.5) on how many tentative times firm up; the week-six count would move it |
```

### R11-50. R31: A refused hold against the 48 hours in the terms

File: `prds/RISK-001-guide-calendar-sync.md` · From: the legal and risk lens return, L4 (RUN-2026-12-21-14)

From the legal and risk lens (L4). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-4 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and two `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R31 | Refusing payment for a held seat ends the hold before its 48 hours, and the strategy places hold expiry in Waypoint's terms, which no workspace file holds; if the terms promise a traveller 48 hours, D21 breaks them each time a close lands inside a hold | F18; Rules 4 and 11; PRD-001 D21; the glossary's Hold row | Medium [I]: needs a hold to be live when a read or a leaving closes its departure, the case the read is built for, and the strategy says hold expiry is in the terms [E: context/strategy.md] | Medium [I]: a promise to a traveller missed, with no money taken; High if the review in R20 finds the terms bind Waypoint to the 48 hours | No control: nobody has read the terms against D21 | Read the hold lines in Waypoint's terms against D21 before any pilot, and if they promise 48 hours, add that a hold ends when its departure closes; a read of the terms and perhaps one line in them, no build; rests on a question for grill session 4 (GS4-4) | Sam Rivera | 2027-02-26 | low (0.4): no file holds the terms; reading their hold lines settles it |
```

### R11-51. R32: Nobody tells the traveller after a leaving

File: `prds/RISK-001-guide-calendar-sync.md` · From: the legal and risk, and operations lens returns, L5, O5 (RUN-2026-12-21-14)

From the legal and risk, and operations lenses (L5, O5). Merged: the returns share this flow and failure, and every lens that raised it is kept. The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-5 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and two `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R32 | D21 has the guide tell a traveller their held seat is refused, but after a guide's leaving the held seat shows on the office's list alone and the guide has left the account, so nobody is named to tell the traveller, and the hold ends within 48 hours, before the office's reminder after two working days | F18; Rule 11; PRD-001 D21; the glossary's Clash row; Q10 | Medium [I]: needs a hold live on a departure when its guide's leaving is recorded, and guides use holds when a traveller asks for time to decide [E: signals/2026-11-18-guide-interviews.md] | Medium [I]: a promise to a traveller missed with nobody owning it, as when a hold ended today with nobody told (ticket 48488) | Partial: the held seat shows on the office's list (Rule 11) but names nobody to act; DEC-024's week-six check asks whether the traveller was told | Say in rule 11 and D21 that after a leaving the office tells the traveller, and put held seats first on the office's list with when each hold ends; a clause, a line of copy and a sort order; it narrows D21, so it rests on a question for grill session 4 (GS4-5) | Sam Rivera | 2027-02-26 | low (0.4), as Q10: whether a guide who leaves keeps any view of the account is open |
```

### R11-52. R33: An edit that makes a double-booking unwarned

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, O4 (RUN-2026-12-21-14)

From the operations lens (O4). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and two `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R33 | An edit moves a departure with bookings or held seats onto a time the guide's feed reads busy; D20 closes it to new bookings but the edit goes through, its bookings become clashes, and nothing shows the editor the clash before the save, so the guide or office makes a double-booking from Waypoint's own form | F17; Rule 2; PRD-001 D20; Rule 4 | Medium [I]: needs an edit to a booked departure onto a busy time, and guides move whole days when the weather turns [E: signals/2026-11-18-guide-interviews.md] | Medium [I]: booked travellers moved or cancelled, with refunds as today, and an hour or more of an office's time on each | Partial: Rule 2 and D20 close the departure to new bookings, and Rule 4 shows the clash, after the save | Before an edit that would overlap a busy time is saved, show the editor the busy time and the bookings and held seats that would clash, and ask them to confirm; one confirm step reusing D20's overlap judgement, showing the office nothing it does not already see (who may change it, row 5) | Sam Rivera | 2027-03-05 | medium (0.5): how often booked departures are edited is not measured; the engineering estimate (Q3) costs D20 |
```

### R11-53. R34: Late checkouts counted only if Q12 holds

File: `prds/RISK-001-guide-calendar-sync.md` · From: the money lens return, M4 (RUN-2026-12-21-14)

From the money lens (M4). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds two `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R34 | DEC-025's check reads checkouts completed after a leaving closed their departure from booking records, which assumes the records keep when a leaving closed each departure; if they do not, deposits taken on closed departures cannot be told apart at week six, and R21's checkouts at an edit's close are counted nowhere either | F19, F17; PRD-001 D22, D28; Q12 | Medium [I]: Q12 sits at low confidence (0.4), and no file says what booking records keep | Medium [I]: numbers wrong until someone fixes them; no traveller loses money by this alone | Q12, by 2027-02-26: if the records do not keep it, it is built before the pilot (PRD-001-grill, session 2, Deferred) | Hold Q12's date, and add an edit's close to what Q12 asks, as R21 proposes; nothing beyond the record Q12 may already need built | Sam Rivera | 2027-02-26 | low (0.4), as Q12: its answer settles it |
```

### R11-54. R35: A traveller not told the guide has changed

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, O7 (RUN-2026-12-21-14)

From the operations lens (O7). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Its proposed control changes PRD-001, which this run does not touch, so it rests on GS4-2 in the questions for grill session 4. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and one `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R35 | A traveller who chose the named guide completes a checkout after that guide has left, and when the office names another guide no rule tells the traveller the guide has changed | F19; Rule 11; PRD-001 D22 | Low [I]: needs the checkout in the moment of the leaving, on a booking made for that guide | Medium [E: signals/2026-11-24-support-thread-export.md]: a promise missed and a refund likely, as when a climber who chose a guide by name and took no other was offered someone else (ticket 48318) | No control | R26's mark shows the office which bookings came after the leaving, and the list's words ask the office to tell those travellers when it names a guide; one line of words beyond R26; rests on a question for grill session 4 (GS4-2) | Sam Rivera | 2027-02-26 | low (0.4), as DEC-025: how often a checkout runs at a leaving is not measured |
```

### R11-55. R36: A refused held seat recorded nowhere

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, O9 (RUN-2026-12-21-14)

From the operations lens (O9). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and one `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R36 | Nothing records a payment refused on a held seat, so DEC-024's check at week six rests on guides and offices remembering, and support's record holds double-bookings only | F18; PRD-001 D21; DEC-024's check date | High [E: decisions/DEC-024-held-seat-refused-at-close.md]: DEC-024 says support's record of double-bookings cannot show a refused held seat | Low [I]: the check reads less true; no traveller is harmed by this alone | Partial: DEC-024's week-six questions to pilot guides and offices | Count each refused payment on a held seat, with what closed the departure (a read, an edit or a leaving) and no times, beside the other pilot counts the adviser reads under Q2; one count for each refusal | Sam Rivera | 2027-02-26 | medium (0.5): the count would settle it |
```

### R11-56. R37: No words for a refused held seat

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, O8 (RUN-2026-12-21-14)

From the operations lens (O8). The row goes at the foot of the register, after R19 and any new row numbered before it; shown with R19 as its anchor, so apply these items from the highest R number down. Owner Sam Rivera, who owns PRD-001 and the decisions the row cites. Adds one `[E]` and two `[I]`.

Before:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
```

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R37 | No rule sets the words a traveller sees when payment for a held seat is refused, and support, who see only that the departure is busy in a connected calendar, have no set reply, so the traveller is left guessing | F18; Rules 4 and 11; PRD-001 D21; who may change it, row 5 | Medium [I]: any refused held seat whose guide is slow to act (R29) can reach support, where availability, guide cancellations and double-bookings were 251 of 702 traveller tickets in October [E: signals/2026-11-24-support-thread-export.md] | Low [I]: an inconvenience with a clear workaround, once support knows to send the traveller to the guide | No control | Set the refusal words, saying only that the departure is no longer taking bookings, and the set reply below; copy only, saying nothing of the busy time, so D21 and Rule 1 stand | Sam Rivera | 2027-02-26 | medium (0.5): the reply removes most of it |
```

### R11-57. Cut: what the four lenses cut or merged

File: `prds/RISK-001-guide-calendar-sync.md` · From: the four lens returns (RUN-2026-12-21-14)

Every risk a lens cut, with its reason, and every merge, so a reader sees each was considered. The lens's own reasons are kept; the insurance lapse is cut by the safety lens as not safety, and no other lens has read it, which `audit.md` flags. No label: the cut table carries none. No count changes.

Before:

```text
| Travellers on a departure whose guide left find no guide | operations | Merged into R10 |
```

After:

```text
| Travellers on a departure whose guide left find no guide | operations | Merged into R10 |
| A seat held before an edit's close is paid for | money, legal and risk | Rule 4 already refuses payment for a held seat once rules 2 and 3 close the departure, and an edit's close is a rule 2 close; the held-seat part of the legal lens's row on F17 goes with it |
| Refunds for double-bookings the read misses keep costing money | money | Fails the swap test: reads true of any availability PRD and names no flow here |
| An edit to a booked departure's date, start time or meeting point changes what its travellers bought | legal and risk | Fails the swap test: true of the product before PRD-001, since D20 changes only when overlap is judged. The editor not shown the clash is R33 |
| A deposit taken under F19 sits in the client money account while the departure has no guide | legal and risk, operations | Every deposit is held until its departure ends (the glossary's Deposit row); the harm is the deposit being taken at all, which R26 carries |
| The season freeze | legal and risk | Not a risk: F17 to F19 change no booking or payment flow (D6, D21, D22) |
| Support load rises when the read launches | operations | Fails the swap test: reads true of any PRD |
| An edit is judged against stale busy times while a feed is broken | operations | Rule 6 holds the last good read, so it is true of any read, not of the edit in F17; R6 holds it |
| A solo guide lists a trip outside their award | safety | Not F8: a solo guide names nobody, and it is true of listing before PRD-001 |
| Rule 15 takes the safety call from the guide | safety | Not a risk: rule 15 refuses only the office's naming (D18), and the guide still decides on the day |
| Insurance lapses between yearly checks | safety | Not safety: nobody is hurt by it on the day. No lens has read it for money or the law yet |
| A checkout under way when an edit closes the departure | money, legal and risk, operations | Merged into R21: same flow and failure |
| A booking made after a leaving is not marked, so the departure goes unstaffed or its money is held | money, legal and risk, operations | Merged into R26: same flow and failure |
| After a leaving, nobody tells the traveller their held seat is refused | legal and risk, operations | Merged into R32: same flow and failure |
| Q11 is not answered in time, so the pilot runs without rule 15's check | safety | Merged into R2: same flow and failure, the check at naming not running |
```

### R11-58. Policy reply 1: a departure an edit closed

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, set replies, F17 (RUN-2026-12-21-14)

The operations lens finds a guide or office can ask support to reopen a departure an edit closed, which rule 5 forbids while the feed reads busy. The first reply already answers it for a read; it now names an edit's close and the route back that D20 gives: an edit that no longer overlaps lifts the close at once. A traveller whose checkout was open during the edit gets no set reply until GS4-1 is answered. No count changes.

(a) Before:

```text
Who asks: a guide, or an outfitter's office, asking support to reopen a departure their connected calendar closed.
```

(a) After:

```text
Who asks: a guide, or an outfitter's office, asking support to reopen a departure their connected calendar closed, after a read or after an edit to the departure.
```

(b) Before:

```text
What we cannot do: reopen it while the calendar shows that time as busy (Rule 5).
```

(b) After:

```text
What we cannot do: reopen it while the calendar shows that time as busy (Rule 5; PRD-001 D20).
```

(c) Before:

```text
Reply: We can't reopen this departure while your connected calendar shows that time as busy. Waypoint follows your calendar to stop seats selling on times you've already given to someone else. Clear or change the time in your calendar, and the departure opens at the next read. If the calendar itself is wrong and can't be fixed today, the guide can disconnect it from their own login (only the guide can), but that opens every date it had closed, so check those dates first.
```

(c) After:

```text
Reply: We can't reopen this departure while your connected calendar shows that time as busy. Waypoint follows your calendar to stop seats selling on times you've already given to someone else. Clear or change the time in your calendar, and the departure opens at the next read. If it closed when the departure's date, start time, length or meeting point was changed, changing it to a time your calendar shows as free opens it at once. If the calendar itself is wrong and can't be fixed today, the guide can disconnect it from their own login (only the guide can), but that opens every date it had closed, so check those dates first.
```

### R11-59. Policy reply 4: paying for a held seat on a closed departure

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, set replies, F18 (RUN-2026-12-21-14)

The plainest case the operations lens names: a traveller asks support to pay for a held seat on a closed departure, or to extend the hold. Rules 4 and 11 refuse the payment, and no rule allows an extension. The reply says nothing of why the departure closed (Rule 1; who may change it, row 5) and sends the traveller to the guide, or to the outfitter, which covers a guide who has left without deciding who tells the traveller (GS4-5). Shown with the third reply as its anchor; apply R11-60 before this item so the replies keep their order. No count changes.

Before:

```text
Reply: We can't promise the dates are live. Some guides connect their own calendar, and Waypoint closes the dates they're busy, but a guide can still take a booking elsewhere between our checks. If a guide does have to cancel, we'll tell you straight away, refund what you paid us and help you find another date.
```
```

After:

```text
Reply: We can't promise the dates are live. Some guides connect their own calendar, and Waypoint closes the dates they're busy, but a guide can still take a booking elsewhere between our checks. If a guide does have to cancel, we'll tell you straight away, refund what you paid us and help you find another date.
```

```
Who asks: a traveller, asking support to let them pay for a seat a guide held for them on a departure that has since closed, or to make the hold last longer.
What we cannot do: take payment for the held seat, or extend the hold (Rules 4 and 11, PRD-001 D21).
Reply: We can't take payment for this seat now. The departure is no longer taking bookings, and paying for a held seat counts as a new booking. We can't make a hold last longer either. Please contact the guide who held the seat for you, who can tell you what other dates there are. If you were booking with an outfitter, contact the outfitter.
```
```

### R11-60. Policy reply 5: a booking on a departure closed after a leaving

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, set replies, F19 (RUN-2026-12-21-14)

A second traveller asks to join a departure a friend has just paid for, and rule 11 refuses new bookings until the office names a guide. The reply says nothing of the guide's leaving or of the friend's booking. The lens's other F19 cases are not requests a rule forbids: who leads the trip waits on the office, and an office asking for the notice D22 turned down is pointed to its list. Shown with the third reply as its anchor. No count changes.

Before:

```text
Reply: We can't promise the dates are live. Some guides connect their own calendar, and Waypoint closes the dates they're busy, but a guide can still take a booking elsewhere between our checks. If a guide does have to cancel, we'll tell you straight away, refund what you paid us and help you find another date.
```
```

After:

```text
Reply: We can't promise the dates are live. Some guides connect their own calendar, and Waypoint closes the dates they're busy, but a guide can still take a booking elsewhere between our checks. If a guide does have to cancel, we'll tell you straight away, refund what you paid us and help you find another date.
```

```
Who asks: a traveller, asking support to book a seat on a departure that now shows as closed, after a friend has booked it.
What we cannot do: take a new booking on a departure closed until the outfitter names a guide (Rule 11, PRD-001 D22).
Reply: We can't take a booking on this departure at the moment, because it isn't open to new bookings. If it opens again, you'll be able to book it as usual, and the outfitter can tell you whether it plans to.
```
```

### R11-61. Header, policy replies: five drafts

File: `prds/RISK-001-guide-calendar-sync.md` · From: the operations lens return, set replies (RUN-2026-12-21-14)

The header counts the replies. Five if R11-59 and R11-60 are a yes; it counts whichever are. No count changes.

Before:

```text
- **Policy replies:** three drafts, unsent.
```

After:

```text
- **Policy replies:** five drafts, unsent.
```

### R11-62. PRD-001 D6, Who and when: what support's record keeps now

File: `prds/PRD-001-guide-calendar-sync.md` · From: the coordinator's brief, after the sweep flagged it (RUN-2026-12-21-14)

D6 says mid-checkout clashes are counted in support's pilot record. Under D28, support's record keeps only the clashes that became double-bookings, and the booking records count every checkout completed after a read closed its departure, if Q12 holds. The record of what was decided stays as it was said; a sentence after it says what D28 now keeps, so the old meaning is annotated, not deleted. (b) is PRD-001's change log line. PRD-001 is graded none already, so no gate moves. No label: D6's Who and when line carries none. No count changes.

(a) Before:

```text
Who and when: Sam Rivera, 2026-12-20, grill session 1, G6, states and timing. Mid-checkout clashes are counted in support's pilot record, to show how often the window bites.
```

(a) After:

```text
Who and when: Sam Rivera, 2026-12-20, grill session 1, G6, states and timing. Mid-checkout clashes are counted in support's pilot record, to show how often the window bites. Under D28, support's record keeps only those that became double-bookings, and Waypoint's booking records count every checkout completed after a read closed its departure, if they keep when each departure closed (open: Q12).
```

(b) Before:

```text
- 2026-12-21 · Rule 14, Goals and success metrics (the note on the tentative row), Decisions and frontmatter: a closure that ends when an edit to its departure lifts its close is not counted as never firmed up, and its mark goes at the edit; it counts only in the whole (D33). The evidence share is recounted with D33's labels: 79 cited, 80 inferred and 11 assumed, 0.46. Grill session 3, G33, RUN-2026-12-21-11.
```

(b) After:

```text
- 2026-12-21 · Decisions D6, Who and when: says what support's record and the booking records keep under D28, as DEC-007 does after R11-63. RUN-2026-12-21-14, from the sweep.
- 2026-12-21 · Rule 14, Goals and success metrics (the note on the tentative row), Decisions and frontmatter: a closure that ends when an edit to its departure lifts its close is not counted as never firmed up, and its mark goes at the edit; it counts only in the whole (D33). The evidence share is recounted with D33's labels: 79 cited, 80 inferred and 11 assumed, 0.46. Grill session 3, G33, RUN-2026-12-21-11.
```

### R11-63. DEC-007: what support's record and the booking records keep under D28

File: `decisions/DEC-007-checkout-under-way-completes.md` · From: the coordinator's brief, after the sweep flagged it (RUN-2026-12-21-14)

DEC-007's Decision, Confidence and Check date read support's count of mid-checkout clashes, the meaning D28 changed: support's record now keeps only those that became double-bookings, so it cannot show how often the window bites. (a) Graded pass, so it goes to graded none and amber until graded again; PRD-001 and RISK-001 link it, so the workspace check gains a gate that clears when it is graded. (b) The share, recounted: 4 cited and 6 inferred, 0.4, was 0.33. (c) The Decision keeps its words and adds what D28 keeps, cited. (d) The Confidence names the booking records' count as what would move it; 0.6 stays, since the rating rests on the window being short, not on the count. (e) The Check date reads the booking records' count, which can show every late checkout; Q12 asks whether the records keep it, and if not it is built before the pilot. (f) Its change log. Sam Rivera's words in The choice stay as said. Adds one `[E]`.

(a) Before:

```text
updated: 2026-12-20
graded: pass
light: green
```

(a) After:

```text
updated: 2026-12-21
graded: none
light: amber
```

(b) Before:

```text
evidence: 0.33
```

(b) After:

```text
evidence: 0.4
```

(c) Before:

```text
A checkout already started when a read closes the departure completes; the departure closes to new checkouts and the clash goes to the guide under rule 4. The pilot leaves the payment flow as it is, in the season freeze and after it, and support counts mid-checkout clashes in its pilot record.
```

(c) After:

```text
A checkout already started when a read closes the departure completes; the departure closes to new checkouts and the clash goes to the guide under rule 4. The pilot leaves the payment flow as it is, in the season freeze and after it, and support counts mid-checkout clashes in its pilot record. Under PRD-001 D28, support's record keeps only the mid-checkout clashes that became double-bookings, and Waypoint's booking records count every checkout completed after a read closed its departure, if they keep when each departure closed (open: PRD-001 Q12). [E: prds/PRD-001-guide-calendar-sync.md]
```

(d) Before:

```text
| Confidence | Medium (0.6): the window between a checkout starting and a read landing is short, but no file measures how often it bites. Support's count of mid-checkout clashes would raise or lower it. [I] |
```

(d) After:

```text
| Confidence | Medium (0.6): the window between a checkout starting and a read landing is short, but no file measures how often it bites. The booking records' count of checkouts completed after a read closed their departure (PRD-001 D28) would raise or lower it, once PRD-001 Q12 says the records keep when each departure closed; support's record keeps only those that became double-bookings. [I] |
```

(e) Before:

```text
| Check date | 2027-06-30: mid-checkout clashes in support's pilot record of where the other sale was made (DEC-002-C9). |
```

(e) After:

```text
| Check date | 2027-06-30: the booking records' count of checkouts completed after a read closed their departure (PRD-001 D28), which shows every late checkout, double-booking or not, once PRD-001 Q12 finds the records keep when each departure closed or it is built before the pilot; support's pilot record of where the other sale was made (DEC-002-C9) shows only those that became double-bookings. |
```

(f) Before:

```text
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G6, as a root decision of PRD-001 (D6).
```

(f) After:

```text
- 2026-12-21: in RUN-2026-12-21-14, on Sam Rivera's yes: the Decision adds what support's record and the booking records keep under PRD-001 D28; the Confidence names the booking records' count as what would move it, and the Check date reads that count, since support's record now shows only double-bookings. Graded none until graded again.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G6, as a root decision of PRD-001 (D6).
```

### R11-64. Product brief, guides and outfitters: "often an office manager" given its source

File: `context/product-brief.md` · From: the coordinator's brief, after the sweep flagged it (RUN-2026-12-21-14)

The line said outfitters "often" have an office manager. Its source, the guide interviews, met two outfitters, and one has an office manager, so "often" sizes with a hedge on one case. It now says what the interviews show, as the glossary's Outfitter row would after R11-23. (a) and (b) CTX-001 is approved and graded pass, so the change sets it to in-review, graded none and amber until graded again; nothing builds on it through a link that the workspace check gates. (d) The brief had no change log, so one is added, oldest first, as the glossary's is. The line keeps its one label. No count changes.

(a) Before:

```text
status: approved
station: context
```

(a) After:

```text
status: in-review
station: context
```

(b) Before:

```text
updated: 2026-12-01
graded: pass
light: green
```

(b) After:

```text
updated: 2026-12-21
graded: none
light: amber
```

(c) Before:

```text
- **Guides and outfitters.** Most are solo guides. A smaller group are outfitters with two to 15 guides and often an office manager who handles bookings [E: signals/2026-11-18-guide-interviews.md]. Many guides sell the same days through other sites, their own website, phone and repeat clients, so Waypoint is one channel among several [E: signals/2026-11-18-guide-interviews.md]. We think outfitters bring more bookings per account than solo guides, but we have not measured it [A].
```

(c) After:

```text
- **Guides and outfitters.** Most are solo guides. A smaller group are outfitters with two to 15 guides, which may have an office manager who handles bookings, as one of the two outfitters interviewed does [E: signals/2026-11-18-guide-interviews.md]. Many guides sell the same days through other sites, their own website, phone and repeat clients, so Waypoint is one channel among several [E: signals/2026-11-18-guide-interviews.md]. We think outfitters bring more bookings per account than solo guides, but we have not measured it [A].
```

(d) Before:

```text
- How much group booking demand exists beyond the requests we see. Guides are split on wanting it [E: signals/2026-11-18-guide-interviews.md].
```

(d) After:

```text
- How much group booking demand exists beyond the requests we see. Guides are split on wanting it [E: signals/2026-11-18-guide-interviews.md].

## Change log

- 2026-12-21: Guides and outfitters: an office manager is something an outfitter may have, as one of the two outfitters interviewed does, in place of "often", which sized from one case; What we do not know yet asks whether such travellers book again at a lower rate. In RUN-2026-12-21-14, on Sam Rivera's yes. Status in-review, graded none, until graded again.
```

### R11-65. Product brief, what we do not know: "less often" as a rate

File: `context/product-brief.md` · From: the hedge check on the drafts (RUN-2026-12-21-14)

grill-me step 8 runs the hedge check on every file the drafts touch, and R11-64 touches the brief. This line names an unknown, not a size, but its "often" trips the check all the same. "At a lower rate" says the same thing and names what a check of bookings by traveller would measure. Goes with R11-64: if R11-64 is a no, the brief is not touched and this can wait for its own round. The change log line in R11-64 (d) covers it only if both are a yes; otherwise drop it from that line. No count changes.

Before:

```text
- Whether travellers hit by a double-booking book again less often. We believe they do, from the tickets, but have not checked bookings by traveller [A].
```

After:

```text
- Whether travellers hit by a double-booking book again at a lower rate. We believe they do, from the tickets, but have not checked bookings by traveller [A].
```

# Round 13: the F7 returns, R13-1 to R13-19

What the money and legal and risk returns on F7 give the register, merged, swap-tested and rated as risk-register steps 5 to 7 set, each said to come from where it did. The returns are in `lens-returns.md`, under their F7 headings; the merge is in `audit.md`, part 5. Nothing here is applied: each item waits for Sam Rivera's yes in `sam-round-13.md`, and a yes covers only the text shown. Each before matches its file exactly once as it stands today.

How the items hang together:
- R13-1 merges two rows into R10. R13-2 to R13-5 add R38 to R41; R13-2 to R13-4 each add a waiting line as (b). R13-6 to R13-12 are the flow, header, cut and output contract lines they touch. R13-13 is the frontmatter, R13-14 the change log.
- R13-2 to R13-5 anchor on R37's row, and R13-2 to R13-4 on R25's waiting line: apply them from R13-5 down to R13-2, so they land in number order. Any of them can be a no on its own; R13-11, R13-12 and R13-14 then change to match.
- R13-15 to R13-19 are track-record rows, drafted, not applied. R13-15 to R13-18 anchor on the record's last row, for RISK-001 R25: apply them from R13-18 down to R13-15. R13-16 to R13-18 go with R13-2 to R13-4, and R13-15 and R13-19 with all four new rows.
- Every proposed control that asks PRD-001 to change rests on a question for grill session 4, GS4-11 to GS4-16, listed in `sam-round-13.md`. This round changes no line of PRD-001, the grill record or the track record.
- With every item applied on a scratch copy, RISK-001 counts 66 cited, 68 inferred and 8 assumed, 0.46, unchanged, and the workspace check fails on the same three gates as today and nothing else.

### R13-1. R10: a departure never reassigned reaches its date, and its payout

File: `prds/RISK-001-guide-calendar-sync.md` · From: the money and legal and risk lens returns on F7, M2 and L3, merged into R10 (RUN-2026-12-21-14)

M2 and L3 share R10's flow and failure: a departure rule 11 closed reaches its date with no guide, because rule 11's close has no end. R10 rated the travellers stranded; the two lenses add the money, a payout that may run for a trip that did not run. So they merge into R10, not a new row. The impact stays High; it gains the payout and the strategy's money rule. The likelihood, the control today and the owner stay. The proposed control takes R10's alert and times it before the first balance falls due, as Sam Rivera expected the F7 finding to land (round 11, the loose ends), adds the lenses' payout condition, and says it rests on GS4-11 and GS4-14. The confidence stays 0.5, since the rating rests on the stranded travellers, and names what would move the payout part. Adds one `[E]`.

Before:

```text
| R10 | Travellers already booked on a departure that still names a guide who has left stay booked; if the office names nobody, they travel to the meeting point and find no guide | F7; Rule 11; PRD-001 D12 | Low [I]: needs the office to miss its list and the reminder after two working days | High [I]: travellers lose what they spent getting there, and when a trip did not run support told one family that travel and hotels are not covered [E: signals/2026-11-24-support-thread-export.md] | The office's list shows the departure closed for that reason, with a reminder after two working days (Rule 11, D12) | Tell support when a booked departure has no guide named a set number of days before it starts, so support can contact the travellers; one alert | Sam Rivera | 2027-02-26 | medium (0.5): whether outfitter guides record their own leaving depends on logins (Q10) |
```

After:

```text
| R10 | Travellers already booked on a departure that still names a guide who has left stay booked, and rule 11's close has no end; if the office names nobody and nobody cancels, they travel to the meeting point and find no guide, and nothing marks the trip as not run, so if the payout reads only the date the departure ends, which no file says either way, the fare less commission is paid out for a trip that did not run | F7; Rule 11; PRD-001 D12; the glossary's Payout row | Low [I]: needs the office to miss its list and the reminder after two working days | High [I]: travellers lose what they spent getting there, and when a trip did not run support told one family that travel and hotels are not covered [E: signals/2026-11-24-support-thread-export.md]; and client money paid out for a trip that did not run breaks the strategy's rule that a guide is not paid before the trip has run, a rule the strategy itself labels an assumption about its licence [E: context/strategy.md] | The office's list shows the departure closed for that reason, with a reminder after two working days (Rule 11, D12) | Tell support when a booked departure still has no guide named before the first balance on it falls due, and again seven days before it starts, so support can contact the travellers and ask the office to name a guide or cancel with a full refund, and run no payout on a departure still closed under rule 11 at its start; one alert, a support step per case, and one condition on the payout run after the season freeze; rests on questions for grill session 4 (GS4-11, GS4-14) | Sam Rivera | 2027-02-26 | medium (0.5): whether outfitter guides record their own leaving depends on logins (Q10); what the payout run reads before it pays is in no file, and the engineering lead's answer (GS4-10, GS4-14) would move it |
```

### R13-2. R38: the balance taken on a departure closed by a leaving

File: `prds/RISK-001-guide-calendar-sync.md` · From: the money and legal and risk lens returns on F7, M1 and L1, merged (RUN-2026-12-21-14)

From M1 and L1, merged. The two lenses rate the same step the same way, so their rows merge. It does not merge into R10: R10 fails when a departure reaches its date with no guide, and this fails at the balance date, 14 days before, even if a guide is named the day after, at a likelihood R10 does not share. Its control lands in R10, as Sam Rivera expected: R10's alert, timed by R13-1, fires before the balance date. High impact with no control, so it goes Amber, with its waiting line as (b).  Adds three `[E]` and one `[I]`.

(a) Before:

```text
| R37 | No rule sets the words a traveller sees when payment for a held seat is refused, and support, who see only that the departure is busy in a connected calendar, have no set reply, so the traveller is left guessing | F18; Rules 4 and 11; PRD-001 D21; who may change it, row 5 | Medium [I]: any refused held seat whose guide is slow to act (R29) can reach support, where availability, guide cancellations and double-bookings were 251 of 702 traveller tickets in October [E: signals/2026-11-24-support-thread-export.md] | Low [I]: an inconvenience with a clear workaround, once support knows to send the traveller to the guide | No control | Set the refusal words, saying only that the departure is no longer taking bookings, and the set reply below; copy only, saying nothing of the busy time, so D21 and Rule 1 stand | Sam Rivera | 2027-02-26 | medium (0.5): the reply removes most of it |
```

(a) After:

```text
| R37 | No rule sets the words a traveller sees when payment for a held seat is refused, and support, who see only that the departure is busy in a connected calendar, have no set reply, so the traveller is left guessing | F18; Rules 4 and 11; PRD-001 D21; who may change it, row 5 | Medium [I]: any refused held seat whose guide is slow to act (R29) can reach support, where availability, guide cancellations and double-bookings were 251 of 702 traveller tickets in October [E: signals/2026-11-24-support-thread-export.md] | Low [I]: an inconvenience with a clear workaround, once support knows to send the traveller to the guide | No control | Set the refusal words, saying only that the departure is no longer taking bookings, and the set reply below; copy only, saying nothing of the busy time, so D21 and Rule 1 stand | Sam Rivera | 2027-02-26 | medium (0.5): the reply removes most of it |
| R38 | A booking made before a guide left stays on a departure rule 11 has closed, and its balance is charged on its date, 14 days before departure by default or sooner on a multi-day trip whose guide moved it, whether or not the office has named another guide, so Waypoint takes the rest of the fare for a departure with no guide | F7; Rule 11; PRD-001 D12; the glossary's Balance row | Medium [I]: needs a guide to leave with bookings still to run and the office not to name another before the balance date; after the reminder at two working days nothing in rule 11 prompts the office again, and a guide moved one trek's due date to 30 days after booking (ticket 48335) [E: signals/2026-11-24-support-thread-export.md] | High [E: context/glossary.md]: the balance is the rest of the fare, so money is taken and held for a departure that may not run, about £160 on an average booking of £214 [E: context/product-brief.md] | No control: PRD-001 does not name the balance, and rule 11's close stops new bookings only; the client money account holds the deposit until the departure ends, but nothing stops the balance being taken | The office's list shows, against each departure closed under rule 11, its bookings and the date each balance falls due, and the reminder repeats each working day from a week before the first; and R10's alert tells support before that date, so support can reach the travellers first; two fields, a reminder rule and a date on R10's alert, no change to the payment flow; holding the balance until a guide is named would change the payment flow, which D6 and D22 keep as it is and the season freeze bars until 7 January; rests on a question for grill session 4 (GS4-11) | Sam Rivera | 2027-02-26 | medium (0.5), as both lenses: the glossary says the balance is charged whether or not a guide is named; DEC-014's count of how long each departure stayed closed, and finance's answer on where the balance sits between charge and payout, would move it |
```

(b) Before:

```text
- R25 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-03-05; the control proposed rests on grill session 4 (GS4-8).
```

(b) After:

```text
- R25 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-03-05; the control proposed rests on grill session 4 (GS4-8).
- R38 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-02-26; the control proposed rests on grill session 4 (GS4-11).
```

### R13-3. R39: a booked traveller not told the guide has left

File: `prds/RISK-001-guide-calendar-sync.md` · From: the legal and risk lens return on F7, L2 (RUN-2026-12-21-14)

From L2. Not R32, which is a held seat, nor R35, which is a booking made after the close: this is every booking made before it. The lens's own confidence, 0.6, stands. The legal review it asks for is R20's kind of gap on a new flow, so it is kept here and put to grill session 4 as GS4-15, not merged into R20. High impact with no control, so it goes Amber, with its waiting line as (b).  Adds one `[E]` and two `[I]`.

(a) Before:

```text
| R37 | No rule sets the words a traveller sees when payment for a held seat is refused, and support, who see only that the departure is busy in a connected calendar, have no set reply, so the traveller is left guessing | F18; Rules 4 and 11; PRD-001 D21; who may change it, row 5 | Medium [I]: any refused held seat whose guide is slow to act (R29) can reach support, where availability, guide cancellations and double-bookings were 251 of 702 traveller tickets in October [E: signals/2026-11-24-support-thread-export.md] | Low [I]: an inconvenience with a clear workaround, once support knows to send the traveller to the guide | No control | Set the refusal words, saying only that the departure is no longer taking bookings, and the set reply below; copy only, saying nothing of the busy time, so D21 and Rule 1 stand | Sam Rivera | 2027-02-26 | medium (0.5): the reply removes most of it |
```

(a) After:

```text
| R37 | No rule sets the words a traveller sees when payment for a held seat is refused, and support, who see only that the departure is busy in a connected calendar, have no set reply, so the traveller is left guessing | F18; Rules 4 and 11; PRD-001 D21; who may change it, row 5 | Medium [I]: any refused held seat whose guide is slow to act (R29) can reach support, where availability, guide cancellations and double-bookings were 251 of 702 traveller tickets in October [E: signals/2026-11-24-support-thread-export.md] | Low [I]: an inconvenience with a clear workaround, once support knows to send the traveller to the guide | No control | Set the refusal words, saying only that the departure is no longer taking bookings, and the set reply below; copy only, saying nothing of the busy time, so D21 and Rule 1 stand | Sam Rivera | 2027-02-26 | medium (0.5): the reply removes most of it |
| R39 | When rule 11 closes a departure with bookings, nobody tells a booked traveller that the guide they chose has left: rule 11 tells the office, and the guide when the office records it, and D21 leaves telling a traveller to the guide, who has gone; the traveller is charged the balance, and can pass the refund points of the trip's cancellation policy, without knowing | F7; Rule 11; PRD-001 D13, D21; the glossary's Balance and Cancellation policy rows | Medium [I]: every booking on a departure rule 11 closes meets it unless the office chooses to tell its travellers, which no rule asks; a balance already reaches travellers unannounced, as in ticket 48335 [E: signals/2026-11-24-support-thread-export.md] | High [I]: a traveller who chose on the guide's profile and reviews loses money under the cancellation policy, and nobody has asked whether keeping the leaving from the traveller breaks consumer law where Waypoint sells, since Q2 goes to a data protection adviser only | No control: rules 4 and 11, D13 and D21 send notices to the guide and the office only | When rule 11 closes a departure with bookings, the office's list puts those bookings first, with each balance date, and asks the office to tell each traveller, and support tells any the office has not before the first balance falls due (R10's alert); a line of copy, a sort order and a support step per case, no change to the payment flow; and consumer law on rule 11 and the balance joins the adviser's questions (Q2, as GS4-4 widens it); rests on questions for grill session 4 (GS4-12, GS4-15) | Sam Rivera | 2027-02-26 | medium (0.6), as the lens: it rests on rule 11's own words, which tell no traveller; the adviser's answer on consumer law would move the impact |
```

(b) Before:

```text
- R25 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-03-05; the control proposed rests on grill session 4 (GS4-8).
```

(b) After:

```text
- R25 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-03-05; the control proposed rests on grill session 4 (GS4-8).
- R39 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-02-26; the control proposed rests on grill session 4 (GS4-12, GS4-15).
```

### R13-4. R40: no refund rule for a departure with no guide

File: `prds/RISK-001-guide-calendar-sync.md` · From: the money lens return on F7, M3 (RUN-2026-12-21-14)

From M3. The lens cites a couple refunded nothing at 10 days; the ticket says the guide then refunded half as goodwill, so the row says both. High impact with no control, so it goes Amber, with its waiting line as (b).  Adds one `[E]` and one `[I]`.

(a) Before:

```text
| R37 | No rule sets the words a traveller sees when payment for a held seat is refused, and support, who see only that the departure is busy in a connected calendar, have no set reply, so the traveller is left guessing | F18; Rules 4 and 11; PRD-001 D21; who may change it, row 5 | Medium [I]: any refused held seat whose guide is slow to act (R29) can reach support, where availability, guide cancellations and double-bookings were 251 of 702 traveller tickets in October [E: signals/2026-11-24-support-thread-export.md] | Low [I]: an inconvenience with a clear workaround, once support knows to send the traveller to the guide | No control | Set the refusal words, saying only that the departure is no longer taking bookings, and the set reply below; copy only, saying nothing of the busy time, so D21 and Rule 1 stand | Sam Rivera | 2027-02-26 | medium (0.5): the reply removes most of it |
```

(a) After:

```text
| R37 | No rule sets the words a traveller sees when payment for a held seat is refused, and support, who see only that the departure is busy in a connected calendar, have no set reply, so the traveller is left guessing | F18; Rules 4 and 11; PRD-001 D21; who may change it, row 5 | Medium [I]: any refused held seat whose guide is slow to act (R29) can reach support, where availability, guide cancellations and double-bookings were 251 of 702 traveller tickets in October [E: signals/2026-11-24-support-thread-export.md] | Low [I]: an inconvenience with a clear workaround, once support knows to send the traveller to the guide | No control | Set the refusal words, saying only that the departure is no longer taking bookings, and the set reply below; copy only, saying nothing of the busy time, so D21 and Rule 1 stand | Sam Rivera | 2027-02-26 | medium (0.5): the reply removes most of it |
| R40 | No rule says which refund a booking on a departure closed under rule 11 gets: a weather cancellation is refunded in full, and the guide's cancellation policy sets the refund when a traveller cancels, so a traveller who hears of the leaving and cancels does so under the policy, and inside a strict policy's window can get nothing back for a departure Waypoint knew had no guide | F7; Rule 11; PRD-001 D21; the glossary's Cancellation policy and Weather cancellation rows | Medium [I]: needs the traveller to hear of the leaving and cancel before the office acts, which the departed guide's relationship with the traveller, as D21 has it, makes believable | High [E: signals/2026-11-24-support-thread-export.md]: a traveller loses money on a trip the outfitter could not staff; under a strict policy a couple who cancelled 10 days before got nothing back, and half only as the guide's goodwill (ticket 48377) | No control: support asks the guide for a goodwill refund today, which is not a rule | A booking on a departure closed under rule 11 is refunded in full on request, whoever cancels, as a weather cancellation is: for the pilot, one line in support's guidance and a support step per case; lasting, one rule in the refund logic and its words; rests on a question for grill session 4 (GS4-13) | Sam Rivera | 2027-02-26 | low (0.4): no file says which refund a cancelled guideless departure gets; support's refund guidance, if it already covers the case, would settle it |
```

(b) Before:

```text
- R25 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-03-05; the control proposed rests on grill session 4 (GS4-8).
```

(b) After:

```text
- R25 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-03-05; the control proposed rests on grill session 4 (GS4-8).
- R40 · high impact, no control · queued Amber: Sam Rivera to choose the control or accept the risk, by 2027-02-26; the control proposed rests on grill session 4 (GS4-13).
```

### R13-5. R41: a guide's own leaving not told to the office

File: `prds/RISK-001-guide-calendar-sync.md` · From: the money lens return on F7, M4 (RUN-2026-12-21-14)

From M4. Medium impact with a partial control: DEC-014 chose the close, and the reminder covers it. Not Amber; its proposed control still asks PRD-001 to change, so it rests on GS4-16.  Adds one `[E]` and two `[I]`.

Before:

```text
| R37 | No rule sets the words a traveller sees when payment for a held seat is refused, and support, who see only that the departure is busy in a connected calendar, have no set reply, so the traveller is left guessing | F18; Rules 4 and 11; PRD-001 D21; who may change it, row 5 | Medium [I]: any refused held seat whose guide is slow to act (R29) can reach support, where availability, guide cancellations and double-bookings were 251 of 702 traveller tickets in October [E: signals/2026-11-24-support-thread-export.md] | Low [I]: an inconvenience with a clear workaround, once support knows to send the traveller to the guide | No control | Set the refusal words, saying only that the departure is no longer taking bookings, and the set reply below; copy only, saying nothing of the busy time, so D21 and Rule 1 stand | Sam Rivera | 2027-02-26 | medium (0.5): the reply removes most of it |
```

After:

```text
| R37 | No rule sets the words a traveller sees when payment for a held seat is refused, and support, who see only that the departure is busy in a connected calendar, have no set reply, so the traveller is left guessing | F18; Rules 4 and 11; PRD-001 D21; who may change it, row 5 | Medium [I]: any refused held seat whose guide is slow to act (R29) can reach support, where availability, guide cancellations and double-bookings were 251 of 702 traveller tickets in October [E: signals/2026-11-24-support-thread-export.md] | Low [I]: an inconvenience with a clear workaround, once support knows to send the traveller to the guide | No control | Set the refusal words, saying only that the departure is no longer taking bookings, and the set reply below; copy only, saying nothing of the busy time, so D21 and Rule 1 stand | Sam Rivera | 2027-02-26 | medium (0.5): the reply removes most of it |
| R41 | When a guide records their own leaving (D13), every departure naming them stops selling at once, but nothing tells the office at once: its list shows it, and the reminder comes after two working days, so those departures sell nothing until the office looks | F7; Rule 11; PRD-001 D12, D13 | Medium [I]: needs a guide to record their own leaving, and freelance guides work for other outfitters too [E: signals/2026-11-18-guide-interviews.md]; the office learns of it from its list until the reminder | Medium [I]: lost sales on the departures that named the guide until the office acts; no money taken or held wrongly | Partial: DEC-014 names the trade-off, that those departures sell nothing until the office names another guide, and the reminder after two working days covers it (Rule 11, D12) | Tell the office at once when a guide records their own leaving, with the departures it closed and the bookings on them; one message, as rule 11 already sends the guide one when the office records it; rests on a question for grill session 4 (GS4-16) | Sam Rivera | 2027-06-30 | medium (0.5): the trade-off is chosen; no file sizes leavings, and DEC-014's count of how long each departure stayed closed would move it |
```

### R13-6. Flows, F7: the balance and payout that run on, and the lenses that read them

File: `prds/RISK-001-guide-calendar-sync.md` · From: the brief for the F7 lenses, on Sam Rivera's ruling in round 11 (RUN-2026-12-21-14)

F7 named no money, so money never read it. Rule 11 moves no money itself, but bookings made before the leaving stand, and their balance and payout run on their dates. The row says so, adds money to its kinds, cites the glossary rows, and names the two lenses that read it. No count changes: flow rows carry no labels. No count changes.

Before:

```text
| F7 A guide leaves an outfitter account: feed removed, busy times deleted, departures that still name them closed until another guide is named | personal data, promise | Rule 11; PRD-001 D9, D12, D13 | security and privacy, safety, operations |
```

After:

```text
| F7 A guide leaves an outfitter account: feed removed, busy times deleted, departures that still name them closed until another guide is named; bookings already made stand, and their balance and payout run on their dates | personal data, promise, money | Rule 11; PRD-001 D9, D12, D13; the glossary's Balance and Payout rows | security and privacy, safety, operations, money, legal and risk |
```

### R13-7. Flows, kinds ruled out: money on F7

File: `prds/RISK-001-guide-calendar-sync.md` · From: the F7 lens returns (RUN-2026-12-21-14)

The line said payouts and refunds change nowhere, which stays true of PRD-001's rules, but it led money to read no flow of a leaving. It now says where money still moves on F7. No count changes: the clause sits under the line's `[I]`. No count changes.

Before:

```text
Kinds ruled out, with where I looked: payouts, commission and refund rules change nowhere (Rule 4; Risks, Money; Non-scope) [I]; no login or role is added (PRD-001 D2); the safety call on the day is not changed (Users, PER-008), so safety reads only F2, F7 and F8. Of the flows sessions 2 and 3 added, none stores, copies or shows personal data or changes a permission, so security and privacy reads none of them, and none can hurt a person that F7 and F8 do not already cover, so safety reads none of them. F18 moves no money, since a held seat is reserved without payment, so money reads only F17 and F19. [E: context/glossary.md]
```

After:

```text
Kinds ruled out, with where I looked: payouts, commission and refund rules change nowhere (Rule 4; Risks, Money; Non-scope) [I], though on a departure rule 11 closes the balance and the payout still run on their dates, so money and legal and risk read F7 for them; no login or role is added (PRD-001 D2); the safety call on the day is not changed (Users, PER-008), so safety reads only F2, F7 and F8. Of the flows sessions 2 and 3 added, none stores, copies or shows personal data or changes a permission, so security and privacy reads none of them, and none can hurt a person that F7 and F8 do not already cover, so safety reads none of them. F18 moves no money, since a held seat is reserved without payment, so money reads only F17 and F19. [E: context/glossary.md]
```

### R13-8. Header, Lenses: the F7 returns

File: `prds/RISK-001-guide-calendar-sync.md` · From: the F7 lens returns (RUN-2026-12-21-14)

Names the two F7 lenses and how they ran. No count changes: the Lenses line is header metadata. No count changes.

Before:

```text
- **Lenses:** money, security and privacy, legal and risk, safety and operations. Lenses ran in sequence, in one context, because no sub-agents were available; the five seat files were read together before the first lens ran, so the lenses were not fully independent. Seat files used: finance, security and privacy, legal and risk, operations, and customer success and support. Safety has no seat and used the skill's fallback questions. F17 to F19, which grill sessions 2 and 3 added, and F8 as rule 15 now sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, one brief each, each run apart from the others and reading neither RISK-001 nor another lens's return: money with the finance seat file, legal and risk with its own, operations with the operations and customer success and support seat files, and safety with the fallback questions. Their returns are in that run's `lens-returns.md`.
```

After:

```text
- **Lenses:** money, security and privacy, legal and risk, safety and operations. Lenses ran in sequence, in one context, because no sub-agents were available; the five seat files were read together before the first lens ran, so the lenses were not fully independent. Seat files used: finance, security and privacy, legal and risk, operations, and customer success and support. Safety has no seat and used the skill's fallback questions. F17 to F19, which grill sessions 2 and 3 added, and F8 as rule 15 now sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, one brief each, each run apart from the others and reading neither RISK-001 nor another lens's return: money with the finance seat file, legal and risk with its own, operations with the operations and customer success and support seat files, and safety with the fallback questions. F7, with the balance and payout that run on after a leaving, was read in the same run by money and legal and risk, one brief each, each run apart from the other and from the four before, at Sam Rivera's ask: money with the finance seat file, legal and risk with its own. Their returns are in that run's `lens-returns.md`.
```

### R13-9. Header, Policy replies: none for F7, and why

File: `prds/RISK-001-guide-calendar-sync.md` · From: risk-register step 7, on the F7 returns (RUN-2026-12-21-14)

Step 7 is done when each reply is drafted or the register says none is needed and why. The requests F7 lets a traveller make are not refused by any rule yet; they are the open questions GS4-11 and GS4-13. No count changes: header metadata. No count changes.

Before:

```text
- **Policy replies:** five drafts, unsent.
```

After:

```text
- **Policy replies:** five drafts, unsent. None is drafted for F7's balance or refund: what a traveller on a departure whose guide left may ask for, a balance held back or a full refund, is what grill session 4 decides (GS4-11, GS4-13), and a set reply now would settle it first.
```

### R13-10. Cut list: what the F7 lenses merged and cut

File: `prds/RISK-001-guide-calendar-sync.md` · From: the F7 lens returns and the merge (RUN-2026-12-21-14)

Eight rows, after the last. Three merges into existing rows (R10, R26, R32), one between the two lenses (R38), and three swap-test cuts, two of them the lenses' own. Items the lenses considered and did not raise as risks are in `audit.md`, part 5. No count changes: the cut table carries no labels. No count changes.

Before:

```text
| Q11 is not answered in time, so the pilot runs without rule 15's check | safety | Merged into R2: same flow and failure, the check at naming not running |
```

After:

```text
| Q11 is not answered in time, so the pilot runs without rule 15's check | safety | Merged into R2: same flow and failure, the check at naming not running |
| A departure closed by a leaving is never reassigned, reaches its date, and its payout runs | money, legal and risk | Merged into R10: same flow and failure, a departure rule 11 closed reaching its date with no guide; the payout is a second harm of it |
| The balance is charged on a departure closed by a leaving | money, legal and risk | Merged into R38: the two lenses' rows, same flow and failure |
| A checkout under way at a leaving takes a deposit the office may miss | money | Merged into R26: same flow and failure |
| A checkout under way at a leaving makes a sale nobody tells the traveller of | legal and risk | Merged into R26: same flow and failure; the message the lens proposes for it is R39's |
| A seat the departed guide held lapses with the traveller not told | legal and risk | Merged into R32: same flow and failure |
| Where the balance sits between charge and payout | legal and risk | Fails the swap test: true of every balance before PRD-001. Its part on F7, a balance taken for a departure with no guide, is R38; where the balance sits is a question for finance, held outside this register |
| The balance charge could fail | money | Fails the swap test: reads true of any PRD |
| Waypoint could breach consumer law on refunds | legal and risk | Fails the swap test: names no flow. The lens rewrote it against rule 11, and it is R39 |
```

### R13-11. Output contract, Trade-off: R38 to R40 Amber, and the rows on grill session 4

File: `prds/RISK-001-guide-calendar-sync.md` · From: the merge of the F7 returns (RUN-2026-12-21-14)

Adds R38 to R40 to the rows queued Amber, and R10 and R41 to the rows whose proposed control rests on grill session 4. No count changes. No count changes.

Before:

```text
| Trade-off | Each proposed control's cost is in its row: most are a message, a line of copy or one setting; R1, R2 and R3 add build to an estimate that does not exist yet (Q3). [I] Sam Rivera chose R1's and R3's controls on 2026-12-21 (PRD-001 D19, D23), so neither is left uncovered. [E: prds/PRD-001-guide-calendar-sync.md] R3's choice turned down a per-feed zone setting, which comes back to Sam Rivera if Q3 finds zone-less times common. [E: prds/PRD-001-guide-calendar-sync.md] Meanwhile a guide whose calendar cannot add a zone closes the right hours by hand. [I] R2's control, chosen the same day (PRD-001 D18), runs only if Q11 finds the sign-up records hold which activities each qualification covers, by 2027-05-12. [E: prds/PRD-001-guide-calendar-sync.md] Until then R2 stays open and queued Amber, because the register accepts no high-impact risk itself; if the records do not hold them, R2 comes back to Sam Rivera, to choose again or to leave it as an accepted risk, in Sam Rivera's name and dated. R20 to R25, from the lens returns in RUN-2026-12-21-14, are high impact with no control and are queued Amber for Sam Rivera; none is an accepted risk until Sam Rivera says so, in Sam Rivera's name and dated. Each of their proposed controls asks PRD-001 to change, as do those of R26 to R28, R30 to R32, R34 and R35, so each rests on a question for grill session 4 and costs what its row says. R17 and R19 keep only the PRD's own pilot counts as their control, at the cost their rows name. |
```

After:

```text
| Trade-off | Each proposed control's cost is in its row: most are a message, a line of copy or one setting; R1, R2 and R3 add build to an estimate that does not exist yet (Q3). [I] Sam Rivera chose R1's and R3's controls on 2026-12-21 (PRD-001 D19, D23), so neither is left uncovered. [E: prds/PRD-001-guide-calendar-sync.md] R3's choice turned down a per-feed zone setting, which comes back to Sam Rivera if Q3 finds zone-less times common. [E: prds/PRD-001-guide-calendar-sync.md] Meanwhile a guide whose calendar cannot add a zone closes the right hours by hand. [I] R2's control, chosen the same day (PRD-001 D18), runs only if Q11 finds the sign-up records hold which activities each qualification covers, by 2027-05-12. [E: prds/PRD-001-guide-calendar-sync.md] Until then R2 stays open and queued Amber, because the register accepts no high-impact risk itself; if the records do not hold them, R2 comes back to Sam Rivera, to choose again or to leave it as an accepted risk, in Sam Rivera's name and dated. R20 to R25, from the lens returns in RUN-2026-12-21-14, and R38 to R40, from the F7 returns in the same run, are high impact with no control and are queued Amber for Sam Rivera; none is an accepted risk until Sam Rivera says so, in Sam Rivera's name and dated. Each of their proposed controls asks PRD-001 to change, as do those of R10, R26 to R28, R30 to R32, R34, R35 and R41, so each rests on a question for grill session 4 and costs what its row says. R17 and R19 keep only the PRD's own pilot counts as their control, at the cost their rows name. |
```

### R13-12. Output contract, Confidence: the F7 rows and their movers

File: `prds/RISK-001-guide-calendar-sync.md` · From: the merge of the F7 returns (RUN-2026-12-21-14)

The band stays low (0.3): none of R38 to R40 is lower than R20 and R24. The line names the new rows and what would move them. No count changes. No count changes.

Before:

```text
| Confidence | Per risk, in its row. For the register: low (0.3), no higher than R20 and R24, the high-impact ratings with the least behind them. Five high-impact rows rest on assumptions (R1's, R20's and R24's impact; R8's, R9's and R24's likelihood), the first lenses ran in sequence in one context, there is no vertical starter, and no workspace file holds Waypoint's terms. The adviser's answer (Q2), the engineering estimate (Q3), the pilot outfitters' answers (Q10) and the engineering lead's word on outfitter payouts, all due by 2027-03-05, and grill session 4's answers would raise it. |
```

After:

```text
| Confidence | Per risk, in its row. For the register: low (0.3), no higher than R20 and R24, the high-impact ratings with the least behind them. Five high-impact rows rest on assumptions (R1's, R20's and R24's impact; R8's, R9's and R24's likelihood), the first lenses ran in sequence in one context, there is no vertical starter, and no workspace file holds Waypoint's terms; the F7 returns add three high-impact rows with no control, each rated by judgement, at 0.4 to 0.6. The adviser's answer (Q2), the engineering estimate (Q3), the pilot outfitters' answers (Q10) the engineering lead's word on outfitter payouts and on what the payout run reads, finance's word on where the balance sits, and support's refund guidance, all due by 2027-03-05, and grill session 4's answers would raise it. |
```

### R13-13. Frontmatter: sources and the evidence share

File: `prds/RISK-001-guide-calendar-sync.md` · From: the labels R13-1 to R13-5 add (RUN-2026-12-21-14)

R38 cites the product brief for the average booking, so it joins `sources`. The share, recounted with every round 13 item applied: 66 cited, 68 inferred and 8 assumed, 66 of 142, 0.465, so `evidence: 0.46` stands and needs no edit. It is recounted for whatever is approved. No count changes.

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-007-checkout-under-way-completes.md, context/strategy.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-30-booking-funnel.csv, decisions/DEC-024-held-seat-refused-at-close.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-007-checkout-under-way-completes.md, context/strategy.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-30-booking-funnel.csv, decisions/DEC-024-held-seat-refused-at-close.md, context/product-brief.md]
```

### R13-14. RISK-001 change log: one new line at the top

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, class changed file without a change log line (RUN-2026-12-21-14)

Newest first. Change log lines carry no labels. A line drops or changes with the items it names. No count changes.

Before:

```text
- 2026-12-21 · RUN-2026-12-21-14, on Sam Rivera's answers to round 11: F18 names an edit's close beside a read's and a leaving's; R29's likelihood reads medium, as R31's does for the same live hold; R33's likelihood cites the guide interview as it reads; R17's mover says MOD-001's walk of INV-10 under D33 is still to be done; R27's proposed control leaves a close at the yearly check until Q11 says what that check does on a lapse; R30's control waits on the terms being read (GS4-4); R34 names GS4-1; the trade-off names every row that rests on grill session 4; the insurance lapse's cut line says where it goes.
```

After:

```text
- 2026-12-21 · RUN-2026-12-21-14, from the F7 returns (money and legal and risk, each run apart): F7 names the balance and payout that run on after a leaving, and the lenses that read it; R10 takes a departure never reassigned whose payout runs, and its alert fires before the first balance falls due; R38 to R41 added, R38 to R40 high impact with no control and queued Amber; the cut list names what the lenses merged and cut; the header says why no policy reply is drafted for F7; the trade-off and the confidence name the new rows.
- 2026-12-21 · RUN-2026-12-21-14, on Sam Rivera's answers to round 11: F18 names an edit's close beside a read's and a leaving's; R29's likelihood reads medium, as R31's does for the same live hold; R33's likelihood cites the guide interview as it reads; R17's mover says MOD-001's walk of INV-10 under D33 is still to be done; R27's proposed control leaves a close at the yearly check until Q11 says what that check does on a lapse; R30's control waits on the terms being read (GS4-4); R34 names GS4-1; the trade-off names every row that rests on grill session 4; the insurance lapse's cut line says where it goes.
```

### R13-15. Track record: the register row, 41 risks and nine high impact with no control

File: `record/track-record.md` · From: risk-register step 8, the register row; the merge of the F7 returns

The register row applied in round 12 counts 37 risks and 6 high impact with no control. With R13-2 to R13-5 the register holds 41, and R38 to R40 are three more high impact with no control. The call changes, so it is a new row dated on the rework, as the output contract sets; R13-19 names this in the earlier row's note. Confidence and check date are the register's own, unchanged: low (0.3), 2027-06-11. Goes with R13-2 to R13-5: the counts change with what is approved. Appended at the end, after the row for RISK-001 R25. No count changes: the record carries no labels.

Before:

```text
| 2026-12-21 | risk-register | RISK-001 R25 | High impact, no control: rule 15 runs only when a guide is named, so a trip's activity edited after naming is never checked against the named guide; queued Amber for Sam Rivera | low (0.35) | 2027-03-05 | open | RUN-2026-12-21-14, from the safety lens return, S5; read with the engineering estimate (Q3) or the grill's answer; the control proposed rests on grill session 4 (GS4-8) |
```

After:

```text
| 2026-12-21 | risk-register | RISK-001 R25 | High impact, no control: rule 15 runs only when a guide is named, so a trip's activity edited after naming is never checked against the named guide; queued Amber for Sam Rivera | low (0.35) | 2027-03-05 | open | RUN-2026-12-21-14, from the safety lens return, S5; read with the engineering estimate (Q3) or the grill's answer; the control proposed rests on grill session 4 (GS4-8) |
| 2026-12-21 | risk-register | RISK-001 | PRD-001 carries 41 risks, 9 high impact with no control (R20 to R25, R38 to R40), and R2's chosen control is not in place until Q11, so R2 stays queued Amber | low (0.3) | 2027-06-11 | open | RUN-2026-12-21-14, after the money and legal and risk lens returns on F7; replaces the register row of 2026-12-21 that counted 37 risks and 6 high impact with no control; not yet graded; read on the check date, 30 days after the pilot starts at the latest: which ratings moved, and whether R2, R20 to R25 and R38 to R40 were covered or accepted by a person |
```

### R13-16. Track record: R38, the balance on a departure closed by a leaving

File: `record/track-record.md` · From: risk-register step 8, one row per high-impact risk with no control; R13-2

New: high impact, no control, queued Amber. Confidence and review date as R38's row: medium (0.5), 2027-02-26. Goes with R13-2. Appended at the end, after the row for RISK-001 R25. No count changes: the record carries no labels.

Before:

```text
| 2026-12-21 | risk-register | RISK-001 R25 | High impact, no control: rule 15 runs only when a guide is named, so a trip's activity edited after naming is never checked against the named guide; queued Amber for Sam Rivera | low (0.35) | 2027-03-05 | open | RUN-2026-12-21-14, from the safety lens return, S5; read with the engineering estimate (Q3) or the grill's answer; the control proposed rests on grill session 4 (GS4-8) |
```

After:

```text
| 2026-12-21 | risk-register | RISK-001 R25 | High impact, no control: rule 15 runs only when a guide is named, so a trip's activity edited after naming is never checked against the named guide; queued Amber for Sam Rivera | low (0.35) | 2027-03-05 | open | RUN-2026-12-21-14, from the safety lens return, S5; read with the engineering estimate (Q3) or the grill's answer; the control proposed rests on grill session 4 (GS4-8) |
| 2026-12-21 | risk-register | RISK-001 R38 | High impact, no control: a booking made before a guide left has its balance charged on its date on a departure rule 11 has closed, whether or not another guide is named, so Waypoint takes the rest of the fare for a departure with no guide; queued Amber for Sam Rivera | medium (0.5) | 2027-02-26 | open | RUN-2026-12-21-14, from the money and legal and risk lens returns on F7, M1 and L1; read with DEC-014's count of how long each departure stayed closed and finance's answer on where the balance sits; the control proposed rests on grill session 4 (GS4-11) |
```

### R13-17. Track record: R39, a booked traveller not told the guide has left

File: `record/track-record.md` · From: risk-register step 8, one row per high-impact risk with no control; R13-3

New: high impact, no control, queued Amber. Confidence and review date as R39's row: medium (0.6), 2027-02-26. Goes with R13-3. Appended at the end, after the row for RISK-001 R25. No count changes: the record carries no labels.

Before:

```text
| 2026-12-21 | risk-register | RISK-001 R25 | High impact, no control: rule 15 runs only when a guide is named, so a trip's activity edited after naming is never checked against the named guide; queued Amber for Sam Rivera | low (0.35) | 2027-03-05 | open | RUN-2026-12-21-14, from the safety lens return, S5; read with the engineering estimate (Q3) or the grill's answer; the control proposed rests on grill session 4 (GS4-8) |
```

After:

```text
| 2026-12-21 | risk-register | RISK-001 R25 | High impact, no control: rule 15 runs only when a guide is named, so a trip's activity edited after naming is never checked against the named guide; queued Amber for Sam Rivera | low (0.35) | 2027-03-05 | open | RUN-2026-12-21-14, from the safety lens return, S5; read with the engineering estimate (Q3) or the grill's answer; the control proposed rests on grill session 4 (GS4-8) |
| 2026-12-21 | risk-register | RISK-001 R39 | High impact, no control: when rule 11 closes a departure with bookings, nobody tells a booked traveller that the guide they chose has left, so the traveller is charged the balance and can pass the cancellation policy's refund points without knowing; queued Amber for Sam Rivera | medium (0.6) | 2027-02-26 | open | RUN-2026-12-21-14, from the legal and risk lens return on F7, L2; read with the adviser's answer (Q2, as GS4-4 widens it); the control proposed rests on grill session 4 (GS4-12, GS4-15) |
```

### R13-18. Track record: R40, no refund rule for a departure with no guide

File: `record/track-record.md` · From: risk-register step 8, one row per high-impact risk with no control; R13-4

New: high impact, no control, queued Amber. Confidence and review date as R40's row: low (0.4), 2027-02-26. Goes with R13-4. Appended at the end, after the row for RISK-001 R25. No count changes: the record carries no labels.

Before:

```text
| 2026-12-21 | risk-register | RISK-001 R25 | High impact, no control: rule 15 runs only when a guide is named, so a trip's activity edited after naming is never checked against the named guide; queued Amber for Sam Rivera | low (0.35) | 2027-03-05 | open | RUN-2026-12-21-14, from the safety lens return, S5; read with the engineering estimate (Q3) or the grill's answer; the control proposed rests on grill session 4 (GS4-8) |
```

After:

```text
| 2026-12-21 | risk-register | RISK-001 R25 | High impact, no control: rule 15 runs only when a guide is named, so a trip's activity edited after naming is never checked against the named guide; queued Amber for Sam Rivera | low (0.35) | 2027-03-05 | open | RUN-2026-12-21-14, from the safety lens return, S5; read with the engineering estimate (Q3) or the grill's answer; the control proposed rests on grill session 4 (GS4-8) |
| 2026-12-21 | risk-register | RISK-001 R40 | High impact, no control: no rule says which refund a booking on a departure closed under rule 11 gets, so a traveller who cancels on hearing of the leaving can get nothing back under a strict cancellation policy; queued Amber for Sam Rivera | low (0.4) | 2027-02-26 | open | RUN-2026-12-21-14, from the money lens return on F7, M3; read with support's refund guidance; the control proposed rests on grill session 4 (GS4-13) |
```

### R13-19. Track record: the round 12 register row names the row that replaced its call

File: `record/track-record.md` · From: standards/output-contract.md, the track record line: a changed call gets a new row, and the earlier row's note names the run that replaced it

The register row applied in round 12 keeps its call, confidence, check date and outcome; only its note grows, as R12-11 did for the row of 2026-12-20. Goes with R13-15: if that is a no, this goes too. No count changes: the record carries no labels.

Before:

```text
| 2026-12-21 | risk-register | RISK-001 | PRD-001 carries 37 risks, 6 high impact with no control (R20 to R25), and R2's chosen control is not in place until Q11, so R2 stays queued Amber | low (0.3) | 2027-06-11 | open | RUN-2026-12-21-14, rework after the fail grade in RUN-2026-12-21-13; replaces the call of 2026-12-20 (RUN-2026-12-20-22), which counted 19 risks and 3 high impact with no control; R1 and R3 covered by controls Sam Rivera chose on 2026-12-21; not yet graded; read on the check date, 30 days after the pilot starts at the latest: which ratings moved, and whether R2 and R20 to R25 were covered or accepted by a person |
```

After:

```text
| 2026-12-21 | risk-register | RISK-001 | PRD-001 carries 37 risks, 6 high impact with no control (R20 to R25), and R2's chosen control is not in place until Q11, so R2 stays queued Amber | low (0.3) | 2027-06-11 | open | RUN-2026-12-21-14, rework after the fail grade in RUN-2026-12-21-13; replaces the call of 2026-12-20 (RUN-2026-12-20-22), which counted 19 risks and 3 high impact with no control; R1 and R3 covered by controls Sam Rivera chose on 2026-12-21; not yet graded; read on the check date, 30 days after the pilot starts at the latest: which ratings moved, and whether R2 and R20 to R25 were covered or accepted by a person; call replaced in RUN-2026-12-21-14, after the F7 lens returns, by the row counting 41 risks |
```
