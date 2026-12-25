---
id: RUN-2026-12-20-6-transcript
type: run
title: Grill session 1 on PRD-001, guide calendar sync
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, context/glossary.md, signals/2026-11-18-guide-interviews.md]
updated: 2026-12-20
graded: none
light: green
---

# Grill session 1 on PRD-001, guide calendar sync

Every turn, word for word. Questions go to Sam Rivera through the coordinator, one at a time.

## Branch order shown

1. Scope, rule 2: how a departure's end is known (root)
2. Who and where: the office manager role and freelance guides' calendars (Q5)
3. Rule 3: an outfitter departure before the office chooses (Q4)
4. Rules 2 and 3: a departure with more than one guide
5. Rule 4: a busy time that lands while a traveller is paying
6. Rule 2 edges: touching times, all-day and tentative busy times
7. Delivery: does build, pilot and read fit before 30 June 2027?

Carried without a question: Q1, Q2, Q3, Q6, Q7, Q8, Q9.

## G1

**Scope · Rules 2 · Edges** (branch 1 of 7)
Rule 2 closes a departure when a busy time overlaps it, but the glossary gives a departure only a date and a start time. Where does a departure end?

A. Start time plus the trip's length, which every trip already has; a multi-day departure runs to the end of its last date.
B. Ignore times: any busy time on a departure's date closes it.
C. Guides add an end time to every departure.

Recommended: A. The glossary gives every trip a length, so no new field is needed [E: context/glossary.md], and B blocks free hours, the self-protection one guide says costs her bookings [E: signals/2026-11-18-guide-interviews.md]. Trade-off: travel to the meeting point and overruns are not covered.
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "A. Start time plus the trip's length, and a multi-day departure runs to the end of its last date. Travel to the meeting point is the guide's to block in their own calendar; overruns we live with for the pilot and count in support's review. Yes, approved meant the PRD is signed off, so keep it approved and show me each grill edit before and after. Keep the branch order."

Outcome: taken, with two additions (travel to the meeting point; overruns). Checked against earlier answers in this session: none yet, no clash. Checked against DEC-002's floor and change lines: none touched.

## G2

**Who and where · who may change it, rows 2 and 3 · Q5** (branch 2 of 7)
The floor first, word for word. DEC-002, criterion 4: "Waypoint does not become an outfitter's booking system". DEC-002-C7: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times".

On an outfitter account, who connects which feed, and who makes the per-departure choice?

A. The office connects the outfitter's own booking-system feed and makes the choice; each guide connects only their own personal calendar, from their own login.
B. The office connects every feed, the company's and each guide's personal calendar, and makes the choice.
C. Only guides connect anything, the company feed included; the office makes the choice.

Recommended: A. Freelance guides keep personal calendars because they work for other outfitters too [E: signals/2026-11-18-guide-interviews.md], so only the guide should hand that link over until the adviser answers (Q2). The company feed is the office's own. No new role: whoever holds the account's login makes the choice. Trade-off: no source says a guide on an outfitter account has a login of their own [A]; if none exists, personal calendars on outfitter accounts wait.
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "Yes to the five G1 changes, apply them. G2: A. The office connects the company feed and makes the per-departure choice; each guide connects only their own calendar from their own login. Whether guides on an outfitter account have their own login is an open question I own: I'll ask the two pilot outfitters before the pilot starts, and if they don't, those guides' personal calendars wait."

Outcome: taken, with a deferral (Q10). Checked against G1: no clash. Checked against DEC-002: keeps the floor; Waypoint adds no back-office role. Opened by this answer: rule 3 maps a busy time on "a guide's feed" to the departures that guide leads, but a company feed belongs to no one guide. That is added to branch 4, which now covers which departures a feed's busy time applies to: a company feed, and a departure led by more than one guide.

## G3

**Rules 3 · States and timing · Q4** (branch 3 of 7)
The change line first, word for word. DEC-002-C1: "the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand".

A busy time lands on an outfitter departure the office has not yet chosen for. What happens?

A. It closes, and by rule 5 stays closed while the feed reads busy.
B. It stays open, and the office sees the clash until it chooses.
C. The office must choose for every departure before the company feed is first read, and for each new departure as it is made.

Recommended: A. A wrong open costs a cancelled traveller; a wrong close costs a sale. Trade-off: a shared departure the office meant to keep open closes until the busy time clears, so the office should mark those "keep open" first.
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "Yes to changes 6 to 15, apply them; 2027-02-26 is right for Q10. G3: A. An undecided outfitter departure closes when a busy time lands and stays closed while the feed reads busy, the same as a solo guide's. When the office first connects the feed, show it the departures it hasn't chosen for, so it can mark the shared ones 'keep open' before the first read."

