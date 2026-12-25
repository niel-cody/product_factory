---
id: REV-004
type: review
title: User panel review of the calendar sync prototype
status: in-review
station: design-review
owner: Sam Rivera
links: [DES-001, PRD-002, DEC-063]
sources: [designs/PRD-002/calendar-closed.html, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, context/personas/README.md, context/personas/solo-guide.md, context/personas/traveller-who-plans-around-the-trip.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2027-03-22-engineering-price-after-design-review.md]
evidence: 0.75
updated: 2027-03-24
graded: pass
light: green
---

# User panel review of the calendar sync prototype

## Verdict

**Pass with changes. Confidence medium (0.5). Open blockers: 0.**

Proto-personas on this panel: none.

Each persona raised one blocker, and each lifted it on 2027-03-24 after seeing the changed screens. The sharpest risk left: a traveller pays for a date the guide cannot run, and waits for an answer nobody has promised by a time. [I]

## What was reviewed

DES-001 as updated 2027-03-19, in prototype mode.

- PER-001 judged the guide's screens.
- PER-004 judged `traveller-trip.html` and, in words because no screen shows it, a date that closes while they pay.
- Not reviewed: `support-refused.html`, because the panel has no support agent.

## Success criteria

Written before any member spoke on 2027-03-22: the same five as [REV-003](REV-003-design-lenses.md). The bar: no open blocker, and every major changed.

## Who sat

| Member | Kind | File | Mark | Why seated |
|---|---|---|---|---|
| PER-001, the solo guide whose real calendar lives elsewhere | persona | [solo-guide.md](../../context/personas/solo-guide.md) | stale | The release is for them |
| PER-004, the traveller who plans around the trip | persona | [traveller-who-plans-around-the-trip.md](../../context/personas/traveller-who-plans-around-the-trip.md) | stale | They meet the closed date |

On cancellations these two count as one voice. [E: context/personas/README.md]

**Left out:**

- PER-002 and PER-007, an outfitter's staff: outfitters are not in this release.
- PER-003, the new guide: Waypoint is their main route, so another calendar matters less. [I]
- PER-005 and PER-006 (proto-persona), group bookers: they meet the same closed date as PER-004.
- PER-008, the lead guide on the day: no safety call changes.
- PER-009 (proto-persona), the anti-persona: this release does nothing for an office.
- PER-010 to PER-014: test personas never sit.

