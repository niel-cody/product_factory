---
id: RUN-2026-12-20-22-lenses
type: run
title: Lens returns for the PRD-001 risk register
status: draft
station: prd
owner: Sam Rivera
links: [RUN-2026-12-20-22, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/strategy.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-12-14-double-booking-cause-review.md]
updated: 2026-12-20
graded: none
light: amber
---

# Lens returns for the PRD-001 risk register

Lenses ran in sequence in one context, in the order below, each return written here before the next began (see `input.md`, step 4). Each lens was given PRD-001 at approved, updated 2026-12-20, its flows from `input.md`, its seat file or the fallback questions, "industry rules: none named" (the configured starter is not present), and `skills/risk-register/references/scales.md`. Rows are the register's row shape; the labels are settled in the register, where the merge and the audit run.

## Money (seat: finance)

Flows: F1, F2.

| # | Flow and section | What goes wrong | Who is hurt and how | Likelihood | Impact | Control today | Proposed control and cost |
|---|---|---|---|---|---|---|---|
| M1 | F1, Rule 4, PRD-001 D6 | A checkout started just before a read closes the departure completes, so a deposit is taken for a time the guide has already sold elsewhere | The traveller: deposit held in the client money account for a seat that does not exist until the guide cancels and the refund runs | Medium: needs a checkout to start inside the window before a read lands; the window's length waits on the refresh interval (Q3), and no file measures how often it bites (DEC-007) | High: money held when it should not be; the six flagged double-bookings in November were all refunded, £440 | The clash is shown to the guide and office (Rule 4); support counts mid-checkout clashes (DEC-007) | Support contacts the traveller the same day a mid-checkout clash is flagged and runs the refund once the guide cancels; support time per clash, no payment-flow change |
| M2 | F2, Rule 4; Scope, Tell the guide of a clash | The read shows a clash on a departure with bookings and cancels nothing; if the guide leaves it, the balance is charged 14 days before departure on a trip the guide cannot run | The traveller: charged the balance for a seat the guide cannot deliver, refunded only when the guide cancels | Medium: needs a guide to leave a clash open past the balance date | High: money taken and held when it should not be | The clash is shown to the guide and office (Rule 4); nothing chases a clash left open | A reminder to the guide and office while a clash is open, and before the balance date; a message rule, no change to the payment flow |

Nothing else on these flows: payouts, commission and refund rules are unchanged (Rule 4; Risks, Money). Lost bookings from a wrong close are lost trade, not money moving, so this lens leaves them to operations.

## Security and privacy (seat: security and privacy)

Flows: F3, F4, F5, F6, F7, F9, F16.

| # | Flow and section | What goes wrong | Who is hurt and how | Likelihood | Impact | Control today | Proposed control and cost |
|---|---|---|---|---|---|---|---|
| S1 | F4, Scope, Connect a feed | The pasted feed link is kept to read again; no rule or row says who may see it or how it is kept, and a calendar link opens the whole calendar, titles and attendees included, to whoever holds it | The guide's other clients: names and event details reach someone the guide never gave them to | Low: needs someone to reach the stored link and use it on purpose | High: personal data exposed (assumed: no file shows what a feed link carries) | No control: Rule 1 covers what is stored from a feed, not the link itself | Treat the link as a secret: stored encrypted, never shown in full after pasting, never logged; a storage and display rule in the build |
| S2 | F3, Rule 1; Rule 6 | A read that fails part way leaves raw feed content (titles, attendees) in an error record or log | The guide's other clients: names stored against Rule 1 | Medium: a failed parse that logs its input is a believable default, and failed reads are a normal path under Rule 6 | High: personal data stored that the PRD forbids | Rule 1 and its tester check of anything stored, shown or exported | Add a broken feed to Rule 1's test: a feed that fails to read leaves no title, description, location or attendee in any log or error record; one test case |
| S3 | F5, who may change it, row 5; PRD-001 D2 | The outfitter account sees a freelance guide's personal busy times against its departures, so it learns when the guide is working elsewhere | The freelance guide: their work for other outfitters becomes visible to this one | High: in the normal path whenever a freelance guide connects | Medium: the office sees only busy, not who with (Rule 1) | Only the guide connects their personal calendar (D2); no titles kept (Rule 1) | Tell the guide on the connect screen that the office will see these busy times against its departures; one line of copy |
| S4 | F6, PRD-001 D2; Q10 | If outfitter guides use the office's shared login, the refusals in who may change it (rows 3, 6, 7, 9, 10) do not hold, so any guide can reopen hand closures, tie feeds or record leavers | Guides and travellers: wrong opens and ties made under the office's name | Medium, assumed: no source says whether outfitter guides share the office login (Q10) | Medium: a wrong open or tie until the office notices | Q10 asks the pilot outfitters before the pilot; personal calendars wait if guides have no login (D2) | Add to Q10: do guides use the office login; if so, hold the outfitter rules until they do not; no build cost |
| S6 | F3, Rule 1 | A data breach exposes the busy times Waypoint stores | Guides | not rated | not rated | not rated | Dropped at the lens: names no flow; S1 and S2 are the flow-specific forms |
| S7 | F7, Rules 7 and 11 | Deleted busy times survive in backups | Guides | not rated | not rated | not rated | Dropped at the lens: reads true of any deletion rule; retention is in the adviser's review (Q2) |
| S5 | F7, Rule 11; PRD-001 D13 | The office records the wrong guide as left: that guide's personal feed is removed, their busy times deleted and their departures closed | The guide: unprotected and unable to sell those departures until they reconnect and the office names them again | Low: needs the office to pick the wrong guide | Medium: lost trade with a fix | The guide is sent a message saying so and who recorded it (Rule 11, D13) | An undo for the office for a day; the guide still reconnects; one action |