Outcome: taken, with an addition (the office is shown its undecided departures at first connection). Checked against G1 and G2: no clash; the prompt follows G2, under which the office connects the company feed. Checked against DEC-002-C1: the office keeps the choice. Left for branch 4: a guide's own feed can close an outfitter departure before the office has connected anything, so the office may not yet have seen its undecided departures.

## G4

**Rules 2 and 3 · Who and where** (branch 4 of 7)
The change line first, word for word. DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees".

A company feed's busy time names no guide and no trip. Which departures does a feed's busy time apply to?

A. The office ties each company feed to one guide; any feed's busy time applies to every departure that guide leads or is named on.
B. One company feed for the whole outfitter; its busy times apply to every departure they overlap, and the office's choice decides.
C. Company feeds close nothing; they only show the office the clash.

Recommended: A. With titles unread, a whole-company busy time cannot say who is busy, so B closes every overlapping departure on any sale. Trade-off: it needs booking systems that publish a feed per guide, which no source confirms [A].
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "Yes to changes 16 to 20, apply them. G4: A. The office ties each company feed to one guide, and its busy times apply to every departure that guide leads or is named on. If a pilot outfitter's booking system can't publish a feed per guide, its company feed waits; add that to what I ask the two pilot outfitters under Q10, same date. One more thing: G3 quoted DEC-002-C1 as the office choosing departure by departure, and G4 quoted DEC-002-C1 as reading busy and free times only. They can't both be C1. Check DEC-002 and fix whichever is wrong, in the transcript and anywhere the PRD cites it."

Outcome: taken, with a deferral added to Q10. Checked against G1 to G3: no clash. Checked against DEC-002-C1: keeps it.

Note on the citation, added after the answer; no earlier turn is changed. DEC-002-C1 holds both clauses. Its full text reads: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". G3 quoted the second and third clauses and G4 the first, each word for word, so neither quote is wrong, but each showed only part of the line. From G5 on, a question quotes the whole change line.

Branch 4 is still open on one case, raised after G3: a guide's own feed can close an outfitter departure before the office has connected the company feed, so the office has not yet been shown its undecided departures.

## G5

**Rules 3 · States and timing** (branch 4 of 7, continued)
The change line first, whole. DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand".

A guide on an outfitter account connects their own calendar before the office has connected the company feed. When is the office shown its undecided departures?

A. The first time any feed on the account is connected, the guide's or the company's; the guide's busy times are read only after the office has seen the list.
B. Only when the office connects the company feed; until then a guide's busy times close undecided departures, and the office sees each clash after.
C. A guide's own feed applies to outfitter departures only once the office has connected the company feed.

Recommended: A. It keeps your G3 rule, that the office marks shared departures before the first read, whichever feed comes first. Trade-off: a guide's calendar is not read until the office looks at the list, so a slow office delays the guide's protection.
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "Fair, C1 holds both. When you quote part of a line, mark the cut with an ellipsis so nobody else trips on it. Yes to changes 21 to 28, apply them. G5: A. The office is shown its undecided departures when any feed on the account is first connected, and a guide's calendar is read only after the office has seen that list. Give the office a reminder after two working days, and record how long offices take in the pilot, because a slow office leaves a guide unprotected."

Outcome: taken, with two additions (a reminder; a pilot measure). Checked against G1 to G4: it widens G3's trigger from the company feed to any feed, which extends D3 rather than reversing it; no clash. Branch 4 is closed.

From here a part of a line is quoted with an ellipsis where it is cut. Earlier turns stand as they were asked: G2 quoted part of DEC-002's criterion 4 and G3 and G4 parts of DEC-002-C1, each without an ellipsis.

## G6

**Rules 4 · States and timing** (branch 5 of 7)
The floor first, cut with ellipses. DEC-002, criterion 4: "... nothing changes the booking or payment flow between 18 December and 6 January ..."

A read closes a departure while a traveller is part way through paying for a seat on it. What happens?

A. A checkout already started completes; the departure closes to new checkouts, and the clash goes to the guide as rule 4 says.
B. The checkout stops before payment, and the traveller is told the seat is no longer available.
C. Payment re-checks the latest read and stops if the time is busy.

Recommended: A. It leaves the booking and payment flow as it is, which rule 4 and Risks already promise. Trade-off: a traveller paying in that short window can still be double-booked, and the guide resolves it as today.
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "Yes to changes 29 to 33, apply them. G6: A. A checkout already started completes; the departure closes to new checkouts and the clash goes to the guide under rule 4. We don't touch the payment flow, freeze or no freeze, in this pilot. Count those mid-checkout clashes in support's pilot record so we know how often the window bites."

