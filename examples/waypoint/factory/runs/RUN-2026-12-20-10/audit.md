---
id: RUN-2026-12-20-10-audit
type: run
title: Label audit and self-audit of the PRD-001 stories
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-20-10, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2026-12-20
graded: none
light: green
---

# Label audit and self-audit of the PRD-001 stories

## Problem lines
Each Problem line of STORY-001 to STORY-019 as fixed after the round-2 source checks, with its label and the PRD line it was checked against. Every [E] line restates or quotes a PRD line with its own [E] label and names the section; every [I] line is the story's reasoning.

| Story | Line | Label | Checked against |
|---|---|---|---|
| STORY-001 | 1 | E | Problem, opening line, quoted whole |
| STORY-001 | 2 | E | Problem, What it costs them: one solo guide about 40 minutes a week |
| STORY-002 | 1 | E | Problem, What it costs them: one guide blocks whole weeks, "I'm losing bookings..." |
| STORY-002 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-003 | 1 | E | Problem, How many copy: five of six |
| STORY-003 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-004 | 1 | E | Problem, How often it goes wrong: 656 of 921, about seven in ten |
| STORY-004 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-005 | 1 | E | Problem, opening line, quoted whole |
| STORY-005 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-006 | 1 | E | Problem, How often it goes wrong: 656 of 921, about seven in ten |
| STORY-006 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-007 | 1 | E | Problem, How many copy: five of six |
| STORY-007 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-008 | 1 | E | Non-scope, Places with no feed: 17 of the 100 reviewed began in phone sales not written into any calendar |
| STORY-008 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-009 | 1 | E | Users, PER-002 line, quoted; Problem, What it costs them: one office manager about six hours a week, quoted |
| STORY-009 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-010 | 1 | E | Users, PER-002 line, quoted; Problem, What it costs them: one office manager about six hours a week, quoted |
| STORY-010 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-011 | 1 | E | Users, PER-002 line, quoted; Problem, What it costs them: one office manager about six hours a week, quoted |
| STORY-011 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-012 | 1 | E | Problem, opening line, quoted whole |
| STORY-012 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-013 | 1 | E | Users, roles line: "two or more guides" listing under one account |
| STORY-013 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-014 | 1 | E | Problem, opening line, quoted whole |
| STORY-014 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-015 | 1 | E | Problem, What it costs travellers and Waypoint: 251 of 702 traveller tickets in October, 36%; the review "I've stopped trusting the availability shown in the app." |
| STORY-015 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-016 | 1 | E | Users, PER-002 line, quoted; Problem, What it costs them: one office manager about six hours a week, quoted |
| STORY-016 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-017 | 1 | E | Users, PER-002 line, its first half, quoted |
| STORY-017 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-018 | 1 | E | Users, roles line: "often with an office manager who handles bookings" |
| STORY-018 | 2 | I | the story's reasoning; no figure, so [I] stands |
| STORY-019 | 1 | E | Goals and success metrics, the tentative row's target cell, quoted; D7's Who and when line: above one in ten, rule 2 is looked at again |
| STORY-019 | 2 | I | the story's reasoning; no figure, so [I] stands |

## Lines the self-audit changed, round 1
Each change made after re-reading the story contract against the drafts, before they were saved.

