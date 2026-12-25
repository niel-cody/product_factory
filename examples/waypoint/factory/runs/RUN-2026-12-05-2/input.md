---
id: RUN-2026-12-05-2
type: run
title: Full label audit of the persona panel after the third grade
status: draft
station: context
owner: Sam Rivera
links: [CTX-001, CTX-002, CTX-004, CTX-005]
sources: [factory/runs/RUN-2026-12-04-2/grader.md, factory/runs/RUN-2026-12-04-2/safety-scan.md, factory/runs/RUN-2026-12-02-1/calibration.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, record/metrics/listing-funnel.csv, context/strategy.md]
updated: 2026-12-05
graded: none
light: green
---

# Full label audit of the persona panel after the third grade

This is a simulated session: Waypoint, Sam Rivera and every signal are invented. An agent ran build-personas as the doer and played Sam Rivera answering, in character.

## Asked

The third grade (RUN-2026-12-04-2) failed: one blocker, three majors and six minors. Each fresh grader had read every line and found faults the one before did not reach.

Sam Rivera answered: "Stop patching what each grader finds. Go through every evidence label against its source before the next grade."

## Station and light

Station context, skill build-personas, step 4 (labels) re-run over the whole panel, then step 7's safety scan. Action class write-workspace-draft (Green): drafts inside the workspace through the files adapter. No persona was removed, merged or sent anywhere.

## What was done

1. Fixed every finding in the third grade (table below).
2. Audited every labelled line in all 16 files, one file at a time with the cited files open: 616 claim lines checked, 247 body edits. Every edit is in `audit.md`, with the line before, the line after and why.
3. Re-ran the safety scan with the earlier patterns plus the figures this audit banded: `safety-scan.md`, clean.
4. Recounted every share, `evidence_count`, `sources`, "Evidence share" sentence and README roster row from the labels. Set `graded: none`, `light: green`, `updated: 2026-12-05` and `last_validated: 2026-12-05` on all 16 files, and added one change log line to each.

## Each finding and the fix

| Finding | Fix |
|---|---|
| 1. Blocker: PER-009 "words they use" labelled evidence, but "one system" and "the office" are in no signal | The line now says their words are not recorded and labels "one system" and "the office" as our words, `[I]`. The accountant request stays as evidence, without quote marks, because "statement for the accountant" is not a quote in the notes either. The "make it yours" reading is split from the real quote and labelled `[I]`. |
| 2. Major: PER-002 `evidence_count` 3, strategy missing from `sources` | `context/strategy.md` added to `sources`; `evidence_count: 4`; roster cell 4. |
| 3. Major: PER-009 drift (body 0.41, roster date, title) | Body share recounted (now 0.34). Every persona now has `last_validated: 2026-12-05`, read into the roster. One name in frontmatter, H1 and README: "the operator who wants Waypoint as a back office", which fits the 65-character title limit with the "Proto-persona:" prefix. |
| 4. Major: six composite lines cite one file for two or three | Each split to one line per source (PER-001, PER-002, PER-003, PER-004, PER-005, PER-008). PER-004 and PER-005 name their tickets so the counts can be checked. |
| 5. Minor: six lines borrow a phrase from a file they do not cite | PER-004 "the small print" now cites the support export; PER-005 "school holiday" became a half-term session cited to the support export, and "occasional bookers" is `[I]`; PER-005 "a family option" cites the reviews; PER-006 "one invoice" is `[I]`, from the club's request; PER-009 "send one invoice" dropped; PER-008's ratio and older traveller cite the interviews and the support export. |
| 6. Minor: PER-002 "a large share of their trade" | "A large share of their weekday trade". |
| 7. Minor: PER-007 "the one site they have to keep up by hand" | "For one of the two, Waypoint is the only site still kept up by hand." |
| 8. Minor: PER-011 "laptop at home in the evening, after a shift" | The evening as evidence; the laptop and the shift as `[A]`. |
| 9. Minor: PER-006 line 40 and PER-007 line 25 hold several claims | One claim per line; "Signs" now labelled. |
| 10. Minor: PER-010 sketch 10 words | "Knows every screen, hunts the word, skips help." (eight words). |
| Unverifiable: README test line dated 2026-12-03 citing the 4 December scan, and `sources` listing another scan | The scan was re-run today; the line is dated 2026-12-05, cites this run's `safety-scan.md`, and `sources` lists that file. |
| Unverifiable: segments and PER-006 point to RUN-2026-12-02-1's `input.md` | Both pointers removed. Sam's answers are stated in the files themselves. |
| Assumption to state: calibration and realism not re-run | Stated in the README's tests as an `[A]` line. |
| Assumption to state: "about 850 have gone quiet" | Segments now says 850 registered guides were not active in November, and the reading that most have lapsed is a separate `[I]` line. |

The workspace check's new quote rule also flagged six lines (PER-009 twice, PER-005 twice, PER-014, PER-004). All six are fixed: each quote is now word for word from the file it cites, or has lost its quote marks and been relabelled.

## What else the audit found

Beyond the grader's findings, the audit changed lines of these kinds (all in `audit.md`):

- Paraphrase that said more than the source: times, causes or details no signal holds ("overnight", "within minutes", "after a shift", "the booking goes nowhere", "for good").
- "Words they use" lines quoting the note-taker's wording as the person's own ("my ratio", "the master", "the busiest month", "ratio", "conditions"). Only words inside quote marks in the notes stay as quotes.
- `[I]` lines with no reasoning in the line: reasoning added, or relabelled `[A]` where there is no signal behind them.
- Figures unique to one person or firm: one reviewer's client count dropped; one traveller's trip count, one outfitter's team-day size, two team sizes and one hut cap banded.
- Validation plan items carried `[A]` labels; the standard says plans and questions are not claims, so they now carry none. Test cards follow the card template: no label on the sketch, "Built from", tester rules or findings; the slip-of-the-finger card's rules are now "do not" rules; H1s match the titles.

## Result

| File | Evidence before | Evidence after | Proto |
|---|---|---|---|
| CTX-004 segments | 0.80 | 0.77 | n/a |
| CTX-005 README | 0.34 | 0.40 | n/a |
| PER-001 | 0.82 | 0.80 | no |
| PER-002 | 0.89 | 0.81 | no |
| PER-003 | 0.78 | 0.77 | no |
| PER-004 | 0.82 | 0.80 | no |
| PER-005 | 0.70 | 0.81 | no |
| PER-006 | 0.31 | 0.40 | yes |
| PER-007 | 0.81 | 0.78 | no |
| PER-008 | 0.77 | 0.73 | no |
| PER-009 | 0.33 | 0.34 | yes |
| PER-010 | 0.09 | 0.13 | yes |
| PER-011 | 0.41 | 0.59 | yes |
| PER-012 | 0.05 | 0.08 | yes |
| PER-013 | 0.15 | 0.23 | yes |
| PER-014 | 0.15 | 0.17 | yes |

Panel share 0.73 (was 0.72); synthesis average 0.80 (unchanged). Most shares that rose did so because validation plan and template labels were removed, not because evidence was added.

## Not done

- No row in `record/track-record.md`: this run was told not to touch `record/`.
- Calibration and realism were not re-run; the README states the assumption.
