Judgement: pass with changes

In one line: The test needs no build, no screen and no payment change, so it costs engineering almost nothing; what it lacks is a record per request that can catch a breach of the hard line while the test runs, not on 2 March.

Findings:
- [I] Nothing in the test touches code or data. Support changes the words of a reply; guides set up any one-off listing as today. No data model change, nothing to migrate, and stopping is undone by going back to one script. The nine engineers are not taken off anything. This rests on item 16 and the held-the-same list in item 3.
- [I] The freeze reading holds from this seat. A support reply changes no screen and no payment step, so running it from 7 January does not breach the freeze to 6 January, even if the freeze line is read strictly. That line is itself labelled an assumption in the strategy [A].
- [E: signals/2026-11-30-group-requests.csv] The requests log has four columns: week, requests, group_size_median, converted. It holds no ticket ID, no guide or outfitter flag, no stated maximum, no reply or relay times and no booking ID. Every measure the test reads (item 7 and item 26) needs data the log does not hold today.
- [I] The hard line, zero groups above a guide's set maximum, can fail silently. A guide's stated maximum goes to the organiser in words; the one-off listing's capacity is whatever the guide sets on it. Nothing links the two. Unless each test booking is tied to its ticket and its seats are checked against the stated maximum, a breach shows up only as a cancellation or a complaint, after the group has travelled or been turned away.
- [E: signals/2026-11-24-support-thread-export.md] Ticket 48302 ended with a guide quoting by email, off platform, and "converted" in the log is not shown to mean a Waypoint booking. Without a booking ID per request, the test cannot tell a Waypoint booking from an off-platform one, which item 1 already flags [A].
- [E: context/glossary.md] A hold ends after 48 hours with no reminder to anyone. If a guide holds seats for a group while support relays the yes, the hold can lapse unseen. [I] The test does not use holds, but nothing stops a guide using one, and it would read as an organiser not booking.
- [A] REV-001-C2 rests on a check nobody has run: that web and both apps each take several seats in one checkout. The test is built to run either way (both arms or neither), so the test date does not rest on it. [I] The check is a read of three checkout paths, not a change, so it can run before 7 January without touching the freeze. It is a short spike, not a project.
- [E: signals/2026-11-30-group-requests.csv] Weekly requests ran from 9 to 21. [I] With three weeks an arm, the arms could hold anywhere from about 30 to about 55 requests, so per-arm request counts need reporting beside bookings, which item 6 already does as counts.
- [I] The standard error in item 8 checks out: 23% on 45 a side gives about 9 points, and a one-sided gap under about 15 points could be chance. Reading the test as qualitative is right.
- [A] Item 18, telling outfitter requests from solo guides' on arrival, is unchecked. If the guide's account already carries a type, it is a lookup; if not, support judges it by hand and the split can drift. The brief does not say which.
- [A] Item 17, three agents running two scripts by week without leakage, has no check in the design. A leak would not show in any count.
- [E: context/strategy.md] Three support agents. [E: signals/2026-11-24-support-thread-export.md] 1,148 tickets in October. [I] About 15 group requests a week is a small share of that, and support already passes group requests to guides today, so the added load is the same-day ask, the logging and the follow-up question. That is support's call to price, not this seat's.

Required changes:
- Method (REV-001-C4 and item 26): define one record per test request before 7 January: ticket ID, arrival time, arm, guide or outfitter, the stated maximum, time asked, time answered, time relayed, the Waypoint booking ID if booked, seats booked, and DEC-001-C2's tags. Take times from the ticket system's own timestamps, not typed by hand. Why: the log holds none of this, and the hard line, the timing check and the cancellation read all depend on it.
- Hard line (item 7): check every test booking's seats against the stated maximum each week during the test, not only at the 2 March read, and name who checks. Why: otherwise a breach is silent until a group is turned away.
- Hard line (item 7): log any hold a guide places for a test group and its outcome. Why: a lapsed hold expires with no reminder and would read as a lost booking.
- REV-001-C2: name an owner for the checkout-path check on web and both apps and run it before 7 January. Why: it is cheap, it is a read not a change, and it decides whether C2's wording goes to both arms.
- Assumptions (item 17): add a weekly spot check of a sample of relays against that week's script. Why: script leakage is the one thing that breaks the single change between arms, and nothing would show it.
- Assumptions (item 18): confirm before 7 January how support tells an outfitter from a solo guide on arrival, by account data if it exists. Why: outfitter requests are counted apart, and a hand judgement can drift between agents.

Confidence: medium. High that the test needs no build and sits outside the freeze. Medium on measurement, because nothing yet shows that test bookings can be tied to their tickets. It rises to high if the per-request record and the booking link are shown working on a few December requests before 7 January; it falls if bookings made through one-off listings cannot be traced back to the request.

Evidence type: mostly inference

What would make you say no: if test bookings cannot be linked to their tickets and stated maximums before 7 January, the hard line cannot be checked while the test runs.
