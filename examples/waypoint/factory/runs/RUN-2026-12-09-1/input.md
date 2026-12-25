---
id: RUN-2026-12-09-1
type: run
title: Rework of DEC-001 labels after the grade
status: draft
station: verdict
owner: Sam Rivera
links: [DEC-001, IDEA-001]
sources: [decisions/DEC-001-private-group-departures-verdict.md, ideas/IDEA-001-private-group-departures.md, factory/runs/RUN-2026-12-08-1/grader.md, factory/runs/RUN-2026-12-08-1/council-transcript.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, signals/2026-11-30-booking-funnel.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md]
updated: 2026-12-09
graded: none
light: green
---

# Rework of DEC-001 labels after the grade

This is a simulated session. Waypoint, Sam Rivera and every signal are invented for the worked example. An agent reworked the record and played Sam Rivera answering, in character.

## Asked

The grade in RUN-2026-12-08-1 failed DEC-001 (red, two majors, five minors), all on evidence labels and carry-forward; the verdict held. Sam Rivera answered: "The call's right; the labels aren't. Rework the labels, check every one against its source, and carry the sync-first condition into what changes."

## Station

verdict, skill idea-to-verdict (rework of its record). Action class write-workspace-draft (Green): a draft decision, label-only edits to a draft idea, and this run record. Nothing outside the workspace. Not touched: `context/`, `research/`, other runs, the track record (the verdict, confidence and check date did not change, so the 2026-12-08 row stands).

## What was done

1. Read the grade, then each finding with its cited file open. All seven findings fixed; the table is in `audit.md`.
2. Audited every claim line in DEC-001 against its source under the closing section of `standards/artifact-frontmatter.md`. Members' words now cite the council transcript, an output of RUN-2026-12-08-1, never a signal or the strategy. Changed lines and reasons are in `audit.md`.
3. The Go test now carries a takings threshold, and says meeting it leads to a re-run that rescores viability and fit, not straight to Go. Sync first is DEC-001-C7 (needed before launch), in the change line, and an open question.
4. IDEA-001: the `input.md` label on the invoice line became `[A]`; the change log label was dropped; the two `input.md` paths left `sources`; share recounted 0.70; `updated: 2026-12-09`; two change log lines. Its `graded: pass` stays, because only labels, sources and the change log changed.
5. DEC-001: `graded: none`, `light: green`, `updated: 2026-12-09`, share 0.72 (132 evidence, 45 inference, 7 assumption), a change log section.

## Checks

`node scripts/check.mjs workspaces voice scrub`: scrub and voice pass; the quote check passes on DEC-001 and IDEA-001. The workspace check still fails DEC-001 because IDEA-001 builds on it while it is `graded: none`, which clears when a pass is copied in. Other failures it reports are in files this run may not touch.

## Hand over

DEC-001 goes back to `verify-before-send` for a re-grade. This run does not grade its own work and writes no `grader.md`. The owner's question on DEC-001 is still open.

## Rule change before the grade

Sam Rivera answered: "A member's words are what was said in the room, not evidence about guides. Don't let them lift the share." The 58 transcript labels in DEC-001 became `(council transcript)` pointers with no label. The evidence share is 0.59 (74 evidence, 45 inference, 7 assumption).
