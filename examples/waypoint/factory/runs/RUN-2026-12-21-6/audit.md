---
id: RUN-2026-12-21-6-audit
type: run
title: Self-audit of the leadership review rework
status: draft
station: signal
owner: Sam Rivera
links: [RUN-2026-12-21-6, REV-002, REV-001, DEC-001, DEC-002]
sources: [ideas/REV-002-leadership-review-of-the-support-test.md, factory/runs/RUN-2026-12-21-5/grader.md, factory/runs/RUN-2026-12-21-5/seat-returns.md, ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-30-group-requests.csv, signals/2026-11-24-support-thread-export.md, record/metrics/marketplace-monthly.csv, context/glossary.md]
updated: 2026-12-21
graded: none
light: green
---

# Self-audit of the leadership review rework

File reworked: `ideas/REV-002-leadership-review-of-the-support-test.md`. Labels after the rework: 23 evidence, 41 inference, 2 assumption, 66 in all; 23 / 66 = 0.348, written 0.35. The workspace check passes.

## The findings and how each was fixed

| Finding | Fix | Entries below |
|---|---|---|
| 1, major: C7 merged legal and risk's "or written acceptance" into the gate three seats asked for; product's research-slot ask dropped; C2 settled clash 3 | C7 requires DEC-001 signed and Sam Rivera's answer on DEC-001's open question; legal and risk's alternative is clash 7, for Sam Rivera; C7 keeps the stricter gate until Sam Rivera rules. C2 pauses as Sam Rivera's answer to clash 3 says, both sides given | 1, 2, 3 |
| 2, major: 14 of 49 called the highest three weeks | Every window recomputed from the log: any three weeks, three in a row, three alternate weeks, and the two arms of every six-week stretch. Highest of any three is 13 of 44 (30%) | 4; working A |
| 3, minor: clash 4's last-week questions | After a one-week slip the last week runs Thursday 18 to Wednesday 24 February 2027; its questions go out from 25 February to as late as 3 March | 5; working C |
| 4, minor: ranking order | Floors, then evidence over inference over assumption, then seat count, then cost; each tier and tie-break written out under the table | 6, 7; working D |
| 5, minor: dates in prose | Every date in prose now in words, table cells included; the check date field and change log keys keep YYYY-MM-DD as data | 8, 9, 10, 11 |

## How the sweep ran

