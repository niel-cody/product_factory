---
id: RUN-2026-12-21-14-review
type: run
title: Sam Rivera's answers to round 11, the RISK-001 rework
status: draft
station: grill
owner: Sam Rivera
links: [RISK-001, PRD-001, PRD-001-grill, CTX-001, CTX-002, CTX-003, DEC-007, DEC-024, DEC-025, MOD-001, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-016, STORY-017, STORY-018, RUN-2026-12-21-13-grade]
sources: [factory/runs/RUN-2026-12-21-14/sam-round-11.md, factory/runs/RUN-2026-12-21-14/drafts.md, factory/runs/RUN-2026-12-21-14/lens-returns.md, factory/runs/RUN-2026-12-21-14/lens-return-money.md, factory/runs/RUN-2026-12-21-14/lens-return-legal-and-risk.md, factory/runs/RUN-2026-12-21-14/lens-return-operations.md, factory/runs/RUN-2026-12-21-14/lens-return-safety.md, factory/runs/RUN-2026-12-21-13/grader.md, factory/runs/RUN-2026-12-21-11/sam-review.md, prds/RISK-001-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/product-brief.md, context/strategy.md, context/glossary.md, decisions/DEC-007-checkout-under-way-completes.md, models/MOD-001-departure-availability.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-booking-funnel.csv, stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md, stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md, stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md, stories/STORY-018-record-that-a-guide-has-left.md, record/track-record.md]
updated: 2026-12-21
graded: none
light: amber
---

# Sam Rivera's answers to round 11, the RISK-001 rework

I read the product brief and the strategy first, then the failed grade in RUN-2026-12-21-13, the four lens returns and every item in `drafts.md` in full, before and after. For each item I opened the real file it changes. I read PRD-001 in full, because most of the new rows read it. I did not read `input.md` or `audit.md`.

## The befores

Every before matches its real file exactly once. I checked each one, and each part (a) to (f), by an exact text match, not by eye. No after is in any file yet, so nothing has been applied early.

- R11-59 and R11-60 match too, but their drafts nest the policy reply's own fences inside the draft's fence. Read as fenced, the before and the after are both the third reply's Reply line alone, so a straight apply changes nothing. The words are right; I answer each as a change only to give the same words with clean fences.
- `lens-returns.md` holds each of the four lens files word for word; the only lines that differ are the table headers, which differ only by heading marks.

I checked the counts the items rely on, on a scratch copy with every item applied as I answer it below:

- RISK-001's body holds 24 cited, 35 inferred and 5 assumed today, 0.38. With every item applied as I answer it, it holds 59, 62 and 8: 59 of 129, 0.46. As drafted it would be 59 of 128, also 0.46. So R11-21's 0.46 stands.
- DEC-007 holds 3 cited and 6 inferred today, 0.33. R11-63 makes it 4 of 10, 0.4, as drafted.
- The workspace check on that copy fails on the three gates the drafts name, and on nothing else these items cause: `prds/PRD-001-grill.md`, `prds/PRD-001-guide-calendar-sync.md` and, new, `decisions/DEC-007-checkout-under-way-completes.md`, each until its own grade passes. The copy sat outside the repo, so its relative links to the council files also failed; that is where the copy sat, not the items.
- The hedge check on RISK-001, the glossary, the product brief and DEC-007, as I answer them, finds nothing.

## My answers

53 yes, 0 no, 12 changes. A yes covers only the text I read in `drafts.md`. A change replaces the drafted after with the text under "Replacement text", in full.

