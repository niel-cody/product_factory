---
id: RUN-2026-12-20-2-audit
type: run
title: Label audit of DEC-002 before handover
status: draft
station: verdict
owner: Sam Rivera
links: [DEC-002, IDEA-002]
sources: [signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/personas/README.md, research/RES-002-guide-calendar-sync.md, decisions/DEC-001-private-group-departures-verdict.md]
updated: 2026-12-20
graded: none
light: green
---

# Label audit of DEC-002 before handover

Every labelled line in `decisions/DEC-002-guide-calendar-sync-verdict.md` was read with the file it cites open. Each line was checked for saying only what that file says, one claim per label, and quotes word for word at any length. No line cites a run's `input.md`. Members' words point to the council transcript with no label. The funnel figures were recomputed from the weekly rows (24,975 bookings, 656 double-bookings, 921 guide cancellations; 203 of 8,408 and 230 of 8,337). The workspace quote check then ran clean on the decision. The evidence share was recounted from the labels afterwards: 57 evidence, 56 inference, 0 assumption, 0.50.

The IDEA-002 additions (a link, a change log line and a Verdict section) carry no labels, so its share of 0.71 is unchanged.

## Changed lines

| Where | Before | After | Reason |
|---|---|---|---|
| Not in the room, first seat line | "the call commits time from a team of nine engineers and two designers that three bets share. [E: context/strategy.md]" | "the team is nine engineers and two designers, and the strategy makes three bets. [E: context/strategy.md]" and a new line "A Go commits part of that team's time to one bet. [I]" | The strategy holds the team and the bets; what the call commits is an inference |
| Not in the room, first-time traveller ticket | "The first flagged double-booking ticket came from a couple on their first booking" | "One of the six flagged double-booking tickets came from a couple on their first booking" | The export does not rank tickets; "first" read as a fact the file does not state |
| PER-007 finding, competitor line | One line for SummitSeat's import and Trailhaus's 15-minute read | Two lines, one claim each | One claim per label |
| Evidence item 5 | Sources: glossary and support export | Adds [I] | "none of which a read touches" is the chair's reasoning, not in either file |
| Evidence item 10 | Source: interviews | Adds [I] | "may overstate the share who copy by hand" is an inference from the recruitment note |
| Evidence item 11 | "so a guide with no other channel has no external calendar to read" | "so a guide who sells only on Waypoint has no sales elsewhere for a read to catch", with [I] added | The glossary counts a roster as an external calendar, and the new guide keeps a shop rota, so the first wording said more than the files allow |
| Evidence item 13 | Source: cause review | Adds [I] | "which moves those sales into a place a read can see" is the chair's reasoning |
| Under the evidence table, tourist office line | One [E] line holding the clash and the call not to enter it again | An [E] line for the clash and an [I] line for the call | The interview holds the clash; the one fact, one row call is inference |
| Under the evidence table, roster app line | One [E] line holding the roster app and the call not to enter it again | An [E] line for the roster app, in the interview's terms, and an [I] line for the call | As above |
| Related ideas, IDEA-001 row | One [E] label covering the difference between the ideas, DEC-001-C7 and "this verdict sets when IDEA-001 can be built" | [I] for the difference, [E] for DEC-001-C7, and [I] for "this verdict bears on when IDEA-001 can be built" | DEC-001 holds only C7; "sets" also said more than C7 allows, so it became "bears on" |

Frontmatter: `evidence` set to 0.50 from the recount.
