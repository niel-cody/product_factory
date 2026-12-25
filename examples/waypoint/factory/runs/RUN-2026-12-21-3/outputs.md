# Outputs of RUN-2026-12-21-3

## Outputs
- The rework's drafts and the note on minor 3: `factory/runs/RUN-2026-12-21-3/correction-rework.md`.
- Nothing outside this folder was changed.

## Grade
Not graded yet. The rework goes to a fresh grader once Sam Rivera's answers are applied.

## Light applied
Drafting in this folder: write-workspace-draft, Green. Every draft below: Amber, waiting for Sam Rivera. Applied: Amber.

## What happened
- The grade of RUN-2026-12-21-1 failed, red: one major, four minors (`factory/runs/RUN-2026-12-21-1/grader.md`).
- Major: the pronoun check in `scripts/lib/workspace.mjs` lets through a fourth case Sam Rivera never saw, and `skills/start-here/references/workspace.md` documents the config key behind it. Both were written by the coordinator in commit 124cf2f. Drafted as D1 and D2, with the option to remove the case.
- Minor 2: D3, PRD-001's change log line. Minor 4: D4, or D4b. Minor 5: D5.
- Minor 3: recorded in `correction-rework.md`, Step 4. The check stands on Sam Rivera's rule for everyone and their yes to C1 and C2, not on a count of sightings. RUN-2026-12-21-1's `correction.md` is left as graded.
- Step 5: the questions are below, one per draft. Sam Rivera answered on 2026-12-21; the answers are in `correction-rework.md`, word for word.
- Step 6: the rework of the pronoun correction went into `skills/start-here/references/workspace.md` (D2b), PRD-001's first change log line (D3) and `skills/prd-to-stories/references/corrections.md` (D4, its last line, and D5, its preamble); D1 kept the check's fourth case with no code change; D4b was not asked. The RUN-2026-12-21-1 grade, fail and red, is copied into that run's `input.md`, `correction.md` and `outputs.md`.

## Waiting for the person

Nothing below is applied. Sam Rivera says yes, no or a change to each, and a yes covers only the exact text shown. Full before and after text for each is in `correction-rework.md`.

### 1. D1, the fourth case in the pronoun check

The check the coordinator wrote also lets through this case, which the spec you approved did not show:

```markdown
- A word on a line that names someone listed under `pronouns:` in `.factory/config.yaml`, when the word is one of the pronouns listed for them (`pronouns: { "Name": "she, her" }`), because the workspace config is a file that states their pronouns.
```

Keep it as the fourth bullet of C2's "What it lets through", or remove it from `checkPronouns` (lines 179, 180, 194 and the comment's last clause)?

- **Keep (recommended):** it fits your rule and C1 ("unless a file in the workspace states their pronouns"). It costs a loose match: any line naming the person lets their listed words through, even when a pronoun on that line is about someone else. The check also trusts a config entry nothing grades.
- **Remove:** the check matches C2 as you approved it. It costs any way to use a person's stated pronouns outside a line with an evidence label citing a file that holds them. Change logs, grill records and the track record would use names or they for everyone. D2's paragraph then goes too.

Waypoint's config has no `pronouns` key, so no Waypoint line changes either way.

### 2. D2, the config key paragraph in start-here

`skills/start-here/references/workspace.md`, after the config table (line 61). Which of these?

- **D2a:** keep the paragraph as written:

```markdown
Optional, any mode: `pronouns`, a map from a person's name to the pronouns they have stated (`"Ana Ruiz": "she, her"`). Without an entry, every file writes the person's name, or they, and the workspace check fails on he, him, his, she or her outside a quote or a cited source.
```

- **D2b (recommended with D1 kept):** replace it with this text, which matches what the check does (all eight words, backticks too, and what an entry allows):

```markdown
Optional, any mode: `pronouns`, a map from a person's name to the pronouns they have stated (`"Ana Ruiz": "she, her"`). A line that names the person may then use the pronouns listed for them. Without an entry, every file writes the person's name, or they, and the workspace check fails on he, him, his, himself, she, her, hers or herself, except inside backticks or a quote, or on a line whose evidence label cites a file that holds the word.
```

- **D2c (needed if D1 is removed):** remove the paragraph, so the config table is followed by a blank line and then "Team mode adds ...", as at commit 3022129.

### 3. D3, PRD-001's change log line

Replace line 331 of `prds/PRD-001-guide-calendar-sync.md`, first in its change log, with this text? PRD-001 is approved, so this is Amber. Its frontmatter does not change.

```text
- 2026-12-21 · Change log, the lines for RUN-2026-12-20-11, RUN-2026-12-20-13 and RUN-2026-12-20-14: Sam Rivera's name, or their, where those lines gave Sam Rivera a pronoun no file states. Wording only: no rule, scope line, goal or claim changes. Shown each line before and after, Sam Rivera answered: "Apply them now. They're wording only, and the PRD gets its fresh grade with session 2 anyway." So status stays approved and graded pass until that grade. RUN-2026-12-21-1; this line reworded in RUN-2026-12-21-3 to quote that answer.
```

### 4. D4, self-audit fixes treated alike (recommended)

Replace the last line of `skills/prd-to-stories/references/corrections.md` with this text, dropping the illustrative guides, which the doer fixed in its own audit?

```text
- 2026-12-21, RUN-2026-12-20-10: the track record note for this cut named "his STORY-001 OQ3 ruling" for the story owner, whose pronouns no file states. Became: the owner's name. Gap: no rule covers it. Check: the pronoun rule, standards/house-style.md, Names; and the pronoun check in scripts/lib/workspace.mjs.
```

Recommended, because every log records "What people and graders changed", and a doer's own audit is neither. Self-audit fixes stay counted as sightings, not logged. Cost: the prd-to-stories log no longer shows the illustrative guides' pronouns; RUN-2026-12-20-10's `audit.md` keeps them.

### 5. D4b, the other way: a risk-register log

Only if you say no to question 4. Keep L5 as it is, and create `skills/risk-register/references/corrections.md` with this text?

```markdown
# Corrections: risk-register

What people and graders changed in this skill's output. One line each: date, what was wrong, what it became. A correction seen twice is written into the skill as a check, and its line names the check.

## Log

- 2026-12-21, RUN-2026-12-20-22: the register's output contract and the run's waiting list said "in his name" for the workspace owner, whose pronouns no file states; the doer changed it in its own audit and rework sweep, with no grader or person asking. Became: "in their name". Gap: no rule covers it. Check: the pronoun rule, standards/house-style.md, Names; and the pronoun check in scripts/lib/workspace.mjs.
```

Cost: it logs a fix no person or grader made, under a header that says the log holds only theirs. Every self-audit fix in every skill would then need a line.

### 6. D5, the reused run id in prd-to-stories's log

Replace line 5 of `skills/prd-to-stories/references/corrections.md`, the preamble, with this text?

```text
A run named here that is no longer in `examples/waypoint/factory/runs/` belonged to Waypoint's first chain, which a fresh run of the line replaced on 20 December 2026. It is in the repository's history. The lines in sections 1 and 2 that name RUN-2026-12-21-1 mean the first chain's run. On 21 December 2026 the id was given again to a log-correction run of the current chain, whose folder is in `examples/waypoint/factory/runs/`; the two are different runs.
```
