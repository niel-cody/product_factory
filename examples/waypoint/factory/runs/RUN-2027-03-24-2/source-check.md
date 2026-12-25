---
id: RUN-2027-03-24-2-source-check
type: run
title: Source check of STORY-026 to STORY-031
status: draft
station: stories
owner: Sam Rivera
links: [PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-03-24
graded: none
light: green
---

# Source check of STORY-026 to STORY-031

Six fresh readers, one for each story, each given only the story and PRD-002. Seven fails in all.

| Story | Check | What was wrong | Fix |
|---|---|---|---|
| 026 | b | Nothing says marked busy times are ignored, or where the mark lives | Out of scope names STORY-029 for marks, counts and closing times |
| 027 | b | Support, or anyone else, who tries to reopen a busy departure gets no words | AC3 and AC4 cover anyone who tries, with an example |
| 028 | a | The brief leaves a marked clash on the list | It also ends when every busy time behind it is marked |
| 029 | a | AC7 tests one in ten for each guide; DEC-008 tests all pilot guides together | AC7 says so |
| 029 | a | AC6 takes a marked close out of one count, not both | "Both counts" |
| 029 | b | Nothing says what undoing a mark does to the counts | Asked: see `sam-answers.md`. Rule 23 and an example now say |
| 030 | | No fails | |
| 031 | b | AC2 deletes the busy times on removal, and not the guide's marks | AC2 names the marks, and its test fails if one is kept |