| Item | What it changes | Sam Rivera's answer |
|---|---|---|
| R11-1 | Header, Subject | Yes. PRD-001's frontmatter reads in-review, updated 2026-12-21, graded none, and its change log shows the approval of 2026-12-20 with rules 1 to 14 and D1 to D17. |
| R11-2 | Header, the three controls chosen for R1 to R3 | Yes. Each bullet reads its rule as PRD-001 holds it, and its decision's Who and when line. |
| R11-3 | Waiting for a person, R2 | Yes. R2 stays queued Amber until Q11, and the safety lens's point is named with GS4-3. |
| R11-4 | Output contract, Baseline | Yes. |
| R11-5 | Output contract, Trade-off | Change. "Most of their proposed controls" is not right: every one of R20 to R25 rests on grill session 4. The list of other rows also leaves out R34 and R35, which rest on GS4-1 and GS4-2. |
| R11-6 | R3, "that worked" | Yes. Scope and D23 say it word for word. |
| R11-7 | R1, what holds with rule 16 | Yes. |
| R11-8 | F9, the mark on each closure | Yes. Rule 14 and D31 keep it, with no time. |
| R11-9 | Header, rules 1 and 4 | Yes. |
| R11-10 | Header, support's count and D25 | Yes. Dependencies says both halves as quoted, and rule 3 and row 3 hold D25. |
| R11-11 | F2, F4, F8, F12 and F14 | Yes. |
| R11-12 | F17 to F19 | Change. F18 names a read's close and a leaving's only. Rule 4 and D21 refuse a held seat at any close, and the cut list relies on an edit's close being one. F18 names an edit as well. |
| R11-13 | Kinds ruled out | Yes. The glossary's Hold row says a hold takes no payment. |
| R11-14 | Header, Lenses | Yes. It matches how each return says it ran. |
| R11-15 | Output contract, Confidence | Yes. R20 and R24, at 0.3, are the lowest high-impact confidence in the register. |
| R11-16 | R2, rule 15 named | Yes. |
| R11-17 | R4, a clash as D28 reads it | Yes, (b) included. Contacting the traveller the day the checkout completes reaches them before any guide cancels, not after. I accept that it waits on Q12. |
| R11-18 | R13, the site support sees | Yes. |
| R11-19 | R14, D25 | Yes. |
| R11-20 | R17, the count reads high or low | Change. MOD-001 says INV-10 is still to be walked again at the model station, so the mover cannot read as if that walk exists. |
| R11-21 | Frontmatter: links, evidence, sources | Yes. Each of DEC-021, DEC-022 and DEC-024 to DEC-026 is graded pass, and 0.46 holds with my changes. |
| R11-22 | Glossary, Maximum group size | Yes. Two of the six guides interviewed name a ratio, and none says how often. |
| R11-23 | Glossary, Outfitter | Yes. Two outfitters were interviewed; one has an office manager and the owner runs the other. |
| R11-24 | Glossary, change log | Yes. |
| R11-25 | R11, Impact | Yes, with R11-22. |
| R11-26 | PRD-001 Users, roles line | Yes, with R11-23. |
| R11-27 | PRD-001 change log line | Yes. |
| R11-28 | STORY-009 quote | Yes. |
| R11-29 | STORY-010 quote | Yes. |
| R11-30 | STORY-011 quote | Yes. |
| R11-31 | STORY-012 quote | Yes. |
| R11-32 | STORY-013 quote | Yes. |
| R11-33 | STORY-016 quote | Yes. |
| R11-34 | STORY-017 quote | Yes. |
| R11-35 | STORY-018, opening line and quote | Yes. |
| R11-36 | RISK-001 change log | Change. The sweep line says `links` name DEC-021, DEC-022 and DEC-026, but R11-21 also adds DEC-024 and DEC-025, and DEC-024 to `sources`. The line also leaves out the support count bullet, and my changes need a line of their own. |
| R11-37 | R5 and R11, Confidence | Yes. |
| R11-38 | R2, S1 merged | Yes. It matches S1, and I answer GS4-3 as it proposes. |
| R11-39 | R20, consumer law and the terms | Yes. |
| R11-40 | R21, a checkout under way at an edit's close | Yes. |
| R11-41 | R22, no qualification on record | Yes. |
| R11-42 | R23, an award narrower than the activity | Yes. |
| R11-43 | R24, payout after a leaving | Yes. |
| R11-44 | R25, an activity edited after naming | Yes. |
| R11-45 | R26, a booking after a leaving no list shows | Yes. |
| R11-46 | R27, a lapse after the check | Change. It follows my answer to GS4-7: the expiry check at naming yes, the close at the yearly check not yet. |
| R11-47 | R28, one of two guides removed | Yes. |
| R11-48 | R29, the guide not alerted | Change, rated lower: likelihood Medium, not High. It needs a hold to be live when a close lands, the same condition R31 rates Medium. "Nothing in the normal path" covers the guide not looking, not the hold being live. Impact, control and confidence stay. |
| R11-49 | R30, a held seat on a departure that reopens | Change. It follows my answer to GS4-9: the question waits on the terms being read. |
| R11-50 | R31, the 48 hours in the terms | Yes. |
| R11-51 | R32, nobody tells the traveller | Yes. |
| R11-52 | R33, an edit that makes a double-booking | Change. The interview says the owner "cancels whole days" when the weather turns and "cancels or moves by 7am". "Guides move whole days" says more than that. Rating stays Medium. |
| R11-53 | R34, late checkouts and Q12 | Change. Round 11 lists R34 as resting on GS4-1, but the row does not say so. |
| R11-54 | R35, a traveller not told the guide changed | Yes. Ticket 48318 says what the row says. |
| R11-55 | R36, a refused held seat recorded nowhere | Yes. |
| R11-56 | R37, no words for a refused held seat | Yes. |
| R11-57 | Cut list | Change, to the insurance row only. A cut line that says no lens has read it does not close it. It keeps the safety lens's words and adds my ruling and where it goes. |
| R11-58 | Policy reply 1 | Yes. |
| R11-59 | Policy reply 4 | Change, fences only. The words are as drafted. |
| R11-60 | Policy reply 5 | Change, fences only. The words are as drafted. |
| R11-61 | Header, five replies | Yes. Five, with R11-59 and R11-60 as I give them. |
| R11-62 | PRD-001 D6, Who and when | Yes. It keeps what was said and adds what D28 now keeps. |
| R11-63 | DEC-007 | Yes. I accept DEC-007 going to graded none until it is graded again. |
| R11-64 | Product brief, outfitters | Yes. I accept the brief going back to in-review for one fact: it should say what the interviews show. |
| R11-65 | Product brief, "less often" | Yes, with R11-64. It means the same and names what a check would measure. |

