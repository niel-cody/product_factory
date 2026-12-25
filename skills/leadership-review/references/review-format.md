# The review

The shape of every leadership review: `REV-n-<slug>.md` in the subject's folder (beside a PRD in `prds/`, beside an idea in `ideas/`). The sections follow one order, so a reader who has seen one review can find their way round any other. Drop a section only when it has nothing to say, and never move one.

## Frontmatter

```yaml
---
id: REV-001
type: review
title: Leadership review of the guide calendar sync pilot
status: in-review           # only the owner sets approved
station: prd                # the station of the subject, or none when the subject is not on the line
owner: Sam Rivera           # the subject's owner, a person
links: [PRD-001, DEC-002]   # the subject and the decisions it touches
sources: [prds/PRD-001-guide-calendar-sync.md]
evidence: 0.40              # [E] labels over all labels in the body, counted
updated: 2026-12-20
graded: none
light: green
---
```

## Sections

### 1. `## Convened`

The question in one sentence, who decides, and how the seats ran: sub-agents, headless calls, or one after another. In the last case, write "The seats did not run independently" and why. Then the roster:

| Seat | Kind | File | Mark | Why seated |
|---|---|---|---|---|
| Finance | core | link to the seat file | context thin, or blank | the line of the subject that puts it on finance's ground |

A workspace override is linked to the workspace file, so a reader knows which version sat.

### 2. `## Left out and why`

One line per seat not seated, with the reason, each labelled. Then any seat the question needed that has no file, as "not in the room".

### 3. `## Verdict table`

| Seat | Judgement | In one line | Confidence | Evidence type |
|---|---|---|---|---|
| Finance (context thin) | pass with changes | The pilot is cheap; the case for the full build has no cost figure yet (seat returns) | low | mostly assumption |

One row per seat, in roster order. The line is the seat's own call, pointed to "(seat returns)" with no label. Under the table, one subsection per seat, `### <seat>`, with its labelled findings. Keep every seat separate: collapsing them into one paragraph loses the view the review exists for.

### 4. `## Clashes`

| # | Clash | Side A | Side B | Real or cosmetic | Floor | Outcome |
|---|---|---|---|---|---|---|
| 1 | Pilot now, or wait for the adviser | Chief executive: test the bet this half (seat returns) | Legal and risk: no guide's busy times held before the law's answer (seat returns) | real | yes, the law | blocks until the adviser answers; for the owner |

Outcome is one of: **blocks** (a floor), **for the owner** (both sides laid out, the owner decides), **to convene-council** (needs a chair's ruling, with the reason), or **cosmetic, closed**. When every seat agreed, add the strongest case against, from the sources, marked "raised by the review".

### 5. `## Ranked changes`

| Rank | Id | Change | Where (artifact and section) | Asked by | Blocks | Owner |
|---|---|---|---|---|---|---|
| 1 | REV-001-C1 | Name the cost of the read per guide per month | PRD-001, Dependencies | Finance, engineering | the full build, not the pilot | Sam Rivera |

Ids are the review id plus `-C` and a number. Floors rank first. The review never makes these changes; the owner takes each to the skill that owns the artifact.

### 6. `## Summary`

Three to five sentences, answer first. The overall verdict: **proceed**, **proceed with changes** or **stop**. Then the sharpest risk if the owner proceeds as it stands, and the one change that matters most.

| Verdict | When |
|---|---|
| Stop | Any floor blocks, or a majority of core seats fail |
| Proceed with changes | Any seat asks for a required change, and no floor blocks |
| Proceed | Every seat passes with no required change |

### 7. `## Confidence`

The output contract:

| Part | Value |
|---|---|
| Baseline | Where the subject and its headline measure stand today, with the source |
| Trade-off | What proceeding gives up or delays, named |
| Confidence | Band and number, and what evidence would move it |
| Check date | `YYYY-MM-DD`, and exactly what will be read then |

Caps: medium at most when any core seat is context thin or the seats did not run independently; low when two or more core seats are context thin. The review's confidence is never above that of any decision or open question its verdict rests on (`standards/output-contract.md`).

### 8. `## Next step`

What happens now and who does it: the owner's decision, each blocking change and the skill that makes it, any clash handed to convene-council, and the date the verdict is read back.

## The track-record row

| Date | Skill | Artifact | Call | Confidence | Check date | Outcome | Note |
|---|---|---|---|---|---|---|---|
| 2026-12-20 | leadership-review | REV-001 | Stop the PRD-001 pilot until the data protection adviser answers: the law is a floor; then proceed with changes C1 to C4 | 0.4 | 2027-02-26 | open | seats ran as sub-agents; finance context thin |
