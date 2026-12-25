# Outputs of RUN-2026-12-20-17

## Outputs
~~Drafts only: nothing in `stories/` is changed yet.~~ Applied as Sam Rivera's own edits, 2026-12-20: "Yes to all six exactly as drafted, with the two extra fixes the sweep found and the ten trims. Leave STORY-005 AC1 and AC7 and STORY-011 AC1 as they are." The stories changed: STORY-002, STORY-003, STORY-006, STORY-010, STORY-011, STORY-014, STORY-016, STORY-018 and STORY-019, each exactly as drafted below; STORY-005 AC1 and AC7 and STORY-011 AC1 are left as they are. `factory/runs/RUN-2026-12-20-17/audit.md` holds the self-audit. Each draft below shows the line before and after. All of them were tried together on a copy of the stories, and the applied stories match that copy line for line: `count-words.mjs` exits 0 (STORY-011 400 words, STORY-014 400, STORY-003 399, STORY-006 398, STORY-019 399), and every `open:` tag still has its question or `held in` row.

## Drafts for your edits
### 1. STORY-003, Out of scope, "Reads that fail" (finding 1)
Quote Rule 6's own words in place of AC1's unquoted wording.

STORY-003, before:
```text
| Reads that fail | Rule 6, first sentence | STORY-006; kept: "next read that works" (AC1) |
```
After:
```text
| Reads that fail | Rule 6, first sentence | STORY-006; kept: “until a read works again” (AC1) |
```

### 2. STORY-014, Constraints, Rule 5 row (finding 2)
Cut both messages to "..." (AC7 quotes them) and name the one home.

STORY-014, before:
```text
| Rule 5 | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." The office sees: "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." The departure stays closed.” | Words: AC7; Homes: STORY-003, STORY-010 |
```
After:
```text
| Rule 5 | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "..." The office sees: "..." The departure stays closed.” | Words: AC7; Home: STORY-003 |
```

### 3. PRD-001 Q3 in one story (finding 3)
Recommended: keep Q3 in STORY-006 OQ1, which already quotes it whole, and hold it from STORY-002, as the grader's first option. STORY-002 then has no numbered question, so no OQ number is left with a gap; the other way round would leave STORY-006 with OQ2 and no OQ1. STORY-006 OQ1 takes over STORY-002's ask about the feed formats, in a note. Retag only, no other change: `open: OQ1` becomes `open: STORY-006 OQ1` on 10 lines of STORY-002, and `STORY-002 OQ1` becomes `STORY-006 OQ1` on 6 lines of STORY-003, 13 of STORY-010 and 23 of STORY-019 (tags, held rows, Links and Must hold lines). The other lines:

STORY-002, before:
```text
| OQ1 | owner call by 2027-03-05 (date: PRD-001 Q3, Needed by) | PRD-001 leaves the feed formats to engineering through Q3 (What this PRD decides), and the grill record holds: “Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.” If a feed source lacks either, AC2, AC4 and AC5 cannot hold for it. Sam Rivera answers through the engineering estimate. |
```
After:
```text
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
```

STORY-002, before:
```text
- Open question Q3, and the feed formats under What this PRD decides, asked here as OQ1
```
After:
```text
- Open question Q3, and the feed formats under What this PRD decides, held in STORY-006 OQ1
```

STORY-002, before:
```text
| Unit | STORY-002 AC2: a tentative time closes like a busy one | AC2, E3 | E3 left open | The tentative mark (STORY-001 AC4); OQ1 |
```
After:
```text
| Unit | STORY-002 AC2: a tentative time closes like a busy one | AC2, E3 | E3 left open | The tentative mark (STORY-001 AC4); STORY-006 OQ1 |
```

STORY-002, before:
```text
| End to end | STORY-002 AC4: a test calendar holding E1, E6 and E8, each against its own departure, sets each as its row says, on screen | AC1, AC4, AC5, E1, E6, E8 | Any of the three in the wrong state | The other rows, which the unit tests hold; OQ1 |
```
After:
```text
| End to end | STORY-002 AC4: a test calendar holding E1, E6 and E8, each against its own departure, sets each as its row says, on screen | AC1, AC4, AC5, E1, E6, E8 | Any of the three in the wrong state | The other rows, which the unit tests hold; STORY-006 OQ1 |
```

STORY-002, before:
```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1 is answered by its label's date. Then the hand-off note.
```
After:
```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and STORY-006 OQ1 is answered by its label's date. Then the hand-off note.
```

