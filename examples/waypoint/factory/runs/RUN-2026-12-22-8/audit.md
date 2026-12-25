---
id: RUN-2026-12-22-8-audit
type: run
title: Audit of the MOD-001 drafts, RUN-2026-12-22-8
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-8-drafts, MOD-001, PRD-001, PRD-001-grill, RISK-001, DEC-020, DEC-021, DEC-023, DEC-024, DEC-025, DEC-028, DEC-029, DEC-031, DEC-032, DEC-034, DEC-041, DEC-045, DEC-047]
sources: [models/MOD-001-departure-availability.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-031-moved-time-starts-no-new-closure.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md]
updated: 2026-12-22
graded: none
light: green
---

# Audit of the MOD-001 drafts, RUN-2026-12-22-8

The doer's self-audit, as `standards/output-contract.md` sets it out, on MOD-001 with every draft in `drafts.md` applied to a copy. Nothing in the real MOD-001 or the track record was changed.

## What was read

- `skills/domain-model/SKILL.md`, its references `checks.md`, `model-format.md` and `teach.md`, `standards/output-contract.md` and the model station's done-when in `factory/line.yaml`. The task names `references/corrections.md`; the skill has no such file, so none was read.
- MOD-001, its last own grade (`factory/runs/RUN-2026-12-20-23/grader.md`, fail, red, reworked in RUN-2026-12-20-24) and the grade of the PRD-001 set in RUN-2026-12-22-5 (pass, amber).
- PRD-001 at approved, updated 2026-12-22, whole; the grill record, sessions 1 to 4; the grill transcripts of RUN-2026-12-20-25, RUN-2026-12-21-11 and RUN-2026-12-21-15 where the lens walks touch MOD-001; the glossary; RISK-001; DEC-020 to DEC-047 and the earlier decisions MOD-001 cites; STORY-010, STORY-013 and STORY-019.
- `factory/runs/RUN-2026-12-22-6/sam-round-1.md` and `drafts.md`, for the layout only.
- One slip: the first lines of `factory/runs/RUN-2026-12-22-6/audit.md` were opened before the rule against another run's `audit.md` was applied. Nothing from it is used here.

## Checks

- Before, on the real MOD-001: `node scripts/check-workspace.mjs examples/waypoint --stale models/MOD-001-departure-availability.md` gave one stale line, the header's "PRD-001 is updated 2026-12-22, not 2026-12-20", and pass.
- After, on a copy of the workspace with every draft applied: `node scripts/check-workspace.mjs <copy> --unlabelled <MOD-001> --hedges <MOD-001> --movers <MOD-001> --stale <MOD-001>` gave pass, with no stale, hedge or mover line, and 56 unlabelled lines, each read below.
- Every before in `drafts.md` was matched exactly once in its real file, and every table on the copy keeps its column count.
- Every backing quote below was matched word for word, case and punctuation aside, in the file it names.

## Recounts

- Evidence: before, 168 `[E]`, 71 `[I]` and 6 `[A]` labels, 0.69. After, 226 `[E]`, 65 `[I]` and 7 `[A]`, 0.76. MD-1 sets `evidence: 0.76` and MD-21's change log line says so.
- Pairs: counting the items in each Against cell gives 176 for the model as it stands, the figure its header gives, so the same count is used after: 234 pairs listed of 1220 (10 invariants by 122 items), 986 left out.
- Items: rules 1 to 17 (17), rows of who may change it (11), D1 to D49 (49), DEC-002-C1 to C9 and criterion 4 (10), DEC-020 calls 2 to 36 (35): 122.

## Backing words

Each key is quoted from the file named, word for word.

