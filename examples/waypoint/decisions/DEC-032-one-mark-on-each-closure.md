---
id: DEC-032
type: decision
title: A closure counts as needless only if no firm busy time held it
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-008, DEC-029]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-008-tentative-and-all-day-times-close.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions-2.md]
evidence: 0.42
updated: 2026-12-21
graded: pass
light: amber
---

# A closure counts as needless only if no firm busy time held it

## Decision

When a read that works finds the last busy time holding a closure gone from the feed or shown free, the closure ends, and rule 14's second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point. To know that, Waypoint keeps one mark on each closure while the closure lasts, with no time, for pilot guides only; the mark is named in the adviser's question (Q2) and deleted with the counts. So a tentative time that firms up, is marked tentative again and then goes leaves its closure uncounted (PRD-001 D32, which settles D27).

Decided by Sam Rivera, 2026-12-21, in grill session 2, G31, states and timing, after the G26 answer (`decisions/DEC-029-count-a-departure-once.md`) left the second count without a meaning. Carried in PRD-001 D31, rules 1 and 14, Scope (Read busy and free times only), the Goals note on the tentative row, Risks (Personal data) and Q2.

Status: held · confidence medium (0.5) · check date 2027-02-26

## Context

- DEC-002-C7 reads, word for word: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-008 sets the pilot's one-in-ten trigger: "The pilot counts closures from tentative times that never firmed up, and above one in ten rule 2 is looked at again." [E: decisions/DEC-008-tentative-and-all-day-times-close.md]
- A closure a firm busy time held was needed, whichever time went last. [I]
- Counting whenever a tentative time goes could push the second count past the first, once a closure is a departure going from open to closed. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Counted when the last busy time holding the closure goes while still marked tentative; no new field | Counts as needless a closure a firm time held, if the tentative time went last [I] |
| B | Counted when the closure ends, if no firm or firmed-up busy time held it; one mark on each closure | One mark per open closure, pilot guides only: new pilot data for the adviser [I] |
| C | As rule 14 read: whenever a tentative time goes, the closures it made count | The second count can pass the first [I] |

## The choice

Option B. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "B. The mark is fine for the pilot, as long as the adviser sees it in Q2 and it goes with the counts." [E: Sam Rivera, 2026-12-21] Asked again at G32 whether G27's case now counts, Sam Rivera answered: "A." [E: Sam Rivera, 2026-12-21] It is not counted.

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G31, rule 14's third sentence read: "When a read that works finds a time still marked tentative gone from the feed or shown free, whichever comes first, the second count goes up by the closures it made; that is the read at which rule 5 stops holding it as busy." [E: factory/runs/RUN-2026-12-20-25/questions-2.md] |
| Trade-off | One mark per open closure, pilot guides only, deleted when the closure ends or with the counts: new pilot data the adviser (Q2) reads. [I] |
| Confidence | Medium (0.5), no higher than DEC-029 (0.5), DEC-008 (0.5) or Q2 (0.5). The adviser's answer on the mark (Q2), then the two pilot counts at week six, would raise or lower it. [I] |
| Check date | 2027-02-26: the data protection adviser's answer (PRD-001 Q2), read for the mark; then 2027-06-30, the week-six read of the two pilot counts. |

## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it (R7-28).
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G31 and G32, as a root decision of PRD-001 (D31). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.
