---
id: RUN-2026-12-04-1
type: run
title: Rework IDEA-001 and IDEA-002 after a failed grade
status: draft
station: signal
owner: Sam Rivera
links: [CTX-002, CTX-003]
sources: [factory/runs/RUN-2026-12-03-1/grader.md, factory/runs/RUN-2026-12-03-1/triage.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, context/strategy.md]
updated: 2026-12-04
graded: none
light: green
---

# Rework IDEA-001 and IDEA-002 after a failed grade

This is a simulated session. Waypoint, Sam Rivera and every signal are invented for the worked example. An agent ran the skill and played Sam Rivera answering, in character, from what the workspace says Sam knows and wants.

## Asked

The grade in `factory/runs/RUN-2026-12-03-1/grader.md` failed the sweep, Red: IDEA-001 on two majors, IDEA-002 on four minors, one shared minor on the triage table.

Sam Rivera answered: "Fix both ideas, minors too, and re-grade."

This is the skill's step 7: fix what the grader names, then re-grade once. A second fail stops and asks Sam.

## Station

signal (stage discover), skill feedback-to-idea, rework of RUN-2026-12-03-1. Action class write-workspace-draft (Green): two draft ideas and a new triage table. RUN-2026-12-03-1's `grader.md`, `outputs.md` and `triage.md` were left as they were. No persona file, research file or other run was touched.

## Inputs passed

- The grade: `factory/runs/RUN-2026-12-03-1/grader.md`.
- The ideas: `ideas/IDEA-001-private-group-departures.md`, `ideas/IDEA-002-guide-calendar-sync.md`.
- The triage table as graded: `factory/runs/RUN-2026-12-03-1/triage.md`.
- The signals, re-read in full. Interview 3's double-booking in `signals/2026-11-18-guide-interviews.md` is now dated July (a fixture error, corrected), so "12 incidents in six months" stands and IDEA-002 keeps it.
- Persona files: re-read only to replace their citations. They were reworked on 2026-12-03 (PER-006 now says 12 to 20).

## Gate

- Action class of the writes: write-workspace-draft, Green.
- Autonomy level: 1.

## Findings and fixes

### IDEA-001

| # | Grade | Finding | Fix |
|---|---|---|---|
| 1 | Major | The trade-off said teams and clubs ask for one invoice and a split, citing the support export; ticket 48302 asks only to pay by company card and for a private day | The trade-off now says: the club asks for one invoice and a split across instructors (ticket 48467); the one team ticket asks to pay by company card (48302); an outfitter wants to split team days across guides (guide interviews); families ask to book together (reviews). Each part cites its own file |
| 2 | Major | "Every converted group needs a one-off private listing" claimed 41 of 41 from a glossary that counts nothing | Now "group requests convert mostly through workarounds today", cited to `context/strategy.md`, plus the one converted ticket whose workaround was a one-off listing that took a day, cited to the support export |
| 3 | Minor | "book for all of us together" in quotation marks was not verbatim | Now quotes ticket 48412 exactly: "a way to book for all nine of us together" |
| 4 | Minor | Two claims cited one file for content held in another (problem line on short trips; open question on the split) | The problem paragraph is split: the 10 seats for 14 and eight places for nine cite the support export; the race for the last seat cites the reviews; off-Waypoint team days cite the interviews. The split question cites the interviews for the office manager and the support export for the club secretary |
| 5 | Minor | Seven labels cited draft persona files; "needing a quote" relayed an assumption; "10 to 20" no longer matches PER-006 | Every persona citation now cites the signal that holds the claim, with the persona id kept as a name. Team sizes come from ticket 48302 (14), review 14 (11) and the interviews (12 to 20). The written quote is labelled `[A]`. The invoice open question cites Sam Rivera's answer in `factory/runs/RUN-2026-12-02-1/input.md`. No persona file is cited any longer |
| 6 | Minor | Reasoning for an `[I]` sat in an unlabelled next sentence (hypothesis, related ideas) | Each reason is folded into its `[I]` sentence. The strategy part is now its own sentence labelled `[E: context/strategy.md]`. The same fix was applied to every other `[I]` in the idea, checked with a script for unlabelled sentences |
| 7 | Minor | S1 applies | Fixed in the new triage table, below |

Also taken from the grader's "assumptions to state": the requests log counts each group once and `converted` means a booking on Waypoint; requests that reached support stand for demand; seats per booking moves with families booking seat by seat today. All three are now in the idea.

### IDEA-002

| # | Grade | Finding | Fix |
|---|---|---|---|
| 1 | Minor | "Waypoint is his only channel, so there is nothing to copy" overstated interview 4 | Now: Waypoint is his only booking channel, and the only other calendar is a shop rota, which caused two near misses when his shift changed after a date was open |
| 2 | Minor | Reasoning for three `[I]` lines sat in unlabelled next sentences; one named the panel README, which was not in `sources` | Reasons folded into each `[I]`. The calibration line now reads as one sentence labelled `[E: context/personas/README.md]`, and the README is in `sources` |
| 3 | Minor | Four labels cited draft persona files | Each now cites the signal: the guide interviews for PER-001, PER-002 and PER-007; the support export for PER-004 (tickets 48240 and 48451, about plans and a present lost to a double-booking, rather than flights, which came from a minimum group size cancellation) |
| 4 | Minor | S1 applies | Fixed in the new triage table, below |

Also taken from the grader's "assumptions to state": the interviewees lean towards guides who talk to Waypoint; the funnel may undercount double-bookings where a traveller was moved; six of 15 is a share of a chosen sample. All three are in the open questions. The clash the grader noted on interview 3's date is resolved in the signal, so "12 incidents in six months" stands.

### Shared

| # | Grade | Finding | Fix |
|---|---|---|---|
| S1 | Minor | Three item themes missing from the triage: interview 2 on money, the competitor's traveller fee row and its waivers row | `factory/runs/RUN-2026-12-04-1/triage.md` adds them. Interview 2 on money is held with the money theme. The waivers row is held with safety paperwork. The traveller fee row is ignored, because it shows a competitor's pricing, not a problem for Waypoint's users. Counts now 59 rows: 2 created, 25 attached, 24 held, 8 ignored |

## Recounts

- IDEA-001 evidence share: 55 of 77 labels, 0.71 (was 0.78; it fell because reasoning that sat unlabelled is now inside labelled inferences).
- IDEA-002 evidence share: 40 of 56 labels, 0.71 (was 0.67).
- Both ideas: `graded: none`, `light: green`, `updated: 2026-12-04`, a change log line each.
- RES-001 is not linked from IDEA-002, as instructed.

## Not changed

- The track record rows for IDEA-001 and IDEA-002: their calls, confidence and check dates still hold.
- The proposed change to PER-006 in `factory/runs/RUN-2026-12-03-1/input.md`: PER-006 has since been reworked, so Sam Rivera should check whether it still applies.
