---
id: RUN-2027-03-24-2
type: run
title: Cut PRD-002 into six stories
status: draft
station: stories
owner: Sam Rivera
links: [PRD-002, MOD-002, DES-001, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, signals/2027-03-04-engineering-estimate.md, signals/2027-03-18-engineering-price-for-the-new-rules.md, signals/2027-03-22-engineering-price-after-design-review.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, signals/2027-03-24-engineering-sizes-for-six-stories.md]
updated: 2027-03-24
graded: none
light: green
---

# Cut PRD-002 into six stories

Asked: cut PRD-002 into stories, steps 1 to 4 of `prd-to-stories`. The source check and the grade come after.

- **Release:** 50 invited solo guides connect their calendars.
- **State:** PRD-002 passes the size check, and its grill record has no open branch.
- **Story owner:** Sam Rivera. **Tester:** Ellis Marr. Both approve the tests.
- **Not found:** no code repository is named, so no brief names a module.
- **Existing stories:** STORY-001 to STORY-025 belong to PRD-001 and are superseded. None is replaced one for one.

## The cut

Approved by Sam Rivera on 24 March 2027. The days are the lead engineer's (`signals/2027-03-24-engineering-sizes-for-six-stories.md`).

| Story | Title | Size | What a person can now do | Rules it owns | Confidence |
|---|---|---|---|---|---|
| STORY-026 | Connect a calendar so busy times close departures | M, 5 days | A guide pastes a link and sees busy departures close | 1 to 6, 8 to 12, row 3 | medium (0.5): at the five-day limit |
| STORY-027 | Reopen a departure when the calendar frees | M, 4 days | A guide's freed dates go back on sale by themselves | 15, 16, 21, 28, row 2 | medium (0.6) |
| STORY-028 | Tell the people a closed departure affects | M, 5 days | A guide hears of each clash, and a late payer is told to check | 13, 14, 22, 25, 30 | medium (0.5): at the five-day limit |
| STORY-029 | Find the closes a calendar should not have made | M, 5 days | A guide marks their own booking, and Sam Rivera reads the pilot counts | 23, 24, 29 | medium (0.5): at the five-day limit |
| STORY-030 | Keep dates closed while a calendar cannot be read | M, 3 days | A guide sees a failed read, and nothing reopens by mistake | 17, 18, 19 | medium (0.6) |
| STORY-031 | Remove a calendar after seeing what reopens | M, 4 days | A guide leaves, or adds a second guide, with no surprise on sale | 7, 20, 26, 27, row 1 | medium (0.6) |

All 30 rules and all four scope lines are owned once. Confidence would move if a story grows past five days in build.

## What changed from the suggested cut

The clash list, its message and the mark come to more than five days together: the mark is priced at 3 days and the message at 1.5, before the list. So the mark moved to its own story, and took the pilot counts with it, because a marked close leaves the count. The late payer joined the clash story, because rule 14 joins the two.

STORY-029 holds a guide's mark and a pilot count. Sam Rivera keeps them together, because the marks are why the counts matter.

## Order

1. Until 2 April, only work with no screens: safe link storage and the 30-minute run, which sit outside the stories, then STORY-026's read and overlap, STORY-027's reopening, STORY-029's counts and closing times.
2. From 5 April, once five guides have tried the prototype: STORY-026's screens, then STORY-027 to STORY-031 in number order.

STORY-026 stands alone. STORY-027, STORY-028 and STORY-030 wait only on it. STORY-029 waits on STORY-027 and STORY-028, and STORY-031 on STORY-027.

The trade-off: with STORY-026 alone, a date the calendar closes does not open again by itself until STORY-027 is built.

## Sam Rivera's answers

Sam Rivera approved the cut and answered all seven questions on 24 March 2027, in [sam-answers.md](sam-answers.md).

| # | Question | Answer | Applied |
|---|---|---|---|
| 1 | What a guide reads when a link opens nothing | New words | STORY-026 AC3 and E2 |
| 2 | A held seat's button | Rule 24's one label | STORY-029 AC1, and DES-001 now matches |
| 3 | One of two busy times behind a close is marked | The close stays in the count | STORY-029 AC6 and E10 |
| 4 | Who tests | Ellis Marr. Both approve the tests | Every story's Done line |
| 5 | The sizes | The engineer sized the six at 26 days, and none needs splitting | The cut above. The other six days sit outside the stories |
| 6 | Seeing who is still connected | The engineer reads it from the data each week | No story |
| 7 | The 14 days' notice if sync stops | Written in July, if that is the decision | No story |