STORY-006, before:
```text
| OQ1 | owner call by 2027-03-05 (date: Q3's) | PRD-001 Q3: "How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, and what do the read and its support load cost?" Sam Rivera answers through the engineering lead's estimate (DEC-002-C8). Asked here for how long before a broken feed is reported. |
```
After:
```text
| OQ1 | owner call by 2027-03-05 (date: Q3's) | PRD-001 Q3: "How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, and what do the read and its support load cost?" Sam Rivera answers through the engineering lead's estimate (DEC-002-C8). Asked here for how long before a broken feed is reported (and, for STORY-002, the feed formats: the grill record holds “Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.”; if a feed source lacks either, STORY-002 AC2, AC4 and AC5 cannot hold for it). |
```

### 4. Outcomes quoted as if on screen (finding 4, swept)
Drop the quote marks around each outcome, as STORY-010 AC4 now reads. The sweep found the same fault in STORY-011 AC6 and STORY-014 AC8, drafted here too.

STORY-011, before:
```text
- [ ] @STORY-011 @AC4 Given a guide on the account, When they try to connect or remove the company feed, Then they see "Only your office can connect or remove the company calendar." and "the feed stays as it was". (PRD-001: Who may change it, row 6; DEC-020 call 7) open: Q10, STORY-001 OQ3
```
After:
```text
- [ ] @STORY-011 @AC4 Given a guide on the account, When they try to connect or remove the company feed, Then they see "Only your office can connect or remove the company calendar." and the feed stays as it was. (PRD-001: Who may change it, row 6; DEC-020 call 7) open: Q10, STORY-001 OQ3
```

STORY-011, before:
```text
- [ ] @STORY-011 @AC5 Given a guide on the account, When they try to tie the company feed, Then they see "Only your office can choose whose calendar this is." and "the tie stays as it was". (PRD-001: Who may change it, row 7; DEC-020 call 7) open: Q10, STORY-001 OQ3
```
After:
```text
- [ ] @STORY-011 @AC5 Given a guide on the account, When they try to tie the company feed, Then they see "Only your office can choose whose calendar this is." and the tie stays as it was. (PRD-001: Who may change it, row 7; DEC-020 call 7) open: Q10, STORY-001 OQ3
```

STORY-011, before:
```text
- [ ] @STORY-011 @AC6 Given guide A's tied company feed, When the office ties a second one to guide A, or ties A's feed to a guide who has one, Then the office sees "This guide already has a company calendar." and "the tie stays as it was". (PRD-001: Scope, Connect a feed; D4; DEC-020 calls 23, 30 and 31) open: Q10, STORY-001 OQ3
```
After:
```text
- [ ] @STORY-011 @AC6 Given guide A's tied company feed, When the office ties a second one to guide A, or ties A's feed to a guide who has one, Then the office sees "This guide already has a company calendar." and the tie stays as it was. (PRD-001: Scope, Connect a feed; D4; DEC-020 calls 23, 30 and 31) open: Q10, STORY-001 OQ3
```

STORY-014, before:
```text
- [ ] @STORY-014 @AC2 Given an outfitter departure "closed by hand" that no busy time (Rule 5) or failed read (Rule 6) holds, When a guide tries to reopen it, Then they see "Only your office can reopen this departure." and "it stays closed". (PRD-001: Who may change it, row 10; Rule 5; Rule 6, first sentence; Rule 3, second sentence; row 3; DEC-020 call 9) open: Q10
```
After:
```text
- [ ] @STORY-014 @AC2 Given an outfitter departure "closed by hand" that no busy time (Rule 5) or failed read (Rule 6) holds, When a guide tries to reopen it, Then they see "Only your office can reopen this departure." and it stays closed. (PRD-001: Who may change it, row 10; Rule 5; Rule 6, first sentence; Rule 3, second sentence; row 3; DEC-020 call 9) open: Q10
```

STORY-014, before:
```text
- [ ] @STORY-014 @AC3 Given a guide who neither leads nor is named on a departure, When they try to close it, Then they see "Only a guide on this departure or your office can close it." and "it stays as it was". (PRD-001: Who may change it, row 10; DEC-020 call 19) open: Q10
```
After:
```text
- [ ] @STORY-014 @AC3 Given a guide who neither leads nor is named on a departure, When they try to close it, Then they see "Only a guide on this departure or your office can close it." and it stays as it was. (PRD-001: Who may change it, row 10; DEC-020 call 19) open: Q10
```

