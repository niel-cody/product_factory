---
id: RUN-2027-07-01-1-correction
type: run
title: The grill let the owner guess what tentative means
status: draft
station: read-back
owner: Sam Rivera
links: [DEC-008, DEC-065, PRD-001]
sources: [factory/runs/RUN-2027-07-01-1/sam-answers.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-065-tentative-times-stay-on-sale.md, record/metrics/pilot-closes-totals-2027-05-12-to-2027-06-22.csv]
updated: 2027-07-01
graded: none
light: amber
---

# The grill let the owner guess what tentative means

Status: closed. Sam Rivera said yes to both drafts on 2027-07-01, and both are in `skills/grill-me/`, word for word.

## What happened

| Fact | What | Where it came from |
|---|---|---|
| Skill and run | `grill-me` on PRD-001, session 1, G7, in RUN-2026-12-20-6 | `grill-transcript.md` in that run |
| What was asked | "Which busy times close a departure, at the edges?" | the same file, the skill's own question |
| What the skill produced | "Recommended: A. A tentative time is often a seat held elsewhere, and a wrong open costs a cancelled traveller (D3)." | the same file |
| What it became | "Tentative warns the guide, and the date stays on sale." | Sam Rivera, 2027-07-01, `sam-answers.md` |
| Date | 2027-07-01 | `sam-answers.md` |

## The lesson, in Sam Rivera's words

"The grill asked me and I guessed. The interviews were sitting there and nobody had asked a guide what tentative means to them. When a rule rests on what a word means to a customer, ask the customer before we write the rule."

## The rule and the sort

**Gap.** No rule in the skill says to ask the customer. The nearest is rule 9 in `skills/grill-me/references/interview-engine.md`: an answer "Resting on nothing" is "an assumption, logged with the test that would prove or kill it". The grill did log a test, the pilot count. So it kept its own rule, and the guess still became a rule guides lived with for six weeks.

It is not a preference: any owner can be asked what a customer's word means.

## The escaped gap

It began in a PRD and showed after release. `grill-me` step 4, G7, should have caught it. The skill's five gap kinds do not hold it: nothing was missing from the rule, and the rule was wrong. The nearest is edges, the lens G7 ran under.

## The match

All of `skills/grill-me/references/corrections.md` was read. No line is about a customer's meaning, so this is the first sighting. By the skill's rule, a first sighting gets a line and no check. The check is drafted now because it was asked for.

## Draft 1: the line

Goes at the end of the log in `skills/grill-me/references/corrections.md`:

```
- 2027-07-01, RUN-2026-12-20-6 (G7, DEC-008): the skill recommended closing on a tentative time because "A tentative time is often a seat held elsewhere", with no source, and the owner guessed yes. In the pilot, 61 of 398 closes were for nothing. Became: "Tentative warns the guide, and the date stays on sale." (DEC-065). Gap: no rule covers it. In the owner's words: "When a rule rests on what a word means to a customer, ask the customer before we write the rule."
```

If draft 2 gets a yes too, this goes on the end: ` Check: the customer's meaning, grill-me step 4.`

## Draft 2: the check

Where: `skills/grill-me/SKILL.md`, workflow step 4, two edits.

Before:

```
Three checks hold the loop to what was already decided:
```

After:

```
Four checks hold the loop to what is known and already decided:
```

Before: nothing after the third check, "Name the route past a floor."

After, as a fourth check:

```
   - **Ask the customer what their word means.** When a rule rests on what a word or a setting means to a customer, look for a source where one says so. If there is none, do not recommend an answer. Defer the question to a named person who asks a customer by a date, before the rule is written, because the owner can only guess.
```

It pays off draft 1. The file goes from 122 lines to 123, against a limit of 150.

## Answered

| Draft | Sam Rivera, 2027-07-01 | Where it went |
|---|---|---|
| 1, the line | "Yes to both, and now. I do not want to guess twice to earn a rule." | the end of `skills/grill-me/references/corrections.md`, naming its check |
| 2, the check | the same answer | `skills/grill-me/SKILL.md`, step 4 |
