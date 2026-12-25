---
id: RUN-2026-12-20-3-audit
type: run
title: Label audit of PRD-001 before handover
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001, IDEA-002]
sources: [signals/2026-11-30-booking-funnel.csv, signals/2026-12-14-double-booking-cause-review.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-20-competitor-pricing.md, context/strategy.md, context/glossary.md, context/personas/README.md, decisions/DEC-002-guide-calendar-sync-verdict.md, research/RES-002-guide-calendar-sync.md, ideas/IDEA-002-guide-calendar-sync.md]
updated: 2026-12-20
graded: none
light: green
---

# Label audit of PRD-001 before handover

Every labelled line in `prds/PRD-001-guide-calendar-sync.md` was read with the file it cites open. Each was checked for saying only what that file says, one claim per label, and quotes word for word. No line cites a run's `input.md`. The funnel figures were recomputed from the weekly rows: 230 of 8,337 in the last four weeks (1,996 + 2,052 + 2,121 + 2,168 bookings; 48 + 57 + 62 + 63 double-bookings). The workspace quote check ran clean on the PRD. The evidence share was recounted from the labels afterwards: 75 evidence (two of them Sam Rivera's answers), 13 inference, 4 assumption, 0.82.

The IDEA-002 additions (a link and a change log line) carry no labels, so its share of 0.71 is unchanged.

## Changed lines

| Where | Before | After | Reason |
|---|---|---|---|
| Why, opening | "Most guides keep their real availability outside Waypoint and type a copy into it." cited to the interviews | The strategy's own wording, cited to `context/strategy.md` | The interviews hold six guides; "most guides" is the strategy's reading of them |
| Why, opening | One label for the 2.4% to 2.8% climb and the seven in ten share | Two lines, one label each | One claim per label |
| Why, line 1 | "began in a calendar that publishes a feed and was not a seat count" | "began in a place that publishes a feed and were not seat counts on a shared departure" | 14 of the 61 began in outfitters' booking systems, which the review does not call calendars |
| Users, PER-004 | "Books the seats that get cancelled; one double-booked traveller plans weekends around these trips." | The second clause only | The first clause was not in the cited ticket |
| Users, PER-003 | One label for selling only on Waypoint and needing sync later | Two lines, one label each, the second in the interview's terms | One claim per label |
| Goals, note under the table | One label on the review for the funnel's counting rule and the baseline moving | One inference pointing to Problem and Q9 | The counting rule is the glossary's, and the move is reasoned, not stated |
| Risks, regulation | "Freelance guides on an outfitter account may connect a personal calendar that also holds work for other outfitters." | What the interview says (each freelance guide keeps a personal calendar because they work for other outfitters), then the consequence as an inference | The interview says nothing about connecting |
| Order, step 1 | One label on the strategy for the freeze and for both steps being able to run in it | The freeze as evidence, the conclusion as inference | The strategy does not mention the grill or the prototype |
| Q4 confidence | "PER-002 backs a read only if the office keeps control" | "the council gave the office the choice (DEC-002-C1) but did not say what happens before it chooses" | The PRD does not cite the council transcript, and DEC-002 records the change, not that condition |
