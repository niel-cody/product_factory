---
id: RUN-2026-12-21-1-grade
type: run
title: Grade for the RUN-2026-12-21-1 correction at station none
status: draft
station: none
owner: Sam Rivera
links: [RUN-2026-12-21-1-correction, RUN-2026-12-21-1-pending]
sources: [factory/runs/RUN-2026-12-21-1/correction.md, factory/runs/RUN-2026-12-21-1/pending-changes.md, prds/PRD-001-grill.md, prds/PRD-001-guide-calendar-sync.md, record/track-record.md, ideas/IDEA-001-private-group-departures.md, ideas/IDEA-002-guide-calendar-sync.md, decisions/DEC-013-departure-end.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-26-app-store-reviews.md, context/personas/outfitter-booking-manager.md, .factory/config.yaml, factory/runs/RUN-2026-12-20-25/questions.md, factory/runs/RUN-2026-12-20-7/pending-changes.md]
updated: 2026-12-21
graded: none
light: green
---

# Grade for the RUN-2026-12-21-1 correction at station none

## Inputs
- Output: `factory/runs/RUN-2026-12-21-1/correction.md` and `pending-changes.md`, and the files correction.md, Step 6, says were written: three new logs (grill-me, write-prd, verify-before-send), the last line of prd-to-stories's log, the Names bullet in `standards/house-style.md`, and the changed lines in PRD-001-grill, PRD-001, the track record, IDEA-001, IDEA-002 and DEC-013. Each file's before and after read with `git show 124cf2f`.
- Done when: none. log-correction is not a line station, so the run is at station none.
- Definition of done: `skills/log-correction/SKILL.md`, with `references/correction-line.md` for the line, sort, matching and check formats.
- Sources read: every workspace path above; `skills/grill-me/SKILL.md` line 79 and `references/grill-record.md` lines 29 and 83; `standards/output-contract.md` lines 29 and 43; `standards/artifact-frontmatter.md` line 81; `skills/build-personas/SKILL.md` step 10; `standards/house-style.md` before and after; the sighting runs' `grader.md`, `grill-transcript.md`, `pending-changes.md`, `questions.md` and `source-check.md`; `scripts/lib/workspace.mjs`, `checkPronouns`. No run's `input.md`, `outputs.md` or `audit.md`.
- Destination: the factory's public skill logs and standards, already written after Sam Rivera's yes (Amber). Next actions: copying this grade into correction.md's `graded` and `light` (write-workspace-draft, Green), and check-factory reading the logs.
- Plan: about 95 numbers (line numbers, counts of lines and runs), about 25 claims about what a file says, 31 before and after blocks, five log lines, one house style bullet, one script check; passes run in sequence in one context. The workspace check was run on Waypoint as it stands and on a copy of Waypoint before the commit.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | None set: station none |
| Definition of done | fail | Item 5: the script check as written holds a case C2 did not show (finding 1). Items 1 to 4 and 6 met; see the list below |
| Numbers | pass | about 84 traced, 0 wrong, 11 untraced (per-run sighting counts that sit partly in files the grader may not read) |
| Claims | pass | by level: L1 0, L2 about 22 (standards, skill files, approved PRD), L3 6 (signals), L4 0, L5 0, L6 0; unsupported 0. 15 quotes of Sam Rivera, their own record |
| Labels | pass | run records carry no labels; no label changed in the edited artifacts, and the workspace check recomputes their shares (IDEA-001 0.7, IDEA-002 0.71, DEC-013 0.50, PRD-001 0.52) and passes |
| Contract | pass | log-correction makes no call; correction.md says so in effect and adds no track record row |
| Frontmatter | pass | both run files carry every required field; links resolve; titles under 65 characters |
| Links | pass | every id and path resolves; one minor on a reused run id (finding 5) |
| Voice | pass | no em dash, no banned word; every he, him, his, she or her in the run files is a quote or a pronoun a signal states |
| Destination | pass | the logs name no person, figure or private work, only run ids and the words at fault; every write outside the run folder waited for a yes |

Definition of done, item by item:
- correction.md holds the skill, run, ask, wrong part, fix and date, each with its source: pass. The wrong part comes from Sam Rivera's relayed report, because `questions.md` line 653 already reads "their approval again" and no file history holds the old wording; correction.md says so.
- Rule cited by file and line, or quoted as the person's own; sort with its reason: pass. Every citation checked holds: grill-me line 79 "House voice throughout."; the old house style, lines 5 to 40, has no pronoun rule; output-contract line 43 covers labelled lines only; artifact-frontmatter line 81 says change log lines are not claims. Gap is the right sort.
- Escaped gap: pass. "Does not apply", with its reason.
- Log searched by meaning; a second sighting has a drafted check with exact text and place: pass, with finding 3. C1 has its place and its before and after, word for word.
- Nothing written outside the run folder without a yes to exactly what was written; the written line and check match what was shown: fail (finding 1). All 31 before and after blocks in pending-changes.md match the old files at the stated lines and the new files word for word; the two answer slots hold Sam Rivera's words as recorded; L1 to L5 and the header match the drafts with the combined ending; the C1 bullet matches. The script check does not match C2.
- Any issue draft graded before posting: pass. None drafted; Sam Rivera said no.

