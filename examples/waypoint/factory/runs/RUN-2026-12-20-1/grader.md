---
id: RUN-2026-12-20-1-grade
type: run
title: Grade for RES-002 at station research
status: draft
station: research
owner: Sam Rivera
links: [RES-002, IDEA-002]
sources: [research/RES-002-guide-calendar-sync.md, ideas/IDEA-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, factory/line.yaml, factory/reversibility.yaml, record/track-record.md]
updated: 2026-12-20
graded: none
light: green
---

# Grade for RES-002 at station research

## Inputs
- Output: `research/RES-002-guide-calendar-sync.md`, and `ideas/IDEA-002-guide-calendar-sync.md` for its link to RES-002 only.
- Done when: "brief covers five perspectives, every claim is cited and labelled, gaps are named, and the idea links to it"
- Definition of done: `skills/research-brief/SKILL.md`, with `references/brief-format.md` and the reliability scale in `references/lenses.md` that the definition of done names.
- Sources read: the 10 files in RES-002's `sources`, all read in full; `record/track-record.md` for the idea's earlier grade and the call's row.
- Destination: the caller copies this grade into RES-002's `graded` and `light`, then the verdict station drafts a decision in `decisions/`. Both are `write-workspace-draft`, Green. Readers: the Waypoint workspace.
- Plan: 46 numbers, 81 labelled claims (49 `[E]`, 32 `[I]`, 0 `[A]`), 14 links. The brief runs to about 3,400 words; no sub-agent tool was open to this pass, so passes 3 and 4 ran section by section in sequence, then passes 5 to 7 over the whole brief.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Five lenses named (Rules swapped in for Precedent, with the personal data reason the lens file gives); every claim labelled; eight gaps in the table; IDEA-002 links RES-002 in `links` and under `## Evidence` |
| Definition of done | pass | All 11 items met; see the line by line below. Finding lengths run past the format (minor 1) |
| Numbers | pass | 46 traced, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 7, L2 10, L3 28, L4 0, L5 3, L6 1; unsupported 0. The L6 line cites IDEA-002 only for IDEA-002's own sources, strength and share, which the file shows |
| Labels | pass | evidence share stated 0.60, recomputed 49 of 81 = 0.60 |
| Contract | pass | Baseline with source, trade-off, confidence 0.6 with what would move it, check date 2027-01-19 with what is read |
| Frontmatter | pass | All required fields present and valid; title 40 characters, sentence case; owner a person |
| Links | pass | IDEA-002 and CTX-002 exist; all 10 sources exist; `../research/RES-002-guide-calendar-sync.md` resolves from `ideas/` |
| Voice | pass | No em dashes, no banned words, British spelling, sentence-case headings; one overstated heading (minor 2) |
| Destination | pass | No guide or traveller named; no contact details; next action Green |

