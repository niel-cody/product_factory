# Sorting rules

How a finding gets its sort, its origin, its severity, whether it blocks, and what the verdict then is.

## Find the oracle

Search in this order, and cite the first that speaks: the story's criteria and example rows; the PRD's rules and words on screen; decisions; the approved design; the model; an outside standard or law that one of these commits to. Read the rest as well, because two that disagree is a finding in itself.

What the build does is never an oracle. Nor is what an engineer says it was meant to do, until it is written down as a decision.

| What you find | Sort | Where it goes |
|---|---|---|
| An oracle is broken, whether or not the story mentions it | bug | a bug file |
| It does what every source says, but could do it better | improvement | the verdict file; the owner decides |
| No oracle speaks, or two disagree | question | the owner, with options and a recommendation |
| It comes from a part the build notes or README call a stand-in | question | the owner: does the real one do it too? File a bug only if it does |
| Someone wants behaviour nobody has specified | idea | `feedback-to-idea` |
| The build is right and the scenario is wrong | scenario | `write-scenarios`, then run the row again |

An access problem is a bug if the PRD, story or design promises a standard. If nothing does, ask the owner once for the whole release ("Do we hold this product to WCAG 2.2 AA?"), not once per finding. The recommendation is yes.

## Where it came from

| From | Means | So |
|---|---|---|
| code | The sources were right; the build is not | engineers fix it |
| story | The PRD said it; the story dropped it | `log-correction`, against `prd-to-stories` or `check-basis` |
| PRD | The PRD was silent or wrong | `log-correction`, against `write-prd` or `grill-me` |
| design | The screen was wrong or missing a state | `log-correction`, against `prd-to-prototype` or the design review |
| regression | It worked on an earlier build | name that build |
| environment | A setting, data or outside service where the product runs | name it |

Not sure? Write `unknown`. A guess sends the correction to the wrong skill.

## Severity, by harm

| Severity | What happens to someone |
|---|---|
| critical | The wrong money moves; someone's safety is at risk; personal data reaches the wrong person; or a booking, order or record is lost |
| high | A person cannot finish the job, and there is no way round |
| medium | They can finish, but only by a way round, or they are told something wrong |
| low | It looks or reads wrong; nobody is stopped or misled |

Judge the harm when it happens. How often it happens is a separate matter.

## Seen, and confidence

Write `n of m tries`. Once is low confidence; two or more, but not every try, is medium; every try, of three or more, is high. **Reproduced** and **confirmed** both mean seen at least twice.

## What blocks

Only these four. "It feels bad" is not one of them.

| Rule | It blocks when |
|---|---|
| B1 | It fails an approved criterion, and it was reproduced |
| B2 | It lets through something a rule forbids |
| B3 | It fails a row marked as money, permission, safety or personal data |
| B4 | It is critical, and confirmed |

B2 and B3 block after one sighting, because the harm is too great to wait for a second. The count is still written beside it. A critical fault seen once that meets neither is `unconfirmed`: it keeps the verdict off Green and goes to the owner at once.

## The verdict

Take the first that fits.

- **Red.** Any blocking bug is not closed. Accepting it does not turn it Amber; a person may still choose to ship, and that decision is recorded. If the owner says the behaviour is right after all, the rule changes, not the verdict: once the changed rule is in the spec, sort the finding again against it. A rule changed because of a test goes through `write-prd` like any other: it gets a decision number and a change log line that names every rule touched, and each story and model that repeats the old rule is listed for the owner.
- **Amber.** Any of these: a row did not pass on this build; a question is open; a critical fault is unconfirmed; a money, permission, safety or personal data row passed but no person has looked at it; a known fault has no written acceptance from the owner.
- **Green.** Every row passed on the named build, with evidence, and each accepted known fault is listed.

Improvements and ideas never change the verdict.

## Worked examples

Made-up sightings, held against Waypoint's PRD-002.

| Seen | Oracle | Sort | Severity | Blocks |
|---|---|---|---|---|
| A support agent removes a guide's calendar, 3 of 3 | PRD-002, Who may change it: only the guide can | bug, from code | high | B2 |
| A busy time ending at 09:00 closes the 09:00 departure, 3 of 3 | PRD-002 rule 11: times that only touch do not overlap | bug, from code | medium | B1, if an approved criterion says so |
| An event's title shows on the guide calendar, 1 of 4 | PRD-002 rule 5: never stores or shows a title | bug, from code | medium: only the guide saw it | B2 |
| "Last read" shows the time but not the day | Rule 18 asks for when it was last read, and does not say how | question: is a time alone enough? Recommend showing the day too | | no |
| A guide wants calendars read every five minutes | Rule 8: every 30 minutes, and it does that | idea | | no |