| Key | File | Backing words |
|---|---|---|
| P-span | `prds/PRD-001-guide-calendar-sync.md` | "A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1)." |
| P-r1 | `prds/PRD-001-guide-calendar-sync.md` | "Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24). The closure marks in rule 14 are kept too and, like the pilot counts, hold no time (PRD-001 D31)." |
| P-r2 | `prds/PRD-001-guide-calendar-sync.md` | "when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20)." |
| P-r3 | `prds/PRD-001-guide-calendar-sync.md` | "A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25)." |
| P-r4 | `prds/PRD-001-guide-calendar-sync.md` | "paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21). A checkout already started when a read, or an edit to the departure (rule 2), closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34)." |
| P-r5 | `prds/PRD-001-guide-calendar-sync.md` | "A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free." |
| P-r6 | `prds/PRD-001-guide-calendar-sync.md` | "While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again." |
| P-r11 | `prds/PRD-001-guide-calendar-sync.md` | "A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38)." |
| P-r11list | `prds/PRD-001-guide-calendar-sync.md` | "The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row" |
| P-r11rec | `prds/PRD-001-guide-calendar-sync.md` | "When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10)." |
| P-D41 | `prds/PRD-001-guide-calendar-sync.md` | "The second half reverses DEC-020 call 18, which lifted the close once the leaver was no longer named, and Sam Rivera confirmed at G51 that it is meant to, for safety (RISK-001 R28)." |
| P-r14a | `prds/PRD-001-guide-calendar-sync.md` | "the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30)" |
| P-r14b | `prds/PRD-001-guide-calendar-sync.md` | "A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy." |
| P-r14c | `prds/PRD-001-guide-calendar-sync.md` | "When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31)" |
| P-r14d | `prds/PRD-001-guide-calendar-sync.md` | "Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33)." |
| P-r14e | `prds/PRD-001-guide-calendar-sync.md` | "Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8)." |
| P-r14t | `prds/PRD-001-guide-calendar-sync.md` | "A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged" |
| P-r15 | `prds/PRD-001-guide-calendar-sync.md` | "On an outfitter account, a guide can be named on a departure only if their qualification, as Waypoint checks it at sign-up and every year, covers the trip's activity" |
| P-r15b | `prds/PRD-001-guide-calendar-sync.md` | "On an outfitter account, a trip's activity cannot be edited while any of its departures that has not ended names a guide" |
| P-r15c | `prds/PRD-001-guide-calendar-sync.md` | "if the sign-up records hold when each award expires, so is a guide whose award expires before the departure ends (PRD-001 D40)" |
| P-r16 | `prds/PRD-001-guide-calendar-sync.md` | "Waypoint keeps each feed's link encrypted, shows only the site it points to once it is saved, to the guide, the office and support alike, never writes it to a log or an error record, and deletes it when the feed is removed (rule 7)." |
| P-paste | `prds/PRD-001-guide-calendar-sync.md` | "A guide pastes the link to a calendar feed they already keep" |
| P-r17a | `prds/PRD-001-guide-calendar-sync.md` | "A traveller who cancels a booking on such a departure before a guide is named gets a full refund of what they paid Waypoint on request, whoever cancels" |
| P-r17b | `prds/PRD-001-guide-calendar-sync.md` | "a booked traveller who cancels within seven days of being told of the new guide, as the mark's date shows, and before the departure starts, gets a full refund of what they paid Waypoint on request" |
| P-r17c | `prds/PRD-001-guide-calendar-sync.md` | "If no guide is named three working days before a balance on such a departure falls due, support is alerted" |
| P-r17d | `prds/PRD-001-guide-calendar-sync.md` | "Seven days before such a departure starts, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46)" |
| P-r17e | `prds/PRD-001-guide-calendar-sync.md` | "and asks the office to tell each booked traveller that the guide has left, and to tell them again when it names a guide, marking the booking as told on its list, with the date, each time (PRD-001 D38, D44)" |
| P-D42 | `prds/PRD-001-guide-calendar-sync.md` | "if it follows the guide named on the departure, payout on a departure that still names a guide who has left is held until the office names another guide." |
| P-Q2 | `prds/PRD-001-guide-calendar-sync.md` | "And what do consumer law and the hold and booking lines of Waypoint's terms in each region ask of refusing payment for a seat held before a close (rules 4 and 11, D21), of a checkout that completes after a guide's leaving closed its departure (rule 11, D22), and of a guide's leaving itself and a balance taken on a booking after it (rules 11 and 17, D47)?" |
| P-Q11 | `prds/PRD-001-guide-calendar-sync.md` | "Waypoint's sign-up records**, read by Sam Rivera by 2027-02-26 for what Q11 asks" |
| P-Q12 | `prds/PRD-001-guide-calendar-sync.md` | "Do Waypoint's booking records keep when each departure closed, by a read, by an edit to it or by a guide's leaving?" |
| P-Q13 | `prds/PRD-001-guide-calendar-sync.md` | "If a departure reopens while a hold refused at its close is still within its 48 hours, can the hold be paid? Sam Rivera leans to yes, since the traveller did nothing wrong, unless Waypoint's terms, read under Q2, end a hold when its departure closes, when the answer is no" |
| P-goals | `prds/PRD-001-guide-calendar-sync.md` | "the two pilot counts by guide (rule 14): the second over the first, summed over the pilot guides" |
| P-D23 | `prds/PRD-001-guide-calendar-sync.md` | "A feed whose last read that worked held busy times with no time zone says they are read in each departure's local time; D17 stands." |
| P-D30 | `prds/PRD-001-guide-calendar-sync.md` | "DEC-020 call 28 holds only where the moved time closes a departure that was open." |
| P-remove | `prds/PRD-001-guide-calendar-sync.md` | "Its blocks lift at the next refresh of the guide calendar and every busy time held from it is deleted." |
| P-hold2 | `prds/PRD-001-guide-calendar-sync.md` | "They belong to the strategy's second bet" |
| P-r1keep | `prds/PRD-001-guide-calendar-sync.md` | "Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative." |
| P-ruling | `prds/PRD-001-guide-calendar-sync.md` | "Sam Rivera" |
| P-r2old | `prds/PRD-001-guide-calendar-sync.md` | "a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11)." |
| P-r6b | `prds/PRD-001-guide-calendar-sync.md` | "Removing it is covered by rule 7." |
| G-block | `context/glossary.md` | "A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route." |
| G-hold | `context/glossary.md` | "A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone." |
| G-clash | `context/glossary.md` | "A booking or a held seat on a departure that a busy time from a connected feed overlaps, or, after a guide leaves, a held seat on a departure that still names them, or a booking a checkout under way completes after that departure closed" |
| G-db | `context/glossary.md` | "A seat sold on Waypoint for a time the guide had already sold or committed elsewhere." |
| C-32 | `decisions/DEC-020-prd-001-story-rulings.md` | "When a tie moves from guide A to guide B, what happens to guide A's departures that the feed's busy times closed?" |
| C-33 | `decisions/DEC-020-prd-001-story-rulings.md` | "May the office reopen such a departure by hand while the guide who left is still named?" |
| C-25 | `decisions/DEC-020-prd-001-story-rulings.md` | "a one-off export for Sam Rivera at week six, outside any screen, deleted afterwards" |
| C-22 | `decisions/DEC-020-prd-001-story-rulings.md` | "When a broken company feed is untied, do the departures it closed reopen?" |
| D7-flow | `decisions/DEC-007-checkout-under-way-completes.md` | "The pilot leaves the payment flow as it is, in the season freeze and after it" |
| D31-h | `decisions/DEC-031-moved-time-starts-no-new-closure.md` | "A busy time that moves but still overlaps a departure it closed starts no new closure in rule 14's first count. DEC-020 call 28 is narrowed, not reversed: a moved tentative time counts again only where it closes a departure that was open." |
| S10-AC8 | `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md` | "When the office sets a departure to close or to keep open (AC3's words), Then the choice holds at the next read." |
| S10-E22 | `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md` | "The departure's start is moved to 11:30, so it runs to 15:30 / Open again at once, before any read." |
| S13-E6 | `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md` | "The office names guide B in place of guide A, guide B busy 10:00 to 11:00 that day / Stays closed, now by guide B's busy time." |
| S13-E12 | `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md` | "The office sees row 9's qualification words; guide A is still named and the departure stays closed." |
| S19-E3 | `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` | "Two of guide A's departures that day, 09:00 to 13:00 and 10:30 to 12:00" |
| S19-E5 | `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` | "Unchanged at the failed read; up by two at the read that works." |
| S19-AC8 | `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` | "Given a time still marked tentative when the week-six export is taken, When the export is made, Then the second count leaves out its closures" |
| T25-464 | `factory/runs/RUN-2026-12-20-25/grill-transcript.md` | "an edit that closes a pilot guide's departure takes it from open to closed, so it counts once in rule 14 (D26)." |
| T25-467 | `factory/runs/RUN-2026-12-20-25/grill-transcript.md` | "A departure closed by hand, or by a leaving, is not open to new bookings, so a busy time landing on it starts no closure (rule 14, first sentence)." |
| T11-67 | `factory/runs/RUN-2026-12-21-11/grill-transcript.md` | "A later edit that makes the same tentative time overlap again starts a new closure: the first count rises by one and the closure takes a fresh mark" |
| T11-67b | `factory/runs/RUN-2026-12-21-11/grill-transcript.md` | "rule 5 no longer holds the departure, since the time no longer overlaps it." |

## Every label on a new or changed line

One row per label, in the order they fall in `drafts.md`. The claim is the end of the clause the label closes. `[E]` rows name the backing keys above; `[I]` and `[A]` rows give the reasoning. Labels on lines the drafts do not touch were audited when those lines were written and are not repeated.

