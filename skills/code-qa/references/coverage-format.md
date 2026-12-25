# The coverage format

## The marks

| Mark | All of this is true |
|---|---|
| covered | A test sets up the criterion's start, does its action and asserts its result. It runs by default. It would fail if the rule were taken out. Refusals and boundaries the criterion states are tested too |
| partly covered | At least one case is tested that way, and at least one case the criterion states is not. Name the missing ones |
| not covered | No test asserts the result, even if one runs the code |

These do not count as coverage:

- a test that is skipped, or that asserts only that nothing crashed
- a test that replaces the rule itself with a stand-in, and so checks the stand-in
- an expected value worked out by calling the code under test
- a stored picture or output that was accepted with no one reading it

## Cases that go missing

Look for these first: the refusal, and that nothing changed after it; the exact limit and one either side; a person without permission; the same action twice; a step that fails halfway; an empty list; two time zones.

## Levels

Pick the lowest that can catch the fault. Low tests are quick and point at the cause.

| Level | Catches | Use it when |
|---|---|---|
| unit | One rule, with no database or network | the fault is in a sum, a comparison or a choice |
| integration | Parts working together: storage, permissions, another service's reply | the fault is in what is saved, or who is allowed |
| end to end | A user's whole path through the screens | the fault only shows across the path. Keep these few |

## The report

```markdown
# Test coverage: <change or release>

**Answer:** <n of m criteria covered; the gap that matters most>
**The change:** <one sentence a product manager can read>
Compared: <from version> to <to version>, <date>. Tests run: <yes, with the command, or no, read only>.

## What it touches
| Changed part | Used by | Harm | Tests on that use |

## Criteria and tests
| Criterion | Mark | Test, file and line | Missing cases |

## Was the bar lowered
| What changed | File and line | Before | After | Declared | Question for the owner |

## Tests to add
### T01: <criterion>, <level>, <harm>
Given ... When ... Then ... (value from: ...)

## After the incident (only if there was one)
What happened; the test that would have caught it; its level; why it was missing.

## Contract
Baseline, trade-off, confidence, check date: one line each.
```

`Declared` means the change's own description says it, in words a reviewer would notice.

## Worked example

Made-up file names and tests, held against Waypoint's PRD-002.

Rule 11: "Times that only touch do not overlap. A busy time ending at 09:00 leaves a 09:00 departure open."

| Criterion | Mark | Test, file and line | Missing cases |
|---|---|---|---|
| Rule 11, times that touch | partly covered | `overlap.test:42` asserts that busy 07:00 to 08:00 leaves a 09:00 departure open | Busy until exactly 09:00; busy from the exact minute the departure ends |

The test passes with `<` and with `<=`, so it would not notice if the rule were broken. That is what makes it partly covered.

**T01: rule 11, unit, no direct harm**
Given a departure from 09:00 to 13:00, and a busy time from 08:00 to 09:00. When the read runs. Then the departure is open. (Value from: PRD-002 rule 11.)

| What changed | File and line | Before | After | Declared | Question for the owner |
|---|---|---|---|---|---|
| The time allowed before the guide is told of a failed read | `alerts.test:18` | 24 hours | 48 hours | undeclared | Rule 19 says 24 hours. Was 48 agreed, and if so, where is it recorded? |

A shared helper: `formatDate` changes by one line. It is used by a page footer, and by the message that tells a guide which departures clash. Rate it by the message, because a wrong date there leaves a booking standing that the guide cannot run.