STORY-014, before:
```text
- [ ] @STORY-014 @AC8 Given an outfitter departure "closed by hand" and held by a feed that cannot be read (Rule 6), When a guide tries to reopen it, Then the feed's guide sees "Rule 5's words with STORY-006's failed-read notice beside them, and no new words", other guides see row 10's words, and it stays closed until a read works, then only the office reopens it. (PRD-001: Rule 6, first sentence; Rule 13; Who may change it, row 10; DEC-020 calls 9, 17 and 34) open: Q10
```
After:
```text
- [ ] @STORY-014 @AC8 Given an outfitter departure "closed by hand" and held by a feed that cannot be read (Rule 6), When a guide tries to reopen it, Then the feed's guide sees Rule 5's guide words beside the failed-read notice (DEC-020 calls 17 and 34), other guides see row 10's words, and it stays closed until a read works, then only the office reopens it. (PRD-001: Rule 6, first sentence; Rule 13; Who may change it, row 10; DEC-020 calls 9, 17 and 34) open: Q10
```

STORY-018, before:
```text
- [ ] @STORY-018 @AC3 Given another guide on the account, When they try to record it, Then they see "Only the guide or your office can record this." and "nothing changes"; with no guide logins (Q10), this criterion drops, the story's own reading. (PRD-001: Who may change it, row 8) open: Q10
```
After:
```text
- [ ] @STORY-018 @AC3 Given another guide on the account, When they try to record it, Then they see "Only the guide or your office can record this." and nothing changes; with no guide logins (Q10), this criterion drops, the story's own reading. (PRD-001: Who may change it, row 8) open: Q10
```

### 5. STORY-016, Out of scope, "The choice itself" (finding 5)
Hand Rule 3's first sentence to STORY-010, its one home, as STORY-009 does.

STORY-016, before:
```text
| The choice itself | Rule 3, second and fourth sentences | STORY-010; kept: its first sentence (AC1, E6) |
```
After:
```text
| The choice itself | Rule 3, first, second and fourth sentences | STORY-010; kept: none, AC1 and E6 cite the first |
```

STORY-016, before:
```text
- STORY-010: Rule 3, second and fourth sentences
```
After:
```text
- STORY-010: Rule 3, first, second and fourth sentences
```

### 6. STORY-019 sources (finding 6)
Add the glossary it quotes.

STORY-019, before:
```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md]
```
After:
```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
```

### To fit 400 words
Unquoting adds counted words, so STORY-011 and STORY-014 would pass 400 without these. None changes what a line means.

STORY-011, before:
```text
As PER-002, the outfitter's booking manager, I want our booking system's feed for each guide tied to that guide, so that bookings I keep there apply to their Waypoint departures.
```
After:
```text
As PER-002, the outfitter's booking manager, I want each guide's feed from our booking system tied to that guide, so that bookings I keep there apply to their departures.
```

STORY-011, before:
```text
Edges: no overlap is judged here; ties E3, E6 and E7.
```
After:
```text
Edges: no overlap here; ties E3, E6, E7.
```

STORY-011, before:
```text
The office ties its feed to guide A (E3), and A's Saturday booking applies to their Saturday departure.
```
After:
```text
Tied to guide A (E3), the feed's Saturday booking applies to A's Saturday departure.
```

STORY-011, before:
```text
| No read before the list | Rule 10 | STORY-009; kept: AC1's pointer |
```
After:
```text
| No read before the list | Rule 10 | STORY-009; kept: AC1 |
```

STORY-011, before:
```text
| A feed tied to nobody | Rule 12 | STORY-017; kept: AC1's pointer |
```
After:
```text
| A feed tied to nobody | Rule 12 | STORY-017; kept: AC1 |
```

STORY-014, before:
```text
As a guide named on an outfitter departure (not a panel persona; PRD-001: Who may change it, row 10), I want to close it by hand from my own login, so that I can stop sales once I know I am busy.
```
After:
```text
As a guide named on an outfitter departure (not a panel persona; PRD-001: Who may change it, row 10), I want to close it by hand from my own login, so that sales stop once I know I am busy.
```

