---
id: DES-001
type: design
title: Calendar sync for solo guides prototype
status: draft
station: prototype
owner: Sam Rivera
links: [PRD-002, PRD-002-grill, MOD-002, PER-001, DEC-007, DEC-008, DEC-012, DEC-013, DEC-019, DEC-022, DEC-059, DEC-060, DEC-061, DEC-062, DEC-063, REV-003, REV-004]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-013-departure-end.md, decisions/DEC-019-zone-less-busy-times.md, decisions/DEC-022-feed-link-kept-secret.md, decisions/DEC-059-guide-marks-own-booking.md, decisions/DEC-060-held-seat-can-be-paid.md, decisions/DEC-061-second-guide-ends-sync.md, decisions/DEC-062-sync-goes-on-until-14-july.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, designs/PRD-002/REV-003-design-lenses.md, designs/PRD-002/REV-004-user-panel.md, factory/runs/RUN-2027-03-22-1/sam-review.md, factory/runs/RUN-2027-03-24-1/sam-answers.md, context/glossary.md, context/personas/solo-guide.md]
updated: 2027-03-24
graded: pass
light: green
---

# Calendar sync for solo guides prototype

Open [index.html](index.html) in any browser, straight from the disk. It needs no build step and no network.

## Baseline

- **PRD:** PRD-002, updated 2027-03-24, draft. The grill record has no open branches.
- **Stories read:** none. STORY-026 to STORY-031 were drafted from PRD-002 and these screens on 2027-03-24, after the screens were built. STORY-001 to STORY-025 answer PRD-001 and were not built to.
- **Who it is for:** PER-001, the solo guide, on a phone 390 pixels wide.

## Conflicts

None. No story was built to, and nothing on the screens disagrees with the PRD.

## Flows and states

