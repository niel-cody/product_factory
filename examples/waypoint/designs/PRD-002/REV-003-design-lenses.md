---
id: REV-003
type: review
title: Design lens review of the calendar sync prototype
status: in-review
station: design-review
owner: Sam Rivera
links: [DES-001, PRD-002]
sources: [designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, prds/PRD-002-calendar-sync-for-solo-guides.md, signals/2026-11-20-competitor-pricing.md, signals/2027-03-22-engineering-price-after-design-review.md]
evidence: 0.62
updated: 2027-03-24
graded: pass
light: green
---

# Design lens review of the calendar sync prototype

## Verdict

**Pass with changes. Confidence medium (0.6). Open blockers: 0.**

The four lenses ran as separate sub-agents.

A guide can finish every main flow (review transcript). The weak spot is the clash list: its one button puts a time back on sale, and the screen says so only after the tap (review transcript). Signed as it stands, a guide could reopen a day they have already sold. [I]

## What was reviewed

DES-001 as updated 2027-03-19, in prototype mode. All 20 screens were judged, against PRD-002 as it stood on 18 March. The product is not built, so it was not reviewed.

## Success criteria

Written before any member spoke on 2027-03-22. The bar: no open blocker, and every major changed.

1. A guide connects a calendar with no help and can say, before connecting, what Waypoint keeps and when each thing is deleted.
2. From any screen a guide can say which departures are closed, and whether their calendar or they closed them.
3. A guide with three clashes can deal with each one, by keyboard alone or by screen reader, without cancelling a booking by mistake.
4. A guide never puts a taken time back on sale without having seen that it will reopen.
5. A guide knows when a calendar has stopped being read, and what to do about it.

## Who sat

| Member | Kind | File | Mark | Why seated |
|---|---|---|---|---|
| Accessibility and inclusion | lens | `councils/lenses/accessibility-and-inclusion.md` | | Every guide who syncs uses these screens |
| Content and plain language | lens | `councils/lenses/content-and-plain-language.md` | | Many words are drafted |
| Interaction and feedback | lens | `councils/lenses/interaction-and-feedback.md` | | Reads change departures with nobody watching |
| Usability heuristics | lens | `councils/lenses/usability-heuristics.md` | | A guide decides clashes under pressure |

**Left out:**

- Cognitive load and attention: usability heuristics covers the guide under pressure.
- Information design: there are no figures to compare.
- Research rigour: the PRD already tests with five guides.
- Systems and consistency: there is no earlier design to match.

**Not in the room:** none; every lens these screens need has a file.

## Comparison

Skipped: the workspace holds no competitor's screens, only that Trailhaus reads a guide's calendar every 15 minutes. [E: signals/2026-11-20-competitor-pricing.md]

## Verdicts

| Member | Verdict | Screens judged | Core reason |
|---|---|---|---|
| Accessibility and inclusion | pass with changes | 20 of 20 | Weaker for someone who cannot see the screen change (review transcript) |
| Content and plain language | pass with changes | 20 of 20 | Short, honest words that fall short where the guide has to act (review transcript) |
| Interaction and feedback | pass with changes | 20 of 20 | Answers get lost once the guide leaves the screen (review transcript) |
| Usability heuristics | pass with changes | 20 of 20 | The clash button does not say what it does (review transcript) |

## Findings

One row for each finding, whoever raised it (review transcript). A is accessibility, C content, I interaction, U usability.

| # | Severity | Where | What is wrong | Raised by |
|---|---|---|---|---|
| 1 | major | `clashes.html` | Sat 15 May has two busy times, and nothing shows what happens after one is marked | A, I, U |
| 2 | major | `clashes.html` | "This is my Waypoint booking" does not say it puts the date back on sale. Sat 22 May has only a held seat, not a booking | C, U |
| 3 | major | `clashes.html` | "Go to your bookings" is not a link, and nothing says a clash can be left alone | C, U |
| 4 | major | `calendar-reopened.html` | "Undo" shows only straight after marking | I, U |
| 5 | major | `calendars-failed.html` | A failed read shows only on Connected calendars, never on the guide calendar | I, U |
| 6 | major | `departure-reopen-refused.html` | The refusal does not say which calendar is busy, or that the date opens by itself | I, U |
| 7 | major | `connect-form.html`, `connect-refused.html` | One line of help for the hardest step, repeated after it has failed | C, U |
| 8 | major | `connect-form.html` | What Waypoint keeps is one long sentence, hard to repeat | A, C |
| 9 | major | `connect-refused.html` | A screen reader may not announce the refusal, or the wait before it | A |
| 10 | major | `clashes.html` | Four buttons share one name, so a guide using Tab can mark the wrong one | A |
| 11 | major | `calendars-failed.html` | The advice helps only if the link has changed | C |
| 12 | major | `clash-marked.html`, `departure-changed.html` | The wait for the next read is gone once the guide leaves the screen | I |
| 13 | major | `calendar-reopened.html` | "Opened at the last read" does not say when | I |
| 14 | major | `second-guide.html` | Nothing shows the result of stopping sync | I |
| 15 | major | `calendar-removed.html` | The "Connected calendars" link is missing | U |
| 16 | minor | `calendar-remove.html`, `second-guide.html` | The strong button is the risky choice on one and the safe choice on the other | A, I, U |
| 17 | minor | six screens | Words: see C17 | C, I |
| 18 | minor | five screens | Buttons and links: see C18 | A, I, U |
| 19 | minor | 16 screens | At 200% zoom the page scrolls sideways | A |
| 20 | minor | `connect-form.html` | The first read's wait is described, not drawn | I |