| Story | Part | Change | Why |
|---|---|---|---|
| STORY-002 | Out of scope | Dropped the line handing Rule 2's overlap and length sentences to STORY-001; added Rule 4 to STORY-004 | AC6 tests the length sentence, so the hand-off contradicted the story; Rule 2 is quoted whole in its Constraints |
| STORY-003 | Constraints, Out of scope | Rule 2 quoted with `Home: STORY-002` in place of an Out of scope line; Rule 1 handed to STORY-001 | AC4 and E2 cite Rule 2, so it belongs in Constraints |
| STORY-004 | Out of scope, Links | Dropped the line on support's record of mid-checkout clashes | It is a dependency, not a rule; Out of scope holds rules only |
| STORY-005 | Problem | First line now restates the Problem's opening line | The draft said guides distrust what Waypoint shows; the PRD says that of a traveller |
| STORY-007 | Problem | First line now cites five of six guides; the rest labelled [I] | The draft's [E] line was not in the PRD |
| STORY-008 | Problem | The 17 phone sales line keeps [E]; "a read cannot reach" moved to [I] | The PRD labels that part [I] |
| STORY-009 to STORY-011, STORY-013 | Story | PER-002 named as "the outfitter's booking manager" | The PRD's Users line names it so |
| STORY-012, STORY-014 | Story | "As a guide on an outfitter account (not a panel persona; PRD-001: Who may change it, row 2)" and the row 10 form | PER-001 is the solo guide; no panel persona leads for an outfitter |
| STORY-012 | Story | Dropped "without the office seeing them" from the so-that clause | Row 5 lets the outfitter account see its guides' feeds against its departures |
| STORY-011 | All prose | Cut from 467 to 394 words | Over the 400 limit |
| STORY-013 | Constraints | Row 2 quoted with `Home: STORY-012` | STORY-012 hands row 2's exception to STORY-013 |

## Lines the self-audit changed, round 2
The rework against the first-round source checks is listed in `source-check.md`. These are the further changes made while re-reading the set against the story contract and the homes table.

| Story | Part | Change | Why |
|---|---|---|---|
| STORY-001, STORY-015 | All | The traveller view split out as STORY-015; STORY-001 cut from 543 to 362 words | Over the 400 limit after the fixes |
| STORY-010, STORY-016 | All | The office's clash split out as STORY-016; STORY-010 at 394 words | Over the limit at 412 |
| STORY-011, STORY-017 | All | The untied and broken company feed notices split out as STORY-017; STORY-011 at 352 words | Over the limit at 500 |
| STORY-013, STORY-018 | All | Recording a leaving and the guide's message split out as STORY-018; STORY-013 at 388 words | Over the limit at 493 |
| STORY-009 | Open questions, worked example | Trimmed | Over the limit at 402 |
| STORY-004 | Out of scope, Constraints, brief | Office and outfitter clash parts handed to STORY-016, not STORY-010 | STORY-016 now holds them |
| STORY-006, STORY-007 | Out of scope, brief | Rule 11 handed to STORY-013 (first three sentences) and STORY-018 (fourth and fifth), a line each; STORY-006's company feed parts handed to STORY-017 | The splits moved them |
| STORY-010, STORY-011, STORY-012, STORY-013, STORY-014, STORY-015 | Out of scope, brief | Every line naming two stories split into one line per story, with the part each holds | The contract allows one target a line |
| STORY-012 | Out of scope, brief, links | Row 2's exception split: the removal to STORY-013, the telling to STORY-018; STORY-001 added to links | The split; STORY-012 is blocked by STORY-001 |
| STORY-001, STORY-005, STORY-012 | Problem | The PRD's Problem opening line quoted whole | STORY-014's checker asked it of the same line, which the other three also reworded |
| STORY-018 | Problem | "often with an office manager who handles bookings", as the roles line reads | The draft dropped "often" |
| STORY-013, STORY-014, STORY-018 | Criteria, examples | Each refusal's words written in its criterion, and the example row points to the criterion | The criterion is the words' home ("Words: ACn" in Constraints) |
| STORY-002 | Examples | E3's `open: STORY-001 OQ3` dropped; the held-in line and the test's Leaves open stay | The tentative close does not rest on whether a mark is kept; AC2 carries no tag |
| STORY-003, STORY-004, STORY-012 | Open questions | Each label's date given its source | The other stories' labels say where the date comes from |

