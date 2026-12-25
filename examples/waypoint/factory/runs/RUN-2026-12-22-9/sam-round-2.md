---
id: RUN-2026-12-22-9-round-2
type: run
title: For Sam Rivera, round 2, PRD-001 grill session 5 and R13
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-9-drafts-2, RUN-2026-12-22-9-transcript, PRD-001, PRD-001-grill, RISK-001, MOD-001, DEC-002, DEC-005, DEC-017, DEC-024, DEC-030, DEC-048, DEC-049, DEC-050, DEC-051]
sources: [factory/runs/RUN-2026-12-22-9/drafts-2.md, factory/runs/RUN-2026-12-22-9/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-10/grader.md, factory/runs/RUN-2026-12-22-11/grader.md, factory/runs/RUN-2026-12-22-12/grader.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/line.yaml, prds/PRD-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md]
updated: 2026-12-22
graded: none
light: amber
---

# For Sam Rivera, round 2, PRD-001 grill session 5 and R13

Three grades failed red. RUN-2026-12-22-10 found DEC-049 above two decisions it rests on, and three small faults in DEC-048 to DEC-051. RUN-2026-12-22-11 found G61 not yet carried, STORY-009 AC7 lifting a broken feed's close on an edit, no story listed for a re-cut, and two rules missing from the lens line. RUN-2026-12-22-12, on MOD-001, goes to domain-model, not here.

Every change is in `drafts-2.md` in this folder, each with its exact before and after, S5-14 to S5-31. Please answer each item yes, no or change, in `sam-review-2.md` in this folder. A yes covers only the lines shown. Nothing is applied until you answer, and no session goes to the grader until it is carried and you have confirmed it.

## Part 1: the fixes and G61, S5-14 to S5-24

