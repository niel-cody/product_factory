---
id: DEC-006
type: decision
title: No outfitter feed is read before the office sees its list
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md]
evidence: 0.50
updated: 2026-12-22
graded: pass
light: green
---

# No outfitter feed is read before the office sees its list

## Decision

On an outfitter account, the office is shown its undecided departures when any feed on the account is first connected, and no feed is read until it has seen them. Checking a link as it is connected, which fetches it once, keeps nothing from it and closes nothing, is not a read, so a link that cannot be read is refused at once. The office is reminded after two working days, and the pilot records how long offices take.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G5, states and timing. Carried in PRD-001 D5, rule 10, Scope (choose per departure for an outfitter) and the last row but one of Goals and success metrics. Narrowed by Sam Rivera, 2026-12-22, in grill session 9, G72, states and timing, from the source check of STORY-009 in RUN-2026-12-22-22; carried also in Scope, Connect a feed.

Status: held · confidence medium (0.5) · check date 2027-06-30

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- A guide's own feed can be connected before the company feed, and reading it at once would close shared departures the office never saw. [I]
- Scope reads: "A link that cannot be read is refused at once, with the reason, and nothing is saved." [E: prds/PRD-001-guide-calendar-sync.md] Refusing an outfitter's link at once needs a check before the office has seen its list. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The list is shown when any feed is first connected; no feed is read until the office has seen it | A slow office delays the guide's protection [I] |
| B | The list is shown only when the company feed is connected | A guide's busy times close departures the office never saw [I] |
| C | A guide's feed applies only once the company feed is connected | A guide is unprotected for as long as the office waits to connect [I] |
| G72 A | For G72, yes: checking a link as it is connected fetches it once, keeps nothing from it and closes nothing, so it is not a read under rule 10. | One fetch of the link before the office looks [E: factory/runs/RUN-2026-12-22-26/grill-transcript.md] |
| G72 B | For G72, no: on an outfitter account the link is saved unchecked, and a link that cannot be read shows as broken at the first read after the office has seen its list. | The office or guide learns of a bad link days later, and Scope's refusal holds for solo guides only [E: factory/runs/RUN-2026-12-22-26/grill-transcript.md] |
| G72 C | For G72, leave the lines as they are. | STORY-009 cannot be built to one result [E: factory/runs/RUN-2026-12-22-26/grill-transcript.md] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "... G5: A. The office is shown its undecided departures when any feed on the account is first connected, and a guide's calendar is read only after the office has seen that list. Give the office a reminder after two working days, and record how long offices take in the pilot, because a slow office leaves a guide unprotected." [E: Sam Rivera, 2026-12-20]

At G72, option G72 A in the table above, a check as a link is connected is not a read. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-26/sam-review.md`: "A. A check that keeps nothing and closes nothing is not a read, and a guide with a bad link should hear at once." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G5, the office was shown its undecided departures "When the office first connects the company feed". [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | A guide on an outfitter account is unprotected until the office has looked at the list. [I] Since G72, each link is fetched once as it is connected, before the office looks, and nothing from it is kept. [I] |
| Confidence | Medium (0.5): no office has been asked to look at such a list, so how long they take is unknown. The pilot's working-days row would raise or lower it. [I] |
| Check date | 2027-06-30: the pilot row "Working days from the first feed connected on a pilot outfitter account to the office seeing its undecided departures". |

## Change log

- 2026-12-22: Options and The choice: G72's three options are added as their own rows, G72 A to G72 C, and The choice's G72 sentence points at G72 A, so G72's answer no longer reads as G5's A. From the grade of sessions 8 and 9 in RUN-2026-12-22-28, finding 4, drafted in RUN-2026-12-22-26, round 3, on Sam Rivera's yes. The call is unchanged. Graded none until its re-grade.
- 2026-12-22: Decision, Decided by, Context, The choice and Trade-off: checking a link as it is connected, which keeps nothing and closes nothing, is not a read, so a link that cannot be read is refused at once (PRD-001 D5), from PRD-001's grill session 9, G72, and the source check of STORY-009, drafted in RUN-2026-12-22-26, on Sam Rivera's yes, with this line on Sam Rivera's change to S9-7, applied in Sam Rivera's words; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G5, as a root decision of PRD-001 (D5).
