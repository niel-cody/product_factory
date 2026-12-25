---
id: RUN-2027-05-11-5-grade
type: run
title: Grade for REL-001-facts and 4 more at station launch
status: draft
station: launch
owner: Sam Rivera
links: [REL-001-facts, REL-001, REL-001-pack, REL-001-announcement, REL-001-enablement, REL-001-verdict, PRD-002]
sources: [launch/REL-001/facts.md, launch/REL-001/notes.md, launch/REL-001/pack.md, launch/REL-001/announcement.md, launch/REL-001/enablement.md, tests/REL-001-verdict.md, tests/REV-008-persona-uat.md, prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-062-sync-goes-on-until-14-july.md, stories/REL-001-build-brief.md, build/README.md, build/pages/guide.mjs, build/pages/support.mjs, signals/2026-11-18-guide-interviews.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-04-02-five-guides-try-the-prototype.md, signals/2027-05-11-before-the-pilot-opens.md, factory/runs/RUN-2027-04-06-3/sam-answers.md, factory/runs/RUN-2027-05-10-1/people-answers.md, factory/runs/RUN-2027-05-11-1/sam-answers.md, factory/runs/RUN-2027-05-11-1/changes.md, factory/runs/RUN-2027-05-11-2/sam-answers.md, factory/runs/RUN-2027-05-11-3/sam-answers.md, factory/runs/RUN-2027-05-11-3/launch-changes.md, factory/runs/RUN-2027-05-11-3/build-REL-001-order.md, record/track-record.md]
updated: 2027-05-11
graded: none
light: green
---

# Grade for REL-001-facts and 4 more at station launch

The numbers, dates and quotes hold, and nothing is claimed as sent to a guide. It fails on one line: the support sheet tells guides that support sees less than it does.

## Inputs

- Output: the facts, notes, pack, invitation and support sheet in `launch/REL-001/`
- Done when: "release notes, announcement, one-pager and enablement sit in the launch folder, or the pack says why a piece is left out"
- Definition of done: those of `release-notes` and `launch-pack`, with their templates
- Sources read: those listed above. `factory/runs/RUN-2027-05-11-2/sam-answers.md` was outside the list I was given; see the assumptions
- Destination: Sam Rivera sends the sheet to support, then the invitation to 50 guides, class `publish-or-send` (Red)
- Plan: 22 figures and dates, 31 claims (F1 to F11, K1 to K8, G1 to G3, C1 to C9), 5 quoted answers; passes run in sequence. A copy of the build was run to check screens

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | Four pieces are there; the pack says why the one-pager is not |
| Definition of done | fail | Guides are not shown every fault they could meet (3, 5). The other items pass |
| Numbers | pass | 22 traced, 0 wrong, 0 untraced. 43 of 1,240 recomputes to 3.5 per 100 |
| Claims | fail | by level: L1 16, L2 7, L3 8, L4 0, L5 0, L6 0. C8 misstates its source (2), and one answer on the sheet is wrong (1) |
| Labels | pass | Release files carry no labels or evidence share; rows are marked instead |
| Contract | pass | Both have four parts. Both calls are in the track record |
| Frontmatter | pass | |
| Links | pass | Every source path exists |
| Voice | pass | |
| Destination | pass | A person sends each piece. No name of a customer, and roles in place of names for support and engineering |

`check-copy.mjs` ends with "ok". Its two unmarked lines are both supported by Sam Rivera's answers 8 and 9 in RUN-2027-05-11-1.

## Findings

1. Major. Claims. `enablement.md`, "Can you see my appointments?". The answer says "Only your calendar's site and when it was last read." Support also sees which dates the calendar is busy on. Evidence: on the running build, the support view of Robin Ashdown marked seven dates "Busy (connected calendar)". PRD-002, "Who may change it", and the verdict's row STORY-026 S12 say the same. A guide asking about privacy would be told something untrue. `notes.md`, "For support", has the same gap without the word "Only". Fix: "No. We see your calendar's site, when it was last read, and which dates it makes busy. Never what the entry is, or its times." F5 in `facts.md` should say so too.
2. Minor. Claims. `announcement.md`, "To start", and C8 in `pack.md`. The invitation says to open the Waypoint guide calendar in a web browser. The connect screen says it of the guide's own calendar: "Open your calendar in a web browser. Phone apps often leave the link out." The invitation never says a link is needed. One of five guides got stuck there in the prototype. Minor, because the connect screen puts them right. Fix: say to find their own calendar's link in a web browser, then choose "Connect a calendar".
3. Minor. Definition of done. `announcement.md`. It is the only piece guides get, and it leaves out K2, K3, K5, K6 and K8. Sam Rivera chose the support sheet for K2, K3 and K8. No such choice is recorded for K6, which a guide can meet in the first minute: the page says only "We could not open that link." Fix: add "Paste the whole link, with `https://`", or record the owner's yes to leaving it out.
4. Minor. Definition of done. `enablement.md`. Two answers leave out what the facts table gives. "I am free now. Why is it closed?" does not say that some calendars take hours (K4), though the one real calendar tried was slow in just this way; `notes.md` does say it. The row for "We could not read [their calendar]" never says to change the entry at fault (K3). Fix: add both.
5. Minor. Definition of done. `notes.md`. K8 is in none of the three versions. The team's version, the one that is sent, stops at K4, with 44 words to spare. Fix: add K5 to K8 for the team.
6. Minor. Definition of done. `pack.md`, "Rollout". `notes.md` says the team's version is sent, but no step gives it a date or an owner. Fix: add the step.

## Unverifiable

- `pack.md`, step 5: Sam Rivera's answer 10 gives the date, but no source the pack lists says the question is about SummitSeat's import.
- `facts.md`, below F11: that the email, payment and real calendar were tried on d658402. The two notes say "the tested build" and name no commit.
- That the live product behaves as bc87c32 does, and that the email, payment and sign-in are live. This rests on the engineering lead's note. I ran the practice copy only.

## Assumptions to state

- An emergency stop gives guides no notice, while the invitation promises 14 days if the pilot stops. The two are for different cases, and no piece says so.
- Support will know to pass on a report of someone else seeing a link or an event's title. It is one of the two signals for stopping, and the sheet has no row for it.
- Someone will record traveller questions about the late-payment line. PRD-002, Dependencies, gives that to support, and the sheet does not mention it.
- The pilot starts on a clean store. Sam Rivera asked for this in RUN-2027-05-11-2, and the rollout has no such condition.
- The verdict's Amber stays as it is until 12 May, and no other build goes out.

## Contract

- Baseline: 22 figures traced, 0 wrong, 0 untraced; 31 claims (16 at level 1, 7 at level 2, 8 at level 3), one of them misstated; 8 of 10 rubric rows pass. One major and five minors.
- Trade-off: the cheapest fix is one answer on the support sheet and one cell in the facts. The sheet has 6 words to spare, so something else must be cut.
- Confidence: high. The major was seen on screen and is in the PRD and the verdict. A look at the live support page would raise it.
- Check date: 2027-05-11, the re-grade, before support gets the sheet on the morning of 12 May.

GRADE: fail LIGHT: red
