---
id: RUN-2027-03-19-1-outputs
type: run
title: Outputs of RUN-2027-03-19-1
status: draft
station: prototype
owner: Sam Rivera
links: [DES-001, PRD-002]
sources: [designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-03-19
graded: none
light: amber
---

# Outputs of RUN-2027-03-19-1

## Written

- DES-001: `designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md`, with 20 screens, the map and a screenshot of each
- Track record: one row for DES-001

## Checked

- `check-prototype.mjs` passes.
- In a browser: lowest text contrast 6.5 to 1, nothing wider than 390 pixels, every control reached by Tab in order, no request off the machine.

## Grade

None yet.

## Waiting for Sam Rivera

- Link DES-001 from PRD-002, which was being graded during this run. Two changes:
  - In `links`, after `MOD-002`, add: `, DES-001`
  - At the end of the Related line, add: ` · [Prototype](../designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md)`
- Answer Q-P1 to Q-P12 in DES-001.
- Agree the design review date. 2027-03-22 is proposed, the day the build is due to start.
- Turn the prototype station on in `factory/line.yaml`. It is still off.
