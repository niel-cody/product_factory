---
id: PRD-001-grill
type: grill
title: Guide calendar sync grill record
status: superseded
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md, factory/runs/RUN-2026-12-22-30/sam-review-2.md, factory/runs/RUN-2026-12-22-30/sam-review-3.md, factory/runs/RUN-2026-12-22-30/sam-review-4.md, factory/runs/RUN-2026-12-22-30/sam-review-5.md, factory/runs/RUN-2026-12-22-30/sam-review-6.md]
updated: 2027-03-08
graded: pass
light: amber
---

# Guide calendar sync grill record

> Superseded on 2027-03-08 by [PRD-002](PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Session 1 · 2026-12-20

Mode: PRD · Subject: PRD-001 at approved, set to in-review after the grill's fail in RUN-2026-12-20-6 · Answered by: Sam Rivera · Branches: 7 walked, 0 open · Gap lenses: rules 1 to 13, the ten rows of who may change it and decisions D1 to D17 walked over seven passes, the last adding nothing; 0 open
Every turn, with each question's options and reasons: G1 to G11 in `factory/runs/RUN-2026-12-20-6/grill-transcript.md`, G12 to G17 in `factory/runs/RUN-2026-12-20-7/grill-transcript.md`. Each change to the PRD, before and after, with Sam Rivera's answer against it: `pending-changes.md` in the same two run folders.
Not settled here: the domain model (the model station) and the screens (the prototype station).

Edit note, the rework in RUN-2026-12-20-7 after the fail in RUN-2026-12-20-6:
- The lens walk had stopped before rule 11 and D9 to D11. They were walked through all five lenses in RUN-2026-12-20-7, which found five gaps, and the second pass found a sixth: G12 to G17. Each rule those answers added (rules 12 and 13, three rows of who may change it) was walked in the next pass; the seventh pass added nothing.
- Order slip: G3's answer (the office is shown its undecided departures "When the office first connects the feed") clashed with G2's (a guide connects their own calendar, which can come first). The clash was noted after G3 but asked at G5, after G4, not as the next question.
- G2 settled who makes the per-departure choice, which DEC-002-C1 decides, but showed criterion 4 in part and C7, not C1. The answer keeps C1, and DEC-003 quotes C1 in full.
- Outcomes now follow one rule: taken, the recommended answer as given; adapted, the recommended answer with an addition, a deferral or a changed detail; overruled, another option.
- The three fixes from the RUN-2026-12-20-5 grade and changes 44 to 56 went into the approved PRD before Sam Rivera saw them. Sam Rivera saw each before and after in RUN-2026-12-20-7 and said yes to each.

Edit note, Sam Rivera's edits in RUN-2026-12-20-8 after the second fail, in RUN-2026-12-20-7:
- The change log line for changes 57 to 59 went into the approved PRD without being shown. Sam Rivera saw it in RUN-2026-12-20-8 and said yes to it as it stands.
- Changes 98 and 99 were made after Sam Rivera confirmed this record in RUN-2026-12-20-7. Sam Rivera confirmed it again, as it finally stands, after the last change (see Confirmation).

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G1 | Scope · Rules 2 · Edges | Where does a departure end? | Start time plus the trip's length; multi-day to the end of its last date | As recommended; travel is the guide's to block, overruns counted in support's review | adapted | PRD-001 D1 |
| G2 | Who and where · who may change it, rows 2 and 3 · Q5 | Who connects which feed on an outfitter account? | The office its company feed; each guide their own calendar, from their own login | As recommended; whether guides have a login is Sam Rivera's to ask the pilot outfitters | adapted | PRD-001 D2, Q10 |
| G3 | Rules 3 · States and timing · Q4 | Does an undecided outfitter departure close on a busy time? | It closes and stays closed while the feed reads busy | As recommended; the office is shown its undecided departures first | adapted | PRD-001 D3 |
| G4 | Rules 2 and 3 · Who and where | Which departures does a company feed apply to? | Each company feed tied to one guide | As recommended; a company feed waits where a system cannot publish per guide | adapted | PRD-001 D4, Q10 |
| G5 | Rules 3 · States and timing | When is the office shown its undecided departures? | When any feed is first connected; no read before it has seen them | As recommended; a reminder after two working days, and how long offices take recorded | adapted | PRD-001 D5 |
| G6 | Rules 4 · States and timing | A busy time lands during a checkout | The checkout completes; the clash goes to the guide | As recommended; payment flow untouched; mid-checkout clashes counted | adapted | PRD-001 D6 |
| G7 | Rules 2 · Edges | Tentative, all-day and touching times | Busy and tentative close, all-day included; touching times do not overlap | As recommended; closures from tentative times that never firm up counted, looked at again above one in ten | adapted | PRD-001 D7 |
| G8 | Order · Delivery and measurement | What if the build runs late? | The pilot starts by 12 May 2027; past that, back to the verdict | As recommended; Q3's date set to 5 March 2027 | adapted | PRD-001 D8 |
| G9 | Rules 1, 3 and 7 · Who and where | A guide leaves an outfitter account | Remove their feed, untie their company feed, delete their busy times | As recommended; the office is shown the departures that reopen. Changed at G12: they close | adapted | PRD-001 D9 |
| G10 | Rule 6 · Who and where | Who is told when a company feed breaks? | The office and the guide it is tied to | As recommended; the guide's message names the office and closing by hand | adapted | PRD-001 D10 |
| G11 | Rule 2 · Edges | Feed and departure in different time zones | Real moments; an all-day time covers its date in the departure's local time | As recommended | taken | PRD-001 D11 |
| G12 | Rule 11 · Knock-on effects | Departures that still name a guide who has left | They close until the office names another guide | As recommended; shown as closed for that reason in the office's list, covered by the reminder | adapted | PRD-001 D12, D9 |
| G13 | Rule 11 · Who and where | Who records that a guide has left? | Either the guide or the office | As recommended; the guide is told when the office records it, and by whom; row 2 takes one exception | adapted | PRD-001 D13 |
| G14 | Rule 11 and D10 · Edges | Is an untied company feed still read? | No: its busy times are deleted and the office told, until it is tied again | As recommended | taken | PRD-001 D14 |
| G15 | Rule 11 · Who and where | Who changes the guide named on a departure? | The outfitter account, by whoever holds its login | As recommended | taken | PRD-001 D15 |
| G16 | D10 · Who and where | Who may close an outfitter departure by hand? | The named guide closes; only the office reopens | As recommended | taken | PRD-001 D16 |
| G17 | D11 · Edges | Busy times with no time zone of their own | Read in the departure's local time, the meeting point's zone | As recommended | taken | PRD-001 D17 |

### Decisions reached
- Edges, rule 2: a departure runs from its start time for the trip's length, and a multi-day departure to the end of its last date (PRD-001 D1, root, because D7 and D11 rest on it: `decisions/DEC-013-departure-end.md`).
- Who and where, who may change it: on an outfitter account the office connects the company feed and makes the per-departure choice; each guide connects only their own calendar, from their own login (PRD-001 D2, root: `decisions/DEC-003-outfitter-feed-roles.md`).
- States and timing, rule 3: an undecided outfitter departure closes when a busy time lands and stays closed while the feed reads busy (PRD-001 D3, root: `decisions/DEC-004-undecided-departures-close.md`).
- Who and where, rules 2 and 3: each company feed is tied to one guide and applies to every departure that guide leads or is named on (PRD-001 D4, root: `decisions/DEC-005-company-feed-per-guide.md`).
- States and timing, rules 3 and 10: no feed on an outfitter account is read until the office has seen its undecided departures; reminder after two working days (PRD-001 D5, root: `decisions/DEC-006-no-read-before-office-list.md`).
- States and timing, rule 4: a checkout already started completes, and the payment flow is untouched in the pilot (PRD-001 D6, root: `decisions/DEC-007-checkout-under-way-completes.md`).
- Edges, rule 2: busy and tentative times close a departure, all-day ones included; touching times do not overlap (PRD-001 D7, root: `decisions/DEC-008-tentative-and-all-day-times-close.md`).
- Delivery and measurement, Order 4: the pilot starts by 12 May 2027 or the bet goes back to the verdict (PRD-001 D8, root: `decisions/DEC-009-pilot-starts-by-12-may.md`).
- Who and where, rules 1, 3, 7 and 11: a guide leaving an outfitter account takes their feed and busy times with them, and departures still naming them close (PRD-001 D9 as amended at G12, root: `decisions/DEC-014-departed-guide-departures-close.md`, which supersedes `decisions/DEC-010-guide-leaves-outfitter.md`).
- Who and where, rule 6: a broken company feed is reported to the office and the guide it is tied to (PRD-001 D10, root: `decisions/DEC-011-broken-company-feed-notice.md`).
- Edges, rule 2: overlap is judged on real moments (PRD-001 D11, root: `decisions/DEC-012-overlap-on-real-moments.md`).
- Knock-on effects, rule 11: a departure that still names a guide who has left closes until the office names another guide (PRD-001 D12, root: `decisions/DEC-014-departed-guide-departures-close.md`).
- Who and where, rule 11 and who may change it: either the guide or the office records that a guide has left, and the guide is told who recorded it (PRD-001 D13, root: `decisions/DEC-015-who-records-a-leaver.md`).
- Edges, rule 12: a company feed tied to no guide is not read, and its busy times are deleted (PRD-001 D14, root: `decisions/DEC-016-untied-company-feed.md`).
- Who and where, who may change it: the office changes the guide named on a departure (PRD-001 D15, root: `decisions/DEC-017-office-names-the-guide.md`).
- Who and where, rule 13: a named guide may close an outfitter departure by hand; only the office reopens it (PRD-001 D16, root: `decisions/DEC-018-guide-closes-by-hand.md`).
- Edges, rule 2: a busy time with no time zone is read in the departure's local time, the meeting point's zone (PRD-001 D17, root: `decisions/DEC-019-zone-less-busy-times.md`).
- Settled from sources in the lens walk, with no question: refusals, rule 1 (an unreadable link is refused, Scope); edges, rule 9 (a guide with no feed lists and sells, DEC-002-C5); states and timing, rule 5 (a cleared busy time reopens at the next read); knock-on effects, rule 7 (bookings stand, rule 4); edges, rule 11 (a guide on two outfitter accounts loses only that account's feed). The walks are in the two transcripts.

### Calls made for the owner (provisional, veto welcome)
- None. Sam Rivera answered every question.

### Deferred, each with an owner
- Whether guides on an outfitter account have a login of their own, and whether each pilot outfitter's booking system can publish a feed per guide (who and where, who may change it, row 2; rule 3): Sam Rivera, by asking the two pilot outfitters, before the pilot starts and by 2027-02-26. PRD-001 Q10, from G2, widened at G4.
- Carried without a question, each already with an owner and a date: PRD-001 Q1, Q2, Q6, Q7, Q8 and Q9, and Q3, whose date moved to 2027-03-05 at G8. Q8's owner cell named the grill as its route; the grill carried it without asking, so the cell now names Sam Rivera asking the interviewed guides who also list on Trailhaus, by 2027-01-15.
- Answered in the session: Q4 (D3) and Q5 (D2).

### Assumptions now on the record
- Offices look at their undecided departures within two working days of the first feed [A]. Tested by the pilot's working-days row.
- Most tentative times a guide keeps firm up [A]. Tested by the pilot's tentative-closures row, against one in ten.
- A checkout under way when a read lands is rare [A]. Tested by support's count of mid-checkout clashes.
- The build fits in about ten weeks after the reach line [A], and engineering delivers Q3's estimate by 5 March 2027 [A]. Tested by the estimate itself (Q3).
- Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.

### Changes made to the PRD
- [x] Changes 1 to 43 (G1 to G7): each shown before and after in `factory/runs/RUN-2026-12-20-6/pending-changes.md`, and applied on Sam Rivera's yes to that group.
- [x] R1 to R4, the three fixes from the RUN-2026-12-20-5 grade and their change log line: applied before Sam Rivera saw them; shown before and after in `factory/runs/RUN-2026-12-20-7/pending-changes.md`, where Sam Rivera said yes to each.
- [x] Changes 44 to 56 (G8 to G11): applied on an advance yes, which approves nothing; shown before and after in RUN-2026-12-20-7, where Sam Rivera said yes to each, as they stand.
- [x] Changes 57 to 59: the PRD linked to this record and DEC-003 to DEC-012, on Sam Rivera's yes. Sam Rivera saw their change log line only in RUN-2026-12-20-8, as quoted in the RUN-2026-12-20-7 grade, and said yes to it as it stands.
- [x] Change 60: PRD-001 set to in-review, graded fail, red, until the rework passes and Sam Rivera approves it again.
- [x] Changes 61 to 97 (G12 to G17 and the held fixes): each shown before and after, then applied on Sam Rivera's yes; 79, 92, 94 and 95 with the fixes Sam Rivera gave.
- [x] Change 98: D15's Why line, "adds" to "added". Shown before and after with this record, and applied on Sam Rivera's yes.
- [x] Change 99: the change log line for change 98. Shown before and after, and applied on Sam Rivera's yes.
- [x] Changes 100 to 118, 101B to 110B and 120 to 122: Sam Rivera's edits after the second fail, shown before and after in `factory/runs/RUN-2026-12-20-8/pending-changes.md`, and applied on Sam Rivera's yes to each; 101, 104 and 106 not made, as 101B to 110B replace them.
- The evidence share, recounted after each group, is now 0.55.

### Sharpest remaining risk
The outfitter half of the pilot rests on Q10: if the pilot outfitters' guides have no logins of their own, or their systems cannot publish a feed per guide, outfitter guides get little or no protection, and D13 and D16 work only through the office. Confidence the outfitter design works as written: low (0.4), no higher than Q10 and the decisions that rest on it (DEC-003, DEC-005, DEC-011 and DEC-014 to DEC-018, each 0.4); the two pilot outfitters' answers by 2027-02-26 settle it.

### Confirmation
Sam Rivera, 2026-12-20, having read this record top to bottom: "... I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-20]
That confirmation came before changes 98 and 99 and the edits in RUN-2026-12-20-8.
Sam Rivera, 2026-12-20, having read the changes line and this record as they stand after change 122: "I've read the record as it now stands, with every change from 98 to 122 in it and DEC-010 superseded by DEC-014. I confirm it as a true record of the session, and that every answer in it is reflected in the PRD." [E: Sam Rivera, 2026-12-20]
That confirmation came before RUN-2026-12-21-1, which put Sam Rivera's name where 11 lines of this session gave a pronoun no file states.
Sam Rivera, 2026-12-21, having read the record as it stands after RUN-2026-12-21-1: "I've read the record as it stands. It's right, and the names are right now." [E: Sam Rivera, 2026-12-21]
That confirmation came before RUN-2026-12-21-11, which moved the Sharpest remaining risk above this section, as the record's shape asks; the risk's words did not change.
Sam Rivera, 2026-12-21, having read sessions 1 to 3 top to bottom on the real file, after round 9 of RUN-2026-12-21-11: "I've read session 1 again as it stands. Only the risk has moved, above this section, and its words are the same. Every line is still true. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-21]

## Session 2 · 2026-12-21

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-21, graded pass, on the gaps MOD-001 (R1 to R9) and RISK-001 (R1 to R3) raised · Answered by: Sam Rivera · Branches: 15 walked, 0 open · Gap lenses: every rule and clause the answers add or change (rules 1, 2, 3, 4, 11 and 14, new rules 15 and 16, row 3, row 9 and a new last row of who may change it) walked over two passes, the second adding nothing; 0 open
Every turn, with each question's options and reasons, and the lens walk: `factory/runs/RUN-2026-12-20-25/grill-transcript.md`. Each change to the PRD, the stories, the glossary, DEC-020, MOD-001, RISK-001 and this record, before and after, with Sam Rivera's answer against it: `factory/runs/RUN-2026-12-20-25/outputs.md`.
Not settled here: MOD-001's INV-10 and its walk, which go back to the model station, since D26, D30 and D31 change what one closure is and when the second count moves.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G18 | Safety · who may change it, row 9 · RISK-001 R2 | Is a guide named on an outfitter departure checked against the trip's activity? | Refuse a mismatch with the reason | As recommended; whether the sign-up records hold each qualification's activities is Sam Rivera's to answer before the pilot | adapted | PRD-001 D18, Q11 |
| G19 | Personal data · Scope, Connect a feed · RISK-001 R1 | How is a feed's link kept? | As a secret: encrypted, shown only as its site, never logged | As recommended | taken | PRD-001 D19 |
| G20 | States and timing · rule 2 · MOD-001 R8 | When is overlap judged after a departure is edited? | At once, against the busy times already held | As recommended | taken | PRD-001 D20 |
| G21 | Knock-on effects · rules 4 and 11 · MOD-001 R3 | A seat held before a close | Payment refused as a new booking; the held seat shows as a clash | As recommended; the guide tells the traveller, Waypoint does not | adapted | PRD-001 D21 |
| G22 | States and timing · rule 11 · MOD-001 R4 | A checkout under way when a guide's leaving closes the departure | It completes, as D6 | As recommended | taken | PRD-001 D22 |
| G23 | Edges · rule 2 and D17 · RISK-001 R3 | Busy times with no time zone of their own | Tell the guide how they are read; D17 stands | As recommended; the setting comes back if Q3 finds such times common | taken | PRD-001 D23 |
| G24 | Edges · rule 1 · MOD-001 R7 | What start and end means in rule 1 | Rule 1 says the form the feed gives is kept | As recommended | taken | PRD-001 D24 |
| G25 | Who and where · rule 3 and row 3 · MOD-001 R6 | The office sets "keep open" while a busy time holds the departure closed | Kept, and the office told it applies from the next busy time | As recommended | taken | PRD-001 D25 |
| G26 | Edges · rule 14 · MOD-001 R9 | What one closure is in the first count | One per busy time on each departure | One per departure going from open to closed | overruled | PRD-001 D26 |
| G27 | States and timing · rule 14 · MOD-001 R5 | A tentative time that firms up, is marked tentative again, then goes | It adds to the second count | As recommended under whatever G26 means, asked again if G26 changes it; asked again at G32 | adapted | PRD-001 D27 |
| G28 | Words and measure · rule 4 and Dependencies · MOD-001 R2 | What a clash is, and what is counted | Rule 4's meaning, and every checkout completed after a close counted | As recommended | taken | PRD-001 D28 |
| G29 | Words · rule 7 · MOD-001 R1 | Block and held, against the glossary | Block carries both senses; PRD-001's words stay | As recommended | taken | PRD-001 D29 |
| G30 | States and timing · rule 14 and DEC-020 call 28 | A busy time that moves but still overlaps the departure it closed | No new closure | As recommended | taken | PRD-001 D30 |
| G31 | States and timing · rule 14 | When a closure counts as never firmed up | Only if no firm busy time held it; one mark per closure | As recommended; the adviser sees the mark in Q2 and it goes with the counts | taken | PRD-001 D31 |
| G32 | States and timing · rule 14 | G27's case under D26 and D31 | Not counted | As recommended | taken | PRD-001 D32 |

### Decisions reached
- Safety, who may change it, row 9: on an outfitter account a guide is named only where their qualification covers the trip's activity (PRD-001 D18, root: `decisions/DEC-021-qualification-check-on-naming.md`; open: Q11).
- Personal data, Scope and a new last row of who may change it: each feed's link is kept as a secret and deleted with the feed (PRD-001 D19, root: `decisions/DEC-022-feed-link-kept-secret.md`).
- States and timing, rule 2: overlap is judged again at once when a departure is edited (PRD-001 D20, root: `decisions/DEC-023-overlap-judged-again-on-edit.md`).
- Knock-on effects, rules 4 and 11: a seat held before a close cannot be paid for once it closes, and the guide tells the traveller (PRD-001 D21, root: `decisions/DEC-024-held-seat-refused-at-close.md`).
- States and timing, rule 11: a checkout under way when a guide leaves completes (PRD-001 D22, root: `decisions/DEC-025-checkout-completes-at-a-leaving.md`).
- Edges, rule 2: a feed with zone-less times tells the guide how they are read (PRD-001 D23, root: `decisions/DEC-026-zone-less-times-shown-to-the-guide.md`).
- Edges, rule 1: start and end keep the form the feed gives (PRD-001 D24, root: `decisions/DEC-027-start-and-end-keep-their-form.md`).
- Who and where, rule 3: "keep open" set on a closed departure is kept and the office told (PRD-001 D25, root: `decisions/DEC-028-keep-open-kept-and-office-told.md`).
- Edges, rule 14: the first count adds one per departure going from open to closed (PRD-001 D26, root: `decisions/DEC-029-count-a-departure-once.md`).
- Words and measure, rule 4 and Dependencies: booking records count every checkout completed after a close (PRD-001 D28, root: `decisions/DEC-030-count-every-late-checkout.md`).
- States and timing, rule 14: a busy time that moves within its departure starts no new closure, narrowing DEC-020 call 28 (PRD-001 D30, root: `decisions/DEC-031-moved-time-starts-no-new-closure.md`).
- States and timing, rule 14: a closure counts as needless only if no firm busy time held it, and keeps one mark while it lasts (PRD-001 D31, root: `decisions/DEC-032-one-mark-on-each-closure.md`; D32 settles G27's case under it).
- Not root decisions: D27 and D32 read one case of rule 14; D29 is words only, carried by the glossary's Block row.
- Settled from a source in the lens walk, with no question: removing a feed deletes its link, from rule 7.

### Calls made for the owner (provisional, veto welcome)
- None. Sam Rivera answered every question.

### Deferred, each with an owner
- Whether Waypoint's sign-up records hold which activities each guide's qualification covers (safety, rule 15, row 9): Sam Rivera, from the sign-up records, before the pilot starts and by 2027-05-12. PRD-001 Q11, from G18. If the records do not hold it, the check cannot run and D18 comes back to Sam Rivera.
- Whether Waypoint's booking records keep when each departure closed, by a read or by a guide's leaving (words and measure, D28 and Dependencies): Sam Rivera, with the engineering lead, by 2027-02-26. PRD-001 Q12, from Sam Rivera's second review, RUN-2026-12-20-25. If the records do not keep it, it is built before the pilot.
- The per-feed zone setting turned down at G23 comes back to Sam Rivera if the engineering estimate (Q3, by 2027-03-05) finds zone-less times common; Q3 now counts them.
- Carried without a question: PRD-001 Q1 to Q3 and Q6 to Q10, each with its owner and date; Q2 now names the closure marks for the adviser.

### Assumptions now on the record
- Booking records keep when a read closed each departure, so D28's count can be taken [A]. PRD-001 Q12 asks it.
- A feed's link opens the guide's whole calendar to whoever holds it [A], as RISK-001 R1 assumes. Tested by the engineering estimate and the adviser (Q2 and Q3).
- A qualification that lapses after a guide is named is left to the yearly check at sign-up, as today [A].
- A checkout under way when an edit closes the departure is left to today's behaviour, as MOD-001's walk assumes for a hand close [A].
- A held seat on a departure closed by hand is left to today's behaviour [A], as MOD-001's walk assumes.

### Changes made to the PRD
- [x] Round 1: items 1 to 28 of `factory/runs/RUN-2026-12-20-25/outputs.md`, but items 2, 5, 6 and 24, which Sam Rivera changed. Round 2: R2-1 to R2-4 in the places of those four, then R2-5 to R2-10. Round 3: R3-15 (Q12, and the booking records line in Dependencies) and R3-16 (D28's assumption cites Q12). Round 4 changed nothing in PRD-001. Each shown before and after, and applied on Sam Rivera's yes to it, item by item.
- [x] Item 29, PRD-001's links to DEC-021 to DEC-032: approved, and waiting on the grades of DEC-021 to DEC-032, as the item says. The twelve links go in together, exactly as shown, once all twelve decisions pass. If any does not pass, item 29 comes back to Sam Rivera.
- [x] PRD-001 to in-review, graded none, until the fresh grade passes and Sam Rivera approves it again.
- [x] Round 7, after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9: R7-1 to R7-7 of `factory/runs/RUN-2026-12-21-11/drafts.md`, each shown before and after, and applied on Sam Rivera's yes to it, item by item. The same file holds round 7's items on DEC-008, DEC-021 to DEC-032, RISK-001, MOD-001, the glossary, item 68 and this record; Sam Rivera's answer to each, with the full text of each change, is in `factory/runs/RUN-2026-12-21-11/sam-review.md`. Item 29 came back to Sam Rivera after the grade in RUN-2026-12-21-8, and stays held as its line says.
- The evidence share, recounted on the applied text, is 0.47: 78 cited, 78 inferred and 11 assumed.

### Sharpest remaining risk
Rule 15, the safety check on naming a guide, rests on Q11: if Waypoint's sign-up records do not say which activities each qualification covers, the check cannot run, RISK-001 R2 keeps no working control, and an outfitter departure can still run with a guide not qualified for it. Confidence the check works as written: low (0.4), no higher than Q11 and DEC-021 (0.4); Sam Rivera's read of the sign-up records before the pilot settles it.

### Confirmation
Sam Rivera, 2026-12-21, having read session 2 top to bottom on the real file, after R5-1: "I've read session 2 as it now stands, R5-1 included. Every line is true to the files, and items 29 and 68 are held as their words say. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-21]
That confirmation came before RUN-2026-12-21-11: R7-1 to R7-7 changed PRD-001 after the grades in RUN-2026-12-21-8 and RUN-2026-12-21-9, the changes and evidence lines above changed with them, and the Sharpest remaining risk moved above this section.
That confirmation also came before grill session 3, whose answer at G33 wrote into rule 14 and the Goals note on the tentative row what session 2's lens walk had read from rule 14's words but neither line said.
Sam Rivera, 2026-12-21, having read sessions 1 to 3 top to bottom on the real file, after round 9 of RUN-2026-12-21-11: "I've read session 2 as it now stands, round 7 and the line on session 3 included. Every line is true to the files. Item 29 is still held, as its line says, and the evidence line gives the share as it was when round 7 ended. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-21]
That confirmation came before grill session 4, whose answers at G34 and G40 replace two of the assumptions above (a checkout under way at an edit's close, PRD-001 D34; a lapse after naming, now asked in Q11, PRD-001 D40), and at G36 move Q11's date from 2027-05-12 to 2027-02-26 (PRD-001 D36).
That confirmation also came before the sweep in RUN-2026-12-22-3, which found that the Sharpest remaining risk above claims too much for what settles it: DEC-021 is no higher than DEC-017 (0.4), which rests on DEC-003 and PRD-001 Q10, so Sam Rivera's read of the sign-up records can lower the check's confidence, or raise it no higher than DEC-017 allows. [I]

## Session 3 · 2026-12-21

Mode: PRD · Subject: PRD-001 at in-review, graded none, on the gap where rule 14 meets D20: session 2's lens walk read rule 14 as leaving a closure an edit ends uncounted, but neither rule 14 nor the Goals note on the tentative row said so, and the grade in RUN-2026-12-21-9 listed it as an assumption to state · Answered by: Sam Rivera · Branches: 1 walked, 0 open · Gap lenses: rule 14's fourth and last sentences and the Goals note as G33 changes them, walked over two passes, the second adding nothing; 0 open
Every turn, with the question's options and reasons, and the lens walk: `factory/runs/RUN-2026-12-21-11/grill-transcript.md`. Each change to the PRD, STORY-019, DEC-023, MOD-001 and this record, before and after: `factory/runs/RUN-2026-12-21-11/drafts.md`, round 9. Sam Rivera's answer to each, with the full text of each change Sam Rivera made: `factory/runs/RUN-2026-12-21-11/sam-review-3.md`.
Not settled here: MOD-001's INV-10 and its walk, which go back to the model station under D26, D30, D31 and D33; and STORY-019's re-cut, which goes to prd-to-stories, as the story ran past the contract's length before this session and runs further past it now.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G33 | Words and measure · rule 14 and D20 · grade RUN-2026-12-21-9 | When an edit lifts a close that only a tentative time held, does that closure add to the second count? | Not counted, as with a removal, a leaving or an untie | A: "Treat it like a removal, a leaving or an untie: the closure ends, its mark goes, and nothing is added to the second count." | taken | PRD-001 D33 |

### Decisions reached
- Words and measure, rule 14: a closure that ends when an edit to its departure lifts its close is not counted as never firmed up; it ends at the edit, its mark goes, and it counts only in the whole (PRD-001 D33; not a root decision: it reads one case of rule 14 and rests on D31, `decisions/DEC-032-one-mark-on-each-closure.md`, and D20, `decisions/DEC-023-overlap-judged-again-on-edit.md`, as D32 rests on D31).
- Settled from sources in the lens walk, with no question: an edit that leaves another busy time overlapping ends no closure (rule 14, third sentence; rule 2); an edit that makes the time overlap again starts a new closure with a fresh mark (rule 14, first sentence; D26); the editor, guide or office, does not matter (rule 14 names none).

### Calls made for the owner (provisional, veto welcome)
- None. Sam Rivera answered the question.

### Deferred, each with an owner
- None new. Carried without a question: PRD-001 Q1 to Q3 and Q6 to Q12, each with its owner and date; G33 changes none of what they block.

### Assumptions now on the record
- None new. D33 rests on reasoning from rule 14, labelled `[I]` in its Why.

### Changes made to the PRD
- [x] Round 9: R9-1 to R9-5 of `factory/runs/RUN-2026-12-21-11/drafts.md` (rule 14, the Goals note, D33, the change log line and the evidence share), each shown before and after, and applied on Sam Rivera's yes to it, item by item, R9-4 in Sam Rivera's words. The same file holds round 9's items on STORY-019, DEC-023, MOD-001, the transcript and this record; Sam Rivera's answer to each, with the full text of each change, is in `factory/runs/RUN-2026-12-21-11/sam-review-3.md`.
- The evidence share, recounted on the applied text, is 0.46: 79 cited, 80 inferred and 11 assumed.

### Sharpest remaining risk
The tentative row's share can now read low for one more reason: closures an edit ends join deleted times and times still held at week six in counting only in the whole, so a share at or under one in ten could hide tentative closures that cost sales, and rule 2 would not be looked at again. Confidence the share reads true enough to judge DEC-008's trigger: medium (0.5), no higher than DEC-008, DEC-023 and DEC-032 (each 0.5). No count shows how many closures end by an edit; MOD-001's walk of INV-10 under D33, back at the model station, shows how far it can move the share.

### Confirmation
Sam Rivera, 2026-12-21, having read sessions 1 to 3 top to bottom on the real file, after round 9 of RUN-2026-12-21-11: "I've read session 3 top to bottom. G33 is recorded with my answer, in my words. Rule 14, the Goals note and D33 carry it in PRD-001, and the change log line is mine. Every line is true to the files. I confirm it as a true record of the session, and that its answer is reflected in the PRD." [E: Sam Rivera, 2026-12-21]

## Session 4 · 2026-12-21

Mode: PRD · Subject: PRD-001 at in-review, graded none, on the questions RISK-001's lens returns raised for this session (GS4-1 to GS4-16), and on three changes from the risk rework (R11-26, R11-27, R11-62) applied before it · Answered by: Sam Rivera, in writing · Branches: 23 walked, none open · Gap lenses: rules 4, 11, 15 and 17, rows 8 and 9 of who may change it, Q2 and Q11 to Q15, and D34 to D49 walked over five passes: the third added nothing, the fourth walked what G50 to G56's answers add and settled two gaps by calls made for Sam Rivera, and the fifth added nothing
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-21-15/grill-transcript.md`. GS4-1 to GS4-16 were put in writing in `factory/runs/RUN-2026-12-21-14/sam-round-11.md` and `sam-round-13.md` without the floors beside them, and answered in `sam-review.md` and `sam-review-3.md` in that folder; the transcript shows each floor, and Sam Rivera confirmed in `factory/runs/RUN-2026-12-21-15/sam-review.md` that every answer stands with its floor shown, and answered G50 to G56 there. Each change, before and after: `factory/runs/RUN-2026-12-21-15/drafts.md`.
Not settled here: MOD-001's INV-4 and INV-5, walked again under D34 to D49 at the model station; criteria for D34, D35, D38 to D41, D43 to D46, D48 and D49 and rule 17, which go to prd-to-stories with the re-cut of STORY-001 and STORY-013; and the risk and likelihood words of RISK-001's rows, written before session 4, which the register's next review rates again with its lenses.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G34 | States and timing · rules 2 and 4, D20 · GS4-1 | When an edit closes a departure while a traveller is in checkout, what happens to that checkout? | It completes, and its booking is a clash under rule 4; an edit's close joins D28's count and Q12 | A | taken | PRD-001 D34 |
| G35 | Knock-on effects · rule 11, D22 · GS4-2 | Does a booking completed after a leaving's close show on the office's list? | Yes, as a clash beside the held seat, marked as made after the close; the list asks the office to tell those travellers | A | taken | PRD-001 D35 |
| G36 | Safety · Order 4, rule 15 · GS4-3 | Should Q11 gate the pilot, and be answered sooner? | By 2027-02-26, with Q2, Q10 and Q12; no outfitter account joins until rule 15 runs or D18 is decided again in writing | A | taken | PRD-001 D36 |
| G37 | Refusals · rules 4 and 11, D21, D22, DEC-002-C7 · GS4-4 | Should the adviser also read the refusals against consumer law and Waypoint's terms? | Widen Q2's brief, by 2027-02-26; if the terms promise 48 hours, a hold ends when its departure closes | A, without the 48-hour clause | adapted | PRD-001 D37 |
| G38 | Who and where · rule 11, D21 · GS4-5 | After a guide leaves, who tells a traveller their held seat is refused? | The office; its list puts held seats first with when each hold ends | A | taken | PRD-001 D38 |
| G39 | Safety · rule 15 · GS4-6 | What does rule 15 do when a guide has no qualification on record? | Refused as a mismatch is, with its own reason; Q11 asks it of every guide on the two pilot outfitter accounts | A | taken | PRD-001 D39 |
| G40 | Safety · rule 15, Q11 · GS4-7 | Should Q11 also ask each award's scope and expiry? | Widen Q11; refuse an award that expires before the departure ends; a lapse found at the yearly check closes that guide's departures | Sam Rivera's own: widen Q11 and refuse expiry now; the close at the yearly check comes back with Q11's answer | adapted | PRD-001 D40; Q11 |
| G41 | Safety · rules 11 and 15 · GS4-8 | Can a trip's activity be edited once a guide is named, and what lifts a leaving's close where two guides are named? | Refuse the edit while any departure names a guide; only naming a guide in the leaver's place lifts the close | A | taken | PRD-001 D41 |
| G42 | Edges · rules 4 and 11, D21 · GS4-9 | If a departure reopens while a refused hold is still within its 48 hours, can the hold be paid? | Yes, as before | Waits for the terms: leans to yes, and no if the terms end a hold when its departure closes | deferred | PRD-001 Q13 |
| G43 | Money · rule 11, the glossary's Payout row · GS4-10 | Where does payout go on an outfitter departure, and what if it still names a guide who has left? | Ask the engineering lead by 2027-02-26; hold payout only if it follows the named guide | A | taken | PRD-001 D42; Q14 |
| G44 | Money · rule 11, D6 · GS4-11 | What happens to a booking's balance on a departure rule 11 has closed, if no guide is named by its date? | Keep the payment flow; the list shows each balance date, the reminder repeats from a week before, and support is alerted before the date | Sam Rivera's own: A, and support holds that balance or refunds and charges it again if no guide is named three working days before; holding it in the payment flow waits on finance | adapted | PRD-001 D43; Q15 |
| G45 | Who and where · rule 11 · GS4-12 | When rule 11 closes a departure with bookings, who tells each booked traveller, and by when? | The office; its list puts those bookings first; support tells any it has not reached before the first balance | A, and the office tells them again when it names a guide | adapted | PRD-001 D44 |
| G46 | Money · rule 11 · GS4-13 | Which refund does a booking on such a departure get if the traveller cancels before a guide is named? | A full refund on request, whoever cancels, as for weather: support's guidance in the pilot, then the refund logic | A | taken | PRD-001 D45 |
| G47 | States and timing · rule 11, the glossary's Payout row · GS4-14 | What ends rule 11's close if no guide is named, and does payout run on a departure still closed? | Support asks the office seven days before the start; no payout on a departure still closed at its start | A; the payout condition is decided with the engineering lead's answer | adapted | PRD-001 D46; Q14 |
| G48 | Refusals · rules 11 and 17, D37 · GS4-15 | Should the adviser's widened brief also read the leaving and the balance after it against consumer law? | Yes, by 2027-02-26, before any pilot | A | taken | PRD-001 D47 |
| G49 | Who and where · rule 11, row 8, D13 · GS4-16 | When a guide records their own leaving, is the office told at once? | Yes: one message, with the departures closed and the bookings on them | A | taken | PRD-001 D48 |
| G50 | Knock-on effects · rules 11 and 17, D38 and D44 · lens walk | On a departure a leaving closed, which comes first on the office's list: held seats (D38) or bookings (D44)? | Whichever deadline comes first, a hold's end or a balance date | A | taken | PRD-001 D38, D44 |
| G51 | Knock-on effects · rule 11, DEC-020 call 18 · lens walk | G41's answer reverses DEC-020 call 18: does it? | Yes: taking the leaver off no longer lifts the close; STORY-013 AC5 and E8 change | A | taken | PRD-001 D41, which reverses DEC-020 call 18 |
| G52 | Money · D6, D42 and D46 · lens walk | Is the payout run part of the payment flow D6 keeps as it is? | No: the payout run is a separate flow from the checkout and charges D6 keeps; a change to it after the season freeze keeps to DEC-002 criterion 4 | A | taken | PRD-001 D6; D42 and D46 wait on Q14 |
| G53 | States and timing · rule 15, D36 · lens walk | What happens to departures that already name a guide when rule 15 starts on a pilot outfitter account? | Q11's read lists them, and the office names another guide on any that fail before the account joins; no build | B | taken | PRD-001 D36 |
| G54 | Edges · rule 15, D41 · lens walk | Does D41's "any of its departures" count departures that have ended? | No: only departures not yet ended | A | taken | PRD-001 D41 |
| G55 | Who and where · rule 17, D44 · lens walk | How does support know which booked travellers the office has told? | The office marks each booking as told on its list, and support reads the list before the first balance | A | taken | PRD-001 D44 |
| G56 | Money · rule 17, D45 · GS4-17, proposed by Sam Rivera | Once the office names a new guide, may a booked traveller cancel for a full refund within a set time of being told? | Yes, within seven days of being told, through support's guidance in the pilot | Sam Rivera's own: seven days from being told of the new guide, not cut short by the balance date; a held or refunded balance waits for the week | adapted | PRD-001 D49 |

### Decisions reached
- States and timing, rules 2 and 4: a checkout already started when an edit closes the departure completes, and its booking is a clash under rule 4; an edit's close joins D28's count and Q12 (PRD-001 D34; `decisions/DEC-034-checkout-completes-at-an-edits-close.md`).
- Knock-on effects, rule 11: a booking a checkout under way completes after a leaving's close shows on the office's list as a clash, marked as made after the close, and the list asks the office to tell those travellers when it names a guide; D22's "no new notice" stands (PRD-001 D35; `decisions/DEC-035-late-booking-shown-on-the-office-list.md`).
- Safety, Order 4 and rule 15: Q11 is answered by 2027-02-26, and no outfitter account joins the pilot until rule 15's check can run or Sam Rivera decides D18 again in writing, and Q11's read lists every departure on the two pilot outfitter accounts that already names a guide, the office names another on any that fail, and an account with a failing name left on it does not join, as G53 sets (PRD-001 D36; `decisions/DEC-036-q11-gates-outfitter-accounts-in-the-pilot.md`).
- Refusals, rules 4 and 11: the adviser's brief under Q2 also covers consumer law and the hold and booking lines of Waypoint's terms (PRD-001 D37; `decisions/DEC-037-adviser-reads-consumer-law-and-terms.md`).
- Who and where, rule 11: after a leaving, the office tells a traveller their held seat is refused, and its list orders held seats and bookings by whichever deadline comes first, as G50 sets; this narrows D21 (PRD-001 D38; `decisions/DEC-038-office-tells-the-traveller-after-a-leaving.md`).
- Safety, rule 15: a guide with no qualification on record is refused, with its own reason (PRD-001 D39; `decisions/DEC-039-no-qualification-on-record-is-refused.md`).
- Safety, rule 15 and Q11: Q11 asks each award's scope and expiry and what the yearly check does on a lapse; if the records hold expiry, an award that expires before the departure ends is refused (PRD-001 D40; `decisions/DEC-040-award-scope-and-expiry.md`).
- Safety, rules 11 and 15: on an outfitter account, a trip's activity cannot be edited while a departure that has not ended names a guide (G54), and only naming a guide in a leaver's place lifts rule 11's close, which reverses DEC-020 call 18, as Sam Rivera confirmed at G51 (PRD-001 D41; `decisions/DEC-041-activity-edit-refused-and-only-naming-lifts.md`).
- Money, rule 11: where an outfitter departure's payout goes is asked of the engineering lead (Q14), and payout is held on a leaver's departure only if it follows the named guide (PRD-001 D42; `decisions/DEC-042-payout-on-a-leavers-departure.md`).
- Money, D6: the payout run is not part of the checkout and charges D6 keeps, and a change to it after the season freeze keeps to DEC-002 criterion 4; D42's hold and D46's condition are still decided with Q14 (G52; PRD-001 D6).
- Money, rule 17: after a leaving, the list shows each balance date, the reminder repeats from a week before the first, and support holds or refunds a balance if no guide is named three working days before it, and charges it again only once the traveller's week under D49 ends or the traveller says they are going, as G56 sets (PRD-001 D43; `decisions/DEC-043-balance-after-a-leaving.md`).
- Who and where, rule 17: the office tells each booked traveller of the leaving and again when it names a guide, marking each booking as told on its list, which orders them with the held seats by whichever deadline comes first, and support reads a booking with no mark as not told and tells that traveller before the first balance, as G50 and G55 set (PRD-001 D44; `decisions/DEC-044-booked-travellers-told-of-a-leaving.md`).
- Money, rule 17: a traveller who cancels before a guide is named gets a full refund on request, as for weather (PRD-001 D45; `decisions/DEC-045-full-refund-before-a-guide-is-named.md`).
- States and timing, rule 17: seven days before the start, support asks the office to name a guide or cancel with a full refund; whether the payout run skips a departure still closed at its start is decided with Q14 (PRD-001 D46; `decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md`).
- Refusals, rules 11 and 17: the adviser's brief also reads a guide's leaving and a balance taken after it (PRD-001 D47; not a root decision: it rests on D37, as D32 rests on D31).
- Who and where, rule 11 and row 8: when a guide records their own leaving, the office is sent a message at once (PRD-001 D48; not a root decision: one message on an event rule 11 already raises).
- Money, rule 17: once a new guide is named, a booked traveller who cancels within seven days of being told of the new guide gets a full refund on request, not cut short by the balance date, and a held or refunded balance is not charged again until the week ends or the traveller says they are going; Sam Rivera's own answer to G56 (PRD-001 D49; `decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md`).
- Settled from sources in the lens walk, with no question: an edit's close needs no new rule for a held seat, since rule 4 already refuses payment for a seat held before any close (D21); the office's message under D48 goes to the outfitter account's login, as row 8 names it (D15); the seven-day check reads the departure's start, as D46 says, and so does the payout condition.

### Calls made for the owner (provisional, veto welcome)
- The refusal words in row 9 for no record and for expiry, and in rule 15 for an activity edit: no source gives any, so they are drafted.
- D41's activity edit is scoped to outfitter accounts, as rule 15 is; GS4-8's answer did not say.
- D42's hold lasts "until the office names another guide", as RISK-001 R24 proposed; GS4-10's answer did not say how long.
- Q11 asks of lapsed insurance too, from Sam Rivera's note in `factory/runs/RUN-2026-12-21-14/sam-round-11.md` that the insurance lapse is asked "beside Q11".
- D34's clause goes into rule 4's last sentence, beside D6's, and not into rule 2, where RISK-001 R21 proposed it; either says the same.
- The four answers on money and telling after a leaving (G44 to G47) sit in one new rule 17, so no rule number moves.
- D49's week runs from the date on the office's told mark: the office marks a booking as told, with the date, each time it tells the traveller, so a mark older than the naming reads as not told of the new guide, and support tells that traveller and marks it; G55's and G56's answers did not say how the week's start is known.
- D49's week ends at the departure's start if that comes before the seventh day, as a weather cancellation's refund runs up to the start time; G56's answer did not say.
- Sam Rivera kept every call above: the first six in `factory/runs/RUN-2026-12-21-15/sam-review.md`, and the two on D49's week in `factory/runs/RUN-2026-12-21-15/sam-review-2.md`.

### Deferred, each with an owner
- Whether a hold refused at a close can be paid if its departure reopens within 48 hours (edges, rules 4 and 11): Sam Rivera, once the adviser's reading of the terms is in, by 2027-02-26. PRD-001 Q13, from G42.
- Whether a lapse found at the yearly check closes that guide's outfitter departures (safety, rule 15): Sam Rivera, with Q11's answer, by 2027-02-26. In PRD-001 Q11, from G40.
- Where an outfitter departure's payout goes, and what the payout run reads (money, rule 11): Sam Rivera with the engineering lead, by 2027-02-26. PRD-001 Q14, from G43 and G47.
- Whether the balance is held in the payment flow itself on a departure rule 11 closes (money, rule 17): Sam Rivera, once the finance lead says where the balance sits, by 2027-02-26. PRD-001 Q15, from G44.
- Carried without a question: PRD-001 Q1 to Q3 and Q6 to Q12, each with its owner and date; Q2 now also covers consumer law and the terms (D37, D47), and Q11 is now due by 2027-02-26 (D36).

### Assumptions now on the record
- Support can hold a balance, or refund it and charge it again, without a change to the payment flow, as the guide refunded a balance and charged it again in support ticket 48335 [A]. Tested by the finance lead's answer (Q15) and support's guidance before the pilot.
- The office can reach each booked traveller on a departure a leaving closed [A]. Tested at week six, when Sam Rivera asks each pilot office and support who was told and by whom (DEC-044); support knows whom the office reached from the told mark on its list (D44, G55).
- Booking records keep when an edit or a leaving closed each departure, so D34's count and D35's mark can be taken [A]. PRD-001 Q12 asks it.
- Two of session 2's assumptions are no longer on the record: a checkout under way at an edit's close is decided (D34), and a lapse after naming is asked in Q11 (D40).

### Changes made to the PRD
- [x] Before this session, from the risk rework: R11-26, R11-27 and R11-62 of `factory/runs/RUN-2026-12-21-14/drafts.md`, on Sam Rivera's yes in `sam-round-11.md` in that folder, applied to PRD-001 exactly as drafted, each before matched once (`factory/runs/RUN-2026-12-21-15/audit.md`, part 1). No label changed: 79 cited, 80 inferred and 11 assumed, 0.46.
- [x] S4-1 to S4-25 of `factory/runs/RUN-2026-12-21-15/drafts.md`: rules 4, 11 and 15, new rule 17, rows 8 and 9, Q2 and Q11 to Q15, D12, D13, D18, D21, D22 and D28, D34 to D48, Scope, Dependencies, Order 2 and 4, Goals, Risks, the change log and the evidence share. Applied on Sam Rivera's yes in `factory/runs/RUN-2026-12-21-15/sam-review.md`, with Sam Rivera's own words in S4-9, S4-19, S4-22 and S4-24, each before matched once (`factory/runs/RUN-2026-12-21-15/audit.md`, part 3).
- [x] Round 2, S4-55 to S4-106 of `factory/runs/RUN-2026-12-21-15/drafts.md`: G50 to G56 in rules 11, 15 and 17, Order 4, Q11, Dependencies, Risks, D6, D12, D18, D36, D38, D41 to D46 and D49 (new), Related, the change log and the evidence share. Applied on Sam Rivera's yes in `factory/runs/RUN-2026-12-21-15/sam-review-2.md`, with Sam Rivera's own words in S4-57 and S4-73.
- The evidence share after round 1 is 0.47: 96 cited, 97 inferred and 11 assumed. Counted on a copy with round 2 applied, it is 0.49: 102 cited, 97 inferred and 11 assumed.

### Sharpest remaining risk
The money after a leaving rests on two answers no file holds yet: where the balance sits (Q15) and where an outfitter departure's payout goes (Q14). If the balance sits outside client money, support's step under rule 17 is not enough, and a fare is taken for a trip with no guide. Confidence rule 17 holds as drafted: low (0.4), no higher than Q14, Q15 and DEC-043 (each 0.4); the finance lead's and engineering lead's answers by 2027-02-26 settle it.

### Confirmation
Sam Rivera, 2026-12-22, having read session 4 top to bottom on the real file, after round 2 of RUN-2026-12-21-15 and the three edits in `factory/runs/RUN-2026-12-21-15/sam-review-3.md`: "I've read session 4 as it now stands. G34 to G56 are recorded with my answers, and the ones that are mine are in my words. The eight calls are marked as kept, G42 waits for the terms as Q13, and Q14 and Q15 wait with their owners and dates. Rules 11, 15 and 17, Order 4, Q11 and D34 to D49 carry every answer in PRD-001. Every line is true to the files. I confirm it as a true record of the session, and that its answers are reflected in the PRD." [E: Sam Rivera, 2026-12-22]
That confirmation came before the sweep in RUN-2026-12-22-3, which found that the Sharpest remaining risk above claims too much for what settles it: DEC-043 is no higher than DEC-014 (0.4), which the finance lead's word under Q15 cannot raise, as Sam Rivera's change to RG-11 says, nor the engineering lead's under Q14, so their answers can lower rule 17's confidence, or raise it no higher than DEC-014 allows. [I]

## Session 5 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on four of the five breaks MOD-001 raised in RUN-2026-12-22-8 (R10, R11, R12 and R14) · Answered by: Sam Rivera, in writing · Branches: 5 walked, none open · Gap lenses: rules 2, 3, 4, 6, 11 and 14 and D50 to D53 walked over two passes: the first raised G61, the second added nothing
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-9/grill-transcript.md`. G57 to G60 were put to Sam Rivera as MOD-001's R10, R11, R12 and R14 in `factory/runs/RUN-2026-12-22-8/sam-round-1.md`, without DEC-002's lines beside them, and answered in `sam-review.md` there, part 2, with the figures and the floor of each; they are recorded here, not asked again, and the transcript shows each floor. Sam Rivera has since read DEC-002's lines word for word and confirmed each with its floor shown, and answered G61, in `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2. Each change, before and after: `factory/runs/RUN-2026-12-22-9/drafts.md`.
Not settled here: MOD-001 R13, which session 6 decides (D55), with Q13 as its check; MOD-001's walks and term rows that still name R10, R12 and R14 as undecided, and a switch's close and its checkout (D53, D54), which the model station walks again in full; criteria for D54, which go to prd-to-stories with D34's; and the re-cut of STORY-003, STORY-010 and STORY-019, which this session's sweeps pushed further past the story contract (STORY-003 at 9 criteria and 448 words, STORY-010 at 475 words, STORY-019 at 9 criteria and 488 words), and of STORY-009, already past it, which G57's sweep lengthens to 433 words; each goes to prd-to-stories after Sam Rivera's yes, untrimmed.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G57 | States and timing · rules 2 and 6, D20 · MOD-001 R10 | When an edit moves a departure clear of a busy time held from a feed that cannot be read, does its close lift at once, or stay until a read works? | B: stay closed until a read works, as rule 6 | B | taken | PRD-001 D50 |
| G58 | Knock-on effects · rule 14, row 9 · MOD-001 R11 | When two pilot guides' busy times close one departure that names both, whose counts does the one closure join, and does one guide's firm time mark it for the other? | A: each guide whose time closed it, with one shared mark | A | taken | PRD-001 D51 |
| G59 | Safety · rule 11, D41 · MOD-001 R12 | When a departure names guides A and B and A leaves, does naming B, already named, in A's place lift the close? | A: no, only a guide not already named lifts it | A | taken | PRD-001 D52 |
| G60 | States and timing · rule 3, row 3, DEC-002-C1 · MOD-001 R14 | When the office switches a departure from keep open to close while a held busy time overlaps it, does it close at once or at the next read? | A: at once, against the busy times already held, as D20 for an edit | A | taken | PRD-001 D53 |
| G61 | States and timing · rules 3 and 4, D34, D53 · lens walk | When a switch to close (D53) closes a departure while a traveller is in checkout, does the checkout complete, and does its booking join D28's count? | Yes, as at an edit's close (D34): it completes, its booking is a clash under rule 4, and it joins D28's count and Q12 | A | taken | PRD-001 D54 |

### Decisions reached
- States and timing, rules 2 and 6: when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works; this narrows D20 (PRD-001 D50; `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md`).
- Knock-on effects, rule 14: a closure made by two pilot guides' busy times joins the first count of each guide whose time closed it, with one mark, so one guide's firm time marks it for both; no rule line changes (PRD-001 D51; `decisions/DEC-049-two-guides-one-closure-each-count.md`).
- Safety, rule 11: naming a guide already on a departure in a leaver's place does not lift the close; the office names another guide, or cancels; no rule line changes (PRD-001 D52; `decisions/DEC-050-naming-a-guide-already-named-does-not-lift.md`).
- States and timing, rule 3: when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (PRD-001 D53; `decisions/DEC-051-switch-to-close-applies-at-once.md`).
- States and timing, rules 3 and 4: a checkout already started when the office's switch to close closes a departure completes, and its booking is a clash under rule 4; a switch's close joins D28's count and Q12; a seat held before it is refused as rule 4 already reads (PRD-001 D54; `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`).
- Settled from sources in the lens walk, with no question: a departure D50 keeps closed opens at the first read that works, if that read finds the busy time clear of it, by rules 2 and 6; the guide is already told of a broken feed (Scope, When a feed breaks), so D50 needs no new words; D51's one mark is the mark rule 14 already keeps (D31), so nothing new is stored, and rule 1 and Q2 stand; a departure D52 keeps closed stays on the office's list as closed for the leaving (rule 11), so the office sees why; a switch to close while a feed cannot be read closes against the busy times already held, as D53 says, and D50 does not reach it, since a switch lifts nothing.

### Calls made for the owner (provisional, veto welcome)
- D50's line joins rule 2's third sentence, beside D20's lift, and D53's joins rule 3's fourth, beside D25's choice, each with a semicolon, so no sentence number a story cites moves. Sam Rivera named rule 2 for D50; neither answer named a sentence.
- The story lines step 7's sweep adds beside the ones Sam Rivera named (STORY-010 AC8 and E15): STORY-010 AC7 lifts a close at once after an edit only while the feed can be read, and E23 is D53's own example; STORY-003 AC8 gains the same condition, and AC9 and E13 carry D50; STORY-013 AC5 and E13 carry D52; STORY-019 AC9 and E17 carry D51; and every story that quotes rule 2 or rule 3 whole quotes it again.
- DEC-051 is drafted at low (0.4), not the medium (0.5) Sam Rivera gave for R14, because it rests on DEC-003 (0.4), which gives the office the choice it switches, as DEC-028, its counterpart, does. Sam Rivera kept it at part 2 of `factory/runs/RUN-2026-12-22-9/sam-review.md`: "Low (0.4). DEC-051 rests on DEC-003, which gives the office the choice it switches, as DEC-028 does for keep open. My MD-19 figure capped R14 at DEC-023 and missed DEC-003." [E: Sam Rivera, 2026-12-22]

### Deferred, each with an owner
- Carried without a question: PRD-001 Q1 to Q3 and Q6 to Q15, each with its owner and date. MOD-001 R13 settles with Q13 (Sam Rivera, by 2027-02-26, once the adviser's reading of the terms is in), as Sam Rivera answered, and is not asked here.

### Assumptions now on the record
- A departure can name two guides, as row 9 of who may change it reads [A]. D51 and D52 guard that case. Tested by Q11's read of the two pilot outfitter accounts, by 2027-02-26, which lists every departure that already names a guide (D36).

### Changes made to the PRD
- [x] S5-5 of `factory/runs/RUN-2026-12-22-9/drafts.md`: rules 2 and 3, D50 to D53, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-9/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S5-18 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`, round 2: G61's lines in rule 4, Dependencies, Q12, D28, D53 and D54, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- The evidence share, recounted on the text as S5-18 leaves it, is 0.49: 112 cited, 105 inferred and 11 assumed, as PRD-001's change log line for D54 has it.

### Sharpest remaining risk
D51 and D52 guard departures that name two guides, and that a departure can name two rests on row 9's wording alone (RISK-001 R28). If it can, a group set for two guides runs on the office naming a second guide, which nothing in Waypoint checks against the group size. Confidence that D52 holds as drafted: low (0.4), no higher than DEC-041, DEC-014 and DEC-017 (each 0.4); Q11's read of the pilot outfitter accounts by 2027-02-26 shows whether any departure names two guides, and the offices' answers at week six could lower it, or raise it no higher than those decisions allow.

### Confirmation
Sam Rivera, 2026-12-22, having read session 5 top to bottom on the real file, after rounds 2 and 3 of RUN-2026-12-22-9 and the change to its share line in `factory/runs/RUN-2026-12-22-9/sam-review-3.md`: "I've read session 5 as it now stands, my change to its share line included. G57 to G61 are recorded with my answers, and D50 to D54 carry them in PRD-001 in the words I said yes to. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 6 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, on MOD-001 R13, the one break the model station cannot pass while it stays open · Answered by: Sam Rivera, in writing · Branches: 2 walked, none open · Gap lenses: rules 4 and 11 and D55 walked once; it raised nothing, and Sam Rivera raised G63 on reading it; rules 11 and 17 and D56 walked once after G63, raising nothing
Every turn, with the options, the floor it touches and the reasons: `factory/runs/RUN-2026-12-22-9/grill-transcript.md`, G62 and G63. It was put to Sam Rivera in round 2 of RUN-2026-12-22-9 (`factory/runs/RUN-2026-12-22-9/sam-round-2.md`), with DEC-002 criterion 4 word for word; session 5 did not ask it, as Sam Rivera wrote that R13 "should not get a second answer in session 5". Each change, before and after: `factory/runs/RUN-2026-12-22-9/drafts-2.md`, and for G63, put to Sam Rivera in round 3 (`factory/runs/RUN-2026-12-22-9/sam-round-3.md`), `factory/runs/RUN-2026-12-22-9/drafts-3.md`.
Not settled here: PRD-001 Q13, which stays open as D55's check; MOD-001 R13 and INV-4, which the model station walks again under D55, and rule 17's events and the told mark on a held seat, which it walks under D56; criteria for D55 and D56, which go to prd-to-stories.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G62 | Edges · rules 4 and 11, D21, Q13 · MOD-001 R13 | Decide R13 now, yes at low (0.4) with Q13's answer as its check, so the model station can pass, or keep it open until Q13? | A: decide yes now, at low (0.4), on Sam Rivera's lean, with Q13's answer as its check | A | taken | PRD-001 D55 |
| G63 | Edges · rules 11 and 17, D44, D49, D55 · raised by Sam Rivera | When a seat held before a leaving's close is paid for after another guide is named (D55), is that traveller told of the new guide before paying, and do they get D49's week to cancel? | A to both: at the naming the office tells each traveller whose hold still runs and marks the held seat; one who then pays gets D49's week, from being told or paying, whichever is later | A to both | taken | PRD-001 D56 |

### Decisions reached
- Edges, rules 4 and 11: a seat held before a close whose 48 hours have not run out when the departure opens again, or another guide is named, can be paid for, as a new booking on an open departure; decided now at low (0.4), with Q13's answer as its check (PRD-001 D55; `decisions/DEC-053-reopened-hold-can-be-paid.md`).
- Edges, rules 11 and 17: when the office names a guide after a leaving, it also tells each traveller whose hold still runs and marks the held seat as told; one who then pays for the seat keeps the mark and gets D49's week, from being told or paying, whichever is later (PRD-001 D56; `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`).
- Settled from sources in the lens walk, with no question: a hold paid after a reopen is a new booking on an open departure, so it is no clash, D55 stores nothing new, and the office's list under rule 11 shows a held seat as a clash only while its departure is closed. D56's told mark on a held seat is new stored data; rule 17 and Dependencies carry it, and the model station walks it.

### Calls made for the owner (provisional, veto welcome)
- D55's lines join rule 4's second sentence and rule 11's held-seat clause, each after D21's, with a semicolon, so no sentence number a story cites moves.
- D56's lines join rule 17's first sentence after D44's and its D49 sentence after D49's, each with a semicolon, so no sentence number a story cites moves.

### Deferred, each with an owner
- PRD-001 Q13 stays open as D55's check: Sam Rivera, once the adviser's reading of the terms is in (Q2), by 2027-02-26. A no reverses D55.

### Assumptions now on the record
- None new.

### Changes made to the PRD
- [x] S5-25 of `factory/runs/RUN-2026-12-22-9/drafts-2.md`: rules 4 and 11, Q13, D55, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S5-32 of `factory/runs/RUN-2026-12-22-9/drafts-3.md`, round 3: rule 17, Dependencies, D56, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-9/sam-review-3.md`, as an amend-approved-artifact, so PRD-001 stays approved.

### Sharpest remaining risk
If Waypoint's terms end a hold when its departure closes, D55 is wrong, and the lines in rules 4 and 11 and any criterion written for it are reversed. Q13 is due 2027-02-26, before any pilot, so no traveller pays under D55 before the check. Confidence that D55 holds: low (0.4), no higher than Q13 (0.4) or DEC-024 (0.4).

### Confirmation
Sam Rivera, 2026-12-22, having read session 6 top to bottom on the real file, after round 3 of RUN-2026-12-22-9 and the two changes in `factory/runs/RUN-2026-12-22-9/sam-review-3.md`: "I've read session 6 as it now stands, my two changes included. G62 and G63 are recorded with my answers, A and A to both, and D55 and D56 carry them in PRD-001 in the words I said yes to. Q13 stays open as D55's check. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 7 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the two breaks MOD-001 raised in RUN-2026-12-22-13 (R15 and R16) · Answered by: Sam Rivera, in writing · Branches: 3 walked, none open · Gap lenses: rule 14, D26, D30, D31, D33, D50, D51, D53, D57 and D58 walked over two passes: the first raised G66, the second added nothing
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-15/grill-transcript.md`. G64 and G65 were put to Sam Rivera as MOD-001's R15 and R16 in `factory/runs/RUN-2026-12-22-13/sam-round-1.md`, part 2, and answered in `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2, with DEC-002 criterion 4 word for word and the figures of each; they are recorded here, not asked again. G66 was put to Sam Rivera in `factory/runs/RUN-2026-12-22-15/sam-round-1.md` and answered in `factory/runs/RUN-2026-12-22-15/sam-review.md`, part 1. Each change, before and after: `factory/runs/RUN-2026-12-22-15/drafts.md`.
Not settled here: MOD-001's walk of INV-10 at steps 20 and 21, its rows, its identity and the Result line, which still name R15 and R16 as undecided and which the model station walks again under D57 and D58; and STORY-019's re-cut, which goes to prd-to-stories.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G64 | Words and measure · rule 14, D33, D50 · MOD-001 R15 | When D50 keeps a departure closed after an edit moves it clear of a busy time held from a feed that cannot be read, and the first read that works opens it while that busy time is still in the feed, how does the closure end in rule 14's counts? | A: as an edit's lift (D33): it ends uncounted and its mark goes | A | taken | PRD-001 D57 |
| G65 | Words and measure · rule 14, D26, D53 · MOD-001 R16 | When the office switches a departure from keep open to close while a held tentative time overlaps it (D53), does that close start a closure in the pilot guide's counts? | A: yes, as rule 14's first sentence reads | A | taken | PRD-001 D58 |
| G66 | Words and measure · rule 14, D31, D50, D57 · lens walk | When an edit moves a departure clear of a tentative time held from a feed that cannot be read, and the time goes or is marked free before a read works, does the closure end at that read as an edit's lift, uncounted, or as a read's end, counted unless marked? | A: as an edit's lift, uncounted, as D57 | A | taken | PRD-001 D57 |

### Decisions reached
- Words and measure, rule 14: when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free (G66), the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D57; `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`).
- Words and measure, rule 14: the office's switch from keep open to close over a held busy time starts a closure in rule 14's counts, as any close of an open departure with a busy time over it does (PRD-001 D58; `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`).
- Settled from sources in the lens walk, with no question: a switch to close on a departure closed by hand starts no closure, as it is not open to new bookings; a switch while the feed cannot be read closes against the busy times already held and is counted, and the closure ends only at a read that works (rule 6); a switch back to keep open does not reopen the departure while the feed reads busy (rule 3, D25), so the closure goes on; on a departure that names two pilot guides, the closure joins each one's first count, with one mark (D51); a time that moves back over the departure by D57's read keeps it closed, and the closure goes on (D30); neither answer stores anything new, so rule 1, Scope and Q2 stand.

### Calls made for the owner (provisional, veto welcome)
- D57's line joins rule 14's fourth sentence after D33's, with a semicolon, and D58's its first sentence after "overlaps it", with a comma; the two tester lines join its last sentence; so no sentence number a story cites moves. Neither answer named a place.
- D57 and D58 are root decisions, with files, though D33, whose case D57 widens, is not one: each answer touches DEC-002 criterion 4, the hard floor, as Sam Rivera's answer shows it, and reads rule 14's counts, the measure the tentative row reads, as D51 (DEC-049) does. D33 stays as it is.
- The story lines step 7's sweep adds: STORY-019 AC1 and AC4, E18 to E20, with the Edges line, Out of scope, Constraints, Links, Must hold and First tests. It keeps nine criteria and stays listed for prd-to-stories' re-cut.

### Deferred, each with an owner
- Carried without a question: PRD-001 Q1, Q2, Q3 and Q6 to Q15, each with its owner and date.

### Assumptions now on the record
- None new.

### Changes made to the PRD
- [x] S7-1 of `factory/runs/RUN-2026-12-22-15/drafts.md`: rule 14, the Goals note on the tentative row, D57 and D58, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-15/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S7-7 of `factory/runs/RUN-2026-12-22-15/drafts.md`, G66: rule 14 and D57, the change log and the evidence share. Applied on Sam Rivera's A and yes to the exact lines in `factory/runs/RUN-2026-12-22-15/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.

### Sharpest remaining risk
D58 puts closures the office's switch made into the first count. If offices switch often over tentative times that come to nothing, the week-six share reads high against D7's one in ten, and rule 2 is looked at again for closures the office chose. Confidence that D58 holds: low (0.4), no higher than DEC-051 (0.4); the week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows.

### Confirmation
Sam Rivera, 2026-12-22, having read session 7 top to bottom on the real file, after round 2 of RUN-2026-12-22-15 and the changes in `factory/runs/RUN-2026-12-22-15/sam-review-2.md`: "I've read session 7 as it now stands, my changes included. G64 and G65 are recorded with my answers from RUN-2026-12-22-13, A and A, and G66 with my answer, A. D57 and D58 carry them in PRD-001 in the words I said yes to, and DEC-055 and DEC-056 hold them at draft until their grade. MOD-001's walk of INV-10 and STORY-019's re-cut stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 8 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the break MOD-001 raised in RUN-2026-12-22-21 (R17) · Answered by: Sam Rivera, in writing · Branches: 4 walked, none open · Gap lenses: rule 14, D30, D31, D33, D50, D51, D57 and D58 walked over two passes: the first raised G68, the second added nothing; rule 17, D43, D46 and D48 walked over G69 and G70 in one pass, which settled four cases from sources, and a second that added nothing
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-23/grill-transcript.md`. G67 was put to Sam Rivera as MOD-001's R17 in `factory/runs/RUN-2026-12-22-21/sam-round-3.md`, question 6, and answered in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2, with DEC-002 criterion 4 word for word and the figure; it is recorded here, not asked again. G68 is put to Sam Rivera in `factory/runs/RUN-2026-12-22-23/sam-round-1.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-23/drafts.md`, with S8-9's in `factory/runs/RUN-2026-12-22-23/sam-round-2.md`, round 2's others in `factory/runs/RUN-2026-12-22-23/drafts-2.md`, round 3's in `factory/runs/RUN-2026-12-22-23/drafts-3.md`, S8-21 and S8-22 in `factory/runs/RUN-2026-12-22-26/drafts-2.md`, and S8-23 and S8-24 in `factory/runs/RUN-2026-12-22-23/drafts-4.md`. G69 and G70 were put to Sam Rivera by prd-to-stories as STORY-024 OQ1 and STORY-018 OQ2 in `factory/runs/RUN-2026-12-22-22/sam-round-1.md`, R1-5 and R1-6, and answered in `factory/runs/RUN-2026-12-22-22/sam-review.md`; they are recorded here, not asked again.
Not settled here: MOD-001's walk of INV-10 at step 25, its rows, its identity, its header, its Baseline and the Result line, which the model station walks again under D57 as amended; the story lines, which go to prd-to-stories: STORY-020 AC3, E5, E6 and its Edges line, a new example for G67's case, and the rule 14 quote in STORY-019 and STORY-020; DEC-055's re-grade; and what G69 and G70 hand on, as `factory/runs/RUN-2026-12-22-23/sam-review-2.md` names it: the model station's read of D59, STORY-018 and STORY-024 citing PRD-001 D48, D59 and DEC-057 in place of the run file, and DEC-057's grade.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G67 | Words and measure · rule 14, D33, D50, D57 · MOD-001 R17 | When an edit moves a departure clear of a busy time held from a feed that cannot be read, a later edit moves it back over that time before any read works, and the first read that works finds the time gone from the feed or shown free, does the closure end as an edit's lift, uncounted, as D57's words read, or as a read's end, counted if it was never marked? | A: a read's end, counted, as step 22; D57, rule 14's line on it and DEC-055 gain a condition | A | taken | PRD-001 D57 |
| G68 | Words and measure · rule 14, D57 · lens walk | Rule 14's tester lines give a figure for each case D57 and D58 decide. Does its last tester line gain the case G67 counts, so a tester can check it? | A: yes, a clause after D57's tester line | A | taken | PRD-001 D57 |
| G69 | Who and where · rule 17, D43, D46, Dependencies · STORY-024 OQ1 | STORY-024 OQ1, your call by 2027-02-26: is support's alert built in Waypoint, or is it support's own process? | none: an owner call | A: Waypoint raises both alerts | owner call | PRD-001 D59 |
| G70 | Words and measure · rule 11, row 8, D48 · STORY-018 OQ2 | STORY-018 OQ2, your call by 2027-02-26: the words of the office's message when a guide records their own leaving. | none: an owner call | the words, in D48 | owner call | PRD-001 D48 |

### Decisions reached
- Words and measure, rule 14: D57 ends a closure as an edit's lift at the first read that works only while the departure is still clear of that time; if a later edit has moved the departure back over that time by that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked (PRD-001 D57; `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`, amended).
- Words and measure, rule 14: its last tester line gains the case G67 counts: a tester who moves a departure back over the time before a read works, and deletes the time, finds the second count up by one at the first read that works (G68, PRD-001 D57).
- Who and where, rule 17, D43 and D46: when rule 11 closes a departure and no guide is named, Waypoint raises both of support's alerts, three working days before a balance date and seven days before the start, and support's guidance covers what support does with each (G69, PRD-001 D59; `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`).
- Words and measure, rule 11 and D48: the office's message when a guide records their own leaving takes Sam Rivera's words, set out in D48 (G70, PRD-001 D48).
- Settled from sources in the lens walk, with no question: a time gone from the feed or shown free before the first read that works, with the departure still clear of it, ends the closure at that read as an edit's lift, uncounted (G66, MOD-001 step 23), as before; a departure moved back over a time still in the feed at that read stays closed and the closure goes on (step 22, D30), as before; a departure moved clear, back and clear again before that read is judged at that read as the last edit left it (rule 2, D50), so D57 ends the closure uncounted; a departure moved clear of one held busy time but onto another stays closed by that one (rule 2 lifts only the close of a time it no longer overlaps), so no read opens it and the closure goes on, to end as rule 14 reads; a time shown free, not gone, with the departure back over it ends the closure as G67's does; on a departure naming two pilot guides the closure joins each one's counts, with one mark (D51), and a switch's closure (D58) ends as any other; the condition reads only the departure's span and the busy time already held, so nothing new is stored, and rule 1, Scope, Q2 and DEC-002 criterion 4 stand; the Goals note on the tentative row and RISK-001's R17 control name closures an edit ends, which the condition leaves as they were.
- Settled from sources in the lens walk over G69 and G70, with no question: when a guide is named before an alert falls due, neither alert goes, as rule 17's steps run only while no guide is named (rule 17, PRD-001 D59); the alert goes to support, and what support does with it stays in support's guidance during the pilot (rule 17, PRD-001 D45, D49); the office's message shows only what the office already sees on its list, so DEC-002 criterion 4 stands (rule 17, PRD-001 D48); RISK-001 names no one who raises support's alerts, and its header's range of decisions moves to D59 (S8-13).

### Calls made for the owner (provisional, veto welcome)
- The condition goes into rule 14's D57 line and D57 after the time's three states, "still in the feed and clear of the departure, or gone from the feed or shown free", so it holds for each, and into the tester line after "when that read opens it". Sam Rivera's answer named the lines, not the place.
- The story lines that hold D57's words, STORY-020 AC3, E5, E6 and its Edges line, and the rule 14 quote in STORY-019 and STORY-020, are left to prd-to-stories, with a new example for G67's case, and not drafted here. The re-cut in RUN-2026-12-22-22 moved them from STORY-019 AC4, E19 and E20.
- G69 is a root decision, as it sets who raises the alerts that hold a balance and warn of a departure with no guide, so it gets D59 and DEC-057; G70's words go into D48, not a file of their own, as D48 records that it is not a root decision. Sam Rivera's answers named neither place.
- The Dependencies line keeps its heading and says what support does with each alert Waypoint raises. Sam Rivera read no conflict and asked for no PRD change; the line's words list the alert as a dependency, which G69 makes Waypoint's, and the re-cut read the two as a conflict, so the fix was put to Sam Rivera as S8-11.

### Deferred, each with an owner
- Carried without a question: PRD-001 Q1, Q2, Q3 and Q6 to Q15, each with its owner and date.

### Assumptions now on the record
- None new.

### Changes made to the PRD
- [x] S8-1 of `factory/runs/RUN-2026-12-22-23/drafts.md`: rule 14, D57, Related, the change log and the evidence share. Applied on Sam Rivera's yes, with D57's heading, Why and Turned down and the change log line on Sam Rivera's change to S8-1, applied in Sam Rivera's words, in `factory/runs/RUN-2026-12-22-23/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S8-7 of `factory/runs/RUN-2026-12-22-23/drafts.md`, G68: rule 14's tester line, the change log and the evidence share. Applied on Sam Rivera's A and yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S8-11 of `factory/runs/RUN-2026-12-22-23/drafts-2.md`, G69: D59, the Dependencies line, Related, `links`, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S8-12 of `factory/runs/RUN-2026-12-22-23/drafts-2.md`, G70: D48's words, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S8-15 of `factory/runs/RUN-2026-12-22-23/drafts-3.md`, G68: D57's Who and when, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review-4.md`, as an amend-approved-artifact, so PRD-001 stays approved.

### Sharpest remaining risk
D57 now turns on where the departure sits at the first read that works after a broken feed, and the counts keep no times, so the week-six share cannot show which closures ended as a lift and which as a read's end. If edits during broken feeds are common, the share can read high or low by that alone. Confidence that D57 holds as amended: medium (0.5), no higher than DEC-055 (0.5), DEC-048 (0.5), DEC-032 (0.5) or DEC-023 (0.5); the week-six ask of the pilot guides who edited a departure while a feed was broken would lower it, or raise it no higher than those allow.

### Confirmation
Sam Rivera, 2026-12-22, having read session 8 top to bottom on the real file: "I've read session 8 as it now stands, both rounds and my changes included. G67 is recorded with my answer from RUN-2026-12-22-21, A, and G68 with my answer, A. G69 and G70 are recorded with my answers on STORY-024 and STORY-018: Waypoint raises both of support's alerts, and the office's message takes my words. D57, rule 14's lines, D59 and D48 carry them in PRD-001 in the words I said yes to. DEC-055 holds D57 as amended until its re-grade, and DEC-057 holds D59 at draft until its grade. MOD-001's walk and the story lines were left to their own stations, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
Sam Rivera, 2026-12-22, after round 3 of RUN-2026-12-22-23, having read session 8 top to bottom on the real file again: "I've read session 8 again as it now stands, round 3 and S8-22 included. G68 is now in D57 with my answer, and its row and its line under Decisions reached name D57. G69 and G70 read owner call, as they were my own calls. The header and Decisions reached carry both lens walks, and Not settled names what G69 and G70 hand on. The Changes lines name S8-15 with the others. DEC-055's table holds G67's own options, and DEC-057 rests on files a grader may read. Both stay at graded none until their grades. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
Sam Rivera, 2026-12-22, after S8-23, having read session 8 top to bottom on the real file again: "I've read session 8 again as it now stands, S8-23 included. The header now names every file session 8's changes are drafted in: S8-9 in sam-round-2.md, rounds 1 to 3 in their drafts files, S8-21 and S8-22 in RUN-2026-12-22-26's drafts-2.md, and S8-23 and S8-24 in drafts-4.md. G67 to G70 stand with my answers, and D57, rule 14's lines, D59 and D48 carry them in PRD-001 in the words I said yes to. DEC-055 and DEC-057 stay at graded none until their grades, and MOD-001's walk and the story lines stay with their own stations, as Not settled says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 9 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the nine places the story source checks in RUN-2026-12-22-22 found where PRD-001's own lines give opposite results · Answered by: Sam Rivera, in writing · Branches: 7 walked, 5 asked, 2 settled from earlier calls, none open · Gap lenses: rules 2 to 6, 10, 11, 13 and 17, D5, D21, D25, D46, D55 and D59 walked over two passes: the first settled eight cases from sources, the second added nothing
Every turn, with each conflict word for word, each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-26/grill-transcript.md`. The conflicts are quoted from the source checks of STORY-006, STORY-007, STORY-009, STORY-013, STORY-014, STORY-015, STORY-021, STORY-023 and STORY-024 in `factory/runs/RUN-2026-12-22-22/source-check/`. G71 to G75 were put to Sam Rivera in `factory/runs/RUN-2026-12-22-26/sam-round-1.md` and answered in `factory/runs/RUN-2026-12-22-26/sam-review.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-26/drafts.md`, with round 2's in `factory/runs/RUN-2026-12-22-26/drafts-2.md` and round 3's in `factory/runs/RUN-2026-12-22-26/drafts-3.md`. G71 was put to Sam Rivera again in round 3, with DEC-002-C1 word for word, in `factory/runs/RUN-2026-12-22-26/sam-round-3.md`, and answered in `factory/runs/RUN-2026-12-22-26/sam-review-4.md`.
Not settled here: Q16, today's behaviour for a seat held before a close by hand; DEC-006's and DEC-028's re-grades; MOD-001's walk of rules 3, 5, 10, 11 and 17 under D5 as narrowed, D25 as widened, D55 and D46 as rules 11 and 17 now read, D60, and D61, whose told mark now holds a time, which the model station walks; and the story lines that quote the changed lines, which go to prd-to-stories.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G71 | States and timing · rules 2, 3, 5 and 6, row 3, D25 · STORY-006, STORY-007, STORY-021 | When the office sets "keep open" while a busy time holds an outfitter departure closed, which busy times keep it closed after that, and which does the choice cover? | The busy times that held it then keep it closed, a broken feed included; every other busy time is judged as the office chose | A | taken | PRD-001 D25 widened; `decisions/DEC-028-keep-open-kept-and-office-told.md` amended |
| G72 | States and timing · rule 10, Scope (Connect a feed), D5 · STORY-009 | On an outfitter account, can Waypoint check a new link before the office has seen its list, so a link that cannot be read is refused at once? | Checking a link as it is connected keeps nothing and closes nothing, so it is not a read | A | taken | PRD-001 D5 narrowed; `decisions/DEC-006-no-read-before-office-list.md` amended |
| G73 | Words and measure · rule 5, rule 13, rows 4 and 10 · STORY-014 | On an outfitter departure closed both by hand and by a busy time still in the feed, what do the guide whose calendar holds the time and the office see? | Rule 5's words, then a line saying the hand close keeps it closed until the office reopens it | A | taken | PRD-001 D60 (new, not a root decision) |
| G74 | Edges · rule 4, Scope (Travellers see seats, not sync), D21 · STORY-015 | A seat held before a busy close cannot be paid for (D21). What if today's hand close lets a held seat be paid for? | D21 holds for a busy close; today's hand close is asked of the engineering lead as Q16 | A | taken | PRD-001 D21, Q16 (new) |
| G75 | States and timing · rule 17, D44, D49, D56 · STORY-023 | A told mark holds only the date. When a traveller is told and a guide is named on the same day, how does support know which came first? | The mark holds date and time; the week still counts by date | A | taken | PRD-001 D61 (new, not a root decision) |

### Decisions reached
- States and timing, rules 3, 5 and 6: a keep open set while a busy time holds an outfitter departure closed covers every busy time but those that held it then, which keep it closed while the feed still reads busy, a feed that cannot be read included; a read that brings another busy time, or an edit that moves the departure over one, is judged as the office chose (G71, PRD-001 D25; `decisions/DEC-028-keep-open-kept-and-office-told.md`, amended). In round 3, after the grade in RUN-2026-12-22-28, DEC-002-C1 was put to Sam Rivera word for word beside G71, and the answer stands, in `factory/runs/RUN-2026-12-22-26/sam-review-4.md`: "A stands. C1 gives the office the choice, departure by departure, of whether a busy time closes it, and A keeps that choice for every busy time after the office chose. The times that held the departure when the office chose stay outside it, as rule 5 and D25 already had it, and the office is told so when it chooses, so it chooses knowing. That keeps a time the guide has marked busy from being sold under the office's choice. A reads only busy and free times and changes no booking or payment step, so criterion 4 stands." [E: Sam Rivera, 2026-12-22]
- States and timing, rule 10: checking a link as it is connected, which keeps nothing and closes nothing, is not a read, so an outfitter's link that cannot be read is refused at once (G72, PRD-001 D5; `decisions/DEC-006-no-read-before-office-list.md`, amended).
- Words and measure, rule 5: on an outfitter departure also closed by hand, the guide whose calendar holds the time and the office each see a line after rule 5's words saying the hand close keeps it closed after that read until the office reopens it (G73, PRD-001 D60).
- Edges, rule 4: paying for a seat held before a busy close is refused as D21 has it, whatever today's behaviour is for a hand close, which the engineering lead states as Q16; if it lets that seat be paid for, Sam Rivera decides then whether the difference stands (G74, PRD-001 D21, Q16).
- States and timing, rule 17: each told mark holds the date and time of the telling, and the naming keeps its time, so support reads a mark older than the naming by its time; the week to cancel still counts from the mark's date (G75, PRD-001 D61).
- Settled by earlier calls, with no question: a seat held before a leaving's close is payable when the departure opens again, after another guide is named, as D55 reads, so rule 11 follows it (STORY-013); the seven-day step runs on any departure still closed under rule 11, with bookings or not, as G47 and D46 read, so rule 17 follows it (STORY-024).
- Settled from sources in the lens walk, with no question: a keep open set on a departure no busy time holds applies from the next busy time, as rule 3 already reads; when one of two busy times that held a kept-open departure goes, the other still holds it under rule 5 until it goes too, as rule 14 reads; the office's switch back to close closes against the busy times already held (D53), as session 7 settled, so G71 changes nothing there; a link that passes the check but whose first read after the office looks fails is handled as any failed read (rule 6); a named guide's own busy time keeps a leaver's departure closed, a hold runs out while it is closed, as D55 leaves it, and the traveller is told as rule 17 sets; a departure with held seats and no bookings gets the seven-day step, and the balance alert does not arise without a balance; a company feed (DEC-020 call 35) and another guide (call 20) keep row 10's words, and only the guide whose calendar holds the time gets G73's line; the office sets a told mark's time when it marks, and support reads it, so no new role.

### Calls made for the owner (provisional, veto welcome)
- The conflicts in STORY-006, STORY-007 and STORY-021 are one question, G71, since each turns on which busy times a keep open covers.
- G71 leaves rule 5's text as it is and says in rule 3 which busy times hold under it, so the stories that quote rule 5 keep their quote.
- G73's two lines were drafted words; Sam Rivera kept them ("A, with the two lines as drafted.", `factory/runs/RUN-2026-12-22-26/sam-review.md`), so they stand in D60 as drafted.
- D60 and D61 are not root decisions; G74 opens Q16 rather than settling today's behaviour, which no file states.

### Deferred, each with an owner
- Q16, today's behaviour for a seat held before a close by hand: Sam Rivera, through the engineering lead, by 2027-02-26.
- Carried without a question: PRD-001 Q1, Q2, Q3 and Q6 to Q15, each with its owner and date.

### Assumptions now on the record
- D21's assumption on a hold on a departure closed by hand now has a question, an owner and a date in Q16.

### Changes made to the PRD
- [x] S9-1, S9-2, S9-3, S9-6, S9-8, S9-9 and S9-10 of `factory/runs/RUN-2026-12-22-26/drafts.md`, and S9-11 of `factory/runs/RUN-2026-12-22-26/drafts-2.md`: rules 3, 5, 10, 11 and 17, Scope, row 3, D5, D21, D25, D60, D61, Q16, Related, the change log and the evidence share. Applied on Sam Rivera's answers and yes, with D25's heading in S9-3 and Q16's row in S9-9 on Sam Rivera's changes, applied in Sam Rivera's words, in `factory/runs/RUN-2026-12-22-26/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved. S9-11, redrafted in round 2 to 124 cited, was applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-26/sam-review-2.md`.
- [x] S9-19 of `factory/runs/RUN-2026-12-22-26/drafts-3.md`, after the grade in RUN-2026-12-22-28: D21's Status, D5's and D25's Turned down, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-26/sam-review-4.md`, as an amend-approved-artifact, so PRD-001 stays approved.

### Sharpest remaining risk
G71 lets a departure the office keeps open open again while a busy time sits over it in another feed, so an office that sets keep open on a departure that is not shared gives up the read's protection on it from the next busy time, and the pilot's double-booking record would show it only after a sale. Confidence that D25 holds as widened: low (0.4), no higher than DEC-028 (0.4) or DEC-003 (0.4); the week-six ask of each pilot office in DEC-028's check date would lower it, or raise it no higher than those allow.

### Confirmation
Sam Rivera, 2026-12-22, having read session 9 top to bottom on the real file: "I've read session 9 as it now stands, both rounds and my changes included. G71 to G75 are recorded with my answers, A each. D25, D5, D60, D21 with Q16, and D61 carry them in PRD-001 in the words I said yes to, with my changes to D25's heading and Q16's row. Rules 11 and 17 now follow D55 and D46, as I agreed. DEC-006 and DEC-028 hold their amended calls at graded none until their re-grades. Q16, MOD-001's walk and the story lines stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
Sam Rivera, 2026-12-22, after round 3 of RUN-2026-12-22-26, having read session 9 top to bottom on the real file again: "I've read session 9 again as it now stands, round 3 included. G71's turn in the transcript shows DEC-002-C1 word for word, and my answer that A stands is recorded there and in the decisions reached, as I wrote it. G73's lines read as kept, in D60. D21 carries open: Q16, and D5 and D25 name the options G72 and G71 turned down, in the lines I said yes to, and the changes made name them. DEC-006 and DEC-028 hold G72's and G71's options as their own rows, at graded none until their re-grades. The header names round 2's and round 3's drafts and where G71 was put again. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 10 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the two places the second source check in RUN-2026-12-22-22 found where PRD-001's own lines give opposite results · Answered by: Sam Rivera, in writing · Branches: 2 walked, 2 asked, none open · Gap lenses: rules 2, 11, 15 and 17, D20, D40, D41, D56 and Q11 walked over two passes: the first settled the cases listed under Decisions reached from sources, the second added nothing
Every turn, with each conflict word for word, each question's options, the floors it touches word for word and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-30/grill-transcript.md`. The conflicts are quoted from the second source checks of STORY-022 and STORY-023 in `factory/runs/RUN-2026-12-22-22/source-check/second/`. G76 and G77 were put to Sam Rivera in `factory/runs/RUN-2026-12-22-30/sam-round-1.md` and answered in `factory/runs/RUN-2026-12-22-30/sam-review-1.md`; the lines G76's adapted answer needs were put in `factory/runs/RUN-2026-12-22-30/sam-round-2.md` and answered in `factory/runs/RUN-2026-12-22-30/sam-review-2.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-30/drafts.md` and `factory/runs/RUN-2026-12-22-30/drafts-2.md`. Round 3, `factory/runs/RUN-2026-12-22-30/sam-round-3.md` and `factory/runs/RUN-2026-12-22-30/drafts-3.md`, answered in `factory/runs/RUN-2026-12-22-30/sam-review-4.md`, repoints the story rows DEC-051, DEC-055 and DEC-056 name, after the story re-cut settled; it asks no question. Round 4, `factory/runs/RUN-2026-12-22-30/sam-round-4.md` and `factory/runs/RUN-2026-12-22-30/drafts-4.md`, answered in `factory/runs/RUN-2026-12-22-30/sam-review-5.md`, adds Sam Rivera's sentence to D53 on where the stories carry its line. Round 5, `factory/runs/RUN-2026-12-22-30/sam-round-5.md` and `factory/runs/RUN-2026-12-22-30/drafts-5.md`, answered in `factory/runs/RUN-2026-12-22-30/sam-review-6.md`, reworks the six findings of the grade in `factory/runs/RUN-2026-12-22-31/grader.md`: a line after the first confirmation, the Not settled line, G76's row of who may change it, with D41's, and Risks (Safety), Related, DEC-040's Context and DEC-051's change log line, with a fresh confirmation.
Not settled here: Q11, whether the sign-up records hold expiry, on which rule 15's check runs; the re-grade of any decision file this session amends; MOD-001's walk of rules 15 and 17 as session 10 leaves them, which the model station walks; and the story lines that quote the changed lines, which go to prd-to-stories. The story pointers in DEC-051, DEC-055 and DEC-056 no longer wait: round 3 repointed them.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G76 | Safety · rules 2 and 15, D20, D40, D41 · STORY-022 | After the office names a guide, it can still edit the departure's date, start time or length (D20), and only an activity edit is refused (D41). If an edit carries the departure past the named guide's award expiry, what happens? | Rule 15's expiry check runs again on a date, start time or length edit, and refuses one past the expiry | A, adapted: the check reads a named guide who has not left the account | adapted | PRD-001 D40 (DEC-040 amended) |
| G77 | Edges · rules 11 and 17, D56 · STORY-023 | Rule 17 sets the telling and marking of held seats at a naming inside a sentence that starts "When rule 11 closes a departure that has bookings". D56 and DEC-054 have no bookings condition. On a departure with held seats and no bookings, does the office tell those travellers and mark their seats at the naming? | Yes, as D56 reads: on any departure rule 11 closed, with bookings or not | A | taken | PRD-001 D56 |

### Decisions reached
- Safety, rule 15: an edit to the date, start time or length of a departure that names a guide is refused when it would end the departure after that guide's award expires, and the departure stays as it was; a departure rule 11 closed still names the guide who left (D12), whose award does not hold an edit, and the guide named in the leaver's place is checked at that naming, against the departure as it then stands (G76, PRD-001 D40; `decisions/DEC-040-award-scope-and-expiry.md`, amended).
- Edges, rule 17: at a naming, the office tells each traveller whose seat was held before the close and whose hold still runs, and marks the seat as told, on any departure rule 11 closed, with bookings or not (G77, PRD-001 D56).
- Settled from sources in the lens walk for G76, with no question: an edit that leaves the departure ending on or before the expiry is saved, and overlap is judged again at once (D20); an edit that moves the departure earlier is saved; an office that names another guide whose award covers the new end can then make the edit; where the records hold no expiry, the check does not run, as rule 15 reads (open: Q11); a refused edit changes nothing, so no overlap is judged again.
- Settled from sources in the lens walk for G77, with no question: on a departure with held seats only, rule 11's list already orders those seats, and its reminder covers it; the balance alert does not arise without a balance; a hold that has run out by the naming is not told, as D56 reads "whose hold still runs"; the seven-day step already runs with bookings or not (session 9).

### Calls made for the owner (provisional, veto welcome)
- G76's refusal line was drafted words; Sam Rivera kept them, and changed only which named guide the check reads (`factory/runs/RUN-2026-12-22-30/sam-review-1.md`), so the line stands in rule 15 as drafted. G76 widens D40, a root decision, so DEC-040 is amended and gets a new track-record row.
- G77 brings rule 17 into line with D56, so no decision file changes.

### Deferred, each with an owner
- Carried without a question: PRD-001 Q1, Q2, Q3 and Q6 to Q16, each with its owner and date.

### Assumptions now on the record
- None new.

### Changes made to the PRD
- [x] G76: S10-2 of `factory/runs/RUN-2026-12-22-30/drafts.md`: rule 15, D40 and the change log. Applied on Sam Rivera's answer and yes, with rule 15's edit check and its change log line on Sam Rivera's change to S10-2, applied in Sam Rivera's words, in `factory/runs/RUN-2026-12-22-30/sam-review-1.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] G77: S10-5 of `factory/runs/RUN-2026-12-22-30/drafts.md`: rule 17, D56 and the change log. Applied on Sam Rivera's answer and yes to the exact lines in `factory/runs/RUN-2026-12-22-30/sam-review-1.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] G76, round 2: S10-16 of `factory/runs/RUN-2026-12-22-30/drafts-2.md`: rule 15's tester lines, D40 and the change log, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-2.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S10-14 of `factory/runs/RUN-2026-12-22-30/drafts.md`: the evidence share and its change log line, on Sam Rivera's yes.
- [x] S10-23 of `factory/runs/RUN-2026-12-22-30/drafts-4.md`: D53's Who and when, `sources`, the evidence share and the change log, in Sam Rivera's words from `factory/runs/RUN-2026-12-22-30/sam-review-4.md`, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-5.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S10-27 of `factory/runs/RUN-2026-12-22-30/drafts-5.md`: who may change it gains a last row for an edit to an outfitter departure's date, start time or length, with G76's refusal words, and one for an edit to an outfitter trip's activity, with D41's, and Risks (Safety) names the edit check, with a change log line, on Sam Rivera's yes, with the D41 row on Sam Rivera's change to S10-27, applied in Sam Rivera's words, in `factory/runs/RUN-2026-12-22-30/sam-review-6.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S10-28 of `factory/runs/RUN-2026-12-22-30/drafts-5.md`: Related names DEC-040 as waiting for its re-grade, the evidence share and the change log, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-6.md`, as an amend-approved-artifact, so PRD-001 stays approved.

### Sharpest remaining risk
G76's answer works only if the sign-up records hold each award's expiry, which no file says yet (Q11), so until Q11 is answered an edit can still carry a departure past a lapse no record shows. Confidence that D40 holds as session 10 leaves it: low (0.4), no higher than DEC-040 (0.4) or Q11 (0.4); Q11's answer by 2027-02-26 would lower it, or raise it no higher than those allow.

### Confirmation
Sam Rivera, 2026-12-22, having read session 10 top to bottom on the real file: "I've read session 10 as it now stands, both rounds included. G76 is recorded with my answer, A with one change, so the check reads the award of a named guide who has not left the account, and G77 with my answer, A. Rule 15, D40 and R27's control carry G76 in the words I said yes to, with the tester line for a departure rule 11 closed, and rule 17 and D56 carry G77. DEC-040 holds G76's options and my adapted answer as its own row, at graded none until its re-grade, and its new track-record row stands beside the old one. The transcript's lens line now says what rule 11 and D12 say. Q11, MOD-001's walk and the story lines stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
Rounds 3 and 4 came after this confirmation. Round 3, S10-19 to S10-22, repointed the story rows DEC-051, DEC-055 and DEC-056 name and added round 3 to the header above, on Sam Rivera's answers in `factory/runs/RUN-2026-12-22-30/sam-review-4.md`. [E: factory/runs/RUN-2026-12-22-30/sam-review-4.md] Round 4, S10-23 and S10-24, added Sam Rivera's sentence to PRD-001's D53, round 4 to the header and S10-23's line to Changes made, on Sam Rivera's yes in `factory/runs/RUN-2026-12-22-30/sam-review-5.md`; the word there that this confirmation stands was given on the drafts, before the apply. [E: factory/runs/RUN-2026-12-22-30/sam-review-5.md] The grade in `factory/runs/RUN-2026-12-22-31/grader.md` found that no line said so; the rework drafted after that grade, and the confirmation below, follow. [I]
Sam Rivera, 2026-12-22, after round 5 of RUN-2026-12-22-30, having read session 10 top to bottom on the real file again: "I've read session 10 again as it now stands, rounds 3 to 5 included. The line under my first confirmation says truly what rounds 3 and 4 changed after it. Round 3 repointed the story rows in DEC-051, DEC-055 and DEC-056, with E8 in DEC-055 as I asked, and Not settled now says so. Round 4 put my sentence in D53, leaving my quoted words as they were. Round 5 gave who may change it a row for G76's edit check and one for D41's refusal, as I asked, named the edit check in Risks (Safety), named DEC-040 in Related as waiting for its re-grade, gave DEC-040 the Context G76 rests on, and corrected DEC-051's line on E23. DEC-040 stays at graded none until its re-grade. Q11, MOD-001's walk and the story lines stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