Apply order stands as the drafts set it: R11-56 down to R11-39, and R11-60 before R11-59. I tried that order on the scratch copy and every before still matched once at its turn.

## Replacement text
### R11-5. Output contract, Trade-off

In place of the drafted after, the whole row. Only the second-last sentence changes. No count changes.

After:

```text
| Trade-off | Each proposed control's cost is in its row: most are a message, a line of copy or one setting; R1, R2 and R3 add build to an estimate that does not exist yet (Q3). [I] Sam Rivera chose R1's and R3's controls on 2026-12-21 (PRD-001 D19, D23), so neither is left uncovered. [E: prds/PRD-001-guide-calendar-sync.md] R3's choice turned down a per-feed zone setting, which comes back to Sam Rivera if Q3 finds zone-less times common. [E: prds/PRD-001-guide-calendar-sync.md] Meanwhile a guide whose calendar cannot add a zone closes the right hours by hand. [I] R2's control, chosen the same day (PRD-001 D18), runs only if Q11 finds the sign-up records hold which activities each qualification covers, by 2027-05-12. [E: prds/PRD-001-guide-calendar-sync.md] Until then R2 stays open and queued Amber, because the register accepts no high-impact risk itself; if the records do not hold them, R2 comes back to Sam Rivera, to choose again or to leave it as an accepted risk, in Sam Rivera's name and dated. R20 to R25, from the lens returns in RUN-2026-12-21-14, are high impact with no control and are queued Amber for Sam Rivera; none is an accepted risk until Sam Rivera says so, in Sam Rivera's name and dated. Each of their proposed controls asks PRD-001 to change, as do those of R26 to R28, R30 to R32, R34 and R35, so each rests on a question for grill session 4 and costs what its row says. R17 and R19 keep only the PRD's own pilot counts as their control, at the cost their rows name. |
```

### R11-12. Flows: F17 to F19

In place of the drafted after. Only F18 changes: "a read, an edit or a guide's leaving". No count changes.

After:

```text
| F16 A freelance guide's personal calendar holds busy times from work for other outfitters | personal data | PRD-001 D2; Risks, Regulation | security and privacy, legal and risk |
| F17 An edit to a departure's date, start time, length or meeting point judges overlap again at once against the busy times already held, closing the departure or lifting a close, on an outfitter departure as the office has chosen; a checkout under way when an edit closes the departure is left to today's behaviour | promise, money | Rule 2; PRD-001 D20; PRD-001-grill, session 2, Assumptions now on the record | money, legal and risk, operations |
| F18 Paying for a seat held before a read, an edit or a guide's leaving closes the departure is refused as a new booking; the held seat shows as a clash, and the guide, not Waypoint, tells the traveller | promise | Rules 4 and 11; PRD-001 D21 | legal and risk, operations |
| F19 A checkout already started when a guide's leaving closes the departure completes, its deposit is taken, and its booking stands with no new notice to the office | money, promise | Rule 11; PRD-001 D22 | money, legal and risk, operations |
```

