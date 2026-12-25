---
id: RUN-2026-12-20-5-grade
type: run
title: Grade for PRD-001 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/line.yaml, factory/reversibility.yaml, decisions/DEC-002-guide-calendar-sync-verdict.md, ideas/IDEA-002-guide-calendar-sync.md, research/RES-002-guide-calendar-sync.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/README.md, context/personas/anti-operator-wants-a-back-office.md, factory/runs/RUN-2026-12-02-1/calibration.md]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001 at station prd

## Inputs
- Output: prds/PRD-001-guide-calendar-sync.md
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: skills/write-prd/SKILL.md, with references/prd-format.md and references/why-and-validation.md
- Sources read: every file in the PRD's `sources`, the frontmatter of the persona files (ids and names), and Sam Rivera's three answers of 2026-12-20 as given word for word in the grading brief
- Destination: the next station, grill (`grill-me` on a workspace draft), class write-workspace-draft, green. The PRD stays inside the workspace; it names no real person beyond the owner and quotes signals only with names stripped
- Plan: about 70 numbers, 88 labelled claims (61 `[E]`, 23 `[I]`, 4 `[A]`), 4 frontmatter links, 5 related links, 15 source paths; passes run in sequence

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, users, goals and success metrics, scope, non-scope, rules and open questions all present; links to IDEA-002 and DEC-002 in frontmatter and Related |
| Definition of done | pass | Every item met but one metric baseline without a source (finding 2) |
| Numbers | pass | about 70 traced, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 7, L2 10, L3 39, L4 0, L5 2, L6 0; claims about a workspace file's own content, cited to that file, 3; unsupported 0 |
| Labels | pass | evidence share stated 0.69, recomputed 61 of 88 = 0.69; one `[E]` line says more than its source (finding 1) |
| Contract | pass | Baseline 2.8 per 100 from the funnel; trade-off named; confidence 0.4 with what would raise it and end it; check date 30 June 2027 with what is read |
| Frontmatter | pass | All required fields valid; title 50 characters, sentence case |
| Links | pass | IDEA-002, DEC-002, RES-002, CTX-002 and every source path exist |
| Voice | pass | No em dashes, no banned words, headings in sentence case; subjectless lines in Users (finding 3) |
| Destination | pass | Next action Green; nothing Amber or Red set to run |

## Findings
1. Minor. Labels. Users, roles line. "outfitter (one account for two or more guides, often run by an office manager) [E: context/glossary.md]" says more than its source. Evidence: the glossary gives "A business with two or more guides, listing under one account. Often has an office manager who handles bookings." Handling bookings is not running the account, and the difference bears on Q5 (whether the office manager is a role). Fix: "often with an office manager who handles bookings".
2. Minor. Definition of done (every success metric has a baseline with its source, or reads "baseline unknown, measured by"). Goals table, row 5. The baseline "none: nobody can connect today" carries no source. Evidence: the glossary's "Calendar sync ... Not built." would back it. Fix: cite the glossary beside the baseline.
3. Minor. Voice (a claim with no subject). Users, lines for PER-001, PER-002 and PER-003: "Sells the same days on Waypoint, another site and to past clients by phone.", "Keeps the company's own booking system as the master ...", "Sells only on Waypoint today.", "Said he will need sync if direct clients start to come." Fix: give each sentence its subject ("This guide sells ...", "The interviewed new guide said ...").

Checked and holding:
- Sam Rivera's three answers sit in What this PRD decides word for word, each labelled `[E: Sam Rivera, 2026-12-20]`.
- Rule 5 now wins over the office's choice: rule 3, rule 5, the outfitter line in Scope, rows 3 and 4 of who may change it, and Q4 option A all give the same result, and the office has its own words saying why and what to do.
- The headline is the pilot guides' fall of at least half in six weeks; the platform-wide 2.8 is a second measure the call does not hang on.
- Risks names each touch point, and its register row has an owner (Sam Rivera, through DEC-002-C7), "before any pilot starts" and what it blocks.
- Every recomputation holds: 656 of 24,975 = 2.63%; 203 of 8,408 = 2.41%; 230 of 8,337 = 2.76%; 656 of 921 = 71%; 251 of 702 = 35.8%; 61 less 6 = 55; 17 + 9 + 8 = 34; 2.76 × 0.45 = 1.24, which is 2.5 times 0.5. Four quotes of three words or more appear word for word in their files.
- The stage table's bottom row, the metrics table and the track record row for PRD-001 agree on the target and the check date, 2027-06-30, at confidence 0.4. That is no higher than any part of the bet: Q5, Q7 and Q8 sit at 0.4.

## Unverifiable
- None. Every cited file was read in full. Sam Rivera's answers were checked against the text given in the grading brief.

## Assumptions to state
- Waypoint holds an end time for every departure. Rule 2 needs it, and the glossary gives a departure only a date and a start time.
- Each outfitter departure has one lead guide, so a guide's feed maps to the departures that guide leads.
- A busy time for something other than guiding, such as a personal appointment, closes a departure just as a sale elsewhere does.
- The build, a six-week pilot and its read all fit between the reach line on 26 February 2027 and the check date of 30 June 2027.
- Fifty guides who list elsewhere can be found for the pilot and will connect a feed.

## Contract
- Baseline: about 70 numbers (about 70 traced, 0 wrong, 0 untraced); 88 labelled claims (61 evidence: 7 at level 1, 10 at level 2, 39 at level 3, 2 at level 5, 3 citing a workspace file for its own content; 23 inferences; 4 assumptions; 0 unsupported); 10 of 10 rubric rows pass, with three minors.
- Trade-off: none needed.
- Confidence: high. Every source was read in full and every figure was recomputed from its file. A council or grill transcript the PRD does not cite could change nothing here.
- Check date: 2027-01-19, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green