Definition of done, line by line:
- Idea graded pass before research: pass. IDEA-002 shows `graded: pass`, and the track record logs its pass at signal on 2026-12-04 (RUN-2026-12-04-1).
- Five lenses, swap named, panel agent-built and run in sequence: pass (tally block and Question section).
- Every claim labelled, every `[E]` source exists, every cluster has a status: pass. 23 rows, each with a status.
- Labels audited, changes in `audit.md`: pass on existence only. `audit.md` is in the run folder; by rule its content was not read.
- One reliability scale: pass. Levels 1, 3 and 4 in the findings and level 1 and 4 in the clash summary all come from the lens file's scale.
- No `false` source; unverified marked where it appears: pass. Every competitor figure (findings 4, clash 2) carries "(unverified)" and none sits under "safe to say".
- Clashes, agreement, blind spot, settling question: pass. Two clashes, each with a settling question.
- Gaps named with a way to close each: pass. Eight rows.
- Says whether web sources were searched: pass ("Web sources searched: no").
- Frontmatter to standard, `evidence` matches, idea links: pass. IDEA-002 has RES-002 in `links`, a relative link line under `## Evidence` with date and bottom line ("mixed on the hypothesis, medium confidence", matching the brief's "Mixed" and "medium (0.6)"), and `updated: 2026-12-20`.
- Went to verify-before-send: pass (this grade).

Tally check: the top line says 23 clusters from 10 files, 20 confirmed, 1 corrected, 2 unverified, 0 false. The source table has 23 rows over the 10 `sources` files: 20 confirmed, 1 corrected (the Trailhaus wording, which the competitor summary states more strongly than the interview notes do), 2 unverified. They match.

Numbers recomputed from source:
- Funnel, all 12 rows: 656 of 24,975 = 2.63%; first four weeks 203 of 8,408 = 2.41%; last four 230 of 8,337 = 2.76%; 656 of 921 guide cancellations = 71%.
- Cause review: 31 + 16 + 14 = 61; 61 − 6 = 55; 17 + 9 + 8 = 34; 61 + 34 + 5 = 100; the other 45 = 34 + 6 + 5.
- Inferences: cut needed 1 − 0.5 / 2.76 = 81.9% ("about 82%"); 2.76% × 0.45 = 1.24% ("about 1.2%", more than twice 0.5%); 656 × £214 = £140,384 ("about £140,000"); × 12% = £16,846 ("about £16,800").
- Support export: 251 of 702 = 35.8% (36%); refunds £76 + £38 + £62 + £84 + £70 + £110 = £440; credit £15 + £20 = £35; rebooked 48451 and 48502; repeat-affected 48240 and 48451.
- Check date: 2026-12-20 plus 30 days = 2027-01-19.
- Every quote of three words or more appears word for word in the file its line cites.

## Findings
1. Minor. Definition of done (format). Findings 1 to 5. Each finding carries six to nine labelled lines, plus a closing line in findings 4 and 5. Evidence: `brief-format.md` sets "Two to four labelled sentences" per finding. Fix: keep the two to four lines that carry each finding and move the supporting figures to the source table or a caveat line.
2. Minor. Voice. Finding 4 heading, "Outfitters weigh Waypoint against a site that syncs". The body rests on one outfitter in one interview. Evidence: `signals/2026-11-18-guide-interviews.md` has one office manager weighing Waypoint against Trailhaus; the other outfitter owner uses SummitSeat, which does not read a guide's calendar. Fix: "One outfitter weighs Waypoint against a site that syncs".
3. Minor. Claims. "What this means for the idea", first paragraph: "The strategy's pilot stop signal is a fall of at least half among pilot guides in six weeks". This reads as the reverse of the source. Evidence: `context/strategy.md` bet 1 says "Stop signal: double-bookings among pilot guides do not fall by at least half in six weeks." The figure and the window are right, and the next sentence treats it as a bar to clear. Fix: "The strategy stops the pilot unless double-bookings among pilot guides fall by at least half in six weeks."
4. Minor. Claims. Question section, "Earlier work": the cause review "came in after the idea was last updated". IDEA-002 now shows `updated: 2026-12-20`, after the review's 14 December date, so the line no longer holds as written. The source table's IDEA-002 row dates it 2026-12-04, the version read. Fix: "after the idea's rework of 4 December".

## Unverifiable
- Whether the five lenses ran as five passes: the brief says so, and the lens returns are not cited by the output, so they were not read.
- The content of `audit.md`: its existence is checked; the grader does not read it.
- Trailhaus and SummitSeat pages: only the workspace summary exists, and the brief already marks every figure from it unverified.

## Assumptions to state
- "Could have caught" assumes the other sale was in the feed before the Waypoint booking landed. The cause review classifies by place, not by whether the guide had entered the sale yet (a phone yes written into the calendar that evening would still slip through).
- The 1.2% projection applies the cause mix of tickets opened 3 November to 11 December to the funnel's weeks of 7 September to 29 November.
- The agent's classification of the 80 tickets not rechecked is as good as the 20 that were (two disagreements in 20).
- The £140,000 and £16,800 figures assume commission is taken on the whole booking value and that November's £214 holds across the 12 weeks (September was £212, October £216).

## Contract
- Baseline: 46 numbers (46 traced, 0 wrong, 0 untraced); 81 claims (49 evidence: L1 7, L2 10, L3 28, L5 3, L6 1; 32 inferences; 0 assumptions; 0 unsupported); 10 of 10 rubric rows pass; 4 minors.
- Trade-off: none needed. The four fixes are wording and take minutes; fixing finding 1 shortens the findings and moves caveats into the source table.
- Confidence: high. Every source is a workspace file I read in full and every figure recomputes. It would drop if the lens returns or the audit showed lens claims the brief does not carry.
- Check date: 2027-01-19, when `check-factory` asks whether the January cause review and the second cancellation reason moved anything this grade passed.

GRADE: pass LIGHT: green
