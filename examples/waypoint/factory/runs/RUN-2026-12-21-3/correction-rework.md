---
id: RUN-2026-12-21-3-correction-rework
type: run
title: Rework of the pronoun correction, drafts for the grade's findings
status: draft
station: none
owner: Sam Rivera
links: [RUN-2026-12-21-3, RUN-2026-12-21-1, RUN-2026-12-21-1-grade, RUN-2026-12-21-1-correction, PRD-001]
sources: [factory/runs/RUN-2026-12-21-1/grader.md, factory/runs/RUN-2026-12-21-1/correction.md, prds/PRD-001-guide-calendar-sync.md, .factory/config.yaml]
updated: 2026-12-21
graded: pass
light: amber
---

# Rework of the pronoun correction, drafts for the grade's findings

The grade of RUN-2026-12-21-1 failed on one major and four minors (`factory/runs/RUN-2026-12-21-1/grader.md`). This run drafts each fix that changes a file outside a run folder, as before and after, for Sam Rivera's yes, and records minor 3 here. Nothing is applied. The questions are in `outputs.md`, one per draft.

| Finding | What it found | Here |
|---|---|---|
| 1, major | The pronoun check as written lets through a fourth case C2 did not show, and start-here documents a config key Sam Rivera never saw | D1 and D2 |
| 2, minor | PRD-001's new change log line quotes the answer to the log line, not the answer to F12 to F14, so it does not say why PRD-001 stays approved | D3 |
| 3, minor | Step 4 called the check due on a second sighting no log holds | Recorded below, no draft |
| 4, minor | A self-audit fix is logged for prd-to-stories (L5) and not for risk-register | D4, or D4b |
| 5, minor | prd-to-stories's log names RUN-2026-12-21-1 for the first chain, and this correction reused the id | D5 |

## Step 4 again: the match, and what the check stands on (minor 3)

The match is unchanged: no log held a line on pronouns before RUN-2026-12-21-1, so by the logs this was a first sighting.

RUN-2026-12-21-1's `correction.md`, Step 4, called the check due on a second sighting "by the record". That count does not hold up. The session 1 lines were never corrected before that run, and L1 and L2 come from one correction, given once, on 21 December 2026. **The check stands on Sam Rivera's rule, stated for "everyone in these files whose pronouns we don't know", and on Sam Rivera's yes to C1 ("Yes, that's the rule.") and C2 ("Yes. Write the check.")**, not on a count of sightings. check-factory should read L1 and L2 in `skills/grill-me/references/corrections.md` as one correction found in two outputs, not as two corrections.

`correction.md` in RUN-2026-12-21-1 is left as graded.

## D1: the fourth case in the pronoun check (finding 1)

`scripts/lib/workspace.mjs`, `checkPronouns`, as written by the coordinator in commit 124cf2f, lets through one case the spec Sam Rivera approved did not hold. The rest of the check matches the spec: the folders read, the eight words, the three other let-throughs and the failure message.

### Before: the spec as approved

From `factory/runs/RUN-2026-12-21-1/correction.md`, C2, word for word:

```markdown
**What it lets through.**
- A word inside backticks, as a word talked about.
- A word inside a quote in straight or curly double quote marks, because a quote is the source's own words and `checkQuotes` already holds quotes to their file.
- A word on a line that carries an `[E: path]` label whose cited file holds the same word as a whole word, because that line is about someone the source itself gives the pronoun.
```

### After: the spec with the fourth case, as the code does it

```markdown
**What it lets through.**
- A word inside backticks, as a word talked about.
- A word inside a quote in straight or curly double quote marks, because a quote is the source's own words and `checkQuotes` already holds quotes to their file.
- A word on a line that carries an `[E: path]` label whose cited file holds the same word as a whole word, because that line is about someone the source itself gives the pronoun.
- A word on a line that names someone listed under `pronouns:` in `.factory/config.yaml`, when the word is one of the pronouns listed for them (`pronouns: { "Name": "she, her" }`), because the workspace config is a file that states their pronouns.
```

How the code does it, so the text above can be checked against it:
- Line 180 reads the `pronouns` map from `.factory/config.yaml` and splits each entry's pronouns on spaces, commas and slashes, so `"she, her"` lists she and her, and not hers or herself unless they are written in.
- Line 194 lets a word through when the line contains the person's name exactly as the map writes it, anywhere on the line, and the word is in that person's list.
- Lines 172 to 175, the code's comment, describe the fourth case in the same terms.
- Waypoint's `.factory/config.yaml` has no `pronouns` key, so no Waypoint line passes or fails because of the case today.

### The two choices and what each costs

