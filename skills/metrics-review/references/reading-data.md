# Reading data without fooling yourself

Use at step 3. Write in `numbers.md` which traps you checked and what you found.

## The traps

| Trap | How to check | What to do |
|---|---|---|
| **Test and staff accounts** | Ask how they are marked. Look for one account with far more activity than the rest | Leave them out of both windows, and say how many |
| **Time zones** | Compare the zone in the export's note with the one the baseline used | Count both windows in one zone; if you cannot, say how many rows sit near midnight |
| **Part periods** | Are the first and last days complete? Do late records still arrive? | Compare whole periods of equal length, or use rates |
| **Unequal windows** | A total over 12 weeks against a total over six | Compare rates; never halve or double a total |
| **Small samples** | Put the counts beside every rate. How many cases turn the verdict? | Three or fewer: call it close, confidence low |
| **Who is missing** | People who left, were never invited, or whose events were not recorded | Count against everyone who started, not only those who stayed |
| **A changed definition** | Did a tag, form or rule change between the windows? | Recount the earlier window the new way, or say they cannot be compared |
| **Repeated rows** | The script counts exact repeats | Find out whether they are real before removing any |
| **Season** | Is the comparison window from another time of year? | Compare with similar people outside the release over the same weeks |
| **More than one change** | What else shipped, or changed in price or policy, in the window? | Name it in the reading |

## Counting with the script

```
node read-export.mjs <file.csv>                          rows, columns, blanks, repeats
node read-export.mjs <file.csv> --date day               the first and last date
node read-export.mjs <file.csv> --by cause               rows for each value
node read-export.mjs <file.csv> --sum bookings --where group=pilot
node read-export.mjs <file.csv> --distinct guide_id      how many different values
```

`--where` can repeat, and takes `=` or `!=`. The script never drops a row or guesses at a value: a cell that is not a number is reported and left out of the sum. Copy the command and its answer into `numbers.md`, so anyone can run it again.

## A second way to count

- From another source: bookings from the booking export, then from the payments one.
- By another route: the total, then the sum of the parts.
- By hand: 20 rows read one by one, to see whether the rule counts what you think it does.

The figures agree when any gap is explained, not when it is small.

## How close is it? An example from PRD-002

The target is 1.75 double-bookings per 100 or lower. At the old pace, six weeks bring about 620 bookings, half of the 1,240 seen in 12 weeks.

| Double-bookings | Per 100 | Verdict |
|---|---|---|
| 10 of 620 | 1.61 | hit |
| 11 of 620 | 1.77 | missed |

One booking turns the verdict. It is still a hit or a miss, because the line was set in advance. But the page says the result is close, and the confidence is low.

## How much can the release claim?

| What you have | What you may say |
|---|---|
| Before and after only | "It fell while calendar sync was on" |
| Before and after, and a similar group that did not change | "It fell for these guides and not for similar ones" |
| People assigned at random to have it or not | "It caused the fall" |

The PRD-002 baseline runs from 30 November to 21 February and its pilot runs from May. So season is a rival explanation from the start. Solo guides outside the pilot, over the same weeks, are the group to compare with.
