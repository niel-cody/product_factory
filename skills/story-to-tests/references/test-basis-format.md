# The test basis format

The station's output: one file per story, `tests/STORY-n-basis.md`. It holds the basis, what the check found, the gaps with their answers, the scenarios, what is not covered and the hand-off. `build-basis` starts it, `write-scenarios` adds the findings, gaps and scenarios, and `story-to-tests` adds the answers and the hand-off. No other file holds a copy. The examples use Waypoint's STORY-026, cut from PRD-002, and were written for this page: the counts are samples.

## Frontmatter

```yaml
---
id: STORY-026-basis
type: test
title: Test basis for connecting a calendar
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-026, PRD-002]
sources: [stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, context/glossary.md]
updated: 2027-03-29
graded: none
light: green
---
```

As `standards/artifact-frontmatter.md` sets out: the id is the story's id with `-basis`, the owner is the story owner, and `sources` lists every file the basis quotes. A test basis makes no claims of its own, so it has no `evidence` field. It stays `draft` until a person approves it.

## The parts, in order

Keep the whole file to 2,000 words and 16 live scenarios, aiming for 10 to 14, so a tester and a coding agent both read all of it. `scripts/check-size.mjs` counts both.

| # | Heading | What goes in |
|---|---|---|
| 1 | Title and status lines | The title, then three lines: `Verdict: Amber (not run)`; `Run: RUN-<date>-<n>, cycles: 1 of 2`; `Check: fresh sub-agent` (or `fresh session, not independent`) |
| 2 | Sources and versions | A table: source, version (the file's last commit; or `updated <date>, uncommitted` from its frontmatter, where it has uncommitted edits or is not in git), read or not read and why |
| 3 | Basis | The claims, one line each, in the shape `build-basis` sets out in its [basis format](../../build-basis/references/basis-format.md); then its conflicts, silences, rules in reach and story parts missing |
| 4 | Check findings | Each T, M, U and W item from the last check report, and what settled it: the claim id it changed, or `open, see Hand-off`. Not checked items with who checks them |
| 5 | Gaps | One row per gap (below) |
| 6 | Scenarios | The table `write-scenarios` sets out in its [scenario format](../../write-scenarios/references/scenario-format.md) |
| 7 | Not covered | Each thing a reader might expect tested here that is not, with why: handed off to another story by id, covered by another test file's scenario id, out of scope in the story, or a new requirement |
| 8 | Hand-off | Below |

## Gaps

| Id | Lens | Criterion | Kind | What is open | Proposed criterion or question | Consequence | Answer or hold |
|---|---|---|---|---|---|---|---|
| G01 | Refusals | AC3 | Decision needed | No words when the link opens a file that is not a calendar | What does the refusal say then? | not high: nothing is saved either way | Held: Sam Rivera by 2027-04-02; holds S07 |

- Ids carry over from the check report, so every later step cites the same G01.
- **Lens** is one of the five gap lens names: refusals, edges, who and where, states and timing, knock-on effects. Untestable wording and arithmetic with no example take `Wording` and `Arithmetic`.
- **Kind** is one of: criterion gap, decision needed, new requirement, story not well formed.
- **Consequence** is high or not, with the reason in a few words. Money, permissions and what leaves the product are high.
- **Answer or hold** is never blank. This is how "every gap is answered" is met:
  - the owner's answer, quoted word for word with their name and date, and the claim or row ids it settled; or
  - `Held:` with the owner, the date it is due and every scenario row it holds, each of which reads `Ask owner: ...`; or
  - for a new requirement, where it went (a later story or PRD) and that the owner was told, on what date.

A gap the story already holds as an open question cites it (`held as STORY-n OQ2`) and takes the question's owner and date, so the two can never disagree.

## Hand-off

Fixed headings, short lines, pointers rather than copies:

```markdown
## Hand-off

### Claims checked and open items
37 claims; clean on the second check. Open: none.

### Gaps
3 gaps: 0 answered; 3 held (G01 and G03 until 2027-04-02; G02, a new row for the approved STORY-026, through prd-to-stories).

### For the owner
Proposed rows: G02, for AC5. Questions: G01 and G03.

### Scenarios
16 scenarios: 13 with real values today, 3 held (S07, S15, S16).

### Not covered
5 lines, each with its home: see Not covered.

### What was written
tests/STORY-026-basis.md; factory/runs/RUN-<date>-<n>/: check-STORY-026-1.md, check-STORY-026-2.md. Nothing outside the workspace.

### Contract
Baseline: 8 criteria and 12 example rows; ...
Trade-off: ...
Confidence: ...
Check date: ...
```

The contract lines follow the skill's Output contract. Counts here are counted from the parts above, never typed from memory, because a hand-off that disagrees with its own table misleads the one reader who reads only the hand-off.

## A small worked example

STORY-026 AC3 says that when Waypoint cannot read a link, it "refuses it at once, says why and saves nothing". The basis splits it into separate claims, because a test can pass one and fail another. The check finds words for two refusals, a web page and a link that opens nothing, and none for a file that is not a calendar (G01). The story does not hold that question, so it goes to the owner. `write-scenarios` writes S05 for nothing saved (calendars connected before: 0, after: 0), which can run today, and S07 for the missing words, held with `Ask owner: what does the refusal say when the link opens a file that is not a calendar? (G01)`.
