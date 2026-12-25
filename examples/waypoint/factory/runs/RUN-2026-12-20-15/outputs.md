# Outputs of RUN-2026-12-20-15

## Outputs
- `stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`
- `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`
- `stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md`
- `stories/STORY-018-record-that-a-guide-has-left.md`
- `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`
- `factory/runs/RUN-2026-12-20-15/source-check.md`: the five lists as returned, and the fix for each item
- `factory/runs/RUN-2026-12-20-15/audit.md`
- `stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md`: call 30 applied, and its Done line mended
- `decisions/DEC-020-prd-001-story-rulings.md`: calls 26 to 30, then 31 to 35
- `record/track-record.md`: a row for this run
- Last check round: STORY-009, STORY-011, STORY-013, STORY-014 and STORY-019 fixed against their lists; STORY-001 to STORY-004, STORY-006, STORY-007, STORY-012, STORY-015 and STORY-016 swept for Rule 3's third sentence; `source-check.md` holds the lists, the fixes and the sweep

All five stay `status: draft`, `graded: none`. All 43 fails on the five lists are fixed in the stories. ~~The one conflict and two PRD gaps are held as open questions, each with Sam Rivera as owner: STORY-016 OQ1, STORY-017 OQ3 and STORY-019 OQ1.~~ All three ruled by Sam Rivera, with STORY-017 AC4 and the STORY-011 refusal words: see Sam Rivera's answers, below.

## Shown for your approval: the refusal words for STORY-011 OQ1
Row 7's style is one plain sentence, then what stays: "Only your office can choose whose calendar this is." and the tie stays as it was.

Drafted, for the office when it ties a second company feed to a guide who already has one (DEC-020 call 23):
> The office sees "This guide already has a company calendar." and the tie stays as it was.

Another option, if you want the next step named:
> The office sees "This guide already has a company calendar. Choose another guide for this one." and the tie stays as it was.

Recommended: the first. It matches row 6 and row 7 in length and says only what is refused, and moving a tie needs no hint, as call 23 lets the office tie the feed to another guide. Neither is written into STORY-011 until you approve the exact words. Approved: the first, now in AC6 and E6 (DEC-020 call 30).

## Grade
~~Not graded yet. Due, each by a fresh checker seeing only the story, `prds/PRD-001-guide-calendar-sync.md`, `prds/PRD-001-grill.md`, `decisions/DEC-020-prd-001-story-rulings.md` and `context/glossary.md`, with sibling stories only to confirm a hand-off or home: the second check of STORY-019, and fresh checks of STORY-009, STORY-011, STORY-013 and STORY-014 (see `source-check.md`, Plan). Then verify-before-send on the set.~~ Done: the last check round ran (source-check.md, Last check round). ~~Not graded yet: the set's grade is next, then verify-before-send on the set.~~ Fail, Red (`grader.md`, verify-before-send on all 19 stories): three majors, 13 minors, no blockers. STORY-010 and STORY-014 held more than eight criteria; STORY-014 and STORY-019 were sized S at about three days; STORY-003 and STORY-010 carried lines added after their last check. Reworked in RUN-2026-12-20-16, with a fresh grade there.

The workspace check passes.

## Sam Rivera's answers
Word for word, through the coordinator, each written into DEC-020 as a new call and applied to the stories:
1. STORY-016 OQ1, call 26: "Yes, as you recommend: guide A sees what any guide sees, and the office sees the clash."
2. STORY-017 OQ3, call 27: "No separate untie action. Keep the PRD as it is: untied only through rule 11, retie to move, remove to stop."
3. STORY-019 OQ1, call 28: "Yes, a moved tentative time that closes a departure counts again."
4. STORY-017 AC4, call 29: "Keep it as written."
5. STORY-011 refusal words, call 30: "Use the first: 'This guide already has a company calendar.' and the tie stays as it was."

None changes a PRD line. STORY-011's Done line, which repeated its opening words, was mended in the same pass; that change is not a ruling (source-check.md, Rulings after the checks).

