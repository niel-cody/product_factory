# The correction line, the check and the issue draft

The formats log-correction writes, how to sort and match a correction, and what to take out before anything leaves the workspace.

## The line

One line per correction, appended at the end of the skill's log, in the shape the factory's own logs already use (see prd-to-stories's [corrections.md](../../prd-to-stories/references/corrections.md)):

```
- <date>, <run id, or the artifact id when there was no run>: <what was wrong, the wrong part quoted>. Became: <what the person changed it to>. <Slip: rule at file, section | Gap: no rule covers it | Preference>.
```

On a second sighting, the new line ends with the check it became, and the earlier line gains the same ending:

```
- 2026-12-21, RUN-2026-12-21-1: no story showed its size, so "9 S, 1 M" traced to nothing. Became: a size line on every story. Gap: no rule covers it. Check: the size line, story-contract.md, contract check 13.
```

Rules for the line:

- **Quote the wrong part and the fix**, short, word for word. A paraphrase hides the very words the next reader needs to recognise a repeat.
- **One problem per line.** A person who fixed three things gave three corrections.
- **No private work in the line** when the skill lives in a shared install or the public repo: scrub it as below and keep the shape of the mistake.

## A new log

When the skill has no `references/corrections.md`, start one:

```
# Corrections: <skill>

What people and graders changed in this skill's output. One line each: date, what was wrong, what it became. A correction seen twice is written into the skill as a check, and its line names the check.

## Log
```

## Sorting

| Sort | Test | What follows |
|---|---|---|
| Slip | The skill carries the rule, and the output broke it. Cite the file and section | Counts towards a check. A second slip on the same rule usually means the rule is in the wrong place or worded too softly: the check moves or sharpens it |
| Gap | No file in the skill or `standards/` holds the rule. Quote the person's own words for it | Counts towards a check. The check is the missing rule |
| Preference | The person says it is how they like it, not a rule for everyone | Logged, marked Preference, never counted towards a check. Offer to record it in the workspace's own `councils/` or context files instead |

Ask the person when the sort is not clear. "Would you want every user of this skill to get it this way?" separates a rule from a taste.

## Matching

- Same skill, same problem in meaning. "Sizes missing" and "no S or M on the story" match; "sizes wrong" and "sizes missing" do not.
- Read the whole log, checks included. A correction that matches a line already paid off by a check is a slip against that check: say the check did not hold, and draft a sharper one.
- A match in the public repo's log for the same skill counts as a sighting too; cite it.

## The check

Draft it as a before and after of the exact part of the skill it changes:

| Field | Holds |
|---|---|
| Where | `SKILL.md` workflow step n, a definition of done bullet, or the reference section that holds the rule |
| Before | The current text, word for word |
| After | The text with the check, one sentence that carries its reason |
| Pays off | The log lines it answers |

Keep the skill under its line limits; if the check would push it over, put it in the reference the step already links to.

## Escaped gaps

A bug found in testing or after release whose cause was a missing rule in a story or PRD is logged against the check that should have caught it, with its gap kind:

| Gap kind | Should have been caught by |
|---|---|
| Refusals, edges, who and where, states and timing, knock-on effects | grill-me's gap lenses for a PRD rule; check-basis for a story's criteria |
| Meaning: the rule is there, but rests on a wrong guess about what a customer's word means | grill-me's check on a customer's meaning |

Three escaped gaps of one kind at the same check draft a new check there, because the lens is being walked but not deeply enough.

## Scrubbing

Before an issue draft, or a line meant for a shared or public log, take out:

- The product's name, people's names, customers, partners and suppliers. Use "the product", "a guide", "a customer".
- Figures, prices, dates of real events and quotes from signals. Keep the shape: "a count from a CSV" rather than the count.
- File contents beyond the wrong part. Keep the skill's own text and the rule's citation, which are public.

List every item taken out in the scrub list shown to the person, so they can check nothing private is left and nothing needed is gone.

## The issue draft

`issue-draft.md`, in the order of the "A skill got it wrong" form:

```
Which skill: <name>
What it did: <the wrong part, scrubbed>
What it should have done: <the fix, scrubbed>
Evidence: <the rule's file and section, or "no rule covers it"; the matching log lines>
Agent and model: <as the person ran it>
```
