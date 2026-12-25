---
id: RUN-2026-12-21-2-audit
type: run
title: Self-audit of the reworked behavioural read
status: draft
station: signal
owner: Sam Rivera
links: [RUN-2026-12-21-2, REV-001, IDEA-001]
sources: [ideas/REV-001-group-booking-behavioural-read.md, factory/runs/RUN-2026-12-20-26/grader.md, factory/runs/RUN-2026-12-20-26/read-returns.md, decisions/DEC-001-private-group-departures-verdict.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, context/strategy.md, context/glossary.md, context/personas/README.md]
updated: 2026-12-21
graded: none
light: green
---

# Self-audit of the reworked behavioural read

File audited: `ideas/REV-001-group-booking-behavioural-read.md`, every labelled line with its cited file open. Labels after the rework: 35 evidence, 39 inference, 13 assumption, 87 in all; 35 / 87 = 0.402, written 0.40 (was 0.47). `--unlabelled` lists 30 lines; each was read and none states a fact without a label: they are the question and scope lines, the roster row, the run note, pass and persona pointers, ranked changes, test design fields, the check date and next steps.

## The one-change choice (major 2)

The routine bundled two changes against today's reply: support setting up the one-off listing (saving the guide's day) and the organiser hearing a named guide's yes and limit before paying. Splitting into two arms against one control would need three groups out of about 15 requests a week, which the size cannot carry. The hypothesis is about doubt and the guide's yes, so the test keeps that part, the named yes, and holds everything else equal in both arms: support asks the guide or office in both, the guide or office sets up any listing as today, and REV-001-C2's wording goes to every week. Support setting up the listing becomes a later test of its own (REV-001-C3), run after this one reads, so the guide's saved day is read apart. The hypothesis's "not the number of checkouts" is gone, because neither arm changes checkouts. The comparison arm is no longer "today's reply" in full: support asks the guide in both arms, as ticket 48412's reply did, and the review says so.

## Findings and what changed

| # | Where | Before | After | Reason |
|---|---|---|---|---|
| 1 | Test: Success measure, Size, disproof; What not to do; Confidence; Check date | Success read as conversion by arm; disproof "Routine weeks convert no better ...; or most routine-week requests still end off Waypoint or with no booking; or guides and offices decline most asks"; confidence rises "if routine weeks convert clearly above" | The test is called qualitative in Size, Success measure, What not to do and Confidence. Success reads organisers' reasons by arm, bookings as counts. Disproof: two results the hypothesis forbids, with at least eight answers in the arm (doubt still given by half of named-yes non-bookers; doubt given by under a quarter of standard-week non-bookers), and fewer than eight means the arm has not read. Confidence and the check date read the same | The second clause fired at any rate under 50% against a 23% baseline, and the first read a rate the size cannot read. A named yes forbids doubt as the reason among those who got it; doubt being the pain forbids it being rare where no named yes was given. |
| 2 | Test: Hypothesis, Intervention, Comparison, Audience, Ethics; Verdict table row A; Ranked changes C3 | One support routine: ask, set up the listing, name the guide and limit; hypothesis "because the pain is doubt ..., not the number of checkouts"; C3 "name the guide and the group size they set" | One change, the named yes; listing set-up held equal; C3 is now the later listing set-up test; row A reads "the organiser hears a named guide's yes, and the guide's limit, before anyone pays", and its "support cannot set up the listing" case is gone | See the choice above. |
| 3 | Summary | Six sentences | Five: the two sentences on what the log cannot see folded into one | review-format.md and method.md: three to five sentences. |
| 4 | What not to do, first line; Size or duration | `[E: context/strategy.md]` on "until the evidence is clearer" and on the freeze to 6 January | Each says the strategy labels the line an assumption and is read as the plan in force because the strategy is approved, `[I]` | strategy.md labels both lines `[A]`; SKILL.md step 8 now says an `[E]` never rests on such a line, the strategy's included. |
| 5 | Felt, the yes; Size or duration | "The organiser wants a person's answer before paying, not only a seat. `[I]`"; "Too few to read a gap under about 15 points as real" with no working | "That organisers want a person's answer before paying ... is a guess about a feeling read from that question; the test's one question reads it. `[A]`"; "With two shares near 23% and 45 a side, the standard error of the gap is about 9 points, so a conversion gap under about 15 points could be chance, one-sided `[I]`" | A feeling stays `[A]` (step 8). Working: sqrt(2 x 0.23 x 0.77 / 45) is about 0.089; 1.645 x 8.9 is about 15 points. |
| 6 | Left out, PER-004 and test cards | PER-004: "books for self or partner, so the behaviour does not touch it. `[E: context/personas/README.md]`"; test cards unlabelled | PER-004 split: the grid cell `[E: context/personas/README.md]`, the consequence `[I]`; test cards `[I]` with DEC-001's roster as the reason | One claim per label; method.md now says each Left out line is labelled. |
| 7 | Verdict table, option D; What not to do, holds | "for offices that must keep one more entry in step (read returns)"; "an office said a hold is one more entry to keep in step (read returns)" | "for PER-002, which says a hold is one more entry to keep in step (read returns, PER-002)"; "PER-002 says a hold is one more entry to keep in step (read returns, PER-002)" | PER-002's answer, not a signal; method.md now says a persona's answer is worded as the persona's. |
| 8 | Clashes | Clash 2 closed as changed option, without PER-002's condition | New clash 3: PER-002's condition on A (a yes or no alone does not change what it does unless it can split the group across its guides), outcome for the owner, the split kept out by the strategy's "rotas, staff management or accounting", and outfitter requests counted apart; a list under the table carries each persona's answer on A with its condition whole | method.md: a contradicting persona with every condition carried whole. |