| # | Flow (actor) | State | Screen | Shows | Words | Question |
|---|---|---|---|---|---|---|
| 1.1 | Connect a calendar (solo guide) | first use | [calendar-first.html](calendar-first.html) | Rules 1 and 2: connecting is optional, and starts in the guide calendar | drafted | Q-P1 |
| 1.2 | Connect a calendar (solo guide) | normal: paste the link | [connect-form.html](connect-form.html) | Rules 2, 4 and 8: paste a link, after reading what Waypoint keeps | PRD for what we keep; the rest drafted | Q-P2, Q-P12 |
| 1.3 | Connect a calendar (solo guide) | refused: link cannot be read | [connect-refused.html](connect-refused.html) | Rule 3: refused at once, with the reason, and nothing saved | PRD for what we keep; the refusal and help drafted | Q-P12 |
| 1.4 | Connect a calendar (solo guide) | empty: no busy times found | [connect-empty.html](connect-empty.html) | Rules 2, 6 and 18: connected and read, with nothing in it | PRD for the slow calendar line; the rest drafted | Q-P3 |
| 1.5 | Connect a calendar (solo guide) | success: the first read closes departures | [calendar-closed.html](calendar-closed.html) | Rules 5, 9 to 12, 18 and 21: busy times close what they overlap, and only that | PRD for the slow calendar and phone booking lines, Open, Closed and Clash; the rest drafted |  |
| 2.1 | Decide on clashes (solo guide) | normal: one message lists every new clash | [clash-message.html](clash-message.html) | Rule 25: one message a read, and never the busy times | PRD for the message; the subject drafted | Q-P4 |
| 2.2 | Decide on clashes (solo guide) | normal: three clashes to decide | [clashes.html](clashes.html) | Rules 12, 13, 14 and 24: each departure beside its busy time, and the guide decides | PRD for “This is my Waypoint booking” and the held seat line; the rest drafted | Q-P5 |
| 2.3 | Decide on clashes (solo guide) | partial: one of two busy times marked | [clash-one-marked.html](clash-one-marked.html) | Rule 24: each entry needs its own mark, so the departure stays closed | PRD for Closed, “This is my Waypoint booking” and the held seat line; the rest drafted | Q-P6 |
| 2.4 | Decide on clashes (solo guide) | waiting: marked, opens at the next read | [clash-marked.html](clash-marked.html) | Rule 24: the busy time is ignored for this departure, and the next read reopens it | PRD for Closed, “This is my Waypoint booking” and the held seat line; the rest drafted | Q-P6 |
| 2.5 | Decide on clashes (solo guide) | edge: a marked time has changed | [clash-changed.html](clash-changed.html) | Rule 24: a changed time counts again, and the guide is asked | PRD for Closed and “This is my Waypoint booking”; the rest drafted | Q-P7 |
| 3.1 | Run the guide calendar (solo guide) | refused: reopen while busy | [departure-reopen-refused.html](departure-reopen-refused.html) | Rule 15: nobody can reopen it while a calendar shows the time as busy | PRD for the refusal and the slow calendar line; the rest drafted |  |
| 3.2 | Run the guide calendar (solo guide) | normal: a time clears and its departure opens | [calendar-reopened.html](calendar-reopened.html) | Rules 16 and 24: opens by itself, unless the guide also closed it by hand | PRD for the slow calendar and phone booking lines, Open, Closed and Clash; the rest drafted | Q-P6 |
| 3.3 | Run the guide calendar (solo guide) | waiting: a changed start and a marked time | [departure-changed.html](departure-changed.html) | Rules 24 and 28: the next read closes or reopens each one | PRD for the slow calendar and phone booking lines, Open, Closed and Clash; the rest drafted | Q-P8 |
| 4.1 | Look after connected calendars (solo guide) | normal: two calendars, both read | [calendars-read.html](calendars-read.html) | Rules 2, 6, 8 and 18: when each was last read, and never its link | PRD for the slow calendar line; the rest drafted | Q-P9 |
| 4.2 | Look after connected calendars (solo guide) | partial: the guide calendar when one read fails | [calendar-failed.html](calendar-failed.html) | Rules 17, 18 and 21: the guide calendar says at once that a read did not work | PRD for the slow calendar and phone booking lines, Open, Closed and Clash; the rest drafted |  |
| 4.3 | Look after connected calendars (solo guide) | partial: one calendar cannot be read | [calendars-failed.html](calendars-failed.html) | Rules 17 and 18: the failed try shows, and closed departures stay closed | PRD for the slow calendar line; the rest drafted | Q-P10 |
| 4.4 | Look after connected calendars (solo guide) | stale: not read for 24 hours | [message-not-read.html](message-not-read.html) | Rule 19: one message once a calendar has not been read for 24 hours | PRD for the message; the rest drafted | Q-P4 |
| 4.5 | Look after connected calendars (solo guide) | undo: what reopens, before removing | [calendar-remove.html](calendar-remove.html) | Rules 15, 20, 26 and 29: every departure that will reopen, with a way to close it or keep the calendar | drafted |  |
| 4.6 | Look after connected calendars (solo guide) | success: removed, and departures reopened | [calendar-removed.html](calendar-removed.html) | Rule 20: what only that calendar closed opens at once | PRD for the slow calendar and phone booking lines, Open and Closed; the rest drafted |  |
| 5.1 | Add a second guide (solo guide) | edge: a second guide stops sync | [second-guide.html](second-guide.html) | Rule 27: a plain warning, the list, and a way back | PRD for the warning; the rest drafted |  |
| 5.2 | Add a second guide (solo guide) | success: sync stopped, before the guide is added | [second-guide-stopped.html](second-guide-stopped.html) | Rules 20 and 27: the calendars go first, and what they closed is back on sale | PRD for Open; the rest drafted |  |
| 6.1 | Support looks at the account (support agent) | refused: only the guide can remove a calendar | [support-refused.html](support-refused.html) | Who may change it, rows 1 and 3: what support sees, and the refusal | PRD for the refusal and “Busy (connected calendar)”; the rest drafted |  |
| 7.1 | A traveller books (traveller) | normal: closed is closed | [traveller-trip.html](traveller-trip.html) | Rule 22: closed by a busy time looks exactly like closed by hand | PRD for Open and Closed; the rest drafted | Q-P11 |
| 7.2 | A traveller books (traveller) | edge: paid after the date closed | [traveller-paid.html](traveller-paid.html) | Rules 14, 22 and 30: the traveller is asked to check with the guide before booking travel | PRD for the warning; the rest drafted |  |

## Questions with recommended answers

None open.

## Answered

Sam Rivera answered all twelve on 2027-03-22: Q-P1 to Q-P11 yes as recommended, and Q-P12 changed ([answers](../../factory/runs/RUN-2027-03-22-1/sam-review.md)). Rule 6 has since changed Q-P9.

