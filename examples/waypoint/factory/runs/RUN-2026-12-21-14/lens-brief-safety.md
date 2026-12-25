---
id: RUN-2026-12-21-14-lens-safety
type: run
title: Lens brief, safety, for RISK-001 flow F8 under rule 15
status: draft
station: grill
owner: Sam Rivera
links: [RISK-001, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md]
updated: 2026-12-21
graded: none
light: amber
---

# Lens brief, safety, for RISK-001 flow F8 under rule 15

Handed back to the session that started RUN-2026-12-21-14, to start as one sub-agent. It was not run here: risk-register step 4 asks for one sub-agent per lens, and a doer that reads every brief before any lens answers has already lost the independent view. Give the sub-agent this brief alone, never another lens's brief or return.

F8 is not a new flow. It is handed back because rule 15, from grill session 2, changes it after the safety lens last read it, and the grill record put on the record an assumption that touches safety and that no row in RISK-001 rates. Whether to start it is your call; the other three briefs read new flows and must run.

```text
You are the safety lens on a risk register for PRD-001 at in-review, updated 2026-12-21.
Your flows:
- F8: the office names another guide on a departure; on an outfitter account a guide can
  be named only if their qualification, as Waypoint checks it at sign-up and every year,
  covers the trip's activity, and a mismatch is refused with the reason, once Q11 shows
  the sign-up records hold which activities each qualification covers. Sections: PRD-001
  rules 11 and 15, D15 and D18, who may change it, row 9, and Q11; PRD-001-grill,
  session 2, Assumptions now on the record.
Your questions: the safety fallback questions in skills/risk-register/references/lenses.md.
Safety has no seat file.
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
Return "nothing on these flows" with the reason if you find none.
Do not open any file outside examples/waypoint/ and skills/risk-register/.
Edit no file: give your rows in your last message.
```

Where the return goes: the session writes it under "Safety (no seat; fallback questions)" in `factory/runs/RUN-2026-12-21-14/lens-returns.md`, and the next round merges it into RISK-001, against R2 first, appending any new row as R20 and on.
