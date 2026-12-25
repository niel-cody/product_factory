---
id: RUN-2026-12-21-10-grade
type: run
title: Grade for DEC-033 and one more at station signal
status: draft
station: signal
owner: Sam Rivera
links: [DEC-033, RUN-2026-12-21-7-impact]
sources: [decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md, factory/runs/RUN-2026-12-21-7/impact.md, factory/runs/RUN-2026-12-21-7/grader.md, factory/runs/RUN-2026-12-21-7/sam-answers.md, factory/runs/RUN-2026-12-21-7/sam-review.md, factory/runs/RUN-2026-12-21-7/sam-review-2.md, factory/runs/RUN-2026-12-21-7/sam-review-3.md, factory/runs/RUN-2026-12-21-7/sam-review-4.md, factory/runs/RUN-2026-12-21-7/pending-changes.md, factory/runs/RUN-2026-12-21-10/sam-review.md, factory/runs/RUN-2026-12-21-10/sam-round-5.md, factory/runs/RUN-2026-12-21-10/pending-changes.md, ideas/REV-002-leadership-review-of-the-support-test.md, ideas/REV-001-group-booking-behavioural-read.md, ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-020-prd-001-story-rulings.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-group-requests.csv, context/strategy.md, context/personas/README.md, prds/PRD-001-guide-calendar-sync.md, TOUR.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-21
graded: none
light: green
---

# Grade for DEC-033 and one more at station signal

## Inputs
- Output: `decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md` and `factory/runs/RUN-2026-12-21-7/impact.md`, both made by decision-log, reworked in RUN-2026-12-21-10 after the fail in RUN-2026-12-21-7. A regrade.
- Done when: "idea has problem, hypothesis, success metric and at least one source, and is de-duplicated against every other idea"
- Definition of done: skills/decision-log/SKILL.md, with the shapes in `skills/decision-log/references/` and the root decision shape in grill-me's `grill-record.md`.
- Sources read: every path in both outputs' `sources`; the earlier grade; Sam Rivera's answers in `sam-answers.md`, `sam-review*.md` and `pending-changes.md` in RUN-2026-12-21-7, and `sam-review.md`, `sam-round-5.md` and `pending-changes.md` in RUN-2026-12-21-10; the status line of every file in `decisions/`; `git diff HEAD` of DEC-033, DEC-020, DEC-024, DEC-025 and DEC-030; every file as it stands in the working tree, the PRD-001 set included.
- Searches: `node skills/decision-log/scripts/check-impact.mjs examples/waypoint examples/waypoint/factory/runs/RUN-2026-12-21-7/impact.md` (clean), again with "awaiting sam rivera's sign-off", "awaiting sign-off" and "unsigned" (clean), and again with wider phrases ("awaiting", "decision status: proposed", "blank until the owner signs", "if sam rivera signs", "dec-001 is signed", "runs the test from 7 january", "sam rivera decides whether support"), whose three hits are DEC-002's own sign-off risk line and DEC-033's own text, so none is a missing row. My own search outside `factory/runs/` and `record/` for `DEC-033`, `DEC-001` line by line in REV-001, REV-002, IDEA-001, DEC-001 and DEC-002, and for lines waiting on the named-yes question ("named yes", "named-yes", "research slot", "support's time", "Sam Rivera decides", "for the owner", "until Sam Rivera rules", "Owner: Sam Rivera").
- Destination: the next actions add DEC-033 to the `links` of DEC-001 (P3) and DEC-002 (P4), amend-approved-artifact, Amber; and to REV-002 (P7), REV-001 (P8) and IDEA-001 (impact row 4), write-workspace-draft, Green.
- Plan: DEC-033: 32 numbers carried unchanged from the earlier grade (checked by diff) and 23 new in the reworked text; 62 labelled claims; 21 quotes of Sam Rivera; 5 quotes marked word for word from DEC-001, DEC-002 and REV-002; 5 link ids and 12 source paths. impact.md: 105 line numbers in about 60 references, 6 link ids and 9 source paths, and Sam Rivera's words in rows 13 and 14. The five earlier findings checked one by one, and each class swept across both files. Passes run in sequence.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Read for a decision, as the earlier grade did: problem is the Context, hypothesis the Confidence's movers, success metric the Check date's reads, 12 sources, and the log read leaves no duplicate decision |
| Definition of done | pass | Log read first, reversed and superseded first, now naming DEC-020's call 1 and call 28; one home in the root shape with every core part; confidence 0.35, no higher than DEC-001 (0.35) or DEC-002 (0.55), naming both, with no reason a pending change ends; every citation of DEC-001 and DEC-033 has a row; approved changes wait with Sam Rivera's yes; one decision row in the track record |
| Numbers | pass | DEC-033: 55 traced, 0 wrong, 0 untraced. impact.md: 105 line numbers, 104 right, 1 stale (finding 2) |
| Claims | pass | by level: L1 3, L2 8, L3 22, L4 0, L5 0, L6 8; unsupported 0. All 21 quotes of Sam Rivera match their files word for word, and the 5 quotes marked word for word match DEC-001 lines 288, 290 and 298, DEC-002 line 257 and REV-002 line 170. One minor in impact.md (finding 1) |
| Labels | pass | evidence share stated 0.66, recomputed 41 of 62 = 0.66 (19 inference, 2 assumption); no label in the change log |
| Contract | pass | all four parts in DEC-033; the Check date now reads every mover the Confidence cell names. impact.md makes no call |
| Frontmatter | pass | both files carry every field; DEC-033's title is 62 characters; every source path exists |
| Links | pass | every link id and source path exists; one line reference is stale (finding 2) |
| Voice | pass | no em dash, no banned word, sentence case headings, no pronoun for Sam Rivera |
| Destination | pass | P3 and P4 are Amber, each shown before and after with a yes in `sam-review-2.md`, and each before still matches DEC-001 and DEC-002 as they stand; P7, P8 and row 4 are Green; no personal data, tickets quoted by number only |

## The earlier findings
1. Fixed. The five missing lines now have rows: REV-001 line 25 (row 10b), line 88 (row 18b), line 126 (row 18c), REV-002 line 53 (row 11b) and line 213 (row 12e). "unsigned" and "Sam Rivera takes" are in the phrases searched. Sam Rivera accepted rows 10b and 11b as the record of the day in RUN-2026-12-21-10's `sam-review.md`. Swept: every `DEC-001` line in REV-001, REV-002 and IDEA-001 outside the change logs sits in a row, and so does every REV-002 line waiting on Sam Rivera's answer or call.
2. Fixed. The Check date names each request's kind tag, where it ended, and January's group requests a week, which are the movers the Confidence cell names. Swept: the Trade-off's cost on support's time is read too, as support minutes and DEC-002-C6's review.
3. Fixed. DEC-001's change line is quoted word for word, and its other change line too. Swept: DEC-001-C2, DEC-002-C6 and REV-002-C13 are now quoted word for word; the other Context lines say what their sources say.
4. Fixed. The log reading says no decision file is reversed and names DEC-020's call 1 (reversed) and call 28 (narrowed). Swept: every status line in `decisions/` reads held, draft, approved or superseded; DEC-020 is the only file with a call reversed or narrowed; DEC-024, DEC-025 and DEC-030 changed in the working tree but stay held and are on PRD-001.
5. Fixed. Rows 3, 16 and How the search ran now give IDEA-001 line 109, REV-001 line 103 and IDEA-001 line 110. Swept: every row's line number holds the words its row quotes. One stale number remains outside the rows (finding 2).
- The earlier note is done too: rows 13 and 14 now carry Sam Rivera's yes from `sam-review-4.md`.
- Every change to DEC-033 matches P9a to P9g and Sam Rivera's own words for P9h exactly, each shown before it was made and answered in RUN-2026-12-21-10's `sam-review.md`.

## Findings
1. Minor. Claims. impact.md, How the search ran, the bullet on DEC-033's citations. It says "`DEC-033` is cited nowhere yet but in its own file and its new track-record row." Evidence: DEC-001 line 333, under Sign-off, ends "The decision on REV-001's test is DEC-033.", and DEC-001's change log line 384 names DEC-033; `record/track-record.md` now holds two rows naming DEC-033 (lines 92 and 94). Both DEC-001 lines came in with P1, inside the sections row 1 lists, so no citation is left without a state. Fix: say that DEC-001 cites DEC-033 beside its sign-off (line 333) and in its change log (line 384), both made under P1 and covered by row 1.
2. Minor. Links. impact.md, How the search ran, the last bullet. "PRD-001 line 206 holds "7 January 2027"" is stale against the working tree: line 206 is now blank, and the freeze line, "No change to the booking flow before 7 January 2027 (the strategy's season freeze).", is line 209, after the PRD's uncommitted grill session 2 edits. The conclusion holds: the line is calendar sync's own freeze, not this test. Fix: change 206 to 209. The same class as the earlier finding 5.

Two minors in impact.md and none in DEC-033. No blocker or major. Two minors across two outputs is not more than the number of outputs, and no output has five.

## Unverifiable
- The station's `done_when` is written for feedback-to-idea's ideas. I read it for a decision, as the earlier grade did. A different reading would change that row only.
- The 29% July share rests on the support lead's context line in the export; the July count is not in the file, so it could not be recomputed. The 36% recomputes (251 of 702).
- PRD-001 carries uncommitted edits from another session. Finding 2 is judged against the working tree, as asked; at HEAD, line 206 was right.

## Notes, not findings
- Row 4 adds DEC-033 to IDEA-001's `links` "with a change log line", but the line's words are not written in impact.md or any pending file. IDEA-001 is a draft decision-log does not own, so by step 7 the change and its change log line are shown before they are made.
- DEC-033's track-record row (line 92) stays as Sam Rivera wrote it; the rework changed no call, confidence or check date.

## Assumptions to state
- Someone counts January's group requests a week. No file holds that count today, and the Check date reads it.
- The support lead confirms that the tagging fits beside DEC-002-C6 before it starts. DEC-033 gives no date for it.
- An owner is named to read the checkout paths before 7 January 2027. DEC-033 says "an owner" and names none.
- DEC-002-C6's review is read by 26 February 2027, because the test starts no earlier than that reading.
- The back-links in P3, P4, P7, P8 and row 4 are made once this grade passes. Until then DEC-033's links run one way.

## Contract
- Baseline: DEC-033: 55 numbers (55 traced, 0 wrong, 0 untraced); 62 claims (41 evidence: L1 3, L2 8, L3 22, L6 8; 19 inference; 2 assumption; 0 unsupported); 21 quotes of Sam Rivera and 5 source quotes checked word for word. impact.md: 105 line numbers checked, 1 stale; every `DEC-001` and `DEC-033` citation outside the run folders and the record has a row. 10 of 10 rubric rows pass; all five earlier findings fixed.
- Trade-off: none needed. The two minors are one sentence and one digit in impact.md, Green, and need no new yes.
- Confidence: high. Every quote and every applied change was checked by script against its file, every cited line was read at source, and my own searches agree with the impact check. It would fall to medium if the done-when mapping is ruled wrong for a decision.
- Check date: 2027-01-20, when check-factory asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: amber
