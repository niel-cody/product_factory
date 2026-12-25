---
id: RUN-2026-12-22-9-review-2
type: run
title: Sam Rivera's answers on session 5 round 2, S5-14 to S5-29 and R13
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-9-round-2, RUN-2026-12-22-9-drafts-2, RUN-2026-12-22-9-transcript, RUN-2026-12-22-10-grade, PRD-001, PRD-001-grill, RISK-001, MOD-001, DEC-002, DEC-005, DEC-017, DEC-024, DEC-030, DEC-034, DEC-049, DEC-051]
sources: [factory/runs/RUN-2026-12-22-9/sam-round-2.md, factory/runs/RUN-2026-12-22-9/drafts-2.md, factory/runs/RUN-2026-12-22-9/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-10/grader.md, factory/runs/RUN-2026-12-22-11/grader.md, factory/runs/RUN-2026-12-22-12/grader.md, factory/runs/RUN-2026-12-22-8/sam-review.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, record/track-record.md, decisions/DEC-030-count-every-late-checkout.md, decisions/DEC-034-checkout-completes-at-an-edits-close.md, decisions/DEC-049-two-guides-one-closure-each-count.md, stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on session 5 round 2, S5-14 to S5-29 and R13

I read the three grades, `sam-round-2.md` and every item in `drafts-2.md`, and each changed file with the round applied on two copies, one with A and one without. My answers to S5-14 to S5-24: 8 yes, 0 no and 3 changes (S5-15, S5-19 and S5-23). S5-18: yes, PRD-001 stays approved with exactly those lines. R13: A. S5-25 to S5-29: 4 yes and 1 change (S5-29), and S5-25: yes. I raise one new question, G63, for the next round. I confirm neither session yet.

## The grades

- **RUN-2026-12-22-10.** I accept all four findings. Finding 1 is the same miss as DEC-051 in round 1: my R11 figure took D26 as its floor and missed DEC-017 and DEC-005, which the two-guide case rests on. DEC-049 goes to low (0.4).
- **RUN-2026-12-22-11.** I accept all four findings. G61 and my floors answer go into the record and the transcript, STORY-009 AC7 gets D50's condition, and the four stories are listed for a re-cut.
- **RUN-2026-12-22-12.** That is for domain-model. Its walk should also take R11's recommendation to low (0.4), with DEC-049. The R13 note in `drafts-2.md` is not a clash: R13's track record row carries the break-real figure, medium (0.5), and MOD-001's row reads the same for "real". Only its recommendation reads low (0.4).

## How I checked

- **Each before matches once.** `drafts-2.md` holds 101 edits: 2 new files and 99 befores. 87 befores match their real file exactly once. The other 12 chain on an earlier item, and each matches once in the text that item leaves: S5-22 edit 3; S5-25 edits 1, 4 and 5; S5-26 edit 3; S5-28 edits 1 to 4; S5-29 edits 1 to 3.
- **The whole set on a copy.** Applied in order, no edit clashes with another. The workspace check raises only the grade gates the drafts name: PRD-001 citing DEC-030 and DEC-048 to DEC-052, and on A DEC-053, until each passes. `--hedges`, `--movers` and `--stale` list nothing on the decisions, PRD-001 or the record.
- **Shares.** PRD-001: 112 cited, 105 inferred and 11 assumed without A, 114, 107 and 11 with it, 0.49 both ways. DEC-052: 5, 6 and 1, 0.42. DEC-053: 6, 5 and 0, 0.55. DEC-048 to DEC-051 and DEC-030 are unchanged. Each matches its file and its item.
- **Quotes.** Every quote that cites a file is in that file word for word. Every quote of mine, in D54, D55, DEC-052, DEC-053, the record and the transcript, is in `sam-review.md` here or in `factory/runs/RUN-2026-12-22-8/sam-review.md` word for word.
- **Rules quoted whole.** On both copies, every story that quotes rule 2, 3, 4 or 11 whole matches PRD-001's new text exactly.
- **My changes too.** With my changes applied on the A copy, the shares stay as above, and the same checks pass.

## Part 1: S5-14 to S5-24

| Item | My answer | Why |
|---|---|---|
| S5-14 | Yes | |
| S5-15 | Change | The cell keeps "Sam Rivera gave D26 (DEC-029) as its floor" as if it still were; and the change log must name my change |
| S5-16 | Yes | |
| S5-17 | Yes | |
| S5-18 | Yes | Amber: part 3 |
| S5-19 | Change | DEC-030 now says DEC-052 "names this decision as" its own cap, but DEC-052's cell does not: it says DEC-030 and Q12 "sit at the same figure", and its mover lets it rise past them |
| S5-20 | Yes | |
| S5-21 | Yes | |
| S5-22 | Yes | |
| S5-23 | Change | "Changes made to the PRD" names S5-18 to S5-23, but only S5-18 changes PRD-001 |
| S5-24 | Yes | |

### S5-15: DEC-049's Confidence cell and change log

A floor that was wrong should not read as if it still holds. DEC-051's record says I "missed DEC-003"; DEC-049's cell should say the same of DEC-017 and DEC-005. Edits 1, 2 and 5 are a yes.

Edit 3 (`decisions/DEC-049-two-guides-one-closure-each-count.md`). In the drafted after, this text:

```text
and DEC-032 (0.5), whose one mark it shares, hold above it, and Sam Rivera gave D26 (DEC-029) as its floor.
```

becomes:

```text
and DEC-032 (0.5), whose one mark it shares, hold above it. Sam Rivera gave D26 (DEC-029) as its floor at R11 and missed DEC-017 and DEC-005.
```

Edit 4 (`decisions/DEC-049-two-guides-one-closure-each-count.md`). In the drafted after, this text:

```text
round 2 of RUN-2026-12-22-9, on Sam Rivera's yes.
```

becomes:

```text
round 2 of RUN-2026-12-22-9, on Sam Rivera's change to S5-15, applied in Sam Rivera's words.
```

### S5-19: DEC-052's Confidence cell and change log

DEC-052 widens DEC-030's count, as DEC-034 does, so DEC-030 caps it, as it caps DEC-034. Its cell must name DEC-030 and Q12 as caps, and its mover must raise it no higher than they allow. Then DEC-030's line that DEC-052 names it as its own cap is true. Both edits are in edit 1, the new file. Edits 2 to 9 are a yes.

Edit 1 (`decisions/DEC-052-checkout-completes-at-a-switchs-close.md`). In the drafted after, this text:

```text
| Confidence | Low (0.4), no higher than DEC-051 (0.4), whose close it follows, or DEC-034 (0.4), whose reason it applies, as Sam Rivera set at G61; DEC-030 (0.4), whose count it widens, and PRD-001 Q12 (0.4), which asks whether booking records keep a switch's close, sit at the same figure. The week-six count would lower it, or raise it no higher than DEC-051 and DEC-034 allow. [I] |
```

becomes:

```text
| Confidence | Low (0.4), as Sam Rivera set at G61: no higher than DEC-051 (0.4), whose close it follows, or DEC-034 (0.4), whose reason it applies, and no higher than DEC-030 (0.4), whose count it widens, or PRD-001 Q12 (0.4), which asks whether booking records keep a switch's close. The week-six count would lower it, or raise it no higher than DEC-051, DEC-034, DEC-030 and Q12 allow. [I] |
```

Edit 1 (`decisions/DEC-052-checkout-completes-at-a-switchs-close.md`). In the drafted after, this text:

```text
as a root decision of PRD-001 (D54), on Sam Rivera's yes.
```

becomes:

```text
as a root decision of PRD-001 (D54), on Sam Rivera's yes, with the Confidence cell on Sam Rivera's change to S5-19, applied in Sam Rivera's words.
```

### S5-23: the change line

Edits 1 to 6 and 8 are a yes.

Edit 7 (`prds/PRD-001-grill.md`). In the drafted after, this text:

```text
- [x] S5-18 to S5-23 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`, round 2:
```

becomes:

```text
- [x] S5-18 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`, round 2:
```

## Part 2: R13

My answer: **A.** Decide R13 now, yes, at low (0.4), on my lean, with Q13's answer as its check.

| Choice | What it costs, as the file shows | What it buys |
|---|---|---|
| A | One clause each in rules 4 and 11, D55 and DEC-053, R30's control, the quotes in 11 stories, and session 6. If the terms say no, D55 and its lines are reversed on 2027-02-26, with any criterion written for it | The model station can pass, and the stations after it start now |
| B | The model station fails until 2027-02-26, and prd-to-prototype and prd-to-stories wait about nine weeks | No line that might be reversed |

Why A. The traveller did nothing wrong. Paying for a held seat within its 48 hours is today's payment flow, so A keeps DEC-002 criterion 4: "nothing changes the booking or payment flow between 18 December and 6 January". Q13 falls due before any pilot, so no traveller pays under D55 before the check. A reversal costs a few lines; nine weeks of waiting costs two stations.

Floor and figure: criterion 4's payment-flow line, which A keeps. Low (0.4), no higher than Q13 (0.4) or DEC-024 (0.4).

## Part 3: S5-25 to S5-29, on A

| Item | My answer | Why |
|---|---|---|
| S5-25 | Yes | Amber: below |
| S5-26 | Yes | |
| S5-27 | Yes | |
| S5-28 | Yes | |
| S5-29 | Change | G63 below; and "Changes made to the PRD" names S5-25 to S5-29, but only S5-25 changes PRD-001 |

My words for G62 are "A", as S5-29 shows.

**S5-18 and S5-25 in place.** I read rule 4, rule 11, Dependencies, Q12, Q13, D28, D53, D54, D55, Related and both change log lines in PRD-001 on the A copy. Rule 4's last sentence names the switch's close, and D54 says the held seat at it is already refused, as I asked. D55's clauses each follow D21's, with a semicolon, so no sentence a story cites moves. Q13 stays open as D55's check. D54 and D55 quote me word for word. The share holds at 0.49. My answer: yes, PRD-001 stays approved with exactly the lines in S5-18 and S5-25.

**G63, a new question.** It is not a reason to hold D55, but session 6's walk missed it. Under D55, a traveller whose seat was held before a guide's leaving can pay for it once the office names another guide. D44 tells booked travellers of the new guide, and D49 gives them a week to cancel. Neither reaches a traveller who books by paying for a hold after the naming. At G56 I said of a new guide: "They chose the first guide." So: is that traveller told of the new guide before paying, and do they get D49's week to cancel? My lean is yes to both. Please put it to me in the next round, with options and a recommendation. Its lines may touch rules 11 and 17.

### S5-29: session 6 and G62

Edit 1 is a yes.

Edit 2 (`prds/PRD-001-grill.md`). In the drafted after, this text:

```text
Branches: 1 walked, none open · Gap lenses: rules 4 and 11 and D55 walked once; it raised nothing
```

becomes:

```text
Branches: 1 walked, 1 open (G63) · Gap lenses: rules 4 and 11 and D55 walked once; it raised nothing, and Sam Rivera raised G63 on reading it
```

Edit 2 (`prds/PRD-001-grill.md`). In the drafted after, this text:

```text
| G62 | Edges · rules 4 and 11, D21, Q13 · MOD-001 R13 | Decide R13 now, yes at low (0.4) with Q13's answer as its check, so the model station can pass, or keep it open until Q13? | A: decide yes now, at low (0.4), on Sam Rivera's lean, with Q13's answer as its check | A | taken | PRD-001 D55 |
```

becomes:

```text
| G62 | Edges · rules 4 and 11, D21, Q13 · MOD-001 R13 | Decide R13 now, yes at low (0.4) with Q13's answer as its check, so the model station can pass, or keep it open until Q13? | A: decide yes now, at low (0.4), on Sam Rivera's lean, with Q13's answer as its check | A | taken | PRD-001 D55 |
| G63 | Edges · rules 11 and 17, D44, D49, D55 · raised by Sam Rivera | When a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? | to be put in the next round, with options | awaiting Sam Rivera; Sam Rivera leans yes to both | open | none yet |
```

Edit 2 (`prds/PRD-001-grill.md`). In the drafted after, this text:

```text
- PRD-001 Q13 stays open as D55's check: Sam Rivera, once the adviser's reading of the terms is in (Q2), by 2027-02-26. A no reverses D55.
```

becomes:

```text
- PRD-001 Q13 stays open as D55's check: Sam Rivera, once the adviser's reading of the terms is in (Q2), by 2027-02-26. A no reverses D55.
- G63, open: Sam Rivera, in the next round of RUN-2026-12-22-9, before session 6 is confirmed.
```

Edit 2 (`prds/PRD-001-grill.md`). In the drafted after, this text:

```text
- [x] S5-25 to S5-29 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`:
```

becomes:

```text
- [x] S5-25 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`:
```

Edit 3 (`factory/runs/RUN-2026-12-22-9/grill-transcript.md`). In the drafted after, this text:

```text
shows the held seat as a clash only while the departure is closed. Nothing raised.
```

becomes:

```text
shows the held seat as a clash only while the departure is closed. Nothing raised by the walk.

Sam Rivera raised G63 on reading it, in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: when a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? Open; it is put to Sam Rivera in the next round, with options and a recommended answer.
```

## Part 4: the confirmations

I do not confirm session 5 or session 6 now. I will read each top to bottom on the real file once this round is applied, and session 6 waits on G63 too.