| # | Item | Label | Claim, end of clause | Backing or reasoning |
|---|---|---|---|---|
| 1 | MD-2 | `[I]` | Edges row names it; the seats a refunded cancellation frees are walked in INV-4 (P6 and P8), and lift no close | Rule 17 refunds; the walk shows the seats. A reading of where the model's edge falls. |
| 2 | MD-3 | `[E: PRD-001-guide-…]` | length; a multi-day departure runs to the end of its last date; travel to the meeting point is not part of it | P-span |
| 3 | MD-3 | `[E: PRD-001-guide-…]` | with no time zone, or a date for an all-day time; a time zone the feed names fixes the moment and is not kept | P-r1 |
| 4 | MD-3 | `[E: PRD-001-guide-…]` | es the feed or a read shows it free, and it firms up when a later read shows it busy at the same start and end | P-r5, P-r14b |
| 5 | MD-3 | `[E: PRD-001-guide-…]` | utfitter account, as the office chose, judged at each read that works and at once when the departure is edited | P-r2, P-r6 |
| 6 | MD-3 | `[E: glossary.md…]` | itter account, by the office, or closed by a busy time from a connected feed; each lifts only by its own route | G-block |
| 7 | MD-3 | `[E: PRD-001-guide-…]` | Held (busy times held) / The busy times Waypoint keeps from a feed | P-remove |
| 8 | MD-3 | `[E: glossary.md…]` | seat a guide reserves for a named traveller without payment; it ends after 48 hours with no reminder to anyone | G-hold |
| 9 | MD-3 | `[E: PRD-001-guide-…]` | ad, an edit or a guide's leaving closes the departure; it completes, and its booking is a clash like any other | P-r4, P-r11 |
| 10 | MD-3 | `[E: glossary.md…]` | fter a guide leaves, a held seat on a departure that still names them, or a booking completed after that close | G-clash |
| 11 | MD-3 | `[E: PRD-001-guide-…]` | rule 4 and rule 11 use it so | P-r4, P-r11 |
| 12 | MD-3 | `[E: glossary.md…]` | had already sold or committed elsewhere, counted when a guide cancels for the reason already booked elsewhere | G-db |
| 13 | MD-3 | `[E: PRD-001-guide-…]` | feed's blocks lift (Scope, Remove a feed); PRD-001 leaves the refresh interval to the engineering estimate, Q3 | P-remove |
| 14 | MD-3 | `[E: DEC-020-prd-00…]` | A moved tie's blocks lift at the same refresh | C-32 |
| 15 | MD-3 | `[E: PRD-001-guide-…]` | hile a busy time holds the departure closed is kept, and the office is told it applies from the next busy time | P-r3 |
| 16 | MD-3 | `[E: PRD-001-guide-…]` | however many busy times close it at once, and the closures from tentative times that never firmed up; no times | P-r14a |
| 17 | MD-3 | `[E: PRD-001-guide-…]` | e last busy time holding it gone or shown free, or when removal, a leaving, an untie or an edit's lift ends it | P-r14c, P-r14d |
| 18 | MD-3 | `[E: PRD-001-guide-…]` | t marked tentative, or one that firmed up, holds it; kept while the closure lasts, and deleted with the counts | P-r14c, P-r1, P-r14e |
| 19 | MD-3 | `[E: PRD-001-guide-…]` | left; only the office naming another guide in that guide's place lifts it, and taking the leaver off does not | P-r11, P-D41 |
| 20 | MD-3 | `[E: PRD-001-guide-…]` | of whichever deadline comes first, a hold's end or a balance date, each booking marked as told, with the date | P-r11list, P-r17e |
| 21 | MD-3 | `[E: PRD-001-guide-…]` | ng point; overlap is judged again at once against the busy times already held, to close it and to lift a close | P-r2 |
| 22 | MD-4 | `[E: PRD-001-guide-…]` | e closes are judged again at once on the edit, against the busy times already held, to close and to lift (D20) | P-r2 |
| 23 | MD-4 | `[I]` | These move together because each follows from the one recording of the leaving | Unchanged clause: rule 11 lists the leaving's effects together. |
| 24 | MD-4 | `[E: PRD-001-guide-…]` | the office's list orders the held seats and bookings and marks each traveller told (rules 11 and 17; D41, D44) | P-r11, P-r17e |
| 25 | MD-4 | `[E: PRD-001-guide-…]` | finds the last busy time holding a closure with no mark gone or shown free; the closure's mark moves with them | P-r14a, P-r14c |
| 26 | MD-7 | `[A]` | maximum group size); PRD-001 rules 4 and 11; D6, D21, D22, D34, D38. A hand close is left to today's behaviour | A hand close: no source names a held seat or a checkout under way at it; the graded model and the grill record's session 2 lens walk carry the same assumption; Part 3 of `sam-round-1.md` lists it as kept. |
| 27 | MD-11 | `[E: PRD-001-guide-…]` | , the office's list; a message to the guide, or at once to the office with the departures it closed (D13, D48) | P-r11rec |
| 28 | MD-11 | `[E: PRD-001-guide-…]` | g close, lifted only by a naming in the leaver's place (D41); the busy times applied; the told marks (rule 17) | P-r11, P-r15, P-r17e |
| 29 | MD-11 | `[E: PRD-001-guide-…]` | ing refused / The office names a guide rule 15 refuses (D18, D39, D40) / Nobody: the departure stays as it was | P-r15 |
| 30 | MD-11 | `[E: PRD-001-guide-…]` | busy time holds the departure closed is kept and the office told (D25); when a switch to close applies is R14 | P-r3 |
| 31 | MD-11 | `[E: PRD-001-guide-…]` | point / Span, overlap, closes and lifts, at once (D20); a checkout under way completes (D34); the counts (D33) | P-r2, P-r4, P-r14d |
| 32 | MD-11 | `[E: PRD-001-guide-…]` | p's activity while a departure of it that has not ended names a guide (D41) / Nobody: the trip stays as it was | P-r15b |
| 33 | MD-11 | `[E: PRD-001-guide-…]` | 48 hours / Seats; a payment after a close is refused as a new booking (D21); after the departure reopens, R13 | P-r4, P-Q13 |
| 34 | MD-11 | `[E: PRD-001-guide-…]` | e is named, or within seven days of being told of a new one (rule 17; D45, D49) / Seats; support's full refund | P-r17a, P-r17b |
| 35 | MD-11 | `[E: PRD-001-guide-…]` | ce held or refunded / Support, three working days before a balance date with no guide named (D43) / Money only | P-r17c |
| 36 | MD-11 | `[E: PRD-001-guide-…]` | fore a departure still closed under rule 11 starts (D46) / Support; the office, which names a guide or cancels | P-r17d |
| 37 | MD-12 | `[E: DEC-007-checko…]` | (D21) / No model; its rules were not checked, beyond D6's word that the pilot leaves the payment flow as it is | D7-flow |
| 38 | MD-12 | `[E: PRD-001-guide-…]` | departure reopens within its 48 hours (Q13, R13) / No model; hold expiry belongs to the strategy's second bet | P-hold2, P-Q13 |
| 39 | MD-12 | `[E: PRD-001-guide-…]` | fused held seat, a checkout completed after a leaving's close, a leaving and a balance after it (Q2; D37, D47) | P-Q2 |
| 40 | MD-12 | `[I]` | till closed (PRD-001 D42, D43, D45, D46, D49); support steps in the pilot, with the payment flow as it is (D6) | Unchanged label on the Payouts edge; only D42 was added to the cell. |
| 41 | MD-12 | `[E: PRD-001-guide-…]` | activity, and when the award expires, read by rule 15 when the office names a guide (Q11; D18, D36, D39, D40) | P-Q11, P-r15c |
| 42 | MD-12 | `[E: PRD-001-guide-…]` | osed, by a read, an edit or a leaving, and the count of checkouts completed after a close (Q12; D28, D34, D35) | P-Q12 |
| 43 | MD-12 | `[E: PRD-001-guide-…]` | fice cancels a departure still closed under rule 11, with a full refund, after support's seven-day check (D46) | P-r17d |
| 44 | MD-13 | `[E: PRD-001-guide-…]` | yes: 10:00 + 4 h = 14:00; overlap on the new span is judged again at once (D20), walked in INV-3 rows 12 to 14 | P-r2 |
| 45 | MD-13 | `[E: PRD-001-guide-…]` | d; a move to another zone would move the local time by D17, and the closes would be judged again at once (D20) | P-r2 |
| 46 | MD-13 | `[E: PRD-001-guide-…]` | the new span is judged again at once against the busy times already held (D20), walked in INV-3 rows 12 to 14 | P-r2 |
| 47 | MD-14 | `[E: PRD-001-guide-…]` | t 15:00, at the edit / an edit is judged again at once against the busy times already held (rule 2, D20) / yes | P-r2 |
| 48 | MD-14 | `[E: PRD-001-guide-…]` | ut starts on a closed departure; one N had started before 15:00 would complete, as a clash (rule 4, D34) / yes | P-r4 |
| 49 | MD-14 | `[E: PRD-001-guide-…]` | no, open at 16:00 / the edit lifts the close of a busy time it no longer overlaps, at once (rule 2, D20) / yes | P-r2 |
| 50 | MD-14 | `[E: PRD-001-guide-…]` | y / rule 2 lifts the close at once (D20); rule 6 says nothing a broken feed blocked reopens until a read works | P-r2, P-r6 |
| 51 | MD-14 | `[E: STORY-010-let-…]` | se, and no rule says whether at once or at the next read; STORY-010 AC8 says the choice holds at the next read | S10-AC8 |
| 52 | MD-14 | `[E: PRD-001-guide-…]` | sy times already held, to close and to lift, and a checkout already started at an edit's close completes (D34) | P-r2, P-r4 |
| 53 | MD-14 | `[E: PRD-001-guide-…]` | pen. Rule 2 lifts the close at once; rule 6 keeps everything the broken feed blocked closed until a read works | P-r2, P-r6 |
| 54 | MD-14 | `[I]` | ken feed may now hold busy; kept, the departure stays closed with nothing held over it until the feed is fixed | The two outcomes of R10, worked from rules 2 and 6. |
| 55 | MD-14 | `[I]` | eat can sell on a departure the office chose to close with a busy time over it, the sale D20 stops for an edit | The cost of R14's option B, worked from row 16. |
| 56 | MD-15 | `[E: PRD-001-guide-…]` | s; the held seat shows as a clash to the guide, and the guide, not Waypoint, tells the traveller (rule 4, D21) | P-r4 |
| 57 | MD-15 | `[I]` | So identity B holds at 2 <= 2, and the guide sees the promise at 09:00, a day before it lapses at step 9 | Arithmetic of step 8 and the step 1 to 9 times. |
| 58 | MD-15 | `[E: PRD-001-guide-…]` | PRD-001 Q13 asks it, and Sam Rivera leans to yes unless Waypoint's terms end a hold when its departure closes | P-Q13 |
| 59 | MD-15 | `[I]` | Sat 10:00 and then 1 is left. Identity A holds both ways, but a tester would pass one build and fail the other | Arithmetic of step 11 under each answer to Q13. |
| 60 | MD-15 | `[E: PRD-001-guide-…]` | ted when an edit to the departure closes it completes, and its booking is a clash like any other (rule 4, D34) | P-r4 |
| 61 | MD-15 | `[E: PRD-001-guide-…]` | closes completes and its booking stands, shown on the office's list as a clash made after the close (D22, D35) | P-r11 |
| 62 | MD-15 | `[I]` | So P4 completes M's checkout, and identity B holds at 2 <= 2; D22 settled R4 | Arithmetic of P4. |
| 63 | MD-15 | `[E: PRD-001-guide-…]` | ing, which the closed departure refuses, and the office, not Waypoint, tells the traveller (rule 11; D21, D38) | P-r11 |
| 64 | MD-15 | `[E: PRD-001-guide-…]` | und on request, and only naming a guide in the leaver's place lifts the close (rules 11 and 17; D41, D45, D49) | P-r17a, P-r17b, P-r11 |
| 65 | MD-15 | `[E: glossary.md…]` | A hand close (rule 13) is a block a guide or the office marks by hand | G-block |
| 66 | MD-15 | `[A]` | this model assumes PRD-001 leaves that as it is today, as grill session 2's lens walk recorded without asking | As label 26. |
| 67 | MD-15 | `[I]` | INV-4 holds at every step but step 11, which the sources leave open: R13, PRD-001 Q13 | Summary of the INV-4 walk. |
| 68 | MD-16 | `[E: PRD-001-guide-…]` | / 0 / 0 / 0 / yes / yes: step 3's keep open was kept, and applies from the next busy time (rule 3, D25) / yes | P-r3 |
| 69 | MD-16 | `[E: PRD-001-guide-…]` | 10:00 to 11:00 is read and closes it; A deletes it and the next read fails / 1 / 0 / 0 / no / no: rule 6 / yes | P-r6 |
| 70 | MD-16 | `[E: PRD-001-guide-…]` | feed and busy times go (rule 11) / 0 / 0 / 1 / no / no: closed until another guide is named in A's place / yes | P-r11 |
| 71 | MD-16 | `[E: STORY-013-clos…]` | s the trip; C busy 10:00 to 11:00 / 1 / 0 / 0 / no / no: the naming lifts L, and C's busy time closes it / yes | S13-E6 |
| 72 | MD-16 | `[E: STORY-013-clos…]` | mbing only, on this glacier walk / 0 / 0 / 1 / no / no: rule 15 refuses the naming, and A is still named / yes | S13-E12 |
| 73 | MD-16 | `[E: PRD-001-guide-…]` | The office takes A off it / 0 / 0 / 1 / no / no: only naming a guide in A's place lifts the close (D41) / yes | P-r11, P-D41 |
| 74 | MD-16 | `[E: PRD-001-guide-…]` | a full refund on request (rule 17, D45) / 0 / 0 / 1 / no / no: a refund frees a seat and lifts no close / yes | P-r17a |
| 75 | MD-16 | `[E: STORY-010-let-…]` | tart to 11:30, so it runs 11:30 to 15:30 / 0 / 0 / 0 / yes / yes: at once, before any read (rule 2, D20) / yes | S10-E22 |
| 76 | MD-16 | `[I]` | rlaps, a hand close until it is reopened, a leaving close until the office names a guide in the leaver's place | Reading: no close in the sources ends by time alone. |
| 77 | MD-16 | `[E: PRD-001-guide-…]` | hile a busy time holds the departure closed, tells the office so, and applies it from the next busy time (D25) | P-r3 |
| 78 | MD-16 | `[E: PRD-001-guide-…]` | , only that lifts the close, and taking the leaver off does not (rule 11, D41, which reverses DEC-020 call 18) | P-r11, P-D41 |
| 79 | MD-16 | `[I]` | A naming rule 15 refuses leaves the departure as it was, so A is still named and L stays 1 | From rule 15's refused naming (the departure stays as it was) and rule 11 (closed while the guide is named). |
| 80 | MD-16 | `[I]` | dy named, and rule 11 does not say whether naming B in A's place is naming another guide in that guide's place | Silence: rule 11 and D41 do not say whether a guide already named can be named in the leaver's place. |
| 81 | MD-16 | `[I]` | to one guide, the case RISK-001 R28 names; kept, the office must find a guide not on the departure, or cancel | The two outcomes of R12; RISK-001 R28 names the two-guide group left with one guide. |
| 82 | MD-16 | `[E: STORY-010-let-…]` | Steps 19 and 20: an edit lifts a close at once, as STORY-010 E22 has it | S10-E22 |
| 83 | MD-16 | `[I]` | Step 20 meets rule 6, which keeps closed everything a broken feed blocked until a read works; that is R10 | Rules 2 and 6 meet at step 20. |
| 84 | MD-17 | `[E: STORY-019-keep…]` | free. Pilot guide A, solo; departures D1 Sat 15 May 2027 09:00 to 13:00 and D2 10:30 to 12:00, as STORY-019 E3 | S19-E3 |
| 85 | MD-17 | `[E: PRD-001-guide-…]` | s are marked / 2 / 0 / 0 <= 2 / yes: one closure per departure, however many busy times close it at once (D26) | P-r14a |
| 86 | MD-17 | `[E: PRD-001-guide-…]` | 3 / reversed / A deletes T1; the next read works / 2 / 0 / 0 <= 2 / yes: B1 still holds both closures | P-r14c |
| 87 | MD-17 | `[E: PRD-001-guide-…]` | next read works; both closures end / 2 / 0 / 0 <= 2 / yes: a firm busy time held them, so neither counts (D31) | P-r14c |
| 88 | MD-17 | `[E: PRD-001-guide-…]` | 5 / halfway / Tentative T2 10:00 to 11:00 is read and closes D1 and D2, no mark / 4 / 0 / 0 <= 4 / yes | P-r14a |
| 89 | MD-17 | `[E: DEC-031-moved-…]` | p, still overlapping both / 4 / 0 / 0 <= 4 / yes: a moved time that still overlaps starts no new closure (D30) | D31-h |
| 90 | MD-17 | `[E: PRD-001-guide-…]` | r read shows T2 busy at 10:30 to 11:30: it firms up, and both closures are marked / 4 / 0 / 0 <= 4 / yes (D31) | P-r14b, P-r14c |
| 91 | MD-17 | `[E: PRD-001-guide-…]` | nd a read works; both closures end / 4 / 0 / 0 <= 4 / yes: the firming up marked them, so neither counts (D32) | P-r14t |
| 92 | MD-17 | `[E: STORY-019-keep…]` | t pass D2's 10:30 start); A deletes it; the next read fails / 5 / 0 / 0 <= 5 / yes: unchanged at a failed read | S19-E5 |
| 93 | MD-17 | `[E: PRD-001-guide-…]` | 10 / late / The read after works and finds T3 gone; D1's closure ends with no mark / 5 / 1 / 1 <= 5 / yes | P-r14c |
| 94 | MD-17 | `[E: PRD-001-guide-…]` | 30 closes D1 and D2; A removes the feed / 7 / 1 / 1 <= 7 / yes: removal ends both closures uncounted (rule 14) | P-r14d |
| 95 | MD-17 | `[E: grill-transcri…]` | 12:30 and closes at once / 8 / 1 / 1 <= 8 / yes: an edit that closes an open departure counts once (D20, D26) | T25-464 |
| 96 | MD-17 | `[E: PRD-001-guide-…]` | ce and the closure ends / 8 / 1 / 1 <= 8 / yes: an edit's lift counts nothing, and the mark goes with it (D33) | P-r14d |
| 97 | MD-17 | `[E: grill-transcri…]` | then 2 / 2 <= 9 / yes: the edit back starts a new closure with a fresh mark, and it counts when T5 goes (D33) | T11-67 |
| 98 | MD-17 | `[E: grill-transcri…]` | 10 / yes: D1 closes and counts; D2, closed by hand, is not open to new bookings, so T6 starts no closure there | T25-467 |
| 99 | MD-17 | `[E: DEC-020-prd-00…]` | changed for B / holds / yes: call 32 deletes the busy times held for B from that feed, as removing a feed does | C-32 |
| 100 | MD-17 | `[E: PRD-001-guide-…]` | , and a closure that ends that way is not counted | P-r14d |
| 101 | MD-17 | `[E: STORY-019-keep…]` | days); one closure of A's still going, with no mark / its closure in the first only / unchanged / holds / yes | S19-AC8 |
| 102 | MD-17 | `[E: PRD-001-guide-…]` | 19 / expiry / Counts and marks deleted after the read, by 30 June 2027 / 0 / 0 / 0 <= 0 / yes | P-r14e |
| 103 | MD-17 | `[E: PRD-001-guide-…]` | s adds nothing; a time that firms up, is marked tentative again and then goes adds nothing to the second count | P-r14t |
| 104 | MD-17 | `[I]` | D26 to D32 settled R5 and R9 | Bookkeeping: which decisions settled which rows. |
| 105 | MD-17 | `[E: PRD-001-guide-…]` | 28, that a moved time counts again, now holds only where the moved time closes a departure that was open (D30) | P-D30 |
| 106 | MD-17 | `[E: grill-transcri…]` | uncounted, and an edit that makes the same tentative time overlap again starts a new closure with a fresh mark | T11-67 |
| 107 | MD-17 | `[E: grill-transcri…]` | e closed by hand, or by a leaving, is not open to new bookings, so a busy time landing on it starts no closure | T25-467 |
| 108 | MD-17 | `[E: PRD-001-guide-…]` | r many busy times close it at once; the Goals row sums the second count over the first across the pilot guides | P-r14a, P-goals |
| 109 | MD-17 | `[I]` | Neither says whose counts the one closure of D4 joins, nor whether E's firm time marks it for B | Silence: rule 14 does not say whose counts a shared closure joins. |
| 110 | MD-17 | `[I]` | no rule says which; with a mark for each guide, B's second count rises by 1 where a shared mark keeps it at 0 | Arithmetic of step 17 under each reading. |
| 111 | MD-17 | `[I]` | NV-3 rows 15 and 16 (R10, R14), INV-4 step 11 (R13), INV-5 steps 17 and 20 (R12, R10) and INV-10 step 17 (R11) | Summary of the walks. |
| 112 | MD-18 | `[E: PRD-001-guide-…]` | D17 (DEC-019); D24 (DEC-027) / changes / rule 1 now keeps each start and end in the form the feed gives (D24) | P-r1 |
| 113 | MD-18 | `[I]` | 3:00 UTC 13 March for one, and 11:00 UTC 12 March to 11:00 UTC 13 March for the other, so it is kept as a date | Arithmetic, kept from the graded model. |
| 114 | MD-18 | `[E: PRD-001-guide-…]` | / the link is what the guide pastes, not what a read brings; it is kept as a secret and deleted with the feed | P-paste, P-r16 |
| 115 | MD-18 | `[E: PRD-001-guide-…]` | hanges / each closure keeps one mark, with no time, while it lasts, so INV-1 gains the marks beside the counts | P-r1 |
| 116 | MD-18 | `[E: PRD-001-guide-…]` | n 00:00 Paris; real moments over the clock change; an edit moves the span, and overlap is judged again at once | P-span, P-r2, P-r2old |
| 117 | MD-18 | `[E: PRD-001-guide-…]` | s award that expires before the departure ends and D41's departures that have not ended name a departure's end | P-r15c, P-r15b |
| 118 | MD-18 | `[I]` | neither moves a span | D40 and D41 do not touch the span. |
| 119 | MD-18 | `[E: PRD-001-guide-…]` | against the held 13:30 to 14:00, and the edit back lifts it at 16:00, so no seat sells on the overlapped span | P-r2 |
| 120 | MD-18 | `[I]` | t once and rule 6 keeps it until a read works; lifted, 1 seat can sell on a time the broken feed may hold busy | Arithmetic of row 15. |
| 121 | MD-18 | `[E: PRD-001-guide-…]` | 0 Paris and closes; tentative counts as busy; D23 tells the guide how zone-less times are read, and D17 stands | P-r2old, P-r5, P-D23 |
| 122 | MD-18 | `[E: PRD-001-guide-…]` | ice chose, an undecided departure closes, a tied feed applies to the departures its guide leads or is named on | P-r3 |
| 123 | MD-18 | `[I]` | y time over the departure, closes it at once or at the next read; at the next read, 1 seat can sell in between | Silence and arithmetic of row 16. |
| 124 | MD-18 | `[E: PRD-001-guide-…]` | alk row 13: a checkout already started when an edit closes the departure completes, and its booking is a clash | P-r4 |
| 125 | MD-18 | `[E: PRD-001-guide-…]` | ter a read's close and 2 after an edit's, each <= 2 started at it, and H's payment at 10:00 refused, so 2 <= 2 | P-r4 |
| 126 | MD-18 | `[I]` | s while a refused hold has hours to run sells 6 if the hold can be paid and 5 if not, and no source says which | Arithmetic of step 11. |
| 127 | MD-18 | `[E: PRD-001-guide-…]` | the leaving close at 11:00, so 2 sold after it <= 2 started; J's held seat is refused, and the office tells J | P-r11 |
| 128 | MD-18 | `[E: PRD-001-guide-…]` | efund on request; support holds or refunds a balance; D46's check can end in a cancellation with a full refund | P-r17a, P-r17b, P-r17c, P-r17d |
| 129 | MD-18 | `[I]` | ats and the sum stays 6, a balance moves money and no seat, and a cancelled departure leaves the model (Edges) | Arithmetic of P6 to P8. |
| 130 | MD-18 | `[E: PRD-001-guide-…]` | at step 3 is kept and applies from the next busy time, so the new busy time gives B = 0 and the departure open | P-r3 |
| 131 | MD-18 | `[E: PRD-001-guide-…]` | annot reopen; with both gone, B = 0 and open at the next read; an edit clear of the busy time opens it at once | P-r2, P-r5 |
| 132 | MD-18 | `[E: PRD-001-guide-…]` | le 6; D10 (DEC-011); call 4; call 17; call 22; call 36 / breaks / walk step 6 holds: a failed read keeps B = 1 | P-r6 |
| 133 | MD-18 | `[E: DEC-020-prd-00…]` | untying a broken feed deletes its times, and the words shown on a refused reopen move no close | C-22 |
| 134 | MD-18 | `[I]` | 0: an edit clear of a busy time held from a feed that cannot be read gives B = 0 by rule 2 and B = 1 by rule 6 | Arithmetic of step 20. |
| 135 | MD-18 | `[E: PRD-001-guide-…]` | until the office names another guide in A's place, and taking A off does not lift it, so D41 reverses call 18 | P-r11, P-D41 |
| 136 | MD-18 | `[E: DEC-020-prd-00…]` | the office cannot reopen by hand meanwhile (call 33) | C-33 |
| 137 | MD-18 | `[I]` | Walk step 17: naming B, already on the departure, in A's place gives L = 0 or 1, and no source says which | Silence, as label 80. |
| 138 | MD-18 | `[E: PRD-001-guide-…]` | the departure as it was, so A is still named and L stays 1; an activity edit refused under D41 moves no close | P-r15 |
| 139 | MD-18 | `[E: PRD-001-guide-…]` | s / whoever records the leaving, L = 1 from that moment; the message to the guide or the office moves no close | P-r11rec |
| 140 | MD-18 | `[E: PRD-001-guide-…]` | / holds / walk step 18: a refund frees a seat and lifts no close; D46's cancellation leaves the model (Edges) | P-r17a, P-r17d |
| 141 | MD-18 | `[E: PRD-001-guide-…]` | d a choice set then is kept for the next busy time; Sam Rivera ruled that rule 5 wins over the office's choice | P-r3 |
| 142 | MD-18 | `[E: PRD-001-guide-…]` | ule 2; D20 (DEC-023) / changes / an edit that moves the departure clear of a busy time lifts its close at once | P-r2 |
| 143 | MD-18 | `[I]` | the edit leaves the feed as it was, so the time still reads busy there | An edit changes the departure, not the feed. |
| 144 | MD-18 | `[E: grill-transcri…]` | once the time no longer overlaps the departure, rule 5 no longer holds it | T11-67b |
| 145 | MD-18 | `[E: DEC-020-prd-00…]` | 1; call 33; D41 (DEC-041) / holds / the leaving close also cannot be reopened by hand while the guide is named | C-33 |
| 146 | MD-18 | `[E: PRD-001-guide-…]` | , and only a naming in the leaver's place lifts it | P-r11 |
| 147 | MD-18 | `[E: PRD-001-guide-…]` | eletes the busy times and leaves the counts, and the feed's link, which is not a busy time, is deleted with it | P-remove, P-r16 |
| 148 | MD-18 | `[E: PRD-001-guide-…]` | a moved time adds nothing, a firmed-up time that goes adds 0 to the second count, an edit's lift adds nothing | P-r14t, P-r14d |
| 149 | MD-18 | `[E: grill-transcri…]` | edit's lift ends the closure uncounted, and an edit back onto the time starts a new closure with a fresh mark | T11-67 |
| 150 | MD-18 | `[E: PRD-001-guide-…]` | , 15 and 16: a failed read moves nothing; removal, leaving and untying delete times and end closures uncounted | P-r6, P-r14d |
| 151 | MD-18 | `[E: grill-transcri…]` | a busy time landing on a departure closed by hand starts no closure | T25-467 |
| 152 | MD-18 | `[I]` | er one guide's firm time marks it for the other; counted for each, the summed first count is 2 for one closure | Silence and arithmetic of INV-10 step 17. |
| 153 | MD-18 | `[E: DEC-031-moved-…]` | steps 6, 16, 18 and 19: call 28's moved time counts again only where it closes a departure that was open (D30) | D31-h |
| 154 | MD-18 | `[E: DEC-020-prd-00…]` | the export goes to Sam Rivera once, outside any screen | C-25 |
| 155 | MD-18 | `[E: PRD-001-guide-…]` | the counts and marks are deleted by 30 June 2027 at the latest, and Q2 may change what is kept | P-r14e |
| 156 | MD-19 | `[I]` | 6 is the narrower rule, and keeps the PRD's lean in D3 and D16 that a wrong close costs less than a wrong open | R10's recommendation; D3 and D16 say a wrong close costs less than a wrong open, in lines PRD-001 labels [I], so this stays [I]. |
| 157 | MD-19 | `[I]` | s per pilot guide and D26 counts a departure once per closure, so each guide whose time closed it sees it once | R11's recommendation. |
| 158 | MD-19 | `[I]` | keeps a departure closed while no one is named in the leaver's place, and naming B again puts no one new there | R12's recommendation, from D41's reason. |
| 159 | MD-19 | `[E: PRD-001-guide-…]` | g / A, as Sam Rivera leans in PRD-001 Q13, unless the terms read under Q2 end a hold when its departure closes | P-Q13 |
| 160 | MD-19 | `[I]` | up new words on a screen / A: the busy time is already held, so nothing new is read, D20's reason for an edit | R14's recommendation, from D20's reason. |
| 161 | MD-20 | `[I]` | tories, and R3, R4 and R8 change PRD-001; the recommended answers for R1, R2, R5, R7 and R9 change no PRD line | Unchanged label on the Trade-off row. |
| 162 | MD-20 | `[I]` | h add a line to PRD-001 and change a story, R11 and R12 need a decision only, and R13 settles with PRD-001 Q13 | Which recommended answers change PRD-001 or a story. |