| Id | Screens | The gap | Answer |
|---|---|---|---|
| Q-P1 | [calendar-first.html](calendar-first.html) | What a guide who is not invited sees | No offer to connect, and no mention of it |
| Q-P2 | [connect-form.html](connect-form.html) | What the guide sees while the first read runs | The connect screen stays, with the button reading “Reading your calendar”. Nothing is saved until the link has been read |
| Q-P3 | [connect-empty.html](connect-empty.html) | What the guide sees when the calendar holds no busy times | Say so, because it may be the wrong link, and offer to paste another |
| Q-P4 | [clash-message.html](clash-message.html), [message-not-read.html](message-not-read.html) | How the messages in rules 19 and 25 reach the guide | The way Waypoint tells guides about a new booking today. They are drawn as emails |
| Q-P5 | [clashes.html](clashes.html) | When a clash leaves the list, since a guide may decide to do nothing | It stays until the guide marks it, the booking or hold ends, or the calendar no longer shows the time as busy. No dismiss button |
| Q-P6 | [clash-one-marked.html](clash-one-marked.html), [clash-marked.html](clash-marked.html), [calendar-reopened.html](calendar-reopened.html) | Whether a guide can take back “This is my Waypoint booking” | Yes, for as long as the mark lasts. The busy time counts again, so the departure stays closed, or closes at the next read if it had opened |
| Q-P7 | [clash-changed.html](clash-changed.html) | Whether a marked time that changes sends the message in rule 25 | Yes. Marking cleared the first clash, so this is a new one |
| Q-P8 | [departure-changed.html](departure-changed.html) | What a guide who moves a departure is told before the next read (rule 28) | That the next read decides, by what time, and that it can still be booked until then |
| Q-P9 | [calendars-read.html](calendars-read.html) | How a guide tells apart two calendars from the same site | Number them. Rule 6 said so on 2027-03-24, after Sam Rivera first agreed to the day each was connected, which still shows |
| Q-P10 | [calendars-failed.html](calendars-failed.html) | How a guide replaces a broken link without putting closed departures back on sale | Connect the new link first, then remove the old one |
| Q-P11 | [traveller-trip.html](traveller-trip.html) | What a traveller sees on a closed departure | The date stays on the page with the word “Closed” and no reason |
| Q-P12 | [connect-form.html](connect-form.html), [connect-refused.html](connect-refused.html) | How much help the guide gets to find their calendar's link | Changed by Sam Rivera: short steps, and different help once a link is refused |

## Drafted words

All 24 screens carry drafted words; 475 strings in all, counting repeats. Each sits inside the drafted marker. The marker is off when a screen opens, so a guide in the test sees a clean product. Tick "Mark drafted words" above any screen to underline them and show the source of the PRD's words.

## Illustrative data

- **The guide:** Robin Ashdown, invented.
- **The trips:** nine departures from 14 to 31 May 2027, with their times and seat counts. They are the same on every screen, unless the state itself changes one.
- **The calendars:** calendar.example.com and climbs.example.org, with their busy times.
- **The prices:** £120 on [traveller-trip.html](traveller-trip.html) and £220 on [traveller-paid.html](traveller-paid.html).

## Not shown

- **Rule 1, the listing form.** It never asks for a calendar, so it does not change.
- **Rule 2, guides who are not invited.** They see no offer.
- **Rule 6, numbering two calendars on one site.** The two calendars drawn are on different sites. Two on one site would carry a number after the name.
- **Rule 7, deleting ended busy times.** Nothing on a screen changes when it happens. The connect screen promises it.
- **Rule 14, holding a seat after the close.** It works as after a close by hand today, so it has no new screen.
- **Rules 23 and 29, the pilot count and closing times.** The guide never sees them, beyond the words on the connect screen.
- **Order 4, the 14 days' notice if sync stops.** It comes only after the July decision, and the PRD gives no words for it.
- **A summary of everything that changed since the guide last looked.** Sam Rivera left it until the pilot shows somebody wants it. Each row has a date and time instead.

## Screenshots

`screens/` holds one per screen, 390 pixels wide.

## Output contract

The prototype covers every rule in PRD-002 that a person can see, except rule 6's numbering.

| Part | Value |
|---|---|
| Baseline | PRD-002 as updated 2027-03-24; no story was built to |
| Trade-off | What is listed under Not shown. 24 screens is the most the checker allows, so a new one must replace another |
| Confidence | Medium (0.6). Three of five solo guides connecting without help would raise it; a guide who puts a taken time back on sale by mistake would lower it |
| Check date | 2027-04-02, when five solo guides have tried it: at least three connect a calendar without help |

## Change log

- 2027-03-19: first version, 20 screens.
- 2027-03-22: changed after REV-003 and REV-004. Four screens added: clash-one-marked, calendar-failed, second-guide-stopped and traveller-paid. Each change is in [design-changes.md](../../factory/runs/RUN-2027-03-22-1/design-changes.md).
- 2027-03-24: traveller-paid has rule 30's new words and a way to message the guide (PRD-002 D25). Every open date on a guide calendar has a Close control, beside words saying that a date closed by hand stays closed (PER-001's second look). Two calendars on one site are numbered (rule 6). After the grade in RUN-2027-03-24-1, the held seat has the PRD's button label again, and five smaller points are fixed.

## Comments
