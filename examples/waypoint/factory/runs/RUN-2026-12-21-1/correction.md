---
id: RUN-2026-12-21-1-correction
type: run
title: Correction, pronouns for people no file gives them
status: draft
station: none
owner: Sam Rivera
links: [RUN-2026-12-21-1, RUN-2026-12-20-25, PRD-001, PRD-001-grill]
sources: [.factory/config.yaml, factory/runs/RUN-2026-12-20-25/input.md, factory/runs/RUN-2026-12-20-25/questions.md, prds/PRD-001-grill.md, prds/PRD-001-guide-calendar-sync.md, record/track-record.md, factory/runs/RUN-2026-12-20-10/audit.md, factory/runs/RUN-2026-12-20-22/audit.md, factory/runs/RUN-2026-12-20-7/pending-changes.md]
updated: 2026-12-21
graded: fail
light: red
---

# Correction, pronouns for people no file gives them

A gap, seen a second time in grill-me and in four more skills' outputs, so a check is due. Nothing below is applied. Every draft waits for Sam Rivera's yes, asked one at a time in `outputs.md`.

## Step 1: what happened

| Fact | What | Where it came from |
|---|---|---|
| Skill and run | grill-me, mode prd, session 2 on PRD-001, run RUN-2026-12-20-25 | `factory/runs/RUN-2026-12-20-25/input.md`, Station |
| What was asked, in the person's words | "Grill PRD-001 on what the domain model and the risk register raised, so the model can close." | `factory/runs/RUN-2026-12-20-25/input.md`, Asked |
| What the skill produced, the wrong part | "PRD-001 then needs a fresh grade and his approval again." | Sam Rivera's report of 21 December 2026, as the coordinator relayed it. The line is the last sentence of `factory/runs/RUN-2026-12-20-25/questions.md`, line 653, "After the last answer" |
| What the person changed it to | "Write my name, or they." The line now reads: "PRD-001 then needs a fresh grade and their approval again." | Sam Rivera's correction, word for word, below; `questions.md` line 653 as it stands |
| Date | 2026-12-21 | Sam Rivera's correction |

One thing no file holds. `questions.md` line 653 already reads "their approval again". The folder was first committed during this run (commit 3022129) with that wording already in it, so no file history shows the earlier wording, and the folder does not record who changed it or when. The wrong part above is quoted from Sam Rivera's report. That in-place change is itself a silent fix, the kind log-correction's teach note warns about.

Sam Rivera's correction, word for word, 2026-12-21:

> "Stop writing he and his for me. Nobody has told the factory my pronouns. Write my name, or they. And that goes for everyone in these files whose pronouns we don't know."

## Step 2: the rule and the sort

### Nobody's file states Sam Rivera's pronouns

- `.factory/config.yaml` gives `owner: Sam Rivera` and no pronoun.
- In `context/`, Sam Rivera is named as the owner in frontmatter and as the person who answered or approved, in `product-brief.md`, `strategy.md` and the persona files. No line gives a pronoun.
- The workspace has no file of people and their pronouns.

### What the skill should have done, and the rule

It should have written "Sam Rivera's approval again", or "their approval again".

No file in the skill or in `standards/` holds that rule:

- `skills/grill-me/SKILL.md`, Definition of done, line 79: "House voice throughout." House voice is `standards/house-style.md`, whose Voice and Names sections (lines 5 to 40) say nothing about pronouns.
- The nearest rule is `standards/output-contract.md`, line 43, in the doer's self-audit: a word a labelled line adds that the cited words do not hold, "a pronoun" among them, needs its own label. It covers labelled claims only. The grill record's lists, a run's prose and change log lines are not claims (`standards/artifact-frontmatter.md`, line 81: "change log lines ... are not claims and carry no label"). `skills/build-personas/SKILL.md` step 10 carries the same rule for persona files.

So the rule is Sam Rivera's own, quoted above: write the person's name, or they, wherever no file states the person's pronouns.

### The sort: a gap

- **Not a slip.** grill-me broke no rule it carries; neither did the other skills whose outputs carry the same wording.
- **Not a preference.** Sam Rivera states it for "everyone in these files whose pronouns we don't know", not as a taste of their own. Two doers already acted on the same reasoning with no rule to point to: RUN-2026-12-20-10 replaced the illustrative guides' pronouns in the stories ("No pronoun is stated for them", its `audit.md`, line 115), and RUN-2026-12-20-22 changed "in his name" to "in their name" ("Sam Rivera's pronouns are not stated", its `audit.md`, lines 87 and 94).
- **A gap.** No step or rule covers it, so the check, once approved, is the missing rule.

