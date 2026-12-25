---
id: RUN-2026-12-22-22-drafts-2
type: run
title: Drafts for round 2, R1-5, R1-6, session 8 and the source check
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-22-22-review, RUN-2026-12-22-22-round-1, RUN-2026-12-22-23-review, PRD-001, PRD-001-grill, STORY-003, STORY-006, STORY-010, STORY-013, STORY-014, STORY-018, STORY-019, STORY-020, STORY-024]
sources: [factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-23/sam-review.md, factory/runs/RUN-2026-12-22-23/sam-round-1.md, factory/runs/RUN-2026-12-22-23/drafts.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md, stories/STORY-018-record-that-a-guide-has-left.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md, stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md]
updated: 2026-12-22
graded: none
light: amber
---

# Drafts for round 2, R1-5, R1-6, session 8 and the source check

These drafts do four things:

- S2-1 carries Sam Rivera's R1-5 answer into STORY-024: OQ1 is answered, its tags go from AC1, AC2, AC4, AC5 and their rows, and the answer is quoted as a ruling.
- S2-2 carries R1-6 into STORY-018: AC4 quotes the message, OQ2 is answered and goes, and its test and done line follow.
- S2-3 and S2-10 make two source-check fixes. S2-3 brings STORY-006 OQ1's quote of PRD-001 Q3 up to Q3 as it stands. S2-10 marks 21 example rows as copied.
- S2-8 and S2-9 carry grill session 8 into STORY-020 and STORY-019, quoting PRD-001 word for word as it stands after session 8.

`sam-round-2.md` in this folder has the items. Nothing here is applied.

The edits, counted with `grep -c '^Before:$'` on this file: 42, in 9 files, no new files. S2-1 to S2-3 hold edits 1 to 22, S2-8 holds 23 to 29, S2-9 holds 30, and S2-10 holds 31 to 42. Each before was made from the real file as applied on 2026-12-22. Each matches that file exactly once, in order.

S2-1 and S2-2 cite Sam Rivera's ruling from the run file `sam-review.md` for now. Session 8's round is drafting the decision file for R1-5 and R1-6 (S2-4). Once it exists, S2-1 and S2-2 will cite that file in place of the run file.

## What the checks found, on a copy

Run on a copy of the workspace with all 42 edits applied and PRD-001 as session 8 left it:

- `check-set.mjs` is clean.
- `count-words.mjs` passes every story these edits touch. STORY-006 has 399 words, 018 has 348, 019 has 396, 020 has 295 and 024 has 358. It fails only STORY-005, 007, 011 and 016, which R1-7 keeps.
- Every rule quote in the stories matches PRD-001.
- The rest is in `audit.md`.

## S2-1. STORY-024: Waypoint raises both alerts (R1-5)

Edit 1, STORY-024, frontmatter (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, factory/runs/RUN-2026-12-22-22/sam-review.md]
```

Edit 2, STORY-024, Acceptance criteria (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
- [ ] @STORY-024 @AC1 Given a departure closed under rule 11 that has bookings and no guide named, When it is "three working days before a balance on such a departure falls due", Then "support is alerted". (PRD-001: Rule 17, second sentence; D43) open: OQ1, OQ3, STORY-009 OQ1
- [ ] @STORY-024 @AC2 Given that alert, When support opens it, Then it shows each booking on the departure with its told marks and their dates, or none, so that support "reads a booking with no mark as not told". (PRD-001: Rule 17, second sentence; D44) open: OQ1
```

After:

```text
- [ ] @STORY-024 @AC1 Given a departure closed under rule 11 that has bookings and no guide named, When it is "three working days before a balance on such a departure falls due", Then Waypoint alerts support, as "support is alerted". (PRD-001: Rule 17, second sentence; D43; RUN-2026-12-22-22 R1-5) open: OQ3, STORY-009 OQ1
- [ ] @STORY-024 @AC2 Given that alert, When support opens it, Then it shows each booking on the departure with its told marks and their dates, or none, so that support "reads a booking with no mark as not told". (PRD-001: Rule 17, second sentence; D44)
```