## The sweep, beyond the grade

| Class | Where found | Before | After |
|---|---|---|---|
| A disproof the size can read | Confidence, rise and fall; Check date | rise "if routine weeks convert clearly above"; check date read "conversion in routine weeks against today's-reply weeks" | rise and fall on the reasons by arm; check date reads the reasons against the two disproof lines, bookings as counts |
| A disproof the size can read | Assumptions under the test | none on answers | "Enough organisers answer the one question to reach eight answers in each arm. `[A]`" |
| One change | Comparison | "routine weeks against weeks answered as today" | named-yes weeks against standard weeks, with the note that support asks the guide in both |
| One change | Ranked changes C2 | C2 had no word on the arms | C2 goes to every week, so both arms get it |
| One change | Summary, second sentence | "a guide-confirmed request run by support for six weeks" | one support change, the named yes, with C2 in every week |
| `[E]` on an `[A]` line | Confidence, Trade-off | "Sam Rivera's time already committed in peak season, as DEC-001 names `[E: decisions/...]`" | "Persona validation plans are already due by 2 March 2027 `[E: context/personas/README.md]`, and the test adds to the same weeks, because DEC-001 makes Sam Rivera the owner of the research brief's changes `[I]`"; the peak season part rested on the strategy's Season line, labelled `[A]` |
| `[E]` on an `[A]` line | every `[E]` | checked | the remaining strategy `[E]`s rest on "The guide decides whether a trip runs." and "No rotas, staff management or accounting.", both unlabelled rules in "What we will not do"; the glossary, competitor, signal, metrics, README grid and validation table and DEC-001 lines cited carry no label of their own |
| Feelings as `[A]` | Felt, the doubt | "The fear is of the group being split, which loss aversion would weigh above the clicks. `[I]`" plus a separate `[A]` | one `[A]` line: a guess about a feeling, read by the test's question |
| Feelings as `[A]` | Compared; Summary | "the felt problem is doubt ... `[I]`"; Summary sentence on the felt problem `[I]` | `[A]`, saying the doubt and the yes are guesses the test reads |
| Feelings as `[A]` | What not to do, urgency | "Invented scarcity, once found out, costs trust in every other number on the page. `[I]`" | `[A]`: a guess about a feeling, from the method's refused patterns |
| `[I]` with no reasoning | Convened, superseded decisions | "... is about calendar sync. `[I]` (`decisions/` read, superseded first.)" | the reading of every status line put inside the labelled sentence |
| `[I]` with no reasoning | Felt, the cost | "No signal names the price as the pain. `[I]`" | "None of the five signal files has an organiser naming the price as the problem, read across all five, so the cost that shows is the payment's shape, not its size. `[I]`" |
| `[I]` with no reasoning | Compared, second line | "The conventional build answers the first and only part of the second. `[I]`" | gives the reason: one checkout gives no guide's answer before paying and corrects no belief |
| `[I]` with no reasoning | Success measure; Summary sentence 2; Confidence fall | bare `[I]`s | each now carries its "because" |
| `[I]` with no reasoning | Check date | `[I]` on a plan line | no label: a check date is not a claim |
| Unlabelled Left out lines | PER-008 | a trailing unlabelled sentence "(The floor comes from DEC-001's record ...)" | folded into the labelled line |
| Unlabelled Left out lines | Principles | "none was set aside." unlabelled | `[I]` with the reason, naming the principle that shapes the test |
| Persona words as people's | Verdict table row B | "as a new guide did not (read returns)" | the pointer names the behavioural pass, and the new guide's not knowing how is cited to the interview `[E: signals/2026-11-18-guide-interviews.md]` |
| Persona words as people's | Every "(read returns)" pointer | unnamed | each names its pass or persona (method.md) |
| Persona words as people's | Under the verdict table | "Two of the four persona passes said ..." | "PER-003 and PER-002 each said ..." |
| Persona words as people's | Clash 4 (was 3), PER-006 | "the option most likely to keep it on Waypoint" | "the option most likely to stop it paying the guide directly by bank transfer", PER-006's own answer |
| A persona's condition dropped | PER-005, PER-006, PER-003 on A | PER-005 and PER-003 in one line under the clashes; PER-006's budget-holder condition and PER-005's "on the guide's list" condition absent | the list under the clashes carries each, with what the test does about it, each inference `[I]` |
| Assumptions the test rests on | Technical felt-problem line; under the test | absent | every checkout path takes several seats `[A]` (C2 rests on it); requests keep arriving at about 15 a week `[A]`; DEC-001 signed and the brief written before 7 January `[A]`; a support reply falls outside the freeze `[I]` |
| Quote rule | Clash 3 | PER-002's words in quote marks on a line citing the strategy | paraphrased as PER-002's answer, so the only quote on that line is the strategy's |

No other line changed its claim. The persona passes were not re-run; every pointer still reads `factory/runs/RUN-2026-12-20-26/read-returns.md`.