STORY-014, before:
```text
The PRD's Problem reads: “Guides keep their real availability in a calendar outside Waypoint and copy it in by hand, so the guide calendar drifts and travellers book seats the guide has already sold or committed elsewhere.” (PRD-001: Problem) [E: prds/PRD-001-guide-calendar-sync.md] A guide who knows first that they are busy would otherwise wait for the office. [I] Double-bookings cost: “They were 656 of 921 guide cancellations, about seven in ten.” (PRD-001: Problem, How often it goes wrong) [E: prds/PRD-001-guide-calendar-sync.md]
```
After:
```text
PRD-001's Problem: “Guides keep their real availability in a calendar outside Waypoint and copy it in by hand, so the guide calendar drifts and travellers book seats the guide has already sold or committed elsewhere.” (PRD-001: Problem) [E: prds/PRD-001-guide-calendar-sync.md] A guide who knows first that they are busy would otherwise wait for the office. [I] Double-bookings cost: “They were 656 of 921 guide cancellations, about seven in ten.” (PRD-001: Problem, How often it goes wrong) [E: prds/PRD-001-guide-calendar-sync.md]
```

STORY-014, before:
```text
- [ ] @STORY-014 @AC1 Given an outfitter departure, When a guide who leads or is named on it closes it "by hand, from their own login", or the office closes it by hand, Then it closes to new bookings, the story's own reading. (PRD-001: Rule 13; Who may change it, row 10; D16; DEC-020 call 19) open: Q10
```
After:
```text
- [ ] @STORY-014 @AC1 Given an outfitter departure, When a guide who leads or is named on it closes it "by hand, from their own login", or the office closes it by hand, Then it closes to new bookings (note: the story's own reading). (PRD-001: Rule 13; Who may change it, row 10; D16; DEC-020 call 19) open: Q10
```

STORY-014, before:
```text
| The guide's busy words | Rule 5, the guide's words | STORY-003; kept: AC7's quote |
```
After:
```text
| The guide's busy words | Rule 5, the guide's words | STORY-003; kept: AC7 |
```

STORY-014, before:
```text
| The office's busy words | Rule 5, the office's words | STORY-010; kept: AC7's quote |
```
After:
```text
| The office's busy words | Rule 5, the office's words | STORY-010; kept: AC7 |
```

STORY-014, before:
```text
| A departure naming a guide who left | Rule 11 | STORY-013; kept: AC5's pointer |
```
After:
```text
| A departure naming a guide who left | Rule 11 | STORY-013; kept: AC5 |
```

## Grade
~~Not graded yet. Due: once your edits are in, a fresh grade of the set in this folder, now that the edits are in.~~ Fail, Red (`grader.md`): no blockers, no majors, nine minors. Five of RUN-2026-12-20-16's six minors are cleared; every number, quote and ruling row checked out.

## Light applied
~~None yet.~~ Red: class write-workspace-draft is green, but a fail applies Red. All 19 stories carry `graded: fail` and `light: red`, now from this grade.

## What happened
Six drafts, one for each minor in RUN-2026-12-20-16's grade, plus two lines the sweep found with finding 4's fault (STORY-011 AC6, STORY-014 AC8), and ten trims to keep STORY-011 and STORY-014 within 400 words.

## Waiting for you
- ~~Your edits, from the drafts above, or your own wording.~~ Applied as drafted, on your yes.
- ~~Finding 3: which story keeps Q3. Recommended: STORY-006, as drafted. Other: STORY-002, quoting Q3 whole, with STORY-006 holding it; that leaves STORY-006 with OQ2 and no OQ1, so OQ2 would be renumbered.~~ STORY-006, as drafted.
- ~~Not drafted, for you to judge: STORY-005 AC1 and AC7 and STORY-011 AC1 quote PRD descriptions after "see" or "shows" (such as "that the company feed is connected and when it was last read"). These are source words, which the contract allows, and no result is quoted. Recommended: leave them. Other: unquote them, which would push STORY-011 past 400 words.~~ Left as they are, on your answer.
- ~~The fresh grade of the set.~~ Graded: fail.
- ~~After this fail: rework, your own edits again, or switch the stories station off in `factory/line.yaml`? Recommended: your own edits, as each minor is a wording, marker or table fix and only finding 5 changes meaning.~~ Answered 2026-12-20: "Same again: draft a fix for each of the nine, and for everything the new set check flags, show me each line before and after, and I'll make them my own edits." The drafts are in RUN-2026-12-20-18, applied to nothing yet.