## Step 3: an escaped gap

Does not apply. The slip surfaced in run records and workspace files, not as a bug found in testing or after release, and it did not begin in a story's or a PRD's rule.

## Who the files may give a pronoun, and who they may not

### Stated by a source, left alone

| Person | The source that states it | Lines outside run folders that use it |
|---|---|---|
| The ski and climbing guide who blocks weeks until a roster comes out (interview 3) | `signals/2026-11-18-guide-interviews.md`, "How bookings reach her" | PRD-001 lines 42 and 228; RES-002 line 71; STORY-002 line 25; DEC-013 line 30; DEC-002 line 194; `context/strategy.md` line 38 |
| The solo climbing guide (interview 1) | the same file, "How bookings reach her" | PRD-001 line 182 |
| The new guide in a first season (interview 4) | the same file, "new guide in his first season" | PRD-001 line 94 (at Sam Rivera's word, RUN-2026-12-20-7 checked "He said" against the interview notes and kept it: its `pending-changes.md`, line 54); DEC-002 lines 127 and 182; `context/segments.md` line 36 |
| The outfitter's office manager (interview 6) | the same file, "Not a guide herself" | DEC-001 line 133 |
| The friend in an app store review | `signals/2026-11-26-app-store-reviews.md`, review 4, "nobody had told her" | `context/personas/traveller-who-plans-around-the-trip.md` line 72 |
| The note-taker's "her ratio" | quoted as the notes' wording | `context/personas/solo-guide.md` line 98 |

### Given a pronoun no file states (the slip)

| Who | Lines outside run folders | Why no file states it |
|---|---|---|
| Sam Rivera | 18: PRD-001-grill 11, PRD-001's change log 3, the track record 4 | See above |
| PER-002, the outfitter's booking manager | IDEA-001 line 36, "if she could take a deposit" | A composite; its file uses they. The interviewee behind the line is she, but the line's subject is the persona |
| PER-003, the new guide in a first season | IDEA-002 line 39, "his only booking channel", "his shift", "He said" | A composite; its file uses they. The last sentence is about the interviewee, so it can name them and keep his |
| Illustrative guides in the stories | None left: RUN-2026-12-20-10 replaced them with they or the guide's letter | Invented for examples, with no source |

## The sightings

### In run folders, counted, not fixed

84 lines in 12 run folders give Sam Rivera a pronoun, and RUN-2026-12-20-25 makes 85 lines in 13. Counted with the same whole-word search, leaving out lines about interviewees, reviewers and illustrative guides:

| Run | Skill | Lines | Where |
|---|---|---|---|
| RUN-2026-12-20-3 | verify-before-send | 1 | `grader.md` 45 |
| RUN-2026-12-20-6 | grill-me, and its grade | 10 | `audit.md`, `grader.md`, `grill-transcript.md`, `pending-changes.md` |
| RUN-2026-12-20-7 | grill-me, and its grade | 8 | `audit.md`, `grader.md`, `grill-transcript.md`, `input.md`, `outputs.md` |
| RUN-2026-12-20-8 | grill-me, and its grade | 25 | `grader.md`, `input.md`, `outputs.md`, `pending-changes.md` |
| RUN-2026-12-20-9 | grill-me, track record notes | 1 | `input.md` 18 |
| RUN-2026-12-20-10 | prd-to-stories | 10 | `audit.md`, `input.md`, `outputs.md`, `source-check.md` |
| RUN-2026-12-20-11 | write-prd | 7 | `input.md`, `outputs.md` |
| RUN-2026-12-20-12 | write-prd | 10 | `input.md`, `outputs.md` |
| RUN-2026-12-20-13 | write-prd, Sam Rivera's edits | 3 | `input.md`, `outputs.md` |
| RUN-2026-12-20-14 | write-prd, and its grade | 5 | `grader.md`, `input.md`, `outputs.md` |
| RUN-2026-12-20-15 | prd-to-stories | 2 | `audit.md` 49, `source-check.md` 190 |
| RUN-2026-12-20-22 | risk-register | 2 | `audit.md` 87 and 94, the doer's own record of fixing "in his name" before handover |
| RUN-2026-12-20-25 | grill-me | 1 | `questions.md` 653, now reading "their" |

Besides these, RUN-2026-12-20-10 found and fixed "she", "her", "he" and "him" for illustrative guides across STORY-002 to STORY-018 (`audit.md`, line 115).

### Outside run folders, each a pending fix

20 lines in five files, listed word for word in `pending-changes.md`. By the skill whose output holds them:

| Skill | Lines | Where |
|---|---|---|
| grill-me | 11 | `prds/PRD-001-grill.md`, session 1 |
| write-prd | 4 | PRD-001's change log, lines 335, 336 and 339; the track record row for RUN-2026-12-20-14, its note |
| verify-before-send | 2 | the track record rows for the grades in RUN-2026-12-20-6 and RUN-2026-12-20-7, their call text |
| prd-to-stories | 1 | the track record row for RUN-2026-12-20-10, its note |
| feedback-to-idea, through the IDEA-001 and IDEA-002 reworks | 2 | IDEA-001 line 36, IDEA-002 line 39 |

## Step 4: the match

Read by meaning, every log in the install:

| Log | Lines that touch pronouns | A match? |
|---|---|---|
| `skills/build-personas/references/corrections.md` | Section 1: labels that said more than their source | No. The problem is evidence labels; a pronoun is one word such a label may add, but no line is about naming people with no stated pronoun |
| `skills/convene-council/references/corrections.md` | None | No |
| `skills/idea-to-verdict/references/corrections.md` | None | No |
| `skills/prd-to-stories/references/corrections.md` | None. RUN-2026-12-20-10's pronoun fix is in its `audit.md`, not in the log | No |
| grill-me, write-prd, verify-before-send, risk-register, feedback-to-idea | No `corrections.md` exists | No |

The install is the public repository, so its logs and the public logs are the same files.

**By the logs, this is a first sighting. By the record, it is the second for grill-me**: session 1's record (`prds/PRD-001-grill.md`, written in RUN-2026-12-20-6 to RUN-2026-12-20-8) carries 11 such lines, and session 2's questions (RUN-2026-12-20-25) carry one more. The same gap shows in the outputs of four more skills, and two of their doers fixed it without logging it (RUN-2026-12-20-10, RUN-2026-12-20-22). The log is empty only because nobody corrected it out loud. I count it as a second sighting, so the check is drafted.

### Which skills the lines go against, and why

- **grill-me, two lines.** Sam Rivera corrected a grill-me output. Its two sessions are the two sightings that make the check due, so both are logged: the session 1 record as the earlier line, RUN-2026-12-20-25 as the new one, each ending with the check.
- **write-prd, verify-before-send and prd-to-stories, one line each.** Each of their outputs outside run folders carries the slip and is fixed by this correction, so check-factory can see each fix and the check that answers it.
- **No line for risk-register.** Its doer caught the slip in its own self-audit before handover (RUN-2026-12-20-22). That is the audit working, not a person's correction. It is counted above as a sighting.
- **No line for feedback-to-idea.** The two idea lines are a persona given its interviewee's pronoun, which the house style rule below covers. If Sam Rivera wants them logged too, the line is one more draft.

### Where the check goes, and why not in grill-me alone

The slip is in no one skill's steps. Every skill writes about the person and the people in its sources, and every skill's house voice points at `standards/house-style.md`, which the grader checks every output against. A check in grill-me alone would leave the other skills free to make it a third time. So the check is two parts: the missing rule in the house style (C1), and a check in the workspace script that `npm run check` runs (C2). The factory's rule, a slip seen twice becomes a check in the skill or in a script, is met by C2; C1 is the rule a person and the grader read.

## The drafts

### L1 and L2: grill-me

New file, `skills/grill-me/references/corrections.md`, started with the header in `correction-line.md`:

```markdown
# Corrections: grill-me

What people and graders changed in this skill's output. One line each: date, what was wrong, what it became. A correction seen twice is written into the skill as a check, and its line names the check.

## Log

- 2026-12-21, PRD-001-grill (session 1, RUN-2026-12-20-6 to RUN-2026-12-20-8): the record gave the workspace owner a pronoun no file states, in 11 lines, such as "applied on his yes" and "answered every question himself". Became: the owner's name. Gap: no rule covers it.
- 2026-12-21, RUN-2026-12-20-25: the session 2 questions ended "PRD-001 then needs a fresh grade and his approval again." Became: "their approval again". Gap: no rule covers it.
```

### L3: write-prd

New file, `skills/write-prd/references/corrections.md`, the same header with `# Corrections: write-prd`, then:

```markdown
- 2026-12-21, PRD-001 (RUN-2026-12-20-11, RUN-2026-12-20-13 and RUN-2026-12-20-14): three change log lines and one track record note gave the workspace owner a pronoun no file states: "he answered", "reversed his ... ruling" and "approved on his word". Became: the owner's name, or "their". Gap: no rule covers it.
```

### L4: verify-before-send

New file, `skills/verify-before-send/references/corrections.md`, the same header with `# Corrections: verify-before-send`, then:

```markdown
- 2026-12-21, the track record rows for the grades in RUN-2026-12-20-6 and RUN-2026-12-20-7: the calls gave the workspace owner a pronoun no file states: "an advance yes he never saw" and "edited after his confirmation". Became: the owner's name. Gap: no rule covers it.
```

### L5: prd-to-stories

Appended at the end of `skills/prd-to-stories/references/corrections.md`, after the last line of section 5:

```markdown
- 2026-12-21, RUN-2026-12-20-10: the cut gave illustrative guides "she", "her", "he" and "him", fixed in that run, and the track record note named "his STORY-001 OQ3 ruling" for the story owner; no file states a pronoun for any of them. Became: "they" or the guide's letter, and the owner's name. Gap: no rule covers it.
```

The lines name no person and no figure from the workspace beyond run ids and the words at fault, as the other logs do, because the logs sit in the public repository.

### The ending each line gains once its check is approved

When C1 and C2 both have a yes, each of L1 to L5 ends with:

```text
 Check: the pronoun rule, standards/house-style.md, Names; and the pronoun check in scripts/lib/workspace.mjs.
```

With only C1, the ending is ` Check: the pronoun rule, standards/house-style.md, Names.` With only C2, ` Check: the pronoun check in scripts/lib/workspace.mjs.`

### C1: the rule in the house style

| Field | Holds |
|---|---|
| Where | `standards/house-style.md`, section Names, a fourth bullet after line 40 |
| Pays off | L1 to L5 |

Before, lines 36 to 40, word for word:

```markdown
## Names

- **Pixie Dust Industries** is the house. **The Product Factory** is what it ships.
- Never "PDI" or any acronym for the house in prose. Package ids are the only exception.
- People in examples are invented. Personas are composites and never carry a real person's name.
```

After:

```markdown
## Names

- **Pixie Dust Industries** is the house. **The Product Factory** is what it ships.
- Never "PDI" or any acronym for the house in prose. Package ids are the only exception.
- People in examples are invented. Personas are composites and never carry a real person's name.
- **A pronoun only where a file states it.** Write a person's name, or they, unless a file in the workspace states their pronouns, because a guess can be wrong about the very person who reads it. A line about someone a signal describes may keep the pronoun the signal gives them; a persona is a composite, so it is always they.
```

The house style is not a skill, so no skill's line count moves.

### C2: the check in the workspace script

The people who own `scripts/` write the code. This is what it does.

| Field | Holds |
|---|---|
| Where | `scripts/lib/workspace.mjs`, in `checkWorkspace`, so both `npm run check` and `node scripts/check-workspace.mjs <workspace>` run it, on the examples and on a person's own folder |
| Pays off | L1 to L5 |

**What it reads.** Every `.md` file under the workspace's `context/`, `ideas/`, `research/`, `prds/`, `models/`, `designs/`, `stories/`, `tests/`, `launch/`, `decisions/` and `record/`. `record/track-record.md` is read too, though it has no frontmatter and `loadArtifacts` skips it today. Not `factory/runs/` (past records) and not `signals/` (raw sources).

**What it looks for.** The whole words he, him, his, himself, she, her, hers and herself, in any case.

**What it lets through.**
- A word inside backticks, as a word talked about.
- A word inside a quote in straight or curly double quote marks, because a quote is the source's own words and `checkQuotes` already holds quotes to their file.
- A word on a line that carries an `[E: path]` label whose cited file holds the same word as a whole word, because that line is about someone the source itself gives the pronoun.

**What it flags.** Any other use, as a failure, one per line: `<file>: line <n> gives "<word>", a pronoun no cited file states; write the person's name, or they`.

**What it found when tried.** A throwaway version of these rules, run in the session's scratch space and not added to the repository:
- On Waypoint as it stands: 19 lines. The 18 lines about Sam Rivera in `pending-changes.md` (F1 to F18), and DEC-013 line 37, "the self-protection one guide says costs her bookings [I]".
- On a copy with F1 to F20 applied: DEC-013 line 37 only. That line is about the interviewed guide, whose words DEC-013 line 30 cites, but it carries an `[I]` and no citation, so the rule cannot see its source. K1 in `pending-changes.md` rewords it, needed only if C2 is approved. On a copy with K1 applied too: nothing flagged.
- `node scripts/check-workspace.mjs` on the fixed copy: no new failure from the fixes. Its one failure, a relative link in REV-001 to the factory's `councils/`, comes from the copy sitting outside the repository.

**What it misses.** A line whose subject is a persona but whose label cites one interviewee passes, because the cited signal holds the word. IDEA-001 line 36 and IDEA-002 line 39 pass the rule today. The house style rule (C1) and the grader catch those, not the script.

### Fixes to the files

Every line outside run folders that carries the slip, with its before and after word for word, is in `pending-changes.md`: F1 to F20, the lines that go with them, and K1.

## Step 5: answers

Sam Rivera's answers, 21 December 2026, word for word, through the coordinator, having read `outputs.md`, "Waiting for the person", with every exact text shown:

| Question | Draft | Answer |
|---|---|---|
| 1 | L1, new grill-me log | "Yes." |
| 2 | L2 | "Yes." |
| 3 | L3, new write-prd log | "Yes." |
| 4 | L4, new verify-before-send log | "Yes." |
| 5 | L5, prd-to-stories log | "Yes." |
| 6 | C1, the house style rule | "Yes, that's the rule." |
| 7 | C2, the script check | "Yes. Write the check." |
| 8 | F1 to F11c, the grill record | "Yes to F1 to F11c, all of them." New confirmation: "I've read the record as it stands. It's right, and the names are right now." |
| 9 | F12 to F14c, PRD-001 | "Apply them now. They're wording only, and the PRD gets its fresh grade with session 2 anyway." For F14b: "Yes, wording only." |
| 10 | F15 to F18, the track record | "All four." |
| 11 | F19 to F19c, IDEA-001 | "Yes." |
| 12 | F20 to F20c, IDEA-002 | "Yes." |
| 13 | K1 to K1c, DEC-013 | "Yes." |
| 14 | The public issue | "No. The factory already knows: it's the one fixing it." |

The coordinator's instructions with the answers: C1 and C2 both approved, so each of L1 to L5 takes the combined ending; C2's code is written by the coordinator in `scripts/lib/workspace.mjs` to the spec above, not by this run; PRD-001 stays `status: approved` and `graded: pass`, a wording-only change whose fresh grade comes with session 2; `prds/PRD-001-grill.md` keeps its grade, with the change logged.

## Step 6: what was written

Each matches the text shown, word for word, with the two answer slots filled by Sam Rivera's words above.

- `skills/grill-me/references/corrections.md`: new, the header and L1 and L2, each ending " Check: the pronoun rule, standards/house-style.md, Names; and the pronoun check in scripts/lib/workspace.mjs."
- `skills/write-prd/references/corrections.md`: new, the header and L3, with the same ending.
- `skills/verify-before-send/references/corrections.md`: new, the header and L4, with the same ending.
- `skills/prd-to-stories/references/corrections.md`: L5 appended at the end, with the same ending.
- `standards/house-style.md`: the C1 bullet, after line 40 under Names.
- `prds/PRD-001-grill.md`: F1 to F11c, and F11b's second line with Sam Rivera's new confirmation.
- `prds/PRD-001-guide-calendar-sync.md`: F12 to F14c, F14b's answer "Yes, wording only."; status and grade unchanged.
- `record/track-record.md`: F15 to F18.
- `ideas/IDEA-001-private-group-departures.md`: F19 to F19c.
- `ideas/IDEA-002-guide-calendar-sync.md`: F20 to F20c.
- `decisions/DEC-013-departure-end.md`: K1 to K1c.
- Not written here: C2's code, which the coordinator writes and runs.

## Step 7: the public issue

Not drafted. Sam Rivera answered no: "No. The factory already knows: it's the one fixing it."
