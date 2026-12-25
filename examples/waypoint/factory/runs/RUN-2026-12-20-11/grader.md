---
id: RUN-2026-12-20-11-grade
type: run
title: Grade for PRD-001 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml, .factory/config.yaml, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-008-tentative-and-all-day-times-close.md, prds/PRD-001-grill.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-02-1/calibration.md, context/strategy.md, context/glossary.md, context/segments.md, context/personas/anti-operator-wants-a-back-office.md, signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001 at station prd

## Inputs
- Output: `prds/PRD-001-guide-calendar-sync.md`, as it stands after RUN-2026-12-20-11 (Rule 1 and the Scope line "Read busy and free times only" now keep whether the feed marks a busy time tentative). Graded whole, not only the changed lines. No write-prd row for this run in `record/track-record.md`.
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: skills/write-prd/SKILL.md, section "Definition of done" only. It names no reference template.
- Sources read: the 13 sources the PRD cites (six signals, strategy, glossary, segments, the PER-009 file, DEC-002, the calibration file, persona ids in `context/personas/`); `prds/PRD-001-grill.md` and `decisions/DEC-008-tentative-and-all-day-times-close.md` for D7; one grill transcript line for the D8 quote; `factory/reversibility.yaml`; the owner in `.factory/config.yaml`. Link targets checked for existence only (IDEA-002, RES-002, DEC-003 to DEC-019, STORY-001).
- Destination: the workspace. Next action: Sam Rivera approves the amended PRD again, `amend-approved-artifact`, Amber.
- Plan: about 100 numbers, 128 labelled claims (70 `[E]`), 22 linked ids and 15 source paths; passes run in sequence by section (no sub-agents in this client), passes 5 to 7 over the whole file.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Problem, users, goals and success metrics, scope, non-scope, rules, open questions present; links IDEA-002 and DEC-002 |
| Definition of done | fail | Finding 1: the tentative closures row reads data no rule lets the product keep. Rule 1's test misses descriptions (finding 4). Other items met |
| Numbers | pass | about 100 traced, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 7, L2 16, L3 42, L4 0, L5 2, L6 3 (segments, PER-009 and calibration files, each cited for what it says about itself); unsupported 0 |
| Labels | pass | evidence share stated 0.55, recomputed 70 of 128 = 0.547, 0.55; one minor (finding 5) |
| Contract | pass | baseline, trade-off, confidence 0.4 and check date 2027-06-30 present; 0.4 is not above any part (Q7, Q8, Q10 at 0.4) |
| Frontmatter | pass | two minors (findings 3 and 6) |
| Links | pass | every id and source path resolves |
| Voice | pass | no em dashes, no banned words, sentence case headings |
| Destination | fail | Finding 2: the change log does not quote Sam Rivera's yes to either change made to an approved PRD |

