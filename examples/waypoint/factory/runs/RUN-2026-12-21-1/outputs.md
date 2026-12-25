# Outputs of RUN-2026-12-21-1

## Outputs
- The correction, its facts, the rule, the sort, the match and every draft: `factory/runs/RUN-2026-12-21-1/correction.md`.
- Every line outside run folders that carries the slip, before and after, word for word: `factory/runs/RUN-2026-12-21-1/pending-changes.md`.
- Nothing outside this folder was changed.

## Grade
Not graded. log-correction makes no call (its Output contract), and it sends only an issue draft to a grader. No issue draft exists yet.

Graded after step 6: GRADE fail LIGHT red, one major and four minors, in `factory/runs/RUN-2026-12-21-1/grader.md`. Reworked in `factory/runs/RUN-2026-12-21-3/`.

## Light applied
Drafting in this folder: write-workspace-draft, Green. Every draft below: Amber, waiting for Sam Rivera. Applied: Amber.

## What happened
- Step 1: the five facts are in `correction.md`, each with its source. The wrong part is quoted from Sam Rivera's report: `factory/runs/RUN-2026-12-20-25/questions.md` line 653 already reads "their approval again", and no file records who changed it.
- Step 2: no file states Sam Rivera's pronouns (`.factory/config.yaml`, `context/`). No rule in grill-me or `standards/` covers pronouns outside labelled claims. Sorted as a **gap**, the rule quoted as Sam Rivera's own.
- Step 3: does not apply; not a bug found in testing or after release.
- Step 4: no log holds a match. By the record, it is the second sighting in grill-me (session 1's record and session 2's questions), and the same gap is in the outputs of write-prd, verify-before-send, prd-to-stories and risk-register. Sightings: 85 lines in 13 run folders, 20 lines in five files outside them. Five log lines and two checks drafted.
- Step 5: the questions are below, one per draft. Sam Rivera answered all 14 on 2026-12-21; the answers are in `correction.md`, word for word.
- Step 6: the correction on pronouns for people no file gives them is logged in `skills/grill-me/references/corrections.md` (L1, L2), `skills/write-prd/references/corrections.md` (L3), `skills/verify-before-send/references/corrections.md` (L4) and `skills/prd-to-stories/references/corrections.md` (L5), each naming its check; the rule went into `standards/house-style.md`, Names (C1); F1 to F20 and K1 went into PRD-001-grill, PRD-001, the track record, IDEA-001, IDEA-002 and DEC-013; C2's code is the coordinator's.
- Step 7: no issue, at Sam Rivera's word.

## Waiting for the person

Nothing below is applied. Sam Rivera says yes, no or a change to each, and a yes covers only the exact text shown. A change is drafted again and shown before it is written.

### 1. L1, and a new log for grill-me

Create `skills/grill-me/references/corrections.md` with this text?

```markdown
# Corrections: grill-me

What people and graders changed in this skill's output. One line each: date, what was wrong, what it became. A correction seen twice is written into the skill as a check, and its line names the check.

## Log

- 2026-12-21, PRD-001-grill (session 1, RUN-2026-12-20-6 to RUN-2026-12-20-8): the record gave the workspace owner a pronoun no file states, in 11 lines, such as "applied on his yes" and "answered every question himself". Became: the owner's name. Gap: no rule covers it.
```

### 2. L2, the line for this correction

Append to `skills/grill-me/references/corrections.md`, after L1?

```markdown
- 2026-12-21, RUN-2026-12-20-25: the session 2 questions ended "PRD-001 then needs a fresh grade and his approval again." Became: "their approval again". Gap: no rule covers it.
```

### 3. L3, a new log for write-prd

Create `skills/write-prd/references/corrections.md` with the header of question 1, its title line reading `# Corrections: write-prd`, and this line under `## Log`?

```markdown
- 2026-12-21, PRD-001 (RUN-2026-12-20-11, RUN-2026-12-20-13 and RUN-2026-12-20-14): three change log lines and one track record note gave the workspace owner a pronoun no file states: "he answered", "reversed his ... ruling" and "approved on his word". Became: the owner's name, or "their". Gap: no rule covers it.
```

### 4. L4, a new log for verify-before-send

Create `skills/verify-before-send/references/corrections.md` with the header of question 1, its title line reading `# Corrections: verify-before-send`, and this line under `## Log`?

```markdown
- 2026-12-21, the track record rows for the grades in RUN-2026-12-20-6 and RUN-2026-12-20-7: the calls gave the workspace owner a pronoun no file states: "an advance yes he never saw" and "edited after his confirmation". Became: the owner's name. Gap: no rule covers it.
```

### 5. L5, a line in the prd-to-stories log