## Clashes

None. No lens asked for something another lens would refuse. [I]

## Changes required

C1 answers finding 1, and so on, in rank order. Each moves the lenses that raised it towards a pass. Sam Rivera owns them all. They are needed before five guides see the screens, by 2 April.

| Id | Change |
|---|---|
| REV-003-C1 | Draw Sat 15 May with one marked, one left, still closed |
| REV-003-C2 | Say above the button that marking reopens the date, and cover held seats |
| REV-003-C3 | Link each clash to its bookings, and say it can be left alone |
| REV-003-C4 | Keep the undo for as long as the mark lasts |
| REV-003-C5 | Show it on the guide calendar, with the calendar's name |
| REV-003-C6 | Name the calendar, and say the date then opens by itself |
| REV-003-C7 | Give short steps, and different help after a refusal |
| REV-003-C8 | Split what Waypoint keeps by when it is deleted |
| REV-003-C9 | Announce the refusal and wait, and move focus to the link box |
| REV-003-C10 | Add the date and time to each button's accessible name |
| REV-003-C11 | Say Waypoint keeps trying, and to close dates by hand meanwhile |
| REV-003-C12 | Show the wait on the clash list and guide calendar |
| REV-003-C13 | Put a date and time on each row that opened or closed by itself |
| REV-003-C14 | Draw the guide calendar after sync stops |
| REV-003-C15 | Put the link back |
| REV-003-C16 | Use one rule for the strong button |
| REV-003-C17 | Fix the words: "Check the link", "then", the count of departures reopening, "sync stops", "entry" and "read", and say that a removal cannot be undone |
| REV-003-C18 | Name the date in each "Decide" link; enlarge "Remove"; tell the builder which links are buttons; drop support's dead button; link Thu 20 May |
| REV-003-C19 | Fit every page at 200% zoom |
| REV-003-C20 | Draw the first read's wait |

Sam Rivera answered: "Do all the majors, and the minors that are only words or a button." [E: Sam Rivera, 2027-03-22] C19 and C20 are neither, and were asked for as well: "Fit the page at 200% zoom and draw the first read's wait as well." [E: Sam Rivera, 2027-03-22]

On C13, a summary of everything that changed waits for the pilot: "A date and time on each row will do." [E: Sam Rivera, 2027-03-22]

PRD-002 now carries C4, C5, C6, C8 and the half of C2 about reopening, in rules 24, 18 and 15 and the connect screen's words. [E: prds/PRD-002-calendar-sync-for-solo-guides.md] A drafted line in DES-001 covers the other half, held seats. [E: designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md] Two of C17's phrases, "Check the link" and "sync stops", are the PRD's own and have not changed there. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]

## Blockers

None from these lenses. The user panel's two are in [REV-004](REV-004-user-panel.md).

## Output contract

| Part | Value |
|---|---|
| Baseline | DES-001 as updated 2027-03-19; 20 of 20 screens; four lenses |
| Trade-off | The undo, the failed read and the changed words are already in the build estimate. [E: signals/2027-03-22-engineering-price-after-design-review.md] Nobody has priced the other changes. [I] Without them, a guide may reopen a taken day. [I] |
| Confidence | Medium (0.6). Four lenses agree, but no guide has used the screens. [I] Five guides clearing the clashes would raise it; one reopening a taken time would lower it |
| Check date | 2027-04-02: how many of five guides connect without help, and how many mark wrongly |

## Done check

| Criterion | Met | Evidence |
|---|---|---|
| 1. Connects, and can say what is kept | partly met | Findings 7, 8 and 9 |
| 2. Knows what is closed, and by whom | met | Always in words, not only colour (review transcript) |
| 3. Deals with three clashes by keyboard or screen reader | partly met | Findings 1, 3 and 10 |
| 4. Never reopens a taken time unawares | not met | Findings 2 and 4 |
| 5. Knows when reading has stopped | partly met | Findings 5 and 11 |

## Next step

Make the changes, then show the screens to five guides by 2 April.

## Sign-off

```
Owner: Sam Rivera
Signed:
Overrule:
```

## Runs

- 2027-03-22: RUN-2027-03-22-1. Four separate sub-agents, none seeing another's brief or answer. Every word is in `factory/runs/RUN-2027-03-22-1/review-transcript.md`.
