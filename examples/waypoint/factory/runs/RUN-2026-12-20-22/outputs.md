# Outputs of RUN-2026-12-20-22

## Outputs
- RISK-001, the PRD-001 risk register: `prds/RISK-001-guide-calendar-sync.md`, `status: draft`, `graded: none`, `light: amber`. 19 risks; 3 high impact with no control (R1, R2, R3); 8 more high impact with a control; 3 policy replies, drafts, unsent; 9 raised risks cut or merged, listed at its foot.
- Lens returns: `factory/runs/RUN-2026-12-20-22/lens-returns.md`.
- Self-audit: `factory/runs/RUN-2026-12-20-22/audit.md`.
- Track record: four rows appended to `record/track-record.md` at the end of the run, one for the register and one for each of R1, R2 and R3.
- PRD-001 is not changed.

## Grade
Not graded yet. A separate grader (`verify-before-send`) grades the register from the register, the prd station's `done_when`, the skill's definition of done and the sources, and writes `grader.md` here.

## Light applied
Writing the register: write-workspace-draft, Green. Three high-impact risks with no control: the gate's default, Amber. The PRD change below: amend-approved-artifact, Amber. Applied: Amber, until the grade is in.

## What happened
- Step 1: PRD-001 at approved, updated 2026-12-20; no earlier register. Step 2: 16 flows, each with its section; payouts, new roles and the safety call ruled out with where I looked.
- Step 3: the plan (flows and lenses) is in `input.md`. This is a test run, so the plan was written down and the run went on without waiting for a person to see it.
- Step 4: no sub-agent tool was available, so the five lenses ran in sequence in one context. The seat files were all read before the first lens ran, so the lenses were not fully independent; the register header says so and its confidence is held at low.
- The vertical starter named in `.factory/config.yaml` (`marketplaces`) does not exist in this install; the strategy and signals were used, as the skill says for a workspace with no starter.
- Steps 5 to 8: merged, cut, rated, policy replies drafted, labels audited, workspace check run. The register is left at `graded: none` for the grader.
- Workspace check: `node scripts/check-workspace.mjs examples/waypoint` prints pass. `node scripts/check.mjs workspaces voice scrub --no-site`: all pass.

## Waiting for the person

Nothing below is applied. Sam Rivera approves each exactly as drafted, or changes it, and nothing wider.

### A. R1, R2 and R3: high impact, no control (Amber)

Each needs Sam Rivera, the owner of PRD-001 and of each risk, to choose the proposed control (or another) or to accept the risk in their name on a date. The register accepts none of them.

| R | Risk | Proposed control and cost | Decide by |
|---|---|---|---|
| R1 | The feed link a guide pastes is kept to read again, and nothing in PRD-001 says who may see it or how it is kept; whoever reaches it can open the guide's whole calendar, other clients' names included | Treat the link as a secret: stored encrypted, never shown in full once pasted, never logged; a storage and display rule in the build and one line in who may change it | 2027-02-26 |
| R2 | When the office names another guide on a departure (D15), nothing checks that guide's award fits the trip's activity, and the two-working-day reminder after a guide leaves presses the office to name someone | Check the named guide's award against the trip's activity and refuse a mismatch with the reason; one lookup on one screen | 2027-02-26 |
| R3 | A zone-less busy time is read in the departure's local time (D17), so a guide whose calendar keeps another zone has the wrong hours closed and the real ones left open | Show the guide the zone a zone-less feed is read in and let them set it; one setting and one line of copy | 2027-03-05 |

If Sam Rivera takes a control, it is a change to an approved PRD and goes through `grill-me` or `write-prd`, as the skill says; this run drafts no PRD text for it.

### B. Link the register from PRD-001 (Amber: amend-approved-artifact)

File: `prds/PRD-001-guide-calendar-sync.md`. Three lines change and one change log line is added. Two conditions before it is applied:

- Apply only after RISK-001 is graded pass. Once PRD-001 links it, the workspace check fails unless RISK-001 is `graded: pass`.
- By this workspace's own precedent (the PRD-001 change log, RUN-2026-12-20-11), an approved PRD that changes goes back to `status: in-review` and `graded: none` for a fresh grade and Sam Rivera's approval again. Sam Rivera decides whether a link-only change needs that; if it does, the frontmatter lines `status`, `graded` and `light` change too.

1. Frontmatter, `links`.

Before:
```text
links: [IDEA-002, DEC-002, RES-002, CTX-002, PRD-001-grill, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019]
```
After:
```text
links: [IDEA-002, DEC-002, RES-002, CTX-002, PRD-001-grill, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019, RISK-001]
```

2. Risks, first line.

Before:
```text
This section stands in for `risk-register`, which is not built, as Sam Rivera agreed above. Each touch point:
```
After:
```text
The risk register for this PRD is [RISK-001](RISK-001-guide-calendar-sync.md): it rates each touch point below with its control, owner and review date, and the register row below is its R9. Each touch point:
```

3. Related, a new line after the grill record line.

Before:
```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019 in `decisions/`, DEC-010 superseded by DEC-014
- Model and designs: not yet made
```
After:
```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019 in `decisions/`, DEC-010 superseded by DEC-014
- Risk register: [RISK-001](RISK-001-guide-calendar-sync.md)
- Model and designs: not yet made
```

4. Change log, a new first line under the heading.

Before:
```text
## Change log

- 2026-12-20 · Users, the anti-persona line: PER-009's share reads 0.36, as its file now says after a recount that left labels in backticks out. Maintenance, no new evidence. Sam Rivera, shown the line before and after: "Yes, 0.36, as the file says."
```
After:
```text
## Change log

- <date applied> · Frontmatter links, Risks (first line) and Related: the risk register RISK-001 is linked, and the Risks section no longer stands in for it. Sam Rivera's yes, quoted here when given. RUN-2026-12-20-22.
- 2026-12-20 · Users, the anti-persona line: PER-009's share reads 0.36, as its file now says after a recount that left labels in backticks out. Maintenance, no new evidence. Sam Rivera, shown the line before and after: "Yes, 0.36, as the file says."
```
