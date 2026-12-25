---
id: REL-001-verdict
type: release
title: Verdict for calendar sync, release 1
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, MOD-002, DES-001, DEC-059, DEC-063, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, decisions/DEC-009-pilot-starts-by-12-may.md, signals/2027-02-25-data-protection-adviser-note.md, tests/STORY-026-basis.md, tests/STORY-027-basis.md, tests/STORY-028-basis.md, tests/STORY-029-basis.md, tests/STORY-030-basis.md, tests/STORY-031-basis.md, tests/STORY-026-results.md, tests/STORY-027-results.md, tests/STORY-028-results.md, tests/STORY-029-results.md, tests/STORY-030-results.md, tests/STORY-031-results.md, tests/STORY-026-coverage.md, tests/REV-006-accessibility.md, tests/REV-007-persona-uat.md, tests/REV-008-persona-uat.md, factory/runs/RUN-2027-03-26-1/sam-answers.md, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-07-2/scripted-run.txt, factory/runs/RUN-2027-05-10-1/retest.md, factory/runs/RUN-2027-05-10-1/evidence.md, factory/runs/RUN-2027-05-10-1/people-answers.md, factory/runs/RUN-2027-05-10-1/scripted-run.txt, factory/runs/RUN-2027-05-11-2/grader.md, factory/runs/RUN-2027-05-11-2/retest-2.md, factory/runs/RUN-2027-05-11-3/evidence.md, factory/runs/RUN-2027-05-11-3/sam-answers.md, factory/runs/RUN-2027-05-11-3/scripted-run.txt]
updated: 2027-05-11
graded: pass
light: amber
---

# Verdict for calendar sync, release 1

Verdict: Amber
Build: bc87c32, 2027-05-11
Why: no bug is open and 111 of 112 rows pass on bc87c32, but one part of STORY-029 S20 cannot be tried on the practice checkout.
Release decision: "Yes, on Amber. Release bc87c32 to the 50 invited guides on 12 May. Nobody else." Sam Rivera, 2027-05-11, [DEC-066](../decisions/DEC-066-release-1-goes-to-the-50-on-amber.md)

