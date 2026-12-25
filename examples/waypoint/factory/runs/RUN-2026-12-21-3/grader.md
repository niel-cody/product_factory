---
id: RUN-2026-12-21-3-grade
type: run
title: Grade for the RUN-2026-12-21-3 correction rework at station none
status: draft
station: none
owner: Sam Rivera
links: [RUN-2026-12-21-3-correction-rework, RUN-2026-12-21-1-grade, RUN-2026-12-21-1-correction, RUN-2026-12-21-1-pending, PRD-001, PRD-001-grill]
sources: [factory/runs/RUN-2026-12-21-3/correction-rework.md, factory/runs/RUN-2026-12-21-1/correction.md, factory/runs/RUN-2026-12-21-1/pending-changes.md, factory/runs/RUN-2026-12-21-1/grader.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, record/track-record.md, ideas/IDEA-001-private-group-departures.md, ideas/IDEA-002-guide-calendar-sync.md, decisions/DEC-013-departure-end.md, .factory/config.yaml, factory/runs/RUN-2026-12-21-2/grader.md]
updated: 2026-12-21
graded: none
light: green
---

# Grade for the RUN-2026-12-21-3 correction rework at station none

## Inputs
- Output: `factory/runs/RUN-2026-12-21-3/correction-rework.md`, with the first round it reworks, `factory/runs/RUN-2026-12-21-1/correction.md` and `pending-changes.md`, and every file the two records say was written: the logs of grill-me, write-prd, verify-before-send and prd-to-stories; `standards/house-style.md`, Names; `skills/start-here/references/workspace.md`, the `pronouns` paragraph; `scripts/lib/workspace.mjs`, `checkPronouns`; and the changed lines in PRD-001-grill, PRD-001, the track record, IDEA-001, IDEA-002 and DEC-013. First round read with `git show 124cf2f` against commit 3022129; rework read with `git diff` against HEAD.
- Done when: none. log-correction is not a line station, so the run is at station none.
- Definition of done: `skills/log-correction/SKILL.md`, with `references/correction-line.md` for the line, sort, matching and check formats.
- Sources read: every workspace path in `sources`; `standards/grader-rubric.md`, `artifact-frontmatter.md`, `house-style.md`; `skills/run-the-line/references/run-record.md`, "After the grade"; `skills/check-factory/SKILL.md`, step 6; `factory/reversibility.yaml`; the RUN-2026-12-21-2 grade, because the verify-before-send log cites it. No run's `input.md`, `outputs.md` or `audit.md`.
- Destination: the factory's public skill logs, a start-here reference and approved PRD-001, already written after Sam Rivera's yes (Amber). Next actions: copying this grade into the rework's `graded` and `light` (write-workspace-draft, Green), and the code comment fix in finding 2, outside the workspace (default class, Amber).
- Plan: 5 earlier findings; 6 drafts (D1, D2, D3, D4, D4b, D5) with 12 before and after blocks; about 30 numbers (line numbers, commit ids, counts of words and let-throughs, question numbers); about 20 claims about what a file or the code says; 10 quotes of Sam Rivera; 31 first-round blocks, five log lines, three headers and the C1 bullet re-checked by script. Passes run in sequence in one context. The fourth case of the check was tried on a throwaway copy of Waypoint with a `pronouns` key, and `npm run check` (without the site) was run on the repository as it stands.

