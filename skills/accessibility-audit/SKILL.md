---
name: accessibility-audit
description: >-
  Audits a build or prototype against WCAG 2.2 AA by hand: keyboard, focus, names, contrast, zoom, target
  size, motion, errors, words. Says what each problem stops a person doing and what was not tested. Use for
  "is this accessible", "check the contrast", "does this work by keyboard". Do NOT use to run scenarios
  (exploratory-qa), try the job as a persona (persona-uat), critique a design (design-lens-review) or file
  findings (tests-to-bugs).
license: Apache-2.0
metadata:
  tier: job
  stage: verify
  station: "13"
  status: new
  tested-on: claude-opus
---

# Accessibility audit

## What it is

Part of station 13. It speeds up the access check before a release, which is often left out because nobody has a day for it. It walks each flow the way someone without a mouse, without sight of the screen, or with the page zoomed in would.

The one principle: **report what a person cannot do, and only what you saw.** "Fails 4.1.2" gets argued about; "a guide using a screen reader hears four buttons with the same name" gets fixed. An audit finds problems. It never proves there are none, so this one never says a product conforms.

## The map

| Reads | Writes |
|---|---|
| The running build, or the prototype in `designs/PRD-n/`, in a browser; its page source; screenshots | For a build: `tests/REV-n-accessibility.md`, through the docs adapter |
| The PRD and stories, for the flows and any access standard they promise | For a prototype: `designs/PRD-n/REV-n-accessibility.md`, through the designs adapter |
| `context/personas/`, for how the people in those flows work | One row in `record/track-record.md` |
| An earlier audit of the same flows, only after this one's findings are written | |

## Mode

| Action | Class | Light |
|---|---|---|
| Read, walk the flows on a test build, write the draft audit | write-workspace-draft | Green |
| Change an audit a person approved | amend-approved-artifact | Amber: show before and after, and wait |
| Submit a form or change data in a live product | default | Amber: name the page and the action, and wait |
| Send the audit outside the workspace | publish-or-send | Red |

It never changes the build. Filing the findings belongs to `tests-to-bugs`.

## Workflow

1. **Fix what is audited.** Name the build and its version, the flows from the PRD, and every state in them, refusals and empty states included. Say what you have: a browser, page source or screenshots only. Each check below lists what it needs; one you cannot run goes straight to Not tested. Done when the build, pages and means are written.
2. **Show the plan.** List the flows in order of harm (paying, signing in, personal data, safety first), the pages, and the checks that cannot run. Done when the person confirms, or under `run-the-line` when the plan is in `input.md`.
3. **Walk the ten checks, in order, on every flow.** Follow [the checks](references/checks.md): keyboard only; focus order and visibility; names, roles and states; announced changes; contrast; zoom and reflow; target size; motion and timing; errors and labels; words. Keyboard comes first because a flow that fails there stops the most people. Write each problem down as you see it. Done when every check on every flow reads problem, no problem seen, does not apply or not tested.
4. **Measure contrast.** Take the two colours from the computed styles, or from the pixels of a screenshot, and run `node scripts/contrast.mjs <text colour> <background>` from this skill's folder. Record both colours and the ratio. Check hover, focus, error and disabled-looking states too. Done when every pair used for text, control edges, icons and focus has a ratio.
5. **Scan last.** If an automated scanner is to hand, run it now, so its list does not steer the walk. Confirm each result by hand before it becomes a finding. Write in the audit that a scan finds a minority of the problems. Done when each result is a finding, a repeat or a false alarm, or the audit says no scan was run.
6. **Write the findings.** Use the format in [the checks](references/checks.md): the page, the element, what a person cannot do, the criterion with its number and level, how it was seen, the smallest fix. One cause in a shared component is one finding that lists its pages. Rank by the severity table in `tests-to-bugs`' [sorting rules](../tests-to-bugs/references/sorting-rules.md), by what the problem stops someone doing: a level A failure on a decorative image can be low, and a level AA failure that hides the pay button is high. Done when every problem is in a finding.
7. **Say what was not tested.** List each check, page and state that did not run, and why. Unless a person did it, always list: use with real screen readers and other assistive technology, and use by disabled people. Name the one test that would teach most. Done when the Not tested list accounts for every gap in step 3.
8. **Check and hand off.** Check the file against the definition of done, write the track-record row, and hand the audit to `verify-before-send` as a separate pass. Offer `tests-to-bugs` to sort the findings. For a prototype, offer `prd-to-prototype` for the fixes. A correction goes to `log-correction`. Done when the grade is pass.

Split work: on more than three flows, give each flow to one sub-agent with the checks, then merge findings that share a cause. Without sub-agents, take the flows in turn.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- The top names the build and version, the date, the pages and states, and the means used.
- All ten checks have a result for every flow, or a line under Not tested.
- Every finding has all six parts, and a stranger could see it again from "how it was seen".
- Every contrast finding has two colours and a measured ratio; none says "looks low".
- Severity follows what the person cannot do. Every scan result was confirmed by hand.
- The words "compliant", "conforms", "accessible" and "passes WCAG" are not used about the product.
- The audit is 900 words or fewer, the findings table included and its rules and marks not counted. Cut in this order: low findings to one line each, then repeats. Never cut a high finding or the Not tested list.
- Frontmatter is valid: `type: review`, the next free REV number, `links` to the PRD and the stories covered, `station: verify` for a build or `design-review` for a prototype. "How it was seen" carries `[E: <file>]`, naming the screenshot or screen file that shows it, or `[E: <name>, <date>]` where a person saw it; `evidence` is counted from the labels.

## Output contract

The call is the severity of the findings and which to fix first. It is not a release verdict; `tests-to-bugs` gives that.

- **Baseline**: flows, pages and states checked, by which means, and findings by severity.
- **Trade-off**: what the Not tested list leaves unknown, and what fixing the top findings delays.
- **Confidence**: a band, low if only source or screenshots were read, and what would raise it (a session with someone who uses a screen reader every day).
- **Check date**: when the next build is due. Read then: which high findings are gone.

One row in `record/track-record.md`, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.