### R11-20. R17

In place of the drafted after, the whole row. Only the Confidence cell changes. No count changes.

After:

```text
| R17 | Tentative times that never firm up close departures that could have sold, and guides lose bookings | F11; Rule 2; PRD-001 D7; Rule 14 | Medium [A]: no file shows how many tentative times firm up | Medium [I]: lost bookings, the cost one guide already pays by blocking to stay safe: "I'm losing bookings to protect myself from double-bookings." [E: signals/2026-11-18-guide-interviews.md] | Rule 14's count, read at week six; above one in ten, Rule 2 is looked at again (D7). The share can read high, since a time that moves off a departure as it firms up counts as never firmed up, and low, since closures whose times are deleted, still held at week six or ended by an edit count only in the whole (Goals and success metrics, the note on the tentative row; D33) | No new control: the pilot count is the check, at the cost of a pilot's worth of lost bookings if it reads high | Sam Rivera | 2027-06-30 | medium (0.5), no higher than the grill's session 3 risk on the share (0.5): the week-six count reads it, and MOD-001's walk of INV-10 under D33, still to be done at the model station, would show how far the share can move |
```

### R11-36. RISK-001 change log

In place of the drafted after: seven lines at the top, not six. The new first line records my changes; the sweep line names DEC-024, DEC-025 and the support count. Change log lines carry no labels.

After:

```text
- 2026-12-21 · RUN-2026-12-21-14, on Sam Rivera's answers to round 11: F18 names an edit's close beside a read's and a leaving's; R29's likelihood reads medium, as R31's does for the same live hold; R33's likelihood cites the guide interview as it reads; R17's mover says MOD-001's walk of INV-10 under D33 is still to be done; R27's proposed control leaves a close at the yearly check until Q11 says what that check does on a lapse; R30's control waits on the terms being read (GS4-4); R34 names GS4-1; the trade-off names every row that rests on grill session 4; the insurance lapse's cut line says where it goes.
- 2026-12-21 · RUN-2026-12-21-14, from the lens returns on F17 to F19 and on F8 under rule 15 (money, legal and risk, operations and safety, each run apart from the others): R20 to R37 added, six of them high impact with no control and queued Amber; the safety lens's finding that Q11 does not gate the pilot merged into R2, whose likelihood rises to medium and confidence falls to 0.4; the cut list names what the lenses cut and merged; the first policy reply covers an edit's close, and two replies are added, for a refused held seat and for a booking on a departure closed after a leaving; the header, the trade-off and the confidence name the returns, and the register's band falls to low (0.3).
- 2026-12-21 · RUN-2026-12-21-14, after the grade in RUN-2026-12-21-13, finding 1: the header, the baseline and the trade-off name PRD-001 at in-review, updated 2026-12-21, graded none, after grill sessions 2 and 3; the first draft's version is kept in one line; the header says which rows were read on which version and lists the controls Sam Rivera chose for R1 to R3 on 2026-12-21, R2's not in place until Q11, so R2 stays queued Amber until Q11; the trade-off names Sam Rivera where it gave a pronoun.
- 2026-12-21 · RUN-2026-12-21-14, after the same grade, findings 2 and 3: R3's control reads "whose last read that worked"; R1's risk says what holds with rule 16 in place, and its flow names rule 16 and the last row of who may change it; F9 names the mark on each closure.
- 2026-12-21 · RUN-2026-12-21-14, from the sweep of every row and flow against PRD-001 as it stands: the header's controls follow rules 1, 3 and 4 and the Dependencies line on what support's record and the booking records keep (D6, D21, D24, D25, D28, D31); F2, F4, F8, F12 and F14 cite D18, D19, D21, D23 and D25; R2 names rule 15; R4 reads a clash as D28 does; R13 names the site support sees; R14 names D25; R17 says its count can read high or low (D33); R5's and R11's confidence say what support's record keeps (D28); `links` name DEC-021, DEC-022, DEC-024, DEC-025 and DEC-026, and `sources` DEC-024; the evidence share is recounted.
- 2026-12-21 · RUN-2026-12-21-14: flows F17 to F19, from PRD-001 D20, D21 and D22, with the lenses that read them and the kinds of flow ruled out.
- 2026-12-21 · RUN-2026-12-21-14, after the hedge check on the glossary: R11's impact reads "can follow a safety ratio", as the glossary's Maximum group size row would.
- 2026-12-21 · RUN-2026-12-21-11, after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9, on Sam Rivera's answers: R9 names the mark on each closure, as PRD-001 Q2 and Risks do (D31); R1's review moves to 2027-03-05, the date of the engineering estimate (Q3) its confidence names; R2's review moves to 2027-05-12, the date of Q11, which says before the pilot starts whether its control can run, and its confidence names Q11.
```

