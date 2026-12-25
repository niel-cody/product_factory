---
id: RUN-2027-07-01-1-pending-changes
type: run
title: Changes DEC-065 asks of PRD-002, MOD-002 and RISK-002
status: draft
station: read-back
owner: Sam Rivera
links: [DEC-065, DEC-008, PRD-002, MOD-002, RISK-002]
sources: [decisions/DEC-065-tentative-times-stay-on-sale.md, prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-07-01-1/sam-answers.md]
updated: 2027-07-01
graded: none
light: amber
---

# Changes DEC-065 asks of PRD-002, MOD-002 and RISK-002

**Change 5 is in. Changes 1 to 4 and 6 to 34 wait, and go in together when Q9 is answered and the change ships**, on 2027-08-04 at the earliest. Sam Rivera, 2027-07-01: "When they ship. I do not want a spec that says one thing while the product does another and the stories agree with the product. Put the question in now, so nobody misses it. This replaces my yes to all ten: today only the question goes in."

Change 5 took three small things with it, each on "Yes, exactly that.": DEC-065 in PRD-002's `links` (all of change 8), a new `updated` date, and its own change log line. Changes 7, 9 and 10 still wait, for the rules.

| Changes | File | Now |
|---|---|---|
| 1 to 4, 6 to 10 | PRD-002 | wait, except change 8, which is done |
| 5 | PRD-002 | in, 2027-07-01 |
| 11 to 27 | MOD-002 | wait: "Yes. I have read the new invariant and it is right. Bring it all back in one go once the question is answered." |
| 28 to 34 | RISK-002 | wait, on the same answer |

When Q9 is answered, bring everything back once more, before and after, with Q9's answer in rule 10, change 6, R12 and R13. Then `write-prd`, `domain-model` and `risk-register` make the changes.

## PRD-002

### 1. Rule 9

Before:

```
9. A busy time closes every departure of that guide it overlaps, and no others. A departure runs from its start time for the length of the trip; one lasting several days runs to the end of its last date. A repeat counts for two years ahead. (DEC-013)
```

After:

```
9. A firm busy time closes every departure of that guide it overlaps, and no others. A departure runs from its start time for the length of the trip; one lasting several days runs to the end of its last date. A repeat counts for two years ahead. (DEC-013)
```

### 2. Rule 10

Before:

```
10. A tentative time and an all-day time close a departure just as any other busy time does. (DEC-008)
```

After:

```
10. A firm all-day time closes a departure like any other. A tentative time, all-day or not, never closes one or keeps one closed: the date stays on sale, and the guide is warned (open: Q9). (DEC-065, D30)
```

### 3. Rule 11, the pointer only

Before:

```
11. Times that only touch do not overlap. A busy time ending at 09:00 leaves a 09:00 departure open. (DEC-008)
```

After:

```
11. Times that only touch do not overlap. A busy time ending at 09:00 leaves a 09:00 departure open. (DEC-065)
```

### 4. Rule 23

Before:

```
23. During the pilot, Waypoint counts how often each guide's calendars close an open departure, and how many rested only on tentative times that never became firm. A close does not count while every busy time behind it is marked (rule 24). It counts once, however marks change. Above one in ten, rule 10 is looked at again. (DEC-008, D15, D17)
```

After:

```
23. Waypoint counted closes for each guide until 30 June 2027, then deleted the counts (rule 29). It counts none after that.
```

### 5. Open questions, in since 2027-07-01

Before:

```
None. Q6 was answered on 2027-04-28 (D26).
```

After:

```
| # | Question | Blocks | Owner | Needed by | Confidence |
|---|---|---|---|---|---|
| Q9 | What is a guide told when a tentative time overlaps a departure? | Rule 10's change (DEC-065) | Sam Rivera | 2027-07-14 | low (0.3) |
```

### 6. Decisions, a new last line

Before:

```
nothing after D29
```

After:

```
- **PRD-002 D30 · A tentative time warns the guide and never closes a departure.** Sam Rivera, 2027-07-01, from the pilot count in MET-001. Held. DEC-065.
```

### 7. Change log, a new first line

