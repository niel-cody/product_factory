---
id: RUN-2027-03-08-1-grade-3
type: run
title: Third grade for PRD-002 and 4 more at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-002, RISK-002, DEC-058]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-058-release-1-is-solo-guides-only.md, factory/runs/RUN-2027-03-08-1/impact.md, factory/runs/RUN-2027-03-08-1/pending-changes.md, factory/runs/RUN-2027-03-08-1/grader-2.md, ideas/IDEA-002-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-009-pilot-starts-by-12-may.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, signals/2027-02-25-data-protection-adviser-note.md, record/track-record.md]
updated: 2027-03-09
graded: none
light: green
---

# Third grade for PRD-002, RISK-002, DEC-058 and its impact files at station prd

| Output | Grade |
|---|---|
| PRD-002 | pass |
| RISK-002 | pass |
| DEC-058, with `impact.md` and `pending-changes.md` | pass, two minors |

## Inputs
- Output: `prds/PRD-002-calendar-sync-for-solo-guides.md`, `prds/RISK-002-calendar-sync-for-solo-guides.md`, `decisions/DEC-058-release-1-is-solo-guides-only.md`, and `impact.md` and `pending-changes.md` in this run folder
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: skills/write-prd/SKILL.md, with the Why's rule as changed since the second grade; skills/risk-register/SKILL.md; skills/decision-log/SKILL.md
- Sources read: those in the frontmatter, and the signals read for the first grade (unchanged since)
- Destination: `grill-me` in PRD mode, a workspace draft (`write-workspace-draft`, Green)
- Plan: the five findings of `grader-2.md`, the three outputs top to bottom, all 62 labels, and the edits to five linked files; passes run in sequence

## The second grade's findings
| # | Finding | Now |
|---|---|---|
| 1 | The connect screen did not tell guides of the tentative count, or when the counts are deleted | Closed: both are in the screen words, and match rule 23 and the adviser's note |
| 2 | The impact list left out PRD-001's grill record and 50 open calls | Closed: rows 9, 11 and 12. 39 calls read superseded and name DEC-058, with call, confidence and check date unchanged; the other 11 are grill-me's and stay open, with the reason given |
| 3 | The Why's opening paragraph lost its answer | Closed by the rule's new text: the governing thought stands once, in bold |
| 4 | No links back to DEC-058 | Closed: IDEA-002, DEC-002 and DEC-009 link it; DEC-002's edit matches the one shown to Sam Rivera |
| 5 | RISK-001's note differed from the words shown | Closed: it now uses them |

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Every clause met |
| Definition of done | pass | All three skills' items met |
| Numbers | pass | No figure changed; 0 wrong, 0 untraced |
| Claims | pass | by level: L1 7, L2 3, L3 24, L4 4, L5 1, L6 0; 21 inference, 2 assumption; unsupported 0 |
| Labels | pass | Evidence share stated 0.71, 0.54 and 0.50; recomputed 0.71, 0.54 and 0.50 |
| Contract | pass | |
| Frontmatter | pass | One minor (finding 2) |
| Links | pass | |
| Voice | pass | |
| Destination | pass | Nothing Amber or Red is set to run alone. RISK-002's R1 to R3 wait for Sam Rivera |

Size: PRD-002 is 2,481 words of 2,500. RISK-002 is 685 words of 1,200. `check-impact.mjs` reads clean.

PRD-002 now points to DEC-058 in place of Sam Rivera's quote. That is right: the quote has one home, in the decision file.

## Findings
1. Minor. Definition of done. IDEA-002. DEC-058 was added to `links` with no change log line; the newest line names PRD-002 only. DEC-009 and DEC-002 each gained one. Fix: add "DEC-058 added to `links`" to the change log.
2. Minor. Frontmatter. `impact.md` and `pending-changes.md` read `updated: 2027-03-08`, but the second records Sam Rivera's answer of 2027-03-09 and the first lists the changes it allowed. Fix: set both to 2027-03-09.

## Unverifiable
- Sam Rivera's two answers in `pending-changes.md` are their own record; no other readable file holds them.

## Assumptions to state
- A winter baseline (30 November to 21 February) is a fair measure for a pilot in May and June.
- All 50 invited guides accept and connect.

## Contract
- Baseline: 0 figures wrong or untraced; 62 labelled claims (39 evidence, 21 inference, 2 assumption); 10 of 10 rubric rows pass; 5 of 5 earlier findings closed.
- Trade-off: none needed.
- Confidence: high. The three outputs were read top to bottom, and every changed line against its source.
- Check date: 2027-04-08, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green