- **Each change against the seats that asked for it.** Every one of the 23 changes read against each asking seat's required change in `seat-returns.md`, word by word, for conditions dropped, loosened or added. Found and fixed: C4 (the same either-or fault as C7, now clash 8), C5, C6, C8, C9, C10, C11, C12, C14, C19 and C21; data taken off C8's askers. C1, C3, C13, C15 to C18, C20, C22 and C23 keep their seats' conditions whole.
- **Each change against every clash.** Every change read against clashes 1 to 8. Found and fixed: C2 (clash 3), C7 (clash 7), C4 (clash 8), C11 (set week three, settling part of clash 2), C19 ("or move the read" without clash 4, and a repeat request counted once, which no seat asked) and C8 (which gives way if the read's steps exceed the cap, clash 1). The Summary's last sentence now leaves clash 7 open.
- **Every figure against its source.** Every figure in the review's own lines recomputed (working below); seat pointers read against the answers. Found and fixed: the three-week high, and finance's monthly commission, which the review said "checks out" but treats 12 weeks as three months.
- **Every claim about dates.** Every weekday and date checked against the calendar for 2027. Found and fixed: clash 4, and the data pointer on the last week's yeses. The rest hold (working C).
- **The ranking.** All 23 re-ranked (working D).
- **Every date in prose.** Five lines changed; the rest already in words.
- **Labels.** No `[E]` line was added. The two `[E]` lines whose dates changed keep their backing: DEC-002 reads "Signed: Sam Rivera, 2026-12-20" and "read it against the January reach line by 2027-02-26". Every new line is `[I]`, worked here, or a seat pointer. `--unlabelled` listed 75 lines: the question, the run note on how the seats ran, verdict rows, seat pointers, ranked changes, the id note, the ranking rule and its seat-pointer tiers, the check date and next steps. None states a fact without a label or a pointer.

## Working

### A. Three-week conversion, every window

From `signals/2026-11-30-group-requests.csv`: 12 weekly rows, 175 requests, 41 converted. Weekly rates: 7 September 4 of 14; 14 September 3 of 11; 21 September 4 of 17; 28 September 2 of 12; 5 October 3 of 9; 12 October 3 of 15; 19 October 5 of 19; 26 October 2 of 10; 2 November 3 of 13; 9 November 2 of 16; 16 November 6 of 21; 23 November 4 of 18.

Any three of the 12 weeks: 220 sets, each summed.

| | Sum | Rate | Weeks of |
|---|---|---|---|
| Lowest | 6 of 38 | 15.8%, 16% | 28 September, 26 October, 9 November |
| Next lowest | 7 of 43 | 16.3% | 28 September, 12 October, 9 November |
| Highest | 13 of 44 | 29.5%, 30% | 7 September, 5 October, 16 November |
| Next highest | 10 of 34 | 29.4% | 7 September, 14 September, 5 October |
| The seat's 14 of 49 | 14 of 49 | 28.6%, 29% | 5 October, 19 October, 16 November; fourth from the top |

Three weeks in a row, all 10 runs, by first week: 7 September 11 of 42 (26.2%); 14 September 9 of 40 (22.5%); 21 September 9 of 38 (23.7%); 28 September 8 of 36 (22.2%); 5 October 11 of 43 (25.6%); 12 October 10 of 44 (22.7%); 19 October 10 of 42 (23.8%); 26 October 7 of 39 (17.9%); 2 November 11 of 50 (22.0%); 9 November 12 of 55 (21.8%). Lowest 7 of 39 (18%), highest 11 of 42 (26%). Holds as the first draft had it.

Three alternate weeks, all 8 sets, by first week: 7 September 11 of 40 (27.5%); 14 September 8 of 38 (21.1%); 21 September 12 of 45 (26.7%); 28 September 7 of 37 (18.9%); 5 October 11 of 41 (26.8%); 12 October 7 of 41 (17.1%); 19 October 14 of 53 (26.4%); 26 October 8 of 44 (18.2%). Lowest 7 of 41 (17%), highest 11 of 40 (28%). Holds as the first draft had it.

The two arms of each six-week stretch, as the test would split it, by first week: 7 September 27.5% against 21.1%, gap 6.4 points; 14 September 21.1% against 26.7%, 5.6; 21 September 26.7% against 18.9%, 7.7; 28 September 18.9% against 26.8%, 7.9; 5 October 26.8% against 17.1%, 9.8; 12 October 17.1% against 26.4%, 9.3; 19 October 26.4% against 18.2%, 8.2. So 5.6 to 9.8 points with nothing changed.

By count rather than rate, the most converted in any three weeks is 15 of 58; the review's line is about rates, so it reads rates.

### B. Finance's commission

- 12% of £540 = £64.80 (ticket 48412; commission 12% in the glossary).
- November GMV over seats booked: £1,938,840 / 15,402 = £125.88 a seat; nine seats £1,132.94; 12% = £135.95, the seat's "about £136".
- 41 groups over 12 weeks: 41 × £64.80 = £2,656.80; 41 × £136 = £5,576.
- The seat's monthly range divides by three: £886 to £1,859, its "roughly £900 to £1,900".
- By calendar months (52 weeks over 12 months, so 12 weeks is 2.77 months): £2,656.80 × 52 / 144 = £959.40; £5,576 × 52 / 144 = £2,013.56. About £960 to £2,010.
- £2,013.56 / £232,661 = 0.87%; £2,010 / £232,661 = 0.86%. Under 1% holds.

### C. Dates

| Date | Weekday | Used for |
|---|---|---|
| 6 January 2027 | Wednesday | The last working day before 7 January: the go or no-go in C7; product's and the chief executive's "6 January" |
| 7 January 2027 | Thursday | The start |
| 17 February 2027 | Wednesday | The end; six weeks Thursday to Wednesday |
| 18 February 2027 | Thursday | The data seat's "a yes relayed around 18 February" |
| 25 February 2027 | Thursday | Seven days on, its question; 25 and 26 February and 1 March are the working days before the read, four counting 2 March |
| 26 February 2027 | Friday | DEC-002-C6's review date |
| 2 March 2027 | Tuesday | The read |

Clash 4 after a one-week slip: the start moves to Thursday 14 January 2027 and the six weeks end on Wednesday 24 February. The last week runs Thursday 18 to Wednesday 24 February. A yes relayed in that week gets its question seven days later, from Thursday 25 February to Wednesday 3 March. Only yeses relayed on 23 or 24 February send a question on 2 or 3 March, on or after the day of the read; the rest go out from 25 February to 1 March, with a few days at most to be answered. A yes relayed after 24 February goes later still. The chief executive's rates hold: weeks starting in September sum to 54, October 53, November 68; over four weeks each, 13.5, 13.25 and 17.

### D. The ranking

Step 6: floors first, then evidence over inference over assumption, then how many seats asked, then cheapest to make. What a change rests on is the label the asking seats put on the finding that says what goes wrong without the change; where seats differ, the strongest counts. Floors are ranked inside by the same order.

| Rank | Id | Floor | Rests on, with the finding | Seats | Cost note |
|---|---|---|---|---|---|
| 1 | C2 | safety | Inference: legal and risk, "no live check per booking, no rule for stopping the test, and no named person who holds the line from week to week [I]"; engineering, "[I] The hard line ... can fail silently"; support, "Nothing says who tells the organiser, when, or what they can do instead [I]" | 3 | |
| 2 | C5 | client money | Inference: legal and risk, "If support relays an off-platform quote as a named yes, the organiser pays outside the client money account and loses its protection [I]"; security and privacy, "[I] The design keeps support in the middle ..." | 2 | One rule on what is relayed |
| 3 | C4 | personal data | Inference: legal and risk, "nothing says the named guide agreed [I]"; security and privacy, "The notice reaches the office, not the named guide [I]" and the spoofing finding "[I]" | 2 | A check with each office |
| 4 | C6 | personal data | Inference: security and privacy, "not where they are kept, who can read them, or when they are deleted [I]"; legal and risk finding 5 "[I]" | 2 | A notice, a store and a deletion date |
| 5 | C1 | safety | Inference: legal and risk, "Waypoint cannot keep that promise every time [I]"; finding 2 "[I]" | 1 | Two lines in the scripts |
| 6 | C3 | the law | Inference: legal and risk, "Nobody has yet asked what each region's consumer and data protection rules require ... [I]" | 1 | An outside adviser's answer |
| 7 | C9 | | Evidence: engineering, "[E: signals/2026-11-30-group-requests.csv] ... Every measure the test reads ... needs data the log does not hold today"; data, the same file | 5 | |
| 8 | C7 | | Evidence: product and the chief executive, "[E: decisions/DEC-001-private-group-departures-verdict.md]" on DEC-001 unsigned | 4 | A signature and a meeting |
| 9 | C8 | | Evidence: the chief executive, "[E: decisions/DEC-002-guide-calendar-sync-verdict.md] ... That review and this test fall on the same team in the same weeks"; product, the same with the support export | 4 | A timed sample and a cap |
| 10 | C12 | | Evidence: the chief executive, the same DEC-002 finding, and "[E: signals/2026-11-24-support-thread-export.md] ... Support is the team that goal leans on" | 2 | A written stop line |
| 11 | C13 | | Evidence: product, "[E: ideas/REV-001-group-booking-behavioural-read.md, signals/2026-11-24-support-thread-export.md] ... support is telling organisers something untrue today" | 2 | A read of three checkout paths |
| 12 | C23 | | Evidence: the chief executive, "[E: decisions/DEC-001-private-group-departures-verdict.md] DEC-001-C7 holds any private departures build ... as long as nobody reads a pass as a reason to build" | 1 | |
| 13 | C11 | | Inference: product, the chief executive and data, the eight-answer floor at risk, each "[I]" | 3 | Written expectations |
| 14 | C10 | | Inference: support, "no answer is written yet [I]"; on leakage, support's "[A: ideas/REV-001-group-booking-behavioural-read.md]" and engineering's "[A]" | 3 | Three texts and a weekly read of every relay |
| 15 | C17 | | Inference: data, "[I] ... Pooled test tags would not show today's outcomes"; product, "[I] Pooling reasons across families, teams and clubs mixes problems" | 2 | |
| 16 | C15 | | Inference: data, "[I] Disproof line 2 counts ..." | 1 | One line |
| 17 | C22 | | Inference: data, "[I] The read beside the arms places the log's 41 of 175" | 1 | One line |
| 18 | C20 | | Inference: data, "[I] ... anything that hits one week ... lands on one arm only" | 1 | A coin toss and weekly reporting |
| 19 | C19 | | Inference: data, "[I] Timing is unequal at the end" | 1 | Set windows and a week rule |
| 20 | C16 | | Inference: finance, "[I] Leakage is the one money risk the named yes adds" | 1 | A read of a few off-Waypoint cases |
| 21 | C14 | | Inference: data, "[I] 'Doubt' is the measure ... nothing defines it yet" | 1 | A coding rule and a second coder |
| 22 | C21 | | Assumption: the chief executive, "[A] ... Offices agreeing to have their name and limit passed on before booking is assumed, not checked" | 1 | A rule |
| 23 | C18 | | Assumption: engineering, "[A] Item 18 ... is unchecked" | 1 | A check of account data |

Ids keep the first draft's numbers, so the track-record row's "C1 to C6" for the floors still names the same six changes.

## Lines changed

Every line the rework changed in REV-002, before and after. The rank number of every row in Ranked changes also changed; rows whose text did not otherwise change are C1, C3, C13, C17, C18, C20, C22 and C23 (C1 moves from 1 to 5, C3 3 to 6, C13 13 to 11, C17 17 to 15, C18 18 to 23, C20 20 to 18, C22 22 to 17, C23 23 to 12).

### 1. Ranked changes, REV-002-C7 (finding 1)

Before:

```
| 7 | REV-002-C7 | A go or no-go on the last working day before 7 January: DEC-001 signed, or Sam Rivera's written acceptance of the test's risks; REV-002-C8's sizing done; scripts and the per-request record in place; the REV-001-C2 decision taken; agents briefed. If any is missing, the start moves by whole weeks (clash 4) | REV-001, Size or duration; DEC-001, Sign-off | Product, chief executive, customer success and support, legal and risk | the start on 7 January | Sam Rivera |
```

After:

```
| 8 | REV-002-C7 | A go or no-go on Wednesday 6 January 2027, the last working day before 7 January: DEC-001 signed, with Sam Rivera's answer on DEC-001's open question, whether the research slot is worth the peak-season time against the first-time traveller interviews, and the hard line's owner named (REV-002-C2); REV-002-C8's sizing done; scripts and the per-request record in place; the REV-001-C2 decision taken; agents briefed. Legal and risk would accept Sam Rivera's written acceptance of the test's risks in place of the signature: that is clash 7, and until Sam Rivera rules, DEC-001 signed is required. If any item is missing, the start moves by whole weeks, keeping three weeks a side (clash 4) | REV-001, Size or duration; DEC-001, Sign-off | Product, chief executive, customer success and support, legal and risk | the start on 7 January | Sam Rivera |
```

Reason: Product, the chief executive and support asked for DEC-001 signed, and product and the chief executive named DEC-001 unsigned as their no. Only legal and risk offered written acceptance instead. C7 now keeps the stricter gate until Sam Rivera rules on the new clash 7, and puts back product's ask for Sam Rivera's answer on the research slot (DEC-001's open question). It also names the go or no-go date, keeps support's three weeks a side, and names the hard line's owner from legal and risk's change 7.

### 2. Clashes, new row 7 (finding 1)

Before:

```
(none)
```

After:

```
| 7 | Start only on DEC-001 signed, or also on Sam Rivera's written acceptance | Product, chief executive and support: no start unless DEC-001 is signed by 6 January 2027; product also asks for Sam Rivera's answer on the research slot. Product's no is "DEC-001 still unsigned on 7 January"; the chief executive's is "DEC-001 is still unsigned on 6 January" (seat returns) | Legal and risk: Sam Rivera signs DEC-001, or records acceptance of this test's risks with the hard line's owner named, before 7 January (seat returns) | real: written acceptance alone meets legal and risk's gate and leaves DEC-001 unsigned, which is the stated no of product and the chief executive [I] | no | for the owner; until Sam Rivera rules, REV-002-C7 keeps the stricter gate, DEC-001 signed |
```

Reason: Legal and risk's alternative against the other three seats' gate, put to Sam Rivera as a clash. The quoted no lines are word for word from the product and chief executive answers.

### 3. Ranked changes, REV-002-C2 (finding 1)

Before:

```
| 2 | REV-002-C2 | Hold the hard line live: before payment, support checks each test booking's party size against the stated maximum; each week a named person checks every test booking's seats; a booking above a maximum, or a cancellation where the group was larger than agreed or the yes promised more than meant, pauses the test until Sam Rivera reads it (clash 3), and support tells the organiser that day what they can do next. Sam Rivera owns the hard line | REV-001, Guardrail measure | Legal and risk, engineering, customer success and support (floor: safety) | the start on 7 January | Sam Rivera |
```

After:

```
| 1 | REV-002-C2 | Hold the hard line live: before payment, support checks each test booking's party size against the guide's or office's stated maximum; each week a named person checks every test booking's seats against that maximum. A booking above a maximum, or a cancellation where the group was larger than agreed or the yes promised more than meant, pauses the test as Sam Rivera's answer to clash 3 says: the named-yes arm until the case is read, as legal and risk and support ask, or the whole test at the end of that week, which keeps the arms equal, as data's side of clash 3 needs. Support tells the organiser that day what they can do next, and Sam Rivera reads the case that week. Sam Rivera owns the hard line | REV-001, Guardrail measure | Legal and risk, engineering, customer success and support (floor: safety) | the start on 7 January | Sam Rivera |
```

Reason: C2 said a breach pauses the test, which settled clash 3. It now pauses as Sam Rivera's answer to clash 3 says, and gives both sides. It also keeps support's "Sam Rivera reads the case that week" and engineering's check of seats against the stated maximum.

### 4. Data subsection (finding 2)

Before:

```
- Its three-week figures, 6 of 38 to 14 of 49, are the lowest and highest of any three weeks taken together, not of runs of weeks, worked here from the log. [I]
- Three weeks in a row converted between 7 of 39 (18%) and 11 of 42 (26%), and three alternate weeks between 7 of 41 (17%) and 11 of 40 (28%), summed here from the log's weekly rows. [I]
- The seat's point holds on the narrower range, because a gap of eight points between three-week blocks arises in the log with nothing changed. [I]
```

After:

```
- It puts three-week blocks from the autumn at about 6 of 38 (16%) to 14 of 49 (29%) (seat returns).
- Of all 220 ways to take three of the log's 12 weeks, the lowest is 6 of 38 (16%: weeks of 28 September, 26 October and 9 November), as the seat says, summed here from the log's weekly rows. [I]
- The highest of those is 13 of 44 (30%: weeks of 7 September, 5 October and 16 November), not 14 of 49, which is a real sum (weeks of 5 October, 19 October and 16 November) at 29%, summed here from the log's weekly rows. [I]
- Three weeks in a row run from 7 of 39 (18%: weeks of 26 October, 2 November and 9 November) to 11 of 42 (26%: weeks of 7, 14 and 21 September), summed here from the log's weekly rows. [I]
- Three alternate weeks, the shape of one arm of the test, run from 7 of 41 (17%: weeks of 12 October, 26 October and 9 November) to 11 of 40 (28%: weeks of 7 September, 21 September and 5 October), summed here from the log's weekly rows. [I]
- In each of the log's seven six-week stretches, its two sets of alternate weeks differ by 5.6 to 9.8 points with nothing changed, worked here from the log. [I]
- So the seat's point holds: a gap of that size between two three-week arms arises in the log with nothing changed. [I]
```

Reason: 14 of 49 is not the highest of any three weeks; 13 of 44 is. Every window recomputed from the log (working below). The seat's figure now sits on its own pointer, with the correction beside it.

### 5. Clashes, row 4, Real or cosmetic (finding 3)

Before:

```
| 4 | Slip the start, or hold the read date | Chief executive and support: if DEC-001 is unsigned or the preparation is not in place, move the start by whole weeks, three weeks a side (seat returns) | Data: every request's booking and answer windows must close before the 2 March read, or the read moves (seat returns) | real: a one-week slip ends the test on 24 February, so the last week's one question, sent seven days after the yes, goes out after the 2 March read [I] | no | for the owner: slip and move the read, or hold the date and run short |
```

After:

```
| 4 | Slip the start, or hold the read date | Chief executive and support: if DEC-001 is unsigned or the preparation is not in place, move the start by whole weeks, three weeks a side (seat returns) | Data: every request's booking and answer windows must close before the 2 March read, or the read moves (seat returns) | real: after a one-week slip the last week runs from Thursday 18 to Wednesday 24 February 2027, so the one question for a yes relayed that week goes out from 25 February to as late as 3 March; those sent on 2 or 3 March go out on or after the day of the read, and those sent earlier have a few days at most to be answered [I] | no | for the owner: slip and move the read, or hold the date and run short |
```

Reason: Overstated: with a one-week slip the last week runs 18 to 24 February 2027, so its questions go out from 25 February to 3 March and most go before the read. Dates checked against the calendar (below).

### 6. Ranked changes, the note under the table (finding 4)

Before:

```
Floors rank first; then the start gate and the sizing, which most seats asked for and which rest on two facts in the files: DEC-001 is unsigned and the requests log holds one row per week and none per request. [I] After those, changes rank by how many seats asked, then by what they rest on and what they cost. [I] The review makes none of these changes: Sam Rivera takes each to the skill that owns the artifact. [I]
```

After:

```
- Ties go to the cheaper change: C5, one rule on what is relayed, before C4, a check with each office, before C6, a notice, a store and a deletion date; C1, two lines in the scripts, before C3, an outside adviser's answer; C7, a signature and a meeting, before C8, a timed sample and a cap; C12, a written stop line, before C13, a read of three checkout paths; C11, written expectations, before C10, three texts and a weekly read of every relay; C15 and C22, one line each, before C20, a coin toss, then C19, set windows, then C16, a read of a few off-Waypoint cases, then C14, a coding rule and a second coder; C21, a rule, before C18, a check of account data. [I]
```

Reason: The order now follows step 6: floors, then evidence over inference over assumption, then seat count, then cost. The basis of each change is in the lines above the tie-break line and in the working below.

### 7. Ranked changes, the note under the table (finding 4), lines added

Before:

```
(none)
```

After:

```
The ids keep the numbers the first draft gave them, so a reference to an id still finds its change; the rank column holds the order.
How the list is ranked, as step 6 of the skill sets: floors first, then by what each change rests on, evidence over inference over assumption, then by how many seats asked, then cheapest to make. What a change rests on is the label the asking seats put on the finding that says what goes wrong without it; where seats differ, the strongest label counts.
- Floors, each resting on inference: C2 (three seats); C5, C4 and C6 (two each); C1 and C3 (one each) (seat returns).
- Resting on evidence: C9 (five seats), from the requests log; C7 and C8 (four each), from DEC-001's unsigned sign-off and DEC-002-C6's review in the same weeks; C12 and C13 (two each); C23 (one) (seat returns).
- Resting on inference: C11 and C10 (three each); C17 (two); C15, C22, C20, C19, C16 and C14 (one each) (seat returns).
- Resting on assumption: C21 and C18 (one each), where the chief executive and engineering label the finding behind each an assumption (seat returns).
The review makes none of these changes: Sam Rivera takes each to the skill that owns the artifact. [I]
```

Reason: The ranking's basis, written out so a reader can check each tier against the seat returns. Ids keep their numbers; ranks change.

### 8. Convened, DEC-002 line (finding 5)

Before:

```
- DEC-002 is a held Go on guide calendar sync, signed by Sam Rivera on 2026-12-20. [E: decisions/DEC-002-guide-calendar-sync-verdict.md] Its change DEC-002-C6 asks the support lead to repeat the double-booking cause review on January 2027's tickets and read it by 2027-02-26. [E: decisions/DEC-002-guide-calendar-sync-verdict.md] That falls on the same team in the same weeks as the test, because the test runs from 7 January to 17 February 2027. [I]
```

After:

```
- DEC-002 is a held Go on guide calendar sync, signed by Sam Rivera on 20 December 2026. [E: decisions/DEC-002-guide-calendar-sync-verdict.md] Its change DEC-002-C6 asks the support lead to repeat the double-booking cause review on January 2027's tickets and read it by 26 February 2027. [E: decisions/DEC-002-guide-calendar-sync-verdict.md] That falls on the same team in the same weeks as the test, because the test runs from 7 January to 17 February 2027. [I]
```

Reason: Two dates in prose written as YYYY-MM-DD.

### 9. Next step, read-back line (finding 5)

Before:

```
- The verdict is read back on 2027-03-02.
```

After:

```
- The verdict is read back on 2 March 2027.
```

Reason: Date in prose written as YYYY-MM-DD.

### 10. Clashes, row 5 (sweep, dates in prose)

Before:

```
| 5 | Run it now at all (raised by the review, because every seat passed with changes) | Every seat: pass with changes (seat returns) | The case against, from the sources: the strategy puts trust before growth [E: context/strategy.md]; availability tickets already rose to 36% of traveller tickets [E: signals/2026-11-24-support-thread-export.md]; DEC-002-C6's review is owed by 2027-02-26 [E: decisions/DEC-002-guide-calendar-sync-verdict.md]; and three seats find the test may end "not read" (seat returns). On that case, tag today's replies now and run the named-yes test after the peak and after DEC-002-C6 is read [I] | real | no | for the owner |
```

After:

```
| 5 | Run it now at all (raised by the review, because every seat passed with changes) | Every seat: pass with changes (seat returns) | The case against, from the sources: the strategy puts trust before growth [E: context/strategy.md]; availability tickets already rose to 36% of traveller tickets [E: signals/2026-11-24-support-thread-export.md]; DEC-002-C6's review is owed by 26 February 2027 [E: decisions/DEC-002-guide-calendar-sync-verdict.md]; and three seats find the test may end "not read" (seat returns). On that case, tag today's replies now and run the named-yes test after the peak and after DEC-002-C6 is read [I] | real | no | for the owner |
```

Reason: "owed by 2027-02-26" is prose in a table cell; now 26 February 2027.

### 11. Confidence, trade-off (sweep, dates in prose)

Before:

```
| Trade-off | Support's time from 7 January to 17 February, inside the ski peak the strategy expects, a line it labels an assumption [A]. The changes add preparation before 7 January: the record, the scripts, the sizing, the adviser's answer and the checkout read [I]. If that preparation slips, the start slips, and the read moves past 2027-03-02 or the last arm runs short (clash 4) [I] |
```

After:

```
| Trade-off | Support's time from 7 January to 17 February, inside the ski peak the strategy expects, a line it labels an assumption [A]. The changes add preparation before 7 January: the record, the scripts, the sizing, the adviser's answer and the checkout read [I]. If that preparation slips, the start slips, and the read moves past 2 March 2027 or the last arm runs short (clash 4) [I] |
```

Reason: "moves past 2027-03-02" is prose; now 2 March 2027.

### 12. Ranked changes, REV-002-C5 (sweep: change against its asking seats)

Before:

```
| 5 | REV-002-C5 | Keep every test booking on Waypoint: a guide's answer that books off Waypoint is relayed as today and never as a named yes, and support passes no organiser contact or card details to a guide or office before a Waypoint booking | REV-001, Audience and Intervention | Legal and risk, security and privacy (floor: client money) | the start on 7 January | Sam Rivera |
```

After:

```
| 2 | REV-002-C5 | Keep every test booking on Waypoint: a guide's answer that books off Waypoint is relayed as today and never as a named yes, so support relays as a named yes only a yes that books through Waypoint; support passes no organiser email, phone or company card details to a guide or office before a Waypoint booking is made | REV-001, Audience and Intervention | Legal and risk, security and privacy (floor: client money) | the start on 7 January | Sam Rivera |
```

Reason: Legal and risk's "Support relays only yeses that book through Waypoint" and security and privacy's "email, phone or company card details" and "before a Waypoint booking is made" put back whole.

### 13. Ranked changes, REV-002-C4 (sweep: change against its asking seats)

Before:

```
| 4 | REV-002-C4 | Name a leading guide only where the office confirms that guide agreed, or the guide appears under the office's Waypoint account; take every yes only through the guide's or office's Waypoint account or the contact on file for it | REV-001, Intervention | Legal and risk, security and privacy (floor: personal data) | the start on 7 January | Sam Rivera |
```

After:

```
| 3 | REV-002-C4 | Name a leading guide only where the office confirms that guide agreed to be named; otherwise name the office alone. Security and privacy would also accept a guide who appears under the office's Waypoint account: that is clash 8, and until Sam Rivera rules, the office's confirmation is required. Ask guides and offices, and take every yes, only through their Waypoint account or the contact on file for it, never from a new email address | REV-001, Intervention | Legal and risk, security and privacy (floor: personal data) | the start on 7 January | Sam Rivera |
```

Reason: Merged legal and risk's and security and privacy's conditions into an either-or, the same fault as C7: legal and risk asks for the office's confirmation that the guide agreed, and otherwise the office alone; security and privacy would also accept a guide under the office's account. Raised as clash 8; C4 keeps the stricter until Sam Rivera rules. Security and privacy's "never from a new email address" and asking only through the account put back.

### 14. Ranked changes, REV-002-C6 (sweep: change against its asking seats)

Before:

```
| 6 | REV-002-C6 | Send the one question in the organiser's own ticket thread, saying it is for research and that not answering changes nothing; keep answers and call notes where only Sam Rivera and support can read them; strip names and contact details, or delete, on a set date after the read; report reasons without names, contact details, ages or health details | REV-001, What the data cannot see; research brief, method | Security and privacy, legal and risk (floor: personal data) | the start on 7 January | Sam Rivera |
```

After:

```
| 4 | REV-002-C6 | Send the one question in the organiser's own ticket thread, saying the answer is for research, that it changes nothing about the booking, and that not answering changes nothing. Write down what is kept, where, for how long and who can see it: answers and call notes kept where only Sam Rivera and support can read them, then stripped of names and contact details, or deleted, on a set date once the read is written. Report reasons by arm, and the case-by-case cancellations, without names, contact details, ages or health details | REV-001, What the data cannot see; research brief, method | Security and privacy, legal and risk (floor: personal data) | the start on 7 January | Sam Rivera |
```

Reason: Legal and risk's "changes nothing about the booking" and "Write down what is kept, for how long and who can see it", and security and privacy's "state where", "once the 2027-03-02 read is written" and "the case-by-case cancellations" put back whole.

### 15. Ranked changes, REV-002-C9 (sweep: change against its asking seats)

Before:

```
| 9 | REV-002-C9 | One record per group request from day one: ticket ID, arrival time from the ticket system, arm, kind (solo guide, outfitter, run the group for me, office split), requester type, who was asked and when, the answer, the most they will take, relay time, the script used, a flag where the relay slipped past the same working day, the Waypoint booking ID and party size, any hold and its outcome, date the question was sent, the answer, its coded reason, any cancellation with its reason, and support minutes | Research brief for IDEA-001, method; REV-001-C4 | Data, engineering, customer success and support, product, finance | the start on 7 January; the 2027-03-02 read | Sam Rivera |
```

After:

```
| 7 | REV-002-C9 | One record per group request from day one, set up before 7 January: ticket ID, arrival time, arm, kind (solo guide, outfitter, run the group for me, office split), requester type, the guide or office asked and when, its answer and when it came, the most they will take, relay time, the script used, DEC-001-C2's tags, the Waypoint booking ID and party size, any hold a guide places and its outcome, date the question was sent, the answer, its coded reason, any cancellation with its reason, and support minutes. Every time comes from the ticket system's own timestamps, not typed by hand. The support lead flags in it any week in which peak load pushed relays past the same working day | Research brief for IDEA-001, method; REV-001-C4 | Data, engineering, customer success and support, product, finance | the start on 7 January; the 2 March 2027 read | Sam Rivera |
```

Reason: Engineering's DEC-001-C2 tags, time answered, holds wording and "Take times from the ticket system's own timestamps, not typed by hand" put back; support's change 6 is the support lead flagging the week, not a per-request flag; "before 7 January" from data, engineering and support added.

### 16. Ranked changes, REV-002-C8 (sweep: change against its asking seats)

Before:

```
| 8 | REV-002-C8 | The support lead sizes the extra minutes per group request from a timed sample of current group tickets, together with DEC-002-C6's January review and the read's own steps (clash 1); confirms in writing before 7 January that three agents can carry both; Sam Rivera sets a cap in hours; DEC-002-C6 keeps first call | REV-001, Confidence, trade-off | Chief executive, finance, customer success and support, product, data | the start on 7 January | Sam Rivera |
```

After:

```
| 9 | REV-002-C8 | The support lead sizes the extra minutes per group request from a timed sample of current group tickets taken before 7 January, together with DEC-002-C6's January review and the read's own steps (clash 1), and puts a rough hours-per-week figure in REV-001's cost line; the support lead confirms in writing before 7 January that three agents can carry the test beside that review and peak availability tickets; Sam Rivera sets a cap in hours; DEC-002-C6 keeps first call on support's time. If the read's steps do not fit inside the cap, which gives way is Sam Rivera's call in clash 1 | REV-001, Confidence, trade-off | Chief executive, finance, customer success and support, product | the start on 7 January | Sam Rivera |
```

Reason: Data's change 9 asks to log support minutes per request, which is in C9, not for sizing before the start: data taken off C8's askers. The chief executive's "rough hours-per-week figure in the cost line" and "peak availability tickets" and finance's "taken before 7 January" put back. Added that which gives way if the read's steps do not fit the cap is Sam Rivera's call in clash 1, so C8 does not settle it.

### 17. Ranked changes, REV-002-C12 (sweep: change against its asking seats)

Before:

```
| 12 | REV-002-C12 | A stop line on load: pause at the end of any week in which the availability share of traveller tickets runs above October's 36%, or the support lead says DEC-002-C6's review will miss 26 February; Sam Rivera reads it weekly | REV-001, Size or duration | Chief executive, finance | the running test, not the start | Sam Rivera |
```

After:

```
| 10 | REV-002-C12 | A stop line on load, agreed with the support lead before 7 January: pause at the end of any week in which the availability share of traveller tickets runs above October's 36%, or the support lead says DEC-002-C6's review will miss 26 February; Sam Rivera reads it weekly | REV-001, Size or duration | Chief executive, finance | the start on 7 January, for the line agreed; then the running test | Sam Rivera |
```

Reason: Finance asked for the pause line "agreed with the support lead before 7 January"; added, and Blocks now names the start for the agreed line.

### 18. Ranked changes, REV-002-C11 (sweep: change against its asking seats)

Before:

```
| 11 | REV-002-C11 | Write down before the start the expected yes rate, answer rate and answers per arm, a check at the end of week three, and what follows if an arm is short (clash 2), the same in both arms | REV-001, What would disprove it; Size or duration | Product, chief executive, data | a read that ends with no answer on an arm | Sam Rivera |
```

After:

```
| 13 | REV-002-C11 | Write down before 7 January the expected yes rate, answer rate and answers per arm, the mid-test check, and what follows if an arm is short, the same in both arms. When the check falls and what follows is clash 2: product and data ask for a check after week three and a short call or reminder to save the read; the chief executive asks for a count at the end of week four and Sam Rivera's decision whether to stop | REV-001, What would disprove it; Size or duration | Product, chief executive, data | the start on 7 January, because data asks for it written before; a read that ends with no answer on an arm | Sam Rivera |
```

Reason: C11 set the check at the end of week three, which settled part of clash 2 against the chief executive's end of week four. Now both are given and the choice is left to clash 2. "Before 7 January" from data; Blocks names the start because data asks for it written before.

### 19. Ranked changes, REV-002-C10 (sweep: change against its asking seats)

Before:

```
| 10 | REV-002-C10 | Write three texts before the start: the named-yes script, the standard-week script, and the notice to guides and offices with the answer to why their name is passed on. Post each week's script; the support lead reads every relay each week against it and logs a leaked reply against its request | REV-001, Intervention; its assumption on three agents and two scripts | Customer success and support, engineering, product | the start on 7 January | Sam Rivera |
```

After:

```
| 14 | REV-002-C10 | Write three texts before the start: the named-yes script, the standard-week script, and the notice to guides and offices with the answer to why their name is passed on. Post each week's script at the start of the week; the support lead reads every relay each week against it, which covers engineering's weekly sample, and logs a leaked reply against its request rather than dropping it | REV-001, Intervention; its assumption on three agents and two scripts | Customer success and support, engineering, product | the start on 7 January | Sam Rivera |
```

Reason: Wording only: "at the start of the week" as support asked, "rather than dropping it" for support's "not dropped", and a note that reading every relay covers engineering's weekly sample.

### 20. Ranked changes, REV-002-C19 (sweep: change against its asking seats)

Before:

```
| 19 | REV-002-C19 | Fixed windows for every request: a booking counts if made within a set number of days of the yes, an answer if it comes within a set number of days of the question; check the last week's windows close before the read. A test week runs Thursday to Wednesday, and a repeat request from one organiser counts once | REV-001, Comparison and Size or duration | Data | the 2027-03-02 read | Sam Rivera |
```

After:

```
| 19 | REV-002-C19 | Fixed windows for every request: a booking counts if made within a set number of days of the yes, an answer if it comes within a set number of days of the question, the same for every request. Check the last week's windows close before the read, or move the read, as data asks; after a slip, whether the read moves or the last arm runs short is Sam Rivera's call in clash 4. A test week runs Thursday to Wednesday, and the test says in advance how a repeat request from one organiser is counted | REV-001, Comparison and Size or duration | Data | the 2 March 2027 read | Sam Rivera |
```

Reason: C19 said a repeat request counts once, which data did not ask: data asked that the test say how it is counted. "or move the read" put back as data's condition, with the choice after a slip left to clash 4 so C19 does not settle it.

### 21. Ranked changes, REV-002-C14 (sweep: change against its asking seats)

Before:

```
| 14 | REV-002-C14 | A written coding rule for doubt, with examples, applied by someone who did not relay the reply and cannot see the arm | REV-001, Success measure | Data | the 2027-03-02 read | Sam Rivera |
```

After:

```
| 21 | REV-002-C14 | Write before the start a coding rule for doubt, with examples, applied by someone who did not relay the reply and cannot see the arm | REV-001, Success measure | Data | the start on 7 January, because data asks for it written before the test; the 2 March 2027 read | Sam Rivera |
```

Reason: Data asked for the coding rule written before the test; added, and Blocks names the start.

### 22. Ranked changes, REV-002-C21 (sweep: change against its asking seats)

Before:

```
| 21 | REV-002-C21 | Any office that objects to its name or limit being passed on leaves the named-yes arm at once, and the case goes in the read | REV-001, Audience | Chief executive | nothing | Sam Rivera |
```

After:

```
| 22 | REV-002-C21 | Any office that objects, during the test or in the five calls, to its name or limit being passed on leaves the named-yes arm at once, and the case goes in the 2 March read | REV-001, Audience | Chief executive | nothing | Sam Rivera |
```

Reason: The chief executive's "during the test or in the five calls" put back.

### 23. Ranked changes, REV-002-C16 (sweep, dates in prose)

Before:

```
| 16 | REV-002-C16 | Read every off-Waypoint outcome by arm, case by case; an organiser who booked the named guide or office off Waypoint in a named-yes week counts as harm | REV-001, Guardrail measure | Finance | the 2027-03-02 read | Sam Rivera |
```

After:

```
| 20 | REV-002-C16 | Read every off-Waypoint outcome by arm, case by case; an organiser who booked the named guide or office off Waypoint in a named-yes week counts as harm | REV-001, Guardrail measure | Finance | the 2 March 2027 read | Sam Rivera |
```

Reason: Date in prose in Blocks.

### 24. Ranked changes, REV-002-C15 (sweep, dates in prose)

Before:

```
| 15 | REV-002-C15 | Disproof line 2 counts organisers who got a yes and did not book, as line 1 does | REV-001, What would disprove it | Data | the 2027-03-02 read | Sam Rivera |
```

After:

```
| 16 | REV-002-C15 | Disproof line 2 counts organisers who got a yes and did not book, as line 1 does | REV-001, What would disprove it | Data | the 2 March 2027 read | Sam Rivera |
```

Reason: Date in prose in Blocks.

### 25. Clashes, new row 8 (sweep: change against its asking seats)

Before:

```
(none)
```

After:

```
| 8 | Which check comes before a leading guide is named | Legal and risk: name a leading guide only where the office confirms that guide agreed to be named; otherwise name the office alone (seat returns) | Security and privacy: name a guide where the office confirms that guide has agreed, or where the guide already appears under that office's Waypoint account (seat returns) | real: a guide listed under the office's account may never have been asked, which legal and risk's "The person named should have been asked" rules out [I] | yes, personal data: a check before any guide is named must exist before the start | the check holds (REV-002-C4); which check is for the owner; until Sam Rivera rules, REV-002-C4 keeps the stricter, the office's confirmation that the guide agreed |
```

Reason: Legal and risk's and security and privacy's different checks before a guide is named, put to Sam Rivera as a clash.

### 26. Clashes, note under the table (sweep: claims)

Before:

```
No seat failed, so no floor blocks the verdict. [I] Six changes carry a seat's stated no on safety, the law or money: each turns that seat's pass into a no if it is not met, so they rank first below. [I]
```

After:

```
No seat failed, so no floor blocks the verdict. [I] Six changes answer a no on safety, the law, money or personal data, in the asking seat's own "What would make you say no" or in its seat file's "Says no when" lines: each turns that seat's pass into a no if it is not met, so they rank first below. [I]
```

Reason: C5 and C6 rest on lines in the seat files' "Says no when" (legal and risk on money; security and privacy on deletion) and C4 and C6 on personal data, so "a seat's stated no on safety, the law or money" said less than the six floors hold.

### 27. Finance subsection (sweep: figures)

Before:

```
- Those figures check out: 12% of £540 is £64.80, and November's GMV over its seats is about £126 a seat. [I]
```

After:

```
- 12% of £540 is £64.80, and November's GMV over its seats is about £126 a seat, so a group of nine at that rate is about £136 in commission, worked here from the files below. [I]
```

Reason: "Those figures check out" covered the seat's monthly range, which treats 12 weeks as three months. The arithmetic kept, the monthly range recomputed by calendar month, and the 1% check written out (working below).

### 28. Finance subsection, lines added (sweep: figures)

Before:

```
(none)
```

After:

```
- The seat's monthly range treats the 12 weeks as three months. By calendar months, the 41 groups at £64.80 to £136 each over 12 weeks come to about £960 to £2,010 a month, worked here. [I]
- The seat's "under 1% of net revenue" holds either way, because £2,010 is 0.86% of November's £232,661, worked here. [I]
```

Reason: As above.

### 29. Data subsection, last-week line (sweep: dates)

Before:

```
- It finds the last week's yeses get about four working days before the 2 March read, against weeks for the first, so the last arm is short-counted without fixed windows (seat returns).
```

After:

```
- It finds a yes relayed around 18 February gets its question around 25 February, about four working days before the 2 March read, where earlier weeks get weeks, so the last arm is short-counted without fixed windows (seat returns).
```

Reason: The pointer said all the last week's yeses get about four working days; the seat said that of a yes relayed around 18 February. A yes relayed on 11 February gets more.

### 30. Data subsection, line added (sweep: dates)

Before:

```
(none)
```

After:

```
- 25 February 2027 falls on a Thursday and 2 March 2027 on a Tuesday, so three working days fall before the read, four counting the day of the read, read from the calendar. [I]
```

Reason: Checks the seat's "about four working days" against the calendar.

### 31. Customer success and support subsection (sweep: seat pointers)

Before:

```
- It finds support carries the failure: if a named-yes group is cancelled for size, the organiser heard the promise from Waypoint, and nothing says who tells them or when (seat returns).
```

After:

```
- It finds support carries the failure: if a named-yes group is later cancelled because the guide meant less than the relay said, the organiser heard the promise from Waypoint, and nothing says who tells them or when (seat returns).
```

Reason: "cancelled for size" was the review's wording; the seat's finding says "cancelled because the guide meant less than the relay said".

### 32. Summary (sweep: changes against clashes)

Before:

```
**Proceed with changes:** every seat passed with changes and no floor blocks, so under the verdict rules support's time may go to the test once the changes ranked above are made. [I] It is not a revenue case: finance puts the commission on today's converted groups under 1% of net revenue, so the test buys evidence, not bookings (seat returns). The sharpest risk, which product, the chief executive and data each warn of, is six weeks of peak support time that end with no read on one arm (seat returns). The change that matters most is the go or no-go before 7 January with support's time sized and capped (REV-002-C7 and C8), because support's time is the cost this question weighs and no file measures it. [I]
```

After:

```
**Proceed with changes:** every seat passed with changes and no floor blocks, so under the verdict rules support's time may go to the test once the changes ranked above are made and Sam Rivera has ruled on the open clashes. [I] It is not a revenue case: finance puts the commission on today's converted groups under 1% of net revenue, so the test buys evidence, not bookings (seat returns). The sharpest risk, which product, the chief executive and data each warn of, is six weeks of peak support time that end with no read on one arm (seat returns). The change that matters most to the question asked is the go or no-go on 6 January 2027, with DEC-001 signed unless Sam Rivera rules otherwise on clash 7, and support's time sized and capped (REV-002-C7 and C8), because support's time is the cost this question weighs and no file measures it. [I]
```

Reason: The first sentence now waits on the open clashes too; the last names the go or no-go date and says DEC-001 signed holds unless Sam Rivera rules otherwise on clash 7, so the Summary does not settle clash 7.

### 33. Next step, first line (questions for Sam Rivera)

Before:

```
- Sam Rivera decides whether support's time goes to the test, and on clashes 1 to 5. None needs a chair's ruling, so none goes to convene-council.
```

After:

```
- Sam Rivera decides whether support's time goes to the test, and answers the questions below. None needs a chair's ruling, so none goes to convene-council.
```

Reason: Clashes 7 and 8 added; the questions are now listed.

### 34. Next step, second line (sweep: claims)

Before:

```
- REV-002-C1 to C7 must be met before the go or no-go on the last working day before 7 January. Changes to REV-001 go through behavioural-read, the skill that owns it; changes to the research brief go through research-brief; signing DEC-001 is Sam Rivera's.
```

After:

```
- Every change whose Blocks column names the start must be met by the go or no-go on Wednesday 6 January 2027. Changes to REV-001 go through behavioural-read, the skill that owns it; changes to the research brief go through research-brief; signing DEC-001 is Sam Rivera's.
```

Reason: C8 to C12 and C14 also block the start, so "C1 to C7" said less than the list holds.

### 35. Next step, verify-before-send line

Before:

```
- The review goes to verify-before-send as a separate pass before it is put to Sam Rivera. It is not graded yet.
```

After:

```
- The reworked review goes to verify-before-send as a fresh pass before it is put to Sam Rivera. It is not graded yet.
```

Reason: Rework, so a fresh pass.

### 36. Next step, questions for Sam Rivera, added

Before:

```
(none)
```

After:

```
1. DEC-001's open question, which REV-002-C7 now needs answered: is a research slot this half worth your peak-season time against the first-time traveller interviews?
2. Clash 1: if the read's own steps do not fit inside support's cap, which gives way, the steps or the cap?
3. Clash 2: when answers run short mid-test, save the read with a short call or reminder after week three, decide at the end of week four whether to stop, or both?
4. Clash 3: when the hard line is breached, or a group is cancelled for a yes that promised more than meant, does the named-yes arm pause until the case is read, or the whole test at the end of that week?
5. Clash 4: if the start slips, does the 2 March read move, or does it hold and the last arm run short?
6. Clash 5: run the test from 7 January, or tag today's replies now and run the named-yes test after the peak and after DEC-002-C6's review is read?
7. Clash 7: may the test start on your written acceptance of its risks with DEC-001 unsigned, or only once DEC-001 is signed?
8. Clash 8: may a leading guide be named because they appear under the office's Waypoint account, or only where the office confirms the guide agreed?
```

Reason: One question per open clash, and DEC-001's open question that C7 now needs.

### 37. Change log, line added

Before:

```
(none)
```

After:

```
- 2026-12-21: graded fail, red, in RUN-2026-12-21-5 (two majors, three minors); reworked in RUN-2026-12-21-6. REV-002-C7 now requires DEC-001 signed and Sam Rivera's answer on the research slot, with legal and risk's written acceptance raised as clash 7; REV-002-C2 pauses as Sam Rivera's answer to clash 3 says; the data findings carry every three-week window recomputed from the requests log, the highest being 13 of 44; clash 4 gives the last week's question dates after a one-week slip; changes are ranked floors first, then evidence over inference over assumption, then seat count, then cost; dates in prose are written in words. The sweep also raised clash 8 on naming a leading guide, made REV-002-C4 keep legal and risk's condition until Sam Rivera rules, kept every asking seat's condition whole in C5, C6, C8, C9, C10, C11, C12, C14, C19 and C21, took data off C8's askers because its ask is in C9, stopped C11 and C19 settling clashes 2 and 4, added finance's commission by calendar month, corrected support's pointer on a failed named yes and data's on the last week's yeses, and listed the questions for Sam Rivera. Not graded. Audit in `factory/runs/RUN-2026-12-21-6/audit.md`.
```

Reason: The rework's line.

### 38. Frontmatter

Before:

```
evidence: 0.39
graded: fail
light: red
```

After:

```
evidence: 0.35
graded: none
light: green
```

Reason: Ready for the next grade; evidence recounted. `updated` stays 2026-12-21, today's date.

## After the grade

The grade in `grader.md` is pass, green, with two minors. Both are handled here.

Minor 1, the roster's legal and risk quote. No change: the cell reads "the named yes states only what the guide or the office said", which matches REV-001's Ethics check row word for word. The grade's text "guide or office said" is not in the review.

Minor 2, the floor ground. Before: "(floor: personal data)" on REV-002-C4 and REV-002-C6; clash 8's floor cell "yes, personal data: a check before any guide is named must exist before the start"; the line under the clashes "answer a no on safety, the law, money or personal data,". After: "(floor: the law, data protection)"; "yes, the law (data protection): a check before any guide is named must exist before the start"; "answer a no on safety, the law (data protection included) or money,". Reason: step 5 names three floor grounds, and legal and risk's seat file says no where a step breaks a law in a region the product serves.

Frontmatter: `graded: pass`, `light: green` copied from the grade, in the review and in this run's `input.md`.
