---
id: REL-001-build
type: release
title: Build brief for calendar sync, solo guides
status: draft
station: build
owner: Sam Rivera
links: [PRD-002, MOD-002, DES-001, DEC-063, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [factory/runs/RUN-2027-03-26-1/sam-answers.md, prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, designs/PRD-002/style.css, context/glossary.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, stories/STORY-028-tell-the-people-a-closed-departure-affects.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, tests/STORY-026-basis.md, tests/STORY-027-basis.md, tests/STORY-028-basis.md, tests/STORY-029-basis.md, tests/STORY-030-basis.md, tests/STORY-031-basis.md]
updated: 2027-03-26
graded: pass
light: green
---

# Build brief for calendar sync, solo guides

**What this release does.** Waypoint reads a solo guide's own calendar and closes the departures its busy times overlap (PRD-002).

**Where the code goes.** `build/`, new, on branch `calendar-sync-r1`, never main. Node 22, no dependencies, server-rendered HTML. The builder picks the modules and says why.

**Screens.** Follow `designs/PRD-002/`: its words, screens and `style.css`. Leave out the prototype's frame, reviewer notes and drafted-word marks. A page with no design, such as the counts, uses the same style.

**Stand-ins, made with STORY-026.**

- Switch between guide, support agent, traveller and Sam Rivera; no accounts.
- Trips, bookings, holds, a second guide, closing by hand, and a pretend payment.
- Calendars from `.ics` files or a local calendar server, which answers for `calendar.example.com`. Nothing leaves the machine.
- An outbox page for email.
- A test clock that runs each 30-minute read it passes.
- Data and logs in plain files, so a search can prove a link or title is absent.

**Settled before code.** Sam Rivera and Ellis Marr approved all 93 scenarios. Build the reading first. Screens wait until three of five guides connect the prototype without help, and Sam says yes. (`RUN-2027-03-26-1/sam-answers.md`)

## Order

| # | Story | Waits on | Criteria | Scenarios to pass | Held, do not guess |
|---|---|---|---|---|---|
| 1 | STORY-026 | none | AC1 to AC8 | S01 to S17 (16) | none |
| 2 | STORY-027 | STORY-026 | AC1 to AC7 | S01 to S17 (15) | none |
| 3 | STORY-028 | STORY-026 | AC1 to AC7 | S01 to S19 (16) | none |
| 4 | STORY-029 | STORY-027, STORY-028 | AC1 to AC8 | S01 to S18 (16); S15, S16 after STORY-031 | none |
| 5 | STORY-030 | STORY-026 | AC1 to AC5 | S01 to S15 (15); S05 after STORY-031 | none |
| 6 | STORY-031 | STORY-026, STORY-027 | AC1 to AC7 | S01 to S16 (15) | none |

**Words.** Departure, busy time, mark, hand close, closed, hold and clash, as MOD-002's Terms. MOD-002 wins over `context/glossary.md`, whose clash covers outfitters too.

**Not building.**

- Outfitter accounts, or writing bookings into the guide's calendar (PRD-002: Non-scope).
- A check the moment a departure moves: it waits for the next read (PRD-002 D11).
- Stopping a traveller before they pay (DEC-063).
- A screen of who is connected, or the 14 days' notice (`RUN-2027-03-24-2/sam-answers.md`, 6 and 7).
- A summary of what changed (DES-001: Not shown).

**Checks to run.** In `build/`: `node server.mjs` starts it, `node --test` checks it. Run STORY-026 S17 first (Ellis Marr). Run every check after each story, and again on a clean copy of the finished build. STORY-026 sets both up. Name each check by story and scenario.

**The bar.**

- Do not change a criterion, a scenario or an expected value. If one looks wrong, stop on that story, write what and why in the build notes, and ask its owner.
- Write the story's checks first, and keep the output that shows them failing.
- Say what you simulated. A part that only looks finished must be named.

**Done.** A story counts when its scenarios pass, its build notes are written and someone other than the builder has run its checks. Ellis Marr then tests and signs off.
