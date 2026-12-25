# The verdict file and the bug file

`scripts/check-verdict.mjs` reads these tables, so keep the headings, the columns and the words in code style as they are.

## The verdict file: `tests/REL-n-verdict.md`

```markdown
---
id: REL-001-verdict
type: release
title: Verdict for <release>
status: draft
station: verify
owner: <a person>
links: [STORY-026, STORY-027, PRD-002]
sources: [tests/STORY-026-basis.md, tests/STORY-026-results.md, tests/STORY-027-basis.md, tests/STORY-027-results.md]
updated: YYYY-MM-DD
graded: none
light: green
---

# Verdict for <release>

Verdict: Red
Build: <version>, YYYY-MM-DD
Why: <one sentence: what stops it, or what is still unknown>
Release decision: <none yet, or DEC-n>

## Rows
| Row | Harm | Result | Build | Evidence | Looked at by | Finding |
|---|---|---|---|---|---|---|

## Findings
| Id | What was seen | Oracle | Sort | From | Severity | Seen | Blocks | State | Goes to |
|---|---|---|---|---|---|---|---|---|---|

## Questions
### F03: <the question>
Options: A ...; B ... Recommendation: ... Owner and date: ...

## Known faults accepted
| Finding | The owner's words | Name | Date |
|---|---|---|---|

## Builds tested
| Build | Date | Verdict | What changed |
|---|---|---|---|

## Contract
Baseline, trade-off, confidence, check date: one line each.
```

`links` takes graded artifacts only, so ungraded reviews go in `sources`, and bugs in the Findings table.

### Rows

- **Row**: the story and scenario, `STORY-026 S07`. One line for every live row in the basis. A row the tester split keeps its letter: `STORY-026 S07a`.
- **Harm**: `money`, `permission`, `safety`, `personal data` or `none`, from the row's marks in the basis (`leaves` becomes `personal data`). Add one the basis missed.
- **Result**: `pass`, `fail`, `blocked` or `not run`.
- **Build**: the version this result came from, written as it is on the `Build:` line.
- **Evidence**: what shows it: the value the tester saw, a screenshot path, a before and after value. For `blocked` and `not run`, the reason.
- **Looked at by**: the person who looked at the evidence. Needed for a pass on any row with harm.
- **Finding**: the finding id, for every `fail`, for a row a finding blocks, and for the row that proves a bug is fixed.

### Findings

- **Id**: F01 and on, never reused. Every tester's file starts from F01 or A01 too, so end What was seen with the file and its id: `(STORY-027-results F01)`, `(REV-005 A03)`. A merged finding names them all.
- **Oracle**: the file or id and the rule. `none`, or both sides when two disagree, for a question.
- **Sort**: `bug`, `improvement`, `question`, `idea` or `scenario`.
- **From**, **Severity**, **Seen** and **Blocks**: from the [sorting rules](sorting-rules.md). Needed for a bug; a dash otherwise. Blocks is `B1` to `B4`, or `no`.
- **State**: `open`, `unconfirmed`, `fixed`, `accepted` or `closed`. A question that is answered is `closed`.
- **Goes to**: `BUG-001`, a skill, or the owner's name.

On a retest, update the rows and states in place, and add a line to Builds tested so the earlier verdict is kept.

## The bug file: `tests/bugs/BUG-n-<slug>.md`

The number runs on across the workspace.

```markdown
---
id: BUG-001
type: bug
title: Support agent can remove a guide's calendar
status: draft
station: verify
owner: <a person>
links: [STORY-026]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: YYYY-MM-DD
graded: none
light: green
---

# BUG-001: Support agent can remove a guide's calendar

State: open. Severity: high. Blocks: B2. From: code. Seen: 3 of 3 tries, build <version>.

**Start from:** a guide with one connected calendar; signed in as a support agent.
**Do:** 1. Open the guide's calendar page. 2. Choose Remove.
**Should happen:** "Only the guide can connect or remove this calendar." (PRD-002, Who may change it)
**What happens:** the calendar is removed. Connected calendars: 0 (was 1).
**Who it hurts:** the guide's closed dates go back on sale without them knowing.
**Evidence:** <path>
**Rows:** fails STORY-026 S07; blocks S08.
**Closes when:** S07 passes on a new build.
**Closed by:** left out until it closes: the build, the date, who retested it and a link to what they saw.
```

The title says what goes wrong and for whom. Leave out the cause unless someone has read the code, because a wrong guess sends the engineer to the wrong place. Take names, emails and other personal data out of the evidence before it goes in.
