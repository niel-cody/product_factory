---
id: RUN-2027-03-24-1-grade-design
type: run
title: Grade for DES-001 and 2 more at station design-review
status: draft
station: design-review
owner: Sam Rivera
links: [DES-001, REV-003, REV-004, PRD-002]
sources: [designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, designs/PRD-002/REV-003-design-lenses.md, designs/PRD-002/REV-004-user-panel.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, decisions/DEC-059-guide-marks-own-booking.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, factory/runs/RUN-2027-03-22-1/review-transcript.md, factory/runs/RUN-2027-03-22-1/sam-review.md, factory/runs/RUN-2027-03-22-1/design-changes.md, factory/runs/RUN-2027-03-22-1/audit.md, factory/runs/RUN-2027-03-24-1/sam-answers.md, factory/runs/RUN-2027-03-24-1/re-review.md, signals/2027-03-22-engineering-price-after-design-review.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/traveller-who-plans-around-the-trip.md]
updated: 2027-03-24
graded: none
light: green
---

# Grade for DES-001, REV-003 and REV-004 at the design stations

## Inputs

- Output: DES-001 with its map and 24 screens, REV-003 and REV-004, graded as one set and each alone.
- Done when, prototype: "clickable HTML covers every flow and every state, and the PRD links to it".
- Done when, design-review: "findings and a verdict sit beside the prototype, and every blocker is resolved".
- Definition of done: skills/prd-to-prototype/SKILL.md, skills/design-lens-review/SKILL.md and skills/user-panel-review/SKILL.md, with their templates.
- Sources read: those in the frontmatter. The task allowed one `audit.md`, in RUN-2027-03-22-1. No `input.md` or `outputs.md` was opened.
- Destination: the workspace, then five solo guides by 2 April. Next action: a workspace draft (`write-workspace-draft`, Green).
- Plan: every screen opened in Chromium at 390 and 195 pixels wide; 33 findings against the transcript; 33 changes against the screens; 31 evidence labels. Passes run in sequence, with no sub-agents.

## Each file alone

| File | Alone | Majors | Minors |
|---|---|---|---|
| DES-001 and its screens | fail | 1 | 5 |
| REV-003 | pass | 0 | 1 |
| REV-004 | pass | 0 | 0 |

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | The map reaches all 24 screens, PRD-002 links to the design, and both blockers are resolved |
| Definition of done | fail | A PRD button label is replaced on three screens (finding 1) |
| Numbers | pass | 24 screens, 464 drafted strings, nine departures and every seat count, read time and price agree with the files. None wrong, none untraced |
| Claims | fail | One evidence line in REV-003 says more than its source (finding 7) |
| Labels | pass | REV-003 stated 0.58, recomputed 7 of 12. REV-004 stated 0.75, recomputed 24 of 32 |
| Contract | pass | All four parts are in each file, and all three have a track-record row |
| Frontmatter | pass | |
| Links | pass | `check-prototype.mjs` passes |
| Voice | pass | |
| Destination | pass | Nothing leaves the workspace. Names, sites and prices are invented |

**What held up.**

- **PRD words:** every other set line is word for word: the connect screen, both messages, and rules 15, 18, 21, 27 and 30.
- **Accessibility:** nothing scrolls sideways at either width, the lowest text contrast is 6.5 to 1, and Tab shows its focus on every control. The connect wait takes one press.
- **Findings:** all 20 in REV-003 and all 13 in REV-004 match the transcript in severity, meaning and who raised them.
- **Blockers:** both closing quotes in REV-004 match the second look word for word. The three majors that came out of it are recorded fairly.

## Findings

