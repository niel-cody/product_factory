---
id: RUN-2026-12-21-11-drafts
type: run
title: Grill drafts, R7-1 to R7-41 and R9-1 to R10-2
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, CTX-003, DEC-008, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, RISK-001, MOD-001, STORY-019]
sources: [factory/runs/RUN-2026-12-21-8/grader.md, factory/runs/RUN-2026-12-21-9/grader.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-021-qualification-check-on-naming.md, decisions/DEC-022-feed-link-kept-secret.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-026-zone-less-times-shown-to-the-guide.md, decisions/DEC-027-start-and-end-keep-their-form.md, decisions/DEC-028-keep-open-kept-and-office-told.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-030-count-every-late-checkout.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-008-tentative-and-all-day-times-close.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, context/glossary.md, prds/PRD-001-grill.md, factory/runs/RUN-2026-12-20-25/outputs.md, factory/runs/RUN-2026-12-21-11/sam-review-2.md, factory/runs/RUN-2026-12-21-11/sam-round-8.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md]
updated: 2026-12-21
graded: none
light: amber
---

# Grill drafts, R7-1 to R7-41 and R9-1 to R10-2

Every finding of the two grades, RUN-2026-12-21-8 (DEC-021 to DEC-032) and RUN-2026-12-21-9 (PRD-001, the grill record, the glossary and DEC-020), drafted as an item, then every fault the sweep found in the same classes, each said to come from the sweep. Nothing here is applied: you approved every text these items change, so each waits for your yes, item by item. A yes covers only the text shown.

Each item names its file, where it came from, a note, and its full before and after. Where an item makes more than one edit, each is shown as (a), (b) and on. "No count changes" means no label is added, removed or changed, so the file's evidence share stays as it is.

### R7-1. PRD-001 D21, Who and when: the hand-close assumption labelled

File: `prds/PRD-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-9, finding 1 (major)

The last sentence is an assumption about the product, after the line's one label, which belongs to Sam Rivera's quote. It gains `[A]`, as the grill record already carries it. The sentence before it restates rule 11, so it points to rule 11. Evidence: 78 cited, 78 inferred, 11 assumed, still 0.47.

Before:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 2, G21, knock-on effects, rules 4 and 11: "The guide tells the traveller; that's their relationship, not ours." [E: Sam Rivera, 2026-12-21] After a guide's leaving, the held seat shows on the office's list. A hold on a departure closed by hand was not asked about; it is assumed to follow today's behaviour.
```

After:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 2, G21, knock-on effects, rules 4 and 11: "The guide tells the traveller; that's their relationship, not ours." [E: Sam Rivera, 2026-12-21] After a guide's leaving, the held seat shows on the office's list (rule 11). A hold on a departure closed by hand was not asked about; it is assumed to follow today's behaviour. [A]
```

### R7-2. PRD-001 D23, heading: "that worked"

File: `prds/PRD-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-9, finding 2