## Findings
1. Major. Definition of done (goals and success metrics against rules). Goals, last row, "Closures from tentative times that never firmed up, as a share of all closures among pilot guides", source "feed records by guide, with each tentative time's later status". No rule or scope line lets Waypoint keep that later status. Evidence: Rule 1 and the Scope line keep "the start and end of each busy time ... whether the feed marks it tentative, and nothing else", so no event identifier is kept and a tentative time can be followed from read to read only by matching start and end. No rule keeps a busy time, or a record of the departure it closed, once the time leaves the feed: Scope says the departure "opens again at the next read" and says nothing kept. A tentative time that "never firmed up" is the one that is dropped from the feed, so it is the case with no data. Rules 7, 11 and 12 also delete every busy time held from a removed, departed or untied feed, so closures from those feeds drop out, though the headline row counts "every pilot guide ... whether or not their feed is still read". The flag gives the numerator's first half (tentative at closure) and not its second (never firmed up). DEC-008's check date and D7's "above one in ten, rule 2 is looked at again" read this row. Fix: either add a rule (shown to Sam Rivera before and after, as another change to an approved PRD) that keeps, for each closure a busy time makes, the closure, whether the time was marked tentative, and whether at its end the time was still in the feed and still tentative, with what happens on rules 7, 11 and 12, and add it to the register row and Q2; or restate the row as what Rule 1 keeps today, and name the matching by start and end as an `[A]`.
2. Major. Destination (record of an Amber change). Change log, RUN-2026-12-20-11 line. Sam Rivera's answers for the two changes are not quoted. The only quote, "I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended.", is the reversal of the STORY-001 OQ3 ruling, which asks for the Rule 1 change. The yes to the new Rule 1 text and the yes to the Scope line are paraphrased: "said yes to the new Rule 1 text, and then to the Scope line as drafted". Evidence: the line itself. Both are changes to a PRD Sam Rivera approved (`amend-approved-artifact`, Amber in `factory/reversibility.yaml`), and the Scope line change is not in the quoted answer at all. Fix: quote each answer word for word, as "Sam Rivera answered: ...", one for the Rule 1 text and one for the Scope line.
3. Minor. Frontmatter. `light: green`. The last action changed an approved PRD, which is `amend-approved-artifact`, Amber. Evidence: `factory/reversibility.yaml`; the change log calls PRD-001 "an approved PRD that changes". Fix: set `light: amber` until the caller copies this grade's light.
4. Minor. Definition of done (rules testable). Rule 1, its test: "A tester who connects a feed with titled events, locations and attendees finds none of them". Descriptions are missing, though Scope and Non-scope drop "titles, descriptions, locations and attendees". Fix: add descriptions to the tester's feed and the "none of them" check.
5. Minor. Labels. Goals, the week-six feed row "calendar sync is not built, so nobody can connect today [E: context/glossary.md]" and the tentative row "calendar sync is not built, so no feed has been read [E: context/glossary.md]". The glossary says only "Not built"; the "so ..." part is inference under an `[E]`, unlike the working-days row, which splits it off as `[I]`. Fix: split each, as the working-days row does.
6. Minor. Frontmatter. `station: grill`, but this run worked the PRD at station prd, and `station` is the station that last worked it. The change log line names the status and graded changes and not the station. Fix: set `station: prd`, or say in the change log line why it stays at grill.

Checked and consistent with the new Rule 1: What this PRD decides, Why line 4, Scope (every line), Non-scope, Rules 2 to 13, who may change it, Risks and its register row (which blocks on rule 1), Q2, D7, and the Goals rows other than the one in finding 1. Every other measure reads data a rule or dependency keeps: booking data by guide, the funnel export, support's record of where the other sale was made (DEC-002-C9), feed read status (Scope, show the read's state), and office timing (rule 10, D5).

## Unverifiable
- Change log, RUN-2026-12-20-11 line: the reversal quote sits only in run files the grader may not read, so I cannot check it word for word or which run it came from.
- What this PRD decides: Sam Rivera's three answers, `[E: Sam Rivera, 2026-12-20]`, recorded in earlier run files the grader may not read. The D8 answer was checked word for word in `factory/runs/RUN-2026-12-20-6/grill-transcript.md`.

## Assumptions to state
- The tentative mark is part of "busy and free times" under DEC-002-C1 and the strategy's calendar data rule. Neither names it, and Why line 4 says "the legal question is about busy times alone".
- All three feed sources in the cause review mark tentative times in a form the read can use. The grill record holds this as an `[A]`; the PRD does not state it, and the Build stage kill signal does not test it.
- A tentative time that firms up keeps the same start and end, since Rule 1 keeps no identifier to follow it by.
- The data protection adviser's review (Q2, the register row) covers the tentative mark as well as start and end.

## Contract
- Baseline: about 100 numbers (about 100 traced, 0 wrong, 0 untraced); 128 claims (70 evidence: L1 7, L2 16, L3 42, L5 2, L6 3; 53 inference, 5 assumption; 0 unsupported); 8 of 10 rubric rows pass.
- Trade-off: the cheapest fix is quoting Sam Rivera's two answers and recasting the tentative row to what Rule 1 keeps; keeping the row as written needs Rule 1 widened again, one more Amber change for Sam Rivera and more for the adviser to answer under Q2.
- Confidence: medium. Finding 2 is high: the line is in front of me. Finding 1 rests on reading Rule 1's "nothing else" as ruling out an event identifier and a record of a time after it leaves the feed; a rule or scope line that keeps either would withdraw it.
- Check date: 2026-12-21, the re-grade of PRD-001 after the doer's fix.

GRADE: fail LIGHT: red