1. Major. Definition of done. DES-001, `clashes.html`, `clash-one-marked.html` and `clash-marked.html`. The button for Sat 22 May reads "This is the seat I am holding". Evidence: PRD-002 rule 24 gives one label, "On a clash, the guide can choose "This is my Waypoint booking"", and its definition of a clash includes a held seat. The skill says PRD words appear word for word. The front file reports no conflict and no open question, so an engineer reading the PRD would build a different button. REV-003-C2 asked to cover held seats, but nobody put the new label to Sam Rivera in the answers on file. Fix: ask Sam Rivera to add the held-seat label to rule 24, or restore the PRD's label.
2. Minor. Consistency. DES-001, `calendar-failed.html`, `calendar-removed.html` and `second-guide-stopped.html`. Tue 18 and Fri 28 May opened by themselves but show no date or time, and Thu 20 May has lost its "Reopen" link. Evidence: `calendar-reopened.html` shows both. REV-003-C13 asks for a date and time on each such row, and the front file says "Each row has a date and time instead." Fix: carry those lines onto the three later screens.
3. Minor. Accessibility. DES-001, hidden names that a screen reader speaks. On the three clash screens the held-seat button says "Sat 22 May, 10:00 to 16:00", but the busy time is on Sunday. On `calendar-failed.html`, Undo says "09:00 to 14:00, Fri 28 May", but by then the marked time is 09:00 to 16:00 (`clash-changed.html`, `departure-changed.html`). Fix: say "Sun 23 May, 10:00 to 16:00" and "09:00 to 16:00".
4. Minor. Consistency. DES-001, links that open a different moment with no note. "Decide" on `calendar-reopened.html`, `departure-changed.html` and `calendar-failed.html` opens Wednesday's list, where Fri 28 May still waits to open. On `connect-empty.html`, "Keep this calendar" opens Thursday's two calendars, and "Guide calendar" offers to connect one. Other notes do explain such jumps. Fix: add the same line to these four notes.
5. Minor. Words. DES-001, `calendar-remove.html`. "Until 30 June 2027 we keep how often and when it closed a departure" leaves out the tentative count. Evidence: the PRD's connect screen adds "and how often only for a tentative time", also kept after removal. Fix: add it.
6. Minor. Coverage. DES-001, Not shown and the output contract. The front file says it "covers every rule in PRD-002 that a person can see", and Q-P9 answers "Number them". No screen draws two calendars on one site, and Not shown does not say so. Evidence: `design-changes.md` says "No screen draws two on one site." Fix: add rule 6's numbering to Not shown, there and on the map.
7. Minor. Claims. REV-003, Changes required. "PRD-002 now carries C2" is labelled evidence. Rule 24 holds the first half of C2, that marking reopens the date, and not the second, "cover held seats". Fix: say so, or let finding 1's change to rule 24 make it true.

## Unverifiable

- Whether the screens work with a screen reader: names and roles were read in the browser, but no screen reader was run. `design-changes.md` says the same.

## Assumptions to state

- Guides can already close and reopen a date by hand, and message a traveller, in Waypoint today. The notes say so; no source in the set shows it.
- Most calendars offer a link ending in .ics from a web browser, as the connect steps say.

## Contract

- Baseline: 24 screens opened; 33 findings and 33 changes checked; 31 evidence labels read, one overstated; 8 of 10 rubric rows pass.
- Trade-off: the cheapest fix is one line in rule 24 with Sam Rivera's yes, which reopens a PRD graded today for that line. Restoring the PRD's label costs nothing there, but brings back half of REV-003 finding 2.
- Confidence: high. Every finding can be read on the screen or in the file it names. An answer from Sam Rivera on the held-seat label would remove finding 1.
- Check date: 2027-03-25, when the fixed screens are graded again, before the guides see them.

GRADE: fail LIGHT: red

## Regrade

2027-03-24, after the fixes. All 24 screens were opened again in Chromium at 390 and 195 pixels. A comparison with the first grade's text shows every line that changed, and each changed screen was read against its neighbours.

| Finding | Result | Seen |
|---|---|---|
| 1 | closed | All three clash screens use "This is my Waypoint booking" for the held seat, as Sam Rivera answered: "One label. The line can explain it." The line above says "A seat you are holding counts too." |
| 2 | closed | Tue 18 May shows 11:05 and Fri 28 May 12:35 on the three later screens, which fits the 12:35 read on `departure-changed.html`. Every date closed by hand there has a Reopen link |
| 3 | closed | The spoken names say Sun 23 May, and 09:00 to 16:00 |
| 4 | closed | All four notes say which moment the links open |
| 5 | closed | `calendar-remove.html` names the tentative count |
| 6 | closed | Rule 6's numbering is under Not shown, in the front file and on the map |
| 7 | closed | REV-003 says PRD-002 carries half of C2. Its evidence share is stated as 0.62, recomputed 8 of 13 |

The changed screens agree with their neighbours and with PRD-002. The 475 drafted strings, the screenshots, text contrast, focus, page width and control names were checked again, and all hold. REV-004 needed no fix.

**New finding**

8. Minor. Numbers. DES-001, Baseline. "STORY-026 to STORY-029 were drafted from PRD-002 and these screens". Evidence: `stories/` holds STORY-026 to STORY-031, all linked to PRD-002. Fix: change to STORY-031.

| File | Alone | Majors | Minors |
|---|---|---|---|
| DES-001 and its screens | pass | 0 | 1 |
| REV-003 | pass | 0 | 0 |
| REV-004 | pass | 0 | 0 |

- Baseline: seven of seven findings closed, one new minor; 9 of 10 rubric rows pass.
- Trade-off: none needed.
- Confidence: high. A screen reader, still not run, could lower it.
- Check date: 2027-04-23, whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green
