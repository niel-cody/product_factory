---
id: RUN-2026-12-21-14-lens-operations
type: run
title: Lens brief, operations, for RISK-001 flows F17 to F19
status: draft
station: grill
owner: Sam Rivera
links: [RISK-001, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md]
updated: 2026-12-21
graded: none
light: amber
---

# Lens brief, operations, for RISK-001 flows F17 to F19

Handed back to the session that started RUN-2026-12-21-14, to start as one sub-agent. It was not run here: risk-register step 4 asks for one sub-agent per lens, and a doer that reads every brief before any lens answers has already lost the independent view. Give the sub-agent this brief alone, never another lens's brief or return. The flows come from item R11-12 in `drafts.md`, which waits for Sam Rivera's yes; the lens can run before that answer, since it reads only PRD-001.

```text
You are the operations lens on a risk register for PRD-001 at in-review, updated 2026-12-21.
Your flows:
- F17: an edit to a departure's date, start time, length or meeting point judges overlap
  again at once against the busy times already held, closing the departure or lifting a
  close, on an outfitter departure as the office has chosen; a checkout under way when an
  edit closes the departure is left to today's behaviour. Sections: PRD-001 rule 2 and D20;
  PRD-001-grill, session 2, Assumptions now on the record.
- F18: paying for a seat held before a read or a guide's leaving closes the departure is
  refused as a new booking; the held seat shows as a clash, and the guide, not Waypoint,
  tells the traveller. Sections: PRD-001 rules 4 and 11 and D21.
- F19: a checkout already started when a guide's leaving closes the departure completes,
  its deposit is taken, and its booking stands with no new notice to the office.
  Sections: PRD-001 rule 11 and D22.
Your questions: councils/seats/operations.md and councils/seats/customer-success-and-support.md.
Their challenge questions and what would make them say no replace the fallback questions in
skills/risk-register/references/lenses.md.
Industry rules: none named. examples/waypoint/.factory/config.yaml names "marketplaces",
which has no starter in this install; read the constraints in
examples/waypoint/context/strategy.md and the signals PRD-001 cites.
Scales and the swap test: skills/risk-register/references/scales.md.
Read examples/waypoint/prds/PRD-001-guide-calendar-sync.md as it stands, its grill record
examples/waypoint/prds/PRD-001-grill.md, and the files they cite. Do not read
examples/waypoint/prds/RISK-001-guide-calendar-sync.md or anything in
examples/waypoint/factory/runs/RUN-2026-12-21-14/, so your view stays your own.
Return each risk as one row: flow and section, what goes wrong, who is hurt and how,
likelihood with its evidence or "judgement", impact with its evidence or "judgement",
the control today cited or "no control", a proposed control and its cost.
Also say, for each flow, whether it lets a customer ask support for something a rule
forbids, such as paying for a held seat on a closed departure, so a set reply can be drafted.
Return "nothing on these flows" with the reason if you find none.
Do not open any file outside examples/waypoint/, skills/risk-register/ and the seat files
named above. Edit no file: give your rows in your last message.
```

Where the return goes: the session writes it under "Operations (seats: operations; customer success and support)" in `factory/runs/RUN-2026-12-21-14/lens-returns.md`, and the next round merges it into RISK-001, appending any new row as R20 and on, and drafts any set reply it calls for (risk-register step 7).