## Unlabelled lines, read one by one

Line numbers are the check's, counted in the body below the frontmatter.

| Lines | What they are | Verdict |
|---|---|---|
| 6 to 8, 10 to 14 | Header: what was modelled and read, what the model covers, the register, links, walks, pairs, result | No label: a scope or a record of the run, not a claim about guides, travellers or the product |
| 123 to 128, 135, 136, 141, 142 | Events rows the drafts leave as they are | No label, as in the graded model; each names its rule. The rows the drafts change or add now carry `[E: prds/…]` |
| 151, 153 | Edges rows left as they are | No label, as in the graded model |
| 165, 210, 257, 291, 309 | Each walk's identity and setting | Lead-ins; the figures are invented, as the Walks lead-in says |
| 214 to 225, 240 to 247, 261, 277, 280, 331, 347 | Walk rows | Arithmetic; each row's rule is labelled in the bullets or the lines under its table, and the undecided rows (INV-4 step 11, INV-5 steps 17 and 20, INV-10 step 17) are labelled `[I]` there |
| 236 | The INV-4 person-changes setting | Lead-in, illustrative figures |
| 362 | How the contradiction check counts its pairs | Method, counted above |
| 441 | Who put R1 to R9 to Sam Rivera, and when R10 to R14 were raised | A record of the run |
| 447, 449, 450 | Output contract: baseline, confidence pointer, check dates | The baseline names what was read; the dates repeat the rows' needed-by dates |

