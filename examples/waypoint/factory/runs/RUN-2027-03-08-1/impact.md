---
id: RUN-2027-03-08-1-impact
type: run
title: Impact of DEC-058
status: draft
station: prd
owner: Sam Rivera
links: [DEC-058, PRD-001, PRD-002]
sources: [decisions/DEC-058-release-1-is-solo-guides-only.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-03-09
graded: none
light: amber
---

# Impact of DEC-058

DEC-058 puts solo guides first and replaces PRD-001 with PRD-002.

## How the search ran

Searched every Markdown file outside `factory/runs/` for `DEC-058`, `PRD-001`, `RISK-001`, `MOD-001` and `STORY-0`. Change log lines and the track record's grade rows are left out, because they record what was true on the day.

## The list

| # | File | Says now | Should say | Class | State |
|---|---|---|---|---|---|
| 1 | `prds/PRD-001-guide-calendar-sync.md` | status approved | superseded, linked to PRD-002 and DEC-058, with a note under the title | amend-approved-artifact | made on Sam Rivera's yes, change 1 |
| 2 | `prds/RISK-001-guide-calendar-sync.md` | status draft | superseded, linked to RISK-002 | write-workspace-draft | made, change 2 |
| 3 | `models/MOD-001-departure-availability.md` | status draft | superseded, linked to PRD-002 | write-workspace-draft | made, change 2. MOD-002 joins its links once it exists. Owner: Sam Rivera |
| 4 | `stories/`, STORY-001 to STORY-025 | STORY-008 approved, the rest draft or in review | superseded, linked to PRD-002 | amend-approved-artifact for STORY-008 | made on Sam Rivera's yes, changes 1 and 2 |
| 5 | `record/track-record.md`, PRD-001's write-prd row | outcome open | outcome superseded, with the lesson | write-workspace-draft | made |
| 6 | `ideas/IDEA-002` and `decisions/DEC-009`, `links` | no DEC-058 | DEC-058 added | write-workspace-draft | made |
| 7 | `decisions/`, DEC-003 to DEC-057 | held | unchanged: PRD-002 names the ones release 1 keeps, and the rest wait for the second release | none | no change |
| 8 | `context/glossary.md`, the Clash row | the meaning PRD-001's rule 4 gives | unchanged: PRD-002 uses the same meaning | none | no change |
| 9 | `prds/PRD-001-grill.md` | status draft | superseded, linked to PRD-002 and DEC-058 | write-workspace-draft | made on Sam Rivera's yes, change 3 |
| 10 | `decisions/DEC-002-guide-calendar-sync-verdict.md`, `links` | approved, no DEC-058 | DEC-058 added, with a change log line | amend-approved-artifact | made on Sam Rivera's yes, change 4 |
| 11 | `record/track-record.md`, 39 open calls on RISK-001, MOD-001 and PRD-001's stories, made by risk-register, domain-model and prd-to-stories | outcome open | outcome superseded, naming DEC-058 | write-workspace-draft | made |
| 12 | `record/track-record.md`, open rows of grill-me and verify-before-send on the same ids | outcome open | unchanged: a grill's answer is a held decision (row 7), and a grade is read on its own date | none | no change |
| 13 | `TOUR.md` | opens PRD-001 and its grill | opens PRD-002 and its grill | write-workspace-draft | waits for the new grill and stories. Owner: Sam Rivera |