Before:

```
nothing above the line of 2027-07-01
```

After:

```
- <the day it is applied> · Rules 9 and 10: a tentative time no longer closes a departure (D30). Rule 11 points to DEC-065 and rule 23 says the counts have ended. Shown before and after to Sam Rivera: "<their answer>" RUN-2027-07-01-1.
```

### 8. Frontmatter, links, done with change 5

Before:

```
ends `DEC-063]`
```

After:

```
ends `DEC-063, DEC-065]`
```

### 9. Frontmatter, updated

Before:

```
updated: 2027-07-01
```

After:

```
updated: <the day it is applied>
```

### 10. Frontmatter, graded

Before:

```
graded: as it stands that day
```

After:

```
graded: none, until it is graded again
```

## MOD-002

### 11. INV-6, retired

Status: new to `impact.md`, whose rows 12 to 14 now match.

Before:

```
### INV-6: the pilot count shows how often a tentative time closed a departure for nothing

Always true: share = closes resting only on a tentative time that never became firm / closes the guide did not mark. Above 0.10, rule 10 is looked at again. Source: rule 23. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]

| Case | Working | Holds |
|---|---|---|
| 40 closes, 4 for nothing | 4 / 40 = 0.10: not above | yes |
| Tentative and firm times close one departure together, then both go | 0 for nothing, 1 close (rule 23) | yes |
| Hardest: 100 closes, 60 of them marked copies, 8 for nothing | 8 / (100 - 60) = 0.20: look again (rule 23) | yes |
```

After:

```
nothing: the whole section goes. Its number is not used again
```

### 12. INV-8, the new invariant

Status: **new: shown to Sam Rivera here first**.

Before:

```
nothing after INV-7
```

After:

```
### INV-8: a tentative time never closes a departure or keeps one closed

Always true: closers a tentative time adds = 0, all-day or not. Only firm times and a hand close count (INV-2). A time is tentative or firm as the last good read found it. Source: rules 10 and 17. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]

| Case (departure 09:00 to 13:00) | Working | Holds |
|---|---|---|
| Firm and tentative times over it. The firm one goes | 1 + 0 = 1: closed. Then 0: open | yes |
| Closed by hand, an all-day tentative time over it. The guide reopens it | 1 + 0 = 1: closed. Then 0: open | yes |
| Hardest: tentative at the last good read. Reads fail, and the guide makes it firm | 0: open until a read works | yes |
```

### 13. The meaning of a busy time

Status: agreed in `impact.md`, row 11.

Before:

```
| Busy time | One calendar entry's start and end, tentative and all-day included | [E: prds/PRD-002-calendar-sync-for-solo-guides.md] |
```

After:

```
| Busy time | One calendar entry's start and end, all-day included. Firm closes; tentative only warns | [E: prds/PRD-002-calendar-sync-for-solo-guides.md] |
```

### 14. INV-1, its heading

Status: new.

Before:

```
### INV-1: from the next read, an unmarked busy time closes every departure it overlaps, and no others
```

After:

```
### INV-1: from the next read, an unmarked firm time closes every departure it overlaps, and no others
```

### 15. INV-2, its line

Status: new.

Before:

```
Always true: a held, unmarked busy time adds a closer at any try, good or failed. Only a good read or removal lifts one. A hand close is 1 more. Open at 0. Source: rules 15 to 17, 20, 24 and 28. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]
```

After:

```
Always true: a held, unmarked firm time adds a closer at any try, good or failed. Only a good read or removal lifts one. A hand close is 1 more. Open at 0. Source: rules 10, 15 to 17, 20, 24 and 28. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]
```

### 16. INV-3, its line

Status: new.

Before:

```
Always true: entries still closing it = entries over it, less those marked for it. If its start or end changes, or the number of entries at those hours does, it counts again. Source: rule 24. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]
```

After:

```
Always true: entries still closing it = firm entries over it, less those marked for it. If its start or end changes, or the number of entries at those hours does, it counts again. Source: rule 24. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]
```

### 17. What closes a departure

Status: new.

Before:

```
| A departure and what closes it | Open or closed, the pilot count | A read, a removal, a hand close | Trip pages, which show it as closed |
```

After:

```
| A departure and what closes it | Open or closed | A read, a removal, a hand close | Trip pages, which show it as closed |
```

### 18. Two new rows, R12 and R13, and R11 shorter

Status: new.

Before:

```
| R11 | Rule 30 against rule 21: a busy time found after a hand close | A: warn whoever pays while an unmarked busy time overlaps; some warned needlessly. B: warn only if the calendar closed it | low (0.4) | Sam Rivera | 2027-04-02 | A, then PRD-002 D25: whoever pays after the close is told |
```

After:

```
| R11 | Rule 30 against rule 21: a busy time found after a hand close | A: warn whoever pays over an unmarked busy time. B: only if the calendar closed it | low (0.4) | Sam Rivera | 2027-04-02 | A, then PRD-002 D25 |
| R12 | Rules 10 and 25: is a tentative time over a booking a clash? | A: yes, one message. B: no | low (0.3) | Sam Rivera | 2027-07-14 | open |
| R13 | Rules 10 and 17: closed by a tentative time before the change, calendar unreadable | A: closed until a read. B: open at once | low (0.3) | Sam Rivera | 2027-07-14 | open |
```

### 19. R5 and R7, about the count that ended

Status: new to `impact.md`, whose row 15 now matches.

Before:

```
| R5 | Marked copies in the pilot count | A: leave them out. B: count them | low (0.4) | Sam Rivera | 2027-03-17 | A, PRD-002 D15 |
| R6 | A held seat paid after the message | A: a second message. B: one until it clears | low (0.4) | Sam Rivera | 2027-03-17 | B, PRD-002 D16 |
| R7 | Tentative and firm times close together | A: not for nothing. B: for nothing | medium (0.5) | Sam Rivera | 2027-03-17 | A, PRD-002 D17 |
```

After:

```
| R5 | Marked copies in the pilot count | Ended with INV-6 | low (0.4) | Sam Rivera | 2027-03-17 | A, PRD-002 D15 |
| R6 | A held seat paid after the message | A: a second message. B: one until it clears | low (0.4) | Sam Rivera | 2027-03-17 | B, PRD-002 D16 |
| R7 | Tentative and firm times close together | Ended with INV-6 | medium (0.5) | Sam Rivera | 2027-03-17 | A, PRD-002 D17 |
```

### 20. Words cut to make room

Status: new: no meaning changes.

Before:

```
- Leaves out: refunds, payouts and outfitter accounts, which no rule here moves.
- Earlier models read: none live. MOD-001 is superseded and not used here.
…
| A departure and its seats | Sold, held, free, the clash shown | A booking, a hold, a close | Checkout, which has no model and was not checked |
…
| R8 | A new departure over a busy time we hold, while reads fail | A: close it. B: on sale until a read works | low (0.4) | Sam Rivera | 2027-03-19 | A, PRD-002 D18 |
…
| R10 | Rule 15 against rule 16: two calendars busy | A: name every site still busy. Longer. B: name one, and drop "It then opens by itself" | medium (0.5) | Sam Rivera | 2027-04-02 | A, PRD-002 D23 |
```

After:

```
- Leaves out: refunds, payouts and outfitter accounts.
- Earlier models read: none live.
…
| A departure and its seats | Sold, held, free, the clash shown | A booking, a hold, a close | Checkout, which has no model |
…
| R8 | A new departure over a busy time we hold, while reads fail | A: close it. B: on sale | low (0.4) | Sam Rivera | 2027-03-19 | A, PRD-002 D18 |
…
| R10 | Rule 15 against rule 16: two calendars busy | A: name every busy site. B: name one, and drop "It then opens by itself" | medium (0.5) | Sam Rivera | 2027-04-02 | A, PRD-002 D23 |
```

### 21. Header, the version

Status: new.

Before:

```
- Models: PRD-002, release 1, updated 2027-03-24.
```

After:

```
- Models: PRD-002, release 1, updated <the day it is applied>. Live no earlier than 2027-08-04.
```