## Light applied
~~Green for the stories.~~ Red for the stories: class write-workspace-draft is green, but a fail applies Red, set as `graded: fail` and `light: red` on all 19. All five answers are applied.

## Waiting for you
- ~~Your yes on P and Q, the follow-on quotes in STORY-001 and STORY-019 (RUN-2026-12-20-14 outputs.md).~~ Applied on "Yes to P, Q and R exactly as drafted."
- ~~Then: the second check of STORY-019, fresh checks of STORY-009, STORY-011, STORY-013 and STORY-014, and the set's grade.~~ The checks ran; the set's grade is next.
- ~~Your answers to the five questions below.~~ Answered 2026-12-20; see Your answers from the last check round, below.

## Questions for you from the last check round
Each is held as an open question in its story, quoting both sides, and settled in no story until you answer.

1. STORY-011 OQ1. DEC-020 call 23 says both "refusing a second company feed tied to a guide who already has one" and "Tying an already-tied feed to another guide moves the tie". When the office ties guide A's feed to guide B, who already has a company feed, which wins? Recommended: refuse, with call 30's words, "This guide already has a company calendar." and the tie stays as it was; the move applies only where guide B has no company feed. Scope, Connect a feed, says "one per guide", so no guide ever holds two.
2. STORY-011 OQ2. When a tie moves from guide A to guide B, what happens to guide A's departures that the feed's busy times closed? No PRD line says. Recommended: the busy times held for guide A from that feed are deleted and their blocks lift at the next refresh, as removing a feed does (Rule 7); the next read applies the feed to guide B's departures. A hand close or any other hold stands. Otherwise guide A's departures stay closed by a calendar that is no longer theirs. This would be a DEC-020 call, as call 27 was; no PRD line changes.
3. STORY-013 OQ2. Row 10 lets the office reopen an outfitter departure by hand ("reopen: the outfitter account only, by whoever holds its login"); Rule 11 closes a departure that still names a guide who left "until the office names another guide" (call 18 adds taking that guide off). May the office reopen it by hand while the guide who left is still named? Recommended: no. The closure lifts only once that guide is no longer named; row 10's reopen covers departures closed by hand. D12's reason holds: "a departure with no guide should not sell".
4. STORY-014 OQ1. A guide tries to reopen an outfitter departure closed by hand and also held by a feed whose reads fail (Rule 6). Call 17 gives "Rule 5's words with STORY-006's failed-read notice beside them, and no new words"; row 10 and call 20 give "Only your office can reopen this departure.". Which does the guide see? Recommended: as STORY-014 AC8 does for a busy time, the guide whose feed fails sees call 17's words, any other guide sees row 10's, and the departure stays closed until a read works; after that only the office reopens it (call 9).
5. STORY-014 OQ2. A departure closed by hand and by a busy time on a company feed tied to a guide: which words does that guide see on trying to reopen it? Rule 5's guide words say "your connected calendar", but by D2 a company feed is the office's. Recommended: row 10's "Only your office can reopen this departure.", since the guide's own calendar is not busy, as call 20 reasons.

Each answer goes into DEC-020 as a new call, and the story quotes it; none needs a PRD change.

## Your answers from the last check round
Word for word, through the coordinator, each written into DEC-020 as a new call and applied to the stories:
1. STORY-011 OQ1, call 31: "Yes: refuse it with call 30's words. A tie moves only to a guide with no company feed."
2. STORY-011 OQ2, call 32: "Yes as you recommend: guide A's busy times from that feed are deleted and the blocks lift at the next refresh; the next read applies the feed to guide B; hand closes stay."
3. STORY-013 OQ2, call 33: "No: the office cannot reopen by hand while the guide who left is still named."
4. STORY-014 OQ1, call 34: "Yes, handle it like AC8, as you wrote it."
5. STORY-014 OQ2, call 35: "Yes, row 10's words."

None changes a PRD line. Each new call, and calls 7, 8, 9, 18, 19, 20, 23 and 30, now say beside the question's id that the id was used for more than one question. Waiting: nothing from you; the set's grade is next.