### R11-46. R27

In place of the drafted after, with R19 as its anchor. Only the proposed control changes. Same labels: two `[E]` and two `[I]`.

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R27 | Rule 15 reads the qualification as Waypoint last checked it, at sign-up or at the yearly check, so up to a year old, and nothing checks it after naming; the grill left a lapse after naming to the yearly check as an assumption, so an award that lapsed since the last check passes, and a departure named months ahead keeps a guide whose award lapses before it runs | F8; Rule 15; PRD-001 D18; PRD-001-grill, session 2, Assumptions now on the record | Medium [I]: dated awards lapse between yearly checks, and the office manager interviewed asks Waypoint for a warning before a guide's first aid certificate expires, not after [E: signals/2026-11-18-guide-interviews.md] | High [I]: travellers led by a guide whose award has lapsed, the harm R2 rates | The check at sign-up and every year [E: signals/2026-11-24-support-thread-export.md], which catches a lapse up to a year late | Rule 15 reads each award's expiry date, if the record holds one (added to Q11), and refuses a guide whose award expires before the departure ends; Q11 also asks what the yearly check does today when it finds a lapse, and whether a lapse found then closes that guide's outfitter departures as rule 11 closes a leaver's comes back to Sam Rivera with that answer; an expiry field and a refusal now, perhaps one trigger later; rests on a question for grill session 4 (GS4-7) | Sam Rivera | 2027-05-12 | low (0.4), as Q11: whether the records hold an expiry date settles the control |
```

### R11-48. R29

In place of the drafted after, with R19 as its anchor. Only the likelihood changes. Adds one `[E]` and two `[I]`, one `[I]` more than drafted; the share stays 0.46.

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R29 | When a close refuses payment for a held seat, the seat shows to the guide as a clash, but no rule alerts the guide or says when, and a hold ends after 48 hours with no reminder to anyone, so a guide who does not look in time never tells the traveller, who is refused at payment and hears from nobody | F18; Rule 4; PRD-001 D21 | Medium [I]: needs a hold to be live when a close lands, as R31 does; once it is, nothing in the normal path alerts the guide within the hold's 48 hours, and a traveller already complained that nobody said a hold would end (ticket 48488) [E: signals/2026-11-24-support-thread-export.md] | Medium [I]: a promise to a traveller missed, and a ticket to support | The clash is shown to the guide (Rule 4, D21); DEC-024's week-six check asks guides afterwards | When a close refuses a held seat, message the guide at once, naming the traveller and when the hold ends; one message on an event the close already raises, and D21 stands | Sam Rivera | 2027-02-26 | medium (0.5): how often a hold is live at a close is not measured; a pilot count of refused held seats (R36) would move it |
```

### R11-49. R30

