Judgement: pass with changes

In one line: The test is the right shape. It builds nothing, tests one assumption and names its kill lines. But it may read nothing: it rests on an unsigned decision, may fall short of eight answers per arm, and pools two personas whose problems differ. Fix those before support spends six weeks on it.

Findings:
- [E: signals/2026-11-30-group-requests.csv] The problem is real and steady: 175 group requests in 12 weeks, 9 to 21 a week, 41 marked converted (23%). The log records no reasons, so why the other 134 were lost is unknown.
- [E: context/personas/README.md] Two personas hold the problem. PER-005, the family organiser, is a panel persona at 0.82. PER-006, the corporate team organiser, is a proto-persona at 0.40, with validation due 2027-03-02. Clubs have no persona at all [I, from REV-001's roster note].
- [E: signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-18-guide-interviews.md] The evidence we hold points mostly at mechanics, not doubt. The team wanted one booking, a company card and more seats than the trip had (48302). The club wanted a split across instructors and one invoice (48467). A family reviewer booked five seats one by one and nearly lost the last. A guide says the twelfth person often finds the trip full. Only 48412 carries a doubt the named yes would answer (all nine together, the 74-year-old).
- [A] So "doubt is the pain" is the riskiest assumption here, and the test aims straight at it. Its second disproof line (under a quarter of standard-week non-bookers naming doubt) can kill the idea. That is good discovery practice.
- [I] The test fits the strategy. The strategy says research groups, no build time yet; a support reply changes no screen or payment step; it starts the day after the freeze ends. "Run the group for me" stays out, as DEC-001-C2 sets.
- [E: decisions/DEC-001-private-group-departures-verdict.md] The test runs inside DEC-001's research slot, but DEC-001 is unsigned ("Decision status: proposed"). Its open question, whether the slot is worth Sam Rivera's peak-season time against the first-time traveller interviews, is still unanswered.
- [I] The eight-answer floor is at risk. At about 45 requests an arm and about 10 bookings, if half the requests get a yes, about 12 organisers per arm get a yes and do not book. Eight answers then needs about two in three to reply to one message.
- [I] Success shrinks the sample where it matters. If the named yes works, fewer organisers in named-yes weeks get a yes and leave, so fewer answers come from that arm.
- [I] Ski season may cut the yes pool. The log ends 29 November. One ski touring guide accepts groups of four at most, so January and February requests may meet more noes, and fewer yeses mean fewer answers.
- [I] Pooling reasons across families, teams and clubs mixes problems. A team's "one payment" loss and a family's "will we all get in" loss would sit in one count of eight.
- [E: ideas/REV-001-group-booking-behavioural-read.md, signals/2026-11-24-support-thread-export.md] REV-001-C2 matters more than its place in the table suggests. In 48412 support told the organiser seats are booked individually. If every checkout path already takes several seats, support is telling organisers something untrue today, and that may lose more groups than doubt does.
- [E: decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2026-11-24-support-thread-export.md] The same three agents owe the January double-booking cause review by 2027-02-26 (DEC-002-C6), in a season where availability and cancellation tickets already rose from 29% to 36% of traveller tickets. The test lands on a stretched team.
- [I] Outcome over output holds: the read is organisers' reasons and what they did, not a feature shipped. Bookings are counted, not read as a rate, which is honest at 45 a side.

Required changes:
1. REV-001-C1 (owner row and the assumption that DEC-001 is signed before 7 January): make DEC-001's sign-off, and Sam Rivera's answer on the research slot, a gate. No sign-off by 6 January, no start. Why: the test spends the slot DEC-001 creates; running it first decides DEC-001 by the back door.
2. The disproof lines and the eight-answer floor: add a check after week three. If either arm has fewer than four answers, switch the one question from a message to a short call. Why: without it, six weeks of support time can end in "has not read", and the seat cannot pass a test with no way to tell whether it worked.
3. The 2027-03-02 read and REV-001-C4: report reasons and tagged outcomes by requester type (family, team, club) beside the pooled counts, and pass them to the PER-005 and PER-006 validation plans. Keep the disproof lines pooled. Why: the personas differ, PER-006 is a proto-persona due the same day, and this is the cheapest evidence it will get.
4. REV-001-C2: give the multi-seat checkout check a date before 7 January, and state in the read whether "seats are booked individually" was true. Why: if it was false, the cheapest fix is to correct support's words, and that answer should not wait for March.
5. Costs and assumptions (support's time; the three agents running two scripts): have the support lead confirm capacity against DEC-002-C6 before start, and log which script each relay used. Why: leakage between arms is the test's main threat, and a log is the only way to see it.

Confidence: medium. It would rise if DEC-001 is signed and C2's check is done before 7 January. It would fall if group requests drop well below 15 a week in January, or if most early tags are "run the group for me" or one-payment asks.

Evidence type: mostly inference

What would make you say no: DEC-001 still unsigned on 7 January, or no plan to reach eight answers an arm, so the test cannot tell whether doubt is the pain.