Append at the end of `skills/prd-to-stories/references/corrections.md`, after the last line of section 5?

```markdown
- 2026-12-21, RUN-2026-12-20-10: the cut gave illustrative guides "she", "her", "he" and "him", fixed in that run, and the track record note named "his STORY-001 OQ3 ruling" for the story owner; no file states a pronoun for any of them. Became: "they" or the guide's letter, and the owner's name. Gap: no rule covers it.
```

### 6. C1, the rule in the house style

Add this bullet to `standards/house-style.md`, section Names, after line 40 ("People in examples are invented. ...")? The before and after of the whole section are in `correction.md`, C1.

```markdown
- **A pronoun only where a file states it.** Write a person's name, or they, unless a file in the workspace states their pronouns, because a guess can be wrong about the very person who reads it. A line about someone a signal describes may keep the pronoun the signal gives them; a persona is a composite, so it is always they.
```

On a yes to C1, each of L1 to L5 that is approved ends with ` Check: the pronoun rule, standards/house-style.md, Names.`, or with the combined ending in `correction.md` if C2 is approved too.

### 7. C2, the check in the workspace script

Ask the owners of `scripts/` to add this check to `checkWorkspace` in `scripts/lib/workspace.mjs`, as specified in `correction.md`, C2?

- Reads every `.md` under `context/`, `ideas/`, `research/`, `prds/`, `models/`, `designs/`, `stories/`, `tests/`, `launch/`, `decisions/` and `record/`, `record/track-record.md` included; not `factory/runs/` or `signals/`.
- Flags the whole words he, him, his, himself, she, her, hers and herself, any case, as a failure: `<file>: line <n> gives "<word>", a pronoun no cited file states; write the person's name, or they`.
- Lets through a word in backticks, a word inside double quote marks, and a word on a line whose `[E: path]` cites a file that holds the same word.
- Tried on a scratch copy: 19 lines today; none once F1 to F20 and K1 are applied.

On a yes to C2, each approved line from L1 to L5 ends with ` Check: the pronoun check in scripts/lib/workspace.mjs.`, or the combined ending if C1 is approved too. Until the code exists, the ending waits.

### 8. F1 to F11c, the grill record, session 1

Apply to `prds/PRD-001-grill.md`, in place, as shown in full in `pending-changes.md`? Recommended: yes, so session 2's grade covers both. You may answer line by line.

| Id | Line | Words before | Words after |
|---|---|---|---|
| F1 | 28 | He saw each before and after | Sam Rivera saw each before and after |
| F2 | 32 | made after he confirmed this record; He confirmed it again | made after Sam Rivera confirmed this record; Sam Rivera confirmed it again |
| F3 | 76 | answered every question himself. | answered every question. |
| F4 | 92 | where he said yes to each. | where Sam Rivera said yes to each. |
| F5 | 93 | where he said yes to each, as they stand. | where Sam Rivera said yes to each, as they stand. |
| F6 | 94 | on his yes. Their change log line was shown to him only in RUN-2026-12-20-8, as quoted in the RUN-2026-12-20-7 grade, and he said yes to it as it stands. | on Sam Rivera's yes. Sam Rivera saw their change log line only in RUN-2026-12-20-8, as quoted in the RUN-2026-12-20-7 grade, and said yes to it as it stands. |
| F7 | 95 | and he approves it again. | and Sam Rivera approves it again. |
| F8 | 96 | then applied on his yes; 79, 92, 94 and 95 with the fixes he gave. | then applied on Sam Rivera's yes; 79, 92, 94 and 95 with the fixes Sam Rivera gave. |
| F9 | 97 | applied on his yes. | applied on Sam Rivera's yes. |
| F10 | 98 | applied on his yes. | applied on Sam Rivera's yes. |
| F11 | 99 | applied on his yes to each; | applied on Sam Rivera's yes to each; |
| F11b | new, after 105 | | That confirmation came before RUN-2026-12-21-1, which put Sam Rivera's name where 11 lines of this session gave a pronoun no file states. |
| F11c | 10 | updated: 2026-12-20 | updated: 2026-12-21 |

Then, once the lines stand, a new confirmation in Sam Rivera's own words goes as the last line under Confirmation: `Sam Rivera, 2026-12-21, having read the record as it stands after RUN-2026-12-21-1: "<your words>" [E: Sam Rivera, 2026-12-21]`.

### 9. F12 to F14c, PRD-001's change log

Apply to `prds/PRD-001-guide-calendar-sync.md`, as shown in full in `pending-changes.md`? PRD-001 is approved, so this is Amber. Recommended: yes, applied together with session 2's amendments from RUN-2026-12-20-25, so one fresh grade covers both. Or now, on its own, saying whether it needs a fresh grade.

