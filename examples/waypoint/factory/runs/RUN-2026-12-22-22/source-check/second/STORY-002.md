```
STORY-002 source check
Fails:
- g · Out of scope, "What the read stores", hands off Rule 1 with "kept: none", but AC3 and AC5 lean on Rule 1's second sentence: "Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24)". D24's own Why says "D11 and D17 cannot work without the form". An all-day time must stay a date for AC3 to read it in local time, and a zone-less time must stay a clock time for AC5 to read it in local time. E3 also leans on Rule 1's first sentence through "the tentative mark: STORY-001 AC4". Name the parts kept, by id or as Rule 1's first and second sentences, with the criteria and rows that use them (AC3, AC5, E3 to E5, E8), and cite D24 beside D11 and D17 where they rest on it.
- g · Rule 2's second sentence has three copies that disagree. Out of scope, "Plain overlap", hands off only "its first sentence and the first clause of its third" and keeps "the second sentence"; the Constraints row says "Tested here: its second sentence". The brief's Hands off gives STORY-001 "the first clause of its second" as well, and STORY-001's Rule 2 row keeps "the first sentence and the first clause of the second and third". E1 to E8 lean on that clause too (09:00 + 4 hours = 13:00). Write one reading in all three places: that this story keeps the second sentence, the first clause shared with STORY-001, and change the Hands off line to "its first sentence and the first clause of its third", as Out of scope has it.
- g · The kept cells do not list exactly what uses each part. Out of scope, "Plain overlap", gives "the fourth to seventh (AC1 to AC5; E1 to E8)", yet the Constraints row says the seventh "is a limit no criterion tests, shown in E1 (D1)", so AC1 to AC5 do not keep it. The same cell gives the second sentence as used by "AC1, AC3 to AC6; E1, E2, E5 to E9", leaving out AC2 and E3, whose tentative time 11:00 to 12:00 overlaps only because E1's departure runs to 13:00. List each sentence with its own users: fourth (AC1, AC2; E1 to E5, E7, as "all-day times included" sits there), fifth (AC3, AC4; E4 to E7), sixth (AC5; E8), seventh (E1 only).
- a · Scope, Show the read's state, gives the words for a closed date: 'Closed dates read "Busy (connected calendar)".' The size line ("each edge row closes or leaves open a departure on screen") and the end-to-end test ("sets each as its row says, on screen") check the state on screen, but the story neither quotes those words with their PRD line nor names the story that holds their test. Quote them once, in full, in the end-to-end row or a criterion, or name their test home.
Conflicts:
- none
Not read:
- none. Sibling stories opened only to confirm hand-offs: STORY-001 (Rule 1, Rule 2 and Scope rows, AC4, E2, E3), STORY-021 (Rule 2 row), STORY-010 and STORY-009 (Rule 3 rows), STORY-004 (Rule 4 row), STORY-006 (OQ1). Each holds what this story names, with a third story named where it passes a part on.
Passes: b, c, d, e, f, h
```

Notes on the passes:

- b: the Rule 2 and Scope quotes match PRD-001 word for word. Each criterion's citation (Rule 2 with D1, D7, D11 or D17) fits the decision file it rests on (DEC-013, DEC-008, DEC-012, DEC-019).
- d: the four edge rows are there (E1 and E7 end at the minute, E2 starts at the minute, E4 and E5 are all-day, E9 covers several days). AC2 covers both busy and tentative times.
- e: Q3 is not answered by any source. AC2, AC4 and AC5 and their rows carry STORY-006 OQ1, and STORY-006 OQ1 quotes Q3 with the grill assumption on time zones. No criterion rests on a PRD line marked open.
- f: every value is copied, calculated with the sum shown, or marked illustrative. Paris at UTC+1 and Auckland at UTC+13 on 13 March 2027 are right, and so are the brief's 28 March clock change and E5 to E8's sums.
- h: no rule in an uncited section changes a criterion's result. D23's zone line (Show the read's state) changes no overlap result.
