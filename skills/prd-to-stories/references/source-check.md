# The source check

One fresh reader checks each story against its PRD, once. The author rereads what they meant; a newcomer reads only the page. The question is simple: **does this story contradict its PRD, or miss something in it?**

It runs on a cut or a re-cut. A story reworked after a grade goes straight back to the grader.

## What the reader gets

The story's path and the PRD's path, nothing else. The reader opens the decisions, models and screens the two cite. They do not get the plan or your notes, because those explain what the story was meant to say. They may open another story only to confirm that it holds something this one names. They change no file.

## The six checks

| Check | Fails when |
|---|---|
| **a. Says what the rule says** | A criterion, row or brief line contradicts the rule it cites, drops a condition that changes the result, or gives one person's right to another |
| **b. Nothing missed** | A PRD rule changes what happens in one of these criteria, and neither the story nor a story it names covers it. Read every rule, cited or not |
| **c. Results follow** | An example's result does not follow from its rule, or a value has no source and is not marked `illustrative` |
| **d. Screen words match** | Words the PRD gives are changed, cut or made up |
| **e. Questions are open** | A source already answers an open question, or the story quietly answers one the PRD leaves open |
| **f. Exclusions land** | A story named in Out of scope does not hold the thing, or the PRD puts the thing in this story |

Style, wording and length are not findings. A fail names something that would make a builder build, or a tester expect, the wrong thing.

## What comes back

One line per fail, worst first: the check, the place, what is wrong and the fix. An example, for a solo guide's calendar closing a departure:

```
STORY-091
- a · AC3 opens the departure when the busy time goes. Rule 3 says only when nothing else closed it. Add "and nothing else" to the Given.
- c · E3 says closed. Busy from 13:00 only touches a departure ending 13:00, so Rule 2 leaves it open.
Not read: none.
Passes: b, d, e, f
```

## After the check

1. Keep each list as returned in `source-check.md` in the run folder, with the fix beside each line. The grader may read it.
2. Fix each fail once, by correcting the line or cutting it. Never fix by adding a note about the rule. If the fix pushes the story past 700 words, split the story.
3. Run both scripts again, then go to the grader. There is no second check: a loop of checks adds words faster than it removes faults.
4. A fail you cannot fix, or do not agree with, becomes an open question with an owner and a date. So does any place where the PRD contradicts itself.
5. A gap in the PRD's rules goes to `grill-me` or the PRD's owner. The answer becomes a rule in the PRD, never a ruling kept in a story.

## Without sub-agents

Finish every story first. Then reread the PRD's rules from the top and run the same six checks on each. Mark the list `source check ran in the same context`, tell the grader, and never report it as an independent check.
