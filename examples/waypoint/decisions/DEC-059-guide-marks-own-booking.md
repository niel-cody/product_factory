---
id: DEC-059
type: decision
title: The guide marks a busy time as their own Waypoint booking
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, DEC-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-03-17-data-protection-adviser-second-note.md, signals/2027-03-18-engineering-price-for-the-new-rules.md, factory/runs/RUN-2027-03-18-1/sam-answers.md, factory/runs/RUN-2027-03-10-1/grill-transcript.md]
evidence: 0.48
updated: 2027-03-19
graded: pass
light: amber
---

# The guide marks a busy time as their own Waypoint booking

## Decision

When a busy time overlaps a departure that has a booking or a held seat, the guide can say it is that Waypoint booking, copied into their calendar. Waypoint then ignores that busy time for that departure. If the busy time changes, it counts again and the guide is asked. The departure reopens at the next read, and each calendar entry needs its own mark. The adviser allows the mark, deleted with its busy time, and allows the time a departure closed for the pilot only, deleted with the pilot counts.

Decided by Sam Rivera, 2027-03-10, in grill session 1, G1 and G10, and completed on 2027-03-18. Carried in PRD-002 D1, D10 and D12, rules 5, 7, 15, 24 and 29, and the connect screen.

Status: held · confidence medium (0.5) · check date 2027-06-30

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The adviser wrote: "Keep the start and end of each busy time and nothing else about the event." [E: signals/2027-02-25-data-protection-adviser-note.md]
- A guide's mark is something more about that event, so it needed the adviser's word. [I] The answer: "You may keep it." [E: signals/2027-03-17-data-protection-adviser-second-note.md] On the closing time: "Keep it for the pilot only, delete it with the pilot counts, and tell the guide." [E: signals/2027-03-17-data-protection-adviser-second-note.md]
- Without a title, Waypoint cannot tell a copied booking from a private sale at the same hours. [I]
- The 50 pilot guides took 1,240 bookings in 12 weeks. [E: signals/2027-02-26-pilot-guides-booking-data.csv] That is about two each a week. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| G1 A | The guide marks the busy time and the departure reopens | Seats wait for the guide [I] |
| G1 B | Waypoint ignores a busy time with exactly the departure's hours | Fails on loosely typed times, and misses a private client sold for those hours [I] |
| G1 C | The departure stays closed | The seats left on it [I] |
| G10 A | Ask the adviser about the mark and the time a departure closed | One more answer to wait for [I] |
| G10 B | Keep neither | Copied bookings stay closed, and payments after a close cannot be counted [I] |

## The choice

G1, option A: "A. Only the guide knows. If that busy time later changes, ask them again." [E: Sam Rivera, 2027-03-10]

G10, option A, with a fallback: "A. Ask. If the adviser has not answered by 19 March, we drop the mark and copied bookings stay closed." [E: Sam Rivera, 2027-03-10] On reading the record, Sam Rivera said yes to dropping both. The adviser answered on 17 March, so the fallback was not needed.

On the closing time: "With the counts, 30 June. And cut that screen to two sentences." [E: Sam Rivera, 2027-03-18] On two entries with the same hours: "A. Every entry gets its own mark." [E: Sam Rivera, 2027-03-18]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G1, rule 15 let nobody reopen a departure while its time was busy. [I] |
| Trade-off | Seats on a copied booking's departure wait until the guide answers and the next read runs, and a guide who marks a real sale by mistake reopens a taken time. [I] |
| Confidence | Medium (0.5): the adviser allows it, but nobody has watched a guide use it. The prototype sessions would raise or lower it. [I] It takes three days to build. [E: signals/2027-03-18-engineering-price-for-the-new-rules.md] |
| Check date | 2027-06-30: for each pilot double-booking, support asks the guide whether they had marked that entry as a Waypoint booking. |

## Change log

- 2027-03-19: the check date now asks each guide, and the build cost cites its source, after the grade in RUN-2027-03-18-1.
- 2027-03-18: the adviser's answers, the deletion dates and the one mark per entry added; the confidence and check date moved to match, on Sam Rivera's answers in RUN-2027-03-18-1.
- 2027-03-10: written in RUN-2027-03-10-1 from PRD-002's grill session 1, as a root decision of PRD-002. Graded none until it goes to a grader.