## Findings
1. Major. Definition of done, item 5. `scripts/lib/workspace.mjs`, `checkPronouns`, lines 172 to 175 and 194. The check as written lets through a fourth case that C2 does not hold: a pronoun on a line that names someone whose pronouns a `pronouns:` key in `.factory/config.yaml` states. Evidence: correction.md, C2, "What it lets through", lists three cases (backticks, double quotes, an `[E: path]` whose file holds the word); Step 5 records 14 answers and none covers a config key; L1 to L5, as written, name this check as the one that pays them off. The case fits C1's wording ("unless a file in the workspace states their pronouns"), but a yes covers only what the person has seen. Fix: show Sam Rivera the fourth case, and any place the config key is documented, as a before and after, and record the answer in correction.md Steps 5 and 6; or take the case out of `checkPronouns`.
2. Minor. Claims. `prds/PRD-001-guide-calendar-sync.md`, change log, first line (F14b). The line says "Shown each line before and after, Sam Rivera answered: "Yes, wording only."", but those words were Sam Rivera's answer to F14b, the log line itself. The answer to F12 to F14 was "Apply them now. They're wording only, and the PRD gets its fresh grade with session 2 anyway." Evidence: correction.md, Step 5, question 9. So the approved PRD now carries a change after approval with no record of why it keeps `status: approved` and `graded: pass`, where its own RUN-2026-12-20-11 line says an approved PRD that changes needs a fresh grade. Fix: quote the answer to F12 to F14 in that line, shown to Sam Rivera again before it is written (Amber).
3. Minor. Matching. correction.md, Step 4, "By the record, it is the second for grill-me". The check is called due on a second sighting no log holds: the session 1 lines were never corrected before this run, and L1 and L2 come from one correction on one day. Evidence: correction-line.md, Matching, counts matches in the skill's log and the public repo's log; correction.md itself says "By the logs, this is a first sighting." The check stands on Sam Rivera's yes and a rule stated for everyone, not on the count. Fix: say that in Step 4, so check-factory does not read L1 and L2 as two separate corrections.
4. Minor. Matching. L5 in `skills/prd-to-stories/references/corrections.md`, and correction.md, Step 4, "No line for risk-register". L5 logs the illustrative guides' pronouns that RUN-2026-12-20-10's doer fixed in its own audit, yet risk-register gets no line because "Its doer caught the slip in its own self-audit before handover. That is the audit working, not a person's correction." Two self-audit fixes, treated two ways. Evidence: L5 as written; correction.md, Step 4. Fix: treat both alike, either drop the illustrative-guides clause from L5 and keep the track record note Sam Rivera corrected, or add a risk-register line; each needs Sam Rivera's yes, as L5 is written.
5. Minor. Links. `skills/prd-to-stories/references/corrections.md`, lines 9, 10 and 14. Three lines cite RUN-2026-12-21-1 for Waypoint's first chain, and the log's preamble says a run named there "that is no longer in `examples/waypoint/factory/runs/`" belonged to that chain. This run reuses the id, so those lines now lead to a pronoun correction. L5 was written a few lines below them, after the whole log was read. Fix: add to the preamble that those three lines mean the first chain's RUN-2026-12-21-1, shown to Sam Rivera for a yes.

## Unverifiable
- correction.md, Step 1: the ask, quoted from `factory/runs/RUN-2026-12-20-25/input.md`, which the grader may not read.
- correction.md, sightings: 11 of 13 per-run counts sit partly in `input.md`, `outputs.md` or `audit.md`. The readable files agree with each row (for example RUN-2026-12-20-3 `grader.md` line 45, RUN-2026-12-20-14 `grader.md` lines 22, 45 and 52, RUN-2026-12-20-15 `source-check.md` line 190), and no readable run file outside the table gives Sam Rivera a pronoun. RUN-2026-12-20-10 `audit.md` line 115 and RUN-2026-12-20-22 `audit.md` lines 87 and 94 are not read.
- Step 6's line in this run's `outputs.md`, which the skill requires: not read.
- Whether Sam Rivera saw the config key anywhere but correction.md: only `outputs.md` could say, and correction.md is the record of answers.
- The throwaway trial on a fixed copy. Partly reproduced: the current check on Waypoint before the commit flags exactly the 19 lines correction.md names, and Waypoint as it stands passes.

## Assumptions to state
- Sam Rivera's relayed report quotes the original wording of `questions.md` line 653 correctly; no file holds it.
- A person's yes may change an earlier grill session, despite grill-record.md line 29, so long as the confirmation rule at line 83 is followed, as F11b does.
- PRD-001-grill keeps `graded: pass` after a wording-only change.
- The note on the RUN-2026-12-20-14 grade row was added by write-prd's rework, so L3 rightly logs it against write-prd rather than verify-before-send.
- Sam Rivera's pronouns stay unstated; if the config gains a `pronouns` key, the fixed lines may change back.

## Skill lessons
- log-correction, step 6: when someone else writes the check, compare what they wrote with what was shown, because the definition of done holds the written check to the shown text, whoever writes it.
- log-correction, step 4 and correction-line.md, Matching: say whether an earlier occurrence nobody corrected counts as a sighting. This run had to decide it alone.
- log-correction, step 6: a filled answer slot should name which answer fills it, when one question covered several drafts.
- Treat a doer's self-audit fix the same way in every skill: logged, or counted and not logged.
- Before a log line is written, check that the run's own id is not already used in that log for another run.

## Contract
- Baseline: about 95 numbers (about 84 traced, 0 wrong, 11 untraced); about 25 claims about files, all checked at source, 0 unsupported; 31 of 31 before and after blocks, five of five log lines and the C1 bullet word for word; 9 of 10 rubric rows pass; one major, four minors.
- Trade-off: the cheapest fix is one more question to Sam Rivera on the config key case, recorded in correction.md; it costs a short wait, not a change to any text already approved.
- Confidence: medium. Every written file was checked word for word against its draft, but several sightings and the ask sit in files the grader may not read, and only `outputs.md` could show whether the config key was put to Sam Rivera elsewhere.
- Check date: 2026-12-22, the re-grade after the doer's fix.

GRADE: fail LIGHT: red