| Id | Line | Words before | Words after |
|---|---|---|---|
| F12 | 335 | shown before and after, he answered: | shown before and after, Sam Rivera answered: |
| F13 | 336 | shown each before and after, he answered: | shown each before and after, Sam Rivera answered: |
| F14 | 339 | Sam Rivera reversed his RUN-2026-12-20-10 ruling | Sam Rivera reversed their RUN-2026-12-20-10 ruling |
| F14b | new, first in the change log | | - 2026-12-21 · Change log, the lines for RUN-2026-12-20-11, RUN-2026-12-20-13 and RUN-2026-12-20-14: Sam Rivera's name, or their, where those lines gave Sam Rivera a pronoun no file states. Wording only: no rule, scope line, goal or claim changes. Shown each line before and after, Sam Rivera answered: "<your words>" RUN-2026-12-21-1. |
| F14c | 11 | updated: 2026-12-20 | updated: 2026-12-21 |

### 10. F15 to F18, the track record

Apply to `record/track-record.md`, as shown in full in `pending-changes.md`? The output contract keeps a row's call as called; F15 and F16 change one phrase in the Call column and leave the call, confidence and check date as they are. Recommended: all four. Or only F17 and F18, which touch notes.

| Id | Row | Words before | Words after |
|---|---|---|---|
| F15 | 40 | saved on an advance yes he never saw; note `RUN-2026-12-20-6` | saved on an advance yes Sam Rivera never saw; note `RUN-2026-12-20-6; wording fixed in RUN-2026-12-21-1, the call unchanged` |
| F16 | 50 | record edited after his confirmation; note `RUN-2026-12-20-7` | record edited after Sam Rivera's confirmation; note `RUN-2026-12-20-7; wording fixed in RUN-2026-12-21-1, the call unchanged` |
| F17 | 53 | his STORY-001 OQ3 ruling was reversed | Sam Rivera's STORY-001 OQ3 ruling was reversed; the note ends `; wording fixed in RUN-2026-12-21-1` |
| F18 | 57 | approved on his word, 2026-12-20; drafted for his yes | approved on Sam Rivera's word, 2026-12-20; drafted for Sam Rivera's yes; the note ends `; wording fixed in RUN-2026-12-21-1` |

### 11. F19 to F19c, IDEA-001

Apply to `ideas/IDEA-001-private-group-departures.md`? This reads "everyone in these files whose pronouns we don't know" as covering personas, which are composites.

| Id | Line | Words before | Words after |
|---|---|---|---|
| F19 | 36 | if she could take a deposit | if they could take a deposit |
| F19b | new, after 101 | | - 2026-12-21: wording only, in RUN-2026-12-21-1. Who it affects, the PER-002 line: the persona is a composite whose file states no pronoun, so it is now they. No claim or label changed. |
| F19c | 11 | updated: 2026-12-10 | updated: 2026-12-21 |

### 12. F20 to F20c, IDEA-002

Apply to `ideas/IDEA-002-guide-calendar-sync.md`? The last sentence names the interviewee, who keeps the pronoun the interview notes give.

| Id | Line | Words before | Words after |
|---|---|---|---|
| F20 | 39 | Waypoint is his only booking channel; when his shift changed; He said he will need sync once direct clients arrive. | Waypoint is their only booking channel; when their shift changed; The new guide interviewed said he will need sync once direct clients arrive. |
| F20b | new, after 105 | | - 2026-12-21: wording only, in RUN-2026-12-21-1. Who it affects, the PER-003 line: the persona is a composite whose file states no pronoun, so it is now they; the sentence on sync now names the new guide interviewed, whose pronoun the interview notes state. No claim or label changed. |
| F20c | 11 | updated: 2026-12-20 | updated: 2026-12-21 |

### 13. K1 to K1c, DEC-013, only if C2 is approved

Apply to `decisions/DEC-013-departure-end.md`? Not a slip: the guide's pronoun is stated, but the line has no citation, so C2 would fail it.

| Id | Line | Words before | Words after |
|---|---|---|---|
| K1 | 37 | costs her bookings [I] | costs that guide bookings [I] |
| K1b | new, after 55 | | - 2026-12-21: wording only, in RUN-2026-12-21-1. Options, row B's cost: "that guide" in place of a pronoun the line takes from Context, so the workspace check's pronoun rule passes. No claim or label changed. |
| K1c | 11 | updated: 2026-12-20 | updated: 2026-12-21 |

### 14. The public issue

Do you want the factory to hear about this as an issue? If yes, `issue-draft.md` is drafted in this folder in the fields of the "A skill got it wrong" form, scrubbed of Waypoint's names and figures, with the scrub list, and graded by verify-before-send before you post it yourself.