## Earlier findings
| # | Severity | Finding | Fixed? | Evidence |
|---|---|---|---|---|
| 1 | Major | The pronoun check lets through a config `pronouns` key that C2, as shown, did not hold | Fixed | D1 shows C2 before and after, the after with the fourth bullet; question 1, "Keep it. Someone who has told us their pronouns should get them." The code is unchanged and matches the fourth bullet: on a copy with `"Ana Ruiz": "she, her"`, a line naming Ana Ruiz passes `she` and `her`, and is flagged for `hers`; a line naming no listed person is flagged for `he`. D2b is in `workspace.md` line 61 word for word, after "D2b." |
| 2 | Minor | PRD-001's new change log line quoted the yes to itself, not the yes to F12 to F14 | Fixed | PRD-001 line 331 is D3's after word for word; the quote matches correction.md, Step 5, question 9; question 3, "Yes."; frontmatter unchanged |
| 3 | Minor | Step 4 called the check due on a second sighting no log holds | Fixed, in the rework record | correction-rework.md, "Step 4 again", says the check stands on Sam Rivera's rule and the yes to C1 and C2, and that L1 and L2 are one correction found in two outputs. It sits in the rework folder, not correction.md Step 4, as run-record.md, "After the grade", says a rework never goes in the failed run's folder. Both grill-me lines already name the check, so check-factory step 6 drafts nothing from them |
| 4 | Minor | L5 logged a self-audit fix that risk-register's log was not given | Fixed | prd-to-stories log line 34 is D4's after word for word; question 4, "Yes."; the quote "his STORY-001 OQ3 ruling" is in the track record, line 53, at commit 3022129; no `skills/risk-register/references/corrections.md` exists, as D4b was not asked |
| 5 | Minor | This run reused an id three prd-to-stories log lines give the first chain | Fixed | prd-to-stories log line 5 is D5's after word for word; question 6, "Yes."; lines 9 and 10 sit in section 1 and line 14 in section 2, as the preamble says |

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | None set: station none |
| Definition of done | fail | Item 5, one minor: the check's comment names the folders it reads differently from C2 (finding 2). Every other item met; the list is below |
| Numbers | pass | about 30 traced, 0 wrong, 0 untraced. Line 180, 194, 172 to 175 and 179 in `workspace.mjs`; line 61 in `workspace.md`; line 331 in PRD-001; lines 5, 9, 10, 14 and 34 in the prd-to-stories log; "five of the eight words" and "two of the four let-throughs" recount from the old paragraph |
| Claims | pass | by level: L1 4 (the code, read and run), L2 about 16 (standards, skill files, approved PRD, commits); L3 0; L4 0; L5 0; L6 0; unsupported 0. 10 quotes of Sam Rivera, each matching correction.md or correction-rework.md, Step 5 |
| Labels | pass | run records carry no labels; the rework changed no label in PRD-001, and the workspace check recomputes its share and passes |
| Contract | pass | log-correction makes no call; the rework adds no track record row |
| Frontmatter | fail | one minor: `pending-changes.md` still reads `graded: none` and `light: amber` (finding 1). correction-rework.md carries every field; its title is 65 characters; links and sources resolve |
| Links | pass | every id and path resolves; the workspace check passes |
| Voice | pass | no em dash, no banned word; every `he`, `him`, `his`, `she` or `her` in the rework is a word talked about, in backticks or quotes, or an invented example in quotes |
| Destination | pass | the written texts name no person, figure or private work beyond the invented Waypoint owner and an invented example name; every write outside a run folder has a recorded yes to the text shown |

Definition of done, item by item:
- correction.md holds the skill, run, ask, wrong part, fix and date, each with its source: pass, unchanged from the first grade.
- Rule cited by file and line, or quoted as the person's own; sort with its reason: pass. The gap sort and every citation stand.
- Escaped gap: pass. "Does not apply", with its reason.
- Log searched by meaning; a second sighting has a drafted check: pass. The count is withdrawn in the rework, and the check rests on Sam Rivera's yes to C1 and C2, as finding 3 asked.
- Nothing written outside the run folder without a yes to exactly what was written; the written line and check match what was shown: pass on every yes and every text, one minor on the check's comment (finding 2). 29 of the 31 first-round blocks match commit 3022129 before and the working tree after, by script; F11b holds the answer to question 8 word for word; F14b now holds D3, approved. L1 to L4, the three new headers and the C1 bullet match the drafts with the combined ending. D2b, D3, D4 and D5 match the working tree word for word; D1 changes no file and the code does what D1's fourth bullet says. No other change in the logs, the house style, `workspace.md`, the script or the Waypoint lines comes from this correction without a recorded yes; see "Outside this run" for one line that comes from another run.
- Any issue draft graded before posting: pass. None drafted; Sam Rivera said no.

