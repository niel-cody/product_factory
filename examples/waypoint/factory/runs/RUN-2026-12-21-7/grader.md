---
id: RUN-2026-12-21-7-grade
type: run
title: Grade for DEC-033 and one more at station signal
status: draft
station: signal
owner: Sam Rivera
links: [DEC-033, RUN-2026-12-21-7-impact]
sources: [decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md, factory/runs/RUN-2026-12-21-7/impact.md, factory/runs/RUN-2026-12-21-7/sam-answers.md, factory/runs/RUN-2026-12-21-7/sam-review.md, factory/runs/RUN-2026-12-21-7/sam-review-2.md, factory/runs/RUN-2026-12-21-7/sam-review-3.md, factory/runs/RUN-2026-12-21-7/sam-review-4.md, factory/runs/RUN-2026-12-21-7/pending-changes.md, ideas/REV-002-leadership-review-of-the-support-test.md, ideas/REV-001-group-booking-behavioural-read.md, ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-020-prd-001-story-rulings.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-group-requests.csv, context/strategy.md, context/personas/README.md, prds/PRD-001-guide-calendar-sync.md, TOUR.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-21
graded: none
light: green
---

# Grade for DEC-033 and one more at station signal

## Inputs
- Output: `decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md` and `factory/runs/RUN-2026-12-21-7/impact.md`, both made by decision-log in RUN-2026-12-21-7.
- Done when: "idea has problem, hypothesis, success metric and at least one source, and is de-duplicated against every other idea"
- Definition of done: skills/decision-log/SKILL.md, with the shapes in `skills/decision-log/references/` and the root decision shape they point to.
- Sources read: every path in both outputs' `sources`; `sam-review-4.md`, the owner's newest answers in the same run; every file in `decisions/` by frontmatter, and DEC-020's status line and call 1; `git diff` of DEC-001 and IDEA-001 since commit 3a09bd4; a search of the workspace outside `factory/runs/` for `DEC-033`, `DEC-001` and the lines waiting on Sam Rivera's call.
- Destination: the next actions add DEC-033 to the `links` of DEC-001 (P3) and DEC-002 (P4), amend-approved-artifact, Amber; and to REV-002 (P7), REV-001 (P8) and IDEA-001 (impact row 4), write-workspace-draft, Green.
- Plan: 32 numbers in DEC-033 and about 40 line references in impact.md; 58 labelled claims; 21 quoted passages of Sam Rivera's words; 5 link ids and 11 source paths in DEC-033, 6 link ids and 9 source paths in impact.md. Passes run in sequence.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Written for an idea, read for a decision: problem is the Context, hypothesis the Confidence's movers, success metric the Check date's reads, 11 sources, and the log read leaves no duplicate decision |
| Definition of done | fail | impact.md misses five lines (finding 1). Every other item met: log read first, one home in the root shape, every core part present, confidence no surer than DEC-001 (0.35) or DEC-002 (0.55) and names both, approved changes match the owner's yes, one track record row |
| Numbers | pass | DEC-033: 32 traced, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 3, L2 6, L3 22, L4 0, L5 0, L6 8 (claims about what REV-001, REV-002 and the personas README themselves say); unsupported 0; one minor (finding 4). All 21 quotes of Sam Rivera match their files word for word |
| Labels | pass | evidence share stated 0.67, recomputed 39 of 58 = 0.67 |
| Contract | pass | all four parts present in DEC-033; one minor (finding 2). impact.md makes no call |
| Frontmatter | pass | both files carry every field; DEC-033's title is 62 characters |
| Links | pass | every link id and source path exists; three line references in impact.md are wrong (finding 5) |
| Voice | pass | no em dash, no banned word, sentence case headings, no pronoun for Sam Rivera |
| Destination | pass | P3 and P4 are Amber, each shown before and after and given a yes in `sam-review-2.md`, and each waits on this grade; no personal data, the tickets are quoted by number only |

## Findings
1. Major. Definition of done ("Every citation is in `impact.md`"). impact.md, The list. Five lines that cite DEC-001's changed parts, or wait on the question DEC-033 answers, have no row:
   - REV-001 line 25, Earlier attempts: "DEC-001, awaiting Sam Rivera's sign-off, recommends Not yet". P1 signed DEC-001, so this line is now untrue, and no row gives it a state or an owner. Row 10 gives REV-002's matching line 24 a row.
   - REV-001 line 88, clash 5: "DEC-001-C7 still holds for any private departure build".
   - REV-001 line 126, Audience: "as DEC-001-C2 sets" and "as the linked departures DEC-001-C1 tests".
   - REV-002 line 53, the product seat's verdict: "it rests on an unsigned decision". Row 11 lists lines 54 onwards, not 53.
   - REV-002 line 213, Next step: "A decision Sam Rivera takes on this review goes to decision-log." It waits on the call DEC-033 records; rows 7, 8, 9, 12 and 12b leave it out.
   Evidence: `grep -n DEC-001` on REV-001 returns lines 25, 88 and 126, while row 20 lists lines 9, 20, 45, 47, 86, 106, 107, 115, 155 and 162, and How the search ran says `DEC-001` was searched. Fix: add a row for each with its State (for REV-001 line 25, the treatment row 10 gives REV-002 line 24), and add "unsigned" and "Sam Rivera takes" to the phrases searched.
2. Minor. Contract. DEC-033, Output contract, Check date. The Confidence cell moves on two things: how many unconverted requests carry DEC-001-C2's "run the group for me" or "book the group as one" tag, and whether January's requests run well above the autumn's. The Check date reads "the tagged outcomes by requester type" and names neither. Evidence: DEC-001-C2 sets three tags, requester type, where each ended, and the kind (DEC-001, Changes required, DEC-001-C2). Fix: add each request's kind tag, and January's request count against the log's autumn weeks, to what is read on 2027-03-02.
3. Minor. Definition of done (shape). DEC-033, Context, the line on DEC-001's change line. It names the legs as "tagging of at least 50 group requests, interviews with at least six guides, and the takings on one-off private listings". Those are each leg's sample, not its test: each leg has a threshold (at least half of the unconverted requests ended off Waypoint or with no booking; at least four would list a capped departure, no more than one refusing on safety; median takings per guide-day at least those on public departures). Evidence: DEC-001, What would change the verdict; the root decision shape quotes a change line word for word in Context. Fix: quote DEC-001's change line word for word. Sam Rivera's own short form in the quoted answers stands, as Sam Rivera's words.
4. Minor. Claims. DEC-033, Context, the log reading: "no decision is reversed. The one superseded decision, DEC-010". Evidence: DEC-020's status line reads "held, except call 1, superseded", and its call 1 row records the call as "Reversed" on 20 December 2026. The conclusion holds, because call 1 is on PRD-001 Rule 1, not group bookings. Fix: say no decision file is reversed, and that DEC-020's call 1 was reversed and is on PRD-001 Rule 1, so it does not touch this question.
5. Minor. Links. impact.md. Three line references are wrong against the files as they stand. Each row also quotes its line, so the line can still be found. Row 3 gives IDEA-001 line 108 for the signed line, which is line 109; line 108 is the change line. Row 16 gives REV-001 line 101 for REV-001-C1, which is line 103; line 101 is the table header. How the search ran gives IDEA-001's change log lines as 100 and 109; the 2026-12-10 line is 110, as row 23 already says. Fix: change them to 109, 103 and 110.

Taken alone, DEC-033 carries three minors and no blocker or major. The fail comes from finding 1 in impact.md, and from four minors across two outputs, which is more than the number of outputs.

## Unverifiable
- The diff base: the brief names a commit starting "0c". `git log --oneline -5` on DEC-001 shows none, and the three commits in the repo that start "0c" do not touch DEC-001. I diffed from 3a09bd4, the last commit to touch DEC-001 before the signing commit 9789670. The diff of DEC-001 holds P1a to P1e and nothing else. The diff of IDEA-001 holds P2a and P2b and nothing else. Each matches `pending-changes.md`, and Sam Rivera said yes to each in `sam-review.md`. DEC-002, REV-001 and REV-002 show no change since before the run.
- The station's `done_when` is written for feedback-to-idea's ideas. I read it for a decision by the mapping in Checks. A different reading would change that row only.
- The 36% and 29% shares rest on the support lead's context line in the export. I traced them there (251 of 702 is 35.8%). The July count is not in the file, so 29% could not be recomputed.
- I did not read the RUN-2026-12-21-5 seat returns, because neither output cites them. Option A's line on the seats' warning is traced to REV-002's Summary instead.

## Notes, not findings
- `sam-review-4.md` (written after `impact.md`) gives Sam Rivera's yes to P8a and P8b and new words for P8c. Rows 13 and 14 still read as waiting for that yes. Update their State when the list is next touched.
- The track record holds one row for DEC-033, and it is the row in Sam Rivera's words from `sam-review-3.md` (P6d).

## Assumptions to state
- The support lead confirms that the tagging fits beside DEC-002-C6 before it starts. DEC-033 says the confirmation comes first, but gives no date for it.
- Someone is named to read the checkout paths before 7 January 2027. DEC-033 says "an owner" and names none.
- DEC-002-C6's review is read by 26 February 2027, because the test starts no earlier than that reading.
- The back-links in P3, P4, P7, P8 and impact row 4 are made once this grade passes. Until then DEC-033's links run one way.

## Contract
- Baseline: DEC-033: 32 numbers (32 traced, 0 wrong, 0 untraced); 58 claims (39 evidence: L1 3, L2 6, L3 22, L6 8; 17 inference; 2 assumption; 0 unsupported); 21 quotes of Sam Rivera checked word for word. impact.md: about 40 line references checked, 3 wrong, 5 lines missing. 9 of 10 rubric rows pass.
- Trade-off: the cheapest fix is five new rows and three corrected line numbers in impact.md. That is Green and needs no new yes. The three DEC-033 minors change text Sam Rivera said yes to, so fixing them means one more look from Sam Rivera, and the back-links wait another round.
- Confidence: high. Every quote was checked by script against its file, every cited line was read at source, and the git diffs were read. It would fall to medium if the done-when mapping is ruled wrong for a decision.
- Check date: 2026-12-22, the re-grade after the doer's fix.

GRADE: fail LIGHT: red