Nothing new on F9: Rule 14 keeps counts, no times, shows them nowhere and deletes them by 30 June 2027; their lawfulness is legal's. F16 is legal's: the data is held only where the guide hands it over (D2).

## Legal and risk (seat: legal and risk)

Flows: F1, F3, F4, F5, F9, F13, F16.

| # | Flow and section | What goes wrong | Who is hurt and how | Likelihood | Impact | Control today | Proposed control and cost |
|---|---|---|---|---|---|---|---|
| L1 | F3, F9, F16; Rules 1 and 14; Risks, Regulation; Q2 | Waypoint holds busy times, tentative marks and per-guide pilot counts, from guides in more than one region, with no word yet on what the law asks | Guides and their other clients; Waypoint's licence to operate | Medium, assumed: no adviser has been asked | High: a regulatory breach | No pilot starts until the adviser's answer is written in (Order 4; Risks register row; DEC-002-C7) | Keep the gate, and ask the adviser before build as well as before the pilot; adviser's fee |
| L2 | F1, Rule 4 | A deposit taken for a seat sold elsewhere is held until the guide cancels | The traveller | as M1 | as M1 | as M1 | as M1 |
| L3 | F13, Rule 8 | Rule 8 covers traveller pages only; a support agent asked whether availability is live says yes | The traveller: a promise the read cannot keep | Medium: availability, cancellation and double-booking tickets are a large share of traveller tickets | Medium: a promise to a customer missed | Rule 8, for pages only | A set reply for support before the pilot (the register's policy replies); one saved reply |
| L4 | F5, who may change it, row 5 | The office sees a freelance guide's personal busy times | The freelance guide | as S3 | as S3 | as S3 | Name it in the adviser's review (Q2) as well as S3's copy line |
| L5 | F4, Scope, Connect a feed | A booking-system supplier's terms forbid passing its feed to another marketplace | The outfitter | none behind it | none behind it | none | none |

## Safety (no seat; fallback questions)

Flows: F2, F7, F8.

| # | Flow and section | What goes wrong | Who is hurt and how | Likelihood | Impact | Control today | Proposed control and cost |
|---|---|---|---|---|---|---|---|
| SA1 | F8, PRD-001 D15; Rule 11 | A guide leaves; their departures close until the office names another guide, and the reminder after two working days pushes the office to name someone; nothing checks the new guide's award fits the trip's activity | Travellers on that departure: led by a guide without the award for, say, glacier terrain | Low: needs the office to name a guide not qualified for that activity | High: someone hurt | No control on this step: the qualification check is at sign-up and yearly, per guide | When the office names a guide, check the guide's award against the trip's activity and refuse a mismatch; a lookup on one screen |
| SA2 | F2, Rule 4 | A clash shown to the guide is still open on the day; the guide is due in two places and takes both groups together, over the ratio the departure was set for | Travellers: a group over its safety ratio | Low: needs the clash left to the day and a guide choosing to run over ratio | High: someone hurt | The clash is shown to the guide and office (Rule 4); the guide keeps the safety call (Users, PER-008) | The open-clash reminder in M2, with a last one two days before departure; same message rule |
| SA3 | F7, Rule 11; PRD-001 D12 | Travellers already booked on a departure that names a guide who has left stay booked; if the office names nobody, they travel to a meeting point with no guide | Travellers: stranded, travel costs lost | Low: needs the office to miss two reminders | High: money lost (travel is not covered) | The office's list shows it closed for that reason, with a reminder after two working days (Rule 11, D12) | Tell support when such a departure with bookings has no guide named a set number of days before it starts, so support can contact the travellers; one alert |

## Operations (seats: operations; customer success and support)

Flows: F1, F2, F5, F6, F7, F8, F10, F11, F12, F13, F14, F15.

| # | Flow and section | What goes wrong | Who is hurt and how | Likelihood | Impact | Control today | Proposed control and cost |
|---|---|---|---|---|---|---|---|
| O1 | F10, Rule 6; Scope, When a feed breaks; Q3 | A broken feed keeps its last good read's blocks, but busy times added after it are not seen, so departures stay open on times the guide has since sold, while the guide thinks the read protects them | Travellers double-booked; the guide | Medium: needs a feed to stop reading while the guide sells elsewhere | High: deposit held for a seat sold elsewhere | The guide is told the feed failed and when it was last read (Rule 6), after a delay Q3 sets | Tell the guide at the first failed read, not after a delay; more messages from brief outages |
| O2 | F2, Rule 4 | Every clash on a departure with bookings is settled by hand by the guide or office, and no rule says who tells the traveller or by when | Office and guide time; the traveller told late | High: every clash on a booked departure goes this way | Medium: a manual step at scale; one office manager said each double-booking took an hour at least | The clash is shown (Rule 4) | Merge with M2's reminder; support counts clashes settled within two days |
| O3 | F5, Rule 3; PRD-001 D4; who may change it, row 7 | The office ties a company feed to the wrong guide: the wrong guide's departures close and the right guide's stay open | Travellers double-booked; two guides | Medium: a manual tie per guide, at an outfitter of up to 11 guides | High: deposit held for a seat sold elsewhere | The guide a feed is tied to can view the tie (row 7) | Tell the guide when a company feed is tied to or untied from them; one message |
| O4 | F14, PRD-001 D17 | A busy time with no zone of its own is read in the departure's local time, so a guide whose calendar sits in another zone has the wrong hours closed and the right ones left open | Travellers double-booked | Low: the grill assumed most busy times carry a zone, and it needs a departure in another zone from the guide's calendar | High: deposit held for a seat sold elsewhere | No control for the wrong-zone case: D17 is the rule that produces it | Show the guide, once, the zone a zone-less feed is read in, and let them set the feed's zone; one setting |
| O5 | F10, F11, Rules 5 and 6; who may change it, rows 1 and 4 | A broken or wrong feed holds departures closed; nobody can reopen them while the feed reads busy, and support sees only that a feed is connected and when it was last read, so it cannot explain or help | The guide cannot sell those departures; support cannot answer | Medium | Medium: lost trade with a workaround (remove the feed) that also reopens real busy times | Guide told of a failed feed (Rule 6); removing the feed lifts its blocks (Rule 7) | Show support which read closed a departure and when; one line in the support view |
| O6 | F12, Rules 3, 5 and 10; PRD-001 D3, D5 | A shared departure the office did not mark "keep open", including one added after the first list, closes on one guide's busy time, and Rule 5 stops the office reopening it while that time is busy | The outfitter: seats left on a shared departure stop selling for the busy time's length | Medium | Medium: lost sales on one departure | The office sees its undecided departures before the first read and is reminded (Rule 10, D5) | Ask the office for the choice when it adds a departure on an account with a connected feed; one question |
| O7 | F2, Rule 2; PRD-001 D7; Rule 14 | Tentative times that never firm up close departures that could have sold | The guide: bookings lost | Medium | Medium | Rule 14's count, read at week six; above one in ten, Rule 2 is looked at again (D7) | No new control; the pilot count is the check |
| O8 | F12, Rule 10; PRD-001 D5 | A guide who connects waits unread until the office has seen its list | The guide: unprotected as today | Medium | Medium | Guide told why (Rule 10); office reminded after two working days; the pilot records the wait (Goals) | No new control |
| O9 | F7, Rule 11 | as SA3 | | | | | |
| O10 | F15, Scope | Guides told to write phone bookings into their calendar do not, so phone sales keep double-booking | | | | | |

| O11 | F10, Q3 | The read costs more to build and run than the team can carry | | | | | |

O10 is the PRD's reach, set in its stage tests (Problem, Q1), not a failure on this flow.