### 22. Header, the pairs

Status: new.

Before:

```
- Pairs: 96 share a term, and all hold. No row is open.
```

After:

```
- Pairs: INV-1, INV-2, INV-3, INV-5 and INV-8 checked again; two break (R12, R13).
```

### 23. Header, the confidence

Status: new.

Before:

```
- Confidence: low (0.4); the pilot's first clashes and failed reads would change it.
```

After:

```
- Confidence: low (0.3), as R12 rests on Q9 (0.3).
```

### 24. Header, the check date

Status: new.

Before:

```
- Check date: 2027-06-30, the PRD's headline check.
```

After:

```
- Check date: 2027-09-14, DEC-065's check.
```

### 25. Change log, one line in place of five, which stay in the file history

Status: new.

Before:

```
- 2027-05-09: INV-3, PRD-002 D27.
- 2027-03-24: INV-1, INV-2 and INV-4 corrected. RUN-2027-03-24-1.
- 2027-03-22: reworked on PRD-002 of that date. R8 to R11 settled.
- 2027-03-18: reworked on PRD-002 of that date. R1 to R7 settled, R8 and R9 raised.
- 2027-03-11: R1 to R7 raised.
```

After:

```
- <the day it is applied>: INV-8 replaces INV-6; R12, R13 raised. DEC-065.
```

### 26. Frontmatter, links

Status: agreed in `impact.md`, row 10.

Before:

```
ends `DEC-063]`
```

After:

```
ends `DEC-063, DEC-065]`
```

### 27. Frontmatter, updated and graded

Status: new.

Before:

```
updated: 2027-05-09
graded: pass
```

After:

```
updated: <the day it is applied>
graded: none
```

## RISK-002

### 28. R12, reworded to hold both risks

Status: changed: `impact.md` rows 53 and 54 showed two rows.

Before:

```
| R12 | An all-day or tentative entry that is not a real commitment closes a departure, and the guide loses bookings | Medium | Medium | Planned: departure days open is a guardrail, and the pilot counts closures (rule 23) | Sam Rivera | Week six of the pilot | [I] |
```

After:

```
nothing here: the row moves up to follow R2
```

### 29. R12, in its new place

Status: changed, as above.

Before:

```
nothing after R2
```

After:

```
| R12 | The read takes an entry at its word and is wrong: a tentative one was a real commitment, so its seat sells twice, or an all-day one was not, so the guide loses bookings | Medium | High | Planned: a tentative time warns the guide (rule 10), in words Q9 settles by 14 July; support asks the guide after each double-booking whether the time was tentative | Sam Rivera | 2027-09-14 | [I] |
```

### 30. Baseline

Status: new.

Before:

```
- **Baseline:** PRD-002, release 1, draft, updated 2027-03-24. Nothing is built, so every control is planned. Today guides block dates by hand. [E: signals/2026-11-18-guide-interviews.md]
```

After:

```
- **Baseline:** PRD-002, updated <the day it is applied>. Release 1 is live with the 50 pilot guides. Only R12 was read again, for a change that goes live no earlier than 2027-08-04. [E: decisions/DEC-065-tentative-times-stay-on-sale.md]
```

### 31. Confidence

Status: new.

Before:

```
- **Confidence:** low to medium (0.4), because R1 is reasoned, not measured. The prototype sessions and the pilot's first two weeks would change it.
```

After:

```
- **Confidence:** low (0.3), because R12 rests on PRD-002's Q9 (0.3), and R1 is reasoned, not measured. Asking guides what tentative means to them would change it.
```

### 32. Check date

Status: new.

Before:

```
- **Check date:** 2027-06-30, PRD-002's check date, as no release date is set.
```

After:

```
- **Check date:** 2027-09-14, DEC-065's check.
```

### 33. Change log

Status: new.

Before:

```
nothing above the newest line
```

After:

```
- <the day it is applied>: R12 now holds both ways an entry can mislead the read, and moves up with its impact. DEC-065.
```

### 34. Frontmatter

Status: new.

Before:

```
links: [PRD-002, DEC-007]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-007-checkout-under-way-completes.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-03-04-engineering-estimate.md, signals/2027-03-17-data-protection-adviser-second-note.md, signals/2026-11-18-guide-interviews.md]
evidence: 0.57
updated: 2027-03-24
graded: pass
```

After:

```
links: [PRD-002, DEC-007, DEC-065]
sources: [decisions/DEC-065-tentative-times-stay-on-sale.md, prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-007-checkout-under-way-completes.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-03-04-engineering-estimate.md, signals/2027-03-17-data-protection-adviser-second-note.md]
evidence: 0.57
updated: <the day it is applied>
graded: none
```

## Why each is needed

- **Rules 9 and 10** go together. Rule 9 alone would still close a date on a tentative time.
- **Rule 11** does not change. Only the decision it names does.
- **Rule 23** says rule 10 is looked at again above one in ten. That has happened, and the counts are gone. Counting on would break what the connect screen told guides.
- **Q9** is Sam Rivera's own question, due on 14 July so the build is ready when the second six weeks end.
- **INV-8** comes from rules 9 and 10. INV-1, INV-2 and INV-3 have to say "firm", or they would contradict it. INV-5 needs no new words, but waits on R12.
- **Its second case** shows rule 10 winning over rule 15, which says nobody can reopen a date while a calendar shows it as busy. A tentative time does not count as busy there. [I]
- **MOD-002 has no room**, at 1,499 of 1,500 words. So the retired count goes, some settled rows are shortened, and the change log keeps one line.
- **RISK-002 is full**, at 12 of 12 risks. So R12 now holds both: a tentative time that was real, and an all-day one that was not. Its impact goes up to high, because a seat can be sold twice.

## Two questions the new rule raises

1. **R12: is a tentative time over a booking a clash?** Recommended: yes, one message, as for a firm time. It costs guides some messages about bookings that never firm up. If not, a guide may miss a real double-booking. It can be settled with Q9.
2. **R13: on the first day, what if a date is closed by a tentative time and its calendar cannot be read?** Recommended: it stays closed until a read works, as rule 17 says. It costs those guides some more closed hours. If not, dates reopen on old news.

## Tested on a copy

Today only change 5 is in. The other changes were applied together to a copy of the workspace, on PRD-002 as it stands with its new rule 9.

| File | Words today | Words after | Limit | Size check |
|---|---|---|---|---|
| PRD-002 | 2,500 | 2,481 | 2,500 | ok |
| MOD-002 | 1,499 | 1,500 | 1,500 | ok, 7 invariants of 8 |
| RISK-002 | 822 | 869 | 1,200 | ok, 12 risks of 12 |

With every changed file and both decisions graded pass, the workspace check passes on the copy. Q9's answer will change rule 10 and take the question out, so test again then.

## Sam Rivera should know

- On the day this goes live, any date held only by a tentative time goes back on sale at the next read. Guides should hear before then.
- It goes live on 4 August at the earliest, the day after the second six weeks. Until then PRD-002, the stories and Waypoint all follow the old rule.
- Rule 25's message says "Your calendar is busy", and a tentative time over a booking still counts as a clash. Q9 should settle whether that stands.

## Not proposed

- The connect screen (rule 4) and rule 29 still speak of counts until 30 June 2027. That is past, but true for guides who read it. A new guide would be told of a count that has ended.
- RISK-002's other controls still say "Planned", though release 1 is live.
- The second six weeks are not in PRD-002. Its metrics and Order still read as one pilot.

## To draft with these, from the grade of 2027-07-01

Three small gaps in approved files, from `factory/runs/RUN-2027-07-01-3/grader-prd.md`. None is drafted yet, so none has a yes. Each goes to Sam Rivera before and after, with the changes above.

- **PRD-002, Decisions:** a line for rule 9's two-year limit and one for the accepted same-hours swap (F27).
- **STORY-028 and STORY-029:** STORY-029 AC4 and AC6 say that a mark drops when the number of entries changes. STORY-028 AC1 cites the rule that holds its words.
- **MOD-002 INV-1, with change 14:** a repeat closes dates for two years ahead.
