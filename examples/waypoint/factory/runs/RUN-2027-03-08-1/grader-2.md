---
id: RUN-2027-03-08-1-grade-2
type: run
title: Second grade for PRD-002 and 4 more at station prd
status: draft
station: prd
owner: Sam Rivera
links: [PRD-002, RISK-002, DEC-058]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-058-release-1-is-solo-guides-only.md, factory/runs/RUN-2027-03-08-1/impact.md, factory/runs/RUN-2027-03-08-1/pending-changes.md, factory/runs/RUN-2027-03-08-1/grader.md, ideas/IDEA-002-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-009-pilot-starts-by-12-may.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, record/track-record.md]
updated: 2027-03-09
graded: none
light: red
---

# Second grade for PRD-002, RISK-002, DEC-058 and its impact files at station prd

## Inputs
- Output: `prds/PRD-002-calendar-sync-for-solo-guides.md`, `prds/RISK-002-calendar-sync-for-solo-guides.md`, `decisions/DEC-058-release-1-is-solo-guides-only.md`, and `impact.md` and `pending-changes.md` in this run folder
- Done when: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- Definition of done: skills/write-prd/SKILL.md, skills/risk-register/SKILL.md, skills/decision-log/SKILL.md
- Sources read: those in the frontmatter, the signals read for the first grade (unchanged since), and the edits made to STORY-001 to STORY-025
- Destination: `grill-me` in PRD mode, a workspace draft (`write-workspace-draft`, Green)
- Plan: the eight findings of `grader.md`, every changed line, all 63 labels, and the 28 superseded files against the edits shown; passes run in sequence

## The first grade's findings
| # | Finding | Now |
|---|---|---|
| 1 | DEC-008's tentative count dropped | Count added in rule 23, but the fix opened finding 1 below |
| 2 | DEC-058's confidence | Closed: 0.4 in the file and the track record, with DEC-009 named |
| 3 | No track-record row for DEC-058 | Closed |
| 4 | No impact list | Written, and PRD-001 superseded on Sam Rivera's yes; the list is incomplete, finding 2 below |
| 5 | "The copy now ends in 3.5" | Closed; the edit cut one line too many, finding 3 below |
| 6 | PRD-002's links | Closed |
| 7 | DEC-002-C1 and PRD-002 missing from DEC-058 | Closed; the quote is word for word |
| 8 | RISK-002's order | Closed |

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Every clause met |
| Definition of done | fail | decision-log: the impact list misses citations (finding 2) and links run one way (finding 4) |
| Numbers | pass | No figure changed since the first grade; 0 wrong, 0 untraced |
| Claims | fail | by level: L1 7, L2 3, L3 25, L4 4, L5 1, L6 0; 21 inference, 2 assumption; unsupported 0. The claim that rule 23 follows the adviser no longer holds (finding 1) |
| Labels | pass | Evidence share stated 0.72, 0.54 and 0.50; recomputed 0.72, 0.54 and 0.50 |
| Contract | pass | |
| Frontmatter | pass | |
| Links | pass | |
| Voice | pass | |
| Destination | pass | Nothing Amber or Red is set to run alone |

Size: PRD-002 is 2,493 words of 2,500, with rule 23 the longest at 57 words of 60. RISK-002 is 685 words of 1,200. `check-impact.mjs` reads clean.

The 28 superseded files hold only the edits shown: status, links, date, the note and a change log line. No old text was changed.

## Findings
1. Major. Claims. PRD-002 rules 4 and 23, and the connect screen words. Rule 23 now keeps a second count, of tentative times that never became firm, but the screen still tells the guide only "how many departures your calendar closes". Evidence: the adviser allows such counts "if the guide is told"; rule 4 promises the screen tells the guide what Waypoint keeps and when it is deleted; the PRD says rules 4 to 7, 20 and 23 follow the adviser. The screen also leaves out when the counts are deleted, which the first grade missed. Fix: end the screen words "how many departures your calendar closes, and how many for tentative times, and delete both counts by 30 June 2027". Seven words are spare, so cut a few elsewhere.
2. Major. Definition of done. `impact.md`. The list says it searched every Markdown file outside the run folders for `PRD-001`, but it leaves out `prds/PRD-001-grill.md`, which still reads draft, graded pass, with no note, beside a superseded PRD. It also leaves out the 50 open track-record calls on RISK-001, MOD-001 and PRD-001's stories, which `check-factory` would still ask about. Rule: "Every citation is in `impact.md`". Fix: add a row for the grill record and one for those calls, each with its state and owner. Marking the grill record superseded needs its own before and after.
3. Minor. Definition of done. PRD-002, Why. The opening paragraph stops at the problem: its last sentence, the governing thought, was cut with finding 5's fix. Rule, in write-prd's `why-and-validation.md`: "The governing thought and the answer in the opening paragraph are one and the same sentence." Fix: put the sentence back, or fold the paragraph into the bold line.
4. Minor. Definition of done. DEC-058 links IDEA-002, DEC-002 and DEC-009, and none of them links back. Rule: "links both ways". The first grade missed this. Fix: add DEC-058 to IDEA-002 and DEC-009; DEC-002 is approved, so its link is Amber.
5. Minor. Claims. `pending-changes.md`, change 2, and RISK-001's note. The note shown reads "release 1 for solo guides only"; the one applied reads "the register for release 1". Sam Rivera's yes was "as shown". Fix: use the words shown.

## Unverifiable
- Sam Rivera's yes in `pending-changes.md` and the lesson in PRD-001's track-record row are their own records; no other readable file holds them.

## Assumptions to state
- A winter baseline (30 November to 21 February) is a fair measure for a pilot in May and June.
- All 50 invited guides accept and connect.

## Contract
- Baseline: 0 figures wrong or untraced; 63 labelled claims (40 evidence, 21 inference, 2 assumption); 8 of 10 rubric rows pass; 6 of 8 earlier findings closed outright.
- Trade-off: the cheapest fix is one clause on the connect screen and two rows in `impact.md`. The clause costs a few words elsewhere in PRD-002.
- Confidence: high. Every changed line was read against its source.
- Check date: 2027-03-10, the re-grade after the fixes.

GRADE: fail LIGHT: red