Edit 3, STORY-024, Acceptance criteria (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
- [ ] @STORY-024 @AC4 Given a departure closed under rule 11 with no guide named, When it is "Seven days before such a departure starts", Then support is alerted to ask the office "to name one or to cancel with a full refund". (PRD-001: Rule 17, fifth sentence; D46) open: OQ1, OQ2
- [ ] @STORY-024 @AC5 Given such a departure, When the office names a guide before either alert falls due, Then neither alert goes. (PRD-001: Rule 17, second and fifth sentences) open: OQ1
```

After:

```text
- [ ] @STORY-024 @AC4 Given a departure closed under rule 11 with no guide named, When it is "Seven days before such a departure starts", Then Waypoint alerts support to ask the office "to name one or to cancel with a full refund". (PRD-001: Rule 17, fifth sentence; D46; RUN-2026-12-22-22 R1-5) open: OQ2
- [ ] @STORY-024 @AC5 Given such a departure, When the office names a guide before either alert falls due, Then neither alert goes. (PRD-001: Rule 17, second and fifth sentences)
```

Edit 4, STORY-024, Examples (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
| E1 | AC1 | Departure Wednesday 19 May 2027, closed by guide A's leaving on Monday 19 April 2027; traveller T1 booked, balance due Wednesday 5 May 2027; no guide named | Friday 30 April 2027 comes | Support is alerted. open: OQ1, OQ3, STORY-009 OQ1 | PRD-001: Rule 17, D43; illustrative: the dates and the traveller; calculated: 19 May 2027 less 14 days = 5 May 2027; three working days before, counted Monday to Friday (STORY-009 OQ1): 4, 3 May and 30 April |
| E2 | AC2 | E1's alert; T1's booking marked told on Tuesday 20 April 2027; traveller T4's booking with no mark | Support opens the alert | T1 with the mark of 20 April 2027; T4 with none. open: OQ1 | PRD-001: Rule 17, D44; copied: E1's departure; illustrative: T4 and the mark's date |
```

After:

```text
| E1 | AC1 | Departure Wednesday 19 May 2027, closed by guide A's leaving on Monday 19 April 2027; traveller T1 booked, balance due Wednesday 5 May 2027; no guide named | Friday 30 April 2027 comes | Waypoint alerts support. open: OQ3, STORY-009 OQ1 | PRD-001: Rule 17, D43; RUN-2026-12-22-22 R1-5; illustrative: the dates and the traveller; calculated: 19 May 2027 less 14 days = 5 May 2027; three working days before, counted Monday to Friday (STORY-009 OQ1): 4, 3 May and 30 April |
| E2 | AC2 | E1's alert; T1's booking marked told on Tuesday 20 April 2027; traveller T4's booking with no mark | Support opens the alert | T1 with the mark of 20 April 2027; T4 with none | PRD-001: Rule 17, D44; copied: E1's departure; illustrative: T4 and the mark's date |
```

Edit 5, STORY-024, Examples (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
| E4 | AC4 | E1's departure, no guide named | Wednesday 12 May 2027 comes | Support is alerted to ask the office to name a guide or cancel. open: OQ1, OQ2 | PRD-001: Rule 17, D46; copied: E1's departure; calculated: 19 May 2027 less 7 days = 12 May 2027 |
| E5 | AC5 | E1's departure | The office names guide B on Wednesday 28 April 2027 | No alert on 30 April or 12 May. open: OQ1 | PRD-001: Rule 17; copied: the dates, from E1 and E4; illustrative: the naming's date |
```

After:

```text
| E4 | AC4 | E1's departure, no guide named | Wednesday 12 May 2027 comes | Waypoint alerts support to ask the office to name a guide or cancel. open: OQ2 | PRD-001: Rule 17, D46; RUN-2026-12-22-22 R1-5; copied: E1's departure; calculated: 19 May 2027 less 7 days = 12 May 2027 |
| E5 | AC5 | E1's departure | The office names guide B on Wednesday 28 April 2027 | No alert on 30 April or 12 May | PRD-001: Rule 17; copied: the dates, from E1 and E4; illustrative: the naming's date |
```

Edit 6, STORY-024, Constraints (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
| Dependencies, Support's guidance and alerts after a leaving | “the alert before a balance date and seven days before a start, the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).” | why OQ1 asks |
```

After:

```text
| Dependencies, Support's guidance and alerts after a leaving | “the alert before a balance date and seven days before a start, the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).” | what support does with an alert, its guidance, not built here (Out of scope); the alert is Waypoint's, by the ruling below |
| Ruling, Sam Rivera, 2026-12-22, on who raises support's alerts | “Waypoint raises both alerts. Support cannot see that a departure has no guide named unless Waypoint tells it, and a traveller should not pay a balance, or turn up, for a trip nobody leads. The Dependencies line covers what support does with an alert, its guidance, not the alert itself.” | factory/runs/RUN-2026-12-22-22/sam-review.md, R1-5, answering whether Waypoint or support's own process raises the alerts (AC1, AC4, E1, E4) |
```

Edit 7, STORY-024, Open questions (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | Dependencies lists the alerts among "Support's guidance and alerts after a leaving", beside the guidance lines that are not built. Is the alert raised by Waypoint, as this story reads it, or by support's own process? If by support's, the alerts drop from the build and only the marks support reads stay. |
```

After:

```text
|---|---|---|
```

Edit 8, STORY-024, Links (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
- Grill record: `prds/PRD-001-grill.md`, session 4
```

After:

```text
- Grill record: `prds/PRD-001-grill.md`, session 4
- Rulings: `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-5
```

Edit 9, STORY-024, Build brief, Must hold (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
- AC1, E1: Rule 17; D43; open: OQ1, OQ3, STORY-009 OQ1
- AC2, E2: Rule 17; D44; open: OQ1
```

After:

```text
- AC1, E1: Rule 17; D43; R1-5; open: OQ3, STORY-009 OQ1
- AC2, E2: Rule 17; D44
```

Edit 10, STORY-024, Build brief, Must hold (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
- AC4, E4: Rule 17; D46; open: OQ1, OQ2
- AC5, E5: Rule 17; open: OQ1
```

After:

```text
- AC4, E4: Rule 17; D46; R1-5; open: OQ2
- AC5, E5: Rule 17
```

Edit 11, STORY-024, Build brief, First tests (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
| Unit | STORY-024 AC1: the balance alert falls three working days before | AC1, AC5, E1, E5 | No alert on 30 April for E1, or one for E5 | OQ1; the counting (STORY-009 OQ1) |
| Unit | STORY-024 AC4: the start alert falls seven days before | AC4, AC5, E4, E5 | No alert on 12 May for E4, or one for E5 | OQ1; the payout (OQ2) |
| Integration | STORY-024 AC2: the alert and the booking show the marks and the naming date | AC2, AC3, E2, E3 | A mark or its date missing, or no naming date beside T1's mark | OQ1 |
```

After:

```text
| Unit | STORY-024 AC1: the balance alert falls three working days before | AC1, AC5, E1, E5 | No alert on 30 April for E1, or one for E5 | the counting (STORY-009 OQ1) |
| Unit | STORY-024 AC4: the start alert falls seven days before | AC4, AC5, E4, E5 | No alert on 12 May for E4, or one for E5 | the payout (OQ2) |
| Integration | STORY-024 AC2: the alert and the booking show the marks and the naming date | AC2, AC3, E2, E3 | A mark or its date missing, or no naming date beside T1's mark | nothing: the test reads every booking on E1's departure |
```

Edit 12, STORY-024, Build brief, Done (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`):

Before:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1 is answered: if the alerts are support's own, AC1, AC4 and AC5 drop; OQ2's answer is in AC4's tags and OQ3's in AC1's: if the balance sits outside client money, it is held in the payment flow before any pilot (Q15). Then the hand-off note.
```

After:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ2's answer is in AC4's tags and OQ3's in AC1's: if the balance sits outside client money, it is held in the payment flow before any pilot (Q15). Then the hand-off note.
```

## S2-2. STORY-018: the office's message in Sam Rivera's words (R1-6)

Edit 13, STORY-018, frontmatter (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, factory/runs/RUN-2026-12-22-22/sam-review.md]
```

Edit 14, STORY-018, Acceptance criteria (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
- [ ] @STORY-018 @AC4 Given a guide on the account, When they record their own leaving, Then the office is sent a message at once, "with the departures it closed and the bookings on them"; with no guide logins (Q10), this criterion drops with AC1. (PRD-001: Rule 11; row 8; D48) open: OQ2, Q10
```

After:

```text
- [ ] @STORY-018 @AC4 Given a guide on the account, When they record their own leaving, Then the office is sent, at once, "[Guide's name] has recorded that they have left your account. These departures are closed to new bookings until you name another guide: [departures]. Bookings on them: [bookings]. Your list shows them in deadline order.", with the departures it closed and the bookings on them filled in; with no guide logins (Q10), this criterion drops with AC1. (PRD-001: Rule 11; row 8; D48; RUN-2026-12-22-22 R1-6) open: Q10
```

Edit 15, STORY-018, Examples (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
| E4 | AC4 | Guide A on the account, named on two departures with three bookings between them | Guide A records their own leaving from their own login | The office gets AC4's message at once, naming the two departures and the three bookings. open: OQ2, Q10 | PRD-001: Rule 11, row 8, D48; illustrative: the departures and bookings |
```

After:

```text
| E4 | AC4 | Guide A on the account, named on two departures with three bookings between them | Guide A records their own leaving from their own login | The office gets AC4's words at once, with guide A's name, the two departures and the three bookings filled in. open: Q10 | PRD-001: Rule 11, row 8, D48; RUN-2026-12-22-22 R1-6; illustrative: the departures and bookings |
```

Edit 16, STORY-018, Constraints (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
| Ruling, Sam Rivera, 2026-12-20, on who recorded it | “Yes, 'who' names the account.” | decisions/DEC-020-prd-001-story-rulings.md, call 11, answering "Does "who recorded it", in the guide's message, name the person holding the login or the account?" (AC2) |
```

After:

```text
| Ruling, Sam Rivera, 2026-12-20, on who recorded it | “Yes, 'who' names the account.” | decisions/DEC-020-prd-001-story-rulings.md, call 11, answering "Does "who recorded it", in the guide's message, name the person holding the login or the account?" (AC2) |
| Ruling, Sam Rivera, 2026-12-22, on the office's message | “[Guide's name] has recorded that they have left your account. These departures are closed to new bookings until you name another guide: [departures]. Bookings on them: [bookings]. Your list shows them in deadline order.” | factory/runs/RUN-2026-12-22-22/sam-review.md, R1-6, answering the words of the office's message (AC4, E4) |
```

Edit 17, STORY-018, Open questions (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given, only "a message saying so and who recorded it"; "who" names the account (Constraints). Sam Rivera to supply the words. |
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given for the office's message, only "a message at once with the departures it closed and the bookings on them". Sam Rivera to supply the words. |
```

After:

```text
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given, only "a message saying so and who recorded it"; "who" names the account (Constraints). Sam Rivera to supply the words. |
```

Edit 18, STORY-018, Links (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 11
```

After:

```text
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 11; `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-6
```

Edit 19, STORY-018, Build brief, Must hold (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
- AC4, E4: Rule 11; row 8; D48; open: OQ2, Q10
```

After:

```text
- AC4, E4: Rule 11; row 8; D48; R1-6's words; open: Q10
```

Edit 20, STORY-018, Build brief, First tests (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
| Integration | STORY-018 AC4: a guide's own record sends the office its message at once | AC4, E4 | No message, a late one, or one missing a departure or booking | The words (OQ2); Q10: pending if guides have no login |
```

After:

```text
| Integration | STORY-018 AC4: a guide's own record sends the office its message at once | AC4, E4 | No message, a late one, words other than AC4's, or one missing the guide's name, a departure or a booking | Q10: pending if guides have no login |
```

Edit 21, STORY-018, Build brief, Done (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Q10 is answered, and if guides have no login of their own, AC1 is dropped as D13's Why says, and AC3 by the story's own reading; OQ1's words are in AC2 and OQ2's in AC4, with their tests; Q2's answer is in AC2's tags. Then the hand-off note.
```

After:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Q10 is answered, and if guides have no login of their own, AC1 is dropped as D13's Why says, and AC3 by the story's own reading; OQ1's words are in AC2, with its test; Q2's answer is in AC2's tags. Then the hand-off note.
```


## S2-3. STORY-006: OQ1 quotes Q3 whole, a source-check fix

Edit 22, STORY-006, Open questions (`stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`):

Before:

```text
| OQ1 | owner call by 2027-03-05 (date: Q3's) | PRD-001 Q3: "How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, how many feeds carry busy times with no time zone (PRD-001 D23), and what do the read and its support load cost?" Sam Rivera answers through the engineering lead's estimate (DEC-002-C8). Asked here for how long before a broken feed is reported (and the feed formats: the grill record holds “Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.”) |
```

After:

```text
| OQ1 | owner call by 2027-03-05 (date: Q3's) | PRD-001 Q3: "How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, how many feeds carry busy times with no time zone (PRD-001 D23), what a feed's link opens to whoever holds it (PRD-001 D19), and what do the read, judging overlap again when a departure is edited (PRD-001 D20), and the read's support load cost?" Sam Rivera answers through the engineering lead's estimate (DEC-002-C8). Asked here for how long before a broken feed is reported (and the feed formats: the grill record holds “Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.”) |
```


## S2-8. STORY-020: grill session 8's lines, with G68's figure

AC3 quotes D57 as session 8 left it: rule 14's "while the departure is still clear of that time" and D57's second sentence. E5 and E6 say the departure is still clear; a new E8 gives G67's case with G68's figure, from rule 14's last tester line: "finds the second count up by one at the first read that works". The Edges line, the rule 14 quote, Must hold and First tests follow. E8 takes the next free id after E7, so no row is renumbered.
Edit 23, STORY-020, Acceptance criteria (`stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md`):

Before:

```text
- [ ] @STORY-020 @AC3 Given a departure closed by a tentative time held from a feed that cannot be read, When an edit moves the departure clear of that time, Then at the first read that works, whether it finds the time "still in the feed and clear of the departure, or gone from the feed or shown free", "the closure ends at that read as an edit's lift, uncounted, and its mark goes". (PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; Rule 6, first sentence; D50; D57) open: Q2, STORY-006 OQ1
```

After:

```text
- [ ] @STORY-020 @AC3 Given a departure closed by a tentative time held from a feed that cannot be read, When an edit moves the departure clear of that time, Then at the first read that works, whether it finds the time "still in the feed and clear of the departure, or gone from the feed or shown free", "while the departure is still clear of that time", "the closure ends at that read as an edit's lift, uncounted, and its mark goes"; "If a later edit has moved the departure back over that time by that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked". (PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; Rule 6, first sentence; D50; D57) open: Q2, STORY-006 OQ1
```

Edit 24, STORY-020, Examples (`stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md`):

Before:

```text
| E5 | AC3 | E4's departure and time; guide A's feed cannot be read | Guide A moves its start to 14:00, so it runs to 18:00; the next read works and finds the time still in the feed, tentative | Both counts unchanged at that read: the closure ends as an edit's lift, and its mark goes. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D50; D57; copied: E4's departure and new start |
| E6 | AC3 | E5's departure, edit and broken feed | Guide A moves its start to 14:00 and deletes the time before the feed can be read; the next read works and finds it gone | Both counts unchanged: the closure ends as an edit's lift, as in E5, not as a read's end. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D57; copied: E5's departure, edit and feed |
```

After:

```text
| E5 | AC3 | E4's departure and time; guide A's feed cannot be read | Guide A moves its start to 14:00, so it runs to 18:00; the next read works and finds the time still in the feed, tentative | Both counts unchanged at that read, with the departure still clear of the time: the closure ends as an edit's lift, and its mark goes. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D50; D57; copied: E4's departure and new start |
| E6 | AC3 | E5's departure, edit and broken feed | Guide A moves its start to 14:00 and deletes the time before the feed can be read; the next read works and finds it gone | Both counts unchanged: with the departure still clear of the time, the closure ends as an edit's lift, as in E5, not as a read's end. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D57; copied: E5's departure, edit and feed |
```

Edit 25, STORY-020, Examples (`stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md`):

Before:

```text
| E7 | AC4 | E1's two departures; the time still marked tentative on 23 June 2027, week six of a pilot that started on 12 May 2027 | The week-six export is taken | Both closures in the first count only; second count unchanged. open: Q2, STORY-006 OQ1 | PRD-001: Goals and success metrics, the note on the tentative row; D8; illustrative: the pilot's start; calculated: 12 May 2027 + 42 days = 23 June 2027 |
```

After:

```text
| E7 | AC4 | E1's two departures; the time still marked tentative on 23 June 2027, week six of a pilot that started on 12 May 2027 | The week-six export is taken | Both closures in the first count only; second count unchanged. open: Q2, STORY-006 OQ1 | PRD-001: Goals and success metrics, the note on the tentative row; D8; illustrative: the pilot's start; calculated: 12 May 2027 + 42 days = 23 June 2027 |
| E8 | AC3 | E5's departure, edit and broken feed | Guide A moves its start to 14:00, then back to 09:00, and deletes the time, all before the feed can be read; the next read works and finds it gone | Second count up by one at that read: the departure is back over the time, so no edit lifts the close, and the closure ends as a read's end, never marked. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, its last tester line; D57; copied: E5's departure, edit and feed; illustrative: the move back to 09:00; calculated: 09:00 + 4 hours = 13:00, over the time's 10:00 to 11:00 |
```

Edit 26, STORY-020, Examples (`stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md`):

Before:

```text
Edges: removal E1, leaving E2, untying E3; an edit that lifts at once E4; after a broken feed, the time still there E5 or gone E6; still tentative at week six E7.
```

After:

```text
Edges: removal E1, leaving E2, untying E3; an edit that lifts at once E4; after a broken feed, with the departure still clear, the time still there E5 or gone E6, and with the departure moved back over it before the read E8; still tentative at week six E7.
```

Edit 27, STORY-020, Constraints (`stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md`):

Before:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | fourth sentence (AC1 to AC3); Home: STORY-019 |
```

After:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it while the departure is still clear of that time, whether the time is then still in the feed or gone; and a tester who then moves it back over that time before a read works, and deletes the time, finds the second count up by one at the first read that works (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | fourth sentence (AC1 to AC3); Home: STORY-019 |
```

Edit 28, STORY-020, Build brief, Must hold (`stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md`):

Before:

```text
- AC3, E5, E6: Rule 14; Rule 2; Rule 6, first sentence; D50; D57; open: Q2, STORY-006 OQ1
```

After:

```text
- AC3, E5, E6, E8: Rule 14; Rule 2; Rule 6, first sentence; D50; D57; open: Q2, STORY-006 OQ1
```

Edit 29, STORY-020, Build brief, First tests (`stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md`):

Before:

```text
| Unit | STORY-020 AC2: an edit that lifts a close, at once or at the first read that works, counts nothing | AC2, AC3, E4 to E6 | Either count changed, E4's mark kept after the edit, or E5's or E6's kept after the read that works | Q2; STORY-006 OQ1 |
```

After:

```text
| Unit | STORY-020 AC2: an edit that lifts a close, at once or at the first read that works, counts nothing | AC2, AC3, E4 to E6 | Either count changed, E4's mark kept after the edit, or E5's or E6's kept after the read that works | Q2; STORY-006 OQ1 |
| Unit | STORY-020 AC3: a departure moved back over the time before the first read that works counts as a read's end | AC3, E8 | The second count unchanged at E8's read, the close lifted by an edit, or a count changed before that read | Q2; STORY-006 OQ1 |
```


## S2-9. STORY-019: the rule 14 quote

Rule 14 quoted whole as session 8 left it. Nothing else in STORY-019 changes for session 8.
Edit 30, STORY-019, Constraints (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | Home: STORY-019; fourth sentence: STORY-020 |
```

After:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it while the departure is still clear of that time, whether the time is then still in the feed or gone; and a tester who then moves it back over that time before a read works, and deletes the time, finds the second count up by one at the first read that works (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | Home: STORY-019; fourth sentence: STORY-020 |
```


## S2-10. The copied marks, 21 rows in 6 stories

Each row that reuses another row's value says so in its Source cell, as the source check's check f asks. STORY-013 E1 reuses nothing, so it is marked illustrative.
Edit 31, STORY-003, Examples (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
| E4 | AC3 | E1's departure, closed by hand too, busy time still in the feed | The guide presses reopen | AC3's words; stays closed | PRD-001: Rule 5, row 4; DEC-020 calls 2 and 15 |
```

After:

```text
| E4 | AC3 | E1's departure, closed by hand too, busy time still in the feed | The guide presses reopen | AC3's words; stays closed | PRD-001: Rule 5, row 4; DEC-020 calls 2 and 15; copied: the departure, from E1 |
```

Edit 32, STORY-003, Examples (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
| E7 | AC6 | E3's departure, busy time gone | The guide reopens it by hand | Open | PRD-001: Scope, Block for a solo guide; DEC-020 calls 2 and 15 |
| E8 | AC3 | E1's departure, not closed by hand, busy time still in the feed | The guide presses reopen | AC3's words; stays closed | PRD-001: Rule 5, row 4 |
```

After:

```text
| E7 | AC6 | E3's departure, busy time gone | The guide reopens it by hand | Open | PRD-001: Scope, Block for a solo guide; DEC-020 calls 2 and 15; copied: the departure, from E3 |
| E8 | AC3 | E1's departure, not closed by hand, busy time still in the feed | The guide presses reopen | AC3's words; stays closed | PRD-001: Rule 5, row 4; copied: the departure, from E1 |
```

Edit 33, STORY-006, Examples (`stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`):

Before:

```text
| E3 | AC3 | E1's feed, failing past the time Q3 sets | The next read fails | The guide is told the feed failed, and its last read. open: OQ1, OQ2 | PRD-001: Scope, When a feed breaks |
```

After:

```text
| E3 | AC3 | E1's feed, failing past the time Q3 sets | The next read fails | The guide is told the feed failed, and its last read. open: OQ1, OQ2 | PRD-001: Scope, When a feed breaks; copied: the feed, from E1 |
```

Edit 34, STORY-010, Examples (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| E2 | AC2 | E1's departure, chosen to close | The next read | Closed. open: Q10 | PRD-001: Rule 3 |
```

After:

```text
| E2 | AC2 | E1's departure, chosen to close | The next read | Closed. open: Q10 | PRD-001: Rule 3; copied: the departure, from E1 |
```

Edit 35, STORY-010, Examples (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| E10 | AC3 | E1's departure, marked keep open (AC3's words); E1's busy time | The next read | Stays open. open: Q10 | PRD-001: Rule 3, D3 |
| E11 | AC4 | E1's departure | Guide A tries to choose | Row 3's words; the choice stays. open: Q10 (note: the story's own reading, past Q10's Blocks cell) | PRD-001: row 3 |
| E12 | AC5 | E2's departure | Guide A opens it | Guide A sees it is chosen to close. open: Q10 (note: the story's own reading, past Q10's Blocks cell) | PRD-001: row 3 |
| E13 | AC6 | E2's closed departure, busy time still in the feed | The office sets it to open | Rule 5's office words and row 3's saved-choice words; stays closed; the choice is kept, so once the busy time clears, a later busy time leaves it open. open: Q10 | PRD-001: Rule 5, row 3, D25 |
| E14 | AC7 | E2's closed departure | Guide A deletes the busy time; the next read works | Open again. open: Q10 | PRD-001: Rule 5, Rule 6, Rule 13, Rule 11 |
| E15 | AC8 | E1's departure, no choice made; the list seen | The office sets it to close | The choice holds at the next read; a switch to close over a held busy time is STORY-021's. open: Q10 | PRD-001: row 3, D2 |
```

After:

```text
| E10 | AC3 | E1's departure, marked keep open (AC3's words); E1's busy time | The next read | Stays open. open: Q10 | PRD-001: Rule 3, D3; copied: the departure and the busy time, from E1 |
| E11 | AC4 | E1's departure | Guide A tries to choose | Row 3's words; the choice stays. open: Q10 (note: the story's own reading, past Q10's Blocks cell) | PRD-001: row 3; copied: the departure, from E1 |
| E12 | AC5 | E2's departure | Guide A opens it | Guide A sees it is chosen to close. open: Q10 (note: the story's own reading, past Q10's Blocks cell) | PRD-001: row 3; copied: the departure, from E2 |
| E13 | AC6 | E2's closed departure, busy time still in the feed | The office sets it to open | Rule 5's office words and row 3's saved-choice words; stays closed; the choice is kept, so once the busy time clears, a later busy time leaves it open. open: Q10 | PRD-001: Rule 5, row 3, D25; copied: the closed departure, from E2 |
| E14 | AC7 | E2's closed departure | Guide A deletes the busy time; the next read works | Open again. open: Q10 | PRD-001: Rule 5, Rule 6, Rule 13, Rule 11; copied: the closed departure, from E2 |
| E15 | AC8 | E1's departure, no choice made; the list seen | The office sets it to close | The choice holds at the next read; a switch to close over a held busy time is STORY-021's. open: Q10 | PRD-001: row 3, D2; copied: the departure, from E1 |
```

Edit 36, STORY-010, Examples (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| E17 | AC7 | E16's departure | Guide A deletes the tentative time; the next read works | Open again. open: Q10, STORY-006 OQ1 | PRD-001: Rule 5 |
| E18 | AC6 | E2's closed departure, busy time still in the feed | The office presses reopen | Rule 5's office words; stays closed. open: Q10 | PRD-001: Rule 5, row 4 |
```

After:

```text
| E17 | AC7 | E16's departure | Guide A deletes the tentative time; the next read works | Open again. open: Q10, STORY-006 OQ1 | PRD-001: Rule 5; copied: the departure, from E16 |
| E18 | AC6 | E2's closed departure, busy time still in the feed | The office presses reopen | Rule 5's office words; stays closed. open: Q10 | PRD-001: Rule 5, row 4; copied: the closed departure, from E2 |
```

Edit 37, STORY-013, Examples (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| E1 | AC1 | Guide A with their own feed, the company feed tied to guide A, and a busy time that closed a departure | The office records guide A has left (STORY-018) | Guide A's feed removed, the company feed untied, every busy time held for guide A deleted; the block lifts at the next refresh, but the departure stays closed under AC2 while it names guide A (E2). open: Q10, Q2 | PRD-001: Rule 11, Rule 7, Scope, Remove a feed |
```

After:

```text
| E1 | AC1 | Guide A with their own feed, the company feed tied to guide A, and a busy time that closed a departure | The office records guide A has left (STORY-018) | Guide A's feed removed, the company feed untied, every busy time held for guide A deleted; the block lifts at the next refresh, but the departure stays closed under AC2 while it names guide A (E2). open: Q10, Q2 | PRD-001: Rule 11, Rule 7, Scope, Remove a feed; illustrative: guide A, the feeds and the busy time |
```

Edit 38, STORY-013, Examples (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| E9 | AC2 | E2's departure, guide A still named | E1; then the office tries to reopen it by hand | Closed by the leaving; the reopen is refused while guide A is named. open: Q10 | PRD-001: Rule 11, row 10; DEC-020 call 33 |
```

After:

```text
| E9 | AC2 | E2's departure, guide A still named | E1; then the office tries to reopen it by hand | Closed by the leaving; the reopen is refused while guide A is named. open: Q10 | PRD-001: Rule 11, row 10; DEC-020 call 33; copied: the departure, from E2 |
```

Edit 39, STORY-014, Examples (`stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`):

Before:

```text
| E2 | AC2 | E1's departure, closed by hand; no busy time over it | Guide A tries to reopen it | AC2's words; stays closed. open: Q10 | PRD-001: row 10, Rule 5; DEC-020 call 9 |
```

After:

```text
| E2 | AC2 | E1's departure, closed by hand; no busy time over it | Guide A tries to reopen it | AC2's words; stays closed. open: Q10 | PRD-001: row 10, Rule 5; DEC-020 call 9; copied: the departure, from E1 |
```

Edit 40, STORY-014, Examples (`stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`):

Before:

```text
| E4 | AC1 | E1's departure, open | The office closes it by hand | Closed to new bookings (the story's own reading). open: Q10 | PRD-001: row 10 |
```

After:

```text
| E4 | AC1 | E1's departure, open | The office closes it by hand | Closed to new bookings (the story's own reading). open: Q10 | PRD-001: row 10; copied: the departure, from E1 |
```

Edit 41, STORY-014, Examples (`stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`):

Before:

```text
| E6 | AC5 | E1's departure, closed by hand; no busy time over it; guide A still on the account | The office reopens it | Open. open: Q10 | PRD-001: Rule 13, row 10, Rule 6, Rule 11; STORY-013 AC5; DEC-020 call 9 |
```

After:

```text
| E6 | AC5 | E1's departure, closed by hand; no busy time over it; guide A still on the account | The office reopens it | Open. open: Q10 | PRD-001: Rule 13, row 10, Rule 6, Rule 11; STORY-013 AC5; DEC-020 call 9; copied: the departure, from E1 |
```

Edit 42, STORY-019, Examples (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| E4 | AC3 | E3's two departures and tentative time | Guide A marks it free; the next read works | Second count up by two. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, its test |
| E5 | AC3 | E3's two departures and tentative time | Guide A deletes it; the next read fails, the one after works | Unchanged at the failed read; up by two at the read that works. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, Rule 6 |
```

After:

```text
| E4 | AC3 | E3's two departures and tentative time | Guide A marks it free; the next read works | Second count up by two. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, its test; copied: the two departures and the tentative time, from E3 |
| E5 | AC3 | E3's two departures and tentative time | Guide A deletes it; the next read fails, the one after works | Unchanged at the failed read; up by two at the read that works. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, Rule 6; copied: the two departures and the tentative time, from E3 |
```