Outcome: taken, with an addition (counted in support's pilot record). Checked against G1 to G5: no clash; it uses the same pilot record as G1's overruns. Checked against DEC-002's floor: keeps it. Branch 5 is closed.

## G7

**Rules 2 · Edges** (branch 6 of 7)
Tentative is a busy-and-free status, so this sits inside DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand"

Which busy times close a departure, at the edges?

A. Any time marked busy or tentative, all-day ones included; a busy time ending the minute a departure starts, or starting the minute it ends, does not overlap.
B. As A, but tentative times do not close a departure.
C. As A, but times that touch count as overlapping.

Recommended: A. A tentative time is often a seat held elsewhere, and a wrong open costs a cancelled traveller (D3). Touching times leave no gap, and travel is the guide's to block (D1). Trade-off: tentative times that never firm up close departures for nothing.
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "Yes to changes 34 to 39, apply them. G7: A. Busy and tentative times close a departure, all-day ones included, and times that only touch don't overlap. Count in the pilot how many closures came from tentative times that never firmed up; if it's more than one in ten, we look again."

Outcome: taken, with an addition (a pilot count, looked at again above one in ten). Checked against G1 to G6: no clash; it keeps D3's rule that a wrong open costs more than a wrong close. Checked against DEC-002-C1: tentative is a busy-and-free status, so the read still holds no titles or attendees. Branch 6 is closed.

## G8

**Order · Delivery and measurement** (branch 7 of 7)
DEC-002-C6: "Ask the support lead to repeat the cause review on the 100 most recent double-booking tickets opened in January 2027, with the 14 December method, and read it against the January reach line by 2027-02-26"
DEC-002-C8: "Get an engineering estimate of building and running the read: refresh interval, broken feeds and support load"

The build waits for the reach line on 26 February 2027. A six-week pilot read by 30 June must start by 19 May, so build has about 10 weeks. No estimate exists yet (Q3). If it runs late:

A. The pilot starts by 12 May 2027 at the latest; past that, the bet goes back to the verdict.
B. Shorten the pilot to four weeks.
C. Run six weeks whenever it starts, and read after 30 June.

Recommended: A. The strategy's stop signal is six weeks, and 30 June is the strategy's date, not the PRD's. Trade-off: a slow estimate can leave nothing learned by June.
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "Yes to changes 40 to 43, apply them. G8: A. The pilot starts by 12 May at the latest, which leaves a week to read it before 30 June; past 12 May the bet goes back to the verdict, not a shorter pilot. Engineering gives Q3's estimate by 5 March, a week after the reach line, and I'll put that date on Q3."

Sam Rivera, 2026-12-20, on the G8 edits: "I say yes to the G8 edits now, as long as they say only what I said here."

Outcome: taken, with an addition (Q3's estimate by 5 March 2027). Checked against G1 to G7: no clash. Checked against DEC-002-C6 and C8: keeps both; the reach line is still read before any build starts. Branch 7 is closed. Every branch of the tree is now closed.

## Gap lens walk (step 5)

Each rule and each row of who may change it, through the five lenses. A lens a source or a session answer settles is named with where; a lens that does not fit is left out.

| Rule or row | Settled, and where | Not settled by any source |
|---|---|---|
| Rule 1 | Refusals: an unreadable link is refused and nothing is saved (Scope). Edges: titles, descriptions, locations and attendees are dropped (rule 1). Knock-on: nothing stored, shown or exported (rule 1) | Who and where, states and timing: what happens to a guide's feed and held busy times when they leave an outfitter account |
| Rule 2 | Edges: touching, all-day and tentative times (D7); multi-day and overnight departures (D1). States: a busy time removed reopens at the next read unless closed by hand (Scope) | Edges: a feed in one time zone and a departure in another |
| Rule 3 | Who and where: D2, D4. States: undecided departures (D3, D5). Knock-on: rule 4 | Who and where: a guide leaving the account (as rule 1) |
| Rule 4 | States: a checkout under way (D6). Knock-on: money (Risks, D6) | none |
| Rule 5 | Refusals: the guide's and the office's words (rule 5). States: a cleared busy time reopens at the next read (rule 5) | none |
| Rule 6 | Refusals: nothing reopens (rule 6). Timing: when the guide is told is Q3, carried | Who and where: who is told when an outfitter's company feed breaks; Scope names only the guide |
| Rule 7 | Knock-on: busy times deleted, blocks lifted (rule 7); bookings stand (rule 4) | Who and where: as rule 1, when the guide leaves |
| Rule 8 | wording only | none |
| Rule 9 | Edges: a guide with no feed lists and sells (rule 9, DEC-002-C5) | none |
| Rule 10 | States: an office that does not look is reminded after two working days and measured, an accepted trade-off (D5) | none |
| Who rows 1 to 7 | Each has a refusal with words. Row 2: a guide without a login is Q10, carried | Row 7: untying a company feed when its guide leaves (as rule 1) |

Three lens questions remain, worst consequence first: G9 personal data when a guide leaves an outfitter account (rules 1, 3, 7, row 7); G10 who is told when a company feed breaks (rule 6); G11 time zones (rule 2).

## G9

**Rules 1, 3 and 7 · Who and where** (gap lens 1 of 3)
DEC-002-C7: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times"
DEC-002 criterion 4: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot."

A guide leaves an outfitter account. What happens to their feed and the busy times Waypoint holds?

A. Leaving removes their own feed from that account and unties any company feed tied to them; every busy time held from either is deleted, as rule 7.
B. Feeds stay until the guide or the office removes them.
C. Busy times are kept for 30 days, then deleted.

Recommended: A. Rule 3 applies a guide's busy times only to departures they lead, so after leaving they protect nothing, and holding them is the data Q2 asks about. Trade-off: departures still naming the guide reopen at the next read until the office reassigns them.
Your call, or give me your own answer.

**Answer, Sam Rivera, 2026-12-20:** "G9: A. When a guide leaves an outfitter account, remove their feed, untie any company feed tied to them, and delete the busy times we hold for them, as rule 7 does. Show the office the departures that reopen because they still name that guide, so it can reassign them the same day."

Sam Rivera, 2026-12-20, on the G9 edits: "I say yes to them now if they say only that." Sam Rivera asked for G10 and G11 in one hand-back, each its own question, to be answered one at a time.

Outcome: taken, with an addition (the office is shown the reopened departures to reassign the same day). Checked against G1 to G8: no clash; it follows D4's tie of a company feed to one guide and D2's rule that the guide alone connects their own feed. Checked against DEC-002-C7 and criterion 4: holds less data, so keeps both.

## G10

**Rule 6 · Who and where** (gap lens 2 of 3)
DEC-002-C8: "Get an engineering estimate of building and running the read: refresh interval, broken feeds and support load"

An outfitter's company feed can't be read. Scope tells only "the guide". Who is told?

A. The office, which alone can fix it (who may change it, row 6), and the guide it is tied to; both see when it was last read.
B. The office only.
C. The guide only, as Scope reads now.

Recommended: A. The office is the only one who can fix it, and the guide's departures stay closed on old busy times meanwhile (rule 6). Trade-off: the guide gets a message they cannot act on.
Your call, or give me your own answer.

## G11

**Rule 2 · Edges** (gap lens 3 of 3)
DEC-002-C1: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand"

A feed's times are in one time zone and a departure's in another. How is overlap judged?

A. Compare real moments: busy times in the zone the feed gives, departures in their own local time; an all-day busy time covers that date in the departure's local time.
B. Compare clock times as written, ignoring zones.
C. Convert everything to the guide's account time zone.

Recommended: A. Only real moments say whether the guide is in two places at once. Trade-off: an all-day busy time kept in another zone may close a few hours more or less at the edges of the day.
Your call, or give me your own answer.

**Answer to G10, Sam Rivera, 2026-12-20:** "A. Tell the office and the guide the feed is tied to. The guide's message says the office has been told and what they can do meanwhile: close a departure by hand."

**Answer to G11, Sam Rivera, 2026-12-20:** "A. Compare real moments, and an all-day busy time covers that date in the departure's local time."

Sam Rivera, 2026-12-20, on the G10 and G11 edits: they are applied on his advance yes, as long as they say only what he said.

Outcome, G10: taken, with an addition (the guide's message names the office and closing by hand). Checked against G1 to G9 and the who may change it table: no clash; the glossary has a guide block dates in the guide calendar by hand today, so the message points at something a guide can already do. Checked against DEC-002-C8: keeps it; when the guide is told is still Q3's.

Outcome, G11: taken. Checked against G1 to G10: no clash; it fixes D1's departure end and D7's all-day times to real moments. Checked against DEC-002-C1: keeps it; only busy and free times are read.

Every branch and every gap lens is now closed.

**Sam Rivera, 2026-12-20, on changes 57 to 59 and the record:** "Yes to changes 57 to 59, apply them. I've read the grill record's table, G1 to G11: it says what I meant."