In place of the drafted after, with R19 as its anchor. Only the proposed control changes. No count changes from the draft.

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R30 | A departure a busy time closed reopens at the next read once the time clears, as one closed by a tentative time that never firms up does by design; if it reopens within a hold's 48 hours, no rule says whether the refused hold can be paid or has ended, so the traveller refused yesterday can see the seat on sale today, and support cannot say which applies | F18; Rules 4 and 5; PRD-001 D7, D21 | Medium [I]: the pilot allows up to one closure in ten from tentative times that never firm up (Goals, the tentative row; D7), and a hold runs 48 hours [E: context/glossary.md] | Medium [I]: a promise missed, and a ticket support has no answer for | No control | One line in rule 4: a hold still within its 48 hours when its departure reopens can be paid as before; one line and a tester case; rests on a question for grill session 4 (GS4-9), asked once Waypoint's terms are read under GS4-4, since terms that end a hold at its departure's close would answer it the other way | Sam Rivera | 2027-02-26 | medium (0.5), as DEC-008 (0.5) on how many tentative times firm up; the week-six count would move it |
```

### R11-52. R33

In place of the drafted after, with R19 as its anchor. Only the likelihood changes; it keeps its one `[E]`.

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R33 | An edit moves a departure with bookings or held seats onto a time the guide's feed reads busy; D20 closes it to new bookings but the edit goes through, its bookings become clashes, and nothing shows the editor the clash before the save, so the guide or office makes a double-booking from Waypoint's own form | F17; Rule 2; PRD-001 D20; Rule 4 | Medium [I]: needs an edit to a booked departure onto a busy time, and one outfitter owner interviewed cancels or moves trips by 7am when the forecast turns [E: signals/2026-11-18-guide-interviews.md] | Medium [I]: booked travellers moved or cancelled, with refunds as today, and an hour or more of an office's time on each | Partial: Rule 2 and D20 close the departure to new bookings, and Rule 4 shows the clash, after the save | Before an edit that would overlap a busy time is saved, show the editor the busy time and the bookings and held seats that would clash, and ask them to confirm; one confirm step reusing D20's overlap judgement, showing the office nothing it does not already see (who may change it, row 5) | Sam Rivera | 2027-03-05 | medium (0.5): how often booked departures are edited is not measured; the engineering estimate (Q3) costs D20 |
```

### R11-53. R34

In place of the drafted after, with R19 as its anchor. Only the proposed control changes. No count changes from the draft.

After:

```text
| R19 | A guide on an outfitter account who connects waits unread until the office has seen its list, and double-books as today meanwhile | F12; Rule 10; PRD-001 D5 | Medium [I]: needs a slow office, and the office manager interviewed handles all bookings for 11 guides [E: signals/2026-11-18-guide-interviews.md] | Low [I]: the guide is told why and is no worse off than today | The guide sees why (Rule 10); the office is reminded after two working days (D5); the pilot records the wait (Goals) | No new control: the reminder and the pilot's count are enough at this impact | Sam Rivera | 2027-06-30 | medium (0.6): the pilot's working-days count settles it |
| R34 | DEC-025's check reads checkouts completed after a leaving closed their departure from booking records, which assumes the records keep when a leaving closed each departure; if they do not, deposits taken on closed departures cannot be told apart at week six, and R21's checkouts at an edit's close are counted nowhere either | F19, F17; PRD-001 D22, D28; Q12 | Medium [I]: Q12 sits at low confidence (0.4), and no file says what booking records keep | Medium [I]: numbers wrong until someone fixes them; no traveller loses money by this alone | Q12, by 2027-02-26: if the records do not keep it, it is built before the pilot (PRD-001-grill, session 2, Deferred) | Hold Q12's date, and add an edit's close to what Q12 asks, as R21 proposes; nothing beyond the record Q12 may already need built; rests on a question for grill session 4 (GS4-1) | Sam Rivera | 2027-02-26 | low (0.4), as Q12: its answer settles it |
```

### R11-57. Cut list

In place of the drafted after, with the R10 merge row as its anchor. Only the insurance row changes. The cut table carries no labels.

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
| Insurance lapses between yearly checks | safety | Not safety: nobody is hurt by it on the day. No lens has read it for money or the law. It also fails the swap test, as Sam Rivera ruled on 2026-12-21: no flow here reads insurance, since rule 15 reads qualifications only and the yearly check is unchanged, so it is true of the product before PRD-001. Held outside this register, for Sam Rivera to ask with what the yearly check does on a lapse (GS4-7) |
| A checkout under way when an edit closes the departure | money, legal and risk, operations | Merged into R21: same flow and failure |
| A booking made after a leaving is not marked, so the departure goes unstaffed or its money is held | money, legal and risk, operations | Merged into R26: same flow and failure |
| After a leaving, nobody tells the traveller their held seat is refused | legal and risk, operations | Merged into R32: same flow and failure |
| Q11 is not answered in time, so the pilot runs without rule 15's check | safety | Merged into R2: same flow and failure, the check at naming not running |
```

### R11-59. Policy reply 4

The before is the third reply's Reply line and the closing fence under it, which matches once. The after is below. The words are as drafted. Apply after R11-60.

Before:

````text
Reply: We can't promise the dates are live. Some guides connect their own calendar, and Waypoint closes the dates they're busy, but a guide can still take a booking elsewhere between our checks. If a guide does have to cancel, we'll tell you straight away, refund what you paid us and help you find another date.
```
````