## Lines changed by Sam Rivera's rulings
Each ruling, word for word, is in `input.md` under Rulings, with the stories it changed. In each story: the ruling quoted in Constraints with his name and date; the criteria that rest on it cite it; the open question it answered removed, with its tags in criteria, examples, Must hold, tests and Done; new examples marked copied or illustrative like the rest. Fifteen stories changed: STORY-001, STORY-002, STORY-003, STORY-005, STORY-006, STORY-008, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-014, STORY-016, STORY-017 and STORY-018. STORY-004, STORY-007 and STORY-015 did not.

| Story | Part | Change | Why |
|---|---|---|---|
| STORY-001, STORY-011, STORY-012 | Open questions, Constraints, Links, Done | A stop on the prototype station's Value test, quoting Sam Rivera's ruling on the prototype | He ruled that the stories the Value test touches say they wait on the prototype; the test is whether guides connect a feed unprompted |
| STORY-010 | Constraints | Rule 2 quoted with its home, STORY-001 and STORY-002 | AC2 now rests on Rule 2's edges, by the ruling |
| STORY-016 | Criteria | AC4 split: guide A's view (AC4) and guide B's (AC5) | The ruling gives the two guides different views |
| STORY-003, STORY-014 | Criteria | A new criterion for the route each close lifts by (STORY-003 AC6) and for a busy hand-closed departure (STORY-014 AC8) | Each ruling sets a case no criterion held |

## Lines the self-audit changed, round 3
The fixes against the round-2 source checks are listed in `source-check.md`, under Fixes made after round 2. These are the further changes made while re-reading the set against the story contract and the homes table.

| Story | Part | Change | Why |
|---|---|---|---|
| STORY-001, STORY-003, STORY-005, STORY-006, STORY-009 to STORY-014, STORY-016, STORY-019 | All prose | Cut to 400 words or fewer, mostly by quoting the PRD's words in place of a paraphrase and shortening the kept part of Out of scope lines; no criterion dropped | Over the limit after the fixes, at 412 to 568 |
| STORY-009, STORY-010, STORY-011, STORY-016 | Problem | First line quotes the Users line and the six hours a week | The earlier paraphrase dropped "own" from the Users line |
| STORY-002 to STORY-018 | Examples, worked examples, tests, size lines | "she", "her", "he" and "him" for illustrative guides replaced by "they" or the guide's letter | No pronoun is stated for them |
| STORY-009 | Constraints, links | DEC-020 call 6 no longer cited | Its undecided departures close by Rule 3's third sentence, not by the edges ruling |
| STORY-010 | Criteria | AC6's Then says the departure is shown closed to the office | Row 4's view cell, which the check asked for, had been trimmed out |
| STORY-019 | All | New, Rule 14's home, written against Rule 14 as drafted in RUN-2026-12-20-14, change I | Sam Rivera asked for it so; its quote matches the PRD only once he says yes |
| STORY-019 | Open questions | A draft question on whether a moved tentative time counts as firmed up dropped | The Goals note as drafted (change J) already says it counts as never firmed up |

## Lines changed by Sam Rivera's rulings, after round 3
Each ruling is DEC-020 calls 15 to 25, quoted word for word in Constraints in each story it changed; `source-check.md` lists them under Rulings after the third round. The self-audit then changed these lines.

