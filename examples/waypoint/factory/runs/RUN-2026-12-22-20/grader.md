---
id: RUN-2026-12-22-20-grade
type: run
title: Grade for RISK-001 and 2 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [RISK-001, PRD-001, STORY-019]
sources: [prds/RISK-001-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, prds/PRD-001-grill.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-051-switch-to-close-applies-at-once.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-056-a-switch-to-close-starts-a-closure.md, models/MOD-001-departure-availability.md, factory/line.yaml, factory/reversibility.yaml, record/track-record.md, factory/runs/RUN-2026-12-22-17/grader.md, factory/runs/RUN-2026-12-22-18/drafts.md, factory/runs/RUN-2026-12-22-18/sam-round-1.md, factory/runs/RUN-2026-12-22-18/sam-review.md, factory/runs/RUN-2026-12-22-16/sam-round-1.md, factory/runs/RUN-2026-12-22-16/drafts.md]
updated: 2026-12-22
graded: none
light: green
---

# Grade for RISK-001 and 2 more at station grill

## Inputs
- Output: the three files RUN-2026-12-22-18 changed on Sam Rivera's answers, graded as one set of three outputs, each read whole as it now stands and the changed lines read hardest: `prds/RISK-001-guide-calendar-sync.md` (R17's control and confidence, the session 7 change log line, a new top change log line); `prds/PRD-001-guide-calendar-sync.md` (`links`, the Goals note on the tentative row, the Related line, two new change log lines); `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` (its quote of the Goals note). Found with `git diff HEAD` on the three files. MOD-001 is not graded here: another grader has it, and it was read only where R17 cites it.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD".
- Definition of done: skills/risk-register/SKILL.md for RISK-001; skills/write-prd/SKILL.md for PRD-001; skills/prd-to-stories/SKILL.md for STORY-019.
- Sources read: the RUN-2026-12-22-17 grade in full; `drafts.md`, `sam-round-1.md` and `sam-review.md` in RUN-2026-12-22-18; the grill record's session 3 and session 7 sharpest risks and session 7 confirmation; DEC-055's and DEC-056's trade-off and confidence; the confidences of DEC-008, DEC-023, DEC-029, DEC-032 and DEC-051; the `graded` field of every decision; PRD-001 D7, D33, D58, rule 14 and the Goals note; STORY-019 AC8, E12 and E18; MOD-001's walk result; `sam-round-1.md` and the INV-10 lines of `drafts.md` in RUN-2026-12-22-16; RISK-001's header, baseline, contract and every other confidence cell that names a decision.
- Destination: the next action is prd-to-stories' re-cut of STORY-019, which is in review, so a `write-workspace-draft`, Green in `factory/reversibility.yaml`. PRD-001's edits were an `amend-approved-artifact`, Amber, and ran on Sam Rivera's named yes in `sam-review.md`. RISK-001 is draft; this is its regrade.
- Plan: 16 numbers; 10 applied edits matched by script against Sam Rivera's yes or change, word for word; 1 file quote (STORY-019's whole quote of the Goals note) matched by script; R17's confidence against every decision its control rests on, and its mover against its cap; 3 evidence shares recounted now and at HEAD; 4 new or changed change log lines against the diff and the review; `sources`, `links` and `updated` in all three files; the two scripts. Passes run in sequence, as this pass has no sub-agents.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | No grill session changed and no branch opened. Each of Sam Rivera's answers in RUN-2026-12-22-18 is in the files: S1-1 and S1-2 in RISK-001, S1-3 and S1-4 in PRD-001, S1-4's quote in STORY-019. PRD-001's Goals note now says what rule 14's tester line, D58 and the session 7 sharpest risk already say. |
| Definition of done | pass | risk-register: the register names PRD-001's version as it stands (`--stale` lists nothing); R17 keeps its flow, likelihood, impact, owner and review date; every claim labelled and the share matches. write-prd: no required section changed; frontmatter valid; every link resolves; the share matches. prd-to-stories: STORY-019 quotes the note whole and once, matching PRD-001 exactly; its 534 words and 9 criteria are held for the re-cut. |
| Numbers | pass | 16 checked, 0 wrong, 0 untraced: R17's low (0.4), DEC-056 (0.4), the session 3 risk (0.5) and DEC-055 (0.5), each as its file reads; the top RISK-001 line's low (0.4); "finding 1" twice, as the RUN-2026-12-22-17 grade numbers it; PRD-001's 120 cited, 112 inferred, 11 assumed and 0.49, twice, recounted; nine ids in `links`, DEC-048 to DEC-056. |
| Claims | pass | By level: L1 0; L2 3 (R17's D58 clause and the Goals note's against rule 14's tester line and D58; "each graded pass" against the `graded` field of all 56 decisions); L3 0 new; L4 0; L5 0; L6 0; unsupported 0. "MOD-001's walk of INV-10 under D33, D57 and D58 found no break in RUN-2026-12-22-16" matches that run's round 1 ("The walk finds no new break.") and MOD-001's result line ("No case the sources leave open remains"). The change log's grounds match their files: the session 7 sharpest risk, DEC-056's trade-off ("so the week-six share reads them too") and rule 14's tester line. |
| Labels | pass | Labels in backticks and code blocks left out. PRD-001 120 of 243, 0.49; RISK-001 70 of 148, 0.47; both as stated and as at HEAD. STORY-019 2, 3 and 3, as at HEAD; no new line needs a label (`--unlabelled` lists none of the changed lines). |
| Contract | pass | R17's confidence sits no higher than any decision it rests on: DEC-056 (0.4) for D58; DEC-055 (0.5) for D57; the session 3 risk (0.5), which itself names DEC-008, DEC-023 and DEC-032 (each 0.5), for D7 and D33. Its mover, the week-six count, raises it no higher than DEC-056 allows. The register's band stays low (0.3), and R17's move changes no other line. |
| Frontmatter | pass | All valid. `updated` 2026-12-22 in all three, the day of the change. PRD-001 stays approved and graded pass, as an amend-approved-artifact on Sam Rivera's yes; the diff holds exactly the lines Sam Rivera said yes to and nothing else. RISK-001 draft, graded pass, for the caller to set from this grade. No new `[E: ...]` path, so `sources` need nothing new. |
| Links | pass | PRD-001's `links` gain DEC-048 to DEC-056, each present and graded pass. The workspace check passes with no FAIL line; the held grade gates are gone. |
| Voice | pass | No em dash, banned word, US spelling or title-case heading in the 9 added lines. No pronoun for Sam Rivera. |
| Destination | pass | Nothing Amber or Red is set to run without Sam Rivera. No guide, traveller or contact detail named. |

Each applied line against Sam Rivera's answer, matched once each by script:
- RISK-001, R17's control: S1-1 edit 1 as drafted, a yes.
- RISK-001, the session 7 change log line: S1-1 edit 2 as drafted, a yes.
- RISK-001, the new top change log line: the drafted after with B, with the clause Sam Rivera changed in `sam-review.md` in place of the drafted one.
- RISK-001, R17's confidence: Sam Rivera's text in place of S1-2's drafted after.
- PRD-001, `links`, the Related line and the change log line: S1-3 as drafted, a yes.
- PRD-001, the Goals note and its change log line above S1-3's: S1-4 as drafted, a yes.
- STORY-019, its quote of the Goals note: S1-4 edit 3 as drafted, a yes, and the whole quote equals PRD-001's note.

The checks, judged:
- `check-workspace`: passes. `--stale`, `--hedges` and `--movers` list nothing for the set. `--unlabelled` lists 410 lines (PRD-001 251, RISK-001 68, STORY-019 91): headers, flows, rules, criteria, examples, cut risks and the like; none is a changed line.
- `check-set`: 11 lines, all the Out of scope lists of STORY-003, STORY-006 and STORY-014, held as before.

The earlier finding:
- RUN-2026-12-22-17, finding 1: fixed. R17's control names D58's closures among those that can make the share read high, and the session 7 line no longer says "D58 adds no risk". Sam Rivera moved R17's figure to low (0.4).

## Findings
None.

Set rule: no blocker or major, and no minor, so the set passes.

## Unverifiable
- None. Every quote, figure and claim in the changed lines was found in a file this grader may read.

## Assumptions to state
- Held, as the brief says, and not findings: RISK-001's likelihood and impact cells, and R30's risk words, wait for the register's next review; STORY-019's re-cut (534 words, 9 criteria) and the check-set lines go to prd-to-stories; Q13 to Q15 stay open with their owners and dates.
- R17's confidence and its top change log line rest on MOD-001's walk result as it stands. MOD-001 is being graded now under its own run; if that grade finds a break in INV-10, both lines need reading again.
- The Related line's "each graded pass" holds while every listed decision stays graded pass; a regrade of any of them makes it untrue.
- STORY-019's whole quote of the Goals note must follow any later change to the note.

## Contract
- Baseline: 16 numbers (16 traced, 0 wrong, 0 untraced); 10 applied edits word for word against Sam Rivera's answers; 1 whole quote matched; 3 claims at level 2, 0 unsupported; 3 evidence shares confirmed; RUN-2026-12-22-17's one finding fixed; 0 findings; 10 of 10 rubric rows pass.
- Trade-off: none needed.
- Confidence: high. Every changed line was matched by script and read by eye beside its source. The rest of PRD-001 and RISK-001 was read only where a check reached; a full read could add a minor, not change the grade.
- Check date: 2027-01-21, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green
