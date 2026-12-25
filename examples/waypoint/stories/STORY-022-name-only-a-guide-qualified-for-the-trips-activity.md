---
id: STORY-022
type: story
title: Name only a guide qualified for the trip's activity
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-013, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-017-office-names-the-guide.md, decisions/DEC-040-award-scope-and-expiry.md]
updated: 2027-03-08
graded: none
light: amber
---

# Name only a guide qualified for the trip's activity

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-002, the outfitter's booking manager, I want Waypoint to refuse a guide not qualified for a departure, and hold a trip's activity while a guide is named on a departure to come, so that "a guide is named only where their qualification covers the trip's activity" (PRD-001: Risks, Safety).

Size: M. Watch: yes, naming a test guide qualified for another activity is refused with its reason. Stop: yes, the office can name guides safely. Five days: yes, about four, on STORY-013 for E3, E11 and E12 only. One session: yes, it loads what Links lists.

## Problem

A qualification "lets a guide lead a given activity" and is checked "at sign-up and every year" (Qualification). [E: context/glossary.md] Nothing stops the office naming a guide whose award covers another activity, or changing the activity under them. [I]

## Acceptance criteria

- [ ] @STORY-022 @AC1 Given a guide on an outfitter account, When they try to change the guide named on a departure, Then they see "Only your office can change who leads this departure." and it stays as it was. (PRD-001: Who may change it, row 9; D15; DEC-017, Check date) open: Q10
- [ ] @STORY-022 @AC2 Given an outfitter departure and a guide whose qualification does not cover the trip's activity, When the office names that guide on it, Then it sees "This guide's qualification does not cover this trip's activity. Name a guide whose qualification does." and the departure stays as it was, a closure from a leaving included. (PRD-001: Rule 15, first sentence; Who may change it, row 9; D18; Rule 11, second sentence, Home: STORY-013; D41) open: OQ1, Q10
- [ ] @STORY-022 @AC3 Given a guide with no qualification on record, When the office names them on an outfitter departure, Then it sees "This guide has no qualification on record with Waypoint. Name a guide whose qualification covers this trip's activity." and the departure stays as it was. (PRD-001: Rule 15, first sentence; Who may change it, row 9; D39) open: OQ1
- [ ] @STORY-022 @AC4 Given a guide whose award expires before an outfitter departure ends, When the office names them on it, Then it sees "This guide's qualification expires before this departure ends. Name a guide whose qualification covers the whole departure." and the departure stays as it was (if the sign-up records hold no expiry: this criterion drops, as Rule 15 reads; judged on the departure as it then stands, a leaver's moved departure included: E12). (PRD-001: Rule 15, first sentence; Who may change it, row 9; D40; Rule 2, second sentence; DEC-040, The choice) open: OQ1, OQ2; E12, open: Q10
- [ ] @STORY-022 @AC5 Given a trip on an outfitter account with a departure that has not ended and names a guide, When anyone edits the trip's activity, Then they see "A guide is named on a departure of this trip, so its activity cannot change." and the trip stays as it was. (PRD-001: Rule 15, second sentence; D41) open: OQ1
- [ ] @STORY-022 @AC6 Given a trip whose departures that name a guide have all ended, When the office edits its activity, Then the edit is saved. (PRD-001: Rule 15, second sentence and its last tester line; D41) open: OQ1
- [ ] @STORY-022 @AC7 Given a guide whose qualification covers the trip's activity (its expiry, if the sign-up records hold it: as AC4), When the office names them on an outfitter departure, Then the naming is saved, and the guides named on it can only view it (row 9). (PRD-001: Who may change it, row 9; Rule 15, first sentence; D40; Rule 2, second sentence) open: OQ1, OQ2, Q10
- [ ] @STORY-022 @AC8 Given an outfitter departure naming a guide, When an edit to its date, start time or length "would end the departure after that guide's award expires", Then, where that guide has not left the account, they see "The named guide's award expires before this departure would end, so this change cannot be saved." and the departure stays as it was (if the sign-up records hold no expiry: as AC4; a departure rule 11 closed, still naming the guide who left: the edit is saved, as Rule 15's tester line has it, E11). (PRD-001: Rule 15, first sentence and its tester lines; Rule 2, second sentence; D40; D20; D12; DEC-040, The choice; PRD-001-grill, session 10) open: OQ1, OQ2; E11, open: Q10

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 20 March 2027, 09:00 start, 4-hour trip, so to 13:00, a glacier walk, naming guide A | Guide B tries to name guide B on it | AC1's words; unchanged. open: Q10 | PRD-001: row 9, D15; Rule 2, second sentence, D1; illustrative: the date, the 09:00 start, the 4-hour length, the activity and the guides; calculated: 09:00 + 4 hours = 13:00 |
| E2 | AC2 | E1's departure, open; guide C on the account, whose qualification covers rock climbing only | The office names guide C in place of guide A | AC2's words; guide A still named. open: OQ1 | PRD-001: Rule 15, row 9, D18; copied: the departure, from E1; illustrative: guide C and the activity |
| E3 | AC2 | E1's departure, closed by guide A's leaving (STORY-013); guide C as in E2 | The office names guide C in place of guide A | AC2's words; guide A still named and the departure stays closed. open: OQ1, Q10 | PRD-001: Rule 15, row 9, D18; Rule 11, second sentence; D41; copied: guide C, from E2 |
| E4 | AC3 | E1's departure; guide D on the account, with no qualification on record | The office names guide D on it | AC3's words; unchanged. open: OQ1 | PRD-001: Rule 15, row 9, D39; illustrative: guide D |
| E5 | AC4 | E1's departure; guide E's glacier award expires Friday 19 March 2027 | The office names guide E on it | AC4's words; unchanged. open: OQ1, OQ2 | PRD-001: Rule 15, row 9, D40; illustrative: the expiry date |
| E6 | AC7 | E1's departure; guide E's glacier award expires Sunday 21 March 2027 | The office names guide E in place of guide A | Guide E named: the award runs past 13:00 on 20 March; guide E sees who leads it. open: OQ1, OQ2, Q10 | PRD-001: Rule 15, row 9, D40; illustrative: the expiry date |
| E7 | AC5 | The glacier walk, with E1's departure still to come, naming guide A | The office edits the trip's activity to rock climbing | AC5's words; the trip unchanged. open: OQ1 | PRD-001: Rule 15, D41; copied: the trip, from E1; illustrative: the new activity |
| E8 | AC6 | E7's trip, its only departure naming a guide, E1's, ended at 13:00 on 20 March 2027 | The office edits the activity on Monday 22 March 2027 | Saved. open: OQ1 | PRD-001: Rule 15, D41; copied: the end, from E1; illustrative: the edit's date |
| E9 | AC8 | E6's departure, guide E named and still on the account, guide E's award expiring Sunday 21 March 2027 | The office moves the departure to Monday 22 March 2027 | AC8's words; the departure still on 20 March. open: OQ1, OQ2 | PRD-001: Rule 15, D40; copied: the departure and the expiry, from E1 and E6; illustrative: the new date |
| E10 | AC8 | E9's departure, guide E still on the account | The office moves the start to 10:00, so it runs to 14:00 on 20 March | Saved: it still ends before the expiry. open: OQ1, OQ2 | PRD-001: Rule 15, D40, D20; PRD-001-grill, session 10; copied: E9's departure; calculated: 10:00 + 4 hours = 14:00 |
| E11 | AC8 | E1's departure, closed by guide A's leaving (STORY-013), still naming guide A, whose glacier award expires Sunday 21 March 2027 | The office moves it to Monday 22 March 2027 | Saved: guide A has left, so the check does not read guide A's award. open: OQ1, OQ2, Q10 | PRD-001: Rule 15, its tester line for a departure rule 11 closed; D40; D12; DEC-040, The choice; copied: the departure, from E1; illustrative: guide A's expiry and the new date |
| E12 | AC4 | E11's departure, now on Monday 22 March 2027; guide E's award expiring Sunday 21 March 2027 | The office names guide E in place of guide A | AC4's words; guide A still named and the departure stays closed. open: OQ1, OQ2, Q10 | PRD-001: Rule 15, D40; DEC-040, The choice (the new guide checked at that naming, against the departure as it then stands); copied: the departure, from E11; the expiry, from E6 |

Edges: expiry before E5, after E6 (on the day: OQ2); to come E7, ended E8; closed E3; edit past expiry E9, within E10; leaver's moved E11, named E12.

Guide C, qualified for rock climbing, is refused on a glacier walk (E2).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Leaving's close | Rule 11, second sentence | STORY-013; kept: by id (AC2, AC4, AC8, E3, E11, E12) |
| Hand closes | Who may change it, row 10 | STORY-014; kept: none |
| Pilot gate | D36 | not planned: a gate on Order 4 that Sam Rivera checks; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 15 | “On an outfitter account, a guide can be named on a departure only if their qualification, as Waypoint checks it at sign-up and every year, covers the trip's activity; a guide with no qualification on record is refused as a mismatch is, with its own reason (PRD-001 D39), and, if the sign-up records hold when each award expires, so is a guide whose award expires before the departure ends (PRD-001 D40), and an edit to the date, start time or length of a departure that names a guide who has not left the account is refused when it would end the departure after that guide's award expires: the editor sees "..." and the departure stays as it was (PRD-001 D40). On an outfitter account, a trip's activity cannot be edited while any of its departures that has not ended names a guide; the editor sees "..." and the trip stays as it was (PRD-001 D41). A tester who names a guide whose qualification covers another activity finds the departure unchanged and the office told why (PRD-001 D18; open: Q11); a tester who names a guide with no qualification on record finds the same, with that reason (PRD-001 D39); a tester who moves a departure that names a guide who has not left the account so that it ends after that guide's award expires finds the departure unchanged (PRD-001 D40; open: Q11); a tester who moves a departure rule 11 closed, which still names the guide who left, past that guide's award expiry finds the edit saved (PRD-001 D40); a tester who edits the activity of a trip one of whose departures that has not ended names a guide finds the trip unchanged (PRD-001 D41); and a tester who edits the activity of a trip whose departures that name a guide have all ended finds the edit saved (PRD-001 D41).” | Home: STORY-022; Words: AC5, AC8 |
| Ruling, Sam Rivera, 2026-12-22, on G76 | “A, with one change. A guide whose award runs out before a departure ends should not lead it, and refusing the office's edit protects the travellers and the guide without touching any booking or payment step, so criterion 4 stands. C4 is about what travellers are told, and this line shows on the office's own screen, so it is not touched. The check reads the award of a named guide who has not left. A departure rule 11 closed still names the guide who left (D12), and that guide's award should not stop the office moving it: the guide named in the leaver's place is checked at that naming, against the departure as it then stands.” | (decisions/DEC-040-award-scope-and-expiry.md, The choice; PRD-001 D40, Who and when: the leaver's award holds no edit, AC8, E11; the new guide checked at naming, AC4, E12) |
| Rule 2, second sentence | “A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1).” | (when a departure ends: AC4, AC6 to AC8, E1, E5, E6, E8 to E10); Home: STORY-002 |
| Who may change it, row 9 | “Change the guide named on an outfitter departure / the outfitter account, by whoever holds its login (PRD-001 D15) / the guides named on the departure / A guide on the account who tries sees "..." and the departure stays as it was. An office that names a guide whose qualification does not cover the trip's activity sees "..." and the departure stays as it was (rule 15, PRD-001 D18; open: Q11). An office that names a guide with no qualification on record sees "..." and the departure stays as it was (rule 15, PRD-001 D39; open: Q11). If the sign-up records hold expiry, an office that names a guide whose award expires before the departure ends sees "..." and the departure stays as it was (rule 15, PRD-001 D40; open: Q11)” | Home: STORY-022; Words: AC1 to AC4 |
| DEC-017, Check date | “2027-02-26: the two pilot outfitters' answers under PRD-001 Q10, whether their guides have logins, which decides who meets the refusal.” | Q10 tags on AC1, E1; AC7, E6 (the story's own reading: a named guide views from a login); AC2, E3; AC8, E11; AC4, E12 (through Rule 11: Q10's Blocks cell) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: Q11's) | PRD-001 Q11: "Does Waypoint's sign-up record hold, for each guide, which activities their qualification covers, at the level trips are sold (such as multi-pitch, glacier or winter), and when each award expires; does every guide on the two pilot outfitter accounts have a qualification on record; what does the yearly check do today when it finds a lapsed qualification or lapsed insurance; and which departures on the two pilot outfitter accounts already name a guide, and would rule 15 refuse any of those guides?" Its Blocks cell: "Rule 15 and row 9 of who may change it; Order 4, since no outfitter account joins the pilot until rule 15's check can run or Sam Rivera decides D18 again in writing (PRD-001 D36); if the records do not hold the activities, the check cannot run and D18 comes back to Sam Rivera; if they hold no expiry, D40's refusal cannot run; whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, comes back to Sam Rivera with the answer (PRD-001 D39, D40); the office names another guide on any listed departure whose guide rule 15 would refuse, and an account with such a name left on it does not join the pilot (PRD-001 D36)". |
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | At what moment on its date does an award expire? Session 10 saves "an edit that leaves the departure ending on or before the expiry"; Rule 15 refuses an award that "expires before the departure ends". Does a departure ending on the expiry date pass both? |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Rule 15
- Who may change it, row 9
- Rule 2, second sentence
- Decisions D1, D12, D15, D18, D20, D36, D39, D40 and D41
- Open questions Q10 and Q11
- Order 4
- Grill record: `prds/PRD-001-grill.md`, sessions 1, 2, 4 and 10
- Decision records: `decisions/DEC-017-office-names-the-guide.md`, Check date; `decisions/DEC-040-award-scope-and-expiry.md`, The choice
- blocked by STORY-013, for E3, E11 and E12 only

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Qualification: “A guiding award that lets a guide lead a given activity, such as a mountain guide or sea kayak leader award. Checked with insurance at sign-up and every year.” (context/glossary.md)
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- Named on a departure: as row 9 uses it (PRD-001 D15)

**Must hold**

- AC1, E1: row 9; D15; DEC-017, Check date; open: Q10
- AC2, E2, E3: Rule 15; row 9; D18; Rule 11; D41; open: OQ1; AC2, E3, open: Q10
- AC3, E4: Rule 15; row 9; D39; open: OQ1
- AC4, E5, E12: Rule 15; row 9; D40; Rule 2, second sentence; DEC-040, The choice; open: OQ1, OQ2; E12, open: Q10
- AC7, E6: row 9; Rule 15; D40; Rule 2, second sentence; open: OQ1, OQ2, Q10
- AC8, E9 to E11: Rule 15, first sentence and its tester lines; Rule 2, second sentence; D40; D20; D12; DEC-040, The choice; grill record, session 10; open: OQ1, OQ2; E11, open: Q10
- AC5, E7: Rule 15; D41; open: OQ1
- AC6, E8: Rule 15; D41; Rule 2, second sentence; open: OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-022 AC1: a guide cannot change the guide named | AC1, E1 | The departure changed, or other words | Q10: whether guides have a login of their own |
| Unit | STORY-022 AC2: a guide qualified for another activity cannot be named | AC2, E2, E3 | Guide C named, E3's closure lifted, or other words | Whether the sign-up record holds the activities (OQ1) |
| Unit | STORY-022 AC3: a guide with no qualification on record cannot be named | AC3, E4 | Guide D named, or AC2's words in place of AC3's | OQ1 |
| Unit | STORY-022 AC4: an award that expires before the departure ends is refused | AC4, E5, E12 | Guide E named at E5 or E12 | Whether the records hold expiry (OQ1): if not, AC4 drops; an award expiring on the day (OQ2) |
| Unit | STORY-022 AC8: an edit past the award expiry of a named guide who has not left is refused | AC8, E9 to E11 | E9's edit saved, E10's or E11's refused, or other words | Whether the records hold expiry (OQ1): if not, AC8 drops; OQ2 |
| Unit | STORY-022 AC7: a qualified guide is named, and the named guides see it | AC7, E6 | Guide E refused at E6, or a named guide able to change it | OQ1; Q10 |
| Unit | STORY-022 AC5: a trip's activity holds while a departure still to come names a guide | AC5, AC6, E7, E8 | E7's edit saved, or E8's refused | OQ1 |
| End to end | STORY-022 AC2: the office tries to name an unqualified test guide and sees why | AC2, E2 | A test guide named, or no reason shown | OQ1 |

**Test data**

Unit tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real qualification record is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's answer is in AC2 to AC4: if the records hold no expiry, AC4 is dropped. Then the hand-off note.

**Hands off**

- STORY-013: Rule 11, second sentence
- STORY-014: row 10
- STORY-002: Rule 2, second sentence

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
