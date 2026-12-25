---
id: RUN-2027-05-11-5-grade-2
type: run
title: Second grade for REL-001-facts and 4 more at station launch
status: draft
station: launch
owner: Sam Rivera
links: [REL-001-facts, REL-001, REL-001-pack, REL-001-announcement, REL-001-enablement, REL-001-verdict, PRD-002]
sources: [launch/REL-001/facts.md, launch/REL-001/notes.md, launch/REL-001/pack.md, launch/REL-001/announcement.md, launch/REL-001/enablement.md, tests/REL-001-verdict.md, tests/REV-008-persona-uat.md, prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-062-sync-goes-on-until-14-july.md, stories/REL-001-build-brief.md, build/README.md, build/pages/guide.mjs, build/pages/support.mjs, signals/2026-11-18-guide-interviews.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-04-02-five-guides-try-the-prototype.md, signals/2027-05-11-before-the-pilot-opens.md, factory/runs/RUN-2027-04-06-3/sam-answers.md, factory/runs/RUN-2027-05-10-1/people-answers.md, factory/runs/RUN-2027-05-11-1/sam-answers.md, factory/runs/RUN-2027-05-11-1/changes.md, factory/runs/RUN-2027-05-11-2/sam-answers.md, factory/runs/RUN-2027-05-11-3/sam-answers.md, factory/runs/RUN-2027-05-11-3/launch-changes.md, factory/runs/RUN-2027-05-11-3/build-REL-001-order.md, record/track-record.md, factory/runs/RUN-2027-05-11-5/grader.md, factory/runs/RUN-2027-05-11-5/changes.md, factory/runs/RUN-2027-05-11-3/evidence.md, decisions/DEC-063-traveller-who-pays-late-is-told.md]
updated: 2027-05-11
graded: none
light: green
---

# Second grade for REL-001-facts and 4 more at station launch

All six earlier findings are closed, and a guide now gets a true answer about what support sees. Four minors are new. Three come from words cut to fit a limit, and are worth fixing before anything is sent.

## Inputs

- Output: the facts, notes, pack, invitation and support sheet in `launch/REL-001/`, as changed after the first grade
- Done when: "release notes, announcement, one-pager and enablement sit in the launch folder, or the pack says why a piece is left out"
- Definition of done: those of `release-notes` and `launch-pack`, with their templates
- Sources read: those listed above
- Destination: Sam Rivera sends the sheet to support, then the invitation to 50 guides, class `publish-or-send` (Red)
- Plan: the six findings, each changed line, and the 22 figures and 31 claims again where a line changed; passes run in sequence. The change list was checked against the files, and only `sources` fields differ beyond it. No app was started: the screens were seen for the first grade, and page words were read in `build/pages/`

## Earlier findings

| # | Was | State | What the files show |
|---|---|---|---|
| 1 | Major: what support can see | closed | The sheet, the support notes and F5 all name the site, the last read and the busy dates |
| 2 | Minor: the wrong calendar in the browser | closed | The invitation and C8 now say to copy the link from the guide's own calendar |
| 3 | Minor: faults missing from the invitation | closed | K6 is in. Sam Rivera agreed to leave out the odd time zone, the two-year limit and the held seat |
| 4 | Minor: two short answers on the sheet | closed | The slow calendar and changing the entry are both there |
| 5 | Minor: faults missing from the notes | closed | The team's version has K1 to K8, and so does support's |
| 6 | Minor: no step for the team's notes | closed | Rollout step 4 has it, with a date and an owner. It also asks for a clean store |

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | |
| Definition of done | pass | Findings 2 to 4 are wording |
| Numbers | pass | 22 traced, 0 wrong, 0 untraced |
| Claims | pass | by level: L1 16, L2 7, L3 8, L4 0, L5 0, L6 0. One line has sources that disagree (1) |
| Labels | pass | Release files carry no labels or evidence share |
| Contract | pass | |
| Frontmatter | pass | |
| Links | pass | Every source path exists |
| Voice | pass | Two unclear words (3, 4) |
| Destination | pass | A person sends each piece |

`check-copy.mjs` ends with "ok". It has changed since the first grade and now also fails a missing fault. The old version says "ok" too. Three pieces sit exactly on their limit: the sheet, the invitation and the pack. So does support's version of the notes.

## Findings

1. Minor. Claims. `facts.md`, below F11. New words say the email, payment and calendar were tried "before bc87c32". For the calendar, the times point the other way. Ellis Marr's calendar trial ran from 14:30 to 17:00. The try at a real checkout ran from 14:10 to 14:35, and `evidence.md` puts it after the rows were seen on bc87c32. The order of the runs suggests the opposite, so the sources clash. Nothing a reader does depends on it. Fix: "were tried that day, on a build the notes do not name".
2. Minor. Definition of done. `enablement.md`, the held seat row. Two cuts changed the advice. "Before booking travel" became "first", so a traveller may think they must ask before paying, while a hold lasts 48 hours. PRD-002 rule 30 speaks of travel. The guide now "writes to them", without "before they pay", which is the point of K8 and of the verdict's note on F36. `notes.md` has the second gap. Fix, at the same length: "They can pay. Ask the guide before booking travel. A guide who cannot run it writes before they pay".
3. Minor. Voice. `enablement.md`, "Can you see my appointments?". "Its site" has nothing to point to, as the question names no calendar. This is the answer Sam Rivera cares about most. `notes.md` has the same words. Fix, at the same length: "No. We see your calendar's site, its last read and which dates it makes busy."
4. Minor. Voice. `announcement.md`, the line on swapped jobs. "Otherwise it can stay on sale" no longer says what stays on sale: the last things named are a job and a mark. Fix: "Otherwise the date can stay on sale", with "Tell us about double-bookings" to win the word back.

## Unverifiable

- That the live product behaves as bc87c32 does, and that the email, payment and sign-in are live. This rests on the engineering lead's note.

The SummitSeat question is no longer here: the pack now lists the change list that Sam Rivera agreed, which names it.

## Assumptions to state

- Sam Rivera left three faults out of the invitation partly because "the page tells them when they do". That does not hold for the two-year limit: no page in the build mentions it. Sam Rivera should know this before sending.
- "We are trying it with 50 solo guides first" may sound like a promise to an outfitter. "No date is set" has gone from the sheet.
- An emergency stop gives guides no notice, while the invitation promises 14 days if the pilot stops.
- Support will know to pass on a report of someone else seeing a link or an event's title, and to record traveller questions about the late-payment line. The sheet mentions neither.

## Contract

- Baseline: 22 figures traced, 0 wrong, 0 untraced; 31 claims (16 at level 1, 7 at level 2, 8 at level 3); 10 of 10 rubric rows pass. No major and four minors: two in the sheet, one in the invitation, one in the facts.
- Trade-off: none needed to pass. The fixes are four short lines, and none makes a piece longer.
- Confidence: high. Every changed line was read against its source. A look at the live support page would raise it.
- Check date: 2027-06-10, whether anything passed here turned out wrong.

GRADE: pass LIGHT: red
