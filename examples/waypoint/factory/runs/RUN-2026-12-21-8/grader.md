---
id: RUN-2026-12-21-8-grade
type: run
title: Grade for DEC-021 and 11 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032]
sources: [decisions/DEC-021-qualification-check-on-naming.md, decisions/DEC-022-feed-link-kept-secret.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-026-zone-less-times-shown-to-the-guide.md, decisions/DEC-027-start-and-end-keep-their-form.md, decisions/DEC-028-keep-open-kept-and-office-told.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-030-count-every-late-checkout.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, decisions/DEC-032-one-mark-on-each-closure.md, factory/line.yaml, factory/reversibility.yaml, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-003-outfitter-feed-roles.md, decisions/DEC-004-undecided-departures-close.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-013-departure-end.md, decisions/DEC-014-departed-guide-departures-close.md, decisions/DEC-017-office-names-the-guide.md, decisions/DEC-019-zone-less-busy-times.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md, factory/runs/RUN-2026-12-20-25/questions-2.md, factory/runs/RUN-2026-12-20-25/sam-review.md, factory/runs/RUN-2026-12-20-25/sam-review-2.md, factory/runs/RUN-2026-12-20-25/sam-review-3.md, factory/runs/RUN-2026-12-20-25/sam-review-4.md, factory/runs/RUN-2026-12-20-25/sam-review-5.md, factory/runs/RUN-2026-12-20-25/sam-review-6.md, factory/runs/RUN-2026-12-20-25/sam-review-7.md, record/track-record.md]
updated: 2026-12-21
graded: none
light: green
---

# Grade for DEC-021 and 11 more at station grill

