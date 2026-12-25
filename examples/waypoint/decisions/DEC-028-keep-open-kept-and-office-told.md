---
id: DEC-028
type: decision
title: Keep open set on a closed departure is kept, the office told
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-003, DEC-004]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md]
evidence: 0.50
updated: 2026-12-22
graded: pass
light: amber
---

# Keep open set on a closed departure is kept, the office told

## Decision

When a busy time has closed an outfitter departure and the office sets it to "keep open" while the feed still reads busy, the departure stays closed (rule 5), the choice is kept, and the office is told it applies from the next busy time. The busy times that held the departure closed when the choice was set keep it closed while the feed still reads busy, a feed that cannot be read included (rule 6); every other busy time is judged as the office chose, whether a read brings it or an edit moves the departure over it.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G25, who and where. Carried in PRD-001 D25, rule 3 and row 3 of who may change it. Widened by Sam Rivera, 2026-12-22, in grill session 9, G71, states and timing, from the source checks of STORY-006, STORY-007 and STORY-021 in RUN-2026-12-22-22.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- PRD-001 rule 3's last sentence keeps rule 5 above the office's choice: "it never reopens one that a busy time has closed while the feed still reads busy (rule 5)". [E: prds/PRD-001-guide-calendar-sync.md]
- RISK-001 R14 says an office can miss a shared departure, so an office that sets "keep open" on a closed departure may have found one it missed. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Kept, silently | A choice stored that the office was not told about [I] |
| B | Refused; the choice stays as it was | The office must remember to set it again [I] |
| C | Kept, and the office told it applies from the next busy time | One new line on the office's screen [I] |
| G71 A | For G71, the busy times that held it closed when the choice was set keep it closed while the feed still reads busy, a feed that cannot be read included; every other busy time is judged as the office chose, whether a read brings it or an edit moves the departure over it. Row 3 shows the failed-read notice beside rule 5's words while the feed cannot be read. | A departure the office keeps open can open while a busy time sits over it in another feed, once the times that held it are gone [E: factory/runs/RUN-2026-12-22-26/grill-transcript.md] |
| G71 B | For G71, rule 5 wins: any busy time in any connected feed keeps it closed while busy, and the choice applies only once no busy time holds it. | Row 3's "from the next busy time on, this departure stays open" is untrue for a shared departure, the case D25 was made for [E: factory/runs/RUN-2026-12-22-26/grill-transcript.md] |
| G71 C | For G71, leave the lines as they are. | STORY-006, STORY-007 and STORY-021 cannot be built to one result [E: factory/runs/RUN-2026-12-22-26/grill-transcript.md] |

## The choice

Option C. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "C." [E: Sam Rivera, 2026-12-21]

At G71, option G71 A in the table above, which busy times the choice covers. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-26/sam-review.md`: "A. The times the office saw when it chose keep holding the departure. Every time after that is the office's call, as keep open promised." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G25, row 3 ended: "An office that sets a departure to open after a busy time has closed it, while the feed still reads busy, sees the office words in rule 5, and the departure stays closed" [E: factory/runs/RUN-2026-12-20-25/questions.md] and said nothing of the choice. [I] |
| Trade-off | One new line on the office's screen, and rule 3, row 3 and one approved story change. [I] Since G71, a departure the choice covers can open while a busy time sits over it in another feed, which is what keep open means for a shared departure. [I] |
| Confidence | Low (0.4), no higher than DEC-003 (0.4), which gives the office the per-departure choice. Offices expecting a refused action to change nothing would lower it. [I] |
| Check date | 2027-06-30: Sam Rivera asks each pilot outfitter's office, at the week-six read, whether it set "keep open" on a departure a busy time had closed, whether the choice then applied from the next busy time as it was told, and whether it had expected the choice to change nothing. Support's record of pilot double-bookings (DEC-002-C9) holds double-bookings only, and a closed departure takes no booking, so it cannot show the case. |

## Change log

- 2026-12-22: Options and The choice: G71's three options are added as their own rows, G71 A to G71 C, and The choice's G71 sentence points at G71 A, so G71's answer no longer reads as G25's A, the opposite of this call. From the grade of sessions 8 and 9 in RUN-2026-12-22-28, finding 5, drafted in RUN-2026-12-22-26, round 3, on Sam Rivera's yes. The call is unchanged. Graded none until its re-grade.
- 2026-12-22: Decision, Decided by, The choice and Trade-off: the busy times that held the departure closed when the choice was set keep it closed, a broken feed included, and every other busy time is judged as the office chose, after a read or an edit (PRD-001 D25), from PRD-001's grill session 9, G71, and the source checks of STORY-006, STORY-007 and STORY-021, drafted in RUN-2026-12-22-26, on Sam Rivera's yes; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.
- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Check date reads what each pilot office says at the week-six read, since a closed departure takes no booking and support's record holds double-bookings only (R7-19); Context's line on a missed shared departure drops "usually" and gives RISK-001 R14 as its reasoning (R7-20).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G25, as a root decision of PRD-001 (D25). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