Scope (Show the read's state) and DEC-026 say "whose last read that worked"; the heading dropped the condition, which matters when the next read fails (your R2-15).

Before:

```text
**PRD-001 D23 · A feed whose last read held busy times with no time zone says they are read in each departure's local time; D17 stands.**
```

After:

```text
**PRD-001 D23 · A feed whose last read that worked held busy times with no time zone says they are read in each departure's local time; D17 stands.**
```

### R7-3. PRD-001 D25, Why: "usually" dropped, reasoning given

File: `prds/PRD-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-9, finding 3

"Usually" stood for a frequency no file gives. The line now gives its reasoning from RISK-001 R14, which says an office can miss a shared departure, and stays `[I]`. No count changes.

Before:

```text
Why: an office that sets "keep open" on a closed departure has usually found a shared departure it missed, so refusing it loses what it meant, and keeping it silently stores a choice the office was not told about. [I]
```

After:

```text
Why: an office that sets "keep open" on a closed departure may have found a shared departure it missed, as RISK-001 R14 says an office can, so refusing it loses what it meant, and keeping it silently stores a choice the office was not told about. [I]
```

### R7-4. PRD-001 D7, Why: "often" becomes "can be"

File: `prds/PRD-001-guide-calendar-sync.md` · From: the sweep, class "usually" or similar without backing (session 1 text)

"Often" stands for a frequency no file gives; DEC-008's own Confidence says "no file says how often a guide's tentative times firm up". The reason holds on "can be", since a wrong open costs a cancelled traveller. DEC-008 carries the same line (R7-29). No count changes.

Before:

```text
Why: a tentative time is often a seat held elsewhere, and a wrong open costs a cancelled traveller (PRD-001 D3). [I] Times that only touch leave no gap, and travel is the guide's to block (PRD-001 D1). [I]
```

After:

```text
Why: a tentative time can be a seat held elsewhere, and a wrong open costs a cancelled traveller (PRD-001 D3). [I] Times that only touch leave no gap, and travel is the guide's to block (PRD-001 D1). [I]
```

### R7-5. PRD-001 D20, heading: the four edits rule 2 names

File: `prds/PRD-001-guide-calendar-sync.md` · From: the sweep, class heading against its rule's words

Rule 2 judges overlap again when "a departure's date, start time, length or meeting point is edited"; the heading said any edit. DEC-023's title stays a short name; its Decision names the four.

Before:

```text
**PRD-001 D20 · When a departure is edited, overlap is judged again at once against the busy times already held, to close it or to lift a close.**
```

After:

```text
**PRD-001 D20 · When a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it or to lift a close.**
```

### R7-6. PRD-001 Q3: asks what judging on an edit costs and what a link opens

File: `prds/PRD-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-8, finding 4; and the sweep, class check date against a source that can show its case

DEC-023's check date reads the estimate "for what judging overlap on an edit costs", which Q3 did not ask. The grill record's assumption on the feed link and RISK-001 R1's confidence name Q3 as a test of what a link opens, which Q3 did not ask either. Q3 now asks both, as D23 had Q3 count zone-less feeds. Its owner, date and confidence stay.

Before:

```text
| Q3 | How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, how many feeds carry busy times with no time zone (PRD-001 D23), and what do the read and its support load cost? | Order 3, the Build stage, the broken feed line in Scope, the tentative row in Goals and success metrics; the zone line in Show the read's state, whose per-feed zone setting comes back to Sam Rivera if zone-less times are common (PRD-001 D23) | Sam Rivera, through the engineering lead's estimate (DEC-002-C8) | 2027-03-05, a week after the reach line (PRD-001 D8) | medium (0.5): no estimate exists; the spike settles it |
```

After:

```text
| Q3 | How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, how many feeds carry busy times with no time zone (PRD-001 D23), what a feed's link opens to whoever holds it (PRD-001 D19), and what do the read, judging overlap again when a departure is edited (PRD-001 D20), and the read's support load cost? | Order 3, the Build stage, the broken feed line in Scope, the tentative row in Goals and success metrics; the zone line in Show the read's state, whose per-feed zone setting comes back to Sam Rivera if zone-less times are common (PRD-001 D23) | Sam Rivera, through the engineering lead's estimate (DEC-002-C8) | 2027-03-05, a week after the reach line (PRD-001 D8) | medium (0.5): no estimate exists; the spike settles it |
```

### R7-7. PRD-001 change log: six new lines at the top

File: `prds/PRD-001-guide-calendar-sync.md` · From: the sweep, class changed file without a change log line

One line for each of R7-1 to R7-6, newest first. A line whose item you answer No or Change on is dropped or changed to match.

Before:

```text
## Change log

- 2026-12-21 · Decisions D28: its assumption about booking records cites Q12, which asks it. Sam Rivera's second review, RUN-2026-12-20-25.
```

After:

```text
## Change log

- 2026-12-21 · Open questions, Q3: asks what a feed's link opens to whoever holds it (D19) and what judging overlap again on an edit costs (D20), so DEC-023's check date and RISK-001 R1 read a question that asks their case. RUN-2026-12-21-11, after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9.
- 2026-12-21 · Decisions D20, heading: names the four edits rule 2 names. RUN-2026-12-21-11, from the sweep.
- 2026-12-21 · Decisions D7, Why: "often" becomes "can be", as no file counts it. RUN-2026-12-21-11, from the sweep.
- 2026-12-21 · Decisions D25, Why: "usually" dropped; the reasoning cites RISK-001 R14. RUN-2026-12-21-11, after the grade in RUN-2026-12-21-9.
- 2026-12-21 · Decisions D23, heading: "whose last read that worked", as Scope and DEC-026 say. RUN-2026-12-21-11, after the grade in RUN-2026-12-21-9.
- 2026-12-21 · Decisions D21: the assumption about a hold on a departure closed by hand is labelled `[A]`, and the held seat after a leaving points to rule 11. RUN-2026-12-21-11, after the grade in RUN-2026-12-21-9.
- 2026-12-21 · Decisions D28: its assumption about booking records cites Q12, which asks it. Sam Rivera's second review, RUN-2026-12-20-25.
```

### R7-8. DEC-021, Decision: "Carried in", and the change log line

File: `decisions/DEC-021-qualification-check-on-naming.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes; "a new" goes, as the rule and row now stand. The change log line records this item.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G18, safety. To be carried in PRD-001 D18, a new rule 15, row 9 of who may change it, Risks (Safety) and Q11, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G18, safety. Carried in PRD-001 D18, rule 15, row 9 of who may change it, Risks (Safety) and Q11.
```

Before (b):

```text
## Change log

- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G18, as a root decision of PRD-001 (D18). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G18, as a root decision of PRD-001 (D18). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

### R7-9. DEC-022, Decision: "Carried in", and the change log line

File: `decisions/DEC-022-feed-link-kept-secret.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes; "a new" goes, as the rule and row now stand. The change log line records this item and the other items on this file below it; a line part whose item you answer No or Change on is dropped or changed to match.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G19, personal data. Deleting the link with the feed follows from PRD-001 rule 7, found in the lens walk. To be carried in PRD-001 D19, a new rule 16, Scope (Connect a feed), a new last row of who may change it and Risks (Personal data), once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G19, personal data. Deleting the link with the feed follows from PRD-001 rule 7, found in the lens walk. Carried in PRD-001 D19, rule 16, Scope (Connect a feed), the last row of who may change it and Risks (Personal data).
```

Before (b):

```text
## Change log

- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G19, as a root decision of PRD-001 (D19). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Check date names the adviser's review of every touch point in PRD-001's Risks, which names the feed's link (R7-10).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G19, as a root decision of PRD-001 (D19). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

### R7-10. DEC-022, Check date: the adviser's review that names the link

File: `decisions/DEC-022-feed-link-kept-secret.md` · From: the sweep, class check date against a source that can show its case

Q2 asks about busy times, tentative marks, the counts and the mark; it does not name the stored link. The adviser's review in PRD-001's register row covers "every touch point above", and the Personal data touch point names the feed link (rule 16). The date stays.

Before:

```text
| Check date | 2027-02-26: the data protection adviser's answer (PRD-001 Q2), read for what it asks of a stored feed link. |
```

After:

```text
| Check date | 2027-02-26: the data protection adviser's review of every touch point in PRD-001's Risks (the register row; Q2), Personal data among them, which names the feed's link, read for what it asks of a stored feed link. |
```

### R7-11. DEC-023, Decision: "Carried in", and the change log line

File: `decisions/DEC-023-overlap-judged-again-on-edit.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G20, states and timing. To be carried in PRD-001 D20 and rule 2, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G20, states and timing. Carried in PRD-001 D20 and rule 2.
```

Before (b):

```text
## Change log

- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G20, as a root decision of PRD-001 (D20). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Check date stands, now that PRD-001 Q3 asks what judging overlap on an edit costs (R7-6).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G20, as a root decision of PRD-001 (D20). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

### R7-12. DEC-024, Decision: "Carried in", and the change log line

File: `decisions/DEC-024-held-seat-refused-at-close.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G21, knock-on effects. To be carried in PRD-001 D21, rules 4 and 11 and Scope (Tell the guide of a clash), once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G21, knock-on effects. Carried in PRD-001 D21, rules 4 and 11 and Scope (Tell the guide of a clash).
```

Before (b):

```text
## Change log

- 2026-12-21: Check date: what is read changes from support's record of double-bookings, which cannot show a refused held seat, to Sam Rivera asking the pilot guides and offices at the week-six read, as Sam Rivera noted in the review in RUN-2026-12-20-25. The date stays.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: Check date: what is read changes from support's record of double-bookings, which cannot show a refused held seat, to Sam Rivera asking the pilot guides and offices at the week-six read, as Sam Rivera noted in the review in RUN-2026-12-20-25. The date stays.
```

### R7-13. DEC-025, Decision: "Carried in", and the change log line

File: `decisions/DEC-025-checkout-completes-at-a-leaving.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item and the other items on this file below it; a line part whose item you answer No or Change on is dropped or changed to match.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G22, states and timing. To be carried in PRD-001 D22 and rule 11, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G22, states and timing. Carried in PRD-001 D22 and rule 11.
```

Before (b):

```text
## Change log

- 2026-12-21: Check date: the assumption about booking records cites PRD-001 Q12, which asks it, as Sam Rivera decided in the second review in RUN-2026-12-20-25.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it (R7-14).
- 2026-12-21: Check date: the assumption about booking records cites PRD-001 Q12, which asks it, as Sam Rivera decided in the second review in RUN-2026-12-20-25.
```

### R7-14. DEC-025, Confidence: what would move it

File: `decisions/DEC-025-checkout-completes-at-a-leaving.md` · From: grade RUN-2026-12-21-8, finding 5

The cell named the part that caps it but nothing that would change it. It adds DEC-014's own mover and the week-six count the check date reads. No count changes.

Before:

```text
| Confidence | Low (0.4), no higher than DEC-014 (0.4), the leaving close it applies to; DEC-007's own reason holds at 0.6. [I] |
```

After:

```text
| Confidence | Low (0.4), no higher than DEC-014 (0.4), the leaving close it applies to; DEC-007's own reason holds at 0.6. How long pilot offices take to name another guide, and the week-six count of checkouts completed after a leaving, would raise or lower it. [I] |
```

### R7-15. DEC-026, Decision: "Carried in", and the change log line

File: `decisions/DEC-026-zone-less-times-shown-to-the-guide.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G23, edges. To be carried in PRD-001 D23, Scope (Show the read's state) and Q3, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G23, edges. Carried in PRD-001 D23, Scope (Show the read's state) and Q3.
```

Before (b):

```text
## Change log

- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G23, as a root decision of PRD-001 (D23). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G23, as a root decision of PRD-001 (D23). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

### R7-16. DEC-027, Decision: "Carried in", and the change log line

File: `decisions/DEC-027-start-and-end-keep-their-form.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item and the other items on this file below it; a line part whose item you answer No or Change on is dropped or changed to match.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G24, edges. To be carried in PRD-001 D24 and rule 1, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G24, edges. Carried in PRD-001 D24 and rule 1.
```

Before (b):

```text
## Change log

- 2026-12-21: Decision's last sentence and option B's What it means cell add that rule 1's first sentence stays word for word, in Sam Rivera's words from the review in RUN-2026-12-20-25: option B was chosen in full.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it, and the Check date names the adviser's review of rule 1's form (R7-17).
- 2026-12-21: Decision's last sentence and option B's What it means cell add that rule 1's first sentence stays word for word, in Sam Rivera's words from the review in RUN-2026-12-20-25: option B was chosen in full.
```

### R7-17. DEC-027, Confidence and Check date

File: `decisions/DEC-027-start-and-end-keep-their-form.md` · From: the sweep, classes confidence with no word on what would change it, and check date against a source that can show its case

The Confidence named no mover. The Check date read Q2 "for whether a time zone counts as a location", which Q2 does not ask; the adviser's review in the register row reads the Rules stage, "lawful in the shape this PRD scopes", and rule 1's second sentence is that shape. The date stays. No count changes.

Before (a):

```text
| Confidence | Medium (0.5), no higher than DEC-012 and DEC-019 (each 0.5), which need the form, or Q2 (0.5). [I] |
```

After (a):

```text
| Confidence | Medium (0.5), no higher than DEC-012 and DEC-019 (each 0.5), which need the form, or Q2 (0.5). The adviser's answer (Q2) would raise or lower it. [I] |
```

Before (b):

```text
| Check date | 2027-02-26: the data protection adviser's answer (PRD-001 Q2), read for whether a time zone counts as a location. |
```

After (b):

```text
| Check date | 2027-02-26: the data protection adviser's review of the shape PRD-001 scopes (the register row and the Rules stage; Q2), read for whether rule 1's second sentence, the form each start and end is kept in, holds anything the law reads as a location. |
```

### R7-18. DEC-028, Decision: "Carried in", and the change log line

File: `decisions/DEC-028-keep-open-kept-and-office-told.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item and the other items on this file below it; a line part whose item you answer No or Change on is dropped or changed to match.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G25, who and where. To be carried in PRD-001 D25, rule 3 and row 3 of who may change it, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G25, who and where. Carried in PRD-001 D25, rule 3 and row 3 of who may change it.
```

Before (b):

```text
## Change log

- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G25, as a root decision of PRD-001 (D25). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Check date reads what each pilot office says at the week-six read, since a closed departure takes no booking and support's record holds double-bookings only (R7-19); Context's line on a missed shared departure drops "usually" and gives RISK-001 R14 as its reasoning (R7-20).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G25, as a root decision of PRD-001 (D25). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

### R7-19. DEC-028, Check date: a source that can show the case

File: `decisions/DEC-028-keep-open-kept-and-office-told.md` · From: grade RUN-2026-12-21-8, finding 2 (major)

Support's record holds double-bookings only, and a departure closed by a busy time takes no booking, so the record cannot show it. The check now asks each pilot office at the week-six read, as DEC-024 asks the guides and offices. It also reads the case the Confidence names. The date stays.

Before:

```text
| Check date | 2027-06-30: support's record of every pilot double-booking (DEC-002-C9), read for shared departures closed by a busy time after the office set them to keep open. |
```

After:

```text
| Check date | 2027-06-30: Sam Rivera asks each pilot outfitter's office, at the week-six read, whether it set "keep open" on a departure a busy time had closed, whether the choice then applied from the next busy time as it was told, and whether it had expected the choice to change nothing. Support's record of pilot double-bookings (DEC-002-C9) holds double-bookings only, and a closed departure takes no booking, so it cannot show the case. |
```

### R7-20. DEC-028, Context: "usually" dropped, reasoning given

File: `decisions/DEC-028-keep-open-kept-and-office-told.md` · From: grade RUN-2026-12-21-8, finding 6

As R7-3 for PRD-001 D25: the line gives RISK-001 R14 as its reasoning and stays `[I]`. The evidence share stays 0.36.

Before:

```text
- An office that sets "keep open" on a closed departure has usually found a shared departure it missed. [I]
```

After:

```text
- RISK-001 R14 says an office can miss a shared departure, so an office that sets "keep open" on a closed departure may have found one it missed. [I]
```

### R7-21. DEC-029, Decision: "Carried in", and the change log line

File: `decisions/DEC-029-count-a-departure-once.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item and the other items on this file below it; a line part whose item you answer No or Change on is dropped or changed to match.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G26, edges, overruling the recommended answer. The answer raised G30 to G32, settled in `decisions/DEC-031-moved-time-starts-no-new-closure.md` and `decisions/DEC-032-one-mark-on-each-closure.md`. To be carried in PRD-001 D26 and rule 14, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G26, edges, overruling the recommended answer. The answer raised G30 to G32, settled in `decisions/DEC-031-moved-time-starts-no-new-closure.md` and `decisions/DEC-032-one-mark-on-each-closure.md`. Carried in PRD-001 D26 and rule 14.
```

Before (b):

```text
## Change log

- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G26, as a root decision of PRD-001 (D26). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it (R7-22).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G26, as a root decision of PRD-001 (D26). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

### R7-22. DEC-029, Confidence: what would move it

File: `decisions/DEC-029-count-a-departure-once.md` · From: grade RUN-2026-12-21-8, finding 5

The pilot's two counts at week six, which the check date reads. No count changes.

Before:

```text
| Confidence | Medium (0.5), no higher than DEC-008 (0.5), whose trigger is read on it. [I] |
```

After:

```text
| Confidence | Medium (0.5), no higher than DEC-008 (0.5), whose trigger is read on it. The two pilot counts at week six would raise or lower it. [I] |
```

### R7-23. DEC-030, Decision: "Carried in", and the change log line

File: `decisions/DEC-030-count-every-late-checkout.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item and the other items on this file below it; a line part whose item you answer No or Change on is dropped or changed to match.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G28, words and measure. To be carried in PRD-001 D28, Dependencies and the glossary, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G28, words and measure. Carried in PRD-001 D28, Dependencies and the glossary.
```

Before (b):

```text
## Change log

- 2026-12-21: Trade-off: the assumption about booking records cites PRD-001 Q12, which asks it, as Sam Rivera decided in the second review in RUN-2026-12-20-25.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence and status line go to low (0.4), no higher than PRD-001 Q12 and DEC-024 (R7-24).
- 2026-12-21: Trade-off: the assumption about booking records cites PRD-001 Q12, which asks it, as Sam Rivera decided in the second review in RUN-2026-12-20-25.
```

### R7-24. DEC-030, Confidence: low (0.4), no higher than Q12 and DEC-024

File: `decisions/DEC-030-count-every-late-checkout.md` · From: grade RUN-2026-12-21-8, finding 1 (major)

Its Trade-off rests on PRD-001 Q12 (0.4), and its Decision carries DEC-024's held-seat clash (0.4); medium (0.5) sat above both. DEC-025, on the same kind of assumption, is 0.4. The status line follows. The track record row waiting in item 68 follows too (R7-36). No count changes.

Before (a):

```text
Status: held · confidence medium (0.5) · check date 2027-06-30
```

After (a):

```text
Status: held · confidence low (0.4) · check date 2027-06-30
```

Before (b):

```text
| Confidence | Medium (0.5), no higher than DEC-007 (0.6) and lowered for the assumption about booking records. [I] |
```

After (b):

```text
| Confidence | Low (0.4), no higher than PRD-001 Q12 (0.4), which asks the booking records assumption it rests on, or DEC-024 (0.4), whose held-seat clash its Decision carries; DEC-007's own reason holds at 0.6. Q12's answer by 2027-02-26 would raise it, or, if the records must be built first, leave it until they are. [I] |
```

### R7-25. DEC-031, Decision: "Carried in", and the change log line

File: `decisions/DEC-031-moved-time-starts-no-new-closure.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item and the other items on this file below it; a line part whose item you answer No or Change on is dropped or changed to match.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G30, states and timing, after the G26 answer (`decisions/DEC-029-count-a-departure-once.md`) clashed with call 28. To be carried in PRD-001 D30, rule 14 and a note on call 28's row in DEC-020, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G30, states and timing, after the G26 answer (`decisions/DEC-029-count-a-departure-once.md`) clashed with call 28. Carried in PRD-001 D30, rule 14 and a note on call 28's row in DEC-020.
```

Before (b):

```text
## Change log

- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G30, as a root decision of PRD-001 (D30). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it (R7-26).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G30, as a root decision of PRD-001 (D30). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

### R7-26. DEC-031, Confidence: what would move it

File: `decisions/DEC-031-moved-time-starts-no-new-closure.md` · From: grade RUN-2026-12-21-8, finding 5

As DEC-029. No count changes.

Before:

```text
| Confidence | Medium (0.5), no higher than DEC-029 (0.5), on which it rests, or DEC-020 (0.5), which it narrows. [I] |
```

After:

```text
| Confidence | Medium (0.5), no higher than DEC-029 (0.5), on which it rests, or DEC-020 (0.5), which it narrows. The two pilot counts at week six would raise or lower it. [I] |
```

### R7-27. DEC-032, Decision: "Carried in", and the change log line

File: `decisions/DEC-032-one-mark-on-each-closure.md` · From: grade RUN-2026-12-21-8, finding 3

PRD-001 carries every place named, on Sam Rivera's yes. The change log line records this item and the other items on this file below it; a line part whose item you answer No or Change on is dropped or changed to match.

Before (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G31, states and timing, after the G26 answer (`decisions/DEC-029-count-a-departure-once.md`) left the second count without a meaning. To be carried in PRD-001 D31, rules 1 and 14, Scope (Read busy and free times only), the Goals note on the tentative row, Risks (Personal data) and Q2, once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`.
```

After (a):

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G31, states and timing, after the G26 answer (`decisions/DEC-029-count-a-departure-once.md`) left the second count without a meaning. Carried in PRD-001 D31, rules 1 and 14, Scope (Read busy and free times only), the Goals note on the tentative row, Risks (Personal data) and Q2.
```

Before (b):

```text
## Change log

- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G31 and G32, as a root decision of PRD-001 (D31). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

After (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it (R7-28).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G31 and G32, as a root decision of PRD-001 (D31). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
```

### R7-28. DEC-032, Confidence: what would move it

File: `decisions/DEC-032-one-mark-on-each-closure.md` · From: the sweep, class confidence with no word on what would change it

The two things its check date reads. No count changes.

Before:

```text
| Confidence | Medium (0.5), no higher than DEC-029 (0.5), DEC-008 (0.5) or Q2 (0.5). [I] |
```

After:

```text
| Confidence | Medium (0.5), no higher than DEC-029 (0.5), DEC-008 (0.5) or Q2 (0.5). The adviser's answer on the mark (Q2), then the two pilot counts at week six, would raise or lower it. [I] |
```

### R7-29. DEC-008, Context: "often" becomes "can be"; graded none

File: `decisions/DEC-008-tentative-and-all-day-times-close.md` · From: the sweep, class "usually" or similar without backing (session 1 text)

The twin of R7-4. DEC-008 is graded pass, so the change sets it to graded none and amber until it is graded again; PRD-001 already waits on its own grade, so no new gate fails. No count changes.

Before (a):

```text
updated: 2026-12-20
graded: pass
light: green
```

After (a):

```text
updated: 2026-12-21
graded: none
light: amber
```

Before (b):

```text
- A tentative time is often a seat held elsewhere, and a wrong open costs a cancelled traveller (PRD-001 D3). [I]
```

After (b):

```text
- A tentative time can be a seat held elsewhere, and a wrong open costs a cancelled traveller (PRD-001 D3). [I]
```

Before (c):

```text
## Change log

- 2026-12-20: Check date line: the pilot row's name follows PRD-001's tentative row, which now reads "as a share of all closures made by busy times among pilot guides" (RUN-2026-12-20-14, change M). Shown before and after as R, Sam Rivera answered: "Yes to P, Q and R exactly as drafted." RUN-2026-12-20-14.
```

After (c):

```text
## Change log

- 2026-12-21: Context: "often" becomes "can be", as no file counts how often a tentative time is a seat held elsewhere, found in the sweep after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9; on Sam Rivera's yes in RUN-2026-12-21-11. Graded none until it is graded again.
- 2026-12-20: Check date line: the pilot row's name follows PRD-001's tentative row, which now reads "as a share of all closures made by busy times among pilot guides" (RUN-2026-12-20-14, change M). Shown before and after as R, Sam Rivera answered: "Yes to P, Q and R exactly as drafted." RUN-2026-12-20-14.
```

### R7-30. RISK-001 R9: names the mark on each closure

File: `prds/RISK-001-guide-calendar-sync.md` · From: grade RUN-2026-12-21-9, its note on R9; the sweep confirms it

PRD-001 Q2, the register row and Risks (Regulation) name the mark on each closure wherever they name the counts (R2-5 to R2-9); R9, the regulation risk, still named only "tentative marks and counts". No label changes.

Before:

```text
| R9 | Waypoint holds busy times, tentative marks and counts for each pilot guide with no word yet on what the law asks | F3, F9, F16; Rules 1 and 14; Q2 | Medium [A]: no adviser has been asked, so whether the scope meets the law is not known | High [I]: a regulatory breach, which could stop the pilot, possibly under more than one country's rules; the trips in support's November export run in North Wales, Scotland, the Lake District, Chamonix and Norway [E: signals/2026-11-24-support-thread-export.md] | No pilot starts until the adviser's answer is written in (Order 4; PRD-001 Risks; DEC-002-C7) | Keep the gate, and have the answer in before build as PRD-001 asks, by 2027-02-26; the adviser's fee | Sam Rivera | 2027-02-26 | medium (0.5): the adviser's answer settles it |
```

After:

```text
| R9 | Waypoint holds busy times, tentative marks, counts for each pilot guide and one mark on each closure while it lasts (PRD-001 rule 14, D31), with no word yet on what the law asks | F3, F9, F16; Rules 1 and 14; Q2 | Medium [A]: no adviser has been asked, so whether the scope meets the law is not known | High [I]: a regulatory breach, which could stop the pilot, possibly under more than one country's rules; the trips in support's November export run in North Wales, Scotland, the Lake District, Chamonix and Norway [E: signals/2026-11-24-support-thread-export.md] | No pilot starts until the adviser's answer is written in (Order 4; PRD-001 Risks; DEC-002-C7) | Keep the gate, and have the answer in before build as PRD-001 asks, by 2027-02-26; the adviser's fee | Sam Rivera | 2027-02-26 | medium (0.5): the adviser's answer settles it |
```

### R7-31. RISK-001 R1: review on the date of the estimate it reads

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, class check date against a source that can show its case

R1's confidence says "the engineering estimate (Q3) and the adviser (Q2) would settle what a link carries and how it must be kept", but its review fell on 2027-02-26, before Q3 is due on 2027-03-05. It moves to 2027-03-05, when both are in. R7-6 has Q3 ask what a link opens.

Before:

```text
| R1 | The feed link a guide pastes is kept so the feed can be read again, and no rule or row in PRD-001 says who may see it or how it is kept; anyone who reaches it can open the guide's whole calendar, other clients' names included | F4; Scope, Connect a feed; who may change it, rows 1 and 2 | Low [I]: needs someone to reach the stored link and use it on purpose | High [A]: that a feed link opens titles and attendees to whoever holds it is assumed; no file in the workspace shows what a link carries | PRD-001 rule 16 and who may change it, last row (D19, `decisions/DEC-022-feed-link-kept-secret.md`): the link is stored encrypted, shown to the guide, the office and support only as the site it points to once saved, never written to a log, and deleted with the feed | Taken as proposed, with deletion on removal added; nothing further proposed | Sam Rivera | 2027-02-26 | low (0.35): the impact rests on an assumption; the engineering estimate (Q3) and the adviser (Q2) would settle what a link carries and how it must be kept |
```

After:

```text
| R1 | The feed link a guide pastes is kept so the feed can be read again, and no rule or row in PRD-001 says who may see it or how it is kept; anyone who reaches it can open the guide's whole calendar, other clients' names included | F4; Scope, Connect a feed; who may change it, rows 1 and 2 | Low [I]: needs someone to reach the stored link and use it on purpose | High [A]: that a feed link opens titles and attendees to whoever holds it is assumed; no file in the workspace shows what a link carries | PRD-001 rule 16 and who may change it, last row (D19, `decisions/DEC-022-feed-link-kept-secret.md`): the link is stored encrypted, shown to the guide, the office and support only as the site it points to once saved, never written to a log, and deleted with the feed | Taken as proposed, with deletion on removal added; nothing further proposed | Sam Rivera | 2027-03-05 | low (0.35): the impact rests on an assumption; the engineering estimate (Q3) and the adviser (Q2) would settle what a link carries and how it must be kept |
```

### R7-32. RISK-001 R2: review on the date of the pilot read it names

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, class check date against a source that can show its case

R2's confidence says "how often offices reassign, read in the pilot, would move it", but its review fell on 2027-02-26, before the pilot starts. It moves to 2027-06-30, the week-six read. Q11, on which the control waits, keeps its own date in the summary line above the register (by 2027-05-12), and D18 comes back to you if the records do not hold the activities.

Before:

```text
| R2 | A guide leaves an outfitter account, their departures close until the office names another guide, and the reminder after two working days presses the office to name someone; nothing checks that the new guide holds the award for that trip's activity, so a departure can run with a guide not qualified for it | F8; PRD-001 D15; Rule 11 | Low [I]: needs an office to name, on its own account, a guide without the award for that activity | High [I]: travellers led on terrain such as a glacier by a guide without the award for it could be hurt, and a qualification is what lets a guide lead a given activity [E: context/glossary.md] | PRD-001 rule 15 and who may change it, row 9 (D18, `decisions/DEC-021-qualification-check-on-naming.md`): on an outfitter account a guide whose qualification does not cover the trip's activity cannot be named, and the mismatch is refused with the reason; not in place until Q11 shows the sign-up records hold which activities each qualification covers | Taken as proposed; if Q11 finds the records do not hold the activities, the check cannot run and Sam Rivera chooses again | Sam Rivera | 2027-02-26 | medium (0.5): some offices may guard it already, since one office manager keeps qualification records for all 11 of the outfitter's guides [E: signals/2026-11-18-guide-interviews.md]; how often offices reassign, read in the pilot, would move it |
```

After:

```text
| R2 | A guide leaves an outfitter account, their departures close until the office names another guide, and the reminder after two working days presses the office to name someone; nothing checks that the new guide holds the award for that trip's activity, so a departure can run with a guide not qualified for it | F8; PRD-001 D15; Rule 11 | Low [I]: needs an office to name, on its own account, a guide without the award for that activity | High [I]: travellers led on terrain such as a glacier by a guide without the award for it could be hurt, and a qualification is what lets a guide lead a given activity [E: context/glossary.md] | PRD-001 rule 15 and who may change it, row 9 (D18, `decisions/DEC-021-qualification-check-on-naming.md`): on an outfitter account a guide whose qualification does not cover the trip's activity cannot be named, and the mismatch is refused with the reason; not in place until Q11 shows the sign-up records hold which activities each qualification covers | Taken as proposed; if Q11 finds the records do not hold the activities, the check cannot run and Sam Rivera chooses again | Sam Rivera | 2027-06-30 | medium (0.5): some offices may guard it already, since one office manager keeps qualification records for all 11 of the outfitter's guides [E: signals/2026-11-18-guide-interviews.md]; how often offices reassign, read in the pilot, would move it |
```

### R7-33. RISK-001 change log: one new line at the top

File: `prds/RISK-001-guide-calendar-sync.md` · From: the sweep, class changed file without a change log line

Records R7-30, R7-31 and R7-32.

Before:

```text
## Change log

- 2026-12-21 · Grill session 2, RUN-2026-12-20-25: R1 to R3 each gain the control Sam Rivera chose (PRD-001 D19, D18 and D23); R2's control waits on Q11. Graded none until the fresh grade.
```

After:

```text
## Change log

- 2026-12-21 · RUN-2026-12-21-11, after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9, on Sam Rivera's yes: R9 names the mark on each closure, as PRD-001 Q2 and Risks do (D31); R1's review moves to 2027-03-05, the date of the engineering estimate (Q3) its confidence names; R2's review moves to 2027-06-30, the pilot read its confidence names.
- 2026-12-21 · Grill session 2, RUN-2026-12-20-25: R1 to R3 each gain the control Sam Rivera chose (PRD-001 D19, D18 and D23); R2's control waits on Q11. Graded none until the fresh grade.
```

### R7-34. MOD-001 INV-9: the part-read assumption labelled

File: `models/MOD-001-departure-availability.md` · From: the sweep, class assumption without `[A]`

INV-9's identity says "a part-read is assumed to count as a read that does not work, until Q3" with no label; the model's other assumptions carry `[A]`. Evidence 168 cited, 70 inferred, 6 assumed: 0.69, unchanged. The change log is oldest first, so the line goes at the bottom. MOD-001 goes back to the model station for INV-10 in any case.

Before (a):

```text
Identity: busy times held = busy times in the last good read (connected, read allowed, tied; a part-read is assumed to count as a read that does not work, until Q3); = 0 after removal, untie, a guide leaving, or before the office's list is seen.
```

After (a):

```text
Identity: busy times held = busy times in the last good read (connected, read allowed, tied; a part-read is assumed to count as a read that does not work, until Q3 [A]); = 0 after removal, untie, a guide leaving, or before the office's list is seen.
```

Before (b):

```text
- 2026-12-21 · R1 to R9 settled from PRD-001's grill session 2, RUN-2026-12-20-25, each citing its decision; INV-10 and its walk go back to this station under D26, D30 and D31, and are not rewritten here.
```

After (b):

```text
- 2026-12-21 · R1 to R9 settled from PRD-001's grill session 2, RUN-2026-12-20-25, each citing its decision; INV-10 and its walk go back to this station under D26, D30 and D31, and are not rewritten here.
- 2026-12-21 · INV-9's identity labels its part-read assumption `[A]`, found in the sweep after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9; on Sam Rivera's yes in RUN-2026-12-21-11. Evidence still 0.69.
```

### R7-35. Glossary: a change log, with session 2's changes

File: `context/glossary.md` · From: grade RUN-2026-12-21-9, finding 5

The Clash row, "clash" leaving Double-booking's heard words, and the Block row's second sense had no change log line; the glossary had no change log, where the other context files keep one, in the shape `context/segments.md` uses. Of the grader's two fixes this one puts the record where a reader of the glossary looks. No label changes.

Before:

```text
- Trailhaus uses "private departure" for group bookings [E: signals/2026-11-20-competitor-pricing.md]. We use the same term so that research and support read the same way [I].
```

After:

```text
- Trailhaus uses "private departure" for group bookings [E: signals/2026-11-20-competitor-pricing.md]. We use the same term so that research and support read the same way [I].

## Change log

Metadata, not claims: these lines carry no labels and do not count towards the evidence share.

- 2026-12-21: this change log added in RUN-2026-12-21-11, after the grade in RUN-2026-12-21-9 found session 2's changes had none; on Sam Rivera's yes.
- 2026-12-21: PRD-001's grill session 2, RUN-2026-12-20-25, on Sam Rivera's yes: a new Clash row takes rule 4's meaning, and "clash" leaves the Double-booking row's heard words (PRD-001 D28); the Block row gains a busy time's close as a second sense, each lifted only by its own route (PRD-001 D29). Status in-review, graded none, until the fresh grade.
```

### R7-36. Item 68, held: DEC-030's row at low (0.4)

File: `record/track-record.md`, through item 68 of `factory/runs/RUN-2026-12-20-25/outputs.md` · From: grade RUN-2026-12-21-8, finding 1, carried to the row waiting in item 68

Item 68 is still held until DEC-021 to DEC-032 are settled. If R7-24 is applied, DEC-030's row in it changes to match, and goes in with the other eleven in one shell append, as item 68 says.

Before:

```text
| 2026-12-21 | grill-me | DEC-030 | Booking records count every checkout completed after a read closed its departure; a clash is rule 4's meaning | medium (0.5) | 2027-06-30 | open | RUN-2026-12-20-25; PRD-001 D28, grill session 2, G28 |
```

After:

```text
| 2026-12-21 | grill-me | DEC-030 | Booking records count every checkout completed after a read closed its departure; a clash is rule 4's meaning | low (0.4) | 2027-06-30 | open | RUN-2026-12-20-25; PRD-001 D28, grill session 2, G28 |
```

### R7-37. Grill record, session 1: Confirmation last

File: `prds/PRD-001-grill.md` · From: grade RUN-2026-12-21-9, finding 4; record shape

The record's shape says the Confirmation is "Always the last section". The risk moves above it, word for word, and a line under the last confirmation says what changed after it, as the shape asks. Your new confirmation goes below that line (the last item).

Before:

```text
### Confirmation
Sam Rivera, 2026-12-20, having read this record top to bottom: "... I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-20]
That confirmation came before changes 98 and 99 and the edits in RUN-2026-12-20-8.
Sam Rivera, 2026-12-20, having read the changes line and this record as they stand after change 122: "I've read the record as it now stands, with every change from 98 to 122 in it and DEC-010 superseded by DEC-014. I confirm it as a true record of the session, and that every answer in it is reflected in the PRD." [E: Sam Rivera, 2026-12-20]
That confirmation came before RUN-2026-12-21-1, which put Sam Rivera's name where 11 lines of this session gave a pronoun no file states.
Sam Rivera, 2026-12-21, having read the record as it stands after RUN-2026-12-21-1: "I've read the record as it stands. It's right, and the names are right now." [E: Sam Rivera, 2026-12-21]

### Sharpest remaining risk
The outfitter half of the pilot rests on Q10: if the pilot outfitters' guides have no logins of their own, or their systems cannot publish a feed per guide, outfitter guides get little or no protection, and D13 and D16 work only through the office. Confidence the outfitter design works as written: low (0.4), no higher than Q10 and the decisions that rest on it (DEC-003, DEC-005, DEC-011 and DEC-014 to DEC-018, each 0.4); the two pilot outfitters' answers by 2027-02-26 settle it.
```

After:

```text
### Sharpest remaining risk
The outfitter half of the pilot rests on Q10: if the pilot outfitters' guides have no logins of their own, or their systems cannot publish a feed per guide, outfitter guides get little or no protection, and D13 and D16 work only through the office. Confidence the outfitter design works as written: low (0.4), no higher than Q10 and the decisions that rest on it (DEC-003, DEC-005, DEC-011 and DEC-014 to DEC-018, each 0.4); the two pilot outfitters' answers by 2027-02-26 settle it.

### Confirmation
Sam Rivera, 2026-12-20, having read this record top to bottom: "... I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-20]
That confirmation came before changes 98 and 99 and the edits in RUN-2026-12-20-8.
Sam Rivera, 2026-12-20, having read the changes line and this record as they stand after change 122: "I've read the record as it now stands, with every change from 98 to 122 in it and DEC-010 superseded by DEC-014. I confirm it as a true record of the session, and that every answer in it is reflected in the PRD." [E: Sam Rivera, 2026-12-20]
That confirmation came before RUN-2026-12-21-1, which put Sam Rivera's name where 11 lines of this session gave a pronoun no file states.
Sam Rivera, 2026-12-21, having read the record as it stands after RUN-2026-12-21-1: "I've read the record as it stands. It's right, and the names are right now." [E: Sam Rivera, 2026-12-21]
That confirmation came before RUN-2026-12-21-11, which moved the Sharpest remaining risk above this section, as the record's shape asks; the risk's words did not change.
```

### R7-38. Grill record, session 2: Confirmation last

File: `prds/PRD-001-grill.md` · From: grade RUN-2026-12-21-9, finding 4; record shape

As for session 1. The new line names what changed after your confirmation.

Before:

```text
### Confirmation
Sam Rivera, 2026-12-21, having read session 2 top to bottom on the real file, after R5-1: "I've read session 2 as it now stands, R5-1 included. Every line is true to the files, and items 29 and 68 are held as their words say. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-21]

### Sharpest remaining risk
Rule 15, the safety check on naming a guide, rests on Q11: if Waypoint's sign-up records do not say which activities each qualification covers, the check cannot run, RISK-001 R2 keeps no working control, and an outfitter departure can still run with a guide not qualified for it. Confidence the check works as written: low (0.4), no higher than Q11 and DEC-021 (0.4); Sam Rivera's read of the sign-up records before the pilot settles it.
```

After:

```text
### Sharpest remaining risk
Rule 15, the safety check on naming a guide, rests on Q11: if Waypoint's sign-up records do not say which activities each qualification covers, the check cannot run, RISK-001 R2 keeps no working control, and an outfitter departure can still run with a guide not qualified for it. Confidence the check works as written: low (0.4), no higher than Q11 and DEC-021 (0.4); Sam Rivera's read of the sign-up records before the pilot settles it.

### Confirmation
Sam Rivera, 2026-12-21, having read session 2 top to bottom on the real file, after R5-1: "I've read session 2 as it now stands, R5-1 included. Every line is true to the files, and items 29 and 68 are held as their words say. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-21]
That confirmation came before RUN-2026-12-21-11: R7-1 to R7-7 changed PRD-001 after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9, the changes and evidence lines above changed with them, and the Sharpest remaining risk moved above this section.
```

### R7-39. Grill record, session 2: the round 7 line and the counts

File: `prds/PRD-001-grill.md` · From: grade RUN-2026-12-21-9, finding 1, through the record's counts

R7-1 adds one `[A]` to PRD-001, so the record's count of assumed lines goes from 10 to 11; the share stays 0.47 (78 of 167). The round 7 line is ticked only once R7-1 to R7-7 are applied, in the same change.

Before:

```text
- [x] PRD-001 to in-review, graded none, until the fresh grade passes and Sam Rivera approves it again.
- The evidence share, recounted on the applied text, is 0.47: 78 cited, 78 inferred and 10 assumed.
```

After:

```text
- [x] PRD-001 to in-review, graded none, until the fresh grade passes and Sam Rivera approves it again.
- [x] Round 7, after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9: R7-1 to R7-7 of `factory/runs/RUN-2026-12-21-11/drafts.md`, each shown before and after, and applied on Sam Rivera's yes to it, item by item.
- The evidence share, recounted on the applied text, is 0.47: 78 cited, 78 inferred and 11 assumed.
```

### R7-40. Item 29 comes back to you, as its line says

A request, not a change · From: the grill record's item 29 line, after both grades failed

The record says: "If any does not pass, item 29 comes back to Sam Rivera." DEC-021 to DEC-032 failed their grade in RUN-2026-12-21-8. Nothing is drafted. Recommended: keep item 29 held, with its twelve links exactly as approved, until all twelve pass the re-grade after these items; the line's words then stay true. Other: drop the links, or link only those that pass.

Nothing to apply.

### R7-41. Your confirmation of the grill record, both sessions

A request, not a change · From: the record's shape, after R7 changes a confirmed record

Not text: a request. Once the items you say yes to are applied, read sessions 1 and 2 top to bottom on the real file. If they are true, give your confirmation in your own words, one for each session or one for both. It is recorded word for word, labelled with your name and the date, below each session's new "That confirmation came before" line. PRD-001 goes back to approved only after the fresh grade passes and you approve it.

Nothing to apply.

## Round 9: grill session 3, G33's answer drafted

Sam Rivera answered G33 with A in `factory/runs/RUN-2026-12-21-11/sam-review-2.md`: a closure that an edit lifts is not counted, like a removal, a leaving or an untie. Every change that answer makes is below, R9-1 to R9-10, with R9-11 the request for your confirmation. Nothing here is applied. Every line in the workspace that states how closures are counted was searched; those that change are here, and those that do not are listed, with why, in `sam-round-9.md`.

### R9-1. PRD-001 rule 14: a closure an edit ends is not counted

File: `prds/PRD-001-guide-calendar-sync.md` · From: G33, Sam Rivera's answer A

Sam Rivera asked for it to be said "in rule 14 next to those three". It goes into the fourth sentence, after removal, a leaving and an untie, so the sentence numbers STORY-019 cites do not move. The closure ends at the edit, not at a read, so the clause says its mark goes then. The last sentence gains a tester, so the case can be tried. No label changes.

Before:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way. Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; and a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged (PRD-001 D26, D30, D31, D32).
```

After:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; and a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes (PRD-001 D26, D30, D31, D32, D33).
```

### R9-2. PRD-001 Goals and success metrics, the note on the tentative row

File: `prds/PRD-001-guide-calendar-sync.md` · From: G33, Sam Rivera's answer A

Sam Rivera asked to "add it to the Goals note's list of closures that count only in the whole, so a reader knows the share can read a little low for this reason too". The `[I]` that closes the sentence still covers it: it is reasoning from rule 14. No label changes.

Before:

```text
The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, count only in the whole, so it can also read low. [I]
```

After:

```text
The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, and closures that end when an edit lifts their close (PRD-001 D33), count only in the whole, so it can also read low. [I]
```

### R9-3. PRD-001 Decisions: D33

File: `prds/PRD-001-guide-calendar-sync.md` · From: G33, Sam Rivera's answer A

D33 goes after D32. It is not a root decision: it changes no figure, threshold or trigger and adds nothing stored; it reads one case of rule 14 and rests on D31 (`decisions/DEC-032-one-mark-on-each-closure.md`) and D20 (`decisions/DEC-023-overlap-judged-again-on-edit.md`), as D32 rests on D31. So no decision file and no track-record row, as Sam Rivera expected. Its Why holds two inferences; Who and when quotes Sam Rivera's answer. Labels: 1 cited and 2 inferred added.

Before:

```text
Status: held. Not a root decision: it reads one case of rule 14 and rests on D31.

## Change log
```

After:

```text
Status: held. Not a root decision: it reads one case of rule 14 and rests on D31.

**PRD-001 D33 · A closure that ends when an edit to its departure lifts its close is not counted as never firmed up: it ends at the edit, and its mark goes with it, as when a feed is removed, a guide leaves or a company feed is untied.**
Why: the second count reads whether closing on tentative times costs sales, and an edit ends the closure because the departure moved, while the tentative time stays in the feed, still tentative, so the edit shows nothing either way. [I] Rule 14 already leaves uncounted every closure that ends for a reason other than the time going, and this keeps that one rule. [I]
Who and when: Sam Rivera, 2026-12-21, grill session 3, G33, words and measure, rule 14 and D20: "A. An edit moves the departure. It does not tell us anything about the tentative time, which is still in the feed and still tentative." [E: Sam Rivera, 2026-12-21] Rule 14 says so beside removal, a leaving and an untie, and the Goals note on the tentative row lists it among the closures that count only in the whole.
Turned down: counted as never firmed up if no firm or firmed-up busy time held it (counts the guide's or the office's own edits as tentative times that never firmed up, though the time never went); left unsaid (two builds can compute different shares against DEC-008's one-in-ten trigger).
Status: held. Not a root decision: it reads one case of rule 14 and rests on D31 and D20, as D32 rests on D31.

## Change log
```

### R9-4. PRD-001 change log line

File: `prds/PRD-001-guide-calendar-sync.md` · From: grill-me step 7: every change has a change log line

Newest first, so it goes at the top. It names R9-1 to R9-3; change log lines are metadata and carry no labels.

Before:

```text
## Change log

- 2026-12-21 · Open questions, Q3: asks what a feed's link opens to whoever holds it (D19) and what judging overlap again on an edit costs (D20), so DEC-023's check date and RISK-001 R1 read a question that asks their case. RUN-2026-12-21-11, after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9.
```

After:

```text
## Change log

- 2026-12-21 · Rule 14, Goals and success metrics (the note on the tentative row) and Decisions: a closure that ends when an edit to its departure lifts its close is not counted as never firmed up, and its mark goes at the edit; it counts only in the whole (D33). Grill session 3, G33, RUN-2026-12-21-11.
- 2026-12-21 · Open questions, Q3: asks what a feed's link opens to whoever holds it (D19) and what judging overlap again on an edit costs (D20), so DEC-023's check date and RISK-001 R1 read a question that asks their case. RUN-2026-12-21-11, after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9.
```

### R9-5. PRD-001 frontmatter: the evidence share

File: `prds/PRD-001-guide-calendar-sync.md` · From: the recount after R9-3

R9-3 adds 1 cited and 2 inferred: 79 cited, 80 inferred and 11 assumed, so 79 of 170, 0.46 (0.4647 rounded). The share moves from 0.47.

Before:

```text
evidence: 0.47

```

After:

```text
evidence: 0.46

```

### R9-6. STORY-019: AC4, E16 and the re-quotes

File: `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` · From: grill-me step 7's second sweep: a criterion an answer changes comes with its example row, first test and Constraints quote, and every story quoting a changed rule re-quotes it

STORY-019 is the only story that quotes rule 14 or the Goals note. AC4 is the criterion for closures that end uncounted, so the edit case joins it, quoting rule 14's new words; it cites rule 2's third sentence and D20, so rule 2 gains a Constraints row (quoted whole, its home still STORY-002) and Out of scope keeps rule 2 by id. E16 is the example, and the AC4 first test takes it. The story already ran past the contract's 150 to 400 words before this round (426 by `count-words.mjs`), and AC4 adds to it, so it is listed for a prd-to-stories re-cut after your yes, not trimmed to fit (grill-me step 7). It also needs a fresh source check, as a PRD amendment changes its criteria. Stories carry no change log.

Before (a):

```text
- [ ] @STORY-019 @AC4 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12) open: Q2, STORY-006 OQ1, Q10
```

After (a):

```text
- [ ] @STORY-019 @AC4 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up"; nor is a closure counted "that ends when an edit to its departure lifts its close". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12; Rule 2, third sentence; D20; D33) open: Q2, STORY-006 OQ1, Q10
```

Before (b):

```text
| E15 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up; guide A's departure that day from 14:00, a 2-hour trip, so to 16:00, open | The time moves to 14:30 to 15:30; the next read works | First count up by one: the second departure goes from open to closed. Second count up by one: E1's closure ends, held only by a tentative time (PRD-001 D30, D31). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, first and third sentences; D30; D31; DEC-020 call 28; copied: E1's departure; illustrative: the second departure, its start and length, and the new times; calculated: 14:00 + 2 hours = 16:00 |
```

After (b):

```text
| E15 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up; guide A's departure that day from 14:00, a 2-hour trip, so to 16:00, open | The time moves to 14:30 to 15:30; the next read works | First count up by one: the second departure goes from open to closed. Second count up by one: E1's closure ends, held only by a tentative time (PRD-001 D30, D31). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, first and third sentences; D30; D31; DEC-020 call 28; copied: E1's departure; illustrative: the second departure, its start and length, and the new times; calculated: 14:00 + 2 hours = 16:00 |
| E16 | AC4 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | Guide A moves its start to 14:00, so it runs to 18:00; later guide A deletes the tentative time and the next read works | Both counts unchanged: the edit lifts the close, so the closure ends uncounted and its mark goes; the time going later holds no closure (PRD-001 D20, D33). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence and its test; Rule 2, third sentence; D20; D33; copied: E1's departure; illustrative: the new start; calculated: 14:00 + 4 hours = 18:00 |
```

Before (c):

```text
Edges: firmed up E2; gone or shown free E3, E4; a failed read E5; a moved time E7, moved onto an open departure E15; removal E6, leaving E10, untying E11; last day E8; still tentative E12; two times E13; tentative again E14.
```

After (c):

```text
Edges: firmed up E2; gone or shown free E3, E4; a failed read E5; a moved time E7, moved onto an open departure E15; removal E6, leaving E10, untying E11, an edit that lifts the close E16; last day E8; still tentative E12; two times E13; tentative again E14.
```

Before (d):

```text
| What a busy time closes | Rule 2 | STORY-002; kept: none |
```

After (d):

```text
| What a busy time closes | Rule 2 | STORY-002; kept: by id (AC4) |
```

Before (e):

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way. Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; and a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged (PRD-001 D26, D30, D31, D32).” | none: this story is its home |
```

After (e):

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; and a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes (PRD-001 D26, D30, D31, D32, D33).” | none: this story is its home |
```

Before (f):

```text
| Rule 12 | “A company feed tied to no guide is not read, and every busy time held from it is deleted, until the office ties it to a guide again. The office is told the feed is untied (PRD-001 D14).” | Home: STORY-017 (AC4) |
```

After (f):

```text
| Rule 12 | “A company feed tied to no guide is not read, and every busy time held from it is deleted, until the office ties it to a guide again. The office is told the feed is untied (PRD-001 D14).” | Home: STORY-017 (AC4) |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | third sentence (AC4, E16); Home: STORY-002 |
```

Before (g):

```text
| Goals and success metrics, the note on the tentative row | “The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, count only in the whole, so it can also read low. [I]” | its last sentence (AC8, E12) |
```

After (g):

```text
| Goals and success metrics, the note on the tentative row | “The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, and closures that end when an edit lifts their close (PRD-001 D33), count only in the whole, so it can also read low. [I]” | its last sentence (AC8, E12) |
```

Before (h):

```text
- Decisions D7, D8, D26, D30, D31 and D32
```

After (h):

```text
- Decisions D7, D8, D20, D26, D30, D31, D32 and D33
```

Before (i):

```text
- AC4, E6, E10, E11: Rule 14; Rules 7, 11 and 12; open: Q2, STORY-006 OQ1; AC4, E10, E11, open: Q10
```

After (i):

```text
- AC4, E6, E10, E11, E16: Rule 14; Rules 7, 11 and 12; Rule 2, third sentence; D20; D33; open: Q2, STORY-006 OQ1; AC4, E10, E11, open: Q10
```

Before (j):

```text
| Unit | STORY-019 AC4: deletions keep both counts | AC4, E6, E10, E11 | Either count changed | Q2; Q10; how each feed marks tentative times (STORY-006 OQ1) |
```

After (j):

```text
| Unit | STORY-019 AC4: deletions, and an edit that lifts a close, keep both counts | AC4, E6, E10, E11, E16 | Either count changed, or E16's closure mark kept after the edit | Q2; Q10; how each feed marks tentative times (STORY-006 OQ1) |
```

### R9-7. DEC-023, Trade-off: what an edit's lifted close does to the counts

File: `decisions/DEC-023-overlap-judged-again-on-edit.md` · From: the search for every line that states how closures are counted

DEC-023's trade-off says how an edit's close is counted but not what an edit's lifted close does, so a reader of DEC-023 alone would not learn D33. The Decision and the choice stay as decided at G20. The cell's one label, `[A]`, belongs to its last sentence and is unchanged; the added clause restates D33, which PRD-001 carries. No count changes; the share stays 0.4. Its change log, newest first, gains a line.

Before (a):

```text
| Trade-off | An edit can close a departure at once, and on a pilot guide that close counts once in rule 14's first count. A checkout under way when an edit closes the departure is left to today's behaviour, as for a hand close. [A] |
```

After (a):

```text
| Trade-off | An edit can close a departure at once, and on a pilot guide that close counts once in rule 14's first count, while a close an edit lifts ends its closure with nothing added to the second count (PRD-001 D33). A checkout under way when an edit closes the departure is left to today's behaviour, as for a hand close. [A] |
```

Before (b):

```text
## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Check date stands, now that PRD-001 Q3 asks what judging overlap on an edit costs (R7-6).
```

After (b):

```text
## Change log

- 2026-12-21: Trade-off says a close an edit lifts ends its closure with nothing added to the second count (PRD-001 D33), from grill session 3, G33, in RUN-2026-12-21-11; on Sam Rivera's yes.
- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Check date stands, now that PRD-001 Q3 asks what judging overlap on an edit costs (R7-6).
```

### R9-8. MOD-001 Header: D33 joins what INV-10 is walked again for

File: `models/MOD-001-departure-availability.md` · From: the search for every line that states how closures are counted

INV-10 says each count "moves only by the routes rule 14 names", and D33 names one more way a closure ends. INV-10, its identity, the Departure edited event and the walk go back to the model station under D26, D30 and D31, and are not rewritten here; D33 joins that list. No label changes; the share stays 0.69. The change log, oldest first, gains a line at the bottom.

Before (a):

```text
INV-10 and its walk go back to this station: D26, D30 and D31 change what one closure is and when the second count moves, so INV-10 is walked again before this station is done.
```

After (a):

```text
INV-10 and its walk go back to this station: D26, D30, D31 and D33 change what one closure is and when the second count moves, so INV-10 is walked again before this station is done.
```

Before (b):

```text
- 2026-12-21 · INV-9's identity labels its part-read assumption `[A]`, found in the sweep after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9; on Sam Rivera's yes in RUN-2026-12-21-11. Evidence still 0.69.
```

After (b):

```text
- 2026-12-21 · INV-9's identity labels its part-read assumption `[A]`, found in the sweep after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9; on Sam Rivera's yes in RUN-2026-12-21-11. Evidence still 0.69.
- 2026-12-21 · Header: D33, from PRD-001's grill session 3, G33, joins D26, D30 and D31 as a reason INV-10 and its walk are walked again at this station; RUN-2026-12-21-11, on Sam Rivera's yes. Evidence still 0.69.
```

### R9-9. New file: the session 3 transcript

File: `factory/runs/RUN-2026-12-21-11/grill-transcript.md` · From: grill-me step 6: every turn, options and reasons, word for word in `grill-transcript.md` in the run folder

The question as you read it in `sam-round-8.md`, your answer word for word from `sam-review-2.md`, the outcome, the checks against earlier answers, and the lens walk of what the answer adds. One correction to the record of how the gap arose: session 2's lens walk did reach it, and read rule 14's words as leaving it uncounted (its transcript, the Rule 2 and D20 row); what was missing was any line in rule 14 or the Goals note saying so, which is what the grade found. The transcript says that, not that the walk missed it. A run file carries no evidence share.

Before:

No file: it is new.

After:

```text
---
id: RUN-2026-12-21-11-transcript
type: run
title: PRD-001 grill session 3, transcript
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, DEC-008]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, factory/runs/RUN-2026-12-21-9/grader.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/sam-review.md, factory/runs/RUN-2026-12-21-11/sam-round-8.md, factory/runs/RUN-2026-12-21-11/sam-review-2.md]
updated: 2026-12-21
graded: none
light: amber
---

# PRD-001 grill session 3, transcript

Grill session 3 goes on from session 2 (G18 to G32, in `factory/runs/RUN-2026-12-20-25/grill-transcript.md`). G numbers carry on from G33.

The person asked, in `factory/runs/RUN-2026-12-21-11/sam-review.md`, for the rule 14 gap to be asked "as one question, in a short session after round 7 and before PRD-001 goes back to approved".

Mode: PRD. Subject: PRD-001 at in-review, graded none, on one gap: a closure that ends when an edit lifts its close (D20). Session 2's lens walk read rule 14's words as leaving it uncounted (its Rule 2 and D20 row: "An edit that lifts a close is not a read, so by rule 14's words it adds nothing to the second count"), but neither rule 14 nor the Goals note on the tentative row said so, and the grade in RUN-2026-12-21-9 listed it under Assumptions to state. The question was asked as R8-4 in `sam-round-8.md` and answered in `sam-review-2.md`. The answer is a choice only: Sam Rivera says yes to text only after seeing it before and after in `drafts.md`, round 9.

The turn below is copied word for word from `sam-round-8.md`, then the answer, word for word from `sam-review-2.md`, the outcome, and the checks.

---

## G33

A grill question, for a short session after round 7 and before PRD-001 goes back to approved, as you asked. G numbers run on from G32. Lens: words and measure, rule 14 and D20.

The floor it touches, word for word, from DEC-008: "The pilot counts closures from tentative times that never firmed up, and above one in ten rule 2 is looked at again."

The gap. Rule 14 ends a closure at a read, and says what removal, a leaving and an untie do: "Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way." Since D20, an edit to a departure's date, start time, length or meeting point can lift a close at once, with the busy time still in the feed and still marked tentative. Rule 14 does not say whether that closure counts as never firmed up. One build could count it and another not, and the two would give different shares against the one-in-ten trigger.

**Question.** When an edit lifts a close that only a tentative time held, does that closure add to the second count?

| Option | What it means | What it gives up |
|---|---|---|
| A (recommended) | Not counted. The closure ends with the edit, as it does with a removal, a leaving or an untie; its mark is deleted. Rule 14 and the Goals note on the tentative row say so | A tentative time that would never have firmed up, lifted by an edit first, is not counted, so the share can read a little low, as it already can for deleted times |
| B | Counted, if no firm or firmed-up busy time held it: the closure ended without firming up | The share counts the guide's or office's own edits as tentative times that never firmed up, though the time never went; it can read high on edits alone |
| C | Leave it | Two builds can compute different shares against the trigger |

**Why A is recommended.** The second count measures tentative times that never firmed up, to judge whether closing on tentative times costs sales. An edit ends the closure because the departure moved, not because the time went: the time is still in the feed, so the edit says nothing about whether it would firm up. Rule 14 already leaves uncounted every closure that ends for a reason other than the time going, and A keeps that one rule. Your leaning in `sam-review.md` is the same: "not counted, since the tentative time never went".

If you answer A, the change to rule 14 and the Goals note is drafted, before and after, for your yes, with D33, a change log line and the grill record's session 3. Nothing is drafted until you answer.

**Answer, Sam Rivera, 2026-12-21:**

> A. An edit moves the departure. It does not tell us anything about the tentative time, which is still in the feed and still tentative. The second count is there to show whether closing on tentative times costs us sales that never needed losing. A closure that ends because the office or guide edited the departure tells us nothing about that, so it should not count either way. Treat it like a removal, a leaving or an untie: the closure ends, its mark goes, and nothing is added to the second count. Say so in rule 14 next to those three, and add it to the Goals note's list of closures that count only in the whole, so a reader knows the share can read a little low for this reason too.
>
> I expect D33 to read one case of rule 14 and not to be a root decision, as D27 and D32 are not. If the drafter thinks it needs its own decision file, say why in the draft. Record G33 as session 3 of the grill record, with its own Confirmation last. Show me rule 14, the Goals note, D33, the change log line and session 3 before and after.

Outcome: taken: A, the recommended answer, written into rule 14 beside removal, a leaving and an untie, and into the Goals note's list of closures that count only in the whole. Decision: PRD-001 D33, not a root decision.

Checked against earlier answers: D31 (G31) sets when a closure counts, at a read that finds its last busy time gone or free; D33 adds a way a closure ends with no read, and leaves D31's test as it is. D20 (G20) lifts the close at once on an edit; D33 says what that does to the counts. D26 and D30 (G26, G30): a departure that an edit leaves overlapped is still closed, so no closure ends; one an edit closes again starts a new closure. D32 (G32) is untouched. DEC-008's floor: the trigger still reads the share against one in ten; the share can read a little lower, as the Goals note now says. No clash.

---

## Gap lens walk of what the answer adds

The changed rule 14 and the Goals note go through the five lenses: refusals, edges, states and timing, who and where, and knock-on effects. Any clause the walk adds is walked in the next pass, until a pass adds nothing.

### First pass

| Rule or decision | Settled, and where | Not settled by any source |
|---|---|---|
| Rule 14, fourth sentence, D33 | Refusals: rule 14 refuses nothing; skipped. Edges: an edit that lifts one busy time's close while another still overlaps leaves the closure going, as the last busy time holding it has not gone (rule 14, third sentence; rule 2, "lift the close of a busy time it no longer overlaps"). A closure a firm or firmed-up time held, lifted by an edit, is uncounted either way (D31). An edit that leaves the time overlapping ends nothing and starts nothing (D26, D30). A later edit that makes the same tentative time overlap again starts a new closure: the first count rises by one and the closure takes a fresh mark; if the time then goes, that closure counts (rule 14, first and third sentences). States and timing: the closure ends at the edit, not at a read, and its mark goes then (D31, "while the closure lasts"); rule 5 no longer holds the departure, since the time no longer overlaps it. A departure also closed by hand stays closed by hand (rule 13); rule 14 counts only the closures busy times make. Who and where: rule 14 counts per pilot guide and names no editor, so the guide's edit and the office's count alike; on an outfitter departure the lift follows the office's choice (rule 2, rule 3). Knock-on effects: STORY-019 quotes rule 14 and the Goals note and is re-quoted (round 9); STORY-002 and STORY-003 hold rule 2's edit and do not change, as rule 2 does not; DEC-008's trigger reads the share, which can read a little lower. | Nothing. |
| Goals note, the closures that count only in the whole | Edges: a closure an edit ends counts in the first count, which it entered when it began, and not in the second (rule 14). Knock-on effects: edits back and forth can raise the first count without the second, which also lowers the share; rule 14's first sentence already says so, and the note's "it can also read low" covers it. | Nothing. |

### Second pass

The tester rule 14's last sentence gains and D33's words were walked again. The tester's case is E16's: the edit lifts the close, both counts stay, and the time going later holds no closure. The pass added nothing.

No new question came out of the walk. Every case it reached was settled from rule 14, rule 2, D26, D30 and D31.
```

### R9-10. Grill record: session 3, a line under session 2's confirmation, and the transcript in sources

File: `prds/PRD-001-grill.md` · From: G33, and the record's shape

Session 3 is added at the end and links back to session 2, which is not rewritten. Its Confirmation is last and waits for you. Under session 2's Confirmation a second "came before" line says what came after it, as the shape asks when a later change follows; you asked whether session 2 needs a line saying a later session found the gap, and this is that line, worded to what the transcripts show: session 2's walk read the case, but the PRD did not say it. The risk's confidence, 0.5, is no higher than DEC-008, DEC-023 or DEC-032. The record carries no evidence share; its session 3 evidence line matches PRD-001 after R9-3 and R9-5.

Before (a):

```text
factory/runs/RUN-2026-12-20-25/grill-transcript.md]
```

After (a):

```text
factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md]
```

Before (b):

```text
That confirmation came before RUN-2026-12-21-11: R7-1 to R7-7 changed PRD-001 after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9, the changes and evidence lines above changed with them, and the Sharpest remaining risk moved above this section.
```

After (b):

```text
That confirmation came before RUN-2026-12-21-11: R7-1 to R7-7 changed PRD-001 after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9, the changes and evidence lines above changed with them, and the Sharpest remaining risk moved above this section.
That confirmation also came before grill session 3, whose answer at G33 wrote into rule 14 and the Goals note on the tentative row what session 2's lens walk had read from rule 14's words but neither line said.

## Session 3 · 2026-12-21

Mode: PRD · Subject: PRD-001 at in-review, graded none, on the gap where rule 14 meets D20: session 2's lens walk read rule 14 as leaving a closure an edit ends uncounted, but neither rule 14 nor the Goals note on the tentative row said so, and the grade in RUN-2026-12-21-9 listed it as an assumption to state · Answered by: Sam Rivera · Branches: 1 walked, 0 open · Gap lenses: rule 14's fourth and last sentences and the Goals note as G33 changes them, walked over two passes, the second adding nothing; 0 open
Every turn, with the question's options and reasons, and the lens walk: `factory/runs/RUN-2026-12-21-11/grill-transcript.md`. Each change to the PRD, STORY-019, DEC-023, MOD-001 and this record, before and after, with Sam Rivera's answer against it: `factory/runs/RUN-2026-12-21-11/drafts.md`, round 9, and `factory/runs/RUN-2026-12-21-11/sam-round-9.md`.
Not settled here: MOD-001's INV-10 and its walk, which go back to the model station under D26, D30, D31 and D33; and STORY-019's re-cut, which goes to prd-to-stories, as the story ran past the contract's length before this session and runs further past it now.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G33 | Words and measure · rule 14 and D20 · grade RUN-2026-12-21-9 | When an edit lifts a close that only a tentative time held, does that closure add to the second count? | Not counted, as with a removal, a leaving or an untie | A: "Treat it like a removal, a leaving or an untie: the closure ends, its mark goes, and nothing is added to the second count." | taken | PRD-001 D33 |

### Decisions reached
- Words and measure, rule 14: a closure that ends when an edit to its departure lifts its close is not counted as never firmed up; it ends at the edit, its mark goes, and it counts only in the whole (PRD-001 D33; not a root decision: it reads one case of rule 14 and rests on D31, `decisions/DEC-032-one-mark-on-each-closure.md`, and D20, `decisions/DEC-023-overlap-judged-again-on-edit.md`, as D32 rests on D31).
- Settled from sources in the lens walk, with no question: an edit that leaves another busy time overlapping ends no closure (rule 14, third sentence; rule 2); an edit that makes the time overlap again starts a new closure with a fresh mark (rule 14, first sentence; D26); the editor, guide or office, does not matter (rule 14 names none).

### Calls made for the owner (provisional, veto welcome)
- None. Sam Rivera answered the question.

### Deferred, each with an owner
- None new. Carried without a question: PRD-001 Q1 to Q3 and Q6 to Q12, each with its owner and date; G33 changes none of what they block.

### Assumptions now on the record
- None new. D33 rests on reasoning from rule 14, labelled `[I]` in its Why.

### Changes made to the PRD
- [x] Round 9: R9-1 to R9-5 of `factory/runs/RUN-2026-12-21-11/drafts.md` (rule 14, the Goals note, D33, the change log line and the evidence share), each shown before and after, and applied on Sam Rivera's yes to it, item by item. The same file holds round 9's items on STORY-019, DEC-023, MOD-001, the transcript and this record; Sam Rivera's answer to each is in `factory/runs/RUN-2026-12-21-11/sam-round-9.md`.
- The evidence share, recounted on the applied text, is 0.46: 79 cited, 80 inferred and 11 assumed.

### Sharpest remaining risk
The tentative row's share can now read low for one more reason: closures an edit ends join deleted times and times still held at week six in counting only in the whole, so a share at or under one in ten could hide tentative closures that cost sales, and rule 2 would not be looked at again. Confidence the share reads true enough to judge DEC-008's trigger: medium (0.5), no higher than DEC-008, DEC-023 and DEC-032 (each 0.5). No count shows how many closures end by an edit; MOD-001's walk of INV-10 under D33, back at the model station, shows how far it can move the share.

### Confirmation
Not yet given. Once round 9 is applied, Sam Rivera reads sessions 1 to 3 top to bottom on the real file and gives a confirmation for each, in their own words, shown before and after first.
```

### R9-11. Your confirmation of the grill record, sessions 1 to 3

A request, not a change · From: R8-1, your answer in `sam-review-2.md`

Not text: a request. Once the round 9 items you say yes to are applied, read sessions 1 to 3 of `prds/PRD-001-grill.md` top to bottom on the real file, check each Confirmation is last, each "came before" line is true and the counts match PRD-001 as it then stands, and if it is true, give a confirmation for each session in your own words. Each goes in below that session's last "came before" line, or in place of session 3's "Not yet given" line, shown to you before and after first.

Nothing to apply.

## Round 10: where each Confirmation waits

Session 3's Confirmation says "Not yet given". Sessions 1 and 2 end on a "came before" line, which in the record's shape means a new confirmation is due, but neither says so in words. R10-1 and R10-2 add the same waiting line to each, so all three show where they wait. Not confirmation text: each line is replaced by Sam Rivera's own confirmation, as session 3's is. Nothing here is applied. No count changes; the record carries no evidence share.

### R10-1. Grill record, session 1 Confirmation: where it waits

File: `prds/PRD-001-grill.md` · From: the coordinator's ask that each Confirmation show clearly where it waits

Before:

```text
That confirmation came before RUN-2026-12-21-11, which moved the Sharpest remaining risk above this section, as the record's shape asks; the risk's words did not change.
```

After:

```text
That confirmation came before RUN-2026-12-21-11, which moved the Sharpest remaining risk above this section, as the record's shape asks; the risk's words did not change.
Not yet given: a new confirmation of this session, after RUN-2026-12-21-11, goes in place of this line once Sam Rivera has read sessions 1 to 3 on the real file, shown before and after first.
```

### R10-2. Grill record, session 2 Confirmation: where it waits

File: `prds/PRD-001-grill.md` · From: the coordinator's ask that each Confirmation show clearly where it waits

Before:

```text
That confirmation also came before grill session 3, whose answer at G33 wrote into rule 14 and the Goals note on the tentative row what session 2's lens walk had read from rule 14's words but neither line said.
```

After:

```text
That confirmation also came before grill session 3, whose answer at G33 wrote into rule 14 and the Goals note on the tentative row what session 2's lens walk had read from rule 14's words but neither line said.
Not yet given: a new confirmation of this session, after RUN-2026-12-21-11, goes in place of this line once Sam Rivera has read sessions 1 to 3 on the real file, shown before and after first.
```
