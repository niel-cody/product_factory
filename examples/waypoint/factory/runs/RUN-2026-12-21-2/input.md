---
id: RUN-2026-12-21-2
type: run
title: Behavioural read of IDEA-001, rework after a fail
status: draft
station: signal
owner: Sam Rivera
links: [REV-001, IDEA-001, DEC-001, RUN-2026-12-20-26, RUN-2026-12-20-26-grade]
sources: [factory/runs/RUN-2026-12-20-26/grader.md, factory/runs/RUN-2026-12-20-26/read-returns.md, ideas/REV-001-group-booking-behavioural-read.md, ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, context/strategy.md, context/glossary.md, context/personas/README.md]
updated: 2026-12-21
graded: fail
light: red
---

# Behavioural read of IDEA-001, rework after a fail

## Asked
The coordinator, 21 December 2026: REV-001 was graded fail, red, in RUN-2026-12-20-26 (`factory/runs/RUN-2026-12-20-26/grader.md`: two majors in the test design, six minors). Rework it in this folder: fix every finding, sweep the whole review for every class of fault the grade named, meet `skills/behavioural-read/SKILL.md` steps 6 and 8, its definition of done and `references/method.md`, "Filling the review", as they now read; do not edit IDEA-001 or DEC-001; do not re-run the passes or start a model; set `graded: none`, add a change log line, recount the evidence share; run the workspace check and `--unlabelled`; do not send to a grader.

## Station
None on the line: `behavioural-read` is a job skill run alone. The review keeps its subject's station, signal, as in RUN-2026-12-20-26.

## Inputs passed
- The failed review: `ideas/REV-001-group-booking-behavioural-read.md`.
- The grade: `factory/runs/RUN-2026-12-20-26/grader.md`.
- The pass returns, unchanged, for every pointer: `factory/runs/RUN-2026-12-20-26/read-returns.md`.
- The skill as changed since that run: SKILL.md steps 6 and 8 and the definition of done (one change; a disproof the hypothesis forbids and the size can read; an `[E]` never on a line its file labels `[A]` or `[I]`, the strategy's included; a feeling stays `[A]`), and method.md, "Filling the review" (Left out lines labelled; persona conditions carried whole; Summary three to five sentences; each pointer names its pass or persona, worded as the persona's).
- Every file the review cites as evidence, opened again for the audit.

## Order of work
1. Major 1, the disproof: make the test qualitative at its size, in Size, Success measure, disproof, What not to do and Confidence alike; restate the disproof as results the hypothesis forbids and the answers can read.
2. Major 2, one change: pick the part the hypothesis is about (the named yes before paying), hold listing set-up equal in both arms, name support setting up the listing as a later test; take "not the number of checkouts" out of the hypothesis.
3. Minors 3 to 8: Summary to five sentences; strategy `[E]`s; two `[I]`s without reasoning; Left out labels; PER-002 named in two lines; PER-002's split condition into Clashes.
4. Sweep the whole review for each class, logged in `audit.md`.
5. Frontmatter, change log line, recount; record the fail in RUN-2026-12-20-26; run the checks.

## Gate
- Action class: write-workspace-draft (Green). No change to IDEA-001 or DEC-001; the links proposals move to this run's `outputs.md`.
- Autonomy level: 1.
