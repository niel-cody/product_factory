# The grader file

Every grade is one file, `factory/runs/<run>/grader.md`. The chief and the runner parse its last line, so the layout is fixed. Its id is the run's id with `-grade` on the end, because the run's `input.md` already holds the run id. Its `updated` is the day the grade was made, which is normally the run's day.

The grader reads the four inputs only. A test-result file in another run folder counts as a source when the output cites it, and the skill's own templates (`skills/<skill>/references/*template*`) may be read to check the output conforms. It never reads `input.md`, `outputs.md` or `audit.md` from any run folder.

## Layout

```markdown
---
id: RUN-2026-12-20-1-grade
type: run
title: Grade for <artifact id> at station <station id>   # at most 65 characters: with several artifacts, name the first and "and n more"
status: draft
station: <station id>
owner: <the workspace owner from .factory/config.yaml>
links: [<artifact id>]
sources: [<the output path>, <each source read>]
updated: <YYYY-MM-DD>
graded: none
light: green
---

# Grade for <artifact id> at station <station id>

## Inputs
- Output: <path, or "pasted text", or "screenshot">
- Done when: "<the station's done_when, quoted>"
- Definition of done: skills/<skill>/SKILL.md
- Sources read: <list>
- Destination: <the next action and its class, or where the document is going>
- Plan: <n> numbers, <n> claims, <n> links; passes run in sequence | split by section into <n> sub-agents

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass or fail | one line per clause that failed |
| Definition of done | pass or fail | |
| Numbers | pass or fail | <traced> traced, <wrong> wrong, <untraced> untraced |
| Claims | pass or fail | by level: L1 <n>, L2 <n>, L3 <n>, L4 <n>, L5 <n>, L6 <n>; unsupported <n> |
| Labels | pass or fail | evidence share stated <x>, recomputed <y> |
| Contract | pass or fail | |
| Frontmatter | pass or fail | |
| Links | pass or fail | |
| Voice | pass or fail | |
| Destination | pass or fail | |

## Findings
1. <Blocker | Major | Minor>. <Check>. <Where>. <What is wrong>. Evidence: <source and what it says>. Fix: <the fix>.

## Unverifiable
- <where>: <what could not be checked and why>

## Assumptions to state
- <assumption>

## Contract
- Baseline: <the counts line>
- Trade-off: <on a fail, the cheapest fix and its cost; on a pass, "none needed">
- Confidence: <high | medium | low>, <what would change it>
- Check date: <YYYY-MM-DD>, <what is read on that date>

GRADE: <pass | fail> LIGHT: <green | amber | red>
```

Findings are ordered by consequence: blockers first, then the headline and summary, then the body.

## The standalone verdict

When a person asks for a check outside a run, give the same file and add one line above the findings that they can act on:

| Grade | Findings | Verdict |
|---|---|---|
| pass | none | **Send** |
| pass | minors only | **Send after fixes**: each fix takes minutes |
| fail | any | **Hold**: name the one fix that matters most |

## The track record row

One row in `record/track-record.md` for each grade. The grader appends its own row, placed in date order after the last row dated on or before the grade:

| Date | Skill | Artifact | Call | Confidence | Check date | Outcome | Note |
|---|---|---|---|---|---|---|---|
| 2026-12-20 | verify-before-send | IDEA-002 | fail at signal: one wrong figure | high | 2026-12-21 | open | RUN-2026-12-20-1 |

`check-factory` fills the outcome later: `held` if the grade stood, `missed` if something it passed turned out wrong, `reversed` if a person overruled it.

## Worked example (illustration)

An idea at station signal in the Waypoint workspace states: "Guides lose bookings to double-booking: all 6 interviewed guides said so [E: signals/2026-11-18-guide-interviews.md]." The interview notes record 6 guides, of whom 5 describe a double-booking or a closed departure sold; Callum had near misses only. The idea's frontmatter says `evidence: 0.80`; its body holds four `[E]`, one `[I]` and one `[A]`.

```markdown
## Findings
1. Major. Numbers. Problem, line 1. "all 6" is wrong. Evidence: the patterns table
   in the interview notes gives 5 of 6; Callum had none. Fix: change to 5 of 6 (83%).
2. Major. Labels. Frontmatter. Evidence share stated 0.80, recomputed 4 of 6 = 0.67.
   Fix: set evidence to 0.67.
3. Minor. Voice. Hypothesis. "Calendar Sync" in title case mid-sentence. Fix: "calendar sync".

## Contract
- Baseline: 2 numbers (1 traced, 1 wrong, 0 untraced); 6 claims (4 at level 3,
  1 inference, 1 assumption, 0 unsupported); 8 of 10 rubric rows pass.
- Trade-off: the corrected figure softens the headline from "every guide" to "five of six".
- Confidence: high. Both figures come from one file I read in full.
- Check date: 2026-12-21, the re-grade after the doer's fix.

GRADE: fail LIGHT: red
```

The grader did not soften the headline or rewrite the problem. It named the figure, the source and the fix, and left the change to the doer.