| Story | Part | Change | Why |
|---|---|---|---|
| STORY-005, STORY-012, STORY-017 | Criteria | DEC-020 call 16 cited on every criterion that names "when it was last read" (STORY-005 AC1, AC3, AC7; STORY-012 AC2; STORY-017 AC3), and the ruling quoted in each | The recommendation Sam Rivera accepted applies "in every story" |
| STORY-005, STORY-006 | Terms | Last read and last good read now point to call 16, not to an open question | The question they pointed to is ruled |
| STORY-006 | Constraints | Rule 5 quoted with its words elided and its home, STORY-003 | AC2 now cites Rule 5's words, by call 17 |
| STORY-011 | Open questions | A new OQ1 asks for the words that refuse a second tie | Call 23 refuses the tie, and the PRD gives no words for it |
| STORY-013 | Criteria, examples | AC5 says "guide A" in its Given; E8 has guide B free that day | AC5 named guide A without saying who that was; E8's result has to be one thing |
| STORY-014 | Examples | E8's Given names guide B | Its When had guide B try to reopen a departure the Given did not name them on |
| STORY-016 | Examples | E6 gives guide C "the departure and its time", not a clock time | E6's departure has no time of its own |
| STORY-019 | Constraints, criteria | Rule 14 quoted as PRD-001 now holds it; AC6 cites D8 | RUN-2026-12-20-14 is applied, change L included |
| DEC-020 | Frontmatter | evidence 0.83 to 0.88 | The eleven new answers each carry `[E: Sam Rivera, 2026-12-20]`, about his own decisions, so first-hand |
| STORY-003, STORY-005, STORY-006, STORY-011, STORY-013, STORY-014, STORY-016, STORY-017, STORY-019 | Build briefs | Trailing semicolons left by removed tags cleared; tests and Done lines no longer name ruled questions | Housekeeping after the questions were removed |

## Checks run, round 4
- `node skills/prd-to-stories/scripts/count-words.mjs`, each story: all nineteen between 257 and 400 words. STORY-006 (398), STORY-010 (399), STORY-011 (400), STORY-012 (399), STORY-013 (400) and STORY-016 (398) sit within 10 of the limit; each was read after its cut.
- The script check over the set: each rule, row and scope line a criterion cites is quoted in that story's Constraints, and each `OQn` tag names a question that exists. The only flags are inside Sam Rivera's quoted words ("STORY-016 OQ1: yes.", "STORY-019 OQ1: yes, a one-off export…"), which name questions now ruled and removed; they stay word for word.
- Every quoted recommendation in a story's ruling row appears word for word in DEC-020.
- By search: no em dash and no banned word in any story, DEC-020, PRD-001 or the RUN-2026-12-20-14 files; no story lists DEC-020 or a run in its frontmatter links.
- `node scripts/check-workspace.mjs examples/waypoint`: pass.
- Not run here: the second check of STORY-015 to STORY-018, the first and second checks of STORY-019, verify-before-send on the set, and the fresh grade of PRD-001 in RUN-2026-12-20-14.

## Checks run, round 3
- Round 3, `node skills/prd-to-stories/scripts/count-words.mjs examples/waypoint/stories/`: all nineteen between 257 and 400 words. Ten sit within 10 of the limit (STORY-002, STORY-003, STORY-005, STORY-006, STORY-010, STORY-012, STORY-013, STORY-014, STORY-016, STORY-019), the script's cue to read them; each was read while trimming.
- Round 3, the script check over the set: each rule, row and scope line a criterion cites is quoted in that story's Constraints; each hand-off names a story that exists and cites the part; each `OQn` and `STORY-n OQn` tag names a question that exists. Clean.
- Round 3, by search: no em dash and no banned word in any story; no story lists DEC-020 or a run in its frontmatter links.
- Round 3, `node scripts/check-workspace.mjs examples/waypoint`: pass.
- Not run here: the second check of STORY-015 to STORY-018, the first and second checks of STORY-019, and verify-before-send.

## Checks run, rounds 1 and 2
- `node skills/prd-to-stories/scripts/count-words.mjs examples/waypoint/stories/`, after the rulings: all eighteen between 230 and 398 words. STORY-009 (398) sits within 10 of the limit, the script's cue to read it; it was read, and only its Edges line changed.
- The script check over the set, rerun after the rulings: each rule, row and scope line a criterion cites is quoted in that story's Constraints; each Out of scope line, Constraints home and brief hand-off names a story that cites the part it is handed; each `OQn` and `STORY-n OQn` tag names a question that exists; each `blocked by` story is in the frontmatter links; example ids run in order; no em dashes. Clean.
- Each test home and screen-word home named in the homes table opened in its story and confirmed.
- `node scripts/check-workspace.mjs examples/waypoint`: pass.
- Not run here: the second-round source check (contract check 10), a fresh checker per story, and verify-before-send.
