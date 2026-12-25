---
name: win-loss
description: >-
  Finds out why customers chose you or somebody else, from a CSV of closed deals and any notes. Tests
  each recorded reason, counts the patterns and suggests who to interview. Use for "why are we losing
  deals", "win-loss review", "why did they pick a competitor", "is it really the price". Do NOT use to
  score a release (metrics-review), to log one customer's feedback (feedback-to-idea) or to track a
  rival's pages (competitor-watch).
license: Apache-2.0
metadata:
  tier: job
  stage: discover
  station: "1"
  status: new
  tested-on: claude-opus
---

# Win-loss

## What it is

A one-page answer to "why do we win and why do we lose?", from deals that have closed. A deal is any choice between you and something else: a contract, a sign-up, a supplier who joined or left. It speeds up the quarterly win-loss review.

The one principle: **the recorded reason is where you start, not what you conclude.** Someone picked it from a list, in a hurry, after the loss. "Price" is the easy one to pick. When the notes say something else, the notes win.

## The map

| Reads | Writes, in the run folder |
|---|---|
| The CSV of closed deals and its note, through the metrics adapter, or where the person says it is | `coded.csv`: deal id, driver, backing, and the words that decided it |
| Notes on those deals: a column, a file, a call summary | `win-loss.md`, 600 words at most |
| The last `factory/runs/*/win-loss.md` | One row in `record/track-record.md` |
| Ideas in every state, `context/strategy.md`, `context/segments.md` | |

Drivers, the report layout and the question guide: [report format](references/report-format.md).

## Mode

- **Alone (Green, `write-workspace-draft`):** reading, coding, counting, writing the report and the question guide.
- **A person does the interviews.** You suggest who and what to ask. You never contact a customer (`publish-or-send`, Red) and never write up a call that did not happen.
- **No names.** Customers appear by deal id or as a kind ("a small supplier"). Sellers do not appear, and no table splits results by seller, because the file cannot tell a weak seller from a hard patch. If a note blames someone, code what went wrong and leave out who.
- If the CSV holds names, emails or phone numbers, work from the other columns and tell the person which to remove.

## Workflow

1. **Say what the data can support.** Count the deals won and lost, the window, the blank reasons and the deals with a note. Say whether deal size is known, because ten small losses and one large one count the same here. Then write, before any finding, what this file can answer and what it cannot. **No wins, no analysis:** without wins you cannot tell why you lose from what is true of every deal, so stop and ask for a sample from the same window. Fewer than 10 of either is a thin read: say so at the top. Done when the "what this can tell us" lines are written.
2. **Show the plan.** The window, how the deals split (by kind of customer, by rival), the least count for a pattern (five unless the person sets another), and the last report to compare with. Set the count now, before you see the results. Done when it is shown.
3. **Test each reason.** For every deal, wins too, hold the recorded reason against the note, the dates and the stage it closed at. Does the note name something else? Did the rival they chose cost more, when the reason says price? Did they leave before the thing they are said to have left over? Mark the deal **backed** when a note or a fact supports the driver, or **recorded only** when nothing but the drop-down does. Done when every deal has a mark.
4. **Give each deal one main driver:** product fit, sales experience, price or packaging, competitor. Choose the one without which the result would probably have changed. What fits none, or has no reason and no note, is **unclassified**. Never guess to fill the row. Write the deciding words in `coded.csv`. Where several deals share a cause inside a driver, fill `cause` too, and mark `cause_from`: **said** when the note names it, **our reading** when you inferred it. Done when every id in the CSV is there once.
5. **Count.** Run `node <this skill>/scripts/count-deals.mjs <deals.csv> <coded.csv> --by <column> --min <the count from step 2>`. It checks the ids match, counts drivers in wins and losses, and shows what each recorded reason became, and marks each driver and each cause **pattern** or **watch**. A cause that reaches the count only with your own readings is a **pattern on our reading**, and the report's answer says so. Run it once for each split agreed at step 2. A pattern inside one group needs the same count of its own. Without Node, count by hand and show the working. Done when every count in the report comes from this output.
6. **Read the patterns.** A driver matters when it shows up in losses and not in wins. If it is just as common in both, say it does not explain the losses. For each pattern: what is underneath it, which idea or bet already covers it, and which part of it that work will not reach. A quarter or more unclassified is a finding: we are not asking, or not writing it down. Compare with the last report, using the same drivers and the same count. Done when each pattern has its count, its wins and its match.
7. **Suggest two or three interviews.** Pick deals that would change the answer: a loss inside the biggest pattern, a recorded-only loss, a win against the same rival. For each, say why this one. Add the short question guide. Done when each pick names what it would settle.
8. **Check and hand over.** Check the report against the definition of done and hand it to `verify-before-send`. A problem no idea covers goes to `feedback-to-idea`. Done when it is with the grader.

## Definition of done

- What the data can and cannot support comes first.
- Wins were read beside losses, with both counts shown.
- Every deal has one driver, or is unclassified, and is marked backed or recorded only.
- Every split agreed at step 2 is in the report. Every cause says how many said it and how many are our reading.
- Every pattern meets the count set at step 2. Everything below it is called a watch item.
- Recorded reasons and tested reasons are shown side by side.
- No customer or seller can be picked out.
- Two or three interviews are suggested, none written up.
- 600 words or fewer, and compared with the last report or marked as the first.

## Output contract

The report makes one call: the main reason we lose. Its header and the track record row carry:

- **Baseline:** deals won and lost in the window, and what the recorded reasons said.
- **Trade-off:** what acting on this driver leaves alone, with the next largest driver named.
- **Confidence:** a band, and what would change it. Low when under half of the losses behind the call are backed, or when either side has fewer than 10 deals.
- **Check date:** the next review, usually a quarter on, reading the same driver's count.

## Teach notes

What each step does, why it matters and what to watch for: [teach notes](references/teach.md). When `.factory/config.yaml` has `teach: true`, add each step's note after it.