## Lines changed

Every line the drafts change, with its reason, is in `drafts.md` under the item's id, before and after in full. By item, the lines of the real MOD-001 each touches:

| Item | Lines of MOD-001 | Reason in one line |
|---|---|---|
| MD-1 | 8, 9, 10 | Frontmatter: links, sources and evidence |
| MD-2 | 20, 21, 22, 23, 25, 26, 27, 28 | Header: PRD-001 as it now stands, what was read, pairs and result |
| MD-3 | 35, 38, 39, 40, 42, 43, 44, 47, 48, 49, 51, 54, 57 | Terms: settled flags, the glossary's new Block and Clash, five new terms |
| MD-4 | 61, 63, 64, 66 | Things that change together: the edit, the leaving and the counts |
| MD-5 | 71 to 72 | INV-1, changed: the form of a start and end, and the closure marks |
| MD-6 | 82, 84 | INV-3, changed: overlap judged at once on an edit |
| MD-7 | 88 to 91 | INV-4, changed: every close, and the held seat refused |
| MD-8 | 96 to 97 | INV-5, changed: the edit's close, and the only route that lifts a leaving close |
| MD-9 | 101 to 102 | INV-6, changed: an edit clear of the busy time |
| MD-10 | 124 to 125 | INV-10, changed: one closure per departure, one mark, four routes that count nothing |
| MD-11 | 138, 139, 140, 141, 144 | Events: the edit, the naming, the leaving, refusals and refunds |
| MD-12 | 152, 153, 156, 158 | Edges: closes that reach the payment flow, the adviser, three new edges |
| MD-13 | 171, 176, 181 | Walk INV-2: an edit is judged at once |
| MD-14 | 200 to 202, 205 | Walk INV-3: rows 12 to 14 hold under D20; rows 15 and 16 raise R10 and R14 |
| MD-15 | 220 to 223, 229, 239 to 242, 244, 246, 248 | Walk INV-4: the held seat refused, every close, a refund, and R13 |
| MD-16 | 260, 261, 265, 266, 269, 270, 272 | Walk INV-5: the kept choice, the leaving close, refusals, refunds and the edit |
| MD-17 | 312 to 332, 334 | Walk INV-10: walked again under D26 and D30 to D33 |
| MD-18 | 338, 345, 346, 348, 349, 350, 351, 352, 355, 356, 357, 358, 360, 364, 367, 378, 382, 383, 384, 385 | Contradiction check: settled verdicts, and the new rules and decisions |
| MD-19 | 399, 401 | Reconciliation: R10 to R14 appended, open for Sam Rivera |
| MD-20 | 407, 408, 410 | Output contract: the baseline, trade-off and check dates |
| MD-21 | 421 | Change log: the walk again |
| RT-1 | `record/track-record.md`, 9 rows | Track record: R1 to R9 notes name the settling decision |
| RT-2 | `record/track-record.md`, 1 rows | Track record: rows for R10 to R14 |

