# The checks

Three short checks find the breaks. Work through them for this release's terms and invariants only. The examples are invented, for shape.

## 1. One word, one meaning

Take each term the invariants use and look it up in the PRD, its decisions, the earlier models and the glossary.

| Raise a row when | Example |
|---|---|
| One word means two things | "Block" is a guide's own mark in the glossary and a calendar's busy time in a rule |
| Two words mean one thing | A departure is "closed" in one rule and "blocked" in the next |
| One quantity has two formulas | A payout is the fare less commission in one file, and less refunds too in another |

If a tester would pass the feature on one meaning and fail it on the other, it is a break. If only the wording differs, it is a proposed change. The owner picks the meaning, not you.

## 2. The worked numbers

Write what must always be true as one line of arithmetic: "seats sold + seats held + seats free = maximum group size". Then pick three to six cases.

Start with the normal case. Then ask which of these could make the line false, and take the likeliest:

| Moment | Example |
|---|---|
| Two at once | Two checkouts for the last seat |
| Late | A calendar read lands after a booking |
| Undone | A traveller cancels after the close |
| Halfway | A payment times out |
| Edge of time | A busy time ends the minute a departure starts |
| Person changes | A guide loses access with departures still open |
| Runs out | A hold lapses after 48 hours |

- Look at all seven; write only the ones that test the rule. Leave the rest out without a note.
- Mark the case most likely to break the rule `Hardest:`. If a seventh case also breaks it, replace a case that holds, because a break is never left out to save space.
- Use figures from the sources where they exist, and call the rest example numbers.
- Work out the sum in every row. "Holds" follows from the numbers, never from how the rule reads.

## 3. Contradictions

Set each invariant against every PRD rule, decision and earlier invariant that shares a term with it.

| Verdict | Means | Goes where |
|---|---|---|
| Holds | Both can be true in every case worked | Counted in the header |
| Changes | An earlier rule has to change for this one | A row, with the change and why |
| Breaks | Some case makes one true and the other false | A row, with the case |

## Silence is a finding

When the sources say nothing about a case, do not write a rule and do not reason it away ("the next read fixes it"). Raise a row with the case and the question. A guess reads as the owner's choice, and the build then tests it as if it were one.
