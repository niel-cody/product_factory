---
id: RUN-2026-12-20-7-transcript
type: run
title: PRD-001 grill, rework, transcript
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/grader.md, context/glossary.md, context/strategy.md]
updated: 2026-12-20
graded: none
light: green
---

# PRD-001 grill, rework, transcript

Grill session 1 goes on from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`, G1 to G11. G numbers carry on from G12.

Sam Rivera, 2026-12-20, on the grade: "My fault. Show me every change I have not seen, before and after, and I'll answer each. Rework the rest."

## Gap lens walk of rule 11 and D9 to D11

Rule 11 is new at G9, and D9, D10 and D11 are behaviour decisions, so each goes through all five lenses. Any rule an answer adds is walked in the next pass, until a pass adds nothing.

| Rule or decision | Settled, and where | Not settled by any source |
|---|---|---|
| Rule 11, D9 | Edges: a guide on two outfitter accounts loses only the feed "on that account" (rule 11). States and timing: bookings already made stand (rule 4) | Knock-on effects: departures that still name the guide reopen at the next read and can sell seats before the office reassigns them. Who and where: who records that a guide has left, set against row 2, where nobody but the guide, "the office included", may remove their feed; no row of who may change it covers it. Edges: a company feed left tied to no guide: is it still read, and whose busy times does it hold? |
| D10 | Refusals: nothing reopens while the feed is broken (rule 6) | Who and where: the guide's message says they can close a departure by hand, but row 3 gives the per-departure choice to the office alone, and no row says who may close an outfitter departure by hand. Edges: an untied company feed breaks: who is told? |
| D11 | States and timing: a clock change during a departure is handled by comparing real moments (D11) | Edges: a busy time with no time zone of its own, and where a departure's local time comes from: the glossary gives a departure a date, a start time and a meeting point, and no time zone |

Five questions, worst consequence first: G12 departures that reopen with no guide (customers and money); then who records a leaver (personal data); then the untied company feed (personal data); then who may close an outfitter departure by hand; then busy times with no time zone.

## G12

**Rule 11 · Knock-on effects** (gap lens 1 of 5)
DEC-002 criterion 4: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."
DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand"

When a guide leaves, rule 11 deletes their busy times, so departures still naming them reopen and can sell seats before the office reassigns them. What happens?

A. They close to new bookings until the office names another guide; bookings already made stand.
B. They reopen, as rule 11 says now, and the office reassigns them the same day.
C. They stay as they were before the guide left, open or closed, until the office acts.

Recommended: A. A departure with no guide should not sell, and a wrong open costs a cancelled traveller (PRD-001 D3). It changes your G9 answer, which reopened them. Trade-off: those departures sell nothing until the office reassigns them.
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "G12: A. A departure still naming a guide who has left closes until the office names another guide; the office's list shows it as closed for that reason, and the reminder after two working days covers it too. That changes my G9 answer: rule 11 and D9 say 'close' where they now say 'reopen'."

Sam Rivera, 2026-12-20, on the G12 edits: "I haven't seen G12's edits, so don't apply them: queue them before and after with the next question, and I'll say yes to each once I've read it." And: "From now on, I answer only what I've seen." The edits are changes 61 to 65 in this run's `pending-changes.md`, not applied.

Outcome: adapted (the office's list and the reminder added). It reopens G9 and changes D9, as Sam Rivera says. Checked against G1 to G11: no other clash; it uses D5's reminder after two working days. Checked against DEC-002's floor: Waypoint closes a departure and records no rota, so it stays short of a booking system.

## Second pass: the amended rule 11

Rule 11 as changes 62 and 64 would read, through the five lenses. It adds one gap: who and where, who may name another guide on an outfitter departure, which no row of who may change it covers. The walk goes on after the next answers, until a pass adds nothing.

Left, worst consequence first: G13 who records that a guide has left (personal data); the untied company feed (personal data); who may name another guide on a departure; who may close an outfitter departure by hand; busy times with no time zone.

## G13

**Rule 11 · Who and where** (gap lens 2 of 6)
DEC-002-C7: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times"
DEC-002 criterion 4: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."

Who records that a guide has left an outfitter account? Row 2 says nobody but the guide, "the office included", may remove a guide's feed, yet leaving removes it.

A. The office records it; leaving removes the feed as a result, and row 2 still bars removing it directly. The guide is told.
B. Only the guide, from their own login.
C. Either: the guide from their login, or the office.

Recommended: C. The office decides who is on its account, and a guide can already remove their own feed at any time (row 2). It also works if guides have no login (Q10). Trade-off: the office can end the read of a guide's calendar, which row 2 otherwise leaves to the guide.
Your call, or give me your own answer.

**Sam Rivera, 2026-12-20, on changes 61 to 65:** "I've read changes 61 to 65, before and after, in pending-changes.md. Yes to each of 61, 62, 63, 64 and 65 exactly as written there; apply them and record my yes word for word against each."

**Answer, Sam Rivera, 2026-12-20:** "G13: C, either. When the office records it, the guide gets a message saying so and who recorded it, so nobody's read ends without them knowing. Row 2 needs an exception for this one case; queue that change and the rule 11 wording, before and after, with the next question. Don't apply them until I've seen them."

Outcome: adapted (the guide is told, and by whom). Checked against G1 to G12: it makes the one exception to row 2 that this needs, as Sam Rivera says; no other clash. Checked against DEC-002-C7 and criterion 4: a read ends sooner, never later, so both hold. Queued as changes 66 to 70, not applied.

Third pass, on rule 11 as change 66 would read and the new row in change 68: refusals now have words in the new row; edges, a guide with no login is covered by the office recording it (Q10). It adds nothing new.

Left, worst consequence first: G14 the untied company feed (personal data); who may name another guide on a departure; who may close an outfitter departure by hand; busy times with no time zone.

## G14

**Rule 11 and D10 · Edges** (gap lens 3 of 6)
DEC-002-C7: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times"
DEC-002 criterion 4: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."

When a guide leaves, rule 11 unties their company feed, so it is tied to no guide. Is it still read?

A. No: an untied company feed is not read and its busy times are deleted until the office ties it to a guide; the office is told it is untied.
B. It is still read but closes nothing.
C. It is removed, as rule 7; the office connects it again.

Recommended: A. Busy times tied to no guide protect nothing and are the data Q2 asks about, and keeping the link spares the office reconnecting. It also settles D10's edge: an untied feed is not read, so it cannot break. Trade-off: that feed protects nobody until it is tied again.
Your call, or give me your own answer.

**Sam Rivera, 2026-12-20, on changes 66 to 70:** "I've read changes 66 to 70, before and after, including the refusal words in 68. Yes to each of 66, 67, 68, 69 and 70 exactly as written. Apply them and record my yes against each."

**Answer, Sam Rivera, 2026-12-20:** "G14: A. An untied company feed stops being read, its busy times are deleted, and the office is told, until it's tied to a guide again. Queue the changes, before and after, with the next question; don't apply them until I've seen them."

Outcome: taken. Checked against G1 to G13: no clash; it holds less data than D4 alone, and it settles D10's edge (an untied feed cannot break). Checked against DEC-002-C7 and criterion 4: both hold. Queued as changes 71 to 73, not applied.

Fourth pass, on rule 12 as change 71 would read: refusals, the office is told; edges, an office that unties a feed from a guide still on the account lifts that feed's closes, which follows from D4's tie and is the office's own choice; states and timing, a feed tied again is read at the next read, as any feed; knock-on effects, departures closed only by its busy times reopen at the next read unless rule 11 holds them closed. It adds nothing new.

Left, worst consequence first: G15 who may name another guide on a departure; who may close an outfitter departure by hand; busy times with no time zone.

## G15

**Rule 11 · Who and where** (gap lens 4 of 6)
DEC-002 criterion 4: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."

Rule 11 closes a departure until the office names another guide, and D4 has departures name the guides who lead them. No row of who may change it says who may change that name.

A. The outfitter account, by whoever holds its login, as with rows 3, 6 and 7; a guide on the account who tries is refused.
B. The office, or the guide named on the departure, handing it to a colleague.
C. Any guide on the account.

Recommended: A. It keeps D2's rule, no new role, and the office already ties feeds to guides. Trade-off: a guide cannot hand a departure to a colleague themselves.
Your call, or give me your own answer.

**Sam Rivera, 2026-12-20, on changes 71 to 73:** "I've read changes 71, 72 and 73, before and after. Yes to each, exactly as written. Apply them and record my yes against each."

**Answer, Sam Rivera, 2026-12-20:** "G15: A. The outfitter account, by whoever holds its login, changes the guide named on a departure, as rows 3, 6 and 7 do; a guide on the account who tries is refused. Queue the changes, before and after, with the next question; don't apply them until I've seen them."

Outcome: taken. Checked against G1 to G14: no clash; it follows D2. Checked against DEC-002's floor: naming a guide on a departure is a field Waypoint already has under D4, not a rota, so Waypoint stays short of a booking system. Queued as changes 74 to 76, not applied.

Fifth pass, on the new row in change 74: refusals have words; edges, a departure naming no guide after a leaver is closed by rule 11 until a guide is named; states and timing, a departure renamed to a guide whose feed reads busy closes at the next read, as rule 3 does. It adds nothing new.

Left: G16 who may close an outfitter departure by hand; then busy times with no time zone.

## G16

**D10 · Who and where** (gap lens 5 of 6)
DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand"

D10's message tells a guide whose company feed is broken that they can close a departure by hand, but row 3 gives the per-departure choice to the office alone, and no row says who may close an outfitter departure by hand.

A. The guide named on a departure may close it by hand, from their own login; only the office reopens it.
B. Only the office closes or reopens by hand; D10's message tells the guide to ask the office.
C. The named guide may close and reopen by hand.

Recommended: A. The guide knows first when they are busy, a wrong close costs less than a wrong open (PRD-001 D3), and reopening stays with the office, as C1 has it choose. Trade-off: a guide's close can lose a sale until the office reopens it; and a guide with no login (Q10) cannot close.
Your call, or give me your own answer.

**Sam Rivera, 2026-12-20, on changes 74 to 76:** "I've read changes 74, 75 and 76, before and after, including the refusal words in 74. Yes to each, exactly as written. Apply them and record my yes against each."

**Answer, Sam Rivera, 2026-12-20:** "G16: A. The named guide may close a departure by hand; only the office reopens it. Queue the changes, before and after, with the last gap question; don't apply them until I've seen them."

Outcome: taken. Checked against G1 to G15: no clash; it fits D10's message, which already tells the guide they can close by hand, and row 3 still gives the office the busy-time choice. Checked against DEC-002-C1: the office still chooses whether a busy time closes a departure. Queued as changes 77 to 80, not applied.

Sixth pass, on rule 13 and the row in change 78: refusals have words; edges, a guide with no login cannot close by hand, which Q10 already holds open; states and timing, a departure closed by hand with bookings keeps them (rule 4); knock-on effects, none past rule 4. It adds nothing new.

Left: G17, busy times with no time zone.

## G17

**D11 · Edges** (gap lens 6 of 6)
DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand"

D11 judges overlap on real moments, but some calendars write a busy time with no time zone of its own, and the glossary gives a departure a date, a start time and a meeting point, not a time zone. How are those read?

A. A busy time with no zone is read in the departure's local time, as an all-day time is (D11); a departure's local time is the time zone of its meeting point.
B. A busy time with no zone is read in the guide's account time zone.
C. A busy time with no zone is skipped, and the guide is told.

Recommended: A. It matches D11's rule for all-day times, and the meeting point is where the departure happens. Trade-off: a guide who writes zone-less times while away may close the wrong hours.
Your call, or give me your own answer.

**Sam Rivera, 2026-12-20, on changes 77 to 80:** "I've read changes 77 to 80, before and after, including both refusals in 78. Yes to 77, 78 and 80 exactly as written. Yes to 79, with one fix to its Why line: 'which DEC-002-C1 has choose departure by departure' becomes 'which DEC-002-C1 lets choose departure by departure'. Nothing else changes. Apply them and record my answers against each."

**Answer, Sam Rivera, 2026-12-20:** "G17: A. Read zone-less times in the departure's local time, as all-day times are, taking the meeting point's zone as the departure's. Queue the changes, before and after."

Outcome: taken. Checked against G1 to G16: no clash; it extends D11. Checked against DEC-002-C1: only busy and free times are read. Queued as changes 81 to 83, not applied.

Seventh pass, on rule 2 as change 81 would read: edges, a departure always has a meeting point (glossary), so it always has a local time; states and timing, a clock change is handled by real moments (D11). It adds nothing new. The lens walk is closed: every rule, rules 11 to 13 included, and every behaviour decision, D1 to D17, has been through the five lenses.

The held fixes from the RUN-2026-12-20-6 grade are shown to Sam Rivera in one batch, changes 84 to 97 in this run's `pending-changes.md`, none applied. The grill record follows his answers.