## Words kept to the glossary

- Block, hold, clash, double-booking, balance and payout are used in the glossary's sense. Held (busy times) stays PRD-001's word, as D29 settles. The Clash term now quotes the glossary's Clash row, which session 2 added.
- A figure said twice reads the same: the needed-by date 2027-02-26 for R10 to R14 is the same in section 9, the Output contract and the track record rows in RT-2; the evidence share is the same in MD-1 and MD-21; the pair count is the same in MD-2 and MD-18.

## Applied, 2026-12-22

Sam Rivera answered in `sam-review.md` in this folder: 18 yes, 0 no and 5 changes (MD-3, MD-8, MD-19, MD-21 and RT-1). The coordinator then asked for all 23 items to be applied, so this run changed `models/MOD-001-departure-availability.md` and `record/track-record.md`. Nothing was drafted for PRD-001.

### How it was applied

- The 18 yeses went in as drafted. The five changes went in in Sam Rivera's exact words, taken from the `text` blocks of `sam-review.md` by script, not retyped: MD-3 edit 5 (the Block row), MD-8 (INV-5's identity and its Source line), MD-19 edit 1 (the R12 and R14 rows, with R9, R10, R11 and R13 as drafted), MD-21 (the change log line) and RT-1 edits 3, 4, 6 and 7 (the R5, R6, R2 and R7 rows).
- Before any write, each of the 100 befores was matched exactly once in its real file. Each before Sam Rivera pasted for MD-3, MD-8 and MD-21 is the drafted before, character for character. Each edit was matched once again as it went in, in order.
- The whole set was applied first to the copy of the workspace, checked there, and only then written to the real files.