**Not in the room:** the first-time traveller, the gap that matters most in the [panel's README](../../context/personas/README.md). They would have shown whether "Closed" makes sense to a newcomer.

## Verdicts

| Member | Verdict | Judged | Core reason |
|---|---|---|---|
| PER-001 | pass with changes | The guide's screens | On the night they need it most, it lets them think they are covered (review transcript) |
| PER-004 | pass with changes | The trip page, and paying late in words | Paying for a closed date is how they lose flights (review transcript) |

## Findings

What they said is from the review transcript. "Rests on" names the section of their file, with its label. "Beyond the file" means no line holds it.

### PER-001 The solo guide whose real calendar lives elsewhere (persona)

| # | Severity | Where | What they said | Rests on |
|---|---|---|---|---|
| 1 | blocker | `calendar-closed.html`, `calendar-reopened.html`, `calendar-removed.html` | They put a phone booking in their own calendar, as told, and the date can stay on sale all night | A day in the life: a yes by phone, before Waypoint is blocked [E: signals/2026-11-18-guide-interviews.md] |
| 2 | major | `message-not-read.html` | Hearing of a failed read a day later covers a whole evening of phone bookings | A day in the life: the same evening [E: signals/2026-11-18-guide-interviews.md] |
| 3 | major | `clashes.html` | The mark button does not say it puts the day back on sale | Goals: never cancel a booked traveller [E: signals/2026-11-18-guide-interviews.md] |
| 4 | major | `clashes.html` | No link from a clash to its bookings | A day in the life: a traveller has booked the same Saturday [E: signals/2026-11-18-guide-interviews.md] |
| 5 | major | `connect-form.html` | One line will not get them to the link on a phone. Does a spreadsheet work? | Goals: one calendar, on a phone or spreadsheet [E: signals/2026-11-18-guide-interviews.md] |
| 6 | major | `calendar-remove.html`, `second-guide.html` | The lists do not say why each day was closed | Beyond the file [A] |
| 7 | minor | `connect-form.html` | Unclear whether what is kept to 30 June goes on removal | Beyond the file [A] |
| 8 | minor | `calendar-removed.html` | Mon 31 does not say which calendar is busy, and the link to connected calendars has gone | Beyond the file [A] |

They would connect unchased. One double-booking it should have stopped sends them back to blocking by hand (review transcript).

### PER-004 The traveller who plans around the trip (persona)

| # | Severity | Where | What they said | Rests on |
|---|---|---|---|---|
| 9 | blocker | PRD-002 rule 14 | The date closes while they pay. They think it is confirmed and book flights | A day in the life: flights booked the same day [E: signals/2026-11-24-support-thread-export.md] |
| 10 | major | PRD-002 rule 14 | No time by which the guide must answer, or word on how they will hear | Jobs: a seat that will run, so they can book travel [E: signals/2026-11-24-support-thread-export.md] |
| 11 | major | `traveller-trip.html` | With a seat held, "Closed" looks as if they have lost it | Jobs: know when a hold ends [E: signals/2026-11-24-support-thread-export.md] |
| 12 | minor | `traveller-trip.html` | "Closed" does not say full, or may come back | Beyond the file [A] |
| 13 | minor | `traveller-trip.html` | "Open" does not say what could still stop the trip | Goals: know the rules before paying [E: signals/2026-11-24-support-thread-export.md] |

They would still text the guide before booking flights, and one more cancellation loses them (review transcript).

## Clashes

The two do not clash with each other. Each clashes with the cost of one request.

| # | Clash | Side A | Side B | Real or cosmetic | Outcome | Change |
|---|---|---|---|---|---|---|
| 1 | When to message about a failed read | PER-001: the same day (review transcript) | 11 of 14 failed reads worked again within two hours [E: signals/2027-03-22-engineering-price-after-design-review.md] | real | Accepted trade-off: it stays at 24 hours; the guide calendar shows the failure at once | C2 |
| 2 | When to warn a traveller who pays late | PER-004: before they pay (review transcript) | That takes four days in the payment step; a line afterwards takes half a day [E: signals/2027-03-22-engineering-price-after-design-review.md] | real | Accepted trade-off: they are told only after paying | C9 |

Sam Rivera settled the first: "Leave the message at 24 hours". [E: Sam Rivera, 2027-03-22] The second is in Blockers.

## Changes required

C1 answers finding 1, and so on. Each moves the persona who raised it towards a pass. Sam Rivera owns them all.

| Rank | Id | Change | Severity |
|---|---|---|---|
| 1 | REV-004-C1 | Tell the guide to close the date in Waypoint too, with the action beside the words | blocker |
| 2 | REV-004-C9 | Tell a traveller who pays late not to book travel yet | blocker |
| 3 | REV-004-C2 | Show a failed read on the guide calendar at once (REV-003-C5) | major |
| 4 | REV-004-C3 | Say that marking reopens the date (REV-003-C2) | major |
| 5 | REV-004-C4 | Link each clash to its bookings (REV-003-C3) | major |
| 6 | REV-004-C5 | Give steps to find the link, and say if a spreadsheet works (REV-003-C7) | major |
| 7 | REV-004-C6 | Show the busy time beside each date that will reopen | major |
| 8 | REV-004-C10 | Say when the guide must answer by, and how the traveller hears | major |
| 9 | REV-004-C11 | Tell a traveller with a held seat that it still stands, and until when | major |
| 10 | REV-004-C7 | Say what is kept after removal (REV-003-C8) | minor |
| 11 | REV-004-C8 | Name the busy calendar, and put the link back (REV-003-C15) | minor |
| 12 | REV-004-C12, C13 | Say what "Closed" and "Open" mean | minor |

Sam Rivera said yes to C1 to C9. The other four are not in this release:

- C10: "Not in the pilot. Put it on my list for when we read it." [E: Sam Rivera, 2027-03-22]
- C11: "No change to holds in this release." [E: Sam Rivera, 2027-03-22] A hold works as it does after a close by hand. [E: prds/PRD-002-calendar-sync-for-solo-guides.md]
- C12: "No. Rule 22 stays." [E: Sam Rivera, 2027-03-22]
- C13: "Send it to the ideas list." [E: Sam Rivera, 2027-03-22]

## Blockers

| Id | Finding | Resolved by | Date | Status |
|---|---|---|---|---|
| REV-004-C1 | 1, PER-001 | PRD-002 rule 21 and D20 changed. "A. Our own words caused that one." [E: Sam Rivera, 2027-03-22] | 2027-03-24 | closed: "Lifted. You now tell me to close the date here first" (review transcript) |
| REV-004-C9 | 9, PER-004 | PRD-002 rule 30, D21 and D25, with [DEC-063](../../decisions/DEC-063-traveller-who-pays-late-is-told.md). "A. We cannot take someone's money, know the guide is busy and say nothing. B can wait until we see how often it happens." [E: Sam Rivera, 2027-03-22] | 2027-03-24 | closed: "Lifted, down to a major" (review transcript) |

Three majors came out of the second look:

- **C14, PER-001:** no open date had a way to close it beside the new words (review transcript). Drawn since, on every open date. [E: designs/PRD-002/calendar-closed.html]
- **C15, PER-001:** a date closed by hand does not reopen itself if the client cancels, and nothing says so (review transcript). Drawn since, as a line beside the close. [E: designs/PRD-002/calendar-closed.html]
- **C16, PER-004:** the page does not say when the guide will answer, or that they may cancel and refund (review transcript). With C10, on the list for when the pilot is read. [E: Sam Rivera, 2027-03-24]

## Output contract

| Part | Value |
|---|---|
| Baseline | DES-001 as updated 2027-03-19; two personas, one voice on cancellations; no proto-personas |
| Trade-off | The traveller's line costs half a day. [E: signals/2027-03-22-engineering-price-after-design-review.md] Without the two changes that lifted the blockers, a guide sells a day twice and a traveller loses flights. [I] |
| Confidence | Medium (0.5). Both personas are stale, and no real guide or traveller has seen this. [I] Five guides using the screens would raise it; one who sells a phone booking's day twice would lower it |
| Check date | 2027-04-02: what five guides do with a phone booking |

## Done check

| Criterion | Met | Evidence |
|---|---|---|
| 1. Connects, and can say what is kept | partly met | Findings 5 and 7 |
| 2. Knows what is closed, and by whom | met | "Closed" against "Closed by you" is clear (review transcript) |
| 3. Deals with three clashes | partly met | Finding 4; keyboard and screen reader not tested |
| 4. Never reopens a taken time unawares | not met | Finding 3 |
| 5. Knows when reading has stopped | partly met | Finding 2 |

## Next step

Show the screens to five guides by 2 April.

## Sign-off

```
Owner: Sam Rivera
Signed:
Overrule:
```

## Runs

- 2027-03-24: RUN-2027-03-24-1. Each persona saw only its own changed screens, its first finding and the change.
- 2027-03-22: RUN-2027-03-22-1. Two separate sub-agents, neither seeing the other's brief or answer. Every word is in `factory/runs/RUN-2027-03-22-1/review-transcript.md`.