## Findings
1. Minor. Frontmatter. `factory/runs/RUN-2026-12-21-1/pending-changes.md`, lines 11 and 12. The fail grade was copied into `correction.md` and `input.md` but not into `pending-changes.md`, which still reads `graded: none` and `light: amber`. Evidence: run-record.md, "After the grade": on a fail, "set `graded: fail` and `light: red` on every output"; the first grade's links name `RUN-2026-12-21-1-pending` as an output; correction-rework.md, Step 6, last bullet, names only `input.md` and `correction.md`; `git diff` shows `pending-changes.md` unchanged. Fix: set `graded: fail` and `light: red` in `pending-changes.md`, and add it to Step 6's last bullet (Green).
2. Minor. Definition of done, item 5, the written check. `scripts/lib/workspace.mjs`, lines 172 and 173, the comment on `checkPronouns`: "Reads every .md outside factory/runs/ (past records) and signals/ (raw sources)." The code reads only the eleven folders in `PRONOUN_DIRS` (line 177), as C2 says, so a Markdown file at the workspace root, such as Waypoint's `TOUR.md`, is not read. D1 says "The rest of the check matches the spec: the folders read", which holds for the code but not for its comment, and the rework's sweep for finding 1's kind did not catch it. Evidence: C2, "What it reads", in correction.md; lines 177 and 186. Fix: the comment names the folders as C2 does ("Reads every .md under context/, ideas/ ... and record/; not factory/runs/ or signals/"). It brings the comment to the approved text and changes no behaviour, so it needs no fresh question; record it in the next run (outside the workspace, Amber).

## Outside this run
- `skills/verify-before-send/references/corrections.md`, the second line, from RUN-2026-12-21-2: neither correction.md nor correction-rework.md records it, and no file the grader may read holds a yes to it. The RUN-2026-12-21-2 grade, "Skill lessons", says only "Worth a line in corrections.md if it is seen again", yet the line was written on that first sighting. Not counted in this grade, because this run did not write it. The coordinator should confirm a yes to the exact line is recorded in RUN-2026-12-21-2, or take the line out.
- The other working-tree changes (`BUILD-STATUS.md`, `skills/behavioural-read/`, DEC-001's `updated`, two track record rows) belong to RUN-2026-12-21-2 and the build log, and are not graded here.

## Unverifiable
- correction-rework.md, Step 5: that Sam Rivera read the questions in `outputs.md` with each exact text shown, and that the coordinator relayed the answers word for word. Only `outputs.md` could show it.
- correction-rework.md, Step 6, last bullet: the grade copied into RUN-2026-12-21-1's `input.md` and a Grade line in its `outputs.md`. Neither may be read.
- The first grade's unverifiable items still stand: the ask in RUN-2026-12-20-25's `input.md`, and 11 of the 13 per-run sighting counts.

## Assumptions to state
- PRD-001 gets the fresh grade Sam Rivera's answer promises with grill session 2; until then it keeps `status: approved` and `graded: pass` on that answer alone.
- `.factory/config.yaml` stays ungraded, so a `pronouns` entry is trusted as typed, as D1 states as a cost.
- The loose name match in the fourth case (a listed person named anywhere on the line) is read by the grader, not the script, as D1 states.

## Skill lessons
What let each finding through.
- Finding 1, run-the-line's run-record.md and log-correction step 6: after a fail, the grade goes on "every output", but nothing names them. Say that every output is every file the grade's `links` name, so a rework copies the grade to each.
- Finding 2, log-correction step 6: when someone else writes a check to an approved spec, compare its comments with the spec as well as its behaviour, because a comment is what the next reader trusts.
- verify-before-send, Fix lines: the first grade's fix for finding 3 said "say that in Step 4", which run-record.md forbids once a run has failed. A grader's fix on a failed run should name the rework folder as the place for any new record.
- log-correction, correction-line.md line 16: its example line names RUN-2026-12-21-1 for the first chain's size correction, the id now reused by this correction. Not part of this run's output, so not a finding; worth the same note D5 gave prd-to-stories's log, or a different example id.

## Contract
- Baseline: 5 of 5 earlier findings fixed; about 30 numbers (about 30 traced, 0 wrong, 0 untraced); about 20 claims checked at source, 0 unsupported; 10 quotes of Sam Rivera matched; 4 of 4 rework drafts written word for word and D1's case tried in code; 29 of 31 first-round blocks matched by script, the other two holding the approved answers; 8 of 10 rubric rows pass; 0 blockers, 0 majors, 2 minors.
- Trade-off: none needed; the two minors are a frontmatter copy and a code comment, minutes each.
- Confidence: high. Every written text was compared with its draft by script, and the code was run against the fourth case. It would fall if `outputs.md` showed Sam Rivera a different text from the drafts.
- Check date: 2027-01-20, when check-factory asks whether the pronoun check and the reworded lines held, and whether any line the check lets through by the config key was about someone else.

GRADE: pass LIGHT: amber