After:

````text
Reply: We can't promise the dates are live. Some guides connect their own calendar, and Waypoint closes the dates they're busy, but a guide can still take a booking elsewhere between our checks. If a guide does have to cancel, we'll tell you straight away, refund what you paid us and help you find another date.
```

```
Who asks: a traveller, asking support to let them pay for a seat a guide held for them on a departure that has since closed, or to make the hold last longer.
What we cannot do: take payment for the held seat, or extend the hold (Rules 4 and 11, PRD-001 D21).
Reply: We can't take payment for this seat now. The departure is no longer taking bookings, and paying for a held seat counts as a new booking. We can't make a hold last longer either. Please contact the guide who held the seat for you, who can tell you what other dates there are. If you were booking with an outfitter, contact the outfitter.
```
````

### R11-60. Policy reply 5

The same before as R11-59, which matches once. The after is below. The words are as drafted. Apply before R11-59.

Before:

````text
Reply: We can't promise the dates are live. Some guides connect their own calendar, and Waypoint closes the dates they're busy, but a guide can still take a booking elsewhere between our checks. If a guide does have to cancel, we'll tell you straight away, refund what you paid us and help you find another date.
```
````

After:

````text
Reply: We can't promise the dates are live. Some guides connect their own calendar, and Waypoint closes the dates they're busy, but a guide can still take a booking elsewhere between our checks. If a guide does have to cancel, we'll tell you straight away, refund what you paid us and help you find another date.
```

```
Who asks: a traveller, asking support to book a seat on a departure that now shows as closed, after a friend has booked it.
What we cannot do: take a new booking on a departure closed until the outfitter names a guide (Rule 11, PRD-001 D22).
Reply: We can't take a booking on this departure at the moment, because it isn't open to new bookings. If it opens again, you'll be able to book it as usual, and the outfitter can tell you whether it plans to.
```
````

## Questions for grill session 4

My answers, in my own words. Nothing here changes PRD-001 until the grill records it. "Now" means ask it in session 4 as a grill question, with the PRD-001 change drafted for me to see before I answer.

| # | My answer | Session 4 now, or wait | Why | Rows that rest on it: does my answer change them? |
|---|---|---|---|---|
| GS4-1 | A. The checkout completes and the booking is a clash under rule 4, as D6 has it for a read, and an edit's close joins D28's count and Q12. Today no edit closes a departure on a busy time, so there is no behaviour to write down first, and B only puts off the same answer. C changes the payment flow, which I turned down at D6 and D22. | Now | R21 is high impact with no control, and the fix is three lines with no change to the payment flow. | R21 and R34: no. R34's change (R11-53) only says it rests here. |
| GS4-2 | A. A traveller who paid in that minute shows on the office's list, beside the held seat, marked as made after the close, and the list asks the office to tell those travellers when it names a guide. Otherwise someone turns up at a meeting point with no guide. D22's "no new notice" stands. | Now | R26 is high impact, and the traveller is the one hurt. It changes the glossary's Clash row and D28, which only the grill should change. | R26 and R35: no. |
| GS4-3 | A. Q11 is my own question and the sign-up records are mine to read. Waiting to 12 May leaves me choosing, on the day, between no check and no pilot. I will read them by 26 February, with Q2, Q10 and Q12, and no outfitter account joins the pilot until rule 15 runs or I decide D18 again in writing. | Now | It moves Order 4 and Q11's date, and the safety lens rates the gap high. | R2, R22, R23 and R27: no change now. Their review dates follow Q11's once the grill moves it; R11-38 already says R2's will. |
| GS4-4 | A. Widen Q2's brief so the adviser also reads F18 and F19 against consumer law and the hold and booking lines of the terms in each region, by 26 February, before any pilot. Nobody has read the terms against D21 or D22, and the terms are in no workspace file. I will not take a view on text I have not read. | Now | R20 is high impact with no control, and its date is before build. | R20 and R31: no. |
| GS4-5 | A. After a guide leaves, the traveller's relationship is with the outfitter, which is the same reason I gave at D21 for the guide telling them. The office tells the traveller, and its list puts held seats first with when each hold ends. This narrows D21. | Now | A handoff nobody owns should not go into the pilot open. It changes the same list as GS4-2, so they belong together. | R32: no. |
| GS4-6 | A. No record is not a pass. A guide with no qualification on record is refused as a mismatch is, with its own reason, and Q11 asks it for every guide on the two pilot outfitter accounts. | Now | R22 is high impact with no control, and Q11's wording has to change before I read the records. | R22: no. |
| GS4-7 | My own. Widen Q11 to both, scope and expiry, now. If the records hold expiry, rule 15 refuses an award that expires before the departure ends. I am not deciding yet that a lapse found at the yearly check closes a guide's departures: no file says what that check does today when it finds a lapse, and the close reaches past calendar sync into a check the strategy keeps as it is. Q11 asks what the yearly check does, and the close comes back to me with that answer. | Now | Q11's wording has to change before I read the records, and R23 is high impact with no control. | R23: no. R27: yes, its proposed control changes (R11-46). |
| GS4-8 | A. Refuse an edit to a trip's activity while any of its departures names a guide, and say in rule 11 that only naming a guide in the leaver's place lifts the close. Each is the cheaper of the safety lens's two controls, and each is safe both ways. | Now | R25 is high impact with no control, and R28 is high impact. | R25 and R28: no. |
| GS4-9 | I lean to A, since the traveller did nothing wrong. But if the terms, once read under GS4-4, mean a hold ends when its departure closes, the answer is B. | Wait | Asked before the terms are read, I may have to decide it twice. Ask it once the adviser's answer is in, by 26 February and before any pilot. R30 is medium impact, so waiting costs nothing before then. | R30: yes, its proposed control says it waits on the terms (R11-49). |
| GS4-10 | A. Ask the engineering lead where an outfitter departure's payout goes, by 26 February beside Q12, as a new open question, and hold payout on such a departure only if it follows the named guide. B touches the payout flow before we know it needs touching. | Now | It adds an open question to PRD-001, and R24 is high impact with no control. | R24: no. |

So session 4 asks GS4-1 to GS4-8 and GS4-10 now. GS4-9 waits for the terms.

## The three loose ends

- **The balance on a booking made before a guide leaves.** Yes, it needs action now, but not a row from me. F7's lenses are security and privacy, safety and operations; money has never read it. A booking already on a departure that still names a departed guide has its balance charged 14 days before departure, guide named or not, so money can be taken for a trip with no guide. Brief the money and legal and risk lenses on F7 in the next run, before RISK-001 is graded again. I expect it to land in R10: R10's alert to support "a set number of days before it starts" should fire before the balance date, so support can reach those travellers before the balance is taken. I will not rate it myself.
- **Insurance lapses between yearly checks.** No register row, but the cut line needs fixing now, and my change to R11-57 does that. No flow PRD-001 adds reads insurance, since rule 15 reads qualifications only and the yearly check is unchanged, so it reads as true of the product before PRD-001. It is still a gap: an uninsured guide leading travellers is a money and legal problem. I hold it outside this register and will ask it beside Q11, with what the yearly check does on a lapse (GS4-7). If that answer shows a gap, it gets its own read, not a row here.
- **The track record.** Yes, action now, before the re-grade. `record/track-record.md` still says R1 to R3 have no control. I chose controls for all three on 2026-12-21; R2's is not in place until Q11. Six new high-impact risks, R20 to R25, are queued Amber with no control, and the record does not show them. A record that says the opposite of today is wrong, and the last grade named it as an assumption. Draft the rows in a run whose brief covers `record/`, show me each before and after, and I will answer.

## What happens next

Nothing is applied until someone applies these answers to the real files, in the order above, and recounts. Then RISK-001, DEC-007 and the product brief each need a fresh grade. PRD-001 goes back to approved only on my yes, after its own grade passes.