**Keep the case (recommended).**
- It does what Sam Rivera's rule says: the rule is about people "whose pronouns we don't know", and the config is the one place a workspace records that it does know them. C1, already approved, allows it: "unless a file in the workspace states their pronouns".
- Without it, a person who has stated pronouns could have them only on lines with an `[E: path]` citing a file that holds the word. Change logs, grill records and track record rows carry no such label, so those files would have to use the name or they for everyone.
- Cost: the match is loose. Any line that names the person lets their listed words through, even when the pronoun on that line is about someone else ("Ana Ruiz asked the guide whether she could move the trip" passes if Ana Ruiz's entry lists she). The grader still reads for that; the script does not.
- Cost: the map is typed by whoever sets up the workspace, nothing grades `.factory/config.yaml`, and the check trusts the entry.

**Remove the case.**
- The check then matches C2 exactly as approved, and L1 to L5's "Check:" ending names what Sam Rivera saw.
- The owners of `scripts/` take out line 180 (`const stated = ...`), line 194 (`if (stated.some(...)) continue;`) and the last clause of the comment at lines 174 and 175; the line reading the config (179) goes too if nothing else uses it. The coordinator writes that code, as before.
- Cost: no workspace can give anyone a pronoun outside a cited, labelled line, even a person who has stated theirs, so names and they everywhere else.
- Cost: the start-here paragraph (D2) has to go as well, or the docs promise a key the check ignores.

## D2: the config key in start-here (finding 1)

`skills/start-here/references/workspace.md`, the paragraph after the config table (now line 61), added by the coordinator in commit 124cf2f. Sam Rivera never saw it.

### Before, as the file stood at commit 3022129

No paragraph. The table's last row is followed by a blank line and then:

```markdown
Team mode adds `station_owners`, a map from station id to a person, and `amber_approvers`, the people who may approve Amber actions, and writes `context/conventions.md` (see `roles.md`).
```

### After, as written now, word for word

```markdown
Optional, any mode: `pronouns`, a map from a person's name to the pronouns they have stated (`"Ana Ruiz": "she, her"`). Without an entry, every file writes the person's name, or they, and the workspace check fails on he, him, his, she or her outside a quote or a cited source.
```

It differs from the check in two places: the check also fails on himself, hers and herself, and it also lets a word through inside backticks. It does not say what an entry lets through.

### The choices

- **D2a, keep as written.** Cost: the docs name five of the eight words and two of the four let-throughs, so a reader learns less than the check does.
- **D2b, amend it to match the check (recommended, with D1 kept):**

```markdown
Optional, any mode: `pronouns`, a map from a person's name to the pronouns they have stated (`"Ana Ruiz": "she, her"`). A line that names the person may then use the pronouns listed for them. Without an entry, every file writes the person's name, or they, and the workspace check fails on he, him, his, himself, she, her, hers or herself, except inside backticks or a quote, or on a line whose evidence label cites a file that holds the word.
```

- **D2c, remove the paragraph**, needed if D1's case is removed. The file goes back to its text at commit 3022129 around that place: the table, a blank line, then "Team mode adds ...".

## D3: PRD-001's change log line (finding 2)

`prds/PRD-001-guide-calendar-sync.md`, line 331, first in the change log. PRD-001 is approved, so this is Amber. Sam Rivera's "Yes, wording only." approved this line as drafted; the line now quoted is Sam Rivera's answer to F12 to F14 (`correction.md`, Step 5, question 9), and the reworded line needs its own yes. No new change log line: the line fixed is the record of this change, and it names the run that rewords it.

Before:

```text
- 2026-12-21 · Change log, the lines for RUN-2026-12-20-11, RUN-2026-12-20-13 and RUN-2026-12-20-14: Sam Rivera's name, or their, where those lines gave Sam Rivera a pronoun no file states. Wording only: no rule, scope line, goal or claim changes. Shown each line before and after, Sam Rivera answered: "Yes, wording only." RUN-2026-12-21-1.
```

After:

```text
- 2026-12-21 · Change log, the lines for RUN-2026-12-20-11, RUN-2026-12-20-13 and RUN-2026-12-20-14: Sam Rivera's name, or their, where those lines gave Sam Rivera a pronoun no file states. Wording only: no rule, scope line, goal or claim changes. Shown each line before and after, Sam Rivera answered: "Apply them now. They're wording only, and the PRD gets its fresh grade with session 2 anyway." So status stays approved and graded pass until that grade. RUN-2026-12-21-1; this line reworded in RUN-2026-12-21-3 to quote that answer.
```

PRD-001's frontmatter does not change.

## D4: treat self-audit fixes alike (finding 4)

RUN-2026-12-21-1 logged the illustrative guides' pronouns in L5, a fix RUN-2026-12-20-10's doer made in its own audit, and gave risk-register no line for the fix RUN-2026-12-20-22's doer made in its own audit. One of the two has to change.

**D4, recommended: drop the self-audit part of L5.** Every log starts "What people and graders changed in this skill's output", and a doer's own audit is neither. Self-audit fixes stay counted as sightings in `correction.md`, not logged. The part of L5 that stays is the track record note Sam Rivera corrected (F17).

`skills/prd-to-stories/references/corrections.md`, the last line.

Before:

```text
- 2026-12-21, RUN-2026-12-20-10: the cut gave illustrative guides "she", "her", "he" and "him", fixed in that run, and the track record note named "his STORY-001 OQ3 ruling" for the story owner; no file states a pronoun for any of them. Became: "they" or the guide's letter, and the owner's name. Gap: no rule covers it. Check: the pronoun rule, standards/house-style.md, Names; and the pronoun check in scripts/lib/workspace.mjs.
```

After:

```text
- 2026-12-21, RUN-2026-12-20-10: the track record note for this cut named "his STORY-001 OQ3 ruling" for the story owner, whose pronouns no file states. Became: the owner's name. Gap: no rule covers it. Check: the pronoun rule, standards/house-style.md, Names; and the pronoun check in scripts/lib/workspace.mjs.
```

Cost: prd-to-stories's log no longer shows that its stories once gave illustrative guides a pronoun. That stays in RUN-2026-12-20-10's `audit.md` and in the sightings count.

**D4b, the other option: keep L5 and add a risk-register line, in a new log.** New file `skills/risk-register/references/corrections.md`:

```markdown
# Corrections: risk-register

What people and graders changed in this skill's output. One line each: date, what was wrong, what it became. A correction seen twice is written into the skill as a check, and its line names the check.

## Log

- 2026-12-21, RUN-2026-12-20-22: the register's output contract and the run's waiting list said "in his name" for the workspace owner, whose pronouns no file states; the doer changed it in its own audit and rework sweep, with no grader or person asking. Became: "in their name". Gap: no rule covers it. Check: the pronoun rule, standards/house-style.md, Names; and the pronoun check in scripts/lib/workspace.mjs.
```

Cost: the line logs a fix no person or grader made, against the header it sits under, and treating it so means every self-audit fix in every skill needs a line from now on, which no skill does today.

## D5: the reused run id (finding 5)

`skills/prd-to-stories/references/corrections.md`, line 5, the preamble. Lines 9, 10 and 14 name RUN-2026-12-21-1 for Waypoint's first chain, and that id now also names RUN-2026-12-21-1, the pronoun correction, whose folder is in `examples/waypoint/factory/runs/`.

Before:

```text
A run named here that is no longer in `examples/waypoint/factory/runs/` belonged to Waypoint's first chain, which a fresh run of the line replaced on 20 December 2026. It is in the repository's history.
```

After:

```text
A run named here that is no longer in `examples/waypoint/factory/runs/` belonged to Waypoint's first chain, which a fresh run of the line replaced on 20 December 2026. It is in the repository's history. The lines in sections 1 and 2 that name RUN-2026-12-21-1 mean the first chain's run. On 21 December 2026 the id was given again to a log-correction run of the current chain, whose folder is in `examples/waypoint/factory/runs/`; the two are different runs.
```

## Step 5: answers

Sam Rivera's answers, 21 December 2026, word for word, through the coordinator, having read `outputs.md`, "Waiting for the person", with each exact text shown:

| Question | Draft | Answer |
|---|---|---|
| 1 | D1, the fourth case in the pronoun check | "Keep it. Someone who has told us their pronouns should get them." |
| 2 | D2, the start-here paragraph | "D2b." |
| 3 | D3, PRD-001's change log line | "Yes." |
| 4 | D4, L5 without the self-audit part | "Yes." |
| 5 | D4b, a risk-register log | Not asked, since question 4 was a yes |
| 6 | D5, the prd-to-stories preamble | "Yes." |

## Step 6: what was written

Each matches the text shown, word for word.

- D1: no code change. The fourth case stays in `scripts/lib/workspace.mjs`, `checkPronouns`, and C2 as approved now holds the fourth bullet shown in D1.
- D2b: `skills/start-here/references/workspace.md`, the paragraph after the config table, replaced with D2b's text.
- D3: `prds/PRD-001-guide-calendar-sync.md`, the first change log line, replaced with D3's text. Frontmatter unchanged: `status: approved`, `graded: pass`.
- D4: `skills/prd-to-stories/references/corrections.md`, the last line, replaced with D4's text.
- D5: the same file, line 5, the preamble, replaced with D5's text.
- D4b: not written.
- The RUN-2026-12-21-1 grade copied into that run's records: `graded: fail` and `light: red` in the frontmatter of its `input.md` and `correction.md`, and a line under Grade in its `outputs.md` naming the grade and this run.
