---
id: RUN-2026-12-20-2-grade
type: run
title: Grade for DEC-002 at station verdict
status: draft
station: verdict
owner: Sam Rivera
links: [DEC-002, IDEA-002]
sources: [decisions/DEC-002-guide-calendar-sync-verdict.md, ideas/IDEA-002-guide-calendar-sync.md, record/track-record.md, factory/runs/RUN-2026-12-20-2/council-transcript.md, research/RES-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/outfitter-booking-manager.md, context/personas/new-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/seat-outfitter-owner.md, context/personas/anti-operator-wants-a-back-office.md, decisions/DEC-001-private-group-departures-verdict.md, factory/runs/RUN-2026-12-04-1/triage.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for DEC-002 at station verdict

## Inputs
- Output: `decisions/DEC-002-guide-calendar-sync-verdict.md`; in `ideas/IDEA-002-guide-calendar-sync.md` the DEC-002 link, the 2026-12-20 change log line and the Verdict section; the idea-to-verdict row for DEC-002 in `record/track-record.md`; `factory/runs/RUN-2026-12-20-2/council-transcript.md` as a test-result file.
- Done when: "council verdict of Go, Not yet or No is recorded as a decision with the output contract, and the idea links to it"
- Definition of done: skills/idea-to-verdict/SKILL.md (with references/verdict-rules.md and references/evidence.md) and skills/convene-council/SKILL.md (with references/decision-record.md)
- Sources read: every file in DEC-002's `sources`; every `[E]` path in its body; the six seated persona files; IDEA-001's frontmatter (for the both-ways link); the RUN-2026-12-04-1 triage table the related-ideas row names.
- Destination: the caller copies the grade into DEC-002's `graded` and `light` (write-workspace-draft, Green); then the owner signs or overrules, a person's step; the prd station follows only after that sign-off (write-workspace-draft, Green).
- Plan: about 70 distinct figures, 113 labelled claims (57 `[E]`, 56 `[I]`, 0 `[A]`), 9 links and 12 source paths; passes run in sequence, one section at a time, because this client runs no sub-agents.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Go recorded in `decisions/` as a verdict with a full output contract; IDEA-002 links to DEC-002 and carries a matching Verdict section |
| Definition of done | pass | Every idea-to-verdict and convene-council item met; the audit item is unverifiable by rule (audit.md not read); the re-run item does not apply, as no earlier IDEA-002 verdict exists |
| Numbers | pass | about 70 traced, 0 wrong, 0 untraced; funnel recomputed from all 12 rows (656 of 24,975 = 2.63%; 203 of 8,408 = 2.41%; 230 of 8,337 = 2.76%; 921 cancellations); 31 + 16 + 14 = 61, less 6 = 55; 17 + 9 + 8 + 6 + 5 = 45; 2.76% × 0.45 = 1.24%; 251 of 702 = 35.8%; refunds £440 and credit £15 + £20 = £35; weights for 26 and against 11 re-added |
| Claims | pass | by level: L1 16, L2 16, L3 15, L4 0, L5 4, L6 6; unsupported 0. The six L6 lines (panel README, RES-002) each state what that record says, and the README's validation dates match the six persona files |
| Labels | pass | evidence share stated 0.50, recomputed 57 of 113 = 0.50 |
| Contract | pass | baseline with source, trade-off named, confidence 0.55 against the 0.5 bar and below RES-002's 0.6 with what moves it, check date 2027-02-26 with what is read; kill line, the January reach line, named alike in DEC-002, IDEA-002 and the track-record row |
| Frontmatter | pass | every required field present; `type: verdict`, `station: verdict`, `status: in-review`, owner a person, links IDEA-002, RES-002 and CTX-002 all exist, all 12 source paths exist, `graded: none` |
| Links | pass | roster links to six persona files that exist; IDEA-002's relative link to DEC-002 resolves; IDEA-001 and IDEA-002 link each other; DEC-001-C7 says what row IDEA-001 of the related ideas table says |
| Voice | pass | no em dashes, no banned words, no quoted phrases to check, headings in sentence case |
| Destination | pass | no contact details, no named party's own figures (the outfitter at about 30% is unnamed), ticket numbers left out; nothing Amber or Red is set to run without a person |

The verdict checks out against the rules: every success criterion marked met with its evidence, no blocking clash open, scores 4, 3, 3 and 5 with none under 3, confidence 0.55 at or above the medium bar, and the table not even (26 for, 11 against), so Go is the call the rules give. The count that splits is entered as two rows weighted alike by soundness (items 2 and 3, weight 3 each), and item 17 is left out of both totals with its reason in its row. Every member's line in Findings and Rounds matches the transcript, every proto-persona mark is in place, and the record says the council was not independent.

## Findings
1. Minor. Claims. Evidence, item 7. Of the six low-rated reviews counted "for" a read, one is review 9, a hold that expired, which a read of busy and free times does not touch; the triage table holds hold expiry with the trip rules theme. Evidence: `signals/2026-11-26-app-store-reviews.md` lists review 9 as "Holds expire without warning"; `factory/runs/RUN-2026-12-04-1/triage.md` holds it with trip rules. Fix: say five of the eight are about double-bookings or a guide cancelling, and one is a lost hold a read does not reach. The weight of 3 stands.
2. Minor. Claims. Evidence, item 5. The phrase "five were tagged policy-unclear, none of which a read touches" mixes bases. Three of the five (48335 balance charge, 48377 a traveller's own late cancellation, 48426 a safety question) are not availability, guide cancellation or double-booking tickets, so they sit outside the 36% share the item qualifies, and the other two (48266, 48359) are the two weather and minimum group tickets already counted in the same line. Evidence: the tag table in `signals/2026-11-24-support-thread-export.md`. Fix: keep the two cancellation tickets and drop the policy-unclear count. The direction and weight of 2 stand.
3. Minor. Scores. Viability, 3. The reason says the read "pays back on assumptions", but no line states the assumption (that building and running a read costs less than the cost of the problem it reaches), and the record carries no `[A]` label at all. A Go needs this dimension at 3 or above. Evidence: verdict-rules.md gives 3 as "Pays back on assumptions"; DEC-002 names the build cost as unknown in item 16 and the trade-off. Fix: write the payback assumption as an `[A]` line beside the viability score, so the score has something a reader can test against DEC-002-C8's estimate.

## Unverifiable
- DoD, audit item: `factory/runs/RUN-2026-12-20-2/audit.md` exists but the grader never reads it. My own pass found every `[E]` line within its source.
- Who sat, lines 83 and 85: no seat file in the factory's councils folder and no vertical starter risks file. Both sit outside what the grader may read; both are labelled `[I]`.
- Rounds: whether each member pass really set aside earlier answers. The transcript says so and says the council was not independent; nothing more can be checked.

## Assumptions to state
- The cost to build and run a read sits below the cost of the double-bookings it reaches (the viability score rests on it).
- Pilot guides, who list elsewhere too, have a reach close to the all-guide 55 of 100; the reason for the 50 line assumes so, and RES-002 notes their mix may differ.
- The January review uses the 14 December method with the same care (one reviewer, 20 cases checked twice).
- Nobody starts a build before the January reach line is read on 26 February 2027; C6 asks for it, but only the line's owner can hold to it.
- The PRD station waits for Sam Rivera's sign-off on DEC-002.

## Contract
- Baseline: about 70 figures (70 traced, 0 wrong, 0 untraced); 113 claims (16 at level 1, 16 at level 2, 15 at level 3, 4 at level 5, 6 at level 6, 0 unsupported; 56 inferences, 0 assumptions); 10 of 10 rubric rows pass.
- Trade-off: none needed. The three fixes each take minutes and leave the call, the scores and the totals unchanged.
- Confidence: high. I read every cited file in full and recomputed every figure from its source. It would fall to medium if audit.md or the factory's councils folder showed something the record does not.
- Check date: 2027-01-19, 30 days on, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green
