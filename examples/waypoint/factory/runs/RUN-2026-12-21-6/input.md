---
id: RUN-2026-12-21-6
type: run
title: Leadership review of the named-yes support test, rework
status: draft
station: signal
owner: Sam Rivera
links: [REV-002, REV-001, IDEA-001, DEC-001, DEC-002, RUN-2026-12-21-5, RUN-2026-12-21-5-grade]
sources: [factory/runs/RUN-2026-12-21-5/grader.md, factory/runs/RUN-2026-12-21-5/seat-returns.md, ideas/REV-002-leadership-review-of-the-support-test.md, ideas/REV-001-group-booking-behavioural-read.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-30-group-requests.csv, signals/2026-11-24-support-thread-export.md, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md]
updated: 2026-12-21
graded: pass
light: green
---

# Leadership review of the named-yes support test, rework

## Asked
The coordinator, 21 December 2026: REV-002, written by leadership-review in RUN-2026-12-21-5, was graded fail, red, with two majors and three minors (`factory/runs/RUN-2026-12-21-5/grader.md`). Rework it in a new run folder. Fix every finding; then sweep the whole review for every class of fault the grade named (each change against the seats that asked for it, each change against every clash, every figure against its source, every claim about dates, the ranking, every date in prose), fix what the sweep finds and log it in `audit.md`. Add a change log line, set `graded: none` and `light: green`, keep `status: in-review`, update the questions for Sam Rivera, add no track-record row, run the workspace check and `--unlabelled`. Do not grade, commit, push or start a model from the shell; do not edit REV-001, DEC-001 or any decisions file.

## Why a rework
The grade (`factory/runs/RUN-2026-12-21-5/grader.md`), in short:

1. Major. REV-002-C7 let the start go on DEC-001 signed or Sam Rivera's written acceptance, where product, the chief executive and support asked for DEC-001 signed, with no clash shown; product's ask for Sam Rivera's answer on the research slot was dropped. REV-002-C2 paused the whole test, which settled clash 3.
2. Major. The data findings called 14 of 49 the highest of any three weeks; the log gives 13 of 44.
3. Minor. Clash 4 said the last week's questions go out after the 2 March read after a one-week slip; most go before it.
4. Minor. Changes after the floors were ranked by seat count before what they rest on, against step 6's order.
5. Minor. Three dates in prose written as YYYY-MM-DD.

The rework goes in this folder, not the failed run's, as `skills/run-the-line/references/run-record.md`, After the grade, sets out. This is the sixth run folder dated today.

## Station
None on the line: `leadership-review` is a job skill. The review keeps its subject's station, signal.

## Skill
`skills/leadership-review/SKILL.md` as it now reads, step 6 included: a merged change keeps every asking seat's condition whole; seats asking for different things is a clash, not a merge; no change settles a clash left to the owner; a figure restated or corrected is recomputed from its source with every case checked; rank floors first, then evidence over inference over assumption, then seat count, then cost. With `references/review-format.md`, `references/seat-picking.md`, `standards/output-contract.md` and `standards/house-style.md`.

## Inputs passed
- The review as RUN-2026-12-21-5 left it: `ideas/REV-002-leadership-review-of-the-support-test.md`.
- The grade: `factory/runs/RUN-2026-12-21-5/grader.md`.
- Every seat's brief and answer, word for word: `factory/runs/RUN-2026-12-21-5/seat-returns.md`, with the same answers in `answers/`.
- The files the findings name: the requests log, DEC-001's sign-off block and open question, DEC-002-C6, REV-001's test design, the support export, the monthly metrics, the strategy and the glossary.

## Order of work
1. Majors: REV-002-C7 and a new clash for legal and risk's alternative; REV-002-C2 and clash 3; the three-week figures from the log.
2. Minors: clash 4's dates; the ranking; dates in prose.
3. The sweep, each class across the whole review, logged in `audit.md`.
4. Questions for Sam Rivera, change log line, frontmatter, evidence recount, workspace check and `--unlabelled`.

## Gate
- Action class: write-workspace-draft, Green. REV-001, IDEA-001, DEC-001 and every decisions file left as they are. No track-record row.
- Autonomy level: 1. A fresh grader grades the rework in this folder.