| Item | What it does | Your answer |
|---|---|---|
| S5-14 | Ends 17 drafted change log lines (DEC-034 to DEC-046, DEC-048 to DEC-051) that still say "becomes" "once applied", and adds the line for your round 1 yes and your full stop changes to DEC-048 to DEC-051. DEC-033's "Waiting for Sam Rivera's yes" line is answered two lines above it. | Yes |
| S5-15 | DEC-049 goes from medium (0.5) to low (0.4), no higher than DEC-017 (row 9: a departure can name two guides) and DEC-005 (D4: a named guide's busy time closes it). 0.5 was your R11 figure, so this changes your answer. | Change: The cell keeps "Sam Rivera gave D26 (DEC-029) as its floor" as if it still were; and the change log must name my change |
| S5-16 | DEC-048's check date: Q3 gives how soon the guide is told, the least the trade lasts; feed status by guide at 2027-06-30 gives how long it lasted. | Yes |
| S5-17 | DEC-050 links DEC-002. | Yes |
| S5-18 · **Amber** | PRD-001: your G61 answer. Rule 4's last sentence names the office's switch to close; Dependencies, Q12 and D28 count its checkout; D53 drops "G61, still open"; new D54 says, as you asked, that a held seat at a switch's close is already refused; Related names DEC-048 to DEC-052. PRD-001 stays approved only on your yes to these exact lines. | Yes: Amber: part 3 |
| S5-19 | DEC-052, G61's root decision, at low (0.4) as you set it. It is its own file, not part of DEC-051: DEC-051 decides when a switch closes, DEC-052 what happens to a checkout then, as DEC-034 stood apart from DEC-023. DEC-030's count takes the switch, so DEC-030 goes back to graded none until its re-grade. | Change: DEC-030 now says DEC-052 "names this decision as" its own cap, but DEC-052's cell does not: it says DEC-030 and Q12 "sit at the same figure", and its mover lets it rise past them |
| S5-20 | RISK-001: the header's checkout line, F18 and R21's control name the switch's close. | Yes |
| S5-21 | STORY-004, 007, 015 and 016 re-quote rule 4. D54's criteria go to prd-to-stories, as D34's did. | Yes |
| S5-22 | STORY-009 AC7 lifts at once after an edit only while the feed can be read, and stays closed until a read works when it cannot (D50); E12, a new E13 and the first test follow. | Yes |
| S5-23 | Session 5 in the record: G61 answered and taken; 5 branches walked, none open; rules 4 and 6 in the lens line; your floors confirmation; your DEC-051 figure; D54; "Not settled here" lists STORY-003, 009, 010 and 019 for a re-cut. | Change: "Changes made to the PRD" names S5-18 to S5-23, but only S5-18 changes PRD-001 |
| S5-24 | The transcript: G61's answer, figure and floor, and your floors and DEC-051 answers, word for word. | Yes |

## Part 2: R13

**The question.** The model station is done when "every invariant tested with worked numbers; every break answered by a decision" (`factory/line.yaml`). R13 is a break, and it is open under PRD-001 Q13: can a hold refused at a close be paid if the departure opens again within its 48 hours? So MOD-001 cannot pass, and prd-to-prototype and prd-to-stories, which come after it, stay blocked until Q13's date, 2027-02-26. That is about nine weeks. In RUN-2026-12-22-8 you wrote: "My lean stays yes, since the traveller did nothing wrong."

**A. Decide R13 now.** A decision at low (0.4), on your lean, yes: a seat held before a close, still within its 48 hours when the departure opens again, or when another guide is named after a leaving, can be paid for, as a new booking on an open departure. Q13's answer is its check date.

- What it costs: one clause each in rules 4 and 11, a new D55 and DEC-053, RISK-001 R30's control, the quotes in 11 stories, and a short session 6 for you to confirm.
- What it buys: the model station can pass, and the stations after it can start now.
- If the terms say no: on 2027-02-26, D55 and its lines are reversed, with any criterion written for it. Q13 falls due before any pilot, so no traveller pays under D55 before the check.
- The floor: paying for a held seat within its 48 hours is today's payment flow, so A keeps DEC-002 criterion 4. A no would be the change.

**B. Keep R13 open and wait.**

- What it costs: the model station fails until 2027-02-26, and prd-to-prototype and prd-to-stories wait about nine weeks.
- What it buys: no line that might be reversed.

**Recommended: A**, at low (0.4), no higher than Q13 (0.4) or DEC-024 (0.4). The answer may be reversed, but before any traveller is affected, and it unblocks two stations now.

Your answer, A or B: **A** (Sam Rivera, 2026-12-22, `sam-review-2.md`)

## Part 3: only if you answer A, S5-25 to S5-29

These are drafted in full, so a yes needs no second round.

| Item | What it does | Your answer |
|---|---|---|
| S5-25 · **Amber** | PRD-001: one clause in rule 4 and one in rule 11, each after D21's, with a semicolon; Q13 stays open as D55's check; new D55; Related names DEC-053. PRD-001 stays approved only on your yes to these exact lines. | Yes: Amber: below |
| S5-26 | DEC-053, D55's root decision, at low (0.4), with check date 2027-02-26; its track record row; R13's note says D55 settled it. | Yes |
| S5-27 | RISK-001 R30: its control is D55, and Q13 is the check. | Yes |
| S5-28 | Four stories re-quote rule 4 and seven re-quote rule 11. D55's criteria go to prd-to-stories. | Yes |
| S5-29 | Session 6 in the record (G62, apart from session 5, as you asked), and G62 in the transcript. Your words for R13 go in the transcript word for word. If they are more than "A", they replace the "A" shown, and nothing else changes. | Change: G63 below; and "Changes made to the PRD" names S5-25 to S5-29, but only S5-25 changes PRD-001 |

## Part 4: the confirmations, asked only after the rest is applied

Please answer these only once the items you said yes to are in the real files.

1. **S5-30, only on A.** Read session 6 top to bottom on the real file. Do you confirm it as a true record, with its answer reflected in PRD-001? Your words go into its Confirmation word for word.
2. **S5-31, last.** Read session 5 top to bottom on the real file, as round 2 leaves it. Do you confirm it as a true record, with every answer reflected in PRD-001? Your words go into its Confirmation word for word. Then session 5 goes to the grader.

After that, MOD-001 goes back to domain-model for a full walk of rule 4's switch close, D54 and, on A, D55, with RUN-2026-12-22-12's six findings.

## Sam Rivera's answers, recorded

Sam Rivera answered on 2026-12-22 in `sam-review-2.md` in this folder. The answer cells above are Sam Rivera's, word for word. Sam Rivera's summary, word for word:

> I read the three grades, `sam-round-2.md` and every item in `drafts-2.md`, and each changed file with the round applied on two copies, one with A and one without. My answers to S5-14 to S5-24: 8 yes, 0 no and 3 changes (S5-15, S5-19 and S5-23). S5-18: yes, PRD-001 stays approved with exactly those lines. R13: A. S5-25 to S5-29: 4 yes and 1 change (S5-29), and S5-25: yes. I raise one new question, G63, for the next round. I confirm neither session yet.

Each part of the answer, word for word, with every change as Sam Rivera wrote it:

> ## Part 1: S5-14 to S5-24
>
> | Item | My answer | Why |
> |---|---|---|
> | S5-14 | Yes | |
> | S5-15 | Change | The cell keeps "Sam Rivera gave D26 (DEC-029) as its floor" as if it still were; and the change log must name my change |
> | S5-16 | Yes | |
> | S5-17 | Yes | |
> | S5-18 | Yes | Amber: part 3 |
> | S5-19 | Change | DEC-030 now says DEC-052 "names this decision as" its own cap, but DEC-052's cell does not: it says DEC-030 and Q12 "sit at the same figure", and its mover lets it rise past them |
> | S5-20 | Yes | |
> | S5-21 | Yes | |
> | S5-22 | Yes | |
> | S5-23 | Change | "Changes made to the PRD" names S5-18 to S5-23, but only S5-18 changes PRD-001 |
> | S5-24 | Yes | |
>
> ### S5-15: DEC-049's Confidence cell and change log
>
> A floor that was wrong should not read as if it still holds. DEC-051's record says I "missed DEC-003"; DEC-049's cell should say the same of DEC-017 and DEC-005. Edits 1, 2 and 5 are a yes.
>
> Edit 3 (`decisions/DEC-049-two-guides-one-closure-each-count.md`). In the drafted after, this text:
>
> ```text
> and DEC-032 (0.5), whose one mark it shares, hold above it, and Sam Rivera gave D26 (DEC-029) as its floor.
> ```
>
> becomes:
>
> ```text
> and DEC-032 (0.5), whose one mark it shares, hold above it. Sam Rivera gave D26 (DEC-029) as its floor at R11 and missed DEC-017 and DEC-005.
> ```
>
> Edit 4 (`decisions/DEC-049-two-guides-one-closure-each-count.md`). In the drafted after, this text:
>
> ```text
> round 2 of RUN-2026-12-22-9, on Sam Rivera's yes.
> ```
>
> becomes:
>
> ```text
> round 2 of RUN-2026-12-22-9, on Sam Rivera's change to S5-15, applied in Sam Rivera's words.
> ```
>
> ### S5-19: DEC-052's Confidence cell and change log
>
> DEC-052 widens DEC-030's count, as DEC-034 does, so DEC-030 caps it, as it caps DEC-034. Its cell must name DEC-030 and Q12 as caps, and its mover must raise it no higher than they allow. Then DEC-030's line that DEC-052 names it as its own cap is true. Both edits are in edit 1, the new file. Edits 2 to 9 are a yes.
>
> Edit 1 (`decisions/DEC-052-checkout-completes-at-a-switchs-close.md`). In the drafted after, this text:
>
> ```text
> | Confidence | Low (0.4), no higher than DEC-051 (0.4), whose close it follows, or DEC-034 (0.4), whose reason it applies, as Sam Rivera set at G61; DEC-030 (0.4), whose count it widens, and PRD-001 Q12 (0.4), which asks whether booking records keep a switch's close, sit at the same figure. The week-six count would lower it, or raise it no higher than DEC-051 and DEC-034 allow. [I] |
> ```
>
> becomes:
>
> ```text
> | Confidence | Low (0.4), as Sam Rivera set at G61: no higher than DEC-051 (0.4), whose close it follows, or DEC-034 (0.4), whose reason it applies, and no higher than DEC-030 (0.4), whose count it widens, or PRD-001 Q12 (0.4), which asks whether booking records keep a switch's close. The week-six count would lower it, or raise it no higher than DEC-051, DEC-034, DEC-030 and Q12 allow. [I] |
> ```
>
> Edit 1 (`decisions/DEC-052-checkout-completes-at-a-switchs-close.md`). In the drafted after, this text:
>
> ```text
> as a root decision of PRD-001 (D54), on Sam Rivera's yes.
> ```
>
> becomes:
>
> ```text
> as a root decision of PRD-001 (D54), on Sam Rivera's yes, with the Confidence cell on Sam Rivera's change to S5-19, applied in Sam Rivera's words.
> ```
>
> ### S5-23: the change line
>
> Edits 1 to 6 and 8 are a yes.
>
> Edit 7 (`prds/PRD-001-grill.md`). In the drafted after, this text:
>
> ```text
> - [x] S5-18 to S5-23 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`, round 2:
> ```
>
> becomes:
>
> ```text
> - [x] S5-18 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`, round 2:
> ```
>
> ## Part 2: R13
>
> My answer: **A.** Decide R13 now, yes, at low (0.4), on my lean, with Q13's answer as its check.
>
> | Choice | What it costs, as the file shows | What it buys |
> |---|---|---|
> | A | One clause each in rules 4 and 11, D55 and DEC-053, R30's control, the quotes in 11 stories, and session 6. If the terms say no, D55 and its lines are reversed on 2027-02-26, with any criterion written for it | The model station can pass, and the stations after it start now |
> | B | The model station fails until 2027-02-26, and prd-to-prototype and prd-to-stories wait about nine weeks | No line that might be reversed |
>
> Why A. The traveller did nothing wrong. Paying for a held seat within its 48 hours is today's payment flow, so A keeps DEC-002 criterion 4: "nothing changes the booking or payment flow between 18 December and 6 January". Q13 falls due before any pilot, so no traveller pays under D55 before the check. A reversal costs a few lines; nine weeks of waiting costs two stations.
>
> Floor and figure: criterion 4's payment-flow line, which A keeps. Low (0.4), no higher than Q13 (0.4) or DEC-024 (0.4).
>
> ## Part 3: S5-25 to S5-29, on A
>
> | Item | My answer | Why |
> |---|---|---|
> | S5-25 | Yes | Amber: below |
> | S5-26 | Yes | |
> | S5-27 | Yes | |
> | S5-28 | Yes | |
> | S5-29 | Change | G63 below; and "Changes made to the PRD" names S5-25 to S5-29, but only S5-25 changes PRD-001 |
>
> My words for G62 are "A", as S5-29 shows.
>
> **S5-18 and S5-25 in place.** I read rule 4, rule 11, Dependencies, Q12, Q13, D28, D53, D54, D55, Related and both change log lines in PRD-001 on the A copy. Rule 4's last sentence names the switch's close, and D54 says the held seat at it is already refused, as I asked. D55's clauses each follow D21's, with a semicolon, so no sentence a story cites moves. Q13 stays open as D55's check. D54 and D55 quote me word for word. The share holds at 0.49. My answer: yes, PRD-001 stays approved with exactly the lines in S5-18 and S5-25.
>
> **G63, a new question.** It is not a reason to hold D55, but session 6's walk missed it. Under D55, a traveller whose seat was held before a guide's leaving can pay for it once the office names another guide. D44 tells booked travellers of the new guide, and D49 gives them a week to cancel. Neither reaches a traveller who books by paying for a hold after the naming. At G56 I said of a new guide: "They chose the first guide." So: is that traveller told of the new guide before paying, and do they get D49's week to cancel? My lean is yes to both. Please put it to me in the next round, with options and a recommendation. Its lines may touch rules 11 and 17.
>
> ### S5-29: session 6 and G62
>
> Edit 1 is a yes.
>
> Edit 2 (`prds/PRD-001-grill.md`). In the drafted after, this text:
>
> ```text
> Branches: 1 walked, none open · Gap lenses: rules 4 and 11 and D55 walked once; it raised nothing
> ```
>
> becomes:
>
> ```text
> Branches: 1 walked, 1 open (G63) · Gap lenses: rules 4 and 11 and D55 walked once; it raised nothing, and Sam Rivera raised G63 on reading it
> ```
>
> Edit 2 (`prds/PRD-001-grill.md`). In the drafted after, this text:
>
> ```text
> | G62 | Edges · rules 4 and 11, D21, Q13 · MOD-001 R13 | Decide R13 now, yes at low (0.4) with Q13's answer as its check, so the model station can pass, or keep it open until Q13? | A: decide yes now, at low (0.4), on Sam Rivera's lean, with Q13's answer as its check | A | taken | PRD-001 D55 |
> ```
>
> becomes:
>
> ```text
> | G62 | Edges · rules 4 and 11, D21, Q13 · MOD-001 R13 | Decide R13 now, yes at low (0.4) with Q13's answer as its check, so the model station can pass, or keep it open until Q13? | A: decide yes now, at low (0.4), on Sam Rivera's lean, with Q13's answer as its check | A | taken | PRD-001 D55 |
> | G63 | Edges · rules 11 and 17, D44, D49, D55 · raised by Sam Rivera | When a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? | to be put in the next round, with options | awaiting Sam Rivera; Sam Rivera leans yes to both | open | none yet |
> ```
>
> Edit 2 (`prds/PRD-001-grill.md`). In the drafted after, this text:
>
> ```text
> - PRD-001 Q13 stays open as D55's check: Sam Rivera, once the adviser's reading of the terms is in (Q2), by 2027-02-26. A no reverses D55.
> ```
>
> becomes:
>
> ```text
> - PRD-001 Q13 stays open as D55's check: Sam Rivera, once the adviser's reading of the terms is in (Q2), by 2027-02-26. A no reverses D55.
> - G63, open: Sam Rivera, in the next round of RUN-2026-12-22-9, before session 6 is confirmed.
> ```
>
> Edit 2 (`prds/PRD-001-grill.md`). In the drafted after, this text:
>
> ```text
> - [x] S5-25 to S5-29 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`:
> ```
>
> becomes:
>
> ```text
> - [x] S5-25 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`:
> ```
>
> Edit 3 (`factory/runs/RUN-2026-12-22-9/grill-transcript.md`). In the drafted after, this text:
>
> ```text
> shows the held seat as a clash only while the departure is closed. Nothing raised.
> ```
>
> becomes:
>
> ```text
> shows the held seat as a clash only while the departure is closed. Nothing raised by the walk.
>
> Sam Rivera raised G63 on reading it, in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: when a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? Open; it is put to Sam Rivera in the next round, with options and a recommended answer.
> ```
>
> ## Part 4: the confirmations
>
> I do not confirm session 5 or session 6 now. I will read each top to bottom on the real file once this round is applied, and session 6 waits on G63 too.

Applied on 2026-12-22 in round 2, with choice A and the four changes in Sam Rivera's words (S5-15, S5-19, S5-23 and S5-29), as `audit.md` Part 9 records. G63 is drafted in round 3 (`drafts-3.md`, `sam-round-3.md`). Neither session is confirmed. S5-30 and S5-31 are not applied: the confirmations are asked in round 3, as S5-37 and S5-38, once round 3 is applied.