### Recorded after the items: Sam Rivera's answers in R10 to R14

Each row stays `open`, with owner Sam Rivera and needed-by 2027-02-26, as Sam Rivera gave them. R10, R11, R12 and R14 wait on PRD-001's grill session 5, and R13 waits on PRD-001 Q13. One change log line records it.

| Row | Cell | Before | After | Reason |
|---|---|---|---|---|
| R10 | Answer cell | none yet | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: B: stay closed until a read works, as rule 6; waits on PRD-001's grill session 5 | Sam Rivera's answer in `sam-review.md`, part 2 |
| R11 | Answer cell | none yet | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: A: the closure joins each pilot guide's first count whose time closed it, with one shared mark; waits on PRD-001's grill session 5 | Sam Rivera's answer in `sam-review.md`, part 2 |
| R12 | Answer cell | none yet | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: A: no, only a guide not already named lifts it; waits on PRD-001's grill session 5 | Sam Rivera's answer in `sam-review.md`, part 2 |
| R13 | Answer cell | none yet; settles with PRD-001 Q13 | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: stays open under PRD-001 Q13, with the lean A, as in Q13, unless the terms end a hold at its close; waits on Q13, once the adviser's reading of the terms is in under Q2 | Sam Rivera's answer in `sam-review.md`, part 2 |
| R14 | Answer cell | none yet | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-8/sam-review.md`: A: at once, against the busy times already held, as D20; waits on PRD-001's grill session 5 | Sam Rivera's answer in `sam-review.md`, part 2 |
| Change log | New line, after MD-21's | none | - 2026-12-22 · Reconciliation: Sam Rivera's answers to R10 to R14 recorded in their rows, from `sam-review.md` in RUN-2026-12-22-8: R10, R11, R12 and R14 wait on PRD-001's grill session 5, and R13 stays open under PRD-001 Q13, owner Sam Rivera, needed by 2027-02-26. Nothing drafted for PRD-001. Evidence still 0.76. | Records the five answer cells |

### Checks after applying

- `node scripts/check-workspace.mjs examples/waypoint --unlabelled <MOD-001> --hedges <MOD-001> --movers <MOD-001> --stale <MOD-001>` passes, with no stale, hedge or mover line. The 56 unlabelled lines are the ones read above, at the same line numbers. With `--hedges` and `--stale` on the track record, it also passes.
- The labels, counted by the workspace's own `countClaims`, are 226 `[E]`, 65 `[I]` and 7 `[A]`, 0.76, as MD-1 says. Sam Rivera's recount in `sam-review.md` gives 5 assumed. The workspace counts labels inside fenced blocks too, and two of the seven are in INV-4's fenced Source line and INV-9's fenced Identity line (the hand close and the part-read). The share is 0.76 either way.
- The new or changed labels in Sam Rivera's changes: the Block row's one `[E: context/glossary.md]` is backed by G-block above, word for word, semicolon included; the R12 and R14 rows keep the drafted `[I]` labels, with the same reasoning (labels 158 and 160); MD-8, MD-21 and the RT-1 rows carry no label.

### Slips this run made, for `references/corrections.md`

The skill's step 8 says to log each slip in `skills/domain-model/references/corrections.md`. That file appeared during this run: at the start, the skill had no such file. It already holds the stale-header line for this run. It sits outside this run's remit (`skills/`), so these lines are left here for the factory to add:

- The Block term said it quoted the glossary, and dropped the semicolon from R8-3. Check: a cell that says it quotes a source quotes it word for word, matched by script.
- INV-5's identity said "held" busy times and "while the departure still names that guide", which the walk's steps 14 and 16 contradict. Check: read each identity against every step of its own walk before drafting.
- R12's and R14's recommendation figures sat above the decisions whose reasons they apply (DEC-041 at 0.4, DEC-023 at 0.5). Check: cap a recommendation at the decision it applies.
- MD-21 said six terms were added where MD-3 adds five, and said the walk went in on Sam Rivera's yes alone. Check: count from the drafts, and name the owner's changes in the change log line.
- RT-1's notes on R2, R5 and R7 did not say they were settled against the call, and R6's left out what the answer added. Check: a track record note says whether the settling decision went with the call or against it.
- Before the hard limit was applied, the first lines of `factory/runs/RUN-2026-12-22-6/audit.md` were opened, which this run must not read. Nothing from it was used. Check: apply the read limits before opening another run's files for layout.