## Rows
| Row | Harm | Result | Build | Evidence | Looked at by | Finding |
|---|---|---|---|---|---|---|
| STORY-026 S01 | permission | pass | bc87c32 | "Connect a calendar" 0 times; the direct request 404; 0 calendars, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-026 S02 | personal data | pass | bc87c32 | The two things kept, and until when, above the button, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-026 S03 | personal data | pass | bc87c32 | Refused; 0 calendars; the link 0 in all 4 files, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-026 S04 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S05 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S06 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S07 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S08 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S09 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S10 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S11 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S12 | permission, personal data | pass | bc87c32 | Support reads "Busy (connected calendar)"; title, description, place and guest 0 in all 4 files and on 0 pages, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-026 S14 | personal data | pass | bc87c32 | The link on 0 of 15 pages and in 0 log lines; only the links file holds it, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-026 S15 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S16 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S17 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-026 S18 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F03 |
| STORY-026 S19 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F04 |
| STORY-026 S20 | personal data | pass | bc87c32 | Stored: start, end, tentative; hidden id 0 in all 4 files, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 | F22 |
| STORY-026 S21 | none | pass | bc87c32 | Open, then Closed, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F28 |
| STORY-026 S22 | none | pass | bc87c32 | Open, and still Open, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F28 |
| STORY-027 S01 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S02 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S03 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S04 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S05 | permission | pass | bc87c32 | The refusal in E4's words; Closed, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-027 S07 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S08 | permission | pass | bc87c32 | The refusal, with "It then opens by itself." 0 times; Closed by you, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-027 S09 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S10 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S11 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S12 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S17 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S13 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S14 | permission | pass | bc87c32 | 403 with the refusal; Closed, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-027 S16 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-027 S18 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F25 |
| STORY-027 S19 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F26 |
| STORY-028 S01 | money | pass | bc87c32 | 4 of 6 booked before and after; 1 clash beside 10:00 to 11:00, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-028 S17 | money | pass | bc87c32 | Four payments of £70 before and after; 0 refund messages, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-028 S18 | money | pass | bc87c32 | 409, "This date is closed."; 0 new checkouts, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-028 S03 | money, personal data | pass | bc87c32 | 6 of 6; the line on 2 pages, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-028 S05 | money, personal data | pass | bc87c32 | The line is in the 11:00 email, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-028 S06 | personal data | pass | bc87c32 | 1 message, three trips and dates, 0 clock times, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-028 S08 | none | pass | bc87c32 | 0 messages, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  |  |
| STORY-028 S09 | none | pass | bc87c32 | 1 message lists it, before and after; still on the list, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  |  |
| STORY-028 S19 | none | pass | bc87c32 | "No clashes", [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  |  |
| STORY-028 S10 | none | pass | bc87c32 | 0 messages, then 1, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  |  |
| STORY-028 S11 | none | pass | bc87c32 | 1 message, then 2, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  |  |
| STORY-028 S12 | personal data | pass | bc87c32 | The line is on the page, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-028 S13 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-028 S14 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-028 S15 | personal data | pass | bc87c32 | Both dates read "Closed" and nothing more, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-028 S16 | none | pass | bc87c32 | 0 on five pages and in the Outbox, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  |  |
| STORY-028 S20 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F11 |
| STORY-029 S01 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S02 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S04 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S05 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S06 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S07 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S09 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S10 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S11 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S12 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S13 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S14 | personal data | pass | bc87c32 | 25 and 1; 15 and 3; 0 dates or times, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-029 S15 | personal data | pass | bc87c32 | On 29 June, 3 closing times and 3 closes, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-029 S16 | personal data | pass | bc87c32 | On 1 July, closing times, counts and reopening times 0 in all 4 files, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-029 S17 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S18 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-029 S19 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F01 |
| STORY-029 S20a | personal data | pass | bc87c32 | Closing times 0 in all 4 files; the store matches a quiet run, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 | F10 |
| STORY-029 S20b | personal data | blocked | bc87c32 | By the practice checkout, which keeps unpaid ones for good. With one, 1 can be worked out; F35, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  | F35 |
| STORY-029 S21 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F22 |
| STORY-029 S22 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F23 |
| STORY-029 S23 | personal data | pass | bc87c32 | Nothing. Ids have no order; log lines from before 1 July: 0, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 | F31, F32, F34 |
| STORY-029 S24 | personal data | pass | bc87c32 | 1, then 0. The later one says "Opened Thu 1 July, 00:05", [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 | F33 |
| STORY-030 S01 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S02 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S03 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S04 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S05 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S06 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S07 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S08 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S09 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S10 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-030 S11 | none | pass | bc87c32 | 0 messages, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  |  |
| STORY-030 S12 | personal data | pass | bc87c32 | 1 message, "since Thu 13 May, 14:05"; link in it 0 times, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-030 S13 | none | pass | bc87c32 | Still 1 message, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  |  |
| STORY-030 S14 | none | pass | bc87c32 | 1 message, then 2, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |  |  |
| STORY-030 S15 | permission, personal data | pass | bc87c32 | Support sees the site and last read; failed try 0 times, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-030 S16 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F02 |
| STORY-031 S01 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-031 S02 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-031 S03 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-031 S04 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-031 S05 | personal data | pass | bc87c32 | 5 and 4 busy times, then 4; A's five 0 in all 4 files, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-031 S06 | personal data | pass | bc87c32 | The link and the mark 0 in all 4 files, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-031 S07 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-031 S08 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-031 S09 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-031 S10 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  |  |
| STORY-031 S11 | permission | pass | bc87c32 | Offers 0 for both guides; both requests 404; 0 calendars, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-031 S13 | personal data | pass | bc87c32 | 5 busy times, then 3; the two ended 0 in all 4 files, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-031 S14 | personal data | pass | bc87c32 | Busy time and mark held at 13:59; at 14:00 0 in all 4 files, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-031 S15 | permission | pass | bc87c32 | 403 twice with the refusal; still only A, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-031 S16 | personal data | pass | bc87c32 | The link in 1 file of the copy; after the start 0 in all 4 files, [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) | Ellis Marr, 2027-05-11 |  |
| STORY-031 S17 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F15 |
| STORY-031 S18 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F24 |
| STORY-031 S19 | none | pass | bc87c32 | its check passes, [run again](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) |  | F24 |

## Findings
| Id | What was seen | Oracle | Sort | From | Severity | Seen | Blocks | State | Goes to |
|---|---|---|---|---|---|---|---|---|---|
| F01 | A mark lands on a moved busy time (STORY-029-results F01) | STORY-029 AC4 | bug | code | medium | 5 of 5 | B1 | closed | BUG-001 |
| F02 | An unreadable entry counts as free (STORY-030-results F02) | STORY-030 AC1 | bug | code | high | 5 of 5 | B1 | closed | BUG-002 |
| F03 | An unknown time zone is read as local (STORY-026-results F03) | STORY-026 AC7 | bug | code | high | 5 of 5 | B1 | closed | BUG-003 |
| F04 | An hourly repeat is ignored (STORY-026-results F04) | STORY-026 AC5 | bug | code | high | 5 of 5 | B1 | closed | BUG-004 |
| F05 | Closes count 1 or 2 by connection order (STORY-029-results F05) | none | question | - | - | - | - | closed | BUG-009 |
| F06 | An unpaid checkout never ends (STORY-028-results F06) | none | question | - | - | - | - | closed | none: not in the real product |
| F07 | Paid for a moved date, unwarned (STORY-028-results F07) | none | question | - | - | - | - | closed | none: not in the real product |
| F08 | Back after paying: "Page not found" (STORY-028-results F08, REV-007 F01, REV-008 F03) | none | question | - | - | - | - | closed | none: not in the real product |
| F09 | A code is kept with each busy time (STORY-026-results F09, STORY-026-coverage T01) | PRD-002 rule 5 against rule 24 | question | - | - | - | - | closed | BUG-008 |
| F10 | Closing times outlast 30 June (STORY-026-coverage T10) | STORY-029 AC8 | bug | code | medium | 3 of 3 | B3 | closed | BUG-005 |
| F11 | No "Message your guide" button (REV-007 F04) | DES-001 screen 7.2 | bug | code | medium | 3 of 3 | no | closed | BUG-006 |
| F12 | Enter on a tick box removes the calendar (REV-006 A01, A02, A04) | none | question | - | - | - | - | closed | BUG-010, BUG-011, BUG-012 |
| F13 | No way to reach a clashing traveller (REV-007 F03) | none | question | - | - | - | - | closed | none: not in the real product |
| F14 | Who opens the counts, or lifts a hand close, is untested (STORY-026-coverage) | none | question | - | - | - | - | closed | Sam Rivera, by 2027-06-26 |
| F15 | Removal list shows an old date (STORY-031-results X03) | STORY-031 Must hold | bug | code | medium | 4 of 4 | no | closed | BUG-007 |
| F16 | A renamed entry loses its mark (STORY-029-results X02) | PRD-002 rule 24, both ways | question | - | - | - | - | closed | BUG-008 |
| F17 | Refuse a link already connected (STORY-026-results X05, REV-007 F02) | PRD-002 rule 2 | improvement | - | - | - | - | open | Sam Rivera, with the pilot results |
| F18 | Say it closed before paying (REV-007 F05, REV-008 F02) | DEC-063 | improvement | - | - | - | - | open | Sam Rivera, with the pilot results |
| F19 | Say `https://` is missing (REV-007 F06) | STORY-026 AC3 | improvement | - | - | - | - | open | Sam Rivera, with the pilot results |
| F20 | Say why before Reopen is pressed (REV-007 F07) | PRD-002 rule 15 | improvement | - | - | - | - | open | Sam Rivera, with the pilot results |
| F21 | Show answers when zoomed (REV-006 A03) | none | improvement | - | - | - | - | open | Sam Rivera, with the pilot results |
| F22 | A code is kept that guides are not told of (from F09, F16) | PRD-002 rule 5 | bug | code | medium | 2 of 2 | B2 | closed | BUG-008 |
| F23 | One close is counted twice when two calendars swap (from F05) | STORY-029 AC5 | bug | code | medium | 5 of 5 | B1 | closed | BUG-009 |
| F24 | Enter on a tick box removes the calendar (REV-006 A01) | WCAG 2.2 AA, 3.3.4 | bug | PRD | high | 3 of 3 | no | closed | BUG-010 |
| F25 | A past date is refused with no field marked (REV-006 A02) | WCAG 2.2 A, 3.3.1 | bug | PRD | medium | 3 of 3 | no | closed | BUG-011 |
| F26 | Departure pages share one title (REV-006 A04) | WCAG 2.2 A, 2.4.2 | bug | design | low | 4 of 4 | no | closed | BUG-012 |
| F27 | One entry swapped for another at the same hours, between two reads, keeps the mark (from F09) | none | question | - | - | - | - | closed | accepted for the pilot, below |
| F28 | A repeat is followed for two years only (STORY-026-results F28) | PRD-002 rule 9, as changed on 2027-05-11: the build keeps it | question | - | - | - | - | closed | PRD-002 rule 9; BUG-013, closed |
| F29 | Name the entry at fault when a calendar is refused (STORY-026-results F29) | PRD-002 rule 3 | improvement | - | - | - | - | open | Sam Rivera, with the pilot results |
| F30 | Say an entry is at fault when the link is fine (STORY-030-results F30) | STORY-030 AC4 | improvement | - | - | - | - | open | Sam Rivera, with the pilot results |
| F31 | A booking paid after a close keeps a mark after 30 June (STORY-029-results F31) | PRD-002 rule 29 | bug | code | medium | 2 of 2 | B3 | closed | BUG-005 |
| F32 | Ids that count up place a close between two payments (STORY-029-results F32) | PRD-002 rule 29 | bug | code | medium | 2 of 2 | B3 | closed | BUG-005 |
| F33 | A date keeps the time it reopened (STORY-029-results F33) | PRD-002 rule 29, as Sam Rivera reads it, 2027-05-11 | bug | code | medium | 3 of 3 | B3 | closed | BUG-005 |
| F34 | Log lines either side of a read show a close (STORY-029-results F34) | PRD-002 rule 29 | bug | code | medium | 2 of 2 | B3 | closed | BUG-005 |
| F35 | With a checkout nobody paid, a closing time can be worked out (STORY-029-results F35) | none for a stand-in | question | - | - | - | - | closed | accepted for the pilot, below |
| F36 | A guide cannot end a hold on a date they cannot run (REV-008 F01) | none | question | - | - | - | - | closed | Sam Rivera, with the pilot results |

## Questions
### Still to do, from Sam Rivera's answers
- Support sheet: ask the guide which entry has an odd time zone, and know that the link may be fine (F29, F30). Sam Rivera, through `launch-pack`.
- Pilot email: undo the mark if you swap a job (F27). Sam Rivera, through `launch-pack`.
- Support sheet: have the guide message a traveller whose seat is held, before they pay (F36). Sam Rivera, through `launch-pack`.
- Criteria for F14: Sam Rivera, by 2027-06-26.

### Answered earlier
Sam Rivera answered five questions on 2027-05-08 ([answers](../factory/runs/RUN-2027-05-08-1/sam-answers.md)).

### F31 to F35: What may point at a closing time after 30 June?
"Anything we keep that points at the time goes, and the rest is people's own." BUG-005 reopened, fixed and closed. The real checkout keeps no unpaid record: Ellis Marr tried it on 2027-05-11 ([answers](../factory/runs/RUN-2027-05-11-3/sam-answers.md)).

### The release
Sam Rivera withdrew the yes to d658402, which rested on a Green that did not hold, and released bc87c32 knowing it is Amber.

### F28: Is two years ahead enough for a repeat?
Yes, on 2027-05-11, with rule 9 changed to say so: "The spec should say what guides get, not what we meant." ([answers](../factory/runs/RUN-2027-05-10-1/people-answers.md)) BUG-013 closed.

### F09, F16: Keep the code that tells two entries apart?
"B, drop it." If the number of entries at the same hours changes, the marks there drop. BUG-008.

### F06, F07, F08, F13: Does the real Waypoint do these too?
No. Ellis Marr tried all four on 2027-05-09: "None of the four is ours to fix." BUG-006 stays: the design for this release promises that button.

### F12: Do we hold this product to WCAG 2.2 AA?
Yes, and "fix all three now, not only Enter." BUG-010 to BUG-012.

### F05: One close, or two, when one calendar clears as another turns busy?
One: "The date never went on sale, so it is one close." BUG-009.

### F14: Add criteria for who opens the counts and lifts a hand close?
Yes, "but not this week." Sam Rivera adds them by 2027-06-26, before release 2.

Those five improvements wait too, now with F29 and F30: "Bring them back with the pilot's results."

## Known faults accepted
| Finding | The owner's words | Name | Date |
|---|---|---|---|
| F27 | "Accept it. It needs a swap to the minute inside half an hour. Tell guides in the pilot email to undo the mark if they swap a job." | Sam Rivera | 2027-05-09 |
| F35 | "Accept it. We would have rung that guide in May." | Sam Rivera | 2027-05-11 |

## Builds tested
| Build | Date | Verdict | What changed |
|---|---|---|---|
| daedee1 | 2027-05-07 | Red | First build. 93 rows passed; seven bugs blocked: F01 to F04, F10, F22, F23 |
| d658402 | 2027-05-10 | Red | All twelve bugs fixed; 14 rows added; F28 is new and blocks |
| d658402 | 2027-05-11 | Amber | Same build. PRD-002 rule 9 now states the two-year limit, so F28 is no bug; S21 and S22 added, not run |
| d658402 | 2027-05-11 | Green | Same build. Sam Rivera agreed S21 and S22; both run by hand, and both pass |
| d658402 | 2027-05-11 | Red | Same build, after a failed grade. The Green is withdrawn: S20 fails, as the log dates each clash message |
| dcd3f19 | 2027-05-11 | Red | The log is fixed. S20 fails on F31 |
| 82998d8 | 2027-05-11 | Red | F31 is fixed; S23 added. It fails on F32 and F34 |
| bc87c32 | 2027-05-11 | Amber | F32 to F34 are fixed; S24 added. S20b is blocked by the practice checkout |

## Contract
- **Baseline:** 112 rows on bc87c32: 111 pass, 0 fail, 1 blocked, 0 not run.
- **Trade-off:** shipping now leaves the swap in F27, the rare case in F35, and an unhelpful message when one entry is at fault (F29, F30); waiting risks the 12 May start (DEC-009).
- **Confidence:** high (0.8) in the results. 70 rows rest on the scripted run alone. A real calendar export and a real screen reader would raise it.
- **Check date:** the next build, or 30 days after release.