## Inputs
- Output: the twelve root decisions of grill session 2 on PRD-001, `decisions/DEC-021-*.md` to `decisions/DEC-032-*.md`, written by grill-me in RUN-2026-12-20-25. Graded as one set.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: `skills/grill-me/SKILL.md`, with the root decision shape in `skills/grill-me/references/grill-record.md` ("Root decisions and their files"), which `skills/decision-log/references/decision-home.md` points to.
- Sources read: every path in each file's `sources` and `[E: ...]` labels, in full or at the line cited: PRD-001, the grill record, RISK-001, DEC-002, DEC-007, DEC-008, DEC-019, DEC-020, the glossary, the guide interviews, and in RUN-2026-12-20-25 the grill transcript, `questions.md`, `questions-2.md` and `sam-review.md` to `sam-review-7.md`. DEC-003, DEC-004, DEC-012, DEC-013, DEC-014 and DEC-017 were read for their confidence lines only, because a decision here names each as a part it rests on.
- Destination: the next action is item 29, linking DEC-021 to DEC-032 from PRD-001's `links` line. That is `amend-approved-artifact`, Amber, in `factory/reversibility.yaml`.
- Plan: 68 numbers, 131 labelled lines (53 evidence, 72 inference, 6 assumption), 106 links and source paths; 13 quotes of Sam Rivera's answers, each checked word for word against the grill transcript at its G number. Passes run in sequence over the twelve files.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | No open branches: the grill record's session 2 reads "15 walked, 0 open", and Q11 and Q12 carry an owner and a date. Every answer is in PRD-001: D18 to D26, D28, D30 and D31, and each rule, Scope line, row and question each decision names |
| Definition of done | fail | DEC-030 sits above a part it rests on (finding 1). Every other item met: each question carried a recommended answer and real options; floors shown word for word before each question that touched one; the G26 clash raised as G30 to G32; Sam Rivera confirmed the record. Track record rows wait on item 68, which Sam Rivera holds until the decisions are settled, so they are not counted against the set |
| Numbers | pass | 68 traced, 0 wrong, 0 untraced. Every check date traces to PRD-001: 2027-02-26 (Q2), 2027-03-05 (Q3), 2027-05-12 (D8, Q11), 2027-06-30 (Order 5, the week-six read). Every parent confidence matches its file |
| Claims | fail | by level: L1 0, L2 20, L3 14, L4 0, L5 0, L6 19; unsupported 0. The L6 lines each claim only what the named file says (a draft register, an in-review PRD or glossary, a run file's before text), and each file says it. Twelve files say the PRD will carry them once Sam Rivera says yes, where it now does (finding 3) |
| Labels | fail | evidence share stated and recomputed match in all twelve files (0.36 to 0.45). One belief labelled inference with no reasoning (finding 6) |
| Contract | fail | Every file has baseline, trade-off, confidence and check date. DEC-030's confidence is above Q12 (finding 1); DEC-028's check date reads a record that cannot show the case (finding 2); DEC-023's check date reads an estimate Q3 does not ask for (finding 4); three confidences name no evidence that would move them (finding 5) |
| Frontmatter | pass | type decision, station grill, owner Sam Rivera, links to PRD-001 and DEC-002, graded none; every `[E: path]` is in `sources`; titles 36 to 65 characters |
| Links | pass | every linked id and source path exists |
| Voice | pass | no em dashes, no banned words, headings in sentence case |
| Destination | pass | item 29 was shown to Sam Rivera before and after and approved; the grill record holds it until all twelve pass and sends it back to Sam Rivera if any does not. Nothing Amber or Red is set to run without a person. No contact details or named customer figures; the one interviewee cited is not named |

## Findings
1. Major. Contract, confidence. DEC-030, Output contract, Confidence. Medium (0.5) is above PRD-001 Q12, low (0.4), which the decision rests on. Evidence: DEC-030's Trade-off reads "It assumes booking records keep when a read closed each departure, which PRD-001 Q12 asks. [A]"; its Confidence reads "Medium (0.5), no higher than DEC-007 (0.6) and lowered for the assumption about booking records."; PRD-001 Q12 reads "low (0.4): no file says what the booking records keep". Its Decision also carries DEC-024's held-seat clash, and DEC-024 is low (0.4). DEC-025, resting on the same kind of assumption, sits at 0.4. Fix: lower to low (0.4), no higher than Q12 and DEC-024, or say in the cell why Q12 does not bear on it. Show Sam Rivera the before and after.
2. Major. Contract, check date. DEC-028, Output contract, Check date. It reads "support's record of every pilot double-booking (DEC-002-C9), read for shared departures closed by a busy time after the office set them to keep open." That record cannot show the case. Evidence: DEC-002-C9 records "where the other sale was made for every double-booking among pilot guides"; a closed departure takes no new booking, so its closure is no double-booking; RISK-001 R14 names the harm of such a closure as "lost sales on one departure for the length of the busy time"; DEC-024 and DEC-025 already say this record "holds double-bookings only". Fix: name a source that can show it, for instance Sam Rivera asking each pilot office at the week-six read, as DEC-024 does. Show Sam Rivera the before and after.
3. Minor, once in each of the twelve files. Claims. The Decision section's second paragraph says each call is "To be carried in PRD-001 D<n> ... once Sam Rivera says yes to the drafted text in `factory/runs/RUN-2026-12-20-25/outputs.md`." PRD-001 now carries every one of them, at each place named, on Sam Rivera's yes. Evidence: PRD-001 holds D18 to D26, D28, D30 and D31, rules 1 to 4, 11 and 14 to 16, the Scope lines, rows 3 and 9 and the new last row of who may change it, Risks, Dependencies, Q2, Q3 and Q11 as each file lists them; `sam-review-5.md` diffs the applied PRD against Sam Rivera's approved copy and finds it matches; the grill record ticks items 1 to 28. The root decision shape asks "where the PRD carries it". Files: DEC-021 (D18), DEC-022 (D19), DEC-023 (D20), DEC-024 (D21), DEC-025 (D22), DEC-026 (D23), DEC-027 (D24), DEC-028 (D25), DEC-029 (D26), DEC-030 (D28), DEC-031 (D30), DEC-032 (D31). Fix: "Carried in PRD-001 D<n>, ...", with the condition dropped.
4. Minor. Contract, check date. DEC-023, Output contract, Check date. It reads the engineering estimate (PRD-001 Q3) "for what judging overlap on an edit costs". Q3 does not ask that. Evidence: Q3 asks how often a feed is read, how long before a broken feed is reported, whether feeds mark tentative times usably, how many feeds carry zone-less times, and "what do the read and its support load cost?"; D20 says of an edit that "nothing new is read". Fix: have Q3 name it (a PRD change for Sam Rivera's yes, as D23 did for zone-less feeds), or read a source that will show it.
5. Minor, once in each of three files. Contract, confidence. The Confidence cell names the part that caps it but no evidence that would move it. Evidence: DEC-025 "Low (0.4), no higher than DEC-014 (0.4), the leaving close it applies to; DEC-007's own reason holds at 0.6."; DEC-029 "Medium (0.5), no higher than DEC-008 (0.5), whose trigger is read on it."; DEC-031 "Medium (0.5), no higher than DEC-029 (0.5), on which it rests, or DEC-020 (0.5), which it narrows." `standards/output-contract.md` fails "A confidence with no word on what would change it." Fix: add the mover, for instance DEC-014's "How long pilot offices take to name another guide" for DEC-025, and the pilot's two counts at week six for DEC-029 and DEC-031.
6. Minor. Labels. DEC-028, Context, third line: "An office that sets "keep open" on a closed departure has usually found a shared departure it missed. [I]" It is a belief about how offices act, "usually" does a number's job, and the sentence gives no reasoning. Evidence: RISK-001 R14 describes a missed shared departure but says nothing of how often. Fix: label it `[A]`, or give R14's missed shared departure as the reasoning and drop "usually". The evidence share stays 0.36 either way.

Set rule: 2 majors and 17 minors across 12 files. No file has five minors; DEC-023, DEC-025, DEC-028, DEC-029 and DEC-031 have two each. 17 minors is more than the 12 outputs, so the minors alone also fail the set.

## Unverifiable
- `factory/runs/RUN-2026-12-20-25/outputs.md`, which every decision names as the home of the drafted text: never read, by the grader's rule. The applied PRD-001 and Sam Rivera's reviews stand in for it.
- Sam Rivera's yes to each decision's text: taken from the tables in `sam-review.md` to `sam-review-3.md`. Without `outputs.md` I could not diff each file against the draft Sam Rivera saw myself. Sam Rivera's own diff in `sam-review-5.md` names DEC-024, DEC-025 and DEC-030 and says no other file outside the run folders differs from the approved copy.
- "No question was asked that a source settled": the list of what the sources settle sits in `questions.md`, which I read only at the lines the baselines quote and at G18. I did not re-derive it.

## Assumptions to state
- The adviser's answer to Q2 speaks to the stored link (DEC-022) and to the stored form of each start and end (DEC-027), though Q2's question names neither.
- The pilot starts by 12 May 2027, so the week-six reads due by 30 June 2027 happen (DEC-024, DEC-025, DEC-028 to DEC-032).
- Pilot guides and offices can recall, at week six, a refused payment on a held seat and whether the traveller was told (DEC-024).
- An office names a guide on a departure only through the step rule 15 checks (DEC-021).
- Support keeps the DEC-002-C9 record for every pilot double-booking (DEC-025, DEC-030).

## Contract
- Baseline: 68 numbers (68 traced, 0 wrong, 0 untraced); 53 evidence claims (L2 20, L3 14, L6 19; 0 unsupported), 13 of them Sam Rivera's answers checked word for word; evidence shares 12 of 12 confirmed; 6 of 10 rubric rows pass.
- Trade-off: the cheapest fix is DEC-030 to low (0.4) and DEC-028's check date to a question put to pilot offices at week six, with "carried in" in all twelve. Each goes back to Sam Rivera before and after, since Sam Rivera approved the text item by item, so item 29's links wait one more round.
- Confidence: high. Every quote, figure and confidence was checked against the file it names, read in full or at the line cited. A text in `outputs.md` that the decisions rely on and PRD-001 does not hold would lower it.
- Check date: 2026-12-22, the re-grade after the doer's fixes and Sam Rivera's yes to them.

GRADE: fail LIGHT: red
