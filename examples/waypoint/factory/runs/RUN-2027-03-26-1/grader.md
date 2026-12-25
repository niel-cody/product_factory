---
id: RUN-2027-03-26-1-grade
type: run
title: Grade for REL-001-build at station build
status: draft
station: build
owner: Sam Rivera
links: [REL-001-build, PRD-002, MOD-002, DES-001, DEC-063]
sources: [stories/REL-001-build-brief.md, prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, context/glossary.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-26-1/sam-answers.md, factory/runs/RUN-2027-03-26-1/bar.json, signals/2027-03-22-engineering-price-after-design-review.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, tests/STORY-026-basis.md, tests/STORY-027-basis.md, tests/STORY-028-basis.md, tests/STORY-029-basis.md, tests/STORY-030-basis.md, tests/STORY-031-basis.md]
updated: 2027-03-26
graded: none
light: green
---

# Grade for REL-001-build at station build

## Inputs

- Output: `stories/REL-001-build-brief.md`
- Done when: "each story links to the PR or build that delivers it, with build notes". This falls due after the build. The brief is graded on steps 1 to 4 of the skill.
- Definition of done: `skills/stories-to-build/SKILL.md`, the items due before the hand-over, and its brief template
- Sources read: the brief's sources, `bar.json`, both files of Sam Rivera's answers, and the 22 March engineering price
- Destination: a coding agent writes code from it, class `write-external-tool` (Amber)
- Plan: 25 numbers, the not-building list, the stand-ins, the order and every source path; passes run in sequence

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | not due | No build exists to link to yet |
| Definition of done | pass | `bar.mjs brief` prints ok at 487 words; `bar.mjs check` finds no change; every story is in order. Later items are not due |
| Template | fail | No branch name (finding 1); one stand-in missing (finding 5) |
| Numbers | fail | 23 traced, 1 wrong (29 March), 1 a build choice (Node 22) |
| Claims | fail | The not-building list and the words match their sources. The settled line does not match its source (findings 2 to 4) |
| Labels | pass | Not a claim type; no evidence share is needed |
| Contract | not due | The call is made at the hand-off, step 9 |
| Frontmatter | fail | One cited file is missing from `sources` (finding 6) |
| Links | pass | Every id and listed source exists |
| Voice | pass | No em dash, banned word or title case |
| Destination | pass | "Nothing leaves the machine"; the build still needs a person's yes |

## Findings

1. Major. Template. "Where the code goes". The branch has no name, only "never on the main branch". Evidence: the template asks for "Repo or folder, branch", and Sam Rivera's yes was for `calendar-sync-r1` (`sam-answers.md`, The hand-over). Fix: name `calendar-sync-r1`.
2. Major. Numbers. "Settled before code". "from 29 March" is not in the file it cites. Evidence: PRD-002 Order 1 says "Build, starting on 22 March with the read". STORY-026-basis has a check date of 2027-04-21, 30 days after the read's build began, which is also 22 March. Fix: remove the date, or have Sam Rivera confirm the new start and cite it.
3. Minor. Claims. "Settled before code". "Screens start on 5 April, once five guides have tried the prototype" leaves out the test. Evidence: PRD-002's Value stage stops the build if "Fewer than three of five connect without help". The date is in the 22 March engineering price, not in the file cited. Fix: "Screens wait for Sam Rivera's yes, and not before 5 April: three of five guides must connect without help."
4. Minor. Claims. "Settled before code". Ellis Marr's request is left out. Evidence: `sam-answers.md`: "I want S17 in STORY-026 run first". Fix: add "Run STORY-026 S17 first."
5. Minor. Template. "Stand-ins". Adding a second guide is missing. Evidence: STORY-031 says not to touch "Adding a guide with no calendar connected", so it is a part that must already exist. Its S08 to S11 need it. Fix: add it to the list of trips, bookings and holds.
6. Minor. Frontmatter. `sources` leaves out `factory/runs/RUN-2027-03-26-1/sam-answers.md`, which the body cites. Evidence: the template says `sources` "names every file the brief points to". Fix: add it.

## Unverifiable

- None.

## Assumptions to state

- Sam Rivera's yes still covers the brief once these lines change. Show them the changed lines.

## Contract

- Baseline: 25 numbers (23 traced, 1 wrong, 1 a choice). All 93 live scenarios, 42 criteria and 0 held rows match `bar.json`. Both `bar.mjs` checks print ok.
- Trade-off: six short edits. The brief has 13 words to spare, so a few words must be cut from the stand-ins or the screens line.
- Confidence: high. Every source was opened; a recorded start of 29 March would close finding 2.
- Check date: 2027-03-27, the regrade after the fixes.

GRADE: fail LIGHT: red

# Regrade, 2027-03-26

Read again: the whole brief, against the same sources. The next action is still `write-external-tool` (Amber).

| Finding | Result | Evidence |
|---|---|---|
| 1. Branch name | closed | "on branch `calendar-sync-r1`, never main", as in `sam-answers.md` |
| 2. 29 March | closed | The date is gone. "Build the reading first" matches Sam Rivera's answer |
| 3. Screens gate | closed | "three of five guides connect the prototype without help, and Sam says yes" matches PRD-002's Value stage |
| 4. S17 first | closed | "Run STORY-026 S17 first (Ellis Marr)" |
| 5. Second guide | closed | Listed in the stand-ins |
| 6. Sources | closed | `sam-answers.md` is listed, and exists |

New findings: none. The order table, the not-building list and the bar are unchanged.

## Contract for the regrade

- Baseline: 24 numbers (23 traced, 0 wrong, 1 a choice, Node 22). `bar.mjs brief` prints ok at 496 words; `bar.mjs check` finds no change.
- Trade-off: none needed.
- Confidence: high. A builder who has to ask where something goes would lower it.
- Check date: 2027-04-25, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: amber
