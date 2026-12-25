---
id: STORY-008
type: story
title: Ask guides to write phone bookings into their calendar
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, signals/2026-12-14-double-booking-cause-review.md]
updated: 2027-03-08
graded: pass
light: green
---

# Ask guides to write phone bookings into their calendar

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-001, who sells seats by phone, I want Waypoint to ask me to write phone bookings into my own calendar straight away, so that the read can see them.

Size: S. Watch: yes, the ask shows when a guide connects a feed. Stop: yes, phone sales get a path. Five days: yes, about one. One session: yes, it loads what Links lists.

## Problem

Of the 100 double-bookings reviewed, 17 began in phone sales not written into any calendar (PRD-001: Non-scope, Places with no feed). [E: prds/PRD-001-guide-calendar-sync.md] A read cannot reach a sale written nowhere, and a second place to type bookings would be one more calendar for the guide to keep. [I]

## Acceptance criteria

- [ ] @STORY-008 @AC1 Given a solo guide connecting a feed on their own account, When it connects, Then Waypoint asks them to write phone bookings into their own calendar straight away, so the read sees them. (PRD-001: Scope, Phone bookings go in the guide's own calendar) open: OQ1, OQ2
- [ ] @STORY-008 @AC2 Given a solo guide with one feed or more connected, When they open the guide calendar, Then the same ask shows, once, the story's own reading of the line. (PRD-001: Scope, Phone bookings go in the guide's own calendar) open: OQ1, OQ2
- [ ] @STORY-008 @AC3 Given a solo guide with no feed connected, When they open the guide calendar, Then no ask shows. (PRD-001: Scope, Phone bookings go in the guide's own calendar)
- [ ] @STORY-008 @AC4 Given this build, When it ships, Then it adds no place in Waypoint to type a phone booking. (PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-002-C3)

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | A solo guide pastes their phone calendar's link | The feed connects | The ask shows. open: OQ1, OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar; illustrative: the phone calendar, one of the glossary's external calendars |
| E2 | AC2 | E1's guide, one feed | Opens the guide calendar | The ask shows. open: OQ1, OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar |
| E3 | AC2 | E1's guide, two feeds | Opens the guide calendar | The ask shows once. open: OQ1, OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar, Scope, Connect a feed; the story's own reading of once; illustrative: two feeds |
| E4 | AC2 | E3's guide removes one of the two feeds | Opens the guide calendar | The ask still shows. open: OQ1, OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar, Scope, Remove a feed |
| E5 | AC3 | A guide who has never connected a feed | Opens the guide calendar | No ask | PRD-001: Scope, Phone bookings go in the guide's own calendar |
| E6 | AC3 | E2's guide after removing their only feed | Opens the guide calendar | No ask | PRD-001: Scope, Phone bookings go in the guide's own calendar, Scope, Remove a feed |
| E7 | AC4 | Every Waypoint screen as it stood before this build | Compared after it | No new field or button for a phone booking | PRD-001: Scope, Phone bookings go in the guide's own calendar, DEC-002-C3 |

Edges: no time is judged here; the set is how many feeds are connected: none (E5, E6), one (E2), more than one (E3), and back to one from two (E4).

A guide who takes bookings by phone connects their phone calendar and is asked to write each call into it straight away (E1). Waypoint offers no new place to type the call (E7).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Writing Waypoint bookings into the guide's calendar | Non-scope, Writing Waypoint bookings into the guide's calendar | not planned: "Comes back to Sam Rivera after the pilot (Q7)." |
| Connecting | Scope, Connect a feed | STORY-001; kept: none |
| Removing | Scope, Remove a feed | STORY-007; kept: none |
| The ask for a guide on an outfitter account | Scope, Phone bookings go in the guide's own calendar, for a guide's own feed on an outfitter account | STORY-012; kept: the solo guide's ask (AC1 to AC3) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Scope, Phone bookings go in the guide's own calendar | “When a guide connects a feed, and on the guide calendar while one is connected, Waypoint asks the guide to write phone bookings into their own calendar straight away, so the read sees them. Waypoint adds no place to type a phone booking (DEC-002-C3). Three phone-sale guides already do this. [E: signals/2026-12-14-double-booking-cause-review.md]” | for a solo guide; Home: STORY-012 for an outfitter guide |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given for the ask (Constraints, Scope, Phone bookings go in the guide's own calendar). The grill record left the screens to the prototype station: “Not settled here: the domain model (the model station) and the screens (the prototype station).” Sam Rivera to supply them. |
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | A guide connects “from their guide calendar” (Scope, Connect a feed), so both of the line's triggers, “When a guide connects a feed” and “on the guide calendar while one is connected”, fire at once. Is that one ask or two, and does the story's “once” mean once per visit to the guide calendar or once until the guide dismisses it? Sam Rivera to say. |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Non-scope: Places with no feed; Writing Waypoint bookings into the guide's calendar
- Scope: Phone bookings go in the guide's own calendar; Connect a feed; Remove a feed
- Order 2
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001
- Grill record, the line on what it did not settle

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- External calendar: “A calendar the guide keeps outside Waypoint: a phone calendar, a spreadsheet, an outfitter's booking system or a resort roster.” (context/glossary.md)
- Guide calendar: “The calendar inside Waypoint where a guide opens departures and blocks dates. Today it is set by hand.” (context/glossary.md)
- Booking: “One traveller's purchase of one or more seats on a departure, in a single checkout.” (context/glossary.md)

**Must hold**

- AC1, E1: Scope, Phone bookings go in the guide's own calendar; open: OQ1, OQ2
- AC2, E2 to E4: Scope, Phone bookings go in the guide's own calendar; the story's own reading of once; open: OQ1, OQ2
- AC3, E5, E6: Scope, Phone bookings go in the guide's own calendar
- AC4, E7: Scope, Phone bookings go in the guide's own calendar; DEC-002-C3

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-008 AC2: the ask shows once while any feed is connected | AC2, AC3, E2 to E6 | The ask shown with no feed, missing with one, or shown twice | The words (OQ1); what once means (OQ2) |
| Integration | STORY-008 AC4: the build adds no place to type a phone booking | AC4, E7 | A new field or button for one on any Waypoint screen, against every screen before the build | nothing: the check compares before and after |
| End to end | STORY-008 AC1: a guide connects a test calendar and sees the ask | AC1, E1 | No ask after connecting | The words (OQ1) |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's words are in AC1 and AC2 and their tests, and OQ2 is answered. Then the hand-off note.

**Hands off**

- not planned: Non-scope, Writing Waypoint bookings into the guide's calendar
- STORY-001: Scope, Connect a feed
- STORY-007: Scope, Remove a feed
- STORY-012: the ask for an outfitter guide

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
